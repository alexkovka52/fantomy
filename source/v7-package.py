from pathlib import Path
import json,zipfile
root=Path(__file__).resolve().parent
out=root.parent/'outputs'
with zipfile.ZipFile(out/'Anatomia-Atlas-6.zip') as old,zipfile.ZipFile(out/'Anatomia-Atlas-7.zip','w',zipfile.ZIP_DEFLATED,compresslevel=3) as z:
    page=old.read('index.html').decode().replace('</script></html>',(root/'v7.js').read_text(encoding='utf8')+'\n</script></html>')
    assert page==(root/'release-check/index-v7.html').read_text(encoding='utf8')
    for n in old.namelist():z.writestr(n,page if n=='index.html' else old.read(n))
    for p in (root/'audit7').iterdir():z.write(p,'audit/'+p.name)
    z.write(root/'ANATOMY_MASTER_PLAN.md','audit/ANATOMY_MASTER_PLAN.md')
    for n in ['v7.js','v7-check.py','v7-audit.py','v7-package.py']:z.write(root/n,'source/'+n)
with zipfile.ZipFile(out/'Anatomia-Atlas-7.zip') as z:
    assert z.testzip() is None
    assert len(z.read('audit/MODEL_REGISTRY.json'))>0
    assert len([n for n in z.namelist() if n.startswith('audit/')])==11
    print(len(z.namelist()),'archive entries verified')
