import { L, type Lesson } from "../types";

const START = L("Start here", "เริ่มต้น");
const IMAGES = L("Images", "รูปภาพ");
const TEXT = L("Text and sequences", "ข้อความและลำดับ");
const GPT = L("Build a small GPT", "สร้าง GPT ตัวเล็ก");
const REAL = L("Real projects", "งานจริง");

/** Hands-on DL. Tensors and the training loop live in the pytorch track, the maths in patrec. Numbers come from real runs unless the text says otherwise. */
export const lessons: Lesson[] = [
  {
    section: START,
    title: L("What deep learning is, and when to use it", "Deep learning คืออะไร และใช้เมื่อไร"),
    blocks: [
      { p: L(
        "**Deep learning** is machine learning with neural networks that have many layers. The big difference: you do not design the features. The network learns them.",
        "**Deep learning** คือ machine learning ที่ใช้ neural network หลายชั้น ความต่างสำคัญคือเราไม่ต้องออกแบบ feature เอง network เรียนรู้ feature เอง",
      )},
      { code: `classic ML      raw data -> YOU build features -> model -> answer
deep learning   raw data -> layer 1 -> layer 2 -> ... -> answer
                            edges      shapes     objects`, lang: "text" },
      { h: L("One neuron", "neuron หนึ่งตัว") },
      { code: `inputs   x = [2, 3]    weights w = [0.5, -1]    bias b = 4

z = 2·0.5 + 3·(-1) + 4 = 2
output = ReLU(2) = 2          ReLU keeps positives and turns negatives into 0`, lang: "text" },
      { p: L(
        "A layer is many neurons side by side, and a network is layers in a row. The **activation** (ReLU) between layers is essential: without it, any number of layers collapses into one plain linear model.",
        "layer คือ neuron หลายตัวเรียงกัน network คือหลาย layer ต่อกัน **activation** (ReLU) ระหว่าง layer จำเป็นมาก ถ้าไม่มี ต่อกี่ layer ก็ยุบเหลือ linear model ธรรมดาตัวเดียว",
      )},
      { h: L("How it learns", "มันเรียนรู้อย่างไร") },
      { code: `1. forward    make a prediction
2. loss       measure how wrong it is
3. backward   find how each weight changed the loss (backpropagation)
4. step       move every weight a little to lower the loss
   ... repeat thousands of times`, lang: "text" },
      { h: L("ML or DL?", "ใช้ ML หรือ DL?") },
      { list: [
        L("**Tables (rows and columns):** start with classic ML. Boosting is hard to beat, and it is fast and cheap.", "**ตาราง (แถวและคอลัมน์):** เริ่มจาก ML แบบดั้งเดิม boosting เอาชนะยาก แถมเร็วและถูก"),
        L("**Images, sound, text:** deep learning, usually starting from a pretrained model.", "**รูป เสียง ข้อความ:** deep learning โดยมักเริ่มจากโมเดลที่ pretrain แล้ว"),
        L("**Little data:** classic ML or a pretrained network. Do not train a big network from zero.", "**ข้อมูลน้อย:** ML ดั้งเดิมหรือ network ที่ pretrain แล้ว อย่า train network ใหญ่จากศูนย์"),
        L("**Must explain each decision:** logistic regression or a small tree is easier to defend.", "**ต้องอธิบายทุกการตัดสินใจ:** logistic regression หรือ tree เล็กอธิบายง่ายกว่า"),
      ]},
      { tip: L(
        "This track assumes you know tensors and the training loop. If `loss.backward()` looks new, do the PyTorch track first.",
        "track นี้ถือว่ารู้จัก tensor และ training loop แล้ว ถ้า `loss.backward()` ยังดูใหม่ ให้เรียน track PyTorch ก่อน",
      )},
      { summary: [
        L("Deep learning learns the features itself.", "deep learning เรียนรู้ feature เอง"),
        L("No activation, no depth.", "ไม่มี activation ก็ไม่มีความลึก"),
        L("Tables → classic ML first. Images and text → DL.", "ตาราง → ML ก่อน, รูปและข้อความ → DL"),
      ]},
    ],
  },
  {
    section: START,
    title: L("A first network: reading handwritten digits", "network แรก: อ่านตัวเลขลายมือ"),
    blocks: [
      { p: L(
        "Our data is 1,797 tiny pictures of the digits 0–9, each 8 × 8 pixels. It trains in seconds on a laptop, with no GPU.",
        "ข้อมูลคือรูปตัวเลข 0–9 ขนาดเล็ก 1,797 รูป รูปละ 8 × 8 pixel train ได้ในไม่กี่วินาทีบน laptop ไม่ต้องมี GPU",
      )},
      { code: `import torch
from torch import nn
from sklearn.datasets import load_digits
from sklearn.model_selection import train_test_split
from torch.utils.data import DataLoader, TensorDataset

X, y = load_digits(return_X_y=True)                 # (1797, 64), pixels 0 to 16
X_train, X_test, y_train, y_test = train_test_split(
    X / 16.0, y, test_size=0.2, stratify=y, random_state=42)

X_train = torch.tensor(X_train, dtype=torch.float32)
X_test  = torch.tensor(X_test,  dtype=torch.float32)
y_train, y_test = torch.tensor(y_train), torch.tensor(y_test)

torch.manual_seed(0)
mlp = nn.Sequential(nn.Linear(64, 64), nn.ReLU(), nn.Linear(64, 10))`, lang: "py" },
      { list: [
        L("64 inputs because each picture has 8 × 8 = 64 pixels. 10 outputs because there are 10 digits.", "input 64 เพราะรูปมี 8 × 8 = 64 pixel output 10 เพราะมีเลข 10 ตัว"),
        L("Dividing by 16 puts the pixels between 0 and 1. Small, similar inputs train more smoothly.", "หาร 16 ให้ pixel อยู่ระหว่าง 0 ถึง 1 input ที่เล็กและใกล้เคียงกัน train ได้ราบรื่นกว่า"),
        L("Weights: 64·64 + 64 = 4,160, then 64·10 + 10 = 650. Total **4,810**.", "จำนวน weight: 64·64 + 64 = 4,160 แล้ว 64·10 + 10 = 650 รวม **4,810**"),
      ]},
      { h: L("Two functions used in the whole track", "สองฟังก์ชันที่ใช้ทั้ง track") },
      { code: `def fit(model, X, y, epochs=20, lr=1e-3, augment=None):
    loader = DataLoader(TensorDataset(X, y), batch_size=32, shuffle=True)
    opt = torch.optim.AdamW(model.parameters(), lr=lr)
    loss_fn = nn.CrossEntropyLoss()
    for epoch in range(epochs):
        model.train()
        for xb, yb in loader:
            if augment: xb = augment(xb)
            loss = loss_fn(model(xb), yb)
            opt.zero_grad()
            loss.backward()
            opt.step()

@torch.no_grad()
def accuracy(model, X, y):
    model.eval()
    return (model(X).argmax(1) == y).float().mean().item()

fit(mlp, X_train, y_train)      # loss: 2.171 -> 0.648 (epoch 5) -> 0.132 (epoch 20)
accuracy(mlp, X_train, y_train) # 0.976
accuracy(mlp, X_test, y_test)   # 0.950`, lang: "py" },
      { h: L("Does the first loss make sense?", "loss แรกสมเหตุสมผลไหม?") },
      { p: L(
        "Before training, a 10-class model is guessing, so the loss should be about ln(10) = **2.303**. If yours starts at 15, or at 0.1, something is wrong before training even begins.",
        "ก่อน train โมเดล 10 class กำลังเดา loss จึงควรอยู่ราว ln(10) = **2.303** ถ้าเริ่มที่ 15 หรือ 0.1 แปลว่ามีอะไรผิดตั้งแต่ก่อน train",
      )},
      { warn: L(
        "Do not add softmax at the end. `CrossEntropyLoss` already applies it; doing it twice makes learning slow.",
        "อย่าใส่ softmax ท้ายโมเดล `CrossEntropyLoss` ทำให้แล้ว ใส่ซ้ำจะเรียนรู้ช้า",
      )},
      { summary: [
        L("Input size = features, output size = classes.", "ขนาด input = จำนวน feature, ขนาด output = จำนวน class"),
        L("The starting loss should be near ln(number of classes).", "loss เริ่มต้นควรใกล้ ln(จำนวน class)"),
        L("`train()` before training and `eval()` before measuring.", "`train()` ก่อน train และ `eval()` ก่อนวัดผล"),
      ]},
    ],
  },
  {
    section: IMAGES,
    title: L("CNN: sliding a small window", "CNN: เลื่อนหน้าต่างเล็กๆ"),
    blocks: [
      { p: L(
        "The first network flattened the picture into 64 numbers and lost which pixels are neighbours. A **CNN** slides a small window (a **filter**) over the picture and looks for one pattern everywhere.",
        "network แรกแผ่รูปเป็นตัวเลข 64 ตัว ทำให้ไม่รู้ว่า pixel ไหนอยู่ติดกัน **CNN** เลื่อนหน้าต่างเล็กๆ (**filter**) ไปทั่วรูปเพื่อหารูปแบบเดียวกันในทุกตำแหน่ง",
      )},
      { h: L("By hand: an edge finder", "คำนวณมือ: ตัวหาขอบ") },
      { code: `picture (3 x 5)       filter (3 x 3)
0 0 9 9 9             -1 0 1
0 0 9 9 9             -1 0 1      = right column minus left column
0 0 9 9 9             -1 0 1

window at column 0:  (9+9+9) - (0+0+0) = 27     edge!
window at column 1:  (9+9+9) - (0+0+0) = 27     edge!
window at column 2:  (9+9+9) - (9+9+9) =  0     flat area, nothing

output: [27, 27, 0]`, lang: "text" },
      { p: L(
        "In a CNN nobody writes these numbers. Training finds the useful filters.",
        "ใน CNN ไม่มีใครเขียนตัวเลขพวกนี้เอง การ train จะหา filter ที่มีประโยชน์ให้",
      )},
      { h: L("The model, with every shape", "โมเดล พร้อม shape ทุกขั้น") },
      { code: `def make_cnn():
    return nn.Sequential(                              # (batch,  1, 8, 8)
        nn.Conv2d(1, 16, 3, padding=1), nn.ReLU(),     # (batch, 16, 8, 8)
        nn.MaxPool2d(2),                               # (batch, 16, 4, 4)
        nn.Conv2d(16, 32, 3, padding=1), nn.ReLU(),    # (batch, 32, 4, 4)
        nn.MaxPool2d(2),                               # (batch, 32, 2, 2)
        nn.Flatten(),                                  # (batch, 128)
        nn.Linear(128, 10),                            # (batch, 10)
    )

img = lambda X: X.view(-1, 1, 8, 8)      # (batch, channels, height, width)
torch.manual_seed(0)
cnn = make_cnn()
fit(cnn, img(X_train), y_train)
accuracy(cnn, img(X_test), y_test)       # 0.972   (the first network: 0.950)`, lang: "py" },
      { list: [
        L("**Output size** = (size + 2·padding − kernel) / stride + 1. Here (8 + 2 − 3) / 1 + 1 = 8, so the size stays.", "**ขนาด output** = (size + 2·padding − kernel) / stride + 1 ที่นี่ (8 + 2 − 3) / 1 + 1 = 8 ขนาดจึงเท่าเดิม"),
        L("**MaxPool** keeps the largest value of each 2 × 2 block, which halves the picture.", "**MaxPool** เก็บค่ามากสุดของแต่ละบล็อก 2 × 2 รูปจึงเล็กลงครึ่งหนึ่ง"),
        L("**Parameters:** 16·(3·3·1 + 1) = 160, 32·(3·3·16 + 1) = 4,640, 128·10 + 10 = 1,290. Total 6,090.", "**จำนวน parameter:** 16·(3·3·1 + 1) = 160, 32·(3·3·16 + 1) = 4,640, 128·10 + 10 = 1,290 รวม 6,090"),
      ]},
      { warn: L(
        "PyTorch wants channels first: (batch, channels, height, width). Many image libraries give channels last, so use `.permute(2, 0, 1)` on one picture.",
        "PyTorch ต้องการ channel ก่อน: (batch, channels, height, width) แต่ library รูปหลายตัวให้ channel อยู่ท้าย ให้ใช้ `.permute(2, 0, 1)` กับรูปเดี่ยว",
      )},
      { summary: [
        L("One filter = one pattern, searched everywhere.", "หนึ่ง filter = หนึ่งรูปแบบ หาทั่วทั้งรูป"),
        L("Print the shape after every layer when stuck.", "ติดเมื่อไรให้ print shape หลังทุก layer"),
        L("Channels grow while the picture shrinks.", "channel เพิ่มขึ้น ขณะที่รูปเล็กลง"),
      ]},
    ],
  },
  {
    section: IMAGES,
    title: L("Augmentation: teach it what may change", "Augmentation: สอนว่าอะไรเปลี่ยนได้"),
    blocks: [
      { p: L(
        "Our CNN gets 0.972 on test. Now move every test picture just **one pixel** to the right. You can still read it easily. Can the model?",
        "CNN ของเราได้ 0.972 บน test ทีนี้เลื่อนรูป test ทุกรูปไปทางขวาแค่ **หนึ่ง pixel** คนยังอ่านออกสบายๆ แล้วโมเดลล่ะ?",
      )},
      { code: `                       normal test   moved 1 pixel
simple network            0.950          0.461
CNN                       0.972          0.550
CNN + augmentation        0.978          0.958`, lang: "text" },
      { p: L(
        "Both models broke. All training digits were centred, so nothing told them that position does not matter. The normal test set is centred too, so the 0.972 never showed this weakness.",
        "พังทั้งสองโมเดล เพราะเลขที่ใช้ train อยู่กลางรูปทั้งหมด ไม่มีอะไรบอกมันว่าตำแหน่งไม่สำคัญ และชุด test ปกติก็อยู่กลางรูปเหมือนกัน คะแนน 0.972 จึงไม่เคยเผยจุดอ่อนนี้",
      )},
      { h: L("The fix", "วิธีแก้") },
      { code: `def shift(xb):                                   # -1, 0 or +1 pixel, per batch
    k = int(torch.randint(-1, 2, (1,)))
    return torch.roll(xb, k, dims=-1)

torch.manual_seed(0)
cnn2 = make_cnn()
fit(cnn2, img(X_train), y_train, augment=shift)

accuracy(cnn2, img(X_test), y_test)                              # 0.978
accuracy(cnn2, torch.roll(img(X_test), 1, dims=-1), y_test)      # 0.958`, lang: "py" },
      { p: L(
        "**Augmentation** makes changed copies during training. It adds variety without collecting new data.",
        "**Augmentation** คือการสร้างเวอร์ชันที่เปลี่ยนไประหว่าง train เพิ่มความหลากหลายโดยไม่ต้องเก็บข้อมูลใหม่",
      )},
      { h: L("Three rules", "กฎสามข้อ") },
      { list: [
        L("**The label must stay true.** Flipping a cat is fine. Turning a 6 upside down makes a 9.", "**label ต้องยังถูก** พลิกรูปแมวได้ แต่กลับหัวเลข 6 จะกลายเป็น 9"),
        L("**Split first, augment after.** Otherwise copies of one picture sit in both training and test, and the score is fake.", "**แบ่งข้อมูลก่อน แล้วค่อย augment** ไม่งั้นรูปเดียวกันจะอยู่ทั้งใน train และ test คะแนนจะหลอก"),
        L("**Augment only the training data.** Validation and test stay untouched.", "**augment เฉพาะข้อมูล train** ห้ามแตะ validation และ test"),
      ]},
      { code: `from torchvision.transforms import v2

train_tf = v2.Compose([
    v2.RandomResizedCrop(224, scale=(0.7, 1.0)),
    v2.RandomHorizontalFlip(),
    v2.ColorJitter(brightness=0.2, contrast=0.2),
    v2.ToImage(), v2.ToDtype(torch.float32, scale=True),
])   # the usual tools for real photos`, lang: "py" },
      { summary: [
        L("A good test score only covers what the test contains.", "คะแนน test ดี ครอบคลุมแค่สิ่งที่อยู่ในชุด test"),
        L("Augment with the changes you expect in real use.", "augment ด้วยการเปลี่ยนแปลงที่จะเจอจริง"),
        L("Split → augment training only.", "แบ่ง → augment เฉพาะ train"),
      ]},
    ],
  },
  {
    section: IMAGES,
    title: L("Transfer learning", "Transfer learning"),
    blocks: [
      { p: L(
        "Real photo projects rarely start from zero. Take a network already trained on over a million pictures, keep what it knows about edges and shapes, and replace only the last layer.",
        "งานรูปจริงแทบไม่เริ่มจากศูนย์ ให้เอา network ที่ train ด้วยรูปกว่าล้านรูปมาแล้ว เก็บความรู้เรื่องขอบและรูปทรงไว้ แล้วเปลี่ยนแค่ layer สุดท้าย",
      )},
      { code: `[ pretrained body: edges -> textures -> parts ]  ->  [ old head: 1000 classes ]
              keep it (frozen)                          throw away
                                                 ->  [ new head: YOUR 5 classes ]`, lang: "text" },
      { code: `from torchvision import models

weights = models.ResNet18_Weights.DEFAULT
net = models.resnet18(weights=weights)            # 11,689,512 parameters
preprocess = weights.transforms()                 # the exact resize + normalise it expects

for p in net.parameters():
    p.requires_grad = False                       # freeze the body
net.fc = nn.Linear(net.fc.in_features, 5)         # new head: 512·5 + 5 = 2,565 trainable

opt = torch.optim.AdamW(net.fc.parameters(), lr=1e-3)`, lang: "py" },
      { h: L("Two stages", "สองช่วง") },
      { list: [
        L("**Stage 1, feature extraction:** train only the new head, for a few epochs.", "**ช่วง 1 feature extraction:** train แค่ head ใหม่ ไม่กี่ epoch"),
        L("**Stage 2, fine-tuning:** unfreeze the last block and train with a much smaller rate, such as 1e-5, so you polish the old knowledge instead of erasing it.", "**ช่วง 2 fine-tuning:** ปลดล็อก block ท้ายแล้ว train ด้วย learning rate ที่เล็กกว่ามาก เช่น 1e-5 เพื่อขัดเกลาความรู้เดิม ไม่ใช่ลบทิ้ง"),
      ]},
      { code: `for p in net.layer4.parameters():
    p.requires_grad = True

opt = torch.optim.AdamW([
    {"params": net.layer4.parameters(), "lr": 1e-5},    # old knowledge: gently
    {"params": net.fc.parameters(),     "lr": 1e-3},    # new head: faster
])`, lang: "py" },
      { warn: L(
        "Use the preprocessing that belongs to the weights. Wrong normalisation gives no error, only a worse score.",
        "ต้องใช้ preprocessing ที่มากับ weight นั้น ถ้า normalise ผิดจะไม่มี error แค่คะแนนแย่ลง",
      )},
      { h: L("It is not magic", "ไม่ใช่เวทมนตร์") },
      { p: L(
        "I tried it on our tiny digits: pretrain on 0–4, freeze, then learn 5–9 from 25 pictures. It beat training from zero in only 1 of 3 tries (0.84 vs 0.80, 0.78 vs 0.89, 0.78 vs 0.85). A body trained on about 700 pictures knows too little. Transfer pays off when the pretraining data is **large** and **similar** to yours.",
        "ลองกับตัวเลขเล็กๆ ของเรา: pretrain ด้วย 0–4 แล้ว freeze จากนั้นเรียน 5–9 จาก 25 รูป ผลคือชนะการ train จากศูนย์แค่ 1 ใน 3 ครั้ง (0.84 กับ 0.80, 0.78 กับ 0.89, 0.78 กับ 0.85) เพราะตัวที่ train จากรูปราว 700 รูปรู้น้อยเกินไป transfer จะคุ้มเมื่อข้อมูล pretrain **ใหญ่** และ **คล้าย** ของเรา",
      )},
      { summary: [
        L("Keep the body, replace the head.", "เก็บตัวเดิม เปลี่ยน head"),
        L("Fine-tune old layers with a tiny learning rate.", "fine-tune layer เดิมด้วย learning rate เล็กมาก"),
        L("Use the matching preprocessing.", "ใช้ preprocessing ให้ตรงกัน"),
      ]},
    ],
  },
  {
    section: TEXT,
    title: L("Tokens, embeddings and LSTM", "Token, embedding และ LSTM"),
    blocks: [
      { p: L(
        "A network only reads numbers, so text goes through three steps: cut it into **tokens**, change each token to an **id**, change each id to a **vector**.",
        "network อ่านได้แค่ตัวเลข ข้อความจึงผ่านสามขั้น: ตัดเป็น **token** เปลี่ยน token เป็น **id** แล้วเปลี่ยน id เป็น **vector**",
      )},
      { h: L("How tokens are made: BPE", "token สร้างอย่างไร: BPE") },
      { p: L(
        "Whole words give a huge dictionary and fail on new words. Single letters make very long input. **BPE** sits in between: start from letters and keep joining the most common pair.",
        "ใช้ทั้งคำจะได้พจนานุกรมใหญ่มากและเจอคำใหม่ไม่ได้ ใช้ทีละตัวอักษรข้อความก็ยาวเกินไป **BPE** อยู่ตรงกลาง เริ่มจากตัวอักษรแล้วรวมคู่ที่เจอบ่อยที่สุดไปเรื่อยๆ",
      )},
      { code: `words: low x5   lower x2   newest x6   widest x3

merge 1:  e + s    seen 9 times (6 + 3)
merge 2:  es + t   seen 9 times    -> "est"
merge 3:  l + o    seen 7 times (5 + 2)
merge 4:  lo + w   seen 7 times    -> "low"

now:  low | low e r | n e w est | w i d est`, lang: "text" },
      { p: L(
        "'lowest' was never seen, but it can now be written as `low` + `est`. This is why you pay LLMs per token, not per word.",
        "คำว่า 'lowest' ไม่เคยเจอ แต่ตอนนี้เขียนเป็น `low` + `est` ได้ นี่คือเหตุผลที่ LLM คิดเงินเป็น token ไม่ใช่เป็นคำ",
      )},
      { h: L("LSTM: read in order, keep notes", "LSTM: อ่านตามลำดับ และจดโน้ต") },
      { p: L(
        "An **RNN** reads one token at a time and carries a memory. In a plain RNN the learning signal is multiplied at every step and fades: 0.9 fifty times is only 0.005. An **LSTM** adds gates that decide what to forget, store and show, so it remembers longer.",
        "**RNN** อ่านทีละ token และพกความจำไปด้วย ใน RNN ธรรมดา สัญญาณการเรียนรู้ถูกคูณทุกก้าวจนจางหาย 0.9 คูณกันห้าสิบครั้งเหลือแค่ 0.005 **LSTM** เพิ่ม gate ที่ตัดสินใจว่าจะลืม เก็บ หรือแสดงอะไร จึงจำได้นานกว่า",
      )},
      { code: `class TextLSTM(nn.Module):
    def __init__(self, vocab, d=16, hidden=32, classes=2):
        super().__init__()
        self.emb = nn.Embedding(vocab, d, padding_idx=0)
        self.lstm = nn.LSTM(d, hidden, batch_first=True)
        self.head = nn.Linear(hidden, classes)

    def forward(self, ids):                     # (batch, length)
        out, (h, c) = self.lstm(self.emb(ids))  # out: (batch, length, 32)
        return self.head(h[-1])                 # last memory -> (batch, 2)`, lang: "py" },
      { h: L("Does order matter?", "ลำดับสำคัญไหม?") },
      { p: L(
        "I made sentences of 8 tokens containing token 1 and token 2. The label only says which of them comes first. One model averages the embeddings, which throws the order away; the other is the LSTM.",
        "สร้างประโยค 8 token ที่มี token 1 และ token 2 โดย label บอกแค่ว่าตัวไหนมาก่อน โมเดลหนึ่งเฉลี่ย embedding ซึ่งทิ้งลำดับไป อีกโมเดลคือ LSTM",
      )},
      { code: `average of embeddings   0.50   guessing
LSTM                    1.00   it knows the order

"dog bites man" and "man bites dog" have the same average.`, lang: "text" },
      { tip: L(
        "Transformers replaced LSTMs for most language work: they read all tokens at once, so they train faster on GPUs, and they connect distant words directly.",
        "Transformer เข้ามาแทน LSTM ในงานภาษาส่วนใหญ่ เพราะอ่านทุก token พร้อมกัน จึง train บน GPU ได้เร็วกว่า และเชื่อมคำที่อยู่ไกลกันได้โดยตรง",
      )},
      { summary: [
        L("Text → tokens → ids → vectors.", "ข้อความ → token → id → vector"),
        L("BPE joins common pairs, so new words still work.", "BPE รวมคู่ที่เจอบ่อย คำใหม่จึงยังใช้ได้"),
        L("LSTM = memory with gates, read in order.", "LSTM = ความจำที่มี gate อ่านตามลำดับ"),
      ]},
    ],
  },
  {
    section: GPT,
    title: L("Attention from scratch", "Attention เขียนเอง"),
    blocks: [
      { p: L(
        "In 'the cat sat because **it** was tired', what is 'it'? To understand one word you must look at others. **Attention** lets each token decide how much to look at every other token.",
        "ในประโยค 'the cat sat because **it** was tired' คำว่า 'it' คืออะไร? จะเข้าใจคำหนึ่งต้องดูคำอื่นด้วย **attention** ให้แต่ละ token ตัดสินใจว่าจะมอง token อื่นมากแค่ไหน",
      )},
      { h: L("Think of a library", "คิดถึงห้องสมุด") },
      { list: [
        L("**Query (Q):** what I am looking for.", "**Query (Q):** สิ่งที่กำลังหา"),
        L("**Key (K):** the label on each book.", "**Key (K):** ป้ายบนหนังสือแต่ละเล่ม"),
        L("**Value (V):** what is inside the book.", "**Value (V):** เนื้อหาในหนังสือ"),
      ]},
      { code: `attention(Q, K, V) = softmax( Q·Kᵀ / √d ) · V

Q·Kᵀ      how well does each query match each key?
/ √d      keep the scores small, so softmax does not become all-or-nothing
softmax   turn scores into shares that add up to 1
· V       mix the values using those shares`, lang: "text" },
      { h: L("The code", "โค้ด") },
      { code: `def attention(q, k, v, mask=None):
    s = q @ k.transpose(-2, -1) / k.shape[-1] ** 0.5
    if mask is not None:
        s = s.masked_fill(~mask, float("-inf"))
    w = s.softmax(-1)
    return w @ v, w

x = torch.tensor([[1., 0.], [0., 1.], [1., 1.]])     # 3 tokens, 2 numbers each
out, w = attention(x, x, x)
# w = [[0.40, 0.20, 0.40],
#      [0.20, 0.40, 0.40],
#      [0.25, 0.25, 0.50]]        each row adds up to 1`, lang: "py" },
      { p: L(
        "Check row 1 by hand. Token 1 is [1, 0]. Its scores with the three tokens are 1, 0, 1. Divide by √2: 0.71, 0, 0.71. Softmax: e^0.71 = 2.03 and e^0 = 1, so 2.03/5.06 = 0.40, 1/5.06 = 0.20 and 0.40.",
        "ตรวจแถวที่ 1 ด้วยมือ token 1 คือ [1, 0] คะแนนกับสาม token คือ 1, 0, 1 หารด้วย √2 ได้ 0.71, 0, 0.71 แล้ว softmax: e^0.71 = 2.03 และ e^0 = 1 จึงได้ 2.03/5.06 = 0.40, 1/5.06 = 0.20 และ 0.40",
      )},
      { h: L("The mask: no looking ahead", "Mask: ห้ามแอบดูข้างหน้า") },
      { p: L(
        "A GPT learns to guess the next token, so it must not see it. The **causal mask** sets future scores to −∞, and softmax turns them into 0.",
        "GPT เรียนการเดา token ถัดไป จึงห้ามเห็นคำตอบ **causal mask** ตั้งคะแนนของอนาคตเป็น −∞ แล้ว softmax จะทำให้เป็น 0",
      )},
      { code: `mask = torch.tril(torch.ones(3, 3, dtype=torch.bool))
out, w = attention(x, x, x, mask)
# w = [[1.00, 0.00, 0.00],     token 1 sees only itself
#      [0.33, 0.67, 0.00],     token 2 sees 1 and 2
#      [0.25, 0.25, 0.50]]     token 3 sees all

import torch.nn.functional as F
same = F.scaled_dot_product_attention(x, x, x, attn_mask=mask)
torch.allclose(out, same)      # True: PyTorch's fast version gives our result`, lang: "py" },
      { list: [
        L("In a real model, Q, K and V come from three learned `Linear` layers.", "ในโมเดลจริง Q, K, V มาจาก `Linear` สามตัวที่เรียนรู้ได้"),
        L("**Multi-head** runs several attentions side by side, so each can look for something different.", "**Multi-head** รัน attention หลายชุดพร้อมกัน แต่ละชุดจึงมองหาคนละอย่างได้"),
        L("Cost grows with length²: twice the text means four times the scores. Long context is expensive for this reason.", "ต้นทุนโตตามความยาว² ข้อความยาวสองเท่า คะแนนที่ต้องคำนวณเป็นสี่เท่า context ยาวจึงแพง"),
      ]},
      { summary: [
        L("Match queries with keys, softmax, mix the values.", "จับคู่ query กับ key, softmax แล้วผสม value"),
        L("√d keeps softmax calm.", "√d ทำให้ softmax ไม่สุดโต่ง"),
        L("The causal mask hides the future.", "causal mask ซ่อนอนาคต"),
      ]},
    ],
  },
  {
    section: GPT,
    title: L("Train a mini GPT on your laptop", "Train GPT จิ๋วบน laptop"),
    blocks: [
      { p: L(
        "This model has the same main parts as a large GPT, with 104,079 parameters instead of billions. It learned a tiny text in about 3 seconds on a laptop CPU.",
        "โมเดลนี้มีส่วนประกอบหลักเหมือน GPT ตัวใหญ่ แต่มี 104,079 parameter แทนที่จะเป็นพันล้าน เรียนข้อความสั้นๆ เสร็จในราว 3 วินาทีบน CPU ของ laptop",
      )},
      { h: L("1. Data: the answer is the next letter", "1. ข้อมูล: คำตอบคือตัวอักษรถัดไป") },
      { code: `text = ("the cat sat on the mat. the dog sat on the log. "
        "the cat saw the dog. the dog saw the cat. ") * 20
chars = sorted(set(text))                      # 15 different characters
stoi = {c: i for i, c in enumerate(chars)}
data = torch.tensor([stoi[c] for c in text])

# input :  t h e _ c a
# target:  h e _ c a t      the same text, moved by one`, lang: "py" },
      { p: L(
        "No human wrote labels. The text is its own answer key. This is **self-supervised learning**, and it is why LLMs can learn from huge amounts of text.",
        "ไม่มีใครต้องเขียน label ข้อความเป็นเฉลยของตัวเอง นี่คือ **self-supervised learning** และเป็นเหตุผลที่ LLM เรียนจากข้อความมหาศาลได้",
      )},
      { h: L("2. One Transformer block", "2. Transformer หนึ่ง block") },
      { code: `class Block(nn.Module):
    def __init__(self, d, heads):
        super().__init__()
        self.h = heads
        self.n1, self.n2 = nn.LayerNorm(d), nn.LayerNorm(d)
        self.qkv, self.out = nn.Linear(d, 3 * d), nn.Linear(d, d)
        self.ff = nn.Sequential(nn.Linear(d, 4 * d), nn.GELU(), nn.Linear(4 * d, d))

    def forward(self, x):
        B, T, D = x.shape
        q, k, v = [t.view(B, T, self.h, D // self.h).transpose(1, 2)
                   for t in self.qkv(self.n1(x)).chunk(3, -1)]
        a = F.scaled_dot_product_attention(q, k, v, is_causal=True)
        x = x + self.out(a.transpose(1, 2).reshape(B, T, D))   # tokens talk
        return x + self.ff(self.n2(x))                         # each token thinks`, lang: "py" },
      { list: [
        L("**x + ...** is a **residual connection**: each part adds a correction, and gradients get a straight road back.", "**x + ...** คือ **residual connection** แต่ละส่วนแค่เติมการแก้ไข และ gradient มีทางตรงให้ย้อนกลับ"),
        L("**LayerNorm** keeps the numbers in a stable range.", "**LayerNorm** คุมตัวเลขให้อยู่ในช่วงที่นิ่ง"),
      ]},
      { h: L("3. The whole GPT", "3. GPT ทั้งตัว") },
      { code: `class GPT(nn.Module):
    def __init__(self, vocab, d=64, heads=4, layers=2, ctx=32):
        super().__init__()
        self.ctx = ctx
        self.tok, self.pos = nn.Embedding(vocab, d), nn.Embedding(ctx, d)
        self.blocks = nn.Sequential(*[Block(d, heads) for _ in range(layers)])
        self.norm, self.head = nn.LayerNorm(d), nn.Linear(d, vocab)

    def forward(self, ids):                          # (batch, length)
        p = torch.arange(ids.shape[1])
        x = self.tok(ids) + self.pos(p)              # what it is + where it is
        return self.head(self.norm(self.blocks(x)))  # (batch, length, vocab)`, lang: "py" },
      { p: L(
        "Attention alone does not know the order of tokens, so we add a **position embedding**.",
        "attention เฉยๆ ไม่รู้ลำดับของ token เราจึงบวก **position embedding** เข้าไป",
      )},
      { h: L("4. Train", "4. Train") },
      { code: `torch.manual_seed(0)
gpt = GPT(len(chars))
opt = torch.optim.AdamW(gpt.parameters(), lr=1e-3)

for step in range(301):
    i = torch.randint(len(data) - 33, (32,))
    xb = torch.stack([data[j : j + 32] for j in i])
    yb = torch.stack([data[j + 1 : j + 33] for j in i])
    loss = F.cross_entropy(gpt(xb).flatten(0, 1), yb.flatten())
    opt.zero_grad(); loss.backward(); opt.step()

# loss   step 0: 2.874    step 100: 0.285    step 300: 0.083

# before:  the snc.ettc ddmnlwgwwtcdodt dlnloet slw hds
# after:   the dog sat on the log. the cat saw the dog. the dog saw the cat`, lang: "py" },
      { warn: L(
        "It repeats four sentences because that is all it ever read: it memorised them. A real GPT differs mainly in scale and data, plus later training to follow instructions.",
        "มันพูดซ้ำสี่ประโยค เพราะอ่านมาแค่นั้น คือจำได้ทั้งหมด GPT จริงต่างกันหลักๆ ที่ขนาดกับข้อมูล และมีการ train ต่อให้ทำตามคำสั่ง",
      )},
      { summary: [
        L("GPT = embeddings + N blocks + a linear head.", "GPT = embedding + N block + linear head"),
        L("A block = attention + feed-forward, both with x + ...", "block = attention + feed-forward ทั้งคู่มี x + ..."),
        L("The target is the input moved by one.", "target คือ input ที่เลื่อนไปหนึ่งตำแหน่ง"),
      ]},
    ],
  },
  {
    section: GPT,
    title: L("Generating text: softmax and temperature", "สร้างข้อความ: softmax และ temperature"),
    blocks: [
      { p: L(
        "A GPT does not write a sentence. It gives a score to every possible next token, one is picked, and the process repeats. How we pick changes how it sounds.",
        "GPT ไม่ได้เขียนทั้งประโยค มันให้คะแนน token ถัดไปทุกตัว เลือกมาหนึ่งตัว แล้วทำซ้ำ วิธีเลือกจะเปลี่ยนสำนวนที่ออกมา",
      )},
      { h: L("Temperature", "Temperature") },
      { p: L(
        "Divide the scores by T before softmax. Take the scores [2, 1, 0]:",
        "หารคะแนนด้วย T ก่อนทำ softmax ลองกับคะแนน [2, 1, 0]:",
      )},
      { code: `T = 0.5   ->  0.87  0.12  0.02    sharp: nearly always the top one
T = 1.0   ->  0.67  0.24  0.09    as learned
T = 2.0   ->  0.51  0.31  0.19    flat: more surprises

by hand, T = 1:  e²=7.39  e¹=2.72  e⁰=1   sum=11.11
                 7.39/11.11 = 0.67`, lang: "text" },
      { code: `@torch.no_grad()
def generate(prompt, n=60, T=1.0):
    ids = torch.tensor([[stoi[c] for c in prompt]])
    for _ in range(n):
        logits = gpt(ids[:, -gpt.ctx:])[:, -1]          # only the last position
        p = (logits / T).softmax(-1)
        ids = torch.cat([ids, torch.multinomial(p, 1)], dim=1)
    return "".join(chars[i] for i in ids[0])

generate("the ", T=0.5)
# the dog sat on the log. the cat saw the dog. the dog saw the cat
generate("the ", T=3.0)
# the cathe dogmwsat. gw then gaon w sahe e caw sae  t.w ologhe ld`, lang: "py" },
      { h: L("Other ways to pick", "วิธีเลือกแบบอื่น") },
      { list: [
        L("**Greedy:** always the top token. Repeatable, but can get stuck in loops.", "**Greedy:** เลือกตัวบนสุดเสมอ ได้ผลซ้ำเดิม แต่อาจวนลูป"),
        L("**Top-k:** choose only among the k best tokens.", "**Top-k:** เลือกจาก k ตัวที่ดีสุดเท่านั้น"),
        L("**Top-p:** choose among the smallest group whose shares reach p, such as 0.9. In the T = 1 example that is 0.67 + 0.24 = 0.91, so 2 tokens.", "**Top-p:** เลือกจากกลุ่มเล็กสุดที่รวมกันถึง p เช่น 0.9 ในตัวอย่าง T = 1 คือ 0.67 + 0.24 = 0.91 จึงมี 2 token"),
      ]},
      { warn: L(
        "Low temperature does not make a model truthful. It repeats its favourite answer more reliably, even when that answer is wrong. Also, some newer LLM APIs do not let you set temperature at all.",
        "temperature ต่ำไม่ได้ทำให้โมเดลพูดความจริง แค่ตอบคำตอบโปรดซ้ำอย่างสม่ำเสมอขึ้น แม้คำตอบนั้นจะผิด และ API ของ LLM รุ่นใหม่บางตัวไม่ให้ตั้ง temperature เลย",
      )},
      { h: L("Why output is slow", "ทำไม output ถึงช้า") },
      { p: L(
        "Tokens come out one at a time, and each needs a full pass through the network. A **KV cache** stores the keys and values of old tokens so only the new token is computed. Our simple loop has no cache and recomputes everything.",
        "token ออกมาทีละตัว และแต่ละตัวต้องผ่าน network หนึ่งรอบ **KV cache** เก็บ key และ value ของ token เก่าไว้ จึงคำนวณแค่ตัวใหม่ ส่วน loop ง่ายๆ ของเราไม่มี cache เลยคำนวณใหม่หมดทุกครั้ง",
      )},
      { summary: [
        L("Score all tokens, pick one, repeat.", "ให้คะแนนทุก token เลือกหนึ่งตัว แล้วทำซ้ำ"),
        L("Low T = safe and repetitive. High T = varied, then nonsense.", "T ต่ำ = ปลอดภัยแต่ซ้ำ, T สูง = หลากหลายจนเริ่มมั่ว"),
        L("A KV cache avoids repeating old work.", "KV cache ช่วยไม่ให้ทำงานเดิมซ้ำ"),
      ]},
    ],
  },
  {
    section: REAL,
    title: L("Fine-tuning with Hugging Face and LoRA", "Fine-tune ด้วย Hugging Face และ LoRA"),
    blocks: [
      { p: L(
        "**Hugging Face** is the GitHub of models. Its `transformers` library loads a pretrained model in one line and trains it with a `Trainer`.",
        "**Hugging Face** เปรียบเหมือน GitHub ของโมเดล library `transformers` โหลดโมเดลที่ pretrain แล้วได้ในบรรทัดเดียว และ train ด้วย `Trainer`",
      )},
      { code: `from datasets import load_dataset
from transformers import (AutoModelForSequenceClassification, AutoTokenizer,
                          Trainer, TrainingArguments)

name = "distilbert-base-uncased"
tok = AutoTokenizer.from_pretrained(name)
model = AutoModelForSequenceClassification.from_pretrained(name, num_labels=2)

ds = load_dataset("stanfordnlp/imdb")
ds = ds.map(lambda b: tok(b["text"], truncation=True, max_length=256), batched=True)
split = ds["train"].train_test_split(test_size=0.1, seed=42)

args = TrainingArguments(
    output_dir="out", learning_rate=2e-5, num_train_epochs=2,
    per_device_train_batch_size=16,
    eval_strategy="epoch", save_strategy="epoch", load_best_model_at_end=True)

Trainer(model=model, args=args, processing_class=tok,
        train_dataset=split["train"], eval_dataset=split["test"]).train()`, lang: "py" },
      { list: [
        L("The tokenizer must come from the same model name, or the ids mean different words.", "tokenizer ต้องมาจากชื่อโมเดลเดียวกัน ไม่งั้น id จะหมายถึงคนละคำ"),
        L("`2e-5` is tiny on purpose: we adjust existing knowledge.", "`2e-5` เล็กโดยตั้งใจ เพราะแค่ปรับความรู้ที่มีอยู่"),
        L("We validate on a piece of the training data and keep the real test set for the end.", "เรา validate ด้วยส่วนหนึ่งของข้อมูล train และเก็บ test จริงไว้ตอนท้าย"),
        L("Run this one on a GPU, for example in Google Colab.", "อันนี้ควรรันบน GPU เช่นใน Google Colab"),
      ]},
      { h: L("LoRA: train a small add-on", "LoRA: train ส่วนเสริมเล็กๆ") },
      { p: L(
        "Instead of changing a big weight matrix W, freeze it and learn two thin matrices next to it: W + B·A.",
        "แทนที่จะแก้ matrix ใหญ่ W ให้ freeze ไว้ แล้วเรียน matrix บางๆ สองตัวข้างๆ: W + B·A",
      )},
      { code: `W:  768 x 768                 = 589,824 numbers   (frozen)
A:  8 x 768   B:  768 x 8     =  12,288 numbers   (trained)   about 2%`, lang: "text" },
      { code: `class LoRA(nn.Module):
    def __init__(self, base, r=8, alpha=16):
        super().__init__()
        self.base = base
        for p in base.parameters(): p.requires_grad = False
        self.A = nn.Parameter(torch.randn(r, base.in_features) * 0.01)
        self.B = nn.Parameter(torch.zeros(base.out_features, r))   # starts at zero
        self.scale = alpha / r

    def forward(self, x):
        return self.base(x) + (x @ self.A.T @ self.B.T) * self.scale

# B is zero, so on day one the output equals the original model exactly`, lang: "py" },
      { code: `from peft import LoraConfig, get_peft_model

model = get_peft_model(model, LoraConfig(
    task_type="SEQ_CLS", r=8, lora_alpha=16,
    target_modules=["q_lin", "v_lin"],                # DistilBERT's query and value layers
    modules_to_save=["pre_classifier", "classifier"]))   # the new head trains fully
model.print_trainable_parameters()`, lang: "py" },
      { h: L("Prompt, RAG or fine-tune?", "Prompt, RAG หรือ fine-tune?") },
      { list: [
        L("**Prompt** first. Minutes of work.", "**Prompt** ก่อน ใช้เวลาไม่กี่นาที"),
        L("**RAG** when it lacks **facts**, or the facts change.", "**RAG** เมื่อขาด **ข้อเท็จจริง** หรือข้อเท็จจริงเปลี่ยนบ่อย"),
        L("**Fine-tune** when it needs a **behaviour**: a fixed style, format or narrow task, and you have good examples.", "**Fine-tune** เมื่อต้องการ **พฤติกรรม** เช่น สำนวน รูปแบบ หรืองานเฉพาะทาง และมีตัวอย่างที่ดี"),
      ]},
      { summary: [
        L("Same name for tokenizer and model; tiny learning rate.", "tokenizer กับโมเดลใช้ชื่อเดียวกัน และ learning rate เล็กมาก"),
        L("LoRA trains about 2% extra numbers per layer it touches.", "LoRA train ตัวเลขเพิ่มราว 2% ของ layer ที่ใส่"),
        L("Facts → RAG. Behaviour → fine-tuning.", "ข้อเท็จจริง → RAG, พฤติกรรม → fine-tune"),
      ]},
    ],
  },
  {
    section: REAL,
    title: L("Debugging training, Keras and deployment", "Debug การ train, Keras และการ deploy"),
    blocks: [
      { p: L(
        "Neural networks fail silently. The code runs, the loss goes down a little, and the result is bad. Check in this order.",
        "neural network พังแบบเงียบๆ โค้ดรันผ่าน loss ลดนิดหน่อย แต่ผลแย่ ให้ตรวจตามลำดับนี้",
      )},
      { h: L("The checklist", "checklist") },
      { list: [
        L("**1. Look at the data.** Print 10 inputs with their labels, after preprocessing.", "**1. ดูข้อมูล** print input 10 ตัวพร้อม label หลังผ่าน preprocessing แล้ว"),
        L("**2. Check the first loss.** About ln(number of classes).", "**2. เช็ก loss แรก** ควรราว ln(จำนวน class)"),
        L("**3. Overfit one batch.** It must reach nearly 0.", "**3. overfit หนึ่ง batch** ต้องลงเกือบถึง 0"),
        L("**4. Then train on everything** and watch the training and validation curves.", "**4. แล้วค่อย train ทั้งหมด** และดูกราฟ train กับ validation"),
      ]},
      { code: `xb, yb = X_train[:32], y_train[:32]
torch.manual_seed(0)
m = nn.Sequential(nn.Linear(64, 64), nn.ReLU(), nn.Linear(64, 10))
opt = torch.optim.AdamW(m.parameters(), lr=1e-2)
for _ in range(100):
    loss = F.cross_entropy(m(xb), yb)
    opt.zero_grad(); loss.backward(); opt.step()
# 2.29 -> 0.0016. The pipeline can learn. If this fails, the bug is in the code, not the data size.`, lang: "py" },
      { code: `symptom                     likely cause and cure
loss is nan or explodes     learning rate too high; clip_grad_norm_(params, 1.0)
loss does not move          rate too low, frozen weights, optimizer has the wrong params
train good, val bad         overfitting: augmentation, dropout, early stopping, more data
val jumps around            small validation set, or rate too high
val worse than expected     forgot model.eval()`, lang: "text" },
      { h: L("Keras: the same network", "Keras: network เดียวกัน") },
      { p: L(
        "**TensorFlow** is Google's framework and **Keras** is its friendly front end. Keras writes the loop for you. PyTorch shows the loop, which is why research prefers it. The ideas are the same.",
        "**TensorFlow** คือ framework ของ Google และ **Keras** คือส่วนหน้าที่ใช้ง่าย Keras เขียน loop ให้ ส่วน PyTorch ให้เห็น loop งานวิจัยจึงนิยมมากกว่า แต่แนวคิดเหมือนกัน",
      )},
      { code: `import keras

model = keras.Sequential([
    keras.Input(shape=(64,)),
    keras.layers.Dense(64, activation="relu"),
    keras.layers.Dense(10),
])                                                    # 4,810 parameters, as before
model.compile(optimizer="adam", metrics=["accuracy"],
              loss=keras.losses.SparseCategoricalCrossentropy(from_logits=True))
model.fit(X_train, y_train, epochs=20, batch_size=32, validation_split=0.1,
          callbacks=[keras.callbacks.EarlyStopping(patience=3, restore_best_weights=True)])`, lang: "py" },
      { code: `PyTorch                       Keras
nn.Linear(64, 10)             Dense(10)            input size is worked out for you
CrossEntropyLoss()            SparseCategoricalCrossentropy(from_logits=True)
your own for-loop             model.fit(...)
model.eval()                  automatic in evaluate() and predict()`, lang: "text" },
      { h: L("Deployment: will it fit?", "Deploy: ใส่ได้ไหม?") },
      { code: `memory for the weights = parameters x bytes per number

7 billion x 4 bytes   (float32)   = 28 GB
7 billion x 2 bytes   (float16)   = 14 GB
7 billion x 0.5 byte  (4-bit)     = 3.5 GB     quantization

training needs several times more: gradients, optimizer state, activations`, lang: "text" },
      { list: [
        L("**Quantization** stores numbers with fewer bits. Smaller and often faster, with a small loss of quality that you must measure.", "**Quantization** เก็บตัวเลขด้วยบิตน้อยลง เล็กลงและมักเร็วขึ้น แลกกับคุณภาพที่ลดลงเล็กน้อยซึ่งต้องวัดดู"),
        L("**ONNX** is a shared file format, so a model trained in PyTorch can run elsewhere without PyTorch.", "**ONNX** คือรูปแบบไฟล์กลาง โมเดลที่ train ใน PyTorch จึงไปรันที่อื่นได้โดยไม่ต้องมี PyTorch"),
        L("Serve it like the ML track shows: load once, `model.eval()`, `torch.inference_mode()`, FastAPI, Docker.", "เปิดเป็นบริการเหมือนใน track ML: โหลดครั้งเดียว, `model.eval()`, `torch.inference_mode()`, FastAPI, Docker"),
      ]},
      { summary: [
        L("Data → first loss → one batch → full training.", "ข้อมูล → loss แรก → หนึ่ง batch → train เต็ม"),
        L("Keras hides the loop; PyTorch shows it.", "Keras ซ่อน loop, PyTorch ให้เห็น loop"),
        L("Parameters × bytes tells you if it fits.", "parameter × byte บอกว่าใส่ได้ไหม"),
      ]},
    ],
  },
];
