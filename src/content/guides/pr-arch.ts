import { L, type Lesson } from "../types";

export const PR5 = L("Architectures: CNN, RNN, attention, Transformers", "สถาปัตยกรรม: CNN, RNN, attention, Transformer");

/** Section 5 of Pattern Recognition: L06 NN architectures and L07 Transformers. */
export const archLessons: Lesson[] = [
  {
    section: PR5,
    title: L("Convolutional neural networks (CNN)", "Convolutional neural network (CNN)"),
    blocks: [
      { p: L(
        "A fully connected layer connects every pixel to every neuron, which ignores the fact that nearby pixels belong together. A **CNN** slides small filters over the image instead. Its stages form a **hierarchy**: pixels → edges → textures → parts → objects. Each stage is a trainable feature extractor; the last layers are an ordinary fully connected classifier.",
        "fully connected layer เชื่อมทุก pixel กับทุก neuron ซึ่งไม่สนใจว่า pixel ที่อยู่ใกล้กันเป็นของสิ่งเดียวกัน **CNN** เลื่อน filter เล็กๆ ไปบนภาพแทน ชั้นต่างๆ ของมันเป็น **ลำดับชั้น**: pixel → ขอบ → พื้นผิว → ชิ้นส่วน → วัตถุ แต่ละชั้นคือตัวสกัด feature ที่ train ได้ และชั้นสุดท้ายคือ classifier แบบ fully connected ธรรมดา",
      )},
      { h: L("The math: one convolution, step by step", "คณิต: convolution หนึ่งครั้งทีละขั้น") },
      { p: L(
        "A filter (kernel) is a small grid of weights. Place it on a patch of the input, multiply each pair of overlapping numbers, and add everything up. That single number is one pixel of the output **feature map**. Then slide by the **stride** and repeat. It's the dot product from lesson 2, applied to a little window.",
        "filter (kernel) คือตาราง weight ขนาดเล็ก วางมันบนส่วนหนึ่งของ input คูณตัวเลขที่ทับกันทีละคู่ แล้วบวกทั้งหมด ตัวเลขเดียวที่ได้คือหนึ่ง pixel ของ **feature map** ที่เป็น output จากนั้นเลื่อนไปตาม **stride** แล้วทำซ้ำ มันคือ dot product จากบทที่ 2 ที่ใช้กับหน้าต่างเล็กๆ",
      )},
      { code: `Input I (4×4)          Filter K (3×3)
3 1 0 2                 1 0 1
5 2 1 1                 0 1 0
0 7 3 4                 1 0 1
2 1 1 0

Top-left 3×3 window × K, element by element, then sum:
  3·1 + 1·0 + 0·1
+ 5·0 + 2·1 + 1·0
+ 0·1 + 7·0 + 3·1       = 3 + 2 + 3 = 8

Slide right one step (stride 1):  1+2+1+7+4 = 15
Down-left: 16      Down-right: 7

Output feature map:  8 15
                    16  7`, lang: "text" },
      { h: L("Output size formula", "สูตรขนาด output") },
      { code: `O = (W − K + 2P) / S + 1        (round down if it isn't whole)

W = input width     K = filter size
P = padding (zeros added around the border)     S = stride (step size)
Output depth = number of filters.

32×32×3 image, 10 filters of 5×5, S = 1, P = 2:
  O = (32 − 5 + 4)/1 + 1 = 32      → output 32×32×10
100×100 image, 3×3 filter, no padding, S = 1:
  O = (100 − 3 + 0)/1 + 1 = 98     → 98×98
same, P = 1, S = 2:
  O = (100 − 3 + 2)/2 + 1 = 49.5 → 49 + 1 = 50`, lang: "text" },
      { tip: L(
        "Why the formula works: the filter's left edge can start at positions 0, S, 2S, … as long as the whole filter still fits inside the padded width W + 2P. The number of starting positions is (W + 2P − K)/S, plus 1 for position 0.",
        "ทำไมสูตรนี้ถูก: ขอบซ้ายของ filter เริ่มได้ที่ตำแหน่ง 0, S, 2S, … ตราบใดที่ filter ทั้งอันยังอยู่ในความกว้างหลังเติม padding คือ W + 2P จำนวนตำแหน่งเริ่มคือ (W + 2P − K)/S บวก 1 สำหรับตำแหน่ง 0",
      )},
      { h: L("Counting parameters", "การนับ parameter") },
      { code: `Parameters = (K_w × K_h × C_in + 1) × C_out
  C_in  = input channels (depth of the input; 3 for RGB)
  C_out = number of filters
  +1    = one bias per filter

A filter on an RGB image is really 3×3×3: it covers all input channels.
Example: 5×5 filters, C_in = 3, C_out = 10
  (5·5·3 + 1) × 10 = 76 × 10 = 760 parameters
Compare: a fully connected layer from 32×32×3 to 10 outputs = 30,730 parameters.`, lang: "text" },
      { h: L("Pooling", "Pooling") },
      { code: `Max pooling: keep the biggest number in each patch.
  5 2 1
  5 7 1      → max = 12
  9 5 12
Average pooling: keep the mean instead.
A 3×3 pool with stride 3 shrinks each side by 3×.`, lang: "text" },
      { list: [
        L("**Shift-equivariant:** move the input and the convolution output moves by the same amount (the same filter is used everywhere).", "**Shift-equivariant:** เลื่อน input แล้ว output ของ convolution เลื่อนไปเท่ากัน (ใช้ filter ตัวเดียวกันทุกที่)"),
        L("**Shift-invariant:** add a global max pool at the end and the output stays the same wherever the object is.", "**Shift-invariant:** ใส่ global max pool ตอนท้าย output จะเหมือนเดิมไม่ว่าวัตถุอยู่ตรงไหน"),
        L("**1×1 convolution:** a filter of size 1×1×K mixes channels at each pixel. Used to cut the number of channels (dimensionality reduction) and add non-linearity cheaply.", "**1×1 convolution:** filter ขนาด 1×1×K ผสม channel ที่แต่ละ pixel ใช้ลดจำนวน channel (ลดมิติ) และเพิ่ม non-linearity แบบถูกๆ"),
        L("**Receptive field:** how much of the original image one output pixel 'sees'. Stacking layers grows it; design it to match the size of the patterns you need.", "**Receptive field:** pixel output หนึ่งตัว 'เห็น' ภาพต้นฉบับกว้างแค่ไหน การซ้อน layer ทำให้มันกว้างขึ้น ควรออกแบบให้เข้ากับขนาดของรูปแบบที่ต้องการจับ"),
        L("Visualising first-layer filters shows edge and colour detectors ('matched filters'), much like viewing PCA eigenvectors.", "การดู filter ชั้นแรกจะเห็นตัวตรวจขอบและสี ('matched filter') คล้ายการดู eigenvector ของ PCA"),
      ]},
      { code: `import torch.nn as nn
cnn = nn.Sequential(
    nn.Conv2d(3, 16, kernel_size=3, padding=1),   # 32x32x3 -> 32x32x16, params (3*3*3+1)*16 = 448
    nn.ReLU(),
    nn.MaxPool2d(2),                              # -> 16x16x16
    nn.Conv2d(16, 32, kernel_size=3, padding=1),  # -> 16x16x32, params (3*3*16+1)*32 = 4,640
    nn.ReLU(),
    nn.AdaptiveAvgPool2d(1),                      # global average pool -> 1x1x32
    nn.Flatten(),
    nn.Linear(32, 10),                            # classifier
)`, lang: "py", label: "a tiny CNN in PyTorch" },
      { summary: [
        L("Convolution = slide a small weight grid, multiply-and-add at each spot.", "convolution = เลื่อนตาราง weight เล็กๆ แล้วคูณบวกที่แต่ละตำแหน่ง"),
        L("Output size (W − K + 2P)/S + 1; parameters (K·K·C_in + 1)·C_out.", "ขนาด output (W − K + 2P)/S + 1 และ parameter (K·K·C_in + 1)·C_out"),
        L("Conv is shift-equivariant; add global pooling for shift-invariance.", "conv เป็น shift-equivariant ใส่ global pooling เพื่อให้ shift-invariant"),
      ]},
    ],
  },
  {
    section: PR5,
    title: L("RNN, GRU and LSTM", "RNN, GRU และ LSTM"),
    blocks: [
      { p: L(
        "To understand 'They light the fire', the network must remember 'They' when it reaches 'light'. A plain DNN processes each word alone. A **recurrent neural network** feeds its own previous output back in, so its state carries information about the past.",
        "การจะเข้าใจ 'They light the fire' network ต้องจำ 'They' ไว้ตอนถึงคำว่า 'light' DNN ธรรมดาประมวลผลทีละคำแยกกัน **recurrent neural network** ป้อน output ก่อนหน้าของตัวเองกลับเข้าไป state ของมันจึงพกข้อมูลจากอดีตไว้",
      )},
      { h: L("The math: one recurrent step", "คณิต: หนึ่งก้าวของ recurrent") },
      { code: `h_t = tanh( W x_t + U h_{t−1} + b )

x_t      the input at time t (e.g. the current word's vector)
h_{t−1}  the layer's output at the previous time step (its memory)
W, U, b  weights — the SAME at every time step (parameter sharing)

'New input = [original input, previous output]'.
Unrolled in time, an RNN looks like a deep network whose layers all share W and U.`, lang: "text" },
      { list: [
        L("**Parameter sharing** lets one model handle sequences of any length with a fixed number of weights.", "**Parameter sharing** ทำให้ model เดียวรับลำดับยาวเท่าไรก็ได้ด้วยจำนวน weight คงที่"),
        L("**Backpropagation through time (BPTT):** unroll, backprop as usual, then add up the gradients for the shared weight from every step: W ← W + G₁ + G₂ + G₃ + G₄.", "**Backpropagation through time (BPTT):** คลี่ออกตามเวลา backprop ตามปกติ แล้วรวม gradient ของ weight ที่ใช้ร่วมจากทุกก้าว: W ← W + G₁ + G₂ + G₃ + G₄"),
        L("Stack recurrent layers for depth; a **bi-directional** RNN/LSTM runs one pass forward and one backward and concatenates them, because future words often help too.", "ซ้อน recurrent layer เพื่อเพิ่มความลึก ส่วน RNN/LSTM แบบ **bi-directional** วิ่งไปข้างหน้ารอบหนึ่งและถอยหลังอีกรอบแล้วนำมาต่อกัน เพราะคำในอนาคตก็ช่วยได้"),
      ]},
      { h: L("Why gradients vanish or explode", "ทำไม gradient หายหรือระเบิด") },
      { code: `Going back T steps multiplies the gradient by (roughly) the same factor T times.

factor 0.9, 50 steps:  0.9^50 ≈ 0.005    → vanishes: early words barely learn
factor 1.1, 50 steps:  1.1^50 ≈ 117      → explodes: training blows up

Fix for exploding:  gradient clipping (cap the gradient's size)
Fix for vanishing:  gates (GRU/LSTM) that can pass memory through unchanged`, lang: "text" },
      { h: L("GRU: two gates", "GRU: สอง gate") },
      { code: `reset gate   r_t = σ(W_r x_t + U_r h_{t−1})          0…1: how much past to use
update gate  z_t = σ(W_z x_t + U_z h_{t−1})          0…1: how much to update
candidate    ĥ_t = tanh(W x_t + U (r_t ⊙ h_{t−1}))   a proposed new state
output       h_t = (1 − z_t)·h_{t−1} + z_t·ĥ_t        blend old and new

σ = sigmoid (squashes to 0…1, a 'how open is the gate' dial)
⊙ = element-wise multiply

Example: h_{t−1} = 1.0, ĥ_t = −1.0
  z = 0.1 → h = 0.9·1 + 0.1·(−1) =  0.8   (mostly keep the memory)
  z = 0.9 → h = 0.1·1 + 0.9·(−1) = −0.8   (mostly overwrite)
r ≈ 0 makes the candidate ignore the past: 'start a new sentence'.`, lang: "text" },
      { tip: L(
        "The key line is h_t = (1 − z)·h_{t−1} + z·ĥ_t. When z ≈ 0, h_t ≈ h_{t−1}: the memory is copied straight through, so the gradient also flows straight through without shrinking. That's how gates fight vanishing gradients and also learn 'when to start and stop remembering'.",
        "บรรทัดสำคัญคือ h_t = (1 − z)·h_{t−1} + z·ĥ_t เมื่อ z ≈ 0 ได้ h_t ≈ h_{t−1} ความจำถูกคัดลอกผ่านไปตรงๆ gradient จึงไหลผ่านตรงๆ โดยไม่หด นี่คือวิธีที่ gate สู้กับ gradient ที่หายไป และเรียนรู้ 'เมื่อไรจะเริ่มและหยุดจำ'",
      )},
      { h: L("LSTM: three gates and a memory cell", "LSTM: สาม gate และ memory cell") },
      { code: `input gate   i_t = σ(W_i x_t + U_i h_{t−1} + V_i c_{t−1})
forget gate  f_t = σ(W_f x_t + U_f h_{t−1} + V_f c_{t−1})
output gate  o_t = σ(W_o x_t + U_o h_{t−1} + V_o c_t)
candidate    ĉ_t = tanh(W_c x_t + U_c h_{t−1})
cell         c_t = f_t · c_{t−1} + i_t · ĉ_t        ← the memory
output       h_t = o_t · tanh(c_t)

(V terms = 'peephole' connections letting gates look at the cell.)

f = 1, i = 0 → c_t = c_{t−1}: remember perfectly
f = 0, i = 1 → c_t = ĉ_t:     forget everything, store the new thing
o = 0        → keep the memory but don't show it in the output`, lang: "text" },
      { list: [
        L("GRU vs LSTM: GRU has fewer gates and no separate cell, so it's simpler and often just as good.", "GRU กับ LSTM: GRU มี gate น้อยกว่าและไม่มี cell แยก จึงง่ายกว่าและมักดีพอๆ กัน"),
        L("CNNs assume **spatial** structure is useful; RNNs assume **temporal** structure is useful.", "CNN สมมติว่าโครงสร้าง **เชิงพื้นที่** มีประโยชน์ ส่วน RNN สมมติว่าโครงสร้าง **เชิงเวลา** มีประโยชน์"),
        L("RNN shapes: many-to-one (sentiment), one-to-many (captioning), many-to-many (tagging), and encoder–decoder many-to-many (translation).", "รูปแบบ RNN: many-to-one (sentiment), one-to-many (ใส่คำบรรยายภาพ), many-to-many (tagging) และ encoder–decoder many-to-many (แปลภาษา)"),
      ]},
      { summary: [
        L("RNN: h_t = tanh(Wx_t + Uh_{t−1}) with weights shared across time; trained by BPTT.", "RNN: h_t = tanh(Wx_t + Uh_{t−1}) โดยใช้ weight ร่วมกันทุกเวลา train ด้วย BPTT"),
        L("Repeated multiplication makes gradients vanish (0.9^50) or explode (1.1^50); clip to stop explosions.", "การคูณซ้ำทำให้ gradient หาย (0.9^50) หรือระเบิด (1.1^50) ใช้ clipping กันระเบิด"),
        L("GRU/LSTM gates (sigmoid dials 0–1) let memory pass through unchanged.", "gate ของ GRU/LSTM (ปุ่มหมุน sigmoid 0–1) ให้ความจำผ่านไปได้โดยไม่เปลี่ยน"),
      ]},
    ],
  },
  {
    section: PR5,
    title: L("Attention: queries, keys and values", "Attention: query, key และ value"),
    blocks: [
      { p: L(
        "Drawbacks of the earlier layers: CNNs need many layers to connect distant positions; RNNs process one step at a time (poor parallelism), suffer vanishing gradients, and squeeze a whole sentence into one fixed vector. **Attention** lets every output step look back at **all** input positions and decide how much to use each one.",
        "ข้อเสียของ layer ก่อนหน้า: CNN ต้องใช้หลายชั้นถึงจะเชื่อมตำแหน่งที่อยู่ไกลกันได้ RNN ทำทีละก้าว (ทำขนานได้ไม่ดี) มีปัญหา gradient หาย และอัดทั้งประโยคไว้ใน vector เดียว **Attention** ให้ output แต่ละก้าวมองย้อนไปที่ input **ทุก** ตำแหน่ง แล้วตัดสินว่าจะใช้แต่ละตำแหน่งมากแค่ไหน",
      )},
      { h: L("The idea: a context vector that changes every step", "แนวคิด: context vector ที่เปลี่ยนทุกก้าว") },
      { code: `Translating 'My name is Sam' → 'ฉัน ชื่อ แซม'. To produce แซม (decoder step i):

score_j   = f_att(s_{i−1}, h_j)          how relevant is input word j right now?
a_{i,j}   = softmax over j of score_j    turn scores into weights that sum to 1
c_i       = Σ_j a_{i,j} · h_j            context = weighted average of encoder states

s_{i−1}   the decoder's previous state     h_j  the encoder's state for word j
When producing แซม, the weight on 'Sam' should be near 1.`, lang: "text" },
      { list: [
        L("**Additive attention** (Bahdanau): score = vᵀ tanh(W[s; h]), a tiny one-hidden-layer network. Better for large dimensions, slower.", "**Additive attention** (Bahdanau): score = vᵀ tanh(W[s; h]) เป็น network ชั้นซ่อนเดียวขนาดเล็ก ดีกว่ากับมิติใหญ่แต่ช้ากว่า"),
        L("**Multiplicative (dot-product) attention** (Luong): score = sᵀ W h. Faster and smaller.", "**Multiplicative (dot-product) attention** (Luong): score = sᵀ W h เร็วกว่าและเล็กกว่า"),
        L("**Self-attention:** a sequence attends to itself, so each word's vector absorbs context from the others.", "**Self-attention:** ลำดับหนึ่ง attend กับตัวเอง vector ของแต่ละคำจึงดูดซับบริบทจากคำอื่น"),
        L("**Key–value attention:** split each state into a key (used to compute scores) and a value (the information actually sent).", "**Key–value attention:** แยก state เป็น key (ใช้คำนวณคะแนน) กับ value (ข้อมูลที่ส่งจริง)"),
      ]},
      { h: L("Scaled dot-product attention (QKV)", "Scaled dot-product attention (QKV)") },
      { code: `Attention(Q, K, V) = softmax( Q Kᵀ / √d_k ) · V

Q (query)  'what am I looking for?'
K (key)    'what does each item offer?' — matched against the query
V (value)  'the content each item carries' — what gets mixed
d_k        the length of a key vector`, lang: "text" },
      { code: `Worked example, d_k = 2
Q = [1, 0]                          the decoder's current state
K = key 1 [1, 1],  key 2 [0, 1]     two input words
V = value 1 [2, 3], value 2 [4, 5]  their embeddings

Step 1  scores        = [Q·key1, Q·key2] = [1·1 + 0·1,  1·0 + 0·1] = [1, 0]
Step 2  scale by √2   = [0.707, 0]
Step 3  softmax       = [e^0.707, e^0] / (e^0.707 + e^0) = [2.03, 1]/3.03 = [0.67, 0.33]
Step 4  context       = 0.67·[2, 3] + 0.33·[4, 5] = [1.34 + 1.32, 2.01 + 1.65] = [2.66, 3.66]`, lang: "text" },
      { h: L("Why divide by √d_k?", "ทำไมต้องหารด้วย √d_k?") },
      { code: `A dot product adds up d_k products. If each entry is random with variance 1,
the dot product has variance d_k, i.e. a typical size of √d_k.
  d_k = 64 → scores of size ~8
softmax of (8, 0)  = [0.9997, 0.0003]   one weight takes everything
softmax of (1, 0)  = [0.73, 0.27]       still a blend
A softmax that saturates like the first case has almost zero gradient,
so training stalls. Dividing by √d_k = 8 brings scores back to size ~1.`, lang: "text" },
      { h: L("Convolution vs self-attention", "Convolution กับ self-attention") },
      { list: [
        L("Convolution: limited context (filter size), fixed weights after training.", "Convolution: บริบทจำกัด (ขนาด filter) และ weight คงที่หลัง train"),
        L("Self-attention: whole-sequence context; the mixing weights change with the input. Cost O(n²) in the sequence length n.", "Self-attention: บริบททั้งลำดับ และน้ำหนักการผสมเปลี่ยนตาม input ราคา O(n²) ตามความยาวลำดับ n"),
        L("Attention has **no sense of order**: 'A dog sits next to another dog' gives both 'dog's the same representation unless position is added.", "Attention **ไม่รู้ลำดับ**: 'A dog sits next to another dog' ทำให้ 'dog' ทั้งสองตัวมีตัวแทนเหมือนกัน ถ้าไม่ใส่ข้อมูลตำแหน่ง"),
        L("Modern models are 'DNN Lego': CNN for local structure, RNN/attention for long-range structure, dense layers at the end. Each choice encodes an inductive bias.", "model สมัยใหม่คือ 'เลโก้ DNN': CNN สำหรับโครงสร้างเฉพาะที่ RNN/attention สำหรับโครงสร้างระยะไกล และ dense layer ตอนท้าย แต่ละตัวเลือกใส่ inductive bias ไว้"),
      ]},
      { code: `import numpy as np
def attention(Q, K, V):
    d = K.shape[-1]
    scores = Q @ K.T / np.sqrt(d)                 # how well each query matches each key
    w = np.exp(scores - scores.max(-1, keepdims=True))
    w = w / w.sum(-1, keepdims=True)              # softmax per query
    return w @ V                                  # weighted average of values

Q = np.array([[1., 0.]])
K = np.array([[1., 1.], [0., 1.]])
V = np.array([[2., 3.], [4., 5.]])
print(attention(Q, K, V))   # [[2.66 3.66]]`, lang: "py", label: "attention in numpy" },
      { summary: [
        L("Attention output = weighted average of values; weights = softmax of query·key scores.", "output ของ attention = ค่าเฉลี่ยถ่วงน้ำหนักของ value โดยน้ำหนัก = softmax ของคะแนน query·key"),
        L("Scale by √d_k so large dot products don't saturate the softmax.", "หารด้วย √d_k เพื่อไม่ให้ dot product ที่ใหญ่ทำให้ softmax อิ่มตัว"),
        L("Attention sees the whole sequence (O(n²)) but needs position information added.", "attention เห็นทั้งลำดับ (O(n²)) แต่ต้องเติมข้อมูลตำแหน่ง"),
      ]},
    ],
  },
  {
    section: PR5,
    title: L("Famous CNN architectures and efficient blocks", "สถาปัตยกรรม CNN ที่มีชื่อเสียงและ block ที่ประหยัด"),
    blocks: [
      { h: L("A short ImageNet history", "ประวัติ ImageNet แบบสั้น") },
      { list: [
        L("**LeNet (1998):** convolutions and pooling, then fully connected layers; tanh activations. Limited by compute.", "**LeNet (1998):** convolution และ pooling แล้วตามด้วย fully connected ใช้ activation tanh ถูกจำกัดด้วยกำลังคำนวณ"),
        L("**AlexNet (2012):** convolutions, max pooling, dropout, data augmentation, ReLU, SGD with momentum; split across two 3 GB GPUs.", "**AlexNet (2012):** convolution, max pooling, dropout, data augmentation, ReLU, SGD กับ momentum แบ่งรันบน GPU 3 GB สองตัว"),
        L("**ZFNet:** AlexNet with tuned hyper-parameters (~3% better from one year of tuning).", "**ZFNet:** AlexNet ที่ปรับ hyper-parameter (ดีขึ้น ~3% จากการปรับหนึ่งปี)"),
        L("**VGG (19 layers):** only 3×3 filters. Two 3×3 layers see a 5×5 area with 18 weights per channel pair instead of 25 (5×5 uses ~2.8× the parameters of one 3×3).", "**VGG (19 ชั้น):** ใช้แต่ filter 3×3 สองชั้นของ 3×3 เห็นพื้นที่ 5×5 ด้วย weight 18 ตัวต่อคู่ channel แทน 25 (5×5 ใช้ parameter ~2.8 เท่าของ 3×3 หนึ่งชั้น)"),
        L("**GoogLeNet (Inception):** several filter sizes in parallel, 1×1 convs to cut channels, extra side losses to help gradients.", "**GoogLeNet (Inception):** ใช้ filter หลายขนาดขนานกัน ใช้ 1×1 conv ลด channel และ loss เสริมด้านข้างเพื่อช่วย gradient"),
        L("**ResNet:** skip connections; up to 152+ layers.", "**ResNet:** skip connection ลึกได้ถึง 152+ ชั้น"),
      ]},
      { h: L("The math of residual connections", "คณิตของ residual connection") },
      { code: `y = F(x) + x          the layer only has to learn the CHANGE F(x) = y − x

Backward pass: dy/dx = dF/dx + 1
The '+ 1' means the gradient always has a direct path back,
even if dF/dx is tiny. Compare a plain chain of 50 layers each scaling
the gradient by 0.9: 0.9^50 ≈ 0.005. With skips the identity path keeps ~1.
(At a fork the gradients ADD — the same rule as in backprop.)`, lang: "text" },
      { h: L("Normalisation layers", "Normalisation layer") },
      { list: [
        L("**Batch norm:** normalise each feature over the mini-batch. The batch mean changes every batch, a small noise that acts as regularisation. At inference, use running averages.", "**Batch norm:** normalise แต่ละ feature ข้าม mini-batch ค่าเฉลี่ยของ batch เปลี่ยนทุก batch เป็น noise เล็กๆ ที่ทำหน้าที่ regularise ตอน inference ใช้ค่าเฉลี่ยสะสม"),
        L("**Layer norm:** normalise across the features of one sample (Transformers, NLP). **Group norm:** for small batches, where batch statistics are unreliable. Also instance norm and weight norm.", "**Layer norm:** normalise ข้าม feature ของตัวอย่างเดียว (Transformer, NLP) **Group norm:** ใช้กับ batch เล็กที่สถิติของ batch เชื่อถือไม่ได้ และยังมี instance norm และ weight norm"),
        L("Post-ResNet CNNs are standardised: a big 'stem' to downsample fast, small 3×3/1×1 filters, Conv–BN–ReLU blocks, global average pooling at the end.", "CNN หลัง ResNet มีรูปแบบมาตรฐาน: 'stem' ใหญ่เพื่อลดขนาดเร็ว filter เล็ก 3×3/1×1 block แบบ Conv–BN–ReLU และ global average pooling ตอนท้าย"),
      ]},
      { h: L("Efficient blocks: count the parameters", "Block ที่ประหยัด: นับ parameter") },
      { code: `Input W×H×64, target 256 channels (biases ignored).

A. Two plain 3×3 convs, 256 channels
   3·3·64·256 + 3·3·256·256                 = 147,456 + 589,824 = 737,280

B. Bottleneck: 1×1 (expand) → 3×3 → 1×1
   1·1·64·256 + 3·3·256·64 + 1·1·64·256     = 16,384 + 147,456 + 16,384 = 180,224   (4× fewer)

C. With depthwise 3×3 convs
   3·3·64 + 1·1·64·256 + 3·3·256 + 1·1·256·256 = 576 + 16,384 + 2,304 + 65,536 = 84,800  (~9× fewer)

Factorised: 7×7 → 1×7 then 7×1
   7·7·64·256 = 802,816    vs    1·7·64·256 + 7·1·256·256 = 573,440`, lang: "text" },
      { h: L("Depthwise separable convolution", "Depthwise separable convolution") },
      { code: `A normal 3×3 filter on C channels is 3×3×C and mixes space AND channels at once.
Split it in two:
  1. depthwise: one 3×3×1 filter per channel      (space only)
  2. pointwise: 1×1×C filters                     (channels only)

28×28×256 → 28×28×256:
  standard 3×3:        (3·3·256 + 1)·256 = 590,080
  depthwise separable: 3·3·256 + 256·256 = 2,304 + 65,536 = 67,840   (8.7× fewer)
10 filters on an RGB input: 3·3·3 + 3·10 = 57 vs 3·3·3·10 = 270`, lang: "text" },
      { list: [
        L("**Group convolution** (ResNeXt): split channels into groups (e.g. 64 groups of 4) and convolve each group separately; depthwise is the extreme case (groups = channels).", "**Group convolution** (ResNeXt): แบ่ง channel เป็นกลุ่ม (เช่น 64 กลุ่ม กลุ่มละ 4) แล้ว convolve แยกกัน depthwise คือกรณีสุดขั้ว (จำนวนกลุ่ม = จำนวน channel)"),
        L("**Xception / MobileNet:** build everything from depthwise separable convs: smaller and faster with similar accuracy.", "**Xception / MobileNet:** สร้างทุกอย่างจาก depthwise separable conv เล็กกว่าและเร็วกว่าโดย accuracy ใกล้เคียง"),
        L("**Inverted bottleneck** (MobileNetV2): expand channels with 1×1, depthwise conv on many channels, shrink with 1×1; with residuals it saves runtime memory. Add Squeeze-and-Excitation (EfficientNet).", "**Inverted bottleneck** (MobileNetV2): ขยาย channel ด้วย 1×1 ทำ depthwise conv บน channel จำนวนมาก แล้วลดด้วย 1×1 เมื่อมี residual จะประหยัดหน่วยความจำตอนรัน และเพิ่ม Squeeze-and-Excitation (EfficientNet)"),
        L("**Wider/deeper/denser:** WideResNet (wide and shallower can win), ResNetV2 (200+ layers, diminishing returns), DenseNet (concatenate all previous feature maps).", "**กว้างขึ้น/ลึกขึ้น/หนาแน่นขึ้น:** WideResNet (กว้างแต่ตื้นกว่าก็ชนะได้), ResNetV2 (200+ ชั้น ได้ผลเพิ่มน้อยลง), DenseNet (ต่อ feature map ก่อนหน้าทั้งหมด)"),
        L("**NAS** (NASNet, EfficientNet): search for architectures with RL. FLOPs are not the same as real speed on hardware.", "**NAS** (NASNet, EfficientNet): ค้นหาสถาปัตยกรรมด้วย RL ระวังว่า FLOPs ไม่เท่ากับความเร็วจริงบน hardware"),
      ]},
      { h: L("PyTorch training steps", "ขั้นตอน train ใน PyTorch") },
      { code: `import torch, torch.nn as nn
model = cnn                                     # define the network (nn.Module)
opt = torch.optim.AdamW(model.parameters(), lr=1e-3)
sched = torch.optim.lr_scheduler.CosineAnnealingLR(opt, T_max=10)
loss_fn = nn.CrossEntropyLoss()

for epoch in range(10):
    for x, y in train_loader:                   # DataLoader gives mini-batches
        loss = loss_fn(model(x), y)             # forward
        opt.zero_grad()
        loss.backward()                         # backward: compute gradients (autograd)
        opt.step()                              # apply them
    sched.step()                                # learning-rate schedule`, lang: "py", label: "training loop" },
      { tip: L(
        "Toolkits trade ease for control: Keras is easiest to play with; PyTorch is easiest to tweak and has the best tools and community. Tune with experience, numbers from papers, grid/random search, genetic algorithms, or Bayesian optimisation (Optuna).",
        "toolkit แลกความง่ายกับการควบคุม: Keras เล่นง่ายที่สุด ส่วน PyTorch ปรับแต่งง่ายที่สุด มีเครื่องมือและชุมชนดีที่สุด การ tune ใช้ประสบการณ์ ตัวเลขจาก paper, grid/random search, genetic algorithm หรือ Bayesian optimisation (Optuna)",
      )},
      { summary: [
        L("ResNet: y = F(x) + x gives the gradient a '+1' highway.", "ResNet: y = F(x) + x ให้ gradient มีทางด่วน '+1'"),
        L("Bottlenecks and depthwise separable convs cut parameters 4–9×.", "bottleneck และ depthwise separable conv ลด parameter ได้ 4–9 เท่า"),
        L("Batch norm for images, layer norm for text, group norm for small batches.", "batch norm สำหรับภาพ, layer norm สำหรับข้อความ, group norm สำหรับ batch เล็ก"),
      ]},
    ],
  },
  {
    section: PR5,
    title: L("The Transformer", "Transformer"),
    blocks: [
      { p: L(
        "'Attention Is All You Need' (2017) dropped recurrence and convolution entirely. Two wins: every position is processed **in parallel** (fast training), and any two positions connect in **one step** (long-range dependencies are easy).",
        "'Attention Is All You Need' (2017) ตัด recurrence และ convolution ออกทั้งหมด ได้ข้อดีสองอย่าง: ทุกตำแหน่งประมวลผล **ขนานกัน** (train เร็ว) และตำแหน่งใดๆ สองตำแหน่งเชื่อมกันได้ใน **ก้าวเดียว** (จับความสัมพันธ์ระยะไกลได้ง่าย)",
      )},
      { code: `Encoder layer (× N = 6)                 Decoder layer (× N = 6)
  multi-head self-attention               masked multi-head self-attention
  feed-forward network (per position)     encoder–decoder (cross) attention
                                          feed-forward network
Each sub-layer is wrapped as  LayerNorm(x + Sublayer(x))   ('Add & Norm')
The decoder is auto-regressive: it feeds its own previous outputs back in.
Final: linear layer to vocabulary size → softmax → most likely next token.`, lang: "text" },
      { h: L("Three kinds of attention", "Attention สามแบบ") },
      { list: [
        L("**Self-attention (encoder):** Q, K and V all come from the same sequence.", "**Self-attention (encoder):** Q, K และ V มาจากลำดับเดียวกัน"),
        L("**Masked self-attention (decoder):** a position may only look at itself and earlier positions.", "**Masked self-attention (decoder):** ตำแหน่งหนึ่งมองได้แค่ตัวเองและตำแหน่งก่อนหน้า"),
        L("**Encoder–decoder (cross) attention:** Q from the decoder, K and V from the encoder output.", "**Encoder–decoder (cross) attention:** Q มาจาก decoder ส่วน K และ V มาจาก output ของ encoder"),
      ]},
      { code: `How masking works: add −∞ to the scores of future positions before softmax.

scores for word 2 over words 1..4:  [2.0, 1.0, 0.5, 3.0]
mask (words 3, 4 are the future):   [0,   0,   −∞,  −∞ ]
masked scores:                      [2.0, 1.0, −∞,  −∞ ]
softmax: e^−∞ = 0  →  weights       [0.73, 0.27, 0, 0]
Word 2 cannot peek at words 3 and 4.`, lang: "text" },
      { h: L("Multi-head attention", "Multi-head attention") },
      { code: `headᵢ = Attention(Q Wᵢ^Q, K Wᵢ^K, V Wᵢ^V)          each head has its own projections
MultiHead = Concat(head₁, …, head_h) W^O

Base model: d_model = 512, h = 8 heads → each head works in 512 / 8 = 64 dims.
Different heads can track different relationships (syntax, coreference, …),
and the total cost is about the same as one big head.`, lang: "text" },
      { h: L("Positional encoding", "Positional encoding") },
      { code: `PE(pos, 2i)   = sin( pos / 10000^(2i/d_model) )
PE(pos, 2i+1) = cos( pos / 10000^(2i/d_model) )
added to the word embedding at the bottom of the stack.

d_model = 4 (so i = 0 and 1; frequencies 1 and 1/100):
  pos 1: [sin 1, cos 1, sin 0.01, cos 0.01] = [0.84,  0.54, 0.01, 1.00]
  pos 2: [sin 2, cos 2, sin 0.02, cos 0.02] = [0.91, −0.42, 0.02, 1.00]
Early dimensions wiggle fast, later ones slowly — like the hands of a clock.
For any offset k, PE(pos + k) is a linear function of PE(pos),
so the model can learn 'look k words back'.`, lang: "text" },
      { list: [
        L("Other options: learned absolute positions (GPT), relative positions (GPT-NeoX), and RoPE (next lesson).", "ทางเลือกอื่น: ตำแหน่งแบบ absolute ที่เรียนได้ (GPT), ตำแหน่งแบบ relative (GPT-NeoX) และ RoPE (บทถัดไป)"),
        L("**Layer norm vs batch norm:** batch norm normalises each feature across the batch; layer norm normalises across the features of each word, independently per sample.", "**Layer norm กับ batch norm:** batch norm normalise แต่ละ feature ข้าม batch ส่วน layer norm normalise ข้าม feature ของแต่ละคำ แยกตามตัวอย่าง"),
      ]},
      { h: L("The Transformer family", "ตระกูล Transformer") },
      { code: `Encoder-only (BERT, ALBERT, RoBERTa)    bidirectional: every token sees all tokens
  pre-training: masked language model (predict hidden words)
  good at: classification, NER, question answering
Decoder-only (GPT, Llama, BLOOM)        causal: a token sees only the past
  pre-training: next-token prediction
  good at: generation, chatbots
Encoder–decoder (T5, BART, original)    input sequence → new output sequence
  pre-training: reconstruct corrupted (masked-span) text
  good at: translation, summarisation`, lang: "text" },
      { summary: [
        L("Encoder: self-attention + FFN; decoder adds masked self-attention and cross-attention; Add & Norm everywhere.", "encoder: self-attention + FFN ส่วน decoder เพิ่ม masked self-attention และ cross-attention และมี Add & Norm ทุกที่"),
        L("Masking = add −∞ before softmax so future weights become 0.", "masking = บวก −∞ ก่อน softmax ให้น้ำหนักของอนาคตเป็น 0"),
        L("Sinusoidal positional encodings give order; multi-head splits d_model across h heads.", "positional encoding แบบ sin/cos ให้ข้อมูลลำดับ และ multi-head แบ่ง d_model ไปยัง h head"),
      ]},
    ],
  },
  {
    section: PR5,
    title: L("Making Transformers cheaper and longer", "ทำให้ Transformer ถูกลงและยาวขึ้น"),
    blocks: [
      { p: L(
        "Attention costs O(L²) for a sequence of length L, and big models have huge parameter counts. This lesson collects the fixes, each with the arithmetic that shows why it helps.",
        "attention ใช้ O(L²) สำหรับลำดับยาว L และ model ใหญ่มี parameter มหาศาล บทนี้รวมวิธีแก้ไว้ พร้อมการคำนวณที่แสดงว่าทำไมมันช่วย",
      )},
      { h: L("ALBERT: factorised embeddings", "ALBERT: factorised embedding") },
      { code: `Vocabulary V = 30,000, hidden size H = 768, small embedding E = 128
  one big V×H matrix:          30,000 · 768             = 23.0 M parameters
  V×E then E×H:                30,000 · 128 + 128 · 768 =  3.9 M parameters
Plus cross-layer parameter sharing: every layer reuses the same weights.`, lang: "text" },
      { h: L("Mixture of experts (MoE)", "Mixture of experts (MoE)") },
      { code: `Replace one feed-forward block with N 'experts' and a router (gate):
  gate scores g = softmax(W_g x);  keep only the top-k experts (k = 1 or 2)
  output = Σ_{top-k} gᵢ · Expertᵢ(x)
8 experts, top-2 → each token pays for 2 experts but the model stores 8:
more capacity without more compute per token.

Load-balancing loss  = N · Σᵢ fᵢ · Pᵢ
  fᵢ = fraction of tokens sent to expert i,  Pᵢ = average gate probability for i
  4 experts, perfectly balanced (all 1/4):   4 · 4 · (1/4 · 1/4) = 1   (minimum)
  everything to expert 1:                    4 · (1 · 1)         = 4
Also: add noise to the gate, or keep per-expert bias terms (DeepSeek).`, lang: "text" },
      { warn: L(
        "Training MoE is very hard: the router tends to send everything to the same experts (making it a smaller model), and even routed experts may not specialise.",
        "การ train MoE ยากมาก: router มักส่งทุกอย่างไปยัง expert ชุดเดิม (กลายเป็น model ที่เล็กลง) และแม้จะกระจายแล้ว expert ก็อาจไม่ได้เชี่ยวชาญต่างกัน",
      )},
      { h: L("RoPE: rotary position embedding", "RoPE: rotary position embedding") },
      { code: `Split q (and k) into pairs and rotate each pair by an angle that grows with position m:
  [q'₀]   [cos mθ  −sin mθ] [q₀]
  [q'₁] = [sin mθ   cos mθ] [q₁]        θᵢ = 10000^(−2i/d), a different speed per pair

The magic: (R_m q)ᵀ (R_n k) = qᵀ R_{n−m} k → the score depends only on n − m.

Example, θ = 30°, q = k = [1, 0]
  q at m = 2 → rotate 60°  → [0.5, 0.87]
  k at n = 1 → rotate 30°  → [0.87, 0.5]
  q·k = 0.43 + 0.43 = 0.87 = cos 30°
Shift both by 5 (m = 7, n = 6): still 30° apart → still 0.87.
Relative position, for free, and attention naturally decays with distance.`, lang: "text" },
      { h: L("Grouped-query attention and the KV cache", "Grouped-query attention และ KV cache") },
      { code: `When generating, the model stores K and V for every previous token (the KV cache).
size = 2 (K and V) × layers × KV-heads × head_dim × tokens × bytes

32 layers, head_dim 128, 8,192 tokens, fp16 (2 bytes):
  MHA, 32 KV heads:  2·32·32·128·8192·2 = 4 GiB per sequence
  GQA,  8 KV heads:                     = 1 GiB      (groups of 4 query heads share K, V)
  MQA,  1 KV head:                      = 128 MiB    (smallest, but quality drops)
Loading that cache every step is the bottleneck; GQA is the default trade-off today.`, lang: "text" },
      { h: L("Faster exact attention and sparse attention", "Attention แม่นตรงที่เร็วขึ้น และ sparse attention") },
      { list: [
        L("**FlashAttention:** same exact result, but computed in blocks inside fast on-chip SRAM instead of writing the L×L matrix to slow GPU memory (HBM); 2–4× faster. Versions 2, 3 (H100, FP8) and 4 (Blackwell) tune it to new hardware.", "**FlashAttention:** ได้ผลลัพธ์เดิมทุกประการ แต่คำนวณเป็นก้อนใน SRAM บนชิปที่เร็ว แทนการเขียน matrix L×L ลงหน่วยความจำ GPU ที่ช้า (HBM) เร็วขึ้น 2–4 เท่า รุ่น 2, 3 (H100, FP8) และ 4 (Blackwell) ปรับให้เข้ากับ hardware ใหม่"),
        L("**Sparse attention** (BigBird): only some pairs — a local window + a few global tokens + a few random links — giving roughly linear cost.", "**Sparse attention** (BigBird): คิดแค่บางคู่ — หน้าต่างเฉพาะที่ + token global ไม่กี่ตัว + ลิงก์สุ่มไม่กี่อัน — ราคาเกือบเป็นเชิงเส้น"),
      ]},
      { h: L("Linear attention: the associativity trick", "Linear attention: เทคนิคการจัดกลุ่มการคูณ") },
      { code: `Replace softmax(QKᵀ) with ϕ(Q)ϕ(K)ᵀ (ϕ = elu + 1 keeps it positive). Then
  (ϕ(Q) ϕ(K)ᵀ) V      builds an L×L matrix first      → cost ~ L²·d
  ϕ(Q) (ϕ(K)ᵀ V)      builds a small d×d matrix first → cost ~ L·d²
Same answer (matrix multiplication is associative), very different cost.

L = 8,192 tokens, d = 128:   L²·d = 8.6 billion   vs   L·d² = 134 million  (64× less)

Recurrent form: S_i = S_{i−1} + ϕ(k_i)ᵀ v_i,   o_i = ϕ(q_i) S_i
→ generating a token costs O(1): just update S. Linear attention IS an RNN.
Chunkwise form: parallel attention inside chunks, recurrent S between chunks.
Downside: no sharp softmax focus; modern models mix linear and softmax layers.`, lang: "text" },
      { h: L("Normalisation tweaks", "การปรับ normalisation") },
      { code: `Post-LN (original): LayerNorm(x + Sublayer(x))    can be unstable
Pre-LN (modern):    x + Sublayer(LayerNorm(x))    stable, often no warm-up needed
RMSNorm: x / √(mean(x²)) · g     skip subtracting the mean → cheaper
  x = [3, 4]: mean(x²) = 12.5, √ = 3.54 → [0.85, 1.13]`, lang: "text" },
      { h: L("Vision Transformers", "Vision Transformer") },
      { list: [
        L("**ViT:** cut a 224×224 image into 16×16 patches → (224/16)² = 14 × 14 = 196 tokens, each a flattened 16·16·3 = 768 numbers, linearly projected and given positions. Needs very large pre-training data.", "**ViT:** ตัดภาพ 224×224 เป็นชิ้น 16×16 → (224/16)² = 14 × 14 = 196 token แต่ละชิ้นแผ่เป็นตัวเลข 16·16·3 = 768 ตัว ผ่าน linear projection และใส่ตำแหน่ง ต้องใช้ข้อมูล pre-train จำนวนมาก"),
        L("**Swin:** attention inside local windows, shifted between layers, with a shrinking hierarchy like a CNN: linear cost in image size. **ConvNeXt** shows a modernised CNN can match.", "**Swin:** attention ภายในหน้าต่างเฉพาะที่ เลื่อนหน้าต่างระหว่างชั้น และมีลำดับชั้นที่ย่อขนาดเหมือน CNN ราคาเป็นเชิงเส้นตามขนาดภาพ ส่วน **ConvNeXt** แสดงว่า CNN ที่ปรับให้ทันสมัยก็สู้ได้"),
      ]},
      { h: L("State-space models and Mamba", "State-space model และ Mamba") },
      { code: `SSM recurrence (like an RNN with no non-linearity):
  h_k = Ā h_{k−1} + B̄ x_k        y_k = C h_k

Scalar example: Ā = 0.5, B̄ = 1, C = 1, inputs x = 1, 0, 0
  h = 1, 0.5, 0.25 → the memory of the first input fades by half each step

S4: Ā, B̄, C fixed over time → the whole recurrence unrolls into one big
    convolution computed fast with FFT (HiPPO initialisation for long memory).
Mamba (S6): Δ, B, C are computed FROM the input x (selection mechanism),
    so it can choose what to remember or ignore, like attention.
    Loses the FFT trick, so it uses a hardware-aware parallel scan in SRAM.
    Linear training cost, O(1) memory per generated token.
Jamba: interleave Mamba and attention layers. Mamba ≈ gated linear attention.`, lang: "text" },
      { summary: [
        L("ALBERT factorises embeddings; MoE adds experts but runs only top-k per token.", "ALBERT แยก embedding ออกเป็นสองส่วน ส่วน MoE เพิ่ม expert แต่รันแค่ top-k ต่อ token"),
        L("RoPE rotates q, k so scores depend on relative position; GQA shrinks the KV cache.", "RoPE หมุน q, k ให้คะแนนขึ้นกับตำแหน่งสัมพัทธ์ และ GQA ลดขนาด KV cache"),
        L("Linear attention reorders (QKᵀ)V into Q(KᵀV): O(L) and RNN-like; Mamba is a selective SSM.", "linear attention จัดลำดับ (QKᵀ)V ใหม่เป็น Q(KᵀV): O(L) และคล้าย RNN ส่วน Mamba คือ SSM แบบเลือกได้"),
      ]},
    ],
  },
];
