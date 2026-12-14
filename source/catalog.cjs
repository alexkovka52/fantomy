// Verify concept coverage independently from the presence of individual GLB files.
const {chromium}=require('playwright');
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..');
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']});
 try{
  const p=await b.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
  const errors=[];p.on('pageerror',e=>errors.push(e.message));
  await p.goto(require('node:url').pathToFileURL(path.join(root,'index.html')).href);
  await p.addScriptTag({path:path.join(root,'nomenclature.js')});
  const result=await p.evaluate(()=>{
    const issues=[],rows=[],groups=new Set(Object.values(taxonomy6).flat());
    const check=(ok,k)=>{if(!ok)issues.push(k)};
    check(!geo.size&&!visible.length,'eager render');
    check(Array.from(selector8.options,o=>o.value).join()==='m,f','body options');
    check(getComputedStyle(orient8).display==='none','extra arrow');
    check(document.querySelectorAll('#orient10').length===1,'toggle');
    const indexed=universe4.filter(e=>byMesh10.get(e.id)?.terms.size&&!byMesh10.get(e.id).parentOnly);
    check(universe4.every(e=>byMesh10.get(e.id)?.terms.size),'unindexed mesh');
    for(const e of universe4){
      const r=byMesh10.get(e.id);
      check(r&&r.models.includes(e),'missing '+e.id);
      check(!(e.detached&&femaleIds8.has(e.id)),'mixed frame '+e.id);
    }
    const pools={m:[malePools8,humanMale9],f:[femalePools8]};
    const metrics=(r,body)=>{
      const models=r.models.filter(e=>forBody10(e)===body);
      if(!models.length)return ['-','-','-','-','-','-'];
      const parts=models.map(e=>anatomyNodes.get(e.ontology||e.fma)?.children.size||0);
      return [models.map(e=>e.id).join(','),models.some(e=>pools[body].some(p=>Object.values(p).some(layer=>layer.has(e.id))))?1:0,
       models.some(dEligible)?1:0,models.some(e=>languages4.every(l=>e[l]))?1:0,Math.max(...parts),r.terms.size?1:0];
    };
    for(const r of catalogue10.values()){
      if(!r.models.length)continue;
      const m=metrics(r,'m'),f=metrics(r,'f');
      rows.push([r.key,...m,...f,m[0]==='-'||f[0]==='-'?'review availability':m.slice(1).join()===f.slice(1).join()?'matched flags':'review flags']);
    }
    for(const [k,g] of Object.entries(detailGroups)){
      check(groups.has(k),'unreachable '+k);
      const mixed=g.ids.filter(i=>forBody10(model4(i))!==nativeBody10(k));
      check(!mixed.length,'mixed '+k+' '+mixed.slice(0,3));
    }
    for(const body of ['m','f']){
      window.body10=body;
      for(const k of ['left','right'])check(detailGroups[k+body+'9'].ids.length===10,'lung '+body+k);
      check(taxonomy6.reprod6.filter(sceneAllowed10).every(k=>body==='m'?['male','prostateM12'].includes(k):!['male','prostateM12'].includes(k)),'sex '+body);
      for(const [term,expected] of [['сердце','heart'],['left kidney','kidney'],['правое лёгкое','right'],['plamanul drept','right'],['pulmo dexter','right']]){
         const found=find10(term).filter(r=>r.r.terms.has(fold10(term)));
         check(found.filter(r=>!r.r.parentOnly).length===1&&found[0].body===body&&found[0].k.startsWith(expected),term+' '+body+' '+found.map(x=>x.k));
      }
    }
    check(detailGroups.ovaries9.ids.length===2,'ovaries');
    check(universe4.filter(e=>e.detached&&dEligible(e)).length===76,'muscles');
    for(const query of ['Бедренная кость','Femur','Femoral bone','Os femoris','femru'])
      check(find10(query).some(r=>r.r.key==='FMA24474'),query);
    window.body10='m';check(find10('медиальный мыщелок').some(r=>r.e?.id==='knee_14'),'part');
    for(const [key,side] of [['kidneyML9','left8'],['kidneyMR9','right8'],['kidney','left8'],['kidneyR9','right8']])
      check(detailGroups[key].ids.every(id=>side10(model4(id))===side),'laterality '+key);
    const queries=['femur','гортань','venă','musculus','бедренная кость','pulmo dexter','heart','femru'];
    const ms=queries.map(q=>{const t=performance.now();find10(q);return +(performance.now()-t).toFixed(1)});
    const inventory=universe4.map(e=>{
      const r=byMesh10.get(e.id),body=forBody10(e);
      const frame=[...native11].find(([,items])=>items.has(e.id))?.[0];
      const status=frame?'overview':e.detached?'separate: VHF registration unverified':
         e.g==='node'?'separate: node without registration':detailGroups[e.g]?.detachedCartilage?
         'separate: aggregate cartilage already present':'unclassified';
      check(status!=='unclassified','no registration decision '+e.id);
      return [e.id,r.key,body,frame||'-',system11.get(e.id)||systems10.get(e.g)||'-',
        e.en||e.original||'-',status,r.parentOnly?'group':'direct',
        ...['ru','ro','en','la'].map(l=>Number(!!e[l])),Number(dEligible(e)),e.review9||'legacy'];
    });
    return {issues,rows,inventory,meshes:universe4.length,withName:indexed.length,terms:catalogue10.size,ms};
  });
  const {rows,inventory,...summary}=result;console.log(JSON.stringify({...summary,concepts:rows.length,paired:rows.filter(r=>r[1]!=='-'&&r[7]!=='-').length}));
  if(process.argv.includes('--report'))fs.writeFileSync(path.join(root,'audit','V12-inventory.tsv'),
    [['mesh','concept','body','space','system','name','registration','index','ru','ro','en','la','exam','review'],...inventory]
      .map(row=>row.map(x=>String(x).replace(/[\t\r\n]/g,' ')).join('\t')).join('\n')+'\n');
  const fields=['geometry','overview','exam','languages','children','search'];
  if(process.argv.includes('--report'))fs.writeFileSync(path.join(root,'audit','V12-concepts.tsv'),
    [['concept',...['m','f'].flatMap(s=>fields.map(k=>s+'_'+k)),'comparison'],...rows].map(r=>r.join('\t')).join('\n')+'\n');
  assert.deepEqual(result.issues,[]);
  await p.evaluate(async()=>{
    window.body10='m';enter8(false);
    await open10(find10('Медиальный мыщелок').find(x=>x.e?.id==='knee_14'));
  });
  assert.ok(await p.evaluate(()=>state4.id==='knee_14'&&state4.key==='femur'&&!sheet8.hidden&&left10.hidden&&geo.has(state4.id)));
  await p.click('#orient10');assert.equal(await p.getAttribute('#orient10','aria-expanded'),'false');
  await p.click('#orient10');assert.equal(await p.getAttribute('#orient10','aria-expanded'),'true');
  await p.evaluate(()=>{window.confirm=()=>false;return open10(find10('правый яичник')[0])});
  assert.equal(await p.evaluate(()=>window.body10),'m');
  const restored=await p.evaluate(async()=>{
    const ext=gl.getExtension('WEBGL_lose_context');
    if(!ext)return 'unsupported';
    const selected=state4.id;
    const lost=new Promise(resolve=>canvas.addEventListener('webglcontextlost',resolve,{once:true}));
    ext.loseContext();await lost;
    await new Promise(r=>setTimeout(r,150));
    const back=new Promise(resolve=>canvas.addEventListener('webglcontextrestored',resolve,{once:true}));
    ext.restoreContext();await back;
    for(let n=0;n<120&&!geo.has(selected);n++)await new Promise(r=>setTimeout(r,30));
    return geo.has(selected)&&state4.id===selected&&gl.getError()===0;
  });
  console.log('Context recovery',restored);
  assert.notEqual(restored,false);
  assert.deepEqual(errors,[]);
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
