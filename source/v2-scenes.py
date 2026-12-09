from pathlib import Path
import json
base=Path(__file__).parent
groups,items=json.loads((base/'hra-data.json').read_text(encoding='utf8'))
rows,bundled=json.loads((base/'compiled-data.json').read_text(encoding='utf8'))
byid={r[0]:r for r in rows}
def scene(key,title,system,chapter,ids):
 groups[key]=dict(title=title,system=system,chapter=chapter,ids=ids,doi='https://dbarchive.biosciencedbc.jp/en/bodyparts3d/download.html',version='4.0',file='BodyParts3D IS-A')
 for id in ids:
  r=byid[id];items.setdefault(id,dict(id=id,en=r[2],node=r[0],ontology=r[1],sha=r[3],g=key,layer=r[5] if len(r)>5 else 'original'))
scene('heart','Сердце','Сердечно-сосудистая система','19-1-heart-anatomy',['FJ'+str(n) for n in range(2418,2440)])
scene('back','Мышцы спины','Мышечная система','11-3-axial-muscles-of-the-head-neck-and-back',[r[0] for r in rows if 1520<=int(r[0][2:].rstrip('M'))<=1554 and 'infraspinatus' not in r[2].lower()])
scene('biceps','Двуглавая мышца плеча · справа','Мышечная система','11-5-muscles-of-the-pectoral-girdle-and-upper-limbs',['FJ1478','FJ1512'])
scene('brain','Желудочки мозга','Нервная система','13-2-the-central-nervous-system',['FJ1730','FJ1731','FJ1767','FJ1814'])
scene('torso','Органы туловища','Топографическая анатомия','1-6-anatomical-terminology','FJ2541 FJ2561 FJ2564 FJ1895 FJ2817 FJ3129 FJ3130 FJ3131 FJ3144 FJ3145 FJ3146 FJ3147 FJ3149 FJ2566 FJ2573 FJ2428 FJ2438 FJ2439 FJ1932 FJ3411 FJ3413 FJ3441'.split())
scene('male','Репродуктивные органы','Мужская половая система','27-1-anatomy-and-physiology-of-the-male-reproductive-system',['FJ'+str(i) for i in range(3132,3144)])
scene('endocrine','Гипофиз, надпочечники и поджелудочная железа','Эндокринная система','17-1-an-overview-of-the-endocrine-system','FJ1796 FJ3129 FJ3130 FJ1895'.split())
scene('vessels','Аорта и полые вены','Сердечно-сосудистая система','20-5-circulatory-pathways','FJ3411 FJ3413 FJ1931 FJ1932 FJ3441 FJ3645'.split())
scene('foot','Пяточное сухожилие и длинная подошвенная связка','Опорно-двигательная система','8-4-bones-of-the-lower-limb','FJ1405 FJ1424 FJ3360 FJ3385 FJ3387 FJ3366'.split())
scene('stern','Грудина','Опорно-двигательная система','7-4-the-thoracic-cage','FJ3290 FJ3178 FJ3153'.split())
for k,title,chapter,layers in [
 ('forearm','Передняя группа предплечья · справа','11-5-muscles-of-the-pectoral-girdle-and-upper-limbs',['FJ1473 FJ1474 FJ1496 FJ1502 FJ1516 FJ1518','FJ1475 FJ1499','FJ1497 FJ1498 FJ1503']),
 ('calf','Задняя группа голени · справа','11-6-appendicular-muscles-of-the-pelvic-girdle-and-lower-limbs',['FJ1394 FJ1397','FJ1437','FJ1414 FJ1415 FJ1430 FJ1440']),
 ('glut','Ягодичные мышцы · справа','11-6-appendicular-muscles-of-the-pelvic-girdle-and-lower-limbs',['FJ1418','FJ1419','FJ1420'])]:
 ids=[id for layer in layers for id in layer.split()]
 scene(k,title,'Мышечная система',chapter,ids)
 groups[k]['depths']={id:n for n,layer in enumerate(layers) for id in layer.split()}
 for id in ids:items[id]['layer']='muscle'
groups['femur']={**groups['knee'],'title':'Бедренная кость · дистальный конец','chapter':'8-4-bones-of-the-lower-limb','ids':['knee_'+str(i) for i in [3,5,8,9,10,13,14,15,18]]}
for id,e in items.items():
 if id in byid and len(byid[id])>5:
  e.update(dict(zip(('la','ro','ru','en'),byid[id][6:10])))
for line in (base/'v2-terms.txt').read_text(encoding='utf8').splitlines():
 ids,la,ro,ru=line.split('|')
 for id in ids.split():items[id].update(la=la,ro=ro,ru=ru)
for e in items.values():
 if e.get('g')=='back':e['layer']='muscle'
 if e.get('g')=='heart':e['layer']='organ'
 if e['g']=='lung':
  name=e['en'].lower()
  adjectives=[
   ('superior lingular','lingulare superius','lingular superior','Верхний язычковый'),('inferior lingular','lingulare inferius','lingular inferior','Нижний язычковый'),
   ('posterior basal','basale posterius','bazal posterior','Задний базальный'),('anterior basal','basale anterius','bazal anterior','Передний базальный'),
   ('lateral basal','basale laterale','bazal lateral','Латеральный базальный'),('medial basal','basale mediale','bazal medial','Медиальный базальный'),
   ('apical','apicale','apical','Верхушечный'),('anterior','anterius','anterior','Передний'),('posterior','posterius','posterior','Задний'),
   ('superior','superius','superior','Верхний'),('medial','mediale','medial','Медиальный'),('lateral','laterale','lateral','Латеральный')]
  if 'bronchopulmonary segment' in name:
   side='left' if 'left' in name or 'lingular' in name else 'right'
   la,ro,ru=('pulmonis sinistri','al plămânului stâng','левого лёгкого') if side=='left' else ('pulmonis dextri','al plămânului drept','правого лёгкого')
   for match,adjla,adjro,adjru in adjectives:
    if match in name:
     e.update(la='Segmentum '+adjla+' '+la,ro='Segmentul '+adjro+' '+ro,ru=adjru+' сегмент '+ru);break
 if e['g']=='spine':
  names=e['en'].lower().split()
  region=next(r for r in ('cervical','thoracic','lumbar','sacral') if r in names)
  ordinal=names[0]
  number=int(ordinal[1:]) if ordinal.startswith('c') and ordinal[1:].isdigit() else ['first','second','third','fourth','fifth','sixth','seventh','eighth','ninth','tenth','eleventh','twelfth'].index(ordinal)+1
  tag={'cervical':'C','thoracic':'T','lumbar':'L','sacral':'S'}[region]+str(number)
  e.update(la='Segmentum medullae spinalis '+tag,ru='Сегмент спинного мозга '+tag,ro='Segment medular '+tag)
for g in groups.values():
 assert all(i in items for i in g['ids'])
(base/'detail-data.json').write_text(json.dumps([groups,items],ensure_ascii=False),encoding='utf8')
