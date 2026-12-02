import { L, type Lesson } from "../types";
import { DES } from "./se-design";

/** Software Engineering (2110423): physical architecture, HCI layer, microservices intro, design for security. */

export const physicalLesson: Lesson = {
  section: DES,
  title: L("Physical architecture based on non-functional requirements", "Physical architecture ตาม non-functional requirement"),
  blocks: [
    { p: L(
      "Most systems span several networked computers. **Physical architecture layer design** decides how the system is distributed across them and which hardware and software are used. It's usually constrained by existing systems and networks, and the **non-functional requirements** drive it.",
      "ระบบส่วนใหญ่กระจายอยู่บนหลายเครื่องที่เชื่อมเครือข่ายกัน **physical architecture layer design** ตัดสินว่าระบบกระจายไปบนเครื่องเหล่านั้นอย่างไร และใช้ hardware กับ software อะไร มักถูกจำกัดด้วยระบบและเครือข่ายที่มีอยู่ และ **non-functional requirement** เป็นตัวขับหลัก",
    )},
    { code: `software components (decide which runs where)
  data storage          files, databases
  data access logic     data access & manipulation (DAM) classes, SQL queries   ┐ back end
  application logic     the problem-domain layer                                 ┘
  presentation logic    the HCI layer                                             front end
hardware components     clients (desktops, laptops, phones), servers, networks`, lang: "text" },
    { h: L("Computing architectures", "สถาปัตยกรรมการประมวลผล") },
    { code: `server-based   the server does all four functions; the client (a terminal) only sends
               keystrokes and displays → one point of control, but the server overloads
               and upgrades come in big expensive increments
client-based   PCs do the logic; the server only stores data → simple, but all data
               is downloaded to clients → heavy network traffic, weak clients
client-server  processing is balanced between client and server (most common today)
  thin client    presentation logic only (current practice)
  thick client   presentation + application logic
  2-tier         client ↔ server (application + data)
  3-tier         client (presentation) ↔ application server ↔ database server
  n-tier         application logic split over several servers (web server + app
                 server…) + data server; common in e-commerce; best load balancing`, lang: "text" },
    { code: `                        server-based   client-based   client-server
cost of infrastructure  very high      medium         low
cost of development     medium         low            high
ease of development     low            high           low–medium
interface capabilities  low            high           high
control and security    high           low            medium
scalability             low            medium         high`, lang: "text" },
    { p: L(
      "Selection factors: infrastructure cost (initial and growth), development cost, ease of development (skills, GUI tools), interface capabilities (character-based vs GUI/web), control and security (one point vs many), and scalability (incremental growth).",
      "ปัจจัยในการเลือก: ต้นทุนโครงสร้างพื้นฐาน (ตอนเริ่มและตอนขยาย), ต้นทุนการพัฒนา, ความง่ายในการพัฒนา (ทักษะ, เครื่องมือ GUI), ความสามารถของ interface (character-based กับ GUI/web), การควบคุมและความปลอดภัย (จุดเดียวหรือหลายจุด) และการขยาย (เพิ่มทีละส่วน)",
    )},
    { list: [
      L("**Cloud computing:** IT as a pay-as-you-go utility. Deployment models: **private** (one organisation), **public** (anyone), **hybrid** (e.g. a private cloud that uses a public cloud for storage or load spikes). Service models: **SaaS** (Salesforce, Google Apps, Outlook, Dropbox), **PaaS**, **IaaS**.", "**Cloud computing:** IT เป็นสาธารณูปโภคแบบจ่ายตามใช้ deployment model: **private** (องค์กรเดียว), **public** (ใครก็ใช้ได้), **hybrid** (เช่น private cloud ที่ใช้ public cloud เก็บข้อมูลหรือรับโหลดพุ่ง) service model: **SaaS** (Salesforce, Google Apps, Outlook, Dropbox), **PaaS**, **IaaS**"),
      L("**Ubiquitous computing and IoT:** computing in everyday things that fades into the background, connected over the Internet (RFID, QR codes, Bluetooth, ZigBee, Wi-Fi Direct; phones with GPS, accelerometer, gyroscope).", "**Ubiquitous computing และ IoT:** การประมวลผลอยู่ในสิ่งของประจำวันจนกลืนไปกับฉากหลัง และเชื่อมต่อผ่าน Internet (RFID, QR code, Bluetooth, ZigBee, Wi-Fi Direct; มือถือที่มี GPS, accelerometer, gyroscope)"),
      L("**Green IT:** less e-waste, longer replacement cycles (e.g. Linux on older PCs), data centres in cold places or on alternative energy, virtualisation to cut server counts, Energy Star devices, less paper.", "**Green IT:** ลดขยะอิเล็กทรอนิกส์, ใช้เครื่องนานขึ้น (เช่นลง Linux ในเครื่องเก่า), data center ในที่หนาวหรือใช้พลังงานทางเลือก, ใช้ virtualization ลดจำนวน server, อุปกรณ์ Energy Star, ลดกระดาษ"),
    ]},
    { h: L("How NFRs choose the architecture", "NFR เลือกสถาปัตยกรรมอย่างไร") },
    { code: `NFR                          favours
Operational
  system integration         thin/thick client-server (desktop tools like Excel);
                             server-based (integrating with other server systems)
  portability                thin client-server (web standards reach any platform)
  maintainability            thin client-server or server-based (update in one place)
Performance
  speed and capacity         client-server (scale each tier, tune its hardware)
  availability/reliability   client-server (redundant servers per tier);
                             server-based on Linux/mainframe
Security
  high system value          server-based (mainframe OS) or thin client-server
                             (logic spread over tiers, no single hot spot)
  access control             server-based (all software in one place)
  encryption/authentication  client-server (mature Internet tools)
Cultural & political
  multilingual, customisation,   thin client-server: presentation logic is separate,
  unstated norms                 so it can change per language/user/culture
  legal                          client-server: servers can sit where the law requires`, lang: "text" },
    { h: L("Infrastructure design: deployment diagrams and network models", "Infrastructure design: deployment diagram และ network model") },
    { p: L(
      "Few designs start from scratch; most change or improve existing hardware, software and networks, often with an infrastructure analyst. A **deployment diagram** shows the relationships between hardware and software components:",
      "การออกแบบที่เริ่มจากศูนย์มีน้อย ส่วนใหญ่ปรับหรือปรับปรุง hardware, software และเครือข่ายที่มีอยู่ มักต้องมี infrastructure analyst ช่วย **deployment diagram** แสดงความสัมพันธ์ระหว่าง component ที่เป็น hardware และ software:",
    )},
    { code: `«device» / «server»            a node: any hardware (client PC, server, network device)
«execution environment»        a software node inside a device (EJB container, JVM, Docker)
«artifact» / «database» / «JSP» a piece of the system installed on a node (code, files, data)
────── «https:443» ──────      communication path between nodes (with protocol stereotype)
- - - - ▶                      dependency between artifacts, or artifact → node

type-level diagram     kinds of nodes (WebServer)
instance-level         actual machines (web01 : WebServer)
compact form           artifacts listed inside the node box (no dependencies shown)

load-related patterns
  horizontal clustering (scaling out)   more identical servers behind a load balancer
  vertical clustering   (scaling up)    a bigger machine / more processes on one machine`, lang: "text" },
    { p: L(
      "A **network model** shows the major components and their **geographic locations**, to convey the system's complexity and how its software fits together. There's no single notation; deployment-diagram notation works. A **top-level** model shows locations (and how costly the communication will be); **low-level** models add detail, using packages to hide what isn't needed.",
      "**network model** แสดง component หลักและ **ตำแหน่งทางภูมิศาสตร์** เพื่อสื่อความซับซ้อนของระบบและว่าซอฟต์แวร์ประกอบกันอย่างไร ไม่มีสัญลักษณ์มาตรฐานเดียว ใช้สัญลักษณ์ของ deployment diagram ได้ model **ระดับบน** แสดงสถานที่ (และค่าใช้จ่ายด้านการสื่อสาร) ส่วน model **ระดับล่าง** เพิ่มรายละเอียด โดยใช้ package ซ่อนส่วนที่ไม่จำเป็น",
    )},
    { summary: [
      L("Four software functions: data storage, data access logic, application logic, presentation logic.", "ฟังก์ชันซอฟต์แวร์สี่ส่วน: data storage, data access logic, application logic, presentation logic"),
      L("Server-based (control, expensive) vs client-based (cheap, traffic) vs client-server (scalable, complex); thin vs thick; 2/3/n-tier.", "server-based (ควบคุมได้ แพง) vs client-based (ถูก traffic สูง) vs client-server (ขยายได้ ซับซ้อน); thin vs thick; 2/3/n-tier"),
      L("NFRs pick the architecture: thin client-server wins on portability, scalability, multilingual UI.", "NFR เลือกสถาปัตยกรรม: thin client-server ชนะเรื่อง portability, scalability, UI หลายภาษา"),
      L("Deployment diagram: nodes, artifacts, communication paths; network model: locations.", "deployment diagram: node, artifact, communication path; network model: สถานที่"),
    ]},
  ],
};

