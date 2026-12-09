from pathlib import Path
import json,re,subprocess,time,tempfile
root=Path(__file__).resolve().parent
report={}
for version in [3,4]:
    folder=root/'release-check'
    source=folder/f'index-v{version}.html'
    script="""
    (async()=>{try{
      while(!visible.length||!visible.every(e=>geo.has(e.id)))await new Promise(r=>setTimeout(r,20));
      const initial=performance.now();const open=async k=>{if(VERSION===3){dOpen(k);await dRender(true)}else await scene4(k)};
      const start=performance.now();await open('heart');gl.finish();const heart=performance.now()-start;
      await open('femur');const frames=[],render=[];let last;
      for(let i=0;i<35;i++){const now=await new Promise(r=>requestAnimationFrame(r));if(i>2)frames.push(now-last);last=now;
        const a=performance.now();yaw+=.016;draw();gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(4));if(i>2)render.push(performance.now()-a)}
      render.sort((a,b)=>a-b);frames.sort((a,b)=>a-b);
      console.log('ATLAS_BENCH '+[initial,heart,1000*frames.length/frames.reduce((a,b)=>a+b,0),frames[30],render[16]].map(x=>x.toFixed(1)).join(',')+' END');
    }catch(e){console.error('ATLAS_ERROR '+e)}})()
    """.replace('VERSION',str(version))
    test=folder/f'time4-{version}.html';test.write_text(source.read_text(encoding='utf8').replace('</script></html>',script+'</script></html>'),encoding='utf8')
    with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as tmp:
        log=Path(tmp)/'bench.log'
        args=[r'C:\Program Files\Google\Chrome\Application\chrome.exe','--headless','--no-sandbox','--disable-breakpad','--disable-background-networking','--disable-renderer-backgrounding','--disable-background-timer-throttling','--enable-unsafe-swiftshader','--use-angle=swiftshader','--enable-logging','--log-file='+str(log),'--user-data-dir='+tmp,'--window-size=1280,800',test.as_uri()]
        proc=subprocess.Popen(args,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
        try:
            for _ in range(180):
                time.sleep(.35)
                s=log.read_text(encoding='utf8',errors='replace') if log.exists() else ''
                m=re.search(r'ATLAS_BENCH ([\d.,]+) END',s)
                if m:break
            assert m,'benchmark timed out'
            report[version]=list(map(float,m[1].split(',')));print(version,report[version],flush=True)
        finally:proc.terminate();proc.wait(timeout=15)
(root/'v4-bench.json').write_text(json.dumps(report))
