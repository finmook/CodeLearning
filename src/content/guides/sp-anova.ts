import { L, type Lesson } from "../types";

export const SP7 = L("One-way ANOVA", "การวิเคราะห์ความแปรปรวนทางเดียว");

/** Section 7: one-way analysis of variance. */
export const spAnovaLessons: Lesson[] = [
  {
    section: SP7,
    title: L("The idea of ANOVA and its assumptions", "แนวคิดของ ANOVA และข้อตกลงเบื้องต้น"),
    blocks: [
      { p: L(
        "To compare **three or more** group means, you could run a t test for every pair, but each test has its own α, so the chance of at least one false alarm grows quickly. **One-way ANOVA** tests all the groups at once with a single F test.",
        "ถ้าจะเปรียบเทียบค่าเฉลี่ย **สามกลุ่มขึ้นไป** อาจทำ t test ทีละคู่ก็ได้ แต่แต่ละการทดสอบมี α ของตัวเอง โอกาสที่จะมี false alarm อย่างน้อยหนึ่งครั้งจึงเพิ่มขึ้นเร็ว **One-way ANOVA** ทดสอบทุกกลุ่มพร้อมกันด้วย F test เดียว",
      )},
      { code: `H₀: μ₁ = μ₂ = … = μₖ          (all group means are equal)
H₁: at least one mean differs`, lang: "text" },
      { h: L("The key idea: split the total variation", "หัวใจ: แยกความแปรผันรวม") },
      { code: `SST  =  SSB  +  SSW
total    between    within
         groups     groups

SSB: how far the GROUP MEANS are from the overall mean (signal)
SSW: how far each value is from ITS OWN group's mean (noise)

F = (signal per df) / (noise per df) = MSB / MSW

If the group means really differ, SSB is large compared with SSW → F is big.
If H₀ is true, F ≈ 1.`, lang: "text" },
      { h: L("Assumptions", "ข้อตกลงเบื้องต้น") },
      { list: [
        L("**Normality:** each group is roughly normal. Course check: skewness and kurtosis are both within ±1.", "**ความเป็นปกติ:** แต่ละกลุ่มประมาณปกติ เกณฑ์ของวิชา: ความเบ้และความโด่งอยู่ใน ±1"),
        L("**Equal variances:** check that s²max / s²min is between 0.25 and 4.", "**ความแปรปรวนเท่ากัน:** ตรวจว่า s²max / s²min อยู่ระหว่าง 0.25 ถึง 4"),
        L("**Independent random samples** in each group.", "**ตัวอย่างสุ่มที่เป็นอิสระ** ในแต่ละกลุ่ม"),
        L("**Equal group sizes** make ANOVA robust to small violations of the first two.", "**ขนาดกลุ่มเท่ากัน** ทำให้ ANOVA ทนต่อการละเมิดสองข้อแรกได้ดีขึ้น"),
      ]},
      { summary: [
        L("ANOVA tests H₀: all μ equal, with one F test.", "ANOVA ทดสอบ H₀: μ ทุกตัวเท่ากัน ด้วย F test เดียว"),
        L("SST = SSB + SSW; F = MSB/MSW.", "SST = SSB + SSW และ F = MSB/MSW"),
        L("Assumptions: normal, equal variances, independent samples.", "ข้อตกลง: ปกติ ความแปรปรวนเท่ากัน ตัวอย่างอิสระ"),
      ]},
    ],
  },
  {
    section: SP7,
    title: L("Computing ANOVA by hand: the table", "คำนวณ ANOVA ด้วยมือ: ตาราง ANOVA"),
    blocks: [
      { code: `k  = number of groups          nᵢ = size of group i,   N = Σ nᵢ
Tᵢ = total of group i          T  = grand total = Σ Tᵢ
Σy² = the sum of EVERY value squared

SST = Σy² − T²/N
SSB = Σ (Tᵢ² / nᵢ) − T²/N
SSW = SST − SSB

T²/N is the 'correction term': it appears in both formulas.`, lang: "text" },
      { code: `ANOVA table
Source    SS     df       MS               F
───────   ───    ──────   ──────────────   ─────────
Between   SSB    k − 1    MSB = SSB/(k−1)  MSB/MSW
Within    SSW    N − k    MSW = SSW/(N−k)
Total     SST    N − 1

Reject H₀ if F > F_{α, k−1, N−k}`, lang: "text" },
      { h: L("Example 1: folate level by breathing type (3 groups)", "ตัวอย่าง 1: ระดับโฟเลตตามรูปแบบการหายใจ (3 กลุ่ม)") },
      { code: `n = 8, 9, 5  → N = 22,  k = 3
Totals T₁ = 2469, T₂ = 2293, T₃ = 1390  → T = 6152
Σy² = 1,766,008

Correction  T²/N = 6152² / 22 = 1,720,322.9
SST = 1,766,008 − 1,720,322.9 = 45,685.09
SSB = 2469²/8 + 2293²/9 + 1390²/5 − 1,720,322.9 = 12,297.66
SSW = 45,685.09 − 12,297.66 = 33,387.43

Source    SS          df    MS          F
Between   12,297.66    2    6,148.83    3.499
Within    33,387.43   19    1,757.23
Total     45,685.09   21

F₀.₁₀,₂,₁₉ = 2.61.  3.499 > 2.61 → reject H₀ at α = 0.10
Variance check: 2712.27 / 1139.5 = 2.38 (inside 0.25–4) ✓`, lang: "text" },
      { h: L("Example 2: bank teller service times (4 groups)", "ตัวอย่าง 2: เวลาให้บริการของพนักงานธนาคาร (4 กลุ่ม)") },
      { code: `n = 5, 6, 6, 5 → N = 22,  k = 4
Totals 108, 87, 93, 110 → T = 398,   Σy² = 7614

T²/N = 398²/22 = 7200.18
SST = 7614 − 7200.18 = 413.82
SSB = 108²/5 + 87²/6 + 93²/6 + 110²/5 − 7200.18 = 255.62
SSW = 413.82 − 255.62 = 158.20

MSB = 255.62/3 = 85.21     MSW = 158.20/18 = 8.79
F = 85.21 / 8.79 = 9.695 > F₀.₀₅,₃,₁₈ = 3.16 → reject H₀
At least one teller's mean service time differs.`, lang: "text" },
      { h: L("In Excel", "ใน Excel") },
      { code: `Put each group in its own column → Data → Data Analysis → Anova: Single Factor
→ Input Range (all columns), Grouped By: Columns, Alpha 0.05 → OK
Output: a SUMMARY table (count, sum, average, variance per group) and the
ANOVA table with SS, df, MS, F, P-value and F crit.
Decision: reject H₀ if F > F crit (equivalently, P-value < α).`, lang: "text" },
      { warn: L(
        "ANOVA only tells you that **some** means differ, not **which** ones. Finding which pairs differ needs a follow-up (post-hoc) comparison.",
        "ANOVA บอกแค่ว่า **มีบาง** ค่าเฉลี่ยที่ต่างกัน ไม่ได้บอกว่า **คู่ไหน** ต้องทำการเปรียบเทียบเชิงซ้อน (post-hoc) ต่อ",
      )},
      { summary: [
        L("SST = Σy² − T²/N; SSB = ΣTᵢ²/nᵢ − T²/N; SSW = SST − SSB.", "SST = Σy² − T²/N, SSB = ΣTᵢ²/nᵢ − T²/N, SSW = SST − SSB"),
        L("df: k − 1 between, N − k within.", "df: ระหว่างกลุ่ม k − 1 ภายในกลุ่ม N − k"),
        L("Reject H₀ if F > F_{α,k−1,N−k}.", "ปฏิเสธ H₀ ถ้า F > F_{α,k−1,N−k}"),
      ]},
    ],
  },
];
