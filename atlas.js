"use strict";
// Each GLB belongs to its own frame. Never align BodyParts3D by bounding box.
const humanMale9={}, packs9=new Map(), requests9=new Map();
function receivePack9(key, data){
  packs9.set(key,data);
  while(packs9.size>5)packs9.delete(packs9.keys().next().value);
}
const incoming9=new Map();
function receivePart9(key,data){incoming9.set(key,data)}
function fetchScript9(key){
  return new Promise((resolve,reject)=>{
    const script=document.createElement('script');
    script.onload=()=>{script.remove();resolve()};
    script.onerror=()=>{script.remove();reject(Error(key))};
    script.src='models/'+key+'.js';
    document.head.append(script);
  });
}
async function openPack9(pack){
  if(split9[pack]){
    const names=Array.from({length:split9[pack]},(_,n)=>pack+'-p'+n);
    const chunks=await Promise.all(names.map(async key=>{
      await fetchScript9(key);
      const s=incoming9.get(key);
      incoming9.delete(key);
      if(typeof s!=='string')throw Error(key);
      return s;
    }));
    receivePack9(pack,JSON.parse(chunks.join('')));
  }else await fetchScript9(pack);
  const data=packs9.get(pack);
  if(!data)throw Error(pack);
  return data;
}
async function packedMesh9({id,pack}){
  if(!packs9.has(pack)&&!requests9.has(pack)){
    requests9.set(pack,openPack9(pack).finally(()=>requests9.delete(pack)));
  }
  const data=packs9.get(pack)||await requests9.get(pack);
  if(!data?.[id])throw Error(id);
  return data[id];
}
const hraTitles9={
 eyeML10:'sense6|head7|Левый глаз|Ochiul stâng|Left eye|Oculus sinister',
 eyeMR10:'sense6|head7|Правый глаз|Ochiul drept|Right eye|Oculus dexter',
 intervertebraldiskF10:'joints6|back7|Межпозвоночные диски|Discuri intervertebrale|Intervertebral discs|Disci intervertebrales',
 intervertebraldiskM10:'joints6|back7|Межпозвоночные диски|Discuri intervertebrale|Intervertebral discs|Disci intervertebrales',
 larynxF10:'resp6|neck7|Гортань|Laringe|Larynx|Larynx',
 larynxM10:'resp6|neck7|Гортань|Laringe|Larynx|Larynx',
 liverM10:'digestive6|abd7|Печень|Ficat|Liver|Hepar',
 palatinetonsilFL10:'lymph6|head7|Левая нёбная миндалина|Amigdala palatină stângă|Left palatine tonsil|Tonsilla palatina sinistra',
 palatinetonsilFR10:'lymph6|head7|Правая нёбная миндалина|Amigdala palatină dreaptă|Right palatine tonsil|Tonsilla palatina dextra',
 palatinetonsilML10:'lymph6|head7|Левая нёбная миндалина|Amigdala palatină stângă|Left palatine tonsil|Tonsilla palatina sinistra',
 palatinetonsilMR10:'lymph6|head7|Правая нёбная миндалина|Amigdala palatină dreaptă|Right palatine tonsil|Tonsilla palatina dextra',
 pancreasM10:'digestive6|abd7|Поджелудочная железа|Pancreas|Pancreas|Pancreas',
 smallintestineM10:'digestive6|abd7|Тонкая кишка|Intestin subțire|Small intestine|Intestinum tenue',
 spinalcordM10:'neuro6|back7|Спинной мозг|Măduva spinării|Spinal cord|Medulla spinalis',
 spleenM10:'lymph6|abd7|Селезёнка|Splină|Spleen|Lien',
 thymusM10:'lymph6|thorax7|Тимус|Timus|Thymus|Thymus',
 ureterML10:'urinary6|abd7|Левый мочеточник и чашечки|Ureterul stâng și calicele|Left ureter and calyces|Ureter sinister et calices',
 ureterMR10:'urinary6|abd7|Правый мочеточник и чашечки|Ureterul drept și calicele|Right ureter and calyces|Ureter dexter et calices',
 urinarybladderM10:'urinary6|pelvis7|Мочевой пузырь|Vezica urinară|Urinary bladder|Vesica urinaria',
 ovaryR9:'reprod6|pelvis7|Правый яичник|Ovarul drept|Right ovary|Ovarium dextrum',
 tubeR9:'reprod6|pelvis7|Правая маточная труба|Tuba uterină dreaptă|Right uterine tube|Tuba uterina dextra',
 kidneyR9:'urinary6|abd7|Правая почка|Rinichiul drept|Right kidney|Ren dexter',
 heartF9:'cardio6|thorax7|Сердце|Inimă|Heart|Cor',
 heartM9:'cardio6|thorax7|Сердце|Inimă|Heart|Cor',
 hipF9:'skeletal|pelvis7|Кости таза|Oasele pelvisului|Bony pelvis|Pelvis ossea',
 hipM9:'skeletal|pelvis7|Кости таза|Oasele pelvisului|Bony pelvis|Pelvis ossea',
 kneeFL9:'joints6|lower|Левое колено|Genunchiul stâng|Left knee|Genu sinistrum',
 kneeFR9:'joints6|lower|Правое колено|Genunchiul drept|Right knee|Genu dextrum',
 kneeML9:'joints6|lower|Левое колено|Genunchiul stâng|Left knee|Genu sinistrum',
 ureterFL9:'urinary6|abd7|Левый мочеточник и чашечки|Ureterul stâng și calicele|Left ureter and calyces|Ureter sinister et calices',
 ureterFR9:'urinary6|abd7|Правый мочеточник и чашечки|Ureterul drept și calicele|Right ureter and calyces|Ureter dexter et calices',
 bladderF9:'urinary6|pelvis7|Мочевой пузырь|Vezica urinară|Urinary bladder|Vesica urinaria',
 spleenF9:'lymph6|abd7|Селезёнка|Splină|Spleen|Lien',
 thymusF9:'lymph6|thorax7|Тимус|Timus|Thymus|Thymus',
 sternF9:'skeletal|thorax7|Грудина|Stern|Sternum|Sternum',
 manubriumF9:'skeletal|thorax7|Рукоятка грудины|Manubriul sternului|Manubrium|Manubrium sterni',
 skinM9:'skin6||Кожа|Piele|Skin|Cutis',
 lungM9:'resp6|thorax7|Лёгкие и дыхательные пути|Plămâni și căi respiratorii|Lungs and airways|Pulmones et viae respiratoriae',
 vesselsF9:'cardio6||Кровеносные сосуды|Vase sangvine|Blood vessels|Vasa sanguinea',
 vesselsM9:'cardio6||Кровеносные сосуды|Vase sangvine|Blood vessels|Vasa sanguinea',
 eyeR9:'sense6|head7|Правый глаз|Ochiul drept|Right eye|Oculus dexter',
 breastFL9:'skin6|thorax7|Левая молочная железа|Glanda mamară stângă|Left breast|Mamma sinistra',
 breastFR9:'skin6|thorax7|Правая молочная железа|Glanda mamară dreaptă|Right breast|Mamma dextra',
 brainF9:'neuro6|head7|Головной мозг|Encefal|Brain|Encephalon',
 kidneyML9:'urinary6|abd7|Левая почка|Rinichiul stâng|Left kidney|Ren sinister',
 kidneyMR9:'urinary6|abd7|Правая почка|Rinichiul drept|Right kidney|Ren dexter'
};
const isMaleHra9=id=>model4(id)?.g==='knee'||detailGroups[model4(id)?.g]?.sex==='m';
function space9(k){
 const g=detailGroups[k];
 if(g?.frame)return g.frame;
 if(g?.sex==='m'||g?.file?.startsWith('VH_M_'))return 'h';
 return g?.sex==='f'||g?.file?.startsWith('VH_F_')?'f':'m';
}
function label9(key,labels,sign=''){
 const [ru,...others]=labels.split('|').map(x=>x+sign);
 detailGroups[key].title=ru;title4[key]=others.join('|');
}
function register9(key,g,description){
 const [system,region,...names]=description.split('|');
 if(!g.ids.length)throw Error('Empty scene '+key);
 detailGroups[key]=g;
 label9(key,names.join('|'),g.sex==='f'?' · ♀':g.sex==='m'?' · ♂':'');
 if(!taxonomy6[system].includes(key))taxonomy6[system].push(key);
 if(region&&!regions7[region].includes(key))regions7[region].push(key);
}
for(const [reg,main] of Object.entries({
 hip:'Тазобедренная область|Regiunea șoldului|Hip region|Regio coxae',
 thigh:'Бедро и колено|Coapsă și genunchi|Thigh and knee|Femur et genu',
 shank:'Голень|Gambă|Lower leg|Crus'
})){
 for(const [side,suffix] of [['left','слева|stânga|left|sin.'],['right','справа|dreapta|right|dext.']]){
   const labels=main.split('|').map((s,i)=>s+' · '+suffix.split('|')[i]);
   hraTitles9['vhf_'+reg+'_'+side]='muscular|lower|'+labels.join('|');
 }
}
for(const sex of ['F','M']){
 hraTitles9['adipose'+sex+'11']='skin6|abd7|Подкожный жир живота · участки|Țesut adipos subcutanat abdominal · regiuni|Abdominal subcutaneous fat · regions|Tela subcutanea abdominis';
 hraTitles9['mainbronchus'+sex+'11']='resp6|thorax7|Хрящи главных бронхов|Cartilajele bronhiilor principale|Main bronchial cartilages|Cartilagines bronchiales';
}
// The legacy SBU filename does not encode the spatial frame. Its ten
// nodes all declare #VHFemaleOrgans and match the pinned v1.2 GLB.
Object.assign(detailGroups.large,{sex:'f',frame:'f'});
for(const id of detailGroups.large.ids){
 femaleIds8.add(id);femalePools8.organ.set(id,model4(id));
}
detailGroups.node.sex='f';
for(const id of detailGroups.large.ids)model4(id).tint9=[.76,.49,.43];

