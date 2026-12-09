const i18n4={
 scene:'Раздел|Secțiune|Section|Sectio', search:'Поиск во всём атласе|Caută în atlas|Search the atlas|Quaere in atlante',
 classic:'Расширенный атлас V3 (RU)|Atlas extins V3 (RU)|Extended atlas V3 (RU)|Atlas amplior V3 (RU)',
 exam:'Экзамен|Examen|Quiz|Examen',end:'Завершить|Încheie|Finish|Finire',score:'Результат|Rezultat|Score|Exitus',find:'Найди|Găsește|Find|Inveni',
 fit:'Общий вид|Vedere generală|Fit view|Conspectus',solo:'Изолировать|Izolează|Isolate|Separa',all:'Весь раздел|Toată secțiunea|Whole section|Sectio tota',
 body:'Где в теле?|Unde se află?|Where in the body?|Ubi in corpore?', bone:'Кости|Oase|Bones|Ossa',muscle:'Мышцы|Mușchi|Muscles|Musculi',organ:'Органы|Organe|Organs|Organa',
 vessel:'Сосуды|Vase|Vessels|Vasa',context:'Обзор тела · избранные структуры|Context corporal · structuri selectate|Body context · selected structures|Corpus · structurae selectae',
 unavailable:'Привязка к модели целого тела отсутствует|Poziția în modelul corporal nu este disponibilă|Whole-body registration unavailable|Registratio ad corpus integrum deest',
 source:'Источник|Sursă|Source|Fons',original:'Название источника (EN)|Denumirea sursei (EN)|Source name (EN)|Nomen fontis (EN)', next:'Далее|Continuă|Next|Proximum',
 loading:'Загрузка|Se încarcă|Loading|Oneratio',failed:'Не удалось открыть модели|Modele indisponibile|Models unavailable|Exemplaria desunt',nogl:'Требуется WebGL|Este necesar WebGL|WebGL required|WebGL requiritur',
 auto:'Авто|Automat|Auto|Automatice',low:'Экономичный|Economic|Economy|Modus parcus',medium:'Средний|Mediu|Medium|Medius',high:'Высокий|Înalt|High|Altus',
 menu:'Каталог|Catalog|Catalogue|Catalogus',max:'Во весь экран|Vizualizare maximă|Maximize view|Amplifica',dots:'Точки|Puncte|Points|Puncta',close:'Закрыть|Închide|Close|Claude',
 matches:'Найдено|Rezultate|Matches|Inventa',more:'Ещё|Mai multe|More|Plura',correct:'Верно|Corect|Correct|Recte',wrong:'Правильный ответ|Răspuns corect|Correct answer|Responsum rectum',
 archive:'Полный каталог|Catalog complet|Full catalogue|Catalogus totus',backTo:'Вернуться к структуре|Înapoi la structură|Return to structure|Redi ad structuram'
};
const title4={knee:'Genunchi|Knee|Genu',kidney:'Rinichi|Kidney|Ren',lung:'Plămâni și căi respiratorii|Lungs and airways|Pulmones et viae respiratoriae',uterus:'Uter|Uterus|Uterus',tube:'Trompă uterină|Uterine tube|Tuba uterina',ovary:'Ovar|Ovary|Ovarium',eye:'Ochi|Eye|Oculus',liver:'Ficat|Liver|Hepar',pancreas:'Pancreas|Pancreas|Pancreas',large:'Intestin gros|Large intestine|Intestinum crassum',small:'Intestin subțire|Small intestine|Intestinum tenue',node:'Nod limfatic|Lymph node|Nodus lymphoideus',spine:'Măduva spinării|Spinal cord|Medulla spinalis',skin:'Piele|Skin|Cutis',heart:'Inimă|Heart|Cor',back:'Mușchii spatelui|Back muscles|Musculi dorsi',biceps:'Biceps brahial drept|Right biceps brachii|Musculus biceps brachii dexter',brain:'Ventriculii cerebrali|Brain ventricles|Ventriculi encephali',torso:'Organele trunchiului|Trunk organs|Organa trunci',male:'Organe de reproducere|Reproductive organs|Organa genitalia',endocrine:'Glande endocrine|Endocrine glands|Glandulae endocrinae',vessels:'Aortă și vene cave|Aorta and venae cavae|Aorta et venae cavae',foot:'Tendonul calcanean și ligamentul plantar lung|Calcaneal tendon and long plantar ligament|Tendo calcaneus et ligamentum plantare longum',stern:'Stern|Sternum|Sternum',forearm:'Antebraț drept anterior|Right anterior forearm|Regio antebrachii anterior dextra',calf:'Gambă dreaptă posterioară|Right posterior leg|Regio cruris posterior dextra',glut:'Mușchii fesieri drepți|Right gluteal muscles|Musculi glutei dextri',femur:'Femur distal|Distal femur|Extremitas distalis femoris',aortaMain:'Aorta|Aorta|Aorta',aortaDescending:'Aorta descendentă|Descending aorta|Aorta descendens',wristR:'Carpul drept|Right wrist bones|Ossa carpi dextri',wristL:'Carpul stâng|Left wrist bones|Ossa carpi sinistri'};
Object.assign(i18n4,{favorites:'Избранное|Favorite|Favorites|Selecta',save:'В избранное|Adaugă la favorite|Save to favorites|Adde ad selecta',remove:'Убрать из избранного|Elimină din favorite|Remove from favorites|Remove ex selectis'});
Object.assign(i18n4,{hide:'Скрыть часть|Ascunde structura|Hide structure|Occulta structuram',restore:'Вернуть скрытые|Restabilește structurile|Restore hidden|Restitue structuras',depth:'Глубина слоя|Adâncimea stratului|Layer depth|Profunditas strati'});
const languages4=['ru','ro','en','la'];
function read4(k,fallback){try{return localStorage.getItem(k)||fallback}catch{return fallback}}
function save4(k,v){try{localStorage.setItem(k,v)}catch{}}
let lang4=read4('atlas4-language','ru');if(!languages4.includes(lang4))lang4='ru';
const tr=k=>i18n4[k].split('|')[languages4.indexOf(lang4)];
const model4=id=>detailItems[id]||index.get(id);
const name4=e=>e?.[lang4]||e?.en||e?.original||'';
const universe4=[...new Set([...entries.map(e=>e.id),...Object.keys(detailItems)])].map(model4);
let state4={key:'wristR',id:null,mode:'scene',layers:new Set(['bone']),showDots:true,run:0,quiz:null,cap:60};
let favorites4=new Set(),onlyFav4=false;try{favorites4=new Set(JSON.parse(read4('atlas4-favorites','[]')))}catch{}
const hidden4=new Set();let depth4=0;
let qualityMode4=read4('atlas4-quality','auto');
let adaptive4=matchMedia('(max-width:850px)').matches?1.25:1.7,previous4=0,slow4=0,fast4=0;
function adapt4(t){const d=t-previous4;previous4=t;if(qualityMode4!=='auto'||d>180)return;
 slow4=d>35?slow4+1:0;fast4=d<19?fast4+1:0;
 if(slow4>=5){adaptive4=Math.max(.65,Math.min(adaptive4,devicePixelRatio||1)*.85);slow4=0}
 if(fast4>=30){adaptive4=Math.min(2,adaptive4+.1);fast4=0}}
