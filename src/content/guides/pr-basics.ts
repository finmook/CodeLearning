import { L, type Lesson } from "../types";

export const PR1 = L("Foundations: metrics, kNN, k-means, regression", "พื้นฐาน: metric, kNN, k-means, regression");

/** Section 1 of Pattern Recognition: L01 intro, metrics, clustering, linear regression. */
export const basicsLessons: Lesson[] = [
  {
    section: PR1,
    title: L("What pattern recognition is", "Pattern recognition คืออะไร"),
    blocks: [
      { p: L(
        "**Pattern recognition** is the part of machine learning that finds patterns and regularities in data. The lecture's position is that ML, pattern recognition, data mining and KDD all ask the same question, 'how do we learn from data?', and use nearly the same tools. This course goes **beyond the black box**: you learn why each model works and implement it from scratch, instead of only calling a library.",
        "**Pattern recognition** คือส่วนหนึ่งของ machine learning ที่หารูปแบบและความสม่ำเสมอในข้อมูล ในมุมของบรรยาย ML, pattern recognition, data mining และ KDD ถามคำถามเดียวกันคือ 'เราเรียนรู้จากข้อมูลได้อย่างไร' และใช้เครื่องมือแทบเหมือนกัน วิชานี้พาไป **มากกว่า black box** คือเข้าใจว่าทำไมแต่ละ model ทำงานได้ และเขียนเองตั้งแต่ศูนย์ ไม่ใช่แค่เรียก library",
      )},
      { h: L("Before ML: writing the rules by hand", "ก่อนมี ML: เขียนกฎเอง") },
      { p: L(
        "A 7-segment display has 7 lights A–G that are on (1) or off (0). The input is x = (A, B, C, D, E, F, G); the output y is a digit 0–9 or 'not a number'. Without ML, you write the function F yourself: 'IF all lights except G are on THEN 0; IF only B and C are on THEN 1; …'. That works for 7 lights, but nobody can write rules for a 28×28 photo of a handwritten digit. **Machine learning finds F automatically from examples.**",
        "จอ 7-segment มีไฟ 7 ดวง A–G ที่เปิด (1) หรือปิด (0) input คือ x = (A, B, C, D, E, F, G) และ output y คือตัวเลข 0–9 หรือ 'ไม่ใช่ตัวเลข' ถ้าไม่ใช้ ML เราต้องเขียนฟังก์ชัน F เอง เช่น 'ถ้าไฟทุกดวงยกเว้น G ติด ให้ตอบ 0 ถ้าติดแค่ B กับ C ให้ตอบ 1 …' วิธีนี้ใช้ได้กับไฟ 7 ดวง แต่ไม่มีใครเขียนกฎให้รูปลายมือขนาด 28×28 ได้ **machine learning หา F ให้อัตโนมัติจากตัวอย่าง**",
      )},
      { h: L("Three ingredients: input, output, task", "สามส่วนประกอบ: input, output, task") },
      { code: `Handwritten digits
  input  x = a 28 × 28 image  (784 numbers)
  output y = a digit 0–9
  task   find F so that F(x) ≈ y

'≈' means 'approximately equal': we accept a few mistakes.`, lang: "text" },
      { h: L("Types of machine learning", "ประเภทของ machine learning") },
      { list: [
        L("**Supervised learning:** learn F from pairs (x, y). The training set is {(x₁,y₁), (x₂,y₂), …, (xₙ,yₙ)}. Someone usually labels the y's by hand, which is expensive.", "**Supervised learning:** เรียน F จากคู่ (x, y) training set คือ {(x₁,y₁), (x₂,y₂), …, (xₙ,yₙ)} ส่วนใหญ่ต้องมีคนติด label y ด้วยมือ ซึ่งแพง"),
        L("**Unsupervised learning:** only x, no y. Discover hidden structure such as customer groups.", "**Unsupervised learning:** มีแค่ x ไม่มี y ค้นหาโครงสร้างที่ซ่อนอยู่ เช่น กลุ่มลูกค้า"),
        L("**Reinforcement learning:** an agent acts in an environment and learns from rewards.", "**Reinforcement learning:** agent ลงมือทำใน environment แล้วเรียนรู้จาก reward"),
      ]},
      { h: L("The math: what 'learning' and 'error' mean", "คณิต: 'การเรียนรู้' และ 'error' หมายถึงอะไร") },
      { code: `Training set  D = {(x₁, y₁), (x₂, y₂), …, (xₙ, yₙ)}
Goal          find F such that F(xᵢ) ≈ yᵢ, and keep it true for NEW x

Error rate = (1/n) Σᵢ [ F(xᵢ) ≠ yᵢ ]
  [ … ] is an 'indicator': 1 if the statement is true, 0 if false
  so the sum just COUNTS the mistakes, and 1/n turns the count into a fraction

Example: 50 test digits, F gets 2 wrong
  error rate = 2/50 = 0.04 = 4%,   accuracy = 1 − 0.04 = 96%

'Training' = searching for the F (usually: the numbers inside F) that makes
an error measure as small as possible. Every model in this course is that idea
with a different F and a different error measure.`, lang: "text" },
      { tip: L(
        "How to read the subscripts: in (x₁, y₁) the small 1 just means 'example number 1'. xₙ is 'the n-th example'. Subscripts are labels, not maths.",
        "วิธีอ่านตัวห้อย: ใน (x₁, y₁) เลข 1 ตัวเล็กแปลว่า 'ตัวอย่างที่ 1' เท่านั้น xₙ คือ 'ตัวอย่างที่ n' ตัวห้อยคือป้ายชื่อ ไม่ใช่การคำนวณ",
      )},
      { h: L("The usual workflow", "ขั้นตอนการทำงานทั่วไป") },
      { code: `1. Feature extraction   real world → numbers x     (e.g. a cucumber photo → length, colour, bend)
2. Modeling / training  training set → model h      (find the best function)
3. Evaluation           metrics: define what 'best' means
                        testing: run h on inputs it has never seen

Training phase:  (x, y) pairs ──► learning algorithm ──► model h
Testing phase:   new x ──► h ──► predicted y`, lang: "text" },
      { list: [
        L("**Feature:** a measurable property that helps tell classes apart. A good feature vector separates samples of different classes.", "**Feature:** คุณสมบัติที่วัดได้และช่วยแยก class ได้ feature vector ที่ดีแยกตัวอย่างต่าง class ออกจากกันได้"),
        L("**Garbage in, garbage out:** a model is only as smart as its data. Clean the data, but a good model should still tolerate some dirt.", "**Garbage in, garbage out:** model ฉลาดได้แค่เท่าข้อมูล ควรทำความสะอาดข้อมูล แต่ model ที่ดีควรทนข้อมูลสกปรกได้บ้าง"),
        L("Feature extraction is 'the hardest part of data science and the last part to be replaced by machines'. It depends on the domain, so the course spends less time on it, but it can matter more than the model.", "การสกัด feature คือ 'ส่วนที่ยากที่สุดของ data science และเป็นส่วนสุดท้ายที่เครื่องจะมาแทนได้' มันขึ้นกับโดเมน วิชานี้จึงพูดถึงไม่มาก แต่อาจสำคัญกว่าตัว model"),
      ]},
      { warn: L(
        "The 'danger zone' (driving analogy): using ML without understanding it is like driving without knowing where you're going, or putting the wrong fuel in the car. You may arrive, but not effectively. The goal is to beat AutoML by understanding what's inside.",
        "'Danger zone' (เปรียบกับการขับรถ): ใช้ ML โดยไม่เข้าใจเหมือนขับรถโดยไม่รู้ว่าจะไปไหน หรือเติมน้ำมันผิดชนิด อาจไปถึงได้ แต่ไม่มีประสิทธิภาพ เป้าหมายคือเก่งกว่า AutoML เพราะเข้าใจข้างใน",
      )},
      { summary: [
        L("ML = find a function F with F(x) ≈ y from data, instead of writing rules by hand.", "ML = หาฟังก์ชัน F ที่ F(x) ≈ y จากข้อมูล แทนการเขียนกฎเอง"),
        L("Supervised has (x, y); unsupervised has only x; reinforcement learns from rewards.", "supervised มี (x, y) unsupervised มีแค่ x และ reinforcement เรียนจาก reward"),
        L("Workflow: features → train → evaluate with metrics on unseen test data.", "ขั้นตอน: feature → train → ประเมินด้วย metric บน test data ที่ไม่เคยเห็น"),
      ]},
    ],
  },
  {
    section: PR1,
    title: L("Math survival kit: how to read the symbols", "ชุดเอาตัวรอดทางคณิต: อ่านสัญลักษณ์ให้ออก"),
    blocks: [
      { p: L(
        "This course is formula-heavy, but most formulas are built from a dozen symbols. Learn to read them once and every later lesson becomes a sentence instead of a wall of Greek. Each formula in this track also comes with a 'say it in words' line and a small example with real numbers.",
        "วิชานี้มีสูตรเยอะ แต่สูตรส่วนใหญ่สร้างจากสัญลักษณ์ราวสิบกว่าตัว อ่านให้ออกครั้งเดียวแล้วบทต่อๆ ไปจะกลายเป็นประโยคแทนที่จะเป็นกำแพงอักษรกรีก ทุกสูตรใน track นี้มีบรรทัด 'อ่านเป็นคำพูด' และตัวอย่างเล็กๆ ที่ใช้ตัวเลขจริง",
      )},
      { h: L("Symbols you will see every week", "สัญลักษณ์ที่จะเจอทุกสัปดาห์") },
      { code: `Σ  (sigma)     'add up'.        Σᵢ xᵢ  for x = 2, 3, 5   →  2 + 3 + 5 = 10
Π  (pi)        'multiply all'.  Πᵢ xᵢ  for x = 2, 3, 5   →  2 × 3 × 5 = 30
θ  (theta)     the model's adjustable numbers (parameters / weights)
μ  (mu)        a mean (average)
σ  (sigma)     standard deviation; σ² is the variance (spread)
λ  (lambda)    an eigenvalue, or a 'how much to penalise' knob
x̄              'x bar' = the average of x
ŷ              'y hat' = a prediction (the hat means 'estimated')
|              'given'.  P(rain | clouds) = chance of rain given that it's cloudy
∝              'proportional to': equal up to a constant multiplier
≈              approximately equal
argmax f(θ)    'the θ that makes f biggest' (the winner, not the score)
argmin f(θ)    'the θ that makes f smallest'`, lang: "text" },
      { h: L("Vectors and matrices", "Vector และ matrix") },
      { p: L(
        "A **vector** is a list of numbers, such as one data point's features: x = (age, height, weight). Bold or arrowed letters are vectors; plain letters are single numbers. A **matrix** is a table of numbers, such as a whole dataset (one row per example). The little ᵀ (**transpose**) flips rows and columns.",
        "**Vector** คือรายการตัวเลข เช่น feature ของข้อมูลหนึ่งจุด x = (อายุ, ส่วนสูง, น้ำหนัก) ตัวอักษรหนาหรือมีลูกศรคือ vector ตัวธรรมดาคือตัวเลขเดี่ยว **Matrix** คือตารางตัวเลข เช่น ข้อมูลทั้งชุด (หนึ่งแถวต่อหนึ่งตัวอย่าง) ส่วน ᵀ ตัวเล็ก (**transpose**) คือการพลิกแถวเป็นคอลัมน์",
      )},
      { code: `Dot product  wᵀx  =  multiply matching entries, then add
  w = (2, 1, 3),  x = (4, 0, 1)
  wᵀx = 2·4 + 1·0 + 3·1 = 11

Length (norm)  ‖x‖ = √(x₁² + x₂² + …)
  x = (3, 4)  →  ‖x‖ = √(9 + 16) = 5

Unit vector: length 1.  Divide by the length:  (3, 4)/5 = (0.6, 0.8)`, lang: "text" },
      { tip: L(
        "Why the dot product matters: almost every model in this course starts with 'weights · features', a weighted sum. wᵀx = 11 above means 'feature 1 counts double, feature 3 counts triple, add them up'.",
        "ทำไม dot product สำคัญ: แทบทุก model ในวิชานี้เริ่มจาก 'weight · feature' คือผลรวมแบบถ่วงน้ำหนัก wᵀx = 11 ข้างบนแปลว่า 'feature 1 นับสองเท่า feature 3 นับสามเท่า แล้วรวมกัน'",
      )},
      { h: L("Derivatives: the slope", "อนุพันธ์: ความชัน") },
      { p: L(
        "dy/dx (read 'dee-y dee-x') is the **slope**: how much y changes when x moves a tiny bit. Positive slope means y goes up as x goes up. At the bottom of a valley the slope is 0, which is why 'set the derivative to 0' finds a minimum. ∂ (a curly d, 'partial') is the same idea when there are many variables: change one, hold the rest still. The **gradient** ∇ is the list of all the partial derivatives; it points uphill.",
        "dy/dx (อ่านว่า 'ดี-วาย ดี-เอ็กซ์') คือ **ความชัน** ว่า y เปลี่ยนเท่าไรเมื่อ x ขยับนิดเดียว ความชันบวกแปลว่า y เพิ่มเมื่อ x เพิ่ม ที่ก้นหุบเขาความชันเป็น 0 นี่คือเหตุผลที่ 'ตั้งอนุพันธ์เท่ากับ 0' จะเจอจุดต่ำสุด ∂ (ตัว d แบบโค้ง อ่านว่า 'partial') คือแนวคิดเดียวกันเมื่อมีหลายตัวแปร คือขยับทีละตัวแล้วตรึงตัวอื่นไว้ ส่วน **gradient** ∇ คือรายการ partial derivative ทั้งหมด และชี้ไปทางขึ้นเขา",
      )},
      { code: `y = (x − 3)²          a bowl with its bottom at x = 3
dy/dx = 2(x − 3)      the slope
  at x = 5: slope = 4   (uphill to the right → go left)
  at x = 3: slope = 0   (the bottom)
  at x = 1: slope = −4  (uphill to the left → go right)`, lang: "text" },
      { h: L("Logs and exponentials", "Log และ exponential") },
      { list: [
        L("**e** ≈ 2.718. exp(z) = eᶻ is always positive. It grows very fast for big z and goes to 0 for very negative z.", "**e** ≈ 2.718 exp(z) = eᶻ เป็นบวกเสมอ โตเร็วมากเมื่อ z ใหญ่ และเข้าใกล้ 0 เมื่อ z ติดลบมาก"),
        L("**log** undoes exp: log(eᶻ) = z. In ML, log means natural log (ln) unless stated.", "**log** คือการย้อน exp: log(eᶻ) = z ใน ML คำว่า log หมายถึง natural log (ln) ถ้าไม่ได้บอกเป็นอย่างอื่น"),
        L("The key rule: **log(a × b) = log a + log b**. It turns a long product of probabilities (Π) into a sum (Σ), which is easier to differentiate and doesn't underflow to 0 on a computer.", "กฎสำคัญ: **log(a × b) = log a + log b** มันเปลี่ยนผลคูณความน่าจะเป็นยาวๆ (Π) ให้เป็นผลบวก (Σ) ซึ่ง diff ง่ายกว่า และไม่ปัดเป็น 0 ในคอมพิวเตอร์"),
        L("log is always increasing, so the θ that maximises f also maximises log f. That's why we can 'take the log' before optimising.", "log เพิ่มขึ้นเสมอ ดังนั้น θ ที่ทำให้ f มากที่สุดก็ทำให้ log f มากที่สุดด้วย นี่คือเหตุผลที่เรา 'ใส่ log' ก่อน optimise ได้"),
      ]},
      { h: L("Probability in one minute", "ความน่าจะเป็นในหนึ่งนาที") },
      { code: `P(A)        chance of A, between 0 and 1
P(A, B)     chance of A AND B together (joint)
P(A | B)    chance of A once you know B happened (conditional)
            P(A | B) = P(A, B) / P(B)
E[X]        expected value = the long-run average of X
N(μ, σ²)    a normal (Gaussian, bell-shaped) distribution
            with centre μ and spread σ²
iid         'independent and identically distributed':
            each example drawn separately from the same source`, lang: "text" },
      { summary: [
        L("Σ adds, Π multiplies, | means 'given', argmax returns the winner.", "Σ คือบวก Π คือคูณ | แปลว่า 'เมื่อรู้ว่า' และ argmax คืนตัวที่ชนะ"),
        L("wᵀx is a weighted sum: multiply matching entries and add.", "wᵀx คือผลรวมถ่วงน้ำหนัก: คูณตัวที่ตรงกันแล้วบวก"),
        L("A derivative is a slope; slope 0 marks a minimum or maximum.", "อนุพันธ์คือความชัน ความชันเป็น 0 คือจุดต่ำสุดหรือสูงสุด"),
        L("log turns products into sums and keeps the same winner.", "log เปลี่ยนผลคูณเป็นผลบวก และยังได้ตัวชนะเดิม"),
      ]},
    ],
  },
  {
    section: PR1,
    title: L("Measuring a model: metrics", "วัดผล model: metric"),
    blocks: [
      { p: L(
        "To compare model h₁ with h₂ you need a number that says which is better. That number is a **metric**. Pick the metric closest to your real goal, but keep an eye on the others: they often point to possible improvements. Some tasks have no single right answer (is 'Where to?' a worse translation than 'Where are you going?'), which makes metrics tricky.",
        "การจะเทียบ model h₁ กับ h₂ ต้องมีตัวเลขที่บอกว่าตัวไหนดีกว่า ตัวเลขนั้นคือ **metric** ให้เลือก metric ที่ใกล้เป้าหมายจริงที่สุด แต่ก็ดูตัวอื่นด้วย เพราะมักชี้ให้เห็นสิ่งที่ปรับปรุงได้ บางงานไม่มีคำตอบเดียวที่ถูก (คำแปล 'Where to?' แย่กว่า 'Where are you going?' หรือเปล่า) ทำให้การออกแบบ metric ยาก",
      )},
      { h: L("Detection: the four outcomes", "งาน detection: ผลลัพธ์สี่แบบ") },
      { p: L(
        "A detector answers yes/no: smoke or no smoke, hotdog or not hotdog. Comparing the detector's answer with the truth gives four cases.",
        "detector ตอบใช่/ไม่ใช่ เช่น มีควันหรือไม่ เป็นฮอตด็อกหรือไม่ เมื่อเทียบคำตอบของ detector กับความจริงจะได้สี่กรณี",
      )},
      { code: `                      detector says YES          detector says NO
truth is YES          True Positive (TP)         False Negative (FN) = miss, Type II error
truth is NO           False Alarm (FP)           True Negative (TN)
                      Type I error

TP + FN = number of real yes          FP + TN = number of real no`, lang: "text" },
      { code: `True positive rate  (recall, sensitivity) = TP / (TP + FN)   'of the real yeses, how many did I catch?'
False alarm rate    (false positive rate) = FP / (FP + TN)   'of the real nos, how many did I wrongly flag?'
Miss rate           (false negative rate) = FN / (TP + FN)   = 1 − recall
Specificity         (true negative rate)  = TN / (FP + TN)
Precision                                 = TP / (TP + FP)   'when I say yes, how often am I right?'
Accuracy                                  = (TP + TN) / everything
F1 score = 2 · precision · recall / (precision + recall)`, lang: "text" },
      { tip: L(
        "Recall and precision differ only in the bottom of the fraction. Recall divides by what was **really** yes; precision divides by what I **said** was yes. A search engine with 50% recall found half of the good hotels; 50% precision means half of what it showed you was relevant.",
        "recall กับ precision ต่างกันแค่ตัวส่วน recall หารด้วยจำนวนที่ **เป็น** yes จริง ส่วน precision หารด้วยจำนวนที่ **ฉันบอกว่า** yes search engine ที่มี recall 50% หาโรงแรมที่ดีเจอครึ่งหนึ่ง ส่วน precision 50% แปลว่าครึ่งหนึ่งของที่แสดงให้ดูตรงกับที่ต้องการ",
      )},
      { h: L("Worked example: the 'always no rain' trap", "ตัวอย่าง: กับดัก 'ฝนไม่ตกตลอด'") },
      { code: `31 days, it rained on 1 of them. Model A always says 'no rain'.

                    said rain   said no rain
actually rain           0            1
actually no rain        0           30

accuracy = (0 + 30) / 31 = 97%     looks great
recall   = 0 / (0 + 1)   = 0%      never catches rain`, lang: "text" },
      { warn: L(
        "With imbalanced data, accuracy lies. A good model must beat 'stupid baselines' such as always predicting the majority class. Look at recall/precision (or F1) instead.",
        "เมื่อข้อมูลไม่สมดุล accuracy หลอกเราได้ model ที่ดีต้องชนะ 'baseline โง่ๆ' เช่น ทายแต่ class ส่วนใหญ่ตลอด ให้ดู recall/precision (หรือ F1) แทน",
      )},
      { h: L("When to want which", "เมื่อไรต้องการตัวไหน") },
      { list: [
        L("**High recall** (don't miss anything): first-round cancer screening, ATK COVID tests, flagging possibly suicidal posts. A false alarm is cheap; a miss is terrible.", "**recall สูง** (ห้ามพลาด): คัดกรองมะเร็งรอบแรก, ตรวจ ATK, ตรวจโพสต์ที่อาจเสี่ยงฆ่าตัวตาย การแจ้งผิดถูกแต่การพลาดแย่มาก"),
        L("**High precision** (when you say yes, be right): face recognition to unlock a phone, PCR confirmation. Letting a stranger in is the costly error.", "**precision สูง** (บอกว่าใช่ต้องใช่จริง): ปลดล็อกโทรศัพท์ด้วยใบหน้า, ยืนยันด้วย PCR การปล่อยคนแปลกหน้าเข้าคือความผิดพลาดที่แพง"),
        L("There is usually a **trade-off**: catching more yeses (recall up) usually means more false alarms (precision down). The ROC lesson shows how to choose.", "ปกติมี **trade-off**: จับ yes ได้มากขึ้น (recall ขึ้น) มักทำให้แจ้งผิดมากขึ้น (precision ลง) บท ROC จะสอนวิธีเลือก"),
      ]},
      { h: L("F1: why a harmonic mean", "F1: ทำไมใช้ harmonic mean") },
      { code: `precision = 0.9, recall = 0.1
  plain average = (0.9 + 0.1)/2       = 0.50   (looks okay)
  F1 = 2·0.9·0.1 / (0.9 + 0.1)        = 0.18   (honest: the model is bad at recall)`, lang: "text" },
      { p: L(
        "The harmonic mean is dragged down by the smaller number, so you can't hide a terrible recall behind a great precision. Note that precision and recall ignore true negatives completely.",
        "harmonic mean ถูกดึงลงด้วยค่าที่น้อยกว่า จึงซ่อน recall ที่แย่ไว้หลัง precision ที่ดีไม่ได้ สังเกตว่า precision และ recall ไม่สนใจ true negative เลย",
      )},
      { list: [
        L("**Training error vs testing error:** measure on a separate **test set** the model never saw. Low training error alone proves nothing.", "**training error กับ testing error:** ต้องวัดบน **test set** แยกที่ model ไม่เคยเห็น training error ต่ำอย่างเดียวพิสูจน์อะไรไม่ได้"),
        L("Other things to compare: training time, testing time, memory, how well it parallelises, latency.", "สิ่งอื่นที่ควรเทียบ: เวลา train, เวลา test, หน่วยความจำ, ทำงานขนานได้ดีแค่ไหน, latency"),
      ]},
      { summary: [
        L("Recall = TP/(TP+FN), precision = TP/(TP+FP), false alarm rate = FP/(FP+TN).", "recall = TP/(TP+FN), precision = TP/(TP+FP), false alarm rate = FP/(FP+TN)"),
        L("Accuracy misleads on imbalanced data; always beat the majority-class baseline.", "accuracy หลอกได้เมื่อข้อมูลไม่สมดุล ต้องชนะ baseline ที่ทาย class ส่วนใหญ่"),
        L("F1 is the harmonic mean of precision and recall.", "F1 คือ harmonic mean ของ precision และ recall"),
      ]},
    ],
  },
  {
    section: PR1,
    title: L("kNN and k-means clustering", "kNN และ k-means clustering"),
    blocks: [
      { p: L(
        "Imagine customers plotted by two features, **brand loyalty** and **price sensitivity**. Finding groups with no labels is **clustering** (unsupervised). If someone already labelled the groups, assigning a new customer to one is **classification** (supervised), which is easier. Both need one thing first: a way to say how close two points are.",
        "ลองนึกถึงลูกค้าที่ plot ด้วย feature สองตัวคือ **ความภักดีต่อแบรนด์** และ **ความอ่อนไหวต่อราคา** การหากลุ่มโดยไม่มี label คือ **clustering** (unsupervised) ถ้ามีคนติด label กลุ่มไว้แล้ว การจัดลูกค้าใหม่เข้ากลุ่มคือ **classification** (supervised) ซึ่งง่ายกว่า ทั้งสองแบบต้องมีสิ่งหนึ่งก่อน คือวิธีบอกว่าสองจุดใกล้กันแค่ไหน",
      )},
      { h: L("Distance and similarity", "ระยะทางและความคล้าย") },
      { code: `Euclidean distance (straight-line ruler distance)
  d(a, b) = √( (a₁−b₁)² + (a₂−b₂)² + … )
  a = (1, 2), b = (4, 6)  →  √(9 + 16) = 5

Cosine similarity (do they point the same way? ignores length)
  cos(a, b) = aᵀb / (‖a‖ · ‖b‖)       1 = same direction, 0 = unrelated
  a = (1, 0), b = (3, 0)  →  3 / (1·3) = 1   even though distance is 2`, lang: "text" },
      { p: L(
        "Use Euclidean when actual magnitudes matter. Use cosine for things like word counts or binary 'viewed / didn't view' vectors, where a heavy user and a light user with the same taste should look alike. Other options exist (Jaccard, Earth mover's distance).",
        "ใช้ Euclidean เมื่อขนาดจริงสำคัญ ใช้ cosine กับข้อมูลเช่นจำนวนคำ หรือ vector แบบ 'ดู / ไม่ดู' ที่ผู้ใช้หนักกับผู้ใช้เบาที่รสนิยมเหมือนกันควรดูคล้ายกัน ยังมีตัวอื่นอีก (Jaccard, Earth mover's distance)",
      )},
      { h: L("Nearest neighbour and kNN", "Nearest neighbour และ kNN") },
      { code: `Nearest neighbour (1-NN):
  for every training point: compute distance to the query
  answer = label of the closest one

k-nearest neighbours (kNN):
  find the k closest training points
  answer = majority vote of their labels
  weighted kNN: closer points get bigger votes (weight = 1 / distance)`, lang: "text" },
      { p: L(
        "1-NN is fooled by a single mislabelled point sitting next to the query. Voting among k neighbours smooths that noise out. The catch is speed: every query compares with all N training points, O(N) per query and O(JN) for J queries. Speed-ups include using cluster **centroids**, locality-sensitive hashing (LSH) and kernelised kNN.",
        "1-NN ถูกหลอกได้ง่ายถ้ามีจุดที่ติด label ผิดอยู่ข้างๆ query การโหวตจาก k เพื่อนบ้านช่วยลด noise นั้น ข้อเสียคือช้า เพราะทุก query ต้องเทียบกับข้อมูล train ทั้ง N จุด คือ O(N) ต่อ query และ O(JN) สำหรับ J query วิธีเร่งความเร็วได้แก่ใช้ **centroid** ของ cluster, locality-sensitive hashing (LSH) และ kernelised kNN",
      )},
      { tip: L(
        "O(N) ('big-O of N') means 'the work grows in proportion to N'. Double the training data, double the time per query.",
        "O(N) (อ่านว่า 'บิ๊กโอของ N') แปลว่า 'งานเพิ่มตามสัดส่วนของ N' ข้อมูล train เพิ่มสองเท่า เวลาต่อ query ก็เพิ่มสองเท่า",
      )},
      { h: L("Centroids and the k-means algorithm", "Centroid และอัลกอริทึม k-means") },
      { p: L(
        "A **centroid** is the representative of a cluster: the average position of its points (median or mode can also be used). Comparing a query against L centroids costs O(L) instead of O(N). **k-means** finds k centroids without any labels:",
        "**centroid** คือตัวแทนของ cluster คือตำแหน่งเฉลี่ยของจุดในกลุ่ม (ใช้ median หรือ mode ก็ได้) การเทียบ query กับ centroid L ตัวใช้ O(L) แทน O(N) **k-means** หา centroid k ตัวโดยไม่ต้องมี label:",
      )},
      { code: `1. Pick k random data points as the starting centroids
2. Assign: each point joins its nearest centroid
3. Update: move each centroid to the mean of the points assigned to it
4. Repeat 2–3 until the centroids stop moving

1-D example, k = 2, data = 1, 2, 3, 10, 11, 12, start centroids 1 and 2
  assign: {1} → c₁,  {2, 3, 10, 11, 12} → c₂
  update: c₁ = 1,    c₂ = (2+3+10+11+12)/5 = 7.6
  assign: {1, 2, 3} → c₁ (3 is 2 from c₁, 4.6 from c₂),  {10, 11, 12} → c₂
  update: c₁ = 2,    c₂ = 11
  assign: no change → done`, lang: "text" },
      { list: [
        L("You choose k before you start.", "ต้องเลือก k ก่อนเริ่ม"),
        L("It always converges, but maybe to a **local** minimum: a bad start gives bad clusters. Fix: run several random starts and keep the best.", "มันลู่เข้าเสมอ แต่อาจเป็นจุดต่ำสุด **เฉพาะที่** จุดเริ่มที่แย่ให้ cluster ที่แย่ วิธีแก้คือสุ่มเริ่มหลายรอบแล้วเก็บผลที่ดีที่สุด"),
        L("Hidden assumptions: points scatter roundly around cluster centres, and the boundary between two clusters lies halfway between their centroids. Long or curved clusters break k-means.", "สมมติฐานที่ซ่อนอยู่: จุดกระจายเป็นวงกลมรอบศูนย์กลาง cluster และเส้นแบ่งระหว่างสอง cluster อยู่กึ่งกลางระหว่าง centroid ทั้งสอง cluster ที่ยาวหรือโค้งจะทำให้ k-means พัง"),
      ]},
      { h: L("Choosing k", "การเลือก k") },
      { code: `fraction of explained variance = between-cluster variance / all-data variance

'Variance' = how spread out the points are.
With k = 1 the centroid explains nothing (0%). Each extra cluster explains more.`, lang: "text" },
      { list: [
        L("**Elbow method:** plot explained variance against k and pick the bend where adding clusters stops paying off.", "**Elbow method:** plot explained variance เทียบกับ k แล้วเลือกจุดหักที่การเพิ่ม cluster ไม่คุ้มแล้ว"),
        L("**Threshold:** the smallest k that explains, say, 95% of the variance.", "**Threshold:** k ที่เล็กที่สุดที่อธิบาย variance ได้ เช่น 95%"),
        L("**Best method (the lecturer's view):** pick the k that maximises your real goal, such as test accuracy when the clusters feed a classifier, using cross-validation.", "**วิธีที่ดีที่สุด (ตามที่ผู้สอนแนะนำ):** เลือก k ที่ทำให้เป้าหมายจริงดีที่สุด เช่น accuracy บน test เมื่อนำ cluster ไปใช้ใน classifier โดยใช้ cross-validation"),
        L("Other clustering methods: k-modes, k-medians, spectral clustering (cluster in an embedding space) and **DBSCAN** (clusters by density, very robust, no k needed).", "วิธี clustering อื่น: k-modes, k-medians, spectral clustering (จัดกลุ่มใน embedding space) และ **DBSCAN** (จัดกลุ่มตามความหนาแน่น ทนทานมาก ไม่ต้องกำหนด k)"),
      ]},
      { code: `import numpy as np

def kmeans(X, k, iters=100, seed=0):
    rng = np.random.default_rng(seed)
    C = X[rng.choice(len(X), k, replace=False)]           # 1. random data points
    for _ in range(iters):
        d = ((X[:, None, :] - C[None, :, :]) ** 2).sum(-1) # squared distance to every centroid
        labels = d.argmin(1)                               # 2. nearest centroid
        newC = np.array([X[labels == j].mean(0) for j in range(k)])  # 3. means
        if np.allclose(newC, C): break                     # 4. stopped moving
        C = newC
    return C, labels`, lang: "py", label: "k-means from scratch" },
      { summary: [
        L("kNN: vote among the k closest training points; slow because it compares with everything.", "kNN: โหวตจาก k จุดที่ใกล้ที่สุด ช้าเพราะต้องเทียบกับทุกจุด"),
        L("k-means: assign to nearest centroid, move centroids to the mean, repeat.", "k-means: จัดเข้า centroid ที่ใกล้สุด ย้าย centroid ไปที่ค่าเฉลี่ย ทำซ้ำ"),
        L("k-means finds a local minimum; try several random starts. Pick k by your real goal.", "k-means เจอจุดต่ำสุดเฉพาะที่ ให้ลองสุ่มเริ่มหลายรอบ และเลือก k ตามเป้าหมายจริง"),
      ]},
    ],
  },
  {
    section: PR1,
    title: L("Linear regression and gradient descent", "Linear regression และ gradient descent"),
    blocks: [
      { p: L(
        "**Regression** predicts a number. The lecture's playful example predicts rainfall from offerings at a shrine: cloth, corn, grass, water and beer. We assume each feature is correlated (positively or negatively) with rainfall and that the answer is a weighted sum of the features.",
        "**Regression** ทำนายตัวเลข ตัวอย่างขำๆ ในบรรยายคือทำนายปริมาณฝนจากของถวาย: ผ้า ข้าวโพด หญ้า น้ำ และเบียร์ เราสมมติว่าแต่ละ feature สัมพันธ์ (บวกหรือลบ) กับปริมาณฝน และคำตอบคือผลรวมถ่วงน้ำหนักของ feature",
      )},
      { h: L("The model", "ตัว model") },
      { code: `h_θ(x) = θ₀ + θ₁x₁ + θ₂x₂ + θ₃x₃ + θ₄x₄ + θ₅x₅
       = θᵀx        (add a fake feature x₀ = 1 so θ₀ fits the pattern)

In words: start from a base amount θ₀, then each feature adds
'its weight × its value'.

θ  = the parameters (weights) we must learn
x  = one row of the table (one day's offerings)
h  = the hypothesis / model; the little θ says 'h depends on θ'`, lang: "text" },
      { h: L("What 'best θ' means: the loss", "'θ ที่ดีที่สุด' หมายถึงอะไร: loss") },
      { code: `Mean squared error (MSE):
  J(θ) = (1/m) Σᵢ ( h_θ(xᵢ) − yᵢ )²

m       number of training examples
i       which example (1 … m)
h(xᵢ) − yᵢ   the error on example i  (prediction minus truth)
squared      makes every error positive and punishes big errors more

Example: predictions 3, 5, 9; truths 2, 5, 6
  errors 1, 0, 3  →  squares 1, 0, 9  →  J = 10/3 ≈ 3.33`, lang: "text" },
      { tip: L(
        "Some slides write ½ in front, or Σ without 1/m. Multiplying a loss by a positive constant doesn't move its lowest point, so the best θ is the same. The ½ just cancels the 2 that appears when you differentiate a square.",
        "บางสไลด์เขียน ½ ข้างหน้า หรือ Σ โดยไม่มี 1/m การคูณ loss ด้วยค่าคงที่บวกไม่ทำให้จุดต่ำสุดย้าย θ ที่ดีที่สุดจึงเหมือนเดิม ½ มีไว้ตัดกับเลข 2 ที่โผล่มาตอน diff กำลังสอง",
      )},
      { h: L("Finding the bottom: two ways", "หาจุดต่ำสุด: สองวิธี") },
      { p: L(
        "Way 1 is calculus: for y = (x − a)², dy/dx = 2x − 2a; setting it to 0 gives x = a. Way 2 is iterative: start anywhere and walk downhill. Random guessing would also 'work' but is hopeless with many θ's.",
        "วิธีที่ 1 คือแคลคูลัส: สำหรับ y = (x − a)² ได้ dy/dx = 2x − 2a ตั้งให้เป็น 0 ได้ x = a วิธีที่ 2 คือทำซ้ำ: เริ่มที่ไหนก็ได้แล้วเดินลงเขา การสุ่มเดาก็ 'ได้' เหมือนกันแต่หมดหวังเมื่อมี θ หลายตัว",
      )},
      { h: L("Gradient descent", "Gradient descent") },
      { code: `xₙ₊₁ = xₙ − r · dy/dx        repeat until it stops changing

r = learning rate (step size)
Minus sign: the slope points uphill, so step the opposite way.
Bigger slope → bigger step. At the bottom the slope is 0 → no step.

Example: y = (x − 3)²,  dy/dx = 2(x − 3),  r = 0.25,  start x = 7
  x = 7    slope 8     x ← 7 − 0.25·8   = 5
  x = 5    slope 4     x ← 5 − 0.25·4   = 4
  x = 4    slope 2     x ← 4 − 0.25·2   = 3.5
  … → 3`, lang: "text" },
      { list: [
        L("**r too big:** you overstep the valley and can bounce or diverge (the loss grows).", "**r ใหญ่เกิน:** ก้าวข้ามหุบเขาไป อาจเด้งไปมาหรือ diverge (loss เพิ่มขึ้น)"),
        L("**r too small:** many tiny steps; training takes forever.", "**r เล็กเกิน:** ก้าวเล็กๆ จำนวนมาก train นานมาก"),
        L("Typical values 0.1–0.001, usually divided by the batch size m and **decayed** (made smaller) over time.", "ค่าทั่วไป 0.1–0.001 มักหารด้วยขนาด batch m และ **ลดลง** เรื่อยๆ ตามเวลา"),
      ]},
      { h: L("The update rule for linear regression (LMS)", "กฎการ update ของ linear regression (LMS)") },
      { code: `θⱼ ← θⱼ − r · (1/m) Σᵢ ( h_θ(xᵢ) − yᵢ ) · xᵢⱼ

Read it as: for each weight j,
  error on example i  ×  the value of feature j on that example,
  averaged over examples, then step the other way.

Interpretation: if we predicted too high (error > 0) on examples where
feature j was large, weight j is to blame, so shrink it.`, lang: "text" },
      { code: `import numpy as np

def fit_linear(X, y, r=0.01, epochs=1000):
    X = np.c_[np.ones(len(X)), X]       # add x0 = 1
    theta = np.zeros(X.shape[1])
    for _ in range(epochs):
        err = X @ theta - y             # h(x_i) - y_i for every i
        grad = X.T @ err / len(y)       # (1/m) Σ err_i * x_ij
        theta -= r * grad
    return theta`, lang: "py", label: "batch gradient descent" },
      { h: L("Batch vs mini-batch (SGD)", "Batch กับ mini-batch (SGD)") },
      { list: [
        L("**Batch:** compute the loss on all m examples before each step. Precise, but slow when m is large.", "**Batch:** คำนวณ loss จากทั้ง m ตัวอย่างก่อนแต่ละก้าว แม่นแต่ช้าเมื่อ m ใหญ่"),
        L("**Stochastic / mini-batch gradient descent (SGD):** use a random subset per step. Each step is a noisy estimate and may go a little wrong, but you get many more steps per second.", "**Stochastic / mini-batch gradient descent (SGD):** ใช้ข้อมูลสุ่มบางส่วนต่อก้าว แต่ละก้าวเป็นค่าประมาณที่มี noise อาจเบี้ยวบ้าง แต่ได้จำนวนก้าวต่อวินาทีมากกว่ามาก"),
      ]},
      { h: L("The closed-form solution", "คำตอบแบบ closed-form") },
      { code: `θ = (XᵀX)⁻¹ Xᵀ y          ('the normal equation')

X  = the data table, one row per example (with a column of 1s)
⁻¹ = matrix inverse ('divide' for matrices)

It comes from setting the matrix derivative of the MSE to zero.
The slides use the trace trick for that derivation:
  tr A = sum of the diagonal of a square matrix
  tr a = a for a single number,  tr A = tr Aᵀ,
  tr(A + B) = tr A + tr B,       tr(aA) = a·tr A`, lang: "text" },
      { warn: L(
        "Inverting is expensive when the matrix is huge. With many features or data points, gradient descent is more practical. Because linear regression's loss is a single bowl (**convex**, no local minima), both methods reach the same answer if the learning rate is small enough.",
        "การ inverse แพงมากเมื่อ matrix ใหญ่ ถ้ามี feature หรือข้อมูลเยอะ gradient descent ใช้งานได้จริงกว่า เพราะ loss ของ linear regression เป็นชามใบเดียว (**convex** ไม่มี local minimum) ทั้งสองวิธีจึงได้คำตอบเดียวกันถ้า learning rate เล็กพอ",
      )},
      { summary: [
        L("Linear regression: h(x) = θᵀx, a weighted sum of features.", "linear regression: h(x) = θᵀx คือผลรวมถ่วงน้ำหนักของ feature"),
        L("Learn θ by minimising MSE, the average squared error.", "เรียน θ โดยทำให้ MSE (ค่าเฉลี่ยของ error ยกกำลังสอง) ต่ำสุด"),
        L("Gradient descent: θ ← θ − r·gradient; r too big diverges, too small crawls.", "gradient descent: θ ← θ − r·gradient ถ้า r ใหญ่เกินจะ diverge ถ้าเล็กเกินจะช้ามาก"),
        L("Closed form θ = (XᵀX)⁻¹Xᵀy is exact but costly for big data.", "closed form θ = (XᵀX)⁻¹Xᵀy แม่นยำแต่แพงกับข้อมูลใหญ่"),
      ]},
    ],
  },
];
