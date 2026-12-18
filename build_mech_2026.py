#!/usr/bin/env python3
"""The third ACU Mechanics final held only as photographs: Fall 2025-2026.
The paper in its own order, each figure cropped from the photographs, and
the answers that the worked-solutions document for this sitting actually
gives. Two of the four questions are declined by that document because the
photographs do not show enough; the sheet says so and stops there."""
import os
import sys

sys.path.insert(0, "/tmp/acu-library-work")
from typeset_sheets import sheet

FIG = "/tmp/figs"

PROV = ("Retyped from the two photographed pages in this folder, in the paper's own order, with every "
        "figure cropped from the photographs themselves. This sitting has a worked-solutions document, "
        "and every answer and every line of working on this sheet is that document's, not mine: nothing "
        "here is solved independently of it, and where the document declines a question this sheet says "
        "so and stops there. Where the photograph is not legible, the note says what could not be read "
        "rather than filling it in.")

P2026 = [
    ("p", PROV),
    ("table", [["Course", "BSE 005 · Mechanics – 1"],
               ["Sitting", "Final exam · Semester Fall 2025-2026"],
               ["Department", "Basic Sciences · College of Engineering"],
               ["Institution", "Ahram Canadian University"],
               ["Examiner", "Prof. abdel-Nasser"],
               ["Exam date", "15 / 1 / 2026 · two hours"],
               ["Full mark", "40 points"],
               ["Paper", "Two pages · four questions · 8 + 6 + 16 + 10 points"]]),

    ("h", "Question 1 (8 points)"),
    ("q", "A particle is in equilibrium when loaded by the following four forces:<br/>"
          "&nbsp;&nbsp;&nbsp;&nbsp;<b>F</b><sub>1</sub> = 100 <b>i</b> + 150 <b>j</b> − 120 <b>k</b> "
          "&nbsp;N<br/>"
          "&nbsp;&nbsp;&nbsp;&nbsp;<b>F</b><sub>2</sub> = 200 N, 120°, 45°, 60°<br/>"
          "&nbsp;&nbsp;&nbsp;&nbsp;<b>F</b><sub>3</sub> = F<sub>3x</sub> <b>i</b> + "
          "F<sub>3y</sub> <b>j</b> + F<sub>3z</sub> <b>k</b> &nbsp;N<br/>"
          "<b>F</b><sub>4</sub> has a magnitude of 300 N and its direction is connected between point "
          "A(0, 0, 0) and point B(−3, −5, 2).<br/>"
          "Calculate the third force (F<sub>3</sub>) as a vector, magnitude and direction angles."),
    ("a", "<b>Answer</b> &nbsp; F<sub>3</sub> = 146 <b>i</b> − 48.1 <b>j</b> − 77.3 <b>k</b> N · "
          "|F<sub>3</sub>| = 172 N · α = 31.9°, β = 106.2°, γ = 116.7°"),
    ("w", "F<sub>2</sub> from its direction angles: 200 (cos 120° <b>i</b> + cos 45° <b>j</b> + "
          "cos 60° <b>k</b>) = (−100.0, 141.42, 100.0) N.<br/>"
          "F<sub>4</sub> along AB: r<sub>AB</sub> = (−3, −5, 2) m, |r<sub>AB</sub>| = √38 = 6.164 m, "
          "u<sub>AB</sub> = (−0.4867, −0.8111, 0.3244), F<sub>4</sub> = 300 u<sub>AB</sub> = "
          "(−146.00, −243.33, 97.33) N.<br/>"
          "Equilibrium: F<sub>1</sub> + F<sub>2</sub> + F<sub>4</sub> = (−146.00, 48.09, 77.33) N, so "
          "F<sub>3</sub> = −(F<sub>1</sub> + F<sub>2</sub> + F<sub>4</sub>) = (146.00, −48.09, −77.33) N.<br/>"
          "|F<sub>3</sub>| = √29609 = 172.1 N · cos α = 0.8485, cos β = −0.2795, cos γ = −0.4494."),
    ("note", "The document's own warning, kept because it is this question's real trap: the unit vector "
             "runs from A to B, and taking it the other way flips every sign in F<sub>4</sub>; the "
             "direction angles in F<sub>2</sub> take cosines, not sines."),
    ("note", "The photograph carries a small pencil sketch of x–y–z axes with two angles written on it at "
             "the top right of this question. The document says the question has no figure and does not use "
             "the sketch, so it is not reproduced here."),

    ("h", "Question 2 (6 points)"),
    ("qfig", ("The shown beam is supported by a pin at A and a roller at B. Calculate the reactions at each "
              "support.",
              FIG + "/26p1-q2.png", 0.46)),
    ("a", "<b>Answer</b> &nbsp; A<sub>x</sub> = 601 N to the left · A<sub>y</sub> = 494 N up · "
          "B<sub>y</sub> = 1307 N up"),
    ("w", "850 N at 45°: F<sub>x</sub> = 850 cos 45° = 601.0 N to the right, F<sub>y</sub> = 850 sin 45° = "
          "601.0 N down.<br/>"
          "Moments about A, clockwise positive: 601.0 (2.0) + 1200 (4.5) + 3200 = B<sub>y</sub> (7.5), so "
          "9802.1 = 7.5 B<sub>y</sub> and B<sub>y</sub> = 1306.9 N.<br/>"
          "ΣF<sub>y</sub>: A<sub>y</sub> = 1801.0 − 1306.9 = 494.1 N. &nbsp;ΣF<sub>x</sub>: "
          "A<sub>x</sub> = −601.0 N, i.e. 601 N to the left."),
    ("note", "The document's warnings: the 3.2 kN·m couple is 3200 N·m before it is added, and its "
             "direction is taken clockwise as the figure draws it. Were the couple counter-clockwise, "
             "B<sub>y</sub> = 454 N and A<sub>y</sub> = 1347 N."),
    ("note", "The pen answers on the photograph (A<sub>y</sub> = 875.61 N, B<sub>y</sub> = −841.31 N) do not "
             "pass a check: they add to 34 N vertically against a total downward load of 1801 N, so they fail "
             "ΣF<sub>y</sub> whatever the arithmetic. The answer above is the document's, and the pen answers "
             "are not reproduced on the figure."),

    ("h", "Question 3 (16 points)"),
    ("qfig", ("Calculate the force in each member of the shown truss, then determine is it in tension or "
              "compression.",
              FIG + "/26p2-q3.png", 0.50)),
    ("note", "<b>No answer is given here, and none can be traced to the document.</b> The worked-solutions "
             "document declines this question. Its reason, in its own terms: the members and the loads are "
             "clear — 20 kN at A, 10 kN at B, top chord 6 m + 6 m, bottom nodes at 3 m and 9 m, height 4 m — "
             "but the supports are not visible anywhere on the photograph, at A, at C or at the lower "
             "corners. Without the supports the reactions cannot be found, and without the reactions every "
             "member force would be a guess. Sixteen marks are not a place to guess. The question stands as "
             "the paper prints it."),
    ("note", "The pencil marks inside the truss are annotations on the photograph, not printed on the paper, and "
             "they are left visible on the figure as found. The red stain over the question number is a mark "
             "on the photograph."),

    ("pb", None),
    ("h", "Question 4 (10 points)"),
    ("q", "Determine the center of gravity (center of mass) of the following."),
    ("qfig", ("<b>(a) Frame</b>", FIG + "/26p2-q4a.png", 0.52)),
    ("note", "<b>No answer is given for the frame, and the document declines it too.</b> The dimensions 50, "
             "80, 90, 20 and 50 are legible, but which lines are the members is not, and the document says "
             "it cannot tell where the 20 and the 50 are measured from. It asks for a closer, straight-on "
             "photograph of the shape before it will fix the coordinates. The pen answers written beside the figure "
             "on the photograph (x = 69.70, y = 29) are left visible on the figure as found; they cannot be "
             "checked against anything the document states, so they are not adopted as an answer."),

    ("qfig", ("<b>(b) Lamina</b>", FIG + "/26p2-q4b.png", 0.50)),
    ("sp", "1.5"),
    ("a", "<b>Answer</b> &nbsp; A = 5.71 m² · x̄ = 1.95 m · ȳ = 0.90 m from the origin"),
    ("w", "Split into a polygon closed by the straight line from (1, 0) to (0, 1), and the piece cut out of "
          "it.<br/>"
          "Polygon: A = 6.000 m², x̄ = 1.889 m, ȳ = 0.889 m.<br/>"
          "Quarter circle: πR²/4 = 0.7854 m², centroid at 4R/3π = 0.4244 m on both axes. The triangle under "
          "the chord (0,0), (1,0), (0,1) is 0.500 m² at (0.333, 0.333). The piece cut out is the quarter "
          "circle less that triangle: A = 0.2854 m², x̄ = ȳ = (0.7854 × 0.4244 − 0.5000 × 0.3333) / 0.2854 "
          "= 0.584 m.<br/>"
          "Subtract: A = 6.000 − 0.2854 = 5.715 m² · x̄ = (6.000 × 1.889 − 0.2854 × 0.584) / 5.715 = "
          "1.954 m · ȳ = (6.000 × 0.889 − 0.2854 × 0.584) / 5.715 = 0.904 m."),
    ("note", "The document's warnings: the quarter circle is cut out of the material, so its sign is "
             "negative — adding it instead gives A = 6.29 m², x̄ = 1.83 m, ȳ = 0.88 m — and the straight "
             "chord is not part of the shape, so what is removed is the segment, not the whole quarter "
             "circle."),
    ("note", "The pen answers on the photograph (x<sub>c</sub> = 1.352, y<sub>c</sub> = 0.714) are left visible on "
             "the figure as found. They do not agree with the document's, and the document does not mention "
             "them. Both are stated here as they are; nothing on this sheet resolves the difference."),
    ("note", "The paper's own closing line on the second page is “GOOD LUCK”."),
]

if __name__ == "__main__":
    os.makedirs("/tmp/build", exist_ok=True)
    sheet("/tmp/build/mech-final-2026.pdf",
          "Mechanics I (Statics) — Final, Fall 2025-2026",
          "BSE 005 · Ahram Canadian University · Faculty of Engineering · Basic Sciences Dept.",
          P2026, "Mechanics (BSE 005) · final exam Fall 2025-2026 · retyped")
