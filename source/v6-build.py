from pathlib import Path
import csv,json,zipfile
from collections import defaultdict,Counter
from functools import lru_cache
root=Path(__file__).resolve().parent
out=root.parent/'outputs'
parents=defaultdict(set);names={}
for p,pn,c,cn in csv.reader((root/'isa6.tsv').read_text().splitlines(),delimiter='\t'):
    parents[c].add(p);names.update({p:pn,c:cn})
@lru_cache(None)
def ancestors(k):
    return {names.get(k,'')}.union(*(ancestors(p) for p in parents[k]))
rows,_=json.loads((root/'compiled-data.json').read_text(encoding='utf8'))
sections=defaultdict(list)
for id,fma,en,*rest in rows:
    a=ancestors(fma)
    if a & {'muscle organ','zone of muscle organ','head of muscle','muscle head','belly of muscle'}:
        part=next((k for k,n in [('Head','head'),('Neck','neck'),('Back','vertebral column'),('Upper','upper limb'),('Lower','lower limb'),('Thorax','thorax'),('Abdomen','abdomen'),('Pelvis','pelvis')] if 'muscle of '+n in a),'Parts')
        sections['muscle'+part].append(id)
    elif a & {'artery','segment of artery','segment of arterial tree organ','arterial anastomosis'}:sections['arteries'].append(id)
    elif a & {'vein','segment of vein','segment of venous tree organ','venous anastomosis'}:sections['veins'].append(id)
    elif 'tendon' in a:sections['tendons'].append(id)
    elif 'nerve' in a:sections['nerves'].append(id)
    elif 'bone organ' in a:sections['bones'].append(id)
def js(x):return json.dumps(x,ensure_ascii=False,separators=(',',':'))
axial={'atlas','axis','ethmoid','frontal bone','hyoid bone','inferior nasal concha','lacrimal bone','mandible','maxilla','nasal bone','occipital bone','palatine bone','parietal bone','sacrum','sphenoid bone','temporal bone','vomer','zygomatic bone'}
for id,_,name,*_ in rows:
    if id in sections['bones']:
        n=name.lower().replace('left ','').replace('right ','')
        sections['axialBones' if n in axial or n.endswith((' rib',' vertebra')) else 'limbBones'].append(id)
with zipfile.ZipFile(out/'Anatomia-Atlas-5.zip') as old:
    page=old.read('index.html').decode()
    def replace(a,b):
        global page
        assert a in page,a
        page=page.replace(a,b,1)
    replace("if(index.has(e.id)){p.append(button4(tr(state4.mode==='body'?'backTo':'body'),()=>switchMode(state4.mode==='body'?'solo':'body')));","if(index.has(e.id)){")
    replace("const h=document.createElement('h2');h.textContent=name4(e);","const h=document.createElement('h2');h.textContent=name4(e);")
    replace('function panel4(){const e=',"function panel4(){if(typeof window.syncTools6==='function')window.syncTools6();const e=")
    replace('uniform float clipY;varying', 'uniform vec4 section6;uniform float clipY;varying')
    replace('varying float nativeY; vec3 turn','varying float nativeY;varying vec3 native6; vec3 turn')
    replace('void main(){nativeY=pos.y;','void main(){native6=pos;nativeY=pos.y;')
    replace('uniform float clipY;varying float nativeY;', 'uniform float clipY;varying vec3 native6;varying float nativeY;')
    replace('if(nativeY<clipY)discard;', 'if(nativeY<clipY||dot(section6.xyz,native6)>section6.w)discard;')
    replace('gl.viewport(0,0,w,h);',"if(window.clipPlane6)gl.uniform4fv(uni.section6,window.clipPlane6);gl.viewport(0,0,w,h);")
    replace("'alpha','clipY'","'alpha','clipY','section6'")
    replace("</script></html>", "\n"+(root/'v6.js').read_text(encoding='utf8').replace('SOURCE_GROUPS6',js(sections))+'\n</script></html>')
    replace('</style>','''#exit6{position:fixed;z-index:20;top:max(8px,env(safe-area-inset-top));right:8px;min-height:44px;background:#21473e;color:white}#atlas4.max4 .vbar{display:none}#atlas4:fullscreen{width:100vw;height:100dvh}#tools4{width:max-content}#cut6{position:absolute;right:8px;bottom:62px;background:#fdfff7ed;padding:8px;border-radius:8px}#cut6 input{width:100px}#cut6 select{max-width:155px}#tools4 button{min-height:36px}@media(max-width:600px){#tools4 button{font-size:12px}}</style>''')
    (root/'release-check'/'index-v6.html').write_text(page,encoding='utf8')
    with zipfile.ZipFile(out/'Anatomia-Atlas-6.zip','w',zipfile.ZIP_DEFLATED,compresslevel=3) as z:
        for n in old.namelist():z.writestr(n,page if n=='index.html' else old.read(n))
        for n in ['v6-build.py','v6-check.py','v6.js','isa6.tsv']:z.write(root/n,'source/'+n)
        report='''# Anatomia 6

Исходный каталог BodyParts3D 4.0 сохранён. Новые учебные подборки используют опубликованную классификацию IS-A и точное совпадение FMA. Геометрия, масштаб и положение унаследованы от исходного набора. Количество сегментов в подборках не является количеством отдельных органов человека.

DBCLS, BodyParts3D, CC BY 4.0. https://dbarchive.biosciencedbc.jp/data/bodyparts3d/LATEST/isa_inclusion_relation_list.txt

Учебная организация и описание стенки сосудов: OpenStax Anatomy and Physiology 2e, главы 7–11 и 20. https://openstax.org/books/anatomy-and-physiology-2e/pages/20-1-structure-and-function-of-blood-vessels

Сечение отсекает исходную поверхность модели плоскостью. Углы плоскости заданы относительно осей исходного тела. Слои стенки и гистологические препараты в этой версии отсутствуют. Контекст всего тела доступен для BodyParts3D. Для HRA без регистрации между донорами он недоступен. Полнота относительно всей Terminologia Anatomica и медицинское рецензирование переводов остаются открытыми.

| Подборка IS-A | Объекты |
|---|---:|
'''+''.join(f'| {k} | {len(v)} |\n' for k,v in sections.items())
        report+='''\n## Охват и проверка

В каталоге 2 442 объекта геометрии, в 58 тематических сценах используются 1 929 уникальных идентификаторов. В 51 сцене доступны задания по частям с четырьмя названиями и идентификатором онтологии. Во всей базе это 371 запись с четырьмя языковыми полями. Эти показатели описывают сборку. Полнота тела, число независимых рецензий и число физических ориентиров ими не измеряются.

В обзоре тела отдельно переключаются кости, мышцы, органы, сосуды, сухожилия и нервы. Для совместного отображения используются координаты одного набора BodyParts3D. В основном представлении включены кости, мышцы и органы. Сосудистый обзор включается в разделе сердечно-сосудистой системы. Поиск, избранное, предыдущие экзамены и профиль сохранены.

Браузерные проверки выполнялись с программным WebGL в Chrome на Windows. Проверялись загрузка геометрии, фильтрация, экзамен по запястью, слои, сечение исходной модели и восстановление состояния внутреннего полноэкранного просмотра. Узкое окно имитирует размер устройства. Скорость аппаратного рендеринга и нативный полноэкранный режим на физическом телефоне предстоит проверить отдельно.
'''
        z.writestr('V6.md',report)
print({k:len(v) for k,v in sections.items()})
