'use strict';
Object.assign(i18n4,{
 oral15:'Полость рта|Cavitatea bucală|Oral cavity|Cavitas oris',
 pending15:'Перевод требует проверки. Только для изучения.|Traducerea necesită verificare. Doar pentru studiu.|Translation pending review. Study only.|Interpretatio recognoscenda. Ad studium tantum.',
 questions15:'Язык вопросов|Limba întrebărilor|Question language|Lingua quaestionum',
 answers15:'Язык ответов|Limba răspunsurilor|Answer language|Lingua responsorum',
 sameLanguage15:'Как у вопросов|Ca la întrebări|Same as questions|Ut in quaestionibus',
 area15:'Область|Regiune|Region|Regio',
 timer15:'Показывать время|Afișează timpul|Show timer|Ostende tempus',
 review15:'Разбор ошибок|Analiza greșelilor|Review mistakes|Revisio errorum',
 results15:'Результаты|Rezultate|Results|Exitus',
 again15:'Проверить ещё раз|Testează din nou|Test again|Iterum proba',
 advancedOptions15:'Параметры|Opțiuni|Options|Optiones',
 amount15:'Число вопросов|Număr de întrebări|Questions|Quaestiones',
 level15:'Сложность|Dificultate|Difficulty|Difficultas',
 recent15:'Недавние|Recente|Recent|Recentia',
 previous15:'Назад|Înapoi|Back|Retro',
 noSelection15:'Откройте модель, чтобы управлять слоями|Deschide un model pentru a gestiona straturile|Open a model to manage its layers|Aperi exemplar ad strata regenda',
 undoVisibility15:'Вернуть видимость|Restabilește vizibilitatea|Restore visibility|Restitue visibilitatem',
 wrong15:'Неверно|Incorect|Incorrect|Falsum',
 pause15:'Сохранить и выйти|Salvează și ieși|Save and exit|Serva et exi',
 saved15:'Сохранённые сцены|Scene salvate|Saved scenes|Scaenae servatae',
 incorrect13:'Ошибки|Greșeli|Incorrect|Errores',skipped13:'Пропущено|Omise|Skipped|Omissa',
 separate13:'Только в отдельной сцене|Doar în scenă separată|Separate scene only|Scaena separata',
 unavailable13:'Нет совместимой модели|Model compatibil indisponibil|No compatible model|Exemplar deest',
 home13:'Главная|Acasă|Home|Initium',catalog13:'Каталог|Catalog|Catalog|Catalogus',controls13:'Управление|Comenzi|Controls|Moderatio',
 layers13:'Слои|Straturi|Layers|Strata',full13:'Обзор всего тела|Corpul întreg|Whole body|Corpus totum',
 confirm13:'Подтвердить ответ|Confirmă răspunsul|Confirm answer|Confirma responsum',
 choose13:'Выберите систему|Alege sistemul|Select a system|Elige systema',
 all13:'Все|Toate|All|Omnia',mixed13:'Смешанный|Mixt|Mixed|Mixtum',
 basic13:'Базовый|De bază|Basic|Simplex',medium13:'Средний|Mediu|Intermediate|Medium',advanced13:'Продвинутый|Avansat|Advanced|Difficile',
 available13:'Доступно вопросов|Întrebări disponibile|Available questions|Quaestiones disponibles',
 reset13:'Сбросить видимость|Resetează vizibilitatea|Reset visibility|Restitue aspectum',
 show13:'Показать всё|Arată tot|Show all|Ostende omnia',limit13:'Будет задано|Se vor afișa|Questions in this exam|Quaestiones',
 error13:'Ваш ответ|Răspunsul tău|Your answer|Responsum tuum'
});
const isolated13=new Map();
const left13=$('left4'),nav13=el10('nav'),bodySelect13=selector8.cloneNode(false);
nav13.id='nav13';bodySelect13.id='bodySelect13';
const tabs13=['home13','catalog13','controls13'],scroll13={};
function tab13(id){
 if(state4.quiz)return;
 if(left13.classList.contains('searching')&&id!=='catalog13')left13.classList.remove('searching');
 if(id==='catalog13')list4();
 scroll13[left13.dataset.page]=left13.scrollTop;
 left13.dataset.page=id;
 [...nav13.children].forEach((b,i)=>b.setAttribute('aria-pressed',String(tabs13[i]===id)));
 left13.hidden=false;left13.scrollTop=scroll13[id]||0;
 if(innerWidth<=850)$('right4').hidden=true;
}
for(const el of [...left13.children]){
 if([retHome8,modes5,scope9,format9].includes(el))el.dataset.section='legacy';
 else if(el===selector8)el.dataset.section='home13';
 else if([overviewButton5,layersBox5,clear9,muscles9,$('guide8'),overviewButton5.nextElementSibling].includes(el))el.dataset.section='controls13';
 else if(!['closeMenu9','exam4'].includes(el.id))el.dataset.section='catalog13';
}
for(const id of tabs13)nav13.append(button4(tr(id),()=>tab13(id)));
left13.prepend(nav13);
const homePanel13=el10('div');homePanel13.dataset.section='home13';selector8.after(homePanel13);
const overview13=button4('',()=>{enter8(false);open13()});
$('startStudy8').before(bodySelect13);$('startStudy8').after(overview13);
function remember13(){
 if(!resting8&&!state4.quiz&&state4.mode==='overview')save4('view13-'+window.body10,JSON.stringify(snapshot8()));
}
const prevRemember13=remember8;
remember8=function(){prevRemember13();remember13()};
window.addEventListener('pagehide',remember13);
async function open13(){
 const saved=json8('view13-'+window.body10);
 tab13('controls13');
 if(saved?.mode==='overview'&&saved.body===window.body10){await restore8(saved);tab13('controls13')}
 else await openOverview12();
}
overviewButton5.onclick=open13;
bodySelect13.onchange=()=>{
 window.body10=bodySelect13.value;save4('body10',window.body10);useSex8(window.body10);
};

