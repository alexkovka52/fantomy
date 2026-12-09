"""Build from the official BodyParts3D 4.0 IS-A OBJ archive. Python 3 + NumPy."""
from pathlib import Path
import base64, gzip, hashlib, json, re, struct, sys, zipfile
import numpy as np

root = Path(__file__).resolve().parent
output = root / "build"
assets = output / "models"
assets.mkdir(parents=True, exist_ok=True)
terms = {}
for line in (root / "terms.txt").read_text(encoding="utf8").splitlines():
    if line and not line.startswith("#"):
        identifiers, *fields = line.split("|")
        for identifier in identifiers.split():
            terms[identifier] = fields

def compact(obj):
    vertices, triangles = [], []
    for row in obj.splitlines():
        if row.startswith(b"v "):
            vertices.append(row[2:])
        elif row.startswith(b"f "):
            face = [int(x.split(b"/")[0]) - 1 for x in row.split()[1:]]
            for i in range(1, len(face)-1):
                triangles.extend((face[0], face[i], face[i+1]))
    xyz = np.fromstring(b" ".join(vertices), dtype="<f4", sep=" ").reshape(-1, 3)
    assert len(triangles) and min(triangles) >= 0 and max(triangles) < len(xyz) and np.isfinite(xyz).all()
    indices = np.asarray(triangles, dtype="<u4")
    buf = struct.pack("<II", len(xyz), len(indices)) + xyz.tobytes() + indices.tobytes()
    return base64.b64encode(gzip.compress(buf, compresslevel=3, mtime=0)).decode()

catalog, bundled = [], {}
with zipfile.ZipFile(sys.argv[1]) as archive:
    for name in archive.namelist():
        if not name.endswith(".obj"):
            continue
        obj = archive.read(name)
        head = obj[:2200].decode("utf8", errors="replace")
        def field(k):
            return re.search(r"^# " + k + r"\s*:\s*(.+)$", head, re.M)[1].strip()
        key = field("File ID")
        assert key == Path(name).stem
        if field("Compatibility version") != "4.0":
            continue
        entry = [key, field("Concept ID"), field("English name"), hashlib.sha256(obj).hexdigest()]
        entry.extend(terms.get(key, []))
        catalog.append(entry)
        encoded = compact(obj)
        if key in terms:
            bundled[key] = encoded
        else:
            (assets / (key + ".js")).write_text('receiveMesh('+json.dumps(key)+','+json.dumps(encoded)+');')
assert set(bundled) == set(terms)
(root / "compiled-data.json").write_text(json.dumps([catalog,bundled]),encoding="utf8")
template = (root / "template.html").read_text(encoding="utf8")
for filename, data in [("index.html",catalog),("Anatomia.html",[e for e in catalog if e[0] in terms])]:
    app = template.replace("__CATALOG__",json.dumps(data,ensure_ascii=False)).replace("__BUNDLED__",json.dumps(bundled))
    (output / filename).write_text(app,encoding="utf8")
print(len(catalog), "source objects;",len(bundled), "study objects")
