#!/usr/bin/env python3
"""The three English model papers (LNG001n), retyped from each model's
explained-solutions document: the question and its four options exactly as
that document prints them, with the answers, the reasons and the rules left
out. No standalone paper PDF for these models exists in the Drive or on the
site, so this is what the paper is built from, and each sheet says so."""
import os
import re
import subprocess
import sys

sys.path.insert(0, "/tmp/acu-library-work")
from typeset_sheets import sheet

SRC = "/tmp/acu-library-work/files/eng-solutions"
MODELS = [
    (1, "1wOpc-0YD0O0wIjXrRxZKidOiEC7hmf3W"),
    (2, "1nx7NBuFAlhwJtZiQb-sCyxnaJ7H4q-1a"),
    (3, "1Cdp1sQIO8NDtWP8-jqU20ptwX3_dix0P"),
]
SECTIONS = [(1, 14, "Grammar"), (15, 28, "Vocabulary"), (29, 40, "Reading")]


def esc(s):
    return (s.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;"))


def parse(pdf):
    txt = subprocess.run(["pdftotext", pdf, "-"], capture_output=True, text=True, check=True).stdout
    lines = [l.rstrip() for l in txt.splitlines()]
    items = {}
    cur = None
    opt = None
    for l in lines:
        m = re.match(r"^(\d{1,2})\.\s+(.*)$", l)
        if m and 1 <= int(m.group(1)) <= 40:
            n = int(m.group(1))
            if n in items:
                continue
            cur = {"n": n, "stem": m.group(2).strip(), "opts": {}}
            items[n] = cur
            opt = None
            continue
        m = re.match(r"^\(([abcd])\)\s*(.*)$", l)
        if m and cur is not None:
            opt = m.group(1)
            cur["opts"][opt] = m.group(2).strip()
            continue
        if re.match(r"^Rule:", l) or l.strip() == "":
            opt = None
    missing = [n for n in range(1, 41) if n not in items or len(items[n]["opts"]) != 4]
    return [items[n] for n in sorted(items)], missing


def blocks_for(model, items):
    b = [
        ("p", "This is the paper, not the key: the question and its four options as the explained-solutions "
              "document for this model prints them, with the answers, the reasons and the rules left out."),
        ("table", [["Course", "LNG001n · English Language (1)"],
                   ["Paper", f"Model {model} · 40 multiple-choice questions"],
                   ["Sections", "Grammar 1-14 · Vocabulary 15-28 · Reading 29-40"],
                   ["Time", "60 minutes"],
                   ["Full mark", "40 marks"],
                   ["Source", "Retyped from the model's explained-solutions document"]]),
        ("note", "No standalone paper PDF for this model exists in the Drive or on the site, so this sheet is "
                 "built from the explained-solutions document, which prints every question with all four options "
                 "in the paper's own order. Nothing is added and no wording is changed. The answers are in the "
                 "model's key and in the explained solutions, both on the English page."),
    ]
    for lo, hi, name in SECTIONS:
        b.append(("h", f"{name} · questions {lo} to {hi}"))
        for it in items:
            if not (lo <= it["n"] <= hi):
                continue
            o = it["opts"]
            b.append(("qopt", (f"<b>{it['n']}.</b> &nbsp;{esc(it['stem'])}",
                               [f"(a) {esc(o.get('a',''))}", f"(b) {esc(o.get('b',''))}",
                                f"(c) {esc(o.get('c',''))}", f"(d) {esc(o.get('d',''))}"])))
    return b


if __name__ == "__main__":
    os.makedirs("/tmp/build", exist_ok=True)
    for n, fid in MODELS:
        items, missing = parse(f"{SRC}/{fid}.pdf")
        print(f"model {n}: {len(items)} items, missing/incomplete {missing}")
        path = f"/tmp/build/eng-model-{n}.pdf"
        sheet(path, f"English Language (1) — Model {n}",
              "LNG001n · Ahram Canadian University · 40 questions · 60 minutes",
              blocks_for(n, items), f"English (LNG001n) · Model {n} · the paper, retyped from its explained solutions")
