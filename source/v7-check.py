from pathlib import Path
import subprocess,re,json,time,html,sys
root=Path(__file__).resolve().parent
results={}
for version in [7]:
    directory=root/'release-check'
    source=directory/f'index-v{version}.html'
    test=directory/f'check4-{version}.html'
    script="""
(async()=>{try{
 if(!gl)throw Error('WebGL');
 const v=VERSION;
 if(v===7){await scene4('femur')}else{dOpen('femur');await dRender(true)}
 gl.finish();const first=performance.now();
 const ids=visible.map(e=>e.id);if(!ids.every(id=>geo.has(id)))throw Error('geometry');
 const bytes=ids.reduce((a,id)=>{const g=geo.get(id);gl.bindBuffer(gl.ARRAY_BUFFER,g.buffer);return a+gl.getBufferParameter(gl.ARRAY_BUFFER,gl.BUFFER_SIZE)+(g.elements?(gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,g.elements),gl.getBufferParameter(gl.ELEMENT_ARRAY_BUFFER,gl.BUFFER_SIZE)):0)},0);
 const triangles=ids.reduce((a,id)=>a+geo.get(id).count/3,0);
 const report={triangles,bytes,meshes:ids.length,html:document.documentElement.scrollHeight,screen:innerHeight};
 if(v===7){
 gear5.click();if(!$('settings5').open)throw Error('settings');$('nick5').value='Test';$('nick5').oninput({target:$('nick5')});$('settings5').close();
 setMode5(true);sys5.value='muscular';sys5.onchange();if([...$('scene4').options].some(o=>o.value==='heart'))throw Error('filters');sys5.value='';sys5.onchange();
 if(report.html>innerHeight+1)throw Error('Page overflow');
 report.objects=universe4.length;report.fourLanguages=universe4.filter(e=>languages4.every(k=>e[k])).length;report.context=entries.length;report.detailItems=Object.keys(detailItems).length;report.scenes=Object.keys(title4).length;report.scenesWithExam=Object.keys(title4).filter(k=>dCandidates(detailGroups[k],'la').length).length;
 for(const k of Object.keys(title4)){await scene4(k);if(!visible.length||!visible.every(e=>geo.has(e.id)))throw Error('Scene '+k)}
 for(const k of ['wristL','wristR','tricepsR','tricepsL','deltoidR','deltoidL','urinary']){
 await scene4(k);if(!visible.every(e=>geo.has(e.id)))throw Error(k);
 for(const lang of languages4){lang4=lang;locale4();if(dCandidates(detailGroups[k],lang).length!==visible.length)throw Error('terms '+k)}
 }
 await scene4('wristR');$('exam4').click();await render4(false);while(state4.quiz){answer4(state4.quiz.order[state4.quiz.n]);$('next4').click()}
 if(!history5.length||history5.at(-1).score!==8)throw Error('history');if(!$('msg4').textContent.includes('8 / 8'))throw Error('grade');
 pick4(model4('FJ3383'));state4.mode='body';await render4();if(visible.length<20||!visible.every(e=>geo.has(e.id)))throw Error('context');
 await openBody5();if(!visible.every(e=>geo.has(e.id)))throw Error('overview');report.layers=Object.fromEntries(Object.entries(pool5).map(([k,v])=>[k,v.size]));report.overview=visible.length; layers5.clear();layers5.add('bone');layers5.add('vessel');await openBody5();if(!visible.every(e=>geo.has(e.id)))throw Error('circulation');report.circulation=visible.length; await scene4('aortaMain');pick4(model4('FJ3413'));sectionButton6.click();await render4(true);direction6.value='ax6';direction6.onchange();if(window.clipPlane6[2]!==1||gl.getError())throw Error('clip');bottom6.click();await render4();if(state4.mode!=='body')throw Error('context button');
 const camera=JSON.stringify([yaw,pitch,origin]);await toggleFull6(true);if(leave6.hidden)throw Error('exit hidden');leave6.click();if(JSON.stringify([yaw,pitch,origin])!==camera||app6.classList.contains('max4'))throw Error('exit state');
 
 }
 setMode5(false);route7.value='regional7';route7.onchange();region7.value='head7';region7.onchange();await scene4('optic7');if(!visible.every(e=>geo.has(e.id))||dCandidates(detailGroups.optic7,'ru').length!==5)throw Error('optic scene');for(const k of Object.keys(regions7)){region7.value=k;region7.onchange();if(!$('scene4').options.length)throw Error('region '+k)}
 report.records=universe4.map(e=>{const r=index.get(e.id)||{},g=detailGroups[e.g]||{};return {id:e.id,identifier:e.ontology||r.fma||null,name:e.en||e.original,la:e.la||null,ro:e.ro||null,ru:e.ru||null,note:e.note||r.note||null,source:r.fma?'BodyParts3D':g.doi||null,sourceFile:r.fma?e.id+'.obj':g.file||null}});
 report.systems=Object.fromEntries(Object.entries(taxonomy6).map(([k,keys])=>[k,[...new Set(keys.flatMap(key=>detailGroups[key]?.ids||[]))]]));report.scenesData=Object.fromEntries(Object.entries(detailGroups).map(([k,g])=>[k,g.ids]));
 document.body.dataset.check4=JSON.stringify(report)
 }catch(e){document.body.dataset.check4=JSON.stringify({error:String(e),stack:e.stack})}})()
""".replace('VERSION',str(version))
    test.write_text(source.read_text(encoding='utf8').replace('</script></html>',script+'</script></html>'),encoding='utf8')
    args=[r'C:\Program Files\Google\Chrome\Application\chrome.exe','--headless','--no-sandbox','--disable-breakpad','--enable-unsafe-swiftshader','--use-angle=swiftshader','--window-size=1280,800','--user-data-dir='+str(root/f'test4-{version}'),'--disable-background-networking','--virtual-time-budget=320000','--dump-dom',test.as_uri()]
    if '--mobile' in sys.argv:args=[a.replace('1280,800','390,844').replace('test4-4','test4-mobile') for a in args]
    p=subprocess.run(args,stdout=subprocess.PIPE,stderr=subprocess.DEVNULL,timeout=300)
    tag=re.search(rb'data-check4="([^"]+)"',p.stdout)
    assert tag,'no result '+str(version)
    result=json.loads(html.unescape(tag[1].decode()));print(version,{k:v for k,v in result.items() if k not in ['records','systems','scenesData']},flush=True)
    assert 'error' not in result
    results[str(version)]=dict(result,html_bytes=source.stat().st_size)
(root/'v7-measures.json').write_text(json.dumps(results))
