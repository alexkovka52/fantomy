"""Import actual HRA scene nodes. Only the documented glTF Y-up to Z-up basis changes."""
from pathlib import Path
import base64, gzip, hashlib, json, re, struct, sys
import numpy as np

root=Path(__file__).resolve().parent
src=Path(sys.argv[1]) if len(sys.argv)>1 else Path.home()/'Downloads'
out=root/'build/models'
sets=[
 ('knee','VH_M_Knee_R','Коленный сустав','Опорно-двигательная система','HBM262.NWXL.436','1.1','9-6-anatomy-of-selected-synovial-joints'),
 ('kidney','VH_F_Kidney_L','Почка','Мочевыделительная система','HBM898.QGVV.734','1.2','25-3-gross-anatomy-of-the-kidney'),
 ('lung','VH_F_Lung','Лёгкие и дыхательные пути','Дыхательная система','HBM733.JCZJ.647','1.2','22-2-the-lungs'),
 ('uterus','VH_F_Uterus','Матка','Женская половая система','HBM228.JBNJ.299','1.1','27-2-anatomy-and-physiology-of-the-female-reproductive-system'),
 ('tube','VH_F_Fallopian_Tube_L','Маточная труба','Женская половая система','HBM887.HZKB.637','1.1','27-2-anatomy-and-physiology-of-the-female-reproductive-system'),
 ('ovary','VH_F_Ovary_L','Яичник','Женская половая система','HBM499.JLMB.357','1.1','27-2-anatomy-and-physiology-of-the-female-reproductive-system'),
 ('eye','VH_F_Eye_L','Глаз','Органы чувств','HBM947.QXCK.633','1.1','14-1-sensory-perception'),
 ('liver','VH_F_Liver','Печень','Пищеварительная система','HBM798.JZZM.649','1.1','23-6-accessory-organs-in-digestion-the-liver-pancreas-and-gallbladder'),
 ('pancreas','VH_F_Pancreas','Поджелудочная железа','Пищеварительная система','HBM338.VKSF.574','1.1','23-6-accessory-organs-in-digestion-the-liver-pancreas-and-gallbladder'),
 ('large','SBU_F_Intestine_Large','Толстая кишка','Пищеварительная система','HBM637.SRWT.828','1.2','23-5-the-small-and-large-intestines'),
 ('small','VH_F_Small_Intestine','Тонкая кишка','Пищеварительная система','HBM887.PSNL.257','1.1','23-5-the-small-and-large-intestines'),
 ('node','NIH_F_Lymph_Node','Лимфатический узел','Лимфатическая система','HBM463.LFHF.874','1.2','21-1-anatomy-of-the-lymphatic-and-immune-systems'),
 ('spine','VH_F_Spinal_Cord','Спинной мозг','Нервная система','HBM625.LDJN.633','1.0','13-2-the-central-nervous-system'),
 ('skin','VH_F_Skin','Кожа','Покровная система','HBM254.DVTN.589','1.2','5-1-layers-of-the-skin')]
groups={};items={}
def accessor(j,buf,i):
 a=j['accessors'][i];v=j['bufferViews'][a['bufferView']]
 dtype=np.dtype({5121:'u1',5123:'<u2',5125:'<u4',5126:'<f4'}[a['componentType']])
 width={'SCALAR':1,'VEC3':3}[a['type']]
 return np.ndarray((a['count'],width),dtype,buf,v.get('byteOffset',0)+a.get('byteOffset',0),strides=(v.get('byteStride',width*dtype.itemsize),dtype.itemsize))
for key,filename,title,system,doi,version,chapter in sets:
 data=(src/(filename+'.glb')).read_bytes()
 assert data[:4]==b'glTF' and struct.unpack_from('<I',data,8)[0]==len(data)
 n=struct.unpack_from('<I',data,12)[0];j=json.loads(data[20:20+n]);buf=data[28+n:]
 group=groups[key]=dict(title=title,system=system,doi='https://doi.org/10.48539/'+doi,version=version,chapter=chapter,ids=[],file=filename+'.glb',sha=hashlib.sha256(data).hexdigest())
 for node in j['nodes']:
  assert not any(k in node for k in ('matrix','translation','rotation','scale'))
  if 'mesh' not in node:continue
  mesh=node['mesh'];prims=j['meshes'][mesh]['primitives'];assert len(prims)==1
  pr=prims[0];assert pr.get('mode',4)==4
  xyz=accessor(j,buf,pr['attributes']['POSITION']);faces=accessor(j,buf,pr['indices']).ravel().astype('<u4')
  assert np.isfinite(xyz).all() and faces.max()<len(xyz) and len(faces)%3==0
  verts=np.stack((xyz[:,0],-xyz[:,2],xyz[:,1]),axis=1).astype('<f4')*1000
  packed=struct.pack('<II',len(verts),len(faces))+verts.tobytes()+faces.tobytes()
  id=key+'_'+str(mesh);label=node.get('extras',{});en=label.get('label') or node['name']
  items[id]=dict(id=id,en=en if en!='-' else node['name'],node=node['name'],ontology=label.get('ontologyid',''),g=key,layer='original')
  group['ids'].append(id)
  (out/(id+'.js')).write_text('receiveMesh('+json.dumps(id)+','+json.dumps(base64.b64encode(gzip.compress(packed,mtime=0)).decode())+');')
(root/'hra-data.json').write_text(json.dumps([groups,items],ensure_ascii=False),encoding='utf8')
print(len(groups),'models',len(items),'meshes')
