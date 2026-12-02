import { L, type Lesson } from "../types";

export const QA = L("Quality, testing & operations", "คุณภาพ การทดสอบ และการดูแลระบบ");

/** Software Engineering (2110423): testing, SQA and metrics, SCM, maintenance, DevSecOps, Docker, ISO/IEC 29110. */

export const testingLesson: Lesson = {
  section: QA,
  title: L("Software testing techniques", "เทคนิคการทดสอบซอฟต์แวร์"),
  blocks: [
    { p: L(
      "Testing is a critical part of quality assurance: organisations spend **30–40% of project effort** on it, and safety-critical or human-related software can spend **3–5 times** as much as all other activities combined. (Pressman; Jorgensen, *Software Testing: A Craftsman's Approach*.)",
      "การทดสอบเป็นส่วนสำคัญของ quality assurance: องค์กรใช้ **30–40% ของ effort ทั้งโครงการ** กับมัน และ software ที่เกี่ยวกับชีวิตคนหรือ safety-critical อาจใช้ **3–5 เท่า** ของกิจกรรมอื่นรวมกัน (Pressman; Jorgensen, *Software Testing: A Craftsman's Approach*)",
    )},
    { list: [
      L("**Myers (1979):** 'Testing is the process of executing a program with the intent of finding errors.' A good test case has a high probability of finding an as-yet undiscovered error; a successful test finds one.", "**Myers (1979):** 'การทดสอบคือการรันโปรแกรมโดยมีเจตนาหาข้อผิดพลาด' test case ที่ดีมีโอกาสสูงที่จะเจอข้อผิดพลาดที่ยังไม่มีใครเจอ และ test ที่สำเร็จคือ test ที่เจอมัน"),
      L("**Hetzel:** exercising or evaluating a system, manually or automatically, to verify it meets specified requirements or to find differences between expected and actual results.", "**Hetzel:** การรันหรือประเมินระบบ ด้วยมือหรืออัตโนมัติ เพื่อยืนยันว่าตรงตาม requirement หรือเพื่อหาความต่างระหว่างผลที่คาดกับผลจริง"),
      L("**Error (mistake)** = a developer's mistake or misconception; **fault / defect / bug** = its manifestation in the software or documents. Testing **can show that errors are present, not that they're absent**.", "**Error (mistake)** = ความผิดพลาดหรือความเข้าใจผิดของ developer; **fault / defect / bug** = สิ่งที่ปรากฏใน software หรือเอกสาร การทดสอบ **แสดงได้ว่ามีข้อผิดพลาด แต่แสดงไม่ได้ว่าไม่มี**"),
    ]},
    { p: L(
      "**Principles:** tests trace to customer requirements; plan them long before testing starts; begin 'in the small' and progress to 'in the large'; **exhaustive testing is impossible**; the most effective testing is by an **independent third party**. A developer understands the system but tests 'gently', driven by delivery; an independent tester must learn the system but tries to break it, driven by quality.",
      "**หลักการ:** test ต้องสืบกลับไปถึง requirement ของลูกค้า, วางแผนไว้ก่อนเริ่มทดสอบนานๆ, เริ่มจาก 'เล็ก' แล้วขยายไป 'ใหญ่', **ทดสอบทุกกรณีเป็นไปไม่ได้**, การทดสอบที่ได้ผลที่สุดทำโดย **บุคคลที่สามที่เป็นอิสระ** developer เข้าใจระบบแต่ทดสอบ 'เบามือ' เพราะอยากส่งงาน ส่วน tester อิสระต้องเรียนรู้ระบบแต่พยายามทำให้มันพัง เพราะมุ่งที่คุณภาพ",
    )},
    { h: L("White-box testing", "White-box testing") },
    { p: L(
      "Also called **glass-box or structural** testing: test cases come from the code's control structure, so that every statement, every decision (true and false), every independent path and every loop is exercised, and internal data structures are checked. Draw a **control flow graph**: nodes = statements, edges = flow of control, regions = areas bounded by edges and nodes.",
      "เรียกอีกชื่อว่า **glass-box หรือ structural** testing: test case มาจากโครงสร้างการควบคุมของโค้ด เพื่อให้ทุก statement ทุกการตัดสินใจ (จริงและเท็จ) ทุก independent path และทุก loop ถูกรัน และตรวจโครงสร้างข้อมูลภายใน วาด **control flow graph**: node = statement, edge = ทิศทางการทำงาน, region = พื้นที่ที่ล้อมด้วย edge และ node",
    )},
    { code: `coverage (weakest → strongest)
statement  every statement runs at least once
branch     every branch (each decision true AND false) runs at least once
path       every possible path from entry to exit

function abs(x) {         x = -1        → statements 1,2,3: 100% statement coverage
1  if (x < 0) {                           but the false branch of line 1 never runs
2    x = 0 - x;           x = -1, x = 5 → 100% branch coverage
   }
3  return x;
}`, lang: "js" },
    { h: L("Basis path testing (McCabe, 1976)", "Basis path testing (McCabe, 1976)") },
    { code: `cyclomatic complexity C = V(G)
   = #edges − #nodes + 2
   = #regions + 1                  (= #predicate nodes + 1)
C = the number of independent paths = a lower bound on the tests needed for
    branch coverage; an independent path adds at least one edge not yet traversed

lecture graph: 10 edges, 9 nodes → C = 10 − 9 + 2 = 3   (or 2 regions + 1 = 3)
  path 1: 1-2-4-5-6-8-9
  path 2: 1-2-4-5-7-8-9
  path 3: 1-2-3-5-7-8-9`, lang: "text" },
    { p: L(
      "**Random testing** uses tools to generate large volumes of inputs (guided by parameters); it doesn't guarantee any coverage criterion. Loops (simple, missing init/condition/body forms) are their own source of bugs: test zero, one, typical and maximum iterations.",
      "**Random testing** ใช้เครื่องมือสร้าง input จำนวนมาก (กำหนดทิศด้วย parameter) แต่ไม่รับประกันเกณฑ์ coverage ใดๆ loop (ทั้งแบบปกติ และแบบที่ไม่มีส่วน init/condition/body) เป็นแหล่งบั๊กเฉพาะตัว: ทดสอบศูนย์รอบ หนึ่งรอบ รอบปกติ และรอบสูงสุด",
    )},
    { h: L("Black-box testing", "Black-box testing") },
    { p: L(
      "**Functional (specification-based)** testing views the program as a mapping **Output = F(Input)** from its input domain to its output range, and tests the functional requirements. It's **complementary** to white-box testing, not an alternative: it finds incorrect or missing functions. Techniques: equivalence partitioning, boundary value analysis, decision tables.",
      "การทดสอบ **เชิงฟังก์ชัน (ตาม specification)** มองโปรแกรมเป็นการแปลง **Output = F(Input)** จาก input domain ไป output range และทดสอบ functional requirement มัน **เสริม** white-box testing ไม่ได้มาแทน: มันเจอฟังก์ชันที่ผิดหรือขาดหาย เทคนิค: equivalence partitioning, boundary value analysis, decision table",
    )},
    { code: `Equivalence class partitioning: split each input domain into disjoint classes where one
test stands for the whole class (valid AND invalid classes)

Online ticket booking: age 18–60 inclusive; 1–5 tickets per transaction
  A1  18 ≤ age ≤ 60 (valid)   A2  age < 18 (invalid)   A3  age > 60 (invalid)
  T1  1 ≤ tickets ≤ 5 (valid) T2  tickets < 1 (invalid) T3  tickets > 5 (invalid)

  TC   age  tickets  classes   expected
  TC1  25   3        A1, T1    booking successful
  TC2  16   2        A2, T1    error: age must be between 18 and 60
  TC3  65   4        A3, T1    error: age must be between 18 and 60
  TC4  30   0        A1, T2    error: tickets must be between 1 and 5
  TC5  22   6        A1, T3    error: tickets must be between 1 and 5
  TC6  15   0        A2, T2    both errors

Boundary value analysis: errors cluster at the edges → min−, min, min+, nom, max−, max, max+
  0 ≤ x ≤ 200   →  −1, 0, 1, 100, 199, 200, 201
  age 18–60     →  17, 18, 19, 39, 59, 60, 61`, lang: "text" },
    { p: L(
      "A **decision table** handles combinations of conditions. Four parts: **condition stubs** (input conditions), **condition entries** (T/F, or equivalence classes; '–' = don't care), **action stubs** (processing) and **action entries** (expected outputs). Each column is a **rule** = one test case; mark rules that are logically impossible. **Limited entry** tables use binary conditions; **extended entry** tables allow several values.",
      "**Decision table** ใช้กับการผสมเงื่อนไข มีสี่ส่วน: **condition stub** (เงื่อนไขของ input), **condition entry** (T/F หรือ equivalence class; '–' = ไม่สนใจ), **action stub** (การประมวลผล) และ **action entry** (ผลที่คาด) แต่ละคอลัมน์คือ **rule** = test case หนึ่ง ให้ระบุ rule ที่เป็นไปไม่ได้ทางตรรกะด้วย ตาราง **limited entry** ใช้เงื่อนไขแบบ binary ส่วน **extended entry** มีได้หลายค่า",
    )},
    { code: `Lecture example: MEA residential electricity bill (rule = column)
                          R1 R2 R3 R4 R5 R6 R7 R8
c1 account type 1.1       T  T  T  T  F  F  F  F    (≤ 5 A meter and ≤ 150 units/month)
c2 account type 1.2       F  F  F  F  T  T  T  T
c3 kWh ≤ 35               T  F  F  F  T  F  F  F
c4 35 < kWh ≤ 150         F  T  F  F  F  T  F  F
c5 150 < kWh ≤ 400        F  F  T  F  F  F  T  F
c6 kWh > 400              F  F  F  T  F  F  F  T
a1 service charge 8.19    X  X  X  X
a2 service charge 38.22               X  X  X  X
a3 total = charge + 85.21                          (first 35 units)            R1, R5
a4 … + (kWh − 35) × 1.1236                                                    R2, R6
a5 … + 115 × 1.1236 + (kWh − 150) × 2.1329                                    R3, R7
a6 … + higher block rate above 400                                            R4, R8`, lang: "text" },
    { h: L("Testing levels and strategy", "ระดับการทดสอบและกลยุทธ์") },
    { p: L(
      "Testing starts at the module level and works **outward** (unit → integration → system → acceptance), with different techniques at different times. Testing and **debugging** are different activities. **Verification**: 'Are we building the product right?' **Validation**: 'Are we building the right product?' (Boehm).",
      "การทดสอบเริ่มที่ระดับ module แล้วขยาย **ออกไป** (unit → integration → system → acceptance) ใช้เทคนิคต่างกันในแต่ละช่วง การทดสอบกับ **debugging** เป็นคนละกิจกรรม **Verification**: 'เราสร้างผลิตภัณฑ์ถูกวิธีไหม?' **Validation**: 'เราสร้างผลิตภัณฑ์ที่ถูกต้องไหม?' (Boehm)",
    )},
    { list: [
      L("**Unit testing:** test a module's interface, local data structures, boundary conditions, basis paths and error-handling paths. A **driver** calls the module under test; **stubs** stand in for modules it calls (a stub may just print a trace, display parameters, return a value from a table, or search a table).", "**Unit testing:** ทดสอบ interface, โครงสร้างข้อมูลภายใน, ค่าขอบ, basis path และ path ที่จัดการ error ของ module **driver** เรียก module ที่ทดสอบ ส่วน **stub** แทน module ที่มันเรียก (stub อาจแค่พิมพ์ trace, แสดง parameter, คืนค่าจากตาราง หรือค้นตาราง)"),
      L("**Integration testing:** **top-down** (test main first with stubs, replace stubs one by one, breadth-first A B C D E… or depth-first A B E H C F…; re-run old tests each time), **bottom-up** (combine low-level modules into clusters/builds, test each with a driver, then replace drivers with higher modules), or non-incremental **big bang** (everything at once: faults are hard to locate). All modules should be unit-tested first; keep records.", "**Integration testing:** **top-down** (ทดสอบ main ก่อนด้วย stub แล้วแทน stub ทีละตัว แบบ breadth-first A B C D E… หรือ depth-first A B E H C F… และรัน test เก่าซ้ำทุกครั้ง), **bottom-up** (รวม module ระดับล่างเป็น cluster/build ทดสอบด้วย driver แล้วแทน driver ด้วย module ระดับบน) หรือแบบไม่เพิ่มทีละส่วน **big bang** (รวมทีเดียว หา fault ยาก) ทุก module ควรผ่าน unit test ก่อน และเก็บบันทึก"),
      L("**System testing:** after integration; requirement-based functional tests (all functions available, valid input accepted, invalid rejected without failure, interfaces to other systems), **performance** (response time, memory, file sizes), **stress/volume** (push the system to its limits and beyond), **security**, **recovery** (switchover without losing transactions), and quality attributes. Track coverage with a **requirements validation matrix** (requirements × test cases, pass/fail) and a **traceability matrix** (requirements × modules).", "**System testing:** หลัง integration; ทดสอบตาม requirement (มีทุกฟังก์ชัน, รับ input ถูก, ปฏิเสธ input ผิดโดยระบบไม่ล่ม, interface กับระบบอื่น), **performance** (response time, memory, ขนาดไฟล์), **stress/volume** (ดันระบบถึงขีดจำกัดและเกิน), **security**, **recovery** (สลับระบบโดยไม่เสีย transaction) และ quality attribute ติดตาม coverage ด้วย **requirements validation matrix** (requirement × test case, ผ่าน/ไม่ผ่าน) และ **traceability matrix** (requirement × module)"),
      L("**Acceptance testing:** gives the client confidence the software is ready; starts after system testing; a subset of system tests based on functional and performance requirements, using a typical day's/month's transactions, on operational hardware and software with all interfaced systems running, over a full cycle. Complete when the client is satisfied. For mass-market software: **alpha test** (at the developer's site, developers watch users) and **beta test** (at customer sites, users report problems).", "**Acceptance testing:** ทำให้ลูกค้ามั่นใจว่าพร้อมใช้ เริ่มหลัง system test ใช้ test บางส่วนจาก system test ตาม functional และ performance requirement ใช้ transaction ของวัน/เดือนปกติ บน hardware และ software จริงที่มีระบบเชื่อมต่อครบ และรันครบรอบ เสร็จเมื่อลูกค้าพอใจ สำหรับ software ที่ขายทั่วไป: **alpha test** (ที่ไซต์ของผู้พัฒนา developer ดูผู้ใช้) และ **beta test** (ที่ไซต์ลูกค้า ผู้ใช้รายงานปัญหาเอง)"),
      L("**Regression testing:** re-run old test cases after a change to make sure nothing broke; automation is essential.", "**Regression testing:** รัน test เดิมซ้ำหลังเปลี่ยนโค้ดเพื่อให้แน่ใจว่าไม่มีอะไรพัง ต้องทำแบบอัตโนมัติ"),
      L("**Debugging** (fault localisation) is the programmer's job: locate the fault, correct it, retest.", "**Debugging** (หาตำแหน่ง fault) เป็นหน้าที่ของโปรแกรมเมอร์: หาตำแหน่ง แก้ไข แล้วทดสอบใหม่"),
    ]},
    { code: `bug consequences (Beizer), mild → worst
mild · moderate · annoying · disturbing · serious · very serious · extreme ·
intolerable · catastrophic · infectious (corrupts other systems or costs lives)`, lang: "text" },
    { summary: [
      L("Testing finds errors; it can't prove their absence. Error → fault/defect/bug.", "การทดสอบหาข้อผิดพลาด แต่พิสูจน์ไม่ได้ว่าไม่มี. error → fault/defect/bug"),
      L("White-box: statement < branch < path coverage; cyclomatic complexity = E − N + 2 = regions + 1.", "white-box: statement < branch < path coverage; cyclomatic complexity = E − N + 2 = region + 1"),
      L("Black-box: equivalence classes (valid + invalid), boundary values (min−…max+), decision tables.", "black-box: equivalence class (valid + invalid), boundary value (min−…max+), decision table"),
      L("Unit (driver + stubs) → integration (top-down, bottom-up, big bang) → system → acceptance (alpha, beta); regression after changes.", "unit (driver + stub) → integration (top-down, bottom-up, big bang) → system → acceptance (alpha, beta); regression หลังเปลี่ยน"),
      L("Verification = building it right; validation = building the right thing.", "verification = สร้างถูกวิธี, validation = สร้างของที่ถูกต้อง"),
    ]},
  ],
};