export const hciLesson: Lesson = {
  section: DES,
  title: L("HCI layer design: UI principles, navigation, input and output", "HCI layer design: หลัก UI, navigation, input และ output"),
  blocks: [
    { p: L(
      "**Interface design** defines how the system interacts with external entities. **System interfaces** (machine to machine) belong to systems integration; **user interfaces** (human to computer) are the subject here. (Dennis, Wixom & Tegarden, ch. 10.)",
      "**Interface design** กำหนดว่าระบบโต้ตอบกับสิ่งภายนอกอย่างไร **system interface** (เครื่องกับเครื่อง) เป็นเรื่องของ systems integration ส่วน **user interface** (คนกับคอมพิวเตอร์) คือเรื่องของบทนี้ (Dennis, Wixom & Tegarden บทที่ 10)",
    )},
    { h: L("Six principles of UI design", "หลักการออกแบบ UI หกข้อ") },
    { list: [
      L("**Layout:** arrange items in areas (navigation, reports & forms, status); group like items; each area self-contained; a natural flow (western readers go left-to-right, top-to-bottom; other regions may differ).", "**Layout:** จัดของเป็นพื้นที่ (navigation, รายงานและฟอร์ม, สถานะ) รวมของที่คล้ายกันไว้ด้วยกัน แต่ละพื้นที่สมบูรณ์ในตัว และไหลอย่างเป็นธรรมชาติ (คนตะวันตกอ่านซ้ายไปขวา บนลงล่าง ภูมิภาคอื่นอาจต่างกัน)"),
      L("**Content awareness:** users always know what they're looking at: titles on every screen, field labels, menus/breadcrumbs showing where they are and how they got there, clearly grouped areas, and preparation date and version on forms and reports.", "**Content awareness:** ผู้ใช้รู้เสมอว่ากำลังดูอะไร: มีชื่อทุกหน้าจอ ป้ายชื่อ field เมนู/breadcrumb บอกว่าอยู่ที่ไหนและมาอย่างไร พื้นที่จัดกลุ่มชัดเจน และฟอร์ม/รายงานมีวันที่จัดทำและ version"),
      L("**Aesthetics:** functional, inviting and pleasing; minimalist; white space. Density depends on expertise: **novices prefer < 50%** of the screen filled with information, **experts > 50%**. One font family at similar sizes; avoid italics and underlining; **serif** reads best on paper, **sans serif** on screens; no ALL CAPS except titles; colour sparingly (black on white most readable, blue on red least).", "**Aesthetics:** ใช้งานได้ ชวนใช้ และสวย, เรียบง่าย, มีช่องว่าง ความหนาแน่นขึ้นกับความชำนาญ: **มือใหม่ชอบข้อมูล < 50%** ของหน้าจอ **ผู้เชี่ยวชาญ > 50%** ใช้ฟอนต์ตระกูลเดียวขนาดใกล้กัน เลี่ยงตัวเอียงและขีดเส้นใต้ **serif** อ่านง่ายบนกระดาษ **sans serif** บนจอ ห้ามตัวพิมพ์ใหญ่ทั้งหมดยกเว้นหัวเรื่อง ใช้สีน้อยๆ (ดำบนขาวอ่านง่ายที่สุด น้ำเงินบนแดงยากที่สุด)"),
      L("**User experience:** **ease of learning** (novices and infrequent users; systems with many users) vs **ease of use** (experts; specialised systems). When they conflict, offer multiple interfaces (simple and powerful).", "**User experience:** **ease of learning** (มือใหม่และคนที่ใช้นานๆ ครั้ง; ระบบที่มีผู้ใช้มาก) กับ **ease of use** (ผู้เชี่ยวชาญ; ระบบเฉพาะทาง) ถ้าขัดกันให้มีหลาย interface (แบบง่ายและแบบทรงพลัง)"),
      L("**Consistency:** all parts work the same way, so users predict what happens: navigation controls, terminology (same words on forms and reports), content and layout.", "**Consistency:** ทุกส่วนทำงานแบบเดียวกัน ผู้ใช้จึงเดาได้ว่าจะเกิดอะไร: ปุ่ม navigation, คำศัพท์ (คำเดียวกันในฟอร์มและรายงาน), เนื้อหาและ layout"),
      L("**Minimal user effort:** the **three-click rule**: from the main menu to the information wanted in no more than three clicks.", "**Minimal user effort:** **กฎสามคลิก**: จากเมนูหลักไปถึงข้อมูลที่ต้องการภายในไม่เกินสามคลิก"),
    ]},
    { p: L(
      "Pressman's list of interface principles adds: anticipation, communication, controlled autonomy, efficiency, flexibility, focus on the user's task, human interface objects, latency reduction, learnability, metaphors, readability, track state and visible navigation.",
      "รายการหลักการของ Pressman เพิ่มเติม: anticipation, communication, controlled autonomy, efficiency, flexibility, focus on the user's task, human interface objects, latency reduction, learnability, metaphors, readability, track state และ visible navigation",
    )},
    { h: L("The UI design process", "กระบวนการออกแบบ UI") },
    { p: L(
      "Use-case-driven, incremental and iterative: **use scenario development → interface structure design → interface standards design → interface design prototyping → interface evaluation**, looping back as needed.",
      "ขับด้วย use case เพิ่มทีละส่วนและวนรอบ: **use scenario development → interface structure design → interface standards design → interface design prototyping → interface evaluation** แล้ววนกลับตามต้องการ",
    )},
    { list: [
      L("**Use scenarios:** simple narratives of the steps users take for part of their work; **one path through an essential use case**; document the most common ones so the design suits them.", "**Use scenario:** เรื่องเล่าง่ายๆ ของขั้นตอนที่ผู้ใช้ทำในงานส่วนหนึ่ง เป็น **เส้นทางเดียวผ่าน essential use case** เขียนเฉพาะกรณีที่พบบ่อยที่สุด เพื่อให้การออกแบบเหมาะกับกรณีเหล่านั้น"),
      L("**Structure:** a **Windows Navigation Diagram (WND)**, like a state machine for the UI: boxes are windows, forms, reports and buttons (with stereotypes); a single arrow means no return, a double arrow means return to the calling screen.", "**Structure:** **Windows Navigation Diagram (WND)** คล้าย state machine ของ UI: กล่องคือ window, form, report, button (มี stereotype) ลูกศรเดี่ยว = ไม่กลับ ลูกศรคู่ = กลับไปหน้าที่เรียก"),
      L("**Standards:** the **interface metaphor** (shopping cart, bookshelf), **objects** (names of things: CD, book), **actions** (consistent command words: buy vs purchase, modify vs change), **icons**, and templates.", "**Standards:** **interface metaphor** (ตะกร้าสินค้า, ชั้นหนังสือ), **object** (ชื่อสิ่งของ: CD, หนังสือ), **action** (คำสั่งที่สม่ำเสมอ: buy หรือ purchase, modify หรือ change), **icon** และ template"),
      L("**Prototyping,** in increasing detail: **storyboard** (hand-drawn screens), **windows layout diagram** (computer-drawn storyboard), **HTML prototype** (linked web pages), **language prototype** (built in the real language, no real functionality).", "**Prototyping** เรียงจากละเอียดน้อยไปมาก: **storyboard** (วาดหน้าจอด้วยมือ), **windows layout diagram** (storyboard ที่วาดด้วยคอมพิวเตอร์), **HTML prototype** (หน้าเว็บที่ลิงก์กัน), **language prototype** (สร้างด้วยภาษาจริง แต่ไม่มีฟังก์ชันจริง)"),
      L("**Evaluation** (before the system is built, by as many people as possible): **heuristic** (experts check against principles), **walkthrough** (the team presents the prototype to users), **interactive** (one user works through real use scenarios with a team member), **formal usability testing** (users try it alone in a lab, recorded).", "**Evaluation** (ก่อนสร้างระบบ ให้คนประเมินมากที่สุด): **heuristic** (ผู้เชี่ยวชาญตรวจตามหลักการ), **walkthrough** (ทีมนำเสนอ prototype ให้ผู้ใช้), **interactive** (ผู้ใช้หนึ่งคนลองตาม use scenario จริงกับสมาชิกทีม), **formal usability testing** (ผู้ใช้ลองเองใน lab และถูกบันทึก)"),
    ]},
    { h: L("Navigation design", "Navigation design") },
    { p: L(
      "Navigation should be so simple users never notice it. Principles: **prevent mistakes** (disable invalid options, confirm destructive actions), **simplify recovery** (undo), and use a **consistent grammar order**: object-action (File ► Open) or action-object (Open ► File), but not both.",
      "navigation ควรง่ายจนผู้ใช้ไม่รู้สึกถึงมัน หลักการ: **ป้องกันความผิดพลาด** (ปิดตัวเลือกที่ใช้ไม่ได้ ยืนยันก่อนลบ), **ทำให้แก้ไขง่าย** (undo) และใช้ **ลำดับไวยากรณ์ที่สม่ำเสมอ**: object-action (File ► Open) หรือ action-object (Open ► File) อย่างใดอย่างหนึ่ง",
    )},
    { code: `navigation controls
  hardware   keyboard, mouse, trackball, touch screen, microphone
  software   command language (UNIX, SQL) · natural language (chatbots) ·
             menus · direct manipulation (drag and drop, resize) · voice recognition
menu types   menu bar · drop-down · pop-up · tab menu · icon toolbar · cascading menu ·
             grayed-out options · menu group separators
messages     error (not permitted) · confirmation ("Are you sure?") ·
             acknowledgment ("Order entered") · delay (still running) · help`, lang: "text" },
    { p: L(
      "Navigation is documented with WNDs and **real use cases**: essential use cases evolve into real ones by describing events in terms of the actual interface ('the rep clicks Clients'). Multi-platform apps need real use cases per platform.",
      "navigation บันทึกด้วย WND และ **real use case**: essential use case กลายเป็น real use case เมื่อบรรยายเหตุการณ์ด้วย interface จริง ('พนักงานกดปุ่ม Clients') แอปหลาย platform ต้องมี real use case แยกต่อ platform",
    )},
    { h: L("Input design", "Input design") },
    { list: [
      L("Goal: simplify collecting **accurate** information. Choose **online vs batch** processing; **capture data at the source**; prefer **source data automation** (magnetic stripe, barcode, QR code, RFID, smart card, OCR) over manual entry; **minimise keystrokes** (defaults, don't retype known data).", "เป้าหมาย: ทำให้เก็บข้อมูลที่ **ถูกต้อง** ได้ง่าย เลือกประมวลผลแบบ **online หรือ batch**, **เก็บข้อมูลที่ต้นทาง**, ใช้ **source data automation** (แถบแม่เหล็ก, barcode, QR code, RFID, smart card, OCR) แทนการพิมพ์เอง และ **ลดการกดแป้น** (ค่าเริ่มต้น ไม่ต้องพิมพ์ข้อมูลที่รู้แล้วซ้ำ)"),
      L("**Input types:** text boxes (free form), number boxes with automatic formatting (3451236789 → (345)-123-6789), password boxes (masked, no copy), **check boxes** (several may be chosen), **radio buttons** (mutually exclusive), list boxes, drop-down lists, combo boxes, sliders, calendars.", "**ประเภท input:** text box (พิมพ์อิสระ), number box ที่จัดรูปแบบอัตโนมัติ (3451236789 → (345)-123-6789), password box (ซ่อนตัวอักษร copy ไม่ได้), **check box** (เลือกได้หลายอัน), **radio button** (เลือกได้อันเดียว), list box, drop-down list, combo box, slider, calendar"),
      L("**Validation** before accepting data: **completeness**, **format** (MM/DD/YYYY), **range** (min–max), **check digit** (catches typos in numbers), **consistency** (related fields agree), **database checks** (entity and referential integrity).", "**Validation** ก่อนรับข้อมูล: **completeness**, **format** (MM/DD/YYYY), **range** (ต่ำสุด–สูงสุด), **check digit** (จับการพิมพ์ตัวเลขผิด), **consistency** (field ที่เกี่ยวกันสอดคล้องกัน), **database check** (entity และ referential integrity)"),
    ]},
    { h: L("Output design", "Output design") },
    { list: [
      L("Understand how and how often a report is used (detail vs summary, real-time vs batch); manage the information load (only what's needed, most important at the top); **minimise bias**, especially in charts.", "เข้าใจว่ารายงานถูกใช้อย่างไรและบ่อยแค่ไหน (ละเอียดหรือสรุป, real-time หรือ batch), จัดการปริมาณข้อมูล (เฉพาะที่จำเป็น ส่วนสำคัญอยู่บน) และ **ลด bias** โดยเฉพาะในกราฟ"),
      L("Media: electronic (on screen) or hard copy. Types: **detail reports**, **summary reports**, **turnaround documents** (go out and come back, e.g. a bill with a tear-off payment slip), **graphs**.", "สื่อ: อิเล็กทรอนิกส์ (บนจอ) หรือกระดาษ ประเภท: **detail report**, **summary report**, **turnaround document** (ส่งออกไปแล้วกลับมา เช่น ใบแจ้งหนี้ที่มีส่วนฉีกส่งชำระ), **กราฟ**"),
      L("Misleading charts to avoid: a truncated y-axis that makes small changes look major; 3-D pie charts where front slices look bigger.", "กราฟที่ชวนเข้าใจผิดที่ต้องเลี่ยง: แกน y ที่ไม่เริ่มจากศูนย์ทำให้การเปลี่ยนแปลงเล็กดูใหญ่, pie chart 3 มิติที่ชิ้นด้านหน้าดูใหญ่กว่า"),
    ]},
    { p: L(
      "NFRs shape the HCI layer too: **operational** (platform: GUI, web, mobile), **performance** (mobile and web add delays), **security** (log-on controls, encryption), **political and cultural** (date formats MM/DD/YY vs DD/MM/YY, colours, currencies).",
      "NFR กำหนดชั้น HCI ด้วย: **operational** (platform: GUI, web, mobile), **performance** (mobile และ web เพิ่มความล่าช้า), **security** (การ log-on, การเข้ารหัส), **political และ cultural** (รูปแบบวันที่ MM/DD/YY หรือ DD/MM/YY, สี, สกุลเงิน)",
    )},
    { summary: [
      L("Six principles: layout, content awareness, aesthetics, user experience, consistency, minimal user effort (3 clicks).", "หลักหกข้อ: layout, content awareness, aesthetics, user experience, consistency, minimal user effort (3 คลิก)"),
      L("Process: use scenarios → structure (WND) → standards → prototyping → evaluation.", "กระบวนการ: use scenario → structure (WND) → standards → prototyping → evaluation"),
      L("Prototypes: storyboard < windows layout diagram < HTML < language. Evaluation: heuristic, walkthrough, interactive, formal usability.", "prototype: storyboard < windows layout diagram < HTML < language. evaluation: heuristic, walkthrough, interactive, formal usability"),
      L("Navigation: prevent mistakes, easy recovery, consistent grammar; messages: error, confirmation, acknowledgment, delay, help.", "navigation: ป้องกันความผิด, แก้ง่าย, ไวยากรณ์สม่ำเสมอ; message: error, confirmation, acknowledgment, delay, help"),
      L("Input: capture at source, automate, minimise keystrokes, validate. Output: detail, summary, turnaround, graphs, no bias.", "input: เก็บที่ต้นทาง, อัตโนมัติ, ลดการกดแป้น, validate. output: detail, summary, turnaround, กราฟ, ไม่มี bias"),
    ]},
  ],
};

