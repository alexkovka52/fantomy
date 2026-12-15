"use strict";
labels10({
 stats10:'Статистика|Statistici|Statistics',history10:'История экзаменов|Istoricul examenelor|Exam history',
 map10:'Карта знаний|Harta cunoștințelor|Knowledge map',review10:'Повторение|Recapitulare|Review',
 time10:'Время обучения|Timp de studiu|Study time',studied10:'Изучено структур|Structuri studiate|Structures studied',
 average10:'Средний результат|Scor mediu|Average score',attempts10:'Экзамены|Examene|Exams',
 week10:'7 дней|7 zile|7 days',month10:'30 дней|30 zile|30 days',ever10:'Всё время|Tot timpul|All time',
 weak10:'Частые ошибки|Greșeli frecvente|Frequent errors',meanTime10:'Время на ответ|Timp de răspuns|Time per answer',
 start10:'Начало|Început|Start',duration10:'Длительность|Durată|Duration',last10:'Ошибки последнего экзамена|Greșeli la ultimul examen|Last exam mistakes',
 due10:'Пора повторить|De repetat|Due for review',new10:'Не изучено|Nestudiat|Unseen',begun10:'Начато|Început|Started',
 learning10:'В процессе|În curs|Learning',known10:'Усвоено|Însușit|Learned',
 minute10:'мин|min|min',second10:'с|s|s',errors10:'Ошибки|Greșeli|Incorrect',skips10:'Пропущено|Omise|Skipped',
 notYet10:'Пока нет данных|Încă nu există date|No data yet',reviewSystem10:'Ошибки по системе|Greșeli pe sistem|Mistakes by system',
 collect10:'В коллекцию|În colecție|Add to collection',collection10:'Название коллекции|Numele colecției|Collection name',
 old10:'Давно не изучали|Nerevizuite recent|Not studied recently',difficulty10:'Сложные темы|Teme dificile|Difficult topics',
 coverage10:'Изученные структуры среди доступных моделей|Structuri studiate dintre modelele disponibile|Studied structures among available models',
 selected10:'Выбранный ответ|Răspuns ales|Selected answer',schedules10:'Интервальное повторение|Repetiție spațiată|Spaced repetition'
});
let events10=json8('events10')||[],collections10=json8('collections10')||[];
const uid10=()=>crypto.randomUUID();
const id10=e=>byMesh10.get(e.id)?.key||concept10(e);
function questionSnapshot10(e){
 return {id:e.id,concept:id10(e),label:name4(e),la:e.la,sys:systems10.get(primary10(e)),region:regions10.get(primary10(e))};
}
function tickExam10(){
 const q=state4.quiz;if(!q||!q.clock)return;
 const delta=Math.max(0,Date.now()-q.clock);q.elapsed=(q.elapsed||0)+delta;
 q.questionTime=(q.questionTime||0)+delta;q.clock=document.hidden?null:Date.now();
}
function recordExam10(q){
 const uid=q.uid||uid10();if(history5.some(h=>h.uid===uid))return;
 const skipped=q.attempts.filter(a=>a.skipped).length,total=q.order.length;
 const row={uid,started:q.started,date:new Date().toISOString(),key:state4.key,scene:sceneTitle4(state4.key),
  total,score:q.score,skipped,wrong:total-q.score-skipped,percent:Math.round(q.score/total*100),attempts:q.attempts,
  kind:q.kind,lang:q.lang||lang4,answerLang:q.answerLang||q.lang||lang4,scope:q.scope,system:q.system,region:q.region,elapsed:q.elapsed||0,body:q.body};
 history5.push(row);save4('atlas5-results',JSON.stringify(history5));showStats5();
}
let studied10=null,activeAt10=0,lastAction10=Date.now();
function endStudy10(){
 if(!studied10)return;
 studied10.ms+=Math.max(0,Math.min(Date.now(),lastAction10+60000)-activeAt10);
 activeAt10=Date.now();
 save4('events10',JSON.stringify(events10));
}
function visited10(e){
 if(resting8||state4.quiz||!geo.has(e.id))return;
 if(studied10?.id===e.id)return;
 endStudy10();activeAt10=lastAction10=Date.now();
 studied10={uid:uid10(),date:new Date().toISOString(),...questionSnapshot10(e),ms:0};
 events10.push(studied10);save4('events10',JSON.stringify(events10));
}
function stopStudy10(){endStudy10();studied10=null}
for(const event of ['pointerdown','keydown','wheel'])document.addEventListener(event,()=>{
 if(studied10&&(resting8||state4.quiz||state4.id!==studied10.id))stopStudy10();
 if(Date.now()-lastAction10>60000)endStudy10();
 lastAction10=Date.now();
},{passive:true,capture:true});
window.addEventListener('pagehide',stopStudy10);
document.addEventListener('visibilitychange',()=>{
 if(document.hidden)stopStudy10();
 else if(state4.quiz?.ready&&!state4.quiz.wait)state4.quiz.clock=Date.now();
 else if(state4.id)visited10(model4(state4.id));
});
setInterval(()=>{if(studied10)state4.id===studied10.id&&!resting8&&!state4.quiz?endStudy10():stopStudy10();if(state4.quiz&&!state4.quiz.wait&&!document.hidden)storeQuiz8()},15000);
function studyPanel10(panel,e){
 panel.append(button4(tr('collect10'),()=>{
   const name=prompt(tr('collection10'))?.trim().slice(0,100);if(!name)return;
   let c=collections10.find(v=>v.name===name);
   if(!c){c={name,uid:uid10(),ids:[]};collections10.push(c)}
   if(!c.ids.includes(e.id))c.ids.push(e.id);
   save4('collections10',JSON.stringify(collections10));
 }));
 // Choose a labelled neighbour without moving the real anchor or guessing depth.
 const g=geo.get(e.id);if(!g||state4.quiz)return;
 const project=p=>project8(p.map((x,i)=>x-origin[i])),a=project(g.labelAnchors[0]);
 const nearby=visible.filter(o=>{
   const v=geo.get(o.id);if(!v||e.id===o.id)return false;
   const b=project(v.labelAnchors[0]);
   return Math.hypot(a[0]-b[0],a[1]-b[1])*Math.min(canvas.clientWidth,canvas.clientHeight)*viewScale/(80*extent)<26;
 });
 if(nearby.length){
   const nav=el10('details');nav.append(el10('summary',tr('near10')+' · '+nearby.length));
   for(const o of nearby)nav.append(button4(name4(o),()=>{pick4(o);focus8.onclick()}));
   panel.append(nav);
 }
}
labels10({near10:'Соседние точки|Puncte apropiate|Nearby points'});
// Replay attempts in order. SM-2 grading is a coarse adaptation to automatic marking.
function schedule10(history=history5){
 const byId=new Map();
 for(const h of [...history].sort((a,b)=>a.date.localeCompare(b.date)))for(const a of h.attempts||[]){
   const e=model4(a.id);if(!e)continue;
   const key=id10(e),row=byId.get(key)||{id:a.id,concept:key,reps:0,errors:0,interval:0,ease:2.5,n:0};
   const grade=a.correct?4:a.skipped?0:2;
   row.n++;row.id=a.id;row.sys=a.sys||systems10.get(primary10(e));
   if(grade<3){row.errors++;row.reps=0;row.interval=1}
   else{
     row.interval=row.reps===0?1:row.reps===1?6:Math.min(36500,Math.round(row.interval*row.ease));
     row.reps++;
   }
   row.ease=Math.max(1.3,row.ease+.1-(5-grade)*(.08+(5-grade)*.02));
   row.last=h.date;row.due=new Date(Date.parse(h.date)+86400000*row.interval).toISOString();
   byId.set(key,row);
 }
 return byId;
}
function row10(name,value){
 const row=el10('div',null,'row10');row.append(el10('span',name),el10('b',value));return row;
}
function rate10(h){return h.total?Math.round(h.score/h.total*100):0}
function date10(s){return new Date(s).toLocaleString(lang4==='la'?'en':lang4)}
function duration10(ms){return ms==null?'—':ms>=60000?Math.round(ms/60000)+' '+tr('minute10'):(ms/1000).toFixed(1)+' '+tr('second10')}
function results10(page,history){
 if(!history.length)page.append(el10('p',tr('notYet10')));
 for(const h of [...history].reverse()){
   const d=el10('details');
   d.append(el10('summary',date10(h.date)+' · '+h.score+'/'+h.total+' · '+rate10(h)+'%'));
   d.append(el10('p',[h.scene||sceneTitle4(h.key),tr(h.kind),tr(h.scope),tr(h.system),tr(h.region),h.lang?.toUpperCase()].filter(Boolean).join(' · ')));
   if(h.started)d.append(row10(tr('start10'),date10(h.started)));
   d.append(row10(tr('duration10'),duration10(h.elapsed)),row10(tr('errors10'),h.wrong??'—'),row10(tr('skips10'),h.skipped??'—'));
   for(const a of h.attempts||[]){
     const label=a.label||name4(model4(a.id))||tr('pending9');
     d.append(row10(label+' · '+tr(a.skipped?'skip9':a.correct?'correct':'wrong'),duration10(a.ms)));
     if(a.response)d.append(el10('small',tr('selected10')+' · '+a.response));
   }
   page.append(d);
 }
}
function stats10(page,days=0){
 endStudy10();const start=days?Date.now()-86400000*days:0;
 const exams=history5.filter(h=>Date.parse(h.date)>=start),events=events10.filter(v=>Date.parse(v.date)>=start);
 const attempts=exams.flatMap(h=>h.attempts||[]),timed=attempts.filter(a=>!a.skipped&&a.ms!=null);
 page.append(row10(tr('attempts10'),exams.length),row10(tr('average10'),exams.length?Math.round(exams.reduce((a,h)=>a+rate10(h),0)/exams.length)+'%':'—'),
   row10(tr('time10'),duration10(events.reduce((s,e)=>s+e.ms,0))),row10(tr('studied10'),new Set(events.map(e=>e.concept)).size),
   row10(tr('meanTime10'),duration10(timed.length?timed.reduce((a,t)=>a+t.ms,0)/timed.length:null)));
 if(exams.length){
   const graph=el10('div',null,'chart');graph.setAttribute('role','img');
   graph.ariaLabel=exams.slice(-24).map(h=>date10(h.date)+' '+rate10(h)+'%').join(', ');
   for(const h of exams.slice(-24)){
     const b=el10('span');b.style.height=rate10(h)+'%';b.title=date10(h.date)+' · '+rate10(h)+'%';graph.append(b);
   }
   page.append(graph);
 }
 const weak=[...schedule10(exams).values()].filter(r=>r.errors).sort((a,b)=>b.errors-a.errors);
 if(weak.length)page.append(el10('h3',tr('weak10')),...weak.slice(0,6).map(r=>row10(name4(model4(r.id)),r.errors+' / '+r.n)));
 const times=new Map();
 for(const e of events)if(e.sys)times.set(e.sys,(times.get(e.sys)||0)+e.ms);
 for(const [sys,ms] of [...times].sort((a,b)=>b[1]-a[1]))page.append(row10(tr(sys),duration10(ms)));
}
function review10(page){
 const data=[...schedule10().values()].filter(a=>allowed10(model4(a.id))),last=history5.at(-1);
 const button=(key,rows)=>{
   const items=[...new Set(rows.map(a=>model4(a.id)).filter(e=>allowed10(e)&&dEligible(e)))];
   const b=button4(tr(key)+' · '+items.length,()=>{
     $('settings5').close();stopStudy10();enter8(true);begin9(items,'locate9','total9');
   });b.disabled=!items.length;page.append(b);
 };
 page.append(el10('small',tr(window.body10==='f'?'female8':'male8')));
 button('last10',(last?.attempts||[]).filter(a=>!a.correct));
 button('due10',data.filter(r=>Date.parse(r.due)<=Date.now()));
 button('difficulty10',data.filter(a=>a.errors>=2&&a.reps<3).sort((a,b)=>a.ease-b.ease).slice(0,30));
 const old=new Map(events10.map(v=>[v.id,v]));button('old10',[...old.values()].filter(v=>Date.parse(v.date)<Date.now()-30*86400000));
 page.append(el10('h3',tr('reviewSystem10')));
 for(const k of Object.keys(taxonomy6)){
   const rows=data.filter(a=>a.sys===k&&a.errors&&a.reps<3);
   if(rows.length)button(k,rows);
 }
}
function knowledge10(page){
 const known=schedule10(),studied=new Set(events10.map(e=>e.concept));
 page.append(el10('small',tr('coverage10')));
 for(const [section,mapping] of [['allRegions',regions7],['allSystems',taxonomy6]]){
   page.append(el10('h3',tr(section)));
   for(const [key,groups] of Object.entries(mapping)){
     const scenes=groups.filter(sceneAllowed10);if(!scenes.length)continue;
     const ids=new Set(scenes.flatMap(k=>detailGroups[k].ids.map(i=>id10(model4(i)))));
     const seen=[...ids].filter(id=>studied.has(id)||known.has(id));
     const due=seen.some(id=>Date.parse(known.get(id)?.due)<=Date.now());
     const learned=seen.filter(id=>known.get(id)?.reps>=3).length;
     const state=due?'due10':!seen.length?'new10':learned===ids.size?'known10':seen.length<3?'begun10':'learning10';
     const bar=el10('progress');bar.max=ids.size;bar.value=seen.length;bar.ariaLabel=tr(key);
     const box=el10('details');
     box.append(el10('summary',tr(key)+' · '+tr(state)+' · '+seen.length+'/'+ids.size),bar);
     for(const exam of [false,true]){
       const k=scenes.find(k=>!exam||dCandidates(detailGroups[k],lang4).length);if(!k)continue;
       box.append(button4(tr(exam?'exam':'study'),async()=>{
         $('settings5').close();enter8(exam);regional7=section==='allRegions';
         (regional7?region7:sys5).value=key;await scene4(k);
         if(exam){scope9.value='system9';updateExam9();left10.hidden=false}
       }));
     }
     page.append(box);
   }
 }
}