export const sqaLesson: Lesson = {
  section: QA,
  title: L("Software quality assurance, reviews and metrics", "Software quality assurance, review และ metric"),
  blocks: [
    { p: L(
      "**SQA** includes a quality-management approach, effective methods and tools, formal technical reviews, a multi-tier testing strategy, control of documents and changes, procedures to ensure compliance with standards, and measurement and reporting. (Pressman.) The lecture's line: QA is 'locking the barn before the cow is lost'.",
      "**SQA** ประกอบด้วยแนวทางบริหารคุณภาพ วิธีและเครื่องมือที่ได้ผล formal technical review กลยุทธ์ทดสอบหลายระดับ การควบคุมเอกสารและการเปลี่ยนแปลง ขั้นตอนที่ทำให้ทำตามมาตรฐาน และการวัดและรายงานผล (Pressman) ประโยคในสไลด์: QA คือ 'ล้อมคอกก่อนวัวหาย'",
    )},
    { list: [
      L("**Quality of design:** the characteristics designers specify (grade of materials, tolerances, performance). **Quality of conformance:** how closely the implementation follows the design.", "**Quality of design:** คุณลักษณะที่ผู้ออกแบบกำหนด (เกรดวัสดุ, ค่าความคลาดเคลื่อน, ประสิทธิภาพ) **Quality of conformance:** การ implement ทำตาม design ได้ใกล้แค่ไหน"),
      L("**QA vs QC:** QA **prevents** defects by focusing on the **process** (proactive). QC **finds and corrects** defects in the finished **product** through inspections, reviews and tests, with feedback to the process (reactive).", "**QA กับ QC:** QA **ป้องกัน** defect โดยเน้นที่ **กระบวนการ** (เชิงรุก) ส่วน QC **หาและแก้** defect ใน **ผลิตภัณฑ์** ที่เสร็จแล้วผ่านการตรวจ review และทดสอบ แล้วส่ง feedback กลับไปที่กระบวนการ (เชิงรับ)"),
      L("**Cost of quality:** **prevention** (quality planning, test equipment, training), **appraisal** (inspections, testing, calibration), **failure**: internal (rework and repair before release) and external (complaints, returns, help-line support after release). The later an error is found, the more it costs to fix.", "**Cost of quality:** **prevention** (วางแผนคุณภาพ อุปกรณ์ทดสอบ การอบรม), **appraisal** (การตรวจ การทดสอบ การสอบเทียบ), **failure**: ภายใน (แก้งานก่อนปล่อย) และภายนอก (ข้อร้องเรียน การคืนสินค้า help line หลังปล่อย) ยิ่งเจอข้อผิดพลาดช้า ยิ่งแก้แพง"),
    ]},
    { p: L(
      "SQA involves two groups: **software engineers** (apply technical methods, conduct reviews, test) and an **SQA group** that prepares the **SQA plan** (evaluations, audits and reviews, applicable standards, error reporting and tracking, documents, feedback), takes part in defining the process, reviews activities for compliance, **audits** work products, ensures deviations are documented and handled, and reports noncompliance to **senior management**. The SQA group doesn't report to the development team it checks, so it stays independent.",
      "SQA เกี่ยวกับสองกลุ่ม: **software engineer** (ใช้วิธีทางเทคนิค ทำ review ทดสอบ) และ **SQA group** ที่จัดทำ **SQA plan** (การประเมิน audit และ review มาตรฐานที่ใช้ การรายงานและติดตาม error เอกสาร feedback) มีส่วนร่วมกำหนดกระบวนการ ตรวจว่ากิจกรรมทำตามกระบวนการ **audit** ผลงาน ดูแลให้การเบี่ยงเบนถูกบันทึกและจัดการ และรายงานการไม่ปฏิบัติตามต่อ **ผู้บริหารระดับสูง** SQA group ไม่ขึ้นกับทีมพัฒนาที่ตัวเองตรวจ จึงเป็นอิสระ",
    )},
    { h: L("Reviews", "Review") },
    { code: `effectiveness scale (most → least formal and effective)
inspection (formal technical review, FTR) · walkthrough (FTR) · formal presentation ·
informal presentation · peer group review · casual conversation

reviews across the life cycle: specification walkthroughs, design walkthroughs,
code walkthroughs, test plan reviews — errors found early cost far less`, lang: "text" },
    { list: [
      L("**FTR objectives:** uncover errors in function, logic or implementation; verify the work meets its requirements and standards; achieve uniform development; make projects more manageable; spread knowledge (backup and continuity).", "**เป้าหมายของ FTR:** หาข้อผิดพลาดในฟังก์ชัน ตรรกะ หรือการ implement; ยืนยันว่าตรงตาม requirement และมาตรฐาน; ทำให้พัฒนาอย่างสม่ำเสมอ; ทำให้โครงการจัดการได้ง่าย; กระจายความรู้ (สำรองคนและความต่อเนื่อง)"),
      L("**Meeting constraints:** **3–5 people**; each spends **at most 2 hours preparing**; the meeting lasts **less than 2 hours**. Roles: review leader, producer, reviewers, recorder.", "**ข้อจำกัดของการประชุม:** **3–5 คน**, แต่ละคน **เตรียมตัวไม่เกิน 2 ชั่วโมง**, ประชุม **ไม่เกิน 2 ชั่วโมง** บทบาท: review leader, producer, reviewer, recorder"),
      L("**Guidelines:** review the **product, not the producer**; set and keep an agenda; limit debate; **raise issues, don't solve them**; avoid style discussions; take written notes; limit participants and insist on preparation; use a checklist per work product; schedule reviews as project tasks; train reviewers; review your early reviews.", "**แนวทาง:** review **ผลงาน ไม่ใช่ผู้ทำ**; ตั้ง agenda และทำตาม; จำกัดการโต้เถียง; **ชี้ปัญหา ไม่ต้องแก้ในที่ประชุม**; เลี่ยงเรื่อง style; จดบันทึก; จำกัดจำนวนคนและต้องเตรียมตัวมา; มี checklist ต่อประเภทผลงาน; ใส่ review เป็นงานในโครงการ; อบรม reviewer; ทบทวน review ช่วงแรกๆ"),
      L("**Summary report** answers: what was reviewed, who reviewed it, and what the findings and conclusions were. Review metrics: inspection time and effort per page/KLOC/FP, errors found per reviewer-hour and per preparation hour, minor and major errors.", "**Summary report** ตอบ: review อะไร ใคร review และพบอะไร สรุปอย่างไร metric จาก review: เวลาและ effort ต่อหน้า/KLOC/FP, จำนวน error ที่เจอต่อชั่วโมง reviewer และต่อชั่วโมงเตรียมตัว, error เล็กและใหญ่"),
    ]},
    { p: L(
      "**SQA plan (IEEE Std 730):** initial section (purpose, scope, processes covered), references, management (SQA's place in the organisation, tasks, roles), documentation (work products, minimum set), standards, practices and conventions (and metrics to collect), reviews and audits, tests (refer to the test plan, test records), problem reporting and corrective action.",
      "**SQA plan (IEEE Std 730):** ส่วนเริ่มต้น (จุดประสงค์ ขอบเขต กระบวนการที่ครอบคลุม), เอกสารอ้างอิง, การบริหาร (ตำแหน่งของ SQA ในองค์กร งาน บทบาท), เอกสาร (ผลงาน ชุดขั้นต่ำ), มาตรฐาน แนวปฏิบัติ และข้อตกลง (และ metric ที่จะเก็บ), review และ audit, การทดสอบ (อ้าง test plan และบันทึกการทดสอบ), การรายงานปัญหาและการแก้ไข",
    )},
    { h: L("Metrics", "Metric") },
    { p: L(
      "**Productivity metrics** measure output against effort and time; **quality metrics** measure fitness for use. **Process indicators** help improve the process; **project indicators** track an ongoing project and expose problems before they become critical. Measurements build a **baseline** for estimation and improvement (e.g. average effort per sprint review in this Scrum project vs the baseline).",
      "**Productivity metric** วัดผลงานเทียบกับ effort และเวลา ส่วน **quality metric** วัดความเหมาะสมต่อการใช้งาน **Process indicator** ช่วยปรับปรุงกระบวนการ ส่วน **project indicator** ติดตามโครงการที่กำลังทำและเผยปัญหาก่อนจะร้ายแรง การวัดสร้าง **baseline** สำหรับการประมาณและการปรับปรุง (เช่น effort เฉลี่ยต่อ sprint review ของโครงการ Scrum นี้เทียบกับ baseline)",
    )},
    { code: `McCall's quality factors, three viewpoints
product operation  (using it)            correctness, reliability, usability,
                                         integrity, efficiency
product revision   (changing it)         maintainability, flexibility, testability
product transition (moving it to another portability, reusability, interoperability
                    environment)

measures
correctness      defects per KLOC (a defect = verified non-conformance to requirements)
maintainability  MTTC (mean time to change), MTTR (mean time to repair)
integrity        Σ [1 − threat × (1 − security)]
                 threat   = probability an attack of a type occurs in a period
                 security = probability that attack is repelled
usability        time to learn to use the software
availability     MTTF / (MTTF + MTTR) × 100%
reliability      MTBF = MTTF + MTTR
defect removal   DRE = E / (E + D)   E = errors found before delivery,
efficiency                           D = defects found after delivery; ideal = 1`, lang: "text" },
    { code: `Worked examples (my numbers)
integrity, one threat: threat 0.25, security 0.95 → 1 − 0.25 × 0.05 = 0.9875
availability: MTTF 300 days, MTTR 1 day → 300 / 301 = 99.67%
DRE: 90 errors found before release, 10 defects after → 90 / 100 = 0.90`, lang: "text" },
    { summary: [
      L("QA = prevent, process, proactive; QC = detect, product, reactive.", "QA = ป้องกัน, กระบวนการ, เชิงรุก; QC = ตรวจหา, ผลิตภัณฑ์, เชิงรับ"),
      L("Cost of quality: prevention, appraisal, internal and external failure.", "cost of quality: prevention, appraisal, internal และ external failure"),
      L("FTR: 3–5 people, ≤ 2 h prep, < 2 h meeting; review the product, raise issues not solutions.", "FTR: 3–5 คน, เตรียม ≤ 2 ชม., ประชุม < 2 ชม.; review ผลงาน ชี้ปัญหาไม่ต้องแก้"),
      L("McCall: operation, revision, transition.", "McCall: operation, revision, transition"),
      L("Availability = MTTF/(MTTF+MTTR); MTBF = MTTF + MTTR; DRE = E/(E+D); integrity = Σ[1 − threat(1 − security)].", "availability = MTTF/(MTTF+MTTR); MTBF = MTTF + MTTR; DRE = E/(E+D); integrity = Σ[1 − threat(1 − security)]"),
    ]},
  ],
};

