#!/usr/bin/env python3
"""Install the retyped Fall 2025-2026 ACU Mechanics final: PDF, page images,
thumbnail, catalogue row beside the two photographed pages it was typed from."""
import json, os, random, shutil, string, subprocess

ROOT = "/tmp/acu-library-work"
GROUP = "03 - Past Papers & Mocks"
AFTER = "1q-nOOtkJJrXdxYZbd4eqd931qMB_QpD3"          # the p2 photograph row
NAME = ("28 - Mechanics - ACU Statics Final Fall 2025-2026 "
        "(retyped, answers and figures from the sources) 📄.pdf")

def new_id():
    a = string.ascii_letters + string.digits + "-_"
    return "1" + "".join(random.choice(a) for _ in range(32))

cat = json.load(open(f"{ROOT}/catalogue.json"))
g = cat["subjects"][0]["sections"][1]["groups"][3]
assert g.get("name") == GROUP, g.get("name")
assert not any(it["name"] == NAME for it in g["files"]), "already installed"

fid = new_id()
src = "/tmp/build/mech-final-2026.pdf"
pdf = f"{ROOT}/files/mech/{fid}.pdf"
shutil.copyfile(src, pdf)

pdir = f"{ROOT}/pages/{fid}"
if os.path.isdir(pdir):
    shutil.rmtree(pdir)
os.makedirs(pdir)
subprocess.run(["pdftoppm", "-r", "110", "-jpeg", "-jpegopt", "quality=82", pdf, f"{pdir}/page"], check=True)
for n, old in enumerate(sorted(os.listdir(pdir)), 1):
    new = f"page-{n:03d}.jpg"
    if old != new:
        os.rename(f"{pdir}/{old}", f"{pdir}/{new}")
pages = sorted(os.listdir(pdir))

thumb = f"{ROOT}/thumbs/{fid}.jpg"
subprocess.run(["pdftoppm", "-r", "72", "-jpeg", "-jpegopt", "quality=80", "-f", "1", "-l", "1",
                "-scale-to", "480", pdf, "/tmp/mf26thumb"], check=True)
got = sorted(f for f in os.listdir("/tmp") if f.startswith("mf26thumb"))
shutil.copyfile(f"/tmp/{got[0]}", thumb)
for f in got:
    os.remove(f"/tmp/{f}")

i = next(n for n, it in enumerate(g["files"]) if it["id"] == AFTER)
row = {
    "id": fid, "name": NAME, "ext": "pdf", "kind": "pdf", "label": "PDF",
    "mime": "application/pdf", "date": "2026-12-18", "date_label": "18 Dec 2026",
    "web": f"./files/mech/{fid}.pdf", "size": os.path.getsize(pdf), "group": GROUP,
    "download": f"./files/mech/{fid}.pdf", "preview": f"./files/mech/{fid}.pdf",
    "thumb": f"thumbs/{fid}.jpg", "pages": len(pages),
    "lec": "papers", "lecHow": "rule", "lrank": 5, "local": True,
}
g["files"].insert(i + 1, row)
json.dump(cat, open(f"{ROOT}/catalogue.json", "w"), ensure_ascii=False, separators=(",", ":"))
print("inserted", NAME)
print("id", fid, "pages", pages, "size", row["size"], "thumb", os.path.getsize(thumb),
      "position", i + 1, "of", len(g["files"]))
