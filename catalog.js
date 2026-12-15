"use strict";
// Presentation body is independent of the native coordinate system of a scene.
window.body10=read4('body10','m')==='f'?'f':'m';
function labels10(rows){
 for(const [key,value] of Object.entries(rows))i18n4[key]=value+'|'+value.split('|')[2];
}
function el10(tag,text,cls){
 const el=document.createElement(tag);if(text!=null)el.textContent=text;if(cls)el.className=cls;return el;
}
labels10({
 male8:'Мужское тело|Corp masculin|Male body',female8:'Женское тело|Corp feminin|Female body',
 bodySelector9:'Тело|Corp|Body',isolated10:'Отдельный образец. Совмещение с телом не проверено.|Exemplar separat. Alinierea cu corpul nu a fost verificată.|Separate specimen. Body alignment is unverified.',
 studyMuscles9:'Мышцы ног · отдельный образец|Mușchii membrelor inferioare · separat|Lower limb muscles · separate',
 cube10:'Свернуть или раскрыть куб|Restrânge sau extinde cubul|Collapse or expand cube',
 all10:'Все структуры|Toate structurile|All structures',parts10:'Составные части|Componente|Components',
 noMesh10:'Без 3D-модели|Fără model 3D|No 3D model',switch10:'Переключить тело?|Schimbi corpul?|Switch body?',
 empty10:'Нет результатов|Niciun rezultat|No results',search10:'Поиск по атласу|Caută în atlas|Search the atlas',
 catalog10:'Каталог|Catalog|Catalogue',general10:'Общая анатомия|Anatomie generală|General anatomy',
 filter10:'Тип структуры|Tip de structură|Structure type',source10:'Лицензии и источники|Licențe și surse|Licences and sources',
 specimen10:'Доступно отдельно|Disponibil separat|Available separately',latin10:'Латинские названия|Termeni latini|Latin names'
});
const nativeBody10=k=>space9(k)==='f'?'f':'m';
const forBody10=e=>e.detached||femaleIds8.has(e.id)||detailGroups[e.g]?.sex==='f'?'f':'m';
const allowed10=e=>e&&forBody10(e)===window.body10;
function sceneAllowed10(k){return nativeBody10(k)===window.body10}
const fold10=s=>String(s||'').toLowerCase().replaceAll('ё','е').normalize('NFD').replace(/\p{Diacritic}/gu,'').replace(/[^a-zа-я0-9]+/g,' ').trim();
const groupOf10=(map,k)=>Object.keys(map).find(x=>map[x].includes(k));
const systems10=new Map(),regions10=new Map(),groups10=new Map();
for(const [k,g] of Object.entries(detailGroups)){
 systems10.set(k,groupOf10(taxonomy6,k));
 regions10.set(k,groupOf10(regions7,k));
 for(const id of g.ids){
   if(!groups10.has(id))groups10.set(id,[]);
   groups10.get(id).push(k);
 }
}
function primary10(e){
 const keys=groups10.get(e.id)||[];
 return keys.find(k=>k==='femur'&&e.id!=='knee_3'&&e.g==='knee')||e.g||keys[0];
}
function side10(e){
 const s=e.original||e.en||'';
 if(['kidney','kidneyML9','ureterFL9','ureterML10','eye','eyeML10','kneeFL9','kneeML9'].includes(e.g))return 'left8';
 if(['kidneyR9','kidneyMR9','ureterFR9','ureterMR10','eyeR9','eyeMR10','knee','kneeFR9'].includes(e.g))return 'right8';
 return /^right\b|\(right\)/i.test(s)||e.side==='r'?'right8':/^left\b|\(left\)/i.test(s)||e.side==='l'?'left8':'';
}
function type10(e){
 const sys=window.bodySystem11?.(e.id)||systems10.get(primary10(e)),name=e.original||e.en||'';
 if(e.layer==='vessel'||/\b(artery|vein|vessel|arteries|veins)\b/i.test(name))return 'vessel';
 if(sys==='neuro6'||e.layer==='nerve'||/\bnerve\b/i.test(name))return 'nerve';
 if(e.layer==='muscle'||sys==='muscular'||/\bmuscle\b/i.test(name))return 'muscle';
 if(sys==='skeletal'||e.layer==='bone'||/\bbone\b|^((left|right) )?femur$/i.test(name))return 'bone';
 if(/\b(ligament|joint|tendon)\b/i.test(name)||sys==='joints6'||sys==='tendon6')return 'joints6';
 return sys&&sys!=='skeletal'?'organ':'parts10';
}
function concept10(e){
 if(e.g==='prostateM12'&&e.side)return 'prostate:'+e.node;
 if(e.g?.startsWith('omentum')&&e.g.endsWith('12'))return 'organ:omentum';
 if(/^adipose[FM]11$/.test(e.g)){
   const zone={'subcutaneous abdominal adipose tissue umbilicus area':'umbilicus','subcutaneous abdominal adipose tissue RUQ area':'ruq','subcutaneous abdominal adipose tissue LUQ area':'luq'}[e.en];
   if(zone)return 'adipose:abdomen:'+zone;
 }
 const code=(e.ontology||e.fma||'').replace(':','');
 if(/^(FMA|UBERON)\d+$/.test(code)&&e.review9!=='conflict'){
   // Protect laterality when the source has only a generic ontology term.
   return code+(/^UBERON/.test(code)?':'+side10(e):'');
 }
 return e.sourceId?'vhf:'+e.sourceId:'mesh:'+e.id;
}
// Match lower limb samples only on a unique combination of the existing
// Latin term and side. Native geometry and coordinates stay independent.
const muscleTerms10=new Map();
function muscleKey10(e){
 const side=side10(e),base=fold10(e.la?.split(' · ')[0]);
 return side&&base?base+'/'+side:'';
}
for(const e of universe4)if(index.has(e.id)&&type10(e)==='muscle'&&dEligible(e)){
 const key=muscleKey10(e);
 if(key)muscleTerms10.set(key,muscleTerms10.has(key)?null:concept10(e));
}
const catalogue10=new Map(),byMesh10=new Map(),labelsIndex10=new Set();
function index10(key,labels,fields={}){
 let r=catalogue10.get(key);
 if(!r){r={key,terms:new Set(),models:[],scenes:{},...fields};catalogue10.set(key,r)}
 for(const name of labels){
   const value=fold10(name);
   if(value){r.terms.add(value);labelsIndex10.add(value)}
 }
 return r;
}
for(const e of universe4){
 const key=(e.detached&&muscleTerms10.get(muscleKey10(e)))||concept10(e);
 const r=index10(key,[e.ru,e.ro,e.en,e.original,e.la,...(/^FMA2447[45]$/.test(key)?['Femoral bone','Os femoris','Femur','Бедренная кость']:[])]);
 if(!r.terms.size&&e.g){
   r.parentOnly=true;
   for(const name of groupNames10(e.g))r.terms.add(fold10(name));
 }
 r.models.push(e);byMesh10.set(e.id,r);
}
function groupNames10(k){
 return [detailGroups[k].title,...(title4[k]||'').split('|')].map(s=>s.replace(/\s*·\s*(♀|♂|HRA|BodyParts3D|Allen).*$/i,''));
}
// Only explicit concept links are used to align organ-level entries.
const equivalents10={oralM15:'oralF15',epiploicM15:'epiploicF15',colonM12:"large",omentumM12:"omentumF12",mainbronchusM11:"mainbronchusF11",adiposeM11:"adiposeF11",heartM9:'heart',heartF9:'heart',kidneyML9:'kidney',kidneyMR9:'kidneyR9',lungM9:'lung',kneeFR9:'knee',kneeML9:'kneeFL9',eyeML10:'eye',eyeMR10:'eyeR9',hipM9:'hipF9',vesselsM9:'vesselsF9',skinM9:'skin',liverM10:'liver',pancreasM10:'pancreas',smallintestineM10:'small',spinalcordM10:'spine',spleenM10:'spleenF9',thymusM10:'thymusF9',ureterML10:'ureterFL9',ureterMR10:'ureterFR9',urinarybladderM10:'bladderF9'};
for(const k of Object.keys(detailGroups)){
 if(!title4[k])continue;
 const common=equivalents10[k]||k.replace(/^(both|left|right|ru|rm|rl|lu|ll|airway|thorax)m9$/,'$1f9').replace(/M([LR]?)10$/,(_,side)=>'F'+side+'10');
 const organ={kidney:'FMA7205',kidneyR9:'FMA7204',ovary:'FMA7214',ovaryR9:'FMA7213',bladderF9:'FMA15900'}[common];
 const r=index10(organ||'scene:'+common,groupNames10(k),{group:true});r.group=true;
 (r.scenes[nativeBody10(k)]??=[]).push(k);
}
function addTerms10(rows){
 for(const [id,en,la] of rows){
   if(!en||!la||labelsIndex10.has(fold10(en))||labelsIndex10.has(fold10(la)))continue;
   index10('ta:'+id,[en,la],{en,la,reference:true});
 }
}
let termsLoaded10=false;
function requestTerms10(){
 if(termsLoaded10)return;
 termsLoaded10=true;
 const js=el10('script');js.src='nomenclature.js';
 js.onload=()=>{js.remove();if(search10.value)list4()};
 js.onerror=()=>{termsLoaded10=false;js.remove()};
 document.head.append(js);
}
function editOne10(a,b){
 if(Math.abs(a.length-b.length)>1)return false;
 let i=0,j=0,cost=0;
 while(i<a.length&&j<b.length){
   if(a[i]===b[j]){i++;j++;continue}
   if(++cost>1)return false;
   if(a.length===b.length&&a[i]===b[j+1]&&a[i+1]===b[j]){i+=2;j+=2;continue}
   if(a.length>=b.length)i++;
   if(a.length<=b.length)j++;
 }
 return cost+a.length-i+b.length-j<=1;
}
function score10(r,q){
 if(r.terms.has(q))return 0;
 let best=Infinity;
 for(const name of r.terms){
   if(name.startsWith(q))return 1;
   if(name.includes(q))best=2;
   else if(best>2&&q.length>=4&&(editOne10(name,q)||(!q.includes(' ')&&name.split(' ').some(w=>editOne10(w,q)))))best=3;
 }
 return best;
}
function resolve10(r){
 const linked=r.scenes[window.body10];
 const e=r.group&&linked?.length&&detailGroups[linked.at(-1)].ids.length>1?null:r.models.find(allowed10)||(!linked?r.models[0]:null);
 const k=r.group?(linked||r.scenes.f||r.scenes.m).at(-1):e?primary10(e):null;
 const body=e?forBody10(e):k?nativeBody10(k):null;
 const sys=(e&&window.bodySystem11?.(e.id))||systems10.get(k),region=(e&&/^FMA2447[45]$/.test(r.key)?'lower':regions10.get(k))||(e&&groups10.get(e.id)?.map(g=>regions10.get(g)).find(Boolean));
 const name=r.reference?(lang4==='en'?r.en:r.la):e?name4(e):sceneTitle4(k);
 const type=e?type10(e):({skeletal:'bone',muscular:'muscle',joints6:'joints6',cardio6:'vessel',neuro6:'nerve'})[sys]||(r.reference?'parts10':'organ');
 return {r,e,k,body,sys,region,name,type,la:e?.la||r.la||(k&&groupNames10(k)[3])};
}
function find10(query,type='all10',fav=false){
 const q=fold10(query),rows=[];
 for(const r of catalogue10.values()){
   if(fav&&!r.models.some(e=>favorites4.has(e.id)))continue;
   if(!q&&r.reference)continue;
   const score=q?score10(r,q):0;if(!Number.isFinite(score))continue;
   const row=resolve10(r);
   if(!q&&!fav&&row.body!==window.body10)continue;
   if(type!=='all10'&&type!==row.type&&!(type==='parts10'&&row.e?.g))continue;
   rows.push({...row,rank:score+(r.parentOnly?4:0)+(r.reference?.5:0)+(row.body&&row.body!==window.body10?.2:0)});
 }
 return rows.sort((a,b)=>a.rank-b.rank||a.type.localeCompare(b.type)||a.name.localeCompare(b.name));
}
async function open10({e,k,body}){
 if(state4.quiz)return;
 if(body&&body!==window.body10){
   if(!confirm(tr('switch10')+' '+tr(body==='m'?'male8':'female8')))return;
   window.body10=body;save4('body10',body);useSex8(body);
 }
 search10.blur();search10.value='';filter10.value='all10';onlyFav4=false;
 $('favFilter4').setAttribute('aria-pressed','false');$('left4').classList.remove('searching');
 regional7=false;hidden4.clear();depth4=0;state4.showDots=true;
 if(k&&detailGroups[k]){
   await scene4(k);
   if(!e&&state4.key===k&&!state4.quiz)showScene10(k);
 }
 else if(e){state4.key='archive';state4.mode='solo';state4.id=e.id;await render4()}
 if(e&&!state4.quiz&&(!k||state4.key===k)){
   pick4(e);if(geo.has(e.id))focus8.onclick();
 }
 if(compact9())$('left4').hidden=true;
}
const search10=$('search4'),filter10=el10('select'),left10=$('left4');
filter10.id='filter10';selector8.id='body10';sys5.id='system10';region7.id='region10';
selector8.before(search10,filter10);
const quick10=el10('section');quick10.id='quick10';$('viewport4').append(quick10);
function quickLinks10(){
 quick10.hidden=resting8||!!state4.quiz||state4.mode!=='scene'||state4.key!=='archive'||!!state4.id;
 if(quick10.hidden)return;
 const links=el10('div');
 for(const [sys,keys] of Object.entries(taxonomy6)){
   const choices=keys.filter(k=>sceneAllowed10(k)&&(!examMenu5||dCandidates(detailGroups[k],lang4).length));
   if(!choices.length)continue;
   links.append(button4(tr(sys),()=>{regional7=false;sys5.value=sys;scene4(choices[0])}));
 }
 quick10.replaceChildren(el10('h2',tr('allSystems')),links);
}
function result10(row){
 const {e,k,name,la,sys,region,body,r}=row;
 const b=button4(name,()=>open10(row));
 b.disabled=!!r.reference;
 const meta=[r.parentOnly&&sceneTitle4(k),read4('latin10','yes')==='yes'&&la&&la!==name&&la,sys&&tr(sys),region&&tr(region),e&&side10(e)&&tr(side10(e)),body&&body!==window.body10&&tr(body==='m'?'male8':'female8'),r.reference&&tr('noMesh10')];
 b.append(el10('small',[...new Set(meta.filter(Boolean))].join(' · ')));
 if(e&&state4.id===e.id)b.setAttribute('aria-current','true');
 return b;
}
list4=function(){
 const box=$('results4'),query=search10.value.trim(),active=!!query||onlyFav4||filter10.value&&filter10.value!=='all10';
 box.replaceChildren();left10.classList.toggle('searching',!!active);filter10.hidden=!active&&!search10.matches(':focus');
 if(state4.quiz||resting8){$('count4').textContent='';return}
 let rows;
 if(active)rows=find10(query,filter10.value||'all10',onlyFav4);
 else{
   const items=state4.mode==='overview'?overview5():sceneParts4();
   rows=items.map(e=>({...resolve10(byMesh10.get(e.id)),e,k:state4.key,name:name4(e),body:forBody10(e)}));
 }
 $('count4').textContent=rows.length?tr('all10')+' · '+rows.length:active?tr('empty10'):'';
 for(const row of rows.slice(0,state4.cap)){
   if(active&&box.lastElementChild?.dataset.type!==row.type){
     box.append(el10('small',tr(row.type),'group10'));
   }
   const b=result10(row);b.dataset.type=row.type;if(!active)b.onclick=()=>{pick4(row.e);if(!state4.quiz&&geo.has(row.e.id))focus8.onclick()};
   box.append(active&&window.contextLink11?contextLink11(row,b):b);
 }
 if(rows.length>state4.cap)box.append(button4(tr('more'),()=>{state4.cap+=60;list4()}));
};
let searchTimer10;
search10.oninput=()=>{clearTimeout(searchTimer10);requestTerms10();state4.cap=60;searchTimer10=setTimeout(list4,90)};
search10.onfocus=()=>{filter10.hidden=false;requestTerms10()};
filter10.onchange=()=>{state4.cap=60;list4()};
const orient10=button4('',()=>{
 const folded=$('viewport4').classList.toggle('collapse');cube8.tabIndex=folded?-1:0;
 orient10.setAttribute('aria-expanded',String(!folded));
});
orient10.id='orient10';iconPaths9.arrow='M5 9l7 7 7-7';icon9(orient10,'arrow');orient10.setAttribute('aria-expanded','true');cube8.after(orient10);
let sheetGesture10;
handle8.onpointerdown=e=>{
 handle8.setPointerCapture(e.pointerId);
 sheetGesture10={start:e.clientY,h:sheet8.offsetHeight,base:sheet8.parentElement.clientHeight};
};
handle8.onpointermove=e=>{
 if(!sheetGesture10)return;
 const {start,h,base}=sheetGesture10;
 sheet8.style.height=Math.min(base*.72,Math.max(90,h+start-e.clientY))+'px';
};
handle8.onpointerup=e=>{
 if(!sheetGesture10)return;
 const dy=e.clientY-sheetGesture10.start;
 sheet8.style.height='';sheetGesture10=null;
 if(Math.abs(dy)<6)sheet8.classList.toggle('expanded8');
 else if(dy>42&&!sheet8.classList.contains('expanded8'))sheet8.hidden=true;
 else sheet8.classList.toggle('expanded8',dy<0);
};
handle8.onpointercancel=()=>{sheetGesture10=null;sheet8.style.height=''};
handle8.onclick=e=>{if(!e.detail)sheet8.classList.toggle('expanded8')};
function showScene10(k){
 const panel=$('info4'), ids=detailGroups[k].ids;
 if(ids.length===1){pick4(model4(ids[0]));return}
 panel.replaceChildren(el10('h2',sceneTitle4(k)));
 const text=groupNames10(k)[3];
 if(text&&lang4!=='la'&&read4('latin10','yes')==='yes')panel.append(el10('p',text));
 const parts=el10('details');parts.append(el10('summary',tr('parts10')+' · '+ids.length));
 for(const id of ids)parts.append(button4(name4(model4(id)),()=>{pick4(model4(id));focus8.onclick()}));
 panel.append(parts);sheet8.hidden=false;
}
const tree10=el10('details');tree10.id='tree10';route7.before(tree10);
function buildTree10(){
 tree10.replaceChildren(el10('summary',tr('catalog10')));
 if(!tree10.open)return;
 const branch=(parent,label,populate)=>{
   const section=el10('details');section.append(el10('summary',label));
   section.ontoggle=()=>{if(section.open&&section.childElementCount===1)populate(section)};parent.append(section);
 };
 for(const [sys,keys] of Object.entries(taxonomy6)){
   const choices=keys.filter(sceneAllowed10);if(!choices.length)continue;
   branch(tree10,tr(sys),section=>{
     const byRegion=new Map();
     for(const k of choices){
       const area=regions10.get(k)||'general10';if(!byRegion.has(area))byRegion.set(area,[]);
       byRegion.get(area).push(k);
     }
     for(const [area,groups] of byRegion)branch(section,tr(area),box=>{
       for(const k of groups)branch(box,sceneTitle4(k),part=>{
         part.append(button4(tr('display9'),()=>{tree10.open=false;open10({k,body:window.body10})}));
         for(const id of detailGroups[k].ids){
           const e=model4(id);
           part.append(button4(name4(e),()=>{tree10.open=false;open10({k,e,body:window.body10})}));
         }
       });
     });
   });
 }
 const additional=universe4.filter(e=>allowed10(e)&&!groups10.has(e.id));
 if(additional.length)branch(tree10,tr('general10'),box=>{
   const classOf=e=>window.bodySystem11?.(e.id)||type10(e);
   const types=new Set(additional.map(classOf));
   for(const type of types)branch(box,tr(type),group=>{
     for(const e of additional.filter(e=>classOf(e)===type))group.append(button4(name4(e),()=>{tree10.open=false;open10({e,body:window.body10})}));
   });
 });
}
tree10.ontoggle=buildTree10;
function locale10(){
 buildTree10();tree10.hidden=!!state4.quiz;
 orient10.ariaLabel=orient10.title=tr('cube10');cube8.ariaLabel=tr('how8');
 search10.placeholder=search10.ariaLabel=tr('search10');
 options9(filter10,['all10','bone','muscle','organ','vessel','nerve','joints6','parts10'],'filter10');
 $('favFilter4').textContent=tr('favorites');
 $('classic4').hidden=true;
 quickLinks10();list4();
}
const start10=enter8;
enter8=function(exam){useSex8(window.body10);start10(exam);filter10.value='all10';quickLinks10();list4()};
const prevScene10=scene4;
scene4=function(k){
 if(!detailGroups[k]||state4.quiz)return;
 window.body10=nativeBody10(k);filter10.value='all10';onlyFav4=false;
 return prevScene10(k);
};
const oldSelector10=selector8.onchange;
selector8.onchange=async()=>{
 filter10.value='all10';search10.value='';onlyFav4=false;
 const next=selector8.value,active=byMesh10.get(state4.id),other=active?.models.find(e=>forBody10(e)===next);
 if(other&&state4.mode!=='overview'&&state4.mode!=='body'){
   window.body10=next;save4('body10',next);
   await open10(resolve10(active));
 }else await oldSelector10();
 list4();
};
if(window.body10==='f')useSex8('f');
refresh5();
