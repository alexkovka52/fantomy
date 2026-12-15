'use strict';
// Run with playwright-core installed, from the project root. No network or account is required.
const {chromium}=require('playwright-core');
const assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
const {resolve}=require('node:path');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
   const p=await browser.newPage({reducedMotion:'reduce'}),errors=[];
   p.on('pageerror',e=>{errors.push(e.message);console.error(e.stack)});
   await p.goto(pathToFileURL(resolve('index.html')).href);
   await p.evaluate(async()=>{
     await document.querySelector('.mark').decode();
     await Promise.all(['Fantomy','Кости','Știință'].map(async text=>{
       const faces=await document.fonts.load('800 32px Manrope',text);
       if(!faces.length)throw Error('Font not available for '+text);
     }));
     if(state4.id||visible.length||!resting8)throw Error('Scene loaded on launch');
   });
   await p.setViewportSize({width:390,height:844});
   await p.evaluate(()=>document.documentElement.dataset.theme='light');
   console.log('FANTOMY15JPEG '+(await p.screenshot({type:'jpeg',quality:78})).toString('base64'));
   let count=0;
   for(const [w,h] of [[320,568],[360,800],[390,844],[412,915],[430,932],[768,1024],[1366,768],[1920,1080],[2560,1440]]){
     for(const [width,height] of [[w,h],[h,w]]){
       await p.setViewportSize({width,height});
       for(const theme of ['dark','light'])for(const lang of ['ru','ro','en','la']){
         const result=await p.evaluate(([theme,lang])=>{
           document.documentElement.dataset.theme=theme;lang4=lang;locale4();locale8();
           const mark=document.querySelector('.mark'),word=document.querySelector('.word15');
           if(!mark.naturalWidth||!getComputedStyle(word).fontFamily.includes('Manrope'))return 'brand';
           const lum=rgb=>{
             const [r,g,b]=rgb.match(/[0-9.]+/g).slice(0,3).map(v=>v/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);
             return .2126*r+.7152*g+.0722*b;
           };
           const fg=lum(getComputedStyle(word).color);
           let bg;
           for(let node=word;node;node=node.parentElement){
             const color=getComputedStyle(node).backgroundColor;
             if(color!=='rgba(0, 0, 0, 0)'){bg=lum(color);break}
           }
           if(!word.textContent.trim()||bg===undefined||(Math.max(fg,bg)+.05)/(Math.min(fg,bg)+.05)<4.5)return 'brand contrast';
           if(front8.innerText.includes('Рукоятка грудины'))return 'leaked title';
           const elements=[document.documentElement,front8,document.querySelector('.vbar'),...front8.querySelectorAll('button:not([hidden])')];
           const bad=elements.find(e=>e.scrollWidth>e.clientWidth+2);
           if(bad)return bad.id||bad.className||bad.tagName;
           const actions=[...front8.querySelectorAll('.actions15 button:not([hidden])')].map(b=>b.getBoundingClientRect());
           if(actions.length<3||actions.some((a,i)=>i&&actions[i-1].bottom>a.top+1))return 'home actions';
           return '';
         },[theme,lang]);
         assert.equal(result,'',[width,height,theme,lang,result].join(' '));count++;
       }
     }
   }
   console.log('Home layouts',count);
   await p.setViewportSize({width:360,height:800});
   await p.click('#profile14');
   await p.evaluate(()=>{
     if(!dialog10.open||!dialog10.classList.contains('personal14'))throw Error('profile');
     for(const key of personal14){
       settings10(key);
       if(!profileNav14.querySelector('button[aria-pressed=true] svg'))throw Error(key);
       if(dialog10.scrollWidth>dialog10.clientWidth+2)throw Error('Profile width '+key);
     }
     dialog10.close();
   });
   await p.click('#startQuiz8');
   await p.selectOption('#sys13','skeletal');
   await p.click('#optional15 summary');
   assert.ok(await p.locator('#group13').isVisible());
   assert.ok(await p.locator('#answer15').isVisible());
   await p.selectOption('#answer15','ro');
   await p.check('#timer15');
   await p.click('#setup13 .dismiss15');
   await p.click('#startStudy8');
   await p.evaluate(()=>{
     const run=state4.run;
     for(const page of tabs13)tab13(page);
     if(run!==state4.run)throw Error('Navigation reloaded geometry');
   });
   assert.deepEqual(errors,[]);
   console.log('Profile, exam setup and navigation OK');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
