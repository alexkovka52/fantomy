from pathlib import Path
import json, re, zipfile

root=Path(__file__).resolve().parent
out=root.parent/'outputs'
rows,_=json.loads((root/'compiled-data.json').read_text(encoding='utf8'))
terms={
'Esophagus':'Пищевод|Esofag|Oesophagus','Stomach':'Желудок|Stomac|Gaster','Duodenum':'Двенадцатиперстная кишка|Duoden|Duodenum','Ascending colon':'Восходящая ободочная кишка|Colon ascendent|Colon ascendens','Transverse colon':'Поперечная ободочная кишка|Colon transvers|Colon transversum','Descending colon':'Нисходящая ободочная кишка|Colon descendent|Colon descendens','Rectum':'Прямая кишка|Rect|Rectum'}
for en,ru,ro,la in [('jejunum','тощей кишки','jejunului','jejuni'),('ileum','подвздошной кишки','ileonului','ilei')]:
    for a,b,c,d in [('Proximal','Проксимальная','proximală','proximalis'),('Middle','Средняя','mijlocie','media'),('Distal','Дистальная','distală','distalis')]:
        terms[a+' part of '+en]=f'{b} часть {ru}|Partea {c} a {ro}|Pars {d} {la}'
items={}
for id,fma,en,sha,*rest in rows:
    if en in terms:
        ru,ro,la=terms[en].split('|')
        items[id]=dict(id=id,en=en,ontology=fma,node=id,sha=sha,ru=ru,ro=ro,la=la,g='digest5',layer='organ')
assert {v['en'] for v in items.values()}==set(terms)
digest_ids=list(items)
extra={};titles={}
for side,suf,rus,rom,lat in [('Right','R','справа','dreaptă','dextra'),('Left','L','слева','stângă','sinistra')]:
    for key,ru,ro,en,la,layer,ref,records in [
        ('cuff','Вращательная манжета','Coafa rotatorilor','Rotator cuff','Musculi scapulohumerales','muscle','https://www.ncbi.nlm.nih.gov/books/NBK441844/',[
        ('supraspinatus','Надостная мышца','Mușchiul supraspinos','Musculus supraspinatus'),('infraspinatus muscle','Подостная мышца','Mușchiul infraspinos','Musculus infraspinatus'),('teres minor','Малая круглая мышца','Mușchiul rotund mic','Musculus teres minor'),('subscapularis','Подлопаточная мышца','Mușchiul subscapular','Musculus subscapularis')]),
        ('tarsus','Предплюсна','Oasele tarsului','Tarsal bones','Ossa tarsi','bone','https://openstax.org/books/anatomy-and-physiology-2e/pages/8-4-bones-of-the-lower-limb',[
        ('talus','Таранная кость','Talus','Talus'),('calcaneus','Пяточная кость','Calcaneu','Calcaneus'),('navicular','Ладьевидная кость стопы','Osul navicular','Os naviculare'),('cuboid bone','Кубовидная кость','Osul cuboid','Os cuboideum'),('medial cuneiform bone','Медиальная клиновидная кость','Cuneiform medial','Os cuneiforme mediale'),('intermediate cuneiform bone','Промежуточная клиновидная кость','Cuneiform intermediar','Os cuneiforme intermedium'),('lateral cuneiform bone','Латеральная клиновидная кость','Cuneiform lateral','Os cuneiforme laterale')])]:
        k=key+suf;ids=[]
        for name,r,o,l in records:
            original=side+' '+name if name!='navicular' else 'Navicular bone of '+side.lower()+' foot'
            [row]=[entry for entry in rows if entry[2]==original]
            id,fma,english,sha=row[:4];ids.append(id)
            items[id]=dict(id=id,en=english,ontology=fma,node=id,sha=sha,ru=r,ro=o,la=l,g=k,layer=layer)
        extra[k]=dict(title=ru+' · '+rus,ids=ids,file='BodyParts3D IS-A',ref=ref)
        titles[k]=ro+' · '+('dreapta' if suf=='R' else 'stânga')+'|'+en+' · '+side+'|'+la+' · '+('R' if suf=='R' else 'L')
