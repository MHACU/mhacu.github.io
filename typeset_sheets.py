#!/usr/bin/env python3
"""Build the two replacement sheets: the Ethics scope note and the Physics
formula sheet, both typeset, so the screenshot and the notebook page can go."""
import os
from reportlab.lib.pagesizes import A4
from reportlab.lib.units import mm
from reportlab.lib import colors
from reportlab.lib.styles import ParagraphStyle
from reportlab.platypus import (BaseDocTemplate, Frame, PageTemplate, Paragraph,
                                Spacer, Table, TableStyle, KeepTogether, Image, PageBreak)
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont

F = "/usr/share/fonts/truetype/dejavu/"
pdfmetrics.registerFont(TTFont("DJS", F + "DejaVuSans.ttf"))
pdfmetrics.registerFont(TTFont("DJS-B", F + "DejaVuSans-Bold.ttf"))
pdfmetrics.registerFont(TTFont("DJS-O", F + "DejaVuSans-Oblique.ttf"))
pdfmetrics.registerFontFamily("DJS", normal="DJS", bold="DJS-B", italic="DJS-O", boldItalic="DJS-B")

INK = colors.HexColor("#16181d")
MUTED = colors.HexColor("#5b6270")
RULE = colors.HexColor("#d8dbe2")

TITLE = ParagraphStyle("t", fontName="DJS-B", fontSize=19, leading=24, textColor=INK, spaceAfter=2)
SUB = ParagraphStyle("s", fontName="DJS", fontSize=10.5, leading=15, textColor=MUTED, spaceAfter=10)
H = ParagraphStyle("h", fontName="DJS-B", fontSize=12, leading=16, textColor=INK, spaceBefore=14, spaceAfter=5)
BODY = ParagraphStyle("b", fontName="DJS", fontSize=10.5, leading=16, textColor=INK, spaceAfter=6)
NOTE = ParagraphStyle("n", fontName="DJS-O", fontSize=9, leading=13, textColor=MUTED, spaceBefore=10)
QUES = ParagraphStyle("q", fontName="DJS", fontSize=10.5, leading=16, textColor=INK,
                      spaceBefore=8, spaceAfter=2)
ANS = ParagraphStyle("a", fontName="DJS", fontSize=10, leading=15, textColor=colors.HexColor("#2f3a2f"),
                     leftIndent=10, spaceBefore=1, spaceAfter=1)
FORM = ParagraphStyle("f", fontName="DJS", fontSize=11, leading=18, textColor=INK)
OPT = ParagraphStyle("o", fontName="DJS", fontSize=9.5, leading=14, textColor=MUTED,
                     leftIndent=14, spaceAfter=1)
WORK = ParagraphStyle("w", fontName="DJS-O", fontSize=9.5, leading=14, textColor=MUTED,
                      leftIndent=14, spaceBefore=1, spaceAfter=2)


