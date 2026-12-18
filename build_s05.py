#!/usr/bin/env python3
"""The 05 sheet: gas laws and stoichiometry, typed from the scan.

Three printed pages of questions plus a four-page handwritten key. The page
prints the paper in its own order with the answer written on the paper, and the
key's working where the key has any. Nothing is worked out here.
"""
import os
from typeset_sheets import sheet

O = "&nbsp;&nbsp;&nbsp;&nbsp;"

BLOCKS = [
    ("h", "How this page was made"),
    ("p", "The scan of this sheet is seven pages: three of the printed paper and four of a "
          "handwritten working key. This page types the paper out in its own order and prints, "
          "beside each question, the answer written on the paper itself. Where the handwritten "
          "key shows working, that working is set under the question. Nothing on this page has "
          "been worked out for it."),
    ("h", "What the scan does not hold"),
    ("p", "The handwritten key covers Section 3 only, and only questions 101 to 111 of it. It "
          "has no working for the multiple-choice questions or the true or false statements, and "
          "no entry at all for 105, 106, 112 or 113."),
    ("p", "112 and 113 ask for block diagrams. Both answer spaces are blank on the paper, so "
          "both are printed here as left blank."),
    ("p", "Two answers carry a note in Arabic in the writer's hand. Beside 106 the note is a "
          "short parenthetical that is not legible enough to print. Beside 107 it is a reminder "
          "to check question 105, and that is printed where it stands."),
    ("p", "Two more marks on the paper are the writer's own asides rather than answers: a short "
          "handwritten line above question 4, and a prayer in red beside question 111. Neither is "
          "part of the paper, so neither is printed here."),

    ("h", "Section 1 · Multiple choice (20 marks)"),
    ("p", "Choose the best answer. Each question has four choices. Transfer your answers to the "
          "Answer Sheet on page 1."),

    ("q", "<b>1.</b> A gas mixture is compressed such that the pressure increases by 60% while "
          "the absolute temperature increases by 20%. What is the percentage change in volume?"),
    ("opt", "a) decreases by 25%" + O + "b) increases by 25%" + O + "c) decreases by 33%" + O +
            "d) increases by 33%"),
    ("a", "Answer · a) decreases by 25%"),

    ("q", "<b>2.</b> A 10 L vessel at 350 K contains N₂ and CO₂. The total pressure is 8 atm. "
          "After removing half the moles of CO₂, the total pressure becomes 6 atm. What was the "
          "initial mole fraction of CO₂?"),
    ("opt", "a) 0.25" + O + "b) 0.50" + O + "c) 0.75" + O + "d) 0.9"),
    ("a", "Answer · b) 0.50"),

    ("q", "<b>3.</b> The volume of a sample of nitrogen is 6 liters at 35 °C and 740 torr. What "
          "volume, L, will same mass of carbon dioxide occupy under same conditions?"),
    ("opt", "a) 8" + O + "b) 6" + O + "c) 4" + O + "d) 2"),
    ("a", "Answer · c) 4"),

    ("p", "The following <b>THREE</b> questions refer to: a reaction is carried out according to "
          "2 A + 3 B → 4 C. A mixture contains 5 mol of A and 7 mol of B."),

    ("q", "<b>4.</b> ……… mol B remains"),
    ("opt", "a) 5.42" + O + "b) 2.67" + O + "c) 1.52" + O + "d) 0"),
    ("a", "Answer · d) 0"),

    ("q", "<b>5.</b> ……… mol A remains"),
    ("opt", "a) 0.33" + O + "b) 1.67" + O + "c) 2.67" + O + "d) 0"),
    ("a", "Answer · a) 0.33"),

    ("q", "<b>6.</b> ……… mol C formed"),
    ("opt", "a) 9" + O + "b) 7" + O + "c) 5" + O + "d) 4"),
    ("a", "Answer · a) 9"),

    ("q", "<b>7.</b> If gas A diffuses four times faster than gas B, the molar mass of A is:"),
    ("opt", "a) 4 times B" + O + "b) 1/16 of B" + O + "c) ¼ of B" + O + "d) ½ of B"),
    ("a", "Answer · b) 1/16 of B"),
    ("w", "Written beside it: √(M.wt A / M.wt B) = t A / t B = √(M B / M A) = 1/4"),

    ("q", "<b>8.</b> Air at 1 atm and 80 m³, 25 °C has a relative humidity of 60%. If the "
          "saturated vapor pressure at this temperature is 24 mmHg, the mass of dry air, kg is:"),
    ("opt", "a) 68" + O + "b) 93" + O + "c) 1340" + O + "d) 3212"),
    ("a", "Answer · b) 93"),
    ("w", "Written above the question: Pw = 14.4 mmHg"),

    ("q", "<b>9.</b> Biggest plant for liquefaction of natural gas (LNG) all over the world is "
          "in:"),
    ("opt", "a) KSA" + O + "b) UAE" + O + "c) Qatar" + O + "d) Egypt"),
    ("a", "Answer · c) Qatar"),

    ("q", "<b>10.</b> The approximate mass of air required for the combustion of one mole of "
          "C₃H₇OH is ……… g:"),
    ("opt", "a) 144" + O + "b) 160" + O + "c) 648" + O + "d) 720"),
    ("a", "Answer · c) 648"),

    ("h", "Section 2 · True or false (10 marks)"),
    ("p", "Read the following statements carefully. Put ✓ in front of the correct statements and "
          "x in front of the wrong ones. Transfer your answers to the Answer Sheet on page 1. The "
          "marks are written as a grid in the handwriting at the foot of page 2, and each mark "
          "below is the mark against that number."),
    ("tf", [
        ["51-", "A gas that obeys Boyle's law must also obey the gas law under the same "
                "conditions.", "✘"],
        ["52-", "If 1 mol sample of an ideal gas is measured to occupy 22.4 L, this definitively "
                "proves that measurement was taken at STP.", "✘"],
        ["53-", "In a gas collected over water, failure to subtract water vapor pressure will "
                "always result in overestimation of the dry gas moles when applying PV = nRT.", "✔"],
        ["54-", "If density of a gas is measured at two different temperatures but constant "
                "pressure, the ratio of densities equals the inverse ratio of absolute "
                "temperatures.", "✔"],
        ["55-", "Real gases follow the Van der Waal law.", "✘"],
        ["56-", "Van der Waals equation is built on curve fitting so it describes what happens "
                "for gases at higher pressures.", "✔"],
        ["57-", "Hydrogen diffuses at one-quarter the rate of oxygen.", "✘"],
        ["58-", "According to the lecture, the Ammonia is produced at pressure of 80 atm.", "✔"],
        ["59-", "Air required to burn 1 kg of hydrogen may be around 36 kg.", "✔"],
        ["60-", "We will need 190 liters oxygen at STP to burn 1 mole cyclohexanol C₆H₁₁OH.", "✔"],
    ]),
    ("w", "58, 59 and 60 are ticked with a double stroke in the scan."),

    ("h", "Section 3 · Fill in the spaces (48 marks)"),
    ("p", "Complete the following using suitable sentences, figures or numbers. Transfer the "
          "numbers and sentences only to the Answer Sheet on page 1. Where the handwritten key "
          "shows the working, it follows the answer."),

    ("q", "<b>101.</b> A mixture of gases has partial pressures: CO₂ = 0.3 atm, O₂ = 0.5 atm, "
          "N₂ = 0.2 atm. mole fraction of CO₂ equals ……… <i>(2 marks)</i>"),
    ("a", "Answer · 0.1"),
    ("w", "Key: 0.3 ÷ (0.3 + 0.2 + 0.5) = 0.3. The key writes the fraction as 0.3; the figure "
          "written in the blank is 0.1."),

    ("q", "<b>102.</b> 5 g of H₂ reacts with 40 g of O₂ to form H₂O. We consider a) ……… limiting "
          "reactant, the mass of water produced b) ……… g <i>(4 marks)</i>"),
    ("a", "Answer · a) No" + O + "b) 45 g"),
    ("w", "Key: H₂ + ½O₂ → H₂O, so 5/2 × 18 = 45 g"),

    ("q", "<b>103.</b> Hydrogen gas is collected over water at 25 °C. The total gas pressure is "
          "745.2 mmHg, and the volume collected is 250 mL. (P sat at 25 °C = 23.8 mmHg.) How many "
          "grams of magnesium reacted with HCl to produce this hydrogen? ……… g. "
          "Mg + 2 HCl → MgCl₂ + H₂ (Mg: 24, Cl: 35.5) <i>(2 marks)</i>"),
    ("a", "Answer · 0.233 g"),
    ("w", "Key: p H₂ = 745.2 − 23.8 = 721.4; N = 9.711 × 10⁻³; m Mg = 0.233 g"),

    ("q", "<b>104.</b> If we add oxygen (50 lit. at STP) to nitrogen (35 lit. at 25 °C and "
          "1.5 atm) in an evacuated 40 lit. tank at 30 °C. The final pressure will be ……… atm. "
          "<i>(2 marks)</i>"),
    ("a", "Answer · 2.72 atm"),
    ("w", "Key: N O₂ = 2.232; N N₂ = 2.148; P = 2.72 atm"),

    ("q", "<b>105.</b> According to the lecture, the LNG is produced at pressure of ……… atm. "
          "<i>(1 mark)</i>"),
    ("a", "Answer · 200 atm"),
    ("w", "The key has no entry for this question."),

    ("q", "<b>106.</b> According to the lecture, Egypt has an LNG plant in ……… governorate. "
          "<i>(1 mark)</i>"),
    ("a", "Answer · Damietta"),
    ("w", "A short Arabic parenthetical is written under the answer. It is not legible enough to "
          "print. The key has no entry for this question."),

    ("q", "<b>107.</b> A gaseous mixture contains gas A and oxygen, O₂. The gases effuse through "
          "a small orifice under identical conditions. It was found that the time required for "
          "gas A to effuse is 1.25 times the time required for O₂. Calculate the density of gas A "
          "at 300 K and 1 atm. ……… g/L <i>(2 marks)</i>"),
    ("a", "Answer · 2.032 g/L"),
    ("w", "Key: M A = 50 gmole; ρ = 2.032 g/L. Written beside the answer on the paper, in "
          "Arabic: check 105."),

    ("q", "<b>108.</b> A mixture of helium, He and an unknown gas X effuses through a porous "
          "barrier. After some time, the effused gas was found to contain 80% helium by mole. "
          "Calculate the molar mass of gas X? ……… (M.wt. He = 4) <i>(2 marks)</i>"),
    ("a", "Answer · 64 g"),
    ("w", "Key: r He / r x = 80/20, so r He = 4 r x and M x = 64 g"),

    ("q", "<b>109.</b> C₄H₉OH is burned with air at temperature 30 °C, pressure 760 mmHg. If the "
          "exhaust gases is cooled to temperature 110 °C and pressure 750 mmHg, then the "
          "combustion equation for 1 mol of C₄H₉OH is: <i>(8 marks)</i>"),
    ("a", "Answer · a) 4 C₄H₉OH + 6 (O₂ + 3.76 N₂) → 4 CO₂ + 5 H₂O + 24 N₂"),
    ("opt", "b) The number of moles of air inlet = 30 gmol" + O + "c) The volume of exhaust "
            "gases = 1050.212 liter"),
    ("opt", "d) Partial pressure of CO₂ = 90.9 mmHg"),
    ("w", "In the equation the nitrogen coefficient is written as a letter rather than a figure; "
          "the figure printed above is the one air gives."),

    ("q", "<b>110.</b> The mass of oxygen required to burn C₆H₁₂O₆ completely equal ……… g. "
          "<i>(2 marks)</i>"),
    ("a", "Answer · 192 g"),
    ("w", "Key: C₆H₁₂O₆ + 6 O₂, so m O₂ = 6 × 32 = 192 g"),

    ("q", "<b>111.</b> Air at 24 °C, 1.2 m³, 760 mmHg and 70% relative humidity was expanded to "
          "2 m³, 29 °C, and 0.62 atm. [P sat, 24 = 22 mmHg, P sat, 29 = 30 mmHg]. Find the mass of "
          "added water vapor and complete the following graph. <i>(16 marks)</i>"),
    ("a", "Answer · 14.4 g of water vapor added"),
    ("opt", "In: V₁ 1.2 m³" + O + "p w1 15.4 mmHg" + O + "p air1 744.6 mmHg" + O + "n air1 0.99 "
            "gmol"),
    ("opt", "Out: V₂ 2 m³" + O + "p w2 16.82 mmHg" + O + "p air2 454.38 mmHg" + O + "n air2 1.78 "
            "gmol" + O + "%RH₂ 56.41%"),
    ("w", "Key, worked on the page: n in = 0.998 mol, n out = 1.798 mol, ΔN = 0.8 mol, "
          "m w = 14.4 g"),

    ("q", "<b>112.</b> Draw a Block diagram for the production of Biodiesel. <i>(3 marks)</i>"),
    ("a", "Answer · left blank on the paper"),

    ("q", "<b>113.</b> Draw a Block diagram for the manufacture of cement. <i>(3 marks)</i>"),
    ("a", "Answer · left blank on the paper"),

    ("note", "Typed from the scan of the 05 sheet: three printed pages and a four-page "
             "handwritten key. Chemistry (BSE008n) · Faculty of Engineering, first year"),
]

if __name__ == "__main__":
    os.makedirs("/tmp/build", exist_ok=True)
    sheet("/tmp/build/s05-sheet.pdf",
          "05 sheet — gas laws and stoichiometry",
          "Chemistry (BSE008n) · Faculty of Engineering, first year · the printed paper typed "
          "out, with the answers written on it",
          BLOCKS,
          "Chemistry (BSE008n) · 05 sheet · gas laws and stoichiometry")
