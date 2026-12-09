const relations=RELATION_DATA;
const anatomyNodes=new Map(), meshesByFma=new Map();
for(const e of entries){
 if(!meshesByFma.has(e.fma))meshesByFma.set(e.fma,[]);
 meshesByFma.get(e.fma).push(e)
}
function nodeFor(id,name){
 if(!anatomyNodes.has(id))anatomyNodes.set(id,{id,name,parents:new Set(),children:new Set()});
 return anatomyNodes.get(id)
}
for(const [p,pn,c,cn] of relations){
 nodeFor(p,pn).children.add(c);nodeFor(c,cn).parents.add(p)
}
const graph=$('graphDialog'), listGraph=$('graphResults'), nodeGraph=$('graphNode');
function graphButton(text,action){
 const b=document.createElement('button');b.textContent=text;b.onclick=action;return b
}
function browseGraph(id){
 const q=$('graphQuery').value.trim().toLowerCase();listGraph.replaceChildren();
 const hits=[...anatomyNodes.values()].filter(n=>(n.name+' '+n.id+' '+(meshesByFma.get(n.id)||[]).map(e=>e.ru||'').join(' ')).toLowerCase().includes(q));
 for(const n of hits.slice(0,80))listGraph.append(graphButton(n.name,()=>showNode(n)));
 $('graphCount').textContent=hits.length+' совпадений'+(hits.length>80?' · показаны первые 80':'');
 if(id)showNode(anatomyNodes.get(id)||{id,name:meshesByFma.get(id)?.[0]?.original||id,parents:new Set(),children:new Set()})
}
function openMesh(e){
 graph.close();if(detail)dExit();area='archive';areasSelect.value=area;solo=true;sel=e;
 activeLayers.add(e.layer);$('search').value='';setup();choose(e,true)
}
function showNode(n){
 nodeGraph.replaceChildren();const heading=document.createElement('h2');heading.textContent=n.name;nodeGraph.append(heading);
 const line=(s)=>{const p=document.createElement('p');p.textContent=s;nodeGraph.append(p)};
 const meshes=meshesByFma.get(n.id)||[];line(n.id+' · '+(meshes.length?'Моделей по этому FMA: '+meshes.length:'Отдельная модель в каталоге не найдена'));
 for(const e of meshes)nodeGraph.append(graphButton('Открыть 3D · '+e.id,()=>openMesh(e)));
 if(n.children.size){
  const parts=[...n.children].flatMap(id=>meshesByFma.get(id)||[]);
  if(parts.length)nodeGraph.append(graphButton('Изучить дочерние модели ('+parts.length+')',()=>{
   const key='rel_'+n.id;
   for(const e of parts)if(!detailItems[e.id])detailItems[e.id]={...e,en:e.original,node:e.id,ontology:e.fma,g:key,sha:e.hash};
   detailGroups[key]={title:n.name,system:'Иерархия BodyParts3D',ids:parts.map(e=>e.id),version:'4.0',file:'BodyParts3D IS-A',doi:graphSource,chapter:'1-2-structural-organization-of-the-human-body',registry:true};
   graph.close();dOpen(key)
  }))
 }
 for(const [title,ids] of [['Родительские записи',n.parents],['Дочерние записи',n.children]]){
  line(title+' · '+ids.size);for(const id of ids)nodeGraph.append(graphButton(anatomyNodes.get(id).name,()=>showNode(anatomyNodes.get(id))))
 }
 if(n.id==='FMA3734'||n.id==='FMA3784')nodeGraph.append(graphButton('Практикум по отделам',()=>{graph.close();dOpen(n.id==='FMA3734'?'aortaMain':'aortaDescending')}));
 const headingReview=document.createElement('h3');headingReview.textContent='Заметка проверяющего';nodeGraph.append(headingReview);
 const note=document.createElement('textarea');note.setAttribute('aria-label','Комментарий и источник проверки');note.placeholder='Расхождение, ссылка на источник или недостающая модель';note.value=reviewNotes[n.id]||'';nodeGraph.append(note);
 const status=document.createElement('span');nodeGraph.append(graphButton('Сохранить заметку',()=>{
  reviewNotes[n.id]=note.value.trim();if(!reviewNotes[n.id])delete reviewNotes[n.id];
  try{localStorage.setItem('anatomia-review-v3',JSON.stringify(reviewNotes));status.textContent=' Сохранено в этом браузере'}catch{status.textContent=' Доступно в этой сессии. Скачайте заметки.'}
 }),status,graphButton('Скачать все заметки',()=>{
  const url=URL.createObjectURL(new Blob([JSON.stringify(reviewNotes,null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='anatomia-review.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)
 }));
}
let reviewNotes={};try{const data=JSON.parse(localStorage.getItem('anatomia-review-v3')||'{}');if(data&&typeof data==='object'&&!Array.isArray(data))reviewNotes=data}catch{}
function openGraph(id='FMA3734'){if(!graph.open)graph.showModal();$('graphQuery').value='';browseGraph(id)}
const graphSource='https://dbarchive.biosciencedbc.jp/data/bodyparts3d/LATEST/partof_inclusion_relation_list.txt';
$('graphNav').onclick=()=>openGraph();$('graphQuery').oninput=()=>browseGraph();$('graphClose').onclick=()=>graph.close();
