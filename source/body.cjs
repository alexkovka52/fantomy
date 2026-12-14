'use strict';
const {chromium}=require('playwright');
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']});
 try{
 const p=await browser.newPage({viewport:{width:360,height:800},isMobile:true,hasTouch:true});
 p.on('console',m=>{if(m.text().startsWith('Body test'))console.log(m.text())});
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.goto(require('node:url').pathToFileURL(path.join(root,'index.html')).href);
 await p.click('#startStudy8');
 const stats=await p.evaluate(async()=>{
   const check=(v,msg)=>{if(!v)throw Error(msg)};
   const rows=[],counts={};
   for(const [frame,items] of native11){
     const systems=new Set([...Object.keys(taxonomy6).filter(k=>k!=='multi'),'lymphoid11','extra11']);
     counts[frame]=items.size;
     for(const sys of systems){
       const group=[...items.keys()].filter(id=>system11.get(id)===sys).map(model4);
       const unique=items=>new Set(items.map(e=>byMesh10.get(e.id).key)).size;
       rows.push([frame,sys,group.length,unique(group),unique(group.filter(dEligible)),group.filter(e=>e.ru&&e.en&&e.ro&&e.la).length,group.filter(e=>byMesh10.get(e.id).terms.size).length]);
     }
     for(const [id] of items){
       check(systems.has(system11.get(id)),id+' unknown system '+system11.get(id));
       check(forBody10(model4(id))===(frame==='f'?'f':'m'),id+' cross body');
     }
   }
   check(entries.every(e=>native11.get('m').has(e.id)),'BP missing');
   for(const id of ['ovary_0','ovaryR9_0','tube_0','tubeR9_0','kidney_0','kidneyR9_0'])check(native11.get('f').has(id),id);
   for(const sex of ['f','m'])for(const side of ['right','left']){
     const ids=detailGroups[side+sex+'9'].ids;
     check(ids.length===10&&ids.every(id=>native11.get(sex==='f'?'f':'h').has(id)),side+sex);
   }
   for(const frame of ['f','h','m']){
     console.log('Body test',frame);
     window.body10=frame==='f'?'f':'m';state4.mode='overview';layers5.clear();useSex8(frame);
     await openBody5();
     const choose=async key=>{const s=$('presets11');check(s,'menu');s.value=key;await s.onchange()};
     check(!visible.some(e=>system11.get(e.id)==='reprod6'),'default '+frame);
     console.log('Body test all',frame);await choose('all10');
     check(visible.length===counts[frame]&&visible.every(e=>geo.has(e.id)),'all '+frame+' '+visible.length+' / '+counts[frame]);
     check(gl.getError()===0,'gl '+frame);
     check(!sectionButton6.disabled,'cut disabled');
     for(const mode of ['ax6','cor6','sag6','oblique11']){
       direction6.value=mode;offset6.value=47;slice6();
       check(clipPlane6.every(Number.isFinite)&&Math.abs(Math.hypot(...clipPlane6.slice(0,3))-1)<1e-6,'plane '+mode);
     }
     resetClip6();
     console.log('Body test restore',frame);
     const entry=visible[0],snap=snapshot8();
     hidden4.add(entry.id);await apply11(subset11());
     check(!visible.some(e=>e.id===entry.id),'hide');
     await choose('clear9');check(!visible.length,'clear');
     await restore8(snap);check(visible.length===counts[frame],'restore '+frame);
     const first=layersBox5.querySelector('.row11 input');
     const k=first.value;first.checked=false;await first.onchange();
     check(!visible.some(e=>system11.get(e.id)===k),'remove '+k);
     setMode5(true);scope9.value='preview11';
     const eligible=candidates9();
     check(eligible.length&&eligible.every(e=>visible.some(v=>v.id===e.id)),'exam scope');
     setMode5(false);
     await choose('clear9');
   }
   console.log('Body test context');
   search10.value='Femur';list4();
   const link=document.querySelector('.result11 button:last-child');
   check(link,'context result');await link.onclick();
   check(state4.mode==='body'&&state4.id&&geo.has(state4.id),'context');
   await bottom6.onclick();check(state4.mode==='solo'&&visible.length===1,'return');
   return {counts,rows};
 });
 console.log(stats.counts);assert.deepEqual(errors,[]);
 if(process.argv.includes('--report'))fs.writeFileSync(path.join(root,'audit/V11-body.tsv'),[['frame','system','meshes','catalog keys','exam keys','all four labels','indexed meshes'],...stats.rows].map(r=>r.join('\t')).join('\n')+'\n');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
