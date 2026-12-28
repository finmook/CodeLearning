import { L, type Lesson } from "../types";

const TENSORS = L("Tensors", "Tensor");
const SCRATCH = L("Training from scratch", "Train เองตั้งแต่ศูนย์");
const MODELS = L("Building models", "สร้างโมเดล");
const REAL = L("Training for real", "Train แบบใช้งานจริง");
const LLM = L("From toy to LLM", "จากของเล่นสู่ LLM");

export const lessons: Lesson[] = [
  {
    section: TENSORS,
    title: L("What PyTorch is, and your first tensors", "PyTorch คืออะไร และ tensor ตัวแรก"),
    blocks: [
      { p: L(
        "PyTorch is a Python library for building and training neural networks. It gives you three things: **tensors** (arrays that can run on a GPU), **autograd** (it computes derivatives for you) and **ready-made parts** such as layers, losses and optimizers. In this track you first train a model using only tensors and autograd, then replace each hand-written piece with the professional version, so nothing stays magic.",
        "PyTorch คือ library ของ Python สำหรับสร้างและ train neural network มันให้สามอย่าง คือ **tensor** (array ที่รันบน GPU ได้), **autograd** (คำนวณอนุพันธ์ให้อัตโนมัติ) และ **ชิ้นส่วนสำเร็จรูป** เช่น layer, loss และ optimizer ในหัวข้อนี้เราจะ train โมเดลด้วย tensor กับ autograd ล้วนๆ ก่อน แล้วค่อยแทนที่โค้ดที่เขียนเองทีละชิ้นด้วยแบบมืออาชีพ จะได้ไม่มีส่วนไหนเป็นเวทมนตร์",
      )},
      { h: L("What is a tensor?", "tensor คืออะไร?") },
      { p: L(
        "A **tensor** is a grid of numbers with any number of dimensions. Everything in deep learning is one: the input data, the weights of the model, the predictions and the gradients.",
        "**tensor** คือตารางตัวเลขที่มีกี่มิติก็ได้ ทุกอย่างใน deep learning เป็น tensor ทั้งข้อมูล input, weight ของโมเดล, ค่าที่ทำนาย และ gradient",
      )},
      { code: `dims  name      example                       shape
0     scalar    5.0                           ()
1     vector    [1, 2, 3]                     (3,)
2     matrix    [[1, 2, 3], [4, 5, 6]]        (2, 3)
3     3-D       a batch of 8 sentences,       (8, 20, 64)
                20 tokens, 64 numbers each`, lang: "text" },
      { h: L("Three ways to create one", "สามวิธีสร้าง tensor") },
      { list: [
        L("**From data** you already have: `torch.tensor(list)`.", "**จากข้อมูล** ที่มีอยู่แล้ว: `torch.tensor(list)`"),
        L("**From a shape**: `torch.zeros`, `torch.ones`, `torch.randn` (random numbers from a normal distribution, used for starting weights).", "**จาก shape**: `torch.zeros`, `torch.ones`, `torch.randn` (สุ่มจากการแจกแจงปกติ ใช้เป็น weight เริ่มต้น)"),
        L("**Like another tensor**: `torch.zeros_like(x)`, `torch.randn_like(x)` copy the shape, dtype and device of `x`.", "**ให้เหมือน tensor อีกตัว**: `torch.zeros_like(x)`, `torch.randn_like(x)` ใช้ shape, dtype และ device ตาม `x`"),
      ]},
      { code: `import torch

x = torch.tensor([[1, 2, 3], [4, 5, 6]])      # from data
zeros = torch.zeros(2, 3)                     # from a shape
weights = torch.randn(3, 1)                   # random starting weights
noise = torch.randn_like(zeros)               # same shape and dtype as zeros

print(x.tolist())      # [[1, 2, 3], [4, 5, 6]]
print(zeros.tolist())  # [[0.0, 0.0, 0.0], [0.0, 0.0, 0.0]]
print(weights.shape)   # torch.Size([3, 1])
print(noise.shape)     # torch.Size([2, 3])`, lang: "py" },
      { h: L("Shape, dtype and device", "shape, dtype และ device") },
      { p: L(
        "Three attributes explain most PyTorch errors. Print them first when something breaks: **shape** is the size of each dimension, **dtype** is the number type, and **device** is where the data lives (CPU or GPU).",
        "attribute สามตัวนี้อธิบาย error ของ PyTorch ได้เกือบทั้งหมด เวลามีอะไรพังให้ print ดูก่อน **shape** คือขนาดของแต่ละมิติ **dtype** คือชนิดตัวเลข และ **device** คือที่อยู่ของข้อมูล (CPU หรือ GPU)",
      )},
      { code: `print(x.shape, x.dtype, x.device)  # torch.Size([2, 3]) torch.int64 cpu
print(weights.dtype)               # torch.float32

x = x.float()                      # int64 -> float32
print(x.dtype)                     # torch.float32

device = "cuda" if torch.cuda.is_available() else "cpu"
x = x.to(device)                   # returns a tensor on that device`, lang: "py" },
      { p: L(
        "Why **float32**? Learning means nudging weights by tiny amounts such as 0.001, and integers cannot hold that. `float32` is precise enough and uses half the memory of `float64`. Integers are for things you count or look up: class labels and token ids.",
        "ทำไมต้อง **float32**? การเรียนรู้คือการขยับ weight ทีละนิด เช่น 0.001 ซึ่งจำนวนเต็มเก็บไม่ได้ ส่วน `float32` ละเอียดพอและใช้ memory แค่ครึ่งเดียวของ `float64` จำนวนเต็มใช้กับสิ่งที่นับหรือใช้ค้นหา เช่น class label และ token id",
      )},
      { warn: L(
        "`torch.tensor([1, 2, 3])` makes an int64 tensor, and layers refuse it with a dtype mismatch error. Write `[1.0, 2.0, 3.0]` or call `.float()`. Also, the model and its data must be on the same device.",
        "`torch.tensor([1, 2, 3])` ได้ tensor ชนิด int64 ซึ่ง layer จะไม่รับและขึ้น error ว่า dtype ไม่ตรงกัน ให้เขียน `[1.0, 2.0, 3.0]` หรือเรียก `.float()` และโมเดลกับข้อมูลต้องอยู่บน device เดียวกัน",
      )},
      { summary: [
        L("A tensor is an n-dimensional grid of numbers; data, weights and gradients are all tensors.", "tensor คือตารางตัวเลข n มิติ ทั้งข้อมูล weight และ gradient เป็น tensor หมด"),
        L("Create from data, from a shape, or `_like` another tensor.", "สร้างจากข้อมูล จาก shape หรือแบบ `_like` ตาม tensor อื่น"),
        L("When something breaks, check shape, dtype and device.", "เวลาพังให้เช็ก shape, dtype และ device"),
      ]},
    ],
  },
  {
    section: TENSORS,
    title: L("Tensor math: * vs @, broadcasting and dim", "คณิตของ tensor: * กับ @, broadcasting และ dim"),
    blocks: [
      { p: L(
        "Neural networks are mostly two operations: multiply matrices and add. This lesson covers the shape rules behind them, because shape mistakes are the most common bug you will meet.",
        "neural network ส่วนใหญ่มีแค่สองอย่าง คือคูณ matrix แล้วบวก บทนี้สอนกฎเรื่อง shape ที่อยู่เบื้องหลัง เพราะ shape ผิดคือ bug ที่เจอบ่อยที่สุด",
      )},
      { h: L("Element-wise: + - * /", "ทีละตำแหน่ง: + - * /") },
      { p: L(
        "The normal operators work position by position, so the shapes must match (or be broadcastable, see below).",
        "operator ปกติทำงานทีละตำแหน่ง shape จึงต้องตรงกัน (หรือ broadcast กันได้ ดูด้านล่าง)",
      )},
      { code: `import torch

a = torch.tensor([[1, 2], [3, 4]])
b = torch.tensor([[10, 20], [30, 40]])

print((a + b).tolist())  # [[11, 22], [33, 44]]
print((a * b).tolist())  # [[10, 40], [90, 160]]
print((a @ b).tolist())  # [[70, 100], [150, 220]]`, lang: "py" },
      { h: L("Matrix multiplication: @", "คูณ matrix: @") },
      { p: L(
        "`@` takes each **row** of the left matrix and each **column** of the right one, multiplies them pair by pair and sums. That is a weighted sum, which is exactly what a neuron does. The inner sizes must match.",
        "`@` เอา **แถว** ของตัวซ้ายกับ **คอลัมน์** ของตัวขวามาคูณกันทีละคู่แล้วบวก นั่นคือ weighted sum ซึ่งเป็นสิ่งที่ neuron ทำพอดี ขนาดด้านในต้องตรงกัน",
      )},
      { code: `top-left of a @ b:   row [1, 2] · column [10, 30] = 1·10 + 2·30 = 70

shape rule:   (n, k) @ (k, m)  ->  (n, m)
                  └──┴── must be equal

(5, 3) @ (3, 2)  ->  (5, 2)     OK: 5 samples, 3 features -> 2 outputs
(5, 3) @ (2, 3)  ->  error      3 is not 2`, lang: "text" },
      { warn: L(
        "`*` and `@` often both run without an error on square matrices, but give different answers. If a model trains badly for no clear reason, check that you did not write `*` where you meant `@`.",
        "กับ matrix จัตุรัส `*` และ `@` มักรันผ่านทั้งคู่แต่ได้คำตอบคนละอย่าง ถ้าโมเดล train แล้วแย่โดยไม่รู้สาเหตุ ให้เช็กว่าไม่ได้เขียน `*` ตรงที่ตั้งใจจะใช้ `@`",
      )},
      { h: L("Broadcasting", "Broadcasting") },
      { p: L(
        "If shapes differ, PyTorch compares them from the **last** dimension backwards. Two sizes are compatible if they are equal, or one of them is 1, or one is missing. The smaller side is then stretched, without copying memory. This is how one bias is added to every row.",
        "ถ้า shape ต่างกัน PyTorch จะเทียบจากมิติ **สุดท้าย** ย้อนมาข้างหน้า สองขนาดเข้ากันได้ถ้าเท่ากัน หรือตัวหนึ่งเป็น 1 หรือตัวหนึ่งไม่มีมิตินั้น แล้วฝั่งที่เล็กกว่าจะถูกยืดออกโดยไม่ copy memory นี่คือวิธีที่ bias ชุดเดียวถูกบวกเข้าทุกแถว",
      )},
      { code: `x = torch.ones(2, 3)
bias = torch.tensor([10., 20., 30.])
print((x + bias).tolist())  # [[11.0, 21.0, 31.0], [11.0, 21.0, 31.0]]

# the classic trap: (3, 1) and (3,) broadcast to (3, 3)
pred = torch.zeros(3, 1)
target = torch.zeros(3)
print((pred - target).shape)               # torch.Size([3, 3])
print((pred - target.unsqueeze(1)).shape)  # torch.Size([3, 1])`, lang: "py" },
      { h: L("Reductions and dim", "การยุบค่า และ dim") },
      { p: L(
        "`sum`, `mean`, `max` collapse many numbers into fewer. With no argument they reduce everything. With `dim=k`, **dimension k disappears**. That sentence is the easiest way to remember it.",
        "`sum`, `mean`, `max` ยุบหลายตัวเลขให้เหลือน้อยลง ถ้าไม่ใส่ argument จะยุบทั้งหมด ถ้าใส่ `dim=k` **มิติ k จะหายไป** จำประโยคนี้ไว้ง่ายที่สุด",
      )},
      { code: `scores = torch.tensor([[10., 20., 30.],
                       [ 5., 10., 15.]])      # shape (2, 3)

print(scores.mean().item())                     # 15.0
print(scores.sum(dim=0).tolist())               # [15.0, 30.0, 45.0]
print(scores.sum(dim=1).tolist())               # [60.0, 30.0]
print(scores.mean(dim=1, keepdim=True).shape)   # torch.Size([2, 1])`, lang: "py" },
      { tip: L(
        "`.item()` turns a one-element tensor into a normal Python number, useful for printing a loss. `keepdim=True` keeps the reduced dimension with size 1, so the result still broadcasts against the original.",
        "`.item()` แปลง tensor ที่มีค่าเดียวเป็นตัวเลข Python ธรรมดา มีประโยชน์ตอน print loss ส่วน `keepdim=True` เก็บมิติที่ยุบไว้เป็นขนาด 1 ผลลัพธ์จึงยัง broadcast กับตัวเดิมได้",
      )},
      { summary: [
        L("`*` is position by position; `@` is matrix multiplication: (n, k) @ (k, m) = (n, m).", "`*` คือทีละตำแหน่ง ส่วน `@` คือคูณ matrix: (n, k) @ (k, m) = (n, m)"),
        L("Broadcasting stretches size-1 or missing dimensions; it can also hide bugs.", "broadcasting ยืดมิติที่เป็น 1 หรือไม่มี แต่ก็ซ่อน bug ได้เหมือนกัน"),
        L("`dim=k` means dimension k disappears.", "`dim=k` แปลว่ามิติ k หายไป"),
      ]},
    ],
  },
  {
    section: TENSORS,
    title: L("Selecting data: masks, argmax, topk, gather", "เลือกข้อมูล: mask, argmax, topk, gather"),
    blocks: [
      { p: L(
        "A model outputs a table of scores. To turn it into an answer you pick values out of it: the best class, the top 3 tokens, or the score of the correct label. These are the tools for that.",
        "โมเดลให้ผลเป็นตารางคะแนน การจะได้คำตอบต้องเลือกค่าออกมา เช่น class ที่ดีที่สุด, token 3 อันดับแรก หรือคะแนนของ label ที่ถูก บทนี้คือเครื่องมือสำหรับงานนั้น",
      )},
      { h: L("Indexing and slicing", "Indexing และ slicing") },
      { code: `import torch

x = torch.tensor([[ 1,  2,  3,  4],
                  [ 5,  6,  7,  8],
                  [ 9, 10, 11, 12]])

print(x[0].tolist())         # [1, 2, 3, 4]
print(x[:, 1].tolist())      # [2, 6, 10]
print(x[1:, -2:].tolist())   # [[7, 8], [11, 12]]
print(x[1, 2].item())        # 7`, lang: "py" },
      { p: L(
        "Read `x[:, 1]` as 'every row, column 1'. One index per dimension, separated by commas, and `:` means 'all of them'.",
        "อ่าน `x[:, 1]` ว่า 'ทุกแถว คอลัมน์ 1' ใส่ index หนึ่งตัวต่อหนึ่งมิติ คั่นด้วย comma และ `:` แปลว่า 'ทั้งหมด'",
      )},
      { h: L("Boolean masks and torch.where", "Boolean mask และ torch.where") },
      { p: L(
        "A comparison gives a tensor of True/False. Use it as an index to keep only the True positions; the result is always 1-D. `torch.where(cond, a, b)` instead keeps the shape and chooses `a` or `b` at each position.",
        "การเปรียบเทียบให้ tensor ของ True/False ใช้เป็น index เพื่อเก็บเฉพาะตำแหน่งที่เป็น True ผลลัพธ์จะเป็น 1 มิติเสมอ ส่วน `torch.where(cond, a, b)` คง shape เดิมไว้แล้วเลือก `a` หรือ `b` ในแต่ละตำแหน่ง",
      )},
      { code: `t = torch.tensor([-2., 3., -1., 5.])

print((t > 0).tolist())                     # [False, True, False, True]
print(t[t > 0].tolist())                    # [3.0, 5.0]
print(torch.where(t > 0, t, 0.0).tolist())  # [0.0, 3.0, 0.0, 5.0]`, lang: "py" },
      { tip: L(
        "The `torch.where` line above is exactly ReLU, the most common activation function: keep positives, turn negatives into 0.",
        "บรรทัด `torch.where` ด้านบนก็คือ ReLU พอดี ซึ่งเป็น activation function ที่ใช้บ่อยที่สุด คือเก็บค่าบวก และเปลี่ยนค่าลบเป็น 0",
      )},
      { h: L("argmax and topk", "argmax และ topk") },
      { p: L(
        "`max` tells you how big the best score is; `argmax` tells you **where** it is, and that position is the predicted class. `topk` returns both values and positions for the k best.",
        "`max` บอกว่าคะแนนสูงสุดเท่าไร ส่วน `argmax` บอกว่า **อยู่ตำแหน่งไหน** ซึ่งตำแหน่งนั้นคือ class ที่ทำนาย ส่วน `topk` คืนทั้งค่าและตำแหน่งของ k อันดับแรก",
      )},
      { code: `# 2 samples, 4 classes
scores = torch.tensor([[ 1., 9., 3., 5.],
                       [20., 4., 8., 6.]])

print(scores.argmax(dim=1).tolist())   # [1, 0]

values, idx = scores.topk(2, dim=1)
print(values.tolist())                 # [[9.0, 5.0], [20.0, 8.0]]
print(idx.tolist())                    # [[1, 3], [0, 2]]`, lang: "py" },
      { h: L("gather: a different column for each row", "gather: แต่ละแถวเลือกคนละคอลัมน์") },
      { p: L(
        "Suppose the correct labels are 2 for the first sample and 0 for the second, and you want the score each one received. The column differs per row, so a slice cannot do it. `gather(dim=1, index)` picks, in every row, the columns listed in `index`. Cross-entropy loss is built on this move.",
        "สมมติ label ที่ถูกคือ 2 สำหรับตัวอย่างแรก และ 0 สำหรับตัวที่สอง และอยากได้คะแนนของ label นั้น แต่ละแถวใช้คนละคอลัมน์ slice จึงทำไม่ได้ `gather(dim=1, index)` จะเลือกคอลัมน์ตาม `index` ในแต่ละแถว cross-entropy loss ก็สร้างจากท่านี้",
      )},
      { code: `labels = torch.tensor([2, 0])
picked = scores.gather(dim=1, index=labels.unsqueeze(1))
print(picked.tolist())   # [[3.0], [20.0]]

# row 0 -> column 2 -> 3      row 1 -> column 0 -> 20`, lang: "py" },
      { warn: L(
        "`index` must be int64 and have the same number of dimensions as the input. That is why the 1-D `labels` needs `unsqueeze(1)` to become shape (2, 1).",
        "`index` ต้องเป็น int64 และมีจำนวนมิติเท่ากับ input นี่คือเหตุผลที่ `labels` ซึ่งเป็น 1 มิติต้อง `unsqueeze(1)` ให้เป็น shape (2, 1)",
      )},
      { summary: [
        L("A mask filters and flattens; `torch.where` chooses and keeps the shape.", "mask กรองแล้วได้ 1 มิติ ส่วน `torch.where` เลือกค่าแล้วคง shape เดิม"),
        L("`argmax(dim=1)` on (samples, classes) gives one predicted class per sample.", "`argmax(dim=1)` กับตาราง (samples, classes) ให้ class ที่ทำนายหนึ่งค่าต่อตัวอย่าง"),
        L("`gather` picks a different column in each row.", "`gather` เลือกคนละคอลัมน์ในแต่ละแถว"),
      ]},
    ],
  },
  {
    section: SCRATCH,
    title: L("Autograd: derivatives for free", "Autograd: ได้อนุพันธ์ฟรี"),
    blocks: [
      { p: L(
        "Training asks one question again and again: if I make this weight slightly bigger, does the error go up or down, and how fast? The answer is a **derivative**, also called a **gradient** when there are many weights. Autograd is the part of PyTorch that computes it for you.",
        "การ train ถามคำถามเดียวซ้ำๆ ว่า ถ้าเพิ่ม weight ตัวนี้อีกนิด error จะขึ้นหรือลง และเร็วแค่ไหน? คำตอบคือ **อนุพันธ์** หรือเรียกว่า **gradient** เมื่อมีหลาย weight ส่วน autograd คือส่วนของ PyTorch ที่คำนวณให้เรา",
      )},
      { h: L("requires_grad: please track this one", "requires_grad: ช่วยติดตามตัวนี้ที") },
      { p: L(
        "Normal tensors are just data. Setting `requires_grad=True` marks a tensor as something to learn, a **parameter**, and PyTorch starts recording every operation that uses it.",
        "tensor ปกติเป็นแค่ข้อมูล การใส่ `requires_grad=True` คือการบอกว่า tensor นี้เป็นสิ่งที่ต้องเรียนรู้ หรือ **parameter** แล้ว PyTorch จะเริ่มบันทึกทุก operation ที่ใช้มัน",
      )},
      { code: `import torch

x = torch.tensor(3.0, requires_grad=True)
y = x ** 2 + 2 * x      # y = x² + 2x
y.backward()            # compute dy/dx

print(y.item())         # 15.0
print(x.grad.item())    # 8.0`, lang: "py" },
      { p: L(
        "Check by hand: the derivative of x² + 2x is 2x + 2, and at x = 3 that is 8. So near x = 3, increasing x by 0.01 increases y by about 0.08.",
        "ลองคิดมือ อนุพันธ์ของ x² + 2x คือ 2x + 2 เมื่อ x = 3 จะได้ 8 แปลว่าแถวๆ x = 3 ถ้าเพิ่ม x ไป 0.01 ค่า y จะเพิ่มประมาณ 0.08",
      )},
      { h: L("The computation graph", "Computation graph") },
      { p: L(
        "While the forward code runs, PyTorch builds a **computation graph**: which values came from which, through which operation. Each result keeps a `grad_fn`, a pointer to the operation that made it. `backward()` walks this graph from the end to the start and applies the **chain rule** at each step.",
        "ระหว่างที่โค้ดขาไปทำงาน PyTorch จะสร้าง **computation graph** ว่าค่าไหนมาจากค่าไหน ผ่าน operation อะไร ผลลัพธ์แต่ละตัวเก็บ `grad_fn` ที่ชี้ไปยัง operation ที่สร้างมัน แล้ว `backward()` จะเดินจากท้ายกลับมาต้น และใช้ **chain rule** ทีละขั้น",
      )},
      { code: `forward  ──────────────────────────►

  w ──┐
      ├─ [ × ] ── z ─── [ + ] ── y ─── [ (y−t)² ] ── loss
  x ──┘                   │
  b ──────────────────────┘

  ◄────────────────────────── backward (chain rule)`, lang: "text" },
      { code: `w = torch.tensor(2.0, requires_grad=True)
b = torch.tensor(1.0, requires_grad=True)
x = torch.tensor(3.0)          # data: not tracked

y = w * x + b                  # 7
loss = (y - 10.0) ** 2         # (7 - 10)² = 9
print(type(loss.grad_fn).__name__)  # PowBackward0

loss.backward()
print(w.grad.item())           # -18.0
print(b.grad.item())           # -6.0
print(x.grad)                  # None`, lang: "py" },
      { p: L(
        "By the chain rule, d(loss)/dw = 2·(y − 10)·x = 2·(−3)·3 = −18, and d(loss)/db = 2·(−3)·1 = −6. Both are negative: increasing `w` or `b` would lower the loss.",
        "ตาม chain rule d(loss)/dw = 2·(y − 10)·x = 2·(−3)·3 = −18 และ d(loss)/db = 2·(−3)·1 = −6 ทั้งคู่ติดลบ แปลว่าถ้าเพิ่ม `w` หรือ `b` loss จะลดลง",
      )},
      { h: L("Gradients accumulate", "gradient สะสมต่อกัน") },
      { p: L(
        "`backward()` **adds** to `.grad`; it does not replace it. This is useful in some cases, but in a normal loop you must reset it each step.",
        "`backward()` จะ **บวกเพิ่ม** เข้า `.grad` ไม่ได้เขียนทับ บางกรณีมีประโยชน์ แต่ใน loop ปกติต้อง reset ทุก step",
      )},
      { code: `w = torch.tensor(1.0, requires_grad=True)
(w * 5).backward()
(w * 5).backward()
print(w.grad.item())   # 10.0

w.grad.zero_()
print(w.grad.item())   # 0.0`, lang: "py" },
      { warn: L(
        "You can only call `backward()` with no arguments on a **single number**, which is why a loss is always reduced with a mean or sum. The graph is also freed after `backward()`; run the forward pass again before the next one.",
        "เรียก `backward()` แบบไม่ใส่ argument ได้กับ **ตัวเลขตัวเดียว** เท่านั้น loss จึงต้องยุบด้วย mean หรือ sum เสมอ และ graph จะถูกล้างหลัง `backward()` ต้องรัน forward ใหม่ก่อนเรียกครั้งถัดไป",
      )},
      { summary: [
        L("`requires_grad=True` marks a parameter; operations on it are recorded.", "`requires_grad=True` คือการบอกว่าเป็น parameter และบันทึก operation ที่ใช้มัน"),
        L("`loss.backward()` fills `.grad` of every parameter using the chain rule.", "`loss.backward()` ใส่ค่า `.grad` ให้ทุก parameter ด้วย chain rule"),
        L("Gradients add up until you zero them.", "gradient สะสมไปเรื่อยๆ จนกว่าจะล้างเป็นศูนย์"),
      ]},
    ],
  },
  {
    section: SCRATCH,
    title: L("The forward pass and the loss", "Forward pass และ loss"),
    blocks: [
      { p: L(
        "Now we build the smallest possible model, **linear regression**: ŷ = XW + b. We make data where we know the true answer, so we can see whether the model finds it.",
        "คราวนี้มาสร้างโมเดลที่เล็กที่สุด คือ **linear regression**: ŷ = XW + b เราจะสร้างข้อมูลที่รู้คำตอบจริงอยู่แล้ว จะได้เห็นว่าโมเดลหาเจอไหม",
      )},
      { h: L("1. Make the data", "1. สร้างข้อมูล") },
      { p: L(
        "The hidden rule is y = 2x + 1, plus a little random noise, because real data is never clean. The model sees only `X` and `y`; it must discover the 2 and the 1.",
        "กฎที่ซ่อนอยู่คือ y = 2x + 1 บวก noise นิดหน่อย เพราะข้อมูลจริงไม่เคยสะอาด โมเดลเห็นแค่ `X` กับ `y` และต้องหาเลข 2 กับ 1 เอง",
      )},
      { code: `import torch
torch.manual_seed(0)             # same random numbers every run

N = 100
X = torch.randn(N, 1)            # 100 samples, 1 feature
y = 2 * X + 1 + 0.1 * torch.randn(N, 1)

print(X.shape, y.shape)          # torch.Size([100, 1]) torch.Size([100, 1])`, lang: "py" },
      { h: L("2. Make the parameters", "2. สร้าง parameter") },
      { p: L(
        "`W` maps 1 input feature to 1 output, so its shape is (1, 1). `b` is one number. Both start at random values: the model begins by guessing.",
        "`W` แปลง 1 feature เป็น 1 output shape จึงเป็น (1, 1) ส่วน `b` เป็นตัวเลขเดียว ทั้งคู่เริ่มจากค่าสุ่ม คือโมเดลเริ่มจากการเดา",
      )},
      { code: `W = torch.randn(1, 1, requires_grad=True)
b = torch.randn(1, requires_grad=True)`, lang: "py" },
      { h: L("3. Forward pass: make predictions", "3. Forward pass: ทำนายผล") },
      { p: L(
        "The **forward pass** means running the input through the model to get predictions. One line handles all 100 samples at once.",
        "**forward pass** คือการส่ง input ผ่านโมเดลเพื่อให้ได้ค่าทำนาย บรรทัดเดียวจัดการได้ทั้ง 100 ตัวอย่างพร้อมกัน",
      )},
      { code: `y_hat = X @ W + b
print(y_hat.shape)   # torch.Size([100, 1])

# (100, 1) @ (1, 1) -> (100, 1),  then b is broadcast to every row`, lang: "py" },
      { h: L("4. Loss: how wrong are we?", "4. Loss: ผิดไปแค่ไหน?") },
      { p: L(
        "A **loss** squeezes all the errors into one number; smaller is better. For regression the usual choice is **mean squared error (MSE)**: take each error, square it, average. Squaring removes the sign, so +3 and −3 do not cancel out, and it punishes big mistakes much more than small ones.",
        "**loss** บีบ error ทั้งหมดให้เหลือตัวเลขเดียว ยิ่งน้อยยิ่งดี งาน regression มักใช้ **mean squared error (MSE)** คือเอา error แต่ละตัวมายกกำลังสองแล้วเฉลี่ย การยกกำลังสองทำให้เครื่องหมายหายไป +3 กับ −3 จึงไม่หักล้างกัน และลงโทษความผิดพลาดใหญ่หนักกว่าอันเล็กมาก",
      )},
      { code: `prediction  target  error   squared
    3.0       5.0    -2.0      4.0
    4.0       4.0     0.0      0.0
    8.0       7.0     1.0      1.0
                     mean  =   5 / 3 = 1.67`, lang: "text" },
      { code: `loss = ((y_hat - y) ** 2).mean()
print(loss.shape)          # torch.Size([])
print(loss.requires_grad)  # True`, lang: "py" },
      { warn: L(
        "Make sure `y_hat` and `y` have the same shape. If `y` were (100,), the subtraction would broadcast to (100, 100) and the loss would be a meaningless number. PyTorch raises no error in this hand-written version.",
        "ตรวจให้แน่ใจว่า `y_hat` กับ `y` shape เดียวกัน ถ้า `y` เป็น (100,) การลบจะ broadcast เป็น (100, 100) และ loss จะเป็นตัวเลขที่ไม่มีความหมาย โค้ดที่เขียนเองแบบนี้ PyTorch จะไม่ขึ้น error ให้",
      )},
      { summary: [
        L("Forward pass: input through the model to predictions, `X @ W + b`.", "forward pass: ส่ง input ผ่านโมเดลให้ได้ค่าทำนาย `X @ W + b`"),
        L("Loss: one number for how wrong the predictions are.", "loss: ตัวเลขเดียวที่บอกว่าทำนายผิดแค่ไหน"),
        L("MSE = mean of squared errors, for regression.", "MSE = ค่าเฉลี่ยของ error ยกกำลังสอง ใช้กับ regression"),
      ]},
    ],
  },
  {
    section: SCRATCH,
    title: L("Backward pass and gradient descent", "Backward pass และ gradient descent"),
    blocks: [
      { p: L(
        "We have a loss. Now we find out how each parameter affects it, then move each one a small step in the direction that lowers it. That is the whole idea of training.",
        "ตอนนี้เรามี loss แล้ว ต่อไปคือหาว่า parameter แต่ละตัวมีผลกับ loss อย่างไร แล้วขยับทีละก้าวเล็กๆ ไปในทิศที่ loss ลดลง นี่คือแนวคิดทั้งหมดของการ train",
      )},
      { h: L("Reading a gradient", "อ่านค่า gradient") },
      { list: [
        L("**Sign = direction.** Positive: increasing the weight raises the loss, so go down. Negative: increasing it lowers the loss, so go up.", "**เครื่องหมาย = ทิศทาง** บวก: เพิ่ม weight แล้ว loss เพิ่ม จึงต้องลด weight ลบ: เพิ่ม weight แล้ว loss ลด จึงต้องเพิ่ม weight"),
        L("**Size = steepness.** A large value means the loss is very sensitive to this weight; near 0 means it is almost flat.", "**ขนาด = ความชัน** ค่าเยอะแปลว่า loss ไวต่อ weight ตัวนี้มาก ใกล้ 0 แปลว่าเกือบราบ"),
      ]},
      { p: L(
        "Both cases give the same rule: **move against the gradient**. That is gradient descent.",
        "ทั้งสองกรณีได้กฎเดียวกัน คือ **เดินสวนทางกับ gradient** นี่คือ gradient descent",
      )},
      { code: `θ_new = θ_old − η · ∇L

θ   a parameter (W or b)
η   learning rate: size of the step, e.g. 0.01
∇L  gradient of the loss for that parameter

W = 0.5, grad = -3, η = 0.1   ->   W = 0.5 − 0.1·(−3) = 0.8   (went up)`, lang: "text" },
      { p: L(
        "Picture walking down a hill in fog. You cannot see the valley, but you can feel the slope under your feet. You take a step downhill, feel again, and repeat.",
        "ลองนึกว่าเดินลงเขาตอนหมอกลง มองไม่เห็นหุบเขา แต่รู้สึกถึงความชันใต้เท้าได้ ก็ก้าวลงไปหนึ่งก้าว รู้สึกใหม่ แล้วทำซ้ำ",
      )},
      { h: L("One step in code", "หนึ่ง step ในโค้ด") },
      { code: `import torch

W = torch.tensor([[0.5]], requires_grad=True)
b = torch.tensor([0.0], requires_grad=True)
X = torch.tensor([[1.0], [2.0]])
y = torch.tensor([[3.0], [5.0]])          # true rule: 2x + 1

loss = ((X @ W + b - y) ** 2).mean()
loss.backward()
print(loss.item())                        # 11.125
print(W.grad.item(), b.grad.item())       # -10.5 -6.5

lr = 0.1
with torch.no_grad():                     # do not record this
    W -= lr * W.grad
    b -= lr * b.grad

W.grad.zero_()                            # clean up for the next step
b.grad.zero_()

new_loss = ((X @ W + b - y) ** 2).mean()
print(round(new_loss.item(), 4))          # 1.1012`, lang: "py" },
      { p: L(
        "One step took the loss from 11.1 to 1.1. Three details in this code matter:",
        "step เดียว loss ลดจาก 11.1 เหลือ 1.1 มีสามจุดในโค้ดนี้ที่สำคัญ",
      )},
      { list: [
        L("`torch.no_grad()`: the update is bookkeeping, not part of the model. Without it PyTorch raises an error, because you are changing a tracked parameter in place.", "`torch.no_grad()`: การ update เป็นงานจัดการค่า ไม่ใช่ส่วนหนึ่งของโมเดล ถ้าไม่ใส่ PyTorch จะขึ้น error เพราะเรากำลังแก้ parameter ที่ถูกติดตามแบบ in-place"),
        L("`-=` changes the tensor **in place**. `W = W - lr * W.grad` would create a new tensor and only move the name `W` to it.", "`-=` แก้ tensor **ตัวเดิม** ส่วน `W = W - lr * W.grad` จะสร้าง tensor ใหม่แล้วแค่ย้ายชื่อ `W` ไปชี้"),
        L("`.zero_()`: gradients accumulate, so clear them. In PyTorch a trailing underscore always means 'change this tensor in place'.", "`.zero_()`: gradient สะสม จึงต้องล้าง ใน PyTorch ชื่อที่ลงท้ายด้วย underscore แปลว่า 'แก้ tensor ตัวนี้ในที่เดิม' เสมอ"),
      ]},
      { warn: L(
        "The same trap appears with real models: `weight = model[0].weight; weight = weight - lr * grad` only rebinds a local variable, and the model does not change. Use `weight -= lr * grad` inside `torch.no_grad()`.",
        "กับโมเดลจริงก็เจอกับดักเดียวกัน `weight = model[0].weight; weight = weight - lr * grad` แค่ย้ายชื่อตัวแปร โมเดลไม่เปลี่ยนเลย ให้ใช้ `weight -= lr * grad` ภายใน `torch.no_grad()`",
      )},
      { summary: [
        L("The gradient points uphill, so subtract it.", "gradient ชี้ขึ้นเขา จึงต้องลบออก"),
        L("The learning rate sets the size of the step.", "learning rate กำหนดขนาดก้าว"),
        L("Update in place inside `torch.no_grad()`, then zero the gradients.", "update แบบ in-place ใน `torch.no_grad()` แล้วล้าง gradient เป็นศูนย์"),
      ]},
    ],
  },
  {
    section: SCRATCH,
    title: L("The full training loop from scratch", "Training loop เต็มๆ แบบเขียนเอง"),
    blocks: [
      { p: L(
        "One step helps a little. Training is that step repeated. Here is a complete, runnable program with no `nn` and no optimizer: only tensors and autograd.",
        "step เดียวช่วยได้นิดหน่อย การ train คือการทำ step นั้นซ้ำๆ ด้านล่างคือโปรแกรมเต็มที่รันได้จริง ไม่มี `nn` ไม่มี optimizer มีแค่ tensor กับ autograd",
      )},
      { code: `import torch
torch.manual_seed(0)

# data: y = 2x + 1 + noise
X = torch.randn(100, 1)
y = 2 * X + 1 + 0.1 * torch.randn(100, 1)

# parameters start random
W = torch.randn(1, 1, requires_grad=True)
b = torch.randn(1, requires_grad=True)
lr = 0.01

for epoch in range(501):
    y_hat = X @ W + b                    # 1. forward
    loss = ((y_hat - y) ** 2).mean()     # 2. loss
    loss.backward()                      # 3. backward

    with torch.no_grad():                # 4. update
        W -= lr * W.grad
        b -= lr * b.grad

    W.grad.zero_()                       # 5. reset
    b.grad.zero_()

    if epoch % 100 == 0:
        print(f"{epoch:3d}  loss {loss.item():.4f}  W {W.item():.3f}  b {b.item():.3f}")`, lang: "py", label: "train_scratch.py" },
      { code: `  0  loss 11.2079  W -1.023  b 0.027
100  loss 0.1578  W 1.637  b 0.913
200  loss 0.0104  W 1.947  b 1.006
300  loss 0.0084  W 1.983  b 1.015
400  loss 0.0084  W 1.988  b 1.016
500  loss 0.0084  W 1.988  b 1.016`, lang: "text", label: "output" },
      { p: L(
        "The model was never told the rule, yet `W` moves towards 2 and `b` towards 1. The loss stops near 0.01, not at 0, because the noise we added has variance 0.1² = 0.01 and no straight line can explain it.",
        "ไม่มีใครบอกกฎให้โมเดลเลย แต่ `W` ขยับเข้าหา 2 และ `b` เข้าหา 1 ส่วน loss หยุดแถว 0.01 ไม่ใช่ 0 เพราะ noise ที่เราใส่มี variance 0.1² = 0.01 ซึ่งเส้นตรงเส้นไหนก็อธิบายไม่ได้",
      )},
      { h: L("The five steps", "ห้าขั้นตอน") },
      { list: [
        L("**Forward:** make predictions.", "**Forward:** ทำนายผล"),
        L("**Loss:** measure how wrong they are.", "**Loss:** วัดว่าผิดแค่ไหน"),
        L("**Backward:** find which way each parameter should move.", "**Backward:** หาว่า parameter แต่ละตัวควรขยับไปทางไหน"),
        L("**Update:** move them a small step.", "**Update:** ขยับไปหนึ่งก้าวเล็กๆ"),
        L("**Reset:** zero the gradients.", "**Reset:** ล้าง gradient เป็นศูนย์"),
      ]},
      { p: L(
        "An **epoch** is one full pass over the training data. Here every step uses all the data, so one step equals one epoch.",
        "**epoch** คือการผ่านข้อมูล train ครบหนึ่งรอบ ในที่นี้ทุก step ใช้ข้อมูลทั้งหมด หนึ่ง step จึงเท่ากับหนึ่ง epoch",
      )},
      { h: L("When it goes wrong", "เวลามันไม่เวิร์ก") },
      { list: [
        L("**Loss explodes or becomes nan:** the learning rate is too large, or you forgot to reset the gradients.", "**loss พุ่งหรือเป็น nan:** learning rate ใหญ่เกินไป หรือลืม reset gradient"),
        L("**Loss falls very slowly:** the learning rate is too small, or you need more epochs.", "**loss ลดช้ามาก:** learning rate เล็กเกินไป หรือต้องเพิ่ม epoch"),
        L("**Loss does not move at all:** the update is not reaching the parameters.", "**loss ไม่ขยับเลย:** การ update ไปไม่ถึง parameter"),
      ]},
      { tip: L(
        "Try it: set `lr = 0.0001`, then `lr = 1.5`, and watch the printed loss. Then comment out the reset lines. Breaking the loop on purpose is the quickest way to recognise these bugs later.",
        "ลองเล่นดู: ตั้ง `lr = 0.0001` แล้วลอง `lr = 1.5` ดู loss ที่พิมพ์ออกมา จากนั้นลอง comment บรรทัด reset ออก การจงใจทำให้พังคือวิธีที่เร็วที่สุดที่จะจำ bug พวกนี้ได้ในภายหลัง",
      )},
      { summary: [
        L("Forward, loss, backward, update, reset. Repeat.", "forward, loss, backward, update, reset แล้วทำซ้ำ"),
        L("One epoch = the whole training set seen once.", "หนึ่ง epoch = เห็นข้อมูล train ครบหนึ่งรอบ"),
        L("Noise in the data sets a floor the loss cannot go below honestly.", "noise ในข้อมูลเป็นพื้นที่ loss ลงไปต่ำกว่านั้นไม่ได้จริงๆ"),
      ]},
    ],
  },
  {
    section: MODELS,
    title: L("Layers: nn.Linear, nn.Sequential and counting parameters", "Layer: nn.Linear, nn.Sequential และการนับ parameter"),
    blocks: [
      { p: L(
        "Writing `X @ W + b` by hand is fine for one layer, not for fifty. `torch.nn` packages the weights and the math together as **layers** that you connect like blocks.",
        "เขียน `X @ W + b` เองได้ถ้ามี layer เดียว แต่ถ้ามีห้าสิบก็ไม่ไหว `torch.nn` รวม weight กับสูตรไว้ด้วยกันเป็น **layer** ที่ต่อกันได้เหมือนตัวต่อ",
      )},
      { h: L("nn.Linear", "nn.Linear") },
      { p: L(
        "`nn.Linear(in_features, out_features)` creates its own random `weight` and `bias`, already marked with `requires_grad=True`. `in_features` must equal the last dimension of your input.",
        "`nn.Linear(in_features, out_features)` สร้าง `weight` และ `bias` แบบสุ่มให้เอง และตั้ง `requires_grad=True` ไว้แล้ว `in_features` ต้องเท่ากับมิติสุดท้ายของ input",
      )},
      { code: `import torch
import torch.nn as nn

layer = nn.Linear(in_features=3, out_features=2)
x = torch.randn(5, 3)              # 5 samples, 3 features

print(layer(x).shape)              # torch.Size([5, 2])
print(layer.weight.shape)          # torch.Size([2, 3])
print(layer.bias.shape)            # torch.Size([2])

same = x @ layer.weight.T + layer.bias
print(torch.allclose(layer(x), same))  # True`, lang: "py" },
      { warn: L(
        "The weight is stored as (out, in), the reverse of the (in, out) `W` we wrote by hand. PyTorch computes `x @ weight.T + bias`. The result is the same; only the storage is flipped.",
        "weight ถูกเก็บเป็น (out, in) กลับด้านกับ `W` แบบ (in, out) ที่เราเขียนเอง PyTorch คำนวณ `x @ weight.T + bias` ผลลัพธ์เหมือนกัน แค่เก็บกลับด้าน",
      )},
      { h: L("Input, hidden and output layers", "Input, hidden และ output layer") },
      { p: L(
        "Data enters at the **input layer**, passes through one or more **hidden layers** and leaves at the **output layer**. The input size is fixed by your features and the output size by your task. The hidden sizes are your choice. `nn.Sequential` runs layers in order.",
        "ข้อมูลเข้าที่ **input layer** ผ่าน **hidden layer** หนึ่งชั้นขึ้นไป แล้วออกที่ **output layer** ขนาด input ถูกกำหนดโดย feature ขนาด output ถูกกำหนดโดยงาน ส่วนขนาด hidden เราเลือกเอง `nn.Sequential` จะรัน layer ตามลำดับ",
      )},
      { code: `model = nn.Sequential(
    nn.Linear(8, 4),    # 8 features -> 4 hidden neurons
    nn.ReLU(),          # activation (next lesson)
    nn.Linear(4, 2),    # 4 -> 2 outputs
)
print(model(torch.randn(10, 8)).shape)   # torch.Size([10, 2])`, lang: "py" },
      { p: L(
        "The output size of each layer must equal the input size of the next: 8→**4**, **4**→2. A mismatch gives the error `mat1 and mat2 shapes cannot be multiplied`.",
        "ขนาด output ของแต่ละ layer ต้องเท่ากับขนาด input ของ layer ถัดไป: 8→**4**, **4**→2 ถ้าไม่ตรงจะเจอ error `mat1 and mat2 shapes cannot be multiplied`",
      )},
      { h: L("Counting parameters", "การนับ parameter") },
      { p: L(
        "In a **fully connected** layer every neuron sees every input. A neuron with N inputs has N weights and 1 bias, so **N + 1 parameters**.",
        "ใน layer แบบ **fully connected** neuron ทุกตัวเห็น input ทุกตัว neuron ที่มี N input จะมี N weight กับ 1 bias รวมเป็น **N + 1 parameter**",
      )},
      { code: `Linear(8, 4):  4 neurons × (8 + 1) = 36
Linear(4, 2):  2 neurons × (4 + 1) = 10
                             total = 46`, lang: "text" },
      { code: `total = sum(p.numel() for p in model.parameters())
print(total)   # 46`, lang: "py" },
      { p: L(
        "More parameters means more **capacity**: the model can fit more complex patterns. It also trains slower, needs more memory and can memorise a small dataset instead of learning from it. ReLU has no parameters at all.",
        "parameter มากขึ้นแปลว่า **capacity** มากขึ้น คือโมเดลจับ pattern ที่ซับซ้อนกว่าได้ แต่ก็ train ช้าลง ใช้ memory มากขึ้น และอาจท่องจำข้อมูลชุดเล็กแทนที่จะเรียนรู้ ส่วน ReLU ไม่มี parameter เลย",
      )},
      { summary: [
        L("`nn.Linear(in, out)` holds a weight (out, in) and a bias (out).", "`nn.Linear(in, out)` เก็บ weight (out, in) และ bias (out)"),
        L("Neighbouring layers must agree on size.", "layer ที่ติดกันต้องมีขนาดตรงกัน"),
        L("Parameters of a linear layer = out × (in + 1).", "จำนวน parameter ของ linear layer = out × (in + 1)"),
      ]},
    ],
  },
  {
    section: MODELS,
    title: L("Activations and vanishing gradients", "Activation และ vanishing gradient"),
    blocks: [
      { p: L(
        "Stack two linear layers with nothing between them and you get... one linear layer. (xA)B is just x(AB). An **activation function** between layers adds a bend, so the network can learn curves and not only straight lines.",
        "ถ้าเอา linear layer สองชั้นมาต่อกันโดยไม่มีอะไรคั่น จะได้... linear layer ชั้นเดียว เพราะ (xA)B ก็คือ x(AB) **activation function** ที่คั่นระหว่าง layer ช่วยเพิ่มความโค้ง network จึงเรียนรู้เส้นโค้งได้ ไม่ใช่แค่เส้นตรง",
      )},
      { h: L("For hidden layers: the ReLU family", "สำหรับ hidden layer: ตระกูล ReLU") },
      { list: [
        L("**ReLU**: max(0, x). Fast and the default choice.", "**ReLU**: max(0, x) เร็วและเป็นตัวเลือกเริ่มต้น"),
        L("**Leaky ReLU**: negatives are multiplied by a small `negative_slope` (default 0.01) instead of becoming 0.", "**Leaky ReLU**: ค่าลบถูกคูณด้วย `negative_slope` เล็กๆ (default 0.01) แทนที่จะเป็น 0"),
        L("**GELU**: a smooth version of ReLU, common in Transformers.", "**GELU**: ReLU แบบเรียบ นิยมใช้ใน Transformer"),
      ]},
      { code: `import torch
import torch.nn as nn

x = torch.tensor([-2.0, -0.5, 0.0, 0.5, 2.0])

def show(t):
    return [round(v, 3) for v in t.tolist()]

print(show(nn.ReLU()(x)))                          # [0.0, 0.0, 0.0, 0.5, 2.0]
print(show(nn.LeakyReLU(negative_slope=0.05)(x)))  # [-0.1, -0.025, 0.0, 0.5, 2.0]
print(show(nn.GELU()(x)))                          # [-0.046, -0.154, 0.0, 0.346, 1.954]`, lang: "py" },
      { h: L("For outputs: sigmoid and softmax", "สำหรับ output: sigmoid และ softmax") },
      { p: L(
        "**Sigmoid** squeezes one number into 0..1, read as a probability for a yes/no question. **Softmax** turns a row of scores into probabilities that sum to 1, one per class.",
        "**sigmoid** บีบตัวเลขหนึ่งตัวให้อยู่ใน 0..1 อ่านเป็นความน่าจะเป็นของคำถามใช่/ไม่ใช่ ส่วน **softmax** แปลงคะแนนทั้งแถวเป็นความน่าจะเป็นที่รวมกันได้ 1 หนึ่งค่าต่อหนึ่ง class",
      )},
      { code: `print(round(torch.sigmoid(torch.tensor(6.0)).item(), 4))  # 0.9975

scores = torch.tensor([[1.0, 2.0, 3.0]])
probs = torch.softmax(scores, dim=-1)       # over the last dimension
print(show(probs[0]))                       # [0.09, 0.245, 0.665]
print(round(probs.sum().item(), 4))         # 1.0`, lang: "py" },
      { p: L(
        "`dim=-1` means the last dimension, the classes. Using `dim=0` on a batch would normalise across samples, which is a silent bug.",
        "`dim=-1` คือมิติสุดท้าย ซึ่งก็คือ class ถ้าใช้ `dim=0` กับ batch จะ normalise ข้ามตัวอย่าง ซึ่งเป็น bug ที่ไม่ขึ้น error",
      )},
      { h: L("Why not sigmoid in hidden layers?", "ทำไมไม่ใช้ sigmoid ใน hidden layer?") },
      { p: L(
        "Far from zero, sigmoid is nearly flat: it **saturates**, and its gradient is close to 0. Even at its steepest point the gradient is only 0.25. Backpropagation multiplies these across layers, so early layers receive almost nothing and stop learning. This is the **vanishing gradient** problem.",
        "เมื่อห่างจากศูนย์ sigmoid จะเกือบราบ เรียกว่า **saturate** และ gradient ใกล้ 0 แม้แต่จุดที่ชันที่สุด gradient ก็แค่ 0.25 ตอน backpropagation ค่าพวกนี้ถูกคูณต่อกันข้าม layer ทำให้ layer แรกๆ แทบไม่ได้อะไรเลยและหยุดเรียนรู้ นี่คือปัญหา **vanishing gradient**",
      )},
      { code: `for v in [0.0, 3.0, 10.0]:
    s = torch.tensor(v, requires_grad=True)
    torch.sigmoid(s).backward()
    r = torch.tensor(v, requires_grad=True)
    torch.relu(r).backward()
    print(f"x={v:4.1f}  sigmoid' {s.grad.item():.5f}  relu' {r.grad.item():.0f}")

print(f"ten sigmoid layers at best: {0.25 ** 10:.1e}")`, lang: "py" },
      { code: `x= 0.0  sigmoid' 0.25000  relu' 0
x= 3.0  sigmoid' 0.04518  relu' 1
x=10.0  sigmoid' 0.00005  relu' 1
ten sigmoid layers at best: 9.5e-07`, lang: "text", label: "output" },
      { p: L(
        "ReLU has gradient 1 for every positive input, so the signal survives through many layers. Its weakness is the other side: gradient 0 for negatives. A neuron that is negative for all inputs never updates again, a **dying neuron**. Leaky ReLU avoids this by keeping a small slope.",
        "ReLU มี gradient เป็น 1 สำหรับ input บวกทุกค่า สัญญาณจึงผ่านไปได้หลาย layer จุดอ่อนคืออีกฝั่ง gradient เป็น 0 สำหรับค่าลบ neuron ที่ได้ค่าลบกับทุก input จะไม่ถูก update อีกเลย เรียกว่า **dying neuron** ส่วน Leaky ReLU แก้ด้วยการเหลือความชันไว้นิดหน่อย",
      )},
      { summary: [
        L("No activation between linear layers = still one linear layer.", "ไม่มี activation คั่น linear layer = ยังเป็น linear layer เดียว"),
        L("Hidden layers: ReLU first, then Leaky ReLU or GELU.", "hidden layer: เริ่มที่ ReLU แล้วค่อยลอง Leaky ReLU หรือ GELU"),
        L("Sigmoid and softmax belong at the output; in hidden layers they make gradients vanish.", "sigmoid และ softmax ใช้ที่ output ถ้าใช้ใน hidden layer gradient จะหาย"),
      ]},
    ],
  },
  {
    section: MODELS,
    title: L("nn.Module and optimizers: the professional loop", "nn.Module และ optimizer: loop แบบมืออาชีพ"),
    blocks: [
      { p: L(
        "Time to replace our hand-written pieces. The logic stays exactly the same; there is just less code to get wrong.",
        "ถึงเวลาแทนที่ชิ้นส่วนที่เขียนเอง ตรรกะเหมือนเดิมทุกอย่าง แค่มีโค้ดที่จะเขียนผิดน้อยลง",
      )},
      { code: `From scratch                        Professional
──────────────────────────────────  ─────────────────────────────
W, b = torch.randn(...)             nn.Linear(1, 1) in an nn.Module
X @ W + b                           model(X)
((y_hat - y) ** 2).mean()           nn.MSELoss()
W -= lr * W.grad  (each parameter)  optimizer.step()
W.grad.zero_()    (each parameter)  optimizer.zero_grad()`, lang: "text" },
      { h: L("Writing an nn.Module", "เขียน nn.Module") },
      { p: L(
        "A model is a class that inherits from `nn.Module`. It has two parts: `__init__` **creates** the layers, and `forward` says **how data flows** through them. `Sequential` only does a straight line; a class can branch, loop or reuse layers.",
        "โมเดลคือ class ที่สืบทอดจาก `nn.Module` มีสองส่วน `__init__` **สร้าง** layer และ `forward` บอกว่า **ข้อมูลไหล** ผ่านอย่างไร `Sequential` ทำได้แค่เส้นตรง ส่วน class แตกกิ่ง วน loop หรือใช้ layer ซ้ำได้",
      )},
      { code: `import torch
import torch.nn as nn

class LinearRegression(nn.Module):
    def __init__(self, in_features, out_features):
        super().__init__()                    # required, and first
        self.linear = nn.Linear(in_features, out_features)

    def forward(self, x):
        return self.linear(x)

model = LinearRegression(1, 1)
print([name for name, _ in model.named_parameters()])  # ['linear.weight', 'linear.bias']`, lang: "py" },
      { warn: L(
        "Call `model(x)`, not `model.forward(x)`; the first also runs PyTorch's hooks. Assign layers to `self`, or use `nn.ModuleList`: layers kept in a plain Python list are invisible to `model.parameters()` and never train.",
        "ให้เรียก `model(x)` ไม่ใช่ `model.forward(x)` เพราะแบบแรกจะรัน hook ของ PyTorch ด้วย และต้องเก็บ layer ไว้ใน `self` หรือใช้ `nn.ModuleList` เพราะ layer ที่อยู่ใน list ธรรมดาของ Python จะไม่อยู่ใน `model.parameters()` และไม่ถูก train",
      )},
      { h: L("Optimizers", "Optimizer") },
      { p: L(
        "An **optimizer** holds the parameters and knows the update rule. `optim.SGD` is the plain gradient descent we wrote. `optim.Adam` also adapts the step size for each parameter and usually works well without much tuning; `AdamW` is the version used for most Transformers.",
        "**optimizer** ถือ parameter ไว้และรู้กฎการ update `optim.SGD` คือ gradient descent ธรรมดาที่เราเขียนเอง `optim.Adam` ปรับขนาดก้าวให้แต่ละ parameter ด้วย มักใช้ได้ดีโดยไม่ต้องจูนมาก ส่วน `AdamW` คือเวอร์ชันที่ใช้กับ Transformer ส่วนใหญ่",
      )},
      { code: `torch.manual_seed(0)
X = torch.randn(100, 1)
y = 2 * X + 1 + 0.1 * torch.randn(100, 1)

model = LinearRegression(1, 1)
optimizer = torch.optim.SGD(model.parameters(), lr=0.1)
loss_fn = nn.MSELoss()

for epoch in range(100):
    y_hat = model(X)             # forward
    loss = loss_fn(y_hat, y)     # prediction first, target second

    optimizer.zero_grad()        # the three-line mantra
    loss.backward()
    optimizer.step()

print(f"loss {loss.item():.4f}  W {model.linear.weight.item():.2f}  b {model.linear.bias.item():.2f}")  # loss 0.0084  W 1.99  b 1.02`, lang: "py", label: "train_pro.py" },
      { h: L("The three-line mantra", "คาถาสามบรรทัด") },
      { list: [
        L("`optimizer.zero_grad()`: forget the old gradients.", "`optimizer.zero_grad()`: ลืม gradient เก่า"),
        L("`loss.backward()`: compute the new ones.", "`loss.backward()`: คำนวณตัวใหม่"),
        L("`optimizer.step()`: update every parameter.", "`optimizer.step()`: update ทุก parameter"),
      ]},
      { p: L(
        "`zero_grad` can go anywhere before `backward`, but never between `backward` and `step`: that would erase the gradients you are about to use.",
        "`zero_grad` อยู่ตรงไหนก็ได้ก่อน `backward` แต่ห้ามอยู่ระหว่าง `backward` กับ `step` เพราะจะลบ gradient ที่กำลังจะใช้",
      )},
      { h: L("Looking inside", "ดูข้างใน") },
      { code: `net = nn.Sequential(nn.Linear(4, 3), nn.ReLU(), nn.Linear(3, 1))
net(torch.randn(2, 4)).sum().backward()

print(net[0].weight.grad.shape)   # torch.Size([3, 4])
print(net[2].bias.grad.shape)     # torch.Size([1])`, lang: "py" },
      { p: L(
        "A gradient always has the same shape as its parameter: one slope for each number.",
        "gradient มี shape เดียวกับ parameter ของมันเสมอ คือหนึ่งค่าความชันต่อหนึ่งตัวเลข",
      )},
      { summary: [
        L("`__init__` creates layers, `forward` connects them.", "`__init__` สร้าง layer ส่วน `forward` ต่อเข้าด้วยกัน"),
        L("zero_grad, backward, step: in that order, every step.", "zero_grad, backward, step ตามลำดับนี้ทุก step"),
        L("SGD is what you wrote by hand; Adam adapts the step per parameter.", "SGD คือสิ่งที่เราเขียนเอง ส่วน Adam ปรับขนาดก้าวต่อ parameter"),
      ]},
    ],
  },
  {
    section: MODELS,
    title: L("Embedding, LayerNorm and Dropout", "Embedding, LayerNorm และ Dropout"),
    blocks: [
      { p: L(
        "Besides `nn.Linear` and activations, three more layers appear in almost every language model. Each solves one specific problem.",
        "นอกจาก `nn.Linear` และ activation ยังมีอีกสาม layer ที่อยู่ในโมเดลภาษาแทบทุกตัว แต่ละตัวแก้ปัญหาหนึ่งอย่าง",
      )},
      { h: L("nn.Embedding: ids to vectors", "nn.Embedding: จาก id เป็น vector") },
      { p: L(
        "Text becomes integer token ids, but the size of an id means nothing: token 200 is not 'twice' token 100. An **embedding** is a lookup table with one learnable row per id. Similar words can end up with similar rows after training.",
        "ข้อความถูกแปลงเป็น token id ที่เป็นจำนวนเต็ม แต่ขนาดของ id ไม่มีความหมาย token 200 ไม่ใช่ 'สองเท่า' ของ token 100 **embedding** คือตารางค้นหาที่มีหนึ่งแถวต่อหนึ่ง id และเรียนรู้ได้ หลัง train คำที่คล้ายกันอาจได้แถวที่คล้ายกัน",
      )},
      { code: `import torch
import torch.nn as nn

emb = nn.Embedding(num_embeddings=1000, embedding_dim=16)
ids = torch.tensor([[5, 42, 5]])       # 1 sentence, 3 tokens (int64)
out = emb(ids)

print(out.shape)                              # torch.Size([1, 3, 16])
print(torch.equal(out[0, 0], out[0, 2]))      # True
print(torch.equal(out[0, 0], emb.weight[5]))  # True`, lang: "py" },
      { h: L("nn.LayerNorm: keep the numbers in range", "nn.LayerNorm: คุมตัวเลขให้อยู่ในช่วง") },
      { p: L(
        "After many layers the numbers can grow huge or shrink to nothing. **LayerNorm** rescales each sample to mean 0 and standard deviation 1, then applies a learnable scale and shift. Training becomes more stable.",
        "ผ่านไปหลาย layer ตัวเลขอาจใหญ่มหาศาลหรือหดจนแทบไม่เหลือ **LayerNorm** ปรับแต่ละตัวอย่างให้มี mean 0 และ standard deviation 1 แล้วใช้ scale กับ shift ที่เรียนรู้ได้ ทำให้การ train เสถียรขึ้น",
      )},
      { code: `norm = nn.LayerNorm(4)
x = torch.tensor([[1., 2., 3., 4.],
                  [100., 200., 300., 400.]])

for row in norm(x).tolist():
    print([round(v, 2) for v in row])`, lang: "py" },
      { code: `[-1.34, -0.45, 0.45, 1.34]
[-1.34, -0.45, 0.45, 1.34]`, lang: "text", label: "output" },
      { p: L(
        "Rows that differed by 100 times now look the same. Only the pattern inside each row is left.",
        "สองแถวที่ต่างกัน 100 เท่าตอนนี้ดูเหมือนกัน เหลือแค่ pattern ภายในแต่ละแถว",
      )},
      { h: L("nn.Dropout: do not rely on one neuron", "nn.Dropout: อย่าพึ่ง neuron ตัวเดียว") },
      { p: L(
        "During training, **dropout** sets each value to 0 with probability `p`, and scales the rest by 1/(1−p) so the expected total stays the same. The network cannot depend on any single neuron, which reduces memorising. During evaluation it does nothing.",
        "ตอน train **dropout** จะตั้งแต่ละค่าเป็น 0 ด้วยความน่าจะเป็น `p` แล้วขยายค่าที่เหลือด้วย 1/(1−p) ให้ผลรวมคาดหวังเท่าเดิม network จึงพึ่ง neuron ตัวใดตัวหนึ่งไม่ได้ ช่วยลดการท่องจำ ส่วนตอน evaluate จะไม่ทำอะไรเลย",
      )},
      { code: `drop = nn.Dropout(p=0.5)
ones = torch.ones(1000)

drop.train()
print(sorted(set(drop(ones).tolist())))   # [0.0, 2.0]

drop.eval()
print(sorted(set(drop(ones).tolist())))   # [1.0]`, lang: "py" },
      { warn: L(
        "Dropout behaves differently in the two modes, so switch with `model.train()` and `model.eval()`. Forgetting `eval()` makes your predictions random.",
        "dropout ทำงานต่างกันในสองโหมด จึงต้องสลับด้วย `model.train()` และ `model.eval()` ถ้าลืม `eval()` ค่าทำนายจะสุ่มไปมา",
      )},
      { summary: [
        L("Embedding: a learnable row for each integer id.", "Embedding: หนึ่งแถวที่เรียนรู้ได้ต่อหนึ่ง id"),
        L("LayerNorm: each sample to mean 0, std 1, then a learnable scale and shift.", "LayerNorm: ปรับแต่ละตัวอย่างเป็น mean 0, std 1 แล้ว scale กับ shift ที่เรียนรู้ได้"),
        L("Dropout: random zeros in training, nothing in eval.", "Dropout: สุ่มเป็นศูนย์ตอน train ไม่ทำอะไรตอน eval"),
      ]},
    ],
  },
  {
    section: MODELS,
    title: L("Choosing the output and the loss", "เลือก output และ loss ให้ตรงงาน"),
    blocks: [
      { p: L(
        "The hidden layers can look the same for every problem. What changes with the task is the end of the network: the number of outputs, the final activation and the loss.",
        "hidden layer หน้าตาเหมือนกันได้ทุกงาน สิ่งที่เปลี่ยนตามงานคือปลายทางของ network ได้แก่ จำนวน output, activation ตัวสุดท้าย และ loss",
      )},
      { code: `Task                  Outputs    Loss (give it raw scores)   To read a prediction
────────────────────  ─────────  ──────────────────────────  ────────────────────
Binary (spam or not)  1          BCEWithLogitsLoss           sigmoid(x) > 0.5
Multi-class (1 of C)  C          CrossEntropyLoss            argmax(dim=1)
Regression (a price)  1 (or n)   MSELoss                     the number itself`, lang: "text" },
      { p: L(
        "Raw scores before sigmoid or softmax are called **logits**. The two classification losses above apply the activation themselves, in a numerically safer way.",
        "คะแนนดิบก่อนผ่าน sigmoid หรือ softmax เรียกว่า **logits** loss ของงาน classification ทั้งสองตัวด้านบนจะใช้ activation ให้เองภายใน ด้วยวิธีที่ปลอดภัยเชิงตัวเลขกว่า",
      )},
      { h: L("Binary classification", "Binary classification") },
      { code: `import torch
import torch.nn as nn
import torch.nn.functional as F

logits = torch.tensor([[2.0], [-1.0]])
target = torch.tensor([[1.0], [0.0]])       # floats, same shape as logits

print(round(nn.BCEWithLogitsLoss()(logits, target).item(), 4))        # 0.2201
print(round(nn.BCELoss()(torch.sigmoid(logits), target).item(), 4))   # 0.2201
print((torch.sigmoid(logits) > 0.5).tolist())                         # [[True], [False]]`, lang: "py" },
      { p: L(
        "Two equal routes: a model ending in `nn.Sigmoid()` with `BCELoss`, or a model ending in raw scores with `BCEWithLogitsLoss`. Prefer the second.",
        "มีสองทางที่ได้ผลเท่ากัน คือโมเดลที่จบด้วย `nn.Sigmoid()` คู่กับ `BCELoss` หรือโมเดลที่จบด้วยคะแนนดิบคู่กับ `BCEWithLogitsLoss` แนะนำทางที่สอง",
      )},
      { h: L("Multi-class: one-hot and cross-entropy", "Multi-class: one-hot และ cross-entropy") },
      { p: L(
        "**One-hot encoding** writes class k as a vector of zeros with a 1 at position k. Cross-entropy is minus the log of the probability the model gave to the correct class: confident and right is near 0, confident and wrong is large.",
        "**one-hot encoding** เขียน class k เป็น vector ของศูนย์ที่มี 1 ตรงตำแหน่ง k ส่วน cross-entropy คือค่าลบของ log ความน่าจะเป็นที่โมเดลให้กับ class ที่ถูก มั่นใจและถูกจะได้ใกล้ 0 มั่นใจแต่ผิดจะได้ค่าสูง",
      )},
      { code: `print(F.one_hot(torch.tensor([0, 2]), num_classes=3).tolist())  # [[1, 0, 0], [0, 0, 1]]

scores = torch.tensor([[-5.2, 4.6, 0.8]])   # the model strongly prefers class 1
loss_fn = nn.CrossEntropyLoss()

# the correct class is 0: confident and wrong, so a big loss
print(round(loss_fn(scores, torch.tensor([0])).item(), 4))                 # 9.8222
print(round(loss_fn(scores, torch.tensor([[1.0, 0.0, 0.0]])).item(), 4))   # 9.8222

# if the correct class were 1, the loss would be tiny
print(round(loss_fn(scores, torch.tensor([1])).item(), 4))                 # 0.0222`, lang: "py" },
      { p: L(
        "The target can be class indices (int64, shape `(N,)`) or one-hot floats (shape `(N, C)`). Indices are simpler and use less memory.",
        "target เป็นเลข class ก็ได้ (int64, shape `(N,)`) หรือ one-hot แบบ float ก็ได้ (shape `(N, C)`) แบบเลข class ง่ายกว่าและใช้ memory น้อยกว่า",
      )},
      { warn: L(
        "Do not put `nn.Softmax` at the end of a model trained with `CrossEntropyLoss`. Softmax would be applied twice; there is no error, but gradients shrink and the model learns slowly. Apply softmax only when you want to read probabilities.",
        "อย่าใส่ `nn.Softmax` ท้ายโมเดลที่ train ด้วย `CrossEntropyLoss` เพราะจะกลายเป็น softmax สองรอบ ไม่มี error แต่ gradient จะเล็กลงและโมเดลเรียนช้า ใช้ softmax เฉพาะตอนอยากอ่านค่าความน่าจะเป็น",
      )},
      { h: L("Regression", "Regression") },
      { p: L(
        "No final activation: a price or temperature can be any number. Keep prediction and target in the same `(N, 1)` shape, or `MSELoss` will broadcast them and only give you a warning.",
        "ไม่มี activation ตัวสุดท้าย เพราะราคาหรืออุณหภูมิเป็นเลขอะไรก็ได้ ให้ค่าทำนายกับ target มี shape `(N, 1)` เหมือนกัน ไม่อย่างนั้น `MSELoss` จะ broadcast แล้วแค่ขึ้น warning",
      )},
      { summary: [
        L("Binary: 1 logit + BCEWithLogitsLoss. Multi-class: C logits + CrossEntropyLoss. Regression: MSELoss.", "Binary: 1 logit + BCEWithLogitsLoss, Multi-class: C logits + CrossEntropyLoss, Regression: MSELoss"),
        L("CrossEntropyLoss already contains softmax.", "CrossEntropyLoss มี softmax อยู่ข้างในแล้ว"),
        L("Targets: int64 indices for cross-entropy, floats for BCE and MSE.", "target: เลข class แบบ int64 สำหรับ cross-entropy ส่วน BCE และ MSE ใช้ float"),
      ]},
    ],
  },
  {
    section: REAL,
    title: L("Dataset, DataLoader and mini-batches", "Dataset, DataLoader และ mini-batch"),
    blocks: [
      { p: L(
        "So far each step used all the data at once. Real datasets do not fit in memory, and updating once per full pass is slow. Instead we split the data into **mini-batches** and update after each one.",
        "ที่ผ่านมาแต่ละ step ใช้ข้อมูลทั้งหมดพร้อมกัน แต่ข้อมูลจริงใหญ่เกิน memory และการ update แค่ครั้งเดียวต่อรอบก็ช้า เราจึงแบ่งข้อมูลเป็น **mini-batch** แล้ว update หลังจบแต่ละ batch",
      )},
      { h: L("Two objects", "สอง object") },
      { list: [
        L("**Dataset**: knows how many samples there are and how to get sample i. `TensorDataset` wraps tensors you already have.", "**Dataset**: รู้ว่ามีกี่ตัวอย่าง และหยิบตัวอย่างที่ i อย่างไร `TensorDataset` ห่อ tensor ที่มีอยู่แล้ว"),
        L("**DataLoader**: takes a dataset and hands out batches, shuffled if you ask.", "**DataLoader**: รับ dataset แล้วแจกเป็น batch และสลับลำดับให้ถ้าสั่ง"),
      ]},
      { code: `import torch
import torch.nn as nn
from torch.utils.data import TensorDataset, DataLoader

torch.manual_seed(0)
X = torch.randn(10, 3)                       # 10 samples, 3 features
y = X.sum(dim=1, keepdim=True)               # shape (10, 1)

dataset = TensorDataset(X, y)
features, label = dataset[0]
print(len(dataset), features.shape, label.shape)  # 10 torch.Size([3]) torch.Size([1])

loader = DataLoader(dataset, batch_size=4, shuffle=True)
print(len(loader))                                # 3
print([xb.shape[0] for xb, yb in loader])         # [4, 4, 2]`, lang: "py" },
      { p: L(
        "10 samples in batches of 4 give 3 batches, the last one smaller. `drop_last=True` would skip it.",
        "10 ตัวอย่าง batch ละ 4 ได้ 3 batch โดยอันสุดท้ายเล็กกว่า ถ้าใส่ `drop_last=True` จะข้ามอันนั้นไป",
      )},
      { h: L("Batch, step, epoch", "Batch, step, epoch") },
      { list: [
        L("**Batch size**: samples per update. 32 is a common start. Smaller is noisier; larger is smoother but needs more memory.", "**batch size**: จำนวนตัวอย่างต่อการ update หนึ่งครั้ง มักเริ่มที่ 32 เล็กกว่าจะแกว่งกว่า ใหญ่กว่าจะนิ่งกว่าแต่ใช้ memory มากกว่า"),
        L("**Step** (iteration): one batch, one update.", "**step** (iteration): หนึ่ง batch หนึ่ง update"),
        L("**Epoch**: every batch once. Steps per epoch = samples ÷ batch size, rounded up.", "**epoch**: ครบทุก batch หนึ่งรอบ จำนวน step ต่อ epoch = ตัวอย่าง ÷ batch size ปัดขึ้น"),
      ]},
      { h: L("The loop you will write most often", "loop ที่จะได้เขียนบ่อยที่สุด") },
      { code: `model = nn.Sequential(nn.Linear(3, 8), nn.ReLU(), nn.Linear(8, 1))
optimizer = torch.optim.Adam(model.parameters(), lr=0.01)
loss_fn = nn.MSELoss()

for epoch in range(200):
    total = 0.0
    for xb, yb in loader:                    # inner loop: batches
        loss = loss_fn(model(xb), yb)
        optimizer.zero_grad()
        loss.backward()
        optimizer.step()
        total += loss.item() * len(xb)       # undo the mean for this batch
    if epoch == 0:
        first = total / len(dataset)

print(total / len(dataset) < first / 10)     # True`, lang: "py" },
      { tip: L(
        "Use `loss.item()` when adding up losses. Adding the tensor itself keeps every batch's graph alive, and memory grows until the program crashes.",
        "ตอนรวม loss ให้ใช้ `loss.item()` ถ้าบวก tensor ตรงๆ graph ของทุก batch จะค้างอยู่ และ memory จะโตจนโปรแกรมล่ม",
      )},
      { h: L("Your own Dataset", "เขียน Dataset เอง") },
      { p: L(
        "For files on disk, write a class with two methods. Load each item only when asked for, so the whole dataset never has to be in memory.",
        "ถ้าข้อมูลเป็นไฟล์บนดิสก์ ให้เขียน class ที่มีสอง method และโหลดแต่ละตัวเมื่อถูกขอเท่านั้น จะได้ไม่ต้องเก็บข้อมูลทั้งหมดใน memory",
      )},
      { code: `from torch.utils.data import Dataset

class Squares(Dataset):
    def __init__(self, n):
        self.n = n
    def __len__(self):
        return self.n
    def __getitem__(self, i):
        x = torch.tensor([float(i)])
        return x, x ** 2

xb, yb = next(iter(DataLoader(Squares(100), batch_size=3)))
print(xb.tolist(), yb.tolist())   # [[0.0], [1.0], [2.0]] [[0.0], [1.0], [4.0]]`, lang: "py" },
      { warn: L(
        "Shuffle the training loader, so the model cannot learn the order of the data. Validation and test loaders do not need shuffling.",
        "ให้ shuffle loader ของข้อมูล train โมเดลจะได้ไม่เรียนรู้ลำดับของข้อมูล ส่วน loader ของ validation และ test ไม่ต้อง shuffle",
      )},
      { summary: [
        L("Dataset = one sample at a time; DataLoader = shuffled batches.", "Dataset = ทีละตัวอย่าง, DataLoader = batch ที่สลับลำดับแล้ว"),
        L("One update per batch; one epoch is all the batches.", "update หนึ่งครั้งต่อ batch และหนึ่ง epoch คือทุก batch"),
        L("Outer loop: epochs. Inner loop: batches.", "loop นอก: epoch, loop ใน: batch"),
      ]},
    ],
  },
  {
    section: REAL,
    title: L("Learning rate and momentum", "Learning rate และ momentum"),
    blocks: [
      { p: L(
        "If you tune only one number, tune the **learning rate**. This lesson shows what too small, too large and just right look like, and how momentum helps when the path is not smooth.",
        "ถ้าจะจูนแค่ตัวเดียว ให้จูน **learning rate** บทนี้แสดงให้เห็นว่าเล็กไป ใหญ่ไป และพอดีเป็นอย่างไร และ momentum ช่วยอย่างไรเมื่อทางไม่เรียบ",
      )},
      { h: L("Three learning rates on the same hill", "learning rate สามค่าบนเนินเดียวกัน") },
      { p: L(
        "We minimise f(x) = x², whose lowest point is x = 0, starting from x = 5 and taking 20 steps.",
        "เราจะหาจุดต่ำสุดของ f(x) = x² ซึ่งอยู่ที่ x = 0 โดยเริ่มจาก x = 5 แล้วเดิน 20 step",
      )},
      { code: `import torch

def descend(lr, momentum=0.0, steps=20):
    x = torch.tensor(5.0, requires_grad=True)
    opt = torch.optim.SGD([x], lr=lr, momentum=momentum)
    for _ in range(steps):
        opt.zero_grad()
        (x ** 2).backward()
        opt.step()
    return x.item()

for lr in [0.001, 0.1, 1.1]:
    print(f"lr={lr}: x = {descend(lr):.3f}")`, lang: "py" },
      { code: `lr=0.001: x = 4.804
lr=0.1: x = 0.058
lr=1.1: x = 191.688`, lang: "text", label: "output" },
      { list: [
        L("**Too small (0.001):** right direction, but barely moves.", "**เล็กไป (0.001):** ทิศถูก แต่แทบไม่ขยับ"),
        L("**Good (0.1):** almost at 0.", "**พอดี (0.1):** เกือบถึง 0 แล้ว"),
        L("**Too large (1.1):** each step jumps over the valley and lands higher on the other side. It diverges.", "**ใหญ่ไป (1.1):** แต่ละก้าวกระโดดข้ามหุบเขาไปตกอีกฝั่งที่สูงกว่าเดิม คือ diverge"),
      ]},
      { p: L(
        "Typical values are 0.01 to 0.0001. Change it by factors of about 3 to 10 when searching, not by small additions.",
        "ค่าที่ใช้บ่อยคือ 0.01 ถึง 0.0001 ตอนค้นหาให้เปลี่ยนทีละประมาณ 3 ถึง 10 เท่า ไม่ใช่บวกทีละนิด",
      )},
      { h: L("Convex and non-convex", "Convex และ non-convex") },
      { p: L(
        "x² is **convex**: one valley, so downhill always leads to the best point. The loss of a neural network is **non-convex**, with many valleys. A **local minimum** is the bottom of one valley but not the lowest point overall, the **global minimum**.",
        "x² เป็น **convex** มีหุบเขาเดียว เดินลงไปเรื่อยๆ ก็ถึงจุดที่ดีที่สุดเสมอ แต่ loss ของ neural network เป็น **non-convex** มีหลายหุบเขา **local minimum** คือก้นของหุบเขาหนึ่ง แต่ไม่ใช่จุดต่ำสุดของทั้งหมด ซึ่งเรียกว่า **global minimum**",
      )},
      { h: L("Momentum", "Momentum") },
      { p: L(
        "Plain gradient descent stops wherever the ground is flat. **Momentum** keeps part of the previous step, like a ball that is already rolling, so it can pass through small dips. Typical values are 0.85 to 0.99, and 0.9 is a common start.",
        "gradient descent ธรรมดาจะหยุดตรงไหนก็ตามที่พื้นราบ **momentum** เก็บส่วนหนึ่งของก้าวก่อนหน้าไว้ เหมือนลูกบอลที่กำลังกลิ้ง จึงผ่านหลุมเล็กๆ ไปได้ ค่าที่ใช้บ่อยคือ 0.85 ถึง 0.99 โดยมักเริ่มที่ 0.9",
      )},
      { code: `velocity = momentum · velocity + gradient
x        = x − lr · velocity`, lang: "text" },
      { code: `def f(x):                         # two valleys; the right one is shallower
    return x**4 - 3 * x**2 + 0.8 * x

def run(momentum):
    x = torch.tensor(2.0, requires_grad=True)
    opt = torch.optim.SGD([x], lr=0.01, momentum=momentum)
    for _ in range(300):
        opt.zero_grad()
        f(x).backward()
        opt.step()
    return x.item(), f(x).item()

for m in [0.0, 0.9]:
    x_end, loss = run(m)
    print(f"momentum={m}: x = {x_end:.2f}, loss = {loss:.2f}")`, lang: "py" },
      { code: `momentum=0.0: x = 1.15, loss = -1.30
momentum=0.9: x = -1.29, loss = -3.26`, lang: "text", label: "output" },
      { p: L(
        "Without momentum the ball stops in the first valley. With 0.9 it rolls over the bump into the deeper one. Momentum gives no guarantee, but it often helps.",
        "ถ้าไม่มี momentum ลูกบอลจะหยุดในหุบเขาแรก ถ้าใช้ 0.9 มันจะกลิ้งข้ามเนินไปยังหุบเขาที่ลึกกว่า momentum ไม่ได้รับประกันผล แต่มักจะช่วย",
      )},
      { summary: [
        L("Too small is slow, too large diverges. Typical: 1e-2 to 1e-4.", "เล็กไปก็ช้า ใหญ่ไปก็ diverge ค่าทั่วไปคือ 1e-2 ถึง 1e-4"),
        L("Neural network losses are non-convex.", "loss ของ neural network เป็น non-convex"),
        L("Momentum (about 0.9) carries speed through small dips.", "momentum (ประมาณ 0.9) พาความเร็วผ่านหลุมเล็กๆ ไปได้"),
      ]},
    ],
  },
  {
    section: REAL,
    title: L("Initialization, saving and transfer learning", "Initialization, การบันทึก และ transfer learning"),
    blocks: [
      { p: L(
        "Where the weights start affects how well training goes. You can start from good random numbers, or, better, from a model somebody has already trained.",
        "จุดเริ่มต้นของ weight มีผลกับการ train เราเริ่มจากค่าสุ่มที่ดีได้ หรือดีกว่านั้น คือเริ่มจากโมเดลที่มีคน train ไว้แล้ว",
      )},
      { h: L("Layer initialization", "การตั้งค่าเริ่มต้นของ layer") },
      { p: L(
        "Weights that are too large make outputs explode; too small and the signal fades. All zeros is worst: every neuron computes the same thing and gets the same gradient, so they never become different. PyTorch layers already start with small random values scaled to the layer size. You can change them with `nn.init`.",
        "weight ใหญ่ไป output จะระเบิด เล็กไปสัญญาณจะจางหาย ถ้าเป็นศูนย์หมดจะแย่ที่สุด เพราะทุก neuron คำนวณเหมือนกันและได้ gradient เหมือนกัน จึงไม่มีวันต่างกัน layer ของ PyTorch เริ่มด้วยค่าสุ่มเล็กๆ ที่ปรับตามขนาด layer อยู่แล้ว ถ้าอยากเปลี่ยนให้ใช้ `nn.init`",
      )},
      { code: `import torch
import torch.nn as nn

layer = nn.Linear(16, 32)
nn.init.uniform_(layer.weight, a=0.0, b=1.0)      # in place (underscore)
print(0 <= layer.weight.min() and layer.weight.max() <= 1)  # tensor(True)

nn.init.kaiming_normal_(layer.weight, nonlinearity="relu")  # good with ReLU
nn.init.zeros_(layer.bias)                                  # zero bias is fine`, lang: "py" },
      { h: L("Saving and loading", "บันทึกและโหลด") },
      { p: L(
        "Save the **state_dict**, a dictionary of parameter names and tensors. To load it, build the same model in code first and then fill in the numbers.",
        "ให้บันทึก **state_dict** ซึ่งเป็น dictionary ของชื่อ parameter กับ tensor ตอนโหลดให้สร้างโมเดลแบบเดียวกันในโค้ดก่อน แล้วค่อยใส่ตัวเลขเข้าไป",
      )},
      { code: `def make_model():
    return nn.Sequential(nn.Linear(4, 8), nn.ReLU(), nn.Linear(8, 2))

model = make_model()
torch.save(model.state_dict(), "model.pth")

restored = make_model()
restored.load_state_dict(torch.load("model.pth"))

x = torch.randn(3, 4)
print(torch.equal(model(x), restored(x)))   # True`, lang: "py" },
      { warn: L(
        "`torch.save(model)` stores the whole object with pickle. Since PyTorch 2.6, `torch.load` refuses such files unless you pass `weights_only=False`, because a pickle file can run any code. Only do that with files you trust.",
        "`torch.save(model)` บันทึกทั้ง object ด้วย pickle ตั้งแต่ PyTorch 2.6 `torch.load` จะไม่ยอมโหลดไฟล์แบบนี้ เว้นแต่ใส่ `weights_only=False` เพราะไฟล์ pickle รันโค้ดอะไรก็ได้ ให้ทำเฉพาะกับไฟล์ที่เชื่อถือได้",
      )},
      { h: L("Transfer learning and fine-tuning", "Transfer learning และ fine-tuning") },
      { p: L(
        "**Transfer learning** reuses a model trained on one task as the start for a similar one. A model that already understands images can learn your 5 categories from a few hundred photos. **Fine-tuning** is the common way to do it: load the trained weights and continue training with a small learning rate.",
        "**transfer learning** คือการเอาโมเดลที่ train กับงานหนึ่งมาเป็นจุดเริ่มของงานที่คล้ายกัน โมเดลที่เข้าใจภาพอยู่แล้วเรียนรู้ 5 หมวดของเราได้จากรูปไม่กี่ร้อยรูป **fine-tuning** คือวิธีที่ใช้บ่อย คือโหลด weight ที่ train แล้วมา train ต่อด้วย learning rate เล็กๆ",
      )},
      { p: L(
        "Often you **freeze** the early layers, which hold general knowledge, and train only the last ones. Freezing means `requires_grad = False`.",
        "บ่อยครั้งเราจะ **freeze** layer แรกๆ ซึ่งเก็บความรู้ทั่วไป แล้ว train แค่ layer ท้ายๆ การ freeze คือการตั้ง `requires_grad = False`",
      )},
      { code: `for name, param in model.named_parameters():
    if name.startswith("0."):          # the first layer
        param.requires_grad = False

model[2] = nn.Linear(8, 5)             # new output layer: 5 classes

trainable = [p for p in model.parameters() if p.requires_grad]
optimizer = torch.optim.Adam(trainable, lr=1e-4)

print([n for n, p in model.named_parameters() if p.requires_grad])  # ['2.weight', '2.bias']
print(sum(p.numel() for p in trainable))                            # 45`, lang: "py" },
      { summary: [
        L("Never start all weights at zero; the PyTorch defaults are sensible.", "อย่าเริ่ม weight ทั้งหมดที่ศูนย์ ค่า default ของ PyTorch ใช้ได้ดีอยู่แล้ว"),
        L("Save `state_dict()`, not the whole model.", "บันทึก `state_dict()` ไม่ใช่ทั้งโมเดล"),
        L("Fine-tune: load, freeze early layers, replace the last one, use a small learning rate.", "fine-tune: โหลด, freeze layer แรกๆ, เปลี่ยน layer สุดท้าย, ใช้ learning rate เล็ก"),
      ]},
    ],
  },
  {
    section: REAL,
    title: L("Evaluating: validation, accuracy and overfitting", "การประเมินผล: validation, accuracy และ overfitting"),
    blocks: [
      { p: L(
        "A low training loss only proves the model knows the data it has seen. What you want is **generalization**: good answers on new data. To measure it, keep some data away from training.",
        "training loss ต่ำพิสูจน์แค่ว่าโมเดลรู้จักข้อมูลที่เคยเห็น สิ่งที่เราต้องการคือ **generalization** คือตอบข้อมูลใหม่ได้ดี จะวัดได้ต้องกันข้อมูลบางส่วนไว้ไม่ให้ใช้ train",
      )},
      { h: L("Three splits", "แบ่งข้อมูลสามส่วน") },
      { code: `train       80–90%   adjusts the parameters
validation  10–20%   chooses hyperparameters, spots overfitting
test         5–10%   used once, at the very end, for the final score`, lang: "text" },
      { p: L(
        "If you make choices by looking at the test score, it stops being an honest measure. That is why validation exists.",
        "ถ้าตัดสินใจอะไรจากการดูคะแนน test มันจะไม่ใช่การวัดที่ซื่อตรงอีกต่อไป validation จึงมีไว้เพื่อสิ่งนี้",
      )},
      { h: L("Training plus validation", "Train พร้อม validation") },
      { code: `import torch
import torch.nn as nn
from torch.utils.data import TensorDataset, DataLoader, random_split

torch.manual_seed(0)
X = torch.randn(500, 2)
y = (X[:, 0] * X[:, 1] > 0).long()       # class 1 when the signs match

train_set, val_set = random_split(TensorDataset(X, y), [400, 100])
train_loader = DataLoader(train_set, batch_size=32, shuffle=True)
val_loader = DataLoader(val_set, batch_size=100)

model = nn.Sequential(nn.Linear(2, 32), nn.ReLU(), nn.Linear(32, 2))
optimizer = torch.optim.Adam(model.parameters(), lr=0.01)
loss_fn = nn.CrossEntropyLoss()

def evaluate(loader):
    model.eval()                         # dropout etc. off
    loss_sum, correct, n = 0.0, 0, 0
    with torch.no_grad():                # no graph: faster, less memory
        for xb, yb in loader:
            logits = model(xb)
            loss_sum += loss_fn(logits, yb).item() * len(yb)
            correct += (logits.argmax(dim=1) == yb).sum().item()
            n += len(yb)
    return loss_sum / n, correct / n

print("before:", evaluate(val_loader)[1] < 0.8)   # before: True
for epoch in range(30):
    model.train()                        # back to training mode
    for xb, yb in train_loader:
        loss = loss_fn(model(xb), yb)
        optimizer.zero_grad()
        loss.backward()
        optimizer.step()
    val_loss, val_acc = evaluate(val_loader)

print("after:", val_acc > 0.9)                    # after: True`, lang: "py" },
      { warn: L(
        "`model.eval()` and `torch.no_grad()` do different jobs. `eval()` changes how layers like dropout behave; `no_grad()` stops recording gradients. Use both when evaluating, and call `model.train()` before training again.",
        "`model.eval()` กับ `torch.no_grad()` ทำคนละหน้าที่ `eval()` เปลี่ยนพฤติกรรมของ layer อย่าง dropout ส่วน `no_grad()` หยุดบันทึก gradient ตอนประเมินให้ใช้ทั้งคู่ แล้วเรียก `model.train()` ก่อนกลับไป train",
      )},
      { h: L("Reading the two curves", "อ่านกราฟสองเส้น") },
      { list: [
        L("**Both high:** underfitting. The model is too small, or has not trained long enough.", "**สูงทั้งคู่:** underfitting โมเดลเล็กไป หรือ train ไม่นานพอ"),
        L("**Both falling together:** good, keep going.", "**ลดลงด้วยกัน:** ดี ทำต่อ"),
        L("**Training falls, validation rises:** **overfitting**. The model is memorising. The best model is the one from before the curves split.", "**training ลด แต่ validation เพิ่ม:** **overfitting** โมเดลกำลังท่องจำ โมเดลที่ดีที่สุดคือตอนก่อนที่เส้นจะแยกกัน"),
      ]},
      { h: L("Accuracy with torchmetrics", "วัด accuracy ด้วย torchmetrics") },
      { p: L(
        "Loss is what the optimizer needs; people prefer **accuracy**, the share of correct predictions. The separate package `torchmetrics` adds up results over batches for you.",
        "loss คือสิ่งที่ optimizer ต้องใช้ แต่คนอยากดู **accuracy** คือสัดส่วนที่ทำนายถูก package แยกชื่อ `torchmetrics` ช่วยรวมผลข้าม batch ให้",
      )},
      { code: `import torchmetrics                       # pip install torchmetrics

metric = torchmetrics.Accuracy(task="multiclass", num_classes=3)

metric.update(torch.tensor([0, 1, 2]), torch.tensor([0, 1, 1]))   # 2 of 3
metric.update(torch.tensor([2]), torch.tensor([2]))               # 1 of 1
print(metric.compute().item())   # 0.75
metric.reset()                   # before the next epoch`, lang: "py" },
      { tip: L(
        "Accuracy can mislead when classes are unbalanced. If 99% of emails are not spam, always answering 'not spam' scores 99% and catches nothing. Look at precision and recall too.",
        "accuracy หลอกเราได้เมื่อ class ไม่สมดุล ถ้าอีเมล 99% ไม่ใช่ spam การตอบว่า 'ไม่ใช่ spam' ตลอดจะได้ 99% แต่จับอะไรไม่ได้เลย ให้ดู precision และ recall ด้วย",
      )},
      { summary: [
        L("Train to learn, validate to choose, test once to report.", "train เพื่อเรียนรู้, validation เพื่อเลือก, test ครั้งเดียวเพื่อรายงานผล"),
        L("Evaluate with `model.eval()` and `torch.no_grad()`.", "ประเมินด้วย `model.eval()` และ `torch.no_grad()`"),
        L("Training loss down and validation loss up means overfitting.", "training loss ลดแต่ validation loss เพิ่ม คือ overfitting"),
      ]},
    ],
  },
  {
    section: REAL,
    title: L("A recipe: fight overfitting and tune", "สูตรทำงาน: สู้ overfitting และจูน"),
    blocks: [
      { p: L(
        "When a model performs badly, changing things at random wastes days. Work in three steps, in this order.",
        "เวลาโมเดลทำได้ไม่ดี การเปลี่ยนนู่นนี่แบบสุ่มจะเสียเวลาเป็นวันๆ ให้ทำสามขั้นตามลำดับนี้",
      )},
      { h: L("Step 1: overfit the training set", "ขั้นที่ 1: ทำให้ overfit ข้อมูล train ก่อน") },
      { p: L(
        "First prove the model **can** learn. Take one small batch and train on it until the loss is near 0. If it cannot memorise a few samples, there is a bug in the data, the loss or the loop, and no tuning will fix that.",
        "ก่อนอื่นพิสูจน์ว่าโมเดล **เรียนได้** หยิบ batch เล็กๆ หนึ่งอันมา train จน loss ใกล้ 0 ถ้าจำแค่ไม่กี่ตัวอย่างยังไม่ได้ แปลว่ามี bug ในข้อมูล, loss หรือ loop ซึ่งจูนยังไงก็ไม่หาย",
      )},
      { code: `import torch
import torch.nn as nn

torch.manual_seed(0)
xb = torch.randn(8, 10)                 # one batch, kept fixed
yb = torch.randint(0, 3, (8,))          # even random labels can be memorised

model = nn.Sequential(nn.Linear(10, 64), nn.ReLU(), nn.Linear(64, 3))
optimizer = torch.optim.Adam(model.parameters(), lr=0.01)

for _ in range(200):
    loss = nn.functional.cross_entropy(model(xb), yb)
    optimizer.zero_grad()
    loss.backward()
    optimizer.step()

print(loss.item() < 0.01)                         # True
print((model(xb).argmax(1) == yb).all().item())   # True`, lang: "py", label: "sanity check" },
      { h: L("Step 2: reduce overfitting", "ขั้นที่ 2: ลด overfitting") },
      { p: L(
        "Now scale up to the full data and close the gap between training and validation. **Regularization** is the name for the tools that do this.",
        "ต่อไปใช้ข้อมูลเต็ม แล้วลดช่องว่างระหว่าง training กับ validation เครื่องมือกลุ่มนี้เรียกว่า **regularization**",
      )},
      { list: [
        L("**More data**: the best fix, if you can get it.", "**ข้อมูลเพิ่ม**: แก้ได้ดีที่สุด ถ้าหามาได้"),
        L("**Data augmentation**: make new samples by flipping, rotating or cropping images. Keep the label true: a flipped cat is a cat, but a rotated 6 is a 9.", "**data augmentation**: สร้างตัวอย่างใหม่โดยพลิก หมุน หรือ crop ภาพ แต่ label ต้องยังถูก แมวที่พลิกแล้วก็ยังเป็นแมว แต่เลข 6 ที่หมุนแล้วกลายเป็น 9"),
        L("**Dropout**: `nn.Dropout(p=0.5)` after an activation.", "**dropout**: `nn.Dropout(p=0.5)` หลัง activation"),
        L("**Weight decay**: pulls weights towards 0 at each step, so the model prefers simple solutions. It is an optimizer argument, usually 1e-4 to 1e-2.", "**weight decay**: ดึง weight เข้าหา 0 ทุก step โมเดลจึงชอบคำตอบที่เรียบง่าย เป็น argument ของ optimizer มักใช้ 1e-4 ถึง 1e-2"),
        L("**Early stopping** or a smaller model.", "**early stopping** หรือใช้โมเดลเล็กลง"),
      ]},
      { code: `model = nn.Sequential(
    nn.Linear(10, 64), nn.ReLU(),
    nn.Dropout(p=0.3),
    nn.Linear(64, 3),
)
optimizer = torch.optim.AdamW(model.parameters(), lr=1e-3, weight_decay=1e-2)`, lang: "py" },
      { warn: L(
        "Too much regularization causes underfitting: training accuracy falls and validation falls with it. Add one thing at a time and watch both numbers.",
        "regularization มากไปทำให้ underfitting คือ training accuracy ตกและ validation ก็ตกตาม ให้เพิ่มทีละอย่างแล้วดูทั้งสองค่า",
      )},
      { h: L("Step 3: tune hyperparameters", "ขั้นที่ 3: จูน hyperparameter") },
      { p: L(
        "**Hyperparameters** are the settings you choose and training does not learn: learning rate, momentum, batch size, layer sizes, dropout. **Grid search** tries every combination of fixed values. **Random search** samples values from a range, and usually finds good settings with fewer runs, because each run tests a new value of every hyperparameter.",
        "**hyperparameter** คือค่าที่เราเลือกเองและการ train ไม่ได้เรียนรู้ให้ เช่น learning rate, momentum, batch size, ขนาด layer, dropout **grid search** ลองทุกชุดของค่าที่กำหนดไว้ ส่วน **random search** สุ่มค่าจากช่วง และมักเจอค่าที่ดีโดยรันน้อยครั้งกว่า เพราะแต่ละรอบได้ลองค่าใหม่ของทุก hyperparameter",
      )},
      { code: `import random
random.seed(0)

# grid: 3 × 3 = 9 runs, but only 3 different learning rates
grid = [(lr, m) for lr in [1e-2, 1e-3, 1e-4] for m in [0.85, 0.92, 0.99]]
print(len(grid), len({lr for lr, _ in grid}))        # 9 3

# random: 9 runs, 9 different learning rates
trials = [(10 ** random.uniform(-4, -2), random.uniform(0.85, 0.99)) for _ in range(9)]
print(len(trials), len({lr for lr, _ in trials}))    # 9 9`, lang: "py" },
      { tip: L(
        "Sample the learning rate as `10 ** uniform(-4, -2)`, not `uniform(0.0001, 0.01)`. The second would spend about 90% of its tries above 0.001.",
        "ให้สุ่ม learning rate แบบ `10 ** uniform(-4, -2)` ไม่ใช่ `uniform(0.0001, 0.01)` เพราะแบบหลังจะใช้ประมาณ 90% ของการลองไปกับค่าที่มากกว่า 0.001",
      )},
      { summary: [
        L("1. Overfit a small batch to prove the code works.", "1. overfit batch เล็กๆ เพื่อพิสูจน์ว่าโค้ดถูก"),
        L("2. Reduce overfitting: data, augmentation, dropout, weight decay.", "2. ลด overfitting: ข้อมูล, augmentation, dropout, weight decay"),
        L("3. Tune hyperparameters on validation; prefer random search.", "3. จูน hyperparameter ด้วย validation และเลือก random search ก่อน"),
      ]},
    ],
  },
  {
    section: LLM,
    title: L("From two parameters to billions", "จากสอง parameter สู่หลายพันล้าน"),
    blocks: [
      { p: L(
        "Our first model had 2 parameters. Llama 3 8B has about 8 billion. The surprising part is how much stays the same: the same layers, the same autograd and the same loop. This lesson builds a real piece of a Transformer from the parts you know.",
        "โมเดลแรกของเรามี 2 parameter ส่วน Llama 3 8B มีประมาณ 8 พันล้าน ที่น่าแปลกใจคือมีอะไรเหมือนเดิมเยอะมาก ทั้ง layer, autograd และ loop บทนี้จะสร้างชิ้นส่วนจริงของ Transformer จากสิ่งที่รู้แล้ว",
      )},
      { h: L("The feed-forward network (FFN)", "Feed-forward network (FFN)") },
      { p: L(
        "Each Transformer block has two parts: **attention**, where tokens share information, and a **feed-forward network**, which processes each token on its own. The FFN is just `Linear → GELU → Linear`: expand to a wider space (classically 4 times), bend, and shrink back.",
        "Transformer แต่ละ block มีสองส่วน คือ **attention** ที่ token แลกเปลี่ยนข้อมูลกัน และ **feed-forward network** ที่ประมวลผลแต่ละ token แยกกัน FFN คือแค่ `Linear → GELU → Linear` ขยายไปยังพื้นที่กว้างขึ้น (แบบดั้งเดิม 4 เท่า) ทำให้โค้ง แล้วหดกลับ",
      )},
      { code: `import torch
import torch.nn as nn

class FeedForward(nn.Module):
    def __init__(self, d_model, d_hidden):
        super().__init__()
        self.up = nn.Linear(d_model, d_hidden)
        self.act = nn.GELU()
        self.down = nn.Linear(d_hidden, d_model)

    def forward(self, x):
        return self.down(self.act(self.up(x)))

ffn = FeedForward(d_model=512, d_hidden=2048)
x = torch.randn(2, 10, 512)          # 2 sentences, 10 tokens, 512 numbers each

print(ffn(x).shape)                           # torch.Size([2, 10, 512])
print(sum(p.numel() for p in ffn.parameters()))  # 2099712`, lang: "py" },
      { p: L(
        "`nn.Linear` works on the last dimension only, so any number of leading dimensions is fine. The input and output shapes match, which lets blocks be stacked. Two million parameters in one small piece, counted with the same rule: 2048 × 513 + 512 × 2049.",
        "`nn.Linear` ทำงานกับมิติสุดท้ายเท่านั้น จะมีมิติข้างหน้ากี่มิติก็ได้ shape ขาเข้าและขาออกเท่ากัน จึงซ้อน block ต่อกันได้ ชิ้นเล็กๆ ชิ้นเดียวมีสองล้าน parameter นับด้วยกฎเดิม: 2048 × 513 + 512 × 2049",
      )},
      { h: L("The scale", "ขนาด") },
      { code: `                     our toy model      Llama 3 8B
───────────────────  ─────────────────  ───────────────────────────
parameters           2                  about 8,000,000,000
layers               1                  32 Transformer blocks
width                1                  4096
input                one number         tokens (vocabulary ~128,000)
output               one number         a score for every token
loss                 MSE                cross-entropy on the next token
optimizer            SGD                AdamW-style (typical for LLMs)
hardware             a laptop, seconds  thousands of GPUs`, lang: "text" },
      { tip: L(
        "Llama's own FFN is a variation called SwiGLU: three linear layers without bias and a SiLU gate. Same idea, slightly different parts.",
        "FFN ของ Llama จริงๆ เป็นแบบดัดแปลงชื่อ SwiGLU มี linear สาม layer ที่ไม่มี bias และมี gate แบบ SiLU แนวคิดเดียวกัน แค่ชิ้นส่วนต่างไปนิดหน่อย",
      )},
      { h: L("Next-token prediction is classification", "การทำนาย token ถัดไปคือ classification") },
      { p: L(
        "A language model gives one score for each token in the vocabulary, and the correct class is the token that really came next. That is multi-class classification. Here is a tiny one that learns to count in a circle: 0, 1, 2, ... 9, 0.",
        "โมเดลภาษาให้คะแนนหนึ่งค่าต่อ token แต่ละตัวใน vocabulary และ class ที่ถูกคือ token ที่ตามมาจริงๆ นั่นคือ multi-class classification ด้านล่างคือตัวจิ๋วที่เรียนรู้การนับวน: 0, 1, 2, ... 9, 0",
      )},
      { code: `torch.manual_seed(0)
VOCAB, D = 10, 32

model = nn.Sequential(
    nn.Embedding(VOCAB, D),        # token id -> vector
    nn.LayerNorm(D),
    FeedForward(D, 4 * D),
    nn.Linear(D, VOCAB),           # vector -> one score per token
)
optimizer = torch.optim.AdamW(model.parameters(), lr=1e-2)
loss_fn = nn.CrossEntropyLoss()

tokens = torch.arange(10)          # input:  0 1 2 ... 9
target = (tokens + 1) % 10         # target: 1 2 3 ... 0

for step in range(100):
    loss = loss_fn(model(tokens), target)
    optimizer.zero_grad()
    loss.backward()
    optimizer.step()

t = torch.tensor([7])
out = []
for _ in range(5):                 # generate: feed each prediction back in
    t = model(t).argmax(dim=-1)
    out.append(t.item())
print(out)   # [8, 9, 0, 1, 2]`, lang: "py", label: "tiny next-token model" },
      { p: L(
        "It only looks at one token at a time. Adding **attention** lets it use the whole context, and then you have a Transformer. The Pattern Recognition track explains attention in detail.",
        "โมเดลนี้มองทีละ token เท่านั้น ถ้าเพิ่ม **attention** ก็จะใช้บริบททั้งหมดได้ แล้วก็จะกลายเป็น Transformer หัวข้อ Pattern Recognition อธิบาย attention ไว้ละเอียด",
      )},
      { h: L("The universal loop", "loop สากล") },
      { code: `1. forward    predictions = model(x)
2. loss       loss = loss_fn(predictions, y)
3. zero       optimizer.zero_grad()
4. backward   loss.backward()
5. step       optimizer.step()`, lang: "text" },
      { p: L(
        "Linear regression, image classifiers and large language models all run these five lines. The model, the data and the hardware change. The loop does not.",
        "ทั้ง linear regression, โมเดลจำแนกภาพ และโมเดลภาษาขนาดใหญ่ รันห้าบรรทัดนี้เหมือนกันหมด สิ่งที่เปลี่ยนคือโมเดล ข้อมูล และ hardware ส่วน loop ไม่เปลี่ยน",
      )},
      { summary: [
        L("An FFN is Linear → GELU → Linear, applied to each token.", "FFN คือ Linear → GELU → Linear ที่ทำกับแต่ละ token"),
        L("An LLM is trained with cross-entropy on the next token.", "LLM ถูก train ด้วย cross-entropy กับ token ถัดไป"),
        L("Same five-step loop from 2 parameters to 8 billion.", "loop ห้าขั้นเดิม ตั้งแต่ 2 parameter ถึง 8 พันล้าน"),
      ]},
    ],
  },
];
