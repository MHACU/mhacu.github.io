#!/usr/bin/env python3
"""Install the two retyped ACU Mechanics finals (Fall 2016, Fall 2019):
PDF, page images, thumbnail, catalogue row beside the scans they sit with."""
import json, os, random, shutil, string, subprocess

ROOT = "/tmp/acu-library-work"
GROUP = "03 - Past Papers & Mocks"

def new_id():
    a = string.ascii_letters + string.digits + "-_"
    return "1" + "".join(random.choice(a) for _ in range(32))

JOBS = [
    ("/tmp/build/mech-final-2016.pdf", "ACU Mechanics Final Fall 2016 - p2 (problems 4-5) 🖼.jpg",
     "26 - Mechanics - ACU Statics Final Fall 2016 (retyped, figures from the scan) 📄.pdf"),
    ("/tmp/build/mech-final-2019.pdf", "ACU Mechanics Final Fall 2019 - p2 (problems 4-6) 🖼.jpg",
     "27 - Mechanics - ACU Statics Final Fall 2019 (retyped, figures from the scan) 📄.pdf"),
]

cat = json.load(open(f"{ROOT}/catalogue.json"))
g = cat["subjects"][0]["sections"][1]["groups"][3]
assert g.get("name") == GROUP, g.get("name")

for src, after_name, name in JOBS:
    fid = new_id()
    pdf = f"{ROOT}/files/mech/{fid}.pdf"
    shutil.copyfile(src, pdf)
    pdir = f"{ROOT}/pages/{fid}"
    if os.path.isdir(pdir):
        shutil.rmtree(pdir)
    os.makedirs(pdir)
    subprocess.run(["pdftoppm", "-r", "110", "-jpeg", "-jpegopt", "quality=82", pdf, f"{pdir}/page"], check=True)
    pages = sorted(os.listdir(pdir))
    # zero-pad page names: pdftoppm writes page-1.jpg
    for n, old in enumerate(pages, 1):
        new = f"page-{n:03d}.jpg"
        if old != new:
            os.rename(f"{pdir}/{old}", f"{pdir}/{new}")
    pages = sorted(os.listdir(pdir))
    thumb = f"{ROOT}/thumbs/{fid}.jpg"
    subprocess.run(["pdftoppm", "-r", "72", "-jpeg", "-jpegopt", "quality=80", "-f", "1", "-l", "1",
                    "-scale-to", "480", pdf, "/tmp/mfthumb"], check=True)
    got = sorted(f for f in os.listdir("/tmp") if f.startswith("mfthumb"))
    shutil.copyfile(f"/tmp/{got[0]}", thumb)
    for f in got:
        os.remove(f"/tmp/{f}")

    i = next(n for n, it in enumerate(g["files"]) if it["name"] == after_name)
    row = {
        "id": fid, "name": name, "ext": "pdf", "kind": "pdf", "label": "PDF",
        "mime": "application/pdf", "date": "2026-12-18", "date_label": "18 Dec 2026",
        "web": f"./files/mech/{fid}.pdf", "size": os.path.getsize(pdf), "group": GROUP,
        "download": f"./files/mech/{fid}.pdf", "preview": f"./files/mech/{fid}.pdf",
        "thumb": f"thumbs/{fid}.jpg", "pages": len(pages),
        "lec": "papers", "lecHow": "rule", "lrank": 5, "local": True,
    }
    g["files"].insert(i + 1, row)
    print("inserted", name, "id", fid, "pages", pages, "size", row["size"],
          "thumb", os.path.getsize(thumb))

json.dump(cat, open(f"{ROOT}/catalogue.json", "w"), ensure_ascii=False, separators=(",", ":"))
print("catalogue written")