function pixel4(){return Math.min(devicePixelRatio||1,({low:.8,medium:1.3,high:2,auto:adaptive4})[qualityMode4]||1.5)}
function sceneTitle4(k){return k==='archive'?tr('archive'):lang4==='ru'?detailGroups[k].title:title4[k].split('|')[languages4.indexOf(lang4)-1]}
const bodySet4=entries.filter(e=>/^(?:(right|left) )?(parietal bone|mandible|clavicle|scapula|humerus|radius|ulna|hip bone|femur|tibia|fibula|talus|calcaneus|sacrum|sternum)$/.test(e.original.toLowerCase())||/vertebra$/.test(e.original.toLowerCase())||/^(right|left) (first|sixth|twelfth) rib$/i.test(e.original));
function sceneParts4(){return state4.key==='archive'?(state4.id?[model4(state4.id)]:[]):detailGroups[state4.key].ids.map(model4)}
function target4(){const s=state4,selected=s.id?model4(s.id):null;if(s.mode==='solo')return [selected];if(s.mode==='body'){
 const objects=[selected,...(s.layers.has('bone')?bodySet4:[]),...learned.filter(e=>e.layer!=='bone'&&s.layers.has(e.layer))];
 return [...new Map(objects.map(e=>[e.id,e])).values()]
 }const group=detailGroups[s.key];return sceneParts4().filter(e=>s.quiz||!hidden4.has(e.id)&&(!depth4||(group?.depths?.[e.id]??(s.key==='back'?depthOf(e.id):0))>=depth4))}
