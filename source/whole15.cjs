'use strict';
// End-to-end visibility and loading in each native frame. Requires the upstream files.
const {chromium}=require('playwright-core');
const {pathToFileURL}=require('node:url');
const {resolve}=require('node:path');
const assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader','--enable-precise-memory-info']});
 try{
   for(const frame of ['f','h','m']){
     const p=await b.newPage({isMobile:true,hasTouch:true,viewport:{width:390,height:844}});
     const errors=[];
     p.on('pageerror',e=>{console.error(e.message);errors.push(e.message)});
     p.on('requestfailed',r=>console.warn(r.url(),r.failure()));
     await p.goto(pathToFileURL(resolve('index.html')).href);
     await p.selectOption('#bodySelect13',frame==='f'?'f':'m');
     await p.click('#startStudy8');await p.click('#nav13 button:last-child');
     const stats=await p.evaluate(async frame=>{
       const check=(ok,msg)=>{if(!ok)throw Error(frame+' '+msg)};
       reset11();useSex8(frame);state4.mode='overview';state4.key='archive';state4.id=null;
       const ids=[...native11.get(frame).keys()];
       const time=performance.now();
       await apply11(ids,true);gl.finish();
       const result={frame,total:ids.length,loaded:visible.filter(e=>geo.has(e.id)).length,ms:Math.round(performance.now()-time),bufferBytes:visible.reduce((total,e)=>total+(geo.get(e.id)?.bytes4||0),0)};
       check(!gl.isContextLost()&&!gl.getError(),'context');
       const missing=ids.filter(id=>!geo.has(id));
       check(!missing.length&&result.loaded===ids.length,'missing '+missing.length+' '+missing.slice(0,6).join(','));
       const snap=snapshot8();
       for(const mode of ['ax6','cor6','sag6','oblique11']){
         direction6.value=mode;offset6.value=47;slice6();
         check(clipPlane6.every(Number.isFinite)&&Math.abs(Math.hypot(...clipPlane6.slice(0,3))-1)<1e-6,'plane '+mode);
       }
       resetClip6();
       const expand=k=>{
         const block=layersBox5.querySelector('.row11 input[value="'+k+'"]')?.closest('.row11')?.nextElementSibling;
         check(block?.matches('.children13'),'children '+k);
         block.parentNode.open=true;block.open=true;block.dispatchEvent(new Event('toggle'));return block;
       };
       if(frame!=='m'){
         const lang=frame==='f'?'f':'m',right=detailGroups['right'+lang+'9'].ids,left=detailGroups['left'+lang+'9'].ids;
         const group=expand('resp6').querySelector('input[type=checkbox]');
         check(group?.checked,'right lung');group.click();
         check(!visible.some(e=>right.includes(e.id))&&left.every(id=>visible.some(e=>e.id===id)),'lung separation');
         check(layersBox5.querySelector('.row11 input[value=resp6]').indeterminate,'partial lung');
       }else{
         const list=expand('muscular');
         const control=[...list.querySelectorAll('input[type=checkbox]')].at(-1);
         control.click();check(visible.length===ids.length-1,'individual muscle');
       }
       for(let i=0;i<30&&pending.size;i++)await new Promise(r=>setTimeout(r,120));
       await apply11([]);check(!visible.length,'clear');
       await restore8(snap);check(visible.length===ids.length,'restore');
       check(document.documentElement.scrollWidth<=innerWidth,'overflow');
       return result;
     },frame);
     console.log('WHOLE15 '+JSON.stringify(stats));
     assert.deepEqual(errors,[]);await p.close();
   }
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
