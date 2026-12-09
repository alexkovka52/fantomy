from pathlib import Path
import csv, json, zipfile, io
from html import escape

root=Path(__file__).resolve().parent
out=root.parent/'outputs'
def read(name):
    return (root/name).read_text(encoding='utf8')
def js(obj):
    return json.dumps(obj,ensure_ascii=False)

rows,_=json.loads(read('compiled-data.json'))
groups,items=json.loads(read('detail-data.json'))
relations=list(csv.reader(read('partof.tsv').splitlines(),delimiter='\t'))[1:]
assert len(relations)==1367 and all(len(row)==4 for row in relations)
new_groups={}
terms={
 'FMA3736':('Восходящая аорта','Aorta ascendens','Aorta ascendentă'),
 'FMA3768':('Дуга аорты','Arcus aortae','Arcul aortei'),
 'FMA3784':('Нисходящая аорта','Aorta descendens','Aorta descendentă'),
 'FMA87217':('Грудная часть аорты','Pars thoracica aortae','Porțiunea toracică a aortei'),
 'FMA3789':('Брюшная часть аорты','Pars abdominalis aortae','Porțiunea abdominală a aortei')}
updated={}
for parent,key,title in [('FMA3734','aortaMain','Аорта · три отдела'),('FMA3784','aortaDescending','Нисходящая аорта · грудная и брюшная части')]:
    children=[c for p,_,c,_ in relations if p==parent]
    ids=[]
    for c in children:
        [r]=[r for r in rows if r[1]==c]
        id,fma,en,sha=r[:4]
        ru,la,ro=terms[c]
        updated[id]=dict(items.get(id,{}),id=id,node=id,ontology=fma,sha=sha,en=en,ru=ru,la=la,ro=ro,layer='vessel',g=key)
        ids.append(id)
    new_groups[key]=dict(groups['vessels'],ids=ids,title=title)
assert sorted(map(lambda g:len(g['ids']),new_groups.values()))==[2,3]
femur=[
 ('Проксимальный конец','Головка|Caput femoris|Capul femurului|Head','Шейка|Collum femoris|Colul femurului|Neck','Большой вертел|Trochanter major|Trohanterul mare|Greater trochanter','Малый вертел|Trochanter minor|Trohanterul mic|Lesser trochanter','Межвертельная линия|Linea intertrochanterica|Linia intertrohanterică|Intertrochanteric line','Межвертельный гребень|Crista intertrochanterica|Creasta intertrohanterică|Intertrochanteric crest'),
 ('Тело','Тело бедренной кости|Corpus femoris|Corpul femurului|Shaft','Ягодичная бугристость|Tuberositas glutea|Tuberozitatea gluteală|Gluteal tuberosity','Шероховатая линия|Linea aspera|Linia aspră|Linea aspera'),
 ('Дистальный конец','Медиальный мыщелок|Condylus medialis|Condilul medial|Medial condyle','Латеральный мыщелок|Condylus lateralis|Condilul lateral|Lateral condyle','Медиальный надмыщелок|Epicondylus medialis|Epicondilul medial|Medial epicondyle','Латеральный надмыщелок|Epicondylus lateralis|Epicondilul lateral|Lateral epicondyle','Приводящий бугорок|Tuberculum adductorium|Tuberculul adductorului|Adductor tubercle','Межмыщелковая ямка|Fossa intercondylaris|Fosa intercondiliană|Intercondylar fossa','Надколенниковая поверхность|Facies patellaris|Fața patelară|Patellar surface')]
section=[]
for title,*records in femur:
    section.append('<h3>'+title+'</h3><table><thead><tr>'+''.join('<th>'+x+'</th>' for x in ['Русский','Latina','Română','English'])+'</tr></thead><tbody>')
    for r in records:
        section.append('<tr>'+''.join('<td>'+escape(x)+'</td>' for x in r.split('|'))+'</tr>')
    section.append('</tbody></table>')
ids_by_fma={}
for r in rows: ids_by_fma.setdefault(r[1],[]).append(r[0])
nodes={x for p,_,c,_ in relations for x in [p,c]}
parents={r[0] for r in relations}
report=io.StringIO()
w=csv.writer(report);w.writerow(['parent_fma','parent_name','child_fma','child_name','parent_mesh_ids','child_mesh_ids','independent_reference'])
for p,pn,c,cn in relations:
    w.writerow([p,pn,c,cn,' '.join(ids_by_fma.get(p,[])),' '.join(ids_by_fma.get(c,[])),'OpenStax 20.5' if p in ('FMA3734','FMA3784') else ''])
