const [detailGroups,detailItems]=DETAIL_DATA;
let detail=null,labelTimer=0,paintingLabels=false,detailRun=0;
const groupTitles={0:'Поверхностные мышцы',1:'Следующий слой',2:'Промежуточные мышцы',3:'Собственные мышцы спины'};
const depthOf=id=>{const n=Number(id.slice(2).replace('M',''));if([1520,1521,1554].includes(n))return 0;if([1532,1536,1537].includes(n))return 1;if([1541,1542].includes(n))return 2;return 3};
const groupForClassic=e=>({FJ3365:'femur',FJ3145:'kidney',FJ1478:'biceps',FJ1512:'biceps',FJ3381:'knee',FJ3153:'stern',FJ3290:'stern',FJ3178:'stern',FJ1895:'pancreas'}[e?.id]||Object.keys(detailGroups).find(k=>detailGroups[k].ids.includes(e?.id)));
function dName(e,lang){return e[lang]||e.en}
function dEligible(e){return Boolean(e.la&&e.ro&&e.ru&&e.ontology&&e.ontology!=='-')}
function dCandidates(group,lang){
 const seen=new Set();return group.ids.map(i=>detailItems[i]).filter(e=>{if(group===detailGroups.femur&&e.id==='knee_3')return false;if(!dEligible(e)||seen.has(norm(e[lang])))return false;seen.add(norm(e[lang]));return true})
}
function dSource(g){return '<a target="_blank" rel="noopener" href="'+esc(g.doi)+'">'+(g.file.endsWith('.glb')?'HuBMAP / Human Reference Atlas':'BodyParts3D')+' '+esc(g.version)+'</a> · <a target="_blank" rel="noopener" href="https://openstax.org/books/anatomy-and-physiology-2e/pages/'+g.chapter+'">OpenStax ↗</a>'}
function dGroup(){return detailGroups[detail.key]}
function dPart(id){return detailItems[id]}
function dSelect(id){if(!detail)return;if(detail.test){const t=detail.test;if(t.mode==='find'&&!t.done){const picked=dPart(id);t.answers[detail.current]=picked[t.lang]||picked.en;dQuiz();draw();return}const rep=t.order.find(k=>k===id||dPart(k)[t.lang]===dPart(id)[t.lang]);if(rep){detail.current=rep;dQuiz()}return}
 detail.current=id;sel=dPart(id);dPanel();draw()}
