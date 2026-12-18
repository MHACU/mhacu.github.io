#!/usr/bin/env python3
"""Repoint the rows whose Google Docs links no longer resolve at the live copies.

Nothing is deleted: each entry keeps its name, label and place in the page; only
the id and the three URLs move to the copy that answers a signed-out visitor.
"""
import json, re, subprocess, sys, html

CAT = "catalogue.json"
CANDS = "/tmp/cands.jsonl"

# old id -> (search key used to collect candidates, kind we want)
PLAN = [
    ("1B4Mn_QEehTVw0Oy8HKyTY9c7EcO2Nl-hUzyGzvPxegw", "Mechanics Revision Sheet 01", "doc"),
    ("1jknxPXci_GH1f9-r7WD5DZUGh-W_uwWqIt2swNwXCGo", "Mechanics Revision Sheet 02", "doc"),
    ("1fJqKcEGXK-HDj2acwkU3N6Qw69kH5rngG3p-e5EaFmU", "Mechanics Revision Sheet 03", "doc"),
    ("1ULMrLsvIv5e5qaBdOs9L-mc55YuyrV4zXfJiSZyxr-Q", "Revision Sheet 04", "doc"),
    ("1tfEWZg9mPkunBunZf8lniNBKhf-mOTHfTdg9Hm-rkmw", "Question bank with full solutions - Mechanics", "pdf"),
    ("1KIARN2IIRe7HFSA5nVKSqBntKYXS8Ds6jkXJNkuLsC0", "Centroid of Composite Bodies - Solved", "doc"),
    ("1hvJfNpeCUF-NMThTzIYkgr_nzj7eGsuvIECy088o3fs", "ACU Mechanics Final Fall 2025-2026", "doc"),
    ("1BNJXQP2kGZQOyWxz4PXRaw0UVxVqayY9FVJ5X034TCM", "Course Dashboard — Mechanics", "doc"),
    ("1HY8408RVLY8k_OtnSwZ8y_oXgRbanDWANk5vAUCWVF8", "Course Dashboard — Math", "doc"),
    ("11LUumzPOuCdjgFoNOii_v1OENkU2kuQDeNMjiyp8oSo", "Rapid-fire quiz game", "doc"),
    ("1fiUHA6s51pjSWNGBHQb5OOU_JdKlJzuXrTJT53kN92o", "Course Dashboard — Ethics", "doc"),
    # the Physics row is not a lost document: the id is a PDF behind a /document/ URL
    ("10tv1kUDEDIol6ejnUxUYJXfGAiEvJiGX", "PHYSICS_PDF", "pdf"),
]

PHYSICS_ID = "10tv1kUDEDIol6ejnUxUYJXfGAiEvJiGX"


def urls(fid, kind):
    if kind == "pdf":
        return ("https://drive.google.com/file/d/%s/view" % fid,
                "https://drive.google.com/file/d/%s/preview" % fid,
                "https://drive.usercontent.google.com/download?id=%s&export=download&confirm=t" % fid)
    return ("https://docs.google.com/document/d/%s/edit" % fid,
            "https://drive.google.com/file/d/%s/preview" % fid,
            "https://drive.usercontent.google.com/download?id=%s&export=download&confirm=t" % fid)


def probe(fid, kind):
    url = urls(fid, kind)[0]
    out = subprocess.run(["curl", "-sS", "-o", "/tmp/probe.html", "-w", "%{http_code}", "-L", url],
                         capture_output=True, text=True).stdout.strip()
    try:
        body = open("/tmp/probe.html", encoding="utf-8", errors="replace").read()
    except OSError:
        body = ""
    m = re.search(r"<title>(.*?)</title>", body, re.S)
    title = html.unescape(m.group(1)).strip() if m else ""
    return out, title


def main(apply):
    cat = json.load(open(CAT, encoding="utf-8"))
    cands = {}
    for line in open(CANDS, encoding="utf-8"):
        r = json.loads(line)
        cands.setdefault(r["key"], []).append(r)

    entries = {}

    def walk(o, path):
        if isinstance(o, dict):
            if o.get("id") in {p[0] for p in PLAN}:
                entries[o["id"]] = (path, o)
            for k, v in o.items():
                walk(v, path + "/" + str(k))
        elif isinstance(o, list):
            for i, v in enumerate(o):
                walk(v, path + "[%d]" % i)

    walk(cat, "")
    print("entries found:", len(entries), "of", len(PLAN))

    rows = []
    for old, key, kind in PLAN:
        if old not in entries:
            print("MISSING ENTRY", old)
            continue
        path, ent = entries[old]
        if key == "PHYSICS_PDF":
            chosen = {"id": PHYSICS_ID, "name": ent["name"], "size": ent.get("size"), "n": 1}
        else:
            want_mime = "application/pdf" if kind == "pdf" else "application/vnd.google-apps.document"
            pool = [c for c in cands.get(key, []) if not c["trashed"] and c["shared"] and c["mime"] == want_mime]
            pool.sort(key=lambda c: (c["mod"] or "", c["name"] == ent["name"], c["size"] or 0), reverse=True)
            if not pool:
                print("NO CANDIDATE", key)
                continue
            best = pool[0]
            chosen = {"id": best["id"], "name": best["name"], "size": best["size"], "n": len(pool),
                      "mod": best["mod"]}
        code, title = probe(chosen["id"], kind)
        ok = code == "200"
        rows.append((key, old, chosen, code, title, ok))
        print("%-6s %-46s %s copies=%s http=%s title=%r" % (
            "OK" if ok else "FAIL", key, chosen["id"], chosen["n"], code, title[:70]))

    if not apply:
        return
    if not all(r[5] for r in rows) or len(rows) != len(PLAN):
        print("NOT APPLYING: not every row answered 200 signed-out")
        return
    for key, old, chosen, code, title, ok in rows:
        path, ent = entries[old]
        kind = [p[2] for p in PLAN if p[0] == old][0]
        w, p, d = urls(chosen["id"], kind)
        ent["id"] = chosen["id"]
        ent["web"], ent["preview"], ent["download"] = w, p, d
        if chosen.get("size"):
            ent["size"] = chosen["size"]
        if kind == "pdf":
            ent.update({"ext": "pdf", "kind": "pdf", "label": "PDF", "mime": "application/pdf"})
        print("repointed", path, old, "->", chosen["id"])
    json.dump(cat, open(CAT, "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
    print("catalogue written")


if __name__ == "__main__":
    main("--apply" in sys.argv)
