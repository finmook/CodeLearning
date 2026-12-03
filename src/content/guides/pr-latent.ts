import { L, type Lesson } from "../types";

export const PR3 = L("Hidden structure & fewer dimensions", "โครงสร้างแฝงและการลดมิติ");

/** Section 3 of Pattern Recognition: L03 GMM/EM, L03–L04 dimensionality reduction and visualisation. */
export const latentLessons: Lesson[] = [
  {
    section: PR3,
    title: L("Gaussian mixture models (GMM)", "Gaussian mixture model (GMM)"),
    blocks: [
      { p: L(
        "A single Gaussian is one bell-shaped hump. Real classes often have several humps: the 'cat' class might be a mix of small Siamese cats and big Persian cats, so its weights form two humps. A **Gaussian mixture model** adds several Gaussians together, each with its own centre and spread, so it can fit **multi-modal** data (data with several peaks).",
        "Gaussian ตัวเดียวคือโหนกรูประฆังหนึ่งโหนก แต่ class จริงมักมีหลายโหนก เช่น class 'แมว' อาจเป็นการผสมของแมววิเชียรมาศตัวเล็กกับแมวเปอร์เซียตัวใหญ่ น้ำหนักจึงเป็นสองโหนก **Gaussian mixture model** นำ Gaussian หลายตัวมารวมกัน แต่ละตัวมีจุดศูนย์กลางและการกระจายของตัวเอง จึง fit ข้อมูลแบบ **multi-modal** (ข้อมูลที่มีหลายยอด) ได้",
      )},
      { code: `p(x) = Σ_k  ϕ_k · N(x; μ_k, σ_k²)

k        which mixture component (1 … K)
ϕ_k      mixing weight = P(k), how big a share component k gets
         all ϕ_k ≥ 0 and they add up to 1 (so p(x) is still a probability)
μ_k, σ_k²   centre and spread of component k

Example: 60% Siamese N(3 kg, 0.5²) + 40% Persian N(5 kg, 0.8²)
  p(x) = 0.6·N(x; 3, 0.25) + 0.4·N(x; 5, 0.64)`, lang: "text" },
      { h: L("The latent variable", "ตัวแปรแฝง (latent variable)") },
      { p: L(
        "For each data point there's a hidden fact, 'which component did it come from?' (Siamese or Persian). We never observe it; it's a **latent variable** k. So we have two unknowns at once: the latent labels k₁ … k_N, and the parameters ϕ, μ, σ.",
        "ข้อมูลแต่ละจุดมีข้อเท็จจริงที่ซ่อนอยู่ว่า 'มาจาก component ไหน' (วิเชียรมาศหรือเปอร์เซีย) เราไม่เคยเห็นค่านี้ มันคือ **latent variable** k เราจึงมีสิ่งที่ไม่รู้สองอย่างพร้อมกัน คือ label แฝง k₁ … k_N และ parameter ϕ, μ, σ",
      )},
      { list: [
        L("**If we knew every kₙ:** easy. Each component's μ and σ are just the MLE (mean and variance) of the points with that label, and ϕ_k = (points with label k) / N.", "**ถ้ารู้ kₙ ทุกตัว:** ง่าย μ และ σ ของแต่ละ component คือ MLE (ค่าเฉลี่ยและ variance) ของจุดที่มี label นั้น และ ϕ_k = (จำนวนจุดที่มี label k) / N"),
        L("**If we knew the parameters:** also easy. Bayes' rule tells us how likely each point is to belong to each component.", "**ถ้ารู้ parameter:** ก็ง่าย กฎของ Bayes บอกได้ว่าแต่ละจุดน่าจะมาจาก component ไหนมากแค่ไหน"),
        L("**Knowing neither:** the log of a sum, log Σ_k ϕ_k N(…), can't be solved by setting a derivative to 0. The trick is to alternate between the two easy problems. That's the **EM algorithm** (next lesson).", "**ไม่รู้ทั้งสองอย่าง:** log ของผลบวก log Σ_k ϕ_k N(…) แก้ด้วยการตั้งอนุพันธ์เป็น 0 ไม่ได้ เทคนิคคือสลับแก้ปัญหาง่ายสองข้อไปเรื่อยๆ นั่นคือ **EM algorithm** (บทถัดไป)"),
      ]},
      { tip: L(
        "Notation p(x|θ) vs p(x;θ): the bar treats θ as a random variable fixed at a value; the semicolon treats θ as a plain fixed parameter. The slides use them interchangeably most of the time.",
        "สัญลักษณ์ p(x|θ) กับ p(x;θ): ขีดตั้งมอง θ เป็นตัวแปรสุ่มที่ถูกตรึงไว้ที่ค่าหนึ่ง ส่วนเซมิโคลอนมอง θ เป็น parameter ธรรมดาที่คงที่ ส่วนใหญ่สไลด์ใช้แทนกันได้",
      )},
      { h: L("Where latent variables show up", "Latent variable พบได้ที่ไหน") },
      { list: [
        L("An imaginary quantity that simplifies the story: GMM components, speech-recogniser states, customer segments.", "ปริมาณสมมติที่ช่วยให้เรื่องง่ายขึ้น: component ของ GMM, state ใน speech recogniser, กลุ่มลูกค้า"),
        L("Something real but impossible to measure directly: the cause of a disease, the temperature of a star.", "สิ่งที่มีอยู่จริงแต่วัดตรงๆ ไม่ได้: สาเหตุของโรค, อุณหภูมิของดาว"),
        L("Something real that wasn't measured because of noise or a faulty sensor.", "สิ่งที่มีจริงแต่ไม่ได้วัดเพราะ noise หรือ sensor เสีย"),
        L("Discrete latent variables split data into subgroups (clustering). Continuous ones are used for dimensionality reduction (factor analysis).", "latent variable แบบไม่ต่อเนื่องแบ่งข้อมูลเป็นกลุ่มย่อย (clustering) แบบต่อเนื่องใช้ลดมิติ (factor analysis)"),
      ]},
      { summary: [
        L("GMM: p(x) = Σ ϕ_k N(x; μ_k, σ_k²), with the weights ϕ adding to 1.", "GMM: p(x) = Σ ϕ_k N(x; μ_k, σ_k²) โดยน้ำหนัก ϕ รวมกันได้ 1"),
        L("Which component made each point is a hidden (latent) variable.", "component ที่สร้างแต่ละจุดคือตัวแปรแฝง (latent)"),
        L("Labels known → parameters easy; parameters known → labels easy. EM alternates.", "รู้ label → หา parameter ง่าย รู้ parameter → หา label ง่าย EM สลับทำทั้งสอง"),
      ]},
    ],
  },
  {
    section: PR3,
    title: L("The EM algorithm", "EM algorithm"),
    blocks: [
      { code: `Initialise ϕ, μ, σ
Repeat until the likelihood stops improving:
  E-step (Expectation):  estimate the hidden labels k
                         as probabilities p(k | x; ϕ, μ, σ)
  M-step (Maximization): re-estimate ϕ, μ, σ using those labels`, lang: "text" },
      { h: L("E-step on a GMM: soft labels", "E-step ของ GMM: soft label") },
      { code: `w_{n,j} = P(point n came from component j)
        = ϕ_j · N(xₙ; μ_j, σ_j²)  /  Σ_l ϕ_l · N(xₙ; μ_l, σ_l²)
          └ how well j explains xₙ ┘    └ the same for all components (normaliser) ┘

Two components: μ₁ = 0, μ₂ = 4, both σ = 1, ϕ₁ = ϕ₂ = 0.5. Point x = 1.
  N(1; 0, 1) ∝ e^(−1²/2) = 0.607
  N(1; 4, 1) ∝ e^(−3²/2) = 0.011
  w₁ = 0.607 / (0.607 + 0.011) = 0.98     w₂ = 0.02
A point at x = 2 (exactly in the middle) would get 0.5 / 0.5.`, lang: "text" },
      { h: L("M-step on a GMM: weighted averages", "M-step ของ GMM: ค่าเฉลี่ยถ่วงน้ำหนัก") },
      { code: `ϕ_j  = (1/N) Σₙ w_{n,j}                         share of the points j owns
μ_j  = Σₙ w_{n,j} xₙ / Σₙ w_{n,j}               weighted mean
σ_j² = Σₙ w_{n,j} (xₙ − μ_j)² / Σₙ w_{n,j}      weighted variance

Points 0, 1, 4 with w_{·,1} = 1.0, 0.98, 0.0
  ϕ₁ = 1.98 / 3 = 0.66
  μ₁ = (1.0·0 + 0.98·1 + 0·4) / 1.98 = 0.49`, lang: "text" },
      { p: L(
        "These are the ordinary MLE formulas, except each point counts as a fraction of a point. With **hard labels** (w = 0 or 1) they're exactly the 'if we knew k' formulas.",
        "นี่คือสูตร MLE ธรรมดา ยกเว้นว่าแต่ละจุดนับเป็นเศษส่วนของจุด ถ้าใช้ **hard label** (w = 0 หรือ 1) ก็คือสูตร 'ถ้ารู้ k' พอดี",
      )},
      { h: L("k-means is EM with hard labels", "k-means คือ EM ที่ใช้ hard label") },
      { code: `k-means                              EM on a GMM
init: pick K points as centres       init: random Gaussian parameters
assign each point to closest centre  E: each point gets a probability per Gaussian
update centres = means               M: update ϕ, μ, σ with weighted averages
hard assignment (0 or 1)             soft assignment (probabilities)
round clusters only                  each Gaussian has its own spread`, lang: "text" },
      { h: L("Why EM works: Jensen's inequality", "ทำไม EM ได้ผล: อสมการของ Jensen") },
      { p: L(
        "MLE would maximise log p(x; θ) = log Σ_k p(x, k; θ), but the log of a sum is awkward. EM instead maximises a **lower bound** that is easy to work with. The tool is Jensen's inequality.",
        "MLE ต้องการทำให้ log p(x; θ) = log Σ_k p(x, k; θ) สูงสุด แต่ log ของผลบวกจัดการยาก EM จึงทำให้ **lower bound** ที่จัดการง่ายสูงสุดแทน เครื่องมือคืออสมการของ Jensen",
      )},
      { code: `For a concave function like log (curves downward, a '∩' shape):
  log( average of things )  ≥  average of log( things )
  log( Σ wᵢ xᵢ )            ≥  Σ wᵢ log xᵢ        (wᵢ ≥ 0, add up to 1)

Check with x = 1 and 100, equal weights:
  log(50.5) = 3.92   ≥   (log 1 + log 100)/2 = 2.30
The two sides are EQUAL only when all the xᵢ are the same number.
For a convex function ('∪' shape) the inequality flips.`, lang: "text" },
      { code: `Pick any distribution Q(k) over the hidden labels:
log Σ_k p(x, k; θ) = log Σ_k Q(k) · p(x, k; θ)/Q(k)
                   ≥ Σ_k Q(k) · log( p(x, k; θ)/Q(k) )      ← ELBO
                     (Evidence Lower BOund)

Tight (equal) when p(x, k; θ)/Q(k) is the same for every k
  → Q(k) = p(k | x; θ), the posterior of the hidden label.`, lang: "text" },
      { list: [
        L("**E-step:** set Q(k) = p(k | x; θ) with the current θ. The bound now touches the true log-likelihood.", "**E-step:** ตั้ง Q(k) = p(k | x; θ) ด้วย θ ปัจจุบัน bound จะแตะ log-likelihood จริงพอดี"),
        L("**M-step:** find the θ that maximises the ELBO with Q fixed. The bound goes up, and the true likelihood is at least as high as the bound.", "**M-step:** หา θ ที่ทำให้ ELBO สูงสุดโดยตรึง Q ไว้ bound จะสูงขึ้น และ likelihood จริงสูงอย่างน้อยเท่ากับ bound"),
        L("So **EM never makes the likelihood worse**: log p(x; θ⁽ⁱ⁺¹⁾) ≥ log p(x; θ⁽ⁱ⁾).", "ดังนั้น **EM ไม่เคยทำให้ likelihood แย่ลง**: log p(x; θ⁽ⁱ⁺¹⁾) ≥ log p(x; θ⁽ⁱ⁾)"),
        L("If p(k | x; θ) can't be computed, use any Q you can compute (a looser bound). That's **variational inference**.", "ถ้าคำนวณ p(k | x; θ) ไม่ได้ ก็ใช้ Q ใดๆ ที่คำนวณได้ (bound ที่หลวมกว่า) นั่นคือ **variational inference**"),
      ]},
      { h: L("Worked EM example: grades", "ตัวอย่าง EM: เกรด") },
      { code: `P(A) = 0.5,  P(B) = 0.5 − θ,  P(C) = θ.   Estimate θ.

If we know N_A, N_B, N_C (MLE):
  maximise N_B log(0.5 − θ) + N_C log θ   →   θ = N_C / (2(N_B + N_C))

If we only know N_C and the total N (N_A, N_B are hidden):
  E-step: split the N − N_C non-C students between A and B in the ratio 0.5 : (0.5 − θ)
          N_B = (N − N_C) · (0.5 − θ) / (1 − θ)
  M-step: θ = N_C / (2(N_B + N_C))

N = 100, N_C = 10, start θ = 0.25
  iter 1: N_B = 90·0.25/0.75  = 30.0   → θ = 10/(2·40.0) = 0.125
  iter 2: N_B = 90·0.375/0.875 = 38.6  → θ = 10/(2·48.6) = 0.103
  iter 3: N_B = 39.8                   → θ = 0.100   (converged: 10/100)`, lang: "text" },
      { h: L("Practical notes", "ข้อควรรู้ในการใช้งาน") },
      { list: [
        L("EM converges to a **local** maximum. Like k-means, try several initialisations. Stop when the likelihood changes less than a threshold.", "EM ลู่เข้าสู่จุดสูงสุด **เฉพาะที่** เหมือน k-means ให้ลองค่าเริ่มต้นหลายแบบ หยุดเมื่อ likelihood เปลี่ยนน้อยกว่า threshold"),
        L("A Gaussian can collapse onto a single point; its variance goes to 0 and the likelihood shoots to infinity. Fix: a **variance floor** (minimum allowed variance).", "Gaussian อาจหดลงไปที่จุดเดียว variance เข้าใกล้ 0 และ likelihood พุ่งไปอนันต์ วิธีแก้คือ **variance floor** (variance ต่ำสุดที่อนุญาต)"),
        L("**Gaussian splitting:** start with 1 Gaussian, split along the direction of maximum variance, repeat until K. No global guarantee, but works well in practice.", "**Gaussian splitting:** เริ่มจาก Gaussian ตัวเดียว แบ่งตามทิศที่ variance มากที่สุด ทำซ้ำจนได้ K ตัว ไม่รับประกันจุดสูงสุดสากล แต่ใช้ได้ดีในทางปฏิบัติ"),
        L("More components always raise the likelihood, which means more parameters and overfitting. **BIC** = −2 log L + t log n (t = number of parameters, n = data points) penalises size; minimise it. The lecturer prefers **cross-validation** on your real goal.", "component มากขึ้นทำให้ likelihood สูงขึ้นเสมอ ซึ่งหมายถึง parameter มากขึ้นและ overfit **BIC** = −2 log L + t log n (t = จำนวน parameter, n = จำนวนข้อมูล) ลงโทษขนาด model ให้ทำให้ต่ำสุด ผู้สอนแนะนำ **cross-validation** ตามเป้าหมายจริงมากกว่า"),
        L("Uses: image segmentation (latent = which segment a pixel's colour came from), face-pose estimation, topic models (latent = topic, P(word | topic)), DNA motif finding (MEME).", "การใช้งาน: แบ่งส่วนภาพ (latent = สีของ pixel มาจาก segment ไหน), ประมาณท่าทางใบหน้า, topic model (latent = หัวข้อ, P(คำ | หัวข้อ)), หา motif ใน DNA (MEME)"),
      ]},
      { summary: [
        L("E-step: soft labels via Bayes. M-step: weighted MLE.", "E-step: soft label ด้วย Bayes ส่วน M-step: MLE แบบถ่วงน้ำหนัก"),
        L("EM maximises the ELBO; picking Q = posterior makes it tight, so likelihood never drops.", "EM ทำให้ ELBO สูงสุด การเลือก Q = posterior ทำให้ bound แนบพอดี likelihood จึงไม่เคยลด"),
        L("k-means is EM with hard labels; both need multiple starts.", "k-means คือ EM ที่ใช้ hard label และทั้งคู่ต้องลองเริ่มหลายรอบ"),
      ]},
    ],
  },
  {
    section: PR3,
    title: L("The curse of dimensionality and feature selection", "Curse of dimensionality และการเลือก feature"),
    blocks: [
      { p: L(
        "More features sounds better, but high-dimensional space is strange. It's hard to visualise; checking that data lies on a line or plane needs n + 1 points in n dimensions; searching gets slower; and you need far more data to estimate anything well. Worst of all for kNN, **in high dimensions all points end up roughly the same distance apart**, so 'nearest' stops meaning much.",
        "feature มากขึ้นฟังดูดี แต่ space มิติสูงมีความประหลาด มองเห็นภาพยาก การตรวจว่าข้อมูลอยู่บนเส้นหรือระนาบต้องใช้ n + 1 จุดใน n มิติ การค้นหาช้าลง และต้องใช้ข้อมูลมากขึ้นมากเพื่อประมาณอะไรให้ดี ที่แย่ที่สุดสำหรับ kNN คือ **ในมิติสูง ทุกจุดจะห่างกันพอๆ กัน** คำว่า 'ใกล้ที่สุด' จึงแทบไม่มีความหมาย",
      )},
      { h: L("The math behind the curse", "คณิตเบื้องหลังคำสาป") },
      { code: `1. Data needed explodes.  Split each feature into 10 bins (like a histogram):
     d = 1 → 10 cells,  d = 2 → 100,  d = 3 → 1,000,  d = 10 → 10,000,000,000
   To have even 1 example per cell you need 10^d examples.

2. Everything lives near the edge.  In a unit cube, the 'inner' cube of side 0.9
   holds 0.9^d of the volume:
     d = 1 → 90%,   d = 10 → 35%,   d = 100 → 0.003%
   In 100-D almost every random point is near the boundary.

3. Distances become similar.
     distance² = (difference in dim 1)² + (difference in dim 2)² + … + (dim d)²
   With many random dimensions, every pair adds up roughly the same total,
   just like the average of many dice rolls is always close to 3.5.
   So (farthest − nearest)/nearest → 0: the 'nearest' neighbour is barely nearer.`, lang: "text" },
      { h: L("Two ways to fight it", "สองวิธีรับมือ") },
      { code: `Feature selection                      Feature transform (extraction)
keep a subset of the original features  build new features from combinations
user sees which features matter         usually more powerful
hard to pick good ones automatically    harder to interpret`, lang: "text" },
      { h: L("Quick feature selection (hackathon level)", "การเลือก feature แบบเร็ว (ระดับ hackathon)") },
      { list: [
        L("Drop features with too many missing values.", "ตัด feature ที่มีค่าหายมากเกินไป"),
        L("Drop low-variance columns: a constant feature is useless (tricky in practice: rare but important values look low-variance).", "ตัดคอลัมน์ที่ variance ต่ำ feature ที่เป็นค่าคงที่ไม่มีประโยชน์ (ในทางปฏิบัติต้องระวัง ค่าที่หายากแต่สำคัญก็ดู variance ต่ำ)"),
        L("**Backward elimination** (greedy): with n features, train n classifiers each missing one feature; drop the feature whose removal hurts least (best accuracy). Repeat. Forward selection adds one at a time instead.", "**Backward elimination** (greedy): ถ้ามี n feature ให้ train classifier n ตัวที่แต่ละตัวขาด feature ไปหนึ่งตัว ตัด feature ที่ตัดแล้วเสียหายน้อยที่สุด (accuracy ดีที่สุด) ทำซ้ำ ส่วน forward selection เพิ่มทีละตัวแทน"),
      ]},
      { h: L("Proper methods", "วิธีที่เป็นระบบ") },
      { list: [
        L("Models that handle high dimensions and select features as a by-product: **L1-regularised regression** (pushes useless weights to exactly 0), tree models (random forest, XGBoost).", "model ที่รับมือมิติสูงได้และเลือก feature เป็นผลพลอยได้: **regression ที่มี L1 regularisation** (ดัน weight ที่ไร้ประโยชน์ให้เป็น 0 พอดี), model แบบ tree (random forest, XGBoost)"),
        L("**Genetic algorithms**, inspired by natural selection: no theoretical guarantee, but they often work.", "**Genetic algorithm** ได้แรงบันดาลใจจากการคัดเลือกโดยธรรมชาติ ไม่มีการรับประกันทางทฤษฎี แต่มักได้ผล"),
      ]},
      { code: `Genetic algorithm for feature selection
  Initialise: N classifiers, each using a random subset of features
              (a 'gene' = 1 bit per feature: use it or not)
  Selection:  score them (e.g. validation accuracy), kill the worst half
  Crossover:  survivors breed: a child takes each gene from one parent at random
  Mutation:   flip each gene with probability 1/k (k = number of features)
              → on average one mutation per child, to keep diversity
  Repeat until satisfied. Both the population's average and its best improve.

Also used to tune neural-network hyperparameters and data augmentation.`, lang: "text" },
      { summary: [
        L("High dimensions: everything is far apart and similarly distant; you need much more data.", "มิติสูง: ทุกอย่างอยู่ห่างกันและห่างพอๆ กัน และต้องใช้ข้อมูลมากขึ้นมาก"),
        L("Selection keeps original features (interpretable); transformation builds new ones (powerful).", "การเลือกเก็บ feature เดิม (ตีความได้) ส่วนการแปลงสร้าง feature ใหม่ (ทรงพลังกว่า)"),
        L("GA: select, crossover, mutate (rate 1/k), repeat.", "GA: คัดเลือก, crossover, mutate (อัตรา 1/k) แล้วทำซ้ำ"),
      ]},
    ],
  },
  {
    section: PR3,
    title: L("PCA: principal component analysis", "PCA: principal component analysis"),
    blocks: [
      { p: L(
        "PCA reduces dimensions while keeping as much useful information as possible. Its definition of 'useful' is **variation**: directions in which the data spreads out a lot carry information; directions where every point has nearly the same value don't. PCA finds the directions of greatest spread and keeps only the top few.",
        "PCA ลดมิติโดยเก็บข้อมูลที่มีประโยชน์ไว้มากที่สุด นิยาม 'มีประโยชน์' ของมันคือ **ความแปรผัน** ทิศที่ข้อมูลกระจายมากมีข้อมูล ส่วนทิศที่ทุกจุดมีค่าเกือบเท่ากันไม่มี PCA หาทิศที่กระจายมากที่สุด แล้วเก็บไว้แค่ไม่กี่ทิศบนสุด",
      )},
      { h: L("Linear algebra you need", "พีชคณิตเชิงเส้นที่ต้องรู้") },
      { list: [
        L("**Projection:** wᵀx with a unit vector w gives 'how far x goes along w', a single number. It's a change of coordinates onto a new axis w.", "**Projection:** wᵀx ด้วย unit vector w ให้ค่า 'x ไปตามทิศ w ได้ไกลแค่ไหน' เป็นตัวเลขเดียว คือการเปลี่ยนพิกัดไปบนแกนใหม่ w"),
        L("**Eigenvector / eigenvalue:** for a matrix A, an eigenvector v is a direction A only stretches, never turns: Av = λv. The eigenvalue λ is how much it stretches.", "**Eigenvector / eigenvalue:** สำหรับ matrix A, eigenvector v คือทิศที่ A แค่ยืดแต่ไม่หมุน: Av = λv ส่วน eigenvalue λ คือยืดมากแค่ไหน"),
        L("**Eigendecomposition** A = QDQ⁻¹ (Q = eigenvectors as columns, D = eigenvalues on the diagonal): any such matrix is 'rotate, stretch along axes, rotate back'.", "**Eigendecomposition** A = QDQ⁻¹ (Q = eigenvector เป็นคอลัมน์, D = eigenvalue บนแนวทแยง): matrix แบบนี้คือ 'หมุน ยืดตามแกน แล้วหมุนกลับ'"),
      ]},
      { code: `A = [ 2 1 ]       v = (1, 1):   Av = (3, 3)  = 3 · v    → eigenvalue 3
    [ 1 2 ]       v = (1, −1):  Av = (1, −1) = 1 · v    → eigenvalue 1`, lang: "text" },
      { h: L("The covariance matrix", "Covariance matrix") },
      { code: `Σ = (1/n) Σᵢ (xᵢ − μ)(xᵢ − μ)ᵀ          a d × d table

entry (i, i) = variance of feature i            (how spread out it is)
entry (i, j) = covariance of features i and j   (+ move together, − opposite, 0 unrelated)

Properties: symmetric (Σᵢⱼ = Σⱼᵢ) and positive semi-definite
  → real eigenvalues, all ≥ 0, and eigenvectors at right angles to each other
  ('semi' because a variance can be exactly 0)`, lang: "text" },
      { h: L("Deriving PCA", "การหาสูตร PCA") },
      { code: `Goal:  maximise  Var(wᵀx) = wᵀ Σ w      subject to  wᵀw = 1
       (without the length limit, a longer w would always win)

Lagrange multiplier: to maximise f subject to g = c, solve ∇f = λ ∇g
  L(w, λ) = wᵀΣw − λ(wᵀw − 1)
  ∂L/∂w = 2Σw − 2λw = 0     →   Σw = λw

The best directions are eigenvectors of the covariance matrix!
And the variance along w is wᵀΣw = wᵀλw = λ, the eigenvalue.`, lang: "text" },
      { tip: L(
        "So the recipe is: compute the covariance matrix, find its eigenvectors, and sort by eigenvalue. The eigenvector with the biggest eigenvalue is the direction of greatest spread (the 1st principal component), the next one is the 2nd, and so on.",
        "สูตรการทำจึงเป็น: คำนวณ covariance matrix หา eigenvector แล้วเรียงตาม eigenvalue eigenvector ที่มี eigenvalue มากที่สุดคือทิศที่กระจายมากที่สุด (principal component ที่ 1) ตัวถัดไปคือตัวที่ 2 ไปเรื่อยๆ",
      )},
      { h: L("Projecting and reconstructing", "การ project และการสร้างกลับ") },
      { code: `1. Subtract the mean (PCA models variation AROUND the mean)
2. Weights:        pᵢ = vᵢᵀ (x − μ)          one number per kept eigenvector
3. Reconstruction: x ≈ μ + p₁v₁ + p₂v₂ + … + p_k v_k   (add the mean back)

Covariance [[2,1],[1,2]]: v₁ = (0.71, 0.71) λ=3,  v₂ = (0.71, −0.71) λ=1
  Keep only v₁ → explains 3 / (3 + 1) = 75% of the variance
  Centred point (2, 0): p₁ = 0.71·2 + 0.71·0 = 1.41
  Reconstruction: 1.41 · (0.71, 0.71) = (1, 1)   (lost the part along v₂)`, lang: "text" },
      { h: L("Eigenfaces", "Eigenfaces") },
      { p: L(
        "Treat each face photo as one long vector of pixels. The mean face plus the top eigenvectors ('eigenfaces' V1, V2, V3…) form a basis; any face is roughly the mean face plus a weighted sum of eigenfaces. Store a handful of weights instead of hundreds of thousands of pixels.",
        "มองรูปหน้าแต่ละรูปเป็น vector ยาวของ pixel หน้าเฉลี่ยบวกกับ eigenvector บนสุด ('eigenface' V1, V2, V3…) เป็นฐาน หน้าใดๆ ก็ประมาณได้ด้วยหน้าเฉลี่ยบวกผลรวมถ่วงน้ำหนักของ eigenface เก็บแค่ weight ไม่กี่ตัวแทน pixel หลายแสนตัว",
      )},
      { h: L("Practical issues", "ปัญหาในทางปฏิบัติ") },
      { list: [
        L("If features have different scales, normalise each dimension first, or the big-number feature dominates the variance.", "ถ้า feature มี scale ต่างกัน ให้ normalise แต่ละมิติก่อน ไม่อย่างนั้น feature ที่ตัวเลขใหญ่จะครอง variance"),
        L("**Rank:** a covariance matrix from N samples has rank at most N − 1 (subtracting the mean uses up one). 1,000 images of 640×640 = ~400,000 dimensions → at most 999 non-zero eigenvalues.", "**Rank:** covariance matrix จาก N ตัวอย่างมี rank ไม่เกิน N − 1 (การลบค่าเฉลี่ยกินไปหนึ่ง) รูป 1,000 รูปขนาด 640×640 = ~400,000 มิติ → มี eigenvalue ที่ไม่เป็นศูนย์ไม่เกิน 999 ตัว"),
        L("A 400,000 × 400,000 covariance matrix is far too big to build. **Gram-matrix trick:** with centred data as columns of X (d × N), use the small N × N matrix XᵀX. If XᵀXv′ = λv′ then XXᵀ(Xv′) = λ(Xv′), so v = Xv′ (then rescale to length 1).", "covariance matrix 400,000 × 400,000 ใหญ่เกินจะสร้างได้ **เทคนิค Gram matrix:** ใส่ข้อมูลที่ลบค่าเฉลี่ยแล้วเป็นคอลัมน์ของ X (d × N) แล้วใช้ matrix เล็ก N × N คือ XᵀX ถ้า XᵀXv′ = λv′ จะได้ XXᵀ(Xv′) = λ(Xv′) ดังนั้น v = Xv′ (แล้วปรับความยาวให้เป็น 1)"),
        L("**How many components?** Keep enough so the sum of kept eigenvalues passes a percentage of the total (e.g. 95%), or so the reconstruction error is small.", "**เก็บกี่ component?** เก็บจนผลรวม eigenvalue ที่เก็บเกินร้อยละที่ตั้งไว้ของทั้งหมด (เช่น 95%) หรือจน error ของการสร้างกลับมีค่าน้อย"),
      ]},
      { code: `import numpy as np

def pca(X, k):
    mu = X.mean(0)
    Xc = X - mu                               # 1. centre
    cov = Xc.T @ Xc / len(X)                  # 2. covariance (d x d)
    vals, vecs = np.linalg.eigh(cov)          # 3. eigen (eigh: for symmetric matrices)
    order = np.argsort(vals)[::-1][:k]        # 4. biggest eigenvalues first
    V = vecs[:, order]
    P = Xc @ V                                # 5. project: weights p
    explained = vals[order].sum() / vals.sum()
    return P, V, mu, explained                # reconstruct: P @ V.T + mu`, lang: "py", label: "PCA from scratch" },
      { summary: [
        L("PCA keeps the directions of greatest variance: the top eigenvectors of the covariance matrix.", "PCA เก็บทิศที่ variance มากที่สุด คือ eigenvector บนสุดของ covariance matrix"),
        L("Variance along an eigenvector = its eigenvalue; pick k by % variance explained.", "variance ตามทิศ eigenvector = eigenvalue ของมัน เลือก k ตาม % variance ที่อธิบายได้"),
        L("Centre first; add the mean back to reconstruct; use the Gram trick when d ≫ N.", "ลบค่าเฉลี่ยก่อน บวกกลับตอนสร้างกลับ และใช้เทคนิค Gram เมื่อ d ≫ N"),
      ]},
    ],
  },
  {
    section: PR3,
    title: L("LDA and random projection", "LDA และ random projection"),
    blocks: [
      { p: L(
        "PCA ignores class labels. The direction with the most spread can be exactly the direction where two classes overlap completely. **Linear discriminant analysis (LDA)** (not Latent Dirichlet Allocation) uses the labels to find directions that **separate the classes**.",
        "PCA ไม่สนใจ label ของ class ทิศที่กระจายมากที่สุดอาจเป็นทิศที่สอง class ทับกันสนิทพอดี **Linear discriminant analysis (LDA)** (ไม่ใช่ Latent Dirichlet Allocation) ใช้ label เพื่อหาทิศที่ **แยก class ออกจากกัน**",
      )},
      { h: L("Fisher's criterion", "เกณฑ์ของ Fisher") },
      { p: L(
        "LDA assumes each class is a single Gaussian blob. After projecting onto w, we want the class means **far apart** (between-class scatter large) and each class **tight** (within-class scatter small). One ratio captures both.",
        "LDA สมมติว่าแต่ละ class เป็นก้อน Gaussian ก้อนเดียว หลัง project ลงบน w เราต้องการให้ค่าเฉลี่ยของแต่ละ class **ห่างกัน** (between-class scatter มาก) และแต่ละ class **กระจุกตัว** (within-class scatter น้อย) อัตราส่วนเดียวจับได้ทั้งสองอย่าง",
      )},
      { code: `J(w) = wᵀ S_B w  /  wᵀ S_W w        maximise this

S_B (between-class scatter) = (μ₁ − μ₂)(μ₁ − μ₂)ᵀ        for 2 classes
S_W (within-class scatter)  = Σ_classes Σ_{x in class i} (x − μᵢ)(x − μᵢ)ᵀ

1-D intuition after projecting:
  direction A: class means 2 and 6, each variance 1  → (6−2)² / (1+1) = 8
  direction B: class means 2 and 4, each variance 0.5 → (4−2)² / (0.5+0.5) = 4
  → A separates better`, lang: "text" },
      { code: `Solution (calculus): S_W⁻¹ S_B w = λ w   (a 'generalised eigenvalue problem')
Two classes simplify to:  w ∝ S_W⁻¹ (μ₁ − μ₂)
  'point from one class mean to the other, corrected for the classes' shape'
Number of useful directions = C − 1 for C classes (one direction for 2 classes).`, lang: "text" },
      { h: L("PCA + LDA (the Fisher projection)", "PCA + LDA (Fisher projection)") },
      { p: L(
        "With images, the feature dimension L is huge and S_W (L × L) has rank at most N − C, so it can't be inverted. Fix: first use **PCA** to go down to N − C dimensions, which makes S_W full rank and invertible; then run **LDA** there to get C − 1 projections. PCA + LDA = **Fisher projection** (Fisherfaces).",
        "กับรูปภาพ มิติ feature L ใหญ่มาก และ S_W (L × L) มี rank ไม่เกิน N − C จึง inverse ไม่ได้ วิธีแก้คือใช้ **PCA** ลดเหลือ N − C มิติก่อน ซึ่งทำให้ S_W เต็ม rank และ inverse ได้ จากนั้นทำ **LDA** ในนั้นเพื่อได้ C − 1 projection PCA + LDA = **Fisher projection** (Fisherfaces)",
      )},
      { h: L("Random projection", "Random projection") },
      { code: `y = R x        R is a random k × d matrix (k ≪ d), entries from a Gaussian,
               columns scaled to length 1

Johnson–Lindenstrauss lemma: project points onto a random subspace of
high enough dimension and the DISTANCES between points are roughly kept.`, lang: "text" },
      { list: [
        L("R isn't orthogonal in general, but in a large subspace random vectors are close to orthogonal. Looks weird, but works.", "R ไม่ตั้งฉากกันโดยทั่วไป แต่ใน subspace ขนาดใหญ่ vector สุ่มจะเกือบตั้งฉากกัน ดูแปลกแต่ใช้ได้"),
        L("Uses no data, so it's robust to outliers, and it's much faster than PCA for very high dimensions (PCA costs O(k²n + k³) for covariance plus eigendecomposition).", "ไม่ใช้ข้อมูลเลย จึงทนต่อ outlier และเร็วกว่า PCA มากเมื่อมิติสูงมาก (PCA ใช้ O(k²n + k³) สำหรับ covariance และ eigendecomposition)"),
        L("Needs a larger number of output dimensions to be effective than PCA does. Can also seed GMMs by finding good starting points in the projected space.", "ต้องใช้จำนวนมิติปลายทางมากกว่า PCA จึงจะได้ผล และใช้หาจุดเริ่มต้นที่ดีของ GMM ใน space ที่ project แล้วได้"),
      ]},
      { h: L("Workflow", "ขั้นตอนการใช้งาน") },
      { code: `1. Project to fewer dimensions (choose how many with cross-validation)
2. Build a model with your favourite technique
Sometimes using only some of the features beats using all of them.

Which method keeps what:
  PCA  minimises reconstruction error (unsupervised)
  LDA  keeps the directions of maximum class separability (supervised)
  RP   preserves distances globally (uses no data)`, lang: "text" },
      { summary: [
        L("LDA maximises between-class / within-class scatter; 2-class answer w ∝ S_W⁻¹(μ₁ − μ₂).", "LDA ทำให้ between-class / within-class scatter สูงสุด คำตอบสอง class คือ w ∝ S_W⁻¹(μ₁ − μ₂)"),
        L("LDA gives at most C − 1 directions; do PCA to N − C first so S_W is invertible.", "LDA ให้ได้ไม่เกิน C − 1 ทิศ ให้ทำ PCA ลดเหลือ N − C ก่อนเพื่อให้ S_W inverse ได้"),
        L("Random projection keeps distances approximately (JL lemma) without looking at data.", "random projection รักษาระยะทางได้โดยประมาณ (JL lemma) โดยไม่ต้องดูข้อมูล"),
      ]},
    ],
  },
  {
    section: PR3,
    title: L("Visualisation: t-SNE and UMAP", "Visualisation: t-SNE และ UMAP"),
    blocks: [
      { p: L(
        "PCA, LDA and random projection make good inputs for later models. For **humans** who want to look at their data (check a dimensionality reduction, inspect clusters from k-means or a GMM), we want a 2-D or 3-D map where **points that were close stay close**. PCA on MNIST digits gives overlapping blobs; t-SNE gives clean islands per digit.",
        "PCA, LDA และ random projection เหมาะเป็น input ของ model ถัดไป แต่สำหรับ **มนุษย์** ที่อยากดูข้อมูล (ตรวจผลการลดมิติ ดู cluster จาก k-means หรือ GMM) เราต้องการแผนที่ 2 หรือ 3 มิติที่ **จุดที่เคยใกล้กันยังใกล้กัน** PCA บนตัวเลข MNIST ให้ก้อนที่ทับกัน ส่วน t-SNE ให้เกาะที่แยกกันชัดต่อตัวเลข",
      )},
      { h: L("Neighbours as probabilities", "เพื่อนบ้านในรูปความน่าจะเป็น") },
      { code: `In the original space:
p_{j|i} = exp(−‖xᵢ − xⱼ‖² / 2σᵢ²)  /  Σ_{k≠i} exp(−‖xᵢ − x_k‖² / 2σᵢ²)
  'if point i picked a neighbour at random, favouring close ones
   (a Gaussian centred on i), the chance it picks j'.  p_{i|i} = 0.

In the 2-D map {yᵢ}: q_{j|i}, the same idea using the map positions.
Goal: make q match p.`, lang: "text" },
      { h: L("KL divergence: distance between distributions", "KL divergence: ระยะห่างระหว่าง distribution") },
      { code: `D_KL(P ‖ Q) = Σ P(x) · log( P(x) / Q(x) )
  ≥ 0, and = 0 only when P = Q everywhere.  NOT symmetric.

P: head 0.5, tail 0.5      Q: head 0.7, tail 0.3
  D_KL(P‖Q) = 0.5·ln(0.5/0.7) + 0.5·ln(0.5/0.3) = 0.087
  D_KL(Q‖P) = 0.7·ln(0.7/0.5) + 0.3·ln(0.3/0.5) = 0.082`, lang: "text" },
      { p: L(
        "t-SNE's loss is the sum over all points i of KL(Pᵢ ‖ Qᵢ), minimised by gradient descent on the map positions y. P acts as a weight: where p is large but q is small (close neighbours drawn far apart) the penalty is large; where p is small but q is large, the penalty is small. So it **focuses on local structure**.",
        "loss ของ t-SNE คือผลรวมของ KL(Pᵢ ‖ Qᵢ) ทุกจุด i ซึ่งทำให้ต่ำสุดด้วย gradient descent บนตำแหน่ง y ในแผนที่ P ทำหน้าที่เป็นน้ำหนัก ตรงที่ p มากแต่ q น้อย (เพื่อนบ้านใกล้ถูกวาดไว้ห่างกัน) จะถูกลงโทษมาก ตรงที่ p น้อยแต่ q มาก ลงโทษน้อย มันจึง **เน้นโครงสร้างเฉพาะที่**",
      )},
      { h: L("From SNE to t-SNE", "จาก SNE เป็น t-SNE") },
      { list: [
        L("**Symmetric:** p_{j|i} ≠ p_{i|j}, and a far-away outlier barely affects the loss. Use the joint pᵢⱼ = (p_{i|j} + p_{j|i}) / 2 so every point contributes.", "**Symmetric:** p_{j|i} ≠ p_{i|j} และ outlier ที่อยู่ไกลแทบไม่มีผลกับ loss ใช้ค่าร่วม pᵢⱼ = (p_{i|j} + p_{j|i}) / 2 เพื่อให้ทุกจุดมีส่วน"),
        L("**Crowding problem:** in N dimensions you can place N + 1 points all equally far apart; in 2-D you can't. Squeezed into 2-D, points cram together with no gaps.", "**Crowding problem:** ใน N มิติวางได้ N + 1 จุดที่ห่างกันเท่ากันหมด แต่ใน 2 มิติทำไม่ได้ พอบีบลง 2 มิติ จุดจะอัดกันแน่นจนไม่มีช่องว่าง"),
        L("**t-distribution for q:** Student's t has heavier tails than a Gaussian, so moderately distant points are allowed to sit further apart in the map, opening up gaps between clusters.", "**ใช้ t-distribution กับ q:** Student's t มีหางหนากว่า Gaussian จุดที่ห่างปานกลางจึงถูกวางให้ห่างขึ้นในแผนที่ได้ ทำให้เกิดช่องว่างระหว่าง cluster"),
      ]},
      { h: L("Perplexity: how many neighbours", "Perplexity: มีเพื่อนบ้านกี่ตัว") },
      { code: `One σ for all points is bad: dense regions need a small σ, sparse regions a big one.
Instead you set a target 'effective number of neighbours':

Perp(Pᵢ) = 2^H(Pᵢ),   H(Pᵢ) = −Σⱼ p_{j|i} log₂ p_{j|i}   (entropy)
  If i spreads its probability equally over 8 neighbours:
  H = −8 · (1/8)·log₂(1/8) = 3   →  perplexity = 2³ = 8

t-SNE searches for each σᵢ that gives the chosen perplexity. Typical 5–50.`, lang: "text" },
      { list: [
        L("t-SNE preserves **local** neighbours; it's gradient-based, so run it several times.", "t-SNE รักษาเพื่อนบ้าน **เฉพาะที่** และใช้ gradient จึงควรรันหลายรอบ"),
        L("Two parameters: number of iterations and perplexity.", "มี parameter สองตัว: จำนวนรอบและ perplexity"),
        L("It **doesn't learn a projection** (unlike PCA, LDA, RP): a new sample means re-running everything. Use it for visualisation only.", "มัน **ไม่ได้เรียนรู้ projection** (ต่างจาก PCA, LDA, RP) ถ้ามีตัวอย่างใหม่ต้องรันใหม่ทั้งหมด ใช้เพื่อ visualise เท่านั้น"),
      ]},
      { h: L("UMAP", "UMAP") },
      { p: L(
        "t-SNE can lose global structure: distances between clusters on its map don't mean much. **UMAP** (Uniform Manifold Approximation and Projection) borrows from manifold theory, where a **manifold** is a space that is curved overall but looks flat up close (like the Earth's surface). Big picture: define a new neighbour probability based on distances to the k nearest neighbours, then do SGD just like t-SNE.",
        "t-SNE อาจเสียโครงสร้างภาพรวม ระยะห่างระหว่าง cluster บนแผนที่ไม่ค่อยมีความหมาย **UMAP** (Uniform Manifold Approximation and Projection) ยืมแนวคิดจากทฤษฎี manifold โดย **manifold** คือ space ที่โค้งในภาพรวมแต่ดูแบนเมื่อมองใกล้ๆ (เหมือนผิวโลก) ภาพรวมคือนิยามความน่าจะเป็นของการเป็นเพื่อนบ้านแบบใหม่จากระยะถึง k เพื่อนบ้านที่ใกล้ที่สุด แล้วทำ SGD เหมือน t-SNE",
      )},
      { code: `For point i with k nearest neighbours:
  w(xᵢ, xⱼ) = exp( −( d(xᵢ, xⱼ) − ρᵢ ) / σᵢ )
    d   = distance in the original space
    ρᵢ  = distance to i's nearest neighbour → the closest neighbour gets w = 1
    σᵢ  = scaled to the neighbourhood's diameter
    w = 0 beyond the k-th neighbour
  Symmetrise:  w = a + b − a·b   (a = w(i→j), b = w(j→i))
Optimise: minimise the cross-entropy between the original w's and the map's w's.`, lang: "text" },
      { list: [
        L("UMAP keeps more global structure than t-SNE and is usually faster.", "UMAP เก็บโครงสร้างภาพรวมได้มากกว่า t-SNE และมักเร็วกว่า"),
        L("Try it interactively in TensorFlow Projector (projector.tensorflow.org).", "ลองเล่นได้ที่ TensorFlow Projector (projector.tensorflow.org)"),
        L("**PHATE** learns local structure like UMAP plus global structure with diffusion maps over the neighbour graph. Possibly better, not popular yet.", "**PHATE** เรียนโครงสร้างเฉพาะที่แบบ UMAP บวกโครงสร้างภาพรวมด้วย diffusion map บนกราฟเพื่อนบ้าน อาจดีกว่าแต่ยังไม่แพร่หลาย"),
      ]},
      { summary: [
        L("t-SNE matches neighbour probabilities p (original) and q (map) by minimising KL divergence.", "t-SNE ทำให้ความน่าจะเป็นของเพื่อนบ้าน p (ต้นฉบับ) กับ q (แผนที่) ตรงกันโดยลด KL divergence"),
        L("Heavy-tailed t-distribution fixes crowding; perplexity ≈ number of neighbours (5–50).", "t-distribution หางหนาแก้ crowding และ perplexity ≈ จำนวนเพื่อนบ้าน (5–50)"),
        L("t-SNE/UMAP are for looking, not for feeding models; UMAP keeps more global structure.", "t-SNE/UMAP มีไว้ดู ไม่ใช่ป้อน model และ UMAP เก็บโครงสร้างภาพรวมได้มากกว่า"),
      ]},
    ],
  },
];
