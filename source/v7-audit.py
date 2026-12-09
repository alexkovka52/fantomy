"""Audit the distributed mesh payloads without modifying them."""
from pathlib import Path
from collections import Counter,defaultdict
import array,base64,csv,gzip,hashlib,io,json,math,re,struct,sys,zipfile

root=Path(__file__).resolve().parent
bundle=root.parent/'outputs'/'Anatomia-Atlas-6.zip'
def nums(code,b):
    a=array.array(code);a.frombytes(b)
    if sys.byteorder!='little':a.byteswap()
    return a
def normalized(s):
    if not s or s=='-':return None
    return re.sub(r'^FMA:?(\d+)$',r'FMA:\1',s,flags=re.I)
def write(name,s):
    (root/'audit7'/name).write_text(s,encoding='utf8')
def dump(obj):return json.dumps(obj,ensure_ascii=False,indent=2)
def catalogue(z):
    files=[n for n in z.namelist() if n.startswith('models/') and n.endswith('.js')]
    assert len(set(files))==len(files)
    for path in files:
        id=Path(path).stem
        m=re.fullmatch(rb'\s*(?:window\.)?receiveMesh\(\s*"([^"]+)"\s*,\s*"([A-Za-z0-9+/=]+)"\s*\);?\s*',z.read(path))
        assert m and m[1].decode()==id,id
        data=gzip.decompress(base64.b64decode(m[2],validate=True))
        nv,ni=struct.unpack_from('<II',data)
        assert nv>=3 and ni>=3 and ni%3==0 and len(data)==8+12*nv+4*ni,id
        v=nums('f',data[8:8+12*nv]);idx=nums('I',data[8+12*nv:])
        assert all(map(math.isfinite,v)) and max(idx)<nv,id
        bb=[[min(v[k::3]),max(v[k::3])] for k in range(3)]
        yield id,dict(vertices=nv,triangles=ni//3,bounds=bb,sha256=hashlib.sha256(data).hexdigest())
def main():
    (root/'audit7').mkdir(exist_ok=True)
    run=json.loads((root/'v7-measures.json').read_text(encoding='utf8'))['7']
    raw={r['id']:r for r in run['records']};registry=[];hashes=defaultdict(list);ontologies=defaultdict(list)
    with zipfile.ZipFile(bundle) as z:
        assert z.testzip() is None
        for id,metrics in catalogue(z):
            r=raw[id].copy();r['ontology']=normalized(r.pop('identifier'));r.update(metrics)
            r['systems']=[k for k,ids in run['systems'].items() if id in ids];r['scenes']=[k for k,ids in run['scenesData'].items() if id in ids]
            hashes[r['sha256']].append(id)
            if r['ontology']:ontologies[r['ontology']].append(id)
            registry.append(r)
        missing=list(csv.DictReader(io.StringIO(z.read('missing-models.csv').decode('utf-8-sig'))))
    assert {r['id'] for r in registry}==set(raw)
    duplicates=[ids for ids in hashes.values() if len(ids)>1]
    c=dict(geometry_objects=len(registry),new_geometry=0,unique_nonempty_normalized_identifiers=len(ontologies),missing_ontology=sum(not r['ontology'] for r in registry),files_without_topic=sum(not r['scenes'] for r in registry),files_without_note=sum(not r['note'] for r in registry),four_languages=sum(all(r.get(k) for k in ['name','ru','ro','la']) for r in registry),files_identical_payload_groups=duplicates,ontology_ids_shared_between_meshes=sum(len(ids)>1 for ids in ontologies.values()),missing_bodyparts3d_relation_concepts=len(missing),counts_by_system={k:len(set(ids)) for k,ids in run['systems'].items()},scenes=len(run['scenesData']),exam_scenes=run['scenesWithExam'],triangles=sum(r['triangles'] for r in registry),clinically_validated_count=None,official_terminology_total=None,complete_description_count=None,missing_segmentation_count=None,independently_reviewed_translations=None)
    write('MODEL_REGISTRY.json',dump(registry));write('ANATOMY_COVERAGE.json',dump(c))
    write('MODEL_VALIDATION.md',f"""# Техническая проверка 3D-моделей

Проверен каждый из {len(registry)} файлов models/*.js в распространяемом ZIP. Сценарий проверяет CRC архива, имя модели в загрузчике, корректность base64 и gzip, длину двоичного блока, число вершин и индексов, конечность всех координат, кратность числа индексов трём и принадлежность каждого индекса диапазону вершин. Все проверки пройдены. Суммарно {c['triangles']:,} треугольников.

Реестр содержит для каждого объекта границы в координатах сборки, SHA-256 распакованного блока и ссылки на сцены. Групп идентичных блоков: {len(duplicates)}. Групп с общим номенклатурным идентификатором: {c['ontology_ids_shared_between_meshes']}. Несколько сегментов одного термина сохраняются отдельно. Этот тест не определяет правильность границ органа, масштаб относительно пациента, достаточность детализации, замкнутость поверхности или клиническую точность положения метки.
""")
    write('ANATOMY_AUDIT.md',f"""# Аудит Anatomia 7

Сопоставлены содержимое ZIP, живой каталог приложения и файлы моделей. {len(registry)} записей каталога соответствуют {len(registry)} файлам. Число разных заполненных нормализованных идентификаторов — {len(ontologies)}. Это число кодов из представленных словарей, а не доказанное число разных анатомических сущностей. Для {c['missing_ontology']} моделей идентификатор не установлен. Общее количество объектов в каждой учебной системе приведено в ANATOMY_COVERAGE.json; выборки пересекаются.

В {c['scenes']} сценах; экзамен доступен в {c['exam_scenes']}. Вне тематических сцен остаются {c['files_without_topic']} моделей. Для {c['four_languages']} записей заполнены четыре поля названий. У {c['files_without_note']} записей отсутствует поле краткого пояснения. Полнота имеющихся описаний и экспертная верификация переводов не установлены. В текущем выпуске добавлена одна зрительная сцена и восемь региональных путей навигации. Новых файлов геометрии и удалённых моделей — 0.
""")
    write('ANATOMY_MISSING.md','# Пробелы\n\nВ missing-models.csv перечислены '+str(len(missing))+' понятий таблицы PART-OF без точного локального совпадения FMA. Полное сравнение каждой строки TA2, TNA, TH и TE ещё предстоит. Недостающие функции включают полноценные зоны иннервации и ядра черепных нервов, внутренние ориентиры многих костей, гистологические препараты и стадии эмбриогенеза. Количество структур без внутренней сегментации не установлено.\n')
    write('ANATOMY_ERRORS.md','# Обнаруженные расхождения\n\nУ левого и правого зрительных нервов есть две записи на сторону с общим FMA, но с различными границами и двоичной геометрией. Для сцены выбраны FJ1772 и FJ1819 из серии с перекрёстом и трактами. Альтернативные модели сохранены в каталоге. Перекрёст представлен двумя поверхностями FJ1771 и FJ1818 с одним FMA. В экзамене они принимаются как один ответ.\n\nВ V6 региональные группы сосуществовали с фильтрами систем, но отдельного входа по восьми областям не было. В V7 добавлен выбор способа навигации. Существующие исторические CSV и отчёты отражают свои версии. Для текущих показателей используйте ANATOMY_COVERAGE.json.\n')
    write('LICENSES.md','# Лицензии и атрибуция\n\nBodyParts3D, © The Database Center for Life Science licensed under CC Attribution 4.0 International. https://dbarchive.biosciencedbc.jp/en/bodyparts3d/lic.html\n\nHuman Reference Atlas / HuBMAP. Атрибуция и DOI включённых образцов указаны в карточках исходных сцен, README.md и coverage.csv. Используются производные представления исходных сеток. Реестр указывает набор или DOI для каждого объекта. Лицензия CC BY 4.0: https://creativecommons.org/licenses/by/4.0/\n')
    write('ANATOMY_SOURCES.md','# Источники и назначение\n\n- FIPAT/IFAA — международные номенклатуры и их назначение. https://ifaa.net/committees/anatomical-terminology-fipat/fipat-ifaa-terminologies/\n- TNA — номенклатура нервов. https://ifaa.unifr.ch/Public/TNAEntryPage/auto/unit/LAEN/TAH6334%20Unit%20EN.htm\n- NLM MeSH — отношение зрительного нерва, перекрёста и тракта. https://www.ncbi.nlm.nih.gov/mesh/68065866\n- BodyParts3D — геометрия и FMA. https://dbarchive.biosciencedbc.jp/en/bodyparts3d/download.html\n- Human Reference Atlas — происхождение референсных органов. https://humanatlas.io/3d-reference-library\n- OpenStax Anatomy & Physiology 2e — учебный контекст периферической нервной системы. https://openstax.org/books/anatomy-and-physiology-2e/pages/13-4-the-peripheral-nervous-system\n')
    write('PROGRESS.md','# Контрольная точка V7\n\nЗавершены пофайловая машинная проверка, реестр геометрии, сбор покрытия по системам, региональная навигация и сцена зрительного пути до трактов. В Chrome выполнены загрузка сцен, выбор региона, проверка пяти целей экзамена в сцене зрительного пути, прежние тесты профиля, общих слоёв, среза сосуда и сохранения камеры. Клиническая рецензия и проверка на физическом телефоне остаются открытыми.\n')
    write('NEXT_STEPS.md','# Следующий этап\n\n1. Создать версионное сопоставление терминов TA2 и TNA с FMA и UBERON с отдельным статусом неопределённости. Начать с ЧН I–XII, зрительного пути и глазничных ветвей.\n2. Для каждого региона дополнить границы, фасциальные пространства, взаимоотношения и отдельные источники проверки.\n3. Сверить альтернативные модели по исходным аннотациям и экспертной оценке, сохраняя исходные идентификаторы.\n4. Добавлять гистологические изображения и эмбриональные стадии вместе с идентификаторами образцов, масштабом и лицензией.\n5. Проверить мобильные устройства, провести независимую научную рецензию и повторить технический аудит.\n')
    print({k:v for k,v in c.items() if k not in ('files_identical_payload_groups','counts_by_system')})
if __name__=='__main__':main()
