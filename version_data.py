#!/usr/bin/env python3
"""Copy every data file to a name that carries the build, so a cached copy of
the old one can never be served for a new deploy. Nothing is deleted."""
import re, shutil, pathlib

# The page asks for its data at the build's own version, the same string bust.py
# puts in the meta tag (stamp + short js hash + short css hash), so read it back
# from index.html instead of recomputing it here.
import re
_m = re.search(r'<meta name="build" content="([^"]*)">', pathlib.Path("index.html").read_text(encoding="utf-8"))
BUILD = _m.group(1) if _m else pathlib.Path("BUILD").read_text(encoding="utf-8").strip()
FILES = [
    "catalogue.json",
    "data/timetable.json",
    "data/finals.json",
    "data/plan.json",
    "games/questions.json",
    "english/words.json",
]
for rel in FILES:
    src = pathlib.Path(rel)
    if not src.exists():
        continue
    dst = src.with_name(src.name[:-5] + "." + BUILD + ".json")
    shutil.copyfile(src, dst)
    print("versioned", dst)
