import { L, type Lesson } from "../types";

export const SP6 = L("Hypothesis testing", "การทดสอบสมมติฐาน");

/** Section 6: logic of tests, errors, p-values, tests for means, variances, proportions. */
export const spTestLessons: Lesson[] = [
  {
    section: SP6,
    title: L("The logic: H₀, H₁, errors and p-values", "หลักคิด: H₀, H₁ ความผิดพลาด และ p-value"),
    blocks: [
      { p: L(
        "A hypothesis test is like a court case. **H₀ (null hypothesis)** is the 'innocent' default: no effect, no difference, the old value still holds. **H₁ (alternative hypothesis)** is the **research claim** you want to show. You reject H₀ only when the sample gives strong evidence against it.",
        "การทดสอบสมมติฐานเหมือนการพิจารณาคดี **H₀ (สมมติฐานว่าง)** คือค่าตั้งต้นแบบ 'บริสุทธิ์' คือไม่มีผล ไม่ต่างกัน หรือค่าเดิมยังใช้ได้ **H₁ (สมมติฐานทางเลือก)** คือ **ข้อกล่าวอ้างของงานวิจัย** ที่อยากพิสูจน์ จะปฏิเสธ H₀ ก็ต่อเมื่อตัวอย่างให้หลักฐานคัดค้านที่หนักแน่นพอ",
      )},
      { code: `Writing hypotheses: the '=' always goes in H₀.
  Claim 'average is LESS than 13'   H₀: μ ≥ 13 (or μ = 13)   H₁: μ < 13   left-tailed
  Claim 'average is MORE than 130'  H₀: μ ≤ 130              H₁: μ > 130  right-tailed
  Claim 'average is NOT 1.5'        H₀: μ = 1.5              H₁: μ ≠ 1.5  two-tailed`, lang: "text" },
      { h: L("How to word the conclusion", "การเขียนข้อสรุป") },
      { code: `Reject H₀          → 'The sample supports H₁ at significance level α.'
Do not reject H₀   → 'The sample is not enough to confirm H₁.'

Never say 'accept H₀' or 'H₀ is proven true'. Not finding evidence
is not the same as proving innocence.`, lang: "text" },
      { h: L("Two kinds of error", "ความผิดพลาดสองแบบ") },
      { code: `                        H₀ actually true       H₀ actually false
Reject H₀               TYPE I error  (α)      correct (power = 1 − β)
Do not reject H₀        correct                TYPE II error (β)

α = P(reject H₀ | H₀ true)       the 'false alarm' rate; YOU choose it (0.01, 0.05, 0.10)
β = P(don't reject | H₀ false)   the 'missed it' rate`, lang: "text" },
      { h: L("Six steps of every test", "หกขั้นตอนของทุกการทดสอบ") },
      { list: [
        L("1. State H₀ and H₁.", "1. ตั้ง H₀ และ H₁"),
        L("2. Choose α.", "2. กำหนด α"),
        L("3. Collect the sample.", "3. เก็บตัวอย่าง"),
        L("4. Compute the test statistic (Z, T, χ² or F).", "4. คำนวณตัวสถิติทดสอบ (Z, T, χ² หรือ F)"),
        L("5. Decision rule: compare with the critical value (or compare the p-value with α).", "5. เกณฑ์ตัดสินใจ: เทียบกับค่าวิกฤต (หรือเทียบ p-value กับ α)"),
        L("6. Conclude in the context of the problem.", "6. สรุปผลในบริบทของโจทย์"),
      ]},
      { h: L("p-value", "p-value") },
      { code: `p-value = the probability, IF H₀ were true, of getting a test statistic at
          least as extreme as the one you observed.

Small p → your data would be very surprising under H₀ → reject H₀.

Rule: reject H₀ if p-value < α.

  right-tailed: p = P(Z > z_obs)
  left-tailed:  p = P(Z < z_obs)
  two-tailed:   p = 2 · P(Z > |z_obs|)`, lang: "text" },
      { summary: [
        L("H₀ = the default with '='; H₁ = the research claim.", "H₀ = ค่าตั้งต้นที่มี '=' และ H₁ = ข้อกล่าวอ้าง"),
        L("Type I = rejecting a true H₀ (α); Type II = missing a false H₀ (β).", "Type I = ปฏิเสธ H₀ ที่จริง (α) และ Type II = ไม่ปฏิเสธ H₀ ที่เท็จ (β)"),
        L("Reject H₀ if p < α. Never write 'accept H₀'.", "ปฏิเสธ H₀ ถ้า p < α และไม่เขียนว่า 'ยอมรับ H₀'"),
      ]},
    ],
  },
  {
    section: SP6,
    title: L("Testing one mean", "การทดสอบค่าเฉลี่ยหนึ่งกลุ่ม"),
    blocks: [
      { code: `Test statistic = (estimate − hypothesised value) / SE

σ known (or n ≥ 30):    Z = (x̄ − μ₀) / (σ/√n)        (use s if σ unknown and n ≥ 30)
Normal, σ unknown:      T = (x̄ − μ₀) / (s/√n),  df = n − 1

Reject H₀ when:
  H₁: μ > μ₀   →  Z > z_α
  H₁: μ < μ₀   →  Z < −z_α
  H₁: μ ≠ μ₀   →  |Z| > z_{α/2}`, lang: "text" },
      { code: `Example 1 (large n, left-tailed): is the average time to find a first job
less than 13 weeks? n = 120, x̄ = 10, s = 7, α = 0.01
  H₀: μ ≥ 13    H₁: μ < 13
  Z = (10 − 13) / (7/√120) = −3 / 0.639 = −4.69
  Critical value: −z₀.₀₁ = −2.33.  −4.69 < −2.33 → reject H₀
  Conclusion: the sample supports that the average is under 13 weeks.

Example 2 (σ known, two-tailed): bearing diameter, target 1.5, σ = 0.01,
n = 25, x̄ = 1.4975, α = 0.05
  Z = (1.4975 − 1.5) / (0.01/5) = −0.0025 / 0.002 = −1.25
  |−1.25| < 1.96 → do not reject H₀
  p-value = 2 · P(Z > 1.25) = 2 · 0.1056 = 0.2112 > 0.05 ✓ same decision

Example 3 (t test, right-tailed): sodium content, H₁: μ > 130,
n = 19, x̄ = 130.476, s = 0.750, α = 0.10
  T = (130.476 − 130) / (0.750/√19) = 0.476 / 0.172 = 2.766
  t₀.₁₀,₁₈ = 1.330.  2.766 > 1.330 → reject H₀`, lang: "text" },
      { summary: [
        L("Statistic = (estimate − H₀ value)/SE.", "ตัวสถิติ = (ค่าประมาณ − ค่าใน H₀)/SE"),
        L("The direction of H₁ decides which tail holds the rejection region.", "ทิศของ H₁ กำหนดว่าเขตปฏิเสธอยู่หางไหน"),
      ]},
    ],
  },
  {
    section: SP6,
    title: L("Testing two means and paired data", "การทดสอบสองค่าเฉลี่ย และข้อมูลจับคู่"),
    blocks: [
      { code: `H₀: μ₁ − μ₂ = d₀      (d₀ is often 0, but can be any value, e.g. 2000)

Known σ / large n:  Z = [(x̄₁ − x̄₂) − d₀] / √(σ₁²/n₁ + σ₂²/n₂)
Equal variances:    T = [(x̄₁ − x̄₂) − d₀] / √(Sp²(1/n₁ + 1/n₂)),   df = n₁+n₂−2
Unequal (Welch):    T = [(x̄₁ − x̄₂) − d₀] / √(s₁²/n₁ + s₂²/n₂),    df = ν (Welch)
Paired:             T = (d̄ − d₀) / (s_d/√n),                      df = n − 1`, lang: "text" },
      { code: `Machines (σ known): H₁: μ₁ − μ₂ ≠ 0.005, x̄₁ − x̄₂ = 0.010, SE = 0.0101
  Z = (0.010 − 0.005) / 0.0101 = 0.494,  p = 2·P(Z > 0.49) = 0.624 → do not reject

Savings (large n): H₁: difference > 2000, observed 2500, SE = 153.09, α = 0.10
  Z = (2500 − 2000) / 153.09 = 3.266 > 1.28 → reject H₀

Pipes, pooled: H₁: μ₁ − μ₂ > 0.5, diff = 5.666, SE = 3.547, α = 0.05
  T = (5.666 − 0.5) / 3.547 = 1.456 < t₀.₀₅,₂₈ = 1.701 → do not reject

Pipes, Welch: H₁: μ₁ > μ₂, α = 0.10
  T = 5.666 / 3.547 = 1.597 > t₀.₁₀,₂₈ = 1.313 → reject H₀
  (the same data, but a smaller d₀ and a larger α change the decision)

Tyres, paired: H₁: mean difference > 100, n = 8, d̄ = 868.375, s_d = 1290.033, α = 0.10
  T = (868.375 − 100) / (1290.033/√8) = 768.375 / 456.1 = 1.68
  t₀.₁₀,₇ = 1.415 → 1.68 > 1.415 → reject H₀`, lang: "text" },
      { warn: L(
        "Paired or independent? If the **same unit** gives both numbers (the same car, the same person before and after), use **paired**. Treating paired data as independent wastes information and usually hides real differences.",
        "จับคู่หรืออิสระ? ถ้า **หน่วยเดียวกัน** ให้ค่าทั้งสอง (รถคันเดียวกัน คนเดียวกันก่อน-หลัง) ให้ใช้ **จับคู่** ถ้าคิดแบบอิสระจะเสียข้อมูล และมักซ่อนความแตกต่างที่มีจริง",
      )},
      { summary: [
        L("Two means: the same formula shape, (difference − d₀)/SE.", "สองค่าเฉลี่ย: รูปสูตรเหมือนเดิม (ผลต่าง − d₀)/SE"),
        L("Choose Z, pooled T, Welch T or paired T based on σ, equal variances and pairing.", "เลือก Z, pooled T, Welch T หรือ paired T ตาม σ ความแปรปรวนเท่ากัน และการจับคู่"),
      ]},
    ],
  },
  {
    section: SP6,
    title: L("Testing variances", "การทดสอบความแปรปรวน"),
    blocks: [
      { code: `One variance:   χ² = (n − 1)s² / σ₀²,  df = n − 1
  H₁: σ² > σ₀²  → reject if χ² > χ²_{α, n−1}
  H₁: σ² < σ₀²  → reject if χ² < χ²_{1−α, n−1}
  H₁: σ² ≠ σ₀²  → reject if outside [χ²_{1−α/2}, χ²_{α/2}]

Example: detergent fill. H₁: σ² > 0.01, n = 20, s² = 0.0153, α = 0.05
  χ² = 19 · 0.0153 / 0.01 = 29.07
  χ²₀.₀₅,₁₉ = 30.14.  29.07 < 30.14 → do not reject H₀`, lang: "text" },
      { code: `Two variances:  F = s₁² / s₂²,  df = (n₁ − 1, n₂ − 1)
  H₁: σ₁² ≠ σ₂²  → reject if F < f_{1−α/2} or F > f_{α/2}

Example: men s = 0.98 (n = 25), women s = 1.02 (n = 21), α = 0.05
  F = 0.98² / 1.02² = 0.9604 / 1.0404 = 0.923
  Acceptance region (0.43, 2.37) → 0.923 is inside → do not reject
  → the variances can be treated as equal`, lang: "text" },
      { summary: [
        L("χ² = (n−1)s²/σ₀² for one variance.", "χ² = (n−1)s²/σ₀² สำหรับความแปรปรวนหนึ่งกลุ่ม"),
        L("F = s₁²/s₂² for two variances; the left critical value uses the flip rule.", "F = s₁²/s₂² สำหรับสองกลุ่ม และค่าวิกฤตซ้ายใช้กฎกลับ"),
      ]},
    ],
  },
  {
    section: SP6,
    title: L("Testing proportions", "การทดสอบสัดส่วน"),
    blocks: [
      { code: `One proportion:  Z = (p̂ − P₀) / √( P₀(1 − P₀)/n )      ← use P₀ (from H₀) in the SE

Example: 27 of 89 accidents involved X. Is the share above 20%? α = 0.05
  p̂ = 27/89 = 0.3034
  Z = (0.3034 − 0.20) / √(0.2 · 0.8 / 89) = 0.1034 / 0.0424 = 2.44
  2.44 > 1.645 → reject H₀: the share is above 20%`, lang: "text" },
      { code: `Two proportions:

If H₀: P₁ − P₂ = 0, POOL the samples:
  p̄ = (x₁ + x₂) / (n₁ + n₂)
  Z = (p̂₁ − p̂₂) / √( p̄(1 − p̄)(1/n₁ + 1/n₂) )

If H₀: P₁ − P₂ = d₀ ≠ 0, DON'T pool:
  Z = [(p̂₁ − p̂₂) − d₀] / √( p̂₁(1−p̂₁)/n₁ + p̂₂(1−p̂₂)/n₂ )

Example: city A 385/500 = 0.77, city B 267/400 = 0.6675. Is there a difference?
  p̄ = (385 + 267) / 900 = 0.7244
  SE = √(0.7244 · 0.2756 · (1/500 + 1/400)) = 0.0300
  Z = (0.77 − 0.6675) / 0.0300 = 3.42 > 1.96 → reject H₀`, lang: "text" },
      { tip: L(
        "Why pool only when d₀ = 0? Under H₀: P₁ = P₂, both samples estimate the **same** P, so combining them gives a better estimate. If H₀ says they differ by d₀, they are not the same P, so you can't pool.",
        "ทำไมรวมกลุ่มเฉพาะเมื่อ d₀ = 0? เพราะภายใต้ H₀: P₁ = P₂ ทั้งสองตัวอย่างประมาณ P **ตัวเดียวกัน** การรวมจึงได้ค่าประมาณที่ดีกว่า ถ้า H₀ บอกว่าต่างกัน d₀ ก็ไม่ใช่ P เดียวกัน จึงรวมไม่ได้",
      )},
      { summary: [
        L("One proportion: use P₀ in the SE.", "สัดส่วนเดียว: ใช้ P₀ ใน SE"),
        L("Two proportions: pool if d₀ = 0; otherwise use the separate p̂'s.", "สองสัดส่วน: รวมกลุ่มถ้า d₀ = 0 ไม่เช่นนั้นใช้ p̂ แยกกัน"),
      ]},
    ],
  },
  {
    section: SP6,
    title: L("Choosing the right test: a decision map", "เลือกการทดสอบให้ถูก: แผนที่การตัดสินใจ"),
    blocks: [
      { code: `What are you testing?
│
├─ one MEAN
│    σ known ............................. Z
│    σ unknown, n ≥ 30 ................... Z (with s)
│    σ unknown, normal, small n .......... T, df = n − 1
│
├─ two MEANS
│    same units measured twice? .......... paired T, df = pairs − 1
│    σ's known / both n ≥ 30 ............. Z
│    s₁²/s₂² in [0.25, 4] ................ pooled T, df = n₁ + n₂ − 2
│    otherwise ........................... Welch T, df = ν
│
├─ three or more MEANS ................... one-way ANOVA (F)
│
├─ one VARIANCE .......................... χ², df = n − 1
├─ two VARIANCES ......................... F, df = (n₁ − 1, n₂ − 1)
│
├─ one PROPORTION ........................ Z with P₀ in the SE
└─ two PROPORTIONS ....................... Z (pooled if d₀ = 0)`, lang: "text" },
      { summary: [
        L("Identify: which parameter, how many groups, σ known?, paired?, equal variances?", "ระบุ: พารามิเตอร์ไหน กี่กลุ่ม รู้ σ ไหม จับคู่ไหม ความแปรปรวนเท่ากันไหม"),
      ]},
    ],
  },
];
