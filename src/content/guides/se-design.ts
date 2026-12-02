import { L, type Lesson } from "../types";

export const DES = L("Design, APIs & security", "การออกแบบ, API และความปลอดภัย");

/** Software Engineering (2110423): system and object design, green software, API design, TDD and BDD. */
export const designLessons: Lesson[] = [
  {
    section: DES,
    title: L("System design: subsystems, coupling and cohesion", "System design: subsystem, coupling และ cohesion"),
    blocks: [
      { p: L(
        "**Analysis** focuses on the application domain: **what** the system does. **Design** focuses on the solution domain: **how** (processes, data structures, hardware and software components). System design transforms the analysis model into a design model: identify **design goals**, design the initial **subsystem decomposition** from the use cases and analysis model, and refine it.",
        "**การวิเคราะห์** เน้นโดเมนของปัญหา: ระบบทำ **อะไร** ส่วน **การออกแบบ** เน้นโดเมนของ solution: ทำ **อย่างไร** (กระบวนการ โครงสร้างข้อมูล component ของ hardware และ software) system design แปลง analysis model เป็น design model: ระบุ **design goal** ออกแบบ **การแบ่ง subsystem** เริ่มต้นจาก use case และ analysis model แล้วปรับให้ดีขึ้น",
      )},
      { code: `inputs (from analysis)                  outputs (to implementation)
non-functional requirements, constraints  design goals: qualities of the system
use case model                            software architecture: subsystem decomposition,
object (class) model                        dependencies, mapping to hardware, policies
a sequence diagram per use case           boundary use cases: configuration, start-up,
                                            shutdown, exception handling`, lang: "text" },
      { p: L(
        "Software has **structural properties** (how it divides into parts and how they relate) and **behavioral properties** (how the parts interact). Good design uses **models** at different **levels of abstraction** (top-down, high to low), and reduces complexity by **hiding and omitting** detail: a diagram of subsystems without class details is easier to change when the scope changes.",
        "software มี **คุณสมบัติเชิงโครงสร้าง** (แบ่งเป็นส่วนอย่างไรและแต่ละส่วนสัมพันธ์กันอย่างไร) และ **คุณสมบัติเชิงพฤติกรรม** (แต่ละส่วนโต้ตอบกันอย่างไร) การออกแบบที่ดีใช้ **โมเดล** หลาย **ระดับ abstraction** (top-down จากสูงไปต่ำ) และลดความซับซ้อนด้วยการ **ซ่อนและละ** รายละเอียด: แผนภาพ subsystem ที่ไม่มีรายละเอียด class แก้ง่ายกว่าเมื่อ scope เปลี่ยน",
      )},
      { h: L("Subsystems, services and interfaces", "Subsystem, service และ interface") },
      { list: [
        L("To reduce complexity, decompose the system into **subsystems**, each made of solution-domain classes. Top-down: design subsystems and their interfaces first.", "เพื่อลดความซับซ้อน แบ่งระบบเป็น **subsystem** ซึ่งประกอบด้วย class ของโดเมน solution แบบ top-down: ออกแบบ subsystem และ interface ก่อน"),
        L("A subsystem is characterised by the **services** it provides: a service is a set of related operations with a common purpose.", "subsystem มีลักษณะตาม **service** ที่ให้: service คือชุด operation ที่เกี่ยวกันและมีจุดประสงค์เดียวกัน"),
        L("The **subsystem interface** is the set of operations available to other subsystems (its API). UML **component diagrams** show it with **ball-and-socket** notation: the ball is a provided interface, the socket a required one.", "**subsystem interface** คือชุด operation ที่ subsystem อื่นใช้ได้ (API ของมัน) **component diagram** ของ UML แสดงด้วยสัญลักษณ์ **ball-and-socket**: ลูกบอลคือ interface ที่ให้ เบ้าคือ interface ที่ต้องการ"),
      ]},
      { h: L("Coupling and cohesion", "Coupling และ cohesion") },
      { p: L(
        "**Coupling** = dependencies **between** two subsystems or modules: loosely coupled ones are relatively independent; strongly coupled ones mean a change in one is likely to affect the other. **Cohesion** = dependencies **within** a subsystem or module: high when its parts are related and do similar tasks. **Aim for low coupling and high cohesion.**",
        "**Coupling** = dependency **ระหว่าง** subsystem หรือ module สองตัว ถ้า coupling ต่ำก็ค่อนข้างอิสระต่อกัน ถ้าสูงการเปลี่ยนตัวหนึ่งมักกระทบอีกตัว **Cohesion** = dependency **ภายใน** subsystem หรือ module สูงเมื่อส่วนต่างๆ เกี่ยวข้องกันและทำงานคล้ายกัน **เป้าหมายคือ coupling ต่ำ cohesion สูง**",
      )},
      { code: `COUPLING (5 types, worst → best)
content   one module directly references another's internals: changes its statements,
          alters its data, branches into it → any change affects the other   WORST
common    two modules read AND write the same global data (read-only isn't common
          coupling) → unreadable, side effects, a global change hits everyone
control   one passes a control element (a flag) that decides the other's logic →
          not independent, less reusable; goes with logical cohesion
stamp     a data structure is passed but the callee uses only some of its fields
data      every parameter is a simple value, or a structure whose elements are all
          used                                                                 BEST

COHESION (7 levels, worst → best)
coincidental   unrelated functions (print line, reverse string, add 7…) → worse than
               no modularisation, not reusable; break it up                  WORST
logical        related functions, one selected by the caller (via a flag); intertwined
               code, hard interface
temporal       functions related only by time (initialisation; on_really_bad_failure)
procedural     functions in a sequence required by the procedure (read part number,
               then update repair record)
communicational  procedural + all functions work on the same data
informational  several functions, each with its own entry point and independent code,
               all on the same data structure (init / update / print sales_table)
functional     exactly one function or goal (calculate sales commission) → reusable,
               fault isolation, easy to understand and extend                 BEST`, lang: "text" },
      { tip: L(
        "The lecture says to focus on the best and worst ends: **content coupling** (worst) vs **data coupling** (best); **coincidental cohesion** (worst) vs **functional cohesion** (best). The difference between logical and informational cohesion: in logical cohesion the functions' code is intertwined; in informational cohesion each function is fully independent.",
        "สไลด์ให้เน้นปลายดีที่สุดและแย่ที่สุด: **content coupling** (แย่สุด) กับ **data coupling** (ดีสุด), **coincidental cohesion** (แย่สุด) กับ **functional cohesion** (ดีสุด) ความต่างระหว่าง logical กับ informational cohesion: ใน logical โค้ดของแต่ละฟังก์ชันพันกัน ส่วนใน informational แต่ละฟังก์ชันอิสระต่อกันทั้งหมด",
      )},
      { p: L(
        "Design examples from Bruegge & Dutoit: **reduce coupling** to the database by putting a **Storage subsystem** between the other subsystems and the database, so changing the database vendor affects only one place. **Increase cohesion** in a decision-tracking system by splitting one subsystem of loosely related classes into two cohesive ones.",
        "ตัวอย่างการออกแบบจาก Bruegge & Dutoit: **ลด coupling** กับ database ด้วยการใส่ **Storage subsystem** คั่นระหว่าง subsystem อื่นกับ database การเปลี่ยนยี่ห้อ database จึงกระทบที่เดียว และ **เพิ่ม cohesion** ในระบบติดตามการตัดสินใจด้วยการแยก subsystem ที่มี class เกี่ยวกันหลวมๆ ออกเป็นสองตัวที่ cohesive",
      )},
      { h: L("Architectural styles and design outputs", "Architectural style และผลลัพธ์ของการออกแบบ") },
      { p: L(
        "Instead of designing from scratch, start from a known **architectural style**: call and return, data abstraction, implicit invocation (callbacks), layered, pipe and filter, repository (blackboard, hub and spoke), tiers (3-tier), model-view-controller, service-oriented architecture (SOA), microservices.",
        "แทนที่จะออกแบบจากศูนย์ ให้เริ่มจาก **architectural style** ที่รู้จัก: call and return, data abstraction, implicit invocation (callback), layered, pipe and filter, repository (blackboard, hub and spoke), tier (3-tier), model-view-controller, service-oriented architecture (SOA), microservices",
      )},
      { code: `Design = architectural design (high level) + detailed design (low level)

architectural design   subsystem & component diagrams, deployment diagrams
                       (nodes = hardware, artifacts deployed on nodes,
                        communication associations between nodes)
detailed design        class diagrams and sequence diagrams with full detail

architectural choices for NFRs
  security       secure server, firewall
  scalability    load balancer
  availability   clustered application or database servers`, lang: "text" },
      { p: L(
        "The analysis-to-design pipeline in the course: textual analysis, CRC and the BCE (ECB) pattern produce the use case, activity, class and sequence diagrams; the designer turns them into a business class diagram, package diagram, component diagram and deployment diagram. In Scrum you document design only as much as needed; large team projects need a design document. Keep **traceability** from design to source code (checked in the term project).",
        "ลำดับจากการวิเคราะห์ถึงการออกแบบในวิชา: textual analysis, CRC และ BCE (ECB) pattern ให้ use case, activity, class และ sequence diagram แล้ว designer แปลงเป็น business class diagram, package diagram, component diagram และ deployment diagram ใน Scrum เขียนเอกสาร design เท่าที่จำเป็น ส่วนโครงการทีมใหญ่ควรมี design document และต้องรักษา **traceability** จาก design ถึง source code (อาจารย์ตรวจใน term project)",
      )},
      { summary: [
        L("Analysis = what (problem domain); design = how (solution domain).", "analysis = อะไร (โดเมนปัญหา), design = อย่างไร (โดเมน solution)"),
        L("Subsystem → services → interface (ball = provided, socket = required).", "subsystem → service → interface (ลูกบอล = ให้, เบ้า = ต้องการ)"),
        L("Low coupling, high cohesion. Coupling: content < common < control < stamp < data.", "coupling ต่ำ cohesion สูง, coupling: content < common < control < stamp < data"),
        L("Cohesion: coincidental < logical < temporal < procedural < communicational < informational < functional.", "cohesion: coincidental < logical < temporal < procedural < communicational < informational < functional"),
        L("Outputs: subsystem/component and deployment diagrams, then detailed class and sequence diagrams.", "ผลลัพธ์: subsystem/component และ deployment diagram แล้วตามด้วย class และ sequence diagram ละเอียด"),
      ]},
    ],
  },
  {
    section: DES,
    title: L("Object design, design patterns and refactoring", "Object design, design pattern และ refactoring"),
    blocks: [
      { p: L(
        "**Object (detailed) design** adds details to the analysis model and makes implementation decisions, choosing among ways to implement it to minimise execution time, memory and other costs. Analysis and architecture identified attributes and operations **without types or parameters**; object design adds the missing attributes and operations and specifies **type signatures, visibility and contracts**.",
        "**Object (detailed) design** เติมรายละเอียดให้ analysis model และตัดสินใจเรื่องการ implement เลือกวิธีที่ลดเวลาทำงาน memory และต้นทุนอื่น ช่วงวิเคราะห์และสถาปัตยกรรมระบุ attribute และ operation **โดยยังไม่มี type หรือ parameter** ส่วน object design เติม attribute และ operation ที่ขาด และกำหนด **type signature, visibility และ contract**",
      )},
      { list: [
        L("**Class implementor** realises the class (internal data structures, the code of each operation); **class user** calls its operations; **class extender** refines it through subclasses.", "**Class implementor** สร้าง class จริง (โครงสร้างข้อมูลภายใน โค้ดของแต่ละ operation), **class user** เรียกใช้ operation ของมัน, **class extender** ต่อยอดผ่าน subclass"),
        L("**Type** of an attribute = its range of values and the operations allowed on it; **signature** of an operation = parameter types and return type.", "**Type** ของ attribute = ช่วงค่าและ operation ที่ใช้กับมันได้, **signature** ของ operation = type ของ parameter และ type ที่คืน"),
        L("**Contracts** let users, implementors and extenders share assumptions: an **invariant** is always true for every instance; a **precondition** must hold before an operation is called (the caller's duty); a **postcondition** holds after it finishes (the implementor's promise).", "**Contract** ทำให้ user, implementor และ extender มีสมมติฐานเดียวกัน: **invariant** เป็นจริงเสมอกับทุก instance, **precondition** ต้องจริงก่อนเรียก operation (หน้าที่ผู้เรียก), **postcondition** เป็นจริงหลังทำเสร็จ (คำสัญญาของ implementor)"),
      ]},
      { code: `analysis                          object design
Hashtable                         Hashtable
 -numElements                      -numElements: int
 +put()                            +put(key: Object, entry: Object)
 +get()                            +get(key: Object): Object
 +remove()                         +remove(key: Object)
 +containsKey()                    +containsKey(key: Object): boolean
 +size()                           +size(): int

contract examples for Tournament
  invariant      getMaxNumPlayers() > 0
  precondition   acceptPlayer(p): !isPlayerAccepted(p)
  postcondition  acceptPlayer(p): isPlayerAccepted(p)`, lang: "text" },
      { h: L("Design patterns", "Design pattern") },
      { p: L(
        "The **Gang of Four** (Gamma, Helm, Johnson, Vlissides, 1995): 'each pattern describes a problem which occurs over and over again in our environment, and then describes the core of the solution to that problem, in such a way that you can use this solution a million times over'. Patterns aim at good design: readability and maintainability, extensibility (e.g. Strategy), scalability, testability, reusability (e.g. Singleton). (Analysis patterns from Coad and Fowler are their analysis-phase counterpart.)",
        "**Gang of Four** (Gamma, Helm, Johnson, Vlissides, 1995): 'แต่ละ pattern อธิบายปัญหาที่เกิดซ้ำแล้วซ้ำอีกในสภาพแวดล้อมของเรา และอธิบายแก่นของทางแก้ ในแบบที่ใช้ทางแก้นี้ได้เป็นล้านครั้ง' pattern มุ่งสู่การออกแบบที่ดี: อ่านง่ายและดูแลง่าย, ขยายได้ (เช่น Strategy), scale ได้, ทดสอบได้, นำกลับมาใช้ได้ (เช่น Singleton) (analysis pattern ของ Coad และ Fowler คือคู่ขนานในช่วงวิเคราะห์)",
      )},
      { code: `four essential elements          classification
Name          shared vocabulary  Creational   object creation   Singleton, Factory Method,
Problem       when to apply it                                  Abstract Factory, Builder, Prototype
Solution      elements, relations, Structural  composing classes Adapter, Decorator, Facade,
              responsibilities,                and objects       Composite, Proxy, Bridge, Flyweight
              collaborations (a   Behavioral   responsibilities  Strategy, Observer, Command,
              generic template)                and communication State, Template Method, Iterator…
Consequences  trade-offs, side effects to watch`, lang: "text" },
      { list: [
        L("**Pros:** consistent designs (similar problems solved the same way, language-independent), a common vocabulary that makes designs clearer, faster solutions from proven templates.", "**ข้อดี:** การออกแบบสม่ำเสมอ (ปัญหาคล้ายกันแก้แบบเดียวกัน ไม่ขึ้นกับภาษา), มีคำศัพท์ร่วมทำให้การออกแบบชัดขึ้น, ได้ทางแก้เร็วจากแม่แบบที่พิสูจน์แล้ว"),
        L("**Cons:** some carry negative consequences (object proliferation, performance hits, extra layers); consequences depend on the scenario; patterns can be misinterpreted or overused (anti-patterns).", "**ข้อเสีย:** บางตัวมีผลข้างเคียง (object เยอะ, ช้าลง, ชั้นเพิ่ม), ผลขึ้นกับสถานการณ์, อาจตีความผิดหรือใช้มากเกินไป (anti-pattern)"),
      ]},
      { h: L("Bad smells and refactoring", "Bad smell และ refactoring") },
      { p: L(
        "A **refactoring** rearranges code to solve a problem without changing behaviour; if there's no problem, don't refactor. **Bad smells** help you recognise problems. Martin Fowler's book catalogues **22 bad smells** and **72 refactorings**. Refactor in small steps and re-run the tests after each one.",
        "**Refactoring** คือการจัดโค้ดใหม่เพื่อแก้ปัญหาโดยไม่เปลี่ยนพฤติกรรม ถ้าไม่มีปัญหาก็ไม่ต้อง refactor **Bad smell** ช่วยให้เห็นปัญหา หนังสือของ Martin Fowler รวบรวม **bad smell 22 แบบ** และ **refactoring 72 แบบ** ให้ refactor ทีละขั้นเล็กๆ และรัน test ใหม่ทุกครั้ง",
      )},
      { code: `bad smell                 fix
Duplicated code           Extract Method ("number one in the stink parade")
Long method               Extract Method (report-building methods are often long)
Temporary variables       Replace Temp with Query (temps push methods to grow)
Long parameter list       Introduce Parameter Object; Replace Parameter with Method
Large class (God class)   Extract Class, Extract Subclass, Extract Interface
                          (too many fields, dozens of unrelated methods → low cohesion)
Feature envy              Move Method (a method uses another class's data more than
                          its own; or Extract Method then move the envious part)`, lang: "text" },
      { code: `// Replace Temp with Query (Fowler)
// before
double basePrice = quantity * itemPrice;
if (basePrice > 1000) return basePrice * 0.95;
else return basePrice * 0.98;

// after
if (basePrice() > 1000) return basePrice() * 0.95;
else return basePrice() * 0.98;
double basePrice() { return quantity * itemPrice; }

// Replace Parameter with Method
// before: int level = getDiscountLevel(); double p = discountedPrice(base, level);
// after:  double p = discountedPrice(base);   // discountedPrice() calls getDiscountLevel() itself`, lang: "java" },
      { summary: [
        L("Object design adds types, signatures, visibility and contracts (invariant, pre-, postcondition).", "object design เพิ่ม type, signature, visibility และ contract (invariant, pre-, postcondition)"),
        L("Implementor realises, user calls, extender subclasses.", "implementor สร้าง, user เรียกใช้, extender สร้าง subclass"),
        L("GoF 1995: name, problem, solution, consequences; creational, structural, behavioral.", "GoF 1995: name, problem, solution, consequences; creational, structural, behavioral"),
        L("Smells → refactorings: duplicated/long method → Extract Method; large class → Extract Class; feature envy → Move Method.", "smell → refactoring: duplicated/long method → Extract Method, large class → Extract Class, feature envy → Move Method"),
      ]},
    ],
  },
  {
    section: DES,
    title: L("Green software and the SCI", "Green software และ SCI"),
    blocks: [
      { p: L(
        "**Green software** is designed, developed and operated to reduce environmental impact: **energy efficiency** (use the least energy possible), **hardware efficiency** (use the least hardware possible), sustainable infrastructure and a responsible software life cycle. It matters because ICT produced about **4% of global greenhouse-gas emissions (2025)**, demand for cloud, AI and data centres keeps rising, and it helps reach net-zero goals. Microsoft and Google have committed to being carbon negative by 2030.",
        "**Green software** คือ software ที่ออกแบบ พัฒนา และใช้งานโดยลดผลกระทบต่อสิ่งแวดล้อม: **ประหยัดพลังงาน** (ใช้พลังงานน้อยที่สุด), **ประหยัด hardware** (ใช้ hardware น้อยที่สุด), โครงสร้างพื้นฐานที่ยั่งยืน และวงจรชีวิต software ที่รับผิดชอบ มันสำคัญเพราะ ICT ปล่อยก๊าซเรือนกระจกราว **4% ของโลก (ปี 2025)** ความต้องการ cloud, AI และ data center เพิ่มขึ้นเรื่อยๆ และช่วยไปถึงเป้า net-zero Microsoft และ Google ตั้งเป้าเป็น carbon negative ภายในปี 2030",
      )},
      { h: L("Software Carbon Intensity (exam)", "Software Carbon Intensity (ออกสอบ)") },
      { code: `SCI = ((E × I) + M) per R

E  energy consumed by the software, in kWh
I  location-based carbon intensity of that energy: carbon emitted per kWh (gCO2e/kWh)
M  embodied emissions: carbon emitted through the hardware the software runs on
   (its manufacture, shared out over its lifetime)
R  functional unit: how the software scales, e.g. per user, per device, per API call

E × I = operational emissions;  M = embodied emissions`, lang: "text" },
      { p: L(
        "The SCI is a **rate** of carbon emissions, not a total. The **'per R'** is what makes it work for any software domain, use case or person: you compare grams of CO₂e **per user** or **per transaction**, so growth in users doesn't hide improvements. The lecture's note: **the SCI is measured during software operation**. It's published by the **Green Software Foundation** (founded 2021: Microsoft, GitHub, Accenture, ThoughtWorks, Linux Foundation).",
        "SCI เป็น **อัตรา** การปล่อยคาร์บอน ไม่ใช่ยอดรวม **'per R'** คือสิ่งที่ทำให้ใช้ได้กับ software ทุกโดเมน ทุก use case และทุกคน: เราเทียบกรัม CO₂e **ต่อผู้ใช้** หรือ **ต่อ transaction** การเพิ่มของผู้ใช้จึงไม่บังการปรับปรุง โน้ตในสไลด์: **SCI วัดตอน software operation (ตอนใช้งานจริง)** และเผยแพร่โดย **Green Software Foundation** (ตั้งปี 2021: Microsoft, GitHub, Accenture, ThoughtWorks, Linux Foundation)",
      )},
      { code: `Worked example (my numbers)
an API serves 1,000,000 requests per day
E = 40 kWh/day        I = 500 gCO2e/kWh       → E × I = 20,000 g
M = 6,000 g/day       (server embodied carbon spread over its lifetime)
R = per request
SCI = (20,000 + 6,000) / 1,000,000 = 0.026 gCO2e per request

cut energy 25% (E = 30 kWh) → (15,000 + 6,000) / 1,000,000 = 0.021 g per request`, lang: "text" },
      { h: L("Standards, organisations, practices", "มาตรฐาน องค์กร และแนวปฏิบัติ") },
      { list: [
        L("**Standards and metrics:** SCI (Green Software Foundation), **ISO/IEC 30134** (data-centre energy KPIs), **ISO 14000** series (environmental management), IEEE sustainable-ICT guidelines (in progress), EU frameworks.", "**มาตรฐานและตัวชี้วัด:** SCI (Green Software Foundation), **ISO/IEC 30134** (KPI พลังงานของ data center), **ISO 14000** series (การจัดการสิ่งแวดล้อม), แนวทาง sustainable ICT ของ IEEE (กำลังพัฒนา), กรอบของ EU"),
        L("**Organisations:** Green Software Foundation, ISO and IEC, IEEE, Linux Foundation Energy.", "**องค์กร:** Green Software Foundation, ISO และ IEC, IEEE, Linux Foundation Energy"),
        L("**Patterns** catalogued by category (AI, cloud, web…): efficient code (choose energy- and memory-efficient data structures), a **push model** instead of polling, caching, compressing and lazy-loading web assets.", "**Pattern** ที่จัดตามหมวด (AI, cloud, web…): โค้ดที่ประหยัด (เลือกโครงสร้างข้อมูลที่ประหยัดพลังงานและ memory), **push model** แทนการ poll, cache, บีบอัดและ lazy-load ไฟล์บนเว็บ"),
        L("**Efficient architectures:** **serverless** (no energy wasted on idle servers), **edge computing** (process data near its source), **microservices** (scale only what's needed).", "**สถาปัตยกรรมที่ประหยัด:** **serverless** (ไม่เปลืองพลังงานกับ server ที่ว่าง), **edge computing** (ประมวลผลใกล้แหล่งข้อมูล), **microservices** (scale เฉพาะส่วนที่ต้องการ)"),
        L("**Benefits:** lower costs (less energy and hardware), better performance (faster loads), improved reputation, future-proofing.", "**ประโยชน์:** ต้นทุนต่ำลง (พลังงานและ hardware น้อยลง), ประสิทธิภาพดีขึ้น (โหลดเร็วขึ้น), ภาพลักษณ์ดีขึ้น, พร้อมสำหรับอนาคต"),
      ]},
      { summary: [
        L("Green software: energy efficiency, hardware efficiency, sustainable infrastructure.", "green software: ประหยัดพลังงาน, ประหยัด hardware, โครงสร้างพื้นฐานที่ยั่งยืน"),
        L("SCI = ((E × I) + M) per R; a rate, measured during operation (exam).", "SCI = ((E × I) + M) per R เป็นอัตรา วัดตอน operation (ออกสอบ)"),
        L("E = kWh, I = gCO2e/kWh, M = embodied hardware carbon, R = functional unit (per user/device/request).", "E = kWh, I = gCO2e/kWh, M = คาร์บอนแฝงของ hardware, R = functional unit (ต่อผู้ใช้/อุปกรณ์/request)"),
        L("Green Software Foundation (2021); ISO/IEC 30134, ISO 14000.", "Green Software Foundation (2021), ISO/IEC 30134, ISO 14000"),
      ]},
    ],
  },
  {
    section: DES,
    title: L("API design", "การออกแบบ API"),
    blocks: [
      { p: L(
        "An **API (Application Programming Interface)** is the interface a program presents to other programs or to people. APIs exist to exchange information: a provider who has already solved a problem (maps, log-in, payments, chatbots) lets others reuse it, so businesses build unique products quickly. History: shared libraries (1960s), network RPC (1970s–80s), CORBA, COM and DCOM (1990s), then web APIs with SOAP, XML, REST and JSON (late 1990s–2000s: Amazon 2002, Flickr 2004, Google Maps 2005).",
        "**API (Application Programming Interface)** คือส่วนติดต่อที่โปรแกรมเปิดให้โปรแกรมอื่นหรือคนใช้ API มีไว้แลกเปลี่ยนข้อมูล: ผู้ให้บริการที่แก้ปัญหาไว้แล้ว (แผนที่, log-in, การจ่ายเงิน, chatbot) ให้คนอื่นใช้ต่อ ธุรกิจจึงสร้างผลิตภัณฑ์เฉพาะตัวได้เร็ว ประวัติ: library ที่แชร์กัน (1960s), RPC ผ่านเครือข่าย (1970s–80s), CORBA, COM และ DCOM (1990s) แล้วจึงเป็น web API ด้วย SOAP, XML, REST และ JSON (ปลาย 1990s–2000s: Amazon 2002, Flickr 2004, Google Maps 2005)",
      )},
      { code: `API paradigms
request–response   REST · RPC (e.g. gRPC) · GraphQL
event-driven       WebHooks (server calls your URL when something happens)
                   WebSockets (two-way persistent connection)
                   HTTP streaming`, lang: "text" },
      { h: L("REST", "REST") },
      { p: L(
        "**REST (Representational State Transfer):** when a client requests a resource, the server transfers a **representation of the resource's state** (JSON most often; also XML, HTML, CSV, plain text) over HTTP.",
        "**REST (Representational State Transfer):** เมื่อ client ขอ resource server จะส่ง **ตัวแทนของสถานะของ resource** (ส่วนใหญ่เป็น JSON หรือ XML, HTML, CSV, plain text) ผ่าน HTTP",
      )},
      { code: `operation  HTTP verb      /users                 /users/U123
Create     POST           create a new user      —
Read       GET            list all users         retrieve user U123
Update     PUT / PATCH    batch update users     update user U123
Delete     DELETE         delete all users       delete user U123

PUT = replace the whole resource;  PATCH = partial update
(some teams use PUT for partial updates too, but that doesn't match the definition)`, lang: "text" },
      { list: [
        L("**GET** sends name/value pairs in the URL's query string. GET requests can be **cached**, stay in browser **history**, can be **bookmarked**, have **length limits**, and should **never carry sensitive data**; use them only to read.", "**GET** ส่งคู่ name/value ใน query string ของ URL request แบบ GET ถูก **cache** ได้ ค้างอยู่ใน **history** ของ browser **bookmark** ได้ มี **ข้อจำกัดความยาว** และ **ห้ามใช้กับข้อมูลอ่อนไหว** ใช้เฉพาะการอ่าน"),
        L("**POST** sends data in the **request body**; never cached; not kept in history; no length limit. Its catch: pressing Back or reload **resubmits** the request, so warn users or use post/redirect/get.", "**POST** ส่งข้อมูลใน **request body** ไม่ถูก cache ไม่อยู่ใน history ไม่จำกัดความยาว ข้อควรระวัง: กด Back หรือ reload จะ **ส่ง request ซ้ำ** จึงต้องเตือนผู้ใช้หรือใช้ post/redirect/get"),
      ]},
      { h: L("REST design guidelines", "แนวทางออกแบบ REST") },
      { code: `1 accept and respond with JSON
2 nouns, not verbs, in paths            GET /users        not  GET /getAllUsers
3 plural nouns for collections          /users, /orders
4 nest resources for hierarchy          GET /users/1/orders/3   (like GitHub's sub-resources)
5 handle errors gracefully with standard status codes
6 allow filtering, sorting, pagination  GET /orders?status=paid&sort=-date&page=2&limit=20
7 good security practices               TLS, authentication, least privilege
8 cache data to improve performance
9 version the API                       /api/v1/users`, lang: "text" },
      { code: `error category              status  header        machine-readable code         human message
system-level error          500     —             —                             —
business-logic error        429     Retry-After   rate_limit_exceeded           "You have been rate-limited.
                                                                               See Retry-After and try again."
request formatting error    400     —             missing_required_parameter    "Your request was missing a
                                                                               {user} parameter."
auth error                  401     —             invalid_request               "Your client ID is invalid."`, lang: "text" },
      { p: L(
        "Design best practices: **design for real-life use cases** (what tasks and apps should developers be able to build? don't leak your internal architecture into the API), and **design for a great developer experience**: fast and easy to get started, **consistent** names, parameters and responses (developers can guess the API without the docs), **easy troubleshooting** (meaningful, unambiguous, actionable errors), and **extensibility** (beta/early-adopter programs; versioning and backward compatibility when businesses depend on you).",
        "แนวปฏิบัติที่ดี: **ออกแบบตาม use case จริง** (developer ควรทำงานอะไรและสร้างแอปแบบไหนได้ อย่าให้สถาปัตยกรรมภายในรั่วออกมาใน API) และ **ออกแบบให้ developer ใช้ง่าย**: เริ่มใช้ได้เร็ว ชื่อ parameter และ response **สม่ำเสมอ** (developer เดา API ได้โดยไม่ต้องอ่านเอกสาร) **แก้ปัญหาง่าย** (error มีความหมาย ไม่กำกวม และบอกวิธีแก้) และ **ขยายได้** (โปรแกรม beta/early adopter, ทำ version และรักษา backward compatibility เมื่อธุรกิจพึ่งพาเรา)",
      )},
      { h: L("UML profile for REST API design", "UML profile สำหรับออกแบบ REST API") },
      { p: L(
        "A **UML profile** extends UML with new stereotypes and properties for a specific domain. The course uses the Sparx Systems REST profile (IBM and Papyrus have others), which adds four stereotypes:",
        "**UML profile** ขยาย UML ด้วย stereotype และ property ใหม่สำหรับโดเมนเฉพาะ วิชานี้ใช้ REST profile ของ Sparx Systems (IBM และ Papyrus ก็มี) ซึ่งเพิ่ม stereotype สี่ตัว:",
      )},
      { code: `«Application»     the API root (e.g. Shopping, base path /)
«Path»            a path segment (/users, /{id}, /orders)
«Resource»        the resource and its HTTP methods (- GET, - POST …); from URI resources
«Representation»  the entity/model returned (User: id, name …), linked with «use»

«Application» Shopping ── «Path» /users ── «Resource» Users (GET, POST) ──«use»──▶ «Representation» User
                               └── «Path» /{id} ── «Resource» User (GET, PUT, DELETE)
                                      └── «Path» /orders ── «Resource» Orders (GET) ──«use»──▶ Orders

bad design: flat, verb-like paths such as /singleUser, /userBalances`, lang: "text" },
      { code: `// map the design straight to Express routes (Spring Boot, Django REST do the same)
app.get('/api/v1/users', userController.getAll);
app.post('/api/v1/users', userController.create);
app.get('/api/v1/users/:id', userController.getOne);
app.put('/api/v1/users/:id', userController.update);
app.delete('/api/v1/users/:id', userController.remove);

// nested resource: GET /users/1/orders/3
app.get('/users/:userId/orders/:orderId', (req, res) => {
  const { userId, orderId } = req.params;
  // ...
});

// path id vs query param: GET /users/1 (one resource) vs GET /users?id=1 (filter a collection)`, lang: "js" },
      { h: L("OpenAPI and Swagger", "OpenAPI และ Swagger") },
      { p: L(
        "The **OpenAPI Specification (OAS)** is an open, language-agnostic standard for describing HTTP APIs in **YAML or JSON**, so people and tools can discover and use an API without the source code. It started as **Swagger** (Tony Tam, ~2010–2011) and was donated to the Linux Foundation's OpenAPI Initiative in **2015**. It serves as the **single source of truth** across the API life cycle, enables **design-first (contract-first)** development, and generates interactive docs, server and client code, test stubs and mock servers.",
        "**OpenAPI Specification (OAS)** คือมาตรฐานเปิดที่ไม่ขึ้นกับภาษา สำหรับอธิบาย HTTP API ด้วย **YAML หรือ JSON** คนและเครื่องมือจึงค้นหาและใช้ API ได้โดยไม่ต้องดู source code เริ่มจาก **Swagger** (Tony Tam ราวปี 2010–2011) และบริจาคให้ OpenAPI Initiative ของ Linux Foundation ในปี **2015** มันเป็น **แหล่งความจริงเดียว** ตลอดวงจรชีวิต API ทำให้พัฒนาแบบ **design-first (contract-first)** ได้ และสร้างเอกสารแบบโต้ตอบ โค้ด server และ client, test stub และ mock server ได้",
      )},
      { code: `openapi: 3.0.3
info:                       # metadata: title, version, description, contact
  title: Library API
  version: 1.0.0
servers:                    # base URLs / environments
  - url: https://api.example.com/v1
paths:                      # endpoints and their HTTP methods
  /books/{id}:
    get:
      parameters:
        - { name: id, in: path, required: true, schema: { type: string } }
      responses:
        '200':
          description: OK
          content:
            application/json:
              schema: { $ref: '#/components/schemas/Book' }
        '404': { description: Not found }
components:                 # reusable schemas, parameters, responses
  schemas:
    Book:
      type: object
      properties: { id: { type: string }, title: { type: string } }
security:                   # auth mechanisms (OAuth 2.0, API keys)
  - apiKey: []`, lang: "yaml" },
      { p: L(
        "**Swagger** is the tool suite around OpenAPI: **Swagger Editor** (write and validate definitions in the browser), **Swagger UI** (interactive docs where you can try endpoints) and **Swagger Codegen** (server stubs and client SDKs). In the lab, `swagger-jsdoc` and `swagger-ui-express` turn `@swagger` comments in an Express `server.js` into docs at `/api-docs`.",
        "**Swagger** คือชุดเครื่องมือรอบ OpenAPI: **Swagger Editor** (เขียนและตรวจ definition บน browser), **Swagger UI** (เอกสารแบบโต้ตอบที่ลองเรียก endpoint ได้) และ **Swagger Codegen** (สร้าง server stub และ client SDK) ใน lab ใช้ `swagger-jsdoc` และ `swagger-ui-express` แปลง comment `@swagger` ใน `server.js` ของ Express เป็นเอกสารที่ `/api-docs`",
      )},
      { code: `const swaggerJsDoc = require('swagger-jsdoc');
const swaggerUI = require('swagger-ui-express');

const swaggerDocs = swaggerJsDoc({
  swaggerDefinition: { info: { title: 'Library API', version: '1.0.0' } },
  apis: ['server.js'],
});
app.use('/api-docs', swaggerUI.serve, swaggerUI.setup(swaggerDocs));

/**
 * @swagger
 * /cats:
 *   get:
 *     description: Get all cats!
 *     responses:
 *       200:
 *         description: Success
 */
app.get('/cats', (req, res) => res.json(cats));`, lang: "js" },
      { summary: [
        L("Paradigms: request–response (REST, RPC, GraphQL) and event-driven (WebHooks, WebSockets, streaming).", "paradigm: request–response (REST, RPC, GraphQL) และ event-driven (WebHooks, WebSockets, streaming)"),
        L("CRUD → POST, GET, PUT/PATCH, DELETE; PUT replaces, PATCH updates part.", "CRUD → POST, GET, PUT/PATCH, DELETE, PUT แทนที่ทั้งหมด PATCH แก้บางส่วน"),
        L("Nouns, plurals, nesting, status codes, filter/sort/paginate, security, caching, versioning.", "คำนาม, พหูพจน์, nesting, status code, filter/sort/paginate, security, caching, versioning"),
        L("UML REST profile: «Application», «Path», «Resource», «Representation».", "UML REST profile: «Application», «Path», «Resource», «Representation»"),
        L("OpenAPI = the contract (YAML/JSON); Swagger = Editor, UI, Codegen.", "OpenAPI = สัญญา (YAML/JSON), Swagger = Editor, UI, Codegen"),
      ]},
    ],
  },
  {
    section: DES,
    title: L("TDD, BDD, Gherkin and Cucumber", "TDD, BDD, Gherkin และ Cucumber"),
    blocks: [
      { p: L(
        "Both are development methodologies. **TDD (test-driven development)** is **developer-centric**: improve code iteratively through failing tests and the code changes that follow. **BDD (behaviour-driven development)** is **end-user-centric**: improve the scenarios and behaviours of features iteratively through collaboration and feedback.",
        "ทั้งคู่เป็นวิธีพัฒนา software **TDD (test-driven development)** เน้น **developer**: ปรับโค้ดทีละรอบผ่าน test ที่ fail และการแก้โค้ดตามมา ส่วน **BDD (behaviour-driven development)** เน้น **ผู้ใช้ปลายทาง**: ปรับ scenario และพฤติกรรมของ feature ทีละรอบผ่านความร่วมมือและ feedback",
      )},
      { h: L("TDD", "TDD") },
      { code: `1 Create a test       write it before the code: the code under test, its input/output,
                       preconditions/dependencies, assertions → checks the test
                       infrastructure and sets guidelines for the code
2 Execute the test     it fails (red): the code doesn't exist yet
3 Implement the code   write just enough code to pass (green) → minimal code
4 Run all tests and refactor  keep everything green while cleaning up

red → green → refactor → repeat`, lang: "text" },
      { p: L(
        "The lecture's example with Jest: input a list of numbers; output 'fizzbuzz' if divisible by 15, 'fizz' if by 3, 'buzz' if by 5, otherwise the number; joined by commas.",
        "ตัวอย่างในสไลด์ด้วย Jest: รับ list ตัวเลข ถ้าหาร 15 ลงตัวคืน 'fizzbuzz' หาร 3 ลงตัวคืน 'fizz' หาร 5 ลงตัวคืน 'buzz' นอกนั้นคืนตัวเลข แล้วต่อกันด้วยจุลภาค",
      )},
      { code: `// index.test.js  ← step 1: the test comes first
const fizzBuzz = require('./index');

test('maps numbers to fizz/buzz', () => {
  expect(fizzBuzz([3, 5, 1])).toBe('fizz, buzz, 1');
  expect(fizzBuzz([15, 2])).toBe('fizzbuzz, 2');
});

// index.js  ← step 1b: only a skeleton → npm test FAILS (step 2)
// module.exports = (nums) => '';

// index.js  ← step 3: just enough code → npm test PASSES; step 4: refactor
module.exports = (nums) =>
  nums
    .map((n) => (n % 15 === 0 ? 'fizzbuzz' : n % 3 === 0 ? 'fizz' : n % 5 === 0 ? 'buzz' : String(n)))
    .join(', ');`, lang: "js" },
      { p: L(
        "Benefits: **early bug detection** (before the code is complete), **better design** (tests guide it), **living documentation** (tests show how to use the code), **confidence** from a comprehensive suite. Bad bugs and worse hot-fixes rarely happen.",
        "ประโยชน์: **เจอบั๊กเร็ว** (ก่อนโค้ดเสร็จ), **ออกแบบดีขึ้น** (test เป็นตัวนำ), **เอกสารที่มีชีวิต** (test แสดงวิธีใช้โค้ด), **มั่นใจ** จากชุด test ที่ครบ บั๊กร้ายแรงและ hot-fix ที่แย่กว่ามักไม่เกิด",
      )},
      { h: L("BDD", "BDD") },
      { p: L(
        "In BDD, stakeholders, developers and testers sit together to gather requirements as **scenarios with expected outcomes**, written in **Gherkin**. Each scenario describes one aspect of the system. Then TDD implements the steps; TDD can stand alone or complement BDD.",
        "ใน BDD stakeholder, developer และ tester นั่งด้วยกันเพื่อเก็บ requirement เป็น **scenario พร้อมผลที่คาดหวัง** เขียนด้วย **Gherkin** แต่ละ scenario อธิบายแง่มุมหนึ่งของระบบ จากนั้นใช้ TDD implement แต่ละ step TDD ใช้เดี่ยวๆ หรือเสริม BDD ก็ได้",
      )},
      { code: `aspect               TDD                                BDD
focus                implementing code via test-first   shared understanding and validating
                                                        behaviour from the user's view
terminology          programming-centric test cases     natural-language scenarios that
                                                        non-technical people can read
collaboration        testers & developers               testers, developers & stakeholders
level                low-level unit tests               high-level, user-interaction /
                                                        end-to-end scenarios
purpose              code correctness via automated     shared understanding, communication,
                     tests                              validation of behaviour
iteration driven by  code failures and modifications    feedback and collaboration`, lang: "text" },
      { h: L("Gherkin", "Gherkin") },
      { p: L(
        "**Gherkin** is a business-readable, domain-specific language for describing behaviour **without implementation details**, used to define tests in Cucumber. Files end in **.feature**. Every non-blank line starts with a keyword (except free-form descriptions under Feature, Background, Rule, Example/Scenario and Scenario Outline).",
        "**Gherkin** คือภาษาเฉพาะโดเมนที่คนฝั่งธุรกิจอ่านได้ สำหรับบรรยายพฤติกรรม **โดยไม่มีรายละเอียดการ implement** ใช้นิยาม test ใน Cucumber ไฟล์ลงท้าย **.feature** ทุกบรรทัดที่ไม่ว่างต้องขึ้นต้นด้วย keyword (ยกเว้นคำบรรยายอิสระใต้ Feature, Background, Rule, Example/Scenario และ Scenario Outline)",
      )},
      { code: `Feature: Place order                               # one Feature per file, first keyword
  Customers pay by credit card for items in their cart.   # free-form description

  Background:                                      # Givens shared by every scenario
    Given the store is open

  Scenario: Approve order                          # = Example; 3–5 steps recommended
    Given a valid customer                         # initial context (a precondition)
    And a valid credit card                        # And/But continue the previous keyword
    When I place an order                          # the event or action
    Then the order should be APPROVED              # observable outcome (assertion)

  Scenario: Reject an expired card
    Given a valid customer
    But an expired credit card
    When I place an order
    Then the order should be REJECTED`, lang: "text", label: "place_order.feature" },
      { list: [
        L("**Given:** the initial context, usually something that happened in the past; puts the system in a known state before the user interacts. Don't talk about user interaction here; Givens are like use-case preconditions.", "**Given:** บริบทเริ่มต้น มักเป็นสิ่งที่เกิดขึ้นแล้ว ทำให้ระบบอยู่ในสถานะที่รู้ก่อนผู้ใช้เริ่มโต้ตอบ อย่าเขียนเรื่องการโต้ตอบของผู้ใช้ตรงนี้ Given เทียบได้กับ precondition ของ use case"),
        L("**When:** an event or action, by a person or triggered by another system (guess a word, invite a friend, withdraw money).", "**When:** เหตุการณ์หรือการกระทำ โดยคนหรือระบบอื่นเป็นผู้ทำ (ทายคำ, ชวนเพื่อน, ถอนเงิน)"),
        L("**Then:** the expected outcome, checked with an **assertion** against **observable output** (a report, UI, message), not something buried inside such as a database record.", "**Then:** ผลที่คาดหวัง ตรวจด้วย **assertion** เทียบกับ **ผลลัพธ์ที่สังเกตได้** (รายงาน, UI, ข้อความ) ไม่ใช่สิ่งที่ซ่อนอยู่ข้างในอย่าง record ใน database"),
        L("Cucumber runs steps one at a time, in order. Two steps with the same text count as **duplicates** even under different keywords, which forces a clear, unambiguous domain language.", "Cucumber รันทีละ step ตามลำดับ step ที่ข้อความเหมือนกันถือว่า **ซ้ำ** แม้ keyword ต่างกัน ซึ่งบังคับให้ใช้ภาษาโดเมนที่ชัดเจนไม่กำกวม"),
      ]},
      { code: `// step definitions map each Gherkin line to code (Java, Cucumber)
@Given("a valid customer")
public void aValidCustomer() { customer = new Customer("c-001"); }

@Given("a valid credit card")
public void aValidCreditCard() { card = new Card("551488219902", "12/27", "110"); }

@When("I place an order")
public void iPlaceAnOrder() { result = orders.placeOrder(customer, card); }

@Then("the order should be APPROVED")
public void approved() { assertEquals("APPROVED", result); }`, lang: "java" },
      { list: [
        L("**Advantages:** simple enough for non-programmers; a solid base for programmers to start tests; makes user stories easier to digest; targets business requirements; small command set; links acceptance tests directly to automated tests; steps are reusable across tests.", "**ข้อดี:** ง่ายพอให้คนที่ไม่ใช่โปรแกรมเมอร์เข้าใจ; เป็นฐานที่ดีให้โปรแกรมเมอร์เริ่มเขียน test; ทำให้ user story เข้าใจง่ายขึ้น; ตรงกับ business requirement; คำสั่งน้อย; เชื่อม acceptance test กับ automated test โดยตรง; ใช้ step ซ้ำข้าม test ได้"),
        L("**Disadvantages:** needs a high level of business engagement and collaboration; may not fit every scenario; poorly written tests raise maintenance cost.", "**ข้อเสีย:** ต้องให้ฝั่งธุรกิจมีส่วนร่วมและร่วมมือสูง; อาจไม่เหมาะกับทุกสถานการณ์; test ที่เขียนไม่ดีเพิ่มต้นทุนการดูแล"),
        L("**Cucumber** is the testing tool that supports BDD: it reads Gherkin documents and executes them to check that the software behaves as described, so anyone can understand the tests regardless of technical knowledge.", "**Cucumber** คือเครื่องมือทดสอบที่รองรับ BDD: อ่านเอกสาร Gherkin แล้วรันเพื่อตรวจว่า software ทำงานตามที่บรรยาย ใครก็เข้าใจ test ได้ไม่ว่าจะมีความรู้ทางเทคนิคแค่ไหน"),
      ]},
      { summary: [
        L("TDD: write test → fails → minimal code → passes → refactor (red, green, refactor).", "TDD: เขียน test → fail → โค้ดน้อยที่สุด → ผ่าน → refactor (red, green, refactor)"),
        L("TDD = developer-centric unit tests; BDD = user-centric scenarios with stakeholders.", "TDD = unit test ที่เน้น developer, BDD = scenario ที่เน้นผู้ใช้และทำร่วมกับ stakeholder"),
        L("Gherkin: Feature, Background, Scenario/Example, Given/When/Then/And/But, in a .feature file.", "Gherkin: Feature, Background, Scenario/Example, Given/When/Then/And/But ในไฟล์ .feature"),
        L("Given = context, When = action, Then = observable outcome; Cucumber runs it via step definitions.", "Given = บริบท, When = การกระทำ, Then = ผลที่สังเกตได้, Cucumber รันผ่าน step definition"),
      ]},
    ],
  },
];
