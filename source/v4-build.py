from pathlib import Path
import json,re,zipfile,csv,io

root=Path(__file__).resolve().parent
out=root.parent/'outputs'
def read(n):return (root/n).read_text(encoding='utf8')
def js(v):return json.dumps(v,ensure_ascii=False,separators=(',',':'))
rows,bundles=json.loads(read('compiled-data.json'))
carpals=[
 ('scaphoid','Ладьевидная кость','Osul scafoid','Os scaphoideum'),
 ('lunate','Полулунная кость','Osul semilunar','Os lunatum'),
 ('triquetral','Трёхгранная кость','Osul piramidal','Os triquetrum'),
 ('pisiform','Гороховидная кость','Osul pisiform','Os pisiforme'),
 ('trapezium','Кость-трапеция','Osul trapez','Os trapezium'),
 ('trapezoid','Трапециевидная кость','Osul trapezoid','Os trapezoideum'),
 ('capitate','Головчатая кость','Osul capitat','Os capitatum'),
 ('hamate','Крючковидная кость','Osul cu cârlig','Os hamatum')]
groups={};items={}
for side,k,title in [('right','wristR','Кости правого запястья'),('left','wristL','Кости левого запястья')]:
    ids=[]
    for en,ru,ro,la in carpals:
        [row]=[r for r in rows if r[2].lower()==side+' '+en]
        id,fma,english,sha=row[:4]
        items[id]=dict(id=id,node=id,en=english,ru=ru,ro=ro,la=la,ontology=fma,sha=sha,g=k,layer='bone')
        ids.append(id)
    groups[k]=dict(title=title,ids=ids,system='Опорно-двигательная система',chapter='8-2-bones-of-the-upper-limb',version='4.0',file='BodyParts3D IS-A',doi='https://dbarchive.biosciencedbc.jp/en/bodyparts3d/download.html')
extra_titles={}
def add_scene(key,names,parts,layer,ref):
    ids=[]
    for name,ru,ro,la in parts:
        [r]=[r for r in rows if r[2]==name]
        id,fma,en,sha=r[:4];ids.append(id)
        items[id]=dict(id=id,node=id,en=en,ru=ru,ro=ro,la=la,ontology=fma,sha=sha,g=key,layer=layer)
    groups[key]=dict(title=names[0],ids=ids,file='BodyParts3D IS-A',doi='https://dbarchive.biosciencedbc.jp/en/bodyparts3d/download.html',ref=ref)
    extra_titles[key]='|'.join(names[1:])
for side,k,end in [('right','R',('справа','drept','right','dexter')),('left','L',('слева','stâng','left','sinister'))]:
    add_scene('deltoid'+k,['Дельтовидная мышца · '+end[0],'Deltoid '+end[1],side.title()+' deltoid','Musculus deltoideus '+end[3]],[(a+' part of '+side+' deltoid',ru,ro,la) for a,ru,ro,la in [('Clavicular','Ключичная часть','Porțiunea claviculară','Pars clavicularis'),('Acromial','Акромиальная часть','Porțiunea acromială','Pars acromialis'),('Spinal','Остистая часть','Porțiunea spinală','Pars spinalis')]],'muscle','https://www.kenhub.com/en/library/anatomy/the-deltoid-muscle')
    add_scene('triceps'+k,['Трёхглавая мышца плеча · '+end[0],'Triceps brahial '+end[1],side.title()+' triceps','Musculus triceps brachii '+end[3]],[(a+' head of '+side+' triceps brachii',ru,ro,la) for a,ru,ro,la in [('Long','Длинная головка','Capul lung','Caput longum'),('Lateral','Латеральная головка','Capul lateral','Caput laterale'),('Medial','Медиальная головка','Capul medial','Caput mediale')]],'muscle','https://www.ncbi.nlm.nih.gov/books/NBK536996/')
add_scene('urinary',['Почки, мочеточники и мочевой пузырь','Rinichi, uretere și vezică','Kidneys, ureters and bladder','Renes, ureteres et vesica urinaria'],[
 ('Left ureter','Левый мочеточник','Ureterul stâng','Ureter sinister'),('Right ureter','Правый мочеточник','Ureterul drept','Ureter dexter'),('Left kidney','Левая почка','Rinichiul stâng','Ren sinister'),('Right kidney','Правая почка','Rinichiul drept','Ren dexter'),('Urinary bladder','Мочевой пузырь','Vezica urinară','Vesica urinaria')],'organ','https://www.niddk.nih.gov/health-information/urologic-diseases/urinary-tract-how-it-works')
