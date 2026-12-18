#!/usr/bin/env python3
"""The two ACU Mechanics finals held only as scanned page images, typeset:
Fall 2016 and Fall 2019. The paper in its own order, each figure cropped
from the scan, and a plain note wherever the scan or the paper leaves
something unsettled. Neither sitting has an answer key in the material we
hold, so no answers appear on these sheets."""
import os
import sys

sys.path.insert(0, "/tmp/acu-library-work")
from typeset_sheets import sheet

FIG = "/tmp/figs"

PROV = ("Retyped from the two scanned pages in this folder, in the paper's own order, with every "
        "figure cropped from the scan itself. No answer key for this sitting is in the material we "
        "hold, so no answers appear on this sheet: each question is left exactly as the paper asks "
        "it. Where the scan is not legible, or the paper itself is unclear, this sheet says so "
        "instead of filling it in.")

F2016 = [
    ("p", PROV),
    ("table", [["Course", "BSE005n · Mechanics I (Statics)"],
               ["Sitting", "Final exam · Fall 2016"],
               ["Institution", "Ahram Canadian University · Faculty of Engineering"],
               ["Time", "Two hours"],
               ["Full mark", "40 points"],
               ["Paper", "Two pages · five problems · “Solve the following problems”"]]),

    ("h", "Problem 1"),
    ("qfig", ("The shown two cylinders are held as shown by means of a spring CE and cables CD, CB "
              "and BA.<br/>"
              "i) Draw the free body diagrams of points B and C.<br/>"
              "ii) Write the equations of equilibrium.<br/>"
              "iii) Find the tensions in the cables AB, BC, CD and in the spring CE.<br/>"
              "iv) Find the elongation in the spring CE.",
              FIG + "/16p1-f1.png", 0.44)),
    ("note", "The figure gives k = 450 N/m, W1 = 100 N and W2 = 300 N, and the two slopes: AB on a "
             "1 : 1 triangle at A, CD on a 3 : 4 triangle at D. No lengths are printed for the cables."),

    ("pb", None),
    ("h", "Problem 2"),
    ("qfig", ("The cylinder shown of weight W is supported by two cables AB, AC and a light rod AD as "
              "shown.<br/>"
              "a) Draw the free body diagram of point A.<br/>"
              "b) Locate the points and represent each force acting at A by its rectangular components.<br/>"
              "c) Write the equations of equilibrium of point A.<br/>"
              "d) If the tension in the cable AB is 1050 N, determine the tension in cable AC, the force "
              "in the rod AD and the weight W.",
              FIG + "/16p1-f2.png", 0.44)),
    ("note", "The coordinates are handwritten on the scan, not printed. Three can be read: B(−4, 0, 6), "
             "A(0, 12, 0), D(0, 0, −16). The annotation written beside C cannot be read and is not "
             "reproduced here. The printed dimensions on the figure are 4 m, 6 m, 12 m, 16 m, and 9 m "
             "along AC."),

    ("h", "Problem 3"),
    ("qfig", ("The shown beam ABC is supported by a hinge at A and a roller at B. The weight W = 300 N is "
              "suspended by a cable CD which is attached to the beam at C and passing over a fixed smooth "
              "pulley at D as shown.<br/>"
              "i) Draw the free body diagram of the beam.<br/>"
              "ii) Write the equations of equilibrium.<br/>"
              "iii) Calculate the reactions at A and B.",
              FIG + "/16p1-f3.png", 0.46)),

    ("pb", None),
    ("h", "Problem 4"),
    ("qfig", ("The shown truss is loaded by three forces and is supported by a hinge at A and roller at B "
              "as shown.<br/>"
              "i) Determine the reaction components of the supports at A and B.<br/>"
              "ii) Determine the internal forces in each member and state if it is tension or compression.",
              FIG + "/16p2-f4.png", 0.46)),

    ("h", "Problem 5"),
    ("qfig", ("For the shown shaded lamina, if the mass densities are: ρ1 = 2 kg/m², ρ2 = 3 kg/m², and,<br/>"
              "i) Determine the total mass of the lamina.<br/>"
              "ii) Locate its center of mass G.",
              FIG + "/16p2-f5.png", 0.38)),
    ("note", "The paper's own closing line on the second page is “GOOD LUCK”."),
]

