from pathlib import Path
import zipfile
root=Path(__file__).resolve().parent
out=root.parent/'outputs'
with zipfile.ZipFile(out/'Anatomia-Atlas-7.zip') as old:
    s=old.read('index.html').decode()
    def change(a,b):
        global s
        assert a in s,a
        s=s.replace(a,b,1)
    change("locale4();scene4('wristR');","locale4();")
    change("[...layers].flatMap(k=>[...pool5[k]])","[...layers].flatMap(k=>pool5[k]?[...pool5[k]]:[])")
    change("if(!g)return;const code=i+1;", "if(!g||picking&&window.skinFade8&&e.id==='skin_0'&&visible.length>1)return;const code=i+1;")
    a=s.index('const touches4=new Map()');b=s.index("$('left4').hidden=innerWidth",a);s=s[:a]+s[b:]
    change('<div id="desk4">','<section id="landing8"><div><h1>Anatomia</h1><p></p><div><button id="startStudy8" class="primary"></button> <button id="startQuiz8"></button> <button id="resume8"></button></div></div></section><div id="desk4" hidden>')
    change('</style>',"""#landing8{flex:1;display:grid;place-items:center;padding:24px;background:radial-gradient(ellipse at 75% 20%,#e2ebe1,transparent 60%),#f3f2e9}#landing8>div{max-width:720px;width:100%;border-top:1px solid #9fb5a8;padding:5vh 0}#landing8 h1{font:clamp(62px,12vw,140px)/1 Georgia,serif;letter-spacing:-.065em;color:#21443d;margin:0}#landing8 p{font-size:clamp(17px,3vw,26px);margin:16px 0 34px}#landing8 button{margin:4px 2px}#guide8{flex:none}#guide8 p{font-size:13px}#orient8{position:absolute;top:8px;right:8px;max-width:120px}#tools4{flex-wrap:wrap;justify-content:center;width:max-content;max-width:96%}#atlas4.max4 #orient8{display:none}#left4{overscroll-behavior:contain}#desk4[hidden]{display:none!important}@media(max-width:600px){#tools4>*{min-width:33px;padding:6px}#right4,#left4{max-width:88vw;bottom:78px}} </style>""")
    change('const translucent=transparent&&!chosen;', "const skinFade=window.skinFade8&&e.id==='skin_0';if(skinFade){gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA)}const translucent=skinFade||transparent&&!chosen;")
    change('translucent?opacity:1','skinFade?.16:translucent?opacity:1')
    change('order.forEach(({e,i})=>','if(window.skinFade8)order.sort((a,b)=>Number(a.e.id===\'skin_0\')-Number(b.e.id===\'skin_0\'));order.forEach(({e,i})=>')
    change("const skinFade=window.skinFade8&&", "const skinFade=!picking&&window.skinFade8&&")
    change('</style>','#recenter8{position:absolute;left:50%;top:35%;transform:translateX(-50%)}#landing8 small{display:block;margin-top:12px}</style>')
    change('</style>','.handle8{display:none}@media(max-width:650px){#right4{top:auto;left:0;right:0;width:100%;max-width:100%;bottom:0;height:29%;max-height:70%;padding:6px 14px max(8px,env(safe-area-inset-bottom));border-radius:14px 14px 0 0}#right4.expanded8{height:66%}.handle8{display:block;margin:0 auto!important;width:56px;touch-action:none;padding:4px}#info4 h2{margin-top:2px}.vbar{padding-top:max(6px,env(safe-area-inset-top))}#tools4{bottom:max(6px,env(safe-area-inset-bottom))}#desk4:has(#right4:not([hidden])) #tools4{bottom:30%}#desk4:has(#right4.expanded8:not([hidden])) #tools4{bottom:67%}}</style>')
    change('</style>','#cube8{position:absolute;right:8px;top:8px;width:72px;height:72px;cursor:pointer}#orient8{top:80px;right:10px;width:65px}#atlas4.max4 #cube8{display:none}#guide8{max-height:38vh;overflow:auto}#guide8 input,#guide8 select{max-width:100%}@media(max-width:600px){#cube8{width:52px;height:52px}#orient8{top:60px;width:50px}#left4:not([hidden]){max-height:calc(100% - 65px)}}</style>')
    change('</script></html>',(root/'v8.js').read_text(encoding='utf8')+'\n'+(root/'v8-extra.js').read_text(encoding='utf8')+'\n</script></html>')
    change("selector8.value=sex8}\nuseSex8", "selector8.value=sex8;window.skinFade8=sex8==='f'}\nuseSex8")
    (root/'release-check/index-v8.html').write_text(s,encoding='utf8')
    with zipfile.ZipFile(out/'Anatomia-Atlas-8.zip','w',zipfile.ZIP_DEFLATED,compresslevel=3) as z:
        for n in old.namelist():z.writestr(n,s if n=='index.html' else old.read(n))
        for n in ['v8-build.py','v8.js','v8-extra.js','v8-check.py']:z.write(root/n,'source/'+n)
        if (root/'V8.md').exists():z.write(root/'V8.md','V8.md')
