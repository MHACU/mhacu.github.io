#!/usr/bin/env python3
"""The Spring 2024 Chemistry paper, typeset: every question the photographs
show, with the answer the handwritten worked copy gives, and a plain note
wherever one of the two does not settle something."""
import sys
sys.path.insert(0, "/tmp/acu-library-work")
from typeset_sheets import sheet

P = ("p",)
Q = ("q",)
F = ("f",)

BLOCKS = [
    ("p", "Retyped from the five photographed pages of the paper. The answers come from the "
          "handwritten worked copy in the same folder. Where the photographs or the handwriting "
          "leave something unsettled, this sheet says so instead of filling it in."),
    ("p", "General instructions. The exam is composed of 3 sections. All 3 sections are to be answered in "
          "the space provided in the answer sheet, except for the figures of Section 3, which are to be "
          "answered in the place provided in the exam sheet. The 3 sections are marked out of 75 marks; this "
          "will be multiplied by a factor and the full mark will be out of 20 marks."),
    ("table", [["Academic year", "Spring 2024 · Second Term"],
               ["Department", "Preparatory"],
               ["Course", "CHEG001 · Chemistry"],
               ["Date", "26 / 3 / 2024 · 1 hour"],
               ["Full mark", "20 · sections marked out of 75, then scaled"],
               ["Sections", "1 multiple choice (20) · 2 true or false (10) · 3 fill in (45)"]]),

    ("h", "Section 1 · Multiple choice · 20 marks"),
    ("p", "Read carefully the following questions and choose the best answer. Each question has only "
          "one answer. Transfer your answers to the Answer Sheet on page 1."),

    ("q", "1. Of the following real gases, which would be expected to have the lowest Van der Waals "
          "correction for intermolecular attractions?"),
    ("f", "a) H₂      b) O₂      c) CO₂      d) N₂"),
    ("note", "The worked copy does not answer question 1. It is left unanswered here rather than guessed."),

    ("q", "2. 5 mol of Fe₂O₃(s) and 6 mol of CO(g) react according to the equation below. What is the "
          "limiting reactant and how many moles of the excess reactant remain unreacted?"),
    ("f", "Fe₂O₃(s) + 3 CO(g) → 2 Fe(s) + 3 CO₂(g)"),
    ("f", "a) CO, 2      b) CO, 3      c) Fe₂O₃, 1      d) Fe₂O₃, 2"),
    ("a", "Answer: b) CO, 3. The worked copy takes Fe₂O₃ as 5/6 and CO as 5/2, so CO runs out and 3 mol of it are used."),

    ("q", "3. A sample of gas occupies 20 liters at 32 °C when the pressure is 0.750 atm. What is the "
          "change in temperature Δt, °C required to increase the volume to 25 liters at a pressure of "
          "0.680 atm?"),
    ("f", "a) −15.6      b) 36.1      c) 40.7      d) 72.7"),
    ("a", "Answer: c) 72.7. T₂ works out at 345.667 K, so Δt = 72.667 °C."),

    ("q", "4. A sample of a compound containing only carbon and hydrogen. At STP, 33.6 mL of the gas has "
          "a mass of 0.087 g. What is the molecular formula for the compound?"),
    ("f", "a) CH₄      b) C₂H₄      c) C₂H₆      d) C₄H₁₀"),
    ("a", "Answer: d) C₄H₁₀. The molar mass comes out at 57.56, and C₄H₁₀ is 58."),

    ("q", "5. The equation for a reaction occurring in the synthesis of methanol is CO₂ + 3 H₂ → CH₃OH + H₂O. "
          "What is the maximum amount of methanol, mol, that can be formed from 2 mol of carbon dioxide and "
          "3 mol of hydrogen?"),
    ("f", "a) 1      b) 2      c) 3      d) 4"),
    ("a", "Answer: a) 1. Hydrogen is the limiting reactant and 3 mol of it give 1 mol of methanol."),

    ("q", "6. Under what conditions would one mole of methane gas, CH₄, occupy the smallest volume?"),
    ("f", "a) 273 K and 1.01×10⁵ Pa      b) 273 K and 2.02×10⁵ Pa"),
    ("f", "c) 546 K and 1.01×10⁵ Pa      d) 546 K and 2.02×10⁵ Pa"),
    ("a", "Answer: b). The lowest temperature and the highest pressure give the smallest volume."),

    ("q", "7. A cylinder of gas is at a pressure of 40 kPa. The volume and temperature, K are both doubled. "
          "What is the pressure, kPa of the gas after these changes?"),
    ("f", "a) 10      b) 20      c) 40      d) 80"),
    ("a", "Answer: c) 40. Doubling the volume and doubling the temperature cancel out."),

    ("q", "8. What is the pressure, in Pa, inside a 1 m³ cylinder containing 10 kg of H₂O(g) at 25 °C?"),
    ("f", "a) [1×10⁴×8.31×25]/[1×10³]"),
    ("f", "b) [5×10³×8.31×298]/[18×1]"),
    ("f", "c) [1×8.31×25]/[1×10³]"),
    ("f", "d) [5×10³×8.31×298]/[18×1]"),
    ("a", "Answer: d). 10 kg in 1 m³ is 5×10³ mol over 18, at 298 K."),
    ("note", "Options b and d are printed identically in the photograph; the worked copy takes d."),

    ("q", "9. The combustion reaction of pentyl alcohol, C₅H₁₁OH and oxygen can be represented by the "
          "unbalanced equation below. What is the coefficient for O₂?"),
    ("f", "C₅H₁₁OH + .... O₂ → .... CO₂ + .... H₂O"),
    ("f", "a) 6.5      b) 6      c) 7.5      d) 8"),
    ("a", "Answer: c) 7.5. The worked copy balances it as 5 CO₂ and 6 H₂O."),

    ("q", "10. The number of moles of air necessary for complete combustion of ethyl vinyl ketone, C₄H₇CHO "
          "is equal to, gmol:"),
    ("f", "a) 6.5      b) 7      c) 32.5      d) 35"),
    ("a", "Answer: a) 6.5. The worked copy balances it as 5 CO₂ and 4 H₂O, needing 6.5 mol of O₂."),

    ("h", "Section 2 · True or false · 10 marks"),
    ("p", "Put ✓ in front of the correct statements and ✗ in front of the wrong ones."),
    ("tf", [["51", "If the temperature in Kelvin of 2 dm³ of an ideal gas is doubled and its pressure increased by a factor of four, the final volume will remain 2 dm³.", "✗"],
            ["52", "Equal masses of gases occupy the same volume at constant temperature and pressure.", "✗"],
            ["53", "The mass of 1.12 liters of gas Y at STP is found to be 6.23 g. The molar mass of gas Y is 125.", "✗"],
            ["54", "Oxygen will have a density of 1.1 g/m³ at 25 °C and 0.85 atm.", "✗"],
            ["55", "If equal masses of hydrogen and carbon dioxide will be placed together in the same container, their partial pressure will be equal.", "✗"],
            ["56", "In van der Waals equation, a and b are constant that depends on gas type only.", "✓"],
            ["57", "The pressure a gas would exert under ideal conditions is always greater than the observed pressure of a real gas.", "✗"],
            ["58", "Carbon releases more energy per gram than hydrogen when burned in air.", "✗"],
            ["59", "The cause of the greenhouse effect is carbon monoxide gas.", "✗"],
            ["60", "Heat of combustion of CO₂ equals heat of formation of C.", "✗"]]),

    ("h", "Section 3 · Fill in the blanks · 45 marks"),
    ("p", "Complete the following using suitable sentences, figures or numbers."),

    ("q", "101. 2 Fe₂O₃ + 3 C → 4 Fe + 3 CO₂. A mixture of 30 kg of Fe₂O₃ and 5 kg of C was heated until no "
          "further reaction occurred. What should be the reactor volume at STP? (Fe: 56) ………… liter (2 marks)"),
    ("a", "Answer: 6296.06 L. The worked copy takes Fe₂O₃ as the limiting reactant, giving 281.25 mol of CO₂ at 273 K and 1 atm."),

    ("q", "102. A mixture of methane (CH₄) and ethane (C₂H₆) is contained in a 500 cm³ container at 298.15 K. "
          "The pressure is 1.25 atm and the mass of gas is 0.530 g. Find the mass of methane in the mixture. "
          "……… g (2 marks)"),
    ("a", "Answer: 0.272 g of methane."),

    ("q", "103. Oxygen gas, generated by the reaction 2 KClO₃(s) → 2 KCl(s) + 3 O₂(g), is collected over water "
          "at 27 °C in a 1.55 liter vessel at a total pressure of 1 atm. (The vapor pressure of H₂O at 27 °C is "
          "26 torr.) How many moles of KClO₃ were consumed in the reaction? ………… mol (2 marks)"),
    ("a", "Answer: 0.04 mol of KClO₃. 0.06 mol of O₂ were collected, and 2 mol of KClO₃ give 3 mol of O₂."),

    ("q", "104. The compressibility factor (Z) of CO₂ equals 0.39. How many kg of CO₂ can we put in 25 Lit. "
          "vessel at 25 °C and 20 MPa? Mass = ……… kg (2 marks)"),
    ("a", "Answer: 22.78 kg."),

    ("q", "105. Graham's law states that the rates of effusion of gases are ……………… proportional to the square "
          "roots of their molar masses. (1 mark)"),
    ("a", "Answer: inversely."),

    ("q", "106. At a given temperature and pressure, a sample of Gas A is observed to diffuse twice as fast as "
          "a sample of a different gas, B. The molar mass of B is ……………… that of A. (2 marks)"),
    ("a", "Answer: four times. The worked copy writes M_B = 4 M_A."),

    ("q", "107. Glucose (C₆H₁₂O₆) is burned with air at temperature 30 °C, pressure 760 mm Hg. If the exhaust "
          "gases is cooled to temperature 130 °C and pressure 740 mm Hg, then the combustion equation for "
          "1 mol of C₆H₁₂O₆ is: (10 marks)"),
    ("a", "a) C₆H₁₂O₆ + 6 (O₂ + 3.76 N₂) → 6 CO₂ + 6 H₂O + 22.56 N₂"),
    ("a", "b) The mass of air inlet = 870 g"),
    ("a", "c) The volume of exhaust gases = 1281.8 L"),
    ("a", "d) The mass of exhaust gases = 1041 g"),
    ("a", "e) Partial pressure of CO₂ = 0.16 atm = 123.38 mmHg"),

    ("q", "108. The calorific value of pentane, C₅H₁₂ is ………… Kcal/g, knowing that its heat of combustion is "
          "−859 Kcal/mol. (2 marks)"),
    ("a", "Answer: 11.93. 859 divided by the molar mass, 5×12 + 12."),

    ("q", "109. The mass of oxygen required to burn Sucrose C₁₂H₂₂O₁₁ completely equal ………… g. (2 marks)"),
    ("a", "Answer: 384 g. The worked copy balances it as 12 CO₂ and 11 H₂O, needing 12 mol of O₂."),

    ("q", "110. Real gas can act as Ideal gas at a) ……… pressures and b) ……… temperatures. (2 marks)"),
    ("a", "Answer: a) low, b) high."),

    ("q", "111. Air at 27 °C and 760 mmHg and relative humidity 70% was compressed to 3 atm and 30 °C and volume "
          "150 lit. (P_sat at 27 °C = 28 mmHg; at 30 °C = 32 mmHg) Calculate mass of condensed water that MAY "
          "condensate and complete the following graph. (12 marks)"),
    ("a", "Answer: m_w3 = 4.068 g of water condense. P_w1 = 0.0258 atm, P_d1 = 0.974 atm, P_d2 = 2.922 atm, "
          "the air is saturated after compression, so %RH₂ = 100%, and V₁ = 145.945 L."),
    ("note", "The worked copy gives these as numbers on a sketch of the box; the diagram itself is redrawn "
             "here as the list of values rather than as a picture."),

    ("q", "112. Explain the effect of pressure on the compressibility factor. (3 marks)"),
    ("a", "Answer: at low pressure both a/V² and b can be neglected, so Z is close to 1; at medium pressure "
          "only b is neglected and Z is less than 1; at high pressure only a/V² is neglected and Z is greater "
          "than 1, approaching 1 + Pb/RT."),

    ("q", "113. Draw a block diagram for the production of Biodiesel. (3 marks)"),
    ("a", "Answer: the worked copy draws six blocks: pre-treatment, reaction with a catalyst, separation, "
          "washing, drying, storage to tanks. Glycerin is taken off at separation as the by-product, water "
          "comes in at washing, and impurities leave there too."),

]

if __name__ == "__main__":
    sheet("/tmp/build/chem-spring2024.pdf",
          "Chemistry · Spring 2024, Second Term exam",
          "CHEG001 · Preparatory · 26 March 2024 · 1 hour · full mark 20 (sections marked out of 75, then scaled)",
          BLOCKS, "Chemistry (CHEG001) · Spring 2024 paper, questions and answers")