export const scmLesson: Lesson = {
  section: QA,
  title: L("Software configuration management", "Software configuration management"),
  blocks: [
    { p: L(
      "**The First Law** (Bersoff et al., 1980): 'No matter where you are in the system life cycle, the system will change, and the desire to change it will persist throughout the life cycle.' **SCM** is the art of identifying, organising and controlling modifications to software built by a team, to maximise productivity by minimising mistakes. Its activities **identify, control, ensure (implement) and report** change.",
      "**กฎข้อแรก** (Bersoff et al., 1980): 'ไม่ว่าจะอยู่ตรงไหนของวงจรชีวิตระบบ ระบบจะเปลี่ยน และความต้องการเปลี่ยนจะมีอยู่ตลอดวงจรชีวิต' **SCM** คือศาสตร์ของการระบุ จัดระเบียบ และควบคุมการแก้ไข software ที่ทีมสร้าง เพื่อให้ผลิตภาพสูงสุดโดยลดความผิดพลาด กิจกรรมคือ **ระบุ ควบคุม ทำให้เกิดผล และรายงาน** การเปลี่ยนแปลง",
    )},
    { tip: L(
      "SCM vs maintenance: **maintenance** happens after delivery; **SCM** starts when the project starts and runs until the software is retired, because change can happen at any time.",
      "SCM กับ maintenance: **maintenance** เกิดหลังส่งมอบ ส่วน **SCM** เริ่มตั้งแต่โครงการเริ่มและทำไปจนกว่า software จะเลิกใช้ เพราะการเปลี่ยนแปลงเกิดได้ทุกเมื่อ",
    )},
    { list: [
      L("The **software configuration** is everything the process produces: programs, documents describing them, and data.", "**Software configuration** คือทุกอย่างที่กระบวนการสร้าง: program เอกสารที่อธิบาย program และข้อมูล"),
      L("**Sources of change:** new business or market conditions, new customer needs (data, functionality), reorganisation or downsizing, budget and schedule constraints. Changes hit business, technical and user requirements, and through them models, documents, plans, tests, code and data.", "**แหล่งของการเปลี่ยนแปลง:** สภาพธุรกิจหรือตลาดใหม่, ความต้องการใหม่ของลูกค้า (ข้อมูล ฟังก์ชัน), ปรับโครงสร้างหรือลดขนาดทีม, ข้อจำกัดงบและเวลา การเปลี่ยนกระทบ requirement ทางธุรกิจ เทคนิค และผู้ใช้ แล้วลามไปที่ model เอกสาร แผน test โค้ด และข้อมูล"),
      L("A **baseline** (IEEE) is a specification that has been **formally reviewed and agreed upon**, serves as the basis for further development, and can be changed **only through formal change control**. It's a milestone marked by a delivery approved through an FTR.", "**Baseline** (IEEE) คือ specification ที่ **ผ่านการ review และตกลงกันอย่างเป็นทางการ** เป็นฐานของการพัฒนาต่อ และเปลี่ยนได้ **ผ่าน change control ที่เป็นทางการเท่านั้น** เป็น milestone ที่มีการส่งมอบซึ่งผ่าน FTR แล้ว"),
      L("A **software configuration item (SCI)** is information created in the process: project plan, requirements spec, analysis models, design specs (data, architecture, module, interface), source code, test plans/procedures/cases and results, operation and user manuals. Each is identified by a **name, description** (SCI type, project ID, change/version info) and the **resources** it provides, uses or requires. **Basic objects** are units of text; **aggregate objects** collect basic and other aggregate objects. An **evolution graph** shows an object's change history (versions).", "**Software configuration item (SCI)** คือข้อมูลที่สร้างในกระบวนการ: project plan, requirement spec, analysis model, design spec (data, architecture, module, interface), source code, test plan/procedure/case และผล, คู่มือการใช้งาน แต่ละตัวระบุด้วย **ชื่อ คำอธิบาย** (ประเภท SCI, รหัสโครงการ, ข้อมูล change/version) และ **resource** ที่ให้ ใช้ หรือต้องการ **basic object** คือหน่วยข้อความ ส่วน **aggregate object** รวม basic object และ aggregate อื่น **evolution graph** แสดงประวัติการเปลี่ยนแปลง (version)"),
    ]},
    { p: L(
      "SCM questions: how do we manage change requests; what and where are the components; what's each one's status; how does changing one affect others; how do we resolve conflicting changes; how do we keep multiple versions; how do we keep the system up to date?",
      "คำถามของ SCM: จัดการคำขอเปลี่ยนแปลงอย่างไร; component อะไรอยู่ที่ไหน; สถานะของแต่ละตัวเป็นอย่างไร; เปลี่ยนตัวหนึ่งกระทบตัวอื่นอย่างไร; แก้การเปลี่ยนแปลงที่ขัดกันอย่างไร; ดูแลหลาย version อย่างไร; ทำให้ระบบทันสมัยอย่างไร?",
    )},
    { code: `Change control process
I   need for change recognised → change request from user → developer evaluates →
    change report generated → change control authority (CCA) decides
      denied   → user is informed
      approved → request queued for action (an engineering change order)
II  assign people to SCIs → check out the SCIs → make the change →
    review/audit the change → establish a baseline for testing
III perform SQA and testing → check in the changed SCIs → promote SCIs for the
    next release → rebuild the appropriate version → review/audit →
    include all changes in the release`, lang: "text" },
    { list: [
      L("**Configuration audit** complements the FTR by checking what reviews don't: was the change made (and highlighted)? was an FTR held? were the process and standards followed? are the change date and author recorded? were SCM procedures for noting, recording and reporting followed? were all related SCIs updated?", "**Configuration audit** เสริม FTR โดยตรวจสิ่งที่ review ไม่ได้ดู: แก้ตามที่ขอแล้วหรือยัง (และทำเครื่องหมายไว้ไหม)? มี FTR ไหม? ทำตามกระบวนการและมาตรฐานไหม? บันทึกวันที่และผู้แก้ไหม? ทำตามขั้นตอน SCM ในการแจ้ง บันทึก และรายงานไหม? SCI ที่เกี่ยวข้องอัปเดตครบไหม?"),
      L("**Configuration status reporting (CSR)**, or status accounting: an entry is made whenever an SCI gets a new or updated identification, a change is approved, or an audit is conducted; output can go to an online database.", "**Configuration status reporting (CSR)** หรือ status accounting: บันทึกทุกครั้งที่ SCI ได้รับการระบุใหม่หรืออัปเดต มีการอนุมัติ change หรือมีการ audit และส่งผลไปเก็บในฐานข้อมูลออนไลน์ได้"),
    ]},
    { tip: L(
      "In practice Git is the SCM tool: branches and pull requests are the change requests and reviews, protected main branches and tags are baselines, and commits record who changed what and when. Versioning baselines lets you roll back.",
      "ในทางปฏิบัติ Git คือเครื่องมือ SCM: branch และ pull request คือคำขอเปลี่ยนแปลงและการ review, main branch ที่ป้องกันไว้และ tag คือ baseline, commit บันทึกว่าใครเปลี่ยนอะไรเมื่อไร การทำ version ให้ baseline ทำให้ย้อนกลับได้",
    )},
    { summary: [
      L("SCM: identify, control, implement and report change, from project start to retirement.", "SCM: ระบุ ควบคุม ทำให้เกิดผล และรายงานการเปลี่ยนแปลง ตั้งแต่เริ่มโครงการจนเลิกใช้"),
      L("Baseline = formally reviewed and agreed; changed only through change control.", "baseline = ผ่าน review และตกลงอย่างเป็นทางการ เปลี่ยนได้ผ่าน change control เท่านั้น"),
      L("SCI = any identified work product: name, description, resources; basic vs aggregate; evolution graph.", "SCI = ผลงานที่ถูกระบุ: ชื่อ คำอธิบาย resource; basic vs aggregate; evolution graph"),
      L("Change control: request → evaluate → CCA decides → check out → change → review → check in → release.", "change control: ขอ → ประเมิน → CCA ตัดสิน → check out → แก้ → review → check in → release"),
      L("Configuration audit + status reporting (status accounting).", "configuration audit + status reporting (status accounting)"),
    ]},
  ],
};

