Object.assign(i18n4,{
 settings:'Настройки|Setări|Settings|Optiones',nick:'Никнейм|Pseudonim|Nickname|Nomen usoris',language:'Язык|Limbă|Language|Lingua',stats:'Статистика экзаменов|Statistica examenelor|Exam statistics|Statistica examinum',
 runs:'Попытки|Încercări|Attempts|Conatus',answers:'Правильные ответы|Răspunsuri corecte|Correct answers|Responsa recta',study:'Обучение|Studiu|Study|Studium',repeat:'Повторить ошибки последней попытки|Repetă greșelile ultimei încercări|Review last attempt’s mistakes|Repete errores ultimi conatus',
 whole:'Обзор тела|Corpul întreg|Body overview|Corpus totum',allSystems:'Все системы|Toate sistemele|All systems|Omnia systemata',allRegions:'Все области|Toate regiunile|All regions|Omnes regiones',
 skeletal:'Кости и суставы|Oase și articulații|Bones and joints|Ossa et articulationes',muscular:'Мышцы и сухожилия|Mușchi și tendoane|Muscles and tendons|Musculi et tendines',
 viscera:'Органы и другие структуры|Organe și alte structuri|Organs and other structures|Organa et aliae structurae',upper:'Верхняя конечность|Membrul superior|Upper limb|Membrum superius',lower:'Нижняя конечность|Membrul inferior|Lower limb|Membrum inferius',
 trunk:'Туловище|Trunchi|Trunk|Truncus',head:'Голова и шея|Cap și gât|Head and neck|Caput et collum',multi:'Несколько областей|Regiuni multiple|Multiple regions|Regiones plures',none:'Нет разделов|Nicio secțiune|No sections|Nullae sectiones',start:'Начать экзамен|Începe examenul|Start exam|Incipe examen',last:'Последняя попытка|Ultima încercare|Last attempt|Ultimus conatus'
});
const classifications5={
 skeletal:['knee','wristR','wristL','stern','femur'],muscular:['deltoidR','deltoidL','tricepsR','tricepsL','back','biceps','forearm','calf','glut','foot'],
 vessel:['aortaMain','aortaDescending','vessels'],
 upper:['deltoidR','deltoidL','tricepsR','tricepsL','wristR','wristL','forearm','biceps'],lower:['femur','knee','foot','calf','glut'],head:['eye','brain'],
 trunk:['kidney','uterus','tube','ovary','liver','pancreas','large','small','heart','back','torso','male','stern','aortaMain','aortaDescending','urinary','digest5']
};
function category5(k,keys,fallback){return keys.find(t=>classifications5[t].includes(k))||fallback}
const pool5={bone:new Map(),muscle:new Map(),organ:new Map(),vessel:new Map()};
function insert5(layer,e){if(e&&index.has(e.id)&&pool5[layer])pool5[layer].set(e.id,{...model4(e.id),layer})}
for(const e of entries){
 if(e.layer in pool5)insert5(e.layer,e);
 if(isSkeletal(e))insert5('bone',e);
 if(/^(left |right )?(cerebellum|pancreas|trachea|spleen|rectum|gallbladder|adrenal gland|testis|prostate)$/i.test(e.original))insert5('organ',e)
}
for(const e of Object.values(detailItems))if(e.layer in pool5)insert5(e.layer,e);
const layers5=new Set(['bone','muscle','organ']);
function overview5(layers=layers5){return [...new Map([...layers].flatMap(k=>[...pool5[k]])).values()]}
const bar5=document.createElement('span');bar5.id='bar5';const gear5=button4('⚙',()=>{showStats5();$('settings5').showModal()});gear5.id='gear5';
document.querySelector('.vbar').append(bar5);bar5.append($('full4'),gear5);$('language5').append($('locale4'));
const modes5=document.createElement('div');modes5.className='modes5';$('left4').prepend(modes5);
const study5=button4('',()=>setMode5(false)),exams5=button4('',()=>setMode5(true));modes5.append(study5,exams5);
const overviewButton5=button4('',()=>openBody5());modes5.after(overviewButton5);
const layersBox5=document.createElement('div');layersBox5.id='bodyLayers5';overviewButton5.after(layersBox5);
const sys5=document.createElement('select'),region5=document.createElement('select');layersBox5.after(sys5,region5);$('scene4').after($('exam4'));
let examMenu5=false;
function setMode5(on){examMenu5=on;if(state4.quiz&&!on)finish4();if(on&&state4.key==='archive')scene4('wristR');refresh5()}
function filtered5(go=false){
 const a=sys5.value,b=region5.value,keys=Object.keys(title4).filter(k=>(!a||category5(k,['skeletal','muscular','vessel'],'viscera')===a)&&(!b||category5(k,['upper','lower','trunk','head'],'multi')===b));
 if(!a&&!b&&!examMenu5)keys.push('archive');$('scene4').replaceChildren(...keys.map(k=>new Option(sceneTitle4(k),k)));
 if(!keys.length){$('scene4').add(new Option(tr('none'),''));$('scene4').disabled=true;$('exam4').disabled=true;return}
 $('scene4').disabled=false;
 if(go&&!keys.includes(state4.key)){scene4(keys[0]);layersBox5.hidden=true}
 $('scene4').value=keys.includes(state4.key)?state4.key:keys[0];
 $('exam4').disabled=!keys.includes(state4.key)||state4.key==='archive'||!dCandidates(detailGroups[state4.key],lang4).length
}
sys5.onchange=region5.onchange=()=>filtered5(true);
function options5(el,all,ks){const val=el.value;el.replaceChildren(new Option(tr(all),''),...ks.map(k=>new Option(tr(k),k)));el.value=val||'';el.ariaLabel=tr(all)}
function refresh5(){
 study5.textContent=tr('study');exams5.textContent=tr('exam');study5.classList.toggle('active',!examMenu5);exams5.classList.toggle('active',examMenu5);
 gear5.ariaLabel=gear5.title=tr('settings');overviewButton5.textContent=tr('whole');overviewButton5.hidden=examMenu5;
 $('exam4').hidden=!examMenu5;$('exam4').textContent=tr(state4.quiz?'end':'start');$('settings5').querySelector('h2').textContent=tr('settings');
 for(const [id,k] of [['nickLabel5','nick'],['language5','language']]){const label=$(id);if(label.firstChild?.nodeType===3)label.firstChild.remove();label.prepend(document.createTextNode(tr(k)))}
 options5(sys5,'allSystems',['skeletal','muscular','viscera','vessel']);options5(region5,'allRegions',['upper','lower','trunk','head','multi']);filtered5();
 layersBox5.replaceChildren();layersBox5.hidden=state4.mode!=='overview'||examMenu5;
 for(const k of Object.keys(pool5)){const l=document.createElement('label'),c=document.createElement('input');c.type='checkbox';c.checked=layers5.has(k);c.onchange=()=>{c.checked?layers5.add(k):layers5.delete(k);render4(false)};l.append(c,' '+tr(k)+' ('+pool5[k].size+')');layersBox5.append(l)}
 showStats5()
}
function openBody5(){state4.mode='overview';state4.key='archive';state4.id=null;state4.quiz=null;next4.hidden=true;hidden4.clear();$('search4').value='';onlyFav4=false;list4();panel4();refresh5();return render4()}
const prevScene5=$('scene4').onchange;$('scene4').onchange=e=>{prevScene5(e);refresh5()};
const prevLang5=$('locale4').onchange;$('locale4').onchange=e=>{prevLang5(e);refresh5()};
const quizStart5=$('exam4').onclick;$('exam4').onclick=()=>{quizStart5();refresh5()};
let history5=[];try{history5=JSON.parse(read4('atlas5-results','[]'));if(!Array.isArray(history5))history5=[]}catch{}
function saveResult5(q){history5.push({date:new Date().toISOString(),key:state4.key,total:q.order.length,score:q.score,attempts:q.attempts||[]});save4('atlas5-results',JSON.stringify(history5));showStats5()}
function showStats5(){const d=$('settings5');d.querySelector('h3').textContent=tr('stats');const last=history5.at(-1);d.querySelector('.stats').textContent=tr('runs')+' · '+history5.length+'\n'+tr('answers')+' · '+history5.reduce((a,b)=>a+b.score,0)+' / '+history5.reduce((a,b)=>a+b.total,0)+(last?'\n'+tr('last')+' · '+new Date(last.date).toLocaleDateString(lang4==='la'?'en':lang4)+' · '+sceneTitle4(last.key)+' · '+last.score+'/'+last.total:'');
 d.querySelector('.retry5')?.remove();const mistakes=(last?.attempts||[]).filter(a=>!a.correct).map(a=>model4(a.id)).filter(Boolean);
 if(mistakes.length){const b=button4(tr('repeat'),()=>{d.close();sys5.value='';region5.value='';examMenu5=true;scene4(last.key);quizStart5();state4.quiz.order=mistakes;refresh5();render4(false)});b.className='retry5';d.append(b)}
}
$('nick5').value=read4('atlas5-name','');$('nick5').oninput=e=>save4('atlas5-name',e.target.value);refresh5();