selector8.onchange=async()=>{
 remember13();
 if(state4.mode!=='overview'){
   window.body10=selector8.value;save4('body10',window.body10);useSex8(window.body10);
   enter8(false);tab13('home13');return;
 }
 window.body10=selector8.value;save4('body10',window.body10);await open13();
};
function locale13(){
 [...nav13.children].forEach((b,i)=>{
   const paths=['M3 10l9-7 9 7v11h-7v-7h-4v7H3Z','M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14','M3 7h5m4 0h9M3 17h10m4 0h4M8 4h4v6H8zM13 14h4v6h-4z'];
   b.innerHTML='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"><path d="'+paths[i]+'"/></svg>';
   b.append(tr(tabs13[i]));
 });
 bodySelect13.replaceChildren(new Option(tr('male8'),'m'),new Option(tr('female8'),'f'));
 bodySelect13.value=window.body10;bodySelect13.ariaLabel=selector8.ariaLabel;
 icon9(overview13,'layers15',tr('full13'));
 for(const [button,key] of [[$('resume8'),'resume8'],[resQuiz8,'resumeQuiz8']]){
   button.classList.add('resume15');icon9(button,'resume15',tr(key));
 }
 if(state4.quiz){
   icon9($('menu4'),'back15');$('menu4').title=$('menu4').ariaLabel=tr('pause15');
 }
 profile14.hidden=!!state4.quiz;
 $('nav13').ariaLabel=tr('menu');
 homePanel13.replaceChildren();
 for(const [key,icon,fn] of [['study','study',()=>tab13('catalog13')],['full13','layers15',open13],['exam','test',setup13],['home13','back15',()=>home8()]]){
   const b=button4('',fn);icon9(b,icon,tr(key));homePanel13.append(b);
 }
 muscles9.hidden=window.body10!=='f'||!!state4.quiz||state4.mode==='overview'||state4.key==='limbsF12';
 overviewButton5.hidden=examMenu5||state4.mode==='overview';
}
const prevLocale13=locale8;
locale8=function(){prevLocale13();locale13()};
$('startStudy8').onclick=()=>{enter8(false);tab13('catalog13')};
$('startQuiz8').onclick=setup13;
const menu13=$('menu4').onclick;
$('menu4').onclick=function(ev){if(state4.quiz){home8();return}menu13?.call(this,ev)};
const exam13=$('exam4').onclick;
$('exam4').onclick=()=>state4.quiz?exam13():setup13();
locale13();left13.dataset.page='catalog13';
front8.querySelector('p').removeAttribute('role');
front8.querySelector('p').hidden=true;helpHome8.hidden=true;
const meta14=document.querySelector('meta[name="theme-color"]');
function palette14(){if(meta14)meta14.content=getComputedStyle(document.documentElement).getPropertyValue('--bg').trim()}
new MutationObserver(palette14).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});palette14();
window.alpha13=new Map();
window.pickSkin13=e=>state4.quiz||alpha13.get(e.id)>=.5;
window.opacity13=e=>{
 const q=state4.quiz;
 if(q?.wait)return [q.order[q.n].id,q.attempts.at(-1).selected].includes(e.id)?1:.12;
 if(q)return 1;
 return state4.mode==='overview'?alpha13.get(e.id):state4.key==='limbsF12'?isolated13.get(e.id):null;
};
const faded13=window.faded11,key13=window.fadeKey11;
let revision13=0;
window.faded11=id=>alpha13.has(id)?alpha13.get(id)<1:faded13(id);
window.fadeKey11=()=>key13()+(alpha13.size?'@'+revision13:'');
const expanded13=new Set();
function slider13(ids,label){
 const range=el10('input');range.type='range';range.min=5;range.max=100;range.ariaLabel=tr('fade11')+' · '+label;
 range.value=100*(alpha13.get(ids[0])??(isSkin9(model4(ids[0]))&&sex8!=='m'?.16:1));
 range.oninput=()=>{for(const id of ids)alpha13.set(id,range.value/100);revision13++;draw()};
 range.onchange=()=>{remember13();refresh5()};return range;
}
window.children13=(parent,k,ids,shown)=>{
 const details=el10('details',null,'children13'),title=el10('summary',tr(k)+' · '+ids.filter(id=>shown.has(id)).length+'/'+ids.length);
 details.append(title);parent.append(details);
 function fill(){
   if(details.children.length>1)return;
   details.append(slider13(ids,tr(k)));
   const groups=new Map();
   for(const id of ids){
     const g=primary10(model4(id));if(!groups.has(g))groups.set(g,[]);groups.get(g).push(id);
   }
   function row(box,list,label){
     const line=el10('div'),l=el10('label'),c=el10('input');c.type='checkbox';c.value=list[0];
     c.checked=list.every(id=>shown.has(id));c.indeterminate=!c.checked&&list.some(id=>shown.has(id));
     c.onchange=()=>{
       const next=new Set(subset11()||shown);
       for(const id of list){hidden4.delete(id);c.checked?next.add(id):next.delete(id)}
       apply11(next,!shown.size);remember13();
     };
     l.append(c,label);line.append(l,slider13(list,label));box.append(line);
   }
   if(k==='resp6'&&sex8!=='m'){
     const sex=sex8==='f'?'f':'m';
     for(const [side,letter] of [['right','R'],['left','L']]){
       const key=side+sex+'9',segments=detailGroups[key].ids;
       const whole=ids.filter(id=>{
         const e=model4(id);
         return segments.includes(id)||(['lung','lungM9'].includes(e.g)&&e.node.includes('_hilum')&&e.node.endsWith('_'+letter));
       });
       if(whole.length)row(details,whole,sceneTitle4(key));
     }
   }
   for(const [g,list] of groups){
     if(groups.size>1&&list.length>1&&detailGroups[g])row(details,list,sceneTitle4(g));
     for(const id of list)row(details,[id],name4(model4(id)));
   }
 }
 details.ontoggle=()=>{if(!details.isConnected)return;if(details.open){expanded13.add(k);fill()}else expanded13.delete(k)};
 if(expanded13.has(k)){details.open=true;fill()}
};
const baseControls13=controls11;
controls11=function(){
 baseControls13();
 if(layersBox5.hidden||state4.mode!=='overview'||state4.quiz)return;
 const bar=el10('div',null,'actions13'),d=layersBox5.querySelector('details');
 if(d)d.querySelector('summary').textContent=tr('layers13')+' · '+overview5().length;
 bar.append($('show12'),
 button4(tr('reset13'),()=>openOverview12(sex8)));
 if(state4.id)bar.append(button4(tr('solo'),()=>apply11([state4.id],true)));
 if(d){
    const present=new Set([...native11.get(sex8).keys()].map(id=>system11.get(id)));
    for(const k of Object.keys(taxonomy6))if(k!=='multi'&&!present.has(k)){
      const note=el10('small',tr(k)+' · '+tr(k==='muscular'?'separate13':'unavailable13'));
      note.style.display='block';d.append(note);
    }
 }
 if(sex8==='f'){
   const link=button4(tr('muscular')+' · '+tr('separate13'),()=>{
     remember13();
     scene4('limbsF12');refresh5();tab13('controls13');
   });
   bar.append(link);
 }
 layersBox5.prepend(bar);
};

