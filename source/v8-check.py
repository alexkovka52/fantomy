from pathlib import Path
import subprocess,re,json,time,html,sys
root=Path(__file__).resolve().parent
results={}
for version in [8]:
    directory=root/'release-check'
    source=directory/f'index-v{version}.html'
    test=directory/f'check8-{sys.argv[-1]}.html'
    script="""
(async()=>{try{
const assert=(x,m)=>{if(!x)throw Error(m)};
assert(resting8&&geo.size===0&&!visible.length&&!performance.getEntriesByType('resource').some(r=>r.name.includes('/models/')),'cold start');
const elapsed=performance.now();$('startStudy8').click();assert(!resting8&&!visible.length,'empty catalog');await scene4('wristR');
const point=(id,x,y,more={})=>({pointerId:id,clientX:x,clientY:y,button:0,...more});const c=cam8();
canvas.onpointerdown(point(1,30,40,{button:2}));canvas.onpointermove(point(1,95,125));canvas.onpointerup(point(1,95,125));assert(origin.some((v,i)=>v!==c.origin[i])&&!state4.id,'pan');
canvas.onpointerdown(point(1,20,20));canvas.onpointerdown(point(2,50,20));const oldZ=viewScale;canvas.onpointermove(point(2,90,40));canvas.onpointerup(point(1,20,20));canvas.onpointerup(point(2,90,40));assert(viewScale>oldZ&&!state4.id,'pinch');
pick4(model4('FJ3383'));await render4(false);remember8();const saved=cam8();home8();assert(!geo.size&&!$('resume8').hidden,'home');await restore8(json8('atlas8-last'));assert(state4.id==='FJ3383'&&yaw===saved.yaw&&viewScale===saved.viewScale,'resume');
await openBody5();assert(!visible.some(e=>malePools8.repro8.has(e.id)),'male default');layers5.add('repro8');await render4(false);assert(visible.some(e=>/testis/i.test(e.en||e.original)),'male reproductive layer');layers5.delete('repro8');
selector8.value='f';await selector8.onchange();assert(visible.length>1&&visible.every(e=>!index.has(e.id))&&!visible.some(e=>femalePools8.repro8.has(e.id)),'female configuration');const female=visible.length;
layers5.add('repro8');await render4(false);assert(visible.some(e=>e.g==='uterus'),'female reproductive layer');
home8();$('startQuiz8').click();await scene4('wristR');$('exam4').click();await render4(false);assert(state4.quiz.order.length===8,'quiz');finish4();
await scene4('wristR');pick4(model4('FJ3383'));await render4(false);viewName8.value='Test view';saveView8.click();assert(userViews8.at(-1).name==='Test view','bookmark');await restore8(userViews8.at(-1).state);assert(state4.id==='FJ3383','saved view');
route7.value='system7';route7.onchange();await scene4('uterus');pick4(model4(detailGroups.uterus.ids[0]));await render4();await bottom6.onclick();assert(state4.mode==='body'&&visible.every(e=>!index.has(e.id)),'female context');await bottom6.onclick();assert(state4.key==='uterus','return to female organ');
await scene4('wristR');$('exam4').click();await render4();home8();assert(!resQuiz8.hidden,'resume exam control');await resQuiz8.onclick();assert(state4.quiz.order.length===8,'resumed exam');finish4();
for(const l of languages4){lang4=l;locale4();refresh5();assert(retHome8.textContent===tr('home8'),'language')}
await toggleFull6(true);leave6.click();assert(!app6.classList.contains('max4'),'full');home8();
document.body.dataset.check4=JSON.stringify({coldStartMs:elapsed,initialMeshes:0,femaleDefaultMeshes:female,width:innerWidth,height:innerHeight,pageHeight:document.documentElement.scrollHeight});
}catch(e){document.body.dataset.check4=JSON.stringify({error:String(e),stack:e.stack})}})()
"""
    test.write_text(source.read_text(encoding='utf8').replace('</script></html>',script+'</script></html>'),encoding='utf8')
    args=[r'C:\Program Files\Google\Chrome\Application\chrome.exe','--headless','--no-sandbox','--disable-breakpad','--enable-unsafe-swiftshader','--use-angle=swiftshader','--window-size='+sys.argv[-1],'--user-data-dir='+str(root/f'test8run-{sys.argv[-1]}'),'--disable-background-networking','--virtual-time-budget=320000','--dump-dom',test.as_uri()]
    if '--mobile' in sys.argv:args=[a.replace('1280,800','390,844').replace('test4-4','test4-mobile') for a in args]
    width,height=map(int,sys.argv[-1].split(','))
    wrapper=directory/('viewport8-'+str(width)+'.html')
    wrapper.write_text('<iframe style="border:none;width:'+str(width)+'px;height:'+str(height)+'px" src="'+test.name+'"></iframe><script>addEventListener("message",e=>{if(e.source===document.querySelector("iframe").contentWindow)document.body.dataset.check4=JSON.stringify(e.data)})</script>')
    txt=test.read_text(encoding='utf8').replace('document.body.dataset.check4=JSON.stringify({coldStartMs:', 'parent.postMessage({coldStartMs:').replace('pageHeight:document.documentElement.scrollHeight});','pageHeight:document.documentElement.scrollHeight},"*");').replace('document.body.dataset.check4=JSON.stringify({error:String(e),stack:e.stack})','parent.postMessage({error:String(e),stack:e.stack},"*")');test.write_text(txt,encoding='utf8')
    args[-1]=wrapper.as_uri()
    p=subprocess.run(args,stdout=subprocess.PIPE,stderr=subprocess.DEVNULL,timeout=300)
    tag=re.search(rb'data-check4="([^"]+)"',p.stdout)
    assert tag,'no result '+str(version)
    result=json.loads(html.unescape(tag[1].decode()));print(version,{k:v for k,v in result.items() if k not in ['records','systems','scenesData']},flush=True)
    assert 'error' not in result
    results[str(version)]=dict(result,html_bytes=source.stat().st_size)
(root/('v8-'+str(sys.argv[-1])+'.json')).write_text(json.dumps(results))
