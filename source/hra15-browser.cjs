'use strict';
// Requires network. Checks original GLBs through the same WebGL path as the app.
const {chromium}=require('playwright-core');
const assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
const {resolve}=require('node:path');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
   const p=await browser.newPage({viewport:{width:390,height:844}}),errors=[];
   p.on('pageerror',e=>{errors.push(e.message);console.error(e.stack)});
   p.on('requestfailed',r=>console.warn(r.url(),r.failure()));
   p.on('console',msg=>{if(msg.type()==='error')console.warn(msg.text())});
   await p.goto(pathToFileURL(resolve('index.html')).href);
   await p.evaluate(()=>{enter8(false);reset11()});
   for(const frame of ['f','h']){
     console.log('HRA browser',await p.evaluate(async frame=>{
       const started=performance.now();
       window.body10=frame==='f'?'f':'m';
       useSex8(frame);
       state4.mode='overview';state4.key='archive';state4.id=null;
       const keys=frame==='f'?['oralF15','epiploicF15']:['oralM15','epiploicM15'];
       const ids=keys.flatMap(key=>detailGroups[key].ids);
       if(ids.length!==(frame==='f'?22:23))throw Error('HRA node count');
       for(const id of ids){
          const e=model4(id);
          if(!native11.get(frame).has(id)||native11.get(frame==='f'?'h':'f').has(id)||dEligible(e))throw Error('Registry '+id);
          if(!byMesh10.get(id)||![e.ru,e.ro,e.en,e.la].every(Boolean))throw Error('Catalog '+id);
       }
       await apply11(ids,true);
       let gpu=0;
       for(const id of ids){
         const e=model4(id),g=geo.get(id);
         if(!g){await officialMesh9(e);throw Error('Missing GPU mesh '+id)}
         if(!visible.some(o=>o.id===id))throw Error('Visibility '+id);
         gpu+=g.bytes4;
         if([g.lo,g.hi].some((a,i)=>a.some((v,k)=>!Number.isFinite(v)||Math.abs(v-e.bounds[i][k])>.02)))throw Error('Bounds '+id);
       }
       if(gl.isContextLost())throw Error('WebGL context');
       const result={frame,meshes:ids.length,gpu,ms:Math.round(performance.now()-started)};
       free8();files9.clear();return result;
     },frame));
   }
   assert.deepEqual(errors,[]);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