function setup13(){
 const dialog=el10('dialog');dialog.id='setup13';document.body.append(dialog);
 dialog.onclose=()=>dialog.remove();
 const select=(id,items)=>{const el=el10('select');el.id=id;el.ariaLabel=items[0][1];for(const [k,v] of items)el.add(new Option(v,k));return el};
 const system=select('sys13',[['',tr('choose13')],...[...Object.keys(taxonomy6).filter(k=>k!=='multi'),'lymphoid11'].map(k=>[k,tr(k)])]);
 const group=select('group13',[['',tr('system9')]]),item=select('item13',[['',tr('all13')]]);
 const count=select('count13',[10,20,30,50,100,0].map(n=>[n,n||tr('all13')]));
 const difficulty=select('level13',['mixed13','basic13','medium13','advanced13'].map(k=>[k,tr(k)]));
 const lang=select('lang13',languages4.map(k=>[k,k.toUpperCase()]));lang.value=lang4;
 const answer=select('answer15',[['',tr('sameLanguage15')],...languages4.map(k=>[k,k.toUpperCase()])]);
 const area=select('area15',[['',tr('allRegions')]]);
 const timer=el10('input');timer.type='checkbox';timer.id='timer15';
 const info=el10('p'),start=button4(tr('start'),run),settings=el10('div');
 function field(label,control){
   const row=el10('label',tr(label));control.ariaLabel=tr(label);row.append(control);return row;
 }
 const optional=el10('details');optional.id='optional15';
 optional.append(el10('summary',tr('advancedOptions15')),field('area15',area),field('scene',group),field('one9',item),field('level15',difficulty),field('questions15',lang),field('answers15',answer),field('timer15',timer));
 info.id='limit15';info.setAttribute('aria-live','polite');start.className='begin15';
 const close=button4('',()=>dialog.close());close.className='dismiss15';icon9(close,'close15');close.ariaLabel=tr('close');
 const heading=el10('h3',tr('exam'));heading.id='examTitle15';dialog.setAttribute('aria-labelledby',heading.id);
 settings.append(field('amount15',count),optional,info,start);settings.hidden=true;
 const top=el10('header');top.append(heading,close);dialog.append(top,field('choose13',system),settings);system.autofocus=true;
 let bank=[],scenes={};
 function rebuild(){
   const pool=new Map();scenes={};
   for(const k of group.value?[group.value]:groupKeys().filter(inArea)){
     const pair=['ovary','ovaryR9'].includes(k)?['ovary','ovaryR9']:['tube','tubeR9'].includes(k)?['tube','tubeR9']:[k];
     const ids=[...new Set(pair.flatMap(g=>detailGroups[g].ids))].filter(id=>allowed10(model4(id)));
     if(ids.length<2)continue;
     const names=ids.map(id=>model4(id)[lang.value]),responses=ids.map(id=>model4(id)[answer.value||lang.value]);
     ids.forEach((id,i)=>{
       const e=model4(id);
       if(group.value&&!detailGroups[group.value].ids.includes(id))return;
       if(system.value==="lymphoid11"&&system11.get(id)!=="lymphoid11")return;
       if(!dEligible(e)||!names[i]||!responses[i]||responses.indexOf(responses[i])!==responses.lastIndexOf(responses[i])||names.indexOf(names[i])!==names.lastIndexOf(names[i])||k==='femur'&&id==='knee_3')return;
       // Prefer smaller registered scenes but keep every accessible target.
       const concept=byMesh10.get(id)?.key||id;
       if(!pool.has(concept)||scenes[pool.get(concept).id].length>ids.length){pool.set(concept,e);scenes[id]=ids}
     });
   }
   bank=[...pool.values()];item.options.length=1;
   for(const e of bank)item.add(new Option(e[lang.value]+" · "+sceneTitle4(primary10(e)||e.g),e.id));update();
 }
 function groupKeys(){return (system.value==='lymphoid11'?Object.keys(detailGroups).filter(k=>detailGroups[k].ids.some(id=>system11.get(id)==='lymphoid11')):taxonomy6[system.value]||[]).filter(k=>detailGroups[k]&&sceneAllowed10(k))}
 function selected(){return item.value?bank.filter(e=>e.id===item.value):bank}
 function update(){
   const n=selected().length;start.disabled=!n;
   info.textContent=n?tr('available13')+' · '+n+' / '+tr('limit13')+' · '+Math.min(+count.value||n,n):tr('noQuestion9');
 }
 const inArea=k=>!area.value||regions7[area.value]?.includes(k);
 area.onchange=()=>{
   group.options.length=1;
   for(const k of groupKeys().filter(inArea))group.add(new Option(sceneTitle4(k),k));
   rebuild();
 };
 system.onchange=()=>{
   settings.hidden=!system.value;area.options.length=1;
   const keys=new Set(groupKeys());
   for(const [k,groups] of Object.entries(regions7))if(groups.some(g=>keys.has(g)))area.add(new Option(tr(k),k));
   area.parentElement.hidden=area.options.length===1;
   area.onchange();
 };
 group.onchange=lang.onchange=answer.onchange=rebuild;count.onchange=item.onchange=update;
 function run(){
   const order=shuffle(selected()).slice(0,+count.value||bank.length);if(!order.length)return;
   const formats13=shuffle(order.map((e,i)=>difficulty.value==='advanced13'?(i%3===2?'typed9':'locate9'):difficulty.value==='basic13'?(i%3===2?'choice9':'locate9'):difficulty.value==='medium13'?'locate9':i%10<7?'locate9':i%10<9?'typed9':'choice9'));
   remember13();dialog.close();lang4=lang.value;locale4();state4.key=group.value||'archive';
   begin9(order,formats13[0],'system9',{order,system:system.value,region:area.value||regions10.get(group.value)||null,answerLang:answer.value||lang.value,timed:timer.checked,formats13,level:difficulty.value,scenes13:Object.fromEntries(order.map(e=>[e.id,scenes[e.id]]))});
 }
 dialog.showModal();
}
window.tint13=e=>{
 const q=state4.quiz;if(!q)return;
 if(q.wait){
   if(q.order[q.n].id===e.id)return [.12,.88,.44];
   if(q.attempts.at(-1).selected===e.id)return [.98,.17,.16];
 }else if(q.pending===e.id)return [.72,.79,.89];
};
const originalQuestion13=showQuestion9;
const beforeHome13=home8;
home8=function(){question9.hidden=true;beforeHome13()};
const saveStart13=$('resume8').onclick;
$('resume8').onclick=async()=>{await saveStart13();tab13(state4.mode==='overview'?'controls13':'catalog13')};

