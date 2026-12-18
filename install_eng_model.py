#!/usr/bin/env python3
"""Install a model paper + its solved version into the site's English
Final Models group. Used for Model 4 now, and reusable for each new model
as it lands (paper, then solved)."""
import json, os, random, shutil, string, subprocess, sys

ROOT = "/tmp/acu-library-work"
GROUP = "01 - Final Models"

def new_id():
    a = string.ascii_letters + string.digits + "-_"
    return "1" + "".join(random.choice(a) for _ in range(32))

def install(src, name, cat, g):
    if any(it["name"] == name for it in g["files"]):
        print("already installed:", name)
        return None
    fid = new_id()
    os.makedirs(f"{ROOT}/files/eng-models", exist_ok=True)
    pdf = f"{ROOT}/files/eng-models/{fid}.pdf"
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
                    "-scale-to", "480", pdf, "/tmp/emthumbx"], check=True)
    got = sorted(f for f in os.listdir("/tmp") if f.startswith("emthumbx"))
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
    print(f"{name}: id {fid} pages {len(pages)} size {row['size']}")
    return fid

if __name__ == "__main__":
    n = sys.argv[1]
    paper_src, solved_src = sys.argv[2], sys.argv[3]
    cat = json.load(open(f"{ROOT}/catalogue.json"))
    eng = next(s for s in cat["subjects"] if s.get("name") == "English")
    g = None
    for sec in eng["sections"]:
        for grp in sec.get("groups", []):
            if grp.get("name") == GROUP:
                g = grp
    assert g is not None
    p = install(paper_src, f"English - LNG001n - Model {n} - paper 📄.pdf", cat, g)
    s = install(solved_src, f"English - LNG001n - Model {n} - solved, every option explained 📄.pdf", cat, g)
    json.dump(cat, open(f"{ROOT}/catalogue.json", "w"), ensure_ascii=False, separators=(",", ":"))
    print("RESULT", json.dumps({"paper": p, "solved": s}))