export const microLesson: Lesson = {
  section: DES,
  title: L("Introduction to microservice architecture", "รู้จัก microservice architecture"),
  blocks: [
    { p: L(
      "Based on Chris Richardson's *Microservices Patterns*. The **Software Architecture** track goes deeper (decomposition, DDD, communication, sagas, API gateways); this lesson keeps only the introduction the SE course covers.",
      "อ้างอิงหนังสือ *Microservices Patterns* ของ Chris Richardson แทร็ก **Software Architecture** ลงลึกกว่านี้ (การแบ่ง service, DDD, การสื่อสาร, saga, API gateway) บทนี้เก็บเฉพาะส่วนแนะนำที่วิชา SE สอน",
    )},
    { p: L(
      "**Software architecture** is the high-level blueprint: the elements of a system and how they interact. It matters because it determines the **-ilities** (quality attributes) and, especially today, **development velocity**. Modern development aims to 'move fast without breaking things', using a **process** (DevOps, continuous delivery/deployment), an **organisation** (small, autonomous teams) and an **architecture** that supports both.",
      "**Software architecture** คือพิมพ์เขียวระดับสูง: องค์ประกอบของระบบและวิธีที่มันโต้ตอบกัน มันสำคัญเพราะกำหนด **-ility** (quality attribute) และโดยเฉพาะในปัจจุบันคือ **ความเร็วในการพัฒนา** การพัฒนาสมัยใหม่ต้องการ 'ไปเร็วโดยไม่ทำของพัง' ด้วย **กระบวนการ** (DevOps, continuous delivery/deployment), **องค์กร** (ทีมเล็กที่ทำงานอิสระ) และ **สถาปัตยกรรม** ที่รองรับทั้งสองอย่าง",
    )},
    { list: [
      L("A **small monolith** has good maintainability, testability and deployability.", "**monolith ขนาดเล็ก** ดูแลง่าย ทดสอบง่าย และ deploy ง่าย"),
      L("Successful apps keep growing, with more teams on one codebase, until **monolithic hell**: the complexity intimidates developers, development is slow, the path from commit to deployment is long and arduous, scaling is hard, reliability suffers, and you're locked into an obsolete technology stack.", "แอปที่ประสบความสำเร็จโตเรื่อยๆ มีหลายทีมทำ codebase เดียว จนเข้าสู่ **monolithic hell**: ความซับซ้อนทำให้ developer กลัว พัฒนาช้า ทางจาก commit ถึง deploy ยาวและยาก scale ยาก ความเสถียรลดลง และติดอยู่กับ technology stack ที่ล้าสมัย"),
      L("The **scale cube**: **X-axis** = clone behind a load balancer; **Z-axis** = partition data and route by an attribute (e.g. customer ID); **Y-axis** = **functional decomposition** into services, which is what microservices are.", "**Scale cube**: **แกน X** = clone หลัง load balancer; **แกน Z** = แบ่งข้อมูลและ route ตาม attribute (เช่น customer ID); **แกน Y** = **แยกตามฟังก์ชัน** เป็น service ซึ่งก็คือ microservice"),
    ]},
    { code: `Benefits
1 enables continuous delivery and deployment of large, complex applications
    services are testable, deployable, and teams are autonomous and loosely coupled
2 each service is small and easily maintained
3 services are independently scalable
4 better fault isolation
5 easy to experiment with and adopt new technologies

Drawbacks
1 finding the right set of services is hard — decompose badly and you build a
  distributed monolith (the drawbacks of both styles)
2 distributed systems are complex: inter-service communication, partial failure,
  testing, data consistency across services
3 deploying features that span several services needs careful coordination
4 deciding when to adopt microservices is hard (often too early for a start-up)`, lang: "text" },
    { summary: [
      L("Architecture determines the -ilities and development velocity.", "สถาปัตยกรรมกำหนด -ility และความเร็วในการพัฒนา"),
      L("Small monoliths are fine; large ones fall into monolithic hell.", "monolith เล็กใช้ได้ดี ส่วน monolith ใหญ่ตกสู่ monolithic hell"),
      L("Scale cube: X clone, Z partition, Y functional decomposition (microservices).", "scale cube: X clone, Z partition, Y แยกตามฟังก์ชัน (microservice)"),
      L("Main risk: wrong service boundaries → a distributed monolith.", "ความเสี่ยงหลัก: แบ่ง service ผิด → distributed monolith"),
    ]},
  ],
};

