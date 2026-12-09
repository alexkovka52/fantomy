from pathlib import Path
import csv, io, json, zipfile
root=Path(__file__).resolve().parent;build=root/'build';out=root.parent/'outputs'
G,I=json.loads((root/'detail-data.json').read_text(encoding='utf8'))
rows,bundled=json.loads((root/'compiled-data.json').read_text(encoding='utf8'))
base=(root/'template.html').read_text(encoding='utf8')
def replace(a,b):
 global base
 assert a in base,a
 base=base.replace(a,b)
replace('<nav><button id="study"', '<nav><button id="dnav">Структуры и слои</button><button id="study"')
replace('</style>', '@media(max-width:1000px){#dcard{grid-column:1/-1}.testing #dcard{grid-column:auto}}@media(max-width:650px){#dside{order:2}#dcard{order:1}#center{order:0}}#dcard dd{margin-bottom:.45em}#dcard a{overflow-wrap:anywhere}</style>')
replace('<aside class="panel" id="sidebar">','<aside class="panel" id="dside" hidden></aside><aside class="panel" id="sidebar">')
replace('<aside class="panel" id="card">','<aside class="panel" id="dcard" hidden></aside><aside class="panel" id="card">')
replace('<span id="caption">','<div id="labels3d" style="position:absolute;inset:0;pointer-events:none"></div><span id="caption">')
replace('const flat=new Float32Array(ni*6+6);flat.set(verts.subarray(anchor*3,anchor*3+3),ni*6);',"""const points=[anchor];
 for(const dir of [[0,-1,0],[0,1,0],[-1,0,0],[1,0,0],[0,-1,1],[0,1,1],[0,-1,-1],[0,1,-1]]){
   let max=-Infinity,at=0;for(let i=0;i<nv;i++){let score=0;for(let k=0;k<3;k++)score+=dir[k]*(verts[i*3+k]-lo[k])/(hi[k]-lo[k]||1);if(score>max){max=score;at=i}}
   if(!points.includes(at))points.push(at)
 }
 const labelAnchors=points.map(i=>Array.from(verts.subarray(i*3,i*3+3)));
 const flat=new Float32Array((ni+points.length)*6);labelAnchors.forEach((v,i)=>flat.set(v,(ni+i)*6));""")
replace('geo.set(id,{buffer,lo,hi,count:ni})','geo.set(id,{buffer,lo,hi,count:ni,labelAnchors})')
replace('varying vec3 n; vec3 turn','varying vec3 n;varying float nativeY; vec3 turn')
replace('void main(){gl_Position=vec4(turn(pos-origin)', 'void main(){nativeY=pos.y;gl_Position=vec4(turn(pos-origin)')
replace('uniform bool pick,marker;varying vec3 n;void main(){if(marker)', 'uniform bool pick,marker;uniform float clipY;varying float nativeY;varying vec3 n;void main(){if(nativeY<clipY)discard;if(marker&&pick){gl_FragColor=vec4(color,1.0);return;}if(marker)')
replace("'pick','marker','alpha'","'pick','marker','alpha','clipY'")
replace('gl.viewport(0,0,w,h);','gl.uniform1f(uni.clipY,detail&&detail.slice<100&&detail.limits?detail.limits[1]-(detail.limits[1]-detail.limits[0])*detail.slice/100:-30000);gl.viewport(0,0,w,h);')
replace(':chosen?[.21,.58,.48]:colors[e.layer]',':detail?dTint(e):chosen?[.21,.58,.48]:colors[e.layer]')
replace('gl.drawArrays(gl.POINTS,g.count,1);gl.uniform1i(uni.marker,0)} }','gl.drawArrays(gl.POINTS,g.count,1);gl.uniform1i(uni.marker,0)} if(!picking)dSchedule(); }')
replace('if(entries.length>learned.length){area=',(root/'v2-detail.js').read_text(encoding='utf8').replace('DETAIL_DATA',json.dumps([G,I],ensure_ascii=False))+'\nif(entries.length>learned.length){area=')
replace('setup();\n</script>',"setup();\ndOpen('femur');\n</script>")
replace('function showCard(){','function showCard(){')
replace('if(area===\'archive\'){const b=document.createElement',"""const targetGroup=groupForClassic(e);if(targetGroup){const open=document.createElement('button');open.textContent='Изучить составные части';open.onclick=()=>dOpen(targetGroup);d.append(open)}
 if(area==='archive'){const b=document.createElement""")
replace('<h2>Источники атласа</h2>','<h2>Источники атласа</h2><p>Модели Human Reference Atlas: Kristen Browne и Heidi Schlehlein, HuBMAP, CC BY 4.0. Для каждого органа указаны версия и DOI. Координаты переведены из метров в миллиметры с сохранением геометрии и ориентации. Образцы разных наборов открываются отдельно.</p>')
replace('id="home">Общий вид','id="home">Общий вид')
base=base.replace('__CATALOG__',json.dumps(rows,ensure_ascii=False)).replace('__BUNDLED__',json.dumps(bundled))
(build/'Anatomia-2.html').write_text(base,encoding='utf8')
audit=io.StringIO();w=csv.writer(audit);w.writerow(['section','segment','English','ontology','4_languages','exam_candidate','source_version','source','geometry_sha256'])
for k,g in G.items():
 for id in g['ids']:
  e=I[id];langs=all(e.get(l) for l in ['la','ro','en','ru'])
  w.writerow([g['title'],id,e['en'],e['ontology'],langs,bool(langs and e['ontology'] not in ('-','')),g['version'],g['doi'],e.get('sha',g.get('sha',''))])
for r in rows:
 if r[0] not in I:w.writerow(['BodyParts3D catalogue',r[0],r[2],r[1],len(r)>5,len(r)>5,'4.0','https://dbarchive.biosciencedbc.jp/en/bodyparts3d/download.html',r[3]])
(build/'coverage.csv').write_text(audit.getvalue(),encoding='utf-8-sig')
if __name__=='__main__' and '--zip' in __import__('sys').argv:
 with zipfile.ZipFile(out/'Anatomia-Atlas.zip') as old,zipfile.ZipFile(out/'Anatomia-Atlas-2.zip','w',zipfile.ZIP_DEFLATED,compresslevel=3) as z:
  for name in old.namelist():
   if name.startswith('models/') or name.startswith('source/'):z.writestr(name,old.read(name))
  for id in I:
   if not id.startswith('FJ'):z.write(build/'models'/(id+'.js'),'models/'+id+'.js')
  z.write(build/'Anatomia-2.html','index.html');z.write(build/'coverage.csv','coverage.csv')
  z.write(root/'v2-notes.md','README.md')
  for n in ['v2-import.py','v2-scenes.py','v2-build.py','v2-terms.txt','v2-detail.js','v2-notes.md']:z.write(root/n,'source/'+n)
 with zipfile.ZipFile(out/'Anatomia-Atlas-2.zip') as z:assert z.testzip() is None
print(len(G),'sections;',len(I),'detail objects')
