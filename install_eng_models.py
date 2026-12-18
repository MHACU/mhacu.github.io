#!/usr/bin/env python3
"""Install the three retyped English model papers (LNG001n) into the site:
PDF, page images, thumbnail, catalogue row in the English Final Models group."""
import json, os, random, shutil, string, subprocess

ROOT = "/tmp/acu-library-work"
GROUP = "01 - Final Models"

def new_id():
    a = string.ascii_letters + string.digits + "-_"
    return "1" + "".join(random.choice(a) for _ in range(32))

cat = json.load(open(f"{ROOT}/catalogue.json"))
eng = next(s for s in cat["subjects"] if s.get("name") == "English")
g = None
for sec in eng["sections"]:
    for grp in sec.get("groups", []):
        if grp.get("name") == GROUP:
            g = grp
assert g is not None, "group not found"

out = {}
for n in (1, 2, 3):
    name = f"English - LNG001n - Model {n} - paper (retyped, the key has the answers) 📄.pdf"
    if any(it["name"] == name for it in g["files"]):
        print("already installed:", name)
        continue
    fid = new_id()
    src = f"/tmp/build/eng-model-{n}.pdf"
    pdf = f"{ROOT}/files/eng-models/{fid}.pdf"
    os.makedirs(f"{ROOT}/files/eng-models", exist_ok=True)
    shutil.copyfile(src, pdf)
    pdir = f"{ROOT}/pages/{fid}"
    if os.path.isdir(pdir):
        shutil.rmtree(pdir)
    os.makedirs(pdir)
    subprocess.run(["pdftoppm", "-r", "110", "-jpeg", "-jpegopt", "quality=82", pdf, f"{pdir}/page"], check=True)
    for k, old in enumerate(sorted(os.listdir(pdir)), 1):
        new = f"page-{k:03d}.jpg"
        if old != new:
            os.rename(f"{pdir}/{old}", f"{pdir}/{new}")
    pages = sorted(os.listdir(pdir))
    thumb = f"{ROOT}/thumbs/{fid}.jpg"
    subprocess.run(["pdftoppm", "-r", "72", "-jpeg", "-jpegopt", "quality=80", "-f", "1", "-l", "1",
                    "-scale-to", "480", pdf, f"/tmp/emthumb{n}"], check=True)
    got = sorted(f for f in os.listdir("/tmp") if f.startswith(f"emthumb{n}"))
    shutil.copyfile(f"/tmp/{got[0]}", thumb)
    for f in got:
        os.remove(f"/tmp/{f}")
    row = {
        "id": fid, "name": name, "ext": "pdf", "kind": "pdf", "label": "PDF",
        "mime": "application/pdf", "date": "2026-12-18", "date_label": "18 Dec 2026",
        "web": f"./files/eng-models/{fid}.pdf", "size": os.path.getsize(pdf), "group": GROUP,
        "download": f"./files/eng-models/{fid}.pdf", "preview": f"./files/eng-models/{fid}.pdf",
        "thumb": f"thumbs/{fid}.jpg", "pages": len(pages),
        "lec": "papers", "lecHow": "rule", "lrank": 5, "local": True,
    }
    g["files"].append(row)
    out[n] = {"id": fid, "size": row["size"], "pages": len(pages)}
    print(f"model {n}: id {fid} pages {len(pages)} size {row['size']} thumb {os.path.getsize(thumb)}")

json.dump(cat, open(f"{ROOT}/catalogue.json", "w"), ensure_ascii=False, separators=(",", ":"))
json.dump(out, open("/tmp/eng-model-ids.json", "w"))
print("catalogue written", out)