F2019 = [
    ("p", PROV),
    ("table", [["Course", "BSE005n · Mechanics I (Statics)"],
               ["Sitting", "Final exam · Fall 2019"],
               ["Institution", "Ahram Canadian University · Faculty of Engineering"],
               ["Time", "Two hours"],
               ["Full mark", "40 points"],
               ["Paper", "Two pages · six problems · “Answer the following problems”"]]),

    ("h", "Problem 1"),
    ("qfig", ("Determine the tension developed in each cord, CA, CB, CD, DE and DF, for the equilibrium "
              "of the 20 kg lamp.",
              FIG + "/19p1-f1.png", 0.44)),
    ("note", "The scan carries a red “2.2” written above this figure. It is not part of the question, the "
             "paper does not say what it is, and it is not reproduced here."),

    ("h", "Problem 2"),
    ("qfig", ("Determine the tension in each cord, AB, AC and AD, used to support the 100 kg crate, i.e. "
              "equilibrium case.<br/>"
              "What is the extension in the spring of k = 1.5 kN/m ?",
              FIG + "/19p1-f2.png", 0.44)),
    ("note", "The spring sits on the cord AB in the figure. The angles printed at A are 60°, 120° and 135°, "
             "and the dimensions are 2 m, 1 m and 2 m."),

    ("h", "Problem 3"),
    ("qfig", ("i) Replace the shown loading system by an equivalent force and couple at point O, i.e. "
              "<b>R</b> and <b>M</b>O.<br/>"
              "ii) Can this system be reduced to a single force? Where it can be from point O, i.e. the "
              "shortest distance from point O.",
              FIG + "/19p1-f3.png", 0.44)),
    ("note", "The figure carries a 3 kN·m couple at O, a 6 kN force at A on a 5 : 12 : 13 triangle and a "
             "4 kN force at 60°, with 5 m, 4 m, 4 m, 3 m and 3 m dimensions. The scan does not say which "
             "way the couple turns; the arrow on the scan is drawn counter-clockwise."),

    ("h", "Problem 4"),
    ("qfig", ("Determine the vertical and horizontal components of the reactions at supports A and B.",
              FIG + "/19p2-f4.png", 0.46)),
    ("note", "The 400 N force at B is drawn 15° from the vertical, and its label is partly cut by "
             "the page edge on the scan. The support at A is drawn on a 3 : 4 : 5 triangle."),

    ("pb", None),
    ("h", "Problem 5"),
    ("qfig", ("i) Discuss the stability of the shown truss.<br/>"
              "i) Identify the zero-force members for the shown truss. And why?<br/>"
              "ii) After removing the zero-force members, redraw the truss in your answer sheet.<br/>"
              "iii) Determine the external reactions at supports A and E.<br/>"
              "iv) Determine the internal forces in the remaining members and state which members are in "
              "tension or compression.",
              FIG + "/19p2-f5.png", 0.42)),
    ("note", "The paper labels two items “i)” in a row; the labels are kept as printed. The load is 6 kN "
             "down at C, the panels are 1.5 m wide, and the two storeys are 2 m each."),

    ("h", "Problem 6"),
    ("qfig", ("Determine the center of mass of the shown shaded lamina, given that:<br/>"
              "– for the triangle part ρ = 2 kg/m²<br/>"
              "– for the remaining shaded area ρ = 1 kg/m²",
              FIG + "/19p2-f6.png", 0.40)),
    ("note", "The lamina is 12 m wide, 8 m and 6 m high in its two parts, with a 6 m hole."),
]

if __name__ == "__main__":
    os.makedirs("/tmp/build", exist_ok=True)
    sheet("/tmp/build/mech-final-2016.pdf",
          "Mechanics I (Statics) — Final, Fall 2016",
          "BSE005n · Ahram Canadian University · Faculty of Engineering · Basic Sciences Dept.",
          F2016, "Mechanics (BSE005n) · final exam Fall 2016 · retyped")
    sheet("/tmp/build/mech-final-2019.pdf",
          "Mechanics I (Statics) — Final, Fall 2019",
          "BSE005n · Ahram Canadian University · Faculty of Engineering · Basic Sciences Dept.",
          F2019, "Mechanics (BSE005n) · final exam Fall 2019 · retyped")