with zipfile.ZipFile(out/'Anatomia-Atlas-4.zip') as old:
    page=old.read('index.html').decode()
    def change(a,b):
        global page
        assert a in page,a
        page=page.replace(a,b,1)
    change('gl_PointSize=10.0','gl_PointSize=18.0')
    change("if(!state4.showDots||state4.mode==='body')return","if(!state4.showDots)return")
    change('if(!g)continue;if(picking)','if(!g||(state4.mode==="body"&&e.id!==state4.id))continue;if(picking)')
    change("function target4(){const s=state4,selected=", "function target4(){if(state4.mode==='overview')return overview5();const s=state4,selected=")
    change("const objects=[selected,...(s.layers.has('bone')?bodySet4:[]),...learned.filter(e=>e.layer!=='bone'&&s.layers.has(e.layer))]","const objects=[selected,...overview5(s.layers)]")
    change("function finish4(){const q=state4.quiz;","function finish4(){const q=state4.quiz;saveResult5(q);")
    change("function answer4(e){const q=state4.quiz;if(q.wait)return;","function answer4(e){const q=state4.quiz;if(q.wait)return;")
    change("q.score+=Number(correct);q.wait=true;","(q.attempts||=[]).push({id:q.order[q.n].id,correct});q.score+=Number(correct);q.wait=true;")
    change("let qualityMode4=read4('atlas4-quality','auto');","let qualityMode4='auto';")
    change("const universe4=", "Object.assign(detailItems,"+json.dumps(items,ensure_ascii=False)+");detailGroups.digest5="+json.dumps(dict(title='Пищеварительный тракт · выбранные отделы',ids=list(items),file='BodyParts3D IS-A',ref='https://www.niddk.nih.gov/health-information/digestive-diseases/digestive-system-how-it-works'),ensure_ascii=False)+";title4.digest5='Tub digestiv · segmente selectate|Digestive tract · selected segments|Tractus digestorius';const universe4=")
    change("locale4();scene4('wristR');","locale4();scene4('wristR');\n"+(root/'v5.js').read_text(encoding='utf8'))
    change('</style>',"""#settings5{max-height:85dvh;overflow:auto}#settings5 label{margin:10px 0}#settings5 input{width:100%}#bar5{margin-left:auto}#quality4{display:none}.vbar #exam4{display:none}#left4 select{width:100%}#left4 .modes5{display:flex;gap:4px}#menu4{order:-1}#settings5 .stats{white-space:pre-line}#bodyLayers5{display:flex;gap:5px;flex-wrap:wrap}#bodyLayers5 label{font-weight:400}#atlas4.max4 #bar5{display:block}#atlas4.max4 #gear5{display:none}</style>""")
    change('<script>', '<dialog id="settings5"><form method="dialog"><button style="float:right">×</button></form><h2></h2><label id="nickLabel5"><input id="nick5" maxlength="48"></label><label id="language5"></label><h3></h3><p class="stats"></p></dialog><script>')
    change("title4.digest5=", "detailGroups.digest5.ids="+json.dumps(digest_ids)+";Object.assign(detailGroups,"+json.dumps(extra,ensure_ascii=False)+");Object.assign(title4,"+json.dumps(titles,ensure_ascii=False)+");title4.digest5=")
    change("skeletal:['knee'", "skeletal:['tarsusR','tarsusL','knee'")
    change("muscular:['deltoidR'", "muscular:['cuffR','cuffL','deltoidR'")
    change("upper:['deltoidR'", "upper:['cuffR','cuffL','deltoidR'")
    change("lower:['femur'", "lower:['tarsusR','tarsusL','femur'")
    (root/'release-check'/'index-v5.html').write_text(page,encoding='utf8')
    with zipfile.ZipFile(out/'Anatomia-Atlas-5.zip','w',zipfile.ZIP_DEFLATED,compresslevel=3) as z:
        for name in old.namelist():z.writestr(name,page if name=='index.html' else old.read(name))
        for name in ['v5-build.py','v5.js']:z.write(root/name,'source/'+name)
        z.write(root/'v5-check.py','source/v5-check.py')
        z.writestr('V5.md',"""# Anatomia 5

Распакуйте ZIP целиком и откройте index.html. В левом меню доступны обучение и экзамен. Разделы фильтруются по системе и области тела. «Обзор тела» загружает слои из одного координатного пространства BodyParts3D. В настройках справа меняются язык и никнейм. Результаты и ошибки хранятся в браузере на этом устройстве. Из настроек можно повторить ошибки последней попытки.

## Состав

42 тематические сцены, 478 различных идентификаторов сегментов в этих сценах, 2 442 объекта в полном каталоге. Для 371 объекта заполнены четыре языковых поля. Названия остальных берутся из научного источника на английском языке. В каждой из 42 сцен доступны экзаменационные задания. Количество вопросов учитывает повторяющиеся названия отдельных фрагментов. Точка показывает поверхность выбранного сегмента, отдельные анатомические ориентиры доступны только при наличии исходной разметки.

Новые сцены используют 83 модели BodyParts3D 4.0 из прежнего каталога. Предплюсна включает семь костей каждой стороны, вращательная манжета — четыре мышцы каждой стороны. В сцене пищеварительного тракта 61 геометрический сегмент, включая несколько фрагментов одной части кишки. Это 13 разных наименований. Источники для анатомического сопоставления — OpenStax Anatomy and Physiology 2e §8.4, StatPearls Anatomy, Rotator Cuff и NIDDK Your Digestive System & How It Works. Ссылки доступны в карточках. Лицензия геометрии BodyParts3D — CC BY 4.0, Database Center for Life Science. Исходные модели, координаты и атрибуции сохранены.

В обзоре доступны 204 сегмента слоя костей, 99 сегментов мышц, 99 сегментов органов и 6 сосудов. При включении первых трёх слоёв отображаются 402 модели. Эти числа описывают объекты слоя, а не число уникальных органов или костей человека. Геометрия HRA от других доноров изучается отдельно. Полнота по всем системам, суставам, нервам и связкам ещё не установлена. Список 530 понятий иерархии без найденной модели находится в missing-models.csv.

Проверки в headless Chrome с программным WebGL охватывают загрузку сцен, фильтр систем, настройки, профиль, изменение языка, экзамен по запястью, запись результата, переход к положению кости, общий многослойный вид и разворачивание рабочей области. Испытания на физических телефонах и независимая клиническая валидация не проводились. Показатели производительности V4.md относятся к предыдущей версии.
""")
print(len(digest_ids),'digestive segments;',len(items),'models in added scenes')
