import { L, type Lesson } from "../types";

export const SP5 = L("Sampling distributions and confidence intervals", "การแจกแจงตัวอย่าง และช่วงความเชื่อมั่น");

/** Section 5: sampling distribution of x̄, CLT, CIs for means, variances, proportions. */
export const spCiLessons: Lesson[] = [
  {
    section: SP5,
    title: L("Sampling distributions, standard error and the CLT", "การแจกแจงตัวอย่าง ความคลาดเคลื่อนมาตรฐาน และ CLT"),
    blocks: [
      { p: L(
        "A **statistic** such as x̄ is itself a **random variable**: draw a different sample and you get a different x̄. Its probability distribution is called the **sampling distribution**. The gap between x̄ and μ is the **sampling error**.",
        "**ค่าสถิติ** เช่น x̄ ก็เป็น **ตัวแปรสุ่ม**: สุ่มตัวอย่างใหม่ก็ได้ x̄ ใหม่ การแจกแจงของมันเรียกว่า **การแจกแจงตัวอย่าง (sampling distribution)** และระยะห่างระหว่าง x̄ กับ μ คือ **ความคลาดเคลื่อนจากการสุ่ม**",
      )},
      { code: `If the population is normal with mean μ and SD σ:

  X̄ ~ N( μ,  σ²/n )

  centre of the x̄'s       = μ           (x̄ is unbiased)
  standard error  SE      = σ / √n      (the SD of the x̄'s)

In words: averages vary LESS than single values, and the more values you
          average, the less they vary. Quadruple n → halve the SE.

Z = (x̄ − μ) / (σ/√n)`, lang: "text" },
      { code: `Example: resistors with μ = 100 Ω, σ = 10 Ω.
  n = 9:   SE = 10/3 = 3.33   P(98 < X̄ < 102) = P(−0.6 < Z < 0.6) = 0.4514
  n = 25:  SE = 10/5 = 2      P(98 < X̄ < 102) = P(−1 < Z < 1)     = 0.6826
  A bigger sample → x̄ lands closer to μ more often.`, lang: "text" },
      { h: L("Central limit theorem (CLT)", "ทฤษฎีบทขีดจำกัดกลาง (CLT)") },
      { p: L(
        "The CLT says: **whatever the population's shape**, if n is large (the rule of thumb is **n ≥ 30**), X̄ is approximately normal with mean μ and SE σ/√n. If σ is unknown, use s in its place.",
        "CLT บอกว่า **ไม่ว่าประชากรจะมีรูปร่างแบบไหน** ถ้า n ใหญ่ (หลักทั่วไป **n ≥ 30**) X̄ จะประมาณได้ด้วยการแจกแจงปกติที่มีค่าเฉลี่ย μ และ SE = σ/√n ถ้าไม่รู้ σ ให้ใช้ s แทน",
      )},
      { code: `Example: goals per match ~ Poisson(λ = 3). So μ = 3 and σ = √3 (not normal!).
50 matches: P(average > 3.5)?
  SE = √3 / √50 = 0.245
  z  = (3.5 − 3) / 0.245 = 2.04
  P(Z > 2.04) = 0.0207`, lang: "text" },
      { summary: [
        L("X̄ has mean μ and SE = σ/√n.", "X̄ มีค่าเฉลี่ย μ และ SE = σ/√n"),
        L("CLT: for n ≥ 30, X̄ is approximately normal whatever the population's shape.", "CLT: n ≥ 30 X̄ ประมาณปกติไม่ว่าประชากรเป็นรูปแบบใด"),
        L("SD describes single values; SE describes averages.", "SD อธิบายค่าเดี่ยว SE อธิบายค่าเฉลี่ย"),
      ]},
    ],
  },
  {
    section: SP5,
    title: L("Confidence interval for one mean", "ช่วงความเชื่อมั่นของค่าเฉลี่ยหนึ่งกลุ่ม"),
    blocks: [
      { p: L(
        "A single number (a **point estimate**) like x̄ = 168 is almost never exactly μ. A **confidence interval (CI)** gives a range instead: 'we are 95% confident μ is between 164.86 and 171.14'. The general shape is always **estimate ± (critical value) × (standard error)**.",
        "ตัวเลขเดียว (**ค่าประมาณแบบจุด**) เช่น x̄ = 168 แทบไม่มีทางเท่ากับ μ พอดี **ช่วงความเชื่อมั่น (CI)** ให้เป็นช่วงแทน: 'มั่นใจ 95% ว่า μ อยู่ระหว่าง 164.86 ถึง 171.14' รูปทั่วไปคือ **ค่าประมาณ ± (ค่าวิกฤต) × (ความคลาดเคลื่อนมาตรฐาน)** เสมอ",
      )},
      { h: L("Which formula? Three cases", "ใช้สูตรไหน? สามกรณี") },
      { code: `Case                                   CI for μ
─────────────────────────────────────  ─────────────────────────
1. Normal population, σ KNOWN          x̄ ± z_{α/2} · σ/√n
2. Any population, n ≥ 30 (CLT)        x̄ ± z_{α/2} · s/√n
3. Normal population, σ UNKNOWN        x̄ ± t_{α/2, n−1} · s/√n

Confidence 90% → z = 1.645 · 95% → z = 1.96 · 98% → z = 2.33 · 99% → z = 2.575
(α = 1 − confidence; split α into two tails, α/2 each.)`, lang: "text" },
      { code: `Case 1: heights with σ = 8, n = 25, x̄ = 168. 95% CI?
  SE = 8/√25 = 1.6
  168 ± 1.96 · 1.6 = 168 ± 3.136  →  164.86 to 171.14

Case 2: IQ, n = 120, x̄ = 95.2, s = 15.8. 98% CI?
  SE = 15.8/√120 = 1.442
  95.2 ± 2.33 · 1.442 = 95.2 ± 3.36  →  91.84 to 98.56

Case 3: margarine fat, n = 6, x̄ = 16.983, s = 0.319. 95% CI?
  df = 5, t₀.₀₂₅,₅ = 2.571
  SE = 0.319/√6 = 0.130
  16.983 ± 2.571 · 0.130 = 16.983 ± 0.335  →  16.648 to 17.318`, lang: "text" },
      { tip: L(
        "What '95% confident' really means: if you repeated the sampling many times and built a CI each time, about 95% of those intervals would contain the true μ. It is **not** 'μ has a 95% chance of being in this particular interval', because μ is fixed.",
        "'มั่นใจ 95%' แปลว่า: ถ้าสุ่มตัวอย่างซ้ำหลายๆ ครั้งและสร้าง CI ทุกครั้ง ประมาณ 95% ของช่วงเหล่านั้นจะครอบ μ ตัวจริง **ไม่ได้** แปลว่า 'μ มีโอกาส 95% ที่จะอยู่ในช่วงนี้' เพราะ μ เป็นค่าคงที่",
      )},
      { summary: [
        L("CI = estimate ± critical value × SE.", "CI = ค่าประมาณ ± ค่าวิกฤต × SE"),
        L("σ known or n ≥ 30 → z; normal with σ unknown and small n → t with df = n − 1.", "รู้ σ หรือ n ≥ 30 → z; ปกติ ไม่รู้ σ และ n เล็ก → t df = n − 1"),
        L("Higher confidence → wider interval; bigger n → narrower interval.", "ความเชื่อมั่นสูงขึ้น → ช่วงกว้างขึ้น; n ใหญ่ขึ้น → ช่วงแคบลง"),
      ]},
    ],
  },
  {
    section: SP5,
    title: L("Two means: independent samples and paired data", "สองค่าเฉลี่ย: ตัวอย่างอิสระ และข้อมูลจับคู่"),
    blocks: [
      { p: L(
        "Comparing two groups means estimating μ₁ − μ₂. If the CI **contains 0**, the data can't rule out 'no difference'.",
        "การเปรียบเทียบสองกลุ่มคือการประมาณ μ₁ − μ₂ ถ้า CI **ครอบ 0** แปลว่าข้อมูลตัดความเป็นไปได้ว่า 'ไม่ต่างกัน' ออกไม่ได้",
      )},
      { h: L("Case A: σ₁, σ₂ known (or both n ≥ 30)", "กรณี A: รู้ σ₁, σ₂ (หรือ n ทั้งคู่ ≥ 30)") },
      { code: `(x̄₁ − x̄₂) ± z_{α/2} · √(σ₁²/n₁ + σ₂²/n₂)       (use s for σ if n ≥ 30)

Variances ADD when you subtract two independent things.

Example: two filling machines, σ₁ = 0.020, σ₂ = 0.025, n = 10 each, x̄₁ − x̄₂ = 0.010
  SE = √(0.020²/10 + 0.025²/10) = 0.0101
  90% CI: 0.010 ± 1.645 · 0.0101 → −0.007 to 0.027   (contains 0)

Example: savings, men vs women (large n): x̄₁ − x̄₂ = −2500, SE = 153.09
  95% CI: −2500 ± 1.96 · 153.09 → −2800 to −2200     (doesn't contain 0)`, lang: "text" },
      { h: L("Case B: σ unknown, assumed equal → pooled t", "กรณี B: ไม่รู้ σ แต่สมมติว่าเท่ากัน → pooled t") },
      { code: `Sp² = [(n₁−1)s₁² + (n₂−1)s₂²] / (n₁ + n₂ − 2)     (a weighted average of the two s²)
(x̄₁ − x̄₂) ± t_{α/2, n₁+n₂−2} · √(Sp² (1/n₁ + 1/n₂))

Example: two kinds of pipe, n₁ = n₂ = 15
  x̄₁ = 197.733, s₁ = 9.982      x̄₂ = 192.067, s₂ = 9.438
  Sp² = (14 · 99.64 + 14 · 89.08) / 28 = 94.35
  SE  = √(94.35 · (1/15 + 1/15)) = 3.547
  t₀.₀₂₅,₂₈ = 2.048
  95% CI: 5.666 ± 2.048 · 3.547 = 5.666 ± 7.264 → −1.598 to 12.930`, lang: "text" },
      { h: L("Case C: σ unknown, NOT equal → Welch t", "กรณี C: ไม่รู้ σ และไม่เท่ากัน → Welch t") },
      { code: `(x̄₁ − x̄₂) ± t_{α/2, ν} · √(s₁²/n₁ + s₂²/n₂)

ν = (s₁²/n₁ + s₂²/n₂)² / [ (s₁²/n₁)²/(n₁−1) + (s₂²/n₂)²/(n₂−1) ]
  → round to a whole number (e.g. 27.91 → 28)

Rule of thumb for 'equal variances?': if s₁²/s₂² is between 0.25 and 4,
treating them as equal is acceptable. (One slide uses the stricter 0.5–2.)`, lang: "text" },
      { h: L("Paired data", "ข้อมูลจับคู่") },
      { code: `When each unit is measured TWICE (before/after, left/right tyre on the same car),
the two samples are NOT independent. Work with the differences d = x₁ − x₂.

d̄ ± t_{α/2, n−1} · s_d / √n            (n = number of pairs)

Example: tyre wear on 8 cars, d̄ = 868.375, s_d = 1290.033
  SE = 1290.033/√8 = 456.10,   t₀.₀₂₅,₇ = 2.365
  95% CI: 868.375 ± 1078.67 → −210.29 to 1947.04   (contains 0)`, lang: "text" },
      { summary: [
        L("Independent groups: SE = √(σ₁²/n₁ + σ₂²/n₂).", "กลุ่มอิสระ: SE = √(σ₁²/n₁ + σ₂²/n₂)"),
        L("Equal variances → pooled Sp², df = n₁ + n₂ − 2; unequal → Welch df.", "ความแปรปรวนเท่ากัน → Sp² df = n₁ + n₂ − 2; ไม่เท่า → df ของ Welch"),
        L("Paired → work on the differences d with a one-sample t, df = pairs − 1.", "จับคู่ → ใช้ผลต่าง d กับ t หนึ่งกลุ่ม df = จำนวนคู่ − 1"),
        L("A CI that contains 0 → no evidence of a difference.", "CI ครอบ 0 → ไม่มีหลักฐานว่าต่างกัน"),
      ]},
    ],
  },
  {
    section: SP5,
    title: L("Variance (χ²) and variance ratio (F)", "ความแปรปรวน (χ²) และอัตราส่วนความแปรปรวน (F)"),
    blocks: [
      { h: L("One variance: chi-square", "ความแปรปรวนหนึ่งกลุ่ม: ไคกำลังสอง") },
      { code: `If the population is normal:  χ² = (n − 1) s² / σ²   ~ χ² with df = n − 1

CI for σ²:
  [ (n−1)s² / χ²_{α/2, n−1} ,  (n−1)s² / χ²_{1−α/2, n−1} ]

Note: the BIG χ² value gives the LOWER limit (it's in the denominator).

Example: detergent fill, n = 20, s² = 0.0153. 99% CI for σ²?
  (n−1)s² = 19 · 0.0153 = 0.2907
  χ²₀.₀₀₅,₁₉ = 38.58     χ²₀.₉₉₅,₁₉ = 6.844
  0.2907/38.58 = 0.0075     0.2907/6.844 = 0.0425
  → σ² is between 0.0075 and 0.0425

Example: if σ² = 0.02 and n = 20, P(S² > 0.03)?
  χ² = 19 · 0.03 / 0.02 = 28.5 → P(χ²₁₉ > 28.5) ≈ 0.078`, lang: "text" },
      { h: L("Two variances: F", "สองความแปรปรวน: F") },
      { code: `F = (s₁²/σ₁²) / (s₂²/σ₂²)   ~ F with df (n₁−1, n₂−1)

CI for σ₁²/σ₂²:
  [ (s₁²/s₂²) · 1/f_{α/2, ν₁, ν₂} ,  (s₁²/s₂²) · f_{α/2, ν₂, ν₁} ]

Example: pipes, s₁² = 99.64, s₂² = 89.08, n = 15 each. 90% CI?
  s₁²/s₂² = 1.119,  f₀.₀₅,₁₄,₁₄ = 2.46
  1.119 / 2.46 = 0.455      1.119 × 2.46 = 2.753
  → CI 0.455 to 2.753, which contains 1 → equal variances are plausible
    (so the pooled t was a fair choice)

Excel: =F.INV.RT(0.05, 14, 14)`, lang: "text" },
      { tip: L(
        "For a difference, check whether the CI contains **0**. For a ratio, check whether it contains **1**.",
        "ผลต่างให้ดูว่า CI ครอบ **0** ไหม อัตราส่วนให้ดูว่าครอบ **1** ไหม",
      )},
      { summary: [
        L("χ² = (n−1)s²/σ²; for a CI, divide (n−1)s² by the two χ² values.", "χ² = (n−1)s²/σ² และ CI ใช้ (n−1)s² หารด้วยค่า χ² สองค่า"),
        L("F = ratio of the two s²; a CI for σ₁²/σ₂² that contains 1 → variances may be equal.", "F = อัตราส่วน s² และ CI ของ σ₁²/σ₂² ครอบ 1 → ความแปรปรวนอาจเท่ากัน"),
      ]},
    ],
  },
  {
    section: SP5,
    title: L("Proportions: one and two", "สัดส่วน: หนึ่งกลุ่ม และสองกลุ่ม"),
    blocks: [
      { code: `Sample proportion  p̂ = x / n         (x = number with the property)

For large n:   P̂ ~ N( P,  P(1−P)/n )

CI for P:      p̂ ± z_{α/2} · √( p̂(1−p̂)/n )

Example: 13 of 300 items are defective. 95% CI?
  p̂ = 0.043,  SE = √(0.043 · 0.957 / 300) = 0.0118
  0.043 ± 1.96 · 0.0118 = 0.043 ± 0.023 → 0.020 to 0.066

Example: the true P = 0.02, n = 100. P(p̂ ≤ 0.03)?
  SE = √(0.02 · 0.98 / 100) = 0.014
  z = (0.03 − 0.02)/0.014 = 0.71 → 1 − 0.2389 = 0.7611`, lang: "text" },
      { h: L("Two proportions", "สองสัดส่วน") },
      { code: `CI for P₁ − P₂:
  (p̂₁ − p̂₂) ± z_{α/2} · √( p̂₁(1−p̂₁)/n₁ + p̂₂(1−p̂₂)/n₂ )

Example: 253/300 = 0.843 vs 196/300 = 0.653. 99% CI?
  diff = 0.19
  SE = √(0.843·0.157/300 + 0.653·0.347/300) = 0.0346
  0.19 ± 2.575 · 0.0346 = 0.19 ± 0.09 → 0.10 to 0.28   (doesn't contain 0)`, lang: "text" },
      { summary: [
        L("p̂ = x/n; SE = √(p̂(1−p̂)/n).", "p̂ = x/n และ SE = √(p̂(1−p̂)/n)"),
        L("Two proportions: add the two variances under the square root.", "สองสัดส่วน: บวกความแปรปรวนสองตัวใต้รูท"),
      ]},
    ],
  },
];
