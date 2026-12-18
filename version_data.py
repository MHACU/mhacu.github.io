#!/usr/bin/env python3
"""Copy every data file to a name that carries the build, so a cached copy of
the old one can never be served for a new deploy. Nothing is deleted."""
import re, shutil, pathlib

BUILD = pathlib.Path("BUILD").read_text(encoding="utf-8").strip()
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