Object.assign(hraTitles9,{
 colonM12:'digestive6|abd7|Толстая кишка|Intestinul gros|Large intestine|Intestinum crassum',
 omentumF12:'digestive6|abd7|Сальник|Oment|Omentum|Omentum',
 omentumM12:'digestive6|abd7|Сальник|Oment|Omentum|Omentum',
 prostateM12:'reprod6|pelvis7|Предстательная железа и протоки|Prostata și ductele|Prostate and ducts|Prostata'
});
Object.assign(detailItems,hra9[1]);
for(const [key,g] of Object.entries(hra9[0])){
 register9(key,g,hraTitles9[key]);
 const pools=g.sex==='f'?femalePools8:humanMale9;
 for(const id of g.ids){
   const e=model4(id);
   universe4.push(e);
   // Existing lung scenes already contain a collective bronchial cartilage mesh.
   if(g.detachedCartilage){if(g.sex==='f')femaleIds8.add(id);continue}
   if(g.detached)continue;
   (pools[g.layer]??=new Map()).set(id,e);
   if(g.sex==='f')femaleIds8.add(id);
   if(g.layer==='vessel')vesselIds6.add(id);
 }
}
register9('limbsF12',{
 ids:universe4.filter(e=>e.detached&&e.sourceId?.startsWith('VHF:')).map(e=>e.id),
 sex:'f',frame:'f',detached:true,file:'Visible Human Female',ref:detailGroups.vhf_thigh_left.ref
},'muscular|lower|Мышцы обеих нижних конечностей|Mușchii ambelor membre inferioare|Muscles of both lower limbs|Musculi membrorum inferiorum');
for(const id of detailGroups.knee.ids)humanMale9.joints6.set(id,model4(id));
femalePools8.resp6??=new Map();
for(const id of detailGroups.lung.ids){
 femalePools8.organ.delete(id);femalePools8.resp6.set(id,model4(id));
}
label9('lung','Лёгкие и дыхательные пути|Plămâni și căi respiratorii|Lungs and airways|Pulmones et viae respiratoriae',' · ♀');
label9('ovary','Левый яичник|Ovarul stâng|Left ovary|Ovarium sinistrum');
label9('tube','Левая маточная труба|Tuba uterină stângă|Left uterine tube|Tuba uterina sinistra');
label9('kidney','Левая почка|Rinichiul stâng|Left kidney|Ren sinister',' · ♀');
label9('eye','Левый глаз|Ochiul stâng|Left eye|Oculus sinister',' · ♀');
label9('knee','Правое колено|Genunchiul drept|Right knee|Genu dextrum',' · ♂');
function subgroup9(key,sex,ids,description){
 register9(key,{sex,ids:[...new Set(ids)],file:'VH_'+sex.toUpperCase()+'_reference_collection',ref:'https://humanatlas.io/3d-reference-library'},description);
}
const ids9=(...keys)=>keys.flatMap(k=>detailGroups[k].ids);
subgroup9('pelvisF8','f',ids9('uterus','ovary','ovaryR9','tube','tubeR9'),'reprod6|pelvis7|Матка, трубы и оба яичника|Uter, tube uterine și ovare|Uterus, both tubes and ovaries|Uterus, tubae uterinae et ovaria');
subgroup9('ovaries9','f',ids9('ovary','ovaryR9'),'reprod6|pelvis7|Оба яичника|Ambele ovare|Both ovaries|Ovaria');
subgroup9('tubes9','f',ids9('tube','tubeR9'),'reprod6|pelvis7|Обе маточные трубы|Ambele tube uterine|Both uterine tubes|Tubae uterinae');
subgroup9('pelvicVessels9','f',[...ids9('pelvisF8','hipF9'),...ids9('vesselsF9').filter(i=>model4(i).node.includes('uterine'))],'reprod6|pelvis7|Матка и сосуды в тазу|Uter și vase în pelvis|Uterus and vessels in pelvis|Uterus et vasa in pelvi');
subgroup9('urinaryF9','f',ids9('kidney','kidneyR9','ureterFL9','ureterFR9','bladderF9'),'urinary6|abd7|Почки и мочевые пути|Rinichi și căi urinare|Kidneys and urinary tract|Renes et viae urinariae');
subgroup9('renalM9','m',ids9('kidneyML9','kidneyMR9'),'urinary6|abd7|Обе почки|Ambii rinichi|Both kidneys|Renes');
subgroup9('eyes9','f',ids9('eye','eyeR9'),'sense6|head7|Оба глаза|Ambii ochi|Both eyes|Oculi');
const lungSections9={
 both:'Оба лёгких|Ambii plămâni|Both lungs|Pulmones',
 right:'Правое лёгкое|Plămânul drept|Right lung|Pulmo dexter',
 left:'Левое лёгкое|Plămânul stâng|Left lung|Pulmo sinister',
 ru:'Правая верхняя доля|Lobul superior drept|Right upper lobe|Lobus superior pulmonis dextri',
 rm:'Правая средняя доля|Lobul mijlociu drept|Right middle lobe|Lobus medius pulmonis dextri',
 rl:'Правая нижняя доля|Lobul inferior drept|Right lower lobe|Lobus inferior pulmonis dextri',
 lu:'Левая верхняя доля|Lobul superior stâng|Left upper lobe|Lobus superior pulmonis sinistri',
 ll:'Левая нижняя доля|Lobul inferior stâng|Left lower lobe|Lobus inferior pulmonis sinistri',
 airway:'Трахея и бронхи|Trahee și bronhii|Trachea and bronchi|Trachea et bronchi',
 thorax:'Лёгкие, сердце и сосуды|Plămâni, inimă și vase|Lungs, heart and vessels|Pulmones, cor et vasa'
};
const segmentGroups9={ru:[7338,7339,7359],rm:[7360,7361],rl:[7362,7363,7364,7365,7366],lu:[7385,7386,7373,7374,7375],ll:[7376,7377,7378,7379,7380]};
for(const sex of ['f','m']){
 const female=sex==='f', lung=female?'lung':'lungM9', vessels=female?'vesselsF9':'vesselsM9';
 const keys={};
 for(const [k,nums] of Object.entries(segmentGroups9)){
   keys[k]=ids9(lung).filter(i=>(i==='lungM9_11'?k==='ll':nums.includes(Number(model4(i).ontology.split(':')[1]))));
   if(keys[k].length!==nums.length)throw Error('Lobe mapping '+k);
 }
 keys.right=[...keys.ru,...keys.rm,...keys.rl];
 keys.left=[...keys.lu,...keys.ll];keys.both=[...keys.right,...keys.left];
 keys.airway=ids9(lung).filter(i=>!keys.both.includes(i)&&!model4(i).node.includes('hilum'));
 keys.thorax=[...ids9(lung,female?'heartF9':'heartM9'),...ids9(vessels).filter(i=>/pulmonary|aortic_arch|ascending_aorta/.test(model4(i).node))];
 for(const [part,name] of Object.entries(lungSections9))subgroup9(part+sex+'9',sex,keys[part],'resp6|thorax7|'+name);
}
const airwayIds9=entries.filter(e=>/bronchial tree|main bronchus|^trachea$|^diaphragm$/i.test(e.original)).map(e=>e.id);
for(const id of airwayIds9){
 const e=index.get(id);
 detailItems[id]??={...e,g:'airwayBP9',node:id,ontology:e.fma,layer:'organ'};
}
register9('airwayBP9',{ids:airwayIds9,file:'BodyParts3D IS-A',version:'4.0'},'resp6|thorax7|Бронхи и диафрагма · BodyParts3D|Bronhii și diafragmă · BodyParts3D|Bronchi and diaphragm · BodyParts3D|Bronchi et diaphragma · BodyParts3D');
register9('thoraxBP9',{ids:[...new Set([...airwayIds9,...ids9('heart'),...entries.filter(e=>/ rib$|^sternum$|thoracic vertebra$/i.test(e.original)).map(e=>e.id)])],file:'BodyParts3D IS-A',version:'4.0'},'resp6|thorax7|Грудная клетка, сердце и бронхи · BodyParts3D|Torace, inimă și bronhii · BodyParts3D|Thorax, heart and bronchi · BodyParts3D|Thorax, cor et bronchi · BodyParts3D');
taxonomy6.resp6=['bothf9','bothm9',...taxonomy6.resp6.filter(k=>!['bothf9','bothm9'].includes(k))];
for(const [k,keys] of Object.entries(taxonomy6))taxonomy6[k]=[...new Set(keys)];
for(let i=0;i<universe4.length;i++)universe4[i]=model4(universe4[i].id);
vocabulary9();
// Reuse localized terms only for identical source concepts with identical English labels.
const verifiedTerms10=new Map();
for(const e of universe4)if(e.en&&e.ru&&e.ro&&e.la&&e.ontology?.includes(':')&&e.review9!=='conflict'&&e.review9!=='candidate'){
 verifiedTerms10.set(e.ontology+'|'+e.en.toLowerCase(),e);
}
for(const e of universe4)if(e.g?.endsWith('10')||e.g==='colonM12'){
 if(e.g.startsWith('intervertebraldisk'))labelDisc10(e);
 const term=verifiedTerms10.get(e.ontology+'|'+e.en?.toLowerCase());
 if(term&&!e.ru)Object.assign(e,{ru:term.ru,ro:term.ro,la:term.la,termSource:term.termSource,review9:'editorial'});
 if(e.g.startsWith('palatinetonsil')){
   const [,,ru,ro,en,la]=hraTitles9[e.g].split('|');
   if(en===e.en)Object.assign(e,{ru,ro,la,termSource:'HRA / TA2',review9:'editorial'});
 }
}
for(const e of Object.values(hra9[1]))if(e.g.endsWith('11')){
 const descriptions={
  'Cartilage of right main bronchus':['Хрящ правого главного бронха','Cartilajul bronhiei principale drepte'],
  'Cartilage of left main bronchus':['Хрящ левого главного бронха','Cartilajul bronhiei principale stângi'],
  'subcutaneous abdominal adipose tissue umbilicus area':['Подкожный жир живота · область пупка','Țesut adipos subcutanat abdominal · regiunea ombilicală'],
  'subcutaneous abdominal adipose tissue RUQ area':['Подкожный жир живота · правый верхний квадрант','Țesut adipos subcutanat abdominal · cadranul superior drept'],
  'subcutaneous abdominal adipose tissue LUQ area':['Подкожный жир живота · левый верхний квадрант','Țesut adipos subcutanat abdominal · cadranul superior stâng']
 };
 const pair=descriptions[e.en];
 if(pair)Object.assign(e,{ru:pair[0],ro:pair[1],review9:'candidate',termSource:'HRA label, editorial translation'});
}
for(const key of ['ovary','ovaryR9'])for(const id of detailGroups[key].ids)model4(id).tint9=[.88,.69,.46];
const prostateLabels12=[
 'Левый семявыносящий проток|Canal deferent stâng','Правый семявыносящий проток|Canal deferent drept',
 'Семенной пузырёк|Veziculă seminală','Семявыбрасывающий проток|Canal ejaculator',
 'Предстательная маточка|Utricul prostatic','Семенной холмик|Colicul seminal',
 'Проток простаты|Duct prostatic','Проток простаты|Duct prostatic',
 'Верхушка простаты|Vârful prostatei','Основание простаты|Baza prostatei',
 ...['Периферическая зона простаты|Zona periferică a prostatei','Переходная зона простаты|Zona de tranziție a prostatei','Центральная зона простаты|Zona centrală a prostatei','Передняя фиброзно-мышечная строма простаты|Stroma fibromusculară anterioară a prostatei'].flatMap(x=>[x,x])
];
for(const e of Object.values(hra9[1]))if(e.g.endsWith('12')){
 if(e.g==='colonM12'){
   e.tint9=[.76,.49,.43];
   const source=detailGroups.large.ids.map(model4).find(x=>x.en?.toLowerCase()===e.en.toLowerCase()&&x.ontology===e.ontology);
   if(source)Object.assign(e,{ru:source.ru,ro:source.ro,la:source.la});
 }else if(e.g==='prostateM12'){
   const n=Number(e.id.split('_')[1]),[ru,ro]=prostateLabels12[n].split('|');
   const side=e.node.endsWith('_L')?'l':e.node.endsWith('_R')?'r':'';
   const suffix=side&&n>1;
   Object.assign(e,{side,ru:ru+(suffix?side==='l'?' · слева':' · справа':''),ro:ro+(suffix?side==='l'?' · stânga':' · dreapta':'')});
 }else Object.assign(e,{ru:'Сальник',ro:'Oment',la:'Omentum'});
 e.review9='candidate';
}
label9('bones','Кости|Oase|Bones|Ossa');
label9('heart','Сердце · детали клапанов и мышц|Inimă · detalii valvulare și musculare|Heart · valve and muscle details|Cor · valvae et musculi');
// GLB node says parenchyma, its supplied FMA code repeats the bronchus.
// Retain geometry in the lobe. Do not assert a segment ID or examine it.
Object.assign(detailItems.lungM9_11,{ru:'Левая нижняя доля · участок на проверке',ro:'Lobul inferior stâng · regiune în verificare',en:'Left lower lobe · region under review',la:'Lobus inferior sinister · pars incerta',review9:'conflict'});
const eligible9=dEligible;
dEligible=e=>!!e&&!!e.en&&!['candidate','conflict'].includes(e.review9)&&(e.detached?!!(e.sourceId&&e.ru&&e.ro&&e.la):eligible9(e));
Object.assign(i18n4,{
  maleHra9:'Мужской · HRA|Masculin · HRA|Male · HRA|Mas · HRA',
  breast9:'Молочные железы|Glande mamare|Mammary glands|Glandulae mammariae',
  go9:'Начать обучение|Începe studiul|Start studying|Incipe studium',
  test9:'Начать экзамен|Începe examenul|Start exam|Incipe examen',
  closeMenu9:'Закрыть меню|Închide meniul|Close menu|Claude indicem',
  bodySelector9:'Модель тела|Modelul corpului|Body model|Exemplar corporis',
  sexNote9:'В HRA нет полного слоя скелетных мышц. Мышцы доступны отдельно в BodyParts3D.|HRA nu include toți mușchii scheletici. Aceștia se studiază separat în BodyParts3D.|HRA lacks a full skeletal muscle layer. Study muscles separately in BodyParts3D.|Musculi sceleti in BodyParts3D separatim inspiciuntur.',
  bpNote9:'Для обоих лёгких выбери мужскую модель HRA. Наборы имеют разные координаты.|Pentru ambii plămâni, alege modelul masculin HRA. Seturile au coordonate diferite.|For both lungs, select the HRA male model. The datasets use different coordinates.|Ad pulmones vide exemplar masculinum HRA. Systemata coordinatarum differunt.',
  studyMuscles9:'Мышцы · отдельный образец|Mușchi · model separat|Muscles · separate specimen|Musculi · exemplar separatum',
  clear9:'Скрыть всё|Ascunde tot|Hide all|Occulta omnia',
  expand9:'Размер карточки|Dimensiunea fișei|Resize panel|Magnitudo tabulae',
  zoomIn9:'Приблизить|Apropie|Zoom in|Amplifica',zoomOut9:'Отдалить|Depărtează|Zoom out|Minue',
  transparency9:'Видимость окружения|Vizibilitatea contextului|Context opacity|Opacitas',
  display9:'Показать модель|Arată modelul|Show model|Ostende exemplar',
  part9:'Указатель поверхности сегмента|Indicator de suprafață al segmentului|Segment surface pointer|Index superficiei',
  model9:'Модель HRA по анатомическим атласам|Model HRA bazat pe atlase anatomice|HRA model based on anatomy atlases|Exemplar HRA ex tabulis anatomicis',
  fromAllen9:'HRA. Второе полушарие отражено авторами набора.|HRA. Autorii au oglindit o emisferă.|HRA. One hemisphere was mirrored by the source authors.|HRA. Hemisphaerium ab auctoribus speculariter repetitum.',
  vhfNote9:'Visible Human Female · 76 мышечных сегментов нижних конечностей доступны отдельно.|Visible Human Female · 76 de segmente musculare ale membrelor inferioare sunt disponibile separat.|Visible Human Female · 76 lower-limb muscle segments are available separately.|Visible Human Female · 76 partes musculorum membrorum inferiorum separatim praebentur.',
  detached9:'Отдельный образец VHF. Геометрия упрощена и масштабирована поставщиком. Положение относительно тела HRA не проверено.|Exemplar VHF separat. Furnizorul a simplificat și a scalat geometria. Poziția față de corpul HRA nu este verificată.|Separate VHF specimen. The provider simplified and scaled the geometry. Position relative to the HRA body is unverified.|Exemplar VHF separatum. Forma simplificata et scala mutata sunt. Situs in corpore HRA incertus est.',
  pendingLabel9:'Исходное название|Denumirea din sursă|Source label|Nomen originis'
});
const iconPaths9={
 yes15:'M4 12l5 5L20 6',no15:'M6 6l12 12M6 18 18 6',skip15:'M5 5l10 7-10 7zM19 5v14',
 profile10:'M4 21a8 7 0 0 1 16 0M12 4a4 4 0 1 0 0 8 4 4 0 1 0 0-8',
 stats10:'M4 4v16h17M9 15v-3m5 3V5m5 10V9',
 history10:'M3 10a9 9 0 1 1 1.5 7M3 4v6h6m3-3v5l4 2',
 map10:'M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2zM9 3v16m6-14v16',
 review10:'M20 9a8 8 0 0 0-15-2L3 10m0-5v5h5m-4 5a8 8 0 0 0 15 2l2-3m0 5v-5h-5',
 saved10:'M5 4q0-1 1-1h12q1 0 1 1v17l-7-5-7 5z',
 account10:'M12 2l8 4v6q-1 7-8 10-7-3-8-10V6zM9 12l2 2 4-5',
 sync10:'M8 18H6a4 4 0 1 1 0-8 6 6 0 0 1 12 0 4 4 0 1 1 0 8h-2m-4 3v-9m-3 3 3-3 3 3',
 resume15:'M6 4v16l13-8z',
 back15:'M20 12H4m7-7-7 7 7 7',
 layers15:'M12 3l10 5-10 5L2 8zM2 12l10 5 10-5M2 16l10 5 10-5',
 close15:'M6 6l12 12M6 18 18 6',
 fade15:'M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18v18M16 6v12M19 9v6',
 isolate15:'M3 4h6M3 4v5M21 4h-6m6 0v5M3 20h6m-6 0v-5m18 5h-6m6 0v-5M12 8a4 4 0 1 0 0 8 4 4 0 1 0 0-8',
 menu:'M3 6h18M3 12h18M3 18h18',
 full:'M4 9V4h5m6 0h5v5m0 6v5h-5M9 20H4v-5',
 gear:'M9.5 3l.6-1h3.8l.6 2.5 2 .9 2.3-1.2 2.6 3.2-1.6 2.2.3 2.1 2 1.4-1.1 4-2.6.1-1.5 1.5-.2 2.5-4 1.1-1.5-2.1-2.2-.4-2.1 1.3-3-2.8 1-2.3-1-2-2.4-.7V9.4l2.6-.7 1-1.9-.9-2.2 3.3-2.2 2 1.5Z M15.5 12a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0',
 study:'M12 6C9 4 5 4 2 5v14c3-1 7-1 10 1 3-2 7-2 10-1V5c-3-1-7-1-10 1Zm0 0v14',
 test:'M9 5H5v16h14V5h-4M9 3h6v4H9ZM8 13l3 3 5-5',
 reset:'M3 11a9 9 0 1 1 2 7M3 4v7h7',pan:'M12 2v20M2 12h20M9 5l3-3 3 3M9 19l3 3 3-3M5 9l-3 3 3 3M19 9l3 3-3 3',
 dots:'M12 9a3 3 0 1 0 0 6 3 3 0 1 0 0-6M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18',
 cut:'M3 12l9-5 9 5-9 5-9-5ZM3 16l9 5 9-5M3 8l9-5 9 5',
 focus:'M3 12h5m8 0h5M12 3v5m0 8v5M12 5a7 7 0 1 0 0 14 7 7 0 1 0 0-14'
};
function icon9(button,key,label=''){
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
 svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true');
 const path=document.createElementNS(svg.namespaceURI,'path');
 for(const [k,v] of Object.entries({d:iconPaths9[key],fill:'none',stroke:'currentColor','stroke-linecap':'round','stroke-linejoin':'round','stroke-width':'1.65'}))path.setAttribute(k,v);
 svg.append(path);button.replaceChildren(svg,label);
}
const note9=document.createElement('small'),muscles9=button4('',()=>{
 const female=window.body10==='f';regional7=false;sys5.value='muscular';filtered5(false);
 if(female)scene4('limbsF12');else filtered5(true);
 refresh5();
}),clear9=button4('',()=>{layers5.clear();state4.id=null;panel4();refresh5();list4();render4(false)});
note9.id='source9';layersBox5.after(clear9,note9,muscles9);
const closeMenu9=button4('',()=>{$('left4').hidden=true});
closeMenu9.id='closeMenu9';$('classic4').before(closeMenu9);
const compact9=()=>matchMedia('(max-width:850px),(max-height:500px)').matches;
const sync9=window.syncTools6;
window.syncTools6=()=>{
 sync9();
 if(state4.id&&!state4.quiz){
   sectionButton6.disabled=false;
   if(isMaleHra9(state4.id)||femaleIds8.has(state4.id))bottom6.disabled=false;
   if(model4(state4.id)?.detached)bottom6.disabled=true;
 }
 sectionButton6.ariaLabel=sectionButton6.title=tr('section6');
 icon9(sectionButton6,'cut');focus8.disabled=!state4.id||!!state4.quiz;
 $('dot4').setAttribute('aria-pressed',String(state4.showDots));
 $('dot4').hidden=!!state4.quiz;
};
const local9=locale8;
locale8=function(){
 local9();document.title='Fantomy';
 for(const [btn,key] of [[gear5,'gear'],[$('menu4'),'menu'],[full6,'full'],[pan8,'pan'],[reset8,'reset'],[focus8,'focus'],[$('dot4'),'dots']])icon9(btn,key);
 icon9($('startStudy8'),'study',tr('go9'));icon9($('startQuiz8'),'test',tr('test9'));
 if(state4.key==='archive'&&!state4.quiz){$('scene4').add(new Option('— '+tr('scene')+' —',''),0);$('scene4').value='';$('scene4').options[0].disabled=true}
 for(const [el,k] of [[selector8,'bodySelector9'],[sys5,'allSystems'],[region7,'allRegions'],[route7,'atlas6'],[$('minus4'),'zoomOut9'],[$('plus4'),'zoomIn9'],[handle8,'expand9'],[$('settings5').querySelector('form button'),'close']])el.title=el.ariaLabel=tr(k);
 closeMenu9.textContent=tr('display9');clear9.textContent=tr('clear9');muscles9.textContent=tr('studyMuscles9');
 note9.hidden=true;clear9.hidden=layersBox5.hidden;muscles9.hidden=window.body10!=='f'||!!state4.quiz;
 window.locale10?.();
 closeMenu9.hidden=!compact9()||resting8;
 if(resting8){study5.classList.remove('active');exams5.classList.remove('active');$('scene4').selectedIndex=-1}
 window.syncTools6();
};
const previousPanel9=panel4;
panel4=function(){
 previousPanel9();
 const e=model4(state4.id);if(!e||state4.quiz)return;
 if(compact9())$('left4').hidden=true;
 const panel=$('info4'),source=detailGroups[e.g];
 if(state4.mode==='body'){
   const l=document.createElement('label'),slider=document.createElement('input');
   slider.type='range';slider.min=5;slider.max=100;slider.value=state4.alpha9??38;
   slider.oninput=()=>{state4.alpha9=Number(slider.value);$('opacity').value=slider.value;draw();remember8()};
   l.append(tr('transparency9'),slider);panel.append(l);
 }
 if(e.detached){const p=document.createElement('p');p.textContent=tr('isolated10');panel.append(p)}
 window.studyPanel10?.(panel,e);
};
const select9=pick4;
pick4=function(e,refit=false){
 if(!state4.quiz&&state4.mode!=='body'&&state4.mode!=='overview'){
    const frame=index.has(e.id)?'m':isMaleHra9(e.id)?'h':femaleIds8.has(e.id)?'f':null;
    if(frame&&sex8!==frame)useSex8(frame);
 }
 select9(e,refit);
};
let bodySnapshot9;
bottom6.onclick=async()=>{
 if(!state4.id||state4.quiz||model4(state4.id)?.detached)return;
 if(state4.mode==='body'&&bodySnapshot9){const s=bodySnapshot9;bodySnapshot9=null;await restore8(s);return}
 bodySnapshot9=snapshot8();
 useSex8(index.has(state4.id)?'m':isMaleHra9(state4.id)?'h':'f');
 state4.layers=new Set(sex8==='m'?['bone']:['skin8','bone','organ']);
 state4.mode='body';panel4();await render4();
};
const sceneBefore9=scene4;
scene4=function(k){
 if(!detailGroups[k]||state4.quiz)return;
 window.stopStudy10?.();bodySnapshot9=null;next4.hidden=true;
 if(!regional7&&!taxonomy6[sys5.value]?.includes(k))sys5.value=Object.keys(taxonomy6).find(t=>taxonomy6[t].includes(k))||sys5.value;const promise=sceneBefore9(k);
 if(compact9()&&!examMenu5)$('left4').hidden=true;
 refresh5();return promise;
};
selector8.onchange=async()=>{
 if(state4.quiz)return;
 window.body10=selector8.value;save4('body10',window.body10);
 const y=yaw,p=pitch,z=viewScale;
 state4.run++;visible=[];free8();layers5.clear();
 if(window.openOverview12){
   await openOverview12();
   return;
 }
 useSex8(selector8.value);
 for(const k of ['bone','organ',sex8==='m'?'muscle':'resp6'])if(pool5[k])layers5.add(k);
 const frame=sex8;await openBody5();
 if(frame!==sex8||resting8)return;
 yaw=y;pitch=p;viewScale=z;draw();remember8();
};
const previousOpen9=openBody5;
openBody5=function(){
 if(state4.mode!=='overview'){if(window.body10)useSex8(window.body10);layers5.delete('repro8');layers5.delete('breast9');if(sex8!=='m')layers5.add('resp6')}
 return previousOpen9();
};
$('dot4').onclick=()=>{state4.showDots=!state4.showDots;$('dot4').setAttribute('aria-pressed',String(state4.showDots));draw();remember8()};
$('menu4').onclick=()=>{
 if(resting8)return enter8(false);
 const left=$('left4');left.hidden=!left.hidden;
 if(compact9()&&!left.hidden)sheet8.hidden=true;
};
$('close4').onclick=()=>{sheet8.hidden=true;sheet8.classList.remove('expanded8')};
canvas.addEventListener('pointerdown',()=>{if(compact9())$('left4').hidden=true});
const resetHome9=home8;
home8=function(){window.stopStudy10?.();cancelAnimationFrame(inertia8);cancelAnimationFrame(motion8);resetHome9();cancelUnused10([]);packs9.clear();files9.clear();resetClip6();bodySnapshot9=null;sheet8.classList.remove('expanded8');window.quizActive9=false};
retHome8.onclick=home8;
new ResizeObserver(()=>{if(!resting8)draw()}).observe($('model4'));
window.addEventListener('resize',()=>{closeMenu9.hidden=!compact9()||resting8;if(compact9()&&!sheet8.hidden)$('left4').hidden=true});
refresh5();
