import { L, type Lesson } from "../types";

export const SP4 = L("Probability distributions", "การแจกแจงความน่าจะเป็น");

/** Section 4: random variables, discrete and continuous distributions, t/χ²/F tables. */
export const spDistLessons: Lesson[] = [
  {
    section: SP4,
    title: L("Random variables, PMF, PDF, mean and variance", "ตัวแปรสุ่ม PMF PDF ค่าคาดหมาย และความแปรปรวน"),
    blocks: [
      { p: L(
        "A **random variable X** turns each outcome of an experiment into a number, such as 'the number of defective parts' or 'the waiting time in minutes'. A **discrete** X takes countable values (0, 1, 2, …). A **continuous** X can take any value in an interval (e.g. 3.27 minutes).",
        "**ตัวแปรสุ่ม X** แปลงผลของการทดลองเป็นตัวเลข เช่น 'จำนวนชิ้นงานเสีย' หรือ 'เวลารอเป็นนาที' X แบบ **ไม่ต่อเนื่อง (discrete)** มีค่าที่นับได้ (0, 1, 2, …) แบบ **ต่อเนื่อง (continuous)** มีค่าใดก็ได้ในช่วงหนึ่ง (เช่น 3.27 นาที)",
      )},
      { h: L("Discrete: probability mass function (PMF)", "แบบไม่ต่อเนื่อง: ฟังก์ชันมวลความน่าจะเป็น (PMF)") },
      { code: `f(x) = P(X = x)

Rules: f(x) ≥ 0 for every x, and Σ f(x) = 1

Mean (expected value)  E(X) = μ = Σ x · f(x)
Variance               V(X) = σ² = E(X²) − μ²,  where E(X²) = Σ x² · f(x)

In words: E(X) is a weighted average, with each value weighted by its chance.
          V(X) = 'average of the squares' minus 'square of the average'.`, lang: "text" },
      { code: `Example: f(x) = x/36 for x = 1, 2, …, 8   (check: 1+2+…+8 = 36 ✓)
  P(X = 6)       = 6/36 = 1/6
  P(X ≥ 7)       = (7 + 8)/36 = 15/36
  P(3 ≤ X ≤ 5)   = (3 + 4 + 5)/36 = 12/36
  E(X)  = Σ x · x/36 = (1 + 4 + 9 + … + 64)/36 = 204/36 = 5.667 (17/3)
  E(X²) = Σ x² · x/36 = (1 + 8 + 27 + … + 512)/36 = 1296/36 = 36
  V(X)  = 36 − 5.667² = 36 − 32.11 = 3.89,    SD = √3.89 = 1.97`, lang: "text" },
      { h: L("Continuous: probability density function (PDF)", "แบบต่อเนื่อง: ฟังก์ชันความหนาแน่น (PDF)") },
      { code: `P(a ≤ X ≤ b) = ∫ₐᵇ f(x) dx       = the AREA under the curve from a to b

Rules: f(x) ≥ 0 and the total area ∫ f(x) dx = 1
E(X) = ∫ x f(x) dx,      V(X) = ∫ x² f(x) dx − μ²

Important: P(X = exactly 3) = 0 for a continuous X (a line has no area),
           so P(X < 3) = P(X ≤ 3).`, lang: "text" },
      { code: `Example: f(x) = x/2 for 0 ≤ x ≤ 2
  P(X ≤ 1)       = ∫₀¹ x/2 dx = [x²/4]₀¹ = 1/4
  P(1 ≤ X ≤ 1.5) = [x²/4] from 1 to 1.5 = (2.25 − 1)/4 = 0.3125
  E(X)  = ∫₀² x²/2 dx = [x³/6]₀² = 8/6 = 1.333
  E(X²) = ∫₀² x³/2 dx = [x⁴/8]₀² = 2
  V(X)  = 2 − 1.333² = 0.222,    SD ≈ 0.47
  (The slides round E(X) to 1.33 first and get V ≈ 0.231, SD ≈ 0.48.)`, lang: "text" },
      { tip: L(
        "If integrals scare you: ∫ just means 'area under the curve'. For a power of x the rule is always the same: ∫ xⁿ dx = xⁿ⁺¹/(n+1). Plug in the top limit, then subtract the value at the bottom limit.",
        "ถ้ากลัวอินทิกรัล: ∫ แปลแค่ว่า 'พื้นที่ใต้กราฟ' สำหรับ x ยกกำลังใช้กฎเดียวตลอด: ∫ xⁿ dx = xⁿ⁺¹/(n+1) แทนค่าขอบบนแล้วลบด้วยค่าที่ขอบล่าง",
      )},
      { h: L("Cumulative distribution function (CDF)", "ฟังก์ชันการแจกแจงสะสม (CDF)") },
      { code: `F(x) = P(X ≤ x)        it goes from 0 up to 1 and never decreases
P(a < X ≤ b) = F(b) − F(a)`, lang: "text" },
      { summary: [
        L("PMF: f(x) = P(X = x), with Σf = 1. PDF: probability = area, with ∫f = 1.", "PMF: f(x) = P(X = x) และ Σf = 1; PDF: ความน่าจะเป็น = พื้นที่ และ ∫f = 1"),
        L("E(X) = Σx f(x); V(X) = E(X²) − μ².", "E(X) = Σx f(x) และ V(X) = E(X²) − μ²"),
        L("For a continuous X, P(X = a) = 0.", "X ต่อเนื่อง P(X = a) = 0"),
      ]},
    ],
  },
  {
    section: SP4,
    title: L("Binomial and discrete uniform", "ทวินาม และยูนิฟอร์มไม่ต่อเนื่อง"),
    blocks: [
      { h: L("Discrete uniform", "ยูนิฟอร์มไม่ต่อเนื่อง") },
      { code: `Each of k values is equally likely: f(x) = 1/k
Mean = the average of the possible values.
Example: a game show hides prizes behind boards; you pick one board at random.`, lang: "text" },
      { h: L("Binomial", "ทวินาม") },
      { code: `Setup: n independent trials, each a 'success' with the SAME probability p.
X = number of successes (0 to n).

f(x) = nCx · pˣ · (1 − p)ⁿ⁻ˣ         x = 0, 1, …, n
E(X) = np,    V(X) = np(1 − p)

Read it as: (ways to choose WHICH x trials succeed)
          × (chance those x succeed) × (chance the other n − x fail)`, lang: "text" },
      { code: `Example: guess all 10 multiple-choice questions (4 choices, so p = 1/4).
  P(exactly 7 right) = 10C7 · 0.25⁷ · 0.75³ = 120 · 0.0000610 · 0.4219 = 0.0031
  P(at least 6 right) = f(6) + f(7) + f(8) + f(9) + f(10) = 0.0197
  E(X) = 10 · 0.25 = 2.5 questions,  V(X) = 10 · 0.25 · 0.75 = 1.875

Example: 10% of tickets win; you buy n = 20.
  P(X = 4)  = 20C4 · 0.1⁴ · 0.9¹⁶ = 4845 · 0.0001 · 0.1853 = 0.0898
  P(X = 0)  = 0.9²⁰ = 0.1216
  P(X ≥ 2)  = 1 − f(0) − f(1) = 1 − 0.1216 − 0.2702 = 0.6083
  E(X) = 20 · 0.1 = 2`, lang: "text" },
      { tip: L(
        "Checklist for the binomial: a **fixed n**, **two outcomes** per trial, the **same p** every time, and **independent** trials. If you sample without replacement from a small population, p changes from draw to draw, so use the hypergeometric instead.",
        "เช็กลิสต์ทวินาม: **n คงที่** แต่ละครั้งมี **สองผล** **p เท่าเดิม** ทุกครั้ง และแต่ละครั้ง **อิสระ** กัน ถ้าสุ่มแบบไม่ใส่คืนจากประชากรเล็ก p จะเปลี่ยนไปทุกครั้ง ให้ใช้ไฮเปอร์จีโอเมตริกแทน",
      )},
      { summary: [
        L("Binomial: f(x) = nCx pˣ(1−p)ⁿ⁻ˣ, with mean np and variance np(1−p).", "ทวินาม: f(x) = nCx pˣ(1−p)ⁿ⁻ˣ ค่าเฉลี่ย np ความแปรปรวน np(1−p)"),
        L("'At least' questions: use 1 − (the small cases).", "โจทย์ 'อย่างน้อย': ใช้ 1 − (กรณีค่าน้อย)"),
      ]},
    ],
  },
  {
    section: SP4,
    title: L("Geometric and negative binomial", "เรขาคณิต และทวินามลบ"),
    blocks: [
      { p: L(
        "The binomial fixes the number of trials and counts successes. These two distributions do the reverse: they fix the number of successes you need and count **how many trials it takes**.",
        "ทวินามกำหนดจำนวนครั้งแล้วนับความสำเร็จ สองตัวนี้กลับกัน คือกำหนดจำนวนความสำเร็จที่ต้องการ แล้วนับ **ว่าต้องทดลองกี่ครั้ง**",
      )},
      { h: L("Geometric: trials until the FIRST success", "เรขาคณิต: จำนวนครั้งจนสำเร็จครั้งแรก") },
      { code: `f(x) = p (1 − p)ˣ⁻¹        x = 1, 2, 3, …
E(X) = 1/p,    V(X) = (1 − p)/p²

Read it as: x − 1 failures in a row, then one success.

Example: you pass an exam with p = 0.3 per attempt.
  P(pass on the 1st try)    = 0.3
  P(need 3 or more tries)   = P(fail the first 2) = 0.7² = 0.49

Example: QC, 5% of items are defective (p = 0.05).
  P(first defect is the 10th item) = 0.05 · 0.95⁹ = 0.0315
  P(first defect within 4 items)   = 1 − 0.95⁴ = 0.1855`, lang: "text" },
      { h: L("Negative binomial: trials until the r-th success", "ทวินามลบ: จำนวนครั้งจนสำเร็จครั้งที่ r") },
      { code: `f(x) = (x−1)C(r−1) · pʳ · (1 − p)ˣ⁻ʳ      x = r, r+1, …
E(X) = r/p,    V(X) = r(1 − p)/p²

Read it as: the LAST trial must be the r-th success, so the other r − 1
            successes are placed somewhere among the first x − 1 trials.

Example: bowling, a strike with p = 0.2 per throw.
  P(2nd strike on the 4th throw) = 3C1 · 0.2² · 0.8² = 3 · 0.04 · 0.64 = 0.0768
  For r = 3:  E(X) = 3/0.2 = 15 throws,  V(X) = 3 · 0.8 / 0.04 = 60

The geometric is the negative binomial with r = 1.`, lang: "text" },
      { summary: [
        L("Geometric: p(1−p)ˣ⁻¹, mean 1/p.", "เรขาคณิต: p(1−p)ˣ⁻¹ ค่าเฉลี่ย 1/p"),
        L("Negative binomial: (x−1)C(r−1) pʳ(1−p)ˣ⁻ʳ, mean r/p.", "ทวินามลบ: (x−1)C(r−1) pʳ(1−p)ˣ⁻ʳ ค่าเฉลี่ย r/p"),
      ]},
    ],
  },
  {
    section: SP4,
    title: L("Poisson and hypergeometric", "ปัวซง และไฮเปอร์จีโอเมตริก"),
    blocks: [
      { h: L("Poisson: counts in a fixed interval", "ปัวซง: จำนวนครั้งในช่วงที่กำหนด") },
      { code: `X = the number of events in a fixed time / length / area,
    when events happen independently at an average rate λ ('lambda').

f(x) = e^(−λ) · λˣ / x!        x = 0, 1, 2, …
E(X) = λ,   V(X) = λ          (mean = variance is the Poisson's signature)

e ≈ 2.71828 (a calculator key).`, lang: "text" },
      { code: `Example: on average 6 calls per day (λ = 6).
  P(X ≤ 2) = e⁻⁶ (6⁰/0! + 6¹/1! + 6²/2!) = 0.00248 · (1 + 6 + 18) = 0.0620
  P(X = 3) = e⁻⁶ · 6³/3! = 0.00248 · 36 = 0.0892

Example: a carpet has flaws at an average of 2 per square yard (λ = 2).
  P(at least 2 flaws) = 1 − f(0) − f(1) = 1 − e⁻²(1 + 2) = 1 − 0.406 = 0.594

Change the interval → scale λ in proportion:
  2 per hour → 1 per half-hour → 4 per 2 hours.`, lang: "text" },
      { h: L("Hypergeometric: sampling without replacement", "ไฮเปอร์จีโอเมตริก: สุ่มแบบไม่ใส่คืน") },
      { code: `A population of N items has K 'successes'. Draw n WITHOUT replacement.
X = the number of successes in the sample.

f(x) = [KCx · (N−K)C(n−x)] / NCn
E(X) = n·K/N,     V(X) = n·(K/N)·(1 − K/N)·(N − n)/(N − 1)
                                          └── finite-population correction

Example: 15 parts, 4 defective. Inspect 5.
  P(X = 2) = 4C2 · 11C3 / 15C5 = 6 · 165 / 3003 = 990/3003 = 30/91 = 0.330
  P(X ≤ 2) = 12/13,    P(X ≥ 1) = 1 − 11C5/15C5 = 11/13
  E(X) = 5 · 4/15 = 4/3
  V(X) = 5 · (4/15) · (11/15) · (10/14) = 0.698`, lang: "text" },
      { summary: [
        L("Poisson: e^−λ λˣ/x!, with mean = variance = λ; scale λ to the interval.", "ปัวซง: e^−λ λˣ/x! ค่าเฉลี่ย = ความแปรปรวน = λ และปรับ λ ตามช่วง"),
        L("Hypergeometric = the binomial without replacement; it has the (N−n)/(N−1) correction.", "ไฮเปอร์จีโอเมตริก = ทวินามแบบไม่ใส่คืน และมีตัวปรับ (N−n)/(N−1)"),
      ]},
    ],
  },
  {
    section: SP4,
    title: L("Continuous uniform and the normal distribution", "ยูนิฟอร์มต่อเนื่อง และการแจกแจงปกติ"),
    blocks: [
      { h: L("Continuous uniform", "ยูนิฟอร์มต่อเนื่อง") },
      { code: `Every value between a and b is equally likely:
f(x) = 1/(b − a)       for a ≤ x ≤ b
E(X) = (a + b)/2,      V(X) = (b − a)²/12

P(c < X < d) = (d − c)/(b − a)      = the width of the slice / the total width

Example: braking distance is uniform on 0–80 m.
  P(X < 30)      = 30/80 = 0.375
  P(25 < X < 65) = 40/80 = 0.5
  E(X) = 40,  SD = 80/√12 = 23.094
  Two cars independently: P(at least one < 30) = 1 − 0.625² = 0.6094`, lang: "text" },
      { h: L("The normal distribution", "การแจกแจงปกติ") },
      { p: L(
        "The **normal** curve is the symmetric bell shape, written X ~ N(μ, σ²). Its centre is at μ and its width is set by σ. Every normal curve can be turned into the **standard normal Z ~ N(0, 1)**, so a single table covers them all.",
        "โค้ง **ปกติ** คือรูประฆังสมมาตร เขียนว่า X ~ N(μ, σ²) จุดกึ่งกลางอยู่ที่ μ และความกว้างขึ้นกับ σ โค้งปกติทุกเส้นแปลงเป็น **ปกติมาตรฐาน Z ~ N(0, 1)** ได้ จึงใช้ตารางเดียวได้ทั้งหมด",
      )},
      { code: `Z = (X − μ) / σ

In words: how many SDs is x above (+) or below (−) the mean?

Example: waiting time X ~ N(μ = 7, σ = 3) minutes. x = 10 → z = (10 − 7)/3 = 1`, lang: "text" },
      { h: L("Reading the course's z table (right tail)", "อ่านตาราง z ของวิชานี้ (หางขวา)") },
      { code: `The course table gives the RIGHT-TAIL area:  table(z) = P(Z > z)

  P(Z > 1.00) = 0.1587       (read it straight from the table)
  P(Z < 1.00) = 1 − 0.1587 = 0.8413
  P(Z < −1.00) = P(Z > 1.00) = 0.1587      (symmetry: flip the sign)
  P(a < Z < b) = P(Z > a) − P(Z > b)

Draw the bell and shade the area EVERY time. Then decide which tail areas
to add or subtract.`, lang: "text" },
      { code: `Standard normal practice:
  P(Z < 1.23)          = 1 − 0.1093 = 0.8907
  P(1.2 < Z < 1.32)    = 0.1151 − 0.0934 = 0.0217
  P(−1.87 < Z < −0.08) = P(0.08 < Z < 1.87) = 0.4681 − 0.0307 = 0.4374
  P(−0.55 < Z < 1.33)  = 1 − 0.2912 − 0.0918 = 0.6170

Waiting time X ~ N(7, 3²):
  P(X > 10)     = P(Z > 1)           = 0.1587
  P(X < 5)      = P(Z < −0.67)       = 0.2514
  P(4 < X < 8)  = P(−1 < Z < 0.33)   = 1 − 0.1587 − 0.3707 = 0.4706

Cement strength X ~ N(6000, 100²):
  P(X < 6250)        = P(Z < 2.5)      = 1 − 0.0062 = 0.9938
  P(5800 < X < 5900) = P(−2 < Z < −1)  = 0.1587 − 0.0228 = 0.1359`, lang: "text" },
      { h: L("Going backwards: from a probability to x", "ย้อนกลับ: จากความน่าจะเป็นไปหา x") },
      { code: `x = μ + z · σ

Cement: what strength is exceeded by only the top 10%?
  Find z with P(Z > z) = 0.10 → z = 1.28
  x = 6000 + 1.28 · 100 = 6128`, lang: "text" },
      { summary: [
        L("Uniform: P = width of the slice / total width; mean (a+b)/2; variance (b−a)²/12.", "ยูนิฟอร์ม: P = ความกว้างช่วง/ความกว้างทั้งหมด ค่าเฉลี่ย (a+b)/2 ความแปรปรวน (b−a)²/12"),
        L("Z = (X − μ)/σ; the course table gives P(Z > z).", "Z = (X − μ)/σ และตารางของวิชาให้ P(Z > z)"),
        L("Backwards: x = μ + zσ.", "ย้อนกลับ: x = μ + zσ"),
      ]},
    ],
  },
  {
    section: SP4,
    title: L("Exponential and gamma", "เอ็กซ์โพเนนเชียล และแกมมา"),
    blocks: [
      { p: L(
        "These two are the **waiting-time** partners of the Poisson. If events arrive at rate λ, the time until the next event is **exponential**, and the time until the r-th event is **gamma**.",
        "สองตัวนี้คือคู่หู **เวลารอ** ของปัวซง ถ้าเหตุการณ์เกิดด้วยอัตรา λ เวลารอจนเกิดครั้งถัดไปเป็น **เอ็กซ์โพเนนเชียล** และเวลารอจนเกิดครั้งที่ r เป็น **แกมมา**",
      )},
      { h: L("Exponential", "เอ็กซ์โพเนนเชียล") },
      { code: `f(x) = λ e^(−λx),  x ≥ 0        F(x) = P(X ≤ x) = 1 − e^(−λx)
P(X > x) = e^(−λx)
E(X) = 1/λ,   V(X) = 1/λ²

Example: log-ons arrive at 25 per hour = 25/60 = 0.417 per minute.
  P(next log-on within 5 min) = 1 − e^(−0.417·5) = 1 − e^(−2.083) = 0.8757
  P(wait more than 6 min)    = e^(−0.417·6) = e^(−2.5) = 0.082
  P(6 < X < 12)              = e^(−2.5) − e^(−5) = 0.0821 − 0.0067 = 0.075
  80th percentile: 1 − e^(−0.417x) = 0.8 → x = −ln(0.2)/0.417 = 3.86 min`, lang: "text" },
      { warn: L(
        "Match the units. If λ is per hour but the question asks about minutes, convert λ first (divide by 60).",
        "หน่วยต้องตรงกัน ถ้า λ เป็นต่อชั่วโมงแต่โจทย์ถามเป็นนาที ให้แปลง λ ก่อน (หารด้วย 60)",
      )},
      { h: L("Gamma (Erlang): time until the r-th event", "แกมมา (Erlang): เวลาจนเกิดครั้งที่ r") },
      { code: `E(X) = r/λ,   V(X) = r/λ²

Trick to get probabilities WITHOUT integrating:
'the r-th event takes longer than x'  =  'fewer than r events happen in time x'

P(X > x) = Σ_{k=0}^{r−1} e^(−λx) (λx)ᵏ / k!       (a Poisson sum with mean λx)

Example: λ = 2 per hour, r = 3. P(the 3rd event takes more than 2 hours)?
  λx = 4 → P = e⁻⁴ (1 + 4 + 4²/2) = 0.0183 · 13 = 0.2381

Example: r = 5 → E(X) = 5/2 = 2.5 hours,  SD = √5 / 2 = 1.118 hours`, lang: "text" },
      { summary: [
        L("Exponential: P(X > x) = e^−λx, mean 1/λ.", "เอ็กซ์โพเนนเชียล: P(X > x) = e^−λx ค่าเฉลี่ย 1/λ"),
        L("Gamma: mean r/λ; P(X > x) = P(Poisson(λx) ≤ r − 1).", "แกมมา: ค่าเฉลี่ย r/λ และ P(X > x) = P(Poisson(λx) ≤ r − 1)"),
      ]},
    ],
  },
  {
    section: SP4,
    title: L("Reading t, χ² and F tables", "การอ่านตาราง t, χ² และ F"),
    blocks: [
      { p: L(
        "Three more distributions appear later in confidence intervals and tests. You don't need their formulas, only how to **read their tables**. Each has **degrees of freedom (df)**, which is roughly 'how much independent information you have', usually n − 1.",
        "อีกสามการแจกแจงจะใช้ในช่วงความเชื่อมั่นและการทดสอบ ไม่ต้องจำสูตร แค่ต้อง **อ่านตาราง** ให้เป็น แต่ละตัวมี **องศาอิสระ (df)** ซึ่งพอจะแปลได้ว่า 'มีข้อมูลอิสระอยู่เท่าไร' ส่วนใหญ่คือ n − 1",
      )},
      { code: `Notation: the subscript α is the area to the RIGHT of the value.

t distribution (bell-shaped, fatter tails than Z; approaches Z as df grows)
  t₀.₀₅,₁₀   = 1.812      (area 0.05 to the right, df = 10)
  t₀.₀₀₂₅,₁₈ = 3.197      (area 0.0025 to the right, df = 18)
  Left side: −t (symmetric)

χ² chi-square (only positive, right-skewed)
  χ²₀.₀₂₅,₁₀ = 20.48
  χ²₀.₉₂₅,₂₄ = 12.40       (area 0.925 to the right → a LEFT-side value)
  NOT symmetric: look up both ends separately.

F distribution (positive, two df: numerator ν₁, denominator ν₂)
  f₀.₁,₁₀,₆  = 2.94
  f₀.₀₅,₅,₂₀ = 2.71
  Left-side values use the flip rule:
    f₁₋α,ν₁,ν₂ = 1 / fα,ν₂,ν₁          (swap the df!)
    f₀.₉,₁₀,₆  = 1 / f₀.₁,₆,₁₀ = 1 / 2.46 = 0.41
    f₀.₉₅,₅,₂₀ = 1 / f₀.₀₅,₂₀,₅ = 1 / 4.56 = 0.22`, lang: "text" },
      { code: `Excel equivalents (right-tail versions):
  =T.INV(1 − α, df)          or  =T.INV.2T(2α, df)
  =CHISQ.INV.RT(α, df)
  =F.INV.RT(α, df1, df2)
  =NORM.S.INV(1 − α)         e.g. =NORM.S.INV(0.975) = 1.96`, lang: "text" },
      { summary: [
        L("A subscript α means area α to the RIGHT.", "ตัวห้อย α = พื้นที่ α ทางขวา"),
        L("t is symmetric (use −t on the left); χ² and F are not.", "t สมมาตร (ใช้ −t ทางซ้าย) χ² และ F ไม่สมมาตร"),
        L("F flip rule: f₁₋α,ν₁,ν₂ = 1/fα,ν₂,ν₁.", "กฎกลับ F: f₁₋α,ν₁,ν₂ = 1/fα,ν₂,ν₁"),
      ]},
    ],
  },
];
