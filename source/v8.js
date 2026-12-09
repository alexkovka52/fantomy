Object.assign(i18n4,{
 home8:'Главная|Acasă|Home|Initium',sub8:'Интерактивный атлас анатомии человека|Atlas interactiv de anatomie umană|Interactive human anatomy atlas|Atlas anatomicus interactivus',resume8:'Продолжить обучение|Continuă studiul|Continue studying|Perge studere',
 male8:'Мужской · BodyParts3D|Masculin · BodyParts3D|Male · BodyParts3D|Mas · BodyParts3D',female8:'Женский · HRA|Feminin · HRA|Female · HRA|Femina · HRA',skin8:'Поверхность тела|Suprafața corpului|Body surface|Superficies corporis',
 pan8:'Перемещение|Deplasare|Pan|Translatio',focus8:'Фокус на структуре|Centrează structura|Focus selection|Centrum structurae',reset8:'Сброс камеры|Resetează camera|Reset camera|Restitue cameram',
 guide8:'Управление|Comenzi|Controls|Moderamen',how8:'Тяни для вращения. Shift или правая кнопка — перемещение. Колесо приближает к курсору. Два пальца перемещают и приближают. Двойное касание фокусирует структуру.|Trage pentru rotire. Shift sau butonul drept deplasează. Rotița apropie spre cursor. Două degete deplasează și măresc. Atinge de două ori pentru focalizare.|Drag to rotate. Shift or right drag pans. Scroll to zoom at the cursor. Two fingers pan and zoom together. Double-tap to focus.|Trahe ad rotandum. Shift ad transferendum. Duobus digitis transfer et amplifica. Bis tange ad structuram inspiciendam.',
 bookmark8:'Сохранить ракурс|Salvează vederea|Save view|Serva aspectum',restore8:'Открыть ракурс|Deschide vederea|Restore saved view|Restitue aspectum',front8:'Спереди|Anterior|Anterior|Anterior',back8:'Сзади|Posterior|Posterior|Posterior',side8:'Сбоку|Lateral|Lateral|Lateralis',above8:'Сверху|Superior|Superior|Superior',repro8:'Репродуктивная система|Sistem genital|Reproductive system|Systema genitale'
});
const front8=$('landing8'),startTitle8=front8.querySelector('h1');startTitle8.textContent='Anatomia';
const cam8=()=>({yaw,pitch,origin:origin.slice(),extent,viewScale});
function putCam8(c){if(!c||![c.yaw,c.pitch,c.extent,c.viewScale,...(c.origin||[])].every(Number.isFinite)||c.origin.length!==3||c.extent<=0)return;yaw=c.yaw;pitch=c.pitch;extent=c.extent;viewScale=c.viewScale;origin=c.origin.slice();draw()}
function json8(k){try{return JSON.parse(read4(k,'null'))}catch{return null}}
let resting8=true,sex8='m',panMode8=false,localCam8=null;
const malePools8={...pool5,repro8:new Map()},femalePools8={skin8:new Map(),organ:new Map(),nerve:new Map(),repro8:new Map()};
const maleRepro8=new Set(detailGroups.male.ids);
for(const [layer,items] of Object.entries(malePools8))if(layer!=='repro8')for(const [id,e] of items){
 if(maleRepro8.has(id)||/testis|testicular|scrot|penis|penile|prostate|seminal|epididym|deferens|spermatic|bulbourethral|cremaster/i.test(index.get(id)?.original||'')){malePools8.repro8.set(id,e);items.delete(id)}
}
for(const id of maleRepro8)if(index.has(id))malePools8.repro8.set(id,model4(id));
for(const [k,layer] of Object.entries({skin:'skin8',kidney:'organ',lung:'organ',eye:'organ',liver:'organ',pancreas:'organ',small:'organ',spine:'nerve',uterus:'repro8',tube:'repro8',ovary:'repro8'})){
 const g=detailGroups[k];if(!g.file.startsWith('VH_F_'))continue;
 for(const id of g.ids)femalePools8[layer].set(id,model4(id))
}
colors.skin8=[.8,.72,.62];const selector8=document.createElement('select');layersBox5.before(selector8);
function useSex8(v){sex8=v==='f'?'f':'m';for(const k of Object.keys(pool5))delete pool5[k];Object.assign(pool5,sex8==='m'?malePools8:femalePools8);for(const k of [...layers5])if(!pool5[k])layers5.delete(k);if(sex8==='f')layers5.add('skin8');if(!layers5.size)layers5.add('organ');selector8.value=sex8}
useSex8('m');
detailGroups.pelvisF8={title:'Матка и левые придатки · HRA',file:'VH_F_reference_collection',ids:[...femalePools8.repro8.keys()],ref:'https://humanatlas.io/3d-reference-library'};title4.pelvisF8='Uter și anexe stângi · HRA|Uterus and left adnexa · HRA|Uterus et adnexa sinistra · HRA';taxonomy6.reprod6.unshift('pelvisF8');regions7.pelvis7.unshift('pelvisF8');
function free8(){for(const g of geo.values()){gl?.deleteBuffer(g.buffer);if(g.elements)gl?.deleteBuffer(g.elements)}geo.clear()}
function snapshot8(){return {key:state4.key,id:state4.id,mode:state4.mode,sex:sex8,layers:[...layers5],contextLayers:[...state4.layers],hidden:[...hidden4],depth:depth4,dots:state4.showDots,cam:cam8(),regional:regional7,region:region7.value,sys:sys5.value}}
function remember8(){if(!resting8&&!state4.quiz&&(state4.key!=='archive'||state4.id||state4.mode==='overview')&&visible.length)save4('atlas8-last',JSON.stringify(snapshot8()))}
function home8(){remember8();resting8=true;state4.run++;state4.quiz=null;next4.hidden=true;state4.id=null;sel=null;visible=[];free8();setMsg4('');front8.hidden=false;$('desk4').hidden=true;$('left4').hidden=true;if(app6.classList.contains('max4'))toggleFull6(false);locale8()}
function enter8(exam){resting8=false;front8.hidden=true;$('desk4').hidden=false;$('left4').hidden=false;$('right4').hidden=true;state4.key='archive';state4.mode='scene';state4.id=null;state4.quiz=null;visible=[];sel=null;examMenu5=exam;regional7=false;sys5.value='skeletal';refresh5();$('scene4').selectedIndex=-1;$('exam4').disabled=true;$('results4').replaceChildren();$('count4').textContent='';draw()}
async function restore8(s){if(!s)return;enter8(false);useSex8(s.sex);layers5.clear();for(const k of s.layers||[])if(pool5[k])layers5.add(k);
 state4.key=detailGroups[s.key]?s.key:'archive';state4.id=model4(s.id)?s.id:null;state4.mode=['overview','solo','body','scene'].includes(s.mode)?s.mode:'scene';state4.layers=new Set(s.contextLayers||['bone']);hidden4.clear();for(const id of s.hidden||[])hidden4.add(id);depth4=s.depth||0;state4.showDots=s.dots!==false;regional7=!!s.regional;region7.value=s.region||'head7';sys5.value=s.sys||'skeletal';$('left4').hidden=innerWidth<850;list4();panel4();refresh5();await render4();putCam8(s.cam)}