showQuestion9=function(){
 originalQuestion13();const q=state4.quiz;if(!q)return;
 const e=q.order[q.n],p=el10('progress');p.max=q.order.length;p.value=q.n+Number(q.wait);
 question9.hidden=false;question9.prepend(el10('small',[tr(q.system), (q.n+1)+' / '+q.order.length].filter(Boolean).join(' · ')),p);
 if(q.timed){
   const timer=el10('time');timer.className='clock15';question9.prepend(timer);
   function updateClock(){
     if(!timer.isConnected||q!==state4.quiz)return;
     const seconds=Math.floor(((q.elapsed||0)+(q.clock?Math.max(0,Date.now()-q.clock):0))/1000);
     timer.textContent=Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0');
     if(!q.wait)setTimeout(updateClock,500);
   }
   updateClock();
 }
 if(!q.wait)return;
 const a=q.attempts.at(-1);
 const feedback=el10('p',null,'feedback15');
 icon9(feedback,a.correct?'yes15':a.skipped?'skip15':'no15',tr(a.correct?'correct':a.skipped?'skipped13':'wrong15'));
 question9.append(feedback,el10('p',[...new Set([name4(e),answerLabel15(e,q),e.la].filter(Boolean))].join(' · ')),el10('small',sceneTitle4(primary10(e)||e.g)));
 if(!a.correct)question9.append(el10('p',tr('error13')+' · '+(a.response||'—')));
 const before=cam8();fit([e]);if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const after=cam8();putCam8(before);
 const start=performance.now(),n=q.n;
 function animate(t){
   if(q!==state4.quiz||q.n!==n)return;
   const u=Math.max(0,Math.min(1,(t-start)/340)),mix=(x,y)=>x+(y-x)*u;
   putCam8({...after,origin:before.origin.map((x,i)=>mix(x,after.origin[i])),extent:mix(before.extent,after.extent),viewScale:mix(before.viewScale,1)});
   if(u<1)requestAnimationFrame(animate);
 }
 requestAnimationFrame(animate);
};
summary9=function(q){
 const missed=q.attempts.filter(a=>!a.correct),skip=missed.filter(a=>a.skipped).length;
 question9.hidden=false;question9.replaceChildren(el10('strong',Math.round(100*q.score/q.order.length)+'% · '+duration10(q.elapsed)+' · '+q.score+'/'+q.order.length),
 el10('p',tr('correct')+' '+q.score+' · '+tr('incorrect13')+' '+(missed.length-skip)+' · '+tr('skipped13')+' '+skip));
 for(const key of ['kind','sys','group15']){
   for(const value of new Set(q.attempts.map(a=>a[key]).filter(Boolean))){
     const rows=q.attempts.filter(a=>a[key]===value);
     question9.append(el10('p',(key==='group15'?sceneTitle4(value):tr(value))+' · '+rows.filter(a=>a.correct).length+'/'+rows.length));
   }
 }
 if(missed.length)question9.append(el10('strong',tr('review15')),button4(tr('repeat'),()=>begin9(missed.map(a=>model4(a.id)),'locate9',q.scope,{system:q.system,scenes13:q.scenes13})));
 question9.append(button4(tr('exam'),setup13),button4(tr('study'),()=>{enter8(false);tab13('catalog13')}));
 for(const a of missed)question9.append(button4((a.response||'—')+' → '+name4(model4(a.id)),()=>reviewMistake15(q,a)));
};