dialog='''<dialog id="graphDialog"><button id="graphClose">Закрыть</button><h2>Анатомические связи</h2><p>BodyParts3D · связи PART-OF. Кнопка 3D открывает модель с совпадающим FMA. Для сосудов и нервов дочерние записи могут обозначать ветви.</p><label>Поиск по названию или FMA <input id="graphQuery" type="search" placeholder="Например, aorta"></label><div id="graphCount"></div><div class="graphColumns"><div id="graphResults"></div><article id="graphNode"></article></div><details><summary>Охват и исходные данные</summary><p>STATS</p><a href="hierarchy-coverage.csv" download>Скачать аудит всех связей (CSV)</a> · <a href="https://dbarchive.biosciencedbc.jp/en/bodyparts3d/download.html" target="_blank" rel="noopener">Архив DBCLS</a></details></dialog>'''
stats=f'{len(parents)} родительских записей, {len(nodes)} уникальных FMA, из них {len(nodes & ids_by_fma.keys())} имеют модель в локальном каталоге. Источник содержит {len(relations)} связей. Независимая проверка по OpenStax в этом выпуске выполнена для пяти связей аорты.'
dialog=dialog.replace('STATS',stats)
dialog+='''<dialog id="femurGuide"><button onclick="this.closest('dialog').close()">Закрыть</button><h2>Бедренная кость</h2><p>Ориентиры по отделам. На передней поверхности между вертелами проходит межвертельная линия, на задней — межвертельный гребень. На задней поверхности тела найдите шероховатую линию.</p>'''+''.join(section)+'''<p>Для четырёх дистальных образований доступна опубликованная разметка HRA. Для остальных записей этой таблицы координаты в сборке отсутствуют.</p><button onclick="this.closest('dialog').close();dOpen('femur')">Открыть дистальный конец в 3D</button><p><a target="_blank" rel="noopener" href="https://openstax.org/books/anatomy-and-physiology-2e/pages/8-4-bones-of-the-lower-limb">OpenStax · рисунок с подписями</a> · <a target="_blank" rel="noopener" href="https://www.ncbi.nlm.nih.gov/books/NBK532982/">StatPearls · анатомия бедренной кости</a></p></dialog>'''
with zipfile.ZipFile(out/'Anatomia-Atlas-2.zip') as old,zipfile.ZipFile(out/'Anatomia-Atlas-3.zip','w',zipfile.ZIP_DEFLATED,compresslevel=2) as z:
    page=old.read('index.html').decode().replace('\r\n','\n')
    page=page.replace('<nav>','<nav><button id="graphNav">Иерархия</button><button onclick="document.getElementById(\'femurGuide\').showModal()">Ориентиры бедра</button>',1)
    page=page.replace('</style>','''#graphDialog,#femurGuide{width:min(860px,94vw);max-height:85vh;overflow:auto;padding:24px;border:1px solid #bad1c7;border-radius:14px}dialog::backdrop{background:#102a2488}.graphColumns{display:grid;grid-template-columns:minmax(120px,1fr) 2fr;gap:12px;margin:12px 0}.graphColumns>div,.graphColumns>article{height:39vh;overflow:auto}.graphColumns button{display:block;margin:4px 0;text-align:left}#femurGuide table{border-collapse:collapse;width:100%;font-size:14px}#femurGuide td,#femurGuide th{padding:5px;border-bottom:1px solid #ccdcd4;text-align:left}nav{flex-wrap:wrap}</style>''',1)
    page=page.replace('</body>',dialog+'</body>') if '<script' not in page else page.replace('<script>',dialog+'<script>',1)
    marker="setup();\ndOpen('femur');"
    assert marker in page and 'id="graphDialog"' in page
    page=page.replace(marker,'Object.assign(detailGroups,'+js(new_groups)+');Object.assign(detailItems,'+js(updated)+');\n'+read('v3.js').replace('RELATION_DATA',js(relations))+'\n'+marker)
    page=page.replace('const targetGroup=groupForClassic(e);',"d.append(graphButton('Связи по FMA',()=>openGraph(e.fma)));const targetGroup=groupForClassic(e);")
    page=page.replace('const seen=new Set();return group.ids','if(group.registry)return [];const seen=new Set();return group.ids')
    for name in old.namelist():
        if name!='index.html':z.writestr(name,old.read(name))
    z.writestr('index.html',page);z.writestr('hierarchy-coverage.csv','\ufeff'+report.getvalue())
    for name in ['v3.js','v3-build.py','partof.tsv']:z.write(root/name,'source/'+name)
    (root/'release-check'/'index-v3.html').write_text(page,encoding='utf8')
print(stats)
