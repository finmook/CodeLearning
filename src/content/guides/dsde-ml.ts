import { L, type Lesson } from "../types";

const DS = L("Data Science", "Data Science");

/** Data Science section, part 1: overview, data preparation, statistics, regression. */
export const mlLessonsA: Lesson[] = [
  {
    section: DS,
    title: L("What data science is", "Data science คืออะไร"),
    blocks: [
      { p: L(
        "**Data science** (often called data analytics) is the scientific exploration of data to pull out meaning, plus building software that puts that meaning to work for a business. Data is facts collected for analysis; science is systematic study through observation and experiment. The usual flow is **data preparation → data analysis → data visualization → data product**.",
        "**Data science** (มักเรียกว่า data analytics) คือการสำรวจข้อมูลอย่างเป็นวิทยาศาสตร์เพื่อดึงความหมายออกมา และสร้างซอฟต์แวร์ที่นำความหมายนั้นไปใช้ในธุรกิจ data คือข้อเท็จจริงที่เก็บไว้วิเคราะห์ ส่วน science คือการศึกษาอย่างเป็นระบบผ่านการสังเกตและการทดลอง ลำดับงานโดยทั่วไปคือ **data preparation → data analysis → data visualization → data product**",
      )},
      { h: L("Two ways the lecture frames the goal", "สองมุมที่ใช้อธิบายเป้าหมาย") },
      { code: `Transform data into…            What it is used for
1. valuable insights              1. Measurement  → decisions (benchmarking, A/B tests)
2. data products                  2. Insights     → knowledge about behaviour
3. interesting stories            3. Data products→ intelligent services (usually ML)`, lang: "text" },
      { list: [
        L("**Measurement:** turn qualitative questions into numbers so options can be compared: which design converts better, before vs after a change. An **A/B test** shows two versions to random groups of users and compares a metric such as conversion rate.", "**Measurement:** เปลี่ยนคำถามเชิงคุณภาพเป็นตัวเลขเพื่อเปรียบเทียบตัวเลือกได้ เช่น ดีไซน์ไหนขายได้มากกว่า ก่อนกับหลังการเปลี่ยน **A/B test** แสดงสองเวอร์ชันให้ผู้ใช้กลุ่มสุ่ม แล้วเทียบตัวชี้วัด เช่น conversion rate"),
        L("**Insights:** understand behaviour well enough to change a product, for example GPS traces showing average traffic speed by time of day, or patterns in how bus drivers drive.", "**Insights:** เข้าใจพฤติกรรมมากพอจะปรับผลิตภัณฑ์ได้ เช่น ข้อมูล GPS ที่แสดงความเร็วเฉลี่ยของการจราจรตามช่วงเวลา หรือรูปแบบการขับของคนขับรถเมล์"),
        L("**Data products:** systems that use data to provide intelligent services and produce more data as they're used: recommendation systems, fraud detection, demand forecasting.", "**Data products:** ระบบที่ใช้ข้อมูลให้บริการอย่างชาญฉลาด และสร้างข้อมูลเพิ่มขึ้นเมื่อถูกใช้งาน เช่น ระบบแนะนำสินค้า การตรวจจับการโกง การพยากรณ์ความต้องการ"),
      ]},
      { h: L("Types of projects and skills", "ประเภทของโปรเจกต์และทักษะ") },
      { list: [
        L("**Valuable insights:** dashboards, data visualization, infographics, storytelling. Tools: Power BI, Tableau, Looker Studio, or Python with Streamlit/Dash.", "**Valuable insights:** dashboard, data visualization, infographic, การเล่าเรื่อง เครื่องมือ: Power BI, Tableau, Looker Studio หรือ Python กับ Streamlit/Dash"),
        L("**Advanced analytics:** prediction, forecasting, clustering with ML or deep learning.", "**Advanced analytics:** การทำนาย การพยากรณ์ การจัดกลุ่ม ด้วย ML หรือ deep learning"),
        L("A data scientist sits where **programming**, **maths and statistics**, and **domain knowledge** overlap. Missing domain knowledge gives models that are technically right but useless.", "data scientist อยู่ตรงจุดที่ **programming**, **คณิตศาสตร์และสถิติ** และ **ความรู้ในโดเมน** ซ้อนกัน ถ้าขาดความรู้ในโดเมนจะได้ model ที่ถูกต้องทางเทคนิคแต่ใช้ไม่ได้จริง"),
      ]},
      { h: L("AI, ML, DL and generative AI", "AI, ML, DL และ generative AI") },
      { code: `AI                 any technique that makes machines act intelligently
├─ rule-based AI   humans write the rules (if income > X and …)
└─ machine learning the model learns the rules from example data
   └─ deep learning many-layer neural networks that also learn the features
      ├─ CNN        images (computer vision)
      ├─ RNN/LSTM   sequences (speech, time series, text)
      └─ Transformer text, images, everything; basis of LLMs
         └─ Generative AI creates new text, images, video, multimodal content`, lang: "text" },
      { h: L("Where data engineering and MLOps fit", "data engineering และ MLOps อยู่ตรงไหน") },
      { p: L(
        "Before any model, someone has to **acquire, clean and store** data (SQL, web scraping, pipelines): that is **data engineering**. At big-data scale the tasks are the same but much harder, so the answer is **scale-out infrastructure** (many cheap machines instead of one bigger one) and **in-memory distributed computing** (Spark). After the model, someone has to **deploy, automate, integrate and monitor** it: **MLOps**. A model that never reaches users is wasted; a large share of AI projects fail at deployment, and finishing the model is only about half the work.",
        "ก่อนจะมี model ต้องมีคน **เก็บ ทำความสะอาด และจัดเก็บ** ข้อมูล (SQL, web scraping, pipeline) นั่นคือ **data engineering** ในระดับ big data งานเหมือนเดิมแต่ยากขึ้นมาก ทางออกคือ **โครงสร้างแบบ scale-out** (เครื่องถูกหลายเครื่องแทนเครื่องใหญ่เครื่องเดียว) และ **การประมวลผลแบบกระจายใน memory** (Spark) หลังได้ model ต้องมีคน **deploy, ทำอัตโนมัติ, เชื่อมต่อระบบ และเฝ้าดู** คือ **MLOps** model ที่ไปไม่ถึงผู้ใช้ก็เสียเปล่า โปรเจกต์ AI จำนวนมากล้มตรงการ deploy และการสร้าง model เสร็จเป็นแค่ประมาณครึ่งของงาน",
      )},
      { summary: [
        L("Data science: prepare → analyse → visualise → data product.", "data science: prepare → analyse → visualise → data product"),
        L("Goals: measurement (decisions), insights (knowledge), data products (intelligent services).", "เป้าหมาย: measurement (การตัดสินใจ), insights (ความรู้), data products (บริการอัจฉริยะ)"),
        L("AI ⊃ ML ⊃ DL ⊃ (CNN, RNN, Transformer); GenAI creates new content.", "AI ⊃ ML ⊃ DL ⊃ (CNN, RNN, Transformer) และ GenAI สร้างเนื้อหาใหม่"),
        L("Data engineering feeds the model; MLOps gets it to users. Data science ≠ just ML.", "data engineering ป้อนข้อมูลให้ model ส่วน MLOps พา model ไปถึงผู้ใช้ data science ไม่ใช่แค่ ML"),
      ]},
    ],
  },
  {
    section: DS,
    title: L("Preparing data for ML", "การเตรียมข้อมูลสำหรับ ML"),
    blocks: [
      { p: L(
        "Data preparation takes most of a project's time, and it decides how good the model can be. First the vocabulary. In a data table each **row** is an example (instance, case, observation) and each **column** is a feature (variable, attribute). **Inputs** are also called predictors or independent variables; the **target** is the output, response or dependent variable.",
        "การเตรียมข้อมูลกินเวลาส่วนใหญ่ของโปรเจกต์ และเป็นตัวกำหนดว่า model จะดีได้แค่ไหน เริ่มจากคำศัพท์ ในตารางข้อมูล **แถว** คือตัวอย่าง (instance, case, observation) และ **คอลัมน์** คือ feature (variable, attribute) **input** เรียกอีกอย่างว่า predictor หรือตัวแปรอิสระ ส่วน **target** คือ output, response หรือตัวแปรตาม",
      )},
      { code: `Kinds of data
  categorical (qualitative)
    nominal   categories with no order          gender, province, colour
    ordinal   categories with an order          grade A/B/C, size S/M/L
  numerical (quantitative)                      age, income, temperature

Task by target type
  categorical target → classification  (classifier: will this customer buy? yes/no)
  numerical target   → regression      (regressor: what price will this house sell for?)`, lang: "text" },
      { h: L("Step 1: examine the data set", "ขั้นที่ 1: สำรวจข้อมูล") },
      { list: [
        L("Preview rows and types; look for miscodes and out-of-range values (age = 999).", "ดูตัวอย่างแถวและชนิดข้อมูล หาค่าที่บันทึกผิดหรือเกินช่วง (age = 999)"),
        L("Categorical columns: frequency tables and bar charts. Numerical columns: histograms.", "คอลัมน์ categorical: ตารางความถี่และ bar chart คอลัมน์ตัวเลข: histogram"),
        L("**Target:** check the class distribution. If 95% are 'No', a model that always says 'No' gets 95% accuracy and is useless.", "**Target:** ดูสัดส่วนของแต่ละ class ถ้า 95% เป็น 'No' model ที่ตอบ 'No' ตลอดก็ได้ accuracy 95% แต่ใช้ไม่ได้"),
      ]},
      { h: L("Step 2: narrow down the columns", "ขั้นที่ 2: ตัดคอลัมน์ที่ไม่ควรใช้") },
      { list: [
        L("**Irrelevant** features, judged with a domain expert.", "feature ที่ **ไม่เกี่ยวข้อง** ตัดสินร่วมกับผู้เชี่ยวชาญในโดเมน"),
        L("**IDs:** unique per row, so the model memorises them and can't generalise. Treat categorical columns with very many unique values the same way, or group the rare levels.", "**ID:** ไม่ซ้ำกันทุกแถว model จะจำแทนที่จะเรียนรู้ทั่วไป คอลัมน์ categorical ที่มีค่าไม่ซ้ำเยอะมากให้ทำแบบเดียวกัน หรือรวมกลุ่มค่าที่พบน้อย"),
        L("Columns with **more than about 50% missing**; raw zip codes and dates (turn them into something meaningful, such as distance or day of week).", "คอลัมน์ที่ **หายเกินประมาณ 50%** รหัสไปรษณีย์และวันที่แบบดิบ (แปลงเป็นสิ่งที่มีความหมาย เช่น ระยะทาง หรือวันในสัปดาห์)"),
        L("**Temporal infidelity:** inputs that won't exist yet when the model is used, e.g. a credit score computed at year end when predictions are made in July.", "**Temporal infidelity:** input ที่ยังไม่มีในเวลาที่ใช้ model จริง เช่น credit score ที่คำนวณตอนสิ้นปี แต่ต้องทำนายในเดือนกรกฎาคม"),
        L("**Target leakage:** inputs that are effectively the answer (e.g. 'refund issued' when predicting churn). Suspiciously high accuracy is the warning sign.", "**Target leakage:** input ที่แทบจะเป็นคำตอบอยู่แล้ว (เช่น 'คืนเงินแล้ว' เมื่อทำนายการยกเลิกบริการ) accuracy สูงผิดปกติคือสัญญาณเตือน"),
      ]},
      { h: L("Step 3: prepare features", "ขั้นที่ 3: เตรียม feature") },
      { code: `import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.impute import SimpleImputer

df = pd.read_csv("customers.csv")
df = df.drop(columns=["customer_id"])                 # ID: no generalisation

# 3.1 impute missing values
df["income"] = df["income"].fillna(df["income"].median())        # numeric: mean/median
df["province"] = df["province"].fillna(df["province"].mode()[0]) # categorical: mode
# better: impute by group, e.g. median income per occupation
df["income"] = df.groupby("occupation")["income"].transform(lambda s: s.fillna(s.median()))

# 3.2 categorical → numeric
df["size"] = df["size"].map({"XS": 1, "S": 2, "M": 3, "L": 4, "XL": 5})   # ordinal: recode
df = pd.get_dummies(df, columns=["province"], drop_first=True)            # nominal: n-1 dummies

# 3.3 outliers: clip at mean ± 3 standard deviations
m, s = df["balance"].mean(), df["balance"].std()
df["balance"] = df["balance"].clip(m - 3*s, m + 3*s)

# 3.4 skewed values (salary, bank balance): log or bins
import numpy as np
df["log_salary"] = np.log1p(df["salary"])
df["age_band"] = pd.cut(df["age"], bins=[0, 25, 40, 60, 120])

# 4. split, stratified on the target, with a fixed seed
X, y = df.drop(columns="purchase"), df["purchase"]
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, stratify=y, random_state=12345)`, lang: "py" },
      { list: [
        L("**One-hot / dummy coding** gives one 0/1 column per level; with n levels you need only **n − 1** dummies (the dropped level is all zeros). Other encodings for nominal columns: target averaging, weight of evidence.", "**One-hot / dummy coding** ให้คอลัมน์ 0/1 หนึ่งคอลัมน์ต่อค่า ถ้ามี n ค่าใช้แค่ **n − 1** dummy (ค่าที่ตัดออกคือศูนย์ทั้งหมด) วิธีอื่นสำหรับ nominal: target averaging, weight of evidence"),
        L("**Feature engineering:** calculated variables and behaviour from transactions, e.g. **RFM** per customer: recency (days since last purchase), frequency (number of purchases), monetary (total spent).", "**Feature engineering:** ตัวแปรที่คำนวณขึ้นใหม่และพฤติกรรมจากธุรกรรม เช่น **RFM** ของลูกค้า: recency (กี่วันจากครั้งล่าสุด), frequency (ซื้อกี่ครั้ง), monetary (ใช้เงินรวมเท่าไร)"),
        L("**Train/test split:** the test set is the final exam the model never studied from. **Stratify** to keep class proportions the same in both. Always set a **random seed** so the experiment can be repeated exactly.", "**Train/test split:** test set คือข้อสอบปลายภาคที่ model ไม่เคยเห็น **stratify** เพื่อให้สัดส่วน class เท่ากันทั้งสองชุด และตั้ง **random seed** เสมอเพื่อให้ทำการทดลองซ้ำได้เหมือนเดิม"),
      ]},
      { h: L("Choosing a feature-selection test", "เลือกวิธีทดสอบสำหรับ feature selection") },
      { code: `target (y)        input (X)          test                     scikit-learn
numeric           numeric            Pearson correlation      r_regression
numeric           numeric            F-test (linear)          f_regression
numeric           any                mutual information       mutual_info_regression
categorical       categorical        chi-squared              chi2   (non-negative X)
categorical       numeric            ANOVA F-test             f_classif
categorical       any                mutual information       mutual_info_classif

Mutual information also catches non-linear relationships; correlation does not.`, lang: "text" },
      { summary: [
        L("Rows = examples, columns = features; nominal, ordinal, numerical.", "แถว = ตัวอย่าง, คอลัมน์ = feature; nominal, ordinal, numerical"),
        L("Drop IDs, >50% missing, temporal infidelity and leaking features.", "ตัด ID, คอลัมน์ที่หายเกิน 50%, temporal infidelity และ feature ที่รั่วคำตอบ"),
        L("Impute (mean/median/mode, by group), encode (recode ordinal, n−1 dummies), clip outliers, log/bin skew.", "เติมค่าหาย (mean/median/mode ตามกลุ่ม), แปลง (recode ordinal, dummy n−1), ตัด outlier, log/bin ค่าที่เบ้"),
        L("Stratified split with a fixed random seed.", "แบ่งข้อมูลแบบ stratify และตั้ง random seed"),
      ]},
    ],
  },
  {
    section: DS,
    title: L("Relationships between variables: chi-square and correlation", "ความสัมพันธ์ระหว่างตัวแปร: chi-square และ correlation"),
    blocks: [
      { h: L("Two categorical variables: chi-square", "ตัวแปร categorical สองตัว: chi-square") },
      { p: L(
        "Two categorical variables are **associated** if the distribution of one changes when the other changes. If row percentages look the same in every column, there's no association. The **chi-square test** compares observed counts with the counts you'd expect if there were no association.",
        "ตัวแปร categorical สองตัว **มีความสัมพันธ์** กันเมื่อการกระจายของตัวหนึ่งเปลี่ยนไปเมื่ออีกตัวเปลี่ยน ถ้าเปอร์เซ็นต์ในแต่ละแถวเท่ากันทุกคอลัมน์แปลว่าไม่สัมพันธ์ **chi-square test** เทียบจำนวนที่สังเกตได้กับจำนวนที่ควรเป็นถ้าไม่มีความสัมพันธ์",
      )},
      { code: `Observed           churn: Yes   No    total
plan Basic              30     70    100
plan Premium            10     90    100
total                   40    160    200

Expected (no association) = row total × column total / grand total
  Basic-Yes   = 100 × 40 / 200 = 20        Basic-No   = 80
  Premium-Yes = 20                         Premium-No = 80

χ² = Σ (O − E)² / E
   = (30−20)²/20 + (70−80)²/80 + (10−20)²/20 + (90−80)²/80
   = 5 + 1.25 + 5 + 1.25 = 12.5

df = (rows − 1)(cols − 1) = 1; critical value at α = 0.05 is 3.84
12.5 > 3.84 → reject H0: plan and churn are associated.`, lang: "text" },
      { h: L("Two numeric variables: Pearson correlation", "ตัวแปรตัวเลขสองตัว: Pearson correlation") },
      { code: `r = Σ (x − x̄)(y − ȳ) / √( Σ (x − x̄)² · Σ (y − ȳ)² )        −1 ≤ r ≤ 1

sign  = direction:  r > 0 both rise together,  r < 0 one rises as the other falls
|r|   = strength of the LINEAR relationship: 1 perfect line, 0 no linear relation`, lang: "text" },
      { warn: L(
        "Three traps. (1) r only measures **linear** relationships: a perfect U-shape can have r ≈ 0. (2) A few **extreme values** can swing r wildly (from about 0 to about 0.8 with one outlier). (3) The hypothesis test H0: ρ = 0 only says r is probably *not exactly zero*; the **p-value is not the size** of the effect, and with a big sample even a tiny r is 'significant'.",
        "มีสามกับดัก (1) r วัดแค่ความสัมพันธ์ **เชิงเส้น** รูปตัว U ที่สมบูรณ์อาจได้ r ≈ 0 (2) **ค่าสุดขั้ว** ไม่กี่ค่าเปลี่ยน r ได้มาก (จากประมาณ 0 เป็นประมาณ 0.8 ด้วย outlier ตัวเดียว) (3) การทดสอบ H0: ρ = 0 บอกแค่ว่า r น่าจะ *ไม่เท่ากับศูนย์พอดี* **p-value ไม่ใช่ขนาด** ของผล และถ้าตัวอย่างใหญ่ r เล็กมากก็ 'มีนัยสำคัญ' ได้",
      )},
      { summary: [
        L("Expected count = row total × column total / N; χ² = Σ(O−E)²/E.", "expected = ผลรวมแถว × ผลรวมคอลัมน์ / N; χ² = Σ(O−E)²/E"),
        L("Large χ² (above the critical value) → association.", "χ² มาก (เกินค่าวิกฤต) → มีความสัมพันธ์"),
        L("Pearson r ∈ [−1, 1]: sign = direction, size = linear strength.", "Pearson r ∈ [−1, 1]: เครื่องหมาย = ทิศทาง, ขนาด = ความแรงเชิงเส้น"),
        L("r misses non-linear patterns, is sensitive to outliers; p-value ≠ effect size.", "r มองไม่เห็นรูปแบบไม่เชิงเส้น ไวต่อ outlier และ p-value ไม่ใช่ขนาดของผล"),
      ]},
    ],
  },
  {
    section: DS,
    title: L("Linear regression", "Linear regression"),
    blocks: [
      { p: L(
        "**Linear regression** fits the straight line (or plane) whose total squared prediction error over all points is as small as possible: **ordinary least squares (OLS)**. Simple regression has one input: ŷ = b₀ + b₁x. Multiple regression has many: ŷ = b₀ + b₁x₁ + … + bₖxₖ.",
        "**Linear regression** หาเส้นตรง (หรือระนาบ) ที่ทำให้ผลรวมกำลังสองของความผิดพลาดในการทำนายทุกจุดน้อยที่สุด เรียกว่า **ordinary least squares (OLS)** simple regression มี input ตัวเดียว: ŷ = b₀ + b₁x ส่วน multiple regression มีหลายตัว: ŷ = b₀ + b₁x₁ + … + bₖxₖ",
      )},
      { code: `b₁ = Σ (x − x̄)(y − ȳ) / Σ (x − x̄)²        b₀ = ȳ − b₁ x̄

Worked example: x = 1 2 3 4 5,  y = 2 4 5 4 5
  x̄ = 3, ȳ = 4
  Σ(x−x̄)(y−ȳ) = (−2)(−2) + (−1)(0) + 0(1) + 1(0) + 2(1) = 6
  Σ(x−x̄)²     = 4 + 1 + 0 + 1 + 4 = 10
  b₁ = 6/10 = 0.6      b₀ = 4 − 0.6·3 = 2.2      ŷ = 2.2 + 0.6x
Reading it: each extra unit of x adds 0.6 to the predicted y; b₀ is y at x = 0.

  ŷ = 2.8 3.4 4.0 4.6 5.2     residuals y − ŷ = −0.8 0.6 1.0 −0.6 −0.2
  SSE (unexplained) = 0.64+0.36+1+0.36+0.04 = 2.4
  SST (total, vs the baseline ȳ) = 4+0+1+0+1 = 6
  R² = 1 − SSE/SST = 1 − 2.4/6 = 0.6   → the line explains 60% of the variance`, lang: "text" },
      { list: [
        L("**Baseline model:** always predict ȳ. R² measures how much better the line is than that baseline. Report R² and RMSE on the **test** set for an honest estimate.", "**Baseline model:** ทำนาย ȳ ตลอด R² วัดว่าเส้นตรงดีกว่า baseline นั้นแค่ไหน รายงาน R² และ RMSE บน **test** set เพื่อให้ได้ค่าที่ซื่อตรง"),
        L("**F-test:** H0 says the model is no better than the baseline (all slopes = 0). F = MSM / MSE; a large F (small p-value) rejects H0.", "**F-test:** H0 คือ model ไม่ดีกว่า baseline (slope ทุกตัว = 0) F = MSM / MSE ถ้า F มาก (p-value เล็ก) ก็ปฏิเสธ H0"),
        L("**Adjusted R²** penalises extra inputs, because plain R² never goes down when you add a variable: R²adj = 1 − (1 − R²)(n − 1)/(n − k − 1). With R² = 0.70 and n = 100: k = 1 → 0.697, k = 10 → 0.666.", "**Adjusted R²** ลงโทษ input ที่เพิ่มเข้ามา เพราะ R² ธรรมดาไม่เคยลดลงเมื่อเพิ่มตัวแปร: R²adj = 1 − (1 − R²)(n − 1)/(n − k − 1) ถ้า R² = 0.70, n = 100: k = 1 → 0.697, k = 10 → 0.666"),
      ]},
      { h: L("Assumptions", "สมมติฐาน") },
      { list: [
        L("The mean of y is a **linear** function of the inputs.", "ค่าเฉลี่ยของ y เป็นฟังก์ชัน **เชิงเส้น** ของ input"),
        L("Errors are **normally distributed** with mean 0 (no heavy skew).", "error **กระจายแบบปกติ** ค่าเฉลี่ย 0 (ไม่เบ้มาก)"),
        L("Errors have **constant variance**.", "error มี **ความแปรปรวนคงที่**"),
        L("Errors are **independent** of each other.", "error **เป็นอิสระ** ต่อกัน"),
      ]},
      { h: L("Multiple regression and feature selection", "Multiple regression และการเลือก feature") },
      { p: L(
        "Multiple regression looks at several inputs at once and can include non-linear effects by adding terms such as x². It's harder to interpret and to choose the 'best' model. Use it for **prediction** (only the accuracy of ŷ matters) or **explanation** (then the significance, sign and size of each coefficient matter). Linear regression also needs complete rows: rows with any missing input are dropped from training and can't be scored, so impute first.",
        "multiple regression ดูหลาย input พร้อมกัน และใส่ผลที่ไม่เป็นเชิงเส้นได้ด้วยการเพิ่มพจน์อย่าง x² แต่ตีความยากขึ้นและเลือก model 'ที่ดีที่สุด' ยากขึ้น ใช้เพื่อ **การทำนาย** (สนใจแค่ความแม่นของ ŷ) หรือ **การอธิบาย** (สนใจนัยสำคัญ เครื่องหมาย และขนาดของแต่ละ coefficient) linear regression ยังต้องการแถวที่ครบ แถวที่มี input หายจะถูกตัดออกจากการ train และทำนายไม่ได้ จึงต้องเติมค่าก่อน",
      )},
      { list: [
        L("**Forward:** start empty; add the input with the smallest p-value while it's below the *entry* cutoff.", "**Forward:** เริ่มจากว่าง เพิ่ม input ที่ p-value น้อยที่สุดตราบที่ต่ำกว่าเกณฑ์ *entry*"),
        L("**Backward:** start with everything; remove the input with the largest p-value while it's above the *stay* cutoff.", "**Backward:** เริ่มจากทั้งหมด ตัด input ที่ p-value มากที่สุดตราบที่สูงกว่าเกณฑ์ *stay*"),
        L("**Stepwise:** forward, but after each addition re-check and drop inputs that no longer meet the stay cutoff.", "**Stepwise:** แบบ forward แต่หลังเพิ่มแต่ละครั้งตรวจซ้ำแล้วตัดตัวที่ไม่ผ่านเกณฑ์ stay"),
        L("scikit-learn has no p-value stepwise, but `SequentialFeatureSelector` adds or removes one feature at a time based on model score (SFS/SBS; floating variants SFFS/SBFS can step back).", "scikit-learn ไม่มี stepwise แบบใช้ p-value แต่มี `SequentialFeatureSelector` ที่เพิ่มหรือตัดทีละ feature ตามคะแนนของ model (SFS/SBS และแบบ floating SFFS/SBFS ถอยกลับได้)"),
      ]},
      { code: `from sklearn.linear_model import LinearRegression
from sklearn.metrics import r2_score, mean_squared_error

model = LinearRegression().fit(X_train, y_train)
print(model.intercept_, model.coef_)        # b0, [b1 … bk]
pred = model.predict(X_test)
print(r2_score(y_test, pred), mean_squared_error(y_test, pred) ** 0.5)  # R², RMSE`, lang: "py" },
      { summary: [
        L("OLS minimises squared error; b₁ = Sxy/Sxx, b₀ = ȳ − b₁x̄.", "OLS ทำให้ error กำลังสองน้อยที่สุด; b₁ = Sxy/Sxx, b₀ = ȳ − b₁x̄"),
        L("R² = 1 − SSE/SST; adjusted R² penalises extra inputs; F-test vs the baseline.", "R² = 1 − SSE/SST, adjusted R² ลงโทษ input ที่เพิ่ม, F-test เทียบกับ baseline"),
        L("Assumptions: linear, normal errors, constant variance, independence.", "สมมติฐาน: เชิงเส้น, error ปกติ, ความแปรปรวนคงที่, เป็นอิสระ"),
        L("Forward, backward, stepwise selection; missing values must be imputed.", "การเลือกแบบ forward, backward, stepwise และต้องเติมค่าที่หาย"),
      ]},
    ],
  },
  {
    section: DS,
    title: L("Logistic regression and classification metrics", "Logistic regression และตัววัดผล classification"),
    blocks: [
      { p: L(
        "For a yes/no target, a straight line can predict values below 0 or above 1. **Logistic regression** fits a linear model to the **logit** (log-odds) instead, and squeezes it back into a probability with the **sigmoid**.",
        "ถ้า target เป็น ใช่/ไม่ใช่ เส้นตรงอาจทำนายค่าต่ำกว่า 0 หรือเกิน 1 **logistic regression** จึงสร้าง model เชิงเส้นกับ **logit** (log-odds) แทน แล้วบีบกลับเป็นความน่าจะเป็นด้วย **sigmoid**",
      )},
      { code: `logit(p) = ln( p / (1 − p) ) = w₀ + w₁x₁ + w₂x₂        range −∞ … +∞
p        = 1 / (1 + e^(−logit))                         range 0 … 1  (sigmoid)

Training: maximum likelihood estimation (MLE)
  log-likelihood LL = Σ [ yᵢ ln pᵢ + (1 − yᵢ) ln(1 − pᵢ) ]
  maximise LL  ⇔  minimise −2LL (used as the loss), solved by gradient descent

Interpreting a weight: odds ratio = e^w
  logit = −4 + 0.3·income10k − 0.5·age10
  income: e^0.3 = 1.35 → each +10k income multiplies the odds of buying by 1.35 (+35%)
  age:    e^−0.5 = 0.61 → each +10 years multiplies the odds by 0.61 (−39%)`, lang: "text" },
      { p: L(
        "Its assumptions mirror linear regression, except that the **logit** (not y) is linear in the inputs. Like linear regression it needs imputation for missing values, dummy coding for categories, and care with outliers. scikit-learn's `LogisticRegression` applies L2 regularisation by default.",
        "สมมติฐานคล้าย linear regression แต่ตัวที่เป็นเชิงเส้นกับ input คือ **logit** (ไม่ใช่ y) และเหมือน linear regression ตรงที่ต้องเติมค่าหาย ทำ dummy ให้ categorical และระวัง outlier ส่วน `LogisticRegression` ของ scikit-learn ใส่ L2 regularisation โดยค่าเริ่มต้น",
      )},
      { h: L("Evaluating a classifier", "การวัดผล classifier") },
      { code: `                     predicted Yes   predicted No
actual Yes                TP = 40         FN = 20
actual No                 FP = 10         TN = 130         total 200

accuracy       = (TP + TN) / total      = 170 / 200 = 0.85
misclassification = (FP + FN) / total   = 0.15
precision      = TP / (TP + FP)         = 40 / 50  = 0.80   "of those I flagged, how many were right"
recall         = TP / (TP + FN)         = 40 / 60  = 0.67   "of the real positives, how many I found"
F1             = 2·P·R / (P + R)        = 0.73              harmonic mean of the two`, lang: "text" },
      { list: [
        L("Decide what the **positive class** is. Direct marketing: 'will buy' is positive and precision matters (don't waste mailings). Disease screening: missing a case is worse, so recall matters.", "ตัดสินก่อนว่า **class บวก** คืออะไร การตลาดทางตรง: 'จะซื้อ' เป็นบวกและ precision สำคัญ (ไม่เปลืองค่าส่ง) การคัดกรองโรค: พลาดผู้ป่วยแย่กว่า recall จึงสำคัญ"),
        L("When every class matters (e.g. COVID vs flu), average per-class scores: **macro** average treats classes equally; **weighted** average weights each class by its size.", "ถ้าทุก class สำคัญ (เช่น COVID กับไข้หวัด) ให้เฉลี่ยคะแนนรายคลาส: **macro** average ให้น้ำหนักทุก class เท่ากัน, **weighted** average ถ่วงตามจำนวนข้อมูลของแต่ละ class"),
        L("**Pseudo R²** plays the role of R² for logistic models; **ROC curve and AUC** show performance across every threshold, not just 0.5.", "**Pseudo R²** ใช้แทน R² สำหรับ logistic model ส่วน **ROC curve และ AUC** แสดงประสิทธิภาพทุก threshold ไม่ใช่แค่ 0.5"),
      ]},
      { code: `from sklearn.linear_model import LogisticRegression
from sklearn.metrics import confusion_matrix, classification_report

clf = LogisticRegression(max_iter=1000).fit(X_train, y_train)
print(clf.coef_, np.exp(clf.coef_))          # weights and odds ratios
pred = clf.predict(X_test)                   # threshold 0.5 on predict_proba
print(confusion_matrix(y_test, pred))
print(classification_report(y_test, pred))   # precision/recall/F1, macro & weighted avg`, lang: "py" },
      { summary: [
        L("logit = ln(p/(1−p)) is linear; p = sigmoid(logit); trained by MLE (minimise −2LL).", "logit = ln(p/(1−p)) เป็นเชิงเส้น, p = sigmoid(logit), train ด้วย MLE (ลด −2LL)"),
        L("Odds ratio = e^w: >1 raises the odds, <1 lowers them.", "odds ratio = e^w: >1 เพิ่ม odds, <1 ลด odds"),
        L("Precision = TP/(TP+FP), recall = TP/(TP+FN), F1 = harmonic mean.", "precision = TP/(TP+FP), recall = TP/(TP+FN), F1 = ค่าเฉลี่ยฮาร์มอนิก"),
        L("Macro average = classes equal; weighted = by class size.", "macro average = ทุก class เท่ากัน, weighted = ถ่วงตามขนาด class"),
      ]},
    ],
  },
  {
    section: DS,
    title: L("Decision trees and ensembles", "Decision tree และ ensemble"),
    blocks: [
      { p: L(
        "A **decision tree** predicts with if/else rules: start at the root, follow the branch matching the input, and output the class proportion (or average value) in the leaf you reach. It is built by **split search**: for every input and every possible cut point, measure how much purer the two halves become, pick the best split across all inputs, and repeat recursively inside each part until a stopping rule (maximum depth, minimum samples) is hit.",
        "**decision tree** ทำนายด้วยกฎ if/else: เริ่มที่ root เดินตามกิ่งที่ตรงกับ input แล้วตอบสัดส่วนของ class (หรือค่าเฉลี่ย) ใน leaf ที่ไปถึง สร้างด้วย **split search**: สำหรับทุก input และทุกจุดตัด วัดว่าสองส่วนบริสุทธิ์ขึ้นแค่ไหน เลือกจุดตัดที่ดีที่สุดจากทุก input แล้วทำซ้ำในแต่ละส่วนจนถึงเงื่อนไขหยุด (ความลึกสูงสุด, จำนวนตัวอย่างขั้นต่ำ)",
      )},
      { code: `Impurity of a node with class proportions p₁ … pₖ
  entropy = − Σ pᵢ log₂ pᵢ           0 = pure, 1 = 50/50 (two classes)
  gini    = 1 − Σ pᵢ²                 0 = pure, 0.5 = 50/50

Parent: 10 rows, 5 Yes / 5 No           entropy 1.000   gini 0.500
Split on income ≥ 50k:
  left  4 rows: 4 Yes / 0 No            entropy 0       gini 0
  right 6 rows: 1 Yes / 5 No            entropy 0.650   gini 0.278
After (weighted by size): 0.4·0 + 0.6·0.650 = 0.390     0.6·0.278 = 0.167
Information gain = 1.000 − 0.390 = 0.610   Gini reduction = 0.500 − 0.167 = 0.333
The split with the largest gain wins.`, lang: "text" },
      { code: `Algorithm   splitting measure          For regression trees the leaf predicts the
ID3         entropy (information gain) mean, and splits minimise MSE or MAE.
C4.5        gain ratio
CART        Gini index (scikit-learn)
CHAID       chi-squared test`, lang: "text" },
      { h: L("Controlling the tree", "การควบคุม tree") },
      { list: [
        L("A fully grown tree memorises the training data: **overfitting** (great on train, poor on test). An over-simple tree **underfits**.", "tree ที่โตเต็มที่จะจำข้อมูล train: **overfitting** (train ดี test แย่) ส่วน tree ที่ง่ายเกินจะ **underfit**"),
        L("Key hyperparameters: `criterion` (gini/entropy), `max_depth` (often 5–10), `max_leaf_nodes`, `min_samples_split` (about 5–20% of the data). **Pruning** (`ccp_alpha`, cost-complexity) cuts back branches that don't pay for their complexity.", "hyperparameter หลัก: `criterion` (gini/entropy), `max_depth` (มัก 5–10), `max_leaf_nodes`, `min_samples_split` (ประมาณ 5–20% ของข้อมูล) **Pruning** (`ccp_alpha`, cost-complexity) ตัดกิ่งที่ไม่คุ้มกับความซับซ้อน"),
        L("**Feature importance** = the total impurity reduction a feature brings across all its splits (`feature_importances_`). `SelectFromModel` keeps features above a threshold (default: the mean importance).", "**Feature importance** = ผลรวมการลด impurity ที่ feature นั้นทำได้ในทุก split (`feature_importances_`) ส่วน `SelectFromModel` เก็บ feature ที่เกิน threshold (ค่าเริ่มต้น: ค่าเฉลี่ย importance)"),
        L("Trees are **unstable**: a small change in data can produce a very different tree. Always set `random_state`, since ties between equally good splits are broken randomly.", "tree **ไม่เสถียร**: ข้อมูลเปลี่ยนนิดเดียวอาจได้ tree ต่างไปมาก ตั้ง `random_state` เสมอ เพราะเมื่อ split ดีเท่ากันจะสุ่มเลือก"),
      ]},
      { h: L("Ensembles: many trees beat one", "Ensemble: หลาย tree ดีกว่า tree เดียว") },
      { list: [
        L("**Bagging** (bootstrap aggregation): train each tree on a bootstrap sample (rows drawn with replacement), then take a majority vote or average. Averaging cancels out the instability.", "**Bagging** (bootstrap aggregation): train แต่ละ tree บนตัวอย่าง bootstrap (สุ่มแถวแบบใส่คืน) แล้วโหวตหรือเฉลี่ย การเฉลี่ยหักล้างความไม่เสถียร"),
        L("**Random forest:** bagging plus a random subset of columns at every split, so trees are more different from each other and the average is better. Default about 100 trees.", "**Random forest:** bagging บวกการสุ่มคอลัมน์บางส่วนทุกครั้งที่ split ทำให้ tree แต่ละต้นต่างกันมากขึ้นและค่าเฉลี่ยดีขึ้น ค่าเริ่มต้นประมาณ 100 ต้น"),
        L("**Boosting:** turn weak learners into a strong one by training trees in sequence, each focusing on cases the earlier ones got wrong. **AdaBoost** re-weights the hard cases.", "**Boosting:** เปลี่ยน weak learner เป็น strong learner ด้วยการ train tree ต่อกันเป็นลำดับ แต่ละต้นเน้นกรณีที่ต้นก่อนหน้าทำผิด **AdaBoost** เพิ่มน้ำหนักให้กรณีที่ยาก"),
        L("**Gradient boosting:** each new tree predicts the **remaining error** of the ensemble so far, and leaf weights are tuned by gradient descent. **XGBoost** is an optimised, regularised, parallel version (also runs on Spark, Dask, Kubernetes) and is a frequent winner on tabular data.", "**Gradient boosting:** tree ใหม่แต่ละต้นทำนาย **error ที่เหลือ** ของ ensemble ก่อนหน้า และปรับน้ำหนักของ leaf ด้วย gradient descent **XGBoost** เป็นเวอร์ชันที่เร็ว มี regularisation และทำงานขนาน (รันบน Spark, Dask, Kubernetes ได้) และมักชนะบนข้อมูลแบบตาราง"),
      ]},
      { code: `from sklearn.tree import DecisionTreeClassifier
from sklearn.ensemble import RandomForestClassifier, GradientBoostingClassifier
from xgboost import XGBClassifier

tree = DecisionTreeClassifier(criterion="gini", max_depth=5,
                              min_samples_split=20, random_state=42).fit(X_train, y_train)
print(tree.get_depth(), tree.get_n_leaves(), tree.feature_importances_)

rf  = RandomForestClassifier(n_estimators=100, random_state=42).fit(X_train, y_train)
gbt = GradientBoostingClassifier(learning_rate=0.1, subsample=0.9, random_state=42)
xgb = XGBClassifier(n_estimators=300, max_depth=4, learning_rate=0.1,
                    objective="binary:logistic", n_jobs=-1)`, lang: "py" },
      { summary: [
        L("Split search picks the split with the largest impurity reduction, recursively.", "split search เลือกจุดตัดที่ลด impurity ได้มากที่สุด แล้วทำซ้ำ"),
        L("Entropy −Σp log₂p, Gini 1 − Σp²; ID3 entropy, C4.5 gain ratio, CART Gini, CHAID χ².", "entropy −Σp log₂p, Gini 1 − Σp²; ID3 entropy, C4.5 gain ratio, CART Gini, CHAID χ²"),
        L("Control overfitting with max_depth, min_samples_split, pruning; set random_state.", "คุม overfitting ด้วย max_depth, min_samples_split, pruning และตั้ง random_state"),
        L("Bagging & random forest average many trees; boosting fixes previous errors; XGBoost.", "bagging และ random forest เฉลี่ยหลาย tree, boosting แก้ error ของต้นก่อน, XGBoost"),
      ]},
    ],
  },
  {
    section: DS,
    title: L("Regularisation, neural networks, kNN and model evaluation", "Regularisation, neural network, kNN และการประเมิน model"),
    blocks: [
      { h: L("Regularisation", "Regularisation") },
      { p: L(
        "Regularisation adds a penalty on large weights to the loss, trading a little training accuracy for a simpler model that generalises better. **Lasso (L1)** penalises |w| and pushes some weights to exactly zero, so it also selects features. **Ridge (L2)** penalises w² and shrinks all weights smoothly. **ElasticNet** mixes both. Because the penalty compares weights directly, **scale the inputs first** (`StandardScaler` to mean 0 / sd 1, or `MinMaxScaler` to 0–1).",
        "regularisation เพิ่มบทลงโทษสำหรับ weight ที่ใหญ่เข้าไปใน loss ยอมเสียความแม่นบน train นิดหน่อยเพื่อได้ model ที่ง่ายกว่าและใช้กับข้อมูลใหม่ได้ดีกว่า **Lasso (L1)** ลงโทษ |w| และดัน weight บางตัวเป็นศูนย์พอดี จึงเลือก feature ไปในตัว **Ridge (L2)** ลงโทษ w² และหด weight ทุกตัวอย่างนุ่มนวล **ElasticNet** ผสมทั้งสอง เพราะบทลงโทษเทียบ weight กันตรงๆ จึงต้อง **scale input ก่อน** (`StandardScaler` ให้ค่าเฉลี่ย 0 sd 1 หรือ `MinMaxScaler` ให้อยู่ช่วง 0–1)",
      )},
      { h: L("Neural networks", "Neural network") },
      { code: `input layer → hidden layer(s) → output layer      (a "universal approximator")
each hidden unit: h = activation( Σ wᵢxᵢ + b )    activation: ReLU, sigmoid, tanh

Training loop
  forward pass   compute predictions with the current weights
  loss           compare with the true target
  backward pass  backpropagation: chain rule gives ∂loss/∂w for every weight
  update         w ← w − learning_rate · ∂loss/∂w      (gradient descent)

batch size  rows used for one update                      e.g. 10
iteration   one update                                   1000 rows / 10 = 100 per epoch
epoch       one pass over the whole training set
stop when   the loss stops improving (converges) or max epochs reached`, lang: "text" },
      { p: L(
        "In scikit-learn, `MLPClassifier`/`MLPRegressor` is a classic multi-layer perceptron; its key settings are `hidden_layer_sizes` (e.g. (5, 2) = two hidden layers), `activation`, the solver, learning rate, `alpha` (L2), batch size and max iterations. Deep learning frameworks (PyTorch, TensorFlow) take over for large networks. Backpropagation's foundations won Hopfield and Hinton the 2024 Nobel Prize in Physics.",
        "ใน scikit-learn `MLPClassifier`/`MLPRegressor` คือ multi-layer perceptron แบบดั้งเดิม ค่าสำคัญคือ `hidden_layer_sizes` (เช่น (5, 2) = hidden สองชั้น), `activation`, solver, learning rate, `alpha` (L2), batch size และจำนวนรอบสูงสุด network ขนาดใหญ่ใช้ framework deep learning (PyTorch, TensorFlow) แทน งานพื้นฐานของ backpropagation ทำให้ Hopfield และ Hinton ได้รางวัลโนเบลสาขาฟิสิกส์ปี 2024",
      )},
      { h: L("k-nearest neighbours", "k-nearest neighbours") },
      { list: [
        L("**Memory-based:** no training; to predict, find the k closest training rows and vote (classification) or average (regression). Best for small data sets.", "**Memory-based:** ไม่มีการ train เวลาทำนายให้หา k แถวที่ใกล้ที่สุดแล้วโหวต (classification) หรือเฉลี่ย (regression) เหมาะกับข้อมูลขนาดเล็ก"),
        L("Distance: **Euclidean** (√Σ(a−b)²), **Manhattan** (Σ|a−b|), **Minkowski** (q = 1 Manhattan, q = 2 Euclidean), **Hamming** (count of differing positions).", "ระยะทาง: **Euclidean** (√Σ(a−b)²), **Manhattan** (Σ|a−b|), **Minkowski** (q = 1 คือ Manhattan, q = 2 คือ Euclidean), **Hamming** (นับตำแหน่งที่ต่างกัน)"),
        L("Cautions: numeric inputs only, no missing values, and inputs **must be scaled** (otherwise income in thousands drowns out age). Small k overfits, large k underfits; tune k and `weights` (uniform/distance).", "ข้อควรระวัง: ใช้กับ input ตัวเลขเท่านั้น ห้ามมีค่าหาย และ **ต้อง scale** input (ไม่งั้นรายได้หลักพันกลบอายุหมด) k เล็กเกิน overfit, k ใหญ่เกิน underfit ต้องปรับ k และ `weights` (uniform/distance)"),
      ]},
      { h: L("Fair evaluation", "การประเมินอย่างยุติธรรม") },
      { code: `training data   = the textbook   fit the model
validation data = the exercises  tune hyperparameters, choose a model
test data       = the final exam use ONCE, at the end, for the honest score

k-fold cross-validation (e.g. k = 5): split training data into 5 folds,
train on 4 and validate on 1, rotate 5 times, average the scores.
Uses all the data for both roles, and gives a more stable estimate.

GridSearchCV(model, {"n_neighbors": range(1, 11), "weights": ["uniform", "distance"]}, cv=5)

Imbalanced classes: class_weight="balanced" uses w_c = n_samples / (n_classes · n_c)
  1000 rows, 100 positive / 900 negative → w_pos = 1000/(2·100) = 5.0, w_neg = 0.556`, lang: "text" },
      { p: L(
        "**Multiclass:** many models handle several classes natively (multinomial logistic regression, trees); others are wrapped one-vs-rest. **Multi-label** (several labels per row) uses `MultiOutputClassifier`. Regression is scored with SSE, average squared error, RMSE, MAE and R²; classification with accuracy, precision, recall, F1, ROC/AUC, lift and gain charts.",
        "**Multiclass:** หลาย model รองรับหลาย class ในตัว (multinomial logistic regression, tree) บาง model ต้องห่อแบบ one-vs-rest ส่วน **multi-label** (หลาย label ต่อแถว) ใช้ `MultiOutputClassifier` regression วัดด้วย SSE, average squared error, RMSE, MAE และ R² ส่วน classification วัดด้วย accuracy, precision, recall, F1, ROC/AUC, lift และ gain chart",
      )},
      { summary: [
        L("L1 (Lasso) zeroes weights, L2 (Ridge) shrinks them; scale inputs first.", "L1 (Lasso) ทำ weight เป็นศูนย์, L2 (Ridge) หด weight; ต้อง scale ก่อน"),
        L("NN: forward → loss → backprop → gradient descent; batch, iteration, epoch.", "NN: forward → loss → backprop → gradient descent; batch, iteration, epoch"),
        L("kNN: no training, needs scaled numeric inputs; tune k.", "kNN: ไม่ต้อง train ต้องใช้ input ตัวเลขที่ scale แล้ว และต้องปรับ k"),
        L("Train / validate / test; k-fold CV; class_weight for imbalance.", "train / validate / test, k-fold CV, class_weight สำหรับข้อมูลไม่สมดุล"),
      ]},
    ],
  },
  {
    section: DS,
    title: L("Unsupervised learning and special tasks", "Unsupervised learning และงานเฉพาะทาง"),
    blocks: [
      { p: L(
        "Supervised learning has a target to predict. **Unsupervised learning** has none: it describes structure in the data, such as groups of similar customers or items bought together. **Reinforcement learning** is a third kind: an agent learns actions that maximise a reward (AlphaGo Zero; a car-sharing relocation system that forecasts demand and moves cars).",
        "supervised learning มี target ให้ทำนาย ส่วน **unsupervised learning** ไม่มี มันอธิบายโครงสร้างในข้อมูล เช่น กลุ่มลูกค้าที่คล้ายกัน หรือสินค้าที่ถูกซื้อด้วยกัน **reinforcement learning** เป็นแบบที่สาม: agent เรียนรู้การกระทำที่ได้ reward สูงสุด (AlphaGo Zero, ระบบย้ายรถของ car sharing ที่พยากรณ์ความต้องการแล้วย้ายรถ)",
      )},
      { h: L("k-means clustering", "k-means clustering") },
      { code: `0. choose k
1. pick k initial centres at random
2. assign every point to its closest centre
3. move each centre to the mean of its points
4. reassign points that are now closer to another centre
5. repeat 3–4 until nothing changes (converges) or max iterations

Cautions: numeric inputs only, scale them, k must be chosen, results depend on
the random start (set random_state), and clusters come out roughly round.

Choosing k
  elbow method   plot within-cluster SSE against k; pick the bend
  silhouette     s = (b − a) / max(a, b) per point, averaged
                 a = mean distance to own cluster, b = to the nearest other cluster
                 near 1 = well separated, near 0 = on a border, < 0 = wrong cluster`, lang: "text" },
      { h: L("DBSCAN", "DBSCAN") },
      { list: [
        L("Density-based: groups points that are packed closely together and grows clusters in any direction. **No k needed**, clusters can be any shape, and isolated points are labelled **noise** (outliers).", "อิงความหนาแน่น: รวมจุดที่อยู่ชิดกันและขยาย cluster ได้ทุกทิศทาง **ไม่ต้องกำหนด k** cluster มีรูปร่างอะไรก็ได้ และจุดที่อยู่โดดเดี่ยวถูกติดป้ายเป็น **noise** (outlier)"),
        L("Two parameters: **eps** (neighbourhood radius) and **minPoints**. A point with at least minPoints neighbours within eps is a core point; its neighbours join its cluster, and the search continues from them.", "พารามิเตอร์สองตัว: **eps** (รัศมีเพื่อนบ้าน) และ **minPoints** จุดที่มีเพื่อนบ้านอย่างน้อย minPoints ภายใน eps คือ core point เพื่อนบ้านของมันเข้าร่วม cluster และค้นหาต่อจากเพื่อนบ้านเหล่านั้น"),
        L("Too small eps → everything is noise; too large → one giant cluster. Standardise the inputs. Good for geographic clusters and outlier detection.", "eps เล็กเกิน → ทุกจุดเป็น noise ใหญ่เกิน → cluster ยักษ์อันเดียว ต้อง standardise input เหมาะกับการจัดกลุ่มตามพื้นที่และการหา outlier"),
      ]},
      { h: L("Market basket analysis", "Market basket analysis") },
      { code: `Transactions: {bread, milk} {bread, butter} {bread, milk, butter} {milk} {bread, milk}

support(A→B)    = P(A and B)            share of baskets containing both
confidence(A→B) = P(B | A) = support(A,B) / support(A)
lift(A→B)       = confidence / support(B)   >1 positive, 1 independent, <1 negative

bread → milk:   support 3/5 = 0.6, confidence 3/4 = 0.75, lift 0.75/0.8 = 0.94
butter → bread: support 2/5 = 0.4, confidence 2/2 = 1.00, lift 1.00/0.8 = 1.25

Watch the basket definition (per bill, customer or day) and the item level
(SKU vs product category); both change the rules you find.`, lang: "text" },
      { h: L("Special tasks", "งานเฉพาะทาง") },
      { list: [
        L("**Recommendation systems:** suggest items from purchase history, ratings, searches and views.", "**ระบบแนะนำ:** แนะนำสินค้าจากประวัติการซื้อ การให้คะแนน การค้นหา และการดู"),
        L("**Time-series forecasting:** ARIMA, exponential smoothing, neural networks; revenue, rainfall, customer trends.", "**การพยากรณ์อนุกรมเวลา:** ARIMA, exponential smoothing, neural network ใช้กับรายได้ ปริมาณฝน แนวโน้มลูกค้า"),
        L("**Text mining:** convert unstructured text into structured data (e.g. word counts per document), then sentiment analysis or trend detection.", "**Text mining:** แปลงข้อความที่ไม่มีโครงสร้างเป็นข้อมูลมีโครงสร้าง (เช่น จำนวนคำต่อเอกสาร) แล้วทำ sentiment analysis หรือหาแนวโน้ม"),
        L("**Social network analysis:** centrality and community detection to find influencers and groups (see the Data Analyst section).", "**Social network analysis:** centrality และ community detection เพื่อหา influencer และกลุ่ม (ดูในส่วน Data Analyst)"),
      ]},
      { summary: [
        L("k-means: assign to nearest centre, move centres to means, repeat; pick k with elbow or silhouette.", "k-means: จัดเข้าศูนย์ที่ใกล้สุด ย้ายศูนย์ไปค่าเฉลี่ย ทำซ้ำ เลือก k ด้วย elbow หรือ silhouette"),
        L("DBSCAN: eps + minPoints, any shape, labels noise, no k.", "DBSCAN: eps + minPoints, รูปร่างอะไรก็ได้, ติดป้าย noise, ไม่ต้องมี k"),
        L("Association rules: support, confidence, lift (>1 = positive association).", "association rule: support, confidence, lift (>1 = สัมพันธ์ทางบวก)"),
        L("Supervised = predictive, unsupervised = descriptive, RL = optimisation.", "supervised = ทำนาย, unsupervised = อธิบาย, RL = หาค่าที่ดีที่สุด"),
      ]},
    ],
  },
];
