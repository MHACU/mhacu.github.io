#!/usr/bin/env python3
"""Install the typed 05 sheet: file, page images, thumbnail, catalogue row."""
import json, os, shutil, subprocess

ID = "1GBgzYOHCGC3rQJiaDF_AJs712QHgWdtF"
SRC = "/tmp/build/s05-sheet.pdf"
ROOT = "/tmp/acu-library-work"
NAME = "05b - Chemistry - 05 sheet - gas laws and stoichiometry - answers typed (gaps stated) 📄.pdf"

os.makedirs(f"{ROOT}/files/chem", exist_ok=True)
pdf = f"{ROOT}/files/chem/{ID}.pdf"
shutil.copyfile(SRC, pdf)

pdir = f"{ROOT}/pages/{ID}"
if os.path.isdir(pdir): shutil.rmtree(pdir)
os.makedirs(pdir)
subprocess.run(["pdftoppm", "-r", "110", "-jpeg", "-jpegopt", "quality=82", pdf,
                f"{pdir}/page"], check=True)
pages = sorted(os.listdir(pdir))
os.makedirs(f"{ROOT}/thumbs", exist_ok=True)
subprocess.run(["pdftoppm", "-r", "72", "-jpeg", "-jpegopt", "quality=80", "-f", "1", "-l", "1",
                "-scale-to", "480", pdf, "/tmp/s05thumb"], check=True)
th = [f for f in os.listdir("/tmp") if f.startswith("s05thumb")][0]
shutil.copyfile(f"/tmp/{th}", f"{ROOT}/thumbs/{ID}.jpg")

cat = json.load(open(f"{ROOT}/catalogue.json"))
g = cat["subjects"][3]["sections"][1]["groups"][0]["files"]
i = next(n for n, it in enumerate(g) if it["id"] == "1J4ZcJ8MIfQ9872BURvbcZsvETNvAoiOf")
row = {
    "id": ID,
    "name": NAME,
    "ext": "pdf",
    "kind": "pdf",
    "label": "PDF",
    "mime": "application/pdf",
    "date": "2026-12-18",
    "date_label": "18 Dec 2026",
    "web": f"./files/chem/{ID}.pdf",
    "size": os.path.getsize(pdf),
    "group": "",
    "download": f"./files/chem/{ID}.pdf",
    "preview": f"./files/chem/{ID}.pdf",
    "thumb": f"thumbs/{ID}.jpg",
    "pages": len(pages),
    "local": True,
    "lec": 3,
    "lecHow": "topic",
    "lrank": 4,
}
g.insert(i + 1, row)
json.dump(cat, open(f"{ROOT}/catalogue.json", "w"), ensure_ascii=False, separators=(",", ":"))
print("inserted at", i + 1, "pages", len(pages), "size", row["size"], "thumb", os.path.getsize(f"{ROOT}/thumbs/{ID}.jpg"))
