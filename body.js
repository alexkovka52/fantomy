'use strict';
// Geometry stays in the native frame. UI systems are views over existing mesh IDs.
labels10({
 fat11:'Подкожный жир|Țesut adipos subcutanat|Subcutaneous fat',
 extra11:'Другие структуры|Alte structuri|Other structures',
 lymphoid11:'Лимфоидные органы|Organe limfoide|Lymphoid organs',
 preset11:'Комбинации слоёв|Combinații de straturi|Layer presets',
 organs11:'Внутренние органы|Organe interne|Internal organs',
 detail11:'Органы в теле|Organe în corp|Organs in context',
 frame11:'Скелет, мышцы и сосуды|Schelet, mușchi și vase|Skeleton, muscles and vessels',
 show12:'Показать всё|Arată tot|Show all',
 lungs12:'Лёгкие и гортань|Plămâni și laringe|Lungs and larynx',
 colon12:'Толстая кишка|Intestinul gros|Large intestine',
 ovaries12:'Оба яичника|Ambele ovare|Both ovaries',
 pelvis12:'Яичники, трубы и матка|Ovare, trompe și uter|Ovaries, tubes and uterus',
 sample12:'Кишка представлена референсной моделью. Форма и положение условны.|Intestinul este un model de referință. Forma și poziția sunt orientative.|The intestine is a reference model. Shape and position are illustrative.',
 separate11:'Два пространственно независимых вида. Слои между ними не совмещаются.|Două vederi independente. Straturile nu se suprapun între ele.|Two independent views. Layers cannot be combined across views.',
 save11:'Сохранить вид|Salvează vederea|Save view',
 fade11:'Полупрозрачность|Semitransparență|Translucency',
 systems11:'Системы и слои|Sisteme și straturi|Systems and layers',
 preview11:'Видимые структуры|Structuri vizibile|Visible structures',
 artery11:'Артерии|Artere|Arteries',vein11:'Вены|Vene|Veins',
 depth11:'Скрыть наружные слои|Ascunde straturile externe|Hide outer layers'
});
const frames11={m:malePools8,h:humanMale9,f:femalePools8};
const native11=new Map(),system11=new Map(),fade11=new Set(),depths11=new Map();
const base11={bone:'skeletal',muscle:'muscular',joints6:'joints6',tendon:'tendon6',vessel:'cardio6',nerve:'neuro6',resp6:'resp6',repro8:'reprod6',skin8:'skin6',breast9:'skin6'};
function classify11(e,layer){
 if(e.officialOnly15)return e.ontology==='UBERON:0001684'?'skeletal':'digestive6';
 const n=index.get(e.id)?.original||e.original||e.en||'';
 if(['large','colonM12','omentumF12','omentumM12'].includes(e.g))return 'digestive6';
 if(layer==='repro8')return 'reprod6';
 if(/adrenal gland|pituitary gland|pineal body/i.test(n))return 'endo6';
 if(/hepatic biliary|hepatic duct|cystic duct|pancreatic duct|taenia (libera|mesocolica|omentalis)|appendix|ileocecal|mesocolon|sublingual gland|submandibular gland|^tongue$|^lip$|pharyngeal raphe|pterygomandibular raphe/i.test(n))return 'digestive6';
 if(/pulmonary valve|venous network|branches of thoracic aorta/i.test(n))return 'cardio6';
 if(/cricoid|alar cartilage|nasal cartilage|epiglottis|arytenoid|corniculate|cuneiform cartilage|conus elasticus|thyrohyoid membrane|thyroid cartilage/i.test(n))return 'resp6';
 if(/^urethra$/i.test(n))return 'urinary6';
 if(/^skin$|pubic hair|hair of head|eyebrow/i.test(n))return 'skin6';
 if(/external ear|choroid$|corona ciliaris|\blens$|eyelid|trochlea of .*oblique/i.test(n))return 'sense6';
 if(/costal cartilage/i.test(n))return 'skeletal';
 if(/interosseous membrane/i.test(n))return 'joints6';
 if(/iliotibial tract|linea alba|common tendinous ring/i.test(n))return 'tendon6';
 if(/head of .*(flexor|gastrocnemius|biceps|adductor|pronator)|pectoralis major|interossei of|lumbricals of/i.test(n))return 'muscular';
 if(/ciliary ganglion|commissure|colliculus|spinal cord|forebrain|corpus callosum|habenula|\binsula$|internal capsule|interventricular foramen|amygdala|globus pallidus|interpeduncular fossa|lamina terminalis|geniculate body|mammillary body|medulla oblongata|midbrain|^pons$|stria terminalis|tuber cinereum|occipital lobe|telencephalon|parietal lobule/i.test(n))return 'neuro6';
 if(/lymphatic|lymph node/i.test(n))return 'lymph6';
 if(/spleen|thymus|palatine tonsil/i.test(n)||/^(spleen|thymus|palatinetonsil)/.test(e.g))return 'lymphoid11';
 if(/subcutaneous abdominal adipose/i.test(n))return 'skin6';
 if(layer==='vessel'||/\b(artery|vein|arteries|veins)\b/i.test(n))return 'cardio6';
 if(/\bnerve\b/i.test(n))return 'neuro6';
 if(/tendon|fascia\b|aponeurosis|retinaculum/i.test(n))return 'tendon6';
 if(base11[layer])return base11[layer];
 const sys=systems10.get(primary10(e));
 if(sys&&sys!=='multi')return sys;
 if(/bronch|pulmonary segment|lung|trachea|larynx/i.test(n))return 'resp6';
 if(/tooth|teeth|gingiva|incisor|canine|molar|hepatovenous|liver|intestine|stomach|pancreas|gallbladder|esophagus|rectum/i.test(n))return 'digestive6';
 if(/ligament|intervertebral disc|intervertebral disk|\bjoint\b/i.test(n))return 'joints6';
 if(/muscle|levatores costarum/i.test(n))return 'muscular';
 if(/gyrus|cerebr|cerebell|ventricle of brain|thalam|hippocamp|putamen|caudate nucleus/i.test(n))return 'neuro6';
 if(/cornea|retina\b|sclera|lacrimal|eyeball|iris\b|vitreous/i.test(n))return 'sense6';
 return 'extra11';
}
const included11=new Set(Object.values(malePools8).flatMap(m=>[...m.keys()]));
malePools8.extra11=new Map();
for(const e of entries)if(!included11.has(e.id))malePools8.extra11.set(e.id,model4(e.id));
if(sex8==='m')pool5.extra11=malePools8.extra11;
for(const [frame,pools] of Object.entries(frames11)){
 // Subcutaneous samples have their own GLB and should not delay a visceral view.
 if(frame!=='m'){
   pools.fat11=new Map();
   for(const [id,e] of pools.organ)if(e.g?.startsWith('adipose')){
     pools.fat11.set(id,e);pools.organ.delete(id);
   }
   if(frame===sex8)pool5.fat11=pools.fat11;
 }
 const map=new Map();
 for(const [layer,items] of Object.entries(pools))for(const [id,e] of items){
   map.set(id,e);system11.set(id,classify11(model4(id),layer));
 }
 native11.set(frame,map);
}
let active11=null;
const subset11=()=>active11?.frame===sex8?active11.ids:null;
const legacyOverview11=overview5;
overview5=function(layers=layers5){
 const ids=layers===layers5&&state4.mode==='overview'&&subset11();
 const items=ids?[...ids].map(id=>native11.get(sex8).get(id)).filter(Boolean):legacyOverview11(layers);
 if(layers!==layers5||state4.mode!=='overview')return items;
 if(!hidden4.size&&!depths11.size)return items;
 const cuts=[...depths11];
 return items.filter(e=>!hidden4.has(e.id)&&!cuts.some(([k,n])=>depthAt11(k,e.id)<n));
};
function depthAt11(k,id){
 const g=detailGroups[k];
 if(!g?.ids.includes(id))return Infinity;
 return k==='back'?depthOf(id):g.depths?.[id]??Infinity;
}
function reset11(){
 window.alpha13=new Map();active11=null;fade11.clear();depths11.clear();hidden4.clear();resetClip6();
}
// The public overview always rebuilds the native set, even after Clear or Solo.
// Explicit preset/state restoration bypasses this entry point.
async function openOverview12(frame=window.body10==='f'?'f':'h'){
 if(state4.quiz)return;
 if(resting8)enter8(false);
 stopStudy10();reset11();filter10.value='all10';onlyFav4=false;
 state4.mode='overview';state4.key='archive';state4.id=null;
 layers5.clear();useSex8(frame);layers5.clear();
 for(const k of Object.keys(pool5))if(!(frame==='m'&&k==='repro8'))layers5.add(k);
 // HRA skin is a translucent outline. BP skin is opaque and optional.
 const ids=[...native11.get(frame).keys()].filter(id=>
   frame==='m'?!['skin6','reprod6'].includes(system11.get(id)):!model4(id).g?.startsWith('oral'));
 active11={frame,ids:new Set(ids)};
 return oldOpen11();
}
overviewButton5.onclick=()=>openOverview12();
const oldOpen11=openBody5;
openBody5=function(){reset11();return oldOpen11()};
const oldSave11=snapshot8,oldRestore11=restore8;
snapshot8=function(){
 const s=oldSave11();s.angles11=angles11.map(a=>a.value);
 if(s.mode==='overview'||s.mode==='solo'&&s.key==='archive'){
   s.visibility11={opacity:[...(window.alpha13||[])],ids:subset11()?[...subset11()]:null,fade:[...fade11],depth:[...depths11]};
 }
 return s;
};
restore8=function(s){
 reset11();
 const v=s?.visibility11;
 window.alpha13=new Map(v?.opacity||[]);
 if(v?.ids)active11={frame:s.sex,ids:new Set(v.ids)};
 for(const k of v?.fade||[])fade11.add(k);
 for(const [k,n] of v?.depth||[])if(detailGroups[k])depths11.set(k,n);
 return oldRestore11(s).then(()=>{if(!s)return;angles11.forEach((a,i)=>a.value=s.angles11?.[i]??30);if(s.cut&&s.cut!=="off6"&&["solo","overview"].includes(s.mode)){direction6.value=s.cut;offset6.value=s.offset??50;cutBox6.hidden=false;slice6()}});
};
window.faded11=id=>state4.mode==='overview'&&fade11.has(system11.get(id));
function apply11(ids,refit=false){
 active11={frame:sex8,ids:new Set(ids)};
 if(!overview5().some(e=>e.id===state4.id))state4.id=null;
 panel4();refresh5();list4();return render4(refit);
}
function select11(test){
 reset11();
 return apply11([...native11.get(sex8).values()].filter(test).map(e=>e.id),true);
}
const organs11=['digestive6','resp6','urinary6','reprod6','endo6','lymphoid11'];
function controls11(){
 if(layersBox5.hidden||state4.mode!=='overview'||state4.quiz)return;
 const box=layersBox5,frame=native11.get(sex8);
 const rows=new Map();
 for(const id of frame.keys()){
   const k=system11.get(id);
   if(!rows.has(k))rows.set(k,[]);
   rows.get(k).push(id);
 }
 box.replaceChildren();box.classList.add('body11');
 const shown=new Set(overview5().map(e=>e.id));
 if(sex8!=='f'){
   const switcher=button4(tr(sex8==='m'?'detail11':'frame11'),()=>{
     return openOverview12(sex8==='m'?'h':'m');
   });
   box.append(switcher,el10('small',tr('separate11')));
 }
 const presets=el10('select');presets.id='presets11';presets.ariaLabel=tr('preset11');
 presets.add(new Option(tr('preset11'),''));
 const actions=new Map();
 function add(key,fn,label=tr(key)){actions.set(key,fn);presets.add(new Option(label,key))}
 add('all10',()=>select11(()=>true),tr('show12'));
 add('clear9',()=>select11(()=>false));
 add('default10',()=>openOverview12(sex8));
 if(sex8!=='m'){
   const subset=(label,keys)=>{
     const ids=keys.flatMap(k=>detailGroups[k].ids);
     if(ids.every(id=>frame.has(id)))add(label,()=>{reset11();return apply11(ids,true)});
   };
   subset('lungs12',sex8==='f'?['lung','larynxF10']:['lungM9','larynxM10']);
   subset('oral15',[sex8==='f'?'oralF15':'oralM15']);
   subset('colon12',[sex8==='f'?'large':'colonM12']);
   if(sex8==='f'){
     subset('ovaries12',['ovary','ovaryR9']);
     subset('pelvis12',['uterus','ovary','ovaryR9','tube','tubeR9']);
   }
 }
 const combos={skeletal:['skeletal'],muscular:['muscular'],both:['skeletal','muscular'],joints6:['joints6'],organs11,internal:['skeletal',...organs11],neuro6:['neuro6'],nerves:['skeletal','neuro6'],lymph6:['lymph6','lymphoid11']};
 for(const [key,keys] of Object.entries(combos)){
   if(!keys.some(k=>rows.has(k))||keys[0]==='skeletal'&&keys.length>1&&(!rows.has('skeletal')||!keys.slice(1).some(k=>rows.has(k))))continue;
   const label=key==='both'||key==='nerves'?keys.map(tr).join(' + '):key==='internal'?tr('skeletal')+' + '+tr('organs11'):tr(key)||keys.map(tr).join(' + ');
   add(key,()=>select11(e=>keys.includes(system11.get(e.id))),label);
 }
 const vessels=e=>e.layer==='vessel'||/\b(artery|vein|arteries|veins|vessel)\b/i.test(e.original||e.en);
 for(const [key,test] of [['artery11',e=>/\b(artery|arteries)\b/i.test(e.original||e.en)],['vein11',e=>/\b(vein|veins)\b/i.test(e.original||e.en)],['vessel',vessels]]){
   if([...frame.values()].some(test))add(key,()=>select11(test));
 }
 if(rows.has('skeletal')&&[...frame.values()].some(vessels))add('vascular',()=>select11(e=>vessels(e)||system11.get(e.id)==='skeletal'),tr('skeletal')+' + '+tr('vessel'));
 add('complex',()=>select11(e=>vessels(e)||[...organs11,'neuro6'].includes(system11.get(e.id))),['organs11','vessel','neuro6'].map(tr).join(' + '));
 presets.onchange=()=>actions.get(presets.value)?.();
 const show=button4(tr('show12'),()=>select11(()=>true));show.id='show12';
 box.append(show,presets);
 if([...shown].some(id=>['large','colonM12'].includes(frame.get(id)?.g)))box.append(el10('small',tr('sample12')));
 const regions=el10('select');regions.id='areas11';regions.ariaLabel=tr('allRegions');
 regions.add(new Option(tr('allRegions'),''));
 const areaItems=new Map();
 for(const [area,keys] of Object.entries(regions7)){
   const ids=new Set(keys.flatMap(k=>detailGroups[k]?.ids||[]).filter(id=>frame.has(id)));
   if(!ids.size)continue;
   areaItems.set(area,ids);regions.add(new Option(tr(area)+' · '+ids.size,area));
 }
 regions.onchange=()=>{const ids=areaItems.get(regions.value);if(ids){reset11();return apply11(ids,true)}};
 if(areaItems.size)box.append(regions);
 const details=el10('details');details.open=!!window.expanded11;
 details.ontoggle=()=>{if(details.isConnected)window.expanded11=details.open};
 details.append(el10('summary',tr('systems11')+' · '+shown.size));
 for(const [k,ids] of rows){
   const row=el10('div',null,'row11'),label=el10('label'),input=el10('input');
   input.type='checkbox';input.value=k;
   const n=ids.filter(id=>shown.has(id)).length;
   input.checked=n===ids.length;input.indeterminate=n>0&&!input.checked;
   input.onchange=()=>{
     const next=new Set(subset11()||legacyOverview11().map(e=>e.id));
     for(const id of ids){hidden4.delete(id);input.checked?next.add(id):next.delete(id)}
     return apply11(next,!shown.size);
   };
   label.append(input,tr(k)+' · '+ids.length);
   const solo=button4(tr('solo'),()=>select11(e=>system11.get(e.id)===k));
   const fade=button4('',()=>{
     for(const id of ids)window.alpha13?.delete(id);
     fade11.has(k)?fade11.delete(k):fade11.add(k);fade.setAttribute('aria-pressed',String(fade11.has(k)));draw();remember8();refresh5()});
   fade.title=fade.ariaLabel=tr('fade11')+' · '+tr(k);fade.setAttribute('aria-pressed',String(fade11.has(k)));
   icon9(solo,'isolate15');solo.ariaLabel=solo.title=tr('solo')+' · '+tr(k);
   icon9(fade,'fade15');
   row.append(label,solo,fade);details.append(row);window.children13?.(details,k,ids,shown);
 }
 if(sex8==='m')for(const k of ['back','forearm','calf','glut']){
   const g=detailGroups[k];if(!g?.depths&&k!=='back')continue;
   const levels=[...new Set(g.ids.map(id=>depthAt11(k,id)))].filter(Number.isFinite).sort((a,b)=>a-b);
   if(levels.length<2)continue;
   const select=el10('select');select.ariaLabel=tr('depth11')+' · '+sceneTitle4(k);
   for(const n of levels)select.add(new Option(sceneTitle4(k)+' · '+(n===levels[0]?tr('all10'):tr('depth')+' '+n),n));
   select.value=depths11.get(k)??levels[0];
   select.onchange=()=>{depths11.set(k,Number(select.value));return apply11(subset11()||legacyOverview11().map(e=>e.id))};
   details.append(select);
 }
 const save=button4(tr('save11'),()=>{
   const name=prompt(tr('save11'));if(!name?.trim())return;
   userViews8.push({uid:crypto.randomUUID(),name:name.trim().slice(0,80),state:snapshot8()});storeViews8();controls11();
 });
 save.disabled=!shown.size;details.append(save);
 for(const v of userViews8.filter(v=>v.state?.mode==='overview'&&v.state.sex===sex8))details.append(button4(v.name,()=>restore8(v.state)));
 box.append(details);
 clear9.onclick=()=>select11(()=>false);
 if(hidden4.size||depths11.size)box.append(button4(tr('restore'),()=>{hidden4.clear();depths11.clear();return apply11(subset11()||legacyOverview11().map(e=>e.id))}));
}
const oldLocale11=locale8;
locale8=function(){oldLocale11();controls11()};
const oldPanel11=panel4;
panel4=function(){
 oldPanel11();
 if(state4.mode!=='overview'||state4.quiz||!state4.id)return;
 const e=model4(state4.id);
 $('info4').append(button4(tr('hide'),()=>{
   hidden4.add(e.id);return apply11(subset11()||legacyOverview11().map(e=>e.id));
 }));
};
window.bodySystem11=id=>system11.get(id)==='extra11'?null:system11.get(id);
labels10({oblique11:'Косая плоскость|Plan oblic|Oblique plane',az11:'Азимут|Azimut|Azimuth',el11:'Наклон|Înclinare|Elevation'});
const angles11=[180,90].map(max=>{
 const input=el10('input');input.type='range';input.min=-max;input.max=max;input.value=30;
 input.hidden=true;input.oninput=()=>slice6();cutBox6.append(input);return input;
});
const legacySync11=window.syncTools6;
window.syncTools6=function(){
 legacySync11();
 if(state4.mode==='overview'&&!state4.quiz)sectionButton6.disabled=false;
 if(model4(state4.id)?.g==='node'||detailGroups[model4(state4.id)?.g]?.detachedCartilage)bottom6.disabled=true;
 angles11.forEach((a,i)=>{a.ariaLabel=tr(i?'el11':'az11');a.hidden=direction6.value!=='oblique11'});
};
// Clip only the submitted surfaces. No synthetic closing faces or tissue.
slice6=function(){
 const oblique=direction6.value==='oblique11';
 angles11.forEach(a=>a.hidden=!oblique);
 const [a,b]=angles11.map(x=>Number(x.value)*Math.PI/180);
 const normal=oblique?[Math.cos(a)*Math.cos(b),Math.sin(a)*Math.cos(b),Math.sin(b)]:
   {ax6:[0,0,1],cor6:[0,1,0],sag6:[1,0,0]}[direction6.value];
 window.clipPlane6=[0,0,0,0];
 if(normal){
   let lo=Infinity,hi=-Infinity;
   for(const e of visible){
     const g=geo.get(e.id);if(!g)continue;
     let min=0,max=0;
     for(const [i,v] of normal.entries()){
       min+=v*(v<0?g.hi:g.lo)[i];max+=v*(v<0?g.lo:g.hi)[i];
     }
     lo=Math.min(lo,min);hi=Math.max(hi,max);
   }
   if(lo<=hi)window.clipPlane6=[...normal,lo+(hi-lo)*Number(offset6.value)/100];
 }
 draw();remember8();
};
direction6.onchange=offset6.oninput=slice6;
// Open the native support geometry directly without loading the detail scene first.
window.contextLink11=function(row,button){
 const {e,body}=row;
 if(!e||state4.quiz)return button;
 const frame=body==='f'?'f':index.has(e.id)?'m':'h';
 if(!native11.get(frame).has(e.id))return button;
 const line=el10('div',null,'result11');line.dataset.type=row.type;
 const context=button4('',async()=>{
   if(state4.quiz)return;
   if(body!==window.body10&&!confirm(tr('switch10')+' '+tr(body==='m'?'male8':'female8')))return;
   window.body10=body;save4('body10',body);useSex8(frame);
   search10.blur();search10.value='';filter10.value='all10';onlyFav4=false;
   $('favFilter4').setAttribute('aria-pressed','false');reset11();stopStudy10();
   state4.key='archive';state4.mode='solo';state4.id=e.id;state4.showDots=true;
   list4();refresh5();
   await bottom6.onclick();
   if(state4.id===e.id&&state4.mode==="body"&&geo.has(e.id)){visited10(e);focus8.onclick()}
 });
 context.title=context.ariaLabel=tr('body6')+' · '+row.name;
 context.textContent='◎';line.append(button,context);return line;
};
window.fadeKey11=()=>fade11.size?[...fade11].join('|'):'';
