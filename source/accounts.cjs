// Integration test. Starts an isolated local instance in a temporary directory.
// Run from the repo with Python dependencies and Playwright installed.
const {chromium}=require('playwright'),path=require('path'),fs=require('fs'),os=require('os');
const {spawn,execFileSync}=require('child_process'),assert=require('node:assert/strict'),crypto=require('crypto');
const root=path.resolve(__dirname,'..'),temp=fs.mkdtempSync(path.join(os.tmpdir(),'fantomy-'));
const env={...process.env,FANTOMY_LOCAL:'1',FANTOMY_TEST_ROOT:temp,FANTOMY_ORIGIN:'http://127.0.0.1:8124',DJANGO_SECRET_KEY:crypto.randomBytes(48).toString('hex')};
const url=env.FANTOMY_ORIGIN+'/',cmd=['server/manage.py'];
const opts={cwd:root,env,stdio:'ignore'};
const wait=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{
 let server,b;
 try{
   execFileSync('python',[...cmd,'migrate','--noinput'],opts);
   server=spawn('python',[...cmd,'runserver','127.0.0.1:8124','--noreload'],opts);
   for(let i=0;i<60;i++){if(await fetch(url+'healthz').then(r=>r.ok).catch(()=>false))break;await wait(120)}
   b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']});
   const errors=[];
   async function page(){
     const p=await b.newPage({viewport:{width:360,height:800},isMobile:true,hasTouch:true});
     p.setDefaultTimeout(20000);p.on('pageerror',e=>{errors.push(e.message);console.log(e.message)});
     p.on('dialog',d=>d.accept());await p.goto(url);await p.waitForFunction(()=>server10);await p.evaluate(()=>navigator.serviceWorker.ready.then(()=>true));return p;
   }
   const p=await page();
   const email=crypto.randomUUID()+'@example.test',password=crypto.randomUUID()+'!a';
   await p.evaluate(async()=>{enter8(true);await scene4('wristR');await begin9([visible[0]],'typed9','one9');
     answer4(null,name4(state4.quiz.order[0]));finish4();home8();settings10('account10','register')});
   await p.fill('[name=email10]',email);await p.fill('[name=nick]','Test');
   await p.fill('[name=password10]',password);await p.click('#page10>button:last-child');
   await p.waitForFunction(()=>output10.textContent===tr('mail10'));
   const mail=path.join(temp,'mail'),msg=fs.readFileSync(path.join(mail,fs.readdirSync(mail)[0]),'utf8');
   const token=msg.match(/#verify=([^\s]+)/)[1];await p.goto(url+'#verify='+token);await p.reload();
   await p.fill('[name=password10]',password);await p.click('#page10>button:last-child');
   await p.waitForFunction(()=>output10.textContent===tr('loginNow10'));
   async function login(t){
     await t.evaluate(()=>settings10('account10','login'));
     await t.fill('[name=email10]',email);await t.fill('[name=password10]',password);
     await t.click('#page10>button:last-child');await t.waitForFunction(()=>typeof account10!=='undefined'&&!!account10&&status10==='online10');
   }
   await login(p);assert.equal(await p.evaluate(()=>history5.length),1);
   const phone=await page();await login(phone);
   assert.equal(await phone.evaluate(()=>history5.length),1);
   console.log('Verified email, browser login, guest transfer, second device');
   await phone.evaluate(()=>navigator.serviceWorker.ready.then(()=>true));if(!await phone.evaluate(()=>!!navigator.serviceWorker.controller))await phone.reload();await phone.waitForFunction(()=>!!navigator.serviceWorker.controller);await phone.evaluate(async()=>{await navigator.serviceWorker.ready;enter8(false);await scene4('wristR')});
   await phone.context().setOffline(true);
   await phone.reload();await phone.waitForFunction(()=>typeof window.body10==='string');
   const loaded=await phone.evaluate(async()=>{
     enter8(false);await scene4('wristR');save4('theme10','light');
     return visible.length===8&&visible.every(e=>geo.has(e.id));
   });
   if(!loaded)console.log(await phone.evaluate(async()=>[visible.length,geo.size,(await (await caches.open('fantomy-local-models')).keys()).length,$('msg4').textContent]));assert.ok(loaded,'offline cached wrist');
   await phone.context().setOffline(false);

   await phone.waitForFunction(()=>status10==='online10'&&!Object.keys(outbox10).length);
   await p.evaluate(()=>synchronize10());
   assert.equal(await p.evaluate(()=>read4('theme10','')),'light');
   console.log('Offline shell, cached mesh, persisted update, cross-device sync');
   await p.evaluate(password=>api10('delete',{password}),password);
   await phone.evaluate(()=>synchronize10());assert.equal(await phone.evaluate(()=>status10),'expired');
   assert.deepEqual(errors,[]);console.log('Account deletion invalidated the other session');
 }finally{
   await b?.close();if(server)server.kill();fs.rmSync(temp,{recursive:true,force:true});
 }
})().catch(e=>{console.error(e);process.exitCode=1});