export const maintenanceLesson: Lesson = {
  section: QA,
  title: L("Software maintenance", "Software maintenance"),
  blocks: [
    { p: L(
      "**ISO/IEC 14764:2022:** maintenance is the totality of activities required to provide cost-effective support to a software system, performed **before delivery** (planning post-delivery operations) and **after delivery** (changing the software, training, running a help desk).",
      "**ISO/IEC 14764:2022:** maintenance คือกิจกรรมทั้งหมดที่ต้องใช้เพื่อสนับสนุนระบบ software อย่างคุ้มค่า ทำทั้ง **ก่อนส่งมอบ** (วางแผนการดูแลหลังส่งมอบ) และ **หลังส่งมอบ** (แก้ไข software, อบรม, ดูแล help desk)",
    )},
    { list: [
      L("**Maintenance vs evolution** (Godfrey and German, 2008): maintenance mainly fixes bugs while preserving functionality, keeping the installed system running with no design change; evolution creates new but related designs for new functions, better performance or a new platform. In practice, maintenance is largely continued development.", "**Maintenance กับ evolution** (Godfrey และ German, 2008): maintenance ส่วนใหญ่คือแก้บั๊กโดยคงฟังก์ชันเดิม ให้ระบบที่ติดตั้งแล้วทำงานต่อโดยไม่เปลี่ยน design ส่วน evolution สร้าง design ใหม่ที่ต่อยอดจากเดิมเพื่อฟังก์ชันใหม่ ประสิทธิภาพที่ดีขึ้น หรือ platform ใหม่ ในทางปฏิบัติ maintenance ส่วนใหญ่ก็คือการพัฒนาต่อ"),
      L("**Maintainability:** the capability to be modified to correct, improve or adapt it. Sub-characteristics (ISO 25010): **modularity** (a change to one component barely affects others), **reusability**, **analysability** (assess a change's impact, diagnose deficiencies), **modifiability** (change without introducing defects or degrading quality), **testability**.", "**Maintainability:** ความสามารถที่จะถูกแก้ไขเพื่อซ่อม ปรับปรุง หรือปรับให้เข้ากับสภาพแวดล้อม sub-characteristic (ISO 25010): **modularity** (เปลี่ยน component หนึ่งแทบไม่กระทบตัวอื่น), **reusability**, **analysability** (ประเมินผลกระทบของการเปลี่ยนและวินิจฉัยข้อบกพร่องได้), **modifiability** (แก้ได้โดยไม่เพิ่ม defect หรือลดคุณภาพ), **testability**"),
      L("**Why it's hard:** can't trace the product or the process that made it; unstructured code; insufficient domain knowledge; undocumented changes; ripple effects; lack of change stability; the myopic view that maintenance only happens after delivery.", "**ทำไมถึงยาก:** สืบย้อนผลิตภัณฑ์หรือกระบวนการที่สร้างมันไม่ได้; โค้ดไม่มีโครงสร้าง; ความรู้โดเมนไม่พอ; การเปลี่ยนแปลงไม่มีเอกสาร; ผลกระทบลูกโซ่; การเปลี่ยนแปลงไม่นิ่ง; มุมมองแคบว่า maintenance เกิดหลังส่งมอบเท่านั้น"),
    ]},
    { h: L("Four types of maintenance (likely exam)", "Maintenance สี่ประเภท (น่าจะออกสอบ)") },
    { code: `type         nature      purpose                                 examples
Corrective   reactive    repair problems found after delivery    a program aborts, misses a
                         (processing and performance failures)   real-time deadline, gives
                                                                 wrong results; isolate,
                                                                 find cause, correct, update
                                                                 requirements/design/tests/docs
Adaptive     reactive    adapt to changes in the data or         new database version, new
                         processing environment                  hardware/OS platform,
                                                                 compatibility with other apps
Perfective   proactive   improve UX, efficiency, functionality,  more readable output, faster
                         maintainability without a fault         processing, restructuring code,
                                                                 updating documentation
Preventive   proactive   fix latent faults before they become    add type checking, better fault
                         failures                                handling, a catch-all, periodic
                                                                 restart to clear internal state

share of maintenance time (Pressman): perfective 50% · adaptive 25% ·
                                      corrective 21% · preventive 4%`, lang: "text" },
    { h: L("Software maintenance life cycle (SMLC)", "Software maintenance life cycle (SMLC)") },
    { code: `Staged model (Rajlich & Bennett, 2000)
initial development → evolution → servicing → phase-out → close-down
  evolution   feedback arrives: quick patches, new functions, environment changes
  servicing   real maintenance: only minor and emergency fixes, no major new functions
  phase-out   still in use but no more servicing
  close-down  withdrawn or migrated to a replacement

Change mini-cycle
request for change   problem report or enhancement request (management, users, customers)
planning             program comprehension: which parts will be affected
                     impact analysis: consequences, resources, cost–benefit, go/no-go
implementation       restructuring/refactoring to understand and prepare, then the change;
                     change propagation: reflect it everywhere it's needed
verification &       code review, regression testing
validation
re-documentation     update the documents`, lang: "text" },
    { p: L(
      "The **maintenance team** is often separate from the development team but uses the same environments, tools and processes. It involves users, customers and operators plus analysts, designers, developers, testers, QA, DBAs and network admins. With **DevOps and agile**, maintenance becomes continuous: software arrives in increments, testing, integration and deployment are automated, and operations staff on the team monitor performance proactively.",
      "**ทีม maintenance** มักแยกจากทีมพัฒนาแต่ใช้ environment เครื่องมือ และกระบวนการเดียวกัน มีทั้ง user ลูกค้า ผู้ดูแลระบบ และ analyst designer developer tester QA DBA ผู้ดูแลเครือข่าย เมื่อใช้ **DevOps และ agile** maintenance กลายเป็นงานต่อเนื่อง: software ส่งมอบเป็น increment, การทดสอบ integration และ deploy เป็นอัตโนมัติ และคน operations ในทีมคอย monitor ประสิทธิภาพเชิงรุก",
    )},
    { summary: [
      L("ISO/IEC 14764: maintenance happens before and after delivery.", "ISO/IEC 14764: maintenance เกิดทั้งก่อนและหลังส่งมอบ"),
      L("Corrective & adaptive = reactive; perfective & preventive = proactive.", "corrective และ adaptive = เชิงรับ; perfective และ preventive = เชิงรุก"),
      L("Effort: perfective 50%, adaptive 25%, corrective 21%, preventive 4%.", "effort: perfective 50%, adaptive 25%, corrective 21%, preventive 4%"),
      L("Staged model: development → evolution → servicing → phase-out → close-down.", "staged model: development → evolution → servicing → phase-out → close-down"),
      L("Change mini-cycle: request → comprehension + impact analysis → change + propagation → V&V → re-documentation.", "change mini-cycle: request → comprehension + impact analysis → change + propagation → V&V → re-documentation"),
    ]},
  ],
};