export const securityLesson: Lesson = {
  section: DES,
  title: L("Design for security: web application basics", "Design for security: พื้นฐานความปลอดภัยของ web application"),
  blocks: [
    { p: L(
      "Based on Martin Fowler's *The Basics of Web Application Security* and the **OWASP Top Ten** (Open Worldwide Application Security Project), the standard awareness document of the most critical web risks. Start from **trust**: do we trust the request coming from the user's browser, the connection between browser and app, what upstream services did to the data, and the services and data stores we depend on? The lecture focuses on the top three 2021 risks.",
      "อ้างอิง *The Basics of Web Application Security* ของ Martin Fowler และ **OWASP Top Ten** (Open Worldwide Application Security Project) ซึ่งเป็นเอกสารมาตรฐานของความเสี่ยงที่ร้ายแรงที่สุดบนเว็บ เริ่มจาก **ความไว้ใจ**: เราไว้ใจ request ที่มาจาก browser ของผู้ใช้, การเชื่อมต่อระหว่าง browser กับแอป, สิ่งที่ service ต้นทางทำกับข้อมูล และ service กับ data store ที่เราพึ่งพาหรือไม่? สไลด์เน้นความเสี่ยงสามอันดับแรกของปี 2021",
    )},
    { code: `A01:2021 Broken Access Control   → authenticate users safely · authorize actions ·
                                   protect user sessions
A02:2021 Cryptographic Failures  → protect data in transit · hash and salt passwords
A03:2021 Injection               → reject unexpected input · encode HTML output (XSS) ·
                                   bind parameters for database queries`, lang: "text" },
    { h: L("A01: authenticate users safely", "A01: ยืนยันตัวตนอย่างปลอดภัย") },
    { list: [
      L("**Authentication** = who you are; **authorization** = what you may do. Many people confuse them.", "**Authentication** = คุณคือใคร, **authorization** = คุณทำอะไรได้ หลายคนสับสนสองคำนี้"),
      L("**Know your options:** passwords, third-party identity providers, **2FA/MFA** (SMS codes, authenticator apps generating **TOTPs** such as Google Authenticator or Authy, email verification, hardware tokens and biometrics, push approvals), **SSO** (one login for many apps: convenient and centrally managed, but a single compromised account opens everything).", "**รู้ทางเลือก:** password, identity provider ภายนอก, **2FA/MFA** (รหัสทาง SMS, แอปที่สร้าง **TOTP** อย่าง Google Authenticator หรือ Authy, ยืนยันทางอีเมล, hardware token และ biometric, push ให้กดอนุมัติ), **SSO** (login ครั้งเดียวใช้ได้หลายแอป สะดวกและจัดการจากศูนย์กลาง แต่ถ้าบัญชีเดียวโดนเจาะก็เปิดได้ทุกอย่าง)"),
      L("**Re-authenticate** for important actions (change password or email, transfer money).", "**ให้ยืนยันตัวตนอีกครั้ง** ก่อนทำสิ่งสำคัญ (เปลี่ยนรหัสผ่านหรืออีเมล, โอนเงิน)"),
      L("**Conceal whether users exist:** say 'Incorrect user ID or password', never 'incorrect password'.", "**ไม่บอกว่ามีผู้ใช้นี้หรือไม่:** แสดง 'Incorrect user ID or password' ห้ามบอก 'incorrect password'"),
      L("**Prevent brute force:** temporary lockout or increasing delays after failed attempts, CAPTCHA, rate limits.", "**ป้องกัน brute force:** ล็อกชั่วคราวหรือหน่วงเวลาเพิ่มขึ้นเมื่อใส่ผิด, CAPTCHA, rate limit"),
      L("**No default or hard-coded credentials.** Use a proven framework (e.g. Passport.js) instead of writing your own.", "**ห้ามมี credential ค่าเริ่มต้นหรือฝังในโค้ด** และใช้ framework ที่พิสูจน์แล้ว (เช่น Passport.js) แทนการเขียนเอง"),
    ]},
    { h: L("A01: authorize actions", "A01: ตรวจสิทธิ์การกระทำ") },
    { list: [
      L("**Authorize on the server.** Hiding a button in the UI is not access control; the API must check every request.", "**ตรวจสิทธิ์ที่ server** การซ่อนปุ่มใน UI ไม่ใช่การควบคุมสิทธิ์ API ต้องตรวจทุก request"),
      L("**Deny by default:** if a check can't be made or no rule applies, refuse.", "**ปฏิเสธไว้ก่อน:** ถ้าตรวจไม่ได้หรือไม่มีกฎรองรับ ให้ปฏิเสธ"),
      L("**Authorize actions on resources** (can this user edit *this* order?), not just pages.", "**ตรวจสิทธิ์การกระทำต่อ resource** (ผู้ใช้นี้แก้ order *นี้* ได้ไหม?) ไม่ใช่แค่ระดับหน้า"),
      L("**Use policy:** **RBAC** (role-based: permissions attached to roles; good when permissions are fairly static; avoid hard-coding a user like 'admin_kristen') vs **ABAC** (attribute-based: rules over attributes of the user, resource, action and environment such as department, owner or time; good for dynamic, fine-grained rules). Libraries such as **Casbin** implement both.", "**ใช้ policy:** **RBAC** (ตามบทบาท: ผูกสิทธิ์กับ role เหมาะเมื่อสิทธิ์ค่อนข้างคงที่ เลี่ยงการฝังชื่อผู้ใช้อย่าง 'admin_kristen' ในโค้ด) กับ **ABAC** (ตาม attribute: กฎที่ใช้ attribute ของผู้ใช้ resource action และสภาพแวดล้อม เช่น แผนก เจ้าของ เวลา เหมาะกับกฎละเอียดที่เปลี่ยนบ่อย) library อย่าง **Casbin** รองรับทั้งสองแบบ"),
      L("Set `Cache-Control: private, no-cache, no-store` on responses with personal data, so shared caches don't serve them to others.", "ตั้ง `Cache-Control: private, no-cache, no-store` กับ response ที่มีข้อมูลส่วนตัว เพื่อไม่ให้ cache ที่ใช้ร่วมกันส่งให้คนอื่น"),
    ]},
    { code: `OAuth 2.0        open authorization framework: a third party gets limited access to a
                 user's resources (profile, contacts) without learning their credentials;
                 the user grants consent, the app receives an access token
OpenID Connect   identity layer on OAuth 2.0: along with the access token comes an
                 ID token (a JWT) describing the user → authentication
refresh token    gets a new access token automatically when the old one expires,
                 keeping the session alive
JWT              header.payload.signature, each Base64Url-encoded — encoded, NOT encrypted
                 { "alg": "HS256", "typ": "JWT" } . { "sub": "1234567890", "name": "…" } . sig
pitfalls         server doesn't verify the signature · "alg: none" attack ·
                 trivial secret → can lead to A01 Broken Access Control (or A04 Insecure Design)`, lang: "text" },
    { h: L("A01: protect user sessions", "A01: ปกป้อง session ของผู้ใช้") },
    { list: [
      L("**Safe session IDs:** at least **128 bits** from a cryptographically secure random generator; meaningless values.", "**Session ID ที่ปลอดภัย:** อย่างน้อย **128 บิต** จากตัวสุ่มที่ปลอดภัยทางการเข้ารหัส และไม่มีความหมาย"),
      L("**Don't expose session IDs:** never in URLs or logs; use HTTPS so they can't be sniffed.", "**ไม่เปิดเผย session ID:** ห้ามใส่ใน URL หรือ log และใช้ HTTPS เพื่อไม่ให้ถูกดักฟัง"),
      L("**Protect cookies:** `Secure` (HTTPS only), `HttpOnly` (JavaScript can't read it), `SameSite`, narrow `Domain` and `Path`.", "**ปกป้อง cookie:** `Secure` (เฉพาะ HTTPS), `HttpOnly` (JavaScript อ่านไม่ได้), `SameSite`, กำหนด `Domain` และ `Path` ให้แคบ"),
      L("**Manage the life cycle:** idle and absolute timeouts, a new session ID after login, invalidate on logout, and let users terminate all their sessions. Use a session framework rather than your own.", "**จัดการวงจรชีวิต:** timeout เมื่อไม่ใช้และ timeout สูงสุด, เปลี่ยน session ID หลัง login, ยกเลิกเมื่อ logout และให้ผู้ใช้ปิดทุก session ได้ ใช้ framework จัดการ session แทนการเขียนเอง"),
    ]},
    { h: L("A02: protect data in transit and passwords at rest", "A02: ปกป้องข้อมูลระหว่างส่งและรหัสผ่านที่เก็บไว้") },
    { list: [
      L("**HTTPS (TLS) for everything**, not just login forms, or attackers can tamper with plain pages.", "**ใช้ HTTPS (TLS) ทุกหน้า** ไม่ใช่แค่หน้า login ไม่อย่างนั้นผู้โจมตีแก้ไขหน้าที่ไม่เข้ารหัสได้"),
      L("**Get a server certificate** from a CA: **DV** (domain validation), **OV** (organisation validation), **EV** (extended validation). Configure modern TLS (Mozilla's server-side TLS guide) and **verify** with an SSL test (e.g. ImmuniWeb, SSL Labs).", "**ขอ certificate** จาก CA: **DV** (ยืนยันโดเมน), **OV** (ยืนยันองค์กร), **EV** (ยืนยันแบบขยาย) ตั้งค่า TLS ให้ทันสมัย (คู่มือ server-side TLS ของ Mozilla) แล้ว **ตรวจสอบ** ด้วย SSL test (เช่น ImmuniWeb, SSL Labs)"),
      L("**HSTS** (`Strict-Transport-Security` header): the browser converts every HTTP request to HTTPS itself, avoiding the risky HTTP→HTTPS redirect. Make sure the whole site is HTTPS-ready first.", "**HSTS** (header `Strict-Transport-Security`): browser แปลงทุก request HTTP เป็น HTTPS เอง เลี่ยงการ redirect HTTP→HTTPS ที่เสี่ยง แต่ต้องแน่ใจก่อนว่าทั้งเว็บพร้อมใช้ HTTPS"),
      L("**Prevent caching of sensitive data** with `Cache-Control: no-store` (`max-age` limits reuse; `no-cache` forces revalidation).", "**ไม่ให้ cache ข้อมูลอ่อนไหว** ด้วย `Cache-Control: no-store` (`max-age` จำกัดการใช้ซ้ำ, `no-cache` บังคับให้ตรวจใหม่)"),
      L("**Hash and salt passwords:** never store plain text (insiders could read it, leaks expose it). A unique random **salt** per password defeats precomputed rainbow tables. Use a slow, adaptive hash with a **work factor** (**bcrypt**, scrypt, Argon2, PBKDF2), **not MD5 or SHA-1**; store the salt, hash and work factor together.", "**Hash และ salt รหัสผ่าน:** ห้ามเก็บเป็น plain text (คนในอ่านได้ ถ้ารั่วก็เปิดเผย) **salt** สุ่มไม่ซ้ำต่อรหัสผ่านทำให้ rainbow table ที่คำนวณไว้ใช้ไม่ได้ ใช้ hash ที่ช้าและปรับได้ซึ่งมี **work factor** (**bcrypt**, scrypt, Argon2, PBKDF2) **ไม่ใช่ MD5 หรือ SHA-1** และเก็บ salt, hash และ work factor ไว้ด้วยกัน"),
    ]},
    { h: L("A03: injection — XSS", "A03: injection — XSS") },
    { code: `reflected (non-persistent, type 1)  the script rides in a request (usually a URL query)
                                    and the server echoes it back unescaped:
   /search?q=<script>/*malicious*/</script>  →  <p>Search Term: <script>…</script></p>
stored (persistent)                 the script is saved on the server (a comment, a profile)
                                    and served to every visitor
DOM-based                           client-side JS writes untrusted data into the DOM
   dashboard.html?default=<script>alert(document.cookie)</script>  + document.write(...)

prevention   escape/encode untrusted data before rendering · validate and sanitise input ·
             Content Security Policy header (load scripts only from 'self' / listed origins) ·
             automated XSS tests in the build pipeline`, lang: "text" },
    { h: L("A03: injection — SQL and others", "A03: injection — SQL และอื่นๆ") },
    { code: `// vulnerable: user input concatenated into SQL ("Little Bobby Tables", xkcd 327)
const sql = "INSERT INTO students (last, first) VALUES ('" + last + "', '" + first + "')";
// first = "Robert'); DROP TABLE students;--"   → the table is gone

// safe: parameter binding separates code from data
await db.query('INSERT INTO students (last, first) VALUES ($1, $2)', [last, first]);`, lang: "js" },
    { list: [
      L("**Misconceptions:** stored procedures or an ORM don't protect you automatically if they build queries from strings; NoSQL is vulnerable too (MongoDB's `$where` runs JavaScript).", "**ความเข้าใจผิด:** stored procedure หรือ ORM ไม่ได้ป้องกันอัตโนมัติถ้ายังต่อ query จาก string; NoSQL ก็โดนได้ (`$where` ของ MongoDB รัน JavaScript)"),
      L("**Blind vs non-blind SQL injection:** in non-blind, error messages leak information ('This email already exists in users table'); return generic messages.", "**Blind กับ non-blind SQL injection:** แบบ non-blind ข้อความ error เปิดเผยข้อมูล ('This email already exists in users table') ให้ตอบด้วยข้อความกลางๆ"),
      L("**File upload vulnerabilities:** an attacker uploads a script instead of a profile picture. Host uploads on separate storage (CDN, cloud storage), make them non-executable, validate their content, run antivirus.", "**ช่องโหว่การอัปโหลดไฟล์:** ผู้โจมตีอัปโหลด script แทนรูปโปรไฟล์ ให้เก็บไฟล์ไว้ที่ storage แยก (CDN, cloud storage) ทำให้รันไม่ได้ ตรวจเนื้อหา และสแกนไวรัส"),
      L("Besides parameter binding, injection defence needs **input validation** (reject unexpected input) and **HTML encoding** of output.", "นอกจาก parameter binding การป้องกัน injection ยังต้องมี **input validation** (ปฏิเสธ input ที่ไม่คาดคิด) และ **HTML encoding** ของ output"),
    ]},
    { summary: [
      L("OWASP 2021: A01 broken access control, A02 cryptographic failures, A03 injection.", "OWASP 2021: A01 broken access control, A02 cryptographic failures, A03 injection"),
      L("AuthN: MFA, re-auth for important actions, generic login errors, brute-force limits, no default credentials.", "AuthN: MFA, ยืนยันซ้ำก่อนทำสิ่งสำคัญ, error login กลางๆ, จำกัด brute force, ไม่มี credential เริ่มต้น"),
      L("AuthZ: on the server, deny by default, per resource; RBAC vs ABAC. OAuth2 = authorization, OIDC adds an ID token (JWT).", "AuthZ: ที่ server, ปฏิเสธไว้ก่อน, ต่อ resource; RBAC vs ABAC. OAuth2 = authorization, OIDC เพิ่ม ID token (JWT)"),
      L("Sessions: 128-bit random IDs, Secure + HttpOnly + SameSite cookies, timeouts. HTTPS everywhere + HSTS.", "session: ID สุ่ม 128 บิต, cookie Secure + HttpOnly + SameSite, timeout. HTTPS ทุกที่ + HSTS"),
      L("Passwords: salt + slow hash (bcrypt/Argon2), never MD5/SHA-1. XSS: encode output + CSP. SQLi: bind parameters.", "รหัสผ่าน: salt + hash ช้า (bcrypt/Argon2) ห้าม MD5/SHA-1. XSS: encode output + CSP. SQLi: bind parameter"),
    ]},
  ],
};