const retHome8=button4('',home8);modes5.before(retHome8);$('startStudy8').onclick=()=>enter8(false);$('startQuiz8').onclick=()=>enter8(true);$('resume8').onclick=()=>restore8(json8('atlas8-last'));
const menuBefore8=$('menu4').onclick;$('menu4').onclick=()=>resting8?enter8(false):menuBefore8();
const targetBefore8=target4;target4=function(){return resting8?[]:targetBefore8()};
const renderBefore8=render4;render4=async function(refit=true){if(resting8)return;await renderBefore8(refit);if(resting8)free8();else remember8()};
const origOpen8=openBody5;openBody5=function(){if(resting8)enter8(false);return origOpen8()};
selector8.onchange=async()=>{const y=yaw,p=pitch,z=viewScale;state4.run++;visible=[];free8();useSex8(selector8.value);await openBody5();yaw=y;pitch=p;viewScale=z;draw();remember8()};
const prevScene8=scene4;scene4=function(k){if(resting8)enter8(false);const file=detailGroups[k]?.file||'';if(file.startsWith('VH_F_'))useSex8('f');else if(file.startsWith('VH_M_')||detailGroups[k]?.ids.some(id=>index.has(id)))useSex8('m');return prevScene8(k)};
const oldCtx8=bottom6.onclick;bottom6.onclick=async()=>{if(state4.mode==='body'){oldCtx8();await render4(false);putCam8(localCam8);return}localCam8=cam8();if(index.has(state4.id))useSex8('m');oldCtx8()};
const controls8=$('tools4'),pan8=button4('✥',()=>{panMode8=!panMode8;pan8.setAttribute('aria-pressed',String(panMode8));pan8.classList.toggle('active',panMode8)}),reset8=button4('↺',()=>{yaw=.1;pitch=.04;fit();remember8()}),focus8=button4('◎',()=>{if(state4.id)fit([model4(state4.id)]);remember8()});
controls8.prepend(pan8);controls8.append(focus8,reset8);
const guide8=document.createElement('details');guide8.id='guide8';const guideHead8=document.createElement('summary'),guideText8=document.createElement('p');guide8.append(guideHead8,guideText8);$('left4').append(guide8);
const saveView8=button4('',()=>{if(!visible.length)return;save4('atlas8-view',JSON.stringify(snapshot8()));locale8()}),restoreView8=button4('',()=>restore8(json8('atlas8-view')));guide8.append(saveView8,restoreView8);
const orient8=document.createElement('select');orient8.id='orient8';$('viewport4').append(orient8);
orient8.onchange=()=>{const v={front8:[0,0],back8:[Math.PI,0],side8:[Math.PI/2,0],above8:[0,Math.PI/2]}[orient8.value];if(v){[yaw,pitch]=v;draw();remember8()}orient8.selectedIndex=0};
function locale8(){front8.querySelector('p').textContent=tr('sub8');for(const [id,k] of [['startStudy8','study'],['startQuiz8','exam'],['resume8','resume8']])$(id).textContent=tr(k);
 $('resume8').hidden=!json8('atlas8-last');retHome8.textContent=tr('home8');guideHead8.textContent=tr('guide8');guideText8.textContent=tr('how8');saveView8.textContent=tr('bookmark8');restoreView8.textContent=tr('restore8');restoreView8.disabled=!json8('atlas8-view');
 selector8.replaceChildren(new Option(tr('male8'),'m'),new Option(tr('female8'),'f'));selector8.value=sex8;selector8.hidden=state4.mode!=='overview'||examMenu5;
 orient8.replaceChildren(new Option('◈',''),...['front8','back8','side8','above8'].map(k=>new Option(tr(k),k)));
 for(const [el,key] of [[pan8,'pan8'],[focus8,'focus8'],[reset8,'reset8']])el.title=el.ariaLabel=tr(key)
}
const refreshBefore8=refresh5;refresh5=function(){refreshBefore8();locale8()};
const points8=new Map();let tap8=null,prevTap8=null;
function panCamera8(dx,dy){const d=2*extent/(viewScale*Math.max(1,Math.min(canvas.clientWidth,canvas.clientHeight))),a=-dx*d,b=dy*d;origin=[origin[0]+a*Math.cos(yaw)-b*Math.sin(yaw)*Math.sin(pitch),origin[1]-a*Math.sin(yaw)-b*Math.cos(yaw)*Math.sin(pitch),origin[2]+b*Math.cos(pitch)]}
function zoomAt8(f,x,y){const box=canvas.getBoundingClientRect(),dx=x-box.left-box.width/2,dy=y-box.top-box.height/2,old=viewScale;viewScale=Math.max(.16,Math.min(40,old*f));panCamera8(dx*(1-viewScale/old),dy*(1-viewScale/old));draw()}
function gesture8(){const a=[...points8.values()],b=a[1]||a[0];return {x:(a[0].x+b.x)/2,y:(a[0].y+b.y)/2,d:Math.hypot(a[0].x-b.x,a[0].y-b.y)}}
canvas.oncontextmenu=e=>e.preventDefault();canvas.onwheel=e=>{e.preventDefault();zoomAt8(Math.exp(-Math.max(-300,Math.min(300,e.deltaY))*.002),e.clientX,e.clientY);remember8()};
canvas.onpointerdown=e=>{points8.set(e.pointerId,{x:e.clientX,y:e.clientY});try{canvas.setPointerCapture(e.pointerId)}catch{}if(points8.size===1)tap8={x:e.clientX,y:e.clientY,moved:false,pan:panMode8||e.shiftKey||e.button===1||e.button===2,click:e.button===0};else if(tap8)tap8.moved=true};
canvas.onpointermove=e=>{if(!points8.has(e.pointerId)||!tap8)return;const a=gesture8();points8.set(e.pointerId,{x:e.clientX,y:e.clientY});const b=gesture8(),dx=b.x-a.x,dy=b.y-a.y;
 if(points8.size>=2){tap8.moved=true;panCamera8(dx,dy);if(a.d&&b.d)zoomAt8(b.d/a.d,b.x,b.y)}
 else{tap8.moved||=Math.hypot(e.clientX-tap8.x,e.clientY-tap8.y)>4;if(!tap8.moved)return;if(tap8.pan)panCamera8(dx,dy);else{yaw+=dx*.009;pitch=Math.max(-1.56,Math.min(1.56,pitch+dy*.009))}}draw()};
canvas.onpointerup=e=>{if(!points8.has(e.pointerId))return;points8.delete(e.pointerId);if(!points8.size&&tap8){if(!tap8.moved&&tap8.click){const obj=hit(e.clientX,e.clientY);if(obj){const now=performance.now(),twice=prevTap8&&prevTap8.id===obj.id&&now-prevTap8.t<420&&!state4.quiz;pick4(obj);if(twice)fit([obj]);prevTap8={id:obj.id,t:now}}}tap8=null;remember8()}};
canvas.onpointercancel=e=>{points8.delete(e.pointerId);if(tap8)tap8.moved=true;if(!points8.size)tap8=null};
window.addEventListener('pagehide',remember8);document.addEventListener('keydown',e=>{if(resting8||state4.quiz||e.ctrlKey||e.metaKey||e.altKey||document.querySelector('dialog[open]')||e.target.closest('input,textarea,select'))return;if(e.key.toLowerCase()==='p')$('dot4').click();if(e.key.toLowerCase()==='f')focus8.click();if(e.key==='0')reset8.click()});
home8();
