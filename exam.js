"use strict";
// Questions target labelled meshes, never a computed pointer or an inferred TA match.
Object.assign(i18n4,{
  replaceDraft10:'Заменить незавершённый экзамен новым?|Înlocuiești examenul neterminat cu unul nou?|Replace your unfinished exam with a new one?|Examen imperfectum mutare?',
  locate9:'Найти на модели|Identifică pe model|Find on model|Inveni in exemplari',
  choice9:'Выбрать ответ|Alege răspunsul|Multiple choice|Elige responsum',
  typed9:'Ввести название|Scrie denumirea|Type the name|Scribe nomen',
  scope9:'Все части сцены|Toate părțile scenei|All scene parts|Omnes partes',
  system9:'Вся система|Întregul sistem|Whole system|Systema totum',
  total9:'Весь атлас|Întregul atlas|Entire atlas|Atlas totus',
  one9:'Выбранная структура|Structura selectată|Selected structure|Structura selecta',
  check9:'Проверить|Verifică|Check|Proba',
  skip9:'Пропустить|Omite|Skip|Omitte',
  identify9:'Что показано?|Ce structură este afișată?|Name this structure|Quae structura est?',
  format9:'Формат экзамена|Tip de examen|Exam format|Modus examinis',
  range9:'Раздел экзамена|Materia examenului|Exam scope|Materia examinis',
  missed9:'Ошибки и пропуски|Greșeli și omisiuni|Missed and skipped|Errores et omissa',
  noQuestion9:'Нет проверенных заданий|Nu sunt întrebări disponibile|No eligible questions|Nullae quaestiones'
});
const format9=document.createElement('select'),scope9=document.createElement('select'),question9=document.createElement('section');
format9.id='format9';scope9.id='scope9';question9.id='question9';question9.hidden=true;
$('exam4').before(scope9,format9);$('viewport4').append(question9);
function options9(el,list,label){
 const value=el.value;
 el.replaceChildren(...list.map(k=>new Option(tr(k),k)));
 if(list.includes(value))el.value=value;
 el.ariaLabel=tr(label);
}
function candidates9(){
 if(scope9.value==='preview11'&&state4.mode==='overview'){
   const unique=new Map();
   for(const e of overview5())if(dEligible(model4(e.id)))unique.set(byMesh10.get(e.id).key,model4(e.id));
   return [...unique.values()];
 }
 if(scope9.value==='one9')return dEligible(model4(state4.id))?[model4(state4.id)]:[];
 if(scope9.value==='total9')return universe4.filter(e=>dEligible(e)&&allowed10(e));
 const keys=scope9.value==='system9'?(regional7?regions7[region7.value]:taxonomy6[sys5.value]):[state4.key];
 const pool=new Map();
 for(const k of keys||[]){
   const g=detailGroups[k];if(!g||!sceneAllowed10(k))continue;
   for(const id of g.ids){
     const e=model4(id);
     if(dEligible(e)&&!(k==='femur'&&id==='knee_3'))pool.set(id,e);
   }
 }
 return [...pool.values()];
}
function updateExam9(){
 options9(format9,['locate9','choice9','typed9'],'format9');
 options9(scope9,[...(state4.mode==='overview'?['preview11']:[]),'scope9','system9','total9',...(dEligible(model4(state4.id))?['one9']:[])],'range9');
 scope9.hidden=format9.hidden=!examMenu5||!!state4.quiz;
 if(examMenu5){
   $('exam4').disabled=!state4.quiz&&!candidates9().length;
   $('exam4').textContent=state4.quiz?tr('end'):tr('start')+' · '+candidates9().length;
 }
 for(const el of [route7,region7,sys5,$('scene4'),$('search4'),$('favFilter4')]){
   if(state4.quiz){el.disabled=true;el.dataset.locked='1'}
   else if(el.dataset.locked){el.disabled=false;delete el.dataset.locked}
 }
}
scope9.onchange=format9.onchange=updateExam9;
const refreshExam9=refresh5;
refresh5=function(){refreshExam9();updateExam9()};
const filterExam9=filtered5;
filtered5=function(go=false){filterExam9(go);updateExam9()};
const oldPick9=pick4;
pick4=function(e,refit=false){oldPick9(e,refit);if(examMenu5&&!state4.quiz)updateExam9()};
const beforeTarget9=target4;
target4=function(){
 const q=state4.quiz;
 if(!q||resting8)return beforeTarget9();
 const e=q.order[q.n];if(!e)return [];
 if(!q.review15&&q.kind!=='locate9'&&q.kind)return [e];
 if(q.scenes13)return q.scenes13[e.id].map(model4);
 const group=detailGroups[state4.key];
 if(group?.ids.includes(e.id)&&group.ids.length<=110&&q.scope==='scope9')return group.ids.map(model4);
 const g=detailGroups[e.g];
 if(g?.ids.includes(e.id)&&g.ids.length<=110)return g.ids.map(model4);
 return [e,...(q.options||[]).map(model4).filter(o=>o&&o.id!==e.id&&o.g===e.g)];
};
function answerKey9(e){return e?.id}
function answerLabel15(e,q){return e?.[q.answerLang||q.lang]||name4(e)}
// Allow one internal transposition in a long word. Never change digits, side, word order,
// number of letters, or replace another registered anatomical term.
function matches15(input,target,q){
 const value=norm(input);
 if(!value)return false;
 const valid=[answerLabel15(target,q),target.la].filter(Boolean).map(norm);
 if(valid.includes(value))return true;
 const words=value.split(' ');
 const close=label=>{
   const terms=label.split(' ');
   if(terms.length!==words.length)return false;
   const diff=terms.map((w,i)=>w===words[i]?null:i).filter(i=>i!==null);
   if(diff.length!==1)return false;
   const a=terms[diff[0]],b=words[diff[0]];
   if(a.length<7||a.length!==b.length||!/^[\p{L}]+$/u.test(a))return false;
   for(let i=1;i<a.length-2;i++)if(a.slice(0,i)+a[i+1]+a[i]+a.slice(i+2)===b)return true;
   return false;
 };
 if(!valid.some(close))return false;
 return !universe4.some(e=>e.id!==target.id&&languages4.some(k=>e[k]&&norm(e[k])===value));
}
function feedback9(q){
 const target=q.order[q.n];
 if(!target)return '';
 if(q.wait)return q.attempts.at(-1).correct?tr('correct'):tr('wrong')+' · '+name4(target);
 return (q.kind==='locate9'?tr('find')+' · '+name4(target):tr('identify9'))+'  '+(q.n+1)+' / '+q.order.length;
}
quizMsg4=()=>feedback9(state4.quiz);
function showQuestion9(){
 const q=state4.quiz;
 question9.replaceChildren();question9.hidden=!q||q.wait;next4.hidden=!q?.wait;
 if(!q)return;
 setMsg4(feedback9(q));
 if(q.wait)return;
 const box=document.createElement('div');
 if(q.kind==='typed9'){
   const input=document.createElement('input');input.maxLength=500;
   input.lang=q.answerLang||q.lang;input.placeholder=input.ariaLabel=tr('typed9')+' · '+input.lang.toUpperCase();input.autocomplete='off';
   const check=()=>{if(input.value.trim())answer4(null,input.value)};
   input.onkeydown=ev=>{if(ev.key==='Enter')check()};
   box.append(input,button4(tr('check9'),check));
 }else if(q.kind==='choice9'){
   const seen=new Set();
   for(const id of q.options){
     const e=model4(id),label=answerLabel15(e,q);
     if(!seen.has(label)){seen.add(label);box.append(button4(label,()=>answer4(e)))}
   }
 }
 if(q.kind==='locate9'){
   const confirm=button4(tr('confirm13'),()=>answer4(model4(q.pending),undefined,true));
   confirm.id='confirm13';confirm.disabled=!q.pending;box.append(confirm);
 }
 box.append(button4(tr('skip9'),()=>answer4(null)));
 question9.append(box);
}
answer4=function(e,input,confirmed=false){
 const q=state4.quiz;
 if(!q||q.wait||(!q.ready&&(e||input)))return;
 if(e&&q.kind!=='locate9'&&q.kind!=='choice9')return;
 const target=q.order[q.n];
 if(e&&q.kind==='locate9'&&!confirmed){
   if(!visible.some(x=>x.id===e.id)||!geo.has(e.id))return;
   q.pending=e.id;showQuestion9();storeQuiz8();draw();return;
 }
 const correct=input!==undefined?matches15(input,target,q):
   !!e&&e.id===target.id;
 tickExam10();
 q.attempts.push({...questionSnapshot10(target),group15:primary10(target),answerLang:q.answerLang||q.lang,correctAnswer:answerLabel15(target,q),kind:q.kind,questionId:q.uid+"/"+q.n,date:new Date().toISOString(),body:q.body,lang:q.lang,correct,selected:e?.id,skipped:!input&&!e,
    response:(input||answerLabel15(e,q)||'').slice(0,500),ms:q.questionTime||0});
 q.questionTime=0;q.clock=null;
 q.score+=Number(correct);q.wait=true;
 showQuestion9();storeQuiz8();
};
const earlierPick9=pick4;
pick4=function(e,refit=false){if(state4.quiz&&state4.quiz.kind!=='locate9')return;earlierPick9(e,refit)};
async function step9(resume=false){
 const q=state4.quiz,e=q.order[q.n];
 if(!resume){
   q.wait=false;q.pending=null;
   if(q.formats13)q.kind=q.formats13[q.n];
   const alternatives=new Map();
   for(const other of shuffle([...detailGroups[e.g]?.ids||[]].map(model4).concat(q.order))){
     if(allowed10(other)&&dEligible(other)&&answerLabel15(other,q)!==answerLabel15(e,q))alternatives.set(answerLabel15(other,q),other.id);
     if(alternatives.size===3)break;
   }
   if(alternatives.size<3)for(const other of universe4){
     if(allowed10(other)&&dEligible(other)&&answerLabel15(other,q)!==answerLabel15(e,q))alternatives.set(answerLabel15(other,q),other.id);
     if(alternatives.size===3)break;
   }
   q.options=shuffle([e.id,...alternatives.values()]);
 }
 q.ready=false;question9.hidden=next4.hidden=true;window.quizActive9=true;
 if(space9(e.g)!==sex8)useSex8(space9(e.g));
 panel4();list4();refresh5();await render4();
 if(q!==state4.quiz)return;
 if(!geo.has(e.id)||q.scenes13&&q.kind==="locate9"&&visible.filter(x=>geo.has(x.id)).length<2){setMsg4(tr('failed'));question9.hidden=false;question9.replaceChildren(button4(tr('repeat'),()=>step9(true)),button4(tr('skip9'),()=>answer4(null)));return}
 q.ready=true;q.clock=q.wait?null:Date.now();showQuestion9();storeQuiz8();
}
function begin9(items,kind=format9.value,scope=scope9.value,config={}){
 if(!items.length){setMsg4(tr('noQuestion9'));return}
 if(json8('atlas8-quiz')&&!confirm(tr('replaceDraft10')))return;
 if(resting8)enter8(true);
 stopStudy10();
 state4.id=null;state4.mode='scene';state4.quiz={uid:crypto.randomUUID(),started:new Date().toISOString(),elapsed:0,lang:lang4,system:scope==='total9'?null:systems10.get(state4.key)||sys5.value,region:regions10.get(state4.key)||(regional7?region7.value:null),body:window.body10,order:shuffle(items),n:0,score:0,wait:false,kind,scope,attempts:[],...config};
 examMenu5=true;$('left4').hidden=true;sheet8.hidden=true;
 resetClip6();return step9();
}
$('exam4').onclick=()=>state4.quiz?finish4():begin9(candidates9());
next4.onclick=()=>{
 const q=state4.quiz;if(!q?.wait)return;
 if(q.n+1>=q.order.length)return finish4();
 q.n++;return step9();
};
function summary9(q){
 const rows=q.attempts.filter(a=>!a.correct);
 question9.replaceChildren();question9.hidden=!rows.length;
 if(!rows.length)return;
 const heading=document.createElement('strong');heading.textContent=tr('missed9')+' · '+rows.length;
 const list=document.createElement('ol');
 for(const row of rows){const li=document.createElement('li');li.textContent=name4(model4(row.id));list.append(li)}
 question9.append(heading,list,button4(tr('repeat'),()=>begin9(rows.map(a=>model4(a.id)),q.kind,q.scope)),button4(tr('close'),()=>{question9.hidden=true}));
}
finish4=function(){
 const q=state4.quiz;if(!q)return;tickExam10();
 for(const e of q.order.slice(q.attempts.length))q.attempts.push({...questionSnapshot10(e),group15:primary10(e),answerLang:q.answerLang||q.lang,correctAnswer:answerLabel15(e,q),kind:q.formats13?.[q.attempts.length]||q.kind,questionId:q.uid+'/'+q.attempts.length,body:q.body,lang:q.lang,date:new Date().toISOString(),ms:0,correct:false,skipped:true});
 state4.run++;state4.quiz=null;window.quizActive9=false;next4.hidden=true;save4('atlas8-quiz','null');
 saveResult5(q);refresh5();panel4();list4();summary9(q);
 visible=[];sel=null;free8();draw();
 setMsg4(tr('score')+' · '+q.score+' / '+q.order.length);
};
const stats9=showStats5;
showStats5=function(){
 stats9();const button=$('settings5').querySelector('.retry5'),last=history5.at(-1);
 if(button)button.onclick=()=>{
   $('settings5').close();
   const items=last.attempts.filter(a=>!a.correct).map(a=>model4(a.id)).filter(dEligible);
   if(!items.length)return;
   enter8(true);state4.key=detailGroups[last.key]?last.key:'archive';begin9(items,'locate9','total9');
 };
};
resQuiz8.onclick=async()=>{
 const q=json8('atlas8-quiz');if(!q)return;
 if(q.test.uid&&history5.some(h=>h.uid===q.test.uid)){save4('atlas8-quiz','null');refresh5();return}
 if(q.test.lang&&languages4.includes(q.test.lang)){lang4=q.test.lang;locale4()}
 const order=q.ids.map(model4);if(!order[q.test.n]||!order.every(dEligible)){alert(tr('noQuestion9'));return}
 window.body10=q.scene.body||q.test.body||forBody10(order[q.test.n]);
 enter8(true);state4.key=detailGroups[q.scene.key]?q.scene.key:'archive';
 state4.quiz={kind:'locate9',attempts:[],scope:'scope9',...q.test,order};
 regional7=!!q.scene.regional;region7.value=q.scene.region||'head7';sys5.value=q.scene.sys||sys5.value;
 layers5.clear();for(const key of q.scene.layers||[])layers5.add(key);
 state4.layers=new Set(q.scene.contextLayers||[]);state4.showDots=q.scene.dots!==false;
 $('left4').hidden=true;await step9(!!q.test.options);
 if(state4.quiz&&q.scene.cam){putCam8(q.scene.cam);storeQuiz8()}
};
const localeExam9=$('locale4').onchange;
$('locale4').onchange=e=>{localeExam9(e);if(state4.quiz)showQuestion9();else question9.hidden=true};
const enterExam9=enter8;
enter8=function(exam){question9.hidden=true;window.quizActive9=false;enterExam9(exam);updateExam9()};
const sceneExam9=scene4;
scene4=function(k){question9.hidden=true;window.quizActive9=false;return sceneExam9(k)};
const bodyExam9=openBody5;
openBody5=function(){question9.hidden=true;window.quizActive9=false;return bodyExam9()};
refresh5();