def sheet(path, title, subtitle, blocks, footer):
    doc = BaseDocTemplate(path, pagesize=A4,
                          leftMargin=22 * mm, rightMargin=22 * mm,
                          topMargin=20 * mm, bottomMargin=18 * mm,
                          title=title, author="mhACU")
    frame = Frame(doc.leftMargin, doc.bottomMargin, doc.width, doc.height, id="f")

    def deco(canv, d):
        canv.saveState()
        canv.setStrokeColor(RULE)
        canv.setLineWidth(0.7)
        canv.line(doc.leftMargin, A4[1] - 16 * mm, A4[0] - doc.rightMargin, A4[1] - 16 * mm)
        canv.setFont("DJS", 8)
        canv.setFillColor(MUTED)
        canv.drawString(doc.leftMargin, 12 * mm, footer)
        canv.drawRightString(A4[0] - doc.rightMargin, 12 * mm, "mhACU · Study Command Center")
        canv.restoreState()

    doc.addPageTemplates([PageTemplate(id="p", frames=[frame], onPage=deco)])
    story = [Paragraph(title, TITLE), Paragraph(subtitle, SUB)]
    for kind, text in blocks:
        if kind == "h":
            story.append(Paragraph(text, H))
        elif kind == "p":
            story.append(Paragraph(text, BODY))
        elif kind == "f":
            story.append(Paragraph(text, FORM))
        elif kind == "q":
            story.append(Paragraph(text, QUES))
        elif kind == "a":
            story.append(Paragraph(text, ANS))
        elif kind == "tf":
            t = Table([[Paragraph(r[0], FORM), Paragraph(r[1], BODY), Paragraph(r[2], FORM)]
                       for r in text],
                      colWidths=[doc.width * 0.06, doc.width * 0.86, doc.width * 0.08])
            t.setStyle(TableStyle([
                ("LEFTPADDING", (0, 0), (-1, -1), 0),
                ("RIGHTPADDING", (0, 0), (-1, -1), 6),
                ("TOPPADDING", (0, 0), (-1, -1), 2),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 2),
                ("VALIGN", (0, 0), (-1, -1), "TOP"),
                ("LINEBELOW", (0, 0), (-1, -2), 0.3, RULE),
            ]))
            story.append(t)
        elif kind == "opt":
            story.append(Paragraph(text, OPT))
        elif kind == "w":
            story.append(Paragraph(text, WORK))
        elif kind == "note":
            story.append(Paragraph(text, NOTE))
        elif kind == "pb":
            story.append(PageBreak())
        elif kind == "img":
            story.append(Image(text[0], width=doc.width * text[1]))
        elif kind == "qfig":
            html, path, frac = text
            im = Image(path)
            w = doc.width * frac
            h = im.imageHeight * w / im.imageWidth
            t = Table([[Paragraph(html, QUES), Image(path, width=w, height=h)]],
                      colWidths=[doc.width - w - 6 * mm, w + 6 * mm])
            t.setStyle(TableStyle([
                ("LEFTPADDING", (0, 0), (-1, -1), 0),
                ("RIGHTPADDING", (0, 0), (0, 0), 6),
                ("RIGHTPADDING", (1, 0), (1, 0), 0),
                ("TOPPADDING", (0, 0), (-1, -1), 2),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 4),
                ("VALIGN", (0, 0), (-1, -1), "TOP"),
            ]))
            story.append(t)
        elif kind == "qopt":
            stem, opts = text
            rows = [[Paragraph(stem, QUES), ""],
                    [Paragraph(opts[0], FORM), Paragraph(opts[1], FORM)],
                    [Paragraph(opts[2], FORM), Paragraph(opts[3], FORM)]]
            t = Table(rows, colWidths=[doc.width * 0.5, doc.width * 0.5])
            t.setStyle(TableStyle([
                ("SPAN", (0, 0), (1, 0)),
                ("LEFTPADDING", (0, 0), (-1, -1), 0),
                ("RIGHTPADDING", (0, 0), (0, -1), 10),
                ("TOPPADDING", (0, 0), (-1, -1), 1),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 1),
                ("BOTTOMPADDING", (0, 0), (-1, 0), 2),
                ("TOPPADDING", (0, 1), (-1, 1), 2),
                ("VALIGN", (0, 0), (-1, -1), "TOP"),
            ]))
            story.append(KeepTogether(t))
        elif kind == "sp":
            story.append(Spacer(1, float(text) * mm))
        elif kind == "pair":
            t = Table([[Paragraph(a, FORM), Paragraph(b, FORM)] for a, b in text],
                      colWidths=[doc.width * 0.5, doc.width * 0.5])
            t.setStyle(TableStyle([
                ("LEFTPADDING", (0, 0), (-1, -1), 0),
                ("RIGHTPADDING", (0, 0), (0, -1), 10),
                ("TOPPADDING", (0, 0), (-1, -1), 1),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 1),
                ("VALIGN", (0, 0), (-1, -1), "TOP"),
            ]))
            story.append(t)
        elif kind == "table":
            t = Table(text, colWidths=[doc.width * w for w in (0.34, 0.66)])
            t.setStyle(TableStyle([
                ("FONT", (0, 0), (-1, -1), "DJS", 10.5),
                ("TEXTCOLOR", (0, 0), (-1, -1), INK),
                ("TOPPADDING", (0, 0), (-1, -1), 4),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 4),
                ("LINEBELOW", (0, 0), (-1, -2), 0.4, RULE),
                ("VALIGN", (0, 0), (-1, -1), "TOP"),
            ]))
            story.append(t)
    doc.build(story)
    print("wrote", path, os.path.getsize(path), "bytes")