export const devsecopsLesson: Lesson = {
  section: QA,
  title: L("DevOps, CI/CD and DevSecOps", "DevOps, CI/CD และ DevSecOps"),
  blocks: [
    { p: L(
      "**DevOps** combines software development (Dev) and IT operations (Ops): a union of **people, processes and technologies** to deliver continuous value to customers. It is **not** a specific technology, framework or standard but a **culture**. CSIRO and the SEI define it as 'a set of practices to reduce the time between committing a change to a system and the change being placed into normal production, while ensuring high quality.' For the term project: track sprint tasks (Trello, Jira, Notion…) and ask how to continuously integrate subsystems for each sprint review and deliver fixes to the launched product.",
      "**DevOps** รวมการพัฒนา software (Dev) กับงาน IT operations (Ops): การผสาน **คน กระบวนการ และเทคโนโลยี** เพื่อส่งคุณค่าให้ลูกค้าอย่างต่อเนื่อง มัน **ไม่ใช่** เทคโนโลยี framework หรือมาตรฐานเฉพาะ แต่เป็น **วัฒนธรรม** CSIRO และ SEI นิยามว่า 'ชุดแนวปฏิบัติที่ลดเวลาระหว่างการ commit การเปลี่ยนแปลงกับการที่การเปลี่ยนแปลงนั้นขึ้นใช้งานจริง โดยยังรักษาคุณภาพสูง' สำหรับ term project: ติดตามงานใน sprint (Trello, Jira, Notion…) และคิดว่าจะ integrate subsystem อย่างต่อเนื่องสำหรับแต่ละ sprint review และส่งการแก้ไขให้ผลิตภัณฑ์ที่เปิดใช้แล้วได้อย่างไร",
    )},
    { code: `CALMS framework
C  Culture      cross-functional collaboration, shared responsibility
A  Automation   automated tests, continuous delivery, automated deploys, config as code
L  Lean         continuous improvement, small batches, cut low-value work, embrace failure
M  Measurement  how long from development to deployment? how often do failures recur?
                how long to recover? how many users now, gained/lost this week?
S  Sharing      knowledge, responsibilities, feedback and ideas, tools and pipelines

DORA metrics (DevOps Research and Assessment)
deployment frequency       how often code is deployed to production
lead time for changes      time from commit to deployable
change failure rate        % of changes needing a hotfix or remediation in production
mean time to recovery      time to restore service after a failure`, lang: "text" },
    { code: `plan → code → build → test → release → deploy → operate → monitor
└──── continuous integration ────┘
                └─ continuous delivery: every passing build CAN go live; a human decides
                └─ continuous deployment: every passing change goes live automatically

GitOps with Argo CD: manifests in Git are the desired state; Argo CD inside the cluster
PULLS and syncs them (pull-based deployment)`, lang: "text" },
    { h: L("From waterfall to DevSecOps", "จาก waterfall สู่ DevSecOps") },
    { code: `Waterfall (1970s)  sequential, releases in months–years, security tested at the end
                   → security issues found late = expensive fixes
Agile (late 1990s) 2–4 week sprints, faster feedback → security still treated separately
DevOps (2010s)     Dev + Ops, CI/CD, automation, rapid releases
                   → security can't keep pace with the speed
DevSecOps (2015–)  security from the start, "shift left", automated security tests in
                   the pipeline, security is everyone's responsibility

DevOps principles       collaboration · automation · CI/CD · continuous monitoring ·
                        rapid response (bugs, errors, change requests)
DevSecOps principles    collaboration · automated security testing and compliance ·
                        SHIFT LEFT · real-time security monitoring ·
                        rapid remediation of vulnerabilities`, lang: "text" },
    { p: L(
      "**Shift left** means moving security earlier in the life cycle (to the left of the pipeline diagram), where problems are cheaper to fix. The pipeline gets security **gates** that stop bad changes:",
      "**Shift left** คือการย้ายเรื่องความปลอดภัยไปทำเร็วขึ้นในวงจรชีวิต (ทางซ้ายของแผนภาพ pipeline) ที่ซึ่งแก้ปัญหาถูกกว่า pipeline จึงมี **gate** ด้านความปลอดภัยที่หยุดการเปลี่ยนแปลงที่ไม่ดี:",
    )},
    { code: `stage            security activity                tools                          on failure
pre-commit       secret scanning, linting         git-secrets, pre-commit,       prevent commit
                                                  IDE plugins (Snyk, SonarQube
                                                  for IDE, Copilot, Checkmarx)
Gate 1 commit    SAST + code review               SonarQube, Semgrep,            block merge
                                                  Checkmarx, CodeQL
Gate 2 build     dependency scan (SCA)            Snyk, OWASP Dependency-Check   fail build
Gate 3 artifact  container image scan             Trivy, Clair, docker scout     block push
Gate 4 pre-deploy IaC scan                        Trivy, Checkov                 halt deploy
Gate 5 test      DAST                             OWASP ZAP, Burp Suite          halt deploy
runtime          RASP, WAF, SIEM monitoring

SAST  static analysis of source code WITHOUT running it: parse into an AST, apply security
      rules, track data flow, report location and severity
SCA   software composition analysis: inventory open-source/third-party components and
      flag known vulnerabilities, licence issues, outdated/unmaintained packages
DAST  attack the RUNNING app from outside: crawl, profile, simulate attacks, analyse
      responses, verify, report
RASP  runtime self-protection embedded in the app: watches data flow and calls, blocks
      or terminates malicious requests in production
WAF   reverse proxy filtering HTTP(S) traffic for SQLi, XSS, file inclusion, XXE…
SIEM  collect, normalise, correlate and alert on security events; audits and forensics`, lang: "text" },
    { code: `# .github/workflows/devsecops.yml
name: DevSecOps Pipeline
on: [push, pull_request]
jobs:
  security-scan:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: SAST scan
        uses: github/codeql-action/analyze@v3
      - name: Dependency check (SCA)
        uses: snyk/actions/node@master
        env:
          SNYK_TOKEN: \${{ secrets.SNYK_TOKEN }}
      - name: Secret scanning
        uses: trufflesecurity/trufflehog@main
        with: { path: ./, base: main }`, lang: "yaml" },
    { summary: [
      L("DevOps = culture of Dev + Ops; CALMS: culture, automation, lean, measurement, sharing.", "DevOps = วัฒนธรรม Dev + Ops; CALMS: culture, automation, lean, measurement, sharing"),
      L("DORA: deployment frequency, lead time for changes, change failure rate, MTTR.", "DORA: deployment frequency, lead time for changes, change failure rate, MTTR"),
      L("Continuous delivery = can release (manual approval); continuous deployment = releases automatically.", "continuous delivery = ปล่อยได้ (คนอนุมัติ); continuous deployment = ปล่อยอัตโนมัติ"),
      L("DevSecOps: shift left; gates for secrets, SAST, SCA, container scan, IaC scan, DAST; runtime RASP, WAF, SIEM.", "DevSecOps: shift left; gate สำหรับ secret, SAST, SCA, container scan, IaC scan, DAST; runtime RASP, WAF, SIEM"),
      L("SAST = code without running; DAST = running app from outside.", "SAST = โค้ดโดยไม่รัน; DAST = แอปที่รันอยู่จากภายนอก"),
    ]},
  ],
};

