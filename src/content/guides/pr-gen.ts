import { L, type Lesson } from "../types";

export const PR7 = L("Deep generative models", "Deep generative model");

/** Section 7 of Pattern Recognition: L09 VAE/GAN, L10 diffusion, L11 flow matching and guidance. */
export const genLessons: Lesson[] = [
  {
    section: PR7,
    title: L("Variational autoencoders (VAE)", "Variational autoencoder (VAE)"),
    blocks: [
      { p: L(
        "A **generative model** learns the distribution of the data so it can **sample** new examples that look real: learn P(X) or P(X | Y), then draw X from it (Y can be a class or a latent vector).",
        "**Generative model** เรียน distribution ของข้อมูล เพื่อ **สุ่ม** ตัวอย่างใหม่ที่ดูเหมือนจริงได้ คือเรียน P(X) หรือ P(X | Y) แล้วสุ่ม X ออกมา (Y อาจเป็น class หรือ latent vector)",
      )},
      { code: `Explicit density (write down P(X) and maximise it)
  tractable:    autoregressive models (PixelRNN, MADE, LLMs), change-of-variables flows
  approximate:  variational (VAE), Markov chain (Boltzmann machines), diffusion
Implicit density (generate without writing P(X))
  direct:       GANs
  Markov chain: generative stochastic networks`, lang: "text" },
      { h: L("Why a plain autoencoder can't generate", "ทำไม autoencoder ธรรมดาสร้างข้อมูลใหม่ไม่ได้") },
      { p: L(
        "An autoencoder maps x → z → x' deterministically. Its latent space has holes: pick a random z it never saw and the decoder may output nonsense. (Moving along one latent dimension can still change one attribute smoothly, like adding sunglasses.) To sample, we need z to follow a **known distribution** we can draw from.",
        "autoencoder แปลง x → z → x' แบบตายตัว latent space ของมันมีรู ถ้าสุ่ม z ที่ไม่เคยเห็น decoder อาจให้ผลที่ไร้ความหมาย (แม้การขยับตามมิติเดียวของ latent ยังเปลี่ยนคุณลักษณะได้อย่างนุ่มนวล เช่น ใส่แว่นกันแดด) การจะสุ่มได้ เราต้องให้ z เป็นไปตาม **distribution ที่รู้จัก** ที่สุ่มได้",
      )},
      { h: L("The VAE idea", "แนวคิดของ VAE") },
      { code: `encoder outputs a DISTRIBUTION, not a point:  x → (μ, σ)
sample  z ~ N(μ, σ²)
decoder z → x'
force every q(z|x) to stay close to N(0, I), so at test time
we can sample z ~ N(0, I) and decode → a brand-new image.`, lang: "text" },
      { h: L("The math: where the VAE loss comes from", "คณิต: loss ของ VAE มาจากไหน") },
      { p: L(
        "We want the posterior p(z|x) = p(x, z)/p(x), but p(x) = ∫ p(x, z) dz is an integral over every possible z: impossible in high dimensions. So approximate p(z|x) with a simple q(z|x) (the encoder) and make them close by minimising KL[q ‖ p]. This is **variational inference**, the same idea as EM's ELBO from lesson 12.",
        "เราต้องการ posterior p(z|x) = p(x, z)/p(x) แต่ p(x) = ∫ p(x, z) dz เป็นการอินทิเกรตบนทุก z ที่เป็นไปได้ ทำไม่ได้ในมิติสูง จึงประมาณ p(z|x) ด้วย q(z|x) ที่ง่ายกว่า (คือ encoder) และทำให้ใกล้กันโดยลด KL[q ‖ p] นี่คือ **variational inference** แนวคิดเดียวกับ ELBO ของ EM ในบทที่ 12",
      )},
      { code: `KL[q(z|x) ‖ p(z|x)] = E_q[log q(z|x)] − E_q[log p(z, x)] + log p(x)

Rearrange:  log p(x) = KL[q ‖ p(z|x)] + ELBO,   ELBO = E_q[log p(z, x) − log q(z|x)]
KL ≥ 0  →   log p(x) ≥ ELBO          (a lower bound on how likely the data is)
p(x) doesn't depend on q → maximising the ELBO = minimising the KL.

Split the ELBO:
  ELBO = E_q[log p(x|z)]  −  KL[q(z|x) ‖ p(z)]
         └ reconstruction ┘    └ regularisation: stay near the prior N(0, I) ┘

VAE loss ≈ ‖x − x'‖²  +  KL[q(z|x) ‖ N(0, I)]
(a Gaussian p(x|z) turns the reconstruction term into squared error, as in lesson 7)`, lang: "text" },
      { h: L("The KL term in closed form", "พจน์ KL ในรูปปิด") },
      { code: `KL[N(μ, σ²) ‖ N(0, 1)] = −½ Σ_j ( 1 + log σ_j² − μ_j² − σ_j² )      j over latent dims

μ = 0, σ = 1   → −½(1 + 0 − 0 − 1)             = 0      already the prior
μ = 1, σ = 1   → −½(1 + 0 − 1 − 1)             = 0.5    centre is off → penalty
μ = 0, σ = 0.5 → −½(1 + log 0.25 − 0 − 0.25)   = −½(1 − 1.386 − 0.25) = 0.32
                                                        too narrow → penalty
No sampling needed: it's a formula in μ and σ, easy to backprop.`, lang: "text" },
      { h: L("The reparameterisation trick", "Reparameterisation trick") },
      { code: `Problem: 'sample z ~ N(μ, σ²)' is random — gradients can't flow through a dice roll.
Fix: move the randomness outside the network.
  ε ~ N(0, I)          (random, no parameters)
  z = μ + σ ⊙ ε        (deterministic in μ and σ → differentiable)

μ = 2, σ = 0.5, drew ε = 0.3  →  z = 2 + 0.5·0.3 = 2.15
dz/dμ = 1,  dz/dσ = ε = 0.3   → gradients reach the encoder.`, lang: "text" },
      { code: `import torch, torch.nn.functional as F
def vae_loss(x, x_rec, mu, logvar):
    rec = F.mse_loss(x_rec, x, reduction="sum")
    kl = -0.5 * torch.sum(1 + logvar - mu**2 - logvar.exp())
    return rec + kl

def sample_z(mu, logvar):
    eps = torch.randn_like(mu)
    return mu + torch.exp(0.5 * logvar) * eps      # reparameterisation`, lang: "py", label: "VAE loss" },
      { summary: [
        L("VAE encoder outputs (μ, σ); sample z; decode; keep q(z|x) near N(0, I).", "encoder ของ VAE ให้ (μ, σ) สุ่ม z แล้ว decode และรักษา q(z|x) ให้ใกล้ N(0, I)"),
        L("log p(x) ≥ ELBO = reconstruction − KL; maximise the ELBO.", "log p(x) ≥ ELBO = reconstruction − KL ให้ทำ ELBO สูงสุด"),
        L("KL has a closed form; z = μ + σε makes sampling differentiable.", "KL มีรูปปิด และ z = μ + σε ทำให้การสุ่ม diff ได้"),
      ]},
    ],
  },
  {
    section: PR7,
    title: L("VAE variants and GANs", "VAE แบบต่างๆ และ GAN"),
    blocks: [
      { h: L("Better autoencoders", "Autoencoder ที่ดีขึ้น") },
      { code: `β-VAE (disentanglement):  maximise  E_q[log p(x|z)] − β · KL[q(z|x) ‖ p(z)],  β > 1
  a heavier KL penalty pushes each latent dimension to mean one human concept
  (z₁ = hair colour, z₂ = glasses, z₃ = age)

VQ-VAE (discrete codes): each encoder vector snaps to its nearest codebook vector
  L = log p(x | z_q(x)) + ‖sg[z_e(x)] − e‖² + β ‖z_e(x) − sg[e]‖²
      reconstruction     codebook loss       commitment loss
  sg = stop-gradient (.detach()): treat that part as a constant
  Example: codebook {[0,0], [1,1], [3,0]}, encoder gives [0.9, 1.2] → snaps to [1,1]
  Avoids 'posterior collapse'; pairs with an autoregressive prior (DALL-E).

Perceptual loss: compare VGG features instead of pixels
  ℓ = (1/(C·H·W)) ‖ϕ_j(ŷ) − ϕ_j(y)‖²   → sharper than pixel L2, which blurs`, lang: "text" },
      { h: L("GANs: the counterfeiter and the police", "GAN: คนปลอมแบงก์กับตำรวจ") },
      { code: `Generator G:      noise z → fake image G(z)        tries to fool D
Discriminator D:  image → probability it is real   tries to catch fakes

min_G max_D  V(D, G) = E_x[log D(x)] + E_z[log(1 − D(G(z)))]

D wants:  D(real) → 1 (log 1 = 0) and D(fake) → 0 (log(1 − 0) = 0)
G wants:  D(G(z)) → 1, which makes log(1 − D(G(z))) very negative

Example: D(real) = 0.9, D(fake) = 0.2
  V = log 0.9 + log 0.8 = −0.105 − 0.223 = −0.33   (D is doing well; 0 is perfect)
  If G improves so D(fake) = 0.7:  log 0.3 = −1.20 → V = −1.31 (D is losing)
D's objective is just binary cross-entropy: real = 1, fake = 0.`, lang: "text" },
      { list: [
        L("**Conditional GAN:** give both G and D a condition c (e.g. a class): G gets [z, c], D gets [x, c] and must also check that x matches c.", "**Conditional GAN:** ให้ทั้ง G และ D รับเงื่อนไข c (เช่น class) G รับ [z, c] ส่วน D รับ [x, c] และต้องตรวจด้วยว่า x ตรงกับ c"),
        L("**Mode collapse:** G finds one kind of image that always fools D and outputs only that: no diversity.", "**Mode collapse:** G เจอภาพแบบหนึ่งที่หลอก D ได้ตลอด แล้วสร้างแต่แบบนั้น ไม่มีความหลากหลาย"),
        L("**Progressive GAN:** start at 4×4 and add layers up to 1024×1024 — stabilises training. **StyleGAN:** a mapping network turns z into 'styles' injected at every resolution with AdaIN.", "**Progressive GAN:** เริ่มที่ 4×4 แล้วเพิ่ม layer จนถึง 1024×1024 ทำให้ train เสถียร **StyleGAN:** mapping network เปลี่ยน z เป็น 'style' ที่ฉีดเข้าทุกความละเอียดด้วย AdaIN"),
      ]},
      { h: L("Wasserstein GAN", "Wasserstein GAN") },
      { code: `Vanilla GAN ≈ minimises the Jensen–Shannon divergence: if real and fake distributions
don't overlap, it's flat → no gradient.
WGAN uses the Earth Mover's (Wasserstein) distance: the least 'work' to move one pile
of probability onto the other — smooth even when the piles don't overlap.
  1-D: all mass at 0 vs all mass at 3 → distance 3 (move everything 3 units)
       mass at 0 vs at 1                → distance 1 (closer = smaller, smoothly)

Critic outputs a raw score (no sigmoid) and must be 1-Lipschitz (slope ≤ 1):
  WGAN:    clip weights to [−0.01, 0.01] (hurts capacity)
  WGAN-GP: L = E[D(fake)] − E[D(real)] + λ E[(‖∇D(x̂)‖ − 1)²]
           penalise gradients whose size drifts away from 1`, lang: "text" },
      { h: L("Applications and the trilemma", "การใช้งานและ trilemma") },
      { list: [
        L("StackGAN (text → image), SRGAN (super-resolution), inpainting (content-aware fill), CycleGAN (horse ↔ zebra without paired data, using cycle-consistency: A → B → A must give back A).", "StackGAN (ข้อความ → ภาพ), SRGAN (เพิ่มความละเอียด), inpainting (เติมส่วนที่หาย), CycleGAN (ม้า ↔ ม้าลายโดยไม่ต้องมีคู่ภาพ ใช้ cycle-consistency: A → B → A ต้องได้ A คืน)"),
        L("**Adversarial debiasing:** an adversary tries to predict a protected attribute from the encoder's representation; the encoder is trained to make the adversary fail, so the bias is removed.", "**Adversarial debiasing:** adversary พยายามทำนายคุณลักษณะที่ต้องปกป้องจาก representation ของ encoder ส่วน encoder ถูก train ให้ adversary ทายผิด จึงลบ bias ออก"),
      ]},
      { code: `Generative learning trilemma: high quality · fast sampling · mode coverage (diversity)
  GAN        sharp, fast         but unstable training, mode collapse, no encoder
  VAE        stable, diverse,    but blurrier (L2 loss + prior)
             smooth latent space, has an encoder
  Diffusion  high quality, diverse  but slow sampling (many steps)`, lang: "text" },
      { summary: [
        L("β-VAE weights the KL by β > 1 for disentanglement; VQ-VAE uses a discrete codebook.", "β-VAE ถ่วง KL ด้วย β > 1 เพื่อแยก concept ส่วน VQ-VAE ใช้ codebook แบบไม่ต่อเนื่อง"),
        L("GAN: min_G max_D E[log D(x)] + E[log(1 − D(G(z)))]; beware mode collapse.", "GAN: min_G max_D E[log D(x)] + E[log(1 − D(G(z)))] ระวัง mode collapse"),
        L("WGAN uses Earth Mover's distance and a 1-Lipschitz critic (gradient penalty).", "WGAN ใช้ Earth Mover's distance และ critic ที่เป็น 1-Lipschitz (gradient penalty)"),
      ]},
    ],
  },
  {
    section: PR7,
    title: L("Diffusion models (DDPM)", "Diffusion model (DDPM)"),
    blocks: [
      { p: L(
        "Diffusion turns data into noise step by step (**forward process**), then trains a network to undo it step by step (**reverse process**). To generate, start from pure noise and denoise. (Flow-based models are a cousin: deterministic, invertible steps from noise to data, e.g. RealNVP.)",
        "Diffusion เปลี่ยนข้อมูลเป็น noise ทีละขั้น (**forward process**) แล้ว train network ให้ย้อนกลับทีละขั้น (**reverse process**) การสร้างข้อมูลคือเริ่มจาก noise ล้วนแล้วค่อยๆ ลบ noise (flow-based model เป็นญาติกัน: ใช้ขั้นตอนแบบตายตัวและย้อนกลับได้จาก noise ไปเป็นข้อมูล เช่น RealNVP)",
      )},
      { h: L("Forward process: adding noise", "Forward process: การเติม noise") },
      { code: `q(x_t | x_{t−1}) = N( √α_t · x_{t−1},  (1 − α_t) I )
i.e.   x_t = √α_t · x_{t−1} + √(1 − α_t) · ε,    ε ~ N(0, I)
α_t is slightly below 1 and decreases over time (the 'noise schedule').
Shrink the image a little, add a little noise. Markov: x_t depends only on x_{t−1}.

Why √α and √(1 − α)? Variance stays at 1:
  (√α)² · 1 + (1 − α) = α + 1 − α = 1      ('variance preserving')`, lang: "text" },
      { code: `Jump straight to any step (no need to simulate every step):
  ᾱ_t = α₁ · α₂ · … · α_t
  q(x_t | x₀) = N( √ᾱ_t · x₀, (1 − ᾱ_t) I )
  x_t = √ᾱ_t · x₀ + √(1 − ᾱ_t) · ε

Derivation in one line: two Gaussian noises add into one Gaussian whose
variance is the sum (rules: a·x has variance a²σ²; independent variances add).

With every α = 0.99:
  t = 100:  ᾱ = 0.99^100  = 0.37 → x_t = 0.61·x₀ + 0.80·ε    (image still visible)
  t = 1000: ᾱ = 0.99^1000 = 0.00004 → x_t ≈ ε               (pure noise)`, lang: "text" },
      { h: L("Reverse process and the loss", "Reverse process และ loss") },
      { p: L(
        "Generation runs backwards: p(x₀:T) = p(x_T) Π p_θ(x_{t−1} | x_t), starting from x_T ~ N(0, I). Maximising log p(x₀) directly is intractable (it integrates over every path x₁:T), so — exactly as in the VAE — we minimise an **upper bound** on −log p(x₀) built from KL terms.",
        "การสร้างวิ่งย้อนกลับ: p(x₀:T) = p(x_T) Π p_θ(x_{t−1} | x_t) เริ่มจาก x_T ~ N(0, I) การทำ log p(x₀) ให้สูงสุดตรงๆ ทำไม่ได้ (ต้องอินทิเกรตทุกเส้นทาง x₁:T) จึงลด **upper bound** ของ −log p(x₀) ที่สร้างจากพจน์ KL แบบเดียวกับ VAE",
      )},
      { code: `−log p(x₀) ≤ E_q[ L_T + Σ_{t≥2} L_{t−1} + L₀ ]
  L_T     = KL(q(x_T|x₀) ‖ p(x_T))           constant (no learnable parts) → ignore
  L_{t−1} = KL(q(x_{t−1}|x_t, x₀) ‖ p_θ(x_{t−1}|x_t))   match each denoising step
  L₀      = −log p_θ(x₀|x₁)                   final reconstruction

q(x_{t−1} | x_t, x₀) is a known Gaussian (completing the square), with mean
  μ̃_t = (√α_t (1 − ᾱ_{t−1}) / (1 − ᾱ_t)) x_t + (√ᾱ_{t−1} β_t / (1 − ᾱ_t)) x₀,   β_t = 1 − α_t
Since x₀ = (x_t − √(1 − ᾱ_t) ε)/√ᾱ_t, the mean can be written with ε instead:
  μ̃_t = (1/√α_t) · ( x_t − (β_t / √(1 − ᾱ_t)) · ε )
So predicting the mean = predicting the NOISE ε. Every term becomes:
  L_simple = ‖ ε − ε_θ(x_t, t) ‖²          'guess which noise was added'`, lang: "text" },
      { code: `Training                                   Sampling
repeat:                                    x_T ~ N(0, I)
  x₀ ~ data                                for t = T … 1:
  t ~ Uniform{1..T}                          z ~ N(0, I) if t > 1 else 0
  ε ~ N(0, I)                                x_{t−1} = (1/√α_t)(x_t − (β_t/√(1−ᾱ_t)) ε_θ(x_t, t)) + σ_t z
  x_t = √ᾱ_t x₀ + √(1 − ᾱ_t) ε              return x₀
  gradient step on ‖ε − ε_θ(x_t, t)‖²

One sampling step: α_t = 0.99, ᾱ_t = 0.5, x_t = 1.0, the model predicts ε_θ = 0.8
  x_{t−1} = (1/0.995)(1.0 − (0.01/0.707)·0.8) + σ_t z = 0.994 + σ_t z`, lang: "text" },
      { list: [
        L("The best noise schedule depends on image resolution and task; tune it.", "noise schedule ที่ดีที่สุดขึ้นกับความละเอียดของภาพและงาน ต้องปรับ"),
        L("The network is usually a U-Net (or a Transformer: DiT) that takes x_t and the step t.", "network มักเป็น U-Net (หรือ Transformer: DiT) ที่รับ x_t และขั้น t"),
        L("**Inception Score (IS):** an ImageNet classifier should be confident on each generated image (low entropy) while the predictions spread across many classes overall (high entropy). Higher = better quality.", "**Inception Score (IS):** classifier ของ ImageNet ควรมั่นใจกับภาพที่สร้างแต่ละภาพ (entropy ต่ำ) ขณะที่คำทำนายโดยรวมกระจายหลาย class (entropy สูง) ยิ่งสูงยิ่งคุณภาพดี"),
        L("**FID:** fit Gaussians to Inception features of real and generated images and compute the distance between them. Lower = better (and usually more variety).", "**FID:** fit Gaussian กับ feature ของ Inception จากภาพจริงและภาพที่สร้าง แล้วคำนวณระยะห่างระหว่างกัน ยิ่งต่ำยิ่งดี (และมักหลากหลายกว่า)"),
        L("Open questions: fewer steps (distillation), better samplers, non-Gaussian noise.", "คำถามที่ยังเปิดอยู่: ลดจำนวนขั้น (distillation), sampler ที่ดีขึ้น, noise ที่ไม่ใช่ Gaussian"),
      ]},
      { summary: [
        L("Forward: x_t = √ᾱ_t x₀ + √(1 − ᾱ_t) ε, jumpable to any t.", "forward: x_t = √ᾱ_t x₀ + √(1 − ᾱ_t) ε กระโดดไปที่ t ใดก็ได้"),
        L("The ELBO-style bound reduces to ‖ε − ε_θ(x_t, t)‖²: train the network to predict the noise.", "bound แบบ ELBO ลดรูปเหลือ ‖ε − ε_θ(x_t, t)‖² คือ train network ให้ทายว่าเติม noise อะไร"),
        L("Sample by starting at N(0, I) and denoising T times; measure with FID (lower) and IS (higher).", "สร้างตัวอย่างโดยเริ่มที่ N(0, I) แล้ว denoise T ครั้ง วัดผลด้วย FID (ต่ำดี) และ IS (สูงดี)"),
      ]},
    ],
  },
  {
    section: PR7,
    title: L("Score functions and SDEs", "Score function และ SDE"),
    blocks: [
      { h: L("What a score function is", "Score function คืออะไร") },
      { code: `score(x) = ∇ₓ log p(x)        'which direction makes x more likely?'

Standard normal p(x) ∝ e^(−x²/2):  log p = −x²/2 + const  →  score = −x
  at x = 2:  score = −2   (points back toward the centre)
  at x = 0:  score = 0    (already at the peak)
For N(μ, σ²): score = −(x − μ)/σ². If x = μ + σε, score = −ε/σ.
→ predicting the noise ε and predicting the score are the same job (DDPM ≡ score model).

Nice property: the normalising constant of p disappears under ∇ log,
so we never need it.`, lang: "text" },
      { h: L("Diffusion as a stochastic differential equation", "Diffusion ในรูปสมการเชิงอนุพันธ์แบบสุ่ม") },
      { code: `dx = f(x, t) dt + g(t) dw
  f = drift (deterministic push),  g = diffusion coefficient (noise size),
  dw = tiny random 'white noise' kicks (Brownian motion)

DDPM's discrete steps  xᵢ = √(1 − βᵢ) xᵢ₋₁ + √βᵢ εᵢ₋₁
become, as the number of steps → ∞:   dx = −½ β(t) x dt + √β(t) dw

Every SDE has a reverse-time SDE:
  dx = [ f(x, t) − g(t)² ∇ₓ log p_t(x) ] dt + g(t) dw
The only unknown is the score ∇ₓ log p_t(x) → train s_θ(x, t) to estimate it.`, lang: "text" },
      { code: `Denoising score matching (we never know p_t itself, but we know p(x_t | x₀)):
  E_{t, x₀, x_t} [ λ(t) ‖ s_θ(x_t, t) − ∇ log p(x_t | x₀) ‖² ],   ∇ log p(x_t|x₀) = −ε/σ
λ(t) = g(t)² ('likelihood weighting') makes it equivalent to the DDPM objective.

Sampling with Euler–Maruyama (start t = T, small negative Δt):
  Δx = [ f(x, t) − g(t)² s_θ(x, t) ] Δt + g(t) √|Δt| ε
  x ← x + Δx,  t ← t + Δt     until t ≈ 0
Predictor–corrector: after each step, refine with a few Langevin (MCMC) steps.`, lang: "text" },
      { summary: [
        L("Score = ∇ log p(x): an arrow toward higher probability; for a Gaussian, −(x − μ)/σ².", "score = ∇ log p(x): ลูกศรชี้ไปทางที่ความน่าจะเป็นสูงขึ้น สำหรับ Gaussian คือ −(x − μ)/σ²"),
        L("Diffusion = forward SDE; generation = reverse SDE, which needs only the score.", "diffusion = SDE ไปข้างหน้า ส่วนการสร้าง = SDE ย้อนกลับ ซึ่งต้องการแค่ score"),
        L("Predicting noise and predicting score are equivalent.", "การทายค่า noise กับการทาย score เทียบเท่ากัน"),
      ]},
    ],
  },
  {
    section: PR7,
    title: L("Flow matching", "Flow matching"),
    blocks: [
      { p: L(
        "Diffusion sampling is a noisy random walk that needs hundreds of small steps ('lost in the fog'), and learning the score is an indirect way to learn how points should move. **Flow matching** learns the **velocity** directly and moves points along smooth, deterministic paths, like a conveyor belt.",
        "การสุ่มของ diffusion เป็นการเดินสุ่มที่มี noise และต้องใช้หลายร้อยก้าวเล็กๆ ('หลงในหมอก') การเรียน score ก็เป็นทางอ้อมในการเรียนว่าจุดควรเคลื่อนอย่างไร **Flow matching** เรียน **ความเร็ว** โดยตรงและพาจุดไปตามเส้นทางที่เรียบและแน่นอน เหมือนสายพานลำเลียง",
      )},
      { code: `Notation (note: opposite direction to diffusion's t)
  t ∈ [0, 1],  x₀ = noise,  x₁ = z = a data sample
  u_t(x)     the velocity field: how fast and which way a point at x moves at time t
  ODE:       dX_t/dt = u_t(X_t)       'position changes at the speed u'
  p_t(x)     the probability path: the distribution of points at time t
Goal: learn v_θ(x, t) so that pushing N(0, I) along it for t = 0 → 1 gives the data.`, lang: "text" },
      { h: L("The loss, and the conditional trick", "Loss และเทคนิคแบบมีเงื่อนไข") },
      { code: `Flow matching loss:  L_FM = E_{t, x_t} ‖ v_θ(x_t, t) − u_t(x_t) ‖²
Problem: the true field u_t over the whole dataset is unknown.

Trick: condition on ONE data point z. Its path and velocity are easy to write down.
  L_CFM = E_{t, z, x_t ~ p_t(·|z)} ‖ v_θ(x_t, t) − u_t(x_t | z) ‖²
Theorem: L_FM = L_CFM + constant (not depending on θ)
→ same gradient, same minimiser. Train on single samples, learn the full field.
(The full field is the average of per-sample fields, weighted by p_t(x|z)p(z)/p_t(x).)`, lang: "text" },
      { h: L("The optimal-transport (straight-line) path", "เส้นทาง optimal transport (เส้นตรง)") },
      { code: `x_t = t·z + (1 − t)·x₀            straight line from noise x₀ to data z
u_t = dx_t/dt = z − x₀              constant speed, straight direction
p_t(x | z) = N(t·z, (1 − t)² I)

L_CFM = E ‖ v_θ(t·z + (1 − t)·x₀, t) − (z − x₀) ‖²

1-D example: noise x₀ = −1, data z = 3 → velocity 4 everywhere on the path
  t = 0.25: x = 0.75·(−1) + 0.25·3 = 0
Euler sampling with n = 4 steps (h = 0.25), perfect velocity 4:
  −1 → 0 → 1 → 2 → 3        (straight paths → few steps are enough)`, lang: "text" },
      { code: `Training (OT path)                     Sampling (Euler)
for each mini-batch:                   t = 0, h = 1/n, X ~ N(0, I)
  z ~ data, t ~ U[0,1], ε ~ N(0, I)    for i in 1..n:
  x = t·z + (1 − t)·ε                    X = X + h · v_θ(X, t)
  loss = ‖v_θ(x, t) − (z − ε)‖²          t = t + h
  update θ                             return X`, lang: "text" },
      { list: [
        L("**Diffusion (variance-preserving) path** in flow-matching form: works, but trajectories 'overshoot' and curve back, and finite-time noising never reaches exactly pure noise.", "**เส้นทาง diffusion (variance-preserving)** ในรูป flow matching ใช้ได้ แต่เส้นทาง 'เลยเป้า' แล้วโค้งกลับ และการเติม noise ในเวลาจำกัดไม่เคยถึง noise ล้วนพอดี"),
        L("An optimal per-sample (conditional) field doesn't guarantee straight paths for the full (marginal) field.", "field ต่อตัวอย่าง (แบบมีเงื่อนไข) ที่ดีที่สุด ไม่ได้รับประกันว่า field รวม (marginal) จะเป็นเส้นตรง"),
        L("For Gaussian paths, velocity and score are linked: u_t = (α̇/α)x + (α̇β²/α − β̇β)·∇ log p_t — so flow models and diffusion models are two views of one family.", "สำหรับเส้นทางแบบ Gaussian ความเร็วกับ score เชื่อมกัน: u_t = (α̇/α)x + (α̇β²/α − β̇β)·∇ log p_t ดังนั้น flow model กับ diffusion model คือสองมุมของตระกูลเดียวกัน"),
        L("**Mean Flows:** model the average velocity over an interval instead of the instantaneous one → good images in very few steps.", "**Mean Flows:** model ความเร็วเฉลี่ยตลอดช่วงแทนความเร็ว ณ ขณะหนึ่ง → ได้ภาพดีในไม่กี่ก้าว"),
      ]},
      { summary: [
        L("Flow matching regresses a velocity field: ‖v_θ − u‖².", "flow matching ทำ regression กับ velocity field: ‖v_θ − u‖²"),
        L("Conditioning on one sample makes the target tractable without changing the gradient.", "การกำหนดเงื่อนไขด้วยตัวอย่างเดียวทำให้คำนวณเป้าหมายได้ โดยไม่เปลี่ยน gradient"),
        L("OT path: x_t = tz + (1 − t)x₀, target z − x₀; sample with a few Euler steps.", "เส้นทาง OT: x_t = tz + (1 − t)x₀ เป้าหมาย z − x₀ และสุ่มด้วย Euler ไม่กี่ก้าว"),
      ]},
    ],
  },
  {
    section: PR7,
    title: L("Steering generation and LoRA", "การบังคับทิศทางการสร้างและ LoRA") ,
    blocks: [
      { h: L("Classifier-free guidance (CFG)", "Classifier-free guidance (CFG)") },
      { code: `Goal: sample from p(x | y) (y = a prompt or class), and follow y MORE strongly.

Bayes:  ∇ log p(x|y) = ∇ log p(x) + ∇ log p(y|x)        (∇ log p(y) = 0: no x in it)
        conditional  = unconditional + 'classifier' push
Boost the classifier push by w > 1:   ∇ log p(x) + w·∇ log p(y|x)
Replace the classifier term with (conditional − unconditional) and use ε ∝ −score:
  ε̃(x, y) = (1 − w)·ε(x) + w·ε(x, y)  =  ε(x) + w·(ε(x, y) − ε(x))

ε(x) = 0.2 (no prompt), ε(x, y) = 0.5 (with prompt), w = 3
  ε̃ = 0.2 + 3·(0.5 − 0.2) = 1.1      → go 3× further in the prompt's direction

Flow matching, same algebra:  ũ_t(x|y) = (1 − w)·u_t(x) + w·u_t(x|y)`, lang: "text" },
      { list: [
        L("No separate classifier is needed (hard to train on noisy x_t). One network does both: during training, drop the condition (replace y with ∅) with probability η, e.g. 10%; at sampling, the 'unconditional' prediction is ε(x, y = ∅).", "ไม่ต้องมี classifier แยก (ซึ่ง train บน x_t ที่มี noise ได้ยาก) network เดียวทำทั้งสองอย่าง: ระหว่าง train ให้ทิ้งเงื่อนไข (แทน y ด้วย ∅) ด้วยความน่าจะเป็น η เช่น 10% และตอนสุ่ม ค่าทาย 'ไม่มีเงื่อนไข' คือ ε(x, y = ∅)"),
        L("Higher w follows the prompt more closely but reduces diversity.", "w สูงขึ้นทำตาม prompt มากขึ้น แต่ความหลากหลายลดลง"),
      ]},
      { h: L("Text-to-image systems", "ระบบข้อความเป็นภาพ") },
      { code: `DALL-E 2         text → CLIP text encoder → prior → CLIP image embedding → image decoder
Latent diffusion (Stable Diffusion): run diffusion in a compressed latent space,
                 condition on text with cross-attention
                 512×512×3 = 786,432 numbers → 64×64×4 = 16,384 latents (48× smaller)
SDXL             base + refiner
DiT              Transformer instead of U-Net; conditioning via adaptive norm (AdaIN-style)
SD3 (MM-DiT)     separate weights for image and text tokens, attending to each other
FLUX + LADD      adversarial distillation in latent space → good images in few steps`, lang: "text" },
      { h: L("Parameter-efficient fine-tuning: LoRA", "Parameter-efficient fine-tuning: LoRA") },
      { code: `Freeze the pretrained W₀ (d × d). Learn a low-rank update:
  ΔW = B·A,   B is d × r,  A is r × d,   r ≪ d
  h = W₀x + (α/r)·B·A·x

d = 4096, r = 8:
  full ΔW:  4096 · 4096   = 16,777,216 parameters
  LoRA:     2 · 4096 · 8  =     65,536 parameters   (0.39%)

Initialise A random, B = 0 → ΔW = 0 at the start: the model begins exactly
as the pretrained one. α/r acts like a learning-rate scale, so changing r
needs less re-tuning. One small LoRA file per style or person.`, lang: "text" },
      { list: [
        L("Other PEFT methods: **prefix tuning** (learn extra tokens prepended to the input) and **adapters** (small bottleneck layers inserted into the network).", "PEFT แบบอื่น: **prefix tuning** (เรียน token เพิ่มที่ต่อหน้า input) และ **adapter** (layer คอขวดเล็กๆ ที่แทรกเข้าไปใน network)"),
        L("The trilemma again: GANs are fast but cover fewer modes, diffusion is stable but slow; flow matching, rectified flows and distillation aim for the middle.", "trilemma อีกครั้ง: GAN เร็วแต่ครอบคลุม mode น้อย diffusion เสถียรแต่ช้า ส่วน flow matching, rectified flow และ distillation พยายามอยู่ตรงกลาง"),
      ]},
      { summary: [
        L("CFG: ε̃ = ε(x) + w(ε(x, y) − ε(x)); train with the condition randomly dropped.", "CFG: ε̃ = ε(x) + w(ε(x, y) − ε(x)) และ train โดยสุ่มทิ้งเงื่อนไข"),
        L("Latent diffusion works in a 48× smaller latent space with cross-attention to text.", "latent diffusion ทำงานใน latent space ที่เล็กกว่า 48 เท่า และใช้ cross-attention กับข้อความ"),
        L("LoRA: W₀x + (α/r)BAx with B = 0 at init; ~0.4% of the parameters for r = 8, d = 4096.", "LoRA: W₀x + (α/r)BAx โดย B = 0 ตอนเริ่ม ใช้ parameter ~0.4% เมื่อ r = 8, d = 4096"),
      ]},
    ],
  },
];
