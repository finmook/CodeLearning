import { L, type Lesson } from "../types";

export const SP8 = L("SPSS lab: from questionnaire to report", "แล็บ SPSS: จากแบบสอบถามถึงรายงาน");

/** Section 8: SPSS labs 1–5 — coding questionnaires, variable view, import, frequencies, reporting. */
export const spSpssLessons: Lesson[] = [
  {
    section: SP8,
    title: L("Questionnaire data: units, variables and question types", "ข้อมูลแบบสอบถาม: หน่วย ตัวแปร และประเภทคำถาม"),
    blocks: [
      { p: L(
        "The SPSS labs analyse a real questionnaire, a survey about eating out. Before opening SPSS, you need three words. **Unit of study**: one respondent. **Variable**: one thing you record about each respondent. **Data**: the actual values. A survey like this gives **cross-sectional, primary** data.",
        "แล็บ SPSS วิเคราะห์แบบสอบถามจริง คือแบบสอบถามเรื่องการทานอาหารนอกบ้าน ก่อนเปิด SPSS ต้องรู้สามคำ **หน่วยที่ศึกษา**: ผู้ตอบหนึ่งคน **ตัวแปร**: สิ่งที่บันทึกจากผู้ตอบแต่ละคน **ข้อมูล**: ค่าที่ได้จริง แบบสอบถามแบบนี้ให้ข้อมูล **ภาคตัดขวาง และปฐมภูมิ**",
      )},
      { h: L("One question ≠ always one variable", "หนึ่งคำถาม ≠ หนึ่งตัวแปรเสมอไป") },
      { code: `Question type                    Variables        Values                 SPSS Measure
───────────────────────────────  ───────────────  ─────────────────────  ────────────
Open, type a number (meal cost)  1                the number itself      Scale
Single choice (sex, education)   1                codes 1, 2, 3 …        Nominal / Ordinal
'Other, please specify' text     +1 string var    free text              Nominal
Checklist (choose all that       1 PER OPTION     0 = not chosen,        Nominal
  apply), 8 options              → Q251 … Q258    1 = chosen
Ranking 12 cuisines              1 PER OPTION     the rank 1–5           Ordinal
                                 → Q2601 … Q2612  (6 = not in the top 5)
Rating scale (1–5 agree)         1 per item       1 … 5                  Ordinal
Open text (suggestions)          1 string var     free text              Nominal`, lang: "text" },
      { h: L("Naming convention used in the course", "หลักตั้งชื่อตัวแปรในวิชา") },
      { code: `ID      questionnaire number — ALWAYS the first variable, so you can trace
        any row back to the paper form
Q111    part 1, aspect 1, item 1
Q21     part 2, question 1
Q23other   the 'other, please specify' text for Q23
Q251    part 2, question 5, option 1

Short English names, no spaces, easy to remember.`, lang: "text" },
      { h: L("Missing-value codes", "รหัสค่าสูญหาย") },
      { p: L(
        "If someone skips a question, enter a code **outside the valid range** so SPSS can ignore it. Use **9** (or 99, 999) for 1-digit coded answers and **−1** for open numeric answers such as meal cost, where 9 could be a real value. Leave text variables blank.",
        "ถ้ามีคนไม่ตอบ ให้คีย์รหัส **นอกช่วงคำตอบจริง** เพื่อให้ SPSS ข้ามไป ใช้ **9** (หรือ 99, 999) สำหรับคำตอบรหัส 1 หลัก และใช้ **−1** สำหรับคำถามกรอกตัวเลข เช่น ค่าอาหาร ที่ 9 อาจเป็นค่าจริงได้ ตัวแปรข้อความให้เว้นว่าง",
      )},
      { summary: [
        L("Checklist and ranking questions need one variable per option.", "คำถามเลือกได้หลายข้อและจัดอันดับ ต้องมีหนึ่งตัวแปรต่อหนึ่งตัวเลือก"),
        L("ID comes first; missing codes are 9/99 for coded answers and −1 for numeric answers.", "ID อยู่แรกสุด รหัสสูญหาย 9/99 สำหรับรหัส และ −1 สำหรับตัวเลข"),
      ]},
    ],
  },
  {
    section: SP8,
    title: L("SPSS windows and Variable View", "หน้าต่าง SPSS และ Variable View"),
    blocks: [
      { p: L(
        "SPSS originally stood for 'Statistical Package for the Social Sciences' and is now 'Statistical Product and Service Solutions'. Chula students can download it from the university IT office. It has three kinds of window.",
        "SPSS เดิมย่อมาจาก 'Statistical Package for the Social Sciences' ปัจจุบันคือ 'Statistical Product and Service Solutions' นิสิตจุฬาฯ ดาวน์โหลดได้จากสำนักบริหารเทคโนโลยีสารสนเทศ มีหน้าต่างสามแบบ",
      )},
      { code: `Data Editor   (Untitled [DataSet0])
  ├─ Variable View   one ROW per VARIABLE: define name, type, labels…
  └─ Data View       one ROW per RESPONDENT: type the answers
Syntax        the command script (every menu action can be pasted as syntax)
Output/Viewer the results tables and charts (save it with File → Save As)

Use the Window menu to see which windows are open.`, lang: "text" },
      { h: L("The Variable View columns", "คอลัมน์ใน Variable View") },
      { code: `Name       short English name (q21, gender)
Type       Numeric (numbers or numeric codes) or String (text)
Width      max characters: e.g. 1 for codes 1–9, 8 for money, 500 for text
Decimals   digits after the point (0 for whole numbers and codes)
Label      the full question wording
Values     what each code means: 1 = male, 2 = female, 9 = missing
Missing    which codes to EXCLUDE from calculations (9, −1 …)
Columns    display width in Data View
Align      left / right / centre in Data View
Measure    Nominal / Ordinal / Scale  (Scale = interval or ratio)
Role       Input (the default is fine)`, lang: "text" },
      { h: L("Example definitions", "ตัวอย่างการกำหนดตัวแปร") },
      { code: `Q111–Q116  food-quality ratings   Numeric, width 1, dec 0, Values 1–5, Missing 9, Ordinal
Q21        average meal cost       Numeric, width 8, dec 2, Missing −1,         Scale
Q22        people eating with you  Numeric, width 8, dec 0, Missing −1,         Scale
Q23        relationship            Numeric, width 1, 1 family 2 partner 3 friends 4 other,
                                   Missing 9, Nominal
Q23other   'other' text            String, width 500, no Values/Missing,        Nominal
Q24        how often               Numeric, width 1, 1 daily … 5 less than monthly,
                                   Missing 9, Ordinal
Q31        sex                     1 male 2 female, Missing 9, Nominal
Q33        income (7 bands)        1 < 5,000 … 7 > 30,000, Missing 9, Ordinal`, lang: "text" },
      { h: L("File commands", "คำสั่งจัดการไฟล์") },
      { list: [
        L("**Save As:** saves the data file (.sav) or the output file.", "**Save As:** บันทึกแฟ้มข้อมูล (.sav) หรือแฟ้มผลลัพธ์"),
        L("**Close:** closes the active file only; SPSS stays open.", "**Close:** ปิดเฉพาะแฟ้มที่ active โปรแกรมยังเปิดอยู่"),
        L("**Exit:** closes SPSS and every file.", "**Exit:** ปิดโปรแกรม SPSS และทุกแฟ้ม"),
        L("**Open:** opens a data file or another file.", "**Open:** เปิดแฟ้มข้อมูลหรือแฟ้มอื่น"),
      ]},
      { summary: [
        L("Variable View: one row per variable. Data View: one row per respondent.", "Variable View: หนึ่งแถวต่อหนึ่งตัวแปร Data View: หนึ่งแถวต่อผู้ตอบหนึ่งคน"),
        L("Measure decides which statistics make sense: Nominal, Ordinal or Scale.", "Measure กำหนดว่าใช้สถิติใดได้: Nominal, Ordinal, Scale"),
      ]},
    ],
  },
  {
    section: SP8,
    title: L("Getting data in: Excel and Google Forms", "นำข้อมูลเข้า: Excel และ Google Forms"),
    blocks: [
      { h: L("From paper questionnaires via Excel", "จากแบบสอบถามกระดาษผ่าน Excel") },
      { code: `1. Row 1 of the worksheet = the variable names (ID, Q111, …, Q33)
2. Type every respondent's answers as codes, one row per person, and save as .xlsx
3. CLOSE the file in Excel (SPSS can't read a file that is open)
4. SPSS: File → Open → Data → choose the Excel file
   ('Read variable names from the first row' ✓)
5. Save immediately as .sav
6. Fix every variable's properties in Variable View
   (Type, Width, Decimals, Label, Values, Missing, Measure…)`, lang: "text" },
      { h: L("From Google Forms", "จาก Google Forms") },
      { code: `1. Collect the responses with your Google Form
2. Responses tab → View in Sheets
3. In Google Sheets: File → Download → Microsoft Excel (.xlsx)
4. The download is NOT ready yet:
   - keep an untouched copy, and work on a duplicate
   - rename the long question headers to short variable names
   - convert the text answers to numeric codes ('Male' → 1)
   - delete unused columns (e.g. Timestamp)
5. Continue with the Excel → SPSS steps above`, lang: "text" },
      { summary: [
        L("Variable names go in row 1; close Excel before importing.", "ชื่อตัวแปรอยู่แถวแรก และปิด Excel ก่อน import"),
        L("Google Form data must be renamed and coded before import.", "ข้อมูล Google Form ต้องเปลี่ยนชื่อและแปลงเป็นรหัสก่อน import"),
        L("After importing: save as .sav, then fix the variable properties.", "หลัง import: save เป็น .sav แล้วแก้คุณสมบัติตัวแปร"),
      ]},
    ],
  },
  {
    section: SP8,
    title: L("Frequencies for numeric answers: mean or median?", "Frequencies สำหรับคำตอบตัวเลข: ค่าเฉลี่ยหรือมัธยฐาน?"),
    blocks: [
      { p: L(
        "**Analyze → Descriptive Statistics → Frequencies** is the workhorse of the lab. For an open numeric question, open **Statistics…** and tick Mean, S.E. mean, Std. deviation, Median, Minimum and Maximum. N comes automatically. Untick 'Display frequency tables', because a table of 100 different amounts is useless.",
        "**Analyze → Descriptive Statistics → Frequencies** คือคำสั่งหลักของแล็บ สำหรับคำถามกรอกตัวเลข ให้เปิด **Statistics…** แล้วติ๊ก Mean, S.E. mean, Std. deviation, Median, Minimum, Maximum (N ได้มาเอง) และเอาติ๊ก 'Display frequency tables' ออก เพราะตารางความถี่ของจำนวนเงิน 100 แบบไม่มีประโยชน์",
      )},
      { h: L("The SD > mean rule", "กฎ SD > ค่าเฉลี่ย") },
      { code: `If SD > mean → the data is too spread out (usually skewed by outliers);
                report the MEDIAN as the centre instead of the mean.

Meal cost (n = 142): mean 264.82, SE 32.05, SD 381.92, median 200, min 40, max 3000
  SD (381.92) > mean (264.82) → report the median, 200 baht`, lang: "text" },
      { h: L("Finding and removing outliers", "หาและตัดค่าผิดปกติ") },
      { code: `Course rule (extreme outliers):
  upper cut-off = P75 + 3 · (P75 − P25)
  lower cut-off = P25 − 3 · (P75 − P25)

Meal cost: P25 = 100, P75 = 300 → IQR = 200
  upper = 300 + 3 · 200 = 900     lower = 100 − 600 = −500 (no lower outliers)
  → answers above 900 baht are outliers

Remove them: Transform → Recode into Different Variable → values above 900
become system-missing (or set them as Missing).

After removal (n = 138): mean 210.90, SE 12.88, SD 151.32
  SD < mean now → the mean is fine to report.`, lang: "text" },
      { h: L("Writing it up", "การเขียนรายงาน") },
      { code: `'The average meal cost is 247.1 baht (SD 426.87). The estimate of the population
average is 247.1 baht with a standard error of 60.4 baht. However, because the
SD is larger than the mean, the data is too spread out, so the median, 110 baht,
is recommended as the central value. Answers ranged from 45 to 3,000 baht
(n = 50).'

SE = 'the error in estimating the population mean' (s/√n).`, lang: "text" },
      { summary: [
        L("Report mean, SE, SD, median, min, max and n for numeric answers.", "คำถามตัวเลขให้รายงาน mean, SE, SD, median, min, max, n"),
        L("SD > mean → use the median.", "SD > mean → ใช้มัธยฐาน"),
        L("Extreme outliers lie beyond P75 + 3·IQR or P25 − 3·IQR.", "outlier สุดขั้ว: เกิน P75 + 3·IQR หรือต่ำกว่า P25 − 3·IQR"),
      ]},
    ],
  },
  {
    section: SP8,
    title: L("Single choice, checklist and ranking questions", "คำถามเลือกตอบข้อเดียว หลายข้อ และจัดอันดับ"),
    blocks: [
      { h: L("Single-choice questions", "คำถามเลือกตอบข้อเดียว") },
      { code: `Frequencies with 'Display frequency tables' ✓ → count and % per category.
Centre: MODE for nominal, MEDIAN for ordinal.

Sex: male 35.2%, female 64.8%      Education: bachelor's 82.4%, master's 17.6%

Too many small categories (income in 7 bands, with few people in the top bands)
→ merge them with Recode into Different Variable (7 bands → 4).`, lang: "text" },
      { h: L("Checklist (choose all that apply)", "คำถามเลือกได้หลายข้อ (checklist)") },
      { code: `Each option is its own 0/1 variable. Report the % of RESPONDENTS who chose
each option (not % of all ticks), so the percentages can add up to more than 100%.

Course interpretation bands:
  ≥ 80%  very high      ≥ 50%  high      ≥ 20%  low      < 20%  very low

Occasions for eating out:
  special occasion 59.9% · socialising 59.2% · change of atmosphere 56.3%
  → high
  don't want to cook 42.3% · holidays 36.6% → low`, lang: "text" },
      { h: L("Ranking questions", "คำถามจัดอันดับ") },
      { p: L(
        "Ranks are **ordinal**: the gap between 1st and 2nd isn't necessarily the same as the gap between 4th and 5th. So the course summarises each option with the **median rank** (lower = more preferred). Many people report the mean rank, but that is technically wrong for ordinal data. Example: Thai food has median rank 1; Japanese has median rank 3.",
        "อันดับเป็นข้อมูล **ordinal** ระยะห่างระหว่างอันดับ 1 กับ 2 ไม่จำเป็นต้องเท่ากับ 4 กับ 5 วิชานี้จึงสรุปแต่ละตัวเลือกด้วย **มัธยฐานของอันดับ** (น้อย = ชอบมาก) หลายคนใช้ค่าเฉลี่ยอันดับ แต่ไม่ถูกต้องสำหรับข้อมูล ordinal ตัวอย่าง: อาหารไทยได้มัธยฐานอันดับ 1 และอาหารญี่ปุ่นได้อันดับ 3",
      )},
      { summary: [
        L("Single choice → frequency table; mode (nominal) or median (ordinal).", "เลือกข้อเดียว → ตารางความถี่ ใช้ฐานนิยม (nominal) หรือมัธยฐาน (ordinal)"),
        L("Checklist → % of respondents per option; ≥80/50/20% bands.", "หลายข้อ → % ของผู้ตอบต่อตัวเลือก เกณฑ์ ≥80/50/20%"),
        L("Ranking → the median rank per option.", "จัดอันดับ → มัธยฐานอันดับของแต่ละตัวเลือก"),
      ]},
    ],
  },
  {
    section: SP8,
    title: L("Rating scales and the interval-width criterion", "มาตรประมาณค่า และเกณฑ์ความกว้างอันตรภาคชั้น"),
    blocks: [
      { p: L(
        "Rating-scale items (1 = strongly disagree … 7 = strongly agree) can be summarised item by item, or combined into a **summated score**. For each item, the course reports a frequency table (count and %) for every level plus a centre.",
        "ข้อคำถามแบบมาตรประมาณค่า (1 = ไม่เห็นด้วยอย่างยิ่ง … 7 = เห็นด้วยอย่างยิ่ง) สรุปทีละข้อหรือรวมเป็น **summated score** ได้ ในแต่ละข้อ วิชานี้รายงานตารางความถี่ (จำนวนและ %) ทุกระดับพร้อมค่ากลาง",
      )},
      { h: L("Median or mean?", "มัธยฐานหรือค่าเฉลี่ย?") },
      { code: `Ordinal scale (short, e.g. 5 points)  → MEDIAN
Interval scale                        → mean (common), the median is also OK
Ordinal with 7 or more points         → treated as close to interval → mean allowed
Summated score (the average of ≥ 5    → treated as interval → mean
  ordinal items)`, lang: "text" },
      { h: L("Turning a mean back into words", "แปลงค่าเฉลี่ยกลับเป็นคำ") },
      { code: `Width = (max − min) / number of levels

7-point scale: (7 − 1) / 7 = 0.86
  1.00–1.86 strongly disagree   1.87–2.72 disagree   2.73–3.58 somewhat disagree
  3.59–4.44 neutral             4.45–5.30 somewhat agree
  5.31–6.16 agree               6.17–7.00 strongly agree

5-point scale: (5 − 1) / 5 = 0.8
  1.00–1.80 least   1.81–2.60 low   2.61–3.40 moderate
  3.41–4.20 high    4.21–5.00 highest

Example (7-point social-values items, n = 230):
  'I like fashionable, brand-name goods'   mean 3.39 → somewhat disagree
  'I believe in luck, karma, legends'      mean 3.93 → neutral
  'Social etiquette matters to me'         mean 5.27 → somewhat agree`, lang: "text" },
      { tip: L(
        "The width criterion is something **you construct and state** in the report: 'range / number of levels'. Write the table of bands under your results so the reader knows how 3.93 became 'neutral'.",
        "เกณฑ์ความกว้างเป็นสิ่งที่ **เราสร้างเองและต้องระบุ** ในรายงาน: 'พิสัย / จำนวนระดับ' ให้ใส่ตารางช่วงคะแนนไว้ใต้ผล เพื่อให้ผู้อ่านรู้ว่า 3.93 กลายเป็น 'ปานกลาง' ได้อย่างไร",
      )},
      { summary: [
        L("Ordinal → median; 7+ points or a summated score → mean is allowed.", "ordinal → มัธยฐาน; 7 ระดับขึ้นไปหรือ summated score → ใช้ค่าเฉลี่ยได้"),
        L("Band width = (max − min)/levels: 0.86 for 7 points, 0.8 for 5 points.", "ความกว้างช่วง = (max − min)/จำนวนระดับ: 7 ระดับ = 0.86, 5 ระดับ = 0.8"),
      ]},
    ],
  },
  {
    section: SP8,
    title: L("Compute, open text, Select Cases and Recode", "Compute ข้อความปลายเปิด Select Cases และ Recode"),
    blocks: [
      { h: L("Summated scores with Compute", "Summated score ด้วย Compute") },
      { code: `Transform → Compute Variable
  Target variable:  price_mean
  Numeric expression: (q3911 + q3912 + q3913 + q3914 + q3915) / 5
  (or MEAN(q3911 TO q3915))

Do the same for product_mean, promotion_mean, place_mean, then fix their
properties in Variable View (label, decimals, Measure = Scale).

Before averaging: experts must confirm VALIDITY, and you must check RELIABILITY.

Describe the summated scores like an open numeric question (Frequencies:
mean, SE, SD, median, min, max, n), then use the 5-point bands:
  product 4.35 → highest · price 3.91 · place 4.03 → high · promotion 3.13 → moderate`, lang: "text" },
      { h: L("Open-text answers", "คำตอบข้อความปลายเปิด") },
      { p: L(
        "Run Frequencies to list every distinct answer, then **group the answers into categories yourself**, using a framework from the literature or common practice. Example: suggestions for a low-cost airline (10 of 250 people answered) were grouped with the 7Ps of service marketing: product 2 (delays, safety), people 2 (ground staff, service mind), physical evidence 2 (seat size, travel brochures), promotion 2 (in-flight food), price 1 (clear prices) and process 1 (longer payment time).",
        "รัน Frequencies เพื่อดูคำตอบทั้งหมด แล้ว **จัดกลุ่มคำตอบเอง** ตามกรอบจากวรรณกรรมหรือหลักที่ใช้ทั่วไป ตัวอย่าง: ข้อเสนอแนะสายการบินต้นทุนต่ำ (ตอบ 10 จาก 250 คน) จัดตาม 7Ps: product 2 (เครื่อง delay ความปลอดภัย) people 2 (พนักงานภาคพื้น service mind) physical evidence 2 (ขนาดที่นั่ง เอกสารนำเที่ยว) promotion 2 (อาหารบนเครื่อง) price 1 (แจ้งราคาชัด) process 1 (ขยายเวลาชำระเงิน)",
      )},
      { h: L("Select Cases: analyse a subgroup", "Select Cases: วิเคราะห์เฉพาะกลุ่มย่อย") },
      { code: `Data → Select Cases → 'If condition is satisfied' → If… → Q31 = 1   (males)
→ Continue → OK
SPSS adds filter_$ and crosses out the unselected rows in Data View.

Run your analysis (e.g. Frequencies) → the results are for MALES ONLY.

IMPORTANT: afterwards go back to Select Cases → 'All cases' → OK.

Pasted syntax:
  USE ALL.
  COMPUTE filter_$=(Q31 = 1).
  FILTER BY filter_$.
  EXECUTE.`, lang: "text" },
      { h: L("Recode", "Recode") },
      { code: `Transform → Recode into DIFFERENT Variables   (recommended: the original stays,
                                              so you can fix mistakes)

1) Change codes: sex 1→0, 2→1 into gender_recode; 'All other values → Copy old value'
2) Merge bands: income 7 bands → income_recode: 1→1, 2→2, 3→3, 4 to 7→4
   (the top bands had too few people for a meaningful test)
3) Numeric → groups using quartiles as cut points (P25 = 100, P50 = 200, P75 = 300):
   food_expense: 40–100 → 1, 101–200 → 2, 201–300 → 3, 301–3000 → 4
   (roughly equal-sized groups)

Other values → copy the old value, or → system-missing if they're unused.
Then fix the new variable's Values labels and Measure.`, lang: "text" },
      { summary: [
        L("Compute builds new variables such as summated means.", "Compute สร้างตัวแปรใหม่ เช่น ค่าเฉลี่ย summated"),
        L("Open text → list the answers with Frequencies, then categorise them yourself.", "ข้อความปลายเปิด → ดูด้วย Frequencies แล้วจัดหมวดเอง"),
        L("Select Cases for subgroups, and always switch back to All cases.", "Select Cases สำหรับกลุ่มย่อย และต้องกลับเป็น All cases เสมอ"),
        L("Recode into Different Variables keeps the original.", "Recode into Different Variables เก็บตัวแปรเดิมไว้"),
      ]},
    ],
  },
];