export const dockerLesson: Lesson = {
  section: QA,
  title: L("Docker for the term project", "Docker สำหรับ term project"),
  blocks: [
    { p: L(
      "The SE lecture uses Docker to package the subsystems of the term project and link containers to CI/CD and DevSecOps. The **Docker** track on this site covers the commands in depth; this lesson keeps what's specific to the lecture.",
      "สไลด์ SE ใช้ Docker แพ็ก subsystem ของ term project และเชื่อม container กับ CI/CD และ DevSecOps แทร็ก **Docker** ในเว็บนี้อธิบายคำสั่งละเอียดกว่า บทนี้เก็บเฉพาะส่วนที่สไลด์เน้น",
    )},
    { list: [
      L("**Why containers:** **portability** (the image bundles the app and dependencies, so it runs wherever Docker runs, even several versions side by side) and **consistency** (the same environment from dev to production), enabling quick deployment and scaling.", "**ทำไมต้อง container:** **portability** (image รวมแอปและ dependency จึงรันได้ทุกที่ที่มี Docker แม้หลาย version พร้อมกัน) และ **consistency** (environment เดียวกันตั้งแต่ dev ถึง production) ทำให้ deploy และ scale ได้เร็ว"),
      L("**Containers** abstract the application layer and share the host kernel, running as separate processes; **VMs** abstract the hardware, each with a full OS. Container use cases: web apps across dev/staging/production, microservices, cloud scaling at the container level, CI/CD. VM use cases: safely boxed testing, developing for other operating systems, strong isolation and resource partitioning, cloud scaling at the instance level.", "**Container** ซ่อนชั้นแอปพลิเคชันและใช้ kernel ของ host ร่วมกัน รันเป็น process แยกกัน ส่วน **VM** ซ่อน hardware และแต่ละเครื่องมี OS เต็ม การใช้ container: เว็บแอปข้าม dev/staging/production, microservice, scale บน cloud ระดับ container, CI/CD การใช้ VM: ทดสอบในกล่องที่ปลอดภัย, พัฒนาให้ OS อื่น, แยกและแบ่งทรัพยากรอย่างเข้มงวด, scale บน cloud ระดับ instance"),
      L("**Dockerfile → (build) → image → (run) → container**; images are shared via a registry (Docker Hub, GitHub Packages) and deployed on a VM (e.g. EC2) or a Kubernetes cluster. An image is a read-only template of layers; a container adds a read-write layer. Container states: created, running, paused, stopped, deleted.", "**Dockerfile → (build) → image → (run) → container** image แชร์ผ่าน registry (Docker Hub, GitHub Packages) แล้ว deploy บน VM (เช่น EC2) หรือ Kubernetes cluster image คือแม่แบบ read-only ที่ประกอบด้วย layer ส่วน container เพิ่ม layer ที่เขียนได้ สถานะ container: created, running, paused, stopped, deleted"),
    ]},
    { code: `docker build -t retest .                       # build an image from ./Dockerfile
docker images                                  # list images
docker scout quickview                         # analyse image vulnerabilities
dive retest                                    # explore layers, find ways to shrink
docker run -p 5173:5173 --name retest1 retest  # host 5173 → container 5173
docker run -p 5172:5173 --name retest2 retest  # a second instance on another host port
docker ps / docker ps -a / docker logs retest1`, lang: "bash" },
    { code: `# the lecture's three-tier term-project shape: frontend + API + database
services:
  frontend:
    build: ./frontend
    ports: ["5173:5173"]
    depends_on: [api]
  api:
    build: ./api
    ports: ["3000:3000"]
    environment:
      DATABASE_URL: postgres://app:secret@db:5432/app   # "db" = service name
    depends_on:
      db: { condition: service_healthy }               # wait until Postgres is ready
  db:
    image: postgres:16                                  # official image from Docker Hub
    environment: { POSTGRES_USER: app, POSTGRES_PASSWORD: secret, POSTGRES_DB: app }
    volumes: [pgdata:/var/lib/postgresql/data]          # named volume: data survives
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U app"]
      interval: 5s
      retries: 5
volumes:
  pgdata:

# docker compose up --build`, lang: "yaml" },
    { list: [
      L("**Volumes:** containers are temporary; files in them vanish when the container is deleted. A **named volume** (managed by Docker) is the best practice for **data**: persistent, decoupled from code, shareable between containers, optimised for I/O, easy to back up and migrate. A **bind mount** maps a host folder and is the best practice for **development** (live-syncing source code); watch for conflicts such as `node_modules` built on macOS vs Linux.", "**Volume:** container เป็นของชั่วคราว ไฟล์ข้างในหายเมื่อลบ container **named volume** (Docker จัดการ) เป็นแนวปฏิบัติที่ดีสำหรับ **ข้อมูล**: คงอยู่ แยกจากโค้ด แชร์ระหว่าง container ได้ I/O ดี backup และย้ายง่าย **bind mount** จับคู่ folder บน host เหมาะกับ **ช่วงพัฒนา** (sync source code สดๆ) ระวังการชนกันเช่น `node_modules` ที่ build บน macOS กับ Linux"),
      L("**Layer caching:** each instruction is a layer; changing a file invalidates the cache from that COPY onward. Order instructions from **least to most frequently changing** (copy `package.json` and install before copying the source).", "**Layer caching:** แต่ละคำสั่งคือ layer การแก้ไฟล์ทำให้ cache ตั้งแต่ COPY นั้นเป็นต้นไปใช้ไม่ได้ เรียงคำสั่งจาก **เปลี่ยนน้อยไปเปลี่ยนบ่อย** (copy `package.json` แล้ว install ก่อน copy source)"),
      L("**Best practices:** official base images (`FROM node` rather than ubuntu + apt-get); **pin versions** (`node:17.0.1`, not latest); **small images** (`-alpine`); optimise caching; `.dockerignore`; multi-stage builds; **least-privileged user** (the node image ships a `node` user); scan images with **docker scout**.", "**แนวปฏิบัติที่ดี:** ใช้ base image ทางการ (`FROM node` แทน ubuntu + apt-get); **ตรึง version** (`node:17.0.1` ไม่ใช่ latest); **image เล็ก** (`-alpine`); จัด cache ให้ดี; `.dockerignore`; multi-stage build; **ผู้ใช้สิทธิ์น้อยที่สุด** (image node มี user `node` ให้); สแกน image ด้วย **docker scout**"),
    ]},
    { code: `Docker in the DevSecOps life cycle
1 code     Dockerfile = environment as code: enforce a non-root USER and an approved
           minimal base image from day one (versioned, auditable)
2 build    build the image in CI
3 test     scan the image for vulnerabilities (the most critical gate); fail on HIGH/CRITICAL
4 release  push the scanned image to a secure registry (Docker Hub, Harbor, ACR) as the
           immutable "golden master"; sign it (docker trust sign) to prove its origin
5 deploy   immutable deployments: don't patch running containers — rebuild and redeploy
6 operate  monitor and rescan running images as new CVEs appear`, lang: "text" },
    { summary: [
      L("Portability + consistency; containers share the kernel, VMs carry a full OS.", "portability + consistency; container ใช้ kernel ร่วม, VM มี OS เต็ม"),
      L("Dockerfile → image (read-only layers) → container (+ writable layer); registry to share.", "Dockerfile → image (layer read-only) → container (+ layer ที่เขียนได้); registry ใช้แชร์"),
      L("Compose: frontend + API + DB, service names as hosts, healthcheck + depends_on condition.", "Compose: frontend + API + DB, ใช้ชื่อ service เป็น host, healthcheck + depends_on condition"),
      L("Named volume for data, bind mount for development.", "named volume สำหรับข้อมูล, bind mount สำหรับช่วงพัฒนา"),
      L("Best practices: official, pinned, small images; cache order; .dockerignore; multi-stage; non-root; docker scout.", "แนวปฏิบัติ: image ทางการ ตรึง version และเล็ก; ลำดับ cache; .dockerignore; multi-stage; non-root; docker scout"),
    ]},
  ],
};

