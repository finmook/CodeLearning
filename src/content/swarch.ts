import { L, type Stack } from "./types";

export const swarch: Stack = {
  id: "swarch",
  name: "Software Architecture",
  group: "course",
  lang: "js",
  tagline: L("Boundaries, communication & trade-offs", "ขอบเขต การสื่อสาร และ trade-off"),
  blurb: L(
    "Course 2110521, summarised from your open-book cheat sheet (15 slide decks): fundamentals, microservices, DDD, IPC, REST, gRPC, RabbitMQ, API gateway, CQRS, testing, deployment and architecture for AI systems.",
    "วิชา 2110521 สรุปจาก open-book cheat sheet ของคุณ (สไลด์ 15 ไฟล์): พื้นฐาน, microservices, DDD, IPC, REST, gRPC, RabbitMQ, API gateway, CQRS, การทดสอบ, การ deploy และสถาปัตยกรรมสำหรับระบบ AI",
  ),
  lessons: [
    {
      title: L("Fundamentals, views & quality attributes", "พื้นฐาน, view และ quality attribute"),
      blocks: [
        { p: L(
          "**Architecture** is the set of structures needed to reason about a system: its elements, the relations between them, and their properties. It is not just boxes and arrows. Start from **stakeholders** and **quality attributes**, then pick views. Architecture decisions are trade-offs and expensive to reverse.",
          "**Architecture** คือชุดโครงสร้างที่ใช้ให้เหตุผลเกี่ยวกับระบบ ได้แก่ element, relation และ property ไม่ใช่แค่กล่องกับลูกศร ให้เริ่มจาก **stakeholder** และ **quality attribute** ก่อนแล้วจึงเลือก view การตัดสินใจทาง architecture มี trade-off เสมอและแก้ย้อนหลังได้แพง",
        )},
        { h: L("View vs viewpoint", "View vs Viewpoint") },
        { list: [
          L("A **view** is the diagram you produce. A **viewpoint** is the set of rules for building and reading a view for a particular concern.", "**View** คือแผนภาพที่สร้างขึ้น ส่วน **Viewpoint** คือกฎ/มุมมองที่ใช้สร้างและตีความ view เพื่อตอบ concern หนึ่ง"),
          L("**4+1 (Kruchten):** Logical (classes, subsystems) · Process (runtime concurrency) · Development (modules, packages) · Physical (machines), tied together by **Scenarios**.", "**4+1 (Kruchten):** Logical (class, subsystem) · Process (การทำงานพร้อมกันตอน runtime) · Development (module, package) · Physical (เครื่อง) โดยมี **Scenario** เป็นตัวเชื่อม"),
          L("**C4:** Context → Container → Component → Code. A C4 'container' is any separately deployable or runnable thing (an app or a data store), not necessarily a Docker container.", "**C4:** Context → Container → Component → Code โดย 'container' ใน C4 คืออะไรก็ได้ที่ deploy/รันแยกได้ (app หรือ data store) ไม่จำเป็นต้องเป็น Docker container"),
        ]},
        { h: L("Quality attribute scenario", "Quality attribute scenario") },
        { p: L(
          "Express a quality as a testable event: **source → stimulus → environment → artifact → response → response measure**. For example: 'During peak load, 1,000 users submit orders; the system responds in under 2 s for 99% of requests.'",
          "เขียน quality ให้เป็นเหตุการณ์ที่ทดสอบได้: **source → stimulus → environment → artifact → response → response measure** เช่น 'ช่วงโหลดสูง ผู้ใช้ 1,000 คนสั่งซื้อพร้อมกัน ระบบตอบภายใน 2 วินาทีสำหรับ 99% ของ request'",
        )},
        { tip: L(
          "How to answer a design question: 1) business operations → 2) quality constraints → 3) draw boundaries and ownership → 4) choose communication and data patterns → 5) evaluate failure and deployment → 6) explain the trade-offs.",
          "วิธีตอบโจทย์ออกแบบ: 1) ระบุ business operation → 2) ระบุ quality constraint → 3) วาด boundary/ownership → 4) เลือก communication/data pattern → 5) ประเมิน failure และ deployment → 6) อธิบาย trade-off",
        )},
        { list: [
          L("**FMEA**: Failure Mode and Effects Analysis. **CBAM**: Cost Benefit Analysis Method. **ADR**: Architecture Decision Record (context, options, decision, consequences).", "**FMEA**: วิเคราะห์รูปแบบความล้มเหลวและผลกระทบ · **CBAM**: วิเคราะห์ต้นทุน-ประโยชน์ของการตัดสินใจ · **ADR**: บันทึกการตัดสินใจ (บริบท ตัวเลือก การตัดสินใจ ผลที่ตามมา)"),
        ]},
      ],
    },
    {
      title: L("Monolith, microservices & decomposition", "Monolith, microservices และการแบ่ง service"),
      blocks: [
        { p: L(
          "A **monolith** is deployed as one unit. **Microservices** split business capabilities into independently deployable services. More services is not automatically better: network calls, distributed transactions and operational overhead all grow. A **modular monolith** keeps clear module boundaries but deploys them together.",
          "**Monolith** deploy เป็นหน่วยเดียว ส่วน **microservices** แบ่ง business capability เป็น service ที่ deploy แยกกันได้ แต่ยิ่งแยกมากไม่ได้แปลว่ายิ่งดี เพราะ network call, distributed transaction และภาระงาน operation จะเพิ่มขึ้น **Modular monolith** แยก module ชัดเจนแต่ deploy รวมกัน",
        )},
        { h: L("The scale cube", "Scale cube") },
        { code: `X-axis  clone identical instances behind a load balancer
Y-axis  functional decomposition: Order / Payment / Delivery services
Z-axis  partition requests or data by key: customer shard, region`, lang: "text" },
        { warn: L(
          "**Monolithic hell** happens when a monolith grows so large that developing, testing, deploying and scaling it all become slow. Microservices do not fix every performance problem.",
          "**Monolithic hell** คืออาการเมื่อ monolith ใหญ่จนพัฒนา ทดสอบ deploy และ scale ได้ช้าไปหมด และ microservices ไม่ได้แก้ปัญหา performance ทุกแบบโดยอัตโนมัติ",
        )},
        { h: L("Finding service boundaries (FTGO example)", "การหา service boundary (ตัวอย่าง FTGO)") },
        { list: [
          L("**1. Identify system operations** from user stories, e.g. 'a consumer places an order' → `createOrder()`.", "**1. ระบุ system operation** จาก user story เช่น 'ผู้ใช้สั่งอาหาร' → `createOrder()`"),
          L("**2. Identify services** by **business capability** (Order Management) or by **DDD subdomain**, not by technical layer.", "**2. ระบุ service** ตาม **business capability** (เช่น Order Management) หรือ **DDD subdomain** ไม่ใช่แบ่งตามชั้น technical"),
          L("**3. Define APIs and collaborations**: which service owns which data, and who calls whom.", "**3. กำหนด API และ collaboration**: service ไหนเป็นเจ้าของข้อมูลอะไร และใครเรียกใคร"),
          L("Aim for **high cohesion** inside a service and **loose coupling** between services, through clear contracts.", "ตั้งเป้า **cohesion สูง** ภายใน service และ **coupling ต่ำ** ระหว่าง service ผ่าน contract ที่ชัดเจน"),
          L("Each service owns its data (**database per service**), and different services may use different databases (**polyglot persistence**), which means accepting **eventual consistency**.", "แต่ละ service เป็นเจ้าของข้อมูลตัวเอง (**database per service**) และใช้ database ต่างชนิดกันได้ (**polyglot persistence**) จึงต้องยอมรับ **eventual consistency**"),
        ]},
        { p: L(
          "Metrics that come up: **lead time**, **deployment frequency** and **MTTR** (mean time to recovery).",
          "ตัวชี้วัดที่ถูกถาม: **lead time**, **deployment frequency** และ **MTTR** (เวลาเฉลี่ยในการกู้คืน)",
        )},
      ],
    },
    {
      title: L("Domain-Driven Design", "Domain-Driven Design (DDD)"),
      blocks: [
        { p: L(
          "DDD builds the model from business knowledge and a **ubiquitous language** shared by domain experts and developers. A **bounded context** is the boundary inside which a model and its words have one meaning.",
          "DDD สร้าง model จากความรู้ทางธุรกิจและ **ubiquitous language** ที่ผู้เชี่ยวชาญโดเมนกับนักพัฒนาใช้ร่วมกัน **Bounded context** คือขอบเขตที่ model และคำศัพท์มีความหมายเดียว",
        )},
        { list: [
          L("**Core domain**: what makes the business different. **Supporting subdomain**: helps the core. **Generic subdomain**: common to many businesses, such as auth or payments.", "**Core domain**: ส่วนที่สร้างความแตกต่าง · **Supporting subdomain**: ช่วย core · **Generic subdomain**: เรื่องทั่วไปที่หลายธุรกิจมี เช่น auth, payment"),
          L("**Entity**: has an identity that persists while its attributes change (Order #101 changes its address and is still the same order).", "**Entity**: มี identity ที่คงอยู่แม้ attribute เปลี่ยน (Order #101 เปลี่ยนที่อยู่ก็ยังเป็น order เดิม)"),
          L("**Value object**: equal by value, ideally immutable (`Money(100, THB)`).", "**Value object**: เท่ากันเมื่อค่าเท่ากัน ควรเป็น immutable (`Money(100, THB)`)"),
          L("**Aggregate**: a cluster of entities and value objects with one consistency boundary. The **aggregate root** is the only entry point and protects the **invariants**.", "**Aggregate**: กลุ่ม entity และ value object ที่มีขอบเขตความสอดคล้องเดียว **Aggregate root** เป็นทางเข้าเดียวและรักษา **invariant**"),
          L("**Repository** loads and saves aggregates as if from a collection. A **domain service** holds logic that belongs to no single entity. A **factory** builds complex objects correctly.", "**Repository** โหลด/บันทึก aggregate เหมือนเป็น collection · **Domain service** เก็บ logic ที่ไม่เป็นของ entity ใด · **Factory** สร้าง object ซับซ้อนให้ถูกต้อง"),
        ]},
        { h: L("Context mapping", "Context mapping") },
        { code: `Shared Kernel        two contexts share part of a model and must coordinate changes
Customer–Supplier    the upstream team plans around the downstream team's needs
Conformist           the downstream team simply adopts the upstream model
Anticorruption Layer translation layer that protects your model from a foreign one
Open Host Service    a standard protocol/interface the upstream offers to many clients
Published Language   a shared, documented data format (e.g. a JSON schema)
Separate Ways        no integration at all
Big Ball of Mud      no clear boundaries (the thing to avoid)`, lang: "text" },
        { tip: L(
          "'Customer' in Billing and 'Customer' in Support can have different attributes. Keep separate models and translate with an ACL, rather than forcing one shared entity.",
          "'Customer' ใน Billing กับ Support อาจมี attribute ต่างกัน ให้แยก model แล้วแปลงด้วย ACL แทนการบังคับใช้ entity เดียวกัน",
        )},
      ],
    },
    {
      title: L("Interprocess communication & failure", "Interprocess communication และ failure"),
      blocks: [
        { code: `              one-to-one                         one-to-many
synchronous   request/response                   —
asynchronous  async request/response,            publish/subscribe,
              one-way notification               publish/async responses`, lang: "text" },
        { list: [
          L("**Asynchronous does not mean 'no response'.** It means the sender does not block while waiting.", "**Asynchronous ไม่ได้แปลว่าไม่มี response** แค่ผู้ส่งไม่ต้องหยุดรอ"),
          L("A **message broker** reduces **temporal coupling** (both sides need not be up at once) but introduces duplicates and ordering issues.", "**Message broker** ลด **temporal coupling** (ไม่ต้องออนไลน์พร้อมกัน) แต่ทำให้เกิดปัญหา message ซ้ำและลำดับ"),
          L("**Service discovery**: client-side (the client queries the registry and picks an instance) or server-side (a router or load balancer picks). Registration is either **self-registration** or **third-party registration**.", "**Service discovery**: client-side (client ถาม registry แล้วเลือก instance เอง) หรือ server-side (router/load balancer เลือกให้) การลงทะเบียนมี **self-registration** และ **third-party registration**"),
        ]},
        { h: L("Partial failure", "Partial failure") },
        { warn: L(
          "A **timeout does not prove the remote operation failed**. It may have succeeded and only the response was lost. Design with **timeouts, retries, idempotency, circuit breakers and correlation IDs**.",
          "**Timeout ไม่ได้ยืนยันว่า remote operation ล้มเหลว** อาจทำสำเร็จแต่ response หาย จึงต้องออกแบบด้วย **timeout, retry, idempotency, circuit breaker และ correlation ID**",
        )},
        { list: [
          L("**Idempotency**: repeating the operation leaves the same state as doing it once, so retries are safe.", "**Idempotency**: ทำซ้ำแล้วได้สถานะเหมือนทำครั้งเดียว จึง retry ได้อย่างปลอดภัย"),
          L("**Circuit breaker**: after repeated failures, stop calling the service for a while so the failure does not cascade.", "**Circuit breaker**: เมื่อล้มเหลวหลายครั้ง ให้หยุดเรียก service นั้นชั่วคราวเพื่อไม่ให้ความเสียหายลุกลาม"),
          L("**Saga**: a business transaction across services as a sequence of local transactions with compensations. **Choreography** has services react to events. **Orchestration** has a coordinator drive the steps.", "**Saga**: business transaction ข้าม service ที่เป็นลำดับของ local transaction พร้อม compensation · **Choreography** ให้ service ตอบสนองต่อ event · **Orchestration** มี coordinator คุมขั้นตอน"),
        ]},
      ],
    },
    {
      title: L("REST, gRPC & RabbitMQ", "REST, gRPC และ RabbitMQ"),
      blocks: [
        { h: L("REST with Express", "REST ด้วย Express") },
        { code: `router.get("/:id", getSubscriber, (req, res) => {
  res.json(res.subscriber);                 // req.params.id was read by getSubscriber
});
router.post("/", async (req, res) => {
  const saved = await new Subscriber(req.body).save();   // Mongoose model
  res.status(201).json(saved);              // 201 Created
});` },
        { p: L(
          "GET reads, POST creates, PUT replaces, PATCH updates part of a resource, DELETE removes. Keep the HTTP status separate from the JSON body. Related tools: **CORS**, **Helmet** (security headers), and **OpenAPI/Swagger** (machine-readable API docs).",
          "GET อ่าน, POST สร้าง, PUT แทนที่, PATCH แก้บางส่วน, DELETE ลบ แยก HTTP status ออกจาก JSON body เครื่องมือที่เกี่ยวข้อง: **CORS**, **Helmet** (security header), **OpenAPI/Swagger** (เอกสาร API ที่เครื่องอ่านได้)",
        )},
        { h: L("gRPC: the 4 RPC types, read straight from .proto", "gRPC: RPC 4 แบบ ดูจาก .proto ได้เลย") },
        { code: `service RouteGuide {
  rpc GetFeature(Point) returns (Feature) {}                     // unary
  rpc ListFeatures(Rectangle) returns (stream Feature) {}        // server streaming
  rpc RecordRoute(stream Point) returns (RouteSummary) {}        // client streaming
  rpc RouteChat(stream RouteNote) returns (stream RouteNote) {}  // bidirectional
}`, lang: "proto" },
        { code: `function getFeature(call, callback) { callback(null, checkFeature(call.request)); } // one response
function listFeatures(call) { for (const f of features) call.write(f); call.end(); } // write many
function recordRoute(call, callback) {                                              // read many
  let count = 0;
  call.on("data", () => count++);
  call.on("end", () => callback(null, { point_count: count }));
}
function routeChat(call) { call.on("data", (n) => call.write(n)); call.on("end", () => call.end()); }` },
        { warn: L(
          "`repeated` is an array field inside a message. It is **not** streaming. Only the `stream` keyword in the rpc signature means streaming.",
          "`repeated` คือ field แบบ array ใน message **ไม่ใช่** streaming ต้องดูคำว่า `stream` ใน rpc signature เท่านั้น",
        )},
        { h: L("RabbitMQ", "RabbitMQ") },
        { code: `Producer → Exchange --(binding)--> Queue → Consumer

work queue  one queue, competing consumers: one task → one worker
fanout      copy to every bound queue; routing key ignored
direct      binding key == routing key
topic       pattern match: * = exactly one word, # = zero or more words
RPC over MQ request queue + reply_to + correlation_id`, lang: "text" },
        { code: `channel.queue_declare(queue="tasks", durable=True)
channel.basic_qos(prefetch_count=1)          # at most 1 unacked message per worker
channel.basic_publish(exchange="", routing_key="tasks", body=b"job")
# consumer: basic_consume(...) then ch.basic_ack(delivery_tag=method.delivery_tag)`, lang: "py" },
        { tip: L(
          "Consumer **ack** confirms consumer → broker. **Publisher confirms** confirm publisher → broker. They are different guarantees. A durable queue plus persistent messages lowers the risk of loss but does not guarantee it.",
          "**ack** ของ consumer ยืนยันฝั่ง consumer → broker ส่วน **publisher confirms** ยืนยันฝั่ง publisher → broker เป็นคนละการรับประกัน และ queue แบบ durable + message แบบ persistent ลดความเสี่ยงข้อมูลหายแต่ไม่ได้รับประกันทุกกรณี",
        )},
      ],
    },
    {
      title: L("API gateway, BFF, API composition & CQRS", "API gateway, BFF, API composition และ CQRS"),
      blocks: [
        { list: [
          L("**API gateway**: the single entry point for external clients. It handles routing, auth, rate limiting, protocol translation and composition. Risks: bottleneck, single point of failure, shared ownership. (Kong was used in the lab.)", "**API gateway**: ทางเข้าเดียวสำหรับ client ภายนอก ทำ routing, auth, rate limit, แปลง protocol และ composition ความเสี่ยงคือคอขวด, single point of failure และปัญหาว่าใครเป็นเจ้าของ (ใน lab ใช้ Kong)"),
          L("**BFF (backend for frontend)**: one backend per client type, because mobile and web need different payloads. The cost is more backends to maintain.", "**BFF (backend for frontend)**: backend แยกตามประเภท client เพราะ mobile กับ web ต้องการ payload ต่างกัน แลกกับการต้องดูแล backend มากขึ้น"),
          L("**Don't confuse** the gateway (it manages the public API) with service discovery (it finds instance addresses).", "**อย่าสับสน** gateway (จัดการ public API) กับ service discovery (หาที่อยู่ของ instance)"),
          L("If the gateway calls 3 services **sequentially**, the latencies add up. Calling them in **parallel** with non-blocking I/O reduces the wait but complicates failure handling.", "ถ้า gateway เรียก 3 service แบบ **ต่อกัน** latency จะบวกกัน ถ้าเรียกแบบ **ขนาน** ด้วย non-blocking I/O จะรอน้อยลง แต่จัดการ failure ยากขึ้น"),
        ]},
        { h: L("Querying across services", "การ query ข้าม service") },
        { code: `API composition: the composer calls the providers at query time and merges the results
  ✓ simple   ✗ many network calls, partial failures, in-memory joins

CQRS: the command side writes; event handlers update a read model (materialized view)
  ✓ fast, flexible queries and joins   ✗ replication lag (stale reads),
    out-of-order and duplicate events → idempotent handlers`, lang: "text" },
        { tip: L(
          "Choose API composition first when the query is simple. Choose CQRS when queries are heavy, frequent and join across services, and you can accept eventual consistency. Example: `findOrder` composes Order, Kitchen, Delivery and Accounting.",
          "เลือก API composition ก่อนถ้า query ไม่ซับซ้อน เลือก CQRS เมื่อ query หนัก บ่อย และต้อง join ข้าม service และยอมรับ eventual consistency ได้ ตัวอย่าง: `findOrder` รวมข้อมูลจาก Order, Kitchen, Delivery และ Accounting",
        )},
      ],
    },
    {
      title: L("Testing & deploying microservices", "การทดสอบและ deploy microservices"),
      blocks: [
        { code: `Unit         one function or class       many, fast, dependencies isolated
Integration  real DB or API              checks an integration boundary
Component    one service via its API     acceptance test of that service
End-to-end   the whole application       few, slow, flaky
Contract     consumer ↔ provider         catches breaking API changes before deploy`, lang: "text" },
        { code: `// JUnit + Mockito, as in the slides
when(orderRepository.findById(99)).thenReturn(Optional.of(order));  // STUB: returns a value
orderService.cancelOrder(99);                                       // exercise the SUT
verify(eventPublisher).publish(any(OrderCancelled.class));          // MOCK: verifies the call`, lang: "java" },
        { list: [
          L("Test phases: **setup → execute → verify → teardown**.", "ขั้นตอนของ test: **setup → execute → verify → teardown**"),
          L("**Stub** returns canned values. **Mock** verifies interactions. Both are test doubles.", "**Stub** คืนค่าที่กำหนดไว้ · **Mock** ตรวจว่ามีการเรียกตามคาด ทั้งสองคือ test double"),
          L("**Consumer-driven contract tests**: the consumer's expectations define the contract the provider must pass. Other tools: Cucumber/Gherkin (Given/When/Then) and Testcontainers.", "**Consumer-driven contract test**: ความคาดหวังของ consumer เป็นตัวกำหนด contract ที่ provider ต้องผ่าน เครื่องมืออื่น: Cucumber/Gherkin (Given/When/Then), Testcontainers"),
        ]},
        { h: L("Deployment options", "ทางเลือกในการ deploy") },
        { code: `Language package  JAR on a JVM     fast, simple             no tech/runtime isolation
VM                AMI on EC2       OS-level isolation       heavier than containers
Container         OCI image        portable, lightweight    images must be patched
Kubernetes        cluster + pods   scheduling, desired state complex to operate
Serverless        AWS Lambda       managed scaling          cold starts, runtime limits`, lang: "text" },
        { tip: L(
          "**Deploy ≠ release.** Deploying runs the new version in an environment. Releasing exposes it to users, for example a **canary** that sends 5% of traffic first. A **service mesh** (sidecar proxies) controls traffic, security and observability outside your business code.",
          "**Deploy ≠ Release** การ deploy คือเอาเวอร์ชันใหม่ไปรันใน environment ส่วน release คือเปิดให้ผู้ใช้ใช้จริง เช่น **canary** ส่ง traffic 5% ไปก่อน **Service mesh** (sidecar proxy) คุม traffic, security และ observability แยกจาก business code",
        )},
      ],
    },
    {
      title: L("AI for architecture & architecture for AI", "AI ช่วยงาน architecture และ architecture สำหรับระบบ AI"),
      blocks: [
        { p: L(
          "**AI for SA:** GenAI can help with decision support, architecture recovery (reverse engineering), generation and quality assessment. Limits: context, evaluation, reliability and hallucination. Keep humans in the loop: demand traceable evidence, check assumptions, and review ADRs with the system owners.",
          "**AI for SA:** GenAI ช่วยเรื่อง decision support, architecture recovery (reverse engineering), generation และ quality assessment ได้ ข้อจำกัดคือ context, การประเมินผล, ความน่าเชื่อถือ และ hallucination ต้องมีมนุษย์ตรวจเสมอ: ขอหลักฐานที่ตรวจย้อนได้ เช็ก assumption และ review ADR กับเจ้าของระบบ",
        )},
        { p: L(
          "**SA for AI:** the model is only one component of an ML-enabled system. Data collection, validation, serving, monitoring and infrastructure dominate, which is where the **hidden technical debt** lives. Let quality requirements drive the design: latency, privacy, explainability, fairness and cost often conflict.",
          "**SA for AI:** model เป็นแค่ component หนึ่งในระบบที่ใช้ ML งานส่วนใหญ่อยู่ที่การเก็บข้อมูล validation, serving, monitoring และ infrastructure ซึ่งเป็นที่มาของ **hidden technical debt** ให้ quality requirement เป็นตัวขับการออกแบบ: latency, privacy, explainability, fairness และ cost มักขัดกัน",
        )},
        { code: `Library / on-device   no network latency, works offline   uses the user's device, harder to update
Inference service     central model, scales               network latency and cost
Batch inference       many predictions per job            not for instant results
Cached predictions    common repeated inputs              can go stale, needs storage
Hybrid                local fast path, cloud fallback      complex deployment decisions`, lang: "text" },
        { warn: L(
          "**Training–serving skew**: if features are normalised differently in training and in production, predictions are wrong even with a perfect model. Share one versioned encoder and monitor input distributions.",
          "**Training–serving skew**: ถ้า normalize feature ตอน train กับตอนใช้งานจริงต่างกัน ผลทำนายจะผิดแม้ model จะดี ให้ใช้ encoder เดียวกันที่มีเวอร์ชันกำกับ และติดตามการกระจายของ input",
        )},
        { list: [
          L("**Model card**: documents purpose, data, limits and performance. **Ensemble** combines models. **Cascade** runs a cheap model first and escalates to an expensive one only when needed.", "**Model card**: เอกสารบอกหน้าที่ ข้อมูล ข้อจำกัด และประสิทธิภาพ · **Ensemble** รวมหลาย model · **Cascade** ใช้ model ถูกก่อน แล้วเรียก model แพงเฉพาะเมื่อจำเป็น"),
          L("Privacy-critical → consider on-device. Huge model and expensive GPUs → cloud. Safety-critical → non-ML guardrails and careful rollout.", "เน้น privacy → พิจารณา on-device · model ใหญ่และ GPU แพง → cloud · safety-critical → ต้องมี guardrail ที่ไม่ใช่ ML และ rollout อย่างระวัง"),
        ]},
      ],
    },
  ],
  quiz: [
    { type: "mcq", q: L("A notification service doesn't need to wait for the email to be sent. Best pattern?", "service แจ้งเตือนไม่จำเป็นต้องรอให้ส่ง email เสร็จ ควรใช้ pattern ไหน?"),
      options: [L("Synchronous REST call", "เรียก REST แบบ synchronous"), L("Asynchronous messaging (e.g. RabbitMQ)", "asynchronous messaging (เช่น RabbitMQ)"), "CQRS", "BFF"], answer: 1,
      explain: L("Async messaging decouples the services. You must still handle retries, duplicates and a dead-letter policy.", "async messaging ลดการผูกกันระหว่าง service แต่ยังต้องจัดการ retry, message ซ้ำ และ dead-letter policy") },
    { type: "mcq", q: L("You call the Payment service and it times out. What do you know?", "เรียก Payment service แล้ว timeout เรารู้อะไรบ้าง?"),
      options: [L("The payment failed", "การจ่ายเงินล้มเหลว"), L("Nothing certain: it may have succeeded, so use idempotency, a correlation ID and a retry policy", "ไม่แน่นอน อาจสำเร็จแล้ว จึงต้องใช้ idempotency + correlation ID + retry policy"), L("The payment succeeded", "การจ่ายเงินสำเร็จ"), L("The network is down", "network ล่ม")], answer: 1,
      explain: L("A timeout is not the same as a failed operation.", "timeout ไม่เท่ากับ operation ล้มเหลว") },
    { type: "mcq", q: L("Mobile and web need very different payloads from the same services. Use…", "mobile กับ web ต้องการ payload ต่างกันมากจาก service ชุดเดียวกัน ควรใช้…"),
      options: ["API Gateway only", "BFF (Backend for Frontend)", "Service discovery", "Saga"], answer: 1,
      explain: L("A BFF shapes responses per client type, at the cost of more backends to maintain.", "BFF ปรับ response ตามประเภท client แลกกับการมี backend ให้ดูแลเพิ่ม") },
    { type: "mcq", q: L("Which rpc signature is client streaming?", "rpc signature ไหนเป็น client streaming?"),
      options: ["`rpc X(A) returns (B)`", "`rpc X(A) returns (stream B)`", "`rpc X(stream A) returns (B)`", "`rpc X(stream A) returns (stream B)`"], answer: 2,
      explain: L("`stream` only on the request side: many requests → one response (RecordRoute).", "`stream` อยู่ฝั่ง request เท่านั้น: หลาย request → response เดียว (RecordRoute)") },
    { type: "mcq", q: L("Does `repeated MenuItem items = 1;` make an RPC streaming?", "`repeated MenuItem items = 1;` ทำให้ RPC เป็น streaming หรือไม่?"),
      options: [L("Yes", "ใช่"), L("No, it is an array field inside a message", "ไม่ใช่ เป็น array field ใน message"), L("Only for server streaming", "เฉพาะ server streaming"), L("Only in proto3", "เฉพาะ proto3")], answer: 1,
      explain: L("Only `stream` in the rpc signature means streaming.", "มีแค่ `stream` ใน rpc signature ที่หมายถึง streaming") },
    { type: "mcq", q: L("A topic exchange has the binding `order.*`. Which routing key matches?", "topic exchange มี binding `order.*` routing key ไหน match?"),
      options: ["`order`", "`order.created`", "`order.created.eu`", L("All of them", "ทุกข้อ")], answer: 1,
      explain: L("`*` matches exactly one word. `order.#` would match all three.", "`*` แทนหนึ่งคำพอดี ถ้าเป็น `order.#` จะ match ทั้งสามแบบ") },
    { type: "mcq", q: L("One event must reach Inventory, Email and Shipping. Exchange type?", "event หนึ่งต้องส่งถึง Inventory, Email และ Shipping ใช้ exchange แบบไหน?"),
      options: ["Default", "Direct", "Fanout", "Work queue"], answer: 2,
      explain: L("Fanout copies to every bound queue. Consumers should tolerate duplicates.", "fanout copy ไปทุก queue ที่ bind ไว้ และ consumer ควรรับ message ซ้ำได้") },
    { type: "mcq", q: L("A dashboard queries customer data joined from many services, often, and must be fast.", "dashboard query ข้อมูลลูกค้าที่ join จากหลาย service บ่อยๆ และต้องเร็ว"),
      options: ["API composition", "CQRS read view", "Shared database", "Two-phase commit"], answer: 1,
      explain: L("A precomputed read model is fast, but you must accept eventual consistency.", "read model ที่คำนวณไว้ล่วงหน้าเร็ว แต่ต้องยอมรับ eventual consistency") },
    { type: "mcq", q: L("Test code: `verify(repo).save(order)`. This is…", "โค้ดทดสอบ: `verify(repo).save(order)` คือ…"),
      options: [L("A stub returning a value", "stub ที่คืนค่า"), L("Mock interaction verification", "การตรวจ interaction ของ mock"), L("A contract test", "contract test"), L("An end-to-end test", "end-to-end test")], answer: 1,
      explain: L("`when().thenReturn()` stubs; `verify()` checks that the call happened.", "`when().thenReturn()` คือ stub ส่วน `verify()` ตรวจว่ามีการเรียกจริง") },
    { type: "mcq", q: L("You want 5% of users on the new model version first. Strategy?", "ต้องการให้ผู้ใช้ 5% ได้ model เวอร์ชันใหม่ก่อน ใช้กลยุทธ์ไหน?"),
      options: ["Rolling update", "Canary release", "Blue-green with 100% switch", "Batch inference"], answer: 1,
      explain: L("Canary: route a small share of traffic, monitor quality and failure metrics, then widen.", "canary: ส่ง traffic ส่วนน้อยไปก่อน ติดตาม metric ด้านคุณภาพและ failure แล้วค่อยขยาย") },
    { type: "mcq", q: L("Entity vs value object: `Money(100, THB)` is…", "Entity vs Value object: `Money(100, THB)` คือ…"),
      options: ["Entity", "Value object", "Aggregate root", "Domain service"], answer: 1,
      explain: L("It is equal by value and has no identity that matters.", "เท่ากันด้วยค่า และไม่มี identity ที่สำคัญ") },
    { type: "mcq", q: L("Which protects your model from a third-party system's model?", "อะไรป้องกัน model ของเราจาก model ของระบบภายนอก?"),
      options: ["Shared Kernel", "Conformist", "Anticorruption Layer", "Big Ball of Mud"], answer: 2,
      explain: L("An ACL translates between the models so foreign concepts don't leak in.", "ACL แปลงระหว่าง model เพื่อไม่ให้แนวคิดจากภายนอกรั่วเข้ามา") },
    { type: "fill", q: L("Splitting the system into Order / Payment / Delivery services is scaling along which axis of the scale cube?", "การแยกระบบเป็น Order / Payment / Delivery service คือการ scale ตามแกนไหนของ scale cube?"), lang: "text", code: `____-axis`, answer: ["Y", "y"],
      explain: L("X = clone instances, Y = functional decomposition, Z = partition by key.", "X = clone instance, Y = แบ่งตามหน้าที่, Z = แบ่งตาม key") },
  ],
  cheat: [
    { title: L("Pick a pattern", "เลือก pattern"), rows: [
      ["Monolith", L("One deployable; quick to start; coupling grows with size", "deploy หน่วยเดียว เริ่มได้เร็ว แต่ coupling โตตามขนาด")],
      ["Microservices", L("Independent deploys and team ownership; network failures, ops cost, consistency", "deploy อิสระ ทีมเป็นเจ้าของ แต่มี network failure, ต้นทุน ops, consistency")],
      ["REST", L("Resource-oriented HTTP/JSON; external APIs and browsers", "HTTP/JSON แบบ resource; API ภายนอกและ browser")],
      ["gRPC", L("Contract-first Protobuf; typed internal calls and streams", "Protobuf แบบ contract-first; การเรียกภายในที่มี type และ stream")],
      ["RabbitMQ", L("Broker + exchanges + queues; async tasks, fanout events", "broker + exchange + queue; งาน async, fanout event")],
      ["API composition", L("Fetch from providers per request; simple, adds latency", "ดึงจาก provider ทุก request; ง่ายแต่ช้าขึ้น")],
      ["CQRS", L("Async-updated read model; heavy joins; replication lag", "read model ที่อัปเดตแบบ async; join หนัก; replication lag")],
      ["API gateway / BFF", L("Edge routing and policy / per-client backend", "routing และ policy ที่ขอบระบบ / backend ต่อ client")],
    ]},
    { title: L("Scenario → answer", "โจทย์ → คำตอบ"), rows: [
      ["Client can't find instances after autoscaling", L("Service discovery (registry, health checks)", "service discovery (registry, health check)")],
      ["Split tasks across 10 workers", L("Work queue / competing consumers", "work queue / competing consumers")],
      ["Catch provider API changes before deploy", L("Consumer-driven contract test", "consumer-driven contract test")],
      ["Predictions must work offline", L("Client-side or hybrid inference", "inference ฝั่ง client หรือ hybrid")],
      ["Keep 3 replicas running at all times", L("Kubernetes Deployment (desired state)", "Kubernetes Deployment (desired state)")],
      ["Same word, different meaning in two teams", L("Separate bounded contexts + ACL", "แยก bounded context + ACL")],
      ["Business transaction across services", L("Saga (choreography or orchestration)", "saga (choreography หรือ orchestration)")],
    ]},
    { title: L("gRPC & RabbitMQ syntax", "Syntax ของ gRPC และ RabbitMQ"), rows: [
      ["rpc X(A) returns (B)", L("Unary", "unary")],
      ["rpc X(A) returns (stream B)", L("Server streaming", "server streaming")],
      ["rpc X(stream A) returns (B)", L("Client streaming", "client streaming")],
      ["rpc X(stream A) returns (stream B)", L("Bidirectional", "bidirectional")],
      ["callback(null, v) · call.write(x) · call.end()", L("One response · write to stream · finish writing", "ตอบครั้งเดียว · เขียนลง stream · จบการเขียน")],
      ["call.on('data') · call.on('end')", L("Receive a message · stream finished", "รับ message · stream จบ")],
      ["basic_publish · basic_consume · basic_ack", L("Publish · push consumer · acknowledge", "ส่ง · consumer แบบ push · ยืนยันการรับ")],
      ["basic_qos(prefetch_count=1)", L("Limit unacked messages per consumer", "จำกัด message ที่ยังไม่ ack ต่อ consumer")],
    ]},
    { title: L("Key distinctions", "ข้อที่ต้องแยกให้ออก"), rows: [
      ["View vs viewpoint", L("The diagram vs the rules for making it", "แผนภาพ vs กฎในการสร้าง")],
      ["Entity vs value object", L("Identity vs equality by value", "มี identity vs เท่ากันด้วยค่า")],
      ["Gateway vs discovery", L("Public API entry vs locating instances", "ทางเข้า public API vs การหา instance")],
      ["Stub vs mock", L("Returns values vs verifies calls", "คืนค่า vs ตรวจการเรียก")],
      ["Deploy vs release", L("Running it vs exposing it to users", "เอาไปรัน vs เปิดให้ผู้ใช้")],
      ["Ack vs publisher confirm", L("Consumer→broker vs publisher→broker", "consumer→broker vs publisher→broker")],
      ["Choreography vs orchestration", L("React to events vs central coordinator", "ตอบสนองต่อ event vs มี coordinator กลาง")],
    ]},
  ],
};