function dExit(){if(!detail)return;detail=null;detailRun++;clearTimeout(labelTimer);$('labels3d').replaceChildren();$('dside').hidden=true;$('dcard').hidden=true;$('sidebar').hidden=false;$('card').hidden=false;$('dnav').classList.remove('on');$('focus').hidden=false;$('isolate').hidden=false;$('reset').hidden=false;$('about').disabled=false;$('study').classList.add('on');$('exam').classList.remove('on');document.querySelector('.layout').classList.remove('testing');examState=null;sel=null;setup()}
function dOpen(key='femur'){
 if(!detail){++seq;examState=null;document.querySelector('.layout').classList.remove('testing');$('sidebar').hidden=true;$('card').hidden=true;$('dside').hidden=false;$('dcard').hidden=false;
 $('dnav').classList.add('on');$('study').classList.remove('on');$('exam').classList.remove('on');$('focus').hidden=true;$('isolate').hidden=true;$('reset').hidden=true}
 const savedLang=detail?.lang||$('lang').value;detail={key,current:null,hidden:new Set(),solo:null,depth:0,lang:savedLang,labels:true,slice:100,test:null};
 const g=dGroup();detail.current=key==='femur'?'knee_18':g.ids[0];sel=dPart(detail.current);yaw=key==='back'?Math.PI:.15;pitch=.06;
 $('title').textContent=g.title;$('coverage').textContent=g.system;$('caption').textContent=g.file.endsWith('.glb')?'Human Reference Atlas · '+g.version:'BodyParts3D · 4.0';
 $('opacityControl').hidden=false;$('about').disabled=false;$('opacity').value=100;dSide();dPanel();dRender(true)
}
function dSide(){const d=detail,g=dGroup();
 let choices='';for(const sys of new Set(Object.values(detailGroups).map(s=>s.system))){choices+='<optgroup label="'+esc(sys)+'">'+Object.entries(detailGroups).filter(([,s])=>s.system===sys).map(([k,s])=>'<option value="'+k+'" '+(k===d.key?'selected':'')+'>'+esc(s.title)+'</option>').join('')+'</optgroup>'}
 $('dside').innerHTML='<h2>Структуры и слои</h2><div class="stack"><label>Система и структура<select id="dg">'+choices+'</select></label><label>Язык подписей<select id="dl">'+options(languages,d.lang)+'</select></label></div>'+
 ((d.key==='back'||g.depths)?'<label>Глубина · <span id="depthName">'+(g.depths?['Первый слой','Второй слой','Третий слой'][d.depth]:groupTitles[d.depth])+'</span><input id="depthSlide" style="width:100%" type="range" min="0" max="'+(g.depths?2:3)+'" value="'+d.depth+'"></label>':'')+
 '<details open><summary>Видимость</summary><label><input type="checkbox" id="dlabels" '+(d.labels?'checked':'')+'> Подписи на модели</label><label>Фронтальное отсечение<input style="width:100%" type="range" id="dslice" min="0" max="100" value="'+d.slice+'"></label><p class="small">Отсекает переднюю часть сетки. Внутри видны только опубликованные поверхности.</p><div class="row"><button id="dfront">Спереди</button><button id="dback">Сзади</button><button id="dlateral">Сбоку</button></div><button id="drestore">Восстановить части</button></details><hr><div id="dlist" style="overflow:auto;max-height:40vh"></div>';
 const finder=document.createElement('input'),results=document.createElement('div');finder.placeholder='Поиск по всем детальным сценам';finder.setAttribute('aria-label',finder.placeholder);finder.style.width='100%';$('dside').prepend(finder,results);
 finder.oninput=()=>{results.replaceChildren();if(finder.value.trim().length<2)return;const query=norm(finder.value);for(const e of Object.values(detailItems).filter(e=>[e.id,e.node,e.en,e.la,e.ru,e.ro,e.ontology].some(v=>v&&norm(v).includes(query))).slice(0,20)){const b=document.createElement('button');b.textContent=dName(e,d.lang)+' · '+detailGroups[e.g].title;b.onclick=()=>{dOpen(e.g);dSelect(e.id)};results.append(b)}};
 $('dg').onchange=()=>dOpen($('dg').value);$('dl').onchange=()=>{d.lang=$('dl').value;dPanel();draw()};
 $('dlabels').onchange=()=>{d.labels=$('dlabels').checked;draw()};$('dslice').oninput=()=>{d.slice=+$('dslice').value;draw()};
 if($('depthSlide'))$('depthSlide').oninput=()=>{d.depth=+$('depthSlide').value;$('depthName').textContent=(g.depths?['Первый слой','Второй слой','Третий слой'][d.depth]:groupTitles[d.depth]);d.solo=null;dRender(false);dPanel()};
 for(const [id,angle] of [['dfront',0],['dback',Math.PI],['dlateral',Math.PI/2]])$(id).onclick=()=>{yaw=angle;pitch=0;draw()};$('drestore').onclick=()=>{d.hidden.clear();d.solo=null;d.depth=0;d.slice=100;dSide();dPanel();dRender(true)};
}
function dPanel(){
 const d=detail;if(!d||d.test)return;const e=dPart(d.current),g=dGroup(),choices=dCandidates(g,d.lang);
 const pane=$('dcard');pane.innerHTML='<small>'+esc(g.system)+' / '+esc(g.title)+'</small><h2>'+esc(dName(e,d.lang))+'</h2><dl class="terms">'+['la','ro','en','ru'].map(k=>'<dt>'+k.toUpperCase()+'</dt><dd>'+esc(e[k]||'Перевод ожидает проверки')+'</dd>').join('')+'</dl>'+
 '<div class="row"><button id="dzoom">Приблизить часть</button><button id="dsolo">Изолировать</button><button id="dhide">Скрыть</button><button id="dall">Вся структура</button></div>'+
 '<hr><h3>Экзамен по частям</h3><p class="small">Доступно разных ответов: '+choices.length+'. Язык ответа задаётся отдельно.</p>'+
 '<div class="stack"><select aria-label="Язык ответа" id="dql">'+options(languages,d.lang)+'</select><select aria-label="Формат ответа" id="dqmode"><option value="text">Свободный ввод</option><option value="choice">Выбор из вариантов</option><option value="find">Найти часть на модели</option></select><button class="primary" id="dstart" '+(choices.length?'':'disabled')+'>Назвать части</button></div>'+
 '<hr><small>'+esc(e.node)+' · '+esc(e.ontology||'ID отсутствует')+'</small><p class="small">'+dSource(g)+'</p><details><summary>Проверка и покрытие</summary><p class="small">В этом разделе '+g.ids.length+' отдельных сегментов. Экзамен охватывает именованные части с четырьмя терминами. Неизвестная полнота обозначений и отсутствие экспертной проверки переводов зафиксированы в отчёте комплекта.</p><p class="small">Указатель привязан к вершине выбранного сегмента. Основание привязки — именованная поверхность исходной модели. Версия '+esc(g.version)+' · 08.12.2026.</p><small style="overflow-wrap:anywhere">'+esc(e.sha||g.sha||'')+'</small></details>';
 $('dzoom').onclick=()=>fit([e]);$('dsolo').onclick=()=>{d.solo=e.id;d.hidden.delete(e.id);dRender(true)};$('dhide').onclick=()=>{d.solo=null;d.hidden.add(e.id);dRender(false);dList()};$('dall').onclick=()=>{d.solo=null;d.hidden.clear();d.depth=0;dSide();dList();dRender(true)};
 if(d.key==='biceps'){const facts=document.createElement('details');facts.open=true;facts.innerHTML='<summary>Начало, прикрепление и функция</summary><dl><dt>Origo</dt><dd>Длинная головка — надсуставной бугорок лопатки, короткая — верхушка клювовидного отростка.</dd><dt>Insertio</dt><dd>Бугристость лучевой кости. Апоневроз соединяется с фасцией предплечья.</dd><dt>Innervatio</dt><dd>Мышечно-кожный нерв, C5–C6.</dd><dt>Functio</dt><dd>Супинация предплечья и сгибание в локтевом суставе.</dd></dl><a href="https://rad.uw.edu/muscle-atlas/biceps-brachii" target="_blank" rel="noopener">Атлас мышц Вашингтонского университета</a>';pane.append(facts)}
 try{const prev=JSON.parse(localStorage.getItem('anatomia-detail-history')||'{}')[d.key];if(prev){const p=document.createElement('p');p.className='small';p.textContent='Последняя попытка: '+prev.score+' / '+prev.count+' · '+prev.date;pane.append(p)}}catch{}
 $('dstart').onclick=()=>dBegin($('dql').value,$('dqmode').value);dList();
}
function dList(){const d=detail,g=dGroup(),list=$('dlist');if(!list)return;list.replaceChildren();
 for(const id of g.ids){const e=dPart(id),b=document.createElement('button');b.style.cssText='display:block;width:100%;text-align:left;margin:3px 0';b.textContent=(d.hidden.has(id)?'○ ':'')+dName(e,d.lang)+(e.g==='back'?' · '+(/left/i.test(e.en)?'L':'R'):'');b.classList.toggle('active',id===d.current);b.onclick=()=>dSelect(id);list.append(b)}
}
async function dRender(refit){const ticket=++detailRun;const d=detail;if(!d)return;
 const g=dGroup();let ids=g.ids;
 if(d.test&&d.test.mode!=='find'){const t=d.test,testNames=new Set(t.order.map(id=>dPart(id)[t.lang]));ids=g.ids.filter(id=>testNames.has(dPart(id)[t.lang])||(d.key==='femur'&&id==='knee_3'))}
 if(d.solo)ids=[d.solo];else ids=ids.filter(i=>!d.hidden.has(i)&&(d.test||(g.depths?g.depths[i]>=d.depth:d.key!=='back'||depthOf(i)>=d.depth)));
 visible=ids.map(dPart);$('stageMsg').textContent=gl?'Загрузка моделей…':'Для 3D требуется WebGL';if(!gl)return;
 const ready=await Promise.allSettled(ids.map(loadMesh));if(ticket!==detailRun||d!==detail)return;
 $('stageMsg').textContent=ready.some(r=>r.status!=='fulfilled')?'Часть файлов моделей не открылась. Распакуй весь ZIP.':ids.length?'':'Все части скрыты.';
 const rendered=visible.map(e=>geo.get(e.id)).filter(Boolean);
 if(rendered.length)d.limits=[Math.min(...rendered.map(m=>m.lo[1])),Math.max(...rendered.map(m=>m.hi[1]))];
 if(refit){const targets=visible.filter(p=>p.id!=='knee_3');fit(d.key==='femur'&&targets.length?targets:visible)}draw();
 if(geo.size>210){const keep=new Set(ids);for(const [id,g] of geo){if(!bundled[id]&&!keep.has(id)&&geo.size>210){gl.deleteBuffer(g.buffer);geo.delete(id)}}}
}
function dBegin(lang,mode,subset){
 const d=detail,order=subset||shuffle(dCandidates(dGroup(),lang).map(e=>e.id));if(!order.length)return;
 d.test={order,lang,mode,answers:{},start:Date.now(),done:false};d.current=order[0];d.solo=null;d.slice=100;sel=null;d.labels=true;
 $('dside').hidden=true;document.querySelector('.layout').classList.add('testing');$('opacityControl').hidden=true;$('about').disabled=true;
 $('title').textContent='Практикум · '+dGroup().title;dQuiz();dRender(true)
}
function dQuiz(){const d=detail,t=d.test,e=dPart(d.current),i=t.order.indexOf(e.id);sel=t.done?e:null;
 const total=t.order.length;const filled=Object.values(t.answers).filter(x=>String(x).trim()).length;
 const correct=id=>norm(t.answers[id]||'')===norm(dPart(id)[t.lang]);const misses=t.order.filter(id=>!correct(id));
 $('coverage').textContent=t.done?'Экзамен завершён':'Ответов '+filled+' из '+total;
 const pane=$('dcard');pane.innerHTML='<small>'+languages[t.lang]+'</small><h2>'+(t.done?'Результат':'Метка '+(i+1))+'</h2>'+
 (t.done?'<p><b>'+(total-misses.length)+' / '+total+' · '+Math.round(100*(total-misses.length)/total)+'%</b></p><p>Ошибок: '+(misses.length-(total-filled))+'. Пропущено: '+(total-filled)+'. Время: '+Math.round((t.end-t.start)/1000)+' с.</p>':t.mode==='find'?'<p class="small">Выбери номер задания, затем укажи структуру на модели.</p>':'<p class="small">Выбери номер на модели или в списке. Ответ можно изменить до завершения.</p>')+
 '<div class="row" id="dnums"></div><hr><div id="danswer"></div><div class="row" style="margin-top:12px"><button id="dinspect">Изолировать метку</button><button id="dmulti">Все метки</button></div><hr><div class="stack">'+
 (t.done?(misses.length?'<button class="primary" id="dagain">Повторить ошибки и пропуски</button>':''):'<button class="primary" id="dsubmit">Завершить экзамен</button>')+'<button id="dleave">К изучению структуры</button></div>';
 for(const [n,id] of t.order.entries()){const b=document.createElement('button');b.textContent=(n+1)+(t.done?(correct(id)?' ✓':t.answers[id]?' ×':' —'):t.answers[id]?' •':'');b.classList.toggle('active',id===e.id);b.onclick=()=>{d.current=id;if(d.solo){d.solo=id;dRender(true)}dQuiz();draw()};$('dnums').append(b)}
 const box=$('danswer');
 if(t.done){box.innerHTML='<h3>Метка '+(i+1)+' · '+esc(e[t.lang])+'</h3><p>Твой ответ: '+esc(t.answers[e.id]||'пропущен')+'</p><dl class="terms">'+['la','ro','en','ru'].map(k=>'<dt>'+k.toUpperCase()+'</dt><dd>'+esc(e[k])+'</dd>').join('')+'</dl><p class="small">'+dSource(dGroup())+'</p>'}
 else if(t.mode==='find'){box.innerHTML='<h3>'+esc(e[t.lang])+'</h3><p>Поверни модель и нажми на нужную часть. Можно изменить выбор до завершения.</p><p class="small">'+(t.answers[e.id]?'Твой выбор: '+esc(t.answers[e.id]):'Ответ ещё не выбран.')+'</p>';$('dinspect').hidden=true;$('dmulti').hidden=true}
 else if(t.mode==='text'){const inp=document.createElement('input');inp.style.width='100%';inp.setAttribute('aria-label','Название части');inp.placeholder='Введи название';inp.value=t.answers[e.id]||'';inp.oninput=()=>{t.answers[e.id]=inp.value;$('coverage').textContent='Ответов '+Object.values(t.answers).filter(v=>v.trim()).length+' из '+total;$('dnums').children[i].textContent=(i+1)+(inp.value.trim()?' •':'')};box.append(inp)}
 else{if(!t.choices)t.choices={};if(!t.choices[e.id]){const all=dCandidates(dGroup(),t.lang).concat(Object.values(detailItems).filter(dEligible));const distinct=[...new Set(all.map(p=>p[t.lang]).filter(n=>n!==e[t.lang]))];t.choices[e.id]=shuffle([e[t.lang],...distinct.slice(0,3)])}for(const s of t.choices[e.id]){const b=document.createElement('button');b.style.cssText='display:block;width:100%;margin:4px 0';b.textContent=s;b.classList.toggle('active',s===t.answers[e.id]);b.onclick=()=>{t.answers[e.id]=s;dQuiz()};box.append(b)}}
 $('dinspect').onclick=()=>{d.solo=e.id;dRender(true)};$('dmulti').onclick=()=>{d.solo=null;dRender(true)};
 if($('dsubmit'))$('dsubmit').onclick=()=>{t.done=true;t.end=Date.now();d.solo=null;
 try{const hist=JSON.parse(localStorage.getItem('anatomia-detail-history')||'{}');hist[d.key]={score:t.order.filter(correct).length,count:total,date:new Date().toLocaleDateString('ru')};localStorage.setItem('anatomia-detail-history',JSON.stringify(hist))}catch{}
 dQuiz();dRender(true)};
 if($('dagain'))$('dagain').onclick=()=>dBegin(t.lang,t.mode,misses);
 $('dleave').onclick=()=>dOpen(d.key);
}
function dTint(e){if(detail?.test?.done){const t=detail.test,rep=t.order.find(k=>dPart(k)[t.lang]===e[t.lang]),a=t.answers[rep];return !a?[.65,.65,.62]:norm(a)===norm(e[t.lang])?[.24,.64,.46]:[.79,.33,.28]}
 if(detail?.test){const t=detail.test;return t.mode==='find'&&t.answers[detail.current]===e[t.lang]?[.24,.51,.73]:[.76,.74,.66]}if(detail?.current===e.id)return [.18,.59,.47];
 if(e.g==='back')return [[.71,.35,.32],[.69,.41,.28],[.66,.48,.35],[.65,.32,.39]][depthOf(e.id)];
 if(e.g==='knee'&&['knee_0','knee_1','knee_2','knee_3'].includes(e.id))return colors.bone;
 let hash=0;for(const c of e.id)hash=(hash*31+c.charCodeAt(0))>>>0;
 return [[.79,.62,.49],[.63,.73,.68],[.75,.50,.52],[.72,.65,.78],[.70,.68,.51],[.56,.70,.77]][hash%6]}