export const isoLesson: Lesson = {
  section: QA,
  title: L("ISO/IEC 29110 for very small entities", "ISO/IEC 29110 สำหรับองค์กรขนาดเล็กมาก"),
  blocks: [
    { p: L(
      "**ISO/IEC 29110** (Software Engineering — Lifecycle Profiles for **Very Small Entities, VSEs**) certifies the software management and product quality of small organisations with **no more than 25 people**, or software units inside larger organisations. It gives them a systematic, internationally recognised development process that improves organisational performance and quality. Part **4-1** defines the profiles; part **5-1** is the implementation guide with the required processes and artifacts.",
      "**ISO/IEC 29110** (Software Engineering — Lifecycle Profiles for **Very Small Entities, VSE**) รับรองคุณภาพการบริหารงานและผลิตภัณฑ์ software ขององค์กรขนาดเล็กที่มี **พนักงานไม่เกิน 25 คน** หรือหน่วยงาน software ในองค์กรใหญ่ ทำให้มีกระบวนการพัฒนาที่เป็นระบบและเป็นที่ยอมรับในระดับสากล ช่วยปรับปรุงสมรรถนะและคุณภาพขององค์กร ส่วน **4-1** นิยาม profile ส่วน **5-1** คือคู่มือการนำไปใช้พร้อมกระบวนการและ artifact ที่ต้องมี",
    )},
    { code: `ISO/IEC 29110-5-1 required processes
PM  Project Management (4 activities)
      project planning · project plan execution · project assessment and control ·
      project closure
SI  Software Implementation (6 activities)
      initiation · requirements analysis · architectural and detailed design ·
      construction · integration and tests · product delivery

22 work products, e.g. statement of work, project plan, project repository, meeting
record, change request, progress status record, requirements specification,
software design, traceability record, test cases and procedures, test report,
verification results, validation results, software, software user documentation,
maintenance documentation, acceptance record`, lang: "text" },
    { p: L(
      "**Objectives of certification:** understand the process actually implemented; determine how far each specific practice of each process area in scope is implemented; identify improvements, strengths and weaknesses; determine how well the 4-1 profile is satisfied; assign ratings against its requirements.",
      "**เป้าหมายของการรับรอง:** เข้าใจกระบวนการที่ใช้อยู่จริง; ดูว่าแต่ละ practice ในแต่ละ process area ที่อยู่ในขอบเขตทำได้แค่ไหน; หาจุดที่ควรปรับปรุง จุดแข็ง และจุดอ่อน; ดูว่าตรงตาม profile 4-1 แค่ไหน; ให้คะแนนตาม requirement ของ profile",
    )},
    { code: `participants
CB    Certification Body                 CLA  Certified Lead Auditor (plans, leads,
ATM   Assessment Team Member (checks          trains participants, manages risk, delivers
      documents, interviews, rates)           documents to the CB, owns the contract)
COB   Certified Observer (evaluates and  CU   Certified Unit (the organisation assessed)
      mentors candidate lead auditors)
customer side: project sponsor (joins kickoff, opening brief, final findings) ·
first business point of contact (logistics) · site coordinator / technical supporter ·
project owner (prepares documents and interviewees) · interviewees (PM, analyst,
developer, tester, configuration manager)

assessment: 2 projects selected · kickoff 1 day · confirm project 1 day ·
pre-onsite document review 2 days · onsite interviews 2 days`, lang: "text" },
    { code: `rating each artifact / practice
% achievement   score  degree
0–15%           0.0    NI  not achieved
>15–50%         0.3    PI  partially achieved
>50–90%         0.7    LI  largely achieved
>90–100%        1.0    CI  completely achieved
n/a             n/a    NA  not applicable

a goal is SATISFIED iff there are no findings of weaknesses for it, OR all its practices
are Largely or Completely Implemented AND the aggregate weaknesses don't significantly
hurt the goal; otherwise UNSATISFIED

after assessment: final report within 60 days (CLA, ATMs) · feedback to the CB within
30 days · recommendations briefing · surveillance #1 within 365 days of registration,
#2 within 730 days (CB reminds 90 days ahead, site confirms 60 days ahead)

path to certification: explain the standard → gap analysis vs current practice →
implement (adjust the organisation's work) → CB assessment → certificate → surveillance`, lang: "text" },
    { summary: [
      L("ISO/IEC 29110 = lifecycle profiles for VSEs (≤ 25 people); 4-1 profiles, 5-1 implementation guide.", "ISO/IEC 29110 = lifecycle profile สำหรับ VSE (≤ 25 คน); 4-1 profile, 5-1 คู่มือการนำไปใช้"),
      L("Two processes: PM (4 activities) and SI (6 activities); 22 work products.", "สองกระบวนการ: PM (4 activity) และ SI (6 activity); 22 work product"),
      L("Ratings: NI ≤ 15%, PI ≤ 50%, LI ≤ 90%, CI > 90% (scores 0, 0.3, 0.7, 1).", "คะแนน: NI ≤ 15%, PI ≤ 50%, LI ≤ 90%, CI > 90% (0, 0.3, 0.7, 1)"),
      L("Roles: CB, CLA, ATM, COB, CU; surveillance yearly.", "บทบาท: CB, CLA, ATM, COB, CU; surveillance ทุกปี"),
    ]},
  ],
};
