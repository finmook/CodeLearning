import { L, type Lesson } from "../types";

export const PR6 = L("Learning with few or no labels", "เรียนรู้เมื่อมี label น้อยหรือไม่มีเลย");

/** Section 6 of Pattern Recognition: L08 semi-/self-supervised learning, contrastive learning, transfer learning. */
export const sslLessons: Lesson[] = [
  {
    section: PR6,
    title: L("Semi-supervised learning and autoencoders", "Semi-supervised learning และ autoencoder"),
    blocks: [
      { h: L("Flavours of supervision", "รูปแบบของ supervision") },
      { code: `Supervised        every example has a label
Semi-supervised   a few labelled + many unlabelled
Unsupervised      no labels: clustering, dimensionality reduction
Self-supervised   labels are made FROM the data itself (a 'pretext' task)
Reinforcement     learn from rewards

Yann LeCun's cake (information per sample):
  self-supervised = the cake   (millions of bits: predict any part of the input)
  supervised      = the icing  (10–10,000 bits: a human label)
  reinforcement   = the cherry (a few bits: an occasional reward)`, lang: "text" },
      { warn: L(
        "A common misconception: an unsupervised model can't find 'the cat' in an image with no labels at all. What it learns is a useful **representation** that makes later labelled tasks easier.",
        "ความเข้าใจผิดที่พบบ่อย: model แบบ unsupervised หา 'แมว' ในภาพไม่ได้ถ้าไม่มี label เลย สิ่งที่มันเรียนคือ **representation** ที่มีประโยชน์ ซึ่งทำให้งานที่มี label ทีหลังง่ายขึ้น",
      )},
      { h: L("Self-training (bootstrapping with pseudo-labels)", "Self-training (bootstrapping ด้วย pseudo-label)") },
      { code: `1. Train a classifier on the labelled data.
2. Predict the unlabelled data → 'pseudo-labels'.
3. Keep only confident predictions (e.g. probability > 0.95).
4. Add them to the training set and retrain. Repeat.

Example: 1,000 labelled + 100,000 unlabelled images.
  The model is > 0.95 confident on 30,000 of them → train on 31,000.`, lang: "text" },
      { list: [
        L("Confidence values can be miscalibrated, but their **ranking** is usually reliable: pick the top ones.", "ค่าความมั่นใจอาจคลาดเคลื่อน แต่ **ลำดับ** มักเชื่อถือได้ ให้เลือกอันดับบนๆ"),
        L("The model can reinforce its own mistakes, and it degrades if the unlabelled data comes from a different distribution.", "model อาจตอกย้ำความผิดของตัวเอง และแย่ลงถ้าข้อมูลที่ไม่มี label มาจาก distribution อื่น"),
        L("**Tri-training:** train 3 models on different subsets; when 2 agree on a point, use that label to train the 3rd. Variant: prefer points where 2 agree and the 3rd disagrees (more informative than easy points).", "**Tri-training:** train 3 model บนชุดย่อยต่างกัน เมื่อ 2 ตัวเห็นตรงกันในจุดหนึ่ง ใช้ label นั้น train ตัวที่ 3 แบบย่อย: เลือกจุดที่ 2 ตัวเห็นตรงกันแต่ตัวที่ 3 ไม่เห็นด้วย (ให้ข้อมูลมากกว่าจุดที่ง่าย)"),
        L("**Soft** pseudo-labels (probabilities) usually beat hard ones, like GMM vs k-means. With a strong starting model, pseudo-labels can even beat noisy human labels.", "pseudo-label แบบ **soft** (ความน่าจะเป็น) มักดีกว่าแบบ hard เหมือน GMM กับ k-means ถ้า model เริ่มต้นเก่ง pseudo-label อาจดีกว่า label จากคนที่มี noise ด้วยซ้ำ"),
      ]},
      { h: L("Representation learning", "Representation learning") },
      { p: L(
        "Find a function f that maps a big input (an image) to a short vector that is **useful**: it captures things like species and colour, so a simple (even linear) classifier on top works well. A useless representation captures things like 'the top-left pixel's value'. PCA is a linear f, but identity or emotion are highly non-linear, and PCA needs aligned, centred data and is sensitive to lighting. Deep networks learn non-linear f.",
        "หาฟังก์ชัน f ที่แปลง input ขนาดใหญ่ (ภาพ) เป็น vector สั้นๆ ที่ **มีประโยชน์** คือจับสิ่งต่างๆ เช่น สายพันธุ์และสี ทำให้ classifier ง่ายๆ (แม้แต่เชิงเส้น) ที่วางทับทำงานได้ดี representation ที่ไร้ประโยชน์จะจับสิ่งอย่าง 'ค่าของ pixel มุมซ้ายบน' PCA คือ f เชิงเส้น แต่ตัวตนหรืออารมณ์เป็นเรื่องไม่เชิงเส้นมาก และ PCA ต้องการข้อมูลที่จัดแนวและลบค่าเฉลี่ยแล้ว และไวต่อแสง deep network เรียน f แบบไม่เชิงเส้นได้",
      )},
      { h: L("Autoencoders", "Autoencoder") },
      { code: `encoder: x → z (short code, the 'bottleneck')     decoder: z → x' (reconstruction)
Loss:  L = ‖x − x'‖²     'did I get the input back?'

The code z must be SMALLER than x, or the network could just copy.
784-pixel digit → z of 32 numbers → 784 pixels:
  to rebuild the digit from 32 numbers, z must capture what matters.`, lang: "text" },
      { code: `Denoising autoencoder
  1. corrupt x → x'' (add Gaussian noise, blur, mask)
  2. feed x'' in
  3. train to output the CLEAN x:   L = ‖x − decoder(encoder(x''))‖²
The model must separate signal from noise → more robust features.
The noise must be strong enough to force learning, but not so strong
that it changes what the data is.`, lang: "text" },
      { h: L("Consistency training (teacher–student)", "Consistency training (teacher–student)") },
      { p: L(
        "A teacher model predicts on unlabelled data; student models see a limited or **augmented** view of the same data (back-translated text, RandAugment images) and are trained to match the teacher. Students learn representations that stay the same across views. Good augmentation is the key ingredient.",
        "model ครูทำนายข้อมูลที่ไม่มี label ส่วน model นักเรียนเห็นข้อมูลเดียวกันในมุมที่จำกัดหรือ **ถูก augment** (ข้อความที่แปลไปกลับ, ภาพจาก RandAugment) และถูก train ให้ตอบตรงกับครู นักเรียนจะเรียน representation ที่คงเดิมไม่ว่ามองจากมุมไหน augmentation ที่ดีคือหัวใจสำคัญ",
      )},
      { h: L("Self-supervised = 'fill in the blanks'", "Self-supervised = 'เติมคำในช่องว่าง'") },
      { list: [
        L("Predict the future from the past (GPT: next token).", "ทำนายอนาคตจากอดีต (GPT: token ถัดไป)"),
        L("Predict a masked part from the visible part (BERT: masked words; MAE: masked image patches).", "ทำนายส่วนที่ถูกปิดจากส่วนที่เห็น (BERT: คำที่ถูกปิด, MAE: ชิ้นภาพที่ถูกปิด)"),
        L("BERT uses two tasks: masked language modelling and next-sentence prediction (did sentence B follow A?).", "BERT ใช้สองงาน: masked language modelling และ next-sentence prediction (ประโยค B ตามหลัง A หรือไม่)"),
      ]},
      { summary: [
        L("Self-training: train, pseudo-label confident unlabelled data, retrain.", "self-training: train แล้วติด pseudo-label ให้ข้อมูลที่มั่นใจ แล้ว train ใหม่"),
        L("Autoencoder loss ‖x − x'‖² through a small bottleneck; denoising rebuilds clean x from noisy x''.", "loss ของ autoencoder ‖x − x'‖² ผ่านคอขวดเล็ก ส่วนแบบ denoising สร้าง x ที่สะอาดจาก x'' ที่มี noise"),
        L("Self-supervised learning makes its own labels by hiding part of the data.", "self-supervised learning สร้าง label เองโดยซ่อนข้อมูลบางส่วน"),
      ]},
    ],
  },
  {
    section: PR6,
    title: L("Contrastive learning", "Contrastive learning"),
    blocks: [
      { p: L(
        "Learn an embedding where **similar** samples (positives) are pulled close and **different** samples (negatives) are pushed apart. Consistency training only pulls views of the same sample together; contrastive training also pushes other samples away. They are often combined.",
        "เรียน embedding ที่ตัวอย่างที่ **คล้ายกัน** (positive) ถูกดึงเข้าใกล้ และตัวอย่างที่ **ต่างกัน** (negative) ถูกผลักออก consistency training แค่ดึงมุมมองของตัวอย่างเดียวกันเข้าหากัน ส่วน contrastive training ผลักตัวอย่างอื่นออกด้วย ทั้งสองมักใช้ร่วมกัน",
      )},
      { h: L("Triplet loss (face verification)", "Triplet loss (face verification)") },
      { code: `L = Σᵢ [ ‖f(aᵢ) − f(pᵢ)‖² − ‖f(aᵢ) − f(nᵢ)‖² + α ]₊        [x]₊ = max(0, x)

a = anchor (a photo of Ann)   p = positive (another photo of Ann)
n = negative (a photo of Bob) α = margin (how much closer p must be than n)

α = 0.2
  d(a,p)² = 0.5, d(a,n)² = 1.2 →  0.5 − 1.2 + 0.2 = −0.5 → loss 0   (good enough)
  d(a,p)² = 0.5, d(a,n)² = 0.6 →  0.5 − 0.6 + 0.2 =  0.1 → loss 0.1 (push Bob away)`, lang: "text" },
      { h: L("InfoNCE: contrastive learning as classification", "InfoNCE: contrastive learning ในรูป classification") },
      { code: `L = − log( exp(s⁺/τ) / Σ_all exp(s/τ) )

s⁺ = similarity of the anchor with its positive (often cosine similarity)
s  = similarities with every candidate (1 positive + many negatives)
τ  = temperature
It's cross-entropy for 'which of these candidates is my positive?'

Similarities: positive 0.9, negatives 0.5 and 0.1
  τ = 1:    e^0.9, e^0.5, e^0.1 = 2.46, 1.65, 1.11 → p = 2.46/5.21 = 0.47 → loss 0.75
  τ = 0.1:  e^9, e^5, e^1 = 8103, 148, 2.7       → p = 0.98            → loss 0.02
Small τ sharpens the softmax: small similarity gaps become decisive.`, lang: "text" },
      { h: L("Details that make it work", "รายละเอียดที่ทำให้ได้ผล") },
      { list: [
        L("**Large batches:** more negatives per step. A batch of 65,536 would mean 65k forward passes per update, so **MoCo** keeps a queue of past embeddings from a slowly updated (momentum) encoder instead.", "**batch ใหญ่:** ได้ negative มากขึ้นต่อก้าว batch ขนาด 65,536 หมายถึง forward 65k ครั้งต่อการ update **MoCo** จึงเก็บคิวของ embedding เก่าจาก encoder ที่อัปเดตช้า (momentum) แทน"),
        L("**Temperature** is a very important hyper-parameter. **Hard negative mining** (choose confusing negatives) helps. **Strong augmentation** creates good positive pairs.", "**Temperature** เป็น hyper-parameter ที่สำคัญมาก **hard negative mining** (เลือก negative ที่สับสนง่าย) ช่วยได้ และ **augmentation ที่แรง** สร้างคู่ positive ที่ดี"),
      ]},
      { h: L("Margins inside the softmax (faces)", "Margin ใน softmax (ใบหน้า)") },
      { code: `A softmax logit is wᵀx = ‖w‖ ‖x‖ cos θ  (θ = angle between feature x and class weight w).
Normalise both → the logit is just s·cos θ.
ArcFace adds an angular margin m to the correct class:   s·cos(θ + m)

θ = 30°, m = 0.5 rad (≈ 28.6°):
  cos 30° = 0.87   but   cos 58.6° = 0.52
The model must get the angle much smaller to win → tight, well-separated clusters.
Center loss: ½ Σᵢ ‖xᵢ − c_{yᵢ}‖² pulls features toward their class centre
(centres learned by gradient descent, unlike k-means).`, lang: "text" },
      { h: L("SimCSE: sentence embeddings", "SimCSE: sentence embedding") },
      { list: [
        L("Averaging BERT token vectors gives poor sentence embeddings.", "การเฉลี่ย vector ของ token จาก BERT ให้ sentence embedding ที่ไม่ดี"),
        L("**Unsupervised SimCSE:** feed the same sentence twice; **dropout** makes the two embeddings slightly different → a positive pair. Other sentences in the batch are negatives. Train with InfoNCE.", "**Unsupervised SimCSE:** ป้อนประโยคเดิมสองครั้ง **dropout** ทำให้ embedding สองตัวต่างกันเล็กน้อย → เป็นคู่ positive ประโยคอื่นใน batch เป็น negative แล้ว train ด้วย InfoNCE"),
        L("**Supervised SimCSE:** NLI data. Premise + entailment = positive ('A man is running' / 'A person is exercising'); premise + contradiction = hard negative.", "**Supervised SimCSE:** ใช้ข้อมูล NLI ประโยคตั้ง + entailment = positive ('A man is running' / 'A person is exercising') ประโยคตั้ง + contradiction = hard negative"),
      ]},
      { h: L("Modern self-supervised vision models", "model การมองเห็นแบบ self-supervised สมัยใหม่") },
      { code: `MoCo     queue of negatives from a momentum encoder (batch size ≠ #negatives)
SimCLR   huge batches + simple contrastive loss
DINO/v2  teacher–student self-distillation, no labels; can segment objects unsupervised
MAE      mask most image patches, reconstruct them (BERT for images)
CLIP     contrast images with their captions from the internet → zero-shot classification`, lang: "text" },
      { summary: [
        L("Triplet: [d(a,p)² − d(a,n)² + α]₊ — the positive must be closer by a margin.", "triplet: [d(a,p)² − d(a,n)² + α]₊ — positive ต้องใกล้กว่าอย่างน้อย margin"),
        L("InfoNCE = cross-entropy over 'which candidate is the positive'; temperature τ sharpens it.", "InfoNCE = cross-entropy ของ 'candidate ไหนคือ positive' และ temperature τ ทำให้คมขึ้น"),
        L("Needs many negatives, good augmentation, tuned temperature; ArcFace adds an angular margin.", "ต้องการ negative จำนวนมาก augmentation ที่ดี และ temperature ที่ปรับแล้ว ส่วน ArcFace เพิ่ม margin เชิงมุม"),
      ]},
    ],
  },
  {
    section: PR6,
    title: L("Transfer learning and world models", "Transfer learning และ world model"),
    blocks: [
      { h: L("Transfer learning", "Transfer learning") },
      { code: `1. Pre-train a 'backbone' on a big dataset (ImageNet, or self-supervised text).
2. Replace the last layer with one for your task (e.g. 1000 classes → 5 classes).
3. Fine-tune:
   freeze the backbone, train only the new head   fast; good if tasks are similar
   unfreeze everything, small learning rate         better if your data is big enough

New head for 5 classes on a 512-dim feature: 512·5 + 5 = 2,565 parameters
— tiny compared with the millions in the frozen backbone.`, lang: "text" },
      { list: [
        L("**Higher start:** better performance before any fine-tuning.", "**จุดเริ่มสูงกว่า:** ประสิทธิภาพดีกว่าตั้งแต่ก่อน fine-tune"),
        L("**Higher slope:** converges faster.", "**ความชันสูงกว่า:** ลู่เข้าเร็วกว่า"),
        L("**Higher asymptote:** better final performance, especially with small datasets.", "**เส้นกำกับสูงกว่า:** ประสิทธิภาพสุดท้ายดีกว่า โดยเฉพาะเมื่อข้อมูลน้อย"),
      ]},
      { h: L("World models (Ha & Schmidhuber, 2018)", "World model (Ha & Schmidhuber, 2018)") },
      { code: `V  Vision:     a VAE compresses each frame (pixels) into a small latent z_t
M  Memory:     an RNN predicts the next latent: (z_t, a_t) → z_{t+1}
C  Controller: a tiny linear policy: (z_t, h_t) → action a_t

Learning inside the 'dream':
  1. train V and M on random play — no rewards needed
  2. train C entirely inside M's simulated future
     (C has only a few hundred parameters → evolution strategies like CMA-ES work)
  3. transfer the policy back to the real environment
Far more sample-efficient than trial and error in the real world.`, lang: "text" },
      { summary: [
        L("Transfer learning: swap the head, freeze or gently fine-tune the backbone.", "transfer learning: เปลี่ยนส่วนหัว แล้ว freeze หรือ fine-tune backbone อย่างนุ่มนวล"),
        L("Benefits: higher start, faster convergence, better final accuracy.", "ข้อดี: เริ่มต้นสูงกว่า ลู่เข้าเร็วกว่า และ accuracy สุดท้ายดีกว่า"),
        L("World models learn the environment (VAE + RNN) and train a tiny controller in the dream.", "world model เรียนรู้ environment (VAE + RNN) แล้ว train controller ขนาดเล็กในความฝัน"),
      ]},
    ],
  },
];
