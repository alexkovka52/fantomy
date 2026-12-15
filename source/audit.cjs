// Run from any working directory with Node, Chrome and Playwright installed.
const {chromium}=require('playwright-core'),fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),zlib=require('node:zlib');
const root=path.resolve(__dirname,'..');
const read=name=>fs.readFileSync(path.join(root,name),'utf8');
const save=(name,value)=>fs.writeFileSync(path.join(root,'audit',name),value);
const hash=data=>crypto.createHash('sha256').update(data).digest('hex');
const problems=[],seen=new Map(),modelHashes={},issues=[];
function verify(id,payload,file){
 if(seen.has(id))throw Error('Duplicate mesh '+id);
 const raw=zlib.gunzipSync(Buffer.from(payload,'base64'));
 const v=raw.readUInt32LE(),n=raw.readUInt32LE(4);
 if(!n||!v||n%3||raw.length!==8+v*12+n*4)throw Error('Invalid mesh '+id);
 for(let i=8;i<8+v*12;i+=4)if(!Number.isFinite(raw.readFloatLE(i)))throw Error('Invalid coordinate '+id);
 for(let i=8+v*12;i<raw.length;i+=4)if(raw.readUInt32LE(i)>=v)throw Error('Index out of bounds '+id);
 modelHashes[id]=hash(raw);seen.set(id,file);
}
const parts=JSON.parse(read('hra-parts.js').trim().replace(/^const split9 = /,'').slice(0,-1));
const offline=/const localPacks9\s*=\s*true/.test(read('model-mode.js'));
const expectedParts=new Set();
for(const [pack,count] of Object.entries(offline?parts:{})){
 try{
   const pieces=Array.from({length:count},(_,n)=>{
     const k=pack+'-p'+n;
     expectedParts.add(k+'.js');
     const [,args]=read('models/'+k+'.js').trim().match(/^receivePart9\((.*)\);$/s);
     const [key,piece]=JSON.parse('['+args+']');
     if(key!==k||typeof piece!=='string')throw Error(k);
     return piece;
   });
   for(const [id,code] of Object.entries(JSON.parse(pieces.join(''))))verify(id,code,pack+'.js');
 }catch(e){problems.push(pack+' '+e.message)}
}
for(const file of fs.readdirSync(path.join(root,'models')).filter(f=>f.endsWith('.js')&&!expectedParts.has(f)&&(offline||!f.startsWith('hra-')))){
 const s=read('models/'+file).trim();
 try{
   const [,method,args]=s.match(/^(receiveMesh|receivePack9)\((.*)\);?$/s);
   const [key,value]=JSON.parse('['+args+']');
   if(key+'.js'!==file)throw Error('file name');
   if(method==='receiveMesh')verify(key,value,file);
   else for(const [id,code] of Object.entries(value))verify(id,code,file);
 }catch(e){problems.push(file+' '+e.message)}
}
const terms=read('source/ta2-reference.tsv').trim().split(/\r?\n/).slice(1).map(s=>s.split('\t'));
const categories=[
 [1,'general'],[352,'skeletal'],[1515,'joints6'],[1974,'muscular'],[2773,'digestive6'],[3133,'resp6'],[3315,'thorax'],[3357,'urinary6'],[3467,'reprod6'],[3699,'abdominopelvic'],[3852,'endo6'],[3891,'cardio6'],[5149,'lymph6'],[5363,'neuro6'],[6729,'sense6'],[7040,'skin6'],[7114,'end']
];
const classify=n=>categories.filter(([start])=>start<=n).at(-1)?.[1];
const textRow=row=>row.map(x=>String(x??'').replace(/[\n\t\r]/g,' ')).join('\t');
(async()=>{
 const b=await chromium.launch({headless:true,...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{channel:process.env.BROWSER_CHANNEL||'chrome'}),args:['--enable-unsafe-swiftshader']});
 try{
 const p=await b.newPage({viewport:{width:720,height:620}});
 p.on('pageerror',e=>problems.push(e.message));
 await p.goto(require('node:url').pathToFileURL(path.join(root,'index.html')).href);
 const data=await p.evaluate(()=>{
   const smooth=pools=>Object.fromEntries(Object.entries(pools).map(([key,m])=>[key,[...m.keys()]]));
   const t=Object.fromEntries(Object.entries(detailGroups).map(([key,g])=>[key,{ids:g.ids,frame:space9(key),label:sceneTitle4(key)}]));
   const badUi=Object.entries(i18n4).filter(([k,s])=>s.split('|').length!==4||s.split('|').some(x=>!x.trim())).map(([k])=>k);
   const languageErrors=[];
   for(const code of languages4){
    lang4=code;locale4();refresh5();
    for(const key of Object.keys(title4))if(!sceneTitle4(key))languageErrors.push(key+' '+code);
   }
   return {groups:t,systems:taxonomy6,pools:{bp:smooth(malePools8),m:smooth(humanMale9),f:smooth(femalePools8)},regions:regions7,ui:[...badUi,...languageErrors],items:universe4.map(e=>({id:e.id,en:e.en,la:e.la,ru:e.ru,ro:e.ro,layer:e.layer,ontology:e.ontology||e.fma||e.sourceId,group:e.g,sex:e.detached?'vhf':index.has(e.id)?'bp':femaleIds8.has(e.id)?'f':isMaleHra9(e.id)?'m':'other',exam:dEligible(e),remote:e.officialOnly15,search:byMesh10.has(e.id),system:system11.get(e.id),pack:e.pack,sha:e.pack?e.sha:null,node:e.node,term:e.taCandidate,source:e.termSource,review:e.review9||'legacy',original:e.detached?e.en:e.original}))};
 });
 problems.push(...data.ui.map(k=>'UI '+k));
 const byId=new Map(data.items.map(e=>[e.id,e]));
 // Source mode verifies all remote mesh digests in officialMesh9 during the full render.
 // The quick check only inspects their manifest entries.
 for(const e of data.items.filter(x=>x.pack&&(!offline||x.remote))){
   if(seen.has(e.id)||!/^[a-f0-9]{64}$/.test(e.sha))problems.push('source '+e.id);
   seen.set(e.id,'source');
 }
 if(byId.size!==data.items.length)problems.push('duplicate ids');
 const checked=new Set(),layers=new Map();
 for(const [sex,pools] of Object.entries(data.pools))for(const [layer,ids] of Object.entries(pools))for(const id of ids){
   if(byId.get(id)?.sex!==sex)problems.push('sex '+id+' '+sex);
   layers.set(id,[...(layers.get(id)||[]),layer]);
 }
 for(const id of seen.keys())if(!byId.has(id))problems.push('orphan '+id);
 for(const [key,g] of Object.entries(data.groups)){
   for(const id of g.ids)if(!byId.has(id))problems.push('Missing item '+key+' '+id);
   if(!g.ids.length)problems.push('empty '+key);
   if(new Set(g.ids).size!==g.ids.length)issues.push([key,'duplicate scene entry']);
 }
 for(const [sys,list] of Object.entries({...data.systems,...data.regions}))for(const k of list)if(!data.groups[k])problems.push('taxonomy '+sys+' '+k);
 const queue=[['id','reason','source name','model group','status']];
 for(const item of data.items){
   const {id,pack,sha,sex}=item;
   if(!item.search)problems.push('missing search '+id);
   if((!pack||offline&&!item.remote)&&(seen.get(id)!==(pack||id)+'.js'||sha&&sha!==modelHashes[id]))problems.push('file '+id);
   if(item.group&&!data.groups[item.group]?.ids.includes(id))issues.push([id,'parent']);
   if(!layers.has(id))issues.push([id,sex==='vhf'?'separate specimen, no registration to HRA':'no body layer']);
   if(!item.exam)issues.push([id,'no eligible exam']);
   if(!item.layer||item.layer==='original'&&!item.group)issues.push([id,'check layer']);
   const flags=[];
   for(const code of ['ru','ro','en','la']){
     const s=item[code]||'';
     if(!s.trim())flags.push(code);
     else if(/(_|\.glb|\.obj|^FJ\d|^FMA:?\d)/i.test(s)||code==='ru'&&!/[а-яё]/i.test(s)||code!=='ru'&&/[а-яё]/i.test(s))flags.push(code+'?');
   }
   if(item.review==='conflict'||item.review==='candidate')flags.push(item.review);
   if(flags.length)queue.push([id,flags.join(' '),item.original||item.en||item.node,item.group,item.review]);
 }
 const pairs=[['source','name','left','right','status']];
 const names=new Map();
 for(const item of data.items){
   const s=item.original||item.node||'';
   let m=s.match(/\b(left|right)\b/i)||s.match(/(?:^|_)(L|R|left|right)(?:_|$)/i);
   if(!m)continue;
   const name=s.replace(/^(VH_[FM]|Allen)_/,'').replace(/\b(left|right)\b/ig,'').replace(/(^|_)(left|right|R|L)(?=_|$)/ig,'').replace(/_/g,' ').trim().toLowerCase();
   const key=[item.sex,name].join('/');
   if(!names.has(key))names.set(key,[item.sex,name,0,0]);
   names.get(key)[/^l/i.test(m[1])?2:3]++;
 }
 for(const row of names.values())pairs.push([...row,row[2]&&row[3]?'both':'review: no matching side in source names, may be asymmetric']);
 for(const ids of [['ovary_0','ovaryR9_0'],['tube_0','tubeR9_0'],['eye_0','eyeR9_0'],['kidney_0','kidneyR9_0'],['ureterFL9_26','ureterFR9_24'],['knee_0','kneeML9_0'],['kneeFL9_0','kneeFR9_0'],['FJ3138','FJ3142'],['FJ3129','FJ3130']])for(const id of ids)if(!seen.has(id))problems.push('required pair '+id);
 for(const sex of ['m','f'])for(const side of ['right','left'])if(data.groups[side+sex+'9']?.ids.length!==10)problems.push('lung '+side+sex);
 // Actually send every mesh to WebGL in bounded batches. This is not a test of clinical visibility.
 if(!process.argv.includes('--quick')){
   const verified=await p.evaluate(async()=>{
     if(!gl)throw Error('WebGL unavailable');
     enter8(false);const loaded=[];
     for(let offset=0;offset<universe4.length;offset+=40){
       const batch=universe4.slice(offset,offset+40);
       for(let i=0;i<batch.length;i+=4)await Promise.all(batch.slice(i,i+4).map(e=>loadMesh(e.id)));
       visible=batch;fit();gl.finish();if(gl.getError()!==0)throw Error('WebGL at '+offset);
       for(const e of batch)if(geo.has(e.id))loaded.push(e.id);
       visible=[];free8();
     }
     return loaded;
   });
   verified.forEach(id=>checked.add(id));if(checked.size!==seen.size)problems.push('incomplete render');
 }
 const rows=[['system','TA2 terms','distinct scene meshes','WebGL submitted','BP male','HRA male','HRA female','VHF female separate','4 labels','exam meshes','clinical points','unmatched TA2 labels']];
 const matched=new Set(data.items.map(i=>i.term).filter(Boolean));
 for(const sys of [...new Set([...categories.slice(0,-1).map(a=>a[1]),...Object.keys(data.systems)])]){
   const keys=data.systems[sys]||[];
   const ids=[...new Set(keys.flatMap(k=>data.groups[k]?.ids||[]))].map(i=>byId.get(i)).filter(Boolean);
   const ref=terms.filter(t=>classify(+t[0])===sys);
   rows.push([sys,ref.length||'—',ids.length,checked.size?ids.filter(i=>checked.has(i.id)).length:'—',...['bp','m','f','vhf'].map(s=>ids.filter(e=>e.sex===s).length),ids.filter(e=>e.ru&&e.ro&&e.en&&e.la).length,ids.filter(e=>e.exam).length,0,ref.length?ref.filter(t=>!matched.has(+t[0])).length:'—']);
 }
 const overview={models:seen.size,scenes:Object.keys(data.groups).length,rendered:checked.size,reference:terms.length,localizationQueue:queue.length-1,exam:data.items.filter(e=>e.exam).length,pairs:pairs.length-1,paired:pairs.filter(x=>x.at(-1)==='both').length,body:Object.fromEntries(Object.entries(data.pools).map(([k,v])=>[k,new Set(Object.values(v).flat()).size])),problems};
 const incoming15=data.items.filter(e=>e.remote);
 if(incoming15.length!==45||incoming15.some(e=>!e.ru||!e.ro||!e.la||!e.en||!layers.has(e.id)||!e.system||e.exam))problems.push('HRA 15 integration');
 const previousQueue=queue.slice(1).filter(row=>!/(11|12|15)$/.test(row[3]));
 const incoming=data.items.filter(e=>e.group?.endsWith('11'));
 if(incoming.length!==10||incoming.some(e=>!e.en||!e.ru||!e.ro||!e.la&&e.exam))problems.push('V11 labels or eligibility');
 const added=data.items.filter(e=>e.group?.endsWith('12'));
 if(added.length!==30||added.some(e=>!e.en||!layers.has(e.id)||e.exam))problems.push('new organ coverage');
 if(overview.exam<1585||previousQueue.length>2039||previousQueue.filter(row=>!String(row[3]).endsWith('10')).length>2011||overview.paired<964)problems.push('exam, language or pairing regression');
 const vhf=data.items.filter(e=>e.sex==='vhf');
 if(vhf.length!==76||vhf.some(e=>layers.has(e.id)||!e.exam))problems.push('VHF incomplete or mixed with overview');
 if(overview.body.bp<2217||overview.body.m<550||overview.body.f<865)problems.push('missing overview meshes');
 console.log(JSON.stringify(overview));
 if(!process.argv.includes('--quick')){
  const write=(f,arr)=>save(f.replace('V12-','V15-')+'.tsv',arr.map(textRow).join('\n')+'\n');
  const common=new Map();
  for(const e of data.items){
    const canonical=String(e.ontology||'').toUpperCase().replace(/^FMA:?/,'FMA:');
    const key=/^(UBERON|FMA):[0-9]+$/.test(canonical)?canonical:'unmapped/'+e.id;
    if(!common.has(key))common.set(key,{bp:[],m:[],f:[],vhf:[],other:[]});
    common.get(key)[e.sex].push(e);
  }
  const bodyRows=[['concept','BP male','HRA male','HRA female','VHF separate','coverage','exam candidate ids','search ids','overview ids']];
  for(const [key,set] of common){
    const all=Object.values(set).flat(),male=set.bp.length+set.m.length,female=set.f.length+set.vhf.length;
    const list=arr=>arr.map(e=>e.id).join(',');
    bodyRows.push([key,list(set.bp),list(set.m),list(set.f),list(set.vhf),key.startsWith('unmapped/')?'unmapped':male&&female?'both':'review sex, source or registration',list(all.filter(e=>e.exam)),list(all.filter(e=>e.search)),list(all.filter(e=>layers.has(e.id)))]);
  }
  write('V15-concepts',bodyRows);
  write('V12-systems',rows);write('V12-translations',queue);write('V12-pairs',pairs);
  write('V12-gaps',[['id','issue'],...issues]);
  const links=new Map();
  for(const e of data.items)if(e.term){
    if(!links.has(+e.term))links.set(+e.term,[]);
    links.get(+e.term).push(e.id);
  }
  write('V12-reference',[['TA2 ID','section','matching mesh IDs','mapping status'],...terms.map(([id])=>{
    const ids=links.get(+id)||[];
    return [id,classify(+id),ids.join(','),ids.length?'candidate':'unresolved'];
  })]);
  write('V12-coverage',[['id','source','body layers','webgl','exam','pointer','anatomical points','label status'],...data.items.map(e=>[e.id,e.sex,layers.get(e.id)?.join(',')||'-',checked.has(e.id),e.exam,'surface only',0,e.review])]);
  save('V15-summary.json',JSON.stringify(overview,null,2)+'\n');
 }
 if(seen.size<3634||overview.scenes<140||problems.length)process.exitCode=1;
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