for k in ['wristR','wristL']:groups[k]['ref']='https://openstax.org/books/anatomy-and-physiology-2e/pages/8-2-bones-of-the-upper-limb'
with zipfile.ZipFile(out/'Anatomia-Atlas-3.zip') as old:
    base=old.read('index.html').decode()
    def change(a,b):
        global base
        assert a in base,a[:135]
        base=base.replace(a,b,1)
    change('</style>',read('v4.css')+'</style>')
    change('<script>',read('v4-view.html')+'<script>')
    change("setup();\ndOpen('femur');","Object.assign(detailItems,"+js(items)+");Object.assign(detailGroups,"+js(groups)+");\n"+read('v4-view.js').replace('const languages4=', 'Object.assign(title4,'+js(extra_titles)+');const languages4='))
    extras={'models/'+id+'.js':'receiveMesh('+js(id)+','+js(packed)+');' for id,packed in bundles.items() if 'models/'+id+'.js' not in old.namelist()}
    for name,data in extras.items():(root/'release-check'/name).write_text(data,encoding='ascii')
    base=re.sub(r'const bundled=.+?;\n','const bundled={};\n',base,count=1)
    begin=base.index('const flat=new Float32Array((ni+points.length)')
    end=base.index('return geo.get(id)',begin)
    base=base[:begin]+'''const short=nv<=65535, indexed=short||!!gl.getExtension('OES_element_index_uint');
 const vertexCount=indexed?nv:ni,flat=new Float32Array((vertexCount+points.length)*6);
 for(let i=0;i<nv;i++){const a=i*3,d=Math.hypot(normals[a],normals[a+1],normals[a+2])||1;for(let k=0;k<3;k++)normals[a+k]/=d}
 for(let i=0;i<vertexCount;i++){const a=(indexed?i:faces[i])*3;for(let k=0;k<3;k++){flat[i*6+k]=verts[a+k];flat[i*6+k+3]=normals[a+k]}}
 labelAnchors.forEach((v,i)=>flat.set(v,(vertexCount+i)*6));
 const buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,flat,gl.STATIC_DRAW);
 let elements=null,bytes4=flat.byteLength;const type=short?gl.UNSIGNED_SHORT:gl.UNSIGNED_INT;
 if(indexed){elements=gl.createBuffer();const data=short?new Uint16Array(faces):faces;bytes4+=data.byteLength;gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,elements);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,data,gl.STATIC_DRAW)}
 geo.set(id,{buffer,elements,type,bytes4,marker4:vertexCount,lo,hi,count:ni,labelAnchors});'''+base[end:]
    change('Math.min(devicePixelRatio||1,2)','pixel4()')
    change('gl.drawArrays(gl.TRIANGLES,0,g.count)','if(g.elements){gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,g.elements);gl.drawElements(gl.TRIANGLES,g.count,g.type,0)}else gl.drawArrays(gl.TRIANGLES,0,g.count)')
    change('if(!picking)dSchedule();','dots4(picking);')
    change('gl_PointSize=16.0','gl_PointSize=10.0')
    change('if(marker&&pick){gl_FragColor','if(marker&&pick){if(length(gl_PointCoord-vec2(.5))>.5)discard;gl_FragColor')
    change(':chosen?[.21,.58,.48]:colors[e.layer]',':chosen?[.21,.58,.48]:(colors[e.layer]||dTint(e))')
    (root/'release-check'/'index-v4.html').write_text(base,encoding='utf8')
    if __name__=='__main__' and '--zip' in __import__('sys').argv:
        with zipfile.ZipFile(out/'Anatomia-Atlas-4.zip','w',zipfile.ZIP_DEFLATED,compresslevel=3) as z:
            for n in old.namelist():z.writestr('atlas-classic.html' if n=='index.html' else n,old.read(n))
            z.writestr('index.html',base)
            for name,data in extras.items():z.writestr(name,data)
            for n in ['v4-build.py','v4-view.js','v4-view.html','v4.css','v4-check.py','v4-time.py']:z.write(root/n,'source/'+n)
            pending=io.StringIO();w=csv.writer(pending);w.writerow(['FMA','source_name','work_needed'])
            missing={}
            for row in csv.DictReader(io.StringIO(old.read('hierarchy-coverage.csv').decode('utf-8-sig'))):
                for prefix in ['parent','child']:
                    if not row[prefix+'_mesh_ids']:missing[row[prefix+'_fma']]=row[prefix+'_name']
            for fma,name in sorted(missing.items()):w.writerow([fma,name,'Find a licensed mesh matching this BodyParts3D concept'])
            z.writestr('missing-models.csv','\ufeff'+pending.getvalue())
            z.write(root/'v4-report.md','V4.md')
