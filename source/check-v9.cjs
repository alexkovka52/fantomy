// Node, Playwright and Chrome. Source mode needs network access on first load.
const {chromium}=require('playwright');
const assert=require('node:assert/strict'),path=require('node:path'),fs=require('node:fs');
const root=path.resolve(__dirname,'..'),url=require('node:url').pathToFileURL(path.join(root,'index.html')).href;
const stats={engine:'Chrome / SwiftShader',sizes:[],timings:{},errors:[]};
(async()=>{
 const b=await chromium.launch({headless:true,...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{channel:process.env.BROWSER_CHANNEL||'chrome'}),args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']});
 try{
 const watch=p=>{p.on('pageerror',e=>{stats.errors.push(e.message);console.error(e.stack)});p.on('requestfailed',r=>stats.errors.push(r.url()))};
 const p=await b.newPage({viewport:{width:1280,height:800}});watch(p);
 await p.goto(url);
 assert.ok(await p.evaluate(()=>!!gl&&resting8&&geo.size===0&&visible.length===0&&document.title==='Fantomy'&&!performance.getEntriesByType('resource').some(r=>r.name.includes('/models/'))));
 stats.timings.homeMs=await p.evaluate(()=>Math.round(performance.now()));
 await p.keyboard.press('Tab');assert.equal(await p.evaluate(()=>document.activeElement.id),'full4');
 await p.hover('#startStudy8');await p.waitForTimeout(250);
 assert.ok(await p.evaluate(()=>getComputedStyle($('startStudy8')).backgroundColor!==getComputedStyle($('startQuiz8')).backgroundColor));
 await p.mouse.down();await p.waitForTimeout(150);assert.ok(await p.evaluate(()=>Number(getComputedStyle($('startStudy8')).scale)<1));
 await p.mouse.up();await p.waitForSelector('#left4');
 const result=await p.evaluate(async()=>{
   const check=(cond,s)=>{if(!cond)throw Error(s)};
   const timing={},load=async k=>{
     const t=performance.now();await scene4(k);gl.finish();
     check(visible.length>0&&visible.every(e=>geo.has(e.id))&&gl.getError()===0,k);
     timing[k]={ms:Math.round(performance.now()-t),loaded:visible.length};
   };
   check(!visible.length,'no default');
   for(const k of ['pelvisF8','ovaries9','tubes9','bothm9','bothf9','rightm9','leftm9','rightf9','leftf9','thoraxf9','thoraxm9','airwaym9','airwayf9','urinaryF9','heartF9','hipF9','kneeFL9','kneeFR9','kneeML9','eyes9','brainF9','breastFL9','breastFR9','vesselsF9','vesselsM9','wristR'])await load(k);
   for(const key of Object.keys(detailGroups).filter(k=>k.startsWith('vhf_'))){
     await load(key);
     check(visible.every(e=>e.detached&&e.g===key&&dEligible(e)),key+' isolated');
     pick4(visible[0]);await render4(false);
     check(bottom6.disabled&&$('info4').textContent.includes(tr('isolated10')),'no overlay '+key);
   }
   await load('wristR');
   const point=(pointerId,clientX,clientY,button=0)=>({pointerId,clientX,clientY,button});
   const old=cam8();canvas.onpointerdown(point(1,12,34,2));canvas.onpointermove(point(1,70,102,2));canvas.onpointerup(point(1,70,102,2));cancelAnimationFrame(inertia8);
   check(!state4.id&&origin.some((x,i)=>x!==old.origin[i]),'pan');
   canvas.onpointerdown(point(1,30,50));canvas.onpointerdown(point(2,60,50));canvas.onpointermove(point(2,100,50));canvas.onpointerup(point(1,30,50));canvas.onpointerup(point(2,100,50));
   check(viewScale>old.viewScale&&!state4.id,'pinch');
   pick4(model4('FJ3383'));await render4(false);remember8();home8();check(!geo.size&&!$('resume8').hidden,'save');
   await restore8(json8('atlas8-last'));check(state4.id==='FJ3383','restore');
   await load('pelvisF8');pick4(model4('ovaryR9_0'));await render4(false);await bottom6.onclick();
   check(state4.mode==='body'&&visible.every(e=>femaleIds8.has(e.id)),'female context');await bottom6.onclick();
   check(state4.key==='pelvisF8'&&state4.id==='ovaryR9_0','return');sectionButton6.click();await render4();direction6.value='sag6';slice6();check(window.clipPlane6[0]===1,'slice');
   const id=geo.get('ovaryR9_0').buffer;
   for(const code of languages4){$('locale4').value=code;$('locale4').onchange({target:$('locale4')});check(geo.get('ovaryR9_0').buffer===id&&document.documentElement.lang===code&&$('info4').querySelector('h2').textContent===model4('ovaryR9_0')[code],'locale '+code)}
   $('locale4').value='ru';$('locale4').onchange({target:$('locale4')});
   for(const frame of ['m','f']){
     const t=performance.now();selector8.value=frame;await selector8.onchange();gl.finish();
     check(visible.length&&visible.every(e=>geo.has(e.id)&&forBody10(e)===frame),'defaults '+frame);
     check(visible.some(e=>e.g===(frame==='m'?'prostateM12':'ovaryR9')),'internal organs '+frame);
     check(visible.filter(e=>/bronchopulmonary/.test(e.node)).length===20,'lung count '+frame);
     timing[frame]={ms:Math.round(performance.now()-t),loaded:visible.length};
     reset11();
     for(const layer of ['repro8','vessel','nerve','bone','resp6']){
       const start=performance.now();layers5.clear();layers5.add(layer);await render4();gl.finish();
       check(visible.length===pool5[layer].size&&visible.every(e=>geo.has(e.id)),frame+layer);
       timing[frame+layer]={ms:Math.round(performance.now()-start),loaded:visible.length};
     }
   }
   home8();enter8(true);await load('ovaries9');
   scope9.value='total9';
   const total=candidates9(),eligible=universe4.filter(e=>dEligible(e)&&allowed10(e));
   check(total.length===eligible.length&&new Set(total.map(x=>x.id)).size===eligible.length,'whole atlas '+total.length+'/'+eligible.length);
   sys5.value='muscular';scope9.value='system9';
   check(candidates9().filter(x=>x.detached).length===76,'female muscle system');
   sys5.value='reprod6';scope9.value='scope9';
   for(const kind of ['typed9','choice9','locate9']){
     format9.value=kind;scope9.value='scope9';await $('exam4').onclick();
     check(state4.quiz.order.length===2&&state4.quiz.ready,'start '+kind);
     const first=state4.quiz.order[0];
     if(kind==='choice9')Array.from(question9.querySelectorAll('button')).find(x=>x.textContent===name4(first)).click();
     else if(kind==='typed9'){question9.querySelector('input').value=first.la;question9.querySelector('button').click()}
     else pick4(first);
     check(state4.quiz.score===1,'answer '+kind);await next4.onclick();home8();await resQuiz8.onclick();
     check(state4.quiz.n===1&&state4.quiz.score===1,'resume '+kind);
     answer4(null);await next4.onclick();check(!state4.quiz&&history5.at(-1).attempts[1].skipped,'skip');
   }
   await load('vhf_hip_left');await $('exam4').onclick();check(state4.quiz.order.length===13,'female hip');finish4();
   await load('wristR');await $('exam4').onclick();check(state4.quiz.order.length===8,'wrist');finish4();
   await toggleFull6(true);leave6.click();check(!app6.classList.contains('max4'),'full');
   home8();return timing;
 });
 Object.assign(stats.timings,result);console.log(JSON.stringify(result));
 const phone=await b.newPage({isMobile:true,hasTouch:true,deviceScaleFactor:1});watch(phone);
 for(const [w,h] of [[320,568],[360,800],[390,844],[412,915],[430,932],[768,1024]])for(const [width,height] of [[w,h],[h,w]]){
   await phone.setViewportSize({width,height});await phone.goto(url);await phone.evaluate(()=>localStorage.clear());
   await phone.evaluate(()=>Promise.all(document.getAnimations().filter(a=>a.effect.getTiming().iterations!==Infinity).map(a=>a.finished.catch(()=>{}))));
   const ok=await phone.evaluate(()=>{
     const r=document.documentElement,buttons=[$('startStudy8'),$('startQuiz8')];
     return r.scrollHeight<=innerHeight+1&&r.scrollWidth<=innerWidth+1&&buttons.every(b=>{const x=b.getBoundingClientRect();return x.left>=0&&x.right<=innerWidth+1&&x.bottom<=innerHeight&&x.top>0&&b.offsetHeight>=44&&x.height>=44-0.001&&!b.matches(':focus,:active')})&&getComputedStyle(buttons[0]).backgroundColor===getComputedStyle(buttons[1]).backgroundColor;
   });if(!ok)console.log(await phone.evaluate(()=>[$('landing8').innerText,...[$('startStudy8'),$('startQuiz8')].map(b=>[b.getBoundingClientRect().toJSON(),getComputedStyle(b).backgroundColor,b.matches(':focus,:active')]),innerWidth,innerHeight,document.documentElement.scrollHeight]));assert.ok(ok,'start '+width+'x'+height);
   await phone.tap('#startStudy8');await phone.waitForSelector('#left4');await phone.evaluate(async()=>{sys5.value='resp6';sys5.onchange();await render4()});
   await phone.waitForTimeout(250);
   assert.ok(await phone.evaluate(()=>visible.length===20&&visible.every(e=>geo.has(e.id))&&document.documentElement.scrollHeight<=innerHeight+1),'lungs');
   await phone.evaluate(()=>pick4(visible[0]));
   const clear=()=>phone.evaluate(()=>{
     if(!compact9())return true;
     const model=$('model4').getBoundingClientRect(),panel=sheet8.getBoundingClientRect(),tools=$('tools4').getBoundingClientRect();
     return model.width>0&&model.height>0&&(model.bottom<=panel.top+1||model.right<=panel.left+1)&&(!tools.height||model.bottom<=tools.top+1);
   });
   assert.ok(await clear(),'collapsed card '+width+'x'+height);
   await phone.evaluate(()=>handle8.click());
   assert.ok(await clear(),'expanded card '+width+'x'+height);
   assert.ok(await phone.evaluate(()=>(!compact9()||$('left4').hidden)&&!sheet8.hidden&&sheet8.getBoundingClientRect().bottom<=innerHeight+1),'sheet '+width+'x'+height);
   await phone.evaluate(()=>{$('close4').click();gear5.click();$('settings5').close();home8()});
   stats.sizes.push([width,height]);
   if(process.env.SNAPSHOTS&&width===390)await phone.screenshot({path:path.join(root,'..','mobile.png')});
 }
 assert.deepEqual(stats.errors,[]);
 console.log(JSON.stringify(stats));
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
