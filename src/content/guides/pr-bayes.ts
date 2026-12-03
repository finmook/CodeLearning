import { L, type Lesson } from "../types";

export const PR2 = L("Regression, likelihood & Bayes", "Regression, likelihood และ Bayes");

/** Section 2 of Pattern Recognition: L02 regression with MLE, bias-variance, MAP, Naive Bayes. */
export const bayesLessons: Lesson[] = [
  {
    section: PR2,
    title: L("Making regression train well", "ทำให้ regression train ได้ดี"),
    blocks: [
      { p: L(
        "The homework (Titanic survival) exposed practical problems: how to pick the learning rate, why some features wreck training, when to stop, and which loss to use. These tricks apply to almost every model later in the course.",
        "การบ้าน (ทำนายการรอดชีวิตบน Titanic) เผยปัญหาเชิงปฏิบัติ: จะเลือก learning rate อย่างไร ทำไม feature บางตัวทำให้ train พัง จะหยุดเมื่อไร และใช้ loss ไหน เทคนิคเหล่านี้ใช้ได้กับแทบทุก model ในวิชา",
      )},
      { h: L("Scaling the inputs", "การ scale input") },
      { p: L(
        "Age ranges from 0.42 to 80 while passenger class is 1–3 and gender is 0/1. One learning rate can't suit them all: a step that is right for the age weight is far too big or too small for the others. Fix: put every feature on the same range, using statistics from the **training** data only.",
        "อายุมีค่าตั้งแต่ 0.42 ถึง 80 ขณะที่ชั้นโดยสารคือ 1–3 และเพศคือ 0/1 learning rate ค่าเดียวใช้กับทุกตัวไม่ได้ ก้าวที่พอดีกับ weight ของอายุจะใหญ่หรือเล็กเกินไปสำหรับตัวอื่น วิธีแก้คือทำให้ทุก feature อยู่ในช่วงเดียวกัน โดยใช้สถิติจากข้อมูล **train** เท่านั้น",
      )},
      { code: `Scale to [0, 1]          x' = (x − min) / (max − min)
Scale to [−1, 1]         x' = 2(x − min)/(max − min) − 1
Standard normal (z-score) x' = (x − mean) / std

Example: ages in training 0.42 … 80, mean 30, std 14
  age 44 → [0,1]: (44 − 0.42)/(79.58) = 0.55     z-score: (44 − 30)/14 = 1.0`, lang: "text" },
      { warn: L(
        "Apply the **same** min/max or mean/std from training to the test data. Recomputing them on the test set changes what the numbers mean and leaks test information.",
        "ใช้ min/max หรือ mean/std **ชุดเดียวกัน** จากข้อมูล train กับข้อมูล test การคำนวณใหม่จาก test เปลี่ยนความหมายของตัวเลข และทำให้ข้อมูล test รั่วไหล",
      )},
      { h: L("Feature selection and early stopping", "การเลือก feature และ early stopping") },
      { list: [
        L("Fewer, better features often beat more features. Picking them automatically is hard; options include cross-validation, random forests and boosting.", "feature น้อยแต่ดีมักชนะ feature เยอะ การเลือกอัตโนมัติทำได้ยาก ตัวเลือกได้แก่ cross-validation, random forest และ boosting"),
        L("**When to stop updating:** each update fits the training data more closely. Keep a **validation set** apart from the training and test sets, and stop when the validation error starts going up. That's the moment the model begins to overfit.", "**เมื่อไรควรหยุด update:** การ update แต่ละครั้งทำให้ fit ข้อมูล train มากขึ้น ให้แยก **validation set** ออกจาก train และ test แล้วหยุดเมื่อ error บน validation เริ่มเพิ่ม นั่นคือจุดที่ model เริ่ม overfit"),
        L("More tricks: feature engineering, hyperparameter tuning, trying different models.", "เทคนิคอื่น: feature engineering, ปรับ hyperparameter, ลอง model อื่น"),
      ]},
      { h: L("L2 loss vs L1 loss", "L2 loss กับ L1 loss") },
      { code: `L2 (MSE) = Σ (h(xᵢ) − yᵢ)²       square the errors
L1       = Σ | h(xᵢ) − yᵢ |      absolute errors (drop the minus sign)

Errors 1, 1, 1 and one outlier with error 10:
  L2 = 1 + 1 + 1 + 100 = 103   → the outlier is 97% of the loss
  L1 = 1 + 1 + 1 + 10  = 13    → the outlier is 77% of the loss`, lang: "text" },
      { p: L(
        "Squaring makes L2 obsessed with the outlier, so the fitted line bends towards it. L1 is more **robust to outliers**, which happen often in real data. The price: |x| has a sharp corner at 0, so it's not differentiable there and is slightly harder to optimise.",
        "การยกกำลังสองทำให้ L2 หมกมุ่นกับ outlier เส้นที่ fit ได้จึงเอนเข้าหามัน L1 **ทนต่อ outlier** มากกว่า ซึ่ง outlier เกิดบ่อยในข้อมูลจริง ราคาที่ต้องจ่ายคือ |x| มีมุมแหลมที่ 0 จึง diff ไม่ได้ที่จุดนั้น และ optimise ยากขึ้นเล็กน้อย",
      )},
      { h: L("Norms: different ways to measure size", "Norm: วิธีวัดขนาดหลายแบบ") },
      { code: `p-norm   ‖x‖ₚ = ( Σ |xᵢ|ᵖ )^(1/p)
‖x‖∞ = max |xᵢ|                  (the biggest entry)

x = (3, −4)
  L1 = |3| + |−4| = 7            'taxi distance' along the grid
  L2 = √(9 + 16)  = 5            straight-line distance
  L∞ = max(3, 4)  = 4

All points with norm 1:  L1 → a diamond,  L2 → a circle,  L∞ → a square`, lang: "text" },
      { summary: [
        L("Scale features with training statistics and reuse them on test data.", "scale feature ด้วยสถิติจาก train แล้วใช้ค่าเดียวกันกับ test"),
        L("Stop training when validation error rises.", "หยุด train เมื่อ error บน validation เพิ่มขึ้น"),
        L("L2 loss is smooth but outlier-sensitive; L1 is robust but has a corner at 0.", "L2 loss เรียบแต่ไวต่อ outlier ส่วน L1 ทนทานแต่มีมุมที่ 0"),
      ]},
    ],
  },
  {
    section: PR2,
    title: L("Logistic regression and maximum likelihood", "Logistic regression และ maximum likelihood"),
    blocks: [
      { p: L(
        "Now predict **flood or no flood** (y = 1 or 0) instead of an amount of rain. Plain regression could output 1.7 or −0.3, which mean nothing as 'how likely is a flood'. We need an output squeezed between 0 and 1, and a loss that fits probabilities. Both come from one idea: **maximum likelihood**.",
        "คราวนี้ทำนาย **น้ำท่วมหรือไม่** (y = 1 หรือ 0) แทนปริมาณฝน regression ธรรมดาอาจให้ 1.7 หรือ −0.3 ซึ่งไม่มีความหมายในแง่ 'โอกาสน้ำท่วม' เราต้องการ output ที่ถูกบีบให้อยู่ระหว่าง 0 ถึง 1 และ loss ที่เหมาะกับความน่าจะเป็น ทั้งสองอย่างมาจากแนวคิดเดียวคือ **maximum likelihood**",
      )},
      { h: L("Maximum likelihood estimation (MLE) with a coin", "Maximum likelihood estimation (MLE) ด้วยเหรียญ") },
      { p: L(
        "**Likelihood** L(θ) is 'the probability of seeing exactly the data we saw, if the parameter were θ'. **MLE** picks the θ that makes our data most likely. Toss a coin and get H H T T H. Let θ = P(head).",
        "**Likelihood** L(θ) คือ 'ความน่าจะเป็นที่จะเห็นข้อมูลแบบที่เห็นจริง ถ้า parameter เป็น θ' **MLE** เลือก θ ที่ทำให้ข้อมูลของเรามีโอกาสเกิดมากที่สุด โยนเหรียญได้ H H T T H ให้ θ = P(หัว)",
      )},
      { code: `L(θ) = P(HHTTH; θ) = θ · θ · (1−θ) · (1−θ) · θ = θ³ (1−θ)²
                                  (tosses are independent → multiply)
Try some values:
  θ = 0.5 → 0.125 × 0.25 = 0.0313
  θ = 0.6 → 0.216 × 0.16 = 0.0346   ← biggest
  θ = 0.7 → 0.343 × 0.09 = 0.0309

Exactly: take log →  3 log θ + 2 log(1−θ)
         derivative = 3/θ − 2/(1−θ) = 0  →  θ = 3/5
MLE answer = #heads / #tosses — the 'obvious' answer, now justified.`, lang: "text" },
      { h: L("Why linear regression uses MSE", "ทำไม linear regression ใช้ MSE") },
      { p: L(
        "Assume real data = our model + an error ε, and the error is **normally distributed with mean 0** and variance σ². Mean 0 is fair: any constant bias would just be absorbed into θ₀. Gaussian is reasonable: the error is the sum of many small things we didn't model, and sums of many independent effects look Gaussian (central limit theorem).",
        "สมมติว่าข้อมูลจริง = model ของเรา + error ε และ error **กระจายแบบ normal ที่มี mean 0** และ variance σ² การตั้ง mean เป็น 0 สมเหตุสมผล เพราะ bias คงที่ใดๆ จะถูกดูดซึมเข้าไปใน θ₀ อยู่แล้ว ส่วนการใช้ Gaussian ก็สมเหตุสมผล เพราะ error คือผลรวมของสิ่งเล็กๆ หลายอย่างที่เราไม่ได้ model และผลรวมของสิ่งอิสระจำนวนมากจะออกมาเป็น Gaussian (central limit theorem)",
      )},
      { code: `y = θᵀx + ε,   ε ~ N(0, σ²)
p(y | x; θ) = 1/(√(2π) σ) · exp( −(y − θᵀx)² / (2σ²) )

log-likelihood over m examples:
  ℓ(θ) = m · log( 1/(√(2π) σ) )  −  (1/(2σ²)) · Σᵢ (yᵢ − θᵀxᵢ)²
         └── doesn't depend on θ ┘    └──── the sum of squared errors ─┘

Maximising ℓ  =  minimising Σ (yᵢ − θᵀxᵢ)²   →  MLE gives the same θ as MSE`, lang: "text" },
      { list: [
        L("This **justifies** MSE for linear regression; it doesn't say MSE is the best loss.", "นี่ **ให้เหตุผลรองรับ** การใช้ MSE กับ linear regression แต่ไม่ได้บอกว่า MSE เป็น loss ที่ดีที่สุด"),
        L("σ² drops out, so the result holds whatever the noise size.", "σ² หายไปจากการหาค่าสูงสุด ผลจึงเป็นจริงไม่ว่า noise จะใหญ่แค่ไหน"),
        L("The key assumption is that the **error** is normal, not that y itself is normal.", "สมมติฐานหลักคือ **error** เป็น normal ไม่ใช่ตัว y เป็น normal"),
      ]},
      { h: L("The logistic (sigmoid) function", "ฟังก์ชัน logistic (sigmoid)") },
      { code: `σ(z) = 1 / (1 + e^(−z))         squeezes any number into (0, 1)

  z = −2 → 0.12      z = 0 → 0.5      z = 2 → 0.88
  very negative → ~0, very positive → ~1

Logistic regression:  h(x) = σ(θᵀx)      = P(y = 1 | x)
Nice property:        σ'(z) = σ(z) · (1 − σ(z))`, lang: "text" },
      { p: L(
        "θᵀx is still a weighted sum (any number). The sigmoid turns it into a probability. Predict 'flood' when h(x) > 0.5, which happens exactly when θᵀx > 0. So the **decision boundary** θᵀx = 0 is a straight line (a flat plane in more dimensions): logistic regression is a **linear classifier**.",
        "θᵀx ยังเป็นผลรวมถ่วงน้ำหนัก (เป็นเลขอะไรก็ได้) sigmoid เปลี่ยนมันเป็นความน่าจะเป็น ทาย 'น้ำท่วม' เมื่อ h(x) > 0.5 ซึ่งเกิดขึ้นพอดีเมื่อ θᵀx > 0 ดังนั้น **decision boundary** θᵀx = 0 เป็นเส้นตรง (เป็นระนาบเรียบในมิติที่สูงขึ้น) logistic regression จึงเป็น **linear classifier**",
      )},
      { h: L("The loss: log-likelihood (cross-entropy)", "Loss: log-likelihood (cross-entropy)") },
      { code: `P(y = 1 | x) = h(x),   P(y = 0 | x) = 1 − h(x)
in one line:  p(y | x) = h(x)^y · (1 − h(x))^(1−y)
              (if y = 1 the second factor is 1; if y = 0 the first is 1)

log-likelihood  ℓ(θ) = Σᵢ [ yᵢ log h(xᵢ) + (1 − yᵢ) log(1 − h(xᵢ)) ]

Example, one flooded day (y = 1):
  model says h = 0.9 → log 0.9 = −0.11   (small penalty)
  model says h = 0.1 → log 0.1 = −2.30   (big penalty: confident and wrong)`, lang: "text" },
      { code: `Update rule (gradient ASCENT, because we maximise likelihood):
  θⱼ ← θⱼ + r · Σᵢ ( yᵢ − h(xᵢ) ) · xᵢⱼ

Compare with linear regression:
  θⱼ ← θⱼ − r · Σᵢ ( h(xᵢ) − yᵢ ) · xᵢⱼ

Same shape! Only h changed (now it has a sigmoid inside).`, lang: "text" },
      { tip: L(
        "Why not MSE here? With a sigmoid inside, the squared error becomes a bumpy surface with flat regions, and it isn't the likelihood of a yes/no outcome. Using the log-likelihood gives a clean gradient (the sigmoid's derivative cancels out) and a single bowl to descend.",
        "ทำไมไม่ใช้ MSE? เมื่อมี sigmoid อยู่ข้างใน squared error จะกลายเป็นพื้นผิวขรุขระที่มีช่วงแบน และไม่ใช่ likelihood ของผลลัพธ์ใช่/ไม่ใช่ การใช้ log-likelihood ให้ gradient ที่สวย (อนุพันธ์ของ sigmoid ตัดกันหายไป) และได้ชามใบเดียวให้ไต่ลง",
      )},
      { h: L("Non-linear features", "Feature แบบไม่เชิงเส้น") },
      { p: L(
        "Add new columns such as x₁², x₁x₂ or x₁³. The model is still 'linear in θ' (still a weighted sum), but in the original feature space the regression curve bends and the logistic decision boundary can become a circle or a curve. This is **feature engineering**.",
        "เพิ่มคอลัมน์ใหม่ เช่น x₁², x₁x₂ หรือ x₁³ model ยัง 'เป็นเชิงเส้นใน θ' (ยังเป็นผลรวมถ่วงน้ำหนัก) แต่ใน feature space เดิม เส้น regression จะโค้ง และ decision boundary ของ logistic อาจเป็นวงกลมหรือเส้นโค้ง นี่คือ **feature engineering**",
      )},
      { summary: [
        L("MLE: pick θ that makes the observed data most probable. For a coin, θ = heads/tosses.", "MLE: เลือก θ ที่ทำให้ข้อมูลที่เห็นมีโอกาสเกิดมากที่สุด สำหรับเหรียญ θ = จำนวนหัว/จำนวนครั้ง"),
        L("MSE = MLE when errors are Gaussian with mean 0.", "MSE = MLE เมื่อ error เป็น Gaussian ที่มี mean 0"),
        L("Logistic regression: h = σ(θᵀx), trained by maximising log-likelihood; it's a linear classifier.", "logistic regression: h = σ(θᵀx) train โดยทำให้ log-likelihood สูงสุด และเป็น linear classifier"),
      ]},
    ],
  },
  {
    section: PR2,
    title: L("Overfitting and the bias–variance trade-off", "Overfitting และ trade-off ระหว่าง bias–variance"),
    blocks: [
      { p: L(
        "Add enough non-linear features and the curve can pass through every training point, including the outliers. Training error drops to zero but new data is predicted badly: **overfitting**. The opposite, too few parameters to capture the pattern, is **underfitting**. The bias–variance decomposition explains both mathematically.",
        "ถ้าเพิ่ม feature ไม่เชิงเส้นมากพอ เส้นโค้งจะผ่านทุกจุดใน train ได้ รวมถึง outlier ด้วย training error ลดเหลือศูนย์แต่ทำนายข้อมูลใหม่ได้แย่ นี่คือ **overfitting** ส่วนกรณีตรงข้าม คือ parameter น้อยเกินจนจับรูปแบบไม่ได้ เรียกว่า **underfitting** การแยก bias–variance อธิบายทั้งสองแบบด้วยคณิตศาสตร์",
      )},
      { h: L("The parallel-worlds idea", "แนวคิดโลกคู่ขนาน") },
      { p: L(
        "Your training set D is a random sample. In a parallel world you'd have drawn a different D and trained a different model h_D. So ask: averaged over **all possible training sets** and **all possible test points**, what is the expected squared error? Let h̄(x) be the average model over all those worlds, and ȳ(x) the average true y at x.",
        "training set D ของเราเป็นตัวอย่างสุ่ม ในโลกคู่ขนานเราอาจได้ D อีกชุดและ train ได้ model h_D อีกตัว จึงถามว่า ถ้าเฉลี่ยบน **training set ทุกชุดที่เป็นไปได้** และ **จุด test ทุกจุดที่เป็นไปได้** error กำลังสองที่คาดหวังคือเท่าไร ให้ h̄(x) เป็น model เฉลี่ยจากทุกโลก และ ȳ(x) เป็นค่า y จริงเฉลี่ยที่ x",
      )},
      { code: `E[ (h_D(x) − y)² ]  =  E[ (h_D(x) − h̄(x))² ]     Variance
                     +  E[ (h̄(x) − ȳ(x))² ]      Bias²
                     +  E[ (ȳ(x) − y)² ]         Noise

E[ … ] = 'the average over everything random'`, lang: "text" },
      { list: [
        L("**Variance:** how much your model changes when the training data changes. Measures how well it generalises. A wiggly high-degree curve has high variance.", "**Variance:** model เปลี่ยนไปมากแค่ไหนเมื่อข้อมูล train เปลี่ยน วัดความสามารถในการ generalise เส้นโค้งดีกรีสูงที่ส่ายไปมามี variance สูง"),
        L("**Bias:** the model's built-in error. Even with infinite training data you get the average model h̄ and still have this error. A straight line fitted to a curved pattern has high bias.", "**Bias:** error ที่ติดมากับ model แม้มีข้อมูล train ไม่จำกัด ก็ได้ model เฉลี่ย h̄ และยังมี error นี้อยู่ เส้นตรงที่ fit กับรูปแบบโค้งมี bias สูง"),
        L("**Noise:** error inside the data itself (measurement noise, feature-extraction noise). No model can remove it.", "**Noise:** error ที่อยู่ในข้อมูลเอง (noise จากการวัด จากการสกัด feature) ไม่มี model ไหนลบออกได้"),
      ]},
      { code: `Dartboard picture
  low bias,  low variance   darts tightly grouped on the bullseye   (goal)
  low bias,  high variance  darts centred on the bullseye but scattered  → overfitting
  high bias, low variance   darts tightly grouped, but off-centre        → underfitting`, lang: "text" },
      { tip: L(
        "The **trade-off**: lowering bias (more flexible model) usually raises variance, and vice versa. Underfitting = high bias; overfitting = high variance. The sweet spot is where test error is lowest.",
        "**trade-off**: การลด bias (model ยืดหยุ่นขึ้น) มักเพิ่ม variance และกลับกัน underfitting = bias สูง ส่วน overfitting = variance สูง จุดที่ดีที่สุดคือจุดที่ test error ต่ำสุด",
      )},
      { summary: [
        L("Expected error = variance + bias² + noise.", "error ที่คาดหวัง = variance + bias² + noise"),
        L("Overfitting is high variance; underfitting is high bias.", "overfitting คือ variance สูง ส่วน underfitting คือ bias สูง"),
        L("Linear regression is convex: direct and gradient-descent solutions agree when the learning rate is small enough.", "linear regression เป็น convex: คำตอบแบบตรงและแบบ gradient descent ตรงกันเมื่อ learning rate เล็กพอ"),
      ]},
    ],
  },
  {
    section: PR2,
    title: L("Bayes' rule, MLE and MAP", "กฎของ Bayes, MLE และ MAP"),
    blocks: [
      { p: L(
        "To classify x (say, an animal's weight) into class w (cat or dog), it's enough to know either p(x|w), 'what cats' weights look like', or p(w|x), 'how likely a cat is, given this weight'. Bayes' rule converts one into the other.",
        "การจัด x (เช่น น้ำหนักสัตว์) เข้า class w (แมวหรือหมา) แค่รู้ p(x|w) 'น้ำหนักของแมวมีหน้าตาแบบไหน' หรือ p(w|x) 'ถ้าน้ำหนักเท่านี้ มีโอกาสเป็นแมวแค่ไหน' อย่างใดอย่างหนึ่งก็พอ กฎของ Bayes แปลงอันหนึ่งไปเป็นอีกอันได้",
      )},
      { code: `p(w | x) = p(x | w) · p(w) / p(x)

posterior = likelihood × prior / evidence

p(w)      prior       how common the class is before seeing x
p(x | w)  likelihood  how typical x is for that class
p(x)      evidence    same for every class → can be ignored when comparing
p(w | x)  posterior   what we actually want`, lang: "text" },
      { code: `70% of animals are cats, 30% are dogs. An animal weighs 5 kg.
  p(5 kg | cat) = 0.2,   p(5 kg | dog) = 0.5

  cat: 0.2 × 0.7 = 0.14
  dog: 0.5 × 0.3 = 0.15     → dog wins, just
  posteriors: 0.14/0.29 = 48% cat,  0.15/0.29 = 52% dog`, lang: "text" },
      { h: L("Estimating p(x|w): histograms vs parametric", "การประมาณ p(x|w): histogram กับ parametric") },
      { list: [
        L("**Non-parametric:** make a histogram of the training data for each class. Simple, but a bin with no data gives probability 0.", "**Non-parametric:** ทำ histogram ของข้อมูล train แยกตาม class ง่าย แต่ช่องที่ไม่มีข้อมูลจะได้ความน่าจะเป็นเป็น 0"),
        L("**Parametric:** assume a shape (for example a Gaussian) with parameters θ = (μ, σ²) and estimate θ. Fewer numbers to learn, but the shape might not fit the data.", "**Parametric:** สมมติรูปร่าง (เช่น Gaussian) ที่มี parameter θ = (μ, σ²) แล้วประมาณ θ ต้องเรียนตัวเลขน้อยกว่า แต่รูปร่างอาจไม่ตรงกับข้อมูล"),
      ]},
      { h: L("MLE of a Gaussian", "MLE ของ Gaussian") },
      { code: `Observed x₁ … x_N, assume they come from N(μ, σ²).
Maximise the log-likelihood → set derivatives to 0 →

  μ̂  = (1/N) Σ xᵢ              the sample mean
  σ̂² = (1/N) Σ (xᵢ − μ̂)²       the average squared distance from the mean

Data 2, 4, 6:  μ̂ = 4,   σ̂² = (4 + 0 + 4)/3 = 2.67`, lang: "text" },
      { h: L("Frequentist vs Bayesian", "Frequentist กับ Bayesian") },
      { list: [
        L("**Frequentist:** probability is a long-run frequency. The parameter is a fixed unknown constant; the data is random. → MLE.", "**Frequentist:** ความน่าจะเป็นคือความถี่ในระยะยาว parameter เป็นค่าคงที่ที่ไม่รู้ ส่วนข้อมูลเป็นสิ่งสุ่ม → MLE"),
        L("**Bayesian:** probability is a degree of uncertainty. The data is fixed; the parameter has its own distribution, and prior knowledge can change the answer. → MAP.", "**Bayesian:** ความน่าจะเป็นคือระดับความไม่แน่นอน ข้อมูลตายตัว ส่วน parameter มี distribution ของตัวเอง และความรู้ล่วงหน้าเปลี่ยนคำตอบได้ → MAP"),
      ]},
      { h: L("MAP: maximum a posteriori", "MAP: maximum a posteriori") },
      { code: `MLE:  θ̂ = argmax_θ  p(x | θ)                   likelihood only
MAP:  θ̂ = argmax_θ  p(θ | x)
         = argmax_θ  p(x | θ) · p(θ)            (Bayes; p(x) ignored)
                       └ likelihood ┘ └ prior on θ ┘`, lang: "text" },
      { p: L(
        "Example: estimate the mean height μ of a group, with known spread σ² = 100. Before seeing data you believe μ is around μ₀ = 170 cm, with prior variance σ₀² = 25. The MAP estimate is a **weighted average** of what the data says and what you believed.",
        "ตัวอย่าง: ประมาณส่วนสูงเฉลี่ย μ ของกลุ่มหนึ่ง โดยรู้ค่าการกระจาย σ² = 100 ก่อนเห็นข้อมูลเราเชื่อว่า μ อยู่ราว μ₀ = 170 ซม. ด้วย prior variance σ₀² = 25 ค่าประมาณ MAP คือ **ค่าเฉลี่ยถ่วงน้ำหนัก** ระหว่างสิ่งที่ข้อมูลบอกกับสิ่งที่เราเชื่อ",
      )},
      { code: `μ_MAP = ( N σ₀² · x̄  +  σ² · μ₀ ) / ( N σ₀² + σ² )

N = 4 people, sample mean x̄ = 180:
  ( 4·25·180 + 100·170 ) / ( 4·25 + 100 ) = 35000 / 200 = 175     (half-way)
N = 100 people, x̄ = 180:
  ( 100·25·180 + 100·170 ) / ( 2500 + 100 ) ≈ 179.6               (data wins)`, lang: "text" },
      { list: [
        L("With an **uninformative** (flat) prior, MAP = MLE.", "ถ้าใช้ prior แบบ **ไม่ให้ข้อมูล** (แบน) MAP = MLE"),
        L("With infinite data, MAP converges to MLE.", "เมื่อข้อมูลไม่จำกัด MAP ลู่เข้าสู่ MLE"),
        L("MAP helps when data is scarce, helps prevent overfitting, and enables **MAP adaptation**: learn MLE on a big dataset, use it as the prior, then estimate MAP on your small dataset.", "MAP ช่วยเมื่อข้อมูลน้อย ช่วยป้องกัน overfitting และทำ **MAP adaptation** ได้ คือเรียน MLE จากข้อมูลชุดใหญ่ ใช้เป็น prior แล้วประมาณ MAP บนข้อมูลชุดเล็กของเรา"),
        L("MAP is usually harder to compute than MLE.", "MAP มักคำนวณยากกว่า MLE"),
      ]},
      { summary: [
        L("Bayes: posterior ∝ likelihood × prior.", "Bayes: posterior ∝ likelihood × prior"),
        L("MLE maximises p(data | θ); MAP maximises p(data | θ)·p(θ).", "MLE ทำให้ p(data | θ) สูงสุด ส่วน MAP ทำให้ p(data | θ)·p(θ) สูงสุด"),
        L("MAP is a tug-of-war between the prior and the data; more data → closer to MLE.", "MAP คือการชักเย่อระหว่าง prior กับข้อมูล ยิ่งข้อมูลมากยิ่งใกล้ MLE"),
      ]},
    ],
  },
  {
    section: PR2,
    title: L("The Bayes decision rule and Naive Bayes", "Bayes decision rule และ Naive Bayes"),
    blocks: [
      { h: L("Likelihood ratio test (LRT)", "Likelihood ratio test (LRT)") },
      { code: `Choose class w₁ if  P(w₁ | x) > P(w₂ | x)
                ⇔  p(x | w₁) P(w₁) > p(x | w₂) P(w₂)
                ⇔  p(x | w₁) / p(x | w₂)  >  P(w₂) / P(w₁)
                   └── likelihood ratio ─┘     └ ratio of priors ┘

Cat/dog example: likelihood ratio = 0.2/0.5 = 0.4
                 prior ratio      = 0.3/0.7 = 0.43   → 0.4 < 0.43 → dog`, lang: "text" },
      { list: [
        L("This is also called the **MAP decision rule**, and the classifier is the **Bayes classifier**. It gives the lowest possible classification error when every error is equally bad.", "เรียกอีกชื่อว่า **MAP decision rule** และ classifier นี้คือ **Bayes classifier** ให้ error ต่ำที่สุดที่เป็นไปได้เมื่อความผิดทุกแบบแย่เท่ากัน"),
        L("If the priors are equal, the right side is 1: just compare likelihoods. That's the **maximum likelihood criterion**.", "ถ้า prior เท่ากัน ด้านขวาเป็น 1 แค่เทียบ likelihood นี่คือ **maximum likelihood criterion**"),
      ]},
      { h: L("When errors cost different amounts: Bayes risk", "เมื่อความผิดแต่ละแบบเสียหายไม่เท่ากัน: Bayes risk") },
      { code: `L_{i|j} = the loss of deciding class i when the truth is class j

Choose w₁ if  p(x | w₁) / p(x | w₂)  >  P(w₂)(L_{1|2} − L_{2|2})  /  P(w₁)(L_{2|1} − L_{1|1})

Zero-one loss (all errors equal):  L_{1|2} = L_{2|1} = 1,  L_{1|1} = L_{2|2} = 0
  → the right side becomes P(w₂)/P(w₁), the plain LRT.

Cat/dog with costs: calling a cat a dog costs 5, calling a dog a cat costs 1
  threshold = 0.3 · 1 / (0.7 · 5) = 0.086
  likelihood ratio 0.4 > 0.086 → now we say CAT`, lang: "text" },
      { tip: L(
        "In words: raising the cost of a mistake lowers the bar for the answer that avoids it. Cancer screening works this way: missing cancer is so costly that a weak hint is enough to say 'check further'.",
        "พูดง่ายๆ: ยิ่งความผิดแบบไหนแพง ก็ยิ่งลดเกณฑ์ของคำตอบที่เลี่ยงความผิดนั้น การคัดกรองมะเร็งทำงานแบบนี้ การพลาดมะเร็งแพงมาก แค่มีสัญญาณอ่อนๆ ก็พอจะบอกว่า 'ตรวจเพิ่ม'",
      )},
      { h: L("Counting probabilities from a table", "นับความน่าจะเป็นจากตาราง") },
      { code: `X = morning wind {Calm, Windy},  Y = afternoon PM2.5 {Low, Med, High}

day  1 2 3 4 5 6 7 8
X    W C W W C W C W
Y    M M M H L L H L

count(X, Y)   L  M  H   total
  C           1  1  1     3
  W           2  2  1     5

Joint        P(X, Y) = count(X, Y) / 8          P(W, L) = 2/8
Conditional  P(Y | X) = count(X, Y) / count(X)  P(L | W) = 2/5
These counting fractions ARE the maximum likelihood estimates.`, lang: "text" },
      { h: L("The curse of dimensionality for probability tables", "Curse of dimensionality ของตารางความน่าจะเป็น") },
      { p: L(
        "Add Z = evening PM2.5 and predict it from X and Y. Now P(X, Y | Z) needs a count for every combination: 2 × 3 × 3 = 18 cells from 8 days. Most cells are 0 or 1, and the estimates are useless. With m features the table explodes exponentially.",
        "เพิ่ม Z = PM2.5 ตอนเย็น แล้วทำนายจาก X และ Y ตอนนี้ P(X, Y | Z) ต้องนับทุกการผสม 2 × 3 × 3 = 18 ช่องจากข้อมูล 8 วัน ช่องส่วนใหญ่เป็น 0 หรือ 1 ค่าประมาณจึงใช้ไม่ได้ ถ้ามี m feature ตารางจะโตแบบ exponential",
      )},
      { h: L("Naive Bayes: assume features are independent given the class", "Naive Bayes: สมมติว่า feature อิสระต่อกันเมื่อรู้ class") },
      { code: `P(x | wᵢ) P(wᵢ) = P(wᵢ) · Π_j P(x_j | wᵢ)

'Once you know the class, knowing one feature tells you nothing more about another.'
Instead of one huge table, keep one small table per feature.`, lang: "text" },
      { code: `day  1 2 3 4 5 6 7 8
X    W C W W C W C W
Y    L M H M M M L H
Z    M M M H L L H L

Predict Z for a day with X = W and Y = M.
P(Z):        L 3/8   M 3/8   H 2/8
P(Y=M | Z):  L 2/3   M 1/3   H 1/2
P(X=W | Z):  L 2/3   M 2/3   H 1/2

score(L) = 3/8 · 2/3 · 2/3 = 0.167   ← highest → predict LOW
score(M) = 3/8 · 1/3 · 2/3 = 0.083
score(H) = 2/8 · 1/2 · 1/2 = 0.063`, lang: "text" },
      { h: L("Zero probabilities", "ความน่าจะเป็นเป็นศูนย์") },
      { p: L(
        "In the table above, Y = L never appears with Z = L, so P(Y=L | Z=L) = 0. One zero wipes out the whole product, however strong the other features are. Fixes:",
        "ในตารางข้างบน Y = L ไม่เคยเกิดพร้อม Z = L เลย P(Y=L | Z=L) จึงเป็น 0 ศูนย์ตัวเดียวทำให้ผลคูณทั้งหมดเป็นศูนย์ ไม่ว่า feature อื่นจะชี้ชัดแค่ไหน วิธีแก้:",
      )},
      { list: [
        L("**Flooring:** use a tiny value instead of 0.", "**Flooring:** ใช้ค่าเล็กมากๆ แทน 0"),
        L("**Smoothing:** borrow counts from other observations, for example add 1 to every count (Laplace smoothing).", "**Smoothing:** ยืมจำนวนนับจากข้อมูลอื่น เช่น บวก 1 ให้ทุกช่อง (Laplace smoothing)"),
        L("**Priors:** use MAP adaptation.", "**Priors:** ใช้ MAP adaptation"),
      ]},
      { list: [
        L("Naive Bayes doesn't say which distribution P(x_j | w) is: use histograms (non-parametric) or Gaussians (parametric) per feature.", "Naive Bayes ไม่ได้บอกว่า P(x_j | w) เป็น distribution แบบไหน จะใช้ histogram (non-parametric) หรือ Gaussian (parametric) ต่อ feature ก็ได้"),
        L("It handles missing data easily (just skip that feature's factor), is fast, and is surprisingly good in practice, especially for text.", "จัดการข้อมูลที่หายไปได้ง่าย (แค่ข้ามตัวคูณของ feature นั้น) เร็ว และใช้ได้ดีเกินคาด โดยเฉพาะกับข้อความ"),
        L("In code, add logs instead of multiplying many small probabilities, or the product underflows to 0.", "ในโค้ดให้บวก log แทนการคูณความน่าจะเป็นเล็กๆ จำนวนมาก ไม่อย่างนั้นผลคูณจะ underflow เป็น 0"),
      ]},
      { summary: [
        L("LRT: compare p(x|w₁)/p(x|w₂) with P(w₂)/P(w₁); add losses for Bayes risk.", "LRT: เทียบ p(x|w₁)/p(x|w₂) กับ P(w₂)/P(w₁) และใส่ loss เพื่อทำ Bayes risk"),
        L("Counting fractions are the MLE of discrete probabilities.", "สัดส่วนจากการนับคือ MLE ของความน่าจะเป็นแบบไม่ต่อเนื่อง"),
        L("Naive Bayes: P(w)·Π P(x_j|w); beware zero counts.", "Naive Bayes: P(w)·Π P(x_j|w) ระวังจำนวนนับที่เป็นศูนย์"),
      ]},
    ],
  },
];
