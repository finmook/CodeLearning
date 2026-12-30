import { L, type Lesson } from "../types";

const START = L("Start here", "เริ่มต้น");
const DATA = L("Preparing data", "เตรียมข้อมูล");
const MODELS = L("Models", "โมเดล");
const JUDGE = L("Judging a model", "ตัดสินโมเดล");
const SHIP = L("Shipping it", "นำไปใช้จริง");

/** Hands-on ML with scikit-learn. The maths lives in the patrec and dsde tracks. Every output was produced by running the code. */
export const lessons: Lesson[] = [
  {
    section: START,
    title: L("What ML is, and your first model", "ML คืออะไร และโมเดลตัวแรก"),
    blocks: [
      { p: L(
        "In normal programming you write the rules. In **machine learning** you give examples with answers, and the computer finds the rules. The found rules are called a **model**.",
        "การเขียนโปรแกรมปกติ เราเป็นคนเขียนกฎเอง ส่วน **machine learning** เราให้ตัวอย่างพร้อมคำตอบ แล้วคอมพิวเตอร์หากฎเอง กฎที่หาได้เรียกว่า **model**",
      )},
      { code: `normal program:    rules + data      ->  answers
machine learning:  data  + answers   ->  rules (the model)

training    learn from examples whose answers are known
evaluation  test on examples the model has never seen
prediction  use the model on new data`, lang: "text" },
      { h: L("Three words to know", "สามคำที่ต้องรู้") },
      { list: [
        L("**Feature (X):** an input column, such as a tumour's size.", "**Feature (X):** คอลัมน์ input เช่น ขนาดก้อนเนื้อ"),
        L("**Label (y):** the answer we want, such as benign or malignant.", "**Label (y):** คำตอบที่อยากได้ เช่น เนื้อดีหรือเนื้อร้าย"),
        L("**Classification** predicts a category. **Regression** predicts a number.", "**Classification** ทำนายหมวดหมู่ ส่วน **regression** ทำนายตัวเลข"),
      ]},
      { h: L("The whole job in 12 lines", "งานทั้งหมดใน 12 บรรทัด") },
      { code: `from sklearn.datasets import load_breast_cancer
from sklearn.dummy import DummyClassifier
from sklearn.model_selection import train_test_split
from sklearn.tree import DecisionTreeClassifier

X, y = load_breast_cancer(return_X_y=True)   # 569 rows, 30 features
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, stratify=y, random_state=42)

base = DummyClassifier(strategy="most_frequent").fit(X_train, y_train)
model = DecisionTreeClassifier(max_depth=3, random_state=42).fit(X_train, y_train)

print(round(base.score(X_test, y_test), 3))    # 0.632
print(round(model.score(X_test, y_test), 3))   # 0.939
print(model.predict(X_test[:3]))               # [0 1 0]`, lang: "py" },
      { list: [
        L("`fit` learns, `predict` answers, `score` measures (accuracy for classifiers). Every scikit-learn model has these.", "`fit` คือเรียนรู้ `predict` คือตอบ `score` คือวัดผล (classifier วัดเป็น accuracy) โมเดลทุกตัวใน scikit-learn มีสามคำสั่งนี้"),
        L("`stratify=y` keeps the same class mix in both parts.", "`stratify=y` ทำให้สัดส่วน class ในสองส่วนเท่ากัน"),
        L("`random_state=42` fixes the shuffle, so you get the same result again.", "`random_state=42` ล็อกการสุ่ม รันใหม่ได้ผลเดิม"),
      ]},
      { h: L("Always compare with a baseline", "ต้องเทียบกับ baseline เสมอ") },
      { p: L(
        "The dummy model always answers the most common class and is already right 63.2% of the time. So 0.939 is good because it beats 0.632, not because it is close to 1. If 95% of your data is one class, 95% accuracy means the model learned nothing.",
        "โมเดล dummy ตอบ class ที่พบบ่อยที่สุดตลอด ก็ถูกแล้ว 63.2% ดังนั้น 0.939 ดีเพราะชนะ 0.632 ไม่ใช่เพราะใกล้ 1 ถ้าข้อมูล 95% เป็น class เดียว accuracy 95% แปลว่าโมเดลไม่ได้เรียนรู้อะไรเลย",
      )},
      { warn: L(
        "Never judge a model on its training data. It may have memorised the answers, like a student who saw the exam before.",
        "ห้ามตัดสินโมเดลด้วยข้อมูลที่ใช้ train เพราะมันอาจจำคำตอบไว้แล้ว เหมือนนักเรียนที่เห็นข้อสอบก่อนสอบ",
      )},
      { summary: [
        L("ML finds rules from examples and answers.", "ML หากฎจากตัวอย่างและคำตอบ"),
        L("Split first, train on one part, judge on the other.", "แบ่งข้อมูลก่อน train ส่วนหนึ่ง ตัดสินอีกส่วนหนึ่ง"),
        L("A score only means something next to a baseline.", "คะแนนมีความหมายเมื่อเทียบกับ baseline"),
      ]},
    ],
  },
  {
    section: START,
    title: L("NumPy and pandas: just enough", "NumPy กับ pandas เท่าที่ต้องใช้"),
    blocks: [
      { p: L(
        "**NumPy** handles grids of numbers. **pandas** handles tables with column names. You clean data in pandas, and models compute in NumPy.",
        "**NumPy** จัดการตารางตัวเลข ส่วน **pandas** จัดการตารางที่มีชื่อคอลัมน์ เราทำความสะอาดข้อมูลใน pandas ส่วนโมเดลคำนวณด้วย NumPy",
      )},
      { h: L("NumPy: work on everything at once", "NumPy: คำนวณทั้งก้อนในครั้งเดียว") },
      { code: `import numpy as np

a = np.array([[1., 2.], [3., 4.], [5., 6.]])   # 3 rows, 2 columns
print(a.shape)              # (3, 2)
print(a.mean(axis=0))       # [3. 4.]        one mean per column
print(a.mean(axis=1))       # [1.5 3.5 5.5]  one mean per row
print(a - a.mean(axis=0))   # [[-2. -2.] [ 0.  0.] [ 2.  2.]]
print(a[a > 2])             # [3. 4. 5. 6.]`, lang: "py" },
      { list: [
        L("**axis=0** goes down the rows and leaves one value per column. The axis you name is the one that disappears.", "**axis=0** ไล่ลงตามแถว เหลือหนึ่งค่าต่อคอลัมน์ แกนที่ระบุคือแกนที่หายไป"),
        L("**Broadcasting:** the 2 column means are subtracted from all 3 rows without a loop.", "**Broadcasting:** ค่าเฉลี่ย 2 คอลัมน์ถูกลบออกจากทั้ง 3 แถวโดยไม่ต้องเขียน loop"),
        L("A Python list behaves differently: `[1, 2, 3] * 2` repeats the list, while an array is multiplied to `[2 4 6]`.", "list ของ Python ทำงานต่างกัน `[1, 2, 3] * 2` คือทำซ้ำ list แต่ array จะคูณได้ `[2 4 6]`"),
      ]},
      { h: L("pandas: look, filter, group, fill, join", "pandas: ดู กรอง จัดกลุ่ม เติม เชื่อม") },
      { code: `import pandas as pd

df = pd.DataFrame({
    "customer": ["A", "B", "C", "D", "E"],
    "plan":     ["free", "pro", "free", "pro", "pro"],
    "visits":   [3, 20, None, 8, 15],
    "churned":  [1, 0, 1, 1, 0],          # 1 = stopped using the product
})

df.shape                                  # (5, 4)
df.isna().sum()                           # visits: 1 missing, others 0
df[df["visits"] > 10]                     # customers B and E
df.groupby("plan")["churned"].mean()      # free 1.00, pro 0.33

df["visits"] = df["visits"].fillna(df["visits"].median())
df["visits"].tolist()                     # [3.0, 20.0, 11.5, 8.0, 15.0]

pay = pd.DataFrame({"customer": ["A", "B", "D"], "paid": [0, 300, 120]})
df.merge(pay, on="customer", how="left")["paid"].tolist()
# [0.0, 300.0, nan, 120.0, nan]           # C and E have no payment row`, lang: "py" },
      { tip: L(
        "If you know SQL, you know the idea: a filter is WHERE, `groupby` is GROUP BY and `merge` is JOIN.",
        "ถ้ารู้ SQL ก็เข้าใจแล้ว การกรองคือ WHERE, `groupby` คือ GROUP BY และ `merge` คือ JOIN",
      )},
      { warn: L(
        "Combine conditions with `&` and `|`, each in brackets: `df[(df.visits > 10) & (df.plan == 'pro')]`. Using `and` raises an error.",
        "รวมหลายเงื่อนไขด้วย `&` และ `|` โดยใส่วงเล็บทุกเงื่อนไข: `df[(df.visits > 10) & (df.plan == 'pro')]` ถ้าใช้ `and` จะ error",
      )},
      { summary: [
        L("axis=0 gives one result per column.", "axis=0 ได้หนึ่งผลลัพธ์ต่อคอลัมน์"),
        L("First look at any table: shape, isna, groupby on the label.", "เจอตารางใหม่ให้ดู shape, isna และ groupby กับ label ก่อน"),
        L("A left merge leaves NaN where there is no match.", "left merge จะได้ NaN ตรงที่จับคู่ไม่ได้"),
      ]},
    ],
  },
  {
    section: DATA,
    title: L("Feature engineering", "Feature engineering"),
    blocks: [
      { p: L(
        "**Feature engineering** means turning raw columns into inputs a model can use. On table data it often helps more than changing the model.",
        "**Feature engineering** คือการแปลงคอลัมน์ดิบให้เป็น input ที่โมเดลใช้ได้ กับข้อมูลแบบตาราง การทำตรงนี้มักช่วยได้มากกว่าการเปลี่ยนโมเดล",
      )},
      { h: L("1. Scale numbers", "1. ปรับสเกลตัวเลข") },
      { p: L(
        "Income runs to 100,000 and age to 100. A model that measures distance would only see income. **Standardising** puts both on one scale: z = (x − mean) / standard deviation.",
        "รายได้มีค่าถึง 100,000 แต่อายุแค่ 100 โมเดลที่วัดระยะทางจะเห็นแต่รายได้ **standardise** ทำให้อยู่สเกลเดียวกัน: z = (x − ค่าเฉลี่ย) / ส่วนเบี่ยงเบนมาตรฐาน",
      )},
      { code: `from sklearn.preprocessing import StandardScaler

s = StandardScaler().fit([[10.], [20.], [30.]])   # mean 20, std 8.165
print(s.transform([[10.], [20.], [30.], [40.]]).ravel().round(3))
# [-1.225  0.     1.225  2.449]

# by hand: (40 - 20) / 8.165 = 2.449`, lang: "py" },
      { list: [
        L("**Need scaling:** kNN, SVM, neural networks, and linear models with regularisation.", "**ต้อง scale:** kNN, SVM, neural network และ linear model ที่มี regularisation"),
        L("**Do not need it:** trees, forests and boosting. They only ask 'is x above 5?'.", "**ไม่ต้อง scale:** tree, forest, boosting เพราะแค่ถามว่า 'x มากกว่า 5 ไหม'"),
      ]},
      { h: L("2. Turn words into columns", "2. เปลี่ยนคำเป็นคอลัมน์") },
      { p: L(
        "Writing free=0, pro=1, team=2 tells a linear model that team is 'twice' pro, which is false. **One-hot encoding** makes one 0/1 column per word instead.",
        "ถ้าเขียน free=0, pro=1, team=2 จะเท่ากับบอก linear model ว่า team เป็น 'สองเท่า' ของ pro ซึ่งไม่จริง **one-hot encoding** จึงสร้างคอลัมน์ 0/1 หนึ่งคอลัมน์ต่อหนึ่งคำแทน",
      )},
      { code: `from sklearn.preprocessing import OneHotEncoder

e = OneHotEncoder(handle_unknown="ignore", sparse_output=False)
e.fit([["free"], ["pro"], ["team"]])
print(e.transform([["pro"], ["gold"]]).tolist())
# [[0.0, 1.0, 0.0],      pro
#  [0.0, 0.0, 0.0]]      gold was never seen -> all zeros, no crash`, lang: "py" },
      { h: L("3. Build features with meaning", "3. สร้าง feature ที่มีความหมาย") },
      { code: `# d has the columns signup, last_seen, spend and orders
d["days_active"] = (d["last_seen"] - d["signup"]).dt.days   # 60, 6
d["avg_order"]   = d["spend"] / d["orders"]                 # 100.0, 40.0
d["weekend"]     = d["last_seen"].dt.dayofweek >= 5         # False, True`, lang: "py" },
      { p: L(
        "A raw date means little to a model. 'How long have they been a customer?' means a lot. Ask what a human expert would look at, then compute it.",
        "วันที่ดิบๆ แทบไม่มีความหมายกับโมเดล แต่ 'เป็นลูกค้ามานานแค่ไหน' มีความหมายมาก ให้คิดว่าผู้เชี่ยวชาญจะดูอะไร แล้วคำนวณสิ่งนั้นออกมา",
      )},
      { warn: L(
        "Ask of every feature: would I know this value at the moment of prediction? 'Refund issued' cannot be used to predict who will leave if it is only recorded after they left.",
        "ถามทุก feature ว่า ตอนที่ต้องทำนาย เรารู้ค่านี้แล้วหรือยัง? เช่น 'คืนเงินแล้ว' ใช้ทำนายคนที่จะเลิกใช้ไม่ได้ ถ้ามันถูกบันทึกหลังจากเขาเลิกไปแล้ว",
      )},
      { summary: [
        L("Scale for distance and gradient models; trees do not care.", "scale ให้โมเดลที่ใช้ระยะทางหรือ gradient ส่วน tree ไม่ต้อง"),
        L("One-hot words that have no order.", "ใช้ one-hot กับคำที่ไม่มีลำดับ"),
        L("The best features come from understanding the problem.", "feature ที่ดีมาจากความเข้าใจปัญหา"),
      ]},
    ],
  },
  {
    section: DATA,
    title: L("Data leakage and pipelines", "Data leakage และ pipeline"),
    blocks: [
      { p: L(
        "**Data leakage** means information from the test set reaches training. The score looks great and then the model fails in real use. It is one of the most common serious mistakes in ML, and a favourite interview question.",
        "**Data leakage** คือข้อมูลจากชุด test หลุดเข้าไปในการ train คะแนนจะดูดีมาก แต่พอใช้จริงกลับพัง เป็นความผิดพลาดร้ายแรงที่เจอบ่อยมากใน ML และเป็นคำถามสัมภาษณ์ยอดนิยม",
      )},
      { h: L("Proof: 85% accuracy from pure noise", "พิสูจน์: accuracy 85% จากตัวเลขมั่ว") },
      { p: L(
        "Here X and y are both random, so nothing can be learned and the honest accuracy is about 50%.",
        "ในตัวอย่างนี้ X และ y สุ่มทั้งคู่ ไม่มีอะไรให้เรียนรู้ accuracy ที่แท้จริงจึงควรอยู่ราว 50%",
      )},
      { code: `import numpy as np
from sklearn.feature_selection import SelectKBest, f_classif
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import cross_val_score
from sklearn.pipeline import make_pipeline

rng = np.random.default_rng(0)
X = rng.normal(size=(100, 5000))      # random features
y = rng.integers(0, 2, 100)           # random labels

# WRONG: picks the best 20 columns using ALL rows, then tests on some of them
X20 = SelectKBest(f_classif, k=20).fit_transform(X, y)
print(cross_val_score(LogisticRegression(), X20, y, cv=5).mean())    # 0.85

# RIGHT: the picking happens inside each training part only
pipe = make_pipeline(SelectKBest(f_classif, k=20), LogisticRegression())
print(cross_val_score(pipe, X, y, cv=5).mean())                      # 0.48`, lang: "py" },
      { p: L(
        "Among 5,000 random columns, some match y by luck. The wrong version chose them while looking at the test rows, so the luck was still there at test time.",
        "ในคอลัมน์สุ่ม 5,000 คอลัมน์ ย่อมมีบางคอลัมน์ที่บังเอิญตรงกับ y แบบที่ผิดเลือกคอลัมน์พวกนี้โดยดูแถว test ด้วย ความบังเอิญจึงยังอยู่ตอนวัดผล",
      )},
      { h: L("Common leaks", "leak ที่เจอบ่อย") },
      { list: [
        L("Fitting a scaler, imputer or feature selector before the split.", "fit scaler, imputer หรือตัวเลือก feature ก่อนแบ่งข้อมูล"),
        L("Augmenting images first, then splitting: copies of one photo land on both sides.", "ทำ augmentation รูปก่อนแล้วค่อยแบ่ง รูปเดียวกันคนละเวอร์ชันจึงอยู่ทั้งสองฝั่ง"),
        L("Splitting rows of the same person, patient or place randomly.", "สุ่มแบ่งแถวที่มาจากคนเดียวกัน คนไข้เดียวกัน หรือสถานที่เดียวกัน"),
        L("Using the future to predict the past in time data.", "ใช้ข้อมูลอนาคตทำนายอดีตในข้อมูลที่มีเวลา"),
      ]},
      { h: L("A full pipeline for a real table", "pipeline เต็มสำหรับตารางจริง") },
      { p: L(
        "The next lessons use a made-up table of 2,000 customers: `plan`, `visits` (5% missing), `tickets`, `months`, and `churned` (21.5% are 1). A `ColumnTransformer` gives each column type its own steps.",
        "บทต่อๆ ไปใช้ตารางลูกค้าสมมติ 2,000 คน มี `plan`, `visits` (หายไป 5%), `tickets`, `months` และ `churned` (เป็น 1 อยู่ 21.5%) โดย `ColumnTransformer` ให้แต่ละชนิดคอลัมน์มีขั้นตอนของตัวเอง",
      )},
      { code: `from sklearn.compose import ColumnTransformer
from sklearn.impute import SimpleImputer
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import OneHotEncoder, StandardScaler

prep = ColumnTransformer([
    ("num", make_pipeline(SimpleImputer(strategy="median"), StandardScaler()),
            ["visits", "tickets", "months"]),
    ("cat", OneHotEncoder(handle_unknown="ignore"), ["plan"]),
])

X, y = df.drop(columns="churned"), df["churned"]
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, stratify=y, random_state=42)

model = make_pipeline(prep, LogisticRegression()).fit(X_train, y_train)

new = pd.DataFrame([{"plan": "free", "visits": 1, "tickets": 4, "months": 2}])
print(model.predict_proba(new).round(3))   # [[0.035 0.965]]  96.5% likely to leave`, lang: "py" },
      { tip: L(
        "The pipeline is one object, so training and production run exactly the same steps. You save one file and pass it raw rows.",
        "pipeline เป็น object เดียว ตอน train กับตอนใช้จริงจึงทำขั้นตอนเดียวกันเป๊ะ บันทึกไฟล์เดียวแล้วส่งแถวดิบเข้าไปได้เลย",
      )},
      { summary: [
        L("Split first, then fit anything.", "แบ่งข้อมูลก่อน แล้วค่อย fit ทุกอย่าง"),
        L("Put every learned step inside a Pipeline.", "ใส่ทุกขั้นตอนที่ต้องเรียนรู้ไว้ใน Pipeline"),
        L("A score that looks too good usually is: look for a leak.", "คะแนนที่ดีเกินจริงมักไม่จริง ให้หา leak ก่อน"),
      ]},
    ],
  },
  {
    section: MODELS,
    title: L("Linear and logistic regression", "Linear และ logistic regression"),
    blocks: [
      { p: L(
        "Start with these. They are fast, hard to break and easy to explain. Each feature gets a **weight**, and the model adds everything up.",
        "ให้เริ่มจากสองตัวนี้ เพราะเร็ว พังยาก และอธิบายง่าย แต่ละ feature มี **weight** ของตัวเอง แล้วโมเดลเอามาบวกกัน",
      )},
      { code: `linear regression      y = w1·x1 + w2·x2 + b            -> any number
logistic regression    z = w1·x1 + w2·x2 + b
                       p = 1 / (1 + e^(-z))              -> 0 to 1

z = -2  ->  p = 0.119
z =  0  ->  p = 0.500
z =  2  ->  p = 0.881`, lang: "text" },
      { p: L(
        "The second formula is the **sigmoid**: it squeezes any number into a probability. Despite its name, logistic regression is a classifier.",
        "สูตรที่สองคือ **sigmoid** บีบตัวเลขใดๆ ให้เป็นความน่าจะเป็น ถึงชื่อจะมีคำว่า regression แต่ logistic regression ใช้จำแนกหมวดหมู่",
      )},
      { h: L("Read what the model learned", "อ่านสิ่งที่โมเดลเรียนรู้") },
      { code: `lr = model[-1]
names = model[0].get_feature_names_out()
for name, w in zip(names, lr.coef_[0]):
    print(name, round(w, 2), round(np.exp(w), 2))

# feature            weight   e^weight
# num__visits         -0.80     0.45
# num__tickets         0.75     2.11
# num__months         -0.38     0.69
# cat__plan_free       0.59     1.80
# cat__plan_pro       -0.13     0.88
# cat__plan_team      -0.45     0.64`, lang: "py" },
      { list: [
        L("**Plus** pushes towards leaving, **minus** pushes towards staying.", "**ค่าบวก** ดันไปทางเลิกใช้ **ค่าลบ** ดันไปทางอยู่ต่อ"),
        L("e^weight is an **odds ratio**. One standard deviation more tickets multiplies the odds of leaving by 2.11.", "e^weight คือ **odds ratio** ถ้า tickets เพิ่มขึ้นหนึ่งส่วนเบี่ยงเบนมาตรฐาน odds ที่จะเลิกใช้จะคูณ 2.11"),
        L("Numeric weights can be compared with each other because we scaled those columns.", "เทียบ weight ของคอลัมน์ตัวเลขกันได้ เพราะเรา scale ไว้แล้ว"),
      ]},
      { warn: L(
        "A weight shows a pattern, not a cause. Tickets do not make people leave; an unhappy customer probably both writes tickets and leaves.",
        "weight บอกความสัมพันธ์ ไม่ได้บอกสาเหตุ การเปิด ticket ไม่ได้ทำให้คนเลิกใช้ ลูกค้าที่ไม่พอใจน่าจะทั้งเปิด ticket และเลิกใช้",
      )},
      { h: L("Regularisation: C", "Regularisation: C") },
      { p: L(
        "Regularisation keeps weights small so the model does not chase noise. In scikit-learn, **smaller C means stronger regularisation**. L2 (the default) shrinks weights; L1 can push some to exactly 0.",
        "regularisation ทำให้ weight เล็ก โมเดลจะได้ไม่วิ่งตาม noise ใน scikit-learn **C ยิ่งเล็ก ยิ่งคุมแรง** แบบ L2 (ค่าเริ่มต้น) ย่อ weight ส่วน L1 ดันบางตัวให้เป็น 0 ได้เลย",
      )},
      { tip: L(
        "For the maths behind the sigmoid and maximum likelihood, see the Pattern Recognition track, lesson 7.",
        "ถ้าอยากดูคณิตของ sigmoid และ maximum likelihood ให้ไปที่ track Pattern Recognition บทที่ 7",
      )},
      { summary: [
        L("Logistic regression = weighted sum + sigmoid.", "logistic regression = ผลรวมถ่วงน้ำหนัก + sigmoid"),
        L("Its weights can be read and explained.", "อ่านและอธิบาย weight ได้"),
        L("Small C = strong regularisation.", "C เล็ก = regularisation แรง"),
      ]},
    ],
  },
  {
    section: MODELS,
    title: L("Trees, forests and boosting", "Tree, forest และ boosting"),
    blocks: [
      { p: L(
        "A **decision tree** asks yes/no questions until it reaches an answer. One tree is easy to read but memorises easily, so in practice we combine many.",
        "**decision tree** ถามคำถามใช่/ไม่ใช่ไปเรื่อยๆ จนได้คำตอบ ต้นเดียวอ่านง่ายแต่จำข้อมูลง่ายเกินไป ในทางปฏิบัติจึงรวมหลายต้น",
      )},
      { code: `Random forest       many trees, each on a random sample     -> vote
                    trees work independently, side by side

Gradient boosting   small trees one after another           -> add up
                    each new tree fixes the errors left by the previous ones`, lang: "text" },
      { list: [
        L("**Forest:** like asking 300 people and taking the vote. One person's odd mistake disappears.", "**Forest:** เหมือนถาม 300 คนแล้วโหวต ความผิดแปลกๆ ของคนเดียวจะหายไป"),
        L("**Boosting:** like correcting an essay in rounds. Each round works on what is still wrong.", "**Boosting:** เหมือนแก้เรียงความเป็นรอบๆ แต่ละรอบแก้สิ่งที่ยังผิดอยู่"),
      ]},
      { h: L("Five models on the same data", "ห้าโมเดลบนข้อมูลเดียวกัน") },
      { code: `from sklearn.ensemble import HistGradientBoostingClassifier, RandomForestClassifier

models = {
    "tree, no limit": DecisionTreeClassifier(random_state=42),
    "tree, depth 3":  DecisionTreeClassifier(max_depth=3, random_state=42),
    "forest":   RandomForestClassifier(n_estimators=300, random_state=42),
    "boosting": HistGradientBoostingClassifier(random_state=42),
    "logistic": make_pipeline(StandardScaler(), LogisticRegression()),
}

# breast cancer data     train   5-fold CV   test
# tree, no limit         1.000     0.910     0.912
# tree, depth 3          0.976     0.925     0.939
# forest                 1.000     0.958     0.947
# boosting               1.000     0.971     0.974
# logistic               0.989     0.980     0.982`, lang: "py" },
      { list: [
        L("The unlimited tree scores 1.000 on training data and 0.912 on test: that gap is **overfitting**.", "tree ที่ไม่จำกัดได้ 1.000 ตอน train แต่ test ได้ 0.912 ช่องว่างนี้คือ **overfitting**"),
        L("The forest also gets 1.000 in training, yet generalises better, because the trees make different mistakes.", "forest ก็ได้ 1.000 ตอน train แต่ใช้กับข้อมูลใหม่ได้ดีกว่า เพราะแต่ละต้นผิดคนละแบบ"),
        L("The simplest model won here. The test set has only 114 rows, so one row is worth 0.009 and small gaps mean little.", "โมเดลที่ง่ายที่สุดชนะในชุดนี้ แต่ test มีแค่ 114 แถว หนึ่งแถวมีค่า 0.009 ความต่างเล็กๆ จึงแทบไม่มีความหมาย"),
      ]},
      { h: L("Which features matter?", "feature ไหนสำคัญ?") },
      { p: L(
        "**Permutation importance** shuffles one column and measures how much the score drops. A big drop means the model relied on it.",
        "**Permutation importance** สลับค่าในคอลัมน์หนึ่งแล้วดูว่าคะแนนตกเท่าไร ตกมากแปลว่าโมเดลพึ่งคอลัมน์นั้นมาก",
      )},
      { code: `from sklearn.inspection import permutation_importance

forest = make_pipeline(prep, RandomForestClassifier(n_estimators=300, random_state=42))
forest.fit(X_train, y_train)               # the customer table from lesson 4
r = permutation_importance(forest, X_test, y_test,
                           scoring="roc_auc", n_repeats=20, random_state=42)
# drop in AUC:  tickets 0.053   visits 0.045   plan 0.034   months 0.011`, lang: "py" },
      { tip: L(
        "A good default for table data: logistic regression first, then boosting (scikit-learn, XGBoost or LightGBM). Keep the complex one only if it clearly wins.",
        "สูตรเริ่มต้นสำหรับข้อมูลตาราง: ใช้ logistic regression ก่อน แล้วลอง boosting (scikit-learn, XGBoost หรือ LightGBM) เก็บตัวซับซ้อนไว้เฉพาะเมื่อชนะชัดเจน",
      )},
      { summary: [
        L("Forest = independent trees that vote. Boosting = trees that fix errors in turn.", "forest = ต้นไม้อิสระแล้วโหวต, boosting = ต้นไม้ที่แก้ error ต่อกัน"),
        L("A training score of 1.0 says nothing about new data.", "คะแนน train 1.0 ไม่ได้บอกอะไรเรื่องข้อมูลใหม่"),
        L("More complex is not always better.", "ซับซ้อนกว่าไม่ได้แปลว่าดีกว่า"),
      ]},
    ],
  },
  {
    section: JUDGE,
    title: L("Metrics: confusion matrix and threshold", "Metrics: confusion matrix และ threshold"),
    blocks: [
      { p: L(
        "Our churn model has 0.807 accuracy. Always answering 'stays' gets 0.785. So accuracy hides what matters: how many leaving customers do we catch?",
        "โมเดล churn ของเรามี accuracy 0.807 แต่ถ้าตอบว่า 'อยู่ต่อ' ทุกคนก็ได้ 0.785 แล้ว accuracy จึงซ่อนสิ่งสำคัญไว้ คือเราจับลูกค้าที่จะเลิกใช้ได้กี่คน",
      )},
      { h: L("The four boxes", "สี่ช่อง") },
      { code: `400 test customers        predicted stay    predicted leave
really stayed (314)          TN 304            FP 10   false alarm
really left    (86)          FN  67  missed    TP 19

accuracy  = (304 + 19) / 400        = 0.81
precision = TP / (TP + FP) = 19/29  = 0.66   when it says 'leave', is it right?
recall    = TP / (TP + FN) = 19/86  = 0.22   of those who left, how many did we catch?
F1        = 2·P·R / (P + R)         = 0.33   one number that needs both`, lang: "text" },
      { p: L(
        "We miss 67 of 86 leaving customers. Accuracy looked fine and recall shows the problem.",
        "เราพลาดลูกค้าที่เลิกใช้ไป 67 จาก 86 คน accuracy ดูดี แต่ recall บอกปัญหาออกมา",
      )},
      { h: L("Move the threshold", "เลื่อน threshold") },
      { p: L(
        "The model gives a probability. The rule 'leave if p ≥ 0.5' is only a default, and you can change it without retraining.",
        "โมเดลให้ความน่าจะเป็นออกมา ส่วนกฎ 'เลิกใช้ถ้า p ≥ 0.5' เป็นแค่ค่าเริ่มต้น เปลี่ยนได้โดยไม่ต้อง train ใหม่",
      )},
      { code: `p = model.predict_proba(X_test)[:, 1]
pred = (p >= 0.2).astype(int)

threshold   precision   recall   contacted   missed
0.50          0.66       0.22        29         67
0.35          0.49       0.41        71         51
0.20          0.39       0.80       179         17`, lang: "text" },
      { p: L(
        "Which is best? Put a price on mistakes. Suppose an offer costs 100 baht, a lost customer costs 1,000, and every offer works. The cost is 69,900 at 0.50, 58,100 at 0.35 and **34,900 at 0.20**.",
        "แบบไหนดีที่สุด? ให้ตีราคาความผิดพลาด สมมติส่งข้อเสนอคนละ 100 บาท เสียลูกค้าคนละ 1,000 บาท และข้อเสนอได้ผลทุกครั้ง ต้นทุนคือ 69,900 ที่ 0.50, 58,100 ที่ 0.35 และ **34,900 ที่ 0.20**",
      )},
      { warn: L(
        "Choose the threshold on validation data, not on the test set. Here the test set is used only to show the effect.",
        "ให้เลือก threshold จากข้อมูล validation ไม่ใช่ test ตรงนี้ใช้ test เพื่อแสดงผลให้เห็นเท่านั้น",
      )},
      { h: L("Which metric, when?", "ใช้ metric ไหนเมื่อไร") },
      { list: [
        L("**Recall** when missing is expensive: disease, fraud.", "**Recall** เมื่อพลาดแล้วแพง เช่น โรค การโกง"),
        L("**Precision** when a false alarm is expensive: blocking a real email as spam.", "**Precision** เมื่อเตือนผิดแล้วแพง เช่น บล็อกอีเมลจริงว่าเป็น spam"),
        L("**Macro-F1** averages F1 over classes, so small classes count as much as big ones.", "**Macro-F1** เฉลี่ย F1 ของทุก class เท่ากัน class เล็กจึงสำคัญเท่า class ใหญ่"),
        L("**ROC-AUC** (0.769 here): the chance that a random leaver gets a higher score than a random stayer. 0.5 is guessing.", "**ROC-AUC** (ที่นี่ 0.769): โอกาสที่คนเลิกใช้ที่สุ่มมาได้คะแนนสูงกว่าคนอยู่ต่อที่สุ่มมา 0.5 คือเดา"),
        L("**Regression:** true [100, 200, 300, 400], predicted [110, 190, 310, 300] gives MAE 32.5 and RMSE 50.7. RMSE is higher because it punishes the one big miss.", "**Regression:** ค่าจริง [100, 200, 300, 400] ทำนาย [110, 190, 310, 300] ได้ MAE 32.5 และ RMSE 50.7 RMSE สูงกว่าเพราะลงโทษจุดที่พลาดหนัก"),
      ]},
      { h: L("When one class is rare", "เมื่อ class หนึ่งมีน้อย") },
      { p: L(
        "`LogisticRegression(class_weight='balanced')` makes mistakes on the rare class cost more. Here recall rises from 0.22 to 0.72, precision falls from 0.66 to 0.37 and accuracy falls to 0.675. It is a trade, not a free win, much like moving the threshold.",
        "`LogisticRegression(class_weight='balanced')` ทำให้ความผิดใน class ที่มีน้อยแพงขึ้น ที่นี่ recall เพิ่มจาก 0.22 เป็น 0.72 แต่ precision ลดจาก 0.66 เหลือ 0.37 และ accuracy เหลือ 0.675 เป็นการแลก ไม่ใช่ของฟรี คล้ายกับการเลื่อน threshold",
      )},
      { summary: [
        L("Precision: can I trust an alarm? Recall: how many did I catch?", "precision: เชื่อคำเตือนได้ไหม, recall: จับได้กี่คน"),
        L("The threshold is a business choice.", "threshold คือการตัดสินใจทางธุรกิจ"),
        L("With rare classes, never report accuracy alone.", "ถ้า class ไม่สมดุล ห้ามรายงาน accuracy อย่างเดียว"),
      ]},
    ],
  },
  {
    section: JUDGE,
    title: L("Cross-validation and tuning", "Cross-validation และการ tune"),
    blocks: [
      { p: L(
        "One split can be lucky. **Cross-validation (CV)** repeats the test on 5 different parts and gives an average and a spread.",
        "แบ่งครั้งเดียวอาจโชคดี **cross-validation (CV)** ทดสอบซ้ำบน 5 ส่วนที่ต่างกัน ได้ทั้งค่าเฉลี่ยและการกระจาย",
      )},
      { code: `fold 1   [TEST][train][train][train][train]
fold 2   [train][TEST][train][train][train]
...      every row is tested exactly once`, lang: "text" },
      { code: `from sklearn.model_selection import StratifiedKFold, cross_val_score

cv = StratifiedKFold(5, shuffle=True, random_state=42)
s = cross_val_score(model, X_train, y_train, cv=cv, scoring="roc_auc")
print(s.round(3))                 # [0.816 0.772 0.727 0.837 0.791]
print(s.mean(), s.std())          # 0.789  0.038`, lang: "py" },
      { p: L(
        "The same model scores between 0.727 and 0.837 depending on the split. So a new model that is 0.005 better in one split proves nothing.",
        "โมเดลเดียวกันได้ตั้งแต่ 0.727 ถึง 0.837 แล้วแต่การแบ่ง ดังนั้นโมเดลใหม่ที่ดีกว่า 0.005 ในการแบ่งครั้งเดียวไม่ได้พิสูจน์อะไร",
      )},
      { h: L("Tuning: try settings, keep the best", "Tuning: ลองค่าตั้ง แล้วเก็บอันที่ดีสุด") },
      { p: L(
        "**Parameters** are learned by `fit` (weights). **Hyperparameters** are chosen by you (tree depth). `GridSearchCV` tries every combination with CV.",
        "**Parameter** คือค่าที่ `fit` เรียนเอง (weight) ส่วน **hyperparameter** คือค่าที่เราเลือก (ความลึกของ tree) `GridSearchCV` ลองทุกคู่ด้วย CV",
      )},
      { code: `from sklearn.model_selection import GridSearchCV

pipe = make_pipeline(prep, RandomForestClassifier(random_state=42))
grid = GridSearchCV(pipe, {
    "randomforestclassifier__max_depth": [3, 6, None],      # step name + __ + setting
    "randomforestclassifier__n_estimators": [100, 300],
}, cv=cv, scoring="roc_auc").fit(X_train, y_train)

print(grid.best_params_)              # max_depth 3, n_estimators 300
print(grid.best_score_)               # 0.775   CV
print(grid.score(X_test, y_test))     # 0.782   test, used once at the end

# depth 3: 0.775    depth 6: 0.772    no limit: 0.712`, lang: "py" },
      { list: [
        L("3 × 2 settings × 5 folds = 30 trainings. Grids grow fast, so use `RandomizedSearchCV` when there are many settings.", "3 × 2 ค่า × 5 fold = train 30 รอบ grid โตเร็วมาก ถ้ามีหลายค่าให้ใช้ `RandomizedSearchCV`"),
        L("The tuned forest (0.775) still does not beat plain logistic regression (0.789).", "forest ที่ tune แล้ว (0.775) ก็ยังไม่ชนะ logistic regression ธรรมดา (0.789)"),
      ]},
      { h: L("When rows belong to groups", "เมื่อหลายแถวเป็นของกลุ่มเดียวกัน") },
      { p: L(
        "This test has 40 people with 10 rows each, and each person's label is random. An honest score is about 0.5.",
        "การทดลองนี้มี 40 คน คนละ 10 แถว และ label ของแต่ละคนสุ่ม คะแนนที่ซื่อสัตย์จึงควรอยู่ราว 0.5",
      )},
      { code: `random split          1.00    the model recognises the PERSON
GroupKFold by person  0.44    people in the test part are new: just guessing

cross_val_score(model, X, y, groups=person_id, cv=GroupKFold(5))`, lang: "text" },
      { tip: L(
        "Pick the split that matches real use. New patients: split by patient. New cities: split by city. The future: `TimeSeriesSplit`.",
        "เลือกวิธีแบ่งให้ตรงกับการใช้จริง คนไข้ใหม่ให้แบ่งตามคนไข้ เมืองใหม่ให้แบ่งตามเมือง ทำนายอนาคตใช้ `TimeSeriesSplit`",
      )},
      { summary: [
        L("Report the mean and the spread.", "รายงานทั้งค่าเฉลี่ยและการกระจาย"),
        L("Tune with CV, then open the test set once.", "tune ด้วย CV แล้วเปิดชุด test แค่ครั้งเดียว"),
        L("Keep each group on one side of the split.", "ให้แต่ละกลุ่มอยู่ฝั่งเดียวของการแบ่ง"),
      ]},
    ],
  },
  {
    section: JUDGE,
    title: L("Why is my model bad? A diagnosis", "ทำไมโมเดลแย่? วิธีวินิจฉัย"),
    blocks: [
      { p: L(
        "Do not try things at random. Compare the training score with the validation score, because each pattern has its own cure.",
        "อย่าลองแก้มั่วๆ ให้เทียบคะแนน train กับ validation เพราะแต่ละอาการมีวิธีแก้ของมัน",
      )},
      { code: `decision tree on the churn data (AUC)

max_depth    train    CV
1            0.633   0.604    underfitting: both low
3            0.734   0.705
5            0.803   0.734    <- best CV
10           0.948   0.654    overfitting: the gap grows
no limit     0.992   0.605`, lang: "text" },
      { p: L(
        "Training always improves with depth. CV rises, peaks at 5 and falls. Beyond that point the tree memorises customers instead of learning patterns.",
        "คะแนน train ดีขึ้นตามความลึกตลอด แต่ CV ขึ้นไปสูงสุดที่ 5 แล้วตก หลังจากจุดนั้น tree เริ่มจำลูกค้าเป็นรายคนแทนที่จะเรียนรู้รูปแบบ",
      )},
      { h: L("Symptom → cure", "อาการ → วิธีแก้") },
      { list: [
        L("**Both low (underfitting):** better features, a stronger model, less regularisation.", "**ต่ำทั้งคู่ (underfitting):** feature ที่ดีขึ้น โมเดลที่แรงขึ้น ลด regularisation"),
        L("**Train high, validation low (overfitting):** more data, a simpler model, more regularisation, fewer features.", "**train สูง validation ต่ำ (overfitting):** เพิ่มข้อมูล ใช้โมเดลง่ายลง เพิ่ม regularisation ลด feature"),
        L("**Validation high, test low:** a leak, too much tuning on validation, or a test set that is different (**domain shift**).", "**validation สูง test ต่ำ:** มี leak หรือ tune กับ validation มากไป หรือชุด test ต่างจากเดิม (**domain shift**)"),
        L("**Test high, real use low:** the real data changed, or the preparation steps differ.", "**test สูง ใช้จริงต่ำ:** ข้อมูลจริงเปลี่ยนไป หรือขั้นตอนเตรียมข้อมูลไม่เหมือนกัน"),
      ]},
      { h: L("Domain shift", "Domain shift") },
      { p: L(
        "A model trained on photos from one city can fail in another: different buildings, cameras and light. The validation photos came from the first city, so they could not warn you.",
        "โมเดลที่ train ด้วยรูปจากเมืองหนึ่งอาจพังในอีกเมือง เพราะอาคาร กล้อง และแสงต่างกัน รูป validation มาจากเมืองแรก จึงเตือนเราไม่ได้",
      )},
      { h: L("Look at the mistakes", "ดูตัวที่ผิด") },
      { code: `test = X_test.assign(true=y_test, p=model.predict_proba(X_test)[:, 1])
missed = test[(test.true == 1) & (test.p < 0.5)]
print(missed.sort_values("p").head(20))      # the most confident mistakes first`, lang: "py" },
      { tip: L(
        "Interview answer in three steps: what I saw (0.96 validation, 0.83 test), what I think caused it and how I would check, and what I would change next.",
        "ตอบสัมภาษณ์สามขั้น: เห็นอะไร (validation 0.96, test 0.83) คิดว่าเกิดจากอะไรและจะตรวจอย่างไร แล้วจะแก้อะไรต่อ",
      )},
      { summary: [
        L("Two scores tell you which way to go.", "คะแนนสองตัวบอกทิศทางการแก้"),
        L("Underfit → more power. Overfit → more data or less power.", "underfit → เพิ่มพลัง, overfit → เพิ่มข้อมูลหรือลดพลัง"),
        L("Read 20 real mistakes before changing the model.", "อ่านตัวที่ผิดจริง 20 ตัวก่อนเปลี่ยนโมเดล"),
      ]},
    ],
  },
  {
    section: SHIP,
    title: L("Serve the model with FastAPI and Docker", "เปิดโมเดลเป็น API ด้วย FastAPI และ Docker"),
    blocks: [
      { p: L(
        "A notebook helps nobody else. To let an app use the model: save it, load it in an API, and put the API in a container.",
        "notebook อย่างเดียวไม่มีใครใช้ต่อได้ ถ้าจะให้แอปใช้โมเดล ต้องบันทึก โหลดใน API แล้วใส่ API ลง container",
      )},
      { h: L("1. Save the whole pipeline", "1. บันทึกทั้ง pipeline") },
      { code: `import joblib
joblib.dump(model, "churn.joblib")     # preparation + model in one file`, lang: "py" },
      { warn: L(
        "A joblib file can run code when it is loaded, so never load one from a stranger. Also load it with the same scikit-learn version that saved it.",
        "ไฟล์ joblib รันโค้ดได้ตอนโหลด ห้ามโหลดไฟล์จากคนที่ไม่รู้จัก และให้โหลดด้วย scikit-learn เวอร์ชันเดียวกับตอนบันทึก",
      )},
      { h: L("2. The API", "2. ตัว API") },
      { code: `# app.py
from contextlib import asynccontextmanager
from typing import Literal

import joblib
import pandas as pd
from fastapi import FastAPI, Request
from pydantic import BaseModel, Field

@asynccontextmanager
async def lifespan(app: FastAPI):
    app.state.model = joblib.load("churn.joblib")   # load once, not per request
    yield

app = FastAPI(lifespan=lifespan)

class Customer(BaseModel):
    plan: Literal["free", "pro", "team"]
    visits: float | None = Field(default=None, ge=0)
    tickets: int = Field(ge=0)
    months: int = Field(ge=1)

@app.post("/predict")
def predict(c: Customer, request: Request):
    row = pd.DataFrame([c.model_dump()])
    p = float(request.app.state.model.predict_proba(row)[0, 1])
    return {"churn_probability": round(p, 3), "contact": p >= 0.35}`, lang: "py" },
      { code: `{"plan": "free", "visits": 1, "tickets": 4, "months": 2}
  -> 200  {"churn_probability": 0.965, "contact": true}

{"plan": "pro", "visits": null, "tickets": 0, "months": 20}
  -> 200  {"churn_probability": 0.055, "contact": false}   missing value handled

{"plan": "gold", "tickets": 4, "months": 2}
  -> 422  rejected before it reaches the model`, lang: "text" },
      { list: [
        L("Pydantic checks the input. A model will happily answer nonsense, so stop bad data at the door.", "Pydantic ตรวจ input ให้ โมเดลพร้อมตอบแม้ข้อมูลไร้สาระ จึงต้องกันข้อมูลเสียไว้ตั้งแต่ประตู"),
        L("The endpoint is `def`, not `async def`, because prediction is CPU work. FastAPI runs it in a thread, so other requests are not blocked.", "endpoint เป็น `def` ไม่ใช่ `async def` เพราะการทำนายใช้ CPU FastAPI จะรันใน thread ให้ request อื่นจึงไม่ค้าง"),
      ]},
      { h: L("3. The container", "3. ตัว container") },
      { code: `FROM python:3.12-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY app.py churn.joblib ./
CMD ["uvicorn", "app:app", "--host", "0.0.0.0", "--port", "8000"]`, lang: "dockerfile" },
      { p: L(
        "Pin exact versions in `requirements.txt`. The same image then runs on your laptop and on any cloud container service, such as Google Cloud Run, AWS ECS or Azure Container Apps.",
        "ใน `requirements.txt` ให้ล็อกเวอร์ชันแบบเจาะจง image เดียวกันจะรันได้ทั้งบนเครื่องเราและบริการ container บน cloud เช่น Google Cloud Run, AWS ECS หรือ Azure Container Apps",
      )},
      { h: L("Online or batch?", "Online หรือ batch?") },
      { list: [
        L("**Online:** answer one request now, such as fraud at checkout.", "**Online:** ตอบทีละ request ทันที เช่น ตรวจการโกงตอนจ่ายเงิน"),
        L("**Batch:** score everyone every night and save to a table. Simpler and cheaper; enough for a daily call list.", "**Batch:** ให้คะแนนทุกคนทุกคืนแล้วเก็บลงตาราง ง่ายและถูกกว่า พอสำหรับรายชื่อที่ต้องโทรแต่ละวัน"),
      ]},
      { summary: [
        L("Save the pipeline, not just the model.", "บันทึก pipeline ไม่ใช่แค่โมเดล"),
        L("Load once at startup and validate every input.", "โหลดครั้งเดียวตอนเริ่ม และตรวจทุก input"),
        L("Batch is fine when nobody waits for the answer.", "ถ้าไม่มีใครรอคำตอบ ใช้ batch ก็พอ"),
      ]},
    ],
  },
  {
    section: SHIP,
    title: L("MLOps: MLflow and monitoring", "MLOps: MLflow และการเฝ้าดู"),
    blocks: [
      { p: L(
        "**MLOps** is DevOps for models. Normal software changes when you change the code. A model can get worse while the code stays the same, because the world changes.",
        "**MLOps** คือ DevOps สำหรับโมเดล ซอฟต์แวร์ปกติเปลี่ยนเมื่อเราแก้โค้ด แต่โมเดลแย่ลงได้ทั้งที่โค้ดเหมือนเดิม เพราะโลกเปลี่ยนไป",
      )},
      { h: L("Track experiments with MLflow", "บันทึกการทดลองด้วย MLflow") },
      { p: L(
        "After 30 trials, nobody remembers which settings gave 0.789. **MLflow** records the settings, scores and model file of every run.",
        "ลองไป 30 รอบแล้วไม่มีใครจำได้ว่าค่าไหนได้ 0.789 **MLflow** บันทึกค่าตั้ง คะแนน และไฟล์โมเดลของทุกรอบให้",
      )},
      { code: `import mlflow

mlflow.set_experiment("churn")
for C in (0.01, 1.0, 100.0):
    with mlflow.start_run(run_name=f"logreg-C{C}"):
        model = make_pipeline(prep, LogisticRegression(C=C))
        auc = cross_val_score(model, X_train, y_train, cv=cv, scoring="roc_auc").mean()
        mlflow.log_param("C", C)
        mlflow.log_metric("cv_auc", auc)
        model.fit(X_train, y_train)
        mlflow.sklearn.log_model(model, name="model", skops_trusted_types=[
            "numpy.dtype", "sklearn.compose._column_transformer._RemainderColsList"])

mlflow.search_runs(order_by=["metrics.cv_auc DESC"])
#   C      cv_auc
#   1.0    0.7887
#   100.0  0.7887
#   0.01   0.7856

# in the terminal, open the web page with all runs:  mlflow ui`, lang: "py" },
      { list: [
        L("**param** = a setting you chose. **metric** = a score you measured. **artifact** = a file, such as the model.", "**param** = ค่าที่เราเลือก, **metric** = คะแนนที่วัดได้, **artifact** = ไฟล์ เช่น โมเดล"),
        L("MLflow 3.19 saves scikit-learn models in the safer skops format, which refuses unknown types. The two names are the ones this pipeline needs; the error message lists yours.", "MLflow 3.19 เก็บโมเดล scikit-learn ในรูปแบบ skops ที่ปลอดภัยกว่า ซึ่งไม่รับชนิดที่ไม่รู้จัก สองชื่อนั้นคือที่ pipeline นี้ต้องใช้ ถ้าของคุณต่างไป error จะบอกชื่อให้"),
        L("The **model registry** gives models versions, so you know which one is live and can go back.", "**Model registry** ให้เลขเวอร์ชันกับโมเดล จะได้รู้ว่าตัวไหนใช้งานอยู่ และย้อนกลับได้"),
      ]},
      { h: L("Drift: the input changed", "Drift: input เปลี่ยนไป") },
      { p: L(
        "True answers often arrive weeks later, but inputs can be checked today. The **KS test** compares two sets of numbers: near 0 means alike, near 1 means different.",
        "คำตอบจริงมักมาช้าหลายสัปดาห์ แต่ input ตรวจได้วันนี้เลย **KS test** เทียบตัวเลขสองชุด ใกล้ 0 คือเหมือนกัน ใกล้ 1 คือต่างกัน",
      )},
      { code: `from scipy.stats import ks_2samp

ks_2samp(X_train["visits"].dropna(), live["visits"].dropna())

same kind of customers      KS = 0.024   p = 0.98     no sign of drift
everyone: 3 fewer visits    KS = 0.404   p = 2e-53    drift: investigate

AUC on the drifted customers: 0.767 (it was 0.769)`, lang: "text" },
      { p: L(
        "Look at the last line: the input clearly drifted, but the ranking quality stayed about the same. **Drift is a reason to look, not proof that the model is broken.** Confirm with real labels when they arrive.",
        "ดูบรรทัดสุดท้าย input เปลี่ยนไปชัดเจน แต่คุณภาพการจัดอันดับแทบไม่ต่างจากเดิม **drift เป็นเหตุผลให้ไปดู ไม่ใช่หลักฐานว่าโมเดลพัง** ให้ยืนยันด้วย label จริงเมื่อได้มา",
      )},
      { h: L("What to watch", "ต้องเฝ้าดูอะไร") },
      { list: [
        L("**Service:** errors, latency, requests, as for any API.", "**ตัวบริการ:** error, latency, จำนวน request เหมือน API ทั่วไป"),
        L("**Data:** missing values, new categories, shifted numbers.", "**ข้อมูล:** ค่าที่หาย หมวดใหม่ ตัวเลขที่เลื่อน"),
        L("**Predictions:** did the share of 'leave' jump from 20% to 60%?", "**ผลทำนาย:** สัดส่วน 'เลิกใช้' พุ่งจาก 20% เป็น 60% หรือเปล่า"),
        L("**Quality:** precision and recall once true answers are known.", "**คุณภาพ:** precision และ recall เมื่อรู้คำตอบจริง"),
      ]},
      { tip: L(
        "Release a new model safely: run it in **shadow** (it predicts but nobody sees it), then give it a small share of users (**canary** or A/B test), then everyone.",
        "ปล่อยโมเดลใหม่อย่างปลอดภัย: รันแบบ **shadow** (ทำนายแต่ไม่มีใครเห็น) แล้วให้ผู้ใช้ส่วนน้อย (**canary** หรือ A/B test) แล้วค่อยให้ทุกคน",
      )},
      { summary: [
        L("Log every run: settings, scores, model.", "บันทึกทุกรอบ: ค่าตั้ง คะแนน โมเดล"),
        L("Models decay even when the code does not change.", "โมเดลเสื่อมได้แม้โค้ดไม่เปลี่ยน"),
        L("Drift is a warning; labels are the proof.", "drift คือคำเตือน label คือหลักฐาน"),
      ]},
    ],
  },
];
