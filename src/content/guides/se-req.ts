import { L, type Lesson } from "../types";

export const REQ = L("Requirements & UML modelling", "Requirement และการทำโมเดลด้วย UML");

/** Software Engineering (2110423): requirements determination and functional, structural and behavioral models. */
export const reqLessons: Lesson[] = [
  {
    section: REQ,
    title: L("Requirements: functional, non-functional, and how to write them", "Requirement: functional, non-functional และวิธีเขียน"),
    blocks: [
      { p: L(
        "The analysis phase answers who will use the system, what it should do, and where and when it will be used. Its steps: develop an analysis strategy (model the **as-is** system, find problems and opportunities, formulate the **to-be** system), gather requirements, build analysis models, and assemble a **system proposal**. The four requirements lectures follow one chain:",
        "phase การวิเคราะห์ตอบว่าใครจะใช้ระบบ ระบบควรทำอะไร และใช้ที่ไหนเมื่อไร ขั้นตอน: วางกลยุทธ์การวิเคราะห์ (ทำโมเดลระบบ **as-is** หาปัญหาและโอกาส แล้วกำหนดระบบ **to-be**) เก็บ requirement สร้าง analysis model และรวมเป็น **system proposal** บทเรื่อง requirement ทั้งสี่บทไล่ตามลำดับนี้:",
      )},
      { code: `problem identification → functional requirements
  → functional model    use case diagram + use case descriptions
  → business process    activity diagram
  → structural model    class diagram
  → behavioral model    sequence diagram
  → user interface design`, lang: "text" },
      { h: L("What is a requirement?", "Requirement คืออะไร?") },
      { p: L(
        "A **requirement** is a statement that expresses a need together with its **constraints** and **conditions**. Requirements determination turns high-level business requirements from the system request into detailed requirements that feed the models.",
        "**requirement** คือข้อความที่แสดงความต้องการพร้อม **ข้อจำกัด (constraint)** และ **เงื่อนไข (condition)** การกำหนด requirement คือการแปลง business requirement ระดับสูงจาก system request เป็น requirement ละเอียดที่ใช้สร้างโมเดล",
      )},
      { list: [
        L("**Constraint:** a limitation that restricts the solution and can't be changed by the enterprise: time, money, space, interfaces to existing systems that can't change, physical size (a controller must fit inside an aircraft wing), laws (privacy/PDPA, healthcare, banking), available duration or budget.", "**Constraint:** ข้อจำกัดของ solution ที่องค์กรเปลี่ยนไม่ได้: เวลา เงิน พื้นที่ interface กับระบบเดิมที่เปลี่ยนไม่ได้ ขนาดทางกายภาพ (controller ต้องใส่ในปีกเครื่องบินได้) กฎหมาย (ความเป็นส่วนตัว/PDPA, สาธารณสุข, ธนาคาร) ระยะเวลาให้บริการหรืองบประมาณ"),
        L("**Condition:** a measurable qualitative or quantitative attribute attached to a requirement, such as 'within 2 seconds'.", "**Condition:** คุณลักษณะเชิงคุณภาพหรือปริมาณที่วัดได้ซึ่งผูกกับ requirement เช่น 'ภายใน 2 วินาที'"),
      ]},
      { h: L("Functional vs non-functional", "Functional เทียบกับ non-functional") },
      { list: [
        L("**Functional requirement (FR):** a process the system performs or data it contains. 'The system shall allow the patient to make a new appointment.'", "**Functional requirement (FR):** กระบวนการที่ระบบทำหรือข้อมูลที่ระบบเก็บ 'The system shall allow the patient to make a new appointment.'"),
        L("**Non-functional requirement (NFR):** behavioural properties and constraints, or **quality attributes**: operational, performance, security, usability, cultural and political.", "**Non-functional requirement (NFR):** คุณสมบัติเชิงพฤติกรรมและข้อจำกัด หรือ **quality attribute**: operational, performance, security, usability, cultural และ political"),
      ]},
      { code: `NFR type      about                                      example
Operational   physical/technical environment             shall operate on any web browser and
                                                         mobile; shall integrate with the
                                                         existing inventory system
Performance   speed, capacity, reliability               shall respond within 2 seconds;
                                                         shall receive inventory updates
                                                         every 15 minutes
Security      access control, protection                 shall allow only doctors to set
                                                         their availability
Cultural &    culture, law, politics                     shall comply with PDPA; shall
political                                                support Thai and English`, lang: "text" },
      { p: L(
        "FRs are usually **organised by feature** and numbered (1. Manage appointments → 1.1 make, 1.2 change, 1.3 cancel). An FR often leads to an NFR and vice versa: 'users can hand-draw pictures' (FR) → 'shall work with touch screens and styluses' (operability NFR). NFRs can be derived by decomposing a concern, as Sommerville does for safety: collision, derailment, personal accident → derailment from excess speed → 'the system shall detect and avoid excess speed'. The **requirements definition** is a text report listing FRs and NFRs in outline form, prioritised high/medium/low; it defines the system's **scope**.",
        "FR มัก **จัดกลุ่มตาม feature** และใส่เลข (1. Manage appointments → 1.1 make, 1.2 change, 1.3 cancel) FR มักนำไปสู่ NFR และกลับกัน: 'ผู้ใช้วาดรูปด้วยมือได้' (FR) → 'ต้องใช้กับหน้าจอสัมผัสและปากกาได้' (NFR ด้าน operability) NFR หาได้จากการแตก concern เหมือนที่ Sommerville ทำกับ safety: ชนกัน, ตกราง, อุบัติเหตุต่อบุคคล → ตกรางเพราะความเร็วเกิน → 'the system shall detect and avoid excess speed' ส่วน **requirements definition** คือรายงานที่ลิสต์ FR และ NFR เป็นโครงร่าง จัดลำดับสูง/กลาง/ต่ำ และกำหนด **ขอบเขต** ของระบบ",
      )},
      { h: L("Which NFRs matter for which systems (exam)", "NFR ไหนสำคัญกับระบบแบบไหน (ออกสอบ)") },
      { p: L(
        "The lecture uses Mairiza et al. (SAC 2010). The **most commonly considered NFRs** are performance, reliability, usability, security and maintainability:",
        "สไลด์ใช้งานของ Mairiza et al. (SAC 2010) **NFR ที่พิจารณากันบ่อยที่สุด** คือ performance, reliability, usability, security และ maintainability:",
      )},
      { code: `NFR              definition                                   attributes
Performance      provide appropriate performance relative to  response time, throughput, latency,
                 the resources used, under stated conditions  capacity, resource utilisation
Reliability      operate without failure and keep a level of  availability, fault tolerance,
                 performance under normal conditions over     recoverability, maturity,
                 a given period                               integrity, correctness
Usability        end-user interaction and the effort to       learnability, understandability,
                 learn, operate, prepare input, interpret     operability, attractiveness,
                 output                                       ease of use, user friendliness
Security         preventing unauthorised access to the        confidentiality, integrity,
                 system, programs and data                    availability, access control,
                                                              authentication
Maintainability  the capability to be modified: fix a defect, testability, modifiability,
                 improve or change                            analysability, changeability, stability`, lang: "text" },
      { p: L(
        "The exam slide is a Venn diagram of five **types of systems** and the NFRs relevant to each. Read from the diagram:",
        "สไลด์ที่ออกสอบเป็นแผนภาพ Venn ของ **ประเภทระบบ** ห้าแบบกับ NFR ที่เกี่ยวข้อง อ่านจากแผนภาพได้ดังนี้:",
      )},
      { code: `A Real-time   B Safety-critical   C Web   D Information systems   E Process-controlled

common to all five           performance, security, usability
A B D E                      reliability
A B E                        safety
A D E                        availability
A B C                        integrity
A B                          dependability
A E                          maintainability
A D                          accuracy, confidentiality, verifiability
C D                          interoperability, privacy
A only (real-time)           compatibility, completeness, conformance, extensibility,
                             installability, portability
B only (safety-critical)     communicativeness
C only (web)                 scalability
D only (information sys.)    provability, reusability, standardizability, traceability,
                             viability`, lang: "text" },
      { tip: L(
        "How to answer: name the system type, pick its distinctive NFRs, and justify each. A web system → **scalability** (traffic spikes), plus performance, security, usability, interoperability and privacy. A safety-critical system (medical, rail) → **safety**, **reliability** and **dependability**. Application-domain examples from the next slide: banking → accuracy, confidentiality, performance, security, usability; medical → confidentiality, integrity, privacy, reliability, **safety**, traceability; education → interoperability, performance, reliability, scalability, security, usability.",
        "วิธีตอบ: ระบุประเภทระบบ เลือก NFR ที่โดดเด่นของมัน แล้วให้เหตุผลทีละข้อ ระบบเว็บ → **scalability** (traffic พุ่ง) บวก performance, security, usability, interoperability และ privacy ระบบ safety-critical (การแพทย์ รถไฟ) → **safety**, **reliability** และ **dependability** ตัวอย่างตาม application domain จากสไลด์ถัดไป: ธนาคาร → accuracy, confidentiality, performance, security, usability; การแพทย์ → confidentiality, integrity, privacy, reliability, **safety**, traceability; การศึกษา → interoperability, performance, reliability, scalability, security, usability",
      )},
      { h: L("Writing requirements (ISO/IEC/IEEE 29148)", "การเขียน requirement (ISO/IEC/IEEE 29148)") },
      { list: [
        L("**shall** = mandatory requirement; **should** = preference; **may** = suggestion; is/are/was = descriptive text. Avoid **must** (can be misread).", "**shall** = requirement บังคับ, **should** = สิ่งที่อยากได้, **may** = ข้อเสนอแนะ, is/are/was = ข้อความบรรยาย และหลีกเลี่ยง **must** (ตีความผิดได้)"),
        L("Use **positive** statements (avoid 'shall not') and **active voice** (avoid 'shall be able to be selected').", "ใช้ประโยค **บอกเล่า** (เลี่ยง 'shall not') และ **active voice** (เลี่ยง 'shall be able to be selected')"),
      ]},
      { code: `[Condition] [Subject] [Action] [Object] [Constraint of action]

When signal x is received, the system shall set the signal-x-received bit within 2 seconds.
At sea state 1, the radar system shall detect targets at ranges out to 100 nautical miles.
The invoice system shall display pending customer invoices in ascending order of due date.`, lang: "text" },
      { p: L(
        "Constraints can apply to **all** requirements (UI theme, report format, every transaction within x seconds), to **one** requirement (the branch manager submits sales every 8 hours), or to **a set** (an ATM customer shall log in before any banking transaction).",
        "constraint ใช้ได้กับ requirement **ทั้งหมด** (theme ของ UI, รูปแบบรายงาน, ทุก transaction ภายใน x วินาที), กับ requirement **ข้อเดียว** (ผู้จัดการสาขาส่งยอดขายทุก 8 ชั่วโมง) หรือกับ **ชุด** requirement (ลูกค้า ATM ต้อง login ก่อนทำธุรกรรมใดๆ)",
      )},
      { h: L("Characteristics of good requirements", "ลักษณะของ requirement ที่ดี") },
      { code: `each requirement           the set of requirements
Necessary                  Complete
Implementation-free        Consistent (no contradictions, no duplicates,
  (what, not how)            same term for the same thing)
Unambiguous                Affordable (feasible within life-cycle constraints)
Consistent                 Bounded (doesn't go beyond what's needed)
Complete
Singular (one requirement, no "and")
Feasible
Traceable (unique ID; up to its source, down to later artifacts)
Verifiable (can prove the system meets it)`, lang: "text" },
      { warn: L(
        "Avoid unbounded or ambiguous terms: superlatives ('best', 'most'), subjective words ('user friendly', 'easy to use', 'cost effective'), vague pronouns ('it', 'this'), vague adverbs and adjectives ('almost always', 'significant', 'minimal'), open-ended terms ('provide support', 'but not limited to', 'as a minimum'), comparatives ('better than'), loopholes ('if possible', 'as appropriate') and incomplete references.",
        "เลี่ยงคำที่ไม่มีขอบเขตหรือกำกวม: คำขั้นสุด ('best', 'most'), คำตามความรู้สึก ('user friendly', 'easy to use', 'cost effective'), สรรพนามคลุมเครือ ('it', 'this'), คำวิเศษณ์คลุมเครือ ('almost always', 'significant', 'minimal'), คำปลายเปิด ('provide support', 'but not limited to', 'as a minimum'), คำเปรียบเทียบ ('better than'), ช่องโหว่ ('if possible', 'as appropriate') และการอ้างอิงไม่ครบ",
      )},
      { p: L(
        "Basic quality of a requirements spec: clear (unambiguous), complete, correct, consistent and a useful reference. Robust requirements describe what the product is to do, reduce effort, give a basis for cost and schedule estimates and for verification and validation, and make future evolution easier. Common problems: no access to the right users; missed, misinterpreted or over-specified requirements (do stakeholder analysis); requirements unknown at the start (iterate); users changing their minds (prototype, change management); difficulty verifying.",
        "คุณภาพพื้นฐานของ spec: ชัดเจน (ไม่กำกวม), ครบ, ถูกต้อง, สอดคล้อง และใช้อ้างอิงได้ requirement ที่ดีบอกว่าผลิตภัณฑ์ต้องทำอะไร ลด effort เป็นฐานประมาณต้นทุนและเวลา และฐานของ verification และ validation และทำให้พัฒนาต่อในอนาคตง่ายขึ้น ปัญหาที่พบบ่อย: เข้าถึง user ที่ถูกคนไม่ได้, requirement ตกหล่น ตีความผิด หรือละเอียดเกิน (ทำ stakeholder analysis), ยังไม่รู้ requirement ตอนเริ่ม (ทำแบบวนรอบ), user เปลี่ยนใจ (ทำ prototype และ change management), ตรวจสอบยาก",
      )},
      { summary: [
        L("Requirement = need + constraints + conditions. FR = what the system does/stores; NFR = quality and constraints.", "requirement = ความต้องการ + constraint + condition, FR = ระบบทำ/เก็บอะไร, NFR = คุณภาพและข้อจำกัด"),
        L("Top NFRs: performance, reliability, usability, security, maintainability.", "NFR หลัก: performance, reliability, usability, security, maintainability"),
        L("System type → NFRs: web = scalability; safety-critical = safety; all = performance, security, usability.", "ประเภทระบบ → NFR: web = scalability, safety-critical = safety, ทุกแบบ = performance, security, usability"),
        L("shall/should/may; positive, active; [Condition][Subject][Action][Object][Constraint].", "shall/should/may, ประโยคบอกเล่า active, [Condition][Subject][Action][Object][Constraint]"),
        L("Good: necessary, implementation-free, unambiguous, consistent, complete, singular, feasible, traceable, verifiable.", "ที่ดี: necessary, implementation-free, unambiguous, consistent, complete, singular, feasible, traceable, verifiable"),
      ]},
    ],
  },
  {
    section: REQ,
    title: L("Analysis strategies and gathering techniques", "กลยุทธ์การวิเคราะห์และเทคนิคเก็บ requirement"),
    blocks: [
      { p: L(
        "Analysts use **analysis strategies** to guide users to discover and explain their needs, and **gathering techniques** to collect the details. The eight strategies work within each approach: business process **automation**, **improvement** or **reengineering**.",
        "analyst ใช้ **กลยุทธ์การวิเคราะห์** เพื่อพาให้ user ค้นพบและอธิบายความต้องการ และใช้ **เทคนิคการเก็บ** เพื่อรวบรวมรายละเอียด กลยุทธ์แปดแบบใช้ได้ในทุกแนวทาง: **automation**, **improvement** หรือ **reengineering** ของกระบวนการธุรกิจ",
      )},
      { h: L("Eight analysis strategies", "กลยุทธ์การวิเคราะห์แปดแบบ") },
      { code: `1 Problem analysis       ask users for problems with the as-is system and how they'd solve
                          them; gives fixes (more space for the address field, a new report)
                          rather than opportunities; good for efficiency and ease of use
2 Root cause analysis    focus on the cause, not the symptom; list problems by priority,
                          trace causes (a cause tree), then find solutions
3 Duration analysis      time each step, compare the sum with the total elapsed time; a big
                          gap means hand-offs and idle waiting → integrate or parallelise steps
4 Activity-based costing cost of each step (direct: materials, labour; indirect: rent,
                          admin) → improve the costly steps
5 Informal benchmarking  study how successful organisations do the same process (visit
                          as a customer)
6 Outcome analysis       focus on the outcome the customer really wants (a repaired car,
                          not an insurance payment → contract repair shops)
7 Technology analysis    find technologies that could improve the process
8 Activity elimination   imagine removing each activity: how would it work without it?`, lang: "text" },
      { p: L(
        "Root cause example: the symptom is **frequent inventory stock-outs**. The quick fix (keep more stock) treats the symptom. The causes might be delays in order processing (late approval, slow vendor selection, delays sending orders), poor inventory control (late recording of sales or purchases received, infrequent reconciliation) or wrong reorder levels (reorder point or EOQ set too low).",
        "ตัวอย่าง root cause: อาการคือ **สินค้าขาดสต็อกบ่อย** การแก้แบบเร็ว (เก็บสต็อกเพิ่ม) แก้แค่อาการ สาเหตุอาจเป็นการสั่งซื้อล่าช้า (อนุมัติช้า เลือกผู้ขายช้า ส่ง order ช้า), การควบคุมสต็อกไม่ดี (บันทึกยอดขายหรือของเข้าช้า ตรวจนับไม่บ่อย) หรือระดับสั่งซื้อผิด (reorder point หรือ EOQ ต่ำไป)",
      )},
      { tip: L(
        "The lecture's exercise: apply a fitting strategy to design an early-warning system after the 28 March 2025 earthquake, so people learn about a crisis in time. Outcome analysis (people need to be safe, not just notified) and technology analysis (cell broadcast, push alerts) are natural choices; duration analysis exposes the delay between detection and the alert.",
        "แบบฝึกในสไลด์: ใช้กลยุทธ์ที่เหมาะสมออกแบบระบบเตือนภัยหลังแผ่นดินไหว 28 มีนาคม 2568 ให้ประชาชนรู้สถานการณ์ทันท่วงที outcome analysis (ประชาชนต้องปลอดภัย ไม่ใช่แค่ได้รับแจ้ง) และ technology analysis (cell broadcast, push alert) เหมาะโดยธรรมชาติ ส่วน duration analysis เผยช่วงเวลาระหว่างตรวจพบกับการแจ้งเตือน",
      )},
      { h: L("Gathering techniques", "เทคนิคการเก็บ requirement") },
      { p: L(
        "Gathering uncovers all requirements (late ones are costly to add) and builds users' support and trust. Sources: stakeholders (customers, end users, subject-matter experts, decision makers, marketing, engineering, product owners, suppliers, partners) and information (websites, domain knowledge, operational documents).",
        "การเก็บ requirement ช่วยให้เจอ requirement ทั้งหมด (ที่เจอช้าเพิ่มทีหลังแพง) และสร้างความร่วมมือและความไว้ใจจาก user แหล่งข้อมูล: stakeholder (ลูกค้า ผู้ใช้ปลายทาง ผู้เชี่ยวชาญ ผู้ตัดสินใจ การตลาด วิศวกร product owner ผู้ขาย พันธมิตร) และข้อมูล (เว็บไซต์ ความรู้ในโดเมน เอกสารการทำงาน)",
      )},
      { list: [
        L("**Interviews** (most popular): select interviewees across levels (senior managers, mid-level, staff, users) and make a schedule → design **open-ended, closed-ended and probing** questions → prepare (structured vs unstructured; anticipate answers) → conduct → write an **interview report** for the interviewee to check. Questioning can be **top-down** (general → specific) or **bottom-up**.", "**สัมภาษณ์** (นิยมที่สุด): เลือกผู้ให้สัมภาษณ์หลายระดับ (ผู้บริหารระดับสูง ระดับกลาง พนักงาน ผู้ใช้) และทำตาราง → ออกแบบคำถาม **ปลายเปิด ปลายปิด และเจาะลึก (probing)** → เตรียมตัว (แบบมีโครงสร้างหรือไม่มี, คาดคำตอบ) → สัมภาษณ์ → เขียน **interview report** ให้ผู้ให้สัมภาษณ์ตรวจ การถามทำได้แบบ **top-down** (กว้าง → เจาะจง) หรือ **bottom-up**"),
        L("**JAD (Joint Application Development):** a facilitated meeting of 10–20 users plus 1–2 scribes, usually off-site, for hours to weeks (often 5–10 days over 3 weeks). The **facilitator guides but doesn't participate**; sessions are carefully planned, use open-ended questions, proceed top-down and produce analysis deliverables. Can be electronic and anonymous, which reduces group problems, and remote.", "**JAD (Joint Application Development):** การประชุมที่มี facilitator นำ ผู้ใช้ 10–20 คนกับผู้จดบันทึก 1–2 คน มักนอกสถานที่ ใช้เวลาเป็นชั่วโมงถึงสัปดาห์ (มัก 5–10 วันในช่วง 3 สัปดาห์) **facilitator นำแต่ไม่ร่วมออกความเห็น** session วางแผนอย่างดี ใช้คำถามปลายเปิด ไล่แบบ top-down และได้ผลงานการวิเคราะห์ ทำแบบอิเล็กทรอนิกส์และไม่ระบุตัวตนได้ ซึ่งลดปัญหาในกลุ่ม และทำทางไกลได้"),
        L("**Questionnaires:** for large numbers of people, both facts and opinions, and people outside the organisation. Response rates are typically **< 50% on paper, < 30% on the web**; use representative samples, remove ambiguity, separate facts from opinions, and boost response (explain why, set a deadline, offer an incentive or a summary, hand it out personally).", "**แบบสอบถาม:** ใช้กับคนจำนวนมาก ได้ทั้งข้อเท็จจริงและความเห็น และใช้กับคนนอกองค์กร อัตราตอบกลับปกติ **< 50% แบบกระดาษ, < 30% บนเว็บ** ใช้กลุ่มตัวอย่างที่เป็นตัวแทน ตัดความกำกวม แยกข้อเท็จจริงจากความเห็น และเพิ่มอัตราตอบ (อธิบายเหตุผล กำหนดเส้นตาย ให้ของรางวัลหรือสรุปผล แจกด้วยตัวเอง)"),
        L("**Document analysis:** learn the as-is system from forms, reports, memos, policy and training manuals, org charts and UIs; look for users' own added forms and **unused** forms or fields. Documents may be missing or out of date.", "**วิเคราะห์เอกสาร:** เรียนรู้ระบบ as-is จากแบบฟอร์ม รายงาน memo คู่มือนโยบายและการอบรม ผังองค์กร และ UI มองหาแบบฟอร์มที่ user ทำเพิ่มเอง และแบบฟอร์มหรือ field ที่ **ไม่ได้ใช้** เอกสารอาจไม่มีหรือไม่ทันสมัย"),
        L("**Observation:** checks what people actually do (they don't remember everything); behaviour changes when watched, so keep a low profile and don't forget periodic (weekly, monthly, annual) activities.", "**สังเกต:** ตรวจว่าคนทำจริงอย่างไร (เขาจำไม่ได้ทุกอย่าง) พฤติกรรมเปลี่ยนเมื่อถูกจ้อง จึงต้องทำตัวให้ไม่เด่น และอย่าลืมงานตามรอบ (รายสัปดาห์ เดือน ปี)"),
      ]},
      { p: L(
        "Combine techniques. Document analysis and observation need the least training; **JAD is the most challenging**. Alternatives: brainstorming (discovery phase), focus groups (up to ~10 demographically similar people), interface analysis (interfaces between systems, limits and interoperability), throwaway prototypes (wireframes) and use cases. Tools: Excel/Word, Jira, Monday.com, Notion, Caliber, Jama, draw.io.",
        "ใช้หลายเทคนิคร่วมกัน วิเคราะห์เอกสารและสังเกตใช้การฝึกน้อยที่สุด **JAD ยากที่สุด** ทางเลือกอื่น: brainstorming (ช่วงค้นหา), focus group (คนคล้ายกันราว 10 คน), interface analysis (interface ระหว่างระบบ ข้อจำกัด และการทำงานร่วมกัน), throwaway prototype (wireframe) และ use case เครื่องมือ: Excel/Word, Jira, Monday.com, Notion, Caliber, Jama, draw.io",
      )},
      { h: L("Alternative documentation: concept maps and user stories", "เอกสารแบบอื่น: concept map และ user story") },
      { p: L(
        "A **concept map** shows meaningful relationships between a small number of key concepts, not limited to a hierarchy; it gets hard to read with too many concepts, so combine it with text. **User stories** (agile) capture one requirement from the user's point of view on a story card:",
        "**concept map** แสดงความสัมพันธ์ระหว่างแนวคิดหลักจำนวนไม่มาก ไม่จำกัดเป็นลำดับชั้น ถ้ามีแนวคิดมากไปจะอ่านยาก จึงใช้คู่กับข้อความ ส่วน **user story** (agile) เก็บ requirement หนึ่งข้อจากมุมผู้ใช้บน story card:",
      )},
      { code: `As a <role>, I want <goal> so that <benefit>.

Functional      As a secretary, I want to schedule appointments for our patients
                so that we can meet their needs.
Non-functional  As a secretary, I want to print the daily schedule wirelessly
                so that printing can be done anywhere.

Formal story card
  ID 173   As a student I want to purchase a parking pass so that I can drive to school.
  Priority: Should have (MoSCoW: Must / Should / Could / Won't)    Story points: 3
  Acceptance criteria
    - one pass for one month is issued at a time
    - no pass if the payment isn't sufficient
    - the buyer must be a currently enrolled student

theme ⊃ epic ⊃ user story ⊃ task`, lang: "text" },
      { p: L(
        "Stories go in a feature list (Scrum's product backlog), prioritised by importance, risk and effort. A **story point** is an arbitrary measure of effort influenced by the amount of work, complexity, risk and uncertainty.",
        "story ถูกใส่ใน feature list (product backlog ของ Scrum) จัดลำดับตามความสำคัญ ความเสี่ยง และ effort ส่วน **story point** คือหน่วยวัด effort ที่กำหนดเอง ขึ้นกับปริมาณงาน ความซับซ้อน ความเสี่ยง และความไม่แน่นอน",
      )},
      { h: L("System proposal", "System proposal") },
      { p: L(
        "Combines everything from planning and analysis: **executive summary** (critical information for busy executives), system request, workplan, feasibility analysis, requirements definition, and the current models of the system (which keep evolving).",
        "รวมทุกอย่างจากการวางแผนและการวิเคราะห์: **executive summary** (ข้อมูลสำคัญสำหรับผู้บริหารที่มีเวลาน้อย), system request, workplan, feasibility analysis, requirements definition และโมเดลของระบบในตอนนั้น (ซึ่งจะพัฒนาต่อไปอีก)",
      )},
      { summary: [
        L("Strategies: problem, root cause, duration, activity-based costing, benchmarking, outcome, technology, activity elimination.", "กลยุทธ์: problem, root cause, duration, activity-based costing, benchmarking, outcome, technology, activity elimination"),
        L("Techniques: interviews, JAD, questionnaires, document analysis, observation (combine them).", "เทคนิค: สัมภาษณ์, JAD, แบบสอบถาม, วิเคราะห์เอกสาร, สังเกต (ใช้ร่วมกัน)"),
        L("JAD: facilitator doesn't participate; hardest technique. Questionnaire response < 50% paper, < 30% web.", "JAD: facilitator ไม่ร่วมออกความเห็น เป็นเทคนิคที่ยากที่สุด แบบสอบถามตอบกลับ < 50% กระดาษ, < 30% เว็บ"),
        L("User story: As a…, I want…, so that… + acceptance criteria + priority + story points.", "user story: As a…, I want…, so that… + acceptance criteria + priority + story point"),
      ]},
    ],
  },
  {
    section: REQ,
    title: L("Use case diagrams and descriptions", "Use case diagram และ use case description"),
    blocks: [
      { p: L(
        "The **functional model** turns requirements into use cases. Models are **logical**: independent of how they're implemented. A **use case** shows how a business system interacts with its environment: a complete, useful unit of functionality performed by the subject together with one or more actors, yielding an observable result of value. UML diagrams split into a **static (structural)** view (classes, attributes, relationships) and a **dynamic (behavioral)** view (collaborations and state changes).",
        "**functional model** แปลง requirement เป็น use case โมเดลเป็นแบบ **logical**: ไม่ขึ้นกับวิธี implement **use case** แสดงว่าระบบธุรกิจโต้ตอบกับสภาพแวดล้อมอย่างไร: หน่วยของฟังก์ชันที่ครบและมีประโยชน์ ซึ่ง subject ทำร่วมกับ actor หนึ่งตัวขึ้นไป และให้ผลลัพธ์ที่มีคุณค่าที่สังเกตได้ แผนภาพ UML แบ่งเป็นมุม **static (structural)** (class, attribute, ความสัมพันธ์) และมุม **dynamic (behavioral)** (การทำงานร่วมกันและการเปลี่ยนสถานะ)",
      )},
      { h: L("Diagram elements", "องค์ประกอบของแผนภาพ") },
      { code: `             ┌──────── Appointment System ────────┐   ← system boundary + name
  Patient    │                                     │
   (actor)───┼──── ( Make Appointment ) ·····«include»·····▶ ( Verify Patient )
             │            ▲                        │
             │     «extend» : extension point      │
             │   ( Update Patient Info )           │
  Doctor ────┼──── ( Record Availability )         │
             └─────────────────────────────────────┘
use case name = verb + noun ("Wash Clothes", "Check Out Item", "Find Goods")`, lang: "text" },
      { list: [
        L("**Actor:** a **role**, not a specific person, that gives input to or receives output from the system: a human, machine, external system, organisational unit or sensor. Actors can be **generalised** (a specialised actor can stand in for the general one).", "**Actor:** **บทบาท** ไม่ใช่คนเฉพาะ ที่ให้ข้อมูลหรือรับผลจากระบบ: คน เครื่องจักร ระบบภายนอก หน่วยงาน หรือ sensor actor **generalise** ได้ (actor ที่เฉพาะกว่าใช้แทน actor ทั่วไปได้)"),
        L("**Association:** a line between actor and use case. No arrowhead = two-way flow; solid arrowhead = one-way. Multiplicity can be shown.", "**Association:** เส้นระหว่าง actor กับ use case ไม่มีหัวลูกศร = ไหลสองทาง หัวลูกศรทึบ = ทางเดียว และแสดง multiplicity ได้"),
        L("**«include»:** the base use case **always** incorporates the included one; it factors out common behaviour (Update Grade and Generate Grade Report both include Verify Student ID). Arrow points to the included use case.", "**«include»:** use case หลัก **รวม** use case ที่ถูก include **เสมอ** ใช้แยกพฤติกรรมที่ใช้ร่วมกัน (Update Grade และ Generate Grade Report ต่าง include Verify Student ID) ลูกศรชี้ไปที่ use case ที่ถูก include"),
        L("**«extend»:** **optional** extra behaviour. The base is complete on its own; the extension depends on the base and attaches at an **extension point**. Arrow points from the extension **to the base**.", "**«extend»:** พฤติกรรมเสริมที่ **ไม่บังคับ** use case หลักครบในตัวเอง ส่วนที่ extend ขึ้นกับ use case หลักและเกาะที่ **extension point** ลูกศรชี้จากส่วน extend **ไปหา use case หลัก**"),
        L("**Generalization:** a specialised use case inherits the actors, behaviour and meaning of the general one and may add or override (Place Order → Place Phone Order, Place Internet Order).", "**Generalization:** use case ที่เฉพาะกว่าสืบทอด actor พฤติกรรม และความหมายของ use case ทั่วไป และเพิ่มหรือแทนที่ได้ (Place Order → Place Phone Order, Place Internet Order)"),
        L("**Package** groups related use cases; **comment** notes attach explanations.", "**Package** จัดกลุ่ม use case ที่เกี่ยวกัน และ **comment** แนบคำอธิบาย"),
      ]},
      { h: L("Finding actors and use cases", "หา actor และ use case") },
      { p: L(
        "Actors: who uses the main functions, who needs support for daily tasks, who maintains and administers the system, which hardware devices and external systems does it deal with, who cares about its results? Use cases, for each actor: what functions does it need, does it create/read/update/delete information, does it need notifying of events or notify the system, could its daily work be simplified?",
        "หา actor: ใครใช้ฟังก์ชันหลัก ใครต้องการระบบช่วยงานประจำวัน ใครดูแลและบริหารระบบ ระบบต้องจัดการอุปกรณ์ hardware และระบบภายนอกอะไร ใครสนใจผลลัพธ์ของระบบ หา use case สำหรับแต่ละ actor: ต้องการฟังก์ชันอะไร ต้องสร้าง/อ่าน/แก้/ลบข้อมูลไหม ต้องได้รับแจ้งเหตุการณ์หรือแจ้งระบบไหม งานประจำวันของเขาง่ายขึ้นได้ไหม",
      )},
      { code: `four types of actors
Primary business actor   benefits most from the use case        employee receiving a paycheck
Primary system actor     directly interacts to trigger it       bank teller entering a deposit
External server actor    responds to the use case's request     credit bureau authorising a charge
External receiver actor  receives value/output but isn't primary  warehouse receiving a shipment order`, lang: "text" },
      { h: L("Use case levels (Cockburn)", "ระดับของ use case (Cockburn)") },
      { code: `summary goal   cloud (white)  enterprise level, 4–5 for a whole organisation (sell goods)
               kite  (white)  business unit level (register students, make a reservation)
user goal      sea   (blue)   what users care about; one person, one sitting (buy a ticket)
subfunction    fish  (indigo) detailed sub-steps (log in, pay fees, choose a class)
               clam  (black)  most detailed (validate login, insert an order line)`, lang: "text" },
      { p: L(
        "Creating a diagram: review the requirements definition → identify the subject's boundary, primary actors and their goals, business processes and major use cases → review the set, splitting or combining to the right size, and add missing ones → place use cases and actors → draw the boundary → add associations.",
        "การสร้างแผนภาพ: ทบทวน requirements definition → ระบุขอบเขตของ subject, primary actor และเป้าหมาย, กระบวนการธุรกิจ และ use case หลัก → ทบทวนทั้งชุด แยกหรือรวมให้ขนาดพอดี และเพิ่มที่ขาด → วาง use case และ actor → วาดขอบเขต → เพิ่ม association",
      )},
      { h: L("Use case description", "Use case description") },
      { code: `Overview
  Name                verb–noun phrase (Make Old Patient Appointment)
  ID                  for tracing design decisions back to requirements
  Type                overview or detail × essential or real
  Primary actor       who starts it
  Brief description
  Importance level    for prioritising releases
  Stakeholders        who has an interest
  Trigger             external (customer places an order, fire alarm rings)
                      or temporal (book overdue, time to pay the bill)
Relationships         association · include · extend · generalization
Flow of events
  Normal flow         the usual steps
  Sub-flows           decomposed normal steps (or separate included use cases)
  Alternate/exceptional flows  numbered against the step they branch from (3a, 4a)`, lang: "text" },
      { code: `                 Overview                           Detail
Essential   high-level, implementation-free,   all parts incl. flow of events, still
            only overview + relationships      implementation-free ("receptionist
                                               matches the patient's desired time")
Real        high-level but tied to the         detailed and tied to the technology
            technology                         ("receptionist clicks Find Slot")`, lang: "text" },
      { p: L(
        "Writing the flow: write each step as **Subject–Verb–Direct object (–Preposition–Indirect object)**, an **SVDPI sentence**: 'The patient contacts the office regarding an appointment.' (The nouns later suggest classes: Patient, Office, Appointment.) Make clear who initiates and who receives; write from an **independent observer's** view; keep steps a similar size; apply **KISS** with sub-flows; write the alternate flows; review with users; look for include/extend/generalization opportunities; repeat.",
        "การเขียน flow: เขียนแต่ละขั้นเป็น **Subject–Verb–Direct object (–Preposition–Indirect object)** หรือ **ประโยค SVDPI**: 'The patient contacts the office regarding an appointment.' (คำนามจะกลายเป็น class ทีหลัง: Patient, Office, Appointment) บอกให้ชัดว่าใครเริ่มใครรับ เขียนจากมุม **ผู้สังเกตภายนอก** ให้ขั้นมีขนาดใกล้กัน ใช้หลัก **KISS** ด้วย sub-flow เขียน alternate flow ทบทวนกับ user มองหาโอกาสใช้ include/extend/generalization แล้ววนซ้ำ",
      )},
      { summary: [
        L("Diagram: actors (roles), use cases (verb–noun), boundary, associations.", "แผนภาพ: actor (บทบาท), use case (กริยา–นาม), boundary, association"),
        L("include = always, common behaviour, arrow to included; extend = optional, arrow to base.", "include = เสมอ พฤติกรรมร่วม ลูกศรชี้ไปตัวที่ถูก include, extend = ไม่บังคับ ลูกศรชี้ไปตัวหลัก"),
        L("Actor types: primary business, primary system, external server, external receiver.", "ประเภท actor: primary business, primary system, external server, external receiver"),
        L("Levels: cloud, kite (summary) · sea (user goal) · fish, clam (subfunction).", "ระดับ: cloud, kite (summary) · sea (user goal) · fish, clam (subfunction)"),
        L("Description: overview, relationships, normal/sub/alternate flows; SVDPI steps.", "description: overview, relationship, normal/sub/alternate flow, ขั้นแบบ SVDPI"),
      ]},
    ],
  },
  {
    section: REQ,
    title: L("Activity diagrams and class diagrams", "Activity diagram และ class diagram"),
    blocks: [
      { h: L("Business process modeling with activity diagrams", "ทำโมเดลกระบวนการธุรกิจด้วย activity diagram") },
      { p: L(
        "An **activity diagram** shows the sequence of activities in a business process. It communicates the analyst's understanding to users, is abstract, models behaviour **independent of objects**, and works for any process: a high-level workflow across many use cases or the detail of one.",
        "**activity diagram** แสดงลำดับกิจกรรมในกระบวนการธุรกิจ ใช้สื่อความเข้าใจของ analyst กับ user เป็นแบบนามธรรม ทำโมเดลพฤติกรรม **โดยไม่ขึ้นกับ object** และใช้ได้กับทุกกระบวนการ: workflow ระดับสูงที่ครอบหลาย use case หรือรายละเอียดของ use case เดียว",
      )},
      { code: `●            initial node (one, at the top or top-left)
◉            final activity node: the whole activity ends (usually bottom or bottom-right)
⊗            final flow node: one path ends, other parallel paths continue
( Action )   a simple, non-decomposable step; named verb + noun
( Activity ) a set of actions that can be decomposed further
[ Object ]   an object flowing into or out of an action (object flow, dashed in some tools)
──▶          control flow
◇            decision (with mutually exclusive [guard conditions]) / merge
═══          fork (start parallel paths) / join (wait for all of them); after a fork, a join
swimlanes    columns/rows per actor or business unit; most important one top or left`, lang: "text" },
      { p: L(
        "Creating one: choose a business process for the scope → review the requirements definition, use case diagram and other documents → identify activities and connect them with control flows, object flows and nodes → identify decisions and parallelism → draw it, minimising crossing lines and laying out left-to-right and/or top-to-bottom.",
        "การสร้าง: เลือกกระบวนการธุรกิจเพื่อกำหนดขอบเขต → ทบทวน requirements definition, use case diagram และเอกสารอื่น → หากิจกรรมแล้วเชื่อมด้วย control flow, object flow และ node → หาจุดตัดสินใจและงานที่ทำขนานกัน → วาด โดยให้เส้นตัดกันน้อยที่สุดและเรียงซ้ายไปขวาและ/หรือบนลงล่าง",
      )},
      { h: L("Structural modeling", "Structural modeling") },
      { p: L(
        "**Functional models** show behaviour from outside; **structural models** show the objects in the problem domain and their relationships: **people** (tourist), **places** (place to visit), **things** (ticket). They're built iteratively: first a **conceptual model** in analysis (logical organisation, no storage details), later a **design model** reflecting databases, files and code. The aim is to discover the key data in the problem domain using its own vocabulary.",
        "**functional model** แสดงพฤติกรรมจากภายนอก ส่วน **structural model** แสดง object ในโดเมนของปัญหาและความสัมพันธ์: **คน** (นักท่องเที่ยว), **สถานที่** (ที่เที่ยว), **สิ่งของ** (ตั๋ว) สร้างแบบวนรอบ: เริ่มจาก **conceptual model** ตอนวิเคราะห์ (โครงสร้างเชิงตรรกะ ไม่มีรายละเอียดการเก็บ) แล้วค่อยเป็น **design model** ที่สะท้อน database ไฟล์ และโค้ด เป้าหมายคือหาข้อมูลสำคัญในโดเมนด้วยคำศัพท์ของโดเมนนั้นเอง",
      )},
      { list: [
        L("**Class:** a template for instances of people, places or things. **Attributes** describe an object's state; **operations** are what it can do.", "**Class:** แม่แบบของ instance ที่เป็นคน สถานที่ หรือสิ่งของ **attribute** บรรยายสถานะของ object ส่วน **operation** คือสิ่งที่มันทำได้"),
        L("**Concrete** classes create objects (Employee, Customer); **abstract** classes are useful generalisations that don't exist on their own (Person). At this stage focus on **domain classes**, not UI, data-structure or file classes.", "class **concrete** ใช้สร้าง object (Employee, Customer) ส่วน class **abstract** เป็น generalisation ที่มีประโยชน์แต่ไม่มีอยู่จริงโดยลำพัง (Person) ช่วงนี้เน้น **domain class** ไม่ใช่ class ของ UI, data structure หรือไฟล์"),
        L("**Visibility:** **+ public** (all classes), **− private** (only the class itself), **# protected** (the class and its descendants). Omit constructors, destructors, getters and setters to avoid clutter; show only domain operations.", "**Visibility:** **+ public** (ทุก class), **− private** (เฉพาะ class นั้น), **# protected** (class นั้นและลูกหลาน) ไม่ต้องใส่ constructor destructor getter setter เพื่อไม่ให้รก ใส่เฉพาะ operation ของโดเมน"),
      ]},
      { code: `relationship    meaning                    notation                     example
Generalization  "a-kind-of" (inheritance)  hollow triangle at parent    Employee is a-kind-of Person
Aggregation     "a-part-of" / "has-parts"  hollow diamond at whole      Department has Employees
                part can exist apart or in several wholes
Composition     strong aggregation: whole  filled diamond at whole      Order has OrderLines
                creates/destroys parts, part belongs to exactly one whole
Association     any other relationship     plain line + verb phrase,    Patient schedules
                                           ▶ shows reading direction    Appointment
Association     attributes of the          dashed line to the           Student–Course → Grade
class           relationship itself (common for many-to-many)          Illness–Symptom → Treatment
Recursive       a class related to itself                               Employee manages Employee

multiplicity  1 (=1..1) · 0..1 · * (=0..*) · 1..* · 2..4`, lang: "text" },
      { p: L(
        "Simplify big diagrams: show only concrete classes, or use a **view** (only the classes for one use case, only one relationship type, or only class names/attributes), or group classes into packages.",
        "ทำแผนภาพใหญ่ให้ง่ายขึ้น: แสดงเฉพาะ concrete class หรือใช้ **view** (เฉพาะ class ของ use case เดียว, เฉพาะความสัมพันธ์แบบเดียว, หรือแค่ชื่อ class/attribute) หรือจัดกลุ่ม class เป็น package",
      )},
      { h: L("Finding classes: four approaches", "หา class: สี่วิธี") },
      { p: L(
        "**1. Textual analysis** (Abbott 1983), run on use case descriptions. It's mechanical and imperfect, but a good first cut:",
        "**1. Textual analysis** (Abbott 1983) ทำบน use case description เป็นวิธีเชิงกลไกและไม่สมบูรณ์ แต่เป็นจุดเริ่มที่ดี:",
      )},
      { code: `part of speech      model component            example
proper noun         instance (object)          Alice, Ace of hearts
common noun         class (or attribute)       FieldOfficer, PlayingCard, Value
collective noun     class made of other objects  a team of students
doing verb          operation                  creates, submits, shuffles
being verb          inheritance                is a kind of, is one of either
having verb         aggregation/composition    has, consists of, includes
modal verb          constraint                 must be
adjective           helps identify an attribute  a yellow ball (→ color)`, lang: "text" },
      { list: [
        L("**2. Brainstorming:** a facilitator asks the team and users to list objects they experience (Doctor, Nurse, Receptionist, Appointment, Illness, Treatment, Prescription, Insurance card, Medical record); then they discuss which to keep and assign attributes, operations and relationships in a second round.", "**2. Brainstorming:** facilitator ให้ทีมและ user ลิสต์ object ที่เจอ (Doctor, Nurse, Receptionist, Appointment, Illness, Treatment, Prescription, Insurance card, Medical record) แล้วคุยกันว่าจะเก็บตัวไหน และกำหนด attribute operation ความสัมพันธ์ในรอบที่สอง"),
        L("**3. Common object lists:** physical things (book, desk), **incidents** (meeting, flight, accident), **roles** (doctor, patient), **interactions** (appointment, sale, reservation), places, organisational units, procedures.", "**3. Common object list:** สิ่งของ (หนังสือ, โต๊ะ), **เหตุการณ์** (ประชุม, เที่ยวบิน, อุบัติเหตุ), **บทบาท** (หมอ, คนไข้), **ปฏิสัมพันธ์** (นัดหมาย, การขาย, การจอง), สถานที่, หน่วยงาน, ขั้นตอน"),
        L("**4. Patterns:** reusable groups of collaborating classes from experts. **Analysis patterns** (Fowler, Coad): Party–Transaction–Product; **Account** (a quantity plus an entry for every change: deposits and withdrawals, stock in and out); **Accounting Transaction** (double entry: every withdrawal balanced by a deposit). Merge patterns to model sales orders or clinic scheduling.", "**4. Pattern:** กลุ่ม class ที่ทำงานร่วมกันซึ่งผู้เชี่ยวชาญทำไว้ให้ใช้ซ้ำ **Analysis pattern** (Fowler, Coad): Party–Transaction–Product; **Account** (ปริมาณบวกรายการทุกครั้งที่เปลี่ยน: ฝาก ถอน, ของเข้า ของออก); **Accounting Transaction** (บัญชีคู่: ทุกการถอนต้องสมดุลกับการฝาก) รวม pattern เพื่อทำโมเดลใบสั่งขายหรือการนัดหมายคลินิก"),
      ]},
      { h: L("Entity–Control–Boundary (ECB) pattern", "Entity–Control–Boundary (ECB) pattern") },
      { code: `«boundary»  system boundary: UI screens (front-end, e.g. MarketingCampaignForm)
            or interfaces to external systems/devices (back-end, e.g. BudgetSystem)
«control»   the flow of one scenario, gluing other classes; business logic;
            one per use case (or per actor in a use case), lives as long as the use case
            e.g. CreateMarketingCampaignControl, MakeAppointmentControl
«entity»    information the system keeps, usually persistent (Customer, Prescription,
            Menu, Ticket); behaviour organised around that data

allowed associations: actor–boundary, boundary–control, control–entity,
                      control–control, entity–entity
(no actor–entity, no boundary–entity: everything goes through a control)`, lang: "text" },
      { p: L(
        "Finding ECB classes: run textual analysis on the scenario; things the system keeps track of → **entity**; interface artifacts, data entry, notices to actors → **boundary**; procedures the system tracks → **control**. Then **role-play** the use cases (team members act as actors and objects, walking through each step) to find missing objects, attributes and operations.",
        "หา class แบบ ECB: ทำ textual analysis บน scenario สิ่งที่ระบบต้องติดตาม → **entity** ส่วนติดต่อ การกรอกข้อมูล ข้อความแจ้ง actor → **boundary** ขั้นตอนที่ระบบติดตาม → **control** จากนั้น **role-play** use case (สมาชิกทีมเล่นเป็น actor และ object เดินทีละขั้น) เพื่อหา object attribute และ operation ที่ขาด",
      )},
      { code: `Steps to a class diagram
1  textual analysis on use case descriptions
2  apply it to every flow of events written as SVDPI sentences
3  identify classes (entity, boundary, control)
4  attributes of each class
5  responsibilities → operations
6  relationships with collaborators
7  add visibility and multiplicity
8  review: remove unnecessary classes, attributes, operations, relationships
9  incorporate patterns
10 validate: keep use case diagrams, descriptions and class diagram consistent`, lang: "text" },
      { summary: [
        L("Activity diagram: initial/final nodes, actions, object flows, decision/merge, fork/join, swimlanes.", "activity diagram: initial/final node, action, object flow, decision/merge, fork/join, swimlane"),
        L("Class diagram: + public, − private, # protected; generalization, aggregation, composition, association (class).", "class diagram: + public, − private, # protected, generalization, aggregation, composition, association (class)"),
        L("Composition = whole owns parts' life, one whole only; aggregation = parts can exist apart.", "composition = ตัวรวมคุมอายุของส่วนย่อยและมีได้ตัวเดียว, aggregation = ส่วนย่อยอยู่แยกได้"),
        L("Find classes: textual analysis (nouns → classes, verbs → operations), brainstorming, common object lists, patterns.", "หา class: textual analysis (คำนาม → class, กริยา → operation), brainstorming, common object list, pattern"),
        L("ECB: boundary (UI/external), control (one per use case), entity (persistent data).", "ECB: boundary (UI/ระบบภายนอก), control (หนึ่งตัวต่อ use case), entity (ข้อมูลถาวร)"),
      ]},
    ],
  },
  {
    section: REQ,
    title: L("Sequence diagrams and user interface design", "Sequence diagram และการออกแบบ user interface"),
    blocks: [
      { p: L(
        "**Behavioral models** describe the system's internal behaviour. Two kinds: **interaction diagrams** (sequence diagrams) showing how objects collaborate to deliver a use case, and **behavioral state machines** showing changes in data (self-study). Building them is iterative and often changes the other models.",
        "**behavioral model** บรรยายพฤติกรรมภายในของระบบ มีสองแบบ: **interaction diagram** (sequence diagram) แสดงว่า object ทำงานร่วมกันอย่างไรเพื่อให้ได้ use case และ **behavioral state machine** แสดงการเปลี่ยนแปลงของข้อมูล (ศึกษาเอง) การสร้างเป็นแบบวนรอบและมักทำให้โมเดลอื่นเปลี่ยนด้วย",
      )},
      { h: L("Sequence diagrams", "Sequence diagram") },
      { p: L(
        "A sequence diagram shows the objects in **one use case** and the **time-ordered messages** between them (a message = a call telling an object to run one of its behaviours). A **generic** diagram shows all scenarios of a use case; an **instance** diagram shows one scenario (the most common choice).",
        "sequence diagram แสดง object ใน **use case เดียว** และ **ข้อความที่เรียงตามเวลา** ระหว่างกัน (message = การเรียกให้ object ทำพฤติกรรมหนึ่ง) แผนภาพแบบ **generic** แสดงทุก scenario ของ use case ส่วนแบบ **instance** แสดง scenario เดียว (ใช้บ่อยที่สุด)",
      )},
      { code: `aPatient:Patient   :UnpaidBill   :Appointment
      │                  │              │          lifeline = dashed line down
      ┃ RequestAppt(name, address)       │          activation (execution occurrence)
      ┃────────────────▶ ┃              │            = thin box on the lifeline
      ┃                  ┃ [aPatient exists] LookUpBills()   ← guard condition
      ┃                  ┃──────────────▶             │
      ┃                  ┃  «create» ──────────────▶ ┌──────────┐ object created here
      ┃ ◀ - - - - - - - -┃                            │          │
      │                  X  destroyed: lifeline ends   └──────────┘

──▶ (filled head)  synchronous call: sender waits for the response
──> (open head)    asynchronous: sender carries on without waiting
◀- - -             return (omit unless it adds information)
message to self    overlapping activation on the same lifeline`, lang: "text" },
      { code: `combined fragments (boxes spanning the lifelines involved)
opt [cond]        option: runs only if the condition holds
alt [a] / [else]  alternatives
par               parallel
loop(5,10)        loop min 5, max 10 times; loop(10) exactly 10; loop potentially infinite
break             exceptional scenario instead of the rest of the enclosing fragment
ref               interaction use: reuse another diagram to simplify`, lang: "text" },
      { p: L(
        "Building one: set the context (usually one scenario of a use case) → identify the actors and objects (from the functional and structural models), named consistently (Patient actor and Patient object) → put the **initiator at the far left**; name multiple objects of one class (aStudent1:Student) → set lifelines → add messages top-to-bottom, left-to-right, with parameters in parentheses, labels near the arrowhead, obvious returns omitted → add activations → **validate** that every step of the process appears. Combined fragments can span lifelines: the Borrow Books example loops over each book, checking the student ID against the registrar's database and the book account.",
        "การสร้าง: กำหนดบริบท (มักเป็น scenario เดียวของ use case) → หา actor และ object (จาก functional และ structural model) ตั้งชื่อให้ตรงกัน (actor Patient กับ object Patient) → วาง **ผู้เริ่มไว้ซ้ายสุด** ตั้งชื่อ object หลายตัวของ class เดียว (aStudent1:Student) → วาด lifeline → เพิ่ม message บนลงล่าง ซ้ายไปขวา ใส่ parameter ในวงเล็บ ป้ายชื่ออยู่ใกล้หัวลูกศร ไม่ต้องใส่ return ที่ชัดอยู่แล้ว → ใส่ activation → **ตรวจสอบ** ว่าทุกขั้นของกระบวนการอยู่ครบ combined fragment ครอบหลาย lifeline ได้: ตัวอย่าง Borrow Books วน loop ทีละเล่ม ตรวจบัตรนิสิตกับ database ของสำนักทะเบียนและบัญชีการยืม",
      )},
      { h: L("User interface design", "การออกแบบ user interface") },
      { p: L(
        "Principles from the lecture: **layout** (areas for navigation, status and work, in a consistent arrangement), **content awareness** (users always know where they are and what data they see), **aesthetics** (enough white space, readable fonts and colours), **user experience** (tasks done quickly), **consistency** (the same things look and behave the same everywhere, including forms and reports) and **minimising user effort** (e.g. the three-clicks rule).",
        "หลักการในสไลด์: **layout** (มีพื้นที่สำหรับ navigation สถานะ และงาน จัดเรียงสม่ำเสมอ), **content awareness** (ผู้ใช้รู้ตลอดว่าอยู่ตรงไหนและกำลังดูข้อมูลอะไร), **aesthetics** (มีช่องว่างพอ ฟอนต์และสีอ่านง่าย), **user experience** (ทำงานได้เร็ว), **consistency** (สิ่งเดียวกันหน้าตาและพฤติกรรมเหมือนกันทุกที่ รวมฟอร์มและรายงาน) และ **ลดความพยายามของผู้ใช้** (เช่นกฎสามคลิก)",
      )},
      { p: L(
        "**Interface standards design** fixes the basic elements common across screens: the **interface metaphor** (a real-world concept the UI imitates, e.g. a shopping cart), **objects** (the things users act on, e.g. a book, an order), **actions** (verbs like Buy, Search) and **icons**.",
        "**Interface standards design** กำหนดองค์ประกอบพื้นฐานที่ใช้ร่วมกันทุกหน้าจอ: **interface metaphor** (แนวคิดในโลกจริงที่ UI เลียนแบบ เช่น ตะกร้าสินค้า), **object** (สิ่งที่ผู้ใช้กระทำ เช่น หนังสือ คำสั่งซื้อ), **action** (กริยาอย่าง Buy, Search) และ **icon**",
      )},
      { p: L(
        "**Navigation structure design** uses a **Windows Navigation Diagram (WND)**, like a state machine for the UI: boxes are components (window, form, report, button) with stereotypes «window», «form», «report», «button»; arrows are transitions; a **single arrow** means no return to the calling state, a **double arrow** means return is required. It shows how the user moves between all screens, forms and reports. The UI must conform to the use case description; the lab uses draw.io for models and Figma for UI mock-ups.",
        "**Navigation structure design** ใช้ **Windows Navigation Diagram (WND)** คล้าย state machine ของ UI: กล่องคือ component (window, form, report, button) มี stereotype «window», «form», «report», «button» ลูกศรคือการเปลี่ยนหน้า **ลูกศรเดี่ยว** = ไม่กลับไปหน้าที่เรียก **ลูกศรคู่** = ต้องกลับ มันแสดงว่าผู้ใช้ไปมาระหว่างหน้าจอ ฟอร์ม และรายงานทั้งหมดอย่างไร UI ต้องสอดคล้องกับ use case description และ lab ใช้ draw.io ทำโมเดลและ Figma ทำ mock-up ของ UI",
      )},
      { summary: [
        L("Sequence diagram = one use case scenario, objects on lifelines, time-ordered messages.", "sequence diagram = scenario ของ use case เดียว, object บน lifeline, message เรียงตามเวลา"),
        L("Sync (filled head, waits) vs async (open head); create, destroy (X); guards [cond].", "sync (หัวทึบ รอ) กับ async (หัวโปร่ง), create, destroy (X), guard [cond]"),
        L("Fragments: opt, alt, par, loop, break, ref. Initiator on the far left.", "fragment: opt, alt, par, loop, break, ref และผู้เริ่มอยู่ซ้ายสุด"),
        L("UI: layout, content awareness, aesthetics, UX, consistency, minimal effort; metaphor/objects/actions/icons.", "UI: layout, content awareness, aesthetics, UX, consistency, ลดความพยายาม, metaphor/object/action/icon"),
        L("WND: boxes with stereotypes; single arrow = no return, double arrow = return.", "WND: กล่องมี stereotype, ลูกศรเดี่ยว = ไม่กลับ, ลูกศรคู่ = กลับ"),
      ]},
    ],
  },
];
