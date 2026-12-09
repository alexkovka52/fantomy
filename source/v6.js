const groups6=SOURCE_GROUPS6;
Object.assign(i18n4,{
 exit6:'↙ Выйти|↙ Ieșire|↙ Exit|↙ Exire',body6:'⚝ Где в теле?|⚝ Unde în corp?|⚝ Locate in body|⚝ Ubi in corpore?',section6:'Срез|Secțiune|Section plane|Sectio',off6:'Без среза|Fără secțiune|No section|Integra',ax6:'Аксиальный|Axială|Axial|Axialis',cor6:'Фронтальный|Frontală|Coronal|Frontalis',sag6:'Сагиттальный|Sagitală|Sagittal|Sagittalis',
 atlas6:'Все учебные группы|Toate grupurile|All study groups|Omnes greges',joints6:'Соединения костей|Articulații|Joints|Juncturae ossium',digestive6:'Пищеварительная система|Sistem digestiv|Digestive system|Systema digestorium',resp6:'Дыхательная система|Sistem respirator|Respiratory system|Systema respiratorium',urinary6:'Мочевая система|Sistem urinar|Urinary system|Systema urinarium',reprod6:'Половая система|Sistem genital|Reproductive system|Systema genitale',endo6:'Эндокринная система|Sistem endocrin|Endocrine system|Systema endocrinum',lymph6:'Лимфатическая система|Sistem limfatic|Lymphatic system|Systema lymphaticum',neuro6:'Нервная система|Sistem nervos|Nervous system|Systema nervosum',sense6:'Органы чувств|Organe de simț|Sensory organs|Organa sensuum',skin6:'Покровная система|Sistem tegumentar|Integumentary system|Integumentum commune',cardio6:'Сердечно-сосудистая система|Sistem cardiovascular|Cardiovascular system|Systema cardiovasculare',tendon6:'Сухожилия и связки|Tendoane și ligamente|Tendons and ligaments|Tendines et ligamenta',
 circulation6:'Сосуды на скелете|Vase pe schelet|Vessels on skeleton|Vasa in sceleto',wall6:'Анатомия стенки сосуда · OpenStax|Peretele vascular · OpenStax|Vessel wall anatomy · OpenStax|Paries vasis · OpenStax'
});
const labels6={muscleHead:'Мышцы головы|Mușchii capului|Head muscles|Musculi capitis',muscleNeck:'Мышцы шеи|Mușchii gâtului|Neck muscles|Musculi colli',muscleBack:'Мышцы позвоночника|Mușchii coloanei|Vertebral column muscles|Musculi columnae vertebralis',muscleThorax:'Мышцы грудной клетки|Mușchii toracelui|Thoracic muscles|Musculi thoracis',muscleAbdomen:'Мышцы живота|Mușchii abdomenului|Abdominal muscles|Musculi abdominis',musclePelvis:'Мышцы таза|Mușchii pelvisului|Pelvic muscles|Musculi pelvis',muscleUpper:'Мышцы верхней конечности|Mușchii membrului superior|Upper limb muscles|Musculi membri superioris',muscleLower:'Мышцы нижней конечности|Mușchii membrului inferior|Lower limb muscles|Musculi membri inferioris',muscleParts:'Остальные мышцы и части|Alți mușchi și părți|Other muscles and parts|Alii musculi et partes',bones:'Кости · каталог источника|Oase · catalogul sursei|Bones · source catalogue|Ossa',arteries:'Артериальное русло|Artere|Arterial tree|Arteriae',veins:'Венозное русло|Vene|Venous tree|Venae',nerves:'Нервы|Nervi|Nerves|Nervi',tendons:'Сухожилия|Tendoane|Tendons|Tendines'};
const taxonomy6={skeletal:['bones','stern','femur','wristR','wristL','tarsusR','tarsusL'],joints6:['knee'],muscular:[...Object.keys(groups6).filter(k=>k.startsWith('muscle')),'back','biceps','forearm','calf','glut','deltoidR','deltoidL','tricepsR','tricepsL','cuffR','cuffL'],tendon6:['tendons','foot'],digestive6:['digest5','small','large','liver','pancreas'],resp6:['lung'],urinary6:['urinary','kidney'],reprod6:['male','ovary','tube','uterus'],endo6:['endocrine'],cardio6:['arteries','veins','heart','vessels','aortaMain','aortaDescending'],lymph6:['node'],neuro6:['nerves','brain','spine'],sense6:['eye'],skin6:['skin'],multi:['torso']};
labels6.axialBones='Осевой скелет|Schelet axial|Axial skeleton|Skeleton axiale';labels6.limbBones='Добавочный скелет|Schelet apendicular|Appendicular skeleton|Skeleton appendiculare';taxonomy6.skeletal.splice(0,1,'axialBones','limbBones');
taxonomy6.skeletal.push('bones');labels6.nerves='Нервы глазничной области|Nervii regiunii orbitale|Orbital region nerves|Nervi regionis orbitalis';
Object.assign(i18n4,{nerve:'Нервы|Nervi|Nerves|Nervi',tendon:'Сухожилия|Tendoane|Tendons|Tendines'});pool5.nerve=new Map();pool5.tendon=new Map();colors.nerve=[.83,.68,.29];
for(const [key,ids] of Object.entries(groups6)){
 const [ru,...other]=labels6[key].split('|'),layer=key.startsWith('muscle')?'muscle':({bones:'bone',axialBones:'bone',limbBones:'bone',arteries:'vessel',veins:'vessel',nerves:'nerve',tendons:'tendon'})[key];
 for(const id of ids){const obj=index.get(id);if(!detailItems[id])detailItems[id]={...obj,ontology:obj.fma,node:id,sha:obj.hash,g:key,layer};insert5(layer,obj)}
 detailGroups[key]={ids,title:ru,file:'BodyParts3D IS-A',version:'4.0',ref:'https://dbarchive.biosciencedbc.jp/data/bodyparts3d/LATEST/isa_inclusion_relation_list.txt'};title4[key]=other.join('|')
}
const vesselIds6=new Set([...groups6.arteries,...groups6.veins,...detailGroups.aortaMain.ids,...detailGroups.aortaDescending.ids]);
const previousRefresh6=refresh5,oldLocale6=locale4,baseScene6=scene4;
region5.hidden=true;
filtered5=function(go=false){
 const wanted=sys5.value in taxonomy6?sys5.value:Object.keys(taxonomy6).find(k=>taxonomy6[k].includes(state4.key))||'skeletal';
 options5(sys5,'atlas6',Object.keys(taxonomy6));sys5.value=wanted;
 const keys=taxonomy6[wanted].filter(k=>detailGroups[k]&&(!examMenu5||dCandidates(detailGroups[k],lang4).length));
 $('scene4').replaceChildren(...keys.map(k=>new Option(sceneTitle4(k),k)));$('scene4').disabled=!keys.length;
 if(go&&keys.length&&!keys.includes(state4.key))scene4(keys[0]);$('scene4').value=keys.includes(state4.key)?state4.key:'';
 $('exam4').disabled=!keys.includes(state4.key)||!dCandidates(detailGroups[state4.key],lang4).length;
 if(window.circ6)window.circ6.hidden=wanted!=='cardio6'||examMenu5
};
const currentSys6=()=>Object.keys(taxonomy6).find(k=>taxonomy6[k].includes(state4.key))||'skeletal';
const keepSys6=()=>sys5.value;refresh5=function(){const key=keepSys6()||currentSys6();previousRefresh6();sys5.value=key;filtered5();translate6()};
const bottom6=$('fit4'),full6=$('full4'),app6=$('atlas4');
const leave6=button4('',()=>toggleFull6(false));leave6.id='exit6';leave6.hidden=true;app6.append(leave6);
let native6=false;
function applyFull6(on){app6.classList.toggle('max4',on);leave6.hidden=!on}
async function toggleFull6(on){applyFull6(on);if(on){try{await app6.requestFullscreen();native6=true}catch{native6=false}}else if(document.fullscreenElement){try{await document.exitFullscreen()}catch{}}}
full6.onclick=()=>toggleFull6(!app6.classList.contains('max4'));document.addEventListener('fullscreenchange',()=>{native6=!!document.fullscreenElement;applyFull6(native6)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&app6.classList.contains('max4'))toggleFull6(false)});
const cutBox6=document.createElement('div');cutBox6.id='cut6';const direction6=document.createElement('select'),offset6=document.createElement('input');offset6.type='range';offset6.min=0;offset6.max=100;offset6.value=50;cutBox6.append(direction6,offset6);$('viewport4').append(cutBox6);
const sectionButton6=button4('',()=>{cutBox6.hidden=!cutBox6.hidden;if(!cutBox6.hidden&&state4.id&&state4.mode!=='solo'){state4.mode='solo';panel4();render4()}});
bottom6.after(sectionButton6);cutBox6.hidden=true;
function resetClip6(){direction6.value='off6';window.clipPlane6=[0,0,0,0];cutBox6.hidden=true}
function slice6(){const axis={ax6:2,cor6:1,sag6:0}[direction6.value],g=geo.get(state4.id);window.clipPlane6=[0,0,0,0];if(g&&axis!==undefined){const p=window.clipPlane6;p[axis]=1;p[3]=g.lo[axis]+(g.hi[axis]-g.lo[axis])*Number(offset6.value)/100}draw()}
direction6.onchange=offset6.oninput=slice6;
let last6=null;window.syncTools6=function(){const id=state4.id;if(last6!==id||state4.mode!=='solo')resetClip6();last6=id;
 bottom6.disabled=!index.has(id)||!!state4.quiz;bottom6.textContent=tr(state4.mode==='body'?'backTo':'body6');bottom6.title=tr(index.has(id)?'body6':'unavailable');sectionButton6.disabled=!vesselIds6.has(id)||!!state4.quiz};