function dSchedule(){if(!detail||paintingLabels)return;clearTimeout(labelTimer);$('labels3d').replaceChildren();if(detail.labels&&!(detail.test?.mode==='find'&&!detail.test.done))labelTimer=setTimeout(dLabels,95)}
function dLabels(){if(!detail||!gl||paintingLabels)return;paintingLabels=true;
 try{draw(true);const w=canvas.width,h=canvas.height,rect=canvas.getBoundingClientRect(),sql=visible.slice().sort((a,b)=>Number(b.id===detail.current)-Number(a.id===detail.current)),used=[];
 gl.uniform1i(uni.marker,1);gl.uniform1i(uni.pick,1);gl.uniform1f(uni.alpha,1);gl.depthMask(false);gl.uniform3f(uni.color,1,0,1);
 for(const e of sql){const g=geo.get(e.id);if(!g||detail.test&&!detail.test.order.includes(e.id))continue;for(const [an,point] of g.labelAnchors.entries()){const p=point.map((v,k)=>v-origin[k]),ax=p[0]*Math.cos(yaw)-p[1]*Math.sin(yaw),ay=p[0]*Math.sin(yaw)+p[1]*Math.cos(yaw),az=p[2]*Math.cos(pitch)-ay*Math.sin(pitch);
 const nx=ax*viewScale/extent*Math.min(1,h/w),ny=az*viewScale/extent*Math.min(1,w/h);if(Math.abs(nx)>.98||Math.abs(ny)>.98)continue;
 gl.bindBuffer(gl.ARRAY_BUFFER,g.buffer);gl.vertexAttribPointer(attr.pos,3,gl.FLOAT,false,24,0);gl.vertexAttribPointer(attr.normal,3,gl.FLOAT,false,24,12);gl.drawArrays(gl.POINTS,g.count+an,1);
 const rgba=new Uint8Array(4);gl.readPixels(Math.floor((nx+1)*w/2),Math.floor((ny+1)*h/2),1,1,gl.RGBA,gl.UNSIGNED_BYTE,rgba);if(rgba[0]!==255||rgba[2]!==255)continue;
 const x=(nx+1)*rect.width/2,y=(1-ny)*rect.height/2;
 const label=detail.test?String(detail.test.order.indexOf(e.id)+1):dName(e,detail.lang);
 const width=Math.min(150,label.length*7+15),left=Math.max(2,Math.min(x+3,rect.width-width-3));
 if(used.some(b=>Math.abs(y-b.y)<20&&left<b.left+b.width&&left+width>b.left))continue;
 const b=document.createElement('button');b.textContent=label;b.style.cssText='position:absolute;pointer-events:auto;max-width:150px;text-overflow:ellipsis;overflow:hidden;white-space:nowrap;font-size:11px;padding:2px 5px;left:'+left+'px;top:'+(y-9)+'px';b.onclick=()=>{dSelect(e.id);if(detail?.test)draw()};$('labels3d').append(b);used.push({y,left,width});break;}
 }}finally{gl.depthMask(true);draw(false);paintingLabels=false}}
$('dnav').onclick=()=>dOpen(detail?.key||'femur');
const oldUp=canvas.onpointerup;canvas.onpointerup=ev=>{if(!detail){oldUp(ev);return}if(drag&&!drag.moved){const e=hit(ev.clientX,ev.clientY);if(e)dSelect(e.id)}drag=null};
canvas.ondblclick=ev=>{const e=hit(ev.clientX,ev.clientY);if(!e)return;if(detail){if(!detail.test){detail.solo=e.id;dSelect(e.id);dRender(true)}}else if(!examState){const key=groupForClassic(e);if(key)dOpen(key);else{choose(e,true);solo=true;refresh(true)}}};
const legacyStudy=$('study').onclick,legacyExam=$('exam').onclick;
$('study').onclick=()=>{if(detail)dExit();legacyStudy()};$('exam').onclick=()=>{if(detail){if(!detail.test&&dCandidates(dGroup(),detail.lang).length)dBegin(detail.lang,'text');else if(!detail.test){dExit();legacyExam()}}else legacyExam()};
