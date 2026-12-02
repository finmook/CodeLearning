import { L, type Lesson } from "../types";

export const PROC = L("Process & project management", "กระบวนการและการบริหารโครงการ");

/** Software Engineering (2110423): software, process models, Scrum and project management. */
export const processLessons: Lesson[] = [
  {
    section: PROC,
    title: L("What software and software engineering are", "Software และ software engineering คืออะไร"),
    blocks: [
      { p: L(
        "The course opens with Pressman's view of the field: **software** is the product, **engineering** is the discipline that produces it on time, within budget and with quality. Several slides in this part are marked as exam material: the definition of software, the failure curves and the definitions of software engineering.",
        "วิชาเปิดด้วยมุมมองของ Pressman: **software** คือผลิตภัณฑ์ ส่วน **engineering** คือศาสตร์ที่ผลิตมันให้ทันเวลา อยู่ในงบ และมีคุณภาพ สไลด์หลายหน้าในส่วนนี้มีโน้ตว่าออกสอบ: นิยามของ software, failure curve และนิยามของ software engineering",
      )},
      { h: L("What is software? (exam)", "Software คืออะไร? (ออกสอบ)") },
      { p: L(
        "Software is a set of items or objects that form a **configuration** made of three things: **programs**, **documents** and **data**. Code alone is not the whole product; the manuals, specifications and the data it needs are part of it too.",
        "software คือชุดของสิ่งที่รวมกันเป็น **configuration** ประกอบด้วยสามอย่าง: **program**, **document** และ **data** โค้ดอย่างเดียวไม่ใช่ผลิตภัณฑ์ทั้งหมด คู่มือ spec และข้อมูลที่มันต้องใช้ก็เป็นส่วนหนึ่งด้วย",
      )},
      { p: L(
        "Under Thai copyright law, a computer program is protected **as a literary work**: the source code is protected automatically, without registration, and copyright belongs to the author unless transferred. (The lecture's example of a work entering the public domain: the original 1928 *Steamboat Willie* Mickey Mouse, on 1 January 2024.) Ada Lovelace is credited as the first programmer.",
        "ตาม พ.ร.บ. ลิขสิทธิ์ของไทย โปรแกรมคอมพิวเตอร์ได้รับความคุ้มครอง **ในฐานะงานวรรณกรรม** source code ได้รับความคุ้มครองทันทีโดยไม่ต้องจดทะเบียน และลิขสิทธิ์เป็นของผู้เขียนเว้นแต่จะโอนให้คนอื่น (ตัวอย่างในสไลด์ของงานที่เข้าสู่สาธารณสมบัติ: Mickey Mouse ฉบับดั้งเดิมจาก *Steamboat Willie* ปี 1928 เมื่อ 1 มกราคม 2024) และ Ada Lovelace ได้ชื่อว่าเป็นโปรแกรมเมอร์คนแรก",
      )},
      { h: L("Software characteristics", "ลักษณะของ software") },
      { list: [
        L("**Software is developed or engineered, not manufactured** like hardware. Both depend on good design and on people, but manufacturing can introduce quality problems that software doesn't have, and the construction approaches differ.", "**software ถูกพัฒนา (engineered) ไม่ได้ถูกผลิต (manufactured)** แบบ hardware ทั้งคู่ขึ้นกับการออกแบบที่ดีและคน แต่การผลิตอาจเกิดปัญหาคุณภาพที่ software ไม่มี และวิธีสร้างต่างกัน"),
        L("**Software doesn't wear out**, but it does **deteriorate** because of change. There are no software spare parts.", "**software ไม่สึกหรอ** แต่ **เสื่อม** เพราะการเปลี่ยนแปลง และไม่มีอะไหล่ software"),
        L("**Most software is custom-built** (tailor-made) rather than assembled from existing components, unlike off-the-shelf hardware parts.", "**software ส่วนใหญ่สร้างตามสั่ง** (tailor-made) ไม่ได้ประกอบจากชิ้นส่วนสำเร็จรูปแบบ hardware"),
        L("**Is software flexible?** Requirements keep changing, and the **cost of a change grows** the later it is introduced: cheap during definition, expensive after release.", "**software ยืดหยุ่นไหม?** requirement เปลี่ยนตลอด และ **ต้นทุนของการเปลี่ยนสูงขึ้น** ยิ่งเปลี่ยนช้า: ถูกตอนนิยาม แพงหลังปล่อยแล้ว"),
      ]},
      { h: L("Failure curves (exam)", "Failure curve (ออกสอบ)") },
      { code: `failure rate
  │                               HARDWARE: "bathtub curve"
  │ ╲                         ╱     early: infant mortality (defects)
  │  ╲                      ╱       middle: low, steady
  │   ╲____________________╱        late:   wear out (dust, heat, vibration)
  │ infant      steady     wear out
  └──────────────────────────────────────▶ time

failure rate
  │ ╲      ↑ change   ↑ change   ↑ change     SOFTWARE (actual curve)
  │  ╲    ╱╲         ╱╲         ╱╲            each change causes a spike
  │   ╲__╱  ╲_______╱  ╲_______╱  ╲____       (side effects); after fixing,
  │            ·  ·  ·  ·  ·  ·  ·  ·  ·      the rate rarely returns to the
  │   idealized curve: high early, then flat  old minimum → the minimum rises
  └──────────────────────────────────────▶ time   = deterioration`, lang: "text" },
      { list: [
        L("**Hardware:** high failure rate early (manufacturing defects), drops to a steady level, then rises again as components **wear out**. A worn-out part can be replaced.", "**Hardware:** อัตราเสียสูงตอนต้น (ตำหนิจากการผลิต) ลดลงคงที่ แล้วสูงขึ้นอีกเมื่อชิ้นส่วน **สึกหรอ** และเปลี่ยนชิ้นส่วนได้"),
        L("**Software, idealized:** high failure rate early (undiscovered defects), then flat until the software becomes **obsolete**. It doesn't wear out.", "**Software ในอุดมคติ:** อัตราเสียสูงตอนต้น (บั๊กที่ยังไม่เจอ) แล้วคงที่จนกว่า software จะ **ล้าสมัย** มันไม่สึกหรอ"),
        L("**Software, actual:** every **change** introduces side effects, so the failure rate **spikes**. From point A a change causes a spike; after fixing you reach B, which is usually **higher** than where you'd have been (B′). The minimum creeps up over time: software deteriorates because of change.", "**Software ในความจริง:** ทุก **การเปลี่ยนแปลง** ทำให้เกิด side effect อัตราเสียจึง **พุ่งขึ้น** จากจุด A ถ้ามี change จะเกิด spike หลังแก้แล้วไปอยู่ที่ B ซึ่งมัก **สูงกว่า** จุดที่ควรอยู่ (B′) ค่าต่ำสุดค่อยๆ สูงขึ้น: software เสื่อมเพราะการเปลี่ยนแปลง"),
      ]},
      { h: L("What is software engineering? (exam)", "Software engineering คืออะไร? (ออกสอบ)") },
      { list: [
        L("**Fritz Bauer (1969):** the establishment and use of sound engineering principles in order to obtain economically software that is reliable and works efficiently on real machines.", "**Fritz Bauer (1969):** การกำหนดและใช้หลักวิศวกรรมที่ดี เพื่อให้ได้ software ที่เชื่อถือได้และทำงานมีประสิทธิภาพบนเครื่องจริงอย่างประหยัด"),
        L("**IEEE (1990):** the application of a **systematic, disciplined, quantifiable** approach to the development, operation and maintenance of software, and the study of such approaches.", "**IEEE (1990):** การประยุกต์ใช้แนวทางที่ **เป็นระบบ มีวินัย และวัดผลได้** กับการพัฒนา การใช้งาน และการบำรุงรักษา software รวมถึงการศึกษาแนวทางเหล่านั้น"),
        L("**Pfleeger (1998):** includes analysing and synthesising using a variety of methods, tools, procedures and paradigms.", "**Pfleeger (1998):** รวมการวิเคราะห์และสังเคราะห์ด้วยวิธีการ เครื่องมือ ขั้นตอน และกระบวนทัศน์ที่หลากหลาย"),
      ]},
      { p: L(
        "A **computer scientist** concentrates on computers and programming languages (theory: hardware design, proving how algorithms work). A **software engineer** treats them as tools for solving a problem (practice). Software engineering is about high-quality software on time and within budget; zero-defect software is very hard to produce, and the longer a fault goes undetected, the more expensive it is to fix.",
        "**computer scientist** เน้นตัวคอมพิวเตอร์และภาษาโปรแกรม (ทฤษฎี: ออกแบบ hardware, พิสูจน์ว่า algorithm ทำงานอย่างไร) ส่วน **software engineer** มองสิ่งเหล่านี้เป็นเครื่องมือแก้ปัญหา (ลงมือปฏิบัติ) software engineering คือการได้ software คุณภาพสูงทันเวลาและอยู่ในงบ software ที่ไม่มีบั๊กเลยทำได้ยากมาก และยิ่งเจอ fault ช้า ยิ่งแก้แพง",
      )},
      { h: L("Pressman's 4P", "4P ของ Pressman") },
      { code: `Product   the software product
Process   the SDLC: waterfall, Scrum, …
Project   project management (PMBOK 7: initiating, planning, executing,
          monitoring & controlling, closing)
People    the team (organisational structure: functional, projectized, matrix)`, lang: "text" },
      { h: L("Who is involved", "ใครเกี่ยวข้องบ้าง") },
      { list: [
        L("**Customer:** the company, organisation or person **paying** for the system.", "**Customer:** บริษัท องค์กร หรือคนที่ **จ่ายเงิน** ให้สร้างระบบ"),
        L("**Developer:** the organisation **building** it (managers, programmers, testers).", "**Developer:** องค์กรที่ **สร้าง** ระบบ (ผู้จัดการ โปรแกรมเมอร์ tester)"),
        L("**User:** the people who will actually **use** it. Customer and user may be the same person.", "**User:** คนที่จะ **ใช้** ระบบจริง customer กับ user อาจเป็นคนเดียวกัน"),
      ]},
      { p: L(
        "The development team: **requirements analyst** (works with the customer, breaks needs into discrete requirements), **designer** (system-level description), **programmers** (code what the design specifies; usually don't meet users), **testers** (catch faults; verify with the customer), **trainers** (show users how to use it) and the **maintenance team** (fix faults found after release and make changes).",
        "ทีมพัฒนา: **requirements analyst** (ทำงานกับลูกค้า แยกความต้องการเป็น requirement ย่อยๆ), **designer** (คำอธิบายระดับระบบ), **programmer** (เขียนโค้ดตาม design ปกติไม่ได้เจอ user), **tester** (จับ fault และยืนยันกับลูกค้า), **trainer** (สอน user ใช้งาน) และ **maintenance team** (แก้ fault ที่เจอหลังปล่อยและทำ change)",
      )},
      { h: L("Triple constraints (+ quality)", "Triple constraint (+ คุณภาพ)") },
      { p: L(
        "**Scope, time and cost** pull against each other: change one and the others are always affected. You can fix at most **two**; the third has to give. **Quality** is the result of how the three are balanced.",
        "**Scope, time และ cost** ดึงกันเสมอ: เปลี่ยนตัวหนึ่ง ตัวอื่นก็กระทบ เรา fix ได้แค่ **สองตัว** ตัวที่สามต้องยอม และ **คุณภาพ** คือผลของการถ่วงสามตัวนี้",
      )},
      { summary: [
        L("Software = programs + documents + data (a configuration).", "software = program + document + data (configuration)"),
        L("Engineered not manufactured; doesn't wear out but deteriorates through change; mostly custom-built.", "พัฒนาไม่ใช่ผลิต, ไม่สึกหรอแต่เสื่อมเพราะ change, ส่วนใหญ่สร้างตามสั่ง"),
        L("Hardware = bathtub curve; software actual curve = spikes at each change, rising minimum.", "hardware = bathtub curve, software จริง = spike ทุก change และค่าต่ำสุดสูงขึ้น"),
        L("SE definitions: Bauer 1969, IEEE 1990 (systematic, disciplined, quantifiable), Pfleeger 1998.", "นิยาม SE: Bauer 1969, IEEE 1990 (systematic, disciplined, quantifiable), Pfleeger 1998"),
        L("4P: product, process, project, people. Scope–time–cost: fix two.", "4P: product, process, project, people. scope–time–cost: fix ได้สองตัว"),
      ]},
    ],
  },
  {
    section: PROC,
    title: L("Software process models", "Software process model"),
    blocks: [
      { p: L(
        "A **generic process framework** has five **framework activities**: **communication, planning, modeling, construction and deployment**. **Umbrella activities** run across the whole process: project tracking and control, risk management, quality assurance, configuration management, technical reviews and others. Each framework activity is made of **software engineering actions** (e.g. a kickoff meeting), each action of **task sets** (create agenda, assign roles), each with work products, QA points and milestones.",
        "**generic process framework** มี **framework activity** ห้าอย่าง: **communication, planning, modeling, construction และ deployment** ส่วน **umbrella activity** ทำตลอดกระบวนการ: การติดตามและควบคุมโครงการ การบริหารความเสี่ยง quality assurance configuration management technical review และอื่นๆ แต่ละ framework activity ประกอบด้วย **software engineering action** (เช่น kickoff meeting) แต่ละ action ประกอบด้วย **task set** (สร้าง agenda, กำหนดบทบาท) ซึ่งมี work product, จุด QA และ milestone",
      )},
      { code: `1950s  code & fix
1960s  design – code – test – maintain
1970s  waterfall
1980s  spiral
1990s  RAD (rapid application development)
2000s  agile methods: XP, Scrum, …`, lang: "text" },
      { h: L("Waterfall (linear sequential)", "Waterfall (linear sequential)") },
      { p: L(
        "Described by **Winston Royce in 1970** (he never used the word 'waterfall' and didn't recommend it as-is). Activities cascade: system/information engineering → requirements analysis → design → code → test → support. **One stage is completed before the next begins**, and each produces deliverables; it was the basis of US DoD contracts (DOD-2167A). It is useful for laying out what developers need to do.",
        "อธิบายโดย **Winston Royce ปี 1970** (เขาไม่ได้ใช้คำว่า 'waterfall' และไม่ได้แนะนำให้ใช้แบบนั้นตรงๆ) กิจกรรมไหลลงเป็นขั้น: system/information engineering → requirements analysis → design → code → test → support **ทำขั้นหนึ่งเสร็จก่อนเริ่มขั้นถัดไป** และแต่ละขั้นได้ deliverable เคยเป็นพื้นฐานของสัญญากระทรวงกลาโหมสหรัฐ (DOD-2167A) และช่วยวางแผนว่า developer ต้องทำอะไร",
      )},
      { p: L(
        "Drawbacks: it shows each phase producing an artifact but gives **no insight into how one artifact becomes the next**; it gives **no guidance for handling change**; and it is **too late** to show customers what the product looks like. Real projects iterate between phases anyway. A common patch is to **prototype** parts (often the UI) so users can see the system early.",
        "ข้อเสีย: แสดงว่าแต่ละ phase ได้ artifact แต่ **ไม่บอกว่า artifact หนึ่งกลายเป็นอีกอันได้อย่างไร**, **ไม่มีแนวทางรับมือ change** และ **ช้าเกินไป** กว่าลูกค้าจะเห็นหน้าตาผลิตภัณฑ์ โครงการจริงก็วนกลับไปมาระหว่าง phase อยู่ดี วิธีแก้ที่ใช้กันคือ **ทำ prototype** บางส่วน (มักเป็น UI) ให้ user เห็นระบบเร็วขึ้น",
      )},
      { h: L("V-model", "V-model") },
      { code: `Requirements analysis ─────────────────────── Acceptance testing   (validate requirements)
   High-level design ───────────────────── System testing        (verify system design)
      Detailed design ──────────── Integration testing           (verify program design)
            Coding ───────────── Unit testing
                         ╲   ╱
                          ╲_╱`, lang: "text" },
      { p: L(
        "A waterfall variant that links each analysis/design step on the left to the test step that checks it on the right. Test plans are written on the left side (e.g. integration test plans during architectural design). If verification or validation finds problems, the left side can be re-executed before re-running the tests.",
        "รูปแบบหนึ่งของ waterfall ที่เชื่อมแต่ละขั้นวิเคราะห์/ออกแบบทางซ้ายกับขั้นทดสอบทางขวาที่ตรวจมัน test plan เขียนตอนอยู่ฝั่งซ้าย (เช่น integration test plan ระหว่าง architectural design) ถ้า verification หรือ validation เจอปัญหา ก็กลับไปทำฝั่งซ้ายใหม่ก่อนทดสอบอีกครั้ง",
      )},
      { h: L("Prototyping, RAD, incremental, spiral", "Prototyping, RAD, incremental, spiral") },
      { list: [
        L("**Prototyping:** listen to the customer → build/revise a mock-up → customer test-drives it → repeat until requirements are agreed, then design. Good when users don't know exactly what they want.", "**Prototyping:** ฟังลูกค้า → สร้าง/แก้ mock-up → ลูกค้าลองใช้ → วนจนตกลง requirement ได้ แล้วจึงออกแบบ เหมาะเมื่อ user ไม่รู้ชัดว่าต้องการอะไร"),
        L("**RAD (Rapid Application Development):** component-based construction and reuse to deliver a fully functional system in a very short time (**60–90 days**). Phases: business modeling, data modeling, process modeling, application generation (4GL, reusable components), testing and turnover.", "**RAD (Rapid Application Development):** สร้างจาก component และนำกลับมาใช้ เพื่อส่งระบบที่ทำงานครบในเวลาสั้นมาก (**60–90 วัน**) phase: business modeling, data modeling, process modeling, application generation (4GL, component ที่ใช้ซ้ำได้), testing and turnover"),
        L("**Incremental (phased):** deliver the system in pieces partitioned by functionality, starting small and adding features each release. Users get value early, training starts on early releases, markets open early, problems are fixed quickly.", "**Incremental (phased):** ส่งระบบเป็นชิ้นตาม functionality เริ่มเล็กแล้วเพิ่ม feature ทุก release user ได้ใช้เร็ว เริ่ม training ได้ตั้งแต่ release แรก เปิดตลาดได้เร็ว และแก้ปัญหาได้ไว"),
        L("**Spiral (Boehm, 1988):** iterative development **combined with risk management**. Each loop: customer communication → planning → **risk assessment** (with prototypes of alternatives) → engineering → construction and release → customer evaluation, with a **go/no-go** decision. Its standout feature is explicit risk reduction.", "**Spiral (Boehm, 1988):** พัฒนาแบบวนรอบ **รวมกับการบริหารความเสี่ยง** แต่ละรอบ: สื่อสารกับลูกค้า → วางแผน → **ประเมินความเสี่ยง** (ทำ prototype ของทางเลือก) → engineering → construction and release → ลูกค้าประเมิน และมีการตัดสินใจ **go/no-go** จุดเด่นคือการลดความเสี่ยงอย่างชัดเจน"),
      ]},
      { code: `sequential   do each phase once, in order               (waterfall)
iterative    repeat the cycle, refining the same product (spiral, prototyping)
incremental  deliver the product in growing slices       (incremental, Scrum sprints)
agile        iterative + incremental, short timeboxes, feedback-driven`, lang: "text" },
      { h: L("UML and the Unified Process", "UML และ Unified Process") },
      { p: L(
        "In the 1980s–early 90s many object-oriented analysis methods competed. **Grady Booch** (Booch method), **Ivar Jacobson** (Objectory, use cases) and **James Rumbaugh** (OMT) combined them into the **Unified Modeling Language (UML)**, an industry standard by **1997** (current official version 2.5.1, managed by the OMG). UML is a notation, not a process, so the **Unified Process** was built around it: iterative and incremental, focused on resilience to change and on reuse.",
        "ช่วงทศวรรษ 1980 ถึงต้น 90 มีวิธีวิเคราะห์แบบ object-oriented แข่งกันมาก **Grady Booch** (Booch method), **Ivar Jacobson** (Objectory, use case) และ **James Rumbaugh** (OMT) รวมกันเป็น **Unified Modeling Language (UML)** ซึ่งเป็นมาตรฐานอุตสาหกรรมตั้งแต่ **1997** (version ทางการปัจจุบันคือ 2.5.1 ดูแลโดย OMG) UML เป็นภาษาสัญลักษณ์ ไม่ใช่ process จึงมีการสร้าง **Unified Process** ขึ้นมาคู่กัน: วนรอบและเพิ่มทีละส่วน เน้นรับมือการเปลี่ยนแปลงและการนำกลับมาใช้",
      )},
      { tip: L(
        "End-of-chapter questions worth rehearsing: the common SDLC framework; which SDLC is most used in Thailand (agile); waterfall's phases, pros and cons; spiral's clear strength (risk handling); sequential vs iterative vs incremental; pros and cons of not starting from scratch (reuse: faster and proven, but dependency, fit and licence risks); best practices vs standards.",
        "คำถามท้ายบทที่ควรซ้อม: framework ทั่วไปของ SDLC, SDLC ที่ใช้มากในไทย (agile), phase ข้อดีข้อเสียของ waterfall, จุดเด่นของ spiral (จัดการความเสี่ยง), sequential vs iterative vs incremental, ข้อดีข้อเสียของการไม่เริ่มจากศูนย์ (reuse: เร็วและผ่านการพิสูจน์แล้ว แต่เสี่ยงเรื่อง dependency ความเข้ากันได้ และ license), best practice vs standard",
      )},
      { summary: [
        L("Framework activities: communication, planning, modeling, construction, deployment + umbrella activities.", "framework activity: communication, planning, modeling, construction, deployment + umbrella activity"),
        L("Waterfall (Royce 1970): sequential, deliverable per phase; no guidance for change, late feedback.", "Waterfall (Royce 1970): ทำตามลำดับ มี deliverable ทุก phase, ไม่มีแนวทางรับ change, feedback ช้า"),
        L("V-model pairs each design level with its test level; acceptance testing validates requirements.", "V-model จับคู่แต่ละระดับการออกแบบกับระดับการทดสอบ, acceptance testing validate requirement"),
        L("Prototyping, RAD (60–90 days), incremental, spiral (Boehm 1988, risk-driven).", "Prototyping, RAD (60–90 วัน), incremental, spiral (Boehm 1988 ขับด้วยความเสี่ยง)"),
        L("UML by Booch, Jacobson, Rumbaugh (standard 1997); Unified Process is iterative and incremental.", "UML โดย Booch, Jacobson, Rumbaugh (มาตรฐานปี 1997), Unified Process วนรอบและเพิ่มทีละส่วน"),
      ]},
    ],
  },
  {
    section: PROC,
    title: L("Agile and Scrum", "Agile และ Scrum"),
    blocks: [
      { p: L(
        "Big up-front specifications fail because clients aren't sure what they want, can't state everything, discover details during development, change their minds when they see the product, and face outside forces such as competitors. The Standish Group found that **45% of delivered features were never used** (only 7% always, 13% often): that's the cost of **BRUF (big requirements up front)** and **BDUF (big design up front)**.",
        "spec ใหญ่ที่ทำไว้ล่วงหน้ามักล้มเหลว เพราะลูกค้าไม่แน่ใจว่าต้องการอะไร บอกได้ไม่หมด เจอรายละเอียดระหว่างพัฒนา เปลี่ยนใจเมื่อเห็นผลิตภัณฑ์ และเจอแรงจากภายนอกเช่นคู่แข่ง Standish Group พบว่า **45% ของ feature ที่ส่งมอบไม่เคยถูกใช้** (ใช้เสมอแค่ 7% ใช้บ่อย 13%) นี่คือต้นทุนของ **BRUF (big requirements up front)** และ **BDUF (big design up front)**",
      )},
      { p: L(
        "Four basic practices fix this: **timeboxing** (fixed iterations of 1–6 weeks), **adaptive** (respond to feedback from users, tests and developers), **iterative** and **incremental** ('that feature will be in the next increment').",
        "แนวปฏิบัติพื้นฐานสี่อย่างช่วยแก้: **timeboxing** (รอบเวลาคงที่ 1–6 สัปดาห์), **adaptive** (ปรับตาม feedback จาก user, test และ developer), **iterative** และ **incremental** ('feature นั้นจะมาใน increment ถัดไป')",
      )},
      { h: L("The Agile Manifesto (2001)", "Agile Manifesto (2001)") },
      { code: `Individuals and interactions   over   processes and tools
Working software               over   comprehensive documentation
Customer collaboration         over   contract negotiation
Responding to change           over   following a plan

"While there is value in the items on the right, we value the items on the left more."`, lang: "text" },
      { p: L(
        "Signed by 17 people including Kent Beck (XP), Ken Schwaber and Jeff Sutherland (Scrum), Alistair Cockburn (Crystal Clear), Robert C. Martin (Clean Architecture), Martin Fowler and James Grenning (planning poker). Agile means 'rapid and flexible response to change'.",
        "ลงชื่อโดย 17 คน รวมถึง Kent Beck (XP), Ken Schwaber และ Jeff Sutherland (Scrum), Alistair Cockburn (Crystal Clear), Robert C. Martin (Clean Architecture), Martin Fowler และ James Grenning (planning poker) agile หมายถึง 'ตอบสนองต่อการเปลี่ยนแปลงอย่างรวดเร็วและยืดหยุ่น'",
      )},
      { p: L("Highlights from the 12 principles:", "ไฮไลต์จากหลัก 12 ข้อ:") },
      { list: [
        L("Satisfy the customer through **early and continuous delivery** of valuable software.", "ทำให้ลูกค้าพอใจด้วยการ **ส่งมอบเร็วและต่อเนื่อง**"),
        L("**Welcome changing requirements**, even late; deliver working software frequently (weeks, not months).", "**ยินดีรับ requirement ที่เปลี่ยน** แม้ช้า และส่ง software ที่ทำงานได้บ่อยๆ (หลักสัปดาห์ ไม่ใช่หลักเดือน)"),
        L("Business people and developers **work together daily**; build projects around **motivated individuals**; prefer **face-to-face** conversation.", "คนฝั่งธุรกิจกับ developer **ทำงานด้วยกันทุกวัน**, สร้างโครงการรอบ **คนที่มีแรงจูงใจ**, เน้นคุยกัน **ต่อหน้า**"),
        L("Working software is the primary measure of progress; keep a **sustainable pace** indefinitely.", "software ที่ทำงานได้คือตัววัดความคืบหน้าหลัก และรักษา **จังหวะที่ยั่งยืน** ได้ตลอด"),
        L("Technical excellence, **simplicity** (maximise work not done), self-organising teams, and regular **reflection** to adjust.", "ความเป็นเลิศทางเทคนิค, **ความเรียบง่าย** (ทำงานที่ไม่จำเป็นให้น้อยที่สุด), ทีมที่จัดการตัวเอง และ **ทบทวน** เพื่อปรับปรุงสม่ำเสมอ"),
      ]},
      { p: L(
        "Agile practices from the slides: **travel light** with documentation (concise, purposeful, about stable things; document when stakeholders require it, for a contract, for an external group, or to think something through); **active stakeholder participation** (timely information and decisions; the 'pig and chicken' story: pigs are committed, chickens are only involved); **model with others** (non-solo development, like pair programming). The most effective requirements techniques involve direct, collaborative interaction: active stakeholder participation and an on-site customer beat interviews and reading documents.",
        "แนวปฏิบัติ agile ในสไลด์: **travel light** กับเอกสาร (กระชับ มีจุดประสงค์ เขียนเรื่องที่ไม่ค่อยเปลี่ยน และเขียนเมื่อ stakeholder ต้องการ ใช้ทำสัญญา สื่อสารกับกลุ่มภายนอก หรือช่วยคิด), **active stakeholder participation** (ให้ข้อมูลและตัดสินใจทันเวลา นิทาน 'หมูกับไก่': หมูทุ่มเท ไก่แค่เกี่ยวข้อง), **model with others** (ไม่ทำคนเดียว คล้าย pair programming) เทคนิคเก็บ requirement ที่ได้ผลที่สุดคือแบบที่มีปฏิสัมพันธ์ตรงและร่วมมือกัน: active stakeholder participation และ on-site customer ได้ผลกว่าการสัมภาษณ์และการอ่านเอกสาร",
      )},
      { p: L(
        "Agile methods: **Scrum** (Schwaber and Sutherland, 1990s), **XP** (Kent Beck, 1996), **FDD** (Jeff De Luca, 1999), **Crystal Clear** (Cockburn, 2004).",
        "วิธีแบบ agile: **Scrum** (Schwaber และ Sutherland ยุค 1990), **XP** (Kent Beck, 1996), **FDD** (Jeff De Luca, 1999), **Crystal Clear** (Cockburn, 2004)",
      )},
      { h: L("Scrum", "Scrum") },
      { p: L(
        "The name comes from Takeuchi and Nonaka's 1986 paper: instead of a **relay race** (each phase hands off to the next), a **rugby** team goes the distance as a unit, passing the ball back and forth. Scrum delivers the highest business value in the shortest time: real working software every 2–4 weeks; the business sets priorities and teams self-organise to deliver. It prescribes **no specific engineering practices**.",
        "ชื่อมาจากบทความของ Takeuchi และ Nonaka ปี 1986: แทนที่จะเป็น **วิ่งผลัด** (แต่ละ phase ส่งต่อกัน) ให้เป็นทีม **รักบี้** ที่ไปด้วยกันเป็นหน่วย ส่งลูกไปมา Scrum ส่งคุณค่าทางธุรกิจสูงสุดในเวลาสั้นที่สุด: software ที่ทำงานได้จริงทุก 2–4 สัปดาห์ ฝ่ายธุรกิจกำหนดลำดับความสำคัญ และทีมจัดการตัวเองเพื่อส่งมอบ Scrum **ไม่ได้กำหนดแนวปฏิบัติทางวิศวกรรม** เฉพาะ",
      )},
      { code: `Roles        Product Owner · Scrum Master · Team (Developers)
Ceremonies   Sprint planning · Daily scrum · Sprint review · Sprint retrospective
Artifacts    Product backlog · Sprint backlog · Burndown chart

product backlog ──sprint planning──▶ sprint backlog ──▶ ┌ sprint: 2–4 weeks ┐ ──▶ potentially
(ordered by PO)                     (+ sprint goal)      │ daily scrum / 24 h │     shippable
                                                          └────────────────────┘     increment`, lang: "text" },
      { list: [
        L("**Product Owner:** defines features, decides release date and content, is responsible for **ROI**, prioritises by market value, adjusts every iteration, accepts or rejects results. Manages the product backlog.", "**Product Owner:** กำหนด feature ตัดสินวันและเนื้อหาของ release รับผิดชอบ **ROI** จัดลำดับตามมูลค่าทางตลาด ปรับทุกรอบ และรับหรือปฏิเสธผลงาน ดูแล product backlog"),
        L("**Scrum Master:** represents management to the project, makes Scrum values and practices happen, **removes impediments**, keeps the team functional and **shields it from interference**.", "**Scrum Master:** เป็นตัวแทนฝ่ายบริหารต่อโครงการ ทำให้คุณค่าและแนวปฏิบัติ Scrum เกิดขึ้นจริง **ขจัดอุปสรรค** ทำให้ทีมทำงานได้เต็มที่ และ **กันทีมจากการรบกวน**"),
        L("**Team:** 5–9 people (7 ± 2), **cross-functional** (members cover many skills, and any member can take on several kinds of work, e.g. a programmer helps test), full-time, **self-organising**, membership changes only between sprints.", "**Team:** 5–9 คน (7 ± 2), **cross-functional** (มีคนหลายทักษะ และแต่ละคนทำงานได้หลายแบบ เช่นโปรแกรมเมอร์ช่วย test), ทำเต็มเวลา, **จัดการตัวเอง**, เปลี่ยนสมาชิกได้เฉพาะระหว่าง sprint"),
      ]},
      { p: L(
        "Amazon's **two-pizza team**: communication links grow as n(n−1)/2, so 6 people have 15 links and 12 people have 66. **No changes during a sprint**: plan the sprint length around how long you can keep change out.",
        "**two-pizza team** ของ Amazon: เส้นการสื่อสารเพิ่มเป็น n(n−1)/2 คน 6 คนมี 15 เส้น คน 12 คนมี 66 เส้น และ **ห้ามเปลี่ยนระหว่าง sprint**: ตั้งความยาว sprint ตามระยะที่กันการเปลี่ยนแปลงออกไปได้",
      )},
      { h: L("Ceremonies", "พิธีการ (ceremony)") },
      { list: [
        L("**Sprint planning:** the team selects product backlog items it can commit to, sets the **sprint goal** (a short statement of focus), and breaks items into tasks estimated in **hours (1–16)**, collaboratively, not by the Scrum Master alone.", "**Sprint planning:** ทีมเลือกรายการจาก product backlog ที่รับปากได้ ตั้ง **sprint goal** (ประโยคสั้นๆ บอกจุดเน้น) แล้วแตกเป็น task ประมาณเป็น **ชั่วโมง (1–16)** ทำร่วมกัน ไม่ใช่ Scrum Master ทำคนเดียว"),
        L("**Daily scrum:** daily, 15 minutes, standing, same place; **not for problem solving**; anyone may attend but only the team, SM and PO talk. Three questions: what did you do yesterday, what will you do today, is anything in your way? These are commitments to peers, not status reports to the SM.", "**Daily scrum:** ทุกวัน 15 นาที ยืนประชุม ที่เดิม **ไม่ใช่เวลาแก้ปัญหา** ใครก็เข้าฟังได้แต่พูดได้แค่ทีม SM และ PO สามคำถาม: เมื่อวานทำอะไร วันนี้จะทำอะไร มีอะไรขวางไหม เป็นการให้คำมั่นต่อเพื่อน ไม่ใช่รายงานสถานะให้ SM"),
        L("**Sprint review:** demo what was built; informal, **2-hour prep rule, no slides**, whole team, invite the world.", "**Sprint review:** demo สิ่งที่ทำเสร็จ ไม่เป็นทางการ **เตรียมไม่เกิน 2 ชั่วโมง ไม่ใช้สไลด์** ทั้งทีมเข้าร่วม และเชิญทุกคน"),
        L("**Sprint retrospective:** after every sprint, 15–30 minutes, whole team: what is and isn't working. One format: **start / stop / continue** doing.", "**Sprint retrospective:** หลังทุก sprint 15–30 นาที ทั้งทีม: อะไรได้ผลอะไรไม่ได้ผล รูปแบบหนึ่งคือ **start / stop / continue**"),
      ]},
      { h: L("Artifacts and estimation", "Artifact และการประมาณ") },
      { list: [
        L("**Product backlog:** all desired work, ideally user stories with value to users, prioritised by the PO and re-prioritised each sprint.", "**Product backlog:** งานทั้งหมดที่ต้องการ ควรเป็น user story ที่มีคุณค่าต่อผู้ใช้ PO จัดลำดับและจัดใหม่ทุก sprint"),
        L("**Sprint backlog:** the tasks for this sprint. Individuals **sign up** for work (never assigned); anyone can add, delete or change tasks; **remaining work is updated daily**.", "**Sprint backlog:** task ของ sprint นี้ แต่ละคน **เลือกงานเอง** (ไม่มีการสั่ง) ใครก็เพิ่ม ลบ หรือแก้ task ได้ และ **อัปเดตงานที่เหลือทุกวัน**"),
        L("**Burndown chart:** total remaining hours per day; it should trend to zero by the sprint's end.", "**Burndown chart:** ชั่วโมงงานที่เหลือรวมของแต่ละวัน ควรลดลงจนเป็นศูนย์เมื่อจบ sprint"),
        L("**Agile estimation:** measure **size** rather than time, **relative** rather than absolute, using **story points** (S/M/L/XL, or 1, 2, 3, 5, 8, 13, 21… Fibonacci-like).", "**การประมาณแบบ agile:** วัด **ขนาด** แทนเวลา แบบ **สัมพัทธ์** แทนค่าสัมบูรณ์ ด้วย **story point** (S/M/L/XL หรือ 1, 2, 3, 5, 8, 13, 21… คล้าย Fibonacci)"),
        L("**Scaling:** teams of teams, the **scrum of scrums** (and scrum of scrums of scrums); used on 500+ person projects.", "**การขยาย:** ทีมของทีม คือ **scrum of scrums** (และ scrum of scrums of scrums) ใช้กับโครงการ 500+ คน"),
      ]},
      { summary: [
        L("BRUF wastes effort: 45% of delivered features were never used.", "BRUF สิ้นเปลือง: feature ที่ส่งมอบ 45% ไม่เคยถูกใช้"),
        L("Manifesto: individuals, working software, collaboration, responding to change (over the right-hand items).", "Manifesto: คน, software ที่ทำงานได้, ความร่วมมือ, รับมือ change (มากกว่าฝั่งขวา)"),
        L("Scrum: 3 roles, 4 ceremonies, 3 artifacts; 2–4 week sprints; no changes during a sprint.", "Scrum: 3 บทบาท, 4 พิธีการ, 3 artifact, sprint 2–4 สัปดาห์, ไม่เปลี่ยนระหว่าง sprint"),
        L("Daily scrum = 15 min, 3 questions, no problem solving; review = demo; retro = improve the process.", "daily scrum = 15 นาที 3 คำถาม ไม่แก้ปัญหา, review = demo, retro = ปรับปรุงวิธีทำงาน"),
        L("Story points: relative size, Fibonacci-like; links = n(n−1)/2.", "story point: ขนาดสัมพัทธ์แบบ Fibonacci, เส้นการสื่อสาร = n(n−1)/2"),
      ]},
    ],
  },
  {
    section: PROC,
    title: L("Project management: initiation and feasibility", "การบริหารโครงการ: เริ่มโครงการและการศึกษาความเป็นไปได้"),
    blocks: [
      { h: L("Key terms (PMBOK 7)", "คำสำคัญ (PMBOK 7)") },
      { list: [
        L("A **project** is a **temporary** endeavour to create a **unique** product, service or result. An **operation** is ongoing work that sustains the business. Students building and selling an app, or a company developing a driverless car: projects. Support staff monitoring a banking app after launch: operation.", "**project** คือความพยายามที่ **มีจุดสิ้นสุด** เพื่อสร้างผลิตภัณฑ์ บริการ หรือผลลัพธ์ที่ **ไม่ซ้ำ** ส่วน **operation** คืองานต่อเนื่องที่ทำให้ธุรกิจดำเนินไป นิสิตทำแอปขาย หรือบริษัทพัฒนารถไร้คนขับ: project ทีม support ดูแลแอปธนาคารหลังเปิดใช้: operation"),
        L("**Project management:** applying knowledge, skills, tools and techniques to project activities to meet requirements.", "**Project management:** การใช้ความรู้ ทักษะ เครื่องมือ และเทคนิคกับกิจกรรมโครงการเพื่อให้ได้ตาม requirement"),
        L("**Project manager** (day-to-day lead), **project team**, **project sponsor** (senior business person who makes high-level decisions and provides resources), **stakeholders** (anyone who may affect or be affected).", "**Project manager** (นำงานประจำวัน), **project team**, **project sponsor** (ผู้บริหารฝั่งธุรกิจที่ตัดสินใจระดับสูงและให้ทรัพยากร), **stakeholder** (ใครก็ตามที่อาจส่งผลหรือได้รับผล)"),
      ]},
      { p: L(
        "Benefits of project management: better control of resources, better customer relations, shorter development time, lower costs and higher productivity, higher quality and reliability, higher profit margins, better coordination, meeting strategic goals, higher morale.",
        "ประโยชน์ของการบริหารโครงการ: ควบคุมทรัพยากรได้ดีขึ้น ความสัมพันธ์กับลูกค้าดีขึ้น พัฒนาเร็วขึ้น ต้นทุนต่ำลงและผลิตภาพสูงขึ้น คุณภาพและความน่าเชื่อถือสูงขึ้น กำไรสูงขึ้น ประสานงานดีขึ้น บรรลุเป้าหมายเชิงกลยุทธ์ และขวัญกำลังใจสูงขึ้น",
      )},
      { code: `Project life cycle   starting → organising & preparing → carrying out the work → finishing
Process groups       initiating · planning · executing · monitoring & controlling · closing

Scrum inside "carrying out the work":
  initiating     decide how many sprints per release and the scope of each
  planning       create product backlog (PO), sprint backlog, plan each day in the daily scrum
  executing      complete tasks each day, produce a potentially shippable increment
  monitoring     daily scrum, burndown chart
  closing        sprint review, sprint retrospective`, lang: "text" },
      { p: L(
        "The knowledge areas (Schwalbe) include scope, schedule, cost, quality, resources, communications, risk, procurement, stakeholders and integration. The **quadruple constraint** (scope, time, cost, quality) competes: one can't change without affecting the others, so the PM balances them.",
        "knowledge area (Schwalbe) ได้แก่ scope, schedule, cost, quality, resource, communication, risk, procurement, stakeholder และ integration ส่วน **quadruple constraint** (scope, time, cost, quality) แข่งกันเอง: เปลี่ยนตัวหนึ่งไม่ได้โดยไม่กระทบตัวอื่น PM จึงต้องถ่วงให้สมดุล",
      )},
      { h: L("Project initiation", "การเริ่มโครงการ") },
      { p: L(
        "The **project sponsor** identifies a project from a **business need** (support a marketing campaign, reach new customers, be a technology first-mover, improve service, support operations) and writes a **system request** for an approval committee. The sponsor and others (prospective PM, engineers, financial experts) then do a **feasibility analysis**.",
        "**project sponsor** ระบุโครงการจาก **business need** (หนุนแคมเปญการตลาด, เข้าถึงลูกค้ากลุ่มใหม่, เป็นผู้นำเทคโนโลยี, ปรับปรุงบริการ, สนับสนุนการดำเนินงาน) แล้วเขียน **system request** ให้คณะกรรมการอนุมัติ จากนั้น sponsor และคนอื่น (PM ที่คาดว่าจะรับงาน วิศวกร ผู้เชี่ยวชาญการเงิน) ทำ **feasibility analysis**",
      )},
      { code: `System request: Thai Chana (from the lecture)
Project sponsor        Minister of Public Health
Business need          control the pandemic
Business requirements  registration (users, venues) · QR check-in/out (users) ·
                       current check-in capacity (venues) · user timeline (MOPH)
Business value         tangible: lower health-care costs by X baht
                       intangible: trust in pandemic control
Special issues         …`, lang: "text" },
      { h: L("Feasibility analysis", "การศึกษาความเป็นไปได้") },
      { code: `Technical       Can we build it?    familiarity with the functional area and the
                                    technology · project size and complexity ·
                                    compatibility with existing systems
Economic        Should we build it? cost-benefit analysis over 3–5 years
Organizational  Will they use it?   alignment with business goals · stakeholders'
                                    personal costs and benefits · impact on the public`, lang: "text" },
      { p: L(
        "Impact on the public covers health and safety, security, privacy, welfare, culture, society, environment (e.g. green software), economy and global effects. Positive impacts (society runs on software, speed and productivity, economic and environmental benefit, quality of life) increase acceptance. Negative impacts (unemployment, loss of human touch, alienation through unequal access, crime and privacy loss, greenhouse emissions) must be prevented or mitigated, e.g. with **secure coding** (input validation, authentication, authorization, encryption) and **PDPA** compliance (data minimization, privacy notice, consent, data-subject rights).",
        "ผลกระทบต่อสาธารณะครอบคลุมสุขภาพและความปลอดภัย ความมั่นคง ความเป็นส่วนตัว สวัสดิการ วัฒนธรรม สังคม สิ่งแวดล้อม (เช่น green software) เศรษฐกิจ และผลระดับโลก ผลบวก (สังคมพึ่ง software, เร็วและผลิตภาพสูง, ดีต่อเศรษฐกิจและสิ่งแวดล้อม, คุณภาพชีวิต) ทำให้ยอมรับเทคโนโลยีมากขึ้น ผลลบ (ตกงาน, ขาดความเป็นมนุษย์, ความเหลื่อมล้ำจากการเข้าถึง, อาชญากรรมและการสูญเสียความเป็นส่วนตัว, ก๊าซเรือนกระจก) ต้องป้องกันหรือบรรเทา เช่นด้วย **secure coding** (input validation, authentication, authorization, encryption) และทำตาม **PDPA** (data minimization, privacy notice, consent, สิทธิของเจ้าของข้อมูล)",
      )},
      { h: L("Financial metrics", "ตัวชี้วัดทางการเงิน") },
      { code: `discount factor  = 1 / (1 + r)^t          r = discount rate, t = year
PV               = amount × discount factor
NPV              = Σ (discounted benefits − discounted costs)   > 0 → worth doing
ROI              = NPV / discounted total costs × 100%
break-even point = (year before the cumulative turns positive)
                   + |cumulative discounted cash flow of that year|
                     / discounted cash flow of the first positive year`, lang: "text" },
      { p: L(
        "Worked example (my numbers): development costs 100,000 in year 0; each of years 1–3 has 10,000 operating cost and 60,000 benefit; discount rate 10%.",
        "ตัวอย่าง (ตัวเลขของตัวเอง): ค่าพัฒนา 100,000 ในปีที่ 0 ปีที่ 1–3 มีค่าดำเนินการปีละ 10,000 และผลประโยชน์ปีละ 60,000 อัตราคิดลด 10%",
      )},
      { code: `year                     0          1          2          3
discount factor       1.000      0.909      0.826      0.751
net cash flow      −100,000     50,000     50,000     50,000
discounted         −100,000     45,455     41,322     37,566
cumulative         −100,000    −54,545    −13,223     24,343

NPV        = 24,343                                   (positive → economically feasible)
disc. cost = 100,000 + 10,000 × (0.909 + 0.826 + 0.751) = 124,868
ROI        = 24,343 / 124,868 = 19.5%
break-even = 2 + 13,223 / 37,566 = 2.35 years`, lang: "text" },
      { summary: [
        L("Project = temporary and unique; operation = ongoing.", "project = มีจุดจบและไม่ซ้ำ, operation = ต่อเนื่อง"),
        L("Five process groups: initiating, planning, executing, monitoring & controlling, closing.", "process group ห้าอย่าง: initiating, planning, executing, monitoring & controlling, closing"),
        L("Initiation: sponsor + business need → system request → feasibility analysis.", "เริ่มโครงการ: sponsor + business need → system request → feasibility analysis"),
        L("Technical (can we build it?), economic (should we?), organizational (will they use it?).", "technical (สร้างได้ไหม?), economic (ควรสร้างไหม?), organizational (เขาจะใช้ไหม?)"),
        L("NPV > 0, ROI = NPV / discounted costs, break-even from the cumulative discounted cash flow.", "NPV > 0, ROI = NPV / ต้นทุนที่คิดลด, break-even จาก cumulative discounted cash flow"),
      ]},
    ],
  },
  {
    section: PROC,
    title: L("Estimating size, effort and cost", "การประมาณขนาด effort และต้นทุน"),
    blocks: [
      { p: L(
        "Planning starts with the **scope of work**, written as a **Work Breakdown Structure (WBS)**: a hierarchically numbered list of tasks, decomposed **by product** (problem decomposition: features, modules) or **by phase** (process decomposition: requirements, design, …), or both. Scope depends on the requirements, the methodology (Scrum, waterfall, prototyping) and project-management activities. The WBS is the foundation for schedule, cost and resources.",
        "การวางแผนเริ่มจาก **scope of work** ที่เขียนเป็น **Work Breakdown Structure (WBS)**: รายการงานที่มีเลขกำกับเป็นลำดับชั้น แตก **ตามผลิตภัณฑ์** (problem decomposition: feature, module) หรือ **ตาม phase** (process decomposition: requirement, design, …) หรือทั้งสองแบบ scope ขึ้นกับ requirement, methodology (Scrum, waterfall, prototyping) และงานบริหารโครงการ WBS เป็นฐานของตารางเวลา ต้นทุน และทรัพยากร",
      )},
      { code: `size estimation       →  effort estimation         →  cost estimation
  analogous               analogous (person-months)    development cost
  lines of code (LOC)     parametric: COCOMO II        = effort × labour rate
  function points (FP)

analogous  = use historical data from similar projects
parametric = use an algorithm / formula on project parameters

1 person-month (pm) = the effort one person spends on the project in one month
                    = 152 person-hours = 19 person-days;  person-years = pm / 12`, lang: "text" },
      { h: L("Three quick estimates", "การประมาณแบบเร็วสามแบบ") },
      { code: `Problem-based (LOC, my numbers)
  estimated size 24,000 LOC; productivity 600 LOC/pm
  effort = 24,000 / 600 = 40 pm;  labour $6,000/pm  → cost = $240,000

Process-based (analogous effort per phase)
  sum the person-months estimated for each framework activity per function
  e.g. 46 pm × $8,000 = $368,000      (the lecture's example)

Agile (story points, my numbers)
  backlog 240 story points; velocity 40 points/sprint → 6 sprints
  2-week sprints → 12 weeks = 3 months
  5 members × $5,000/month × 3 months = $75,000`, lang: "text" },
      { warn: L(
        "Story points may not exist yet in early planning; you need a groomed backlog and a known team velocity first.",
        "ช่วงวางแผนแรกๆ อาจยังไม่มี story point ต้องมี backlog ที่เตรียมแล้วและรู้ velocity ของทีมก่อน",
      )},
      { h: L("Function Point Analysis (FPA)", "Function Point Analysis (FPA)") },
      { p: L(
        "**Function points** measure the **functional size** of software from the user's view, independent of design and language, so you can estimate before coding. Proposed by **Allan Albrecht in 1979**, standardised as ISO 20926:2009, maintained by IFPUG. Five basic functions:",
        "**Function point** วัด **ขนาดเชิงฟังก์ชัน** ของ software จากมุมผู้ใช้ ไม่ขึ้นกับการออกแบบและภาษา จึงประมาณได้ก่อนเขียนโค้ด เสนอโดย **Allan Albrecht ปี 1979** เป็นมาตรฐาน ISO 20926:2009 และดูแลโดย IFPUG มีห้าฟังก์ชันพื้นฐาน:",
      )},
      { code: `transactions (data in motion)
  EI   External Input     data crosses the boundary inward (input form);
                          maintains (create/update/delete) one or more ILFs
  EO   External Output    derived/calculated data goes out (report, notification)
  EQ   External Inquiry   retrieve and show data; no ILF update, no derived data
data (data at rest)
  ILF  Internal Logical File   data inside the boundary, maintained by its EIs
  EIF  External Interface File data outside, maintained by another app (its ILF)

complexity is rated low / average / high by counting
  DET  data element types (fields, buttons, messages)   for all five
  FTR  file types referenced (ILFs/EIFs a transaction uses)  for EI, EO, EQ
  RET  record element types (subgroups inside a file)     for ILF, EIF

standard IFPUG weights   low  avg  high
  EI                       3    4    6
  EO                       4    5    7
  EQ                       3    4    6
  ILF                      7   10   15
  EIF                      5    7   10`, lang: "text" },
      { p: L(
        "The lecture's EI example: an 'add customer' screen with 12 DETs (9 fields, the OK/Next buttons counted once since they do the same thing, an error message and a confirmation message; Cancel isn't counted because it changes nothing) referencing 1 FTR (customer data) → **low, value 3**.",
        "ตัวอย่าง EI ในสไลด์: หน้าจอ 'เพิ่มลูกค้า' มี 12 DET (9 field, ปุ่ม OK/Next นับครั้งเดียวเพราะทำงานเหมือนกัน, ข้อความ error และข้อความยืนยัน ส่วน Cancel ไม่นับเพราะไม่เปลี่ยนอะไร) อ้าง 1 FTR (ข้อมูลลูกค้า) → **low ค่า 3**",
      )},
      { code: `Worked example (my numbers): a small library system
  2 EI low (add book, add member)      2 × 3  =  6
  1 EI avg (borrow book)               1 × 4  =  4
  1 EO avg (overdue report)            1 × 5  =  5
  2 EQ low (search book, view member)  2 × 3  =  6
  2 ILF low (books, members)           2 × 7  = 14
  1 EIF low (university student DB)    1 × 5  =  5
  unadjusted function points (UFP)            = 40

optional value adjustment factor, from 14 general system characteristics Fi (0–5 each)
  VAF = 0.65 + 0.01 × ΣFi      (range 0.65–1.35)
  with ΣFi = 30: VAF = 0.95 → adjusted FP = 40 × 0.95 = 38

FP → KLOC with a language gearing factor (LOC per FP)
  Java 53, C# 54, C++ 50, C 97, JavaScript 47, SQL 21, HTML 34   (QSM table)
  KLOC = UFP × factor / 1000 = 40 × 53 / 1000 = 2.12 KLOC (Java)`, lang: "text" },
      { p: L(
        "The 14 general system characteristics include data communications, distributed data processing, performance, heavily used configuration, transaction rate, online data entry, end-user efficiency, online update, complex processing, reusability, installation ease, operational ease, multiple sites and facilitate change.",
        "general system characteristic 14 ข้อ ได้แก่ data communication, distributed data processing, performance, heavily used configuration, transaction rate, online data entry, end-user efficiency, online update, complex processing, reusability, installation ease, operational ease, multiple sites และ facilitate change",
      )},
      { h: L("COCOMO II", "COCOMO II") },
      { p: L(
        "The **Constructive Cost Model**, first proposed by **Barry Boehm in 1981**; the latest version is **COCOMO II.2000**, calibrated on 161 projects including iterative ones and ones built from reusable components. It predicts **effort and schedule**. The **early design model** is used after requirements and early design; the **post-architecture model** after system design.",
        "**Constructive Cost Model** เสนอครั้งแรกโดย **Barry Boehm ปี 1981** version ล่าสุดคือ **COCOMO II.2000** ปรับเทียบจาก 161 โครงการ รวมแบบวนรอบและแบบที่สร้างจาก component ที่ใช้ซ้ำได้ มันทำนาย **effort และตารางเวลา** **early design model** ใช้หลัง requirement และ early design ส่วน **post-architecture model** ใช้หลัง system design",
      )},
      { code: `PM = 2.94 × Size^E × Π EMᵢ        (i = 1..17 effort multipliers, nominal = 1.00)
E  = 0.91 + 0.01 × Σ SFⱼ           (j = 1..5 scale factors, extra high = 0.00)
Size in KLOC (from LOC, or converted from unadjusted function points)

5 scale factors
  PREC  precedentedness: similar to earlier projects → high
  FLEX  development flexibility: need to conform to fixed requirements/interfaces
  RESL  architecture / risk resolution: risk plan, set schedule, budget, architecture
  TEAM  team cohesion: differing stakeholder objectives and cultures
  PMAT  process maturity (CMMI level)

17 effort multipliers
  product    RELY reliability · DATA database size · CPLX complexity ·
             RUSE developed for reuse · DOCU documentation match
  platform   TIME execution-time constraint · STOR storage constraint · PVOL volatility
  personnel  ACAP analyst · PCAP programmer capability · PCON continuity ·
             APEX application · PLEX platform · LTEX language & tool experience
  project    TOOL software tools · SITE multisite development · SCED required schedule`, lang: "text" },
      { code: `Worked example (my numbers), continuing the library system
  Size = 2.12 KLOC;  Σ SF = 19 → E = 0.91 + 0.19 = 1.10;  all EMs nominal (Π = 1)
  PM = 2.94 × 2.12^1.10 = 2.94 × 2.285 ≈ 6.7 person-months
     ≈ 6.7 × 152 ≈ 1,020 person-hours
  cost = 6.7 pm × $6,000 ≈ $40,300`, lang: "text" },
      { p: L(
        "**Development labour cost = PM × average labour cost per person-month.** The PM covers the whole project (some analysis, design and testing too), not just coding. The **project budget** adds reserves on top of the estimated cost.",
        "**ค่าแรงพัฒนา = PM × ค่าแรงเฉลี่ยต่อ person-month** PM ครอบคลุมทั้งโครงการ (รวมการวิเคราะห์ ออกแบบ และทดสอบบางส่วน) ไม่ใช่แค่การเขียนโค้ด ส่วน **project budget** บวกเงินสำรองเพิ่มจากต้นทุนที่ประมาณ",
      )},
      { summary: [
        L("WBS by product (problem) or by phase (process) decomposition.", "WBS แตกตามผลิตภัณฑ์ (problem) หรือตาม phase (process)"),
        L("Analogous = historical data; parametric = formula (COCOMO II). 1 pm = 152 hours = 19 days.", "analogous = ข้อมูลในอดีต, parametric = สูตร (COCOMO II), 1 pm = 152 ชั่วโมง = 19 วัน"),
        L("Agile: points / velocity = sprints → duration → cost.", "agile: point / velocity = จำนวน sprint → ระยะเวลา → ต้นทุน"),
        L("FPA: EI, EO, EQ (transactions) + ILF, EIF (data), rated by DET/FTR/RET; VAF = 0.65 + 0.01ΣFi.", "FPA: EI, EO, EQ (transaction) + ILF, EIF (data) ให้คะแนนด้วย DET/FTR/RET, VAF = 0.65 + 0.01ΣFi"),
        L("COCOMO II: PM = 2.94 × Size^E × ΠEM, E = 0.91 + 0.01ΣSF; cost = PM × rate.", "COCOMO II: PM = 2.94 × Size^E × ΠEM, E = 0.91 + 0.01ΣSF, cost = PM × ค่าแรง"),
      ]},
    ],
  },
  {
    section: PROC,
    title: L("Schedule, team, leadership and risk", "ตารางเวลา ทีม ภาวะผู้นำ และความเสี่ยง"),
    blocks: [
      { h: L("Creating the schedule", "การทำตารางเวลา") },
      { list: [
        L("Define **activities** that produce the deliverables on the WBS; name them with **verbs**.", "กำหนด **activity** ที่สร้าง deliverable ใน WBS ตั้งชื่อด้วย **คำกริยา**"),
        L("Determine **dependencies** between activities.", "หา **dependency** ระหว่าง activity"),
        L("Estimate each activity's **duration** (effort on the calendar) and **resources**.", "ประมาณ **ระยะเวลา** (effort บนปฏิทิน) และ **ทรัพยากร** ของแต่ละ activity"),
      ]},
      { p: L(
        "In a Scrum project the overall WBS activities have durations and dependencies and are drawn as a **Gantt chart** for the whole project; sprint-backlog tasks have effort but no dependencies and are tracked with a **burndown chart** for one iteration.",
        "ในโครงการ Scrum activity ใน WBS ภาพรวมมีระยะเวลาและ dependency และวาดเป็น **Gantt chart** สำหรับทั้งโครงการ ส่วน task ใน sprint backlog มี effort แต่ไม่มี dependency และติดตามด้วย **burndown chart** สำหรับรอบเดียว",
      )},
      { h: L("Staffing the team", "การจัดทีม") },
      { list: [
        L("**Functional** organisation: the team and its members sit under a functional unit (department).", "องค์กรแบบ **functional:** ทีมและสมาชิกอยู่ใต้หน่วยงานตามหน้าที่ (แผนก)"),
        L("**Project(ized)**: the team is assigned to a project within a program (a group of related projects).", "แบบ **project(ized):** ทีมถูกมอบหมายให้โครงการภายใน program (กลุ่มโครงการที่เกี่ยวข้องกัน)"),
        L("**Matrix**: members report to **both** a project and a functional unit.", "แบบ **matrix:** สมาชิกขึ้นกับ **ทั้ง** โครงการและหน่วยงานตามหน้าที่"),
        L("**Team size:** communication lines grow quickly, n(n−1)/2, as people are added. Traditional projects with many people form a reporting structure with sub-teams (PM, technical lead, functional lead, analysts, devs, testers). Agile teams are **peer and cross-functional**, no more than about 10 people (PO, Scrum Master, developers who analyse, design, code and test).", "**ขนาดทีม:** เส้นการสื่อสารเพิ่มเร็วเป็น n(n−1)/2 เมื่อเพิ่มคน โครงการแบบดั้งเดิมที่คนเยอะจะมีโครงสร้างรายงานและทีมย่อย (PM, technical lead, functional lead, analyst, dev, tester) ส่วนทีม agile **เท่าเทียมและ cross-functional** ไม่เกินราว 10 คน (PO, Scrum Master, developer ที่วิเคราะห์ ออกแบบ เขียนโค้ด และทดสอบ)"),
      ]},
      { h: L("Leadership styles", "รูปแบบภาวะผู้นำ") },
      { p: L(
        "A leader focuses on long-term goals and the big picture and inspires people toward them. There's no single best style; good leaders adapt to the situation.",
        "ผู้นำเน้นเป้าหมายระยะยาวและภาพใหญ่ และสร้างแรงบันดาลใจให้คนไปถึง ไม่มีรูปแบบที่ดีที่สุดแบบเดียว ผู้นำที่ดีปรับตามสถานการณ์",
      )},
      { code: `style          motto                    works when                       risk
Coercive       "Do what I say"          crisis, turnaround, disaster,    kills flexibility
                                        problem employees                and motivation
Authoritative  "Come with me"           a clear new vision is needed;    fails with experts
               (goal given, means free)                                  who know more
Affiliative    "People come first"      building harmony, morale         poor performance
                                                                         goes uncorrected
Democratic     everyone has a voice     need buy-in and fresh ideas      endless meetings
Pacesetting    "Do as I do, now"        self-motivated, highly           others feel
               (high standards)         competent team                   overwhelmed
Coaching       "Try this"               people know their weaknesses     fails if they
               (personal development)   and want to improve              resist change`, lang: "text" },
      { p: L(
        "The lecture's quiz: critical defects found, the team keeps arguing and blaming, so you take charge and issue orders → **coercive**. You decide to overhaul the process with agile and automated testing and tell the team where you're heading → **authoritative**.",
        "แบบฝึกในสไลด์: เจอ defect ร้ายแรง ทีมทะเลาะและโทษกันไปมา คุณจึงเข้าคุมและสั่งงาน → **coercive** คุณตัดสินใจยกเครื่องกระบวนการด้วย agile และ automated testing แล้วบอกทีมว่าจะไปทางไหน → **authoritative**",
      )},
      { h: L("Conflict management", "การจัดการความขัดแย้ง") },
      { code: `Confrontation /   bring parties together, discuss openly,   important, long-term issue;
problem-solving   find a solution for both (win-win)        trust matters
Compromise        each side gives up part (acceptable,      equal power, need a
                  not ideal)                                 temporary settlement
Smoothing /       stress agreement, downplay differences;   relationship matters more,
accommodating     one side may yield                         minor conflict
Forcing           use authority to win (win-lose)           emergencies, unpopular but
                                                             necessary decisions
Withdrawal /      step back, postpone                        trivial issue, need a
avoiding                                                     cool-down or more info`, lang: "text" },
      { p: L(
        "Quiz: the PM prefers printer supplier A, the analyst wants B for its toner discount, and the PM finally agrees B is fine too → **smoothing (accommodating)**. Two designers have argued for weeks, the deadline is postponed, and the PM sends them to other projects for a week to cool down → **withdrawal (avoiding)**.",
        "แบบฝึก: PM อยากได้ผู้ขาย printer A, analyst อยากได้ B เพราะลดราคาหมึก แล้ว PM ยอมว่า B ก็ได้ → **smoothing (accommodating)** ส่วนนักออกแบบสองคนเถียงกันหลายสัปดาห์ เลื่อน deadline แล้ว PM ส่งไปช่วยโครงการอื่นหนึ่งสัปดาห์ให้ใจเย็น → **withdrawal (avoiding)**",
      )},
      { h: L("Risk management", "การบริหารความเสี่ยง") },
      { p: L(
        "A **risk** is an uncertainty that can have a **negative** effect (finishing late or over budget) or a **positive** one (an opportunity: finishing early, good publicity). The process: **identification → analysis → responses → monitoring**, documented in a **risk register** (ID, rank, description, category, root cause, triggers, responses, owner, probability, impact, status).",
        "**ความเสี่ยง** คือความไม่แน่นอนที่อาจส่งผล **ลบ** (เสร็จช้าหรือเกินงบ) หรือ **บวก** (โอกาส: เสร็จเร็ว ได้ภาพลักษณ์ดี) กระบวนการ: **ระบุ → วิเคราะห์ → ตอบสนอง → ติดตาม** บันทึกใน **risk register** (ID, อันดับ, คำอธิบาย, หมวด, สาเหตุ, trigger, การตอบสนอง, เจ้าของ, โอกาส, ผลกระทบ, สถานะ)",
      )},
      { list: [
        L("**Sources of risk in IT projects:** market (useful? marketable?), financial (meets ROI and payback?), technology (leading/bleeding edge; hardware, software, network), people (right skills?), structure/process (how much change to users' work and procedures?).", "**แหล่งความเสี่ยงในโครงการ IT:** ตลาด (มีประโยชน์ไหม ขายได้ไหม), การเงิน (ได้ตาม ROI และระยะคืนทุนไหม), เทคโนโลยี (ใหม่มากเกินไหม แยกเป็น hardware, software, network), คน (มีทักษะที่ต้องใช้ไหม), โครงสร้าง/กระบวนการ (เปลี่ยนงานและขั้นตอนของผู้ใช้มากแค่ไหน)"),
        L("**Analysis:** assess **probability × impact** to rank risks (e.g. on a high/medium/low matrix).", "**วิเคราะห์:** ประเมิน **โอกาส × ผลกระทบ** เพื่อจัดอันดับ (เช่นบนตาราง สูง/กลาง/ต่ำ)"),
      ]},
      { code: `response      what it does                               example
Avoidance     eliminate the cause                        keep familiar hardware/software
                                                         instead of unfamiliar ones
Acceptance    accept the consequences if it happens      use a backup room if the review
                                                         meeting site is unavailable
Transference  shift consequences and responsibility      buy insurance or a warranty for
              to a third party                           specific hardware
Mitigation    reduce impact by reducing probability      proven technology, competent
                                                         people, analysis and validation`, lang: "text" },
      { summary: [
        L("Schedule: activities (verbs) → dependencies → durations; Gantt for the project, burndown for a sprint.", "ตารางเวลา: activity (คำกริยา) → dependency → ระยะเวลา, Gantt สำหรับทั้งโครงการ, burndown สำหรับ sprint"),
        L("Functional, projectized, matrix organisations; keep teams small (links = n(n−1)/2).", "องค์กรแบบ functional, projectized, matrix และทีมควรเล็ก (เส้นการสื่อสาร = n(n−1)/2)"),
        L("Six leadership styles: coercive, authoritative, affiliative, democratic, pacesetting, coaching.", "ภาวะผู้นำหกแบบ: coercive, authoritative, affiliative, democratic, pacesetting, coaching"),
        L("Five conflict modes: confrontation, compromise, smoothing, forcing, withdrawal.", "การจัดการความขัดแย้งห้าแบบ: confrontation, compromise, smoothing, forcing, withdrawal"),
        L("Risk: identify → analyse (probability × impact) → respond (avoid, accept, transfer, mitigate) → monitor.", "ความเสี่ยง: ระบุ → วิเคราะห์ (โอกาส × ผลกระทบ) → ตอบสนอง (avoid, accept, transfer, mitigate) → ติดตาม"),
      ]},
    ],
  },
];