ETHICS = [
    ("h", "What the final covers"),
    ("p", "The final exam covers the last three lectures of the course."),
    ("h", "How that was confirmed"),
    ("p", "Dr. Amr Tohamy confirmed it in writing on 15 December 2026, in reply to a direct "
          "question asking whether the final would cover the last three lectures only or the "
          "whole syllabus. His answer was that it is the last three lectures."),
    ("h", "What this sheet replaces"),
    ("p", "A screenshot of that exchange used to sit in this folder. A screenshot is a picture "
          "of a phone, not a document, so the confirmation is written out here instead. Nothing "
          "about the answer has changed, and nothing has been added to it."),
    ("note", "Ethics (HUM001n) · Final Exam · 15 December 2026"),
]

PHYS = [
    ("p", "The laws and formulas from the handwritten sheet, set out in the same order. "
          "Every line below is a line that was on the sheet; nothing has been added."),
    ("h", "1 · Dimensions"),
    ("table", [["Length", "L"], ["Mass", "M"], ["Time", "T"],
               ["Velocity", "v → LT⁻¹"], ["Acceleration", "a → LT⁻²"],
               ["Force", "F → MLT⁻²"], ["Pressure", "P → ML⁻¹T⁻²"],
               ["Work, energy", "W → ML²T⁻²"]]),
    ("h", "2 · Scalars and vectors"),
    ("p", "A scalar has magnitude only. A vector has magnitude and direction."),
    ("f", "B = √(Bx² + By²)"),
    ("pair", [("tan θ = By / Bx", "Bx = B cos θ")]),
    ("f", "By = B sin θ"),
    ("f", "A · B = |A||B| cos θ"),
    ("f", "A × B = |A||B| sin θ"),
    ("f", "i × j = k      j × k = i      k × i = j"),
    ("f", "i × i = j × j = k × k = 0"),
    ("h", "3 · Motion with constant acceleration"),
    ("f", "v = u + a t"),
    ("f", "s = u t + ½ a t²"),
    ("f", "v² = u² + 2 a s"),
    ("h", "4 · Force and friction"),
    ("f", "F = m a"),
    ("pair", [("N − m g = m a", "m g − N = m a")]),
    ("pair", [("m g sin A = m a", "m g cos A = N")]),
    ("f", "m a = m g sin A − μ k m g cos A"),
    ("h", "5 · Momentum, impulse and collisions"),
    ("pair", [("p = m v", "F Δt = Δp")]),
    ("f", "m₁ v₁ + m₂ v₂ = m₁ v₁′ + m₂ v₂′"),
    ("h", "6 · Work, energy and power"),
    ("pair", [("W = F d cos θ", "K.E = ½ m v²")]),
    ("pair", [("Spring: ½ k x²", "P.E = m g h")]),
    ("f", "Power = W / t = m g h / t = F v"),
    ("f", "η = (P out / P in) × 100"),
    ("p", "η is efficiency."),
    ("h", "7 · Circular motion and gravitation"),
    ("table", [["Period", "P (the sheet writes it T)"], ["Angular velocity", "ω"],
               ["Linear speed", "v = ω r"], ["Centripetal acceleration", "a = ω² r"],
               ["Centripetal force", "F = m v² / r"]]),
    ("f", "F = G M m / r²      the gravitational force"),
    ("f", "G = 6.67 × 10⁻¹¹"),
    ("f", "g = G M / r²"),
    ("p", "M is the mass of the earth and r its radius."),
    ("h", "8 · A satellite in orbit"),
    ("pair", [("v = √(G M / r)", "T = 2 π r / v")]),
    ("p", "r is the radius of the earth plus the distance between the satellite and the earth."),
    ("note", "Physics (BSE003n) · Questions &amp; Practice · Sheet 3 · physics law examples"),
]

if __name__ == "__main__":
    os.makedirs("/tmp/build", exist_ok=True)
    sheet("/tmp/build/ethics-scope.pdf", "Ethics — final exam scope",
          "HUM001n · Faculty of Engineering, first year · Fall 2026", ETHICS,
          "Ethics (HUM001n) · final exam scope")
    sheet("/tmp/build/physics-laws.pdf", "Physics — laws and formulas",
          "BSE003n · Faculty of Engineering, first year · Fall 2026", PHYS,
          "Physics (BSE003n) · laws and formulas")