function button4(text,fn){const b=document.createElement('button');b.textContent=text;b.onclick=fn;return b}
function setMsg4(s){$('msg4').textContent=s}
async function render4(refit=true){
 const ticket=++state4.run,objects=target4().filter(Boolean);visible=objects;sel=state4.quiz?null:model4(state4.id);$('opacity').value=state4.mode==='body'?38:100;if(!gl){setMsg4(tr('nogl'));return}
 let cursor=0,done=0,failed=0;
 const update=()=>setMsg4(tr('loading')+' '+done+' / '+objects.length);
 if(objects.some(e=>!geo.has(e.id)))update();
 async function worker(){while(cursor<objects.length&&ticket===state4.run){const e=objects[cursor++];try{await loadMesh(e.id)}catch{failed++}done++;if(ticket===state4.run&&done%8===0)update()}}
 await Promise.all(Array.from({length:Math.min(4,objects.length)},worker));if(ticket!==state4.run)return;
 const keep=new Set(objects.map(e=>e.id));let size=[...geo.values()].reduce((a,g)=>a+g.bytes4,0);
 for(const [id,g] of geo){if(size<72*1024*1024)break;if(!keep.has(id)){gl.deleteBuffer(g.buffer);if(g.elements)gl.deleteBuffer(g.elements);geo.delete(id);size-=g.bytes4}}
 if(refit)fit();draw();setMsg4(failed?tr('failed')+' · '+failed:state4.quiz?quizMsg4():state4.mode==='body'?tr('context'):'')
}
function dots4(picking){if(!state4.showDots||state4.mode==='body')return;gl.uniform1i(uni.marker,1);for(const [i,e] of visible.entries()){
 const g=geo.get(e.id);if(!g)continue;if(picking)gl.uniform3fv(uni.color,[(i+1&255)/255,((i+1)>>8)/255,0]);gl.bindBuffer(gl.ARRAY_BUFFER,g.buffer);gl.vertexAttribPointer(attr.pos,3,gl.FLOAT,false,24,0);gl.vertexAttribPointer(attr.normal,3,gl.FLOAT,false,24,12);gl.drawArrays(gl.POINTS,g.marker4,1)
 }gl.uniform1i(uni.marker,0)}
