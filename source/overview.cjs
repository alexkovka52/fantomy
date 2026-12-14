// Browser regression test of the public button, not just pool membership.
const {chromium}=require('playwright'),path=require('node:path'),fs=require('node:fs');
const root=path.resolve(__dirname,'..');
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 try{
 const page=await b.newPage({viewport:{width:1100,height:720}});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto(require('node:url').pathToFileURL(path.join(root,'index.html')).href);
 await page.click('#startStudy8');
 const shot=async name=>{
   console.log(name,await page.evaluate(()=>[visible.length,visible.filter(e=>geo.has(e.id)).length]));
   if(process.env.SNAPSHOTS)await page.screenshot({path:path.join(process.env.SNAPSHOTS,name+'.png')});
 };
 const rows=[];
 for(const body of ['m','f']){
   if(body==='f')await page.setViewportSize({width:390,height:844});
   await page.evaluate(async body=>{
     window.body10=body;selector8.value=body;
     layers5.clear();await overviewButton5.onclick();
     const keys=body==='f'?['ovary','ovaryR9','tube','tubeR9','large','lung','larynxF10','omentumF12']:['lungM9','larynxM10','prostateM12','colonM12','omentumM12'];
     const loaded=new Set(visible.filter(e=>geo.has(e.id)).map(e=>e.id));
     for(const key of keys)for(const id of detailGroups[key].ids)if(!loaded.has(id))throw Error('default '+key+' '+id);
     if(visible.some(e=>forBody10(e)!==body))throw Error('mixed sex');
     $('left4').hidden=compact9();
   },body);
   await shot(body+'-overview');
   for(const key of ['lungs12','colon12',...(body==='f'?['ovaries12','pelvis12']:[])]){
     await page.evaluate(async key=>{
       const s=$('presets11');s.value=key;if(!s.value)throw Error('unknown '+key);
       await s.onchange();
       if(!visible.length||!visible.every(e=>geo.has(e.id))||gl.getError())throw Error(key);
       if(key==='ovaries12'&&visible.length!==2)throw Error('ovaries');
     },key);
     await shot(body+'-'+key);
   }
   if(body==='f'){
     await page.evaluate(async()=>{await scene4('limbsF12');if(visible.length!==76||!visible.every(e=>e.detached&&geo.has(e.id)))throw Error('legs')});
     await shot('legs');
     await page.evaluate(async()=>{await overviewButton5.onclick()});
   }
   for(const frame of body==='m'?['h','m']:['f']){
     const results=await page.evaluate(async frame=>{
       if(sex8!==frame)await openOverview12(frame);
       await $('show12').onclick();
       if(visible.length!==native11.get(frame).size||visible.some(e=>!geo.has(e.id)))throw Error('show all '+frame);
       const systems=[...new Set(visible.map(e=>system11.get(e.id)))],out=[];
       for(const k of systems){
         const row=[...layersBox5.querySelectorAll('.row11')].find(r=>r.querySelector('input').value===k);
         await row.querySelector('button').onclick();
         gl.finish();
         if(!visible.length||visible.some(e=>!geo.has(e.id)||system11.get(e.id)!==k)||gl.getError())throw Error(frame+k);
         out.push([frame,k,visible.length]);
       }
       return out;
     },frame);
     rows.push(...results);console.log(frame,results.length);
   }
 }
 if(errors.length)throw Error(errors.join(','));
 if(process.argv.includes('--report'))fs.writeFileSync(path.join(root,'audit/V12-render.tsv'),[['frame','isolated system','meshes loaded'],...rows].map(r=>r.join('\t')).join('\n')+'\n');
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
