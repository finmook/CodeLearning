import { L, type Lesson } from "../types";

export const PR8 = L("Reinforcement learning & LLMs", "Reinforcement learning และ LLM");

/** Section 8 of Pattern Recognition: L12 reinforcement learning and L13 large language models. */
export const rlLessons: Lesson[] = [
  {
    section: PR8,
    title: L("Reinforcement learning: MDPs, values and Q-learning", "Reinforcement learning: MDP, value และ Q-learning"),
    blocks: [
      { p: L(
        "In RL an **agent** acts in an **environment** and gets **rewards**. Unlike supervised learning there are no labels saying what to do, only a goal (maximise total reward); decisions are sequential (today's action changes tomorrow's state); there is no fixed train/test set; and the agent must learn **actively** by interacting. Uses: games (AlphaGo, Dota 2), robotics, trading, data-centre control, ads and recommenders, chemistry, and RLHF for ChatGPT.",
        "ใน RL **agent** ลงมือทำใน **environment** และได้ **reward** ต่างจาก supervised learning ตรงที่ไม่มี label บอกว่าต้องทำอะไร มีแค่เป้าหมาย (ทำ reward รวมให้มากที่สุด) การตัดสินใจเป็นลำดับ (การกระทำวันนี้เปลี่ยน state วันพรุ่งนี้) ไม่มีชุด train/test ตายตัว และ agent ต้องเรียนแบบ **active** ด้วยการลงมือ การใช้งาน: เกม (AlphaGo, Dota 2), หุ่นยนต์, การเทรด, การควบคุม data centre, โฆษณาและระบบแนะนำ, เคมี และ RLHF ของ ChatGPT",
      )},
      { h: L("Markov decision process (MDP)", "Markov decision process (MDP)") },
      { code: `(S, A, P, R, γ)
S  states             A  actions
P  transition probabilities  P(s' | s, a): the world can be random
R  reward function
γ  discount factor in [0, 1]: how much future reward is worth today

Loop: observe s_t → take a_t → get r_{t+1} and s_{t+1} → repeat
Markov property: the next state depends only on (s_t, a_t), not on older history.
  fully observable: a Go board, or the last few Atari frames stacked
  partially observable: 'fog of war' in strategy games → needs memory`, lang: "text" },
      { h: L("Policy and return", "Policy และ return") },
      { code: `Policy π: state → action
  deterministic a = π(s)        stochastic a ~ π(a | s)

Return from time t:  G_t = r_t + γ r_{t+1} + γ² r_{t+2} + … = Σ γ^k r_{t+k}
γ < 1 keeps the infinite sum finite and prefers sooner rewards.

Rewards 1, 0, 0, 10 with γ = 0.9:
  G = 1 + 0.9·0 + 0.81·0 + 0.729·10 = 8.29
Objective: J(π) = E_π[G], the EXPECTED return (one rollout is one noisy sample).`, lang: "text" },
      { h: L("Value functions", "Value function") },
      { code: `V^π(s)    = E_π[G_t | s_t = s]               'how good is this state under π?'
Q^π(s, a) = E_π[G_t | s_t = s, a_t = a]      'how good is this action here?'
V^π(s) = Q^π(s, π(s))

Optimal:  V*(s) = max_π V^π(s)
          π*(s) = argmax_a Q*(s, a)          know Q* → just pick the best action

Bellman equation:  Q(s, a) = r + γ · max_b Q(s', b)
'value here = reward now + discounted value of the best next move'`, lang: "text" },
      { h: L("Two ways to estimate Q", "สองวิธีประมาณ Q") },
      { code: `Monte-Carlo: play to the end, use the real return
  Q(s, a) ≈ r₀ + γ r₁ + γ² r₂ + … + γⁿ rₙ
  unbiased, but HIGH variance (randomness piles up over the whole episode)

Bootstrap / temporal difference (TD): one step, then trust your own estimate
  Q(s, a) ≈ r₀ + γ max_b Q(s', b)
  LOW variance (one random step), but biased (your Q is still wrong early on)`, lang: "text" },
      { h: L("Tabular Q-learning update", "การ update ของ Q-learning แบบตาราง") },
      { code: `Q(s, a) ← Q(s, a) + η · [ r + γ max_b Q(s', b) − Q(s, a) ]
                            └──── TD target ────┘
                        └────────── TD error ──────────┘
η = learning rate

Q(s, a) = 2, reward r = 1, γ = 0.9, best next Q = 5, η = 0.5
  target = 1 + 0.9·5 = 5.5
  error  = 5.5 − 2   = 3.5
  new Q  = 2 + 0.5·3.5 = 3.75

Exploration (ε-greedy): with probability ε take a random action,
otherwise the current best. Without it the agent never discovers better moves.`, lang: "text" },
      { summary: [
        L("MDP = (S, A, P, R, γ); return G = Σ γᵏ r; the goal is the expected return.", "MDP = (S, A, P, R, γ) return G = Σ γᵏ r และเป้าหมายคือ expected return"),
        L("Q(s, a) = expected return after taking a in s; π* = argmax_a Q*.", "Q(s, a) = expected return หลังทำ a ใน s และ π* = argmax_a Q*"),
        L("Monte-Carlo: unbiased, high variance. TD: biased, low variance. Explore with ε-greedy.", "Monte-Carlo: ไม่มี bias แต่ variance สูง TD: มี bias แต่ variance ต่ำ และสำรวจด้วย ε-greedy"),
      ]},
    ],
  },
  {
    section: PR8,
    title: L("Deep RL: DQN, policy gradients and PPO", "Deep RL: DQN, policy gradient และ PPO"),
    blocks: [
      { h: L("Deep Q-networks", "Deep Q-network") },
      { p: L(
        "A table of Q-values is impossible when states are images. Use a **function approximator**: a neural network Q(s, a; θ) that takes the screen and outputs one Q-value per action. Learning becomes searching for θ.",
        "ตาราง Q-value ใช้ไม่ได้เมื่อ state เป็นภาพ ให้ใช้ **function approximator** คือ neural network Q(s, a; θ) ที่รับภาพหน้าจอแล้วให้ Q-value หนึ่งค่าต่อ action การเรียนรู้จึงกลายเป็นการหา θ",
      )},
      { code: `TD error   = r_t + γ max_b Q_θ(s_{t+1}, b) − Q_θ(s_t, a_t)
DQN loss   L(θ) = ( TD error )²        minimise with SGD
(the Bellman equation says this should be 0 when Q is correct)`, lang: "text" },
      { h: L("Policy gradients: learn the policy directly", "Policy gradient: เรียน policy โดยตรง") },
      { p: L(
        "Instead of deriving actions from argmax Q, a network outputs action probabilities π_θ(a|s). This handles **continuous actions** (argmax over infinitely many actions is hard) and gives **stochastic** policies. Objective: J(θ) = E[G | s₀].",
        "แทนที่จะหา action จาก argmax Q ให้ network ให้ความน่าจะเป็นของ action π_θ(a|s) โดยตรง วิธีนี้รับมือ **action ต่อเนื่อง** ได้ (หา argmax บน action นับไม่ถ้วนยาก) และให้ policy แบบ **สุ่ม** objective: J(θ) = E[G | s₀]",
      )},
      { code: `The REINFORCE (log-derivative) trick:
  ∇p = p · ∇log p          (because ∇log p = ∇p / p)
  ∇J(θ) = E_π[ ∇θ log π_θ(a | s) · Q(s, a) ]

Read it: sample actions with the current policy; for each one,
push up its log-probability in proportion to how good it turned out (Q).
  Q high  → make that action more likely
  Q low   → make it less likely
We only need samples of the reward — the environment doesn't have to be differentiable.`, lang: "text" },
      { h: L("Baselines and the advantage", "Baseline และ advantage") },
      { code: `Problem: if every Q is positive, every sampled action gets pushed up → very noisy.
Subtract a baseline b(s) (doesn't change the expected gradient):
  A(s, a) = Q(s, a) − V(s)      the ADVANTAGE: better or worse than average here?
  ∇J = E[ A(s, a) · ∇ log π_θ(a | s) ]        (advantage actor-critic, A2C)

State s, two actions with Q(left) = 10, Q(right) = 6, policy 50/50 → V(s) = 8
  A(left) = +2 (push up),   A(right) = −2 (push down)
Without the baseline both would be pushed up (by 10 and 6).`, lang: "text" },
      { code: `Entropy bonus for exploration:  ∇J → ∇J + ∇H(π),   H = −Σ π log π
  π = (0.5, 0.5):    H = 0.69   (open-minded)
  π = (0.99, 0.01):  H = 0.06   (over-confident → small bonus, so it's discouraged)`, lang: "text" },
      { h: L("TRPO and PPO: don't change the policy too much", "TRPO และ PPO: อย่าเปลี่ยน policy มากเกินไป") },
      { code: `One bad batch can wreck the policy. TRPO: constrain KL(π_new ‖ π_old) ≤ ε (complicated).
PPO clips instead:
  r_t(θ) = π_θ(a|s) / π_old(a|s)               the probability ratio
  L_CLIP = E[ min( r_t·A_t,  clip(r_t, 1−ε, 1+ε)·A_t ) ]       ε ≈ 0.2

A = +2, ratio grew to 1.5:   min(1.5·2, 1.2·2) = min(3.0, 2.4) = 2.4
  → no extra reward for pushing beyond 1.2
A = −2, ratio fell to 0.5:   min(0.5·(−2), 0.8·(−2)) = min(−1.0, −1.6) = −1.6
  → no extra reward for pushing below 0.8
PPO is a default in industry (used by OpenAI).`, lang: "text" },
      { h: L("Ways to classify RL algorithms", "วิธีจำแนกอัลกอริทึม RL") },
      { list: [
        L("**Off-policy** (Q-learning): can learn from data produced by any policy → reuse old experience (replay buffer) or expert data; sample-efficient.", "**Off-policy** (Q-learning): เรียนจากข้อมูลที่ policy ใดก็ได้สร้าง → ใช้ประสบการณ์เก่าซ้ำ (replay buffer) หรือข้อมูลผู้เชี่ยวชาญได้ ประหยัดข้อมูล"),
        L("**On-policy** (policy gradient, PPO): data must come from the current policy and is discarded after each update; sample-inefficient.", "**On-policy** (policy gradient, PPO): ข้อมูลต้องมาจาก policy ปัจจุบัน และถูกทิ้งหลังทุกการ update ใช้ข้อมูลเปลือง"),
        L("**Model-free:** learn by trial and error without knowing P or R. **Model-based:** learn or use a model of the world and plan with it (AlphaGo knows Go's rules exactly). Very sample-efficient if model uncertainty is handled well, which is hard.", "**Model-free:** เรียนจากการลองผิดลองถูกโดยไม่รู้ P หรือ R **Model-based:** เรียนหรือใช้ model ของโลกแล้ววางแผน (AlphaGo รู้กฎหมากล้อมแน่นอน) ประหยัดข้อมูลมากถ้าจัดการความไม่แน่นอนของ model ได้ดี ซึ่งยาก"),
      ]},
      { h: L("Why RL is hard", "ทำไม RL ยาก") },
      { list: [
        L("Data-hungry (millions of interactions; AlphaGo Zero used ~300,000× AlexNet's compute) and sensitive to random seeds.", "กินข้อมูลมาก (การโต้ตอบเป็นล้านครั้ง AlphaGo Zero ใช้กำลังคำนวณ ~300,000 เท่าของ AlexNet) และไวต่อ random seed"),
        L("**Credit assignment:** the reward at t = 10 may be caused by the action at t = 0.", "**Credit assignment:** reward ที่ t = 10 อาจเกิดจาก action ที่ t = 0"),
        L("**Sparse rewards** make learning nearly impossible; fixes include curiosity, curricula and hierarchical RL.", "**reward ที่นานๆ มาที** ทำให้แทบเรียนไม่ได้ วิธีแก้ได้แก่ curiosity, curriculum และ hierarchical RL"),
        L("**Reward gaming:** CoastRunners' boat looped forever collecting power-ups instead of finishing; an LLM sounding confident when wrong is a similar effect.", "**Reward gaming:** เรือใน CoastRunners วนเก็บ power-up ไปเรื่อยๆ แทนที่จะเข้าเส้นชัย LLM ที่ตอบมั่นใจทั้งที่ผิดก็คล้ายกัน"),
      ]},
      { summary: [
        L("DQN minimises the squared TD error with a neural Q-function.", "DQN ลด TD error กำลังสองด้วย Q-function ที่เป็น neural network"),
        L("Policy gradient: E[A · ∇log π]; the advantage A = Q − V reduces variance.", "policy gradient: E[A · ∇log π] และ advantage A = Q − V ลด variance"),
        L("PPO clips the ratio π_new/π_old to [1 − ε, 1 + ε] to keep updates safe.", "PPO ตัดอัตราส่วน π_new/π_old ให้อยู่ใน [1 − ε, 1 + ε] เพื่อให้การ update ปลอดภัย"),
      ]},
    ],
  },
  {
    section: PR8,
    title: L("Large language models and scaling laws", "Large language model และ scaling law"),
    blocks: [
      { p: L(
        "For text, the winning generative method is plain **autoregressive** prediction with cross-entropy, not GANs, VAEs or (mostly) diffusion: it scales extremely well with data. The model learns P(next token | everything before).",
        "สำหรับข้อความ วิธี generative ที่ชนะคือการทำนายแบบ **autoregressive** ธรรมดาด้วย cross-entropy ไม่ใช่ GAN, VAE หรือ (ส่วนใหญ่) diffusion เพราะขยายตามข้อมูลได้ดีมาก model เรียน P(token ถัดไป | ทุกอย่างก่อนหน้า)",
      )},
      { code: `P(sentence) = P(w₁) · P(w₂ | w₁) · P(w₃ | w₁ w₂) · …     (chain rule of probability)

'the cat sat':  P(the) = 0.1, P(cat | the) = 0.05, P(sat | the cat) = 0.3
  P = 0.1 · 0.05 · 0.3 = 0.0015
Training loss = −Σ log P(correct next token)
  = −(log 0.1 + log 0.05 + log 0.3) = 2.30 + 3.00 + 1.20 = 6.50

Teacher forcing: during training, feed the TRUE previous tokens, not the model's
own guesses, so every position can be trained in parallel.`, lang: "text" },
      { h: L("Emergent abilities and in-context learning", "ความสามารถที่โผล่ขึ้นมาและ in-context learning") },
      { list: [
        L("**Emergent abilities:** skills that are near zero in small models and jump up past a size threshold (modular arithmetic, unscrambling words, Persian QA).", "**Emergent abilities:** ทักษะที่แทบเป็นศูนย์ใน model เล็ก แล้วกระโดดขึ้นเมื่อเกินขนาดหนึ่ง (เลขคณิตแบบ modular, เรียงตัวอักษรใหม่, ถามตอบภาษาเปอร์เซีย)"),
        L("**In-context learning (GPT-3):** put a task description and a few examples in the prompt — zero-, one- or few-shot — with no weight updates.", "**In-context learning (GPT-3):** ใส่คำอธิบายงานและตัวอย่างไม่กี่ตัวใน prompt — zero-, one- หรือ few-shot — โดยไม่ต้องปรับ weight"),
        L("A general model's few-shot accuracy is often only on par with a small model fine-tuned for that one task (GPT-3 few-shot ≈ fine-tuned BERT-Large).", "accuracy แบบ few-shot ของ model ทั่วไปมักแค่พอๆ กับ model เล็กที่ fine-tune เฉพาะงานนั้น (GPT-3 few-shot ≈ BERT-Large ที่ fine-tune แล้ว)"),
      ]},
      { h: L("Scaling laws", "Scaling law") },
      { code: `Kaplan (OpenAI, 2020)
  performance follows smooth power laws in model size, data and compute (straight
  lines on log–log plots); width/depth matter much less than scale
  bigger models are more sample-efficient; ~1.7 tokens per parameter

Chinchilla (DeepMind, 2022): scale model and data EQUALLY → ~20 tokens per parameter
  L̂(N, D) = E + A / N^α + B / D^β
    N = parameters, D = training tokens, E = irreducible loss (noise),
    A, B, α, β fitted constants. Both terms shrink as you grow N or D.

Chinchilla 70B params × 20 = 1.4 trillion tokens
Gopher 280B params on 300B tokens ≈ 1 token per parameter (under-trained)
Training compute ≈ 6·N·D FLOPs (common rule of thumb):
  Chinchilla 6·70e9·1.4e12 ≈ 5.9e23    Gopher 6·280e9·300e9 ≈ 5.0e23
→ about the same compute, but the smaller, longer-trained Chinchilla wins.`, lang: "text" },
      { summary: [
        L("LLMs learn P(next token | history); loss = −Σ log P(correct token); teacher forcing in training.", "LLM เรียน P(token ถัดไป | ประวัติ) loss = −Σ log P(token ที่ถูก) และใช้ teacher forcing ตอน train"),
        L("Bigger models show emergent abilities and few-shot in-context learning.", "model ใหญ่ขึ้นแสดง emergent ability และ in-context learning แบบ few-shot"),
        L("Chinchilla: ~20 tokens per parameter; L = E + A/N^α + B/D^β.", "Chinchilla: ~20 token ต่อ parameter และ L = E + A/N^α + B/D^β"),
      ]},
    ],
  },
  {
    section: PR8,
    title: L("Alignment: SFT, RLHF, DPO and GRPO", "Alignment: SFT, RLHF, DPO และ GRPO"),
    blocks: [
      { p: L(
        "A pre-trained model is a 'stochastic parrot': it continues text in the most probable way, not the most helpful way. **Alignment** makes it follow user intent. Options: prompt engineering, light fine-tuning (LoRA), and preference learning.",
        "model ที่ pre-train แล้วเป็นเหมือน 'นกแก้วสุ่มคำ' มันต่อข้อความในแบบที่น่าจะเป็นที่สุด ไม่ใช่แบบที่มีประโยชน์ที่สุด **Alignment** ทำให้มันทำตามเจตนาของผู้ใช้ ทางเลือกได้แก่ prompt engineering, fine-tuning แบบเบา (LoRA) และ preference learning",
      )},
      { code: `InstructGPT / ChatGPT pipeline
  0. Pre-train: next-token prediction on huge text
  1. SFT (instruction tuning): next-token prediction on curated question → good answer pairs
  2. Reward model: learn to score answers from human preference rankings
  3. RLHF: optimise the SFT model against the reward model with PPO

Instruction data: human-written, distilled from a stronger model (Alpaca),
self-instruct (the LLM writes its own prompts), Thai sets (OpenThaiGPT, WangchanX).`, lang: "text" },
      { h: L("Training the reward model", "การ train reward model") },
      { code: `Humans rank several answers to the same prompt → pairs (chosen y_w, rejected y_l).
L_R = −E[ log σ( r(x, y_w) − r(x, y_l) ) ]       σ = sigmoid

r(chosen) = 2.0, r(rejected) = 0.5:  σ(1.5)  = 0.82 → loss 0.20  (ranked correctly)
r(chosen) = 0.5, r(rejected) = 2.0:  σ(−1.5) = 0.18 → loss 1.70  (ranked wrong)
Only the DIFFERENCE matters: 'chosen should score higher than rejected'.
Verifiable tasks (maths, code with tests) can use the checker as the reward (DeepSeek R1).`, lang: "text" },
      { h: L("RLHF with a KL leash", "RLHF พร้อมสายจูง KL") },
      { code: `per-token reward  r_t = r_φ(q, o_≤t) − β · log( π_θ(o_t | …) / π_ref(o_t | …) )
The second term punishes drifting away from the SFT model π_ref
(prevents reward hacking and gibberish that fools the reward model).

β = 0.1, the new model gives a token 0.5 where the reference gave 0.1:
  penalty = 0.1 · log(0.5/0.1) = 0.1 · 1.61 = 0.16

Why RL at all? You can't write down every good answer for open-ended tasks;
RL can find answers better than any demonstration (AlphaGo's move 37,
DeepSeek's 'aha moment').`, lang: "text" },
      { h: L("DPO: skip the reward model", "DPO: ข้ามขั้น reward model") },
      { code: `L_DPO = −E[ log σ( β log(π_θ(y_w|x)/π_ref(y_w|x)) − β log(π_θ(y_l|x)/π_ref(y_l|x)) ) ]

Compare with the reward-model loss: β·log(π_θ/π_ref) plays the role of r.
'Raise the chosen answer's probability (relative to the reference) more than the rejected one's.'
Derived from the RLHF objective assuming pairwise (Bradley–Terry) preferences.
Off-policy: trains on a fixed preference dataset → simple, no sampling.`, lang: "text" },
      { h: L("GRPO: group-relative advantages", "GRPO: advantage เทียบกับกลุ่ม") },
      { code: `PPO needs a value network to compute the baseline. GRPO doesn't:
sample G answers to the same question and compare them with each other.
  Âᵢ = (rᵢ − mean(r)) / std(r)
Objective: like PPO's clipped ratio, averaged over the group and tokens,
minus β·KL(π_θ ‖ π_ref).

G = 4 answers, rewards (1 = correct) 1, 0, 0, 1
  mean 0.5, std 0.5 → Â = +1, −1, −1, +1
All four correct (1, 1, 1, 1): std = 0 → no signal (nothing to compare).

Dr. GRPO: remove the 1/|oᵢ| length normalisation and the std division
  Â = rᵢ − mean(r) → +0.5, −0.5, −0.5, +0.5
  (GRPO's version favours short correct answers, under-penalises long wrong ones,
   and over-weights very easy or very hard questions where std is small)`, lang: "text" },
      { list: [
        L("**On-policy:** PPO, GRPO — learn from the current model's own samples. **Off-policy:** DPO — fixed preference data.", "**On-policy:** PPO, GRPO — เรียนจากตัวอย่างที่ model ปัจจุบันสร้างเอง **Off-policy:** DPO — ข้อมูล preference ตายตัว"),
        L("Distilling a stronger model's answers is off-policy too; **on-policy distillation (SDFT)** builds labels closer to what the student itself would say ('students learn better from peers').", "การกลั่นคำตอบจาก model ที่เก่งกว่าก็เป็น off-policy เช่นกัน **on-policy distillation (SDFT)** สร้าง label ที่ใกล้กับสิ่งที่นักเรียนจะพูดเอง ('นักเรียนเรียนจากเพื่อนได้ดีกว่า')"),
      ]},
      { summary: [
        L("Pipeline: pre-train → SFT → reward model → RLHF (PPO with a KL penalty).", "ขั้นตอน: pre-train → SFT → reward model → RLHF (PPO พร้อม KL penalty)"),
        L("Reward model loss −log σ(r_w − r_l); DPO uses β·log(π/π_ref) as an implicit reward.", "loss ของ reward model −log σ(r_w − r_l) ส่วน DPO ใช้ β·log(π/π_ref) เป็น reward แฝง"),
        L("GRPO: advantage = (r − group mean)/std, no value network; Dr. GRPO drops the std and length terms.", "GRPO: advantage = (r − ค่าเฉลี่ยกลุ่ม)/std ไม่ต้องมี value network ส่วน Dr. GRPO ตัด std และพจน์ความยาวออก"),
      ]},
    ],
  },
  {
    section: PR8,
    title: L("RAG, agents and serving LLMs", "RAG, agent และการให้บริการ LLM"),
    blocks: [
      { h: L("Retrieval-augmented generation (RAG)", "Retrieval-augmented generation (RAG)") },
      { code: `query → retriever finds the most relevant documents → LLM answers using them
Fewer hallucinations, and knowledge can be updated without retraining.
Retrieval is often vector search: cosine similarity between the query embedding
and document embeddings (lesson 4). For Thai keyword (sparse) search,
word segmentation matters because Thai has no spaces between words.`, lang: "text" },
      { h: L("Reasoning, tools and agents", "Reasoning, tool และ agent") },
      { list: [
        L("**Reasoning models** (o1, Gemini 2.5) are trained to plan with hidden chain-of-thought before answering. Adding 'think step by step' to a non-reasoning model can even hurt.", "**Reasoning model** (o1, Gemini 2.5) ถูก train ให้วางแผนด้วย chain-of-thought ที่ซ่อนไว้ก่อนตอบ การใส่ 'think step by step' ให้ model ที่ไม่ใช่ reasoning อาจทำให้แย่ลง"),
        L("**Tool use:** the model emits a special token (e.g. a search call), generation pauses, the tool runs, and the result is inserted into the context.", "**Tool use:** model ปล่อย token พิเศษ (เช่น เรียกค้นหา) การสร้างหยุดชั่วคราว tool ทำงาน แล้วผลลัพธ์ถูกแทรกเข้าบริบท"),
        L("**MCP** (Model Context Protocol) standardises tool descriptions and input/output formats; **Skills** add operating instructions loaded only when needed to save tokens.", "**MCP** (Model Context Protocol) ทำให้คำอธิบาย tool และรูปแบบ input/output เป็นมาตรฐาน ส่วน **Skills** เพิ่มคำแนะนำการทำงานที่โหลดเมื่อจำเป็นเท่านั้น เพื่อประหยัด token"),
        L("**Multi-agent systems:** a single agent suffers from too many tools and too little context; a supervisor (or hierarchy of supervisors) routes work to specialised sub-agents.", "**Multi-agent system:** agent ตัวเดียวมีปัญหา tool เยอะเกินและบริบทไม่พอ ผู้ควบคุม (หรือลำดับชั้นของผู้ควบคุม) จะส่งงานไปให้ sub-agent ที่เชี่ยวชาญ"),
        L("**Multimodal LLMs:** turn images/audio/video into token-like vectors; usually trained text → vision/audio → combined (some, like Qwen 3.5, natively).", "**Multimodal LLM:** แปลงภาพ/เสียง/วิดีโอเป็น vector ที่คล้าย token ปกติ train ข้อความ → ภาพ/เสียง → รวมกัน (บางตัว เช่น Qwen 3.5 รวมตั้งแต่ต้น)"),
      ]},
      { h: L("The KV cache", "KV cache") },
      { code: `Causal attention: a new token attends to itself and all past tokens.
Past tokens' K and V never change → cache them.
No need to keep past Q: past tokens never query the future.

memory = 2 × layers × KV-heads × head_dim × tokens × bytes
  32 layers, 8 KV heads (GQA), head_dim 128, 32,768 tokens, fp16:
  2·32·8·128·32768·2 bytes = 4 GiB for ONE long conversation`, lang: "text" },
      { h: L("Prefill vs decode", "Prefill กับ decode") },
      { code: `Prefill  process the whole prompt at once, in parallel     → compute-bound
Decode   one token at a time; each step reloads all weights
         and the KV cache from memory                          → memory-bandwidth-bound`, lang: "text" },
      { h: L("Cutting cost", "การลดต้นทุน") },
      { list: [
        L("**Prompt caching:** reuse the processed prefix (system prompt, RAG documents) across calls; APIs charge much less for cached input tokens.", "**Prompt caching:** ใช้ส่วนต้นที่ประมวลผลแล้ว (system prompt, เอกสาร RAG) ซ้ำข้ามการเรียก API คิดราคา input token ที่ cache ถูกกว่ามาก"),
        L("**Cap the thinking budget** of reasoning models.", "**จำกัดงบการคิด** ของ reasoning model"),
        L("**Model routing:** easy questions to small cheap models, hard ones to big reasoning models.", "**Model routing:** คำถามง่ายส่งให้ model เล็กราคาถูก คำถามยากส่งให้ reasoning model ตัวใหญ่"),
        L("**Doc2LoRA:** turn a static document into a LoRA weight update instead of stuffing it into the context.", "**Doc2LoRA:** เปลี่ยนเอกสารที่ไม่เปลี่ยนแปลงเป็น LoRA weight update แทนการยัดลงในบริบท"),
      ]},
      { summary: [
        L("RAG retrieves documents (often by embedding similarity) and grounds the answer in them.", "RAG ดึงเอกสาร (มักด้วยความคล้ายของ embedding) แล้วให้คำตอบอิงจากเอกสารนั้น"),
        L("KV cache = 2·layers·KV-heads·head_dim·tokens·bytes; it dominates long-context memory.", "KV cache = 2·layers·KV-heads·head_dim·tokens·bytes และกินหน่วยความจำส่วนใหญ่ในบริบทยาว"),
        L("Prefill is compute-bound, decode is memory-bound; cache prompts and route by difficulty.", "prefill ติดที่กำลังคำนวณ decode ติดที่หน่วยความจำ ให้ cache prompt และเลือก model ตามความยาก"),
      ]},
    ],
  },
];
