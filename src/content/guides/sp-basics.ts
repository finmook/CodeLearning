import { L, type Lesson } from "../types";

export const SP1 = L("Statistics basics: data, samples, variables", "พื้นฐานสถิติ: ข้อมูล ตัวอย่าง ตัวแปร");

/** Section 1 of Statistics for Physical Science: intro, sampling, variables, scales. */
export const spBasicsLessons: Lesson[] = [
  {
    section: SP1,
    title: L("What statistics is and where data comes from", "สถิติคืออะไร และข้อมูลมาจากไหน"),
    blocks: [
      { p: L(
        "The word **statistics** has two meanings. In everyday use it means **numbers that summarise something**, such as 'the average rainfall this year' or 'the accident count last month'. As a **science**, it is the method of **collecting, presenting, analysing and interpreting data** so you can make decisions under uncertainty. This course is about the second meaning.",
        "คำว่า **สถิติ** มีสองความหมาย ความหมายแรกคือ **ตัวเลขที่สรุปเรื่องใดเรื่องหนึ่ง** เช่น 'ปริมาณฝนเฉลี่ยปีนี้' หรือ 'จำนวนอุบัติเหตุเดือนที่แล้ว' ความหมายที่สองคือ **ศาสตร์** ของการ **เก็บรวบรวม นำเสนอ วิเคราะห์ และตีความข้อมูล** เพื่อช่วยตัดสินใจเมื่อมีความไม่แน่นอน วิชานี้เรียนความหมายที่สอง",
      )},
      { h: L("Primary vs secondary data", "ข้อมูลปฐมภูมิ กับ ทุติยภูมิ") },
      { list: [
        L("**Primary data:** you collect it yourself for your own question. It comes either from **observation** (you watch and record without changing anything, e.g. a questionnaire) or from an **experiment** (you control a factor and measure the effect, e.g. different fertiliser doses).", "**ข้อมูลปฐมภูมิ (primary):** เก็บเองเพื่อตอบคำถามของเรา ได้จาก **การสังเกต** (ดูและจดโดยไม่เปลี่ยนอะไร เช่น แบบสอบถาม) หรือ **การทดลอง** (ควบคุมปัจจัยแล้ววัดผล เช่น ใส่ปุ๋ยต่างปริมาณ)"),
        L("**Secondary data:** someone else collected it, and you reuse it, e.g. government statistics or published reports. It is cheap and fast, but you must check how it was collected.", "**ข้อมูลทุติยภูมิ (secondary):** คนอื่นเก็บไว้แล้วเรานำมาใช้ เช่น สถิติของหน่วยงานรัฐ รายงานที่ตีพิมพ์ ถูกและเร็ว แต่ต้องตรวจว่าเขาเก็บมาอย่างไร"),
      ]},
      { h: L("Five ways to collect data", "วิธีเก็บรวบรวมข้อมูล 5 วิธี") },
      { code: `1. Reporting system    units send numbers in regularly (e.g. hospitals report cases)
2. Registration        records kept by law (births, deaths, vehicle registrations)
3. Census              collect from EVERY member of the population
4. Sample survey       collect from a SAMPLE only, then generalise
5. Experimental design control conditions and measure the response`, lang: "text" },
      { tip: L(
        "Census = everyone (accurate but slow and expensive). Sample survey = only part of the population (cheaper and faster, but you need statistics to generalise from the part to the whole).",
        "สำมะโน (census) = เก็บทุกหน่วย (แม่นแต่ช้าและแพง) สำรวจด้วยตัวอย่าง (sample survey) = เก็บแค่บางส่วน (ถูกและเร็วกว่า แต่ต้องใช้สถิติขยายผลจากส่วนไปทั้งหมด)",
      )},
      { h: L("Descriptive vs inferential statistics", "สถิติเชิงพรรณนา กับ สถิติเชิงอนุมาน") },
      { list: [
        L("**Descriptive statistics** describes **only the data you have**: mean, median, percentages, tables and charts. It makes no claim beyond those numbers.", "**สถิติเชิงพรรณนา (descriptive)** อธิบาย **เฉพาะข้อมูลที่มีอยู่** เช่น ค่าเฉลี่ย มัธยฐาน ร้อยละ ตาราง กราฟ ไม่สรุปเกินข้อมูลชุดนั้น"),
        L("**Inferential statistics** uses a **sample to draw conclusions about the population**: confidence intervals and hypothesis tests. It always carries some risk of error, and statistics tells you how big that risk is.", "**สถิติเชิงอนุมาน (inferential)** ใช้ **ตัวอย่างไปสรุปถึงประชากร** เช่น ช่วงความเชื่อมั่น และการทดสอบสมมติฐาน มีความเสี่ยงที่จะผิดเสมอ และสถิติบอกได้ว่าเสี่ยงเท่าไร"),
      ]},
      { code: `Descriptive : "The 142 people we asked spent a median of 200 baht per meal."
Inferential : "We are 95% confident the average meal cost of ALL Bangkok
               diners is between 190 and 232 baht."`, lang: "text" },
      { h: L("Presenting data", "การนำเสนอข้อมูล") },
      { list: [
        L("**In text:** a sentence with the key numbers.", "**แบบบทความ:** เขียนเป็นประโยคที่มีตัวเลขสำคัญ"),
        L("**Tables:** a one-way table (one variable) or a cross-tab (two variables against each other).", "**ตาราง:** ตารางทางเดียว (ตัวแปรเดียว) หรือตารางไขว้ cross-tab (สองตัวแปร)"),
        L("**Graphs, charts, diagrams and infographics:** bar, pie, line, histogram, box plot.", "**กราฟ แผนภูมิ แผนภาพ และ infographic:** แท่ง วงกลม เส้น histogram box plot"),
      ]},
      { h: L("Data quality checklist", "การตรวจคุณภาพข้อมูล") },
      { code: `Consistency   the same fact gives the same value everywhere
Accuracy      values are correct
Completeness  nothing important is missing
Auditability  you can trace where each value came from
Validity      values follow the rules (e.g. age is not −5)
Uniqueness    no duplicate records
Timeliness    data is up to date enough for the decision`, lang: "text" },
      { summary: [
        L("Statistics as a science = collect, present, analyse, interpret data.", "สถิติในฐานะศาสตร์ = เก็บ นำเสนอ วิเคราะห์ ตีความข้อมูล"),
        L("Primary data you collect (observation or experiment); secondary data someone else collected.", "ข้อมูลปฐมภูมิเก็บเอง (สังเกตหรือทดลอง) ทุติยภูมิคนอื่นเก็บ"),
        L("Descriptive describes the data you have; inferential generalises from a sample to the population.", "พรรณนาอธิบายข้อมูลที่มี อนุมานสรุปจากตัวอย่างไปถึงประชากร"),
      ]},
    ],
  },
  {
    section: SP1,
    title: L("Population, sample and sampling methods", "ประชากร ตัวอย่าง และวิธีสุ่มตัวอย่าง"),
    blocks: [
      { p: L(
        "The **population** is every unit you want to know about. The **sample** is the part you actually measure. Statistics exists because we usually can't measure everyone.",
        "**ประชากร (population)** คือทุกหน่วยที่เราอยากรู้ **ตัวอย่าง (sample)** คือส่วนที่เราวัดจริง สถิติมีไว้เพราะส่วนใหญ่เราวัดทุกคนไม่ได้",
      )},
      { code: `Population size  N   (capital N)
Sample size      n   (small n)

Finite population    you can count it: N = 3,500 students in a faculty
Infinite population  too many or never-ending: all bulbs a factory will ever make`, lang: "text" },
      { warn: L(
        "Thai wording used in this course: say **ขนาดตัวอย่าง** for n, not 'จำนวนตัวอย่าง' or 'กลุ่มตัวอย่าง'.",
        "คำที่วิชานี้ใช้: n เรียกว่า **ขนาดตัวอย่าง** ไม่ใช่ 'จำนวนตัวอย่าง' หรือ 'กลุ่มตัวอย่าง'",
      )},
      { h: L("What makes a good sample", "ตัวอย่างที่ดีต้องเป็นอย่างไร") },
      { list: [
        L("**Random:** every unit has a known chance of being picked, so there is no hidden bias.", "**สุ่ม:** ทุกหน่วยมีโอกาสถูกเลือกที่รู้ค่า จึงไม่มีอคติแอบแฝง"),
        L("**Big enough:** a larger n gives a smaller sampling error.", "**ขนาดพอ:** n ใหญ่ขึ้น ความคลาดเคลื่อนจากการสุ่มก็น้อยลง"),
        L("**Spread evenly:** it represents all the parts of the population.", "**กระจายทั่วถึง:** เป็นตัวแทนทุกส่วนของประชากร"),
      ]},
      { h: L("Sampling methods", "วิธีสุ่มตัวอย่าง") },
      { list: [
        L("**Simple random sampling:** draw names from the full list, like a lottery. You need a complete list (a sampling frame), and it works best when the members are fairly similar.", "**สุ่มอย่างง่าย (simple random):** จับฉลากจากรายชื่อทั้งหมด ต้องมีรายชื่อครบ (sampling frame) และเหมาะเมื่อสมาชิกค่อนข้างคล้ายกัน"),
        L("**Stratified sampling:** split the population into **subgroups (strata)** that differ, such as year 1–4 students, then randomly sample within **every** subgroup. This guarantees that each group is represented.", "**สุ่มแบบชั้นภูมิ (stratified):** แบ่งประชากรเป็น **กลุ่มย่อย (strata)** ที่ต่างกัน เช่น นิสิตปี 1–4 แล้วสุ่มใน **ทุก** กลุ่ม รับประกันว่าทุกกลุ่มมีตัวแทน"),
        L("**Cluster sampling:** split the population into **areas (clusters)**, randomly pick a few areas, then collect from **everyone** in the chosen areas. It is cheap when units are spread geographically.", "**สุ่มแบบกลุ่ม (cluster):** แบ่งเป็น **พื้นที่ (cluster)** สุ่มเลือกบางพื้นที่ แล้วเก็บ **ทุกคน** ในพื้นที่ที่เลือก ประหยัดเมื่อหน่วยกระจายตามภูมิศาสตร์"),
        L("**Multi-stage sampling:** sampling in steps, e.g. provinces → districts → villages → households.", "**สุ่มหลายขั้นตอน (multi-stage):** สุ่มเป็นขั้น เช่น จังหวัด → อำเภอ → หมู่บ้าน → ครัวเรือน"),
        L("**Convenience sampling** (non-random): ask whoever is easy to reach. It is quick but biased, so you can't generalise from it with confidence.", "**สุ่มตามสะดวก (convenience)** (ไม่สุ่ม): ถามใครก็ได้ที่หาง่าย เร็วแต่มีอคติ ขยายผลไม่ได้อย่างมั่นใจ"),
      ]},
      { code: `Stratified vs cluster (a common exam trap)
  Stratified: groups DIFFER from each other → sample a few from EVERY group
  Cluster:    groups LOOK ALIKE (each is a mini-population)
              → pick a FEW groups and take EVERYONE inside them`, lang: "text" },
      { summary: [
        L("N = population size, n = sample size (ขนาดตัวอย่าง).", "N = ขนาดประชากร n = ขนาดตัวอย่าง"),
        L("Good sample = random, big enough, evenly spread.", "ตัวอย่างที่ดี = สุ่ม ขนาดพอ กระจายทั่วถึง"),
        L("Stratified samples within every subgroup; cluster takes everyone in a few chosen areas.", "stratified สุ่มในทุกกลุ่มย่อย cluster เลือกบางพื้นที่แล้วเก็บทุกคนในนั้น"),
      ]},
    ],
  },
  {
    section: SP1,
    title: L("Variables: roles, types and measurement scales", "ตัวแปร: บทบาท ชนิด และมาตรวัด"),
    blocks: [
      { p: L(
        "A **variable** is a characteristic that can take different values for different units: age, weight, sex, satisfaction. Before analysing anything, decide **what role** each variable plays and **what scale** it is measured on, because the scale decides which statistics are allowed.",
        "**ตัวแปร** คือคุณลักษณะที่มีค่าต่างกันได้ในแต่ละหน่วย เช่น อายุ น้ำหนัก เพศ ความพึงพอใจ ก่อนวิเคราะห์ต้องรู้ว่าแต่ละตัวแปรมี **บทบาท** อะไร และวัดด้วย **มาตรวัด** แบบไหน เพราะมาตรวัดเป็นตัวกำหนดว่าใช้สถิติตัวไหนได้",
      )},
      { h: L("Roles of variables", "บทบาทของตัวแปร") },
      { list: [
        L("**Independent variable (X):** the cause, or the thing you change. Example: exercise time.", "**ตัวแปรอิสระ (X):** สาเหตุหรือสิ่งที่เราเปลี่ยน เช่น เวลาออกกำลังกาย"),
        L("**Dependent variable (Y):** the effect you measure. Example: weight loss.", "**ตัวแปรตาม (Y):** ผลที่เราวัด เช่น น้ำหนักที่ลดลง"),
        L("**Control variable:** held constant so it can't disturb the result. Example: everyone eats the same diet.", "**ตัวแปรควบคุม:** ตรึงให้คงที่เพื่อไม่ให้รบกวนผล เช่น ให้ทุกคนกินอาหารเหมือนกัน"),
        L("**Intervening (mediating) variable:** sits **between** X and Y and carries the effect: X → M → Y. Example: wealth → **health care** → longevity.", "**ตัวแปรสอดแทรก (intervening):** อยู่ **ระหว่าง** X กับ Y และส่งผลต่อ: X → M → Y เช่น ความมั่งคั่ง → **การดูแลสุขภาพ** → อายุยืน"),
        L("**Confounding variable:** affects **both** X and Y, so X and Y look related even if X does not cause Y. Example: **age** affects both exercise time and weight loss.", "**ตัวแปรกวน (confounding):** ส่งผลต่อ **ทั้ง** X และ Y ทำให้ X กับ Y ดูเหมือนสัมพันธ์กัน ทั้งที่ X อาจไม่ได้เป็นเหตุของ Y เช่น **อายุ** มีผลทั้งต่อเวลาออกกำลังกายและน้ำหนักที่ลด"),
      ]},
      { code: `Intervening (a chain):          Confounding (a common cause):
  X ──► M ──► Y                     C
                                   ↙   ↘
  exercise → stress ↓ → weight ↓   X     Y
                                   reading hours   exam score
                                   (C = prior knowledge)`, lang: "text" },
      { tip: L(
        "Quick test: if the third variable is **caused by X** and then causes Y, it is intervening. If it **causes both X and Y**, it is confounding.",
        "วิธีจำ: ถ้าตัวแปรที่สาม **เกิดจาก X** แล้วไปมีผลต่อ Y คือตัวแปรสอดแทรก ถ้ามัน **เป็นเหตุของทั้ง X และ Y** คือตัวแปรกวน",
      )},
      { h: L("Types of data", "ชนิดของข้อมูล") },
      { list: [
        L("**Time series:** one unit measured over time (monthly sales for 2020–2025).", "**อนุกรมเวลา (time series):** หน่วยเดียววัดหลายช่วงเวลา (ยอดขายรายเดือน 2020–2025)"),
        L("**Cross-sectional:** many units measured at one point in time (a survey of 230 people this month).", "**ภาคตัดขวาง (cross-sectional):** หลายหน่วยวัด ณ เวลาเดียว (สำรวจ 230 คนเดือนนี้)"),
        L("**Qualitative (categorical):** labels such as sex or province.", "**เชิงคุณภาพ:** เป็นกลุ่ม/ป้ายชื่อ เช่น เพศ จังหวัด"),
        L("**Quantitative (numeric):** amounts such as weight or income.", "**เชิงปริมาณ:** เป็นจำนวน เช่น น้ำหนัก รายได้"),
      ]},
      { h: L("The four measurement scales", "มาตรวัด 4 ระดับ") },
      { code: `Scale      What you can do                 Example                        Zero
─────────  ──────────────────────────────  ─────────────────────────────  ─────────────
Nominal    name / count only (=, ≠)        sex, blood group, province     —
Ordinal    + put in order (<, >)           education level, 1–5 rating    —
Interval   + equal gaps (+, −)             temperature °C, IQ             NOT a true zero
Ratio      + ratios make sense (×, ÷)      weight, income, time           TRUE zero

Each level can do everything the level above it can do, plus one more thing.`, lang: "text" },
      { p: L(
        "**True zero** is the key difference between interval and ratio. 0 °C does not mean 'no temperature', so 20 °C is **not** 'twice as hot' as 10 °C. That is interval. But 0 kg really means 'no weight', so 20 kg **is** twice 10 kg. That is ratio.",
        "ความต่างสำคัญระหว่าง interval กับ ratio คือ **ศูนย์แท้** 0 °C ไม่ได้แปลว่า 'ไม่มีอุณหภูมิ' จึงพูดไม่ได้ว่า 20 °C 'ร้อนเป็นสองเท่า' ของ 10 °C ข้อมูลแบบนี้เป็น interval แต่ 0 กก. แปลว่า 'ไม่มีน้ำหนัก' จริง 20 กก. จึง **เป็น** สองเท่าของ 10 กก. ข้อมูลแบบนี้เป็น ratio",
      )},
      { summary: [
        L("Independent → dependent; intervening sits in the chain; confounding causes both.", "อิสระ → ตาม; สอดแทรกอยู่ในสายโซ่; ตัวกวนเป็นเหตุของทั้งสอง"),
        L("Nominal < ordinal < interval < ratio: each adds one ability.", "nominal < ordinal < interval < ratio แต่ละขั้นเพิ่มความสามารถหนึ่งอย่าง"),
        L("Interval has no true zero; ratio has one.", "interval ไม่มีศูนย์แท้ ratio มีศูนย์แท้"),
      ]},
    ],
  },
  {
    section: SP1,
    title: L("Math survival kit: reading statistics symbols", "ชุดเอาตัวรอดทางคณิต: อ่านสัญลักษณ์สถิติ"),
    blocks: [
      { p: L(
        "Most formulas in this course use about a dozen symbols. Learn them once here and every later formula becomes a sentence you can read aloud. Each formula in this track comes with a symbol legend, a 'say it in words' line and a worked example using numbers from the course slides.",
        "สูตรในวิชานี้ส่วนใหญ่ใช้สัญลักษณ์แค่สิบกว่าตัว เรียนให้เข้าใจที่นี่ครั้งเดียว แล้วสูตรต่อๆ ไปจะอ่านออกเสียงเป็นประโยคได้ ทุกสูตรใน track นี้มีคำอธิบายสัญลักษณ์ ประโยคแปลเป็นคำพูด และตัวอย่างที่ใช้ตัวเลขจากสไลด์",
      )},
      { h: L("Σ: 'add them all up'", "Σ: 'บวกทั้งหมด'") },
      { code: `Σ x        means x₁ + x₂ + … + xₙ

Data: 35, 78, 45, 45, 42
  Σ x  = 35 + 78 + 45 + 45 + 42 = 245
  Σ x² = 35² + 78² + 45² + 45² + 42² = 1225 + 6084 + 2025 + 2025 + 1764 = 13123
  (Σ x)² = 245² = 60025        ← NOT the same as Σ x²!

Rule: whatever is written right after Σ, do it to EACH value first, then add.`, lang: "text" },
      { h: L("Population vs sample letters", "ตัวอักษรของประชากร กับ ตัวอย่าง") },
      { code: `                       Population (parameter)   Sample (statistic)
Size                   N                        n
Mean                   μ  "mu"                  x̄  "x-bar"
Variance               σ² "sigma squared"       s²
Standard deviation     σ                        s
Proportion             P                        p̂  "p-hat"

Greek letter = population (usually unknown, the thing we want).
Roman letter = sample (we can compute it from the data we have).`, lang: "text" },
      { tip: L(
        "A **parameter** is a fixed number that describes the population, but we usually don't know it. A **statistic** is computed from the sample and changes from sample to sample. Inference means using the statistic to estimate the parameter.",
        "**พารามิเตอร์** คือค่าคงที่ที่บรรยายประชากร แต่ปกติเราไม่รู้ค่า **ค่าสถิติ** คำนวณจากตัวอย่างและเปลี่ยนไปตามตัวอย่างที่สุ่มได้ การอนุมานคือใช้ค่าสถิติไปประมาณพารามิเตอร์",
      )},
      { h: L("Other marks you'll see", "สัญลักษณ์อื่นที่จะเจอ") },
      { code: `|a|         absolute value: drop the minus sign   |−3| = 3
√           square root                            √16 = 4
n!          factorial: n·(n−1)·…·1                 4! = 24, 0! = 1
P(A)        probability of event A                 between 0 and 1
P(A | B)    probability of A GIVEN that B happened
α "alpha"   significance level, e.g. 0.05
z_{α}       the z value with area α to its RIGHT   z₀.₀₂₅ = 1.96
±           'plus or minus': gives two numbers     10 ± 2 → 8 and 12
x₍ᵢ₎        the i-th value after SORTING the data`, lang: "text" },
      { summary: [
        L("Σ = add up; do what follows Σ to each value first.", "Σ = บวกทั้งหมด ทำสิ่งที่ตามหลัง Σ กับทุกค่าก่อนแล้วค่อยบวก"),
        L("Greek letters (μ, σ, P) = population parameters; Roman letters (x̄, s, p̂) = sample statistics.", "อักษรกรีก (μ, σ, P) = พารามิเตอร์ประชากร อักษรโรมัน (x̄, s, p̂) = ค่าสถิติจากตัวอย่าง"),
        L("Σx² is not (Σx)².", "Σx² ไม่เท่ากับ (Σx)²"),
      ]},
    ],
  },
];
