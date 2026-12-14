"""Load only female lower-limb segmentations. Never load borrowed meshes or register them to HRA."""
import base64, gzip, hashlib, json, struct
import numpy as np

def append_vhf(root, read_input, groups, items, bundle):
    src = json.loads((root/'source/vhf-sources.json').read_text(encoding='utf8'))
    inputs = {}
    for chunk in src['chunks']:
        n = chunk['n']
        url = 'https://raw.githubusercontent.com/slorksmo/Human-Atlas/'+src['revision']+'/'+chunk['path']
        data = read_input('vhf'+str(n),dict(file=f'female-{n}.bin.gz',url=url,gitBlob=chunk['sha']))
        inputs[n] = gzip.decompress(data)
    parts = {p['id']: p for p in src['parts']}
    assert len(parts) == 76 and all(p['system']=='donor-muscle' for p in parts.values())
    done = set()
    for group in src['sets']:
        region = group['id'].split('-')[-1]
        for side in ['left','right']:
            key = 'vhf_'+region+'_'+side
            ids = [x for x in group['elements'] if parts[x]['conceptId'].startswith('VHF:'+side+'-')]
            groups[key] = dict(version=src['revision'][:8],file='Visible Human Female · '+region+' · '+side,
                sex='f', layer='muscle', ids=ids, ref=src['source'], doi=src['article'], authors=src['authors'],
                license=src['license'], url=src['derived'], detached=True)
            batch = {}
            for ident in ids:
                p = parts[ident]
                assert ident not in done and ident not in items
                done.add(ident)
                buf = inputs[p['chunk']]
                v, n = p['vertexCount'],p['indexCount']
                xyz = np.frombuffer(buf,dtype='<f4',count=v*3,offset=p['positions']).reshape(v,3)
                faces = np.frombuffer(buf,dtype='<u4',count=n,offset=p['indices'])
                assert n and n%3==0 and faces.max()<v and np.isfinite(xyz).all()
                assert np.all(xyz.min(axis=0) >= np.array(p['bounds'][0])-.001)
                assert np.all(xyz.max(axis=0) <= np.array(p['bounds'][1])+.001)
                verts = np.stack((xyz[:,0],-xyz[:,2],xyz[:,1]),axis=1).astype('<f4')*1000
                raw = struct.pack('<II',v,n)+verts.tobytes()+faces.tobytes()
                box = np.array([verts.min(axis=0),verts.max(axis=0)])
                items[ident] = dict(id=ident,node=p['conceptId'],en=p['name'],g=key,layer='muscle',
                    sha=hashlib.sha256(raw).hexdigest(),space=key,detached=True,sourceId=p['conceptId'],
                    bounds=np.round(box.astype(float),2).tolist())
                code = base64.b64encode(gzip.compress(raw,compresslevel=6,mtime=0)).decode()
                batch[ident] = code
            bundle(key,batch)
    assert done == set(parts)
