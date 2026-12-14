"""Import pinned HRA GLB meshes into lazy offline bundles. Python 3.10+ and numpy.
Run python source/import-hra.py [cache-dir] from the repository. Includes the WebGL audit.
Only glTF basis/units and lossless compression change. Reject transformed nodes.
"""
import base64, gzip, hashlib, json, math, struct, sys, urllib.request, subprocess
from pathlib import Path
import numpy as np
from vhf import append_vhf

root = Path(__file__).resolve().parents[1]
cache = Path(sys.argv[1]) if len(sys.argv)>1 else root/'.hra-cache'
cache.mkdir(exist_ok=True)
manifest = json.loads((root/'source/hra-sources.json').read_text(encoding='utf8'))
# Stable boundaries keep filenames valid across zlib builds on different systems.
layout = json.loads((root/'source/pack-layout.json').read_text(encoding='utf8'))
groups, items = {}, {}
split = {}

def accessor(j, buf, i):
    a = j['accessors'][i]
    view = j['bufferViews'][a['bufferView']]
    assert 'sparse' not in a and not view.get('buffer')
    dtype = np.dtype({5121:'u1',5123:'<u2',5125:'<u4',5126:'<f4'}[a['componentType']])
    width = {'SCALAR':1,'VEC3':3}[a['type']]
    return np.ndarray((a['count'],width),dtype,buf,view.get('byteOffset',0)+a.get('byteOffset',0),
                      strides=(view.get('byteStride',width*dtype.itemsize),dtype.itemsize))

def bundle(key, parts):
    entries = list(parts.items())
    plan = layout.get(key)
    if plan is None:
        plan = [[1, max(1, math.ceil(len(code)/785000))] for _,code in entries]
    if sum(size for size,_ in plan) != len(entries):
        raise ValueError(f'Check pack-layout.json against the new source for {key}')
    start = 0
    for n,(size,count) in enumerate(plan):
        if size < 1 or count < 1:
            raise ValueError('Invalid pack layout for '+key)
        write_pack(key,n,dict(entries[start:start+size]),count)
        start += size

def write_pack(key, n, parts, count):
    filename = f'hra-{key}-{n}'
    for ident in parts:
        items[ident]['pack'] = filename
    payload = json.dumps(parts,separators=(',',':'))
    data = 'receivePack9("'+filename+'",'+payload+');\n'
    if count == 1:
        (root/'models'/(filename+'.js')).write_text(data,encoding='ascii',newline='\n')
        return
    split[filename] = count
    size = math.ceil(len(payload)/count)
    for i in range(count):
        part = f'{filename}-p{i}'
        piece = json.dumps(payload[i*size:(i+1)*size])
        (root/'models'/(part+'.js')).write_text(f'receivePart9("{part}",{piece});\n',encoding='ascii',newline='\n')

def read_input(key, src):
    local = cache/src['file']
    chunks = sorted(cache.glob(key+'.b64*'))
    if local.exists():
        data = local.read_bytes()
    elif chunks:
        data = base64.b64decode(b''.join(p.read_bytes() for p in chunks))
    else:
        with urllib.request.urlopen(src['url'],timeout=100) as resp:
            data = resp.read()
    digest = hashlib.sha1(b'blob '+str(len(data)).encode()+b'\0'+data).hexdigest()
    if digest != src['gitBlob']:
        raise ValueError('Unexpected source revision: '+key)
    if not chunks and not local.exists():
        local.write_bytes(data)
    return data

def import_object(key, src):
    data = read_input(key,src)
    assert data[:4]==b'glTF' and struct.unpack_from('<II',data,4)==(2,len(data))
    n = struct.unpack_from('<I',data,12)[0]
    j = json.loads(data[20:20+n])
    buf = data[28+n:]
    g = groups[key] = {**src, 'ids':[], 'sha':hashlib.sha256(data).hexdigest()}
    parts = {}
    bounds = []
    for node in j['nodes']:
        assert not any(k in node for k in ('translation','matrix','scale','rotation','skin'))
        if 'mesh' not in node:
            continue
        mesh = node['mesh']
        pr, = j['meshes'][mesh]['primitives']
        assert pr.get('mode',4)==4
        xyz = accessor(j,buf,pr['attributes']['POSITION'])
        faces = accessor(j,buf,pr['indices']).ravel().astype('<u4')
        assert np.isfinite(xyz).all() and 0<len(faces) and faces.max()<len(xyz) and len(faces)%3==0
        verts = np.stack((xyz[:,0],-xyz[:,2],xyz[:,1]),axis=1).astype('<f4')*1000
        raw = struct.pack('<II',len(verts),len(faces))+verts.tobytes()+faces.tobytes()
        code = base64.b64encode(gzip.compress(raw,compresslevel=6,mtime=0)).decode()
        ident = f'{key}_{mesh}'
        assert ident not in items
        extras = node.get('extras',{})
        if 'includeOntology' in src and extras.get('ontologyid') not in src['includeOntology']:
            continue
        name = extras.get('label') or ''
        if name=='-' or name.startswith(('VH_','SBU_')):
            name = ''
        box = np.array([verts.min(axis=0),verts.max(axis=0)])
        bounds.append(box)
        items[ident] = dict(id=ident,node=node['name'],en=name,ontology=extras.get('ontologyid',''),
                            g=key,layer=src['layer'],sha=hashlib.sha256(raw).hexdigest(),
                            space=extras.get('source_spatial_entity',''),bounds=np.round(box.astype(float),2).tolist())
        g['ids'].append(ident)
        parts[ident] = code
    bundle(key,parts)
    print(key,len(g['ids']),np.round(np.min(bounds,axis=(0,1))),np.round(np.max(bounds,axis=(0,1))),set(items[i]['space'] for i in g['ids']))

for key,src in manifest.items():
    import_object(key,src)
append_vhf(root,read_input,groups,items,bundle)
(root/'hra-data.js').write_text('const hra9 = '+json.dumps([groups,items],ensure_ascii=False,separators=(',',':'))+';\n',encoding='utf8',newline='\n')
(root/'hra-parts.js').write_text('const split9 = '+json.dumps(split,separators=(',',':'))+';\n',encoding='ascii',newline='\n')
mode = root/'model-mode.js'
before = mode.read_bytes()
try:
    mode.write_text('const localPacks9 = true;\n',encoding='ascii')
    subprocess.run(['node',str(root/'source/audit.cjs')],check=True)
    for suite in ('catalog', 'body'):
        subprocess.run(['node',str(root/'source'/f'{suite}.cjs'),'--report'],check=True)
except BaseException:
    mode.write_bytes(before)
    raise
