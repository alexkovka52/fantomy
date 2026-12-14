"use strict";
// The GLB node remains the identity. A label never supplies a landmark or a transform.
// TA2 1684 and 1686. Use only the single vertebra named by HRA.
 // Do not infer adjacent vertebrae or silently map a transitional L6 to L5.
function labelDisc10(e){
 const match=/^(nucleus pulposus of )?intervertebral disk of (axis|([a-z]+) (cervical|thoracic|lumbar) vertebra)$/.exec(e.en);
 if(!match)return;
 const n='first second third fourth fifth sixth seventh eighth ninth tenth eleventh twelfth'.split(' ').indexOf(match[3])+1;
 const level=match[2]==='axis'?'C2':n?match[4][0].toUpperCase()+n:'';
 if(!level||level==='L6'||!e.ontology||e.ontology==='-')return;
 const words=match[1]?['Студенистое ядро','Nucleul pulpos','Nucleus pulposus']:['Межпозвоночный диск','Discul intervertebral','Discus intervertebralis'];
 [e.ru,e.ro,e.la]=words.map(w=>w+' · '+level);
 e.termSource='HRA + TA2 '+(match[1]?1686:1684);e.review9='editorial';
}
function vocabulary9(){
  const terms = new Map();
  function set(e, text, source='Fantomy · HRA / TA2'){
    if(!text)return;
    const [ru,ro,la,en]=text.split('|');
    Object.assign(e,{ru,ro,la,en:en||e.en,termSource:source,review9:'editorial'});
  }
  function dictionary(rows){
    for(const row of rows.trim().split('\n')){
      const [key,...parts]=row.trim().split('|');
      terms.set(key,parts.join('|'));
    }
  }
  dictionary(`
ovaryR9_0|Правый яичник|Ovarul drept|Ovarium dextrum
uterus_0|Брюшное отверстие маточной трубы|Orificiul abdominal al tubei uterine|Ostium abdominale tubae uterinae
uterus_3|Рога матки|Coarnele uterine|Cornua uteri|Uterine horns
uterus_4|Нижний сегмент матки|Segmentul inferior al uterului|Segmentum inferius uteri
uterus_8|Внутренний зев матки|Orificiul uterin intern|Ostium uteri internum
uterus_9|Наружный зев матки|Orificiul uterin extern|Ostium uteri externum
lung_27|Левый рожковидный хрящ|Cartilajul corniculat stâng|Cartilago corniculata sinistra
lung_28|Правый рожковидный хрящ|Cartilajul corniculat drept|Cartilago corniculata dextra
lung_29|Правый черпаловидный хрящ|Cartilajul aritenoid drept|Cartilago arytenoidea dextra
lung_30|Левый черпаловидный хрящ|Cartilajul aritenoid stâng|Cartilago arytenoidea sinistra
lung_37|Левый верхний долевой бронх|Bronhia lobară superioară stângă|Bronchus lobaris superior sinister
lung_38|Левый нижний долевой бронх|Bronhia lobară inferioară stângă|Bronchus lobaris inferior sinister
lung_50|Средний долевой бронх|Bronhia lobară mijlocie|Bronchus lobaris medius
lung_51|Правый верхний долевой бронх|Bronhia lobară superioară dreaptă|Bronchus lobaris superior dexter
lung_52|Правый нижний долевой бронх|Bronhia lobară inferioară dreaptă|Bronchus lobaris inferior dexter
lung_63|Хрящ бронха|Cartilaj bronșic|Cartilago bronchialis
lungM9_46|Язычковый бронх|Bronhia lingulară|Bronchus lingularis|Lingular bronchus
lungM9_52|Промежуточный бронх|Bronhia intermediară|Bronchus intermedius
lungM9_66|Бронх|Bronhie|Bronchus
lungM9_27|Трахея|Trahee|Trachea|Trachea
skin|Кожа|Piele|Cutis
sacrum|Крестец|Sacru|Os sacrum
coccyx|Копчик|Coccis|Os coccygis
sternum|Грудина|Stern|Sternum
manubrium|Рукоятка грудины|Manubriul sternului|Manubrium sterni
interventricular_septum|Межжелудочковая перегородка|Septul interventricular|Septum interventriculare
left_cardiac_atrium|Левое предсердие|Atriul stâng|Atrium sinistrum
right_cardiac_atrium|Правое предсердие|Atriul drept|Atrium dextrum
left_ventricle|Левый желудочек|Ventriculul stâng|Ventriculus sinister
right_ventricle|Правый желудочек|Ventriculul drept|Ventriculus dexter
aortic_valve|Клапан аорты|Valva aortică|Valva aortae
pulmonary_valve|Клапан лёгочного ствола|Valva trunchiului pulmonar|Valva trunci pulmonalis
mitral_valve|Митральный клапан|Valva mitrală|Valva mitralis
tricuspid_valve|Трёхстворчатый клапан|Valva tricuspidă|Valva tricuspidalis
papillary_muscle_of_heart_anterior|Передняя сосочковая мышца|Mușchiul papilar anterior|Musculus papillaris anterior
papillary_muscle_of_heart_anterolateral|Переднелатеральная сосочковая мышца|Mușchiul papilar anterolateral|Musculus papillaris anterolateralis
papillary_muscle_of_heart_medial|Медиальная сосочковая мышца|Mușchiul papilar medial|Musculus papillaris medialis
papillary_muscle_of_heart_posterior|Задняя сосочковая мышца|Mușchiul papilar posterior|Musculus papillaris posterior
papillary_muscle_of_heart_posteromedial|Заднемедиальная сосочковая мышца|Mușchiul papilar posteromedial|Musculus papillaris posteromedialis
left_ureter|Левый мочеточник|Ureterul stâng|Ureter sinister
right_ureter|Правый мочеточник|Ureterul drept|Ureter dexter
minor_calyx|Малая почечная чашечка|Calice renal mic|Calix renalis minor
major_calyx|Большая почечная чашечка|Calice renal mare|Calix renalis major
renal_papilla|Почечный сосочек|Papilă renală|Papilla renalis
renal_pelvis|Почечная лоханка|Pelvis renal|Pelvis renalis
fundus_of_urinary_bladder_dome|Купол мочевого пузыря|Domul vezicii urinare|Vertex vesicae|Dome of urinary bladder
fundus_of_urinary_bladder_base|Дно мочевого пузыря|Fundul vezicii urinare|Fundus vesicae
urinary_bladder_neck_smooth_muscle|Гладкая мышца шейки мочевого пузыря|Mușchiul neted al colului vezical|Musculus levis cervicis vesicae
trigone_of_urinary_bladder|Треугольник мочевого пузыря|Trigonul vezical|Trigonum vesicae
ureteral_orifice|Отверстие мочеточника|Orificiul ureteral|Ostium ureteris
gastric_surface_of_spleen|Желудочная поверхность селезёнки|Fața gastrică a splinei|Facies gastrica splenis
diaphragmatic_surface_of_spleen|Диафрагмальная поверхность селезёнки|Fața diafragmatică a splinei|Facies diaphragmatica splenis
colic_surface_of_spleen|Ободочная поверхность селезёнки|Fața colică a splinei|Facies colica splenis
hilum_of_spleen|Ворота селезёнки|Hilul splinei|Hilum splenis
renal_surface_of_spleen|Почечная поверхность селезёнки|Fața renală a splinei|Facies renalis splenis
thymus_lobe|Доля тимуса|Lob timic|Lobus thymi
left_uterine_artery|Левая маточная артерия|Artera uterină stângă|Arteria uterina sinistra
right_uterine_artery|Правая маточная артерия|Artera uterină dreaptă|Arteria uterina dextra
left_uterine_vein|Левая маточная вена|Vena uterină stângă|Vena uterina sinistra
right_uterine_vein|Правая маточная вена|Vena uterină dreaptă|Vena uterina dextra
pulmonary_trunk|Лёгочный ствол|Trunchiul pulmonar|Truncus pulmonalis
pulmonary_artery|Лёгочная артерия|Arteră pulmonară|Arteria pulmonalis
pulmonary_vein_sup|Верхняя лёгочная вена|Vena pulmonară superioară|Vena pulmonalis superior
pulmonary_vein_inf|Нижняя лёгочная вена|Vena pulmonară inferioară|Vena pulmonalis inferior
ascending_aorta|Восходящая аорта|Aorta ascendentă|Aorta ascendens
descending_aorta|Нисходящая аорта|Aorta descendentă|Aorta descendens
aortic_arch|Дуга аорты|Arcul aortei|Arcus aortae
superior_vena_cava|Верхняя полая вена|Vena cavă superioară|Vena cava superior
inferior_vena_cava|Нижняя полая вена|Vena cavă inferioară|Vena cava inferior
aqueous_humor|Водянистая влага|Umoarea apoasă|Humor aquosus
vitreous_humor|Стекловидное тело|Corpul vitros|Corpus vitreum
ora_serrata_of_retina|Зубчатый край сетчатки|Ora serată a retinei|Ora serrata
optic_disc|Диск зрительного нерва|Discul nervului optic|Discus nervi optici
corneo_scleral_junction|Лимб роговицы|Limbul cornean|Limbus corneae
ciliary_processes|Ресничные отростки|Procesele ciliare|Processus ciliares
schlemms_canal|Венозный синус склеры|Sinusul venos al sclerei|Sinus venosus sclerae
trabecular_meshwork|Трабекулярная сеть|Rețeaua trabeculară|Reticulum trabeculare
suspensory_ligament_of_lens|Ресничный поясок|Zonula ciliară|Zonula ciliaris
bulbar_conjunctiva|Конъюнктива глазного яблока|Conjunctiva bulbară|Conjunctiva bulbi
palpebral_conjunctiva_of_lower_eyelid|Конъюнктива нижнего века|Conjunctiva pleoapei inferioare|Conjunctiva palpebrae inferioris
palpebral_conjunctiva_of_upper_eyelid|Конъюнктива верхнего века|Conjunctiva pleoapei superioare|Conjunctiva palpebrae superioris
fat|Жировая ткань|Țesut adipos|Textus adiposus
areolar_tubercles|Бугорки околососкового кружка|Tuberculii areolei|Tubercula areolae
nipple|Сосок молочной железы|Mamelon|Papilla mammaria
areola|Околососковый кружок|Areolă mamară|Areola mammae
mammary_lobes|Доли молочной железы|Lobii glandei mamare|Lobi glandulae mammariae
main_lactiferous_ducts|Млечные протоки|Ductele lactifere|Ductus lactiferi
main_lactiferous_sinuses|Млечные синусы|Sinusurile lactifere|Sinus lactiferi
suspensory_ligaments|Подвешивающие связки молочной железы|Ligamentele suspensoare ale mamelei|Ligamenta suspensoria mammaria
optic_chiasm|Зрительный перекрёст|Chiasma optică|Chiasma opticum
olfactory_bulb|Обонятельная луковица|Bulbul olfactiv|Bulbus olfactorius
putamen|Скорлупа|Putamen|Putamen
corpus_callosum|Мозолистое тело|Corpul calos|Corpus callosum
optic_tract|Зрительный тракт|Tractul optic|Tractus opticus
precentral_gyrus|Предцентральная извилина|Girusul precentral|Gyrus precentralis
postcentral_gyrus|Постцентральная извилина|Girusul postcentral|Gyrus postcentralis
trochlear_groove|Блоковая борозда бедренной кости|Șanțul trohlear femural|Sulcus trochlearis femoris
`);
  const descriptors = [
    'Верхушечный|apicală|apicalis','Задний|posterioară|posterior','Передний|anterioară|anterior',
    'Латеральный|laterală|lateralis','Медиальный|medială|medialis','Верхний|superioară|superior',
    'Медиальный базальный|bazală medială|basalis medialis','Передний базальный|bazală anterioară|basalis anterior',
    'Латеральный базальный|bazală laterală|basalis lateralis','Задний базальный|bazală posterioară|basalis posterior',
    'Верхний язычковый|lingulară superioară|lingularis superior','Нижний язычковый|lingulară inferioară|lingularis inferior'
  ];
  for(const [side,ids] of [['L',[41,46,45,40,48,44,43,39,47,42]],['R',[55,62,59,58,57,61,54,53,60,56]]]){
    const left=side==='L';
    ids.forEach((n,i)=>{
      const [ru,ro,la]=descriptors[left&&[3,4].includes(i)?i+7:i].split('|');
      set(detailItems['lung_'+n],ru+' сегментарный бронх '+(left?'левого':'правого')+' лёгкого|Bronhia segmentară '+ro+' a plămânului '+(left?'stâng':'drept')+'|Bronchus segmentalis '+la+' pulmonis '+(left?'sinistri':'dextri'));
    });
    for(const i of left?[0,1,12]:[13,19,22,26])set(detailItems['lung_'+i],left?'Ворота левого лёгкого|Hilul plămânului stâng|Hilum pulmonis sinistri':'Ворота правого лёгкого|Hilul plămânului drept|Hilum pulmonis dextri');
    for(const [i,part] of ['Ампула|Ampula|Ampulla','Перешеек|Istmul|Isthmus','Бахромки|Fimbriile|Fimbriae','Воронка|Infundibulul|Infundibulum'].entries()){
      const [ru,ro,la]=part.split('|');
      set(detailItems[(left?'tube_':'tubeR9_')+i],ru+(left?' левой':' правой')+' маточной трубы|'+ro+' tubei uterine '+(left?'stângi':'drepte')+'|'+la+' tubae uterinae '+(left?'sinistrae':'dextrae'));
    }
  }
  const keyOf=e=>(e.node||'').replace(/^(VH_[FM]|Allen)_/,'').replace(/_[LR](?=_|$)/g,'').replace(/_[a-k]$/,'').replace(/_of_(right|left)_/,'_of_').replace(/^heart_([a-z]+_ventricle)$/,'$1');
  for (const e of universe4){
    if(!e.node||index.has(e.id))continue;
    const k=keyOf(e);
    if(terms.has(k)||terms.has(e.id))set(e,terms.get(e.id)||terms.get(k));
    if(k.startsWith('papillary_muscle_of_heart_')){
      const suffix={ant:'anterior',antlat:'anterolateral',pos:'posterior',posmed:'posteromedial',med:'medial'}[k.split('_').at(-1)];
      if(suffix)set(e,terms.get('papillary_muscle_of_heart_'+suffix));
    }
    const bone={ilium:['подвздошной','iliac','ossis ilii'],pubis:['лобковой','pubian','ossis pubis'],ischium:['седалищной','ischiatic','ossis ischii']}[k.split('_')[0]];
    if(bone){
      const sp=k.includes('spongy');
      set(e,(sp?'Губчатое':'Компактное')+' вещество '+bone[0]+' кости|Substanța '+(sp?'spongioasă':'compactă')+' a osului '+bone[1]+'|Substantia '+(sp?'spongiosa ':'compacta ')+bone[2]);
    }
  }
  const dictionary9=new Map();
  for(const key of ['knee','eye','kidney','lung'])for(const id of detailGroups[key].ids){
    const e=model4(id);
    if(e.la&&e.ro&&e.ru)dictionary9.set(key==='lung'?e.ontology:keyOf(e),[e.ru,e.ro,e.la].join('|'));
  }
  for(const e of universe4){
    if(e.pack&&!e.ru)set(e,dictionary9.get(e.g==='lungM9'?e.ontology:keyOf(e)));
    if(e.g==='lungM9'&&e.node.includes('hilum'))set(e,e.node.endsWith('_L')?'Ворота левого лёгкого|Hilul plămânului stâng|Hilum pulmonis sinistri':'Ворота правого лёгкого|Hilul plămânului drept|Hilum pulmonis dextri');
    if(/^(VH_[FM]_|Allen_|SBU_|NIH_)/.test(e.en))e.en='';
    if(!e.en&&e.node?.startsWith('Allen_'))e.en=keyOf(e).replaceAll('_',' ');
    const match=taLookup9[e.id];
    if(match){e.taCandidate=match[0];if(!e.la){e.la=match[1]+(match[2]==='left'?' · L':match[2]==='right'?' · R':'');e.review9='candidate';e.termSource='TA2 · '+match[0]}}
    if(e.g==='lung'||e.g==='lungM9'){
      const left=/left|_L$|lingul/i.test(e.node);
      e.tint9=e.node.includes('bronchopulmonary')?(left?[.79,.48,.52]:[.81,.54,.46]):[.76,.77,.68];
    }
    if(e.layer==='vessel')e.tint9=/vein|vena_cava|venous/i.test(e.node)?[.33,.57,.83]:[.83,.34,.34];
  }

  const bodyTerms9={
 "inferior oblique": [
  "Нижняя косая мышца глаза",
  "Mușchiul oblic inferior al ochiului",
  "Musculus obliquus inferior bulbi"
 ],
 "inferior rectus": [
  "Нижняя прямая мышца глаза",
  "Mușchiul drept inferior al ochiului",
  "Musculus rectus inferior bulbi"
 ],
 "lateral rectus": [
  "Латеральная прямая мышца глаза",
  "Mușchiul drept lateral al ochiului",
  "Musculus rectus lateralis bulbi"
 ],
 "levator palpebrae superioris": [
  "Мышца, поднимающая верхнее веко",
  "Mușchiul ridicător al pleoapei superioare",
  "Musculus levator palpebrae superioris"
 ],
 "medial rectus": [
  "Медиальная прямая мышца глаза",
  "Mușchiul drept medial al ochiului",
  "Musculus rectus medialis bulbi"
 ],
 "superior oblique": [
  "Верхняя косая мышца глаза",
  "Mușchiul oblic superior al ochiului",
  "Musculus obliquus superior bulbi"
 ],
 "superior rectus": [
  "Верхняя прямая мышца глаза",
  "Mușchiul drept superior al ochiului",
  "Musculus rectus superior bulbi"
 ],
 "abductor digiti minimi of foot": [
  "Мышца, отводящая мизинец стопы",
  "Mușchiul abductor al degetului mic al piciorului",
  "Musculus abductor digiti minimi pedis"
 ],
 "flexor digiti minimi brevis of foot": [
  "Короткий сгибатель мизинца стопы",
  "Mușchiul flexor scurt al degetului mic al piciorului",
  "Musculus flexor digiti minimi brevis pedis"
 ],
 "opponens digiti minimi of foot": [
  "Мышца, противопоставляющая мизинец стопы",
  "Mușchiul opozant al degetului mic al piciorului",
  "Musculus opponens digiti minimi pedis"
 ],
 "abductor hallucis": [
  "Мышца, отводящая большой палец стопы",
  "Mușchiul abductor al halucelui",
  "Musculus abductor hallucis"
 ],
 "adductor brevis": [
  "Короткая приводящая мышца",
  "Mușchiul adductor scurt",
  "Musculus adductor brevis"
 ],
 "adductor longus": [
  "Длинная приводящая мышца",
  "Mușchiul adductor lung",
  "Musculus adductor longus"
 ],
 "adductor magnus": [
  "Большая приводящая мышца",
  "Mușchiul adductor mare",
  "Musculus adductor magnus"
 ],
 "adductor minimus": [
  "Малая приводящая мышца",
  "Mușchiul adductor mic",
  "Musculus adductor minimus"
 ],
 "extensor digitorum longus": [
  "Длинный разгибатель пальцев стопы",
  "Mușchiul extensor lung al degetelor",
  "Musculus extensor digitorum longus"
 ],
 "extensor hallucis brevis": [
  "Короткий разгибатель большого пальца стопы",
  "Mușchiul extensor scurt al halucelui",
  "Musculus extensor hallucis brevis"
 ],
 "extensor hallucis longus": [
  "Длинный разгибатель большого пальца стопы",
  "Mușchiul extensor lung al halucelui",
  "Musculus extensor hallucis longus"
 ],
 "fibularis brevis": [
  "Короткая малоберцовая мышца",
  "Mușchiul fibular scurt",
  "Musculus fibularis brevis"
 ],
 "fibularis longus": [
  "Длинная малоберцовая мышца",
  "Mușchiul fibular lung",
  "Musculus fibularis longus"
 ],
 "fibularis tertius": [
  "Третья малоберцовая мышца",
  "Mușchiul fibular al treilea",
  "Musculus fibularis tertius"
 ],
 "flexor accessorius": [
  "Квадратная мышца подошвы",
  "Mușchiul pătrat plantar",
  "Musculus quadratus plantae"
 ],
 "flexor digitorum brevis": [
  "Короткий сгибатель пальцев стопы",
  "Mușchiul flexor scurt al degetelor",
  "Musculus flexor digitorum brevis"
 ],
 "flexor digitorum longus": [
  "Длинный сгибатель пальцев стопы",
  "Mușchiul flexor lung al degetelor",
  "Musculus flexor digitorum longus"
 ],
 "flexor hallucis longus": [
  "Длинный сгибатель большого пальца стопы",
  "Mușchiul flexor lung al halucelui",
  "Musculus flexor hallucis longus"
 ],
 "gemellus inferior": [
  "Нижняя близнецовая мышца",
  "Mușchiul gemen inferior",
  "Musculus gemellus inferior"
 ],
 "gemellus superior": [
  "Верхняя близнецовая мышца",
  "Mușchiul gemen superior",
  "Musculus gemellus superior"
 ],
 "gluteus maximus": [
  "Большая ягодичная мышца",
  "Mușchiul fesier mare",
  "Musculus gluteus maximus"
 ],
 "gluteus medius": [
  "Средняя ягодичная мышца",
  "Mușchiul fesier mijlociu",
  "Musculus gluteus medius"
 ],
 "gluteus minimus": [
  "Малая ягодичная мышца",
  "Mușchiul fesier mic",
  "Musculus gluteus minimus"
 ],
 "gracilis": [
  "Тонкая мышца",
  "Mușchiul gracilis",
  "Musculus gracilis"
 ],
 "iliacus": [
  "Подвздошная мышца",
  "Mușchiul iliac",
  "Musculus iliacus"
 ],
 "obturator externus": [
  "Наружная запирательная мышца",
  "Mușchiul obturator extern",
  "Musculus obturator externus"
 ],
 "obturator internus": [
  "Внутренняя запирательная мышца",
  "Mușchiul obturator intern",
  "Musculus obturator internus"
 ],
 "pectineus": [
  "Гребенчатая мышца",
  "Mușchiul pectineu",
  "Musculus pectineus"
 ],
 "piriformis": [
  "Грушевидная мышца",
  "Mușchiul piriform",
  "Musculus piriformis"
 ],
 "plantaris": [
  "Подошвенная мышца",
  "Mușchiul plantar",
  "Musculus plantaris"
 ],
 "popliteus": [
  "Подколенная мышца",
  "Mușchiul popliteu",
  "Musculus popliteus"
 ],
 "psoas major": [
  "Большая поясничная мышца",
  "Mușchiul psoas mare",
  "Musculus psoas major"
 ],
 "quadratus femoris": [
  "Квадратная мышца бедра",
  "Mușchiul pătrat femural",
  "Musculus quadratus femoris"
 ],
 "rectus femoris": [
  "Прямая мышца бедра",
  "Mușchiul drept femural",
  "Musculus rectus femoris"
 ],
 "sartorius": [
  "Портняжная мышца",
  "Mușchiul croitor",
  "Musculus sartorius"
 ],
 "semimembranosus": [
  "Полуперепончатая мышца",
  "Mușchiul semimembranos",
  "Musculus semimembranosus"
 ],
 "semitendinosus": [
  "Полусухожильная мышца",
  "Mușchiul semitendinos",
  "Musculus semitendinosus"
 ],
 "soleus": [
  "Камбаловидная мышца",
  "Mușchiul solear",
  "Musculus soleus"
 ],
 "tensor fasciae latae": [
  "Напрягатель широкой фасции",
  "Mușchiul tensor al fasciei lata",
  "Musculus tensor fasciae latae"
 ],
 "tibialis anterior": [
  "Передняя большеберцовая мышца",
  "Mușchiul tibial anterior",
  "Musculus tibialis anterior"
 ],
 "tibialis posterior": [
  "Задняя большеберцовая мышца",
  "Mușchiul tibial posterior",
  "Musculus tibialis posterior"
 ],
 "vastus intermedius": [
  "Промежуточная широкая мышца бедра",
  "Mușchiul vast intermediar",
  "Musculus vastus intermedius"
 ],
 "vastus lateralis": [
  "Латеральная широкая мышца бедра",
  "Mușchiul vast lateral",
  "Musculus vastus lateralis"
 ],
 "vastus medialis": [
  "Медиальная широкая мышца бедра",
  "Mușchiul vast medial",
  "Musculus vastus medialis"
 ],
 "abdominal part of pectoralis major": [
  "Брюшная часть большой грудной мышцы",
  "Partea abdominală a mușchiului pectoral mare",
  "Pars abdominalis musculi pectoralis majoris"
 ],
 "coccygeus": [
  "Копчиковая мышца",
  "Mușchiul coccigian",
  "Musculus coccygeus"
 ],
 "external anal sphincter": [
  "Наружный сфинктер заднего прохода",
  "Mușchiul sfincter anal extern",
  "Musculus sphincter ani externus"
 ],
 "external intercostal": [
  "Наружные межрёберные мышцы",
  "Mușchii intercostali externi",
  "Musculi intercostales externi"
 ],
 "external oblique": [
  "Наружная косая мышца живота",
  "Mușchiul oblic extern al abdomenului",
  "Musculus obliquus externus abdominis"
 ],
 "iliococcygeus": [
  "Подвздошно-копчиковая мышца",
  "Mușchiul iliococcigian",
  "Musculus iliococcygeus"
 ],
 "innermost intercostal": [
  "Самые внутренние межрёберные мышцы",
  "Mușchii intercostali intimi",
  "Musculi intercostales intimi"
 ],
 "internal intercostal": [
  "Внутренние межрёберные мышцы",
  "Mușchii intercostali interni",
  "Musculi intercostales interni"
 ],
 "pectoralis minor": [
  "Малая грудная мышца",
  "Mușchiul pectoral mic",
  "Musculus pectoralis minor"
 ],
 "pubococcygeus": [
  "Лобково-копчиковая мышца",
  "Mușchiul pubococcigian",
  "Musculus pubococcygeus"
 ],
 "puborectalis": [
  "Лобково-прямокишечная мышца",
  "Mușchiul puborectal",
  "Musculus puborectalis"
 ],
 "serratus anterior": [
  "Передняя зубчатая мышца",
  "Mușchiul dințat anterior",
  "Musculus serratus anterior"
 ],
 "subclavius": [
  "Подключичная мышца",
  "Mușchiul subclavicular",
  "Musculus subclavius"
 ],
 "transversus thoracis": [
  "Поперечная мышца груди",
  "Mușchiul transvers al toracelui",
  "Musculus transversus thoracis"
 ],
 "sternocostal part of pectoralis major": [
  "Грудино-рёберная часть большой грудной мышцы",
  "Partea sternocostală a mușchiului pectoral mare",
  "Pars sternocostalis musculi pectoralis majoris"
 ],
 "abductor digiti minimi of hand": [
  "Мышца, отводящая мизинец кисти",
  "Mușchiul abductor al degetului mic al mâinii",
  "Musculus abductor digiti minimi manus"
 ],
 "flexor pollicis brevis": [
  "Короткий сгибатель большого пальца кисти",
  "Mușchiul flexor scurt al policelui",
  "Musculus flexor pollicis brevis"
 ],
 "flexor digiti minimi brevis of hand": [
  "Короткий сгибатель мизинца кисти",
  "Mușchiul flexor scurt al degetului mic al mâinii",
  "Musculus flexor digiti minimi brevis manus"
 ],
 "extensor carpi ulnaris": [
  "Локтевой разгибатель запястья",
  "Mușchiul extensor ulnar al carpului",
  "Musculus extensor carpi ulnaris"
 ],
 "flexor digitorum superficialis": [
  "Поверхностный сгибатель пальцев",
  "Mușchiul flexor superficial al degetelor",
  "Musculus flexor digitorum superficialis"
 ],
 "opponens digiti minimi of hand": [
  "Мышца, противопоставляющая мизинец кисти",
  "Mușchiul opozant al degetului mic al mâinii",
  "Musculus opponens digiti minimi manus"
 ],
 "abductor pollicis brevis": [
  "Короткая мышца, отводящая большой палец кисти",
  "Mușchiul abductor scurt al policelui",
  "Musculus abductor pollicis brevis"
 ],
 "abductor pollicis longus": [
  "Длинная мышца, отводящая большой палец кисти",
  "Mușchiul abductor lung al policelui",
  "Musculus abductor pollicis longus"
 ],
 "anconeus": [
  "Локтевая мышца",
  "Mușchiul anconeu",
  "Musculus anconeus"
 ],
 "brachialis": [
  "Плечевая мышца",
  "Mușchiul brahial",
  "Musculus brachialis"
 ],
 "brachioradialis": [
  "Плечелучевая мышца",
  "Mușchiul brahioradial",
  "Musculus brachioradialis"
 ],
 "coracobrachialis": [
  "Клювовидно-плечевая мышца",
  "Mușchiul coracobrahial",
  "Musculus coracobrachialis"
 ],
 "extensor carpi radialis brevis": [
  "Короткий лучевой разгибатель запястья",
  "Mușchiul extensor radial scurt al carpului",
  "Musculus extensor carpi radialis brevis"
 ],
 "extensor carpi radialis longus": [
  "Длинный лучевой разгибатель запястья",
  "Mușchiul extensor radial lung al carpului",
  "Musculus extensor carpi radialis longus"
 ],
 "extensor digiti minimi": [
  "Разгибатель мизинца",
  "Mușchiul extensor al degetului mic",
  "Musculus extensor digiti minimi"
 ],
 "extensor digitorum": [
  "Разгибатель пальцев",
  "Mușchiul extensor al degetelor",
  "Musculus extensor digitorum"
 ],
 "extensor indicis": [
  "Разгибатель указательного пальца",
  "Mușchiul extensor al indexului",
  "Musculus extensor indicis"
 ],
 "extensor pollicis brevis": [
  "Короткий разгибатель большого пальца кисти",
  "Mușchiul extensor scurt al policelui",
  "Musculus extensor pollicis brevis"
 ],
 "extensor pollicis longus": [
  "Длинный разгибатель большого пальца кисти",
  "Mușchiul extensor lung al policelui",
  "Musculus extensor pollicis longus"
 ],
 "flexor carpi radialis": [
  "Лучевой сгибатель запястья",
  "Mușchiul flexor radial al carpului",
  "Musculus flexor carpi radialis"
 ],
 "flexor digitorum profundus": [
  "Глубокий сгибатель пальцев",
  "Mușchiul flexor profund al degetelor",
  "Musculus flexor digitorum profundus"
 ],
 "flexor pollicis longus": [
  "Длинный сгибатель большого пальца кисти",
  "Mușchiul flexor lung al policelui",
  "Musculus flexor pollicis longus"
 ],
 "opponens pollicis": [
  "Мышца, противопоставляющая большой палец кисти",
  "Mușchiul opozant al policelui",
  "Musculus opponens pollicis"
 ],
 "palmaris longus": [
  "Длинная ладонная мышца",
  "Mușchiul palmar lung",
  "Musculus palmaris longus"
 ],
 "pronator quadratus": [
  "Квадратный пронатор",
  "Mușchiul pronator pătrat",
  "Musculus pronator quadratus"
 ],
 "supinator": [
  "Супинатор",
  "Mușchiul supinator",
  "Musculus supinator"
 ],
 "teres major": [
  "Большая круглая мышца",
  "Mușchiul rotund mare",
  "Musculus teres major"
 ],
 "digastric": [
  "Двубрюшная мышца",
  "Mușchiul digastric",
  "Musculus digastricus"
 ],
 "inferior oblique part of longus colli": [
  "Нижняя косая часть длинной мышцы шеи",
  "Partea oblică inferioară a mușchiului lung al gâtului",
  "Pars obliqua inferior musculi longi colli"
 ],
 "platysma": [
  "Подкожная мышца шеи",
  "Platisma",
  "Platysma"
 ],
 "geniohyoid": [
  "Подбородочно-подъязычная мышца",
  "Mușchiul geniohioidian",
  "Musculus geniohyoideus"
 ],
 "longus capitis": [
  "Длинная мышца головы",
  "Mușchiul lung al capului",
  "Musculus longus capitis"
 ],
 "mylohyoid": [
  "Челюстно-подъязычная мышца",
  "Mușchiul milohioidian",
  "Musculus mylohyoideus"
 ],
 "obliquus capitis inferior": [
  "Нижняя косая мышца головы",
  "Mușchiul oblic inferior al capului",
  "Musculus obliquus capitis inferior"
 ],
 "obliquus capitis superior": [
  "Верхняя косая мышца головы",
  "Mușchiul oblic superior al capului",
  "Musculus obliquus capitis superior"
 ],
 "omohyoid": [
  "Лопаточно-подъязычная мышца",
  "Mușchiul omohioidian",
  "Musculus omohyoideus"
 ],
 "rectus capitis anterior": [
  "Передняя прямая мышца головы",
  "Mușchiul drept anterior al capului",
  "Musculus rectus capitis anterior"
 ],
 "rectus capitis posterior major": [
  "Большая задняя прямая мышца головы",
  "Mușchiul drept posterior mare al capului",
  "Musculus rectus capitis posterior major"
 ],
 "rectus capitis posterior minor": [
  "Малая задняя прямая мышца головы",
  "Mușchiul drept posterior mic al capului",
  "Musculus rectus capitis posterior minor"
 ],
 "rectus capitis lateralis": [
  "Латеральная прямая мышца головы",
  "Mușchiul drept lateral al capului",
  "Musculus rectus capitis lateralis"
 ],
 "scalenus anterior": [
  "Передняя лестничная мышца",
  "Mușchiul scalen anterior",
  "Musculus scalenus anterior"
 ],
 "scalenus medius": [
  "Средняя лестничная мышца",
  "Mușchiul scalen mijlociu",
  "Musculus scalenus medius"
 ],
 "scalenus posterior": [
  "Задняя лестничная мышца",
  "Mușchiul scalen posterior",
  "Musculus scalenus posterior"
 ],
 "sternocleidomastoid": [
  "Грудино-ключично-сосцевидная мышца",
  "Mușchiul sternocleidomastoidian",
  "Musculus sternocleidomastoideus"
 ],
 "sternohyoid": [
  "Грудино-подъязычная мышца",
  "Mușchiul sternohioidian",
  "Musculus sternohyoideus"
 ],
 "sternothyroid": [
  "Грудино-щитовидная мышца",
  "Mușchiul sternotiroidian",
  "Musculus sternothyroideus"
 ],
 "stylohyoid": [
  "Шилоподъязычная мышца",
  "Mușchiul stilohioidian",
  "Musculus stylohyoideus"
 ],
 "thyrohyoid": [
  "Щитоподъязычная мышца",
  "Mușchiul tirohioidian",
  "Musculus thyrohyoideus"
 ],
 "superior oblique part of longus colli": [
  "Верхняя косая часть длинной мышцы шеи",
  "Partea oblică superioară a mușchiului lung al gâtului",
  "Pars obliqua superior musculi longi colli"
 ],
 "vertical intermediate part of longus colli": [
  "Вертикальная часть длинной мышцы шеи",
  "Partea verticală a mușchiului lung al gâtului",
  "Pars verticalis musculi longi colli"
 ],
 "genioglossus": [
  "Подбородочно-язычная мышца",
  "Mușchiul genioglos",
  "Musculus genioglossus"
 ],
 "hyoglossus": [
  "Подъязычно-язычная мышца",
  "Mușchiul hioglos",
  "Musculus hyoglossus"
 ],
 "inferior pharyngeal constrictor": [
  "Нижний констриктор глотки",
  "Mușchiul constrictor inferior al faringelui",
  "Musculus constrictor pharyngis inferior"
 ],
 "levator veli palatini": [
  "Мышца, поднимающая нёбную занавеску",
  "Mușchiul ridicător al vălului palatin",
  "Musculus levator veli palatini"
 ],
 "middle pharyngeal constrictor": [
  "Средний констриктор глотки",
  "Mușchiul constrictor mijlociu al faringelui",
  "Musculus constrictor pharyngis medius"
 ],
 "palatopharyngeus": [
  "Нёбно-глоточная мышца",
  "Mușchiul palatofaringian",
  "Musculus palatopharyngeus"
 ],
 "salpingopharyngeus": [
  "Трубно-глоточная мышца",
  "Mușchiul salpingofaringian",
  "Musculus salpingopharyngeus"
 ],
 "stylopharyngeus": [
  "Шилоглоточная мышца",
  "Mușchiul stilofaringian",
  "Musculus stylopharyngeus"
 ],
 "superior pharyngeal constrictor": [
  "Верхний констриктор глотки",
  "Mușchiul constrictor superior al faringelui",
  "Musculus constrictor pharyngis superior"
 ],
 "tensor veli palatini": [
  "Мышца, напрягающая нёбную занавеску",
  "Mușchiul tensor al vălului palatin",
  "Musculus tensor veli palatini"
 ],
 "uvular": [
  "Мышца язычка",
  "Mușchiul uvulei",
  "Musculus uvulae"
 ],
 "aryepiglotticus": [
  "Черпалонадгортанная мышца",
  "Mușchiul aritenoepiglotic",
  "Musculus aryepiglotticus"
 ],
 "lateral crico-arytenoid": [
  "Латеральная перстнечерпаловидная мышца",
  "Mușchiul cricoaritenoidian lateral",
  "Musculus cricoarytenoideus lateralis"
 ],
 "oblique arytenoid": [
  "Косая черпаловидная мышца",
  "Mușchiul aritenoidian oblic",
  "Musculus arytenoideus obliquus"
 ],
 "oblique part of cricothyroid": [
  "Косая часть перстнещитовидной мышцы",
  "Partea oblică a mușchiului cricotiroidian",
  "Pars obliqua musculi cricothyroidei"
 ],
 "posterior crico-arytenoid": [
  "Задняя перстнечерпаловидная мышца",
  "Mușchiul cricoaritenoidian posterior",
  "Musculus cricoarytenoideus posterior"
 ],
 "straight part of cricothyroid": [
  "Прямая часть перстнещитовидной мышцы",
  "Partea dreaptă a mușchiului cricotiroidian",
  "Pars recta musculi cricothyroidei"
 ],
 "thyro-arytenoid": [
  "Щиточерпаловидная мышца",
  "Mușchiul tiroaritenoidian",
  "Musculus thyroarytenoideus"
 ],
 "vocalis": [
  "Голосовая мышца",
  "Mușchiul vocal",
  "Musculus vocalis"
 ],
 "transverse arytenoid": [
  "Поперечная черпаловидная мышца",
  "Mușchiul aritenoidian transvers",
  "Musculus arytenoideus transversus"
 ],
 "first lumbrical of foot": [
  "Червеобразная мышца стопы I",
  "Mușchiul lombrical al piciorului I",
  "Musculus lumbricalis pedis I"
 ],
 "first plantar interosseous of foot": [
  "Подошвенная межкостная мышца I",
  "Mușchiul interosos plantar I",
  "Musculus interosseus plantaris I"
 ],
 "second lumbrical of foot": [
  "Червеобразная мышца стопы II",
  "Mușchiul lombrical al piciorului II",
  "Musculus lumbricalis pedis II"
 ],
 "second plantar interosseous of foot": [
  "Подошвенная межкостная мышца II",
  "Mușchiul interosos plantar II",
  "Musculus interosseus plantaris II"
 ],
 "third lumbrical of foot": [
  "Червеобразная мышца стопы III",
  "Mușchiul lombrical al piciorului III",
  "Musculus lumbricalis pedis III"
 ],
 "third plantar interosseous of foot": [
  "Подошвенная межкостная мышца III",
  "Mușchiul interosos plantar III",
  "Musculus interosseus plantaris III"
 ],
 "fourth lumbrical of foot": [
  "Червеобразная мышца стопы IV",
  "Mușchiul lombrical al piciorului IV",
  "Musculus lumbricalis pedis IV"
 ],
 "humeral head of flexor carpi ulnaris": [
  "Плечевая головка локтевого сгибателя запястья",
  "Capul humeral al flexorului ulnar al carpului",
  "Caput humerale musculi flexoris carpi ulnaris"
 ],
 "ulnar head of flexor carpi ulnaris": [
  "Локтевая головка локтевого сгибателя запястья",
  "Capul ulnar al flexorului ulnar al carpului",
  "Caput ulnare musculi flexoris carpi ulnaris"
 ],
 "humeral head of pronator teres": [
  "Плечевая головка круглого пронатора",
  "Capul humeral al pronatorului rotund",
  "Caput humerale musculi pronatoris teretis"
 ],
 "ulnar head of pronator teres": [
  "Локтевая головка круглого пронатора",
  "Capul ulnar al pronatorului rotund",
  "Caput ulnare musculi pronatoris teretis"
 ],
 "lumbar rotator": [
  "Поясничная мышца-вращатель",
  "Mușchi rotator lombar",
  "Musculus rotator lumborum"
 ],
 "cervical rotator": [
  "Шейная мышца-вращатель",
  "Mușchi rotator cervical",
  "Musculus rotator cervicis"
 ],
 "thoracic rotator": [
  "Грудная мышца-вращатель",
  "Mușchi rotator toracic",
  "Musculus rotator thoracis"
 ],
 "iliocostalis cervicis": [
  "Подвздошно-рёберная мышца шеи",
  "Mușchiul iliocostal cervical",
  "Musculus iliocostalis cervicis"
 ],
 "iliocostalis thoracis": [
  "Подвздошно-рёберная мышца груди",
  "Mușchiul iliocostal toracic",
  "Musculus iliocostalis thoracis"
 ],
 "levator scapulae": [
  "Мышца, поднимающая лопатку",
  "Mușchiul ridicător al scapulei",
  "Musculus levator scapulae"
 ],
 "longissimus capitis": [
  "Длиннейшая мышца головы",
  "Mușchiul lung dorsal al capului",
  "Musculus longissimus capitis"
 ],
 "longissimus cervicis": [
  "Длиннейшая мышца шеи",
  "Mușchiul lung dorsal al gâtului",
  "Musculus longissimus cervicis"
 ],
 "semispinalis cervicis": [
  "Полуостистая мышца шеи",
  "Mușchiul semispinal cervical",
  "Musculus semispinalis cervicis"
 ],
 "semispinalis thoracis": [
  "Полуостистая мышца груди",
  "Mușchiul semispinal toracic",
  "Musculus semispinalis thoracis"
 ],
 "spinalis": [
  "Остистая мышца",
  "Mușchiul spinal",
  "Musculus spinalis"
 ],
 "spinalis thoracis": [
  "Остистая мышца груди",
  "Mușchiul spinal toracic",
  "Musculus spinalis thoracis"
 ],
 "splenius cervicis": [
  "Ременная мышца шеи",
  "Mușchiul splenius al gâtului",
  "Musculus splenius cervicis"
 ],
 "lateral lumbar intertransversarius": [
  "Латеральная межпоперечная мышца поясницы",
  "Mușchiul intertransversar lombar lateral",
  "Musculus intertransversarius lateralis lumborum"
 ],
 "medial lumbar intertransversarius": [
  "Медиальная межпоперечная мышца поясницы",
  "Mușchiul intertransversar lombar medial",
  "Musculus intertransversarius medialis lumborum"
 ],
 "set of anterior cervical intertransversarii": [
  "Передние межпоперечные мышцы шеи",
  "Mușchii intertransversari anteriori cervicali",
  "Musculi intertransversarii anteriores cervicis"
 ],
 "set of posterior cervical intertransversarii": [
  "Задние межпоперечные мышцы шеи",
  "Mușchii intertransversari posteriori cervicali",
  "Musculi intertransversarii posteriores cervicis"
 ],
 "set of interspinales lumborum": [
  "Межостистые мышцы поясницы",
  "Mușchii interspinoși lombari",
  "Musculi interspinales lumborum"
 ],
 "interspinalis thoracis": [
  "Межостистая мышца груди",
  "Mușchi interspinos toracic",
  "Musculus interspinalis thoracis"
 ],
 "set of interspinales cervicis": [
  "Межостистые мышцы шеи",
  "Mușchii interspinoși cervicali",
  "Musculi interspinales cervicis"
 ],
 "hyoid bone": [
  "Подъязычная кость",
  "Osul hioid",
  "Os hyoideum"
 ],
 "hip bone": [
  "Тазовая кость",
  "Osul coxal",
  "Os coxae"
 ],
 "atlas": [
  "Атлант (C1)",
  "Atlas (C1)",
  "Atlas (C1)"
 ],
 "axis": [
  "Осевой позвонок (C2)",
  "Axis (C2)",
  "Axis (C2)"
 ],
 "ethmoid": [
  "Решётчатая кость",
  "Osul etmoid",
  "Os ethmoidale"
 ],
 "frontal bone": [
  "Лобная кость",
  "Osul frontal",
  "Os frontale"
 ],
 "inferior nasal concha": [
  "Нижняя носовая раковина",
  "Cornetul nazal inferior",
  "Concha nasalis inferior"
 ],
 "lacrimal bone": [
  "Слёзная кость",
  "Osul lacrimal",
  "Os lacrimale"
 ],
 "sesamoid bone of foot": [
  "Сесамовидная кость стопы",
  "Os sesamoid al piciorului",
  "Os sesamoideum pedis"
 ],
 "maxilla": [
  "Верхняя челюсть",
  "Maxilar",
  "Maxilla"
 ],
 "nasal bone": [
  "Носовая кость",
  "Osul nazal",
  "Os nasale"
 ],
 "palatine bone": [
  "Нёбная кость",
  "Osul palatin",
  "Os palatinum"
 ],
 "parietal bone": [
  "Теменная кость",
  "Osul parietal",
  "Os parietale"
 ],
 "temporal bone": [
  "Височная кость",
  "Osul temporal",
  "Os temporale"
 ],
 "zygomatic bone": [
  "Скуловая кость",
  "Osul zigomatic",
  "Os zygomaticum"
 ],
 "mandible": [
  "Нижняя челюсть",
  "Mandibulă",
  "Mandibula"
 ],
 "occipital bone": [
  "Затылочная кость",
  "Osul occipital",
  "Os occipitale"
 ],
 "sacrum": [
  "Крестец",
  "Sacru",
  "Os sacrum"
 ],
 "sphenoid bone": [
  "Клиновидная кость",
  "Osul sfenoid",
  "Os sphenoidale"
 ],
 "vomer": [
  "Сошник",
  "Vomer",
  "Vomer"
 ],
 "diaphragm": [
  "Диафрагма",
  "Diafragmă",
  "Diaphragma"
 ],
 "trachea": [
  "Трахея",
  "Trahee",
  "Trachea"
 ],
 "main bronchus": [
  "Главный бронх",
  "Bronhie principală",
  "Bronchus principalis"
 ],
 "main bronchus proper": [
  "Собственно главный бронх",
  "Bronhia principală propriu-zisă",
  "Bronchus principalis proprius"
 ],
 "first rib": [
  "Ребро I",
  "Coasta I",
  "Costa I"
 ],
 "first metacarpal bone": [
  "Пястная кость I",
  "Os metacarpian I",
  "Os metacarpale I"
 ],
 "first metatarsal bone": [
  "Плюсневая кость I",
  "Os metatarsian I",
  "Os metatarsale I"
 ],
 "first cervical vertebra": [
  "Шейный позвонок C1",
  "Vertebră cervicală C1",
  "Vertebra cervicalis C1"
 ],
 "first thoracic vertebra": [
  "Грудной позвонок T1",
  "Vertebră toracică T1",
  "Vertebra thoracica T1"
 ],
 "first lumbar vertebra": [
  "Поясничный позвонок L1",
  "Vertebră lombară L1",
  "Vertebra lumbalis L1"
 ],
 "second rib": [
  "Ребро II",
  "Coasta II",
  "Costa II"
 ],
 "second metacarpal bone": [
  "Пястная кость II",
  "Os metacarpian II",
  "Os metacarpale II"
 ],
 "second metatarsal bone": [
  "Плюсневая кость II",
  "Os metatarsian II",
  "Os metatarsale II"
 ],
 "second cervical vertebra": [
  "Шейный позвонок C2",
  "Vertebră cervicală C2",
  "Vertebra cervicalis C2"
 ],
 "second thoracic vertebra": [
  "Грудной позвонок T2",
  "Vertebră toracică T2",
  "Vertebra thoracica T2"
 ],
 "second lumbar vertebra": [
  "Поясничный позвонок L2",
  "Vertebră lombară L2",
  "Vertebra lumbalis L2"
 ],
 "third rib": [
  "Ребро III",
  "Coasta III",
  "Costa III"
 ],
 "third metacarpal bone": [
  "Пястная кость III",
  "Os metacarpian III",
  "Os metacarpale III"
 ],
 "third metatarsal bone": [
  "Плюсневая кость III",
  "Os metatarsian III",
  "Os metatarsale III"
 ],
 "third cervical vertebra": [
  "Шейный позвонок C3",
  "Vertebră cervicală C3",
  "Vertebra cervicalis C3"
 ],
 "third thoracic vertebra": [
  "Грудной позвонок T3",
  "Vertebră toracică T3",
  "Vertebra thoracica T3"
 ],
 "third lumbar vertebra": [
  "Поясничный позвонок L3",
  "Vertebră lombară L3",
  "Vertebra lumbalis L3"
 ],
 "fourth rib": [
  "Ребро IV",
  "Coasta IV",
  "Costa IV"
 ],
 "fourth metacarpal bone": [
  "Пястная кость IV",
  "Os metacarpian IV",
  "Os metacarpale IV"
 ],
 "fourth metatarsal bone": [
  "Плюсневая кость IV",
  "Os metatarsian IV",
  "Os metatarsale IV"
 ],
 "fourth cervical vertebra": [
  "Шейный позвонок C4",
  "Vertebră cervicală C4",
  "Vertebra cervicalis C4"
 ],
 "fourth thoracic vertebra": [
  "Грудной позвонок T4",
  "Vertebră toracică T4",
  "Vertebra thoracica T4"
 ],
 "fourth lumbar vertebra": [
  "Поясничный позвонок L4",
  "Vertebră lombară L4",
  "Vertebra lumbalis L4"
 ],
 "fifth rib": [
  "Ребро V",
  "Coasta V",
  "Costa V"
 ],
 "fifth metacarpal bone": [
  "Пястная кость V",
  "Os metacarpian V",
  "Os metacarpale V"
 ],
 "fifth metatarsal bone": [
  "Плюсневая кость V",
  "Os metatarsian V",
  "Os metatarsale V"
 ],
 "fifth cervical vertebra": [
  "Шейный позвонок C5",
  "Vertebră cervicală C5",
  "Vertebra cervicalis C5"
 ],
 "fifth thoracic vertebra": [
  "Грудной позвонок T5",
  "Vertebră toracică T5",
  "Vertebra thoracica T5"
 ],
 "fifth lumbar vertebra": [
  "Поясничный позвонок L5",
  "Vertebră lombară L5",
  "Vertebra lumbalis L5"
 ],
 "sixth rib": [
  "Ребро VI",
  "Coasta VI",
  "Costa VI"
 ],
 "sixth cervical vertebra": [
  "Шейный позвонок C6",
  "Vertebră cervicală C6",
  "Vertebra cervicalis C6"
 ],
 "sixth thoracic vertebra": [
  "Грудной позвонок T6",
  "Vertebră toracică T6",
  "Vertebra thoracica T6"
 ],
 "seventh rib": [
  "Ребро VII",
  "Coasta VII",
  "Costa VII"
 ],
 "seventh cervical vertebra": [
  "Шейный позвонок C7",
  "Vertebră cervicală C7",
  "Vertebra cervicalis C7"
 ],
 "seventh thoracic vertebra": [
  "Грудной позвонок T7",
  "Vertebră toracică T7",
  "Vertebra thoracica T7"
 ],
 "eighth rib": [
  "Ребро VIII",
  "Coasta VIII",
  "Costa VIII"
 ],
 "eighth thoracic vertebra": [
  "Грудной позвонок T8",
  "Vertebră toracică T8",
  "Vertebra thoracica T8"
 ],
 "ninth rib": [
  "Ребро IX",
  "Coasta IX",
  "Costa IX"
 ],
 "ninth thoracic vertebra": [
  "Грудной позвонок T9",
  "Vertebră toracică T9",
  "Vertebra thoracica T9"
 ],
 "tenth rib": [
  "Ребро X",
  "Coasta X",
  "Costa X"
 ],
 "tenth thoracic vertebra": [
  "Грудной позвонок T10",
  "Vertebră toracică T10",
  "Vertebra thoracica T10"
 ],
 "eleventh rib": [
  "Ребро XI",
  "Coasta XI",
  "Costa XI"
 ],
 "eleventh thoracic vertebra": [
  "Грудной позвонок T11",
  "Vertebră toracică T11",
  "Vertebra thoracica T11"
 ],
 "twelfth rib": [
  "Ребро XII",
  "Coasta XII",
  "Costa XII"
 ],
 "twelfth thoracic vertebra": [
  "Грудной позвонок T12",
  "Vertebră toracică T12",
  "Vertebra thoracica T12"
 ],
 "distal phalanx of thumb": [
  "Дистальная фаланга I пальца кисти",
  "Falanga distală a degetului I al mâinii",
  "Phalanx distalis digiti I manus"
 ],
 "distal phalanx of index finger": [
  "Дистальная фаланга II пальца кисти",
  "Falanga distală a degetului II al mâinii",
  "Phalanx distalis digiti II manus"
 ],
 "distal phalanx of middle finger": [
  "Дистальная фаланга III пальца кисти",
  "Falanga distală a degetului III al mâinii",
  "Phalanx distalis digiti III manus"
 ],
 "distal phalanx of ring finger": [
  "Дистальная фаланга IV пальца кисти",
  "Falanga distală a degetului IV al mâinii",
  "Phalanx distalis digiti IV manus"
 ],
 "distal phalanx of little finger": [
  "Дистальная фаланга V пальца кисти",
  "Falanga distală a degetului V al mâinii",
  "Phalanx distalis digiti V manus"
 ],
 "distal phalanx of big toe": [
  "Дистальная фаланга I пальца стопы",
  "Falanga distală a degetului I al piciorului",
  "Phalanx distalis digiti I pedis"
 ],
 "distal phalanx of second toe": [
  "Дистальная фаланга II пальца стопы",
  "Falanga distală a degetului II al piciorului",
  "Phalanx distalis digiti II pedis"
 ],
 "distal phalanx of third toe": [
  "Дистальная фаланга III пальца стопы",
  "Falanga distală a degetului III al piciorului",
  "Phalanx distalis digiti III pedis"
 ],
 "distal phalanx of fourth toe": [
  "Дистальная фаланга IV пальца стопы",
  "Falanga distală a degetului IV al piciorului",
  "Phalanx distalis digiti IV pedis"
 ],
 "distal phalanx of little toe": [
  "Дистальная фаланга V пальца стопы",
  "Falanga distală a degetului V al piciorului",
  "Phalanx distalis digiti V pedis"
 ],
 "middle phalanx of index finger": [
  "Средняя фаланга II пальца кисти",
  "Falanga mijlocie a degetului II al mâinii",
  "Phalanx media digiti II manus"
 ],
 "middle phalanx of middle finger": [
  "Средняя фаланга III пальца кисти",
  "Falanga mijlocie a degetului III al mâinii",
  "Phalanx media digiti III manus"
 ],
 "middle phalanx of ring finger": [
  "Средняя фаланга IV пальца кисти",
  "Falanga mijlocie a degetului IV al mâinii",
  "Phalanx media digiti IV manus"
 ],
 "middle phalanx of little finger": [
  "Средняя фаланга V пальца кисти",
  "Falanga mijlocie a degetului V al mâinii",
  "Phalanx media digiti V manus"
 ],
 "middle phalanx of second toe": [
  "Средняя фаланга II пальца стопы",
  "Falanga mijlocie a degetului II al piciorului",
  "Phalanx media digiti II pedis"
 ],
 "middle phalanx of third toe": [
  "Средняя фаланга III пальца стопы",
  "Falanga mijlocie a degetului III al piciorului",
  "Phalanx media digiti III pedis"
 ],
 "middle phalanx of fourth toe": [
  "Средняя фаланга IV пальца стопы",
  "Falanga mijlocie a degetului IV al piciorului",
  "Phalanx media digiti IV pedis"
 ],
 "middle phalanx of little toe": [
  "Средняя фаланга V пальца стопы",
  "Falanga mijlocie a degetului V al piciorului",
  "Phalanx media digiti V pedis"
 ],
 "proximal phalanx of thumb": [
  "Проксимальная фаланга I пальца кисти",
  "Falanga proximală a degetului I al mâinii",
  "Phalanx proximalis digiti I manus"
 ],
 "proximal phalanx of index finger": [
  "Проксимальная фаланга II пальца кисти",
  "Falanga proximală a degetului II al mâinii",
  "Phalanx proximalis digiti II manus"
 ],
 "proximal phalanx of middle finger": [
  "Проксимальная фаланга III пальца кисти",
  "Falanga proximală a degetului III al mâinii",
  "Phalanx proximalis digiti III manus"
 ],
 "proximal phalanx of ring finger": [
  "Проксимальная фаланга IV пальца кисти",
  "Falanga proximală a degetului IV al mâinii",
  "Phalanx proximalis digiti IV manus"
 ],
 "proximal phalanx of little finger": [
  "Проксимальная фаланга V пальца кисти",
  "Falanga proximală a degetului V al mâinii",
  "Phalanx proximalis digiti V manus"
 ],
 "proximal phalanx of big toe": [
  "Проксимальная фаланга I пальца стопы",
  "Falanga proximală a degetului I al piciorului",
  "Phalanx proximalis digiti I pedis"
 ],
 "proximal phalanx of second toe": [
  "Проксимальная фаланга II пальца стопы",
  "Falanga proximală a degetului II al piciorului",
  "Phalanx proximalis digiti II pedis"
 ],
 "proximal phalanx of third toe": [
  "Проксимальная фаланга III пальца стопы",
  "Falanga proximală a degetului III al piciorului",
  "Phalanx proximalis digiti III pedis"
 ],
 "proximal phalanx of fourth toe": [
  "Проксимальная фаланга IV пальца стопы",
  "Falanga proximală a degetului IV al piciorului",
  "Phalanx proximalis digiti IV pedis"
 ],
 "proximal phalanx of little toe": [
  "Проксимальная фаланга V пальца стопы",
  "Falanga proximală a degetului V al piciorului",
  "Phalanx proximalis digiti V pedis"
 ]
};
  Object.assign(bodyTerms9,{
    'biceps femoris long':['Длинная головка двуглавой мышцы бедра','Capul lung al mușchiului biceps femural','Caput longum musculi bicipitis femoris'],
    'biceps femoris short':['Короткая головка двуглавой мышцы бедра','Capul scurt al mușchiului biceps femural','Caput breve musculi bicipitis femoris'],
    'gastrocnemius medial':['Медиальная головка икроножной мышцы','Capul medial al mușchiului gastrocnemian','Caput mediale musculi gastrocnemii'],
    'gastrocnemius lateral':['Латеральная головка икроножной мышцы','Capul lateral al mușchiului gastrocnemian','Caput laterale musculi gastrocnemii'],
    'inferior gemellus':['Нижняя близнецовая мышца','Mușchiul gemen inferior','Musculus gemellus inferior'],
    'superior gemellus':['Верхняя близнецовая мышца','Mușchiul gemen superior','Musculus gemellus superior'],
    'peroneus longus':bodyTerms9['fibularis longus']
  });
  for(const e of universe4){
    if(e.detached){
      e.en=e.en.replace(/^Biceps femoris (long|short) \(/,'Biceps femoris $1 head (');
      const key=e.en.split(' (')[0].toLowerCase().replace(/ head$/,'');
      const side=e.sourceId.startsWith('VHF:left-')?['слева','stânga','sin.']:['справа','dreapta','dext.'];
      const entry=bodyTerms9[key];
      if(entry)set(e,entry.map((s,i)=>s+' · '+side[i]).join('|'),'Fantomy · Andreassen et al. / TA2');
      continue;
    }
    const source=index.get(e.id)?.original;
    if(!source||e.ru&&e.ro&&e.la)continue;
    const key=source.toLowerCase().replace(/\b(left |right )/g,'').replace(/ muscle$/,'');
    const entry=bodyTerms9[key];if(!entry)continue;
    const side=/\bleft\b/i.test(source)?['слева','stânga','sin.']:/\bright\b/i.test(source)?['справа','dreapta','dext.']:null;
    const text=entry.map((s,i)=>s+(side?' · '+side[i]:'')).join('|');
    set(e,text,'Fantomy · BodyParts3D 4.0 / TA2');
  }
}