const limbPanel13=el10('details');limbPanel13.dataset.section='controls13';muscles9.after(limbPanel13);
const refresh13=refresh5;
refresh5=function(){
 refresh13();
 limbPanel13.hidden=state4.key!=='limbsF12'||!!state4.quiz||state4.mode!=='scene';
 if(limbPanel13.hidden)return;
 const ids=detailGroups.limbsF12.ids;
 limbPanel13.replaceChildren(el10('summary',tr('layers13')+' · '+ids.filter(id=>!hidden4.has(id)).length+'/'+ids.length));
 function update(){refresh5();render4(false)}
 limbPanel13.append(button4(tr('show13'),()=>{hidden4.clear();update()}),button4(tr('reset13'),()=>{isolated13.clear();hidden4.clear();update()}));
 for(const id of ids){
   const el=el10('label'),c=el10('input'),r=el10('input'),name=name4(model4(id));
   c.type='checkbox';c.checked=!hidden4.has(id);c.onchange=()=>{c.checked?hidden4.delete(id):hidden4.add(id);update()};
   r.type='range';r.ariaLabel=tr('fade11')+' · '+name;r.min=5;r.max=100;r.value=100*(isolated13.get(id)??1);
   r.oninput=()=>{isolated13.set(id,r.value/100);draw()};
   el.append(c,name);limbPanel13.append(el,r);
 }
};

