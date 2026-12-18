#!/usr/bin/env python3
"""The handwritten key bound with the Thermochemistry paper, typed: only the
answers whose working matches the printed question, with every gap stated."""
import sys, os
sys.path.insert(0, "/tmp/acu-library-work")
from typeset_sheets import sheet

BLOCKS = [
    ("p", "This is the handwritten key that sits behind the Thermochemistry past exam paper, typed from "
          "the seven ruled pages that follow the printed paper in the same file. Every answer below is the "
          "answer written there; nothing has been worked out here. The key's own numbering drifts from the "
          "printed paper's in places, so each answer is placed under the question its working actually "
          "answers, and the parts that do not line up are listed at the end instead of being forced into "
          "place."),

    ("h", "Section 1 · Multiple choice"),
    ("p", "The key marks an option for four of these questions. The rest carry working but no circled "
          "option, or no line at all."),
    ("pair", [("2 · the PV graph", "c) the line that stays straight through the origin")]),
    ("pair", [("3 · CO₂ + 3 H₂ → CH₃OH + H₂O", "a) 1 mol · the key balances 2 and 3 to 1")]),
    ("pair", [("4 · fixed mass at absolute T", "c) no change · m and n stay constant")]),
    ("pair", [("8 · ethyl vinyl ketone, O₂", "a) 6.5 · balanced as 4 CO₂ and 4 H₂O")]),
    ("note", "Question 1 has working only (pV = nRT) and no option circled. Questions 5, 6, 7, 9 and 10 "
             "carry no option that can be read as an answer, so they are left out rather than filled in."),

    ("h", "Section 2 · True or false"),
    ("tf", [["51", "False", ""], ["52", "True", ""], ["53", "False", ""], ["54", "True", ""],
            ["55", "False", ""], ["56", "True", ""], ["57", "False", ""], ["58", "True", ""],
            ["59", "False", ""], ["60", "True", ""]]),

    ("h", "Section 3 · Fill in the blanks"),
    ("p", "These are the six whose working answers the printed question. Each is given with the question "
          "it answers, because the key's numbers run one behind the paper's from about the glucose question on."),

    ("q", "101 · litres of NO₂ from the printed reaction"),
    ("a", "V = 1.09 litre · T = 298 K · P = 0.0215 atm. The middle digit of the volume is faint in the "
          "scan; it reads as 1.0_9."),

    ("q", "102 · density of carbon dioxide at 0.99 atm and 100 °C"),
    ("a", "ρ = 1.095 g/litre · from ρ = PM/RT with M = 44."),

    ("q", "103 · Graham's law, the missing word"),
    ("a", "inversely proportional."),

    ("q", "107 · glucose burned in air (the key labels this one 106)"),
    ("a", "a) C₆H₁₂O₆ + 12 (O₂ + 3.76 N₂) → 6 CO₂ + 12 H₂O + 45.12 N₂"),
    ("a", "b) mass of air = 1728 g"),
    ("a", "c) exhaust volume from V = nRT/P with T = 303 K and P = 740/760 atm"),
    ("a", "d) partial pressure of CO₂ = 0.16 atm = 123.38 mmHg"),

    ("q", "108 · calorific value of pentane (the key labels this one 107)"),
    ("a", "12 Kcal/g · the key takes q C₅H₁₂ = −859 and divides by 5×12 + 12."),

    ("q", "109 · mass of oxygen to burn sucrose (the key labels this one 108)"),
    ("a", "384 g · C₁₂H₂₂O₁₁ + 12 O₂ → 12 CO₂ + 11 H₂O, so 12 × 32."),

    ("h", "What is not here, and why"),
    ("p", "The printed paper and the key are not one paper. Two of the scan's printed pages carry different "
          "Section 1 sets: one opens with the inversely proportional pairs, the PV graph and the methanol "
          "equation, the other with the heat of formation of methane and the combustion questions. The key "
          "follows the first for questions 1 to 4 and the second from about 7 onwards."),
    ("p", "Left out because the working answers a different question from the printed one: questions 104, "
          "105 and 106 (the key works a diffusion ratio, a mole ratio and a second glucose balance there), "
          "and questions 110 to 113 (the key works heats of combustion of methane and butane, while the "
          "printed paper asks about real gases, the humidity box, the compressibility factor and the "
          "biodiesel diagram)."),
    ("note", "Chemistry (BSE008n) · Thermochemistry past exam paper · handwritten key, typed · "
             "answers as written, gaps stated"),
]

if __name__ == "__main__":
    os.makedirs("/tmp/build", exist_ok=True)
    sheet("/tmp/build/thermo-key.pdf",
          "Thermochemistry paper · handwritten key, typed",
          "BSE008n · the key bound with the paper · answers as written, gaps stated",
          BLOCKS, "Chemistry (BSE008n) · Thermochemistry paper, handwritten key")
