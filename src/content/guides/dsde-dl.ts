import { L, type Lesson } from "../types";

const DS = L("Data Science", "Data Science");

/** Data Science section, part 2: deep learning, transformers, generative AI. */
export const dlLessons: Lesson[] = [
  {
    section: DS,
    title: L("Deep learning and CNNs for images", "Deep learning และ CNN สำหรับภาพ"),
    blocks: [
      { p: L(
        "Classic ML needs a table of hand-made features. **Deep learning** stacks many layers and learns the features itself, as a hierarchy where each layer turns its input into a more abstract representation: edges → shapes → parts (eye, nose) → a face. It took off around 2012 because of **big data** (deep networks keep improving with more data), **GPUs** (training big models became practical) and better training tricks. On the ImageNet challenge, error rates fell from the SVM era through AlexNet, VGG, GoogLeNet and ResNet to below human performance.",
        "ML แบบดั้งเดิมต้องมีตารางของ feature ที่คนสร้างเอง **deep learning** ซ้อน layer หลายชั้นแล้วเรียนรู้ feature เอง เป็นลำดับชั้นที่แต่ละ layer เปลี่ยน input เป็นตัวแทนที่นามธรรมขึ้น: ขอบ → รูปทรง → ส่วนประกอบ (ตา จมูก) → ใบหน้า มันเริ่มรุ่งราวปี 2012 เพราะ **big data** (network ลึกยิ่งดีขึ้นเมื่อข้อมูลมากขึ้น), **GPU** (ทำให้ train model ใหญ่ได้จริง) และเทคนิคการ train ที่ดีขึ้น บน ImageNet challenge อัตราผิดลดลงจากยุค SVM ผ่าน AlexNet, VGG, GoogLeNet และ ResNet จนต่ำกว่ามนุษย์",
      )},
      { h: L("An image is an array", "ภาพคือ array") },
      { code: `import matplotlib.image as mpimg
img = mpimg.imread("monument.png")   # shape (350, 449, 3): height, width, RGB channels
neg = 1 - img                        # negative image (values 0–1), element-wise
gray = 0.299*img[:,:,0] + 0.587*img[:,:,1] + 0.114*img[:,:,2]   # perceptual grayscale

# Convolution: slide a small kernel over the image; at each position multiply
# element-wise and sum. Different kernels blur, sharpen or detect edges.
from scipy.signal import convolve2d
edge = [[-1, -1, -1],
        [-1,  8, -1],
        [-1, -1, -1]]
edges = convolve2d(gray, edge, mode="same")`, lang: "py" },
      { h: L("The three CNN layers", "สาม layer ของ CNN") },
      { list: [
        L("**Convolutional layer:** learns its own kernels (filters) by backprop. Four settings: filter size, number of filters, stride, padding. A non-linear activation (usually **ReLU**) follows.", "**Convolutional layer:** เรียนรู้ kernel (filter) เองด้วย backprop มีค่าตั้งสี่ตัว: ขนาด filter, จำนวน filter, stride, padding ตามด้วย activation แบบไม่เชิงเส้น (ส่วนใหญ่คือ **ReLU**)"),
        L("**Pooling layer:** downsamples each feature map (max or average over e.g. 2×2 with stride 2), keeping the strongest signals and reducing computation. Settings: filter size, stride.", "**Pooling layer:** ลดขนาด feature map (max หรือ average ในช่อง เช่น 2×2 stride 2) เก็บสัญญาณที่แรงที่สุดและลดการคำนวณ ค่าตั้ง: ขนาด filter, stride"),
        L("**Fully connected layer:** the flattened features (an embedding vector) go into an ordinary neural network that outputs the class.", "**Fully connected layer:** feature ที่ถูกทำให้แบน (embedding vector) เข้า neural network ธรรมดาที่ให้ผลเป็น class"),
      ]},
      { code: `Output width = (W − F + 2P) / S + 1        W input, F filter, P padding, S stride

Input 32×32×3, 10 filters of 5×5, stride 1, padding 0
  conv:  (32 − 5 + 0)/1 + 1 = 28   → 28×28×10
  weights per filter = 5·5·3 + 1 bias = 76  → 760 parameters in the layer
  2×2 max pool, stride 2           → 14×14×10

VGG16 (2014): only 3×3 conv (stride 1, pad 1) and 2×2 max pool (stride 2),
but 16 layers deep instead of AlexNet's 8: small filters, deeper network.`, lang: "text" },
      { tip: L(
        "Don't train from scratch: load a **pretrained** model (torchvision, Keras Applications, Hugging Face) and fine-tune it on your images. This is **transfer learning**; it works with far less data.",
        "อย่า train จากศูนย์: โหลด model ที่ **pretrained** แล้ว (torchvision, Keras Applications, Hugging Face) แล้ว fine-tune กับภาพของเรา นี่คือ **transfer learning** ใช้ข้อมูลน้อยกว่ามาก",
      )},
      { h: L("Three image tasks", "งานภาพสามแบบ") },
      { code: `Image classification   one label per image              "polyp" / "normal"
  ResNet (2015) · MobileNet (2017) · EfficientNet (2019, V2 2021)
  Vision Transformer ViT (2020) · Swin (2021) · ConvNeXt (2022, V2 2023)
  DINOv3 (2025): self-supervised ViT backbone, no labels needed

Object detection       boxes + labels                   where is each car?
  YOLO: one-stage, predicts boxes and class probabilities in ONE forward pass
        (Ultralytics v5 → v8 → YOLO11; research v9 – v12)
  DETR family: transformer-based detection (RT-DETR, RF-DETR)

Semantic segmentation  a class for EVERY pixel           road / car / tumour / sky
  U-Net: encoder-decoder with skip connections; loss = cross-entropy (per pixel)
         + Dice (overlap of regions)
  SAM / SAM 2 (Segment Anything), YOLO-seg`, lang: "text" },
      { summary: [
        L("DL learns feature hierarchies; enabled by big data + GPUs.", "DL เรียนรู้ลำดับชั้นของ feature เกิดได้เพราะ big data + GPU"),
        L("CNN = conv (filters, stride, padding) + ReLU → pooling → fully connected.", "CNN = conv (filter, stride, padding) + ReLU → pooling → fully connected"),
        L("Output size = (W − F + 2P)/S + 1.", "ขนาด output = (W − F + 2P)/S + 1"),
        L("Classification (ResNet, ViT), detection (YOLO, DETR), segmentation (U-Net, SAM); use pretrained models.", "classification (ResNet, ViT), detection (YOLO, DETR), segmentation (U-Net, SAM) และใช้ model ที่ pretrained"),
      ]},
    ],
  },
  {
    section: DS,
    title: L("Sequences: RNN, LSTM and Transformers", "ข้อมูลลำดับ: RNN, LSTM และ Transformer"),
    blocks: [
      { h: L("From regression to recurrent networks", "จาก regression สู่ recurrent network") },
      { code: `Autoregressive model (linear): predict the next value from the last p values
  X_t = c + φ₁X_{t−1} + φ₂X_{t−2} + … + φ_pX_{t−p} + ε_t

RNN (non-linear): a hidden state s_t carries memory along the sequence
  s_t = f( U·x_t + W·s_{t−1} )        y_t = V·s_t
  the same U, W, V are reused at every time step ("unrolled in time")
  trained by backpropagation through time (BPTT)

Problem: gradients are multiplied once per time step, so over long sequences
they shrink towards zero (vanishing gradient) → the network forgets early inputs.`, lang: "text" },
      { p: L(
        "**LSTM** (long short-term memory) fixes this with a separate **cell state** and three **gates** (forget, input, output) that learn what to keep, what to add and what to output. Its two outputs are the cell state and the hidden state.",
        "**LSTM** (long short-term memory) แก้ปัญหานี้ด้วย **cell state** แยกต่างหาก และ **gate** สามตัว (forget, input, output) ที่เรียนรู้ว่าจะเก็บอะไร เพิ่มอะไร และส่งอะไรออก output สองตัวของมันคือ cell state และ hidden state",
      )},
      { code: `Pattern                 input → output         example
many-to-many (aligned)  sequence → sequence    part-of-speech tagging, tokenisation
many-to-one             sequence → one value   sentiment / text classification
one-to-many             one → sequence         music generation, image captioning
encoder-decoder         sequence → sequence    machine translation (lengths differ)
                        (different lengths)`, lang: "text" },
      { h: L("Attention and the Transformer (2017)", "Attention และ Transformer (2017)") },
      { p: L(
        "\"Attention Is All You Need\" dropped recurrence and convolution entirely. **Self-attention** lets every token look at every other token in one step and decide how much each one matters. Think of a search: the **query** is what I'm looking for, each **key** is how a token is indexed, and each **value** is the content it hands back.",
        "\"Attention Is All You Need\" ตัด recurrence และ convolution ออกทั้งหมด **self-attention** ให้ทุก token มองทุก token อื่นได้ในขั้นเดียว และตัดสินว่าแต่ละตัวสำคัญแค่ไหน ลองนึกถึงการค้นหา: **query** คือสิ่งที่ฉันกำลังหา, **key** แต่ละตัวคือวิธีที่ token ถูกจัดทำดัชนี และ **value** คือเนื้อหาที่ token นั้นส่งกลับมา",
      )},
      { code: `Q = X·W_Q,  K = X·W_K,  V = X·W_V          (W are learned linear layers)
e.g. token embedding 1×512, W 512×64 → q, k, v each 1×64

Attention(Q, K, V) = softmax( Q·Kᵀ / √d_k ) · V
  Q·Kᵀ      score of every token against every other token
  / √d_k    keeps scores from growing with the dimension (d_k = 64 → divide by 8)
  softmax   turns scores into weights that sum to 1
  · V       weighted mix of the values

Multi-head: several attention heads in parallel, outputs concatenated.
Transformer block = multi-head attention + feed-forward, each with residual + layer norm.
Encoder stack (N = 6) reads the input; decoder stack generates the output.`, lang: "text" },
      { list: [
        L("**Why it won:** fully parallel (fast training on GPUs), handles long sequences better, scales to huge models, pretrains on massive text and transfers to new tasks, and has a rich ecosystem.", "**ทำไมมันชนะ:** ทำงานขนานได้ทั้งหมด (train บน GPU เร็ว), จัดการลำดับยาวได้ดีกว่า, ขยายเป็น model ขนาดมหึมาได้, pretrain บนข้อความจำนวนมหาศาลแล้วนำไปใช้กับงานใหม่ได้ และมี ecosystem ที่สมบูรณ์"),
        L("**Decoder-only:** GPT (generation). **Encoder-only:** BERT (understanding, classification). **Encoder-decoder:** BART, T5 (translation, summarisation).", "**Decoder อย่างเดียว:** GPT (สร้างข้อความ) **Encoder อย่างเดียว:** BERT (ทำความเข้าใจ, classification) **Encoder-decoder:** BART, T5 (แปลภาษา, สรุปความ)"),
        L("**Hugging Face** is the open hub of pretrained models and datasets for NLP, vision and more; the `transformers` library loads a model and fine-tunes it in a few lines.", "**Hugging Face** คือศูนย์รวมแบบเปิดของ model ที่ pretrained และ dataset สำหรับ NLP, vision และอื่นๆ library `transformers` โหลด model และ fine-tune ได้ในไม่กี่บรรทัด"),
      ]},
      { code: `from transformers import pipeline
clf = pipeline("sentiment-analysis")
clf("I liked this food")          # [{'label': 'POSITIVE', 'score': 0.99}]`, lang: "py" },
      { summary: [
        L("AR model = linear on past values; RNN adds a hidden state; BPTT; vanishing gradients.", "AR model = เชิงเส้นกับค่าในอดีต, RNN เพิ่ม hidden state, BPTT, vanishing gradient"),
        L("LSTM: cell state + forget/input/output gates.", "LSTM: cell state + gate แบบ forget/input/output"),
        L("Attention = softmax(QKᵀ/√d_k)V; Transformers drop recurrence and parallelise.", "attention = softmax(QKᵀ/√d_k)V, Transformer ตัด recurrence และทำงานขนาน"),
        L("GPT decoder, BERT encoder, BART/T5 both; Hugging Face hub.", "GPT = decoder, BERT = encoder, BART/T5 = ทั้งสอง, Hugging Face hub"),
      ]},
    ],
  },
  {
    section: DS,
    title: L("Generative AI and LLMs", "Generative AI และ LLM"),
    blocks: [
      { p: L(
        "**Generative AI** creates new content (text, images, music, video) by learning the patterns of its training data and producing statistically likely new examples. It isn't a classifier or a forecaster. A **language model** predicts the next word from the previous words; doing that well forces it to learn grammar and context. Make it **large** (GPT-3: about 175 billion parameters trained on hundreds of GB of text) and you get an **LLM**. Chat models add instruction tuning plus a **reward model** trained on human preferences (RLHF), and safety policies.",
        "**Generative AI** สร้างเนื้อหาใหม่ (ข้อความ ภาพ เพลง วิดีโอ) ด้วยการเรียนรู้รูปแบบของข้อมูลที่ใช้ train แล้วสร้างตัวอย่างใหม่ที่น่าจะเป็นทางสถิติ ไม่ใช่ classifier หรือตัวพยากรณ์ **language model** ทำนายคำถัดไปจากคำก่อนหน้า การทำได้ดีบังคับให้มันเรียนรู้ไวยากรณ์และบริบท ทำให้ **ใหญ่** (GPT-3: ประมาณ 175 พันล้าน parameter train บนข้อความหลายร้อย GB) ก็ได้ **LLM** model แบบแชตเพิ่ม instruction tuning กับ **reward model** ที่ train จากความชอบของมนุษย์ (RLHF) และนโยบายความปลอดภัย",
      )},
      { list: [
        L("**Open-weight** models you can host: Llama, Mistral, DeepSeek, Gemma, Qwen. **Closed** models through an API: GPT, Claude, Gemini.", "model แบบ **open-weight** ที่ host เองได้: Llama, Mistral, DeepSeek, Gemma, Qwen ส่วน model แบบ **ปิด** ใช้ผ่าน API: GPT, Claude, Gemini"),
        L("Applications: assistant chatbots, summarising documents, content creation, and data analytics (asking questions of a database in plain language).", "การใช้งาน: แชตบอตผู้ช่วย, สรุปเอกสาร, สร้างเนื้อหา และการวิเคราะห์ข้อมูล (ถามฐานข้อมูลด้วยภาษาธรรมดา)"),
      ]},
      { h: L("Four ways to improve results, easiest first", "สี่วิธีทำให้ผลดีขึ้น เรียงจากง่ายไปยาก") },
      { h: L("1. Prompting", "1. Prompting") },
      { p: L(
        "The model was trained to continue text, not to follow your intent, and you usually can't change its weights; a good prompt closes that gap (the *alignment* problem). The **system prompt** sets overall behaviour; the **user prompt** is the specific request.",
        "model ถูก train ให้ต่อข้อความ ไม่ได้ถูก train ให้ทำตามเจตนาของเรา และเรามักเปลี่ยน weight ของมันไม่ได้ prompt ที่ดีจึงปิดช่องว่างนั้น (ปัญหา *alignment*) **system prompt** กำหนดพฤติกรรมโดยรวม ส่วน **user prompt** คือคำขอเฉพาะเรื่อง",
      )},
      { code: `Principle 1: write clear and specific instructions
  · delimiters mark the parts of the input      Summarise the text in """ … """
  · ask for structured output                   Return JSON with keys name, date
  · ask the model to check conditions           If there are no steps, say "none"
  · few-shot: show examples of the style you want
Principle 2: give the model time to "think"
  · spell out the steps                         Step 1 … Step 2 … then answer
  · chain of thought: work out your own solution first, then compare`, lang: "text" },
      { h: L("2. Retrieval-augmented generation (RAG)", "2. Retrieval-augmented generation (RAG)") },
      { p: L(
        "An LLM can't see your private data, and when it doesn't know it may **hallucinate** a confident wrong answer. RAG looks up relevant passages first and gives them to the model as context.",
        "LLM มองไม่เห็นข้อมูลส่วนตัวขององค์กร และเมื่อไม่รู้อาจ **hallucinate** ตอบผิดอย่างมั่นใจ RAG ค้นหาข้อความที่เกี่ยวข้องก่อน แล้วส่งให้ model เป็นบริบท",
      )},
      { code: `1. chunk     split documents into pieces of a suitable size (respect headings)
2. embed     turn each chunk into a vector; store in a vector database
             (ChromaDB, Pinecone, Milvus)
3. retrieve  embed the user's question; find the nearest chunks
4. generate  prompt = question + retrieved chunks → LLM → grounded answer`, lang: "text" },
      { h: L("3. Fine-tuning", "3. Fine-tuning") },
      { code: `                 Fine-tuning                    RAG
changes          how the model BEHAVES           what the model KNOWS
                 (style, domain language, task)  (facts, current documents)
cost / speed     expensive to train, fast to run cheap to set up, slower per answer
new information  needs retraining                just add documents
example          a medical model (MedGemma)      a chatbot over company manuals`, lang: "text" },
      { h: L("4. Agentic AI", "4. Agentic AI") },
      { p: L(
        "An **agent** is an LLM that pursues a goal by looping **ReAct: reason (thought) → act (call a tool or API) → observe the result**, until done. For example: 'Find Q2 2025 revenue, compare with Q2 2024, report year-on-year growth' becomes: query the sales database, query again, call a calculator ((1.45M − 1.20M) / 1.20M = 20.8%), write the report. Several specialised agents can cooperate. Tools: **LangChain** (build LLM apps, connect data and tools), **LangGraph** (lower-level, controllable agent workflows), **LangSmith** (LLMOps: tracing, evaluation, monitoring), **n8n** (visual workflow automation).",
        "**agent** คือ LLM ที่ไล่ทำเป้าหมายด้วยการวนรอบ **ReAct: คิด (thought) → ทำ (เรียก tool หรือ API) → สังเกตผล** จนเสร็จ เช่น 'หารายได้ Q2 2025 เทียบกับ Q2 2024 แล้วรายงานการเติบโตเทียบปีก่อน' จะกลายเป็น: query ฐานข้อมูลยอดขาย, query อีกครั้ง, เรียกเครื่องคิดเลข ((1.45M − 1.20M) / 1.20M = 20.8%), เขียนรายงาน agent หลายตัวที่เชี่ยวชาญต่างกันทำงานร่วมกันได้ เครื่องมือ: **LangChain** (สร้าง app LLM เชื่อมข้อมูลและ tool), **LangGraph** (workflow ของ agent ระดับล่างที่ควบคุมได้), **LangSmith** (LLMOps: tracing, ประเมินผล, เฝ้าดู), **n8n** (ทำ workflow อัตโนมัติแบบลากวาง)",
      )},
      { summary: [
        L("LM = next-word prediction; LLM = huge LM + instruction tuning + RLHF.", "LM = ทำนายคำถัดไป, LLM = LM ขนาดใหญ่ + instruction tuning + RLHF"),
        L("Prompting: clear instructions (delimiters, structure, conditions, few-shot) + time to think (steps, CoT).", "prompting: คำสั่งชัดเจน (delimiter, โครงสร้าง, เงื่อนไข, few-shot) + ให้เวลาคิด (ขั้นตอน, CoT)"),
        L("RAG: chunk → embed → vector DB → retrieve → generate; fixes knowledge and reduces hallucination.", "RAG: chunk → embed → vector DB → retrieve → generate แก้เรื่องความรู้และลด hallucination"),
        L("Fine-tuning changes behaviour; agents loop reason → act → observe.", "fine-tuning เปลี่ยนพฤติกรรม, agent วนรอบ คิด → ทำ → สังเกต"),
      ]},
    ],
  },
];