async function reviewMistake15(q,a){
 const e=model4(a.id),scene=q.scenes13?.[a.id]||detailGroups[e.g]?.ids;
 const key=primary10(e)||e.g;
 const examine=()=>{enter8(false);state4.key=key;state4.mode='solo';pick4(e,true);tab13('catalog13')};
 if(!scene?.includes(e.id)||scene.length<2)return examine();
 const review={...q,review15:true,ready:false,kind:a.kind,wait:true,clock:null,order:[e],attempts:[a],n:0,scenes13:{[e.id]:scene}};
 state4.quiz=review;window.quizActive9=true;state4.mode='scene';state4.id=null;
 useSex8(space9(key));resetClip6();panel4();list4();refresh5();question9.hidden=true;
 await render4();
 if(state4.quiz!==review)return;
 const close=()=>{
   state4.quiz=null;window.quizActive9=false;next4.hidden=true;
   visible=[];sel=null;free8();draw();refresh5();panel4();list4();setMsg4('');
 };
 question9.hidden=false;
 const prompt=a.kind==='locate9'?tr('find')+' · '+name4(e):tr('identify9');
 setMsg4(prompt);
 question9.replaceChildren(el10('strong',tr('review15')),el10('p',tr('error13')+' · '+(a.response||'—')),
   el10('p',[...new Set([name4(e),answerLabel15(e,q),e.la].filter(Boolean))].join(' · ')),el10('small',sceneTitle4(key)),
   button4(tr('results15'),()=>{close();summary9(q)}),
   button4(tr('study'),()=>{close();examine()}),
   button4(tr('again15'),()=>{close();begin9([e],'locate9',q.scope,{system:q.system,answerLang:q.answerLang,scenes13:review.scenes13})}));
 if(geo.has(e.id))fit([e]);else setMsg4(tr('failed'));
 next4.hidden=true;
}
// Reviewing a result must never create a draft or write a second result.
const persistQuiz15=storeQuiz8;
storeQuiz8=function(){if(!state4.quiz?.review15)persistQuiz15()};
window.removeEventListener('pagehide',persistQuiz15);
window.addEventListener('pagehide',storeQuiz8);
const finishQuiz15=finish4;
finish4=function(){
 if(state4.quiz?.review15){question9.querySelector('button')?.click();return}
 return finishQuiz15();
};