function list4(){const box=$('results4');box.replaceChildren();if(state4.quiz){$('count4').textContent='';return}
 const q=norm($('search4').value),pool=onlyFav4?universe4.filter(e=>favorites4.has(e.id)):universe4,items=q?pool.filter(e=>[e.id,e.fma,e.ontology,e.ru,e.en,e.ro,e.la].some(v=>v&&norm(v).includes(q))):onlyFav4||state4.key==='archive'?pool:sceneParts4();
 $('count4').textContent=tr('matches')+' · '+items.length;
 for(const e of items.slice(0,state4.cap)){const b=button4(name4(e),()=>{if(q||onlyFav4||state4.key==='archive'){state4.key='archive';$('scene4').value='archive';state4.mode='solo';$('exam4').disabled=true}pick4(e,true)});b.setAttribute('aria-current',e.id===state4.id);box.append(b)}
 if(items.length>state4.cap)box.append(button4(tr('more'),()=>{state4.cap+=60;list4()}))
}
function panel4(){const e=model4(state4.id),p=$('info4');p.replaceChildren();if(!e||state4.quiz){$('right4').hidden=true;return}
 const h=document.createElement('h2');h.textContent=name4(e);p.append(h);const small=document.createElement('p');small.textContent=[e.ontology||e.fma,e.id,!e[lang4]?tr('original'):''].filter(Boolean).join(' · ');p.append(small);
 const switchMode=m=>{state4.mode=m;panel4();render4()};
 if(e.la&&lang4!=='la'){const latin=document.createElement('p');latin.lang='la';latin.textContent=e.la;p.append(latin)}
 if(state4.key!=='archive'&&state4.mode==='scene'){
 p.append(button4(tr('hide'),()=>{hidden4.add(e.id);render4(false)}),button4(tr('restore'),()=>{hidden4.clear();depth4=0;panel4();render4(false)}));
 const g=detailGroups[state4.key];if(g.depths||state4.key==='back'){const label=document.createElement('label');label.textContent=tr('depth');const slider=document.createElement('input');slider.type='range';slider.min=0;slider.max=g.depths?Math.max(...Object.values(g.depths)):3;slider.value=depth4;slider.oninput=()=>{depth4=Number(slider.value);render4(false)};label.append(slider);p.append(label)}
 }
 p.append(button4(tr(favorites4.has(e.id)?'remove':'save'),()=>{if(favorites4.has(e.id))favorites4.delete(e.id);else favorites4.add(e.id);save4('atlas4-favorites',JSON.stringify([...favorites4]));list4();panel4()}));
 p.append(button4(tr(state4.mode==='solo'?'all':'solo'),()=>switchMode(state4.mode==='solo'?'scene':'solo')));
 if(index.has(e.id)){p.append(button4(tr(state4.mode==='body'?'backTo':'body'),()=>switchMode(state4.mode==='body'?'solo':'body')));
 if(state4.mode==='body')for(const layer of ['bone','muscle','organ','vessel']){const l=document.createElement('label'),c=document.createElement('input');c.type='checkbox';c.checked=state4.layers.has(layer);c.onchange=()=>{c.checked?state4.layers.add(layer):state4.layers.delete(layer);render4(false)};l.append(c,' '+tr(layer));p.append(l)}
 }else{const note=document.createElement('p');note.textContent=tr('unavailable');p.append(note)}
 const link=document.createElement('a');link.textContent=tr('source')+' · '+(index.has(e.id)?'BodyParts3D':'Human Reference Atlas');link.href=index.has(e.id)?'https://dbarchive.biosciencedbc.jp/en/bodyparts3d/download.html':detailGroups[e.g]?.doi;link.target='_blank';link.rel='noopener';p.append(link);
 const ref=detailGroups[e.g]?.ref;if(ref){const a=link.cloneNode(false);a.href=ref;a.textContent=tr('source')+' · '+new URL(ref).hostname;p.append(a)}
}
function pick4(e,refit=false){if(state4.quiz){answer4(e);return}state4.id=e.id;sel=e;$('right4').hidden=false;if(innerWidth<=850)$('left4').hidden=true;panel4();list4();render4(refit)}
function scene4(k){hidden4.clear();depth4=0;state4.key=k;state4.id=null;state4.quiz=null;state4.mode='scene';state4.cap=60;$('search4').value='';$('exam4').textContent=tr('exam');$('exam4').disabled=k==='archive'||!dCandidates(detailGroups[k],lang4).length;panel4();list4();return render4()}
function quizMsg4(){const q=state4.quiz;return tr('find')+' · '+name4(q.order[q.n])+' ('+(q.n+1)+'/'+q.order.length+')'}
function answer4(e){const q=state4.quiz;if(q.wait)return;const correct=name4(e)===name4(q.order[q.n]);q.score+=Number(correct);q.wait=true;setMsg4(correct?tr('correct'):tr('wrong')+' · '+name4(q.order[q.n]));const b=$('next4');b.hidden=false}
function finish4(){const q=state4.quiz;state4.quiz=null;$('next4').hidden=true;$('exam4').textContent=tr('exam');list4();draw();setMsg4(tr('score')+' · '+q.score+' / '+q.order.length)}
function locale4(){document.documentElement.lang=lang4;document.title='Anatomia';$('locale4').value=lang4;$('sceneLabel').textContent=tr('scene');$('sceneLabel').htmlFor='scene4';$('search4').placeholder=tr('search');$('search4').ariaLabel=tr('search');$('classic4').textContent=tr('classic');$('fit4').textContent=tr('fit');$('exam4').textContent=tr(state4.quiz?'end':'exam');$('next4').textContent=tr('next');
 for(const [id,k] of [['menu4','menu'],['dot4','dots'],['full4','max'],['close4','close']])$(id).title=$(id).ariaLabel=tr(k);
 $('favFilter4').textContent='☆ '+tr('favorites');$('favFilter4').setAttribute('aria-pressed',String(onlyFav4));canvas.ariaLabel=tr('scene');$('scene4').replaceChildren(...[...Object.keys(title4),'archive'].map(k=>new Option(sceneTitle4(k),k)));$('scene4').value=state4.key;
 $('quality4').replaceChildren(...['auto','low','medium','high'].map(k=>new Option(tr(k),k)));$('quality4').value=qualityMode4;list4();panel4();
}
$('model4').append(canvas);const next4=button4('',()=>{const q=state4.quiz;if(!q)return;if(++q.n>=q.order.length){finish4();return}q.wait=false;next4.hidden=true;setMsg4(quizMsg4())});next4.id='next4';next4.hidden=true;$('tools4').append(next4);
$('exam4').onclick=()=>{if(state4.quiz){finish4();return}const order=shuffle(dCandidates(detailGroups[state4.key],lang4));if(!order.length)return;state4.mode='scene';state4.id=null;state4.quiz={order,n:0,score:0,wait:false};$('left4').hidden=true;locale4();render4()};
$('menu4').onclick=()=>{$('left4').hidden=!$('left4').hidden;if(innerWidth<=850&&!$('left4').hidden)$('right4').hidden=true};
$('close4').onclick=()=>$('right4').hidden=true;$('full4').onclick=()=>$('atlas4').classList.toggle('max4');$('fit4').onclick=()=>fit();$('plus4').onclick=()=>zoom(1.2);$('minus4').onclick=()=>zoom(1/1.2);$('dot4').onclick=()=>{state4.showDots=!state4.showDots;draw()};
$('quality4').onchange=e=>{qualityMode4=e.target.value;save4('atlas4-quality',qualityMode4);draw()};
$('locale4').onchange=e=>{lang4=e.target.value;save4('atlas4-language',lang4);locale4();render4(false)};
$('favFilter4').onclick=()=>{onlyFav4=!onlyFav4;state4.cap=60;$('favFilter4').setAttribute('aria-pressed',String(onlyFav4));list4()};
$('scene4').onchange=e=>{next4.hidden=true;onlyFav4=false;$('favFilter4').setAttribute('aria-pressed','false');scene4(e.target.value)};$('search4').oninput=()=>{state4.cap=60;list4()};
let frame4=0,lastX4=0,lastY4=0;const drag4=canvas.onpointermove;
canvas.onpointermove=e=>{if(!drag)return;lastX4=e.clientX;lastY4=e.clientY;if(!frame4)frame4=requestAnimationFrame(t=>{frame4=0;if(drag){adapt4(t);drag4({clientX:lastX4,clientY:lastY4})}})};
canvas.onpointerup=e=>{if(drag&&!drag.moved&&Math.hypot(e.clientX-drag.ox,e.clientY-drag.oy)<5){const obj=hit(e.clientX,e.clientY);if(obj)pick4(obj)}drag=null};canvas.ondblclick=null;
const touches4=new Map();let span4=0;function touchSpan4(){const [a,b]=touches4.values();return Math.hypot(a.x-b.x,a.y-b.y)}
canvas.addEventListener('pointerdown',e=>{if(e.pointerType==='touch'){touches4.set(e.pointerId,{x:e.clientX,y:e.clientY});if(touches4.size===2){span4=touchSpan4();drag=null}}});
canvas.addEventListener('pointermove',e=>{if(!touches4.has(e.pointerId))return;touches4.set(e.pointerId,{x:e.clientX,y:e.clientY});if(touches4.size===2){const d=touchSpan4();if(d&&span4)zoom(d/span4);span4=d}});
for(const type of ['pointerup','pointercancel'])canvas.addEventListener(type,e=>touches4.delete(e.pointerId));
$('left4').hidden=innerWidth<=850;locale4();scene4('wristR');
