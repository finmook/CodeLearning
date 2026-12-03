import { L, type Lesson } from "../types";

export const SP2 = L("Descriptive statistics", "สถิติเชิงพรรณนา");

/** Section 2: centre, position, spread, shape, outliers, correlation. */
export const spDescLessons: Lesson[] = [
  {
    section: SP2,
    title: L("Measures of centre: mean, median, mode", "ค่ากลาง: ค่าเฉลี่ย มัธยฐาน ฐานนิยม"),
    blocks: [
      { p: L(
        "A **measure of centre** is one number that stands for the 'typical' value of a data set. There are three main ones, and the right choice depends on the **measurement scale** and on whether the data has **outliers**.",
        "**ค่ากลาง** คือตัวเลขหนึ่งตัวที่เป็นตัวแทนค่า 'ทั่วไป' ของข้อมูล มีสามตัวหลัก จะเลือกตัวไหนขึ้นกับ **มาตรวัด** และขึ้นกับว่าข้อมูลมี **ค่าผิดปกติ (outlier)** หรือไม่",
      )},
      { h: L("Mean (arithmetic average)", "ค่าเฉลี่ยเลขคณิต") },
      { code: `Population mean   μ = Σx / N
Sample mean       x̄ = Σx / n

In words: add up all the values, then divide by how many there are.

Example (population of 5 values): 35, 78, 45, 45, 42
  Σx = 245,  N = 5
  μ  = 245 / 5 = 49`, lang: "text" },
      { p: L(
        "The slides then take **every possible sample of size 3** from those 5 values (there are 10 of them) and compute each sample's mean. The means range from **40.7 to 56**: each sample gives a different x̄, but they cluster around μ = 49. This is the first hint of **sampling error**. The spread of the raw values is measured by the **SD**. The spread of the sample **means** is a different quantity, called the **standard error (SE)**.",
        "สไลด์ลองหยิบ **ตัวอย่างขนาด 3 ทุกแบบ** จาก 5 ค่านี้ (มี 10 แบบ) แล้วหาค่าเฉลี่ยแต่ละชุด ได้ค่าตั้งแต่ **40.7 ถึง 56** แต่ละตัวอย่างให้ x̄ ต่างกัน แต่จับกลุ่มรอบ μ = 49 นี่คือจุดเริ่มต้นของ **ความคลาดเคลื่อนจากการสุ่ม** การกระจายของข้อมูลดิบวัดด้วย **SD** ส่วนการกระจายของ **ค่าเฉลี่ย** ตัวอย่างเป็นอีกค่าหนึ่ง เรียกว่า **ความคลาดเคลื่อนมาตรฐาน (SE)**",
      )},
      { h: L("Median", "มัธยฐาน") },
      { code: `Median = the middle value after SORTING.
  n odd  → the middle one
  n even → the average of the two middle ones

Sorted IQ scores (n = 10): 86 88 92 97 98 99 102 102 103 112
  middle two = 98 and 99 → median = 98.5

The mean is 97.9: very close, because there is no extreme value.`, lang: "text" },
      { h: L("Mode", "ฐานนิยม") },
      { p: L(
        "The **mode** is the value that appears most often. It is the only centre you can use for **nominal** data (e.g. the most common blood group). The course's rule of thumb: if the mode was chosen by **fewer than 50%** of respondents, reporting it as 'the typical answer' is risky, because most people actually chose something else.",
        "**ฐานนิยม** คือค่าที่ซ้ำบ่อยที่สุด เป็นค่ากลางตัวเดียวที่ใช้กับข้อมูล **nominal** ได้ (เช่น หมู่เลือดที่พบบ่อยที่สุด) กฎในวิชานี้: ถ้าค่าฐานนิยมมีคนเลือก **น้อยกว่า 50%** การรายงานว่าเป็น 'คำตอบทั่วไป' นั้นเสี่ยง เพราะคนส่วนใหญ่เลือกอย่างอื่น",
      )},
      { h: L("Trimmed mean", "ค่าเฉลี่ยตัดปลาย") },
      { code: `Trimmed mean (e.g. 10%): sort, cut 10% of values off EACH end, average the rest.
It keeps the 'mean' idea but ignores extreme values.

Excel: =TRIMMEAN(range, 0.2) cuts 20% in TOTAL (10% from each end).
       Excel rounds the number cut DOWN to an even number.`, lang: "text" },
      { h: L("Which centre to use?", "ควรใช้ค่ากลางตัวไหน?") },
      { code: `Scale              Centre    Pair it with spread
─────────────────  ────────  ───────────────────────────
Nominal            mode      (percentages)
Ordinal            median    QD (quartile deviation)
Interval / ratio   mean      SD (standard deviation)
… with outliers    median    QD`, lang: "text" },
      { warn: L(
        "The mean is pulled by outliers; the median is not. Data: 9.60, 9.95, 10.30, 11.66, 14.38, 16.86, 17.08, 17.89, 21.15, **69.00**. The mean is **19.79**, which is bigger than 9 of the 10 values. The median is **15.62**, a much better 'typical' value.",
        "ค่าเฉลี่ยถูกดึงโดย outlier แต่มัธยฐานไม่ถูกดึง ข้อมูล: 9.60, 9.95, 10.30, 11.66, 14.38, 16.86, 17.08, 17.89, 21.15, **69.00** ค่าเฉลี่ย = **19.79** มากกว่า 9 ใน 10 ค่า ส่วนมัธยฐาน = **15.62** เป็นตัวแทน 'ค่าทั่วไป' ได้ดีกว่ามาก",
      )},
      { summary: [
        L("Mean = Σx/n, for interval/ratio data, paired with SD.", "ค่าเฉลี่ย = Σx/n ใช้กับ interval/ratio คู่กับ SD"),
        L("Median = the middle after sorting, for ordinal data or data with outliers, paired with QD.", "มัธยฐาน = ค่ากลางหลังเรียง ใช้กับ ordinal หรือข้อมูลที่มี outlier คู่กับ QD"),
        L("Mode = the most frequent value, the only option for nominal data; risky if chosen by < 50%.", "ฐานนิยม = ค่าที่ซ้ำมากสุด ใช้กับ nominal และเสี่ยงถ้ามีคนเลือก < 50%"),
      ]},
    ],
  },
  {
    section: SP2,
    title: L("Quartiles, deciles and percentiles", "ควอร์ไทล์ เดไซล์ และเปอร์เซ็นไทล์"),
    blocks: [
      { p: L(
        "**Quantiles** cut sorted data into equal parts. **Quartiles** cut it into 4 (Q1, Q2, Q3), **deciles** into 10 (D1…D9) and **percentiles** into 100 (P1…P99). Q2 = D5 = P50 = the median.",
        "**ควอนไทล์** แบ่งข้อมูลที่เรียงแล้วเป็นส่วนเท่าๆ กัน **ควอร์ไทล์** แบ่ง 4 ส่วน (Q1, Q2, Q3) **เดไซล์** แบ่ง 10 ส่วน (D1…D9) **เปอร์เซ็นไทล์** แบ่ง 100 ส่วน (P1…P99) และ Q2 = D5 = P50 = มัธยฐาน",
      )},
      { h: L("Step 1: find the position", "ขั้นที่ 1: หาตำแหน่ง") },
      { code: `Position = k · (n + 1)          (the 'exclusive' method used in this course)

  k = the fraction you want:  Q1 → 0.25,  Q3 → 0.75,  D7 → 0.7,  P42 → 0.42
  n = number of values

The answer is a POSITION in the sorted list, not the value itself!

(Excel's QUARTILE.INC uses the 'inclusive' position k·(n − 1) + 1 instead.
 Use QUARTILE.EXC / PERCENTILE.EXC to match the course.)`, lang: "text" },
      { h: L("Step 2: if the position is not whole, interpolate", "ขั้นที่ 2: ถ้าตำแหน่งไม่ลงตัว ให้เทียบบัญญัติไตรยางศ์") },
      { code: `Value at position 8.4 = x₍₈₎ + 0.4 · (x₍₉₎ − x₍₈₎)

In words: start at the 8th value, then walk 40% of the way to the 9th.

Example: 19 days of food costs (n = 19), sorted.
  Q3:  0.75 · 20 = 15     → the 15th value = 64
  D7:  0.7  · 20 = 14     → the 14th value = 61
  P42: 0.42 · 20 = 8.4    → between the 8th and 9th values = 52.4
  P88: 0.88 · 20 = 17.6   → = 69.2

Example: tensile strength data, n = 25
  Q1:  0.25 · 26 = 6.5    → halfway between the 6th and 7th values = 17
  D4:  0.4  · 26 = 10.4   → 21.842
  P65: 0.65 · 26 = 16.9   → 34.642`, lang: "text" },
      { h: L("Worked example from scratch", "ตัวอย่างคำนวณเองตั้งแต่ต้น") },
      { code: `Sorted data (n = 10): 9.60 9.95 10.30 11.66 14.38 16.86 17.08 17.89 21.15 69.00
                pos:   1    2     3     4     5     6     7     8     9    10

Q1 position = 0.25 · 11 = 2.75
  = x₍₂₎ + 0.75 · (x₍₃₎ − x₍₂₎) = 9.95 + 0.75 · 0.35 = 10.2125 ≈ 10.213
Q2 position = 0.5 · 11 = 5.5
  = 14.38 + 0.5 · (16.86 − 14.38) = 15.62
Q3 position = 0.75 · 11 = 8.25
  = 17.89 + 0.25 · (21.15 − 17.89) = 18.705`, lang: "text" },
      { summary: [
        L("Position = k(n+1); the result is a rank in the sorted list.", "ตำแหน่ง = k(n+1) ผลที่ได้คือลำดับในข้อมูลที่เรียงแล้ว"),
        L("For a fractional position, take the lower value + fraction × the gap to the next value.", "ตำแหน่งไม่ลงตัว: ค่าล่าง + ส่วนเศษ × ระยะห่างถึงค่าถัดไป"),
        L("Q2 = D5 = P50 = median.", "Q2 = D5 = P50 = มัธยฐาน"),
      ]},
    ],
  },
  {
    section: SP2,
    title: L("Spread: range, average deviation, variance, SD", "การกระจาย: พิสัย ส่วนเบี่ยงเบนเฉลี่ย ความแปรปรวน SD"),
    blocks: [
      { p: L(
        "Two data sets can have the same mean but very different spread. 10, 10, 10 and 0, 10, 20 both have mean 10. **Measures of spread** say how far the values usually are from the centre.",
        "ข้อมูลสองชุดอาจมีค่าเฉลี่ยเท่ากันแต่กระจายต่างกันมาก เช่น 10, 10, 10 กับ 0, 10, 20 มีค่าเฉลี่ย 10 ทั้งคู่ **ค่าการกระจาย** บอกว่าโดยทั่วไปข้อมูลอยู่ห่างจากค่ากลางเท่าไร",
      )},
      { h: L("Range", "พิสัย") },
      { code: `Range = max − min        quick, but it uses only 2 values, so one outlier ruins it.`, lang: "text" },
      { h: L("Average deviation (AD)", "ส่วนเบี่ยงเบนเฉลี่ย (AD)") },
      { code: `AD = Σ |x − x̄| / n

In words: for each value, how far is it from the mean (ignore the sign)?
          Then average those distances.

%AD = AD / mean × 100        ≤ 50% low spread · ≤ 100% moderate · > 100% high

Example: IQ scores 98 102 92 103 112 97 86 88 102 99
  mean = 979 / 10 = 97.9
  |x − 97.9| = 0.1 4.1 5.9 5.1 14.1 0.9 11.9 9.9 4.1 1.1   (sum = 57.2)
  AD  = 57.2 / 10 = 5.72
  %AD = 5.72 / 97.9 × 100 = 5.84%   → low spread

Example: sleep-apnea hours 0.8 0.9 1.6 1.0 1.0 0.6 0.4
  mean = 6.3 / 7 = 0.9
  |x − 0.9| = 0.1 0 0.7 0.1 0.1 0.3 0.5   (sum = 1.8)
  AD = 1.8 / 7 = 0.2571,   %AD = 28.57%`, lang: "text" },
      { h: L("Variance and standard deviation", "ความแปรปรวน และส่วนเบี่ยงเบนมาตรฐาน") },
      { code: `Population variance   σ² = Σ(x − μ)² / N
Sample variance       s² = Σ(x − x̄)² / (n − 1)
Standard deviation    σ = √σ²,   s = √s²

In words: square each distance from the mean (this removes the sign and
          punishes far values more), average them, then take the square
          root to get back to the original units.`, lang: "text" },
      { tip: L(
        "Why divide by **n − 1** for a sample? The sample mean x̄ is computed from the same data, so the values sit a little closer to x̄ than to the true μ. Dividing by n would **underestimate** σ². Dividing by n − 1 corrects this, and the result is called an **unbiased** estimator.",
        "ทำไม sample หารด้วย **n − 1**? เพราะ x̄ คำนวณจากข้อมูลชุดเดียวกัน ข้อมูลจึงอยู่ใกล้ x̄ มากกว่าใกล้ μ ตัวจริงเล็กน้อย ถ้าหารด้วย n จะได้ σ² **ต่ำไป** การหารด้วย n − 1 จึงแก้ส่วนนี้ ตัวประมาณที่ได้เรียกว่า **ไม่เอนเอียง (unbiased)**",
      )},
      { code: `Worked example: the 10 values 9.60 … 21.15, 69.00    (Σx = 197.87, x̄ = 19.787)

  x        x − x̄     (x − x̄)²
  9.60    −10.19     103.77
  9.95     −9.84      96.77
  …          …          …
  21.15      1.36       1.86
  69.00     49.21    2421.92      ← one value contributes 86% of the total!
                    ────────
  Σ(x − x̄)²  =      2829.10

  s² = 2829.10 / (10 − 1) = 314.34
  s  = √314.34 = 17.73
  AD = 101.15 / 10 = 10.115

Remove the outlier 69.00 → s drops from 17.73 to 4.15.`, lang: "text" },
      { summary: [
        L("AD = average absolute distance from the mean; %AD = AD/mean × 100.", "AD = ระยะห่างสัมบูรณ์เฉลี่ยจากค่าเฉลี่ย และ %AD = AD/mean × 100"),
        L("s² = Σ(x−x̄)²/(n−1); s = √s². Use n − 1 for samples.", "s² = Σ(x−x̄)²/(n−1) และ s = √s² ตัวอย่างใช้ n − 1"),
        L("Squaring makes SD very sensitive to outliers.", "การยกกำลังสองทำให้ SD ไวต่อ outlier มาก"),
      ]},
    ],
  },
  {
    section: SP2,
    title: L("QD, IQR and the coefficient of variation", "QD, IQR และสัมประสิทธิ์การแปรผัน"),
    blocks: [
      { h: L("Quartile deviation and IQR", "ส่วนเบี่ยงเบนควอร์ไทล์ และ IQR") },
      { code: `IQR = Q3 − Q1                  the width of the middle 50% of the data
QD  = (Q3 − Q1) / 2 = IQR / 2

In words: ignore the bottom 25% and the top 25% (where outliers live) and
          measure how wide the middle is.

Meaning of QD: about 50% of the data lies within Q2 ± QD.

Example (Q1 = 10.213, Q2 = 15.62, Q3 = 18.705):
  IQR = 18.705 − 10.213 = 8.493
  QD  = 8.493 / 2 = 4.247
  → about half the values lie between 15.62 − 4.247 and 15.62 + 4.247,
    i.e. from 11.37 to 19.87`, lang: "text" },
      { tip: L(
        "QD is to the median what SD is to the mean. Report 'median ± QD' for ordinal or skewed data, and 'mean ± SD' for symmetric interval/ratio data.",
        "QD คู่กับมัธยฐานเหมือนที่ SD คู่กับค่าเฉลี่ย ข้อมูล ordinal หรือเบ้ให้รายงาน 'median ± QD' ข้อมูล interval/ratio ที่สมมาตรให้รายงาน 'mean ± SD'",
      )},
      { h: L("Coefficient of variation (CV)", "สัมประสิทธิ์การแปรผัน (CV)") },
      { code: `CV = SD / mean × 100%

In words: SD as a percentage of the mean. It has NO units, so you can compare
          the spread of things measured in different units (kg vs cm).

Interpretation:  ≤ 50% low · ≤ 100% moderate · > 100% high

Example: children's weight CV = 14.70%,  height CV = 4.31%
  → weight varies relatively MORE than height, even though kg and cm
    can't be compared directly.`, lang: "text" },
      { warn: L(
        "You can't compare SDs across different units or very different means. An SD of 5 kg for elephants is tiny; an SD of 5 kg for newborn babies is huge. CV fixes this by dividing by the mean.",
        "เปรียบเทียบ SD ข้ามหน่วยหรือข้ามค่าเฉลี่ยที่ต่างกันมากไม่ได้ SD 5 กก. ของช้างถือว่าน้อยมาก แต่ SD 5 กก. ของทารกแรกเกิดถือว่ามหาศาล CV แก้ปัญหานี้ด้วยการหารด้วยค่าเฉลี่ย",
      )},
      { summary: [
        L("IQR = Q3 − Q1; QD = IQR/2; about 50% of the data lies within Q2 ± QD.", "IQR = Q3 − Q1, QD = IQR/2 และข้อมูลประมาณ 50% อยู่ใน Q2 ± QD"),
        L("CV = SD/mean × 100%: a unit-free spread for comparisons.", "CV = SD/mean × 100% ค่าการกระจายแบบไม่มีหน่วย ใช้เปรียบเทียบ"),
        L("≤ 50% low, ≤ 100% moderate, > 100% high (for both CV and %AD).", "≤ 50% ต่ำ ≤ 100% ปานกลาง > 100% สูง (ใช้ทั้ง CV และ %AD)"),
      ]},
    ],
  },
  {
    section: SP2,
    title: L("Shape: skewness and kurtosis", "รูปร่าง: ความเบ้ และความโด่ง"),
    blocks: [
      { p: L(
        "Centre and spread don't tell you the **shape**. **Skewness** measures whether the data has a long tail to one side. **Kurtosis** measures how peaked the distribution is and how heavy its tails are, compared with a normal curve.",
        "ค่ากลางกับการกระจายไม่ได้บอก **รูปร่าง** **ความเบ้ (skewness)** วัดว่ามีหางยาวไปข้างใดข้างหนึ่งไหม **ความโด่ง (kurtosis)** วัดว่ายอดแหลมและหางหนาแค่ไหนเมื่อเทียบกับโค้งปกติ",
      )},
      { h: L("Skewness", "ความเบ้") },
      { code: `Sample skewness = n / ((n−1)(n−2)) · Σ ((x − x̄) / s)³

In words: turn each value into 'how many SDs from the mean', cube it (cubing
          KEEPS the sign, so the left and right sides fight each other), add
          them up, then apply a small-sample correction.

  skew = 0   symmetric               mean ≈ median
  skew > 0   long RIGHT tail         mean > median   (e.g. income)
  skew < 0   long LEFT tail          mean < median`, lang: "text" },
      { h: L("Kurtosis", "ความโด่ง") },
      { code: `Sample (excess) kurtosis
  k = n(n+1) / ((n−1)(n−2)(n−3)) · Σ ((x − x̄)/s)⁴  −  3(n−1)² / ((n−2)(n−3))

In words: the 4th power makes far-away values dominate, so k measures how
          heavy the tails are; the last term subtracts the value a normal
          curve would give, so a normal shape gives k ≈ 0.

  k = 0   normal peakedness (mesokurtic)
  k > 0   sharper peak, heavier tails (leptokurtic)
  k < 0   flatter (platykurtic)`, lang: "text" },
      { h: L("Is the population possibly normal?", "ประชากรน่าจะแจกแจงปกติไหม?") },
      { code: `Course rule: if BOTH skewness and kurtosis are between −1 and +1,
             the population may be normal.

Example (the 10 values with 69.00):
  skewness = 2.88   → strongly right-skewed (the 69.00 tail)
  kurtosis = 8.69   → very heavy tail
  → NOT normal. Investigate the outlier.

These are what Excel's =SKEW() and =KURT() return.`, lang: "text" },
      { summary: [
        L("Skewness > 0 means a long right tail (mean > median); < 0 means a long left tail.", "ความเบ้ > 0 หางยาวขวา (mean > median) < 0 หางยาวซ้าย"),
        L("Kurtosis 0 means normal; > 0 means peaked with heavy tails; < 0 means flat.", "ความโด่ง 0 = ปกติ > 0 = ยอดแหลมหางหนา < 0 = แบน"),
        L("Both within (−1, 1) → the population may be normal.", "ทั้งสองค่าอยู่ใน (−1, 1) → ประชากรอาจแจกแจงปกติ"),
      ]},
    ],
  },
  {
    section: SP2,
    title: L("Outliers, box plots and Excel's Descriptive Statistics", "ค่าผิดปกติ box plot และ Descriptive Statistics ใน Excel"),
    blocks: [
      { h: L("Box plot fences", "รั้วของ box plot") },
      { code: `Inner fences:  Q1 − 1.5·IQR   and   Q3 + 1.5·IQR
Outer fences:  Q1 − 3·IQR     and   Q3 + 3·IQR

Beyond an inner fence → a possible (mild) outlier
Beyond an outer fence → an extreme outlier

Example: Q1 = 10.2125, Q3 = 18.705, IQR = 8.4925
  1.5·IQR = 12.739     3·IQR = 25.478
  inner: 10.2125 − 12.739 = −2.526      18.705 + 12.739 = 31.444
  outer: 10.2125 − 25.478 = −15.265     18.705 + 25.478 = 44.183
  69.00 > 44.183 → an extreme outlier

The box spans Q1 to Q3 with a line at the median; the whiskers reach the
furthest values that are still inside the inner fences.`, lang: "text" },
      { p: L(
        "The slides' advice for this data: there is one outlier, 69.00. Remove it from the analysis, because it inflates the spread and makes the data very right-skewed, which raises the risk of wrong conclusions. But first check **why** it is there: a typo should be fixed, while a real extreme value may be important.",
        "คำแนะนำจากสไลด์สำหรับข้อมูลชุดนี้: มี outlier 1 ค่า คือ 69.00 ให้ตัดออกจากการวิเคราะห์ เพราะทำให้การกระจายสูงและเบ้ขวามาก ซึ่งเสี่ยงต่อการสรุปผลผิด แต่ควรตรวจก่อนว่ามัน **มาจากไหน** ถ้าพิมพ์ผิดก็ต้องแก้ ถ้าเป็นค่าสุดขั้วจริงก็อาจสำคัญ",
      )},
      { h: L("Empirical rule (for bell-shaped data)", "กฎเชิงประจักษ์ (ข้อมูลรูประฆัง)") },
      { code: `mean ± 1 SD  contains about 68% of the data
mean ± 2 SD  contains about 95%
mean ± 3 SD  contains about 99.7%

So a value more than 3 SD from the mean is very unusual → a likely outlier.`, lang: "text" },
      { h: L("Excel: Data Analysis → Descriptive Statistics", "Excel: Data Analysis → Descriptive Statistics") },
      { code: `1. File → Options → Add-ins → Analysis ToolPak → Go → tick it (one time only)
2. Data tab → Data Analysis → Descriptive Statistics
3. Input Range: your column (tick 'Labels in first row' if it has a header)
4. Tick 'Summary statistics' (optionally 'Confidence Level for Mean')
5. OK → you get: Mean, Standard Error, Median, Mode, Standard Deviation,
   Sample Variance, Kurtosis, Skewness, Range, Minimum, Maximum, Sum, Count

'Standard Error' here = s / √n  (the SE of the mean, not the SD!)`, lang: "text" },
      { summary: [
        L("Inner fences at Q1 − 1.5·IQR and Q3 + 1.5·IQR; outer fences at ±3·IQR.", "รั้วใน Q1 − 1.5·IQR, Q3 + 1.5·IQR และรั้วนอกที่ ±3·IQR"),
        L("68–95–99.7% of the data lies within 1, 2 and 3 SDs (bell shape).", "68–95–99.7% ของข้อมูลอยู่ใน 1, 2, 3 SD (รูประฆัง)"),
        L("Excel's Descriptive Statistics gives everything in one table; its 'Standard Error' is s/√n.", "Descriptive Statistics ใน Excel ให้ทุกค่าในตารางเดียว และ 'Standard Error' ของมันคือ s/√n"),
      ]},
    ],
  },
  {
    section: SP2,
    title: L("Correlation coefficient r", "สัมประสิทธิ์สหสัมพันธ์ r"),
    blocks: [
      { p: L(
        "The **Pearson correlation coefficient r** measures how strongly two numeric variables move together **in a straight line**. It is always between −1 and +1.",
        "**สัมประสิทธิ์สหสัมพันธ์เพียร์สัน r** วัดว่าตัวแปรเชิงปริมาณสองตัวเปลี่ยนไปด้วยกัน **เป็นเส้นตรง** แรงแค่ไหน ค่าอยู่ระหว่าง −1 ถึง +1 เสมอ",
      )},
      { code: `r = Sxy / √(Sxx · Syy)

  Sxx = Σx² − (Σx)²/n          how much x varies
  Syy = Σy² − (Σy)²/n          how much y varies
  Sxy = Σxy − (Σx)(Σy)/n       how much x and y vary TOGETHER

In words: the shared variation divided by the size of each variable's own
          variation, so the result has no units.

  r = +1   perfect straight line going up
  r =  0   no linear relationship
  r = −1   perfect straight line going down

Rough strength: |r| ≥ 0.9 very strong · ≥ 0.7 strong · ≥ 0.5 moderate ·
                ≥ 0.3 weak · < 0.3 very weak`, lang: "text" },
      { h: L("Worked example: hydrocarbon level (x) vs oxygen purity (y), n = 20", "ตัวอย่าง: ระดับไฮโดรคาร์บอน (x) กับความบริสุทธิ์ของออกซิเจน (y), n = 20") },
      { code: `Σx = 23.92      Σy = 1843.21
Σx² = 29.2892   Σy² = 170044.53   Σxy = 2214.657

Sxx = 29.2892 − 23.92²/20        = 29.2892 − 28.6083    = 0.6809
Syy = 170044.53 − 1843.21²/20    = 170044.53 − 169871.2 = 173.377
Sxy = 2214.657 − 23.92·1843.21/20 = 2214.657 − 2204.479 = 10.1774

r = 10.1774 / √(0.6809 × 173.377)
  = 10.1774 / √118.05
  = 10.1774 / 10.865
  = 0.9367            → a very strong, positive relationship`, lang: "text" },
      { p: L(
        "A second slide example uses market prices. Pork vs chicken price gives r = 0.17 (weak). In a **correlation matrix** (Excel: Data Analysis → Correlation), pork vs beef gives 0.977 (very strong, positive) and pork vs eggs gives −0.947 (very strong, negative).",
        "ตัวอย่างที่สองในสไลด์ใช้ราคาสินค้า ราคาหมูกับไก่ได้ r = 0.17 (อ่อน) ใน **เมทริกซ์สหสัมพันธ์** (Excel: Data Analysis → Correlation) หมูกับเนื้อได้ 0.977 (แรงมาก ทางบวก) และหมูกับไข่ได้ −0.947 (แรงมาก ทางลบ)",
      )},
      { warn: L(
        "Correlation is not causation. A strong r can come from a **confounding** variable. Also, r = 0 only means 'no **straight-line** relationship'; a curve such as a U shape can still give r ≈ 0.",
        "สหสัมพันธ์ไม่ใช่ความเป็นเหตุเป็นผล r ที่สูงอาจมาจาก **ตัวแปรกวน** และ r = 0 แปลแค่ว่า 'ไม่มีความสัมพันธ์ **เชิงเส้นตรง**' ความสัมพันธ์แบบโค้งรูปตัว U ก็อาจได้ r ≈ 0",
      )},
      { summary: [
        L("r = Sxy/√(Sxx·Syy), always between −1 and +1.", "r = Sxy/√(Sxx·Syy) อยู่ระหว่าง −1 ถึง +1 เสมอ"),
        L("The sign gives the direction; |r| gives the strength of the linear relationship.", "เครื่องหมายบอกทิศทาง |r| บอกความแรงของความสัมพันธ์เชิงเส้น"),
        L("Correlation ≠ causation.", "สหสัมพันธ์ ≠ เหตุและผล"),
      ]},
    ],
  },
];