bottom6.onclick=()=>{if(!index.has(state4.id))return;state4.mode=state4.mode==='body'?'solo':'body';panel4();render4()};
const circ6=button4('',()=>{layers5.clear();layers5.add('bone');layers5.add('vessel');openBody5()});window.circ6=circ6;overviewButton5.after(circ6);
const wallLink6=document.createElement('a');wallLink6.target='_blank';wallLink6.rel='noopener';wallLink6.href='https://openstax.org/books/anatomy-and-physiology-2e/pages/20-1-structure-and-function-of-blood-vessels';cutBox6.append(wallLink6);
function translate6(){leave6.textContent=tr('exit6');sectionButton6.textContent=direction6.ariaLabel=offset6.ariaLabel=tr('section6');circ6.textContent=tr('circulation6');wallLink6.textContent=tr('wall6');const selected=direction6.value||'off6';direction6.replaceChildren(...['off6','ax6','cor6','sag6'].map(k=>new Option(tr(k),k)));direction6.value=selected;window.syncTools6()}
sys5.onchange=()=>filtered5(true);sys5.value=currentSys6();refresh5();
Object.assign(i18n4,{related6:'Связи в BodyParts3D|Relații în BodyParts3D|BodyParts3D relationships|Relationes in BodyParts3D',parent6:'Родительская запись|Înregistrare părinte|Parent record|Structura superior',child6:'Дочерняя запись|Înregistrare subordonată|Child record|Structura subordinata',clipInfo6:'Плоскость пересекает исходную 3D-поверхность. Оси заданы относительно тела.|Planul intersectează suprafața 3D originală. Axele sunt raportate la corp.|The plane clips the original surface in body coordinates.|Planum superficiem originalem secundum axes corporis secat.'});
const originalPanel6=panel4;
panel4=function(){
 originalPanel6();if(state4.quiz||!state4.id)return;
 const e=model4(state4.id),node=anatomyNodes.get(e?.ontology||e?.fma);if(!node||!(node.children.size+node.parents.size))return;
 const box=document.createElement('details'),heading=document.createElement('summary');heading.textContent=tr('related6');box.append(heading);
 for(const [group,ids] of [['parent6',node.parents],['child6',node.children]])for(const id of ids){const models=meshesByFma.get(id)||[];
 if(models.length){for(const m of models){const b=button4(tr(group)+' · '+name4(model4(m.id)),()=>{state4.key='archive';state4.mode='solo';pick4(model4(m.id),true);refresh5()});box.append(b)}}
 else{const p=document.createElement('p');p.textContent=tr(group)+' · '+anatomyNodes.get(id).name+' · '+id;box.append(p)}}
 $('info4').append(box)
};
const sliceNote6=document.createElement('small');sliceNote6.style.display='block';cutBox6.prepend(sliceNote6);
const oldSync6=window.syncTools6;window.syncTools6=()=>{oldSync6();const e=model4(state4.id);if(e&&e.layer==='organ'&&!state4.quiz)sectionButton6.disabled=false;
 wallLink6.hidden=!vesselIds6.has(state4.id);sliceNote6.textContent=tr('clipInfo6')};
window.syncTools6();
