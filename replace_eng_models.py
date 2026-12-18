#!/usr/bin/env python3
"""Replace the English model papers and their solved files in place, keeping
each catalogue row's id so every existing link stays alive. Files, page images
and thumbnails are regenerated from the new PDFs, and the row name and size
are brought up to date."""
import json, os, shutil, subprocess

ROOT = "/tmp/acu-library-work"
SRC = "/tmp/engmodels"

# catalogue id -> (new pdf, new name)
JOBS = {
    "1SGwh9j4ib3LClW_ldj-zdDj5kpBLMqfV": ("M1-paper.pdf", "English - LNG001n - Model 1 - paper 📄.pdf"),
    "17TmTyz-VGtUWdu2R1erI1wRd6aJp4ORJ": ("M2-paper.pdf", "English - LNG001n - Model 2 - paper 📄.pdf"),
    "1ym2Gv4rhM1IRxNXz_ItniaUFNCmoNyV6": ("M3-paper.pdf", "English - LNG001n - Model 3 - paper 📄.pdf"),
    "1H6A3QMEqtp5kcpgwG79aDhwCT0kxHFYu": ("M4-paper.pdf", "English - LNG001n - Model 4 - paper 📄.pdf"),
    "1wOpc-0YD0O0wIjXrRxZKidOiEC7hmf3W": ("M1-solved.pdf", "English - LNG001n - Model 1 - solved, every option explained 📄.pdf"),
    "1nx7NBuFAlhwJtZiQb-sCyxnaJ7H4q-1a": ("M2-solved.pdf", "English - LNG001n - Model 2 - solved, every option explained 📄.pdf"),
    "1Cdp1sQIO8NDtWP8-jqU20ptwX3_dix0P": ("M3-solved.pdf", "English - LNG001n - Model 3 - solved, every option explained 📄.pdf"),
    "1SRP_j0_jEoHTRitO4YAIRu4Ioqxfvn58": ("M4-solved.pdf", "English - LNG001n - Model 4 - solved, every option explained 📄.pdf"),
}

cat = json.load(open(f"{ROOT}/catalogue.json"))
rows = {}
for s in cat["subjects"]:
    for sec in s.get("sections", []):
        for g in sec.get("groups", []):
            for f in g.get("files", []):
                if f["id"] in JOBS:
                    rows[f["id"]] = f
missing = [i for i in JOBS if i not in rows]
assert not missing, missing

for fid, (src, name) in JOBS.items():
    row = rows[fid]
    dst = os.path.join(ROOT, row["web"][2:])          # ./files/... -> repo path
    shutil.copyfile(os.path.join(SRC, src), dst)
    pdir = f"{ROOT}/pages/{fid}"
    if os.path.isdir(pdir):
        shutil.rmtree(pdir)
    os.makedirs(pdir)
    subprocess.run(["pdftoppm", "-r", "110", "-jpeg", "-jpegopt", "quality=82", dst, f"{pdir}/page"], check=True)
    for k, old in enumerate(sorted(os.listdir(pdir)), 1):
        new = f"page-{k:03d}.jpg"
        if old != new:
            os.rename(f"{pdir}/{old}", f"{pdir}/{new}")
    pages = len(os.listdir(pdir))
    subprocess.run(["pdftoppm", "-r", "72", "-jpeg", "-jpegopt", "quality=80", "-f", "1", "-l", "1",
                    "-scale-to", "480", dst, "/tmp/emrep"], check=True)
    got = sorted(f for f in os.listdir("/tmp") if f.startswith("emrep"))
    shutil.copyfile(f"/tmp/{got[0]}", f"{ROOT}/thumbs/{fid}.jpg")
    for f in got:
        os.remove(f"/tmp/{f}")
    old_name, old_size = row["name"], row["size"]
    row["name"] = name
    row["size"] = os.path.getsize(dst)
    row["pages"] = pages
    print(f"{fid}\n   {old_name} ({old_size}) -> {name} ({row['size']}), {pages} pages")

json.dump(cat, open(f"{ROOT}/catalogue.json", "w"), ensure_ascii=False, separators=(",", ":"))
print("catalogue written")
