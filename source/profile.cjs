// Run on a disposable browser profile. MODELS points at a directory of verified raw files.
const {chromium}=require('playwright'),fs=require('node:fs'),path=require('node:path');
(async()=>{
 const b=await chromium.launch({headless:true,...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{channel:'chrome'}),args:['--enable-unsafe-swiftshader','--use-angle=swiftshader','--enable-precise-memory-info']});
 try{
 const p=await b.newPage({isMobile:true,hasTouch:true,viewport:{width:390,height:844},deviceScaleFactor:1.5});
 p.on('pageerror',e=>console.error(e.message));
 let bytes=0;const cdp=await p.context().newCDPSession(p);await cdp.send('Network.enable');cdp.on('Network.loadingFinished',e=>bytes+=Math.max(0,e.encodedDataLength));
 if(process.env.MODELS)await p.route('https://raw.githubusercontent.com/**',async route=>{
 const f=path.basename(new URL(route.request().url()).pathname);
 await route.fulfill({path:path.join(process.env.MODELS,f),contentType:'application/octet-stream',headers:{'access-control-allow-origin':'*'}});
 });
 await p.goto(require('node:url').pathToFileURL(path.resolve(__dirname,'../index.html')).href);
 const result=await p.evaluate(async()=>{
 const report={start:Math.round(performance.now()),frames:[],switches:[]};
 let calls=0;
 for(const fn of ['drawArrays','drawElements']){let old=gl[fn].bind(gl);gl[fn]=(...args)=>{calls++;return old(...args)}}
 const frame=()=>new Promise(r=>requestAnimationFrame(r));
 const measure=async(key,n=10)=>{
   gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(4));await frame();let t=performance.now(),dt=[];
   for(let i=0;i<n;i++){
     calls=0;yaw+=.025;draw();gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(4));await frame();
     const now=performance.now();dt.push(now-t);t=now;
   }
   const ms=dt.reduce((a,b)=>a+b)/n;
   const g=[...geo.values()].reduce((a,b)=>a+b.bytes4,0);
   const frameCalls=calls;let start=performance.now();const rect=canvas.getBoundingClientRect();hit(rect.x+rect.width/2,rect.y+rect.height/2);gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(4));
   report.frames.push({key,fps:+(1000/ms).toFixed(2),ms:+ms.toFixed(2),calls:frameCalls,heap:performance.memory?.usedJSHeapSize,geometry:g,hitMs:Math.round(performance.now()-start),shown:visible.length});
 };
 let start=performance.now();enter8(false);await frame();report.menuMs=Math.round(performance.now()-start);
 start=performance.now();await scene4('bothm9');gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(4));report.first=Math.round(performance.now()-start);
 await measure('lungs',18);
 for(const sex of ['m','f','m','f']){
  const start=performance.now();selector8.value=sex;await selector8.onchange();gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(4));
  if(!visible.length||!visible.every(e=>geo.has(e.id)))throw Error('Incomplete '+sex);
  report.switches.push([sex,Math.round(performance.now()-start),visible.length]);await measure(sex,5);
 }
 calls=0;await new Promise(r=>setTimeout(r,1500));report.idle=calls;
 return report;
 });result.bytes=bytes;console.log(JSON.stringify(result,null,2));
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
