import { L, type Lesson } from "../types";

export const PR4 = L("Evaluation, SVM & neural networks", "การประเมินผล, SVM และ neural network");

/** Section 4 of Pattern Recognition: L04 data splitting/ROC, SVM, L05 neural networks. */
export const modelLessons: Lesson[] = [
  {
    section: PR4,
    title: L("Splitting data and cross-validation", "การแบ่งข้อมูลและ cross-validation"),
    blocks: [
      { h: L("Parameters vs hyper-parameters", "Parameter กับ hyper-parameter") },
      { list: [
        L("**Parameters** are learned by the algorithm: weights in linear regression, probabilities in histogram bins, Gaussian means.", "**Parameter** คือสิ่งที่อัลกอริทึมเรียนเอง: weight ใน linear regression, ความน่าจะเป็นในช่อง histogram, ค่าเฉลี่ยของ Gaussian"),
        L("**Hyper-parameters** are choices you make: the histogram bin size, parametric or not, k in kNN, the learning rate. Tune them on a **validation set**.", "**Hyper-parameter** คือสิ่งที่เราเลือกเอง: ขนาดช่อง histogram, ใช้ parametric หรือไม่, k ใน kNN, learning rate ให้ปรับบน **validation set**"),
        L("**Majority-class baseline:** when one class dominates (common in real life), the recogniser drifts toward it through the prior term. Always compare against 'always predict the majority'.", "**Majority-class baseline:** เมื่อ class หนึ่งมีมากกว่ามาก (เกิดบ่อยในชีวิตจริง) recogniser จะเอนไปทาง class นั้นผ่านพจน์ prior ต้องเทียบกับ 'ทาย class ส่วนใหญ่ตลอด' เสมอ"),
      ]},
      { h: L("Ways to split", "วิธีแบ่งข้อมูล") },
      { code: `Train / test split        80% train | 20% test   (ratio can change)
  1,000,000 samples → even 2% test is 20,000: plenty
  500 samples       → 100 test samples: a noisy estimate
  Stratified split: keep the class proportions the same in both parts

Leave-one-out             train on N−1, test on the 1 left out, repeat N times

Multiple random splits    split → train → test, 10 times, average the scores
                          estimates the EXPECTED performance

k-fold cross-validation   3-fold:
  fold 1 = TEST  | fold 2 = train | fold 3 = train
  fold 1 = train | fold 2 = TEST  | fold 3 = train
  fold 1 = train | fold 2 = train | fold 3 = TEST
  every sample is tested exactly once`, lang: "text" },
      { h: L("Validation sets: don't cheat", "Validation set: ห้ามโกง") },
      { code: `| training set | validation set | test set |
      fit θ        choose model &        report the final number
                   hyper-parameters      (touch as little as possible)

CV with a fixed test set: rotate which fold is validation; keep the test set frozen.
Nested CV: if the fixed test set is too small to trust, also rotate the test split
           (an outer loop of test splits, each with an inner loop for validation).`, lang: "text" },
      { warn: L(
        "If you pick the model by looking at test scores, the test score is no longer an honest estimate: you've tuned on it. Decide everything on validation performance; open the test set at the end.",
        "ถ้าเลือก model โดยดูคะแนน test คะแนน test จะไม่ใช่ค่าประมาณที่ตรงไปตรงมาอีกต่อไป เพราะเราปรับตามมันแล้ว ให้ตัดสินใจทุกอย่างจากผลบน validation แล้วค่อยเปิด test set ตอนท้าย",
      )},
      { h: L("The math: how much can you trust a test score?", "คณิต: เชื่อคะแนน test ได้แค่ไหน") },
      { code: `A test score measured on n samples is itself a random estimate.
Standard error of an accuracy p:   SE = √( p(1 − p) / n )
95% range ≈ p ± 1.96 · SE

p = 0.90:
  n = 100   → SE = √(0.09/100)  = 0.030 → 90% ± 5.9%   (anywhere from 84% to 96%!)
  n = 1000  → SE = √(0.09/1000) = 0.0095 → 90% ± 1.9%
  10× more data → only √10 ≈ 3.2× more precise.

k-fold CV score = (score₁ + score₂ + … + score_k) / k
  3 folds scoring 0.80, 0.84, 0.82 → CV estimate 0.82, and the spread
  (0.80–0.84) tells you how stable the model is.

Why 1,000 validation samples to see a 0.1% difference: one sample = 1/1000 = 0.1%,
so with fewer samples a 0.1% change can't even be expressed.`, lang: "text" },
      { h: L("What's a good data size in practice?", "ขนาดข้อมูลที่ดีในทางปฏิบัติ") },
      { list: [
        L("In real projects you collect data yourself. **Collect test and validation data first**, and make them as close to the real use case as possible. Training data can differ slightly if needed.", "ในโปรเจกต์จริงเราเก็บข้อมูลเอง **เก็บข้อมูล test และ validation ก่อน** และให้ใกล้กับการใช้งานจริงที่สุด ข้อมูล train ต่างไปบ้างได้ถ้าจำเป็น"),
        L("**Test data:** big enough for a good estimate and covering the expected use cases. Statistical sample-size estimates help.", "**ข้อมูล test:** ใหญ่พอให้ประมาณได้ดี และครอบคลุมกรณีการใช้งานที่คาดไว้ การประมาณขนาดตัวอย่างทางสถิติช่วยได้"),
        L("**Validation data:** big enough to tell models apart. To see a 0.1% difference you need at least 1,000 samples (one sample = 0.1%).", "**ข้อมูล validation:** ใหญ่พอจะแยก model ออกจากกันได้ ถ้าต้องการเห็นความต่าง 0.1% ต้องมีอย่างน้อย 1,000 ตัวอย่าง (หนึ่งตัวอย่าง = 0.1%)"),
        L("**Training data:** enough to hit your target performance. Hard to know in advance; read the literature or plot performance against data size (a learning curve).", "**ข้อมูล train:** พอที่จะถึงเป้าประสิทธิภาพ ยากที่จะรู้ล่วงหน้า ให้อ่านงานวิจัยหรือ plot ประสิทธิภาพเทียบกับขนาดข้อมูล (learning curve)"),
      ]},
      { summary: [
        L("Parameters are learned; hyper-parameters are chosen on validation data.", "parameter ถูกเรียนรู้ ส่วน hyper-parameter เลือกจากข้อมูล validation"),
        L("k-fold CV tests every sample once; stratify to keep class ratios.", "k-fold CV ทดสอบทุกตัวอย่างครั้งเดียว และ stratify เพื่อรักษาสัดส่วน class"),
        L("Freeze the test set; collect validation and test data first.", "แช่แข็ง test set และเก็บข้อมูล validation กับ test ก่อน"),
      ]},
    ],
  },
  {
    section: PR4,
    title: L("ROC curves and choosing a threshold", "ROC curve และการเลือก threshold"),
    blocks: [
      { p: L(
        "A classifier like logistic regression outputs a score between 0 and 1. You turn it into yes/no with a **threshold**. Moving the threshold trades true positives against false alarms. Here's the slides' flood example.",
        "classifier เช่น logistic regression ให้คะแนนระหว่าง 0 ถึง 1 เราเปลี่ยนเป็นใช่/ไม่ใช่ด้วย **threshold** การขยับ threshold คือการแลก true positive กับ false alarm ต่อไปนี้คือตัวอย่างน้ำท่วมจากสไลด์",
      )},
      { code: `Flood?  score   threshold 0.5   threshold 0.15
Yes     0.8     TP              TP
Yes     0.3     FN (miss)       TP
No      0.6     FA              FA
No      0.2     TN              FA
No      0.1     TN              TN

threshold 0.5:   TPR = 1/2   false alarm rate = 1/3   precision = 1/2   recall = 1/2
threshold 0.15:  TPR = 2/2   false alarm rate = 2/3   precision = 2/4   recall = 2/2
Lower threshold → catch more floods, but more false alarms.`, lang: "text" },
      { h: L("The ROC curve", "ROC curve") },
      { p: L(
        "The **Receiver Operating Characteristic** curve plots the true positive rate (y-axis) against the false alarm rate (x-axis) for **every** threshold. Threshold 1 gives the point (0, 0): say no to everything. Threshold 0 gives (1, 1): say yes to everything. A perfect detector reaches the top-left corner (0, 1); a coin flip lies on the diagonal.",
        "**Receiver Operating Characteristic** curve plot อัตรา true positive (แกน y) เทียบกับอัตรา false alarm (แกน x) ของ **ทุก** threshold threshold 1 ให้จุด (0, 0) คือตอบไม่ทุกอย่าง threshold 0 ให้ (1, 1) คือตอบใช่ทุกอย่าง detector ที่สมบูรณ์แบบไปถึงมุมซ้ายบน (0, 1) ส่วนการโยนเหรียญอยู่บนเส้นทแยง",
      )},
      { list: [
        L("**Comparing detectors:** if one curve is above the other everywhere, it's better. If they cross, it depends on where on the curve your application operates.", "**การเทียบ detector:** ถ้าเส้นหนึ่งอยู่สูงกว่าอีกเส้นตลอด เส้นนั้นดีกว่า ถ้าเส้นตัดกัน ขึ้นกับว่าแอปพลิเคชันของเราทำงานที่ส่วนไหนของเส้น"),
        L("The FA ↔ TP trade-off is why metrics must come from the application: know your application, know your users.", "การแลกกันระหว่าง FA ↔ TP คือเหตุผลที่ metric ต้องมาจากแอปพลิเคชัน: รู้จักแอปพลิเคชัน รู้จักผู้ใช้"),
      ]},
      { h: L("Picking the operating point with a cost line", "เลือกจุดทำงานด้วยเส้นต้นทุน") },
      { code: `miss rate = 1 − TPR.  Draw a line of 'equal cost' and see where it hits the curve.

A miss is as bad as a false alarm:      FAR = 1 − TPR   (x = 1 − y)
  where this line crosses the ROC curve = Equal Error Rate (EER)

Safety app, a miss costs 1000× a false alarm:
  FAR = 1000(1 − TPR)   (x = 1000 − 1000y) → operate near TPR ≈ 1

Regulation: at most 1 false alarm per year, 1 decision per day:
  FAR = 1/365 → a vertical line; take the highest TPR left of it`, lang: "text" },
      { code: `Churn prediction: flag customers about to cancel and call them with a promotion.
  normal fee 50, call cost 5, promotional fee 25

  miss (they leave, we did nothing)     → lose the 50 fee
  false alarm (they'd have stayed)       → 5 for the call + 25 discount = 30
  expected cost = 50 · (#misses) + 30 · (#false alarms)
  → choose the threshold on the ROC curve that minimises it`, lang: "text" },
      { h: L("The math of AUC", "คณิตของ AUC") },
      { code: `AUC = area under the ROC curve
    = P(a random positive gets a HIGHER score than a random negative)

Flood example: positives score 0.8, 0.3;  negatives score 0.6, 0.2, 0.1
  all positive–negative pairs: 2 × 3 = 6
  0.8 beats 0.6, 0.2, 0.1   → 3 wins
  0.3 beats 0.2, 0.1        → 2 wins (loses to 0.6)
  AUC = 5/6 ≈ 0.83
Random guessing → 0.5 (the diagonal);  perfect ranking → 1.0.
AUC only looks at the ORDER of the scores, not at any single threshold.`, lang: "text" },
      { h: L("Squashing a curve into one number (careful!)", "บีบเส้นโค้งให้เหลือตัวเลขเดียว (ระวัง!)") },
      { list: [
        L("**EER**, **area under the curve (AUC)**, and the **F score** each summarise the curve, and each hides where the detector is good or bad.", "**EER**, **พื้นที่ใต้เส้นโค้ง (AUC)** และ **F score** ต่างก็สรุปเส้นโค้ง และต่างก็ซ่อนว่า detector ดีหรือแย่ตรงไหน"),
        L("**DET curve** (Detection Error Trade-off): plots miss rate against false alarm rate, often on log scales for clarity.", "**DET curve** (Detection Error Trade-off): plot miss rate เทียบกับ false alarm rate มักใช้ log scale ให้เห็นชัด"),
        L("**PR curve**: precision against recall; useful when positives are rare.", "**PR curve**: precision เทียบกับ recall มีประโยชน์เมื่อ positive มีน้อย"),
      ]},
      { summary: [
        L("ROC: TPR vs false alarm rate as the threshold sweeps from 1 to 0.", "ROC: TPR เทียบกับ false alarm rate เมื่อ threshold เลื่อนจาก 1 ไป 0"),
        L("Pick the point with the application's costs: EER for equal costs, a steep line when misses are expensive.", "เลือกจุดตามต้นทุนของแอปพลิเคชัน: EER เมื่อต้นทุนเท่ากัน เส้นชันเมื่อการพลาดแพง"),
        L("AUC/EER/F compress the curve; use them with care.", "AUC/EER/F บีบเส้นโค้ง ใช้อย่างระวัง"),
      ]},
    ],
  },
  {
    section: PR4,
    title: L("Support vector machines: the maximum margin", "Support vector machine: margin ที่กว้างที่สุด"),
    blocks: [
      { p: L(
        "Many lines can separate two classes. Which is best? Logistic regression cares about every point. An **SVM** cares about the borderline cases only: it picks the line with the widest empty **margin** on both sides. The aim is better generalisation: SVM cares more about reducing variance than bias.",
        "เส้นที่แยกสอง class ได้มีหลายเส้น เส้นไหนดีที่สุด logistic regression สนใจทุกจุด แต่ **SVM** สนใจเฉพาะกรณีก้ำกึ่ง มันเลือกเส้นที่มี **margin** ว่างกว้างที่สุดทั้งสองข้าง เป้าหมายคือ generalise ได้ดีขึ้น SVM สนใจการลด variance มากกว่าการลด bias",
      )},
      { h: L("Geometry of a linear boundary", "เรขาคณิตของเส้นแบ่งเชิงเส้น") },
      { code: `g(x) = wᵀx + b         boundary: g(x) = 0,   class +1 if g(x) > 0

If x₁ and x₂ are both on the boundary:  wᵀ(x₁ − x₂) = 0
  → w is perpendicular (normal) to the boundary.
Scaling w and b by the same number doesn't move the boundary.

Distance from a point x to the boundary (geometric margin):
  γ = (wᵀx + b) / ‖w‖
w = (1, 1), b = −3, x = (3, 2):  (3 + 2 − 3)/√2 = 1.41`, lang: "text" },
      { tip: L(
        "Why divide by ‖w‖? The 'functional margin' wᵀx + b doubles if you double w, even though the line didn't move. Dividing by the length gives a scale-free, real distance.",
        "ทำไมต้องหารด้วย ‖w‖? 'functional margin' wᵀx + b จะเพิ่มเป็นสองเท่าถ้าคูณ w สอง ทั้งที่เส้นไม่ได้ขยับ การหารด้วยความยาวให้ระยะทางจริงที่ไม่ขึ้นกับ scale",
      )},
      { h: L("Support vectors and the objective", "Support vector และ objective") },
      { code: `Fix the scale so the closest points satisfy wᵀx + b = ±1.
Those closest points are the SUPPORT VECTORS.
Margin width = distance between the two lines wᵀx + b = +1 and −1 = 2 / ‖w‖

Maximise 2/‖w‖  ⇔  minimise ‖w‖ (or ½wᵀw, easier to differentiate)

SVM:  minimise  ½ wᵀw
      subject to  yᵢ (wᵀxᵢ + b) ≥ 1   for every i,   yᵢ ∈ {+1, −1}
      'every point on its correct side, at least 1 unit away'

Convex (no local minima). Solved by quadratic programming (QP).`, lang: "text" },
      { h: L("Hinge loss", "Hinge loss") },
      { code: `The constraint yᵢ(wᵀxᵢ + b) ≥ 1 can be written as a loss:
  hinge = max(0, 1 − yᵢ(wᵀxᵢ + b))

  y = +1, score 2.0  → max(0, 1 − 2)   = 0     safely correct, ignored
  y = +1, score 0.3  → max(0, 1 − 0.3) = 0.7   correct but inside the margin
  y = +1, score −1   → max(0, 1 + 1)   = 2     wrong side

Logistic regression uses log loss (binary cross-entropy): every point
always contributes a little. Hinge loss is exactly 0 for easy points.`, lang: "text" },
      { h: L("When the classes overlap: slack", "เมื่อ class ซ้อนกัน: slack") },
      { code: `Give each point an allowed error εᵢ ≥ 0 (a 'slack variable'):
  minimise   ½ wᵀw + C Σ εᵢ
  subject to yᵢ (wᵀxᵢ + b) ≥ 1 − εᵢ,   εᵢ ≥ 0

C = how much we care about slack
  big C   → slack is expensive → fit training data tightly (risk overfitting)
  small C → wide margin, tolerate errors (risk underfitting)`, lang: "text" },
      { summary: [
        L("SVM finds the boundary with the widest margin 2/‖w‖; only support vectors matter.", "SVM หาเส้นแบ่งที่มี margin กว้างที่สุด 2/‖w‖ และสนใจแค่ support vector"),
        L("Objective: minimise ½wᵀw s.t. yᵢ(wᵀxᵢ + b) ≥ 1 — convex, solved by QP.", "objective: minimise ½wᵀw โดย yᵢ(wᵀxᵢ + b) ≥ 1 เป็น convex แก้ด้วย QP"),
        L("Hinge loss max(0, 1 − y·score); slack with weight C handles overlap.", "hinge loss max(0, 1 − y·score) และ slack ที่มีน้ำหนัก C รับมือข้อมูลที่ซ้อนกัน"),
      ]},
    ],
  },
  {
    section: PR4,
    title: L("SVM: the dual form and kernels", "SVM: dual form และ kernel"),
    blocks: [
      { p: L(
        "Many optimisation problems can be written two ways: the original **primal** form and a transformed **dual** form. Both give the same answer (under some conditions), but one may be much easier. For SVMs the dual unlocks the **kernel trick**.",
        "ปัญหา optimisation หลายแบบเขียนได้สองแบบ คือ **primal** form แบบเดิม และ **dual** form ที่แปลงแล้ว ทั้งคู่ให้คำตอบเดียวกัน (ภายใต้เงื่อนไขบางอย่าง) แต่แบบหนึ่งอาจง่ายกว่ามาก สำหรับ SVM dual form เปิดทางให้ **kernel trick**",
      )},
      { code: `Primal → Lagrangian (one multiplier αᵢ ≥ 0 per constraint) → set derivatives to 0:
  ∂/∂w:  w = Σᵢ αᵢ yᵢ xᵢ          w is a weighted sum of training points
  ∂/∂b:  Σᵢ αᵢ yᵢ = 0
  αᵢ = 0 for every point that is NOT a support vector

Dual form:
  maximise   Σᵢ αᵢ − ½ Σᵢ Σⱼ αᵢ αⱼ yᵢ yⱼ (xᵢᵀ xⱼ)
  subject to αᵢ ≥ 0 (0 ≤ αᵢ ≤ C with slack),  Σ αᵢ yᵢ = 0

Classify a new x:  sign( Σᵢ αᵢ yᵢ (xᵢᵀ x) + b )`, lang: "text" },
      { tip: L(
        "Look at the dual: the data only appears as **dot products** xᵢᵀxⱼ between pairs of points (the Gram matrix). That's the whole secret of kernels.",
        "สังเกต dual form: ข้อมูลปรากฏในรูป **dot product** xᵢᵀxⱼ ระหว่างคู่จุดเท่านั้น (Gram matrix) นั่นคือความลับทั้งหมดของ kernel",
      )},
      { h: L("Mapping to higher dimensions", "การ map ไปมิติที่สูงขึ้น") },
      { p: L(
        "Some data can't be split by a line: class + in the middle (−1 < x < 1), class − on both sides. Map each x to φ(x) = (x, x²) and it becomes separable in 2-D: a horizontal line x² = 1 splits them. Didn't we say high dimensions are bad? Here the data isn't separable in the original space, so we go just high enough to separate it. The cost is computation, which the dual solves.",
        "ข้อมูลบางแบบแยกด้วยเส้นไม่ได้ เช่น class + อยู่ตรงกลาง (−1 < x < 1) และ class − อยู่สองข้าง ถ้า map แต่ละ x เป็น φ(x) = (x, x²) จะแยกได้ใน 2 มิติ ด้วยเส้นแนวนอน x² = 1 ไม่ใช่ว่าเคยบอกว่ามิติสูงไม่ดีหรือ? ในกรณีนี้ข้อมูลแยกไม่ได้ใน space เดิม เราจึงขึ้นไปสูงแค่พอให้แยกได้ ราคาที่ต้องจ่ายคือการคำนวณ ซึ่ง dual form แก้ให้",
      )},
      { h: L("The kernel trick", "Kernel trick") },
      { code: `Kernel = the dot product in the mapped space:  K(x, y) = φ(x)ᵀ φ(y)
Replace every xᵢᵀxⱼ in the dual with K(xᵢ, xⱼ). Never compute φ.

φ(x) = (x, x²):            K(x, y) = xy + x²y²
  x = 2, y = 3:  φ = (2, 4), (3, 9) → 6 + 36 = 42   =  2·3 + 4·9 ✓

Polynomial (xᵀy)² in 2-D:  φ(x) = (x₁², √2·x₁x₂, x₂²)
  x = (1, 2), y = (3, 1):  xᵀy = 5 → K = 25
  via φ: (1, 2.83, 4)·(9, 4.24, 1) = 9 + 12 + 4 = 25 ✓  (without building φ!)`, lang: "text" },
      { list: [
        L("Sometimes we don't even know φ; we 'dream up' a kernel. **Mercer's condition** guarantees some higher space exists whose dot product it is.", "บางครั้งเราไม่รู้ φ ด้วยซ้ำ แค่ 'คิดค้น' kernel ขึ้นมา **Mercer's condition** รับประกันว่ามี space มิติสูงที่ kernel นั้นเป็น dot product อยู่จริง"),
        L("Valid kernel: symmetric K(x, y) = K(y, x), and the matrix Kᵢⱼ = K(xᵢ, xⱼ) is positive (semi-)definite. Combining valid kernels K₁, K₂: aK₁ + bK₂, K₁·K₂ and exponentials of a valid kernel are valid.", "kernel ที่ใช้ได้: สมมาตร K(x, y) = K(y, x) และ matrix Kᵢⱼ = K(xᵢ, xⱼ) เป็น positive (semi-)definite การรวม kernel ที่ใช้ได้ K₁, K₂: aK₁ + bK₂, K₁·K₂ และ exponential ของ kernel ที่ใช้ได้ ก็ใช้ได้"),
        L("**Histogram intersection kernel:** Σ over bins of min(H₀, H₁). One of the most used in computer vision.", "**Histogram intersection kernel:** ผลรวม min(H₀, H₁) ทุกช่อง เป็นหนึ่งใน kernel ที่ใช้มากที่สุดใน computer vision"),
      ]},
      { h: L("RBF (Gaussian) kernel", "RBF (Gaussian) kernel") },
      { code: `K(x, x') = exp( −‖x − x'‖² / (2σ²) ) = exp( −γ ‖x − x'‖² ),   γ = 1/(2σ²)

  same point → 1;  far apart → ~0.  Its mapped space has INFINITE dimensions.
Think of it as putting a Gaussian bump on each support vector:
an RBF SVM is like kNN that only remembers the support vectors.

scikit-learn knobs:
  gamma (γ) = inverse of the variance:  small γ → wide bumps → smooth → underfit
                                        large γ → narrow bumps → wiggly → overfit
  C = inverse slack weight:             small C → underfit,  large C → overfit`, lang: "text" },
      { h: L("One-class SVM", "One-class SVM") },
      { p: L(
        "Sometimes positives are easy to get but negatives are endless and changing. Spam is an example: we know what a good email looks like, but spammers keep changing format. Train on **one class only**, learn what it looks like, and call anything that deviates too much negative. The SVM separates the data from the origin in the mapped space, maximising that distance.",
        "บางครั้งหาตัวอย่าง positive ได้ง่าย แต่ negative มีไม่สิ้นสุดและเปลี่ยนไปเรื่อยๆ เช่น spam เรารู้ว่าอีเมลที่ดีหน้าตาเป็นอย่างไร แต่ spammer เปลี่ยนรูปแบบตลอด ให้ train ด้วย **class เดียว** เรียนว่ามันหน้าตาอย่างไร แล้วถือว่าอะไรที่ต่างออกไปมากเป็น negative SVM จะแยกข้อมูลออกจากจุดกำเนิดใน space ที่ map แล้ว โดยทำให้ระยะนั้นมากที่สุด",
      )},
      { code: `minimise  ½wᵀw + 1/(νn) Σ εᵢ − ρ
ρ = the radius-like offset we also optimise
ν (nu) = upper bound on the fraction of training points treated as outliers
         ν = 0.05 → at most ~5% of the (all-positive) training data flagged`, lang: "text" },
      { h: L("SVM notes", "ข้อสังเกตเกี่ยวกับ SVM") },
      { list: [
        L("One of the strongest classic models and hard to overfit, with proper tuning (kernel, gamma, C).", "เป็นหนึ่งใน model คลาสสิกที่แข็งแรงที่สุดและ overfit ยาก ถ้าปรับ kernel, gamma, C ให้ดี"),
        L("Convex: no need to try multiple initialisations.", "เป็น convex ไม่ต้องลองค่าเริ่มต้นหลายแบบ"),
        L("Doesn't scale to big datasets: the Gram matrix is N × N and may not fit in memory. Inference time and memory grow with the number of support vectors.", "ขยายไปข้อมูลใหญ่ไม่ได้ Gram matrix ขนาด N × N อาจไม่พอในหน่วยความจำ เวลาและหน่วยความจำตอน inference เพิ่มตามจำนวน support vector"),
        L("Margins live on in deep learning: face recognition and embedding models add a margin term to the loss.", "แนวคิด margin ยังอยู่ใน deep learning: face recognition และ embedding model ใส่พจน์ margin ใน loss"),
      ]},
      { summary: [
        L("Dual form: w = Σ αᵢyᵢxᵢ; only support vectors have αᵢ > 0; data appears only as dot products.", "dual form: w = Σ αᵢyᵢxᵢ เฉพาะ support vector มี αᵢ > 0 และข้อมูลปรากฏในรูป dot product เท่านั้น"),
        L("Kernel trick: replace xᵢᵀxⱼ with K(xᵢ, xⱼ) = φ(xᵢ)ᵀφ(xⱼ) without computing φ.", "kernel trick: แทน xᵢᵀxⱼ ด้วย K(xᵢ, xⱼ) = φ(xᵢ)ᵀφ(xⱼ) โดยไม่ต้องคำนวณ φ"),
        L("RBF: small γ/C underfit, large γ/C overfit. One-class SVM learns from positives only.", "RBF: γ/C เล็ก underfit, γ/C ใหญ่ overfit ส่วน one-class SVM เรียนจาก positive อย่างเดียว"),
      ]},
    ],
  },
  {
    section: PR4,
    title: L("Neural networks: neurons, layers and softmax", "Neural network: neuron, layer และ softmax"),
    blocks: [
      { h: L("Generative vs discriminative", "Generative กับ discriminative") },
      { code: `Generative (Naive Bayes, Bayes classifiers)      Discriminative (logistic regression, SVM, NNs)
model the likelihood p(x | y) (+ prior p(y))       model the posterior p(y | x) directly
learns how x is generated from y                   learns how to tell classes apart
usually worse at classification                    usually better at classification
easy to add a class: just train p(x | y = new)     must retrain the whole model
can generate new x by sampling p(x, y)             can't generate x (p(x) unknown)`, lang: "text" },
      { p: L(
        "Another view: generative models use the joint p(x, y) = p(x|y)p(y); discriminative models use the conditional p(y|x), which can be any function giving a score per class.",
        "อีกมุมหนึ่ง: generative model ใช้ค่าร่วม p(x, y) = p(x|y)p(y) ส่วน discriminative model ใช้ค่าแบบมีเงื่อนไข p(y|x) ซึ่งเป็นฟังก์ชันอะไรก็ได้ที่ให้คะแนนแต่ละ class",
      )},
      { h: L("Why neural networks now", "ทำไมต้อง neural network ตอนนี้") },
      { list: [
        L("NNs have existed since the 1990s (and before). What changed: **big data** (NNs use lots of data better than other models), **GPUs** (bigger models become trainable), and **depth** (large models more easily avoid bad local minima).", "NN มีมาตั้งแต่ยุค 1990 (และก่อนนั้น) สิ่งที่เปลี่ยนคือ **big data** (NN ใช้ข้อมูลจำนวนมากได้ดีกว่า model อื่น), **GPU** (train model ใหญ่ได้) และ **ความลึก** (model ใหญ่หลีกเลี่ยง local minimum ที่แย่ได้ง่ายกว่า)"),
        L("ImageNet 2012 (AlexNet) began the deep-learning era; error kept falling with wider and deeper networks (ZFNet, VGG, GoogLeNet, ResNet) until below human level.", "ImageNet ปี 2012 (AlexNet) เริ่มยุค deep learning error ลดลงเรื่อยๆ เมื่อ network กว้างและลึกขึ้น (ZFNet, VGG, GoogLeNet, ResNet) จนต่ำกว่ามนุษย์"),
        L("**Double descent:** in very large models, test error can go down, up, and then down again as size grows, contradicting the classic U-shaped bias–variance picture.", "**Double descent:** ใน model ขนาดใหญ่มาก test error อาจลง ขึ้น แล้วลงอีกเมื่อขนาดเพิ่ม ขัดกับภาพตัว U ของ bias–variance แบบคลาสสิก"),
        L("**Inductive bias:** the assumptions a learning algorithm uses to generalise, i.e. how it 'chooses to overfit'. It's easier to build domain knowledge into a deep model than into other models.", "**Inductive bias:** สมมติฐานที่อัลกอริทึมใช้ในการ generalise คือมัน 'เลือกจะ overfit แบบไหน' การใส่ความรู้ในโดเมนลงใน deep model ทำได้ง่ายกว่า model อื่น"),
        L("Traditional: sensors → feature engineering → PCA/LDA → simple classifier. Deep learning: sensors → one big model that learns its own features.", "แบบดั้งเดิม: sensor → feature engineering → PCA/LDA → classifier ง่ายๆ ส่วน deep learning: sensor → model ใหญ่ตัวเดียวที่เรียน feature เอง"),
      ]},
      { h: L("A neuron and a layer", "Neuron และ layer") },
      { code: `One neuron = logistic regression:   output = h( wᵀx + b )
  weighted sum of inputs, then a non-linearity h

Each neuron splits the feature space with a hyperplane.
Stack many and you get complex decision boundaries (more power, more overfitting).

A layer = many neurons at once = one matrix multiply:
  h( Wᵀx + b )       each column of W = one neuron's weights

Two layers:  h( W₂ᵀ h( W₁ᵀx + b₁ ) + b₂ )`, lang: "text" },
      { list: [
        L("Names: fully connected network, feed-forward network, multilayer perceptron (MLP), deep neural network (DNN).", "ชื่อเรียก: fully connected network, feed-forward network, multilayer perceptron (MLP), deep neural network (DNN)"),
        L("Input layer → **hidden layers** → output layer. 'Deep' means many hidden layers.", "input layer → **hidden layer** → output layer คำว่า 'deep' หมายถึงมี hidden layer หลายชั้น"),
        L("Scale inputs to zero mean, unit variance.", "scale input ให้มี mean 0 และ variance 1"),
        L("A layer is a learned **feature transform**, like a PCA/LDA projection, but non-linear.", "layer หนึ่งคือ **feature transform** ที่เรียนรู้ได้ คล้าย projection ของ PCA/LDA แต่ไม่เชิงเส้น"),
      ]},
      { warn: L(
        "Without the non-linearity, stacking layers is pointless: V(Wx) = (VW)x is just one matrix. Two linear layers collapse into one linear layer. The non-linearity is what lets depth add power.",
        "ถ้าไม่มี non-linearity การซ้อน layer ไม่มีประโยชน์: V(Wx) = (VW)x เป็นแค่ matrix เดียว linear layer สองชั้นยุบเป็นชั้นเดียว non-linearity คือสิ่งที่ทำให้ความลึกเพิ่มพลัง",
      )},
      { h: L("Non-linearities (activation functions)", "Non-linearity (activation function)") },
      { code: `sigmoid  σ(z) = 1/(1 + e⁻ᶻ)     (0, 1), always positive; flat far from 0 → gradients vanish
tanh     (−1, 1)                  can be ±; still flat far from 0
ReLU     max(0, z)                slope 1 for z > 0 (fast, strong gradient);
                                  slope 0 for z < 0 (that neuron stops learning)
LeakyReLU  z if z > 0 else 0.01z  small slope on the negative side
PReLU      like Leaky, but the slope is learned (per layer)
Swish / SiLU  z · σ(βz)           smooth, not monotonic; β learnable or 1
GELU          ≈ z · σ(1.702 z)    approximates the Gaussian CDF version
GLU     (Wx + b) ⊙ σ(Vx + c)      a 'gated' layer (⊙ = element-wise multiply)
SwiGLU  (Wx + b) ⊙ Swish(Vx + c)  used in LLMs such as Llama and Qwen3

ReLU(−2) = 0,  ReLU(3) = 3,  LeakyReLU(−2) = −0.02`, lang: "text" },
      { tip: L(
        "Good activations are differentiable, cheap to compute, and have big gradients everywhere. Advice from the lecture: start with **ReLU** (nothing to tune, and most papers use it), then try LeakyReLU or GELU.",
        "activation ที่ดีต้อง diff ได้ คำนวณถูก และมี gradient ใหญ่ทุกจุด คำแนะนำจากบรรยาย: เริ่มด้วย **ReLU** (ไม่มีอะไรต้องปรับ และ paper ส่วนใหญ่ใช้) แล้วค่อยลอง LeakyReLU หรือ GELU",
      )},
      { h: L("Softmax: scores into probabilities", "Softmax: เปลี่ยนคะแนนเป็นความน่าจะเป็น") },
      { code: `The last layer gives raw scores ('logits') that can be any number.
Softmax: exponentiate (makes them positive), then divide by the total (sums to 1).

  P(class i | x) = e^(zᵢ) / Σⱼ e^(zⱼ)

logits: cat −0.5, dog 0.5, mouse 0.8
  e^z:   0.61     1.65     2.23      total 4.48
  P:     0.14     0.37     0.50      → mouse`, lang: "text" },
      { summary: [
        L("Discriminative models p(y|x) usually classify better; generative p(x|y) can add classes and generate data.", "discriminative model p(y|x) มักจำแนกได้ดีกว่า ส่วน generative p(x|y) เพิ่ม class และสร้างข้อมูลได้"),
        L("A layer is h(Wᵀx + b); without the non-linearity h, depth collapses to one linear map.", "layer หนึ่งคือ h(Wᵀx + b) ถ้าไม่มี non-linearity h ความลึกจะยุบเหลือ linear map เดียว"),
        L("Start with ReLU; softmax turns logits into probabilities that sum to 1.", "เริ่มด้วย ReLU และ softmax เปลี่ยน logit เป็นความน่าจะเป็นที่รวมกันได้ 1"),
      ]},
    ],
  },
  {
    section: PR4,
    title: L("Loss functions and regularisation", "Loss function และ regularisation"),
    blocks: [
      { p: L(
        "The **loss** can be any function that sums up performance as a single number to minimise. The two workhorses are cross-entropy for classification and squared error for regression.",
        "**Loss** เป็นฟังก์ชันอะไรก็ได้ที่สรุปประสิทธิภาพเป็นตัวเลขเดียวให้ทำให้ต่ำสุด ตัวหลักสองตัวคือ cross-entropy สำหรับ classification และ squared error สำหรับ regression",
      )},
      { h: L("Cross-entropy", "Cross-entropy") },
      { code: `L = − Σₙ yₙ log qₙ(x, θ)        per sample; sum over the batch for the total
yₙ = 1 for the true class, 0 for the others → only one term survives:
L = − log( probability given to the correct class )

softmax said mouse 0.50, true class = mouse → L = −log 0.50 = 0.69
softmax said cat 0.14,   true class = cat   → L = −log 0.14 = 1.97
perfect (1.0)                               → L = 0`, lang: "text" },
      { list: [
        L("Minimising cross-entropy = maximising the log-likelihood. For two classes it's exactly logistic regression's loss: −log h(x) if y = 1, −log(1 − h(x)) if y = 0. The minus sign is there because we minimise a loss instead of maximising a probability.", "การทำให้ cross-entropy ต่ำสุด = การทำให้ log-likelihood สูงสุด สำหรับสอง class คือ loss ของ logistic regression พอดี: −log h(x) ถ้า y = 1 และ −log(1 − h(x)) ถ้า y = 0 เครื่องหมายลบมีเพราะเราทำ loss ให้ต่ำสุดแทนการทำความน่าจะเป็นให้สูงสุด"),
        L("It's related to entropy and KL divergence: cross-entropy = entropy + KL(true ‖ predicted).", "มันสัมพันธ์กับ entropy และ KL divergence: cross-entropy = entropy + KL(จริง ‖ ทำนาย)"),
      ]},
      { warn: L(
        "Cross-entropy caveats. (1) **Ordered classes** (Perfect, Good, Average, Bad): truth Perfect; model A [0.5, 0.0, 0.1, 0.4] and model B [0.5, 0.4, 0.1, 0.0] get the same CE, though B's mistakes are 'closer'. Use a squared EMD loss. (2) **Better loss, worse accuracy:** truth [1, 0, 0]; A [0.4, 0.3, 0.3] is right with loss 0.92; B [0.45, 0.5, 0.05] is wrong with loss 0.80. Monitor accuracy too. (3) CE pushes models to be overconfident.",
        "ข้อควรระวังของ cross-entropy (1) **class ที่มีลำดับ** (ดีมาก, ดี, ปานกลาง, แย่): ความจริงคือดีมาก model A [0.5, 0.0, 0.1, 0.4] กับ model B [0.5, 0.4, 0.1, 0.0] ได้ CE เท่ากัน ทั้งที่ B ผิดแบบ 'ใกล้' กว่า ให้ใช้ squared EMD loss (2) **loss ดีขึ้นแต่ accuracy แย่ลง:** ความจริง [1, 0, 0] A [0.4, 0.3, 0.3] ถูกโดย loss 0.92 ส่วน B [0.45, 0.5, 0.05] ผิดโดย loss 0.80 ต้องดู accuracy ด้วย (3) CE ผลักให้ model มั่นใจเกินจริง",
      )},
      { h: L("Squared error and its cousins", "Squared error และญาติๆ") },
      { list: [
        L("MSE = Σₙ (qₙ − yₙ)² for real-valued outputs (regression).", "MSE = Σₙ (qₙ − yₙ)² สำหรับ output ที่เป็นจำนวนจริง (regression)"),
        L("L1 is robust to outliers; L2 is easier to optimise (smooth gradient); **smoothed L1 / Huber** combines both.", "L1 ทนต่อ outlier ส่วน L2 optimise ง่ายกว่า (gradient เรียบ) **smoothed L1 / Huber** รวมข้อดีทั้งสอง"),
        L("MSE punishes over- and under-estimates equally. When they cost differently (e.g. arriving late vs early in Uber's arrival-time prediction), use an **asymmetric** loss such as the quantile loss.", "MSE ลงโทษการประมาณเกินและขาดเท่ากัน ถ้าต้นทุนต่างกัน (เช่น มาถึงช้ากับมาเร็วในการทำนายเวลาถึงของ Uber) ให้ใช้ loss แบบ **ไม่สมมาตร** เช่น quantile loss"),
      ]},
      { h: L("Regularisation", "Regularisation") },
      { p: L(
        "**Regularisation** trades a bit of model bias for lower variance, i.e. less overfitting. **Explicit** regularisation changes the loss; **implicit** regularisation changes the network or training (dropout, batch norm, SGD's noise).",
        "**Regularisation** แลก bias ของ model เล็กน้อยกับ variance ที่ต่ำลง คือ overfit น้อยลง แบบ **explicit** เปลี่ยน loss ส่วนแบบ **implicit** เปลี่ยน network หรือการ train (dropout, batch norm, noise ของ SGD)",
      )},
      { code: `L1 regularisation:  loss + λ Σⱼ |θⱼ|       (not the same as L1 LOSS)
L2 regularisation:  loss + λ Σⱼ θⱼ²

Data x = [3, 2, 1], y = 10. Many weights fit exactly (3w₁ + 2w₂ + w₃ = 10):
  w₁     w₂     w₃     Σ|w|   Σw²
  3      0.25   0.5    3.75   9.31
  5      −2     −1     8      30
  3.33   0      0      3.33   11.11   ← smallest L1: mostly zeros
  2.14   1.43   0.71   4.29   7.14    ← smallest L2: spread out

L1 picks sparse weights (many exactly 0) → can do feature selection
L2 spreads weight over all features (no zeros) → better generalisation`, lang: "text" },
      { list: [
        L("You can use both together. The lecturer found them of little use for deep networks in practice; they help when data is small (transfer learning).", "ใช้ทั้งสองพร้อมกันได้ ผู้สอนพบว่าในทางปฏิบัติแทบไม่ช่วย deep network แต่ช่วยเมื่อข้อมูลน้อย (transfer learning)"),
        L("**Weight decay:** every update, each weight loses a fraction of its value: θ ← θ − r·gradient − r·λ·θ. With plain SGD and a fixed learning rate it equals L2 regularisation; with Adam it doesn't (hence AdamW).", "**Weight decay:** ทุกการ update แต่ละ weight เสียค่าไปส่วนหนึ่ง: θ ← θ − r·gradient − r·λ·θ ถ้าใช้ SGD ธรรมดาและ learning rate คงที่ มันเท่ากับ L2 regularisation แต่กับ Adam ไม่เท่า (จึงมี AdamW)"),
      ]},
      { summary: [
        L("Cross-entropy = −log(prob of the true class) = negative log-likelihood.", "cross-entropy = −log(ความน่าจะเป็นของ class ที่ถูก) = negative log-likelihood"),
        L("Watch accuracy too: loss and accuracy can disagree.", "ดู accuracy ด้วย เพราะ loss กับ accuracy อาจไม่สอดคล้องกัน"),
        L("L1 regularisation → sparse weights; L2 → small, spread-out weights; weight decay ≈ L2.", "L1 regularisation → weight เบาบาง, L2 → weight เล็กและกระจาย, weight decay ≈ L2"),
      ]},
    ],
  },
  {
    section: PR4,
    title: L("Backpropagation and optimisers", "Backpropagation และ optimiser"),
    blocks: [
      { p: L(
        "Training = minimise L(θ) with respect to all weights and biases by gradient descent. A deep network is a long chain of functions, so we need the derivative of the loss with respect to every weight. **Backpropagation** gets them all efficiently with the chain rule.",
        "การ train = ทำ L(θ) ให้ต่ำสุดเทียบกับ weight และ bias ทั้งหมดด้วย gradient descent deep network คือสายโซ่ฟังก์ชันยาว จึงต้องหาอนุพันธ์ของ loss เทียบกับทุก weight **Backpropagation** หาได้ทั้งหมดอย่างมีประสิทธิภาพด้วย chain rule",
      )},
      { h: L("Convexity and local minima", "Convexity และ local minimum") },
      { list: [
        L("Linear regression and SVM have **convex** losses (one bowl, no bad local minima). A neural network's loss is non-convex.", "linear regression และ SVM มี loss แบบ **convex** (ชามใบเดียว ไม่มี local minimum ที่แย่) แต่ loss ของ neural network ไม่ convex"),
        L("But for deep, wide networks most local minima are about as good as the global minimum: with millions of parameters there's almost always a way down, enough to memorise every training example. That says nothing about generalisation; check validation.", "แต่สำหรับ network ที่ลึกและกว้าง local minimum ส่วนใหญ่ดีพอๆ กับ global minimum เพราะมี parameter เป็นล้านจึงมีทางลงเกือบเสมอ มากพอจะจำข้อมูล train ได้ทุกตัว ซึ่งไม่ได้บอกอะไรเรื่อง generalisation ต้องดู validation"),
      ]},
      { h: L("Chain rule and the computation graph", "Chain rule และ computation graph") },
      { code: `Chain rule: if f depends on u and u depends on w, then
  df/dw = df/du · du/dw        ('multiply the slopes along the path')

Forward pass:  push the input through the graph, keep every intermediate value
Backward pass: start from the loss (gradient 1) and walk back,
               each node multiplies the incoming gradient by its local slope
At a fork (a value used twice), ADD the gradients coming back from each branch.`, lang: "text" },
      { code: `# f = sigmoid(w0*x0 + w1*x1 + w2)  — the slides' example
import math
w = [0, -3, -3]; x = [-1, -2]
# forward
t0 = w[0]*x[0]          # 0
t1 = w[1]*x[1]          # 6
t01 = t0 + t1           # 6
t012 = t01 + w[2]       # 3
nt = -t012              # -3
e = math.exp(nt)        # 0.0498
denom = e + 1           # 1.0498
f = 1/denom             # 0.9526
# backward (reverse order; each line = local slope × gradient from above)
ddenom = -1/denom**2    # d(1/u)/du = -1/u²         → -0.907
de = 1*ddenom           # d(e+1)/de = 1
dnt = math.exp(nt)*de   # d(eⁿ)/dn = eⁿ             → -0.045
dt012 = -dnt            # d(-t)/dt = -1             →  0.045
dw2 = 1*dt012           #                           →  0.045
dt01 = 1*dt012; dt0 = dt01; dt1 = dt01
dw1 = x[1]*dt1          # -2 × 0.045                → -0.090
dx1 = w[1]*dt1          # -3 × 0.045                → -0.135
dw0 = x[0]*dt0          # -1 × 0.045                → -0.045
dx0 = w[0]*dt0          #  0
# check: sigmoid' = f(1-f) = 0.9526 × 0.0474 = 0.045 ✓`, lang: "py", label: "backprop by hand" },
      { tip: L(
        "You never derive the whole formula. Each block only needs a forward rule and a backward rule; frameworks chain them automatically. That's **autograd**, used by PyTorch and friends.",
        "เราไม่ต้องหาสูตรทั้งก้อนเลย แต่ละ block ต้องการแค่กฎ forward และกฎ backward แล้ว framework จะต่อกันให้อัตโนมัติ นั่นคือ **autograd** ที่ PyTorch และอื่นๆ ใช้",
      )},
      { h: L("Initialisation", "การกำหนดค่าเริ่มต้น") },
      { code: `The starting point of the descent. Random, with a carefully chosen spread:
  Xavier (Glorot):  var(w) = 2 / (fan_in + fan_out)
  He (for ReLU):    var(w) = 2 / fan_in
  fan_in = inputs into the layer, fan_out = outputs
Or start from a pre-trained network. Matters less with large networks and big data.`, lang: "text" },
      { h: L("SGD, mini-batches and epochs", "SGD, mini-batch และ epoch") },
      { list: [
        L("Full gradient descent on a million examples per step takes too long. **SGD** computes the loss on a random **mini-batch** (typically 32–1024), which must be properly shuffled so samples aren't correlated.", "gradient descent เต็มรูปแบบบนข้อมูลหนึ่งล้านตัวต่อก้าวใช้เวลานานเกินไป **SGD** คำนวณ loss จาก **mini-batch** สุ่ม (ปกติ 32–1024) ซึ่งต้องสลับให้ดีเพื่อไม่ให้ตัวอย่างสัมพันธ์กัน"),
        L("1 **batch** (iteration) = one update. 1 **epoch** = one full pass over the training data.", "1 **batch** (iteration) = การ update หนึ่งครั้ง ส่วน 1 **epoch** = การใช้ข้อมูล train ครบหนึ่งรอบ"),
        L("SGD's randomness is an **implicit regulariser**: it doesn't overfit as fast.", "ความสุ่มของ SGD เป็น **implicit regulariser** ทำให้ overfit ช้าลง"),
      ]},
      { h: L("Learning rate: the most important hyper-parameter", "Learning rate: hyper-parameter ที่สำคัญที่สุด") },
      { list: [
        L("Too large → diverges. Too small → stuck and slow.", "ใหญ่เกิน → diverge เล็กเกิน → ติดและช้า"),
        L("**Schedules:** start large, shrink later. Step decay (×x every y epochs), 'new bob' (halve when validation error rises), exponential decay (× exp(−rate·epoch)).", "**Schedule:** เริ่มใหญ่แล้วลดลง step decay (คูณ x ทุก y epoch), 'new bob' (ลดครึ่งเมื่อ validation error เพิ่ม), exponential decay (คูณ exp(−rate·epoch))"),
        L("**Warm-up:** the random start can be a bad spot, so begin with a small rate and ramp up (e.g. the 1-cycle policy). Helps with big datasets and transfer learning.", "**Warm-up:** จุดเริ่มแบบสุ่มอาจเป็นจุดที่แย่ จึงเริ่มด้วยค่าเล็กแล้วค่อยเพิ่ม (เช่น 1-cycle policy) ช่วยกับข้อมูลใหญ่และ transfer learning"),
        L("If the loss never goes down, divide the learning rate by 10.", "ถ้า loss ไม่ลดเลย ให้หาร learning rate ด้วย 10"),
        L("**Batch size:** set it first, as large as fits in the GPU. A larger batch has lower variance, so it can use a larger learning rate (batch × k → learning rate × k as a guideline). Too small a budget? **Gradient accumulation**: add up gradients over several small batches before one update.", "**Batch size:** ตั้งก่อน ให้ใหญ่ที่สุดที่ GPU รับได้ batch ใหญ่มี variance ต่ำ จึงใช้ learning rate ใหญ่ขึ้นได้ (batch × k → learning rate × k เป็นแนวทาง) งบน้อย? ใช้ **gradient accumulation** คือรวม gradient จากหลาย batch เล็กก่อน update ครั้งเดียว"),
      ]},
      { h: L("Optimisers", "Optimiser") },
      { code: `SGD uses only the first derivative (the slope), not the curvature
(second derivative is too expensive). Newer optimisers compensate:

Momentum   v ← βv − r·g;   θ ← θ + v
           'a ball rolling downhill keeps its speed': gets through small bumps
           and flat saddle points; v is a moving average of gradients
Nesterov   momentum + look-ahead: compute g where momentum is about to take you
RMSProp    divide each weight's step by a running average of its gradient size
Adam       momentum (m) + RMSProp (v), both bias-corrected:
             m ← β₁m + (1−β₁)g,   v ← β₂v + (1−β₂)g²
             θ ← θ − r · m̂ / (√v̂ + ε)
AdamW      Adam, but weight decay is applied to θ directly, not mixed into g
Lion       found by evolutionary search; keeps only momentum and steps by its SIGN
           → less memory (no squares), often generalises better`, lang: "text" },
      { tip: L(
        "Practical recipe: start with **Adam or AdamW** (try Lion if you like; nothing is guaranteed), always decay the learning rate, and watch validation performance.",
        "สูตรใช้งาน: เริ่มด้วย **Adam หรือ AdamW** (อยากลอง Lion ก็ได้ ไม่มีอะไรรับประกัน) ลด learning rate เสมอ และดูผลบน validation",
      )},
      { summary: [
        L("Backprop = chain rule on the computation graph; add gradients at forks; autograd does it for you.", "backprop = chain rule บน computation graph บวก gradient ที่จุดแยก และ autograd ทำให้อัตโนมัติ"),
        L("Use mini-batch SGD; set the batch size first, then tune the learning rate with decay/warm-up.", "ใช้ mini-batch SGD ตั้ง batch size ก่อน แล้วปรับ learning rate พร้อม decay/warm-up"),
        L("Momentum smooths the path; Adam/AdamW adapt the step per weight.", "momentum ทำให้ทางเดินเรียบ ส่วน Adam/AdamW ปรับขนาดก้าวต่อ weight"),
      ]},
    ],
  },
  {
    section: PR4,
    title: L("Fighting overfitting: dropout, batch norm, tuning", "สู้กับ overfitting: dropout, batch norm, การ tune"),
    blocks: [
      { p: L(
        "You can backpropagate forever and the training loss keeps going down, but at some point the model overfits. Monitor a held-out **validation (dev) set**, not the test set, and stop or lower the learning rate when validation gets worse.",
        "เรา backprop ไปได้เรื่อยๆ และ training loss จะลดลงตลอด แต่ถึงจุดหนึ่ง model จะ overfit ให้ติดตาม **validation (dev) set** ที่แยกไว้ ไม่ใช่ test set แล้วหยุดหรือลด learning rate เมื่อ validation แย่ลง",
      )},
      { list: [
        L("Monitor several criteria: the loss and the accuracy. They sometimes disagree.", "ติดตามหลายเกณฑ์: loss และ accuracy บางครั้งไม่สอดคล้องกัน"),
        L("Validation curves are noisy; look at the trend.", "เส้น validation มี noise ให้ดูแนวโน้ม"),
      ]},
      { h: L("Dropout", "Dropout") },
      { p: L(
        "During training, randomly switch off a different subset of neurons for every sample. The network can't depend on any single neuron, so it builds redundancy and becomes robust to corrupted input. It's like averaging many smaller models (an ensemble of experts).",
        "ระหว่าง train ให้สุ่มปิด neuron กลุ่มต่างกันในทุกตัวอย่าง network จะพึ่ง neuron ตัวใดตัวหนึ่งไม่ได้ จึงสร้างความซ้ำซ้อนและทนต่อ input ที่เสียหาย เหมือนการเฉลี่ย model เล็กหลายตัว (ensemble of experts)",
      )},
      { code: `Dropout rate p = 0.33  → each output is zeroed with probability 0.33

Training:  random outputs removed; the rest pass through
Test:      keep everything, but multiply outputs by (1 − p) = 0.66
           so each neuron's total contribution matches training on average

Inverted dropout (what libraries do): divide by (1 − p) DURING TRAINING
  instead, so nothing changes at test time.
  kept value 1.0 → 1.0 / 0.66 = 1.5 during training`, lang: "text" },
      { h: L("Batch normalisation", "Batch normalisation") },
      { code: `For each mini-batch, for each dimension:
  1. x̂ = (x − μ_batch) / √(σ²_batch + ε)      normalise to mean 0, variance 1
  2. y = γ·x̂ + β                               shift and scale by LEARNED γ, β

Batch values 2, 4, 6:  μ = 4, σ² = 2.67 → x̂ = −1.22, 0, 1.22
Placed before the non-linearity. Faster training, better generalisation;
replaces dropout in some networks. Different from normalising the inputs once.`, lang: "text" },
      { h: L("Tuning tips", "เคล็ดลับการ tune") },
      { list: [
        L("Feeling and experience (the slide literally shrugs), and numbers taken from papers.", "ความรู้สึกและประสบการณ์ (สไลด์ยักไหล่จริงๆ) และตัวเลขจาก paper"),
        L("Search: grid search, random search, heuristic search, genetic algorithms.", "การค้นหา: grid search, random search, heuristic search, genetic algorithm"),
        L("Picking the right **type** of model (its inductive bias) matters more than picking the right number of neurons.", "การเลือก **ชนิด** ของ model (inductive bias ของมัน) สำคัญกว่าการเลือกจำนวน neuron ที่ถูกต้อง"),
        L("Debugging recipe worth reading: Karpathy's 'A Recipe for Training Neural Networks'.", "สูตรการ debug ที่ควรอ่าน: 'A Recipe for Training Neural Networks' ของ Karpathy"),
      ]},
      { summary: [
        L("Watch validation loss and accuracy; stop or decay when they worsen.", "ดู validation loss และ accuracy แล้วหยุดหรือลด learning rate เมื่อแย่ลง"),
        L("Dropout zeroes random neurons in training; scale by (1 − p) at test, or use inverted dropout.", "dropout ปิด neuron แบบสุ่มตอน train แล้วคูณด้วย (1 − p) ตอน test หรือใช้ inverted dropout"),
        L("Batch norm normalises each mini-batch, then applies learned γ and β.", "batch norm normalise แต่ละ mini-batch แล้วใช้ γ และ β ที่เรียนรู้"),
      ]},
    ],
  },
];
