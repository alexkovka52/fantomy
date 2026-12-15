const {chromium}=require('playwright-core'),assert=require('node:assert/strict');
(async()=>{const b=await chromium.launch({channel:process.env.CHROME_CHANNEL||'chrome',args:['--enable-unsafe-swiftshader']});try{
const p=await b.newPage(),errors=[];p.on('pageerror',e=>{console.error(e);errors.push(e.message)});p.setDefaultTimeout(7000);
await p.goto(require('url').pathToFileURL(process.cwd()+'/index.html').href);
assert.equal(await p.evaluate(()=>visible.length),0);
for(const [width,height] of [[360,800],[800,360],[1280,800]]){
 await p.setViewportSize({width,height});await p.click('#startQuiz8');
 assert.equal(await p.locator('#setup13').getByText('Обзор всего тела').count(),0);
 assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
 await p.keyboard.press('Escape');
}
await p.click('#startQuiz8');await p.selectOption('#sys13','skeletal');await p.click('#optional15 summary');await p.selectOption('#group13','wristR');await p.selectOption('#level13','medium13');await p.selectOption('#answer15','ro');await p.check('#timer15');
await p.click('#setup13 .begin15');await p.waitForFunction(()=>state4.quiz?.ready);
console.log(await p.evaluate(()=>[visible.length,geo.size,question9.innerText,$('msg4').getBoundingClientRect().height]));
const point=await p.evaluate(()=>{
 const r=canvas.getBoundingClientRect();draw(true);
 const w=canvas.width,h=canvas.height,out=new Uint8Array(w*h*4);
 gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,out);draw();
 for(let y=5;y<h-5;y+=3)for(let x=5;x<w-5;x+=3){
   const i=(y*w+x)*4;
   if(!visible[out[i]-1]||![i-8,i+8,i+w*8,i-w*8].every(j=>out[j]===out[i]))continue;
   const X=r.left+x*r.width/w,Y=r.bottom-y*r.height/h;
   if(document.elementFromPoint(X,Y)===canvas)return [X,Y];
 }
});
assert.ok(point);await p.mouse.click(...point);
assert.ok(await p.evaluate(()=>state4.quiz.pending));
await p.evaluate(()=>{const q=state4.quiz;pick4(q.order[0]);pick4(visible.find(e=>e.id!==q.order[0].id));if(q.wait)throw Error('auto-grade')});
await p.click('#confirm13');assert.equal(await p.evaluate(()=>state4.quiz.attempts[0].correct),false);
await p.waitForTimeout(400);console.log(await p.evaluate(()=>[question9.innerText,visible.map(tint13).filter(Boolean),next4.id]));
await p.reload();await p.evaluate(()=>resQuiz8.click());await p.waitForFunction(()=>state4.quiz?.ready);
await p.evaluate(()=>{
 const q=state4.quiz;
 if(!q.wait||q.answerLang!=='ro'||!q.timed||!question9.querySelector('time'))throw Error('draft language or timer');
 const a=q.attempts[0];
 if(a.correctAnswer!==q.order[0].ro||a.answerLang!=='ro'||!a.group15)throw Error('answer metadata');
 if(!tint13(q.order[0])||!tint13(model4(a.selected)))throw Error('feedback');
 if(matches15('left femur',{en:'Right femur'},{answerLang:'en'}))throw Error('side mismatch');
 if(!matches15('mandbiula',{la:'Mandibula'},{answerLang:'la'}))throw Error('transposition');
});
await p.evaluate(()=>next4.click());await p.waitForFunction(()=>state4.quiz?.ready);
await p.evaluate(()=>pick4(state4.quiz.order[1]));await p.click('#confirm13');assert.equal(await p.evaluate(()=>state4.quiz.score),1);
await p.evaluate(async()=>{await next4.onclick();answer4(null);finish4()});
console.log(await p.evaluate(()=>[history5.at(-1).score,history5.at(-1).skipped,question9.innerText.slice(0,100)]));
await p.evaluate(async()=>{
 const n=history5.length;
 const last=history5.at(-1);
 const button=[...question9.querySelectorAll('button')].find(b=>b.innerText.includes('→'));
 if(!button)throw Error('review link');button.click();
});
await p.waitForFunction(()=>state4.quiz?.review15&&!question9.hidden);
await p.evaluate(()=>{
 const n=history5.length;storeQuiz8();
 if(json8('atlas8-quiz'))throw Error('unexpected review draft');
 question9.querySelector('button').click();
 if(state4.quiz||n!==history5.length)throw Error('duplicate result');
});
await p.evaluate(()=>home8());await p.click('#startStudy8');await p.click('#nav13 button:last-child');
console.log(await p.evaluate(async()=>{state4.mode='overview';useSex8('m');await apply11(detailGroups.wristR.ids,true);left13.hidden=false;return [left13.innerText.slice(0,250),layersBox5.hidden,document.querySelectorAll('.children13').length]}));
await p.evaluate(()=>{const d=document.querySelector('.children13');d.parentNode.open=true;d.open=true;d.dispatchEvent(new Event('toggle'));const c=[...d.querySelectorAll('input[type=checkbox]')].reverse().find(x=>x.checked);if(!c)throw Error('no checkbox');c.click()});
console.log(await p.evaluate(()=>[visible.length,document.querySelectorAll('input:indeterminate').length]));
assert.equal(await p.evaluate(()=>visible.length),7);
assert.ok(await p.locator('input:indeterminate').count());
await p.evaluate(()=>{const range=document.querySelector('.children13[open] input[type=range]');range.value=47;range.dispatchEvent(new Event('input'));range.dispatchEvent(new Event('change'))});
assert.equal(await p.evaluate(()=>alpha13.get(visible[0].id)),.47);
console.log(await p.evaluate(()=>{
 const totals={};
 for(const [frame,registry] of native11){
   totals[frame]={};
   for(const id of registry.keys()){
     const system=system11.get(id);if(!system)throw Error(id);
     totals[frame][system]=(totals[frame][system]||0)+1;
   }
 }
 for(const [frame,keys] of Object.entries({f:['skin','ovary','ovaryR9','lung','larynxF10','large'],h:['skinM9','lungM9','larynxM10','colonM12']})){
   for(const k of keys)if(!detailGroups[k].ids.every(id=>native11.get(frame).has(id)))throw Error(k);
 }
 return totals;
}));
assert.deepEqual(errors,[]);
}finally{await b.close()}})()