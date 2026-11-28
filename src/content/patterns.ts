import { L, type Stack } from "./types";

export const patterns: Stack = {
  id: "patterns",
  name: "Design Patterns",
  group: "fundamentals",
  lang: "ts",
  tagline: L("Names for solutions you keep rewriting", "ชื่อเรียกวิธีแก้ปัญหาที่เราเขียนซ้ำอยู่บ่อยๆ"),
  blurb: L(
    "SOLID first, then the creational, structural and behavioural patterns that actually show up in code reviews and system-design rounds, and finally hexagonal architecture (ports & adapters). The examples are in TypeScript; the ideas apply in any language.",
    "เริ่มจาก SOLID แล้วต่อด้วย pattern แบบ creational, structural และ behavioral ที่เจอจริงตอน code review และรอบ system design ปิดท้ายด้วย hexagonal architecture (ports & adapters) ตัวอย่างเขียนด้วย TypeScript แต่แนวคิดใช้ได้กับทุกภาษา",
  ),
  lessons: [
    {
      title: L("SOLID in one page", "SOLID ในหน้าเดียว"),
      blocks: [
        { list: [
          L("**S**ingle responsibility: a class should have one reason to change.", "**S**ingle responsibility: class หนึ่งควรมีเหตุผลเดียวที่ต้องแก้"),
          L("**O**pen/closed: add behaviour by adding code, not by editing working code.", "**O**pen/closed: เพิ่มความสามารถด้วยการเพิ่มโค้ด ไม่ใช่แก้โค้ดที่ทำงานได้แล้ว"),
          L("**L**iskov substitution: a subtype must work anywhere its parent type works.", "**L**iskov substitution: subtype ต้องใช้แทน type แม่ได้ทุกที่"),
          L("**I**nterface segregation: many small interfaces beat one fat one.", "**I**nterface segregation: interface เล็กหลายตัวดีกว่า interface ใหญ่ตัวเดียว"),
          L("**D**ependency inversion: depend on abstractions; let the caller inject the concrete class.", "**D**ependency inversion: พึ่งพา abstraction แล้วให้ผู้เรียกเป็นคน inject class จริงเข้ามา"),
        ]},
        { code: `// Dependency inversion: OrderService does not know which database it uses
interface OrderRepo { save(o: Order): Promise<void> }

class OrderService {
  constructor(private repo: OrderRepo) {}
  place(o: Order) { return this.repo.save(o); }
}

new OrderService(new PostgresOrderRepo());   // production
new OrderService(new InMemoryOrderRepo());   // tests` },
        { tip: L(
          "Patterns are vocabulary, not goals. In an interview, explain the **problem** a pattern solves and its **trade-off** (more indirection) before you name it.",
          "pattern คือคำศัพท์ ไม่ใช่เป้าหมาย ตอนสัมภาษณ์ให้อธิบาย **ปัญหา** ที่ pattern แก้ และ **ข้อเสีย** (มีชั้นซ้อนมากขึ้น) ก่อนจะเอ่ยชื่อ pattern",
        )},
      ],
    },
    {
      title: L("Creational: Factory, Builder, Singleton", "Creational: Factory, Builder, Singleton"),
      blocks: [
        { h: L("Factory: hide which class gets created", "Factory: ซ่อนว่าจะสร้าง class ไหน") },
        { code: `interface Notifier { send(to: string, msg: string): Promise<void> }
class EmailNotifier implements Notifier { async send() { /* ... */ } }
class SmsNotifier implements Notifier { async send() { /* ... */ } }

function createNotifier(kind: "email" | "sms"): Notifier {
  switch (kind) {
    case "email": return new EmailNotifier();
    case "sms":   return new SmsNotifier();
  }
}` },
        { h: L("Builder: assemble complex objects step by step", "Builder: ประกอบ object ซับซ้อนทีละขั้น") },
        { code: `const req = new RequestBuilder("https://api.x.dev")
  .method("POST")
  .header("Authorization", token)
  .json({ name: "Ada" })
  .timeout(5000)
  .build();` },
        { h: L("Singleton: exactly one instance", "Singleton: มี instance เดียวเท่านั้น") },
        { code: `// In JS/TS a module is already a singleton: it is evaluated once and cached
export const db = new PrismaClient();` },
        { warn: L(
          "A singleton is global state in disguise. It makes testing harder. Prefer creating one instance and injecting it (Spring beans are singletons managed this way).",
          "singleton คือ global state ที่แต่งตัวมา ทำให้ทดสอบยาก ควรสร้าง instance เดียวแล้ว inject เข้าไปแทน (bean ของ Spring ก็เป็น singleton ที่ถูกจัดการแบบนี้)",
        )},
      ],
    },
    {
      title: L("Structural: Adapter, Decorator, Facade", "Structural: Adapter, Decorator, Facade"),
      blocks: [
        { h: L("Adapter: make one interface look like another", "Adapter: แปลง interface หนึ่งให้เหมือนอีกแบบ") },
        { code: `interface Payment { charge(cents: number): Promise<string> }

// third-party SDK with a different shape
class StripeAdapter implements Payment {
  constructor(private stripe: Stripe) {}
  async charge(cents: number) {
    const r = await this.stripe.paymentIntents.create({ amount: cents, currency: "usd" });
    return r.id;
  }
}` },
        { h: L("Decorator: wrap an object to add behaviour", "Decorator: ห่อ object เพื่อเพิ่มความสามารถ") },
        { code: `class CachedRepo implements UserRepo {
  private cache = new Map<string, User>();
  constructor(private inner: UserRepo) {}
  async find(id: string) {
    if (!this.cache.has(id)) this.cache.set(id, await this.inner.find(id));
    return this.cache.get(id)!;
  }
}
const repo = new CachedRepo(new LoggingRepo(new SqlRepo()));  // stackable` },
        { h: L("Facade: one simple entry point to a messy subsystem", "Facade: ทางเข้าง่ายๆ ทางเดียวสู่ระบบย่อยที่ยุ่งเหยิง") },
        { code: `class CheckoutFacade {
  async checkout(cart: Cart) {
    await this.inventory.reserve(cart);
    const id = await this.payment.charge(cart.total);
    await this.shipping.schedule(cart, id);
    await this.mail.sendReceipt(cart.user, id);
  }
}` },
      ],
    },
    {
      title: L("Behavioural: Strategy, Observer, Command", "Behavioral: Strategy, Observer, Command"),
      blocks: [
        { h: L("Strategy: swap an algorithm at runtime", "Strategy: สลับ algorithm ตอน runtime") },
        { code: `type PricingStrategy = (base: number) => number;
const regular: PricingStrategy = (b) => b;
const blackFriday: PricingStrategy = (b) => b * 0.7;

function total(items: number[], pricing: PricingStrategy) {
  return items.reduce((sum, p) => sum + pricing(p), 0);
}` },
        { p: L(
          "Strategy replaces a growing `if/else` or `switch` chain. A new rule becomes a new function, which is the open/closed principle in practice.",
          "Strategy ใช้แทน `if/else` หรือ `switch` ที่ยาวขึ้นเรื่อยๆ กฎใหม่ก็คือ function ใหม่ เป็นการใช้หลัก open/closed จริง",
        )},
        { h: L("Observer: notify subscribers when something happens", "Observer: แจ้งผู้ติดตามเมื่อมีเหตุการณ์") },
        { code: `class EventBus<T> {
  private handlers = new Set<(e: T) => void>();
  subscribe(h: (e: T) => void) {
    this.handlers.add(h);
    return () => this.handlers.delete(h);    // unsubscribe
  }
  publish(e: T) { this.handlers.forEach((h) => h(e)); }
}` },
        { h: L("Command: turn a request into an object", "Command: เปลี่ยนคำสั่งให้เป็น object") },
        { code: `interface Command { execute(): void; undo(): void }
class AddText implements Command {
  constructor(private doc: Doc, private text: string) {}
  execute() { this.doc.append(this.text); }
  undo() { this.doc.removeLast(this.text.length); }
}
const history: Command[] = [];   // undo stack, queues, retries` },
      ],
    },
    {
      title: L("Backend patterns you will be asked about", "Pattern ฝั่ง backend ที่มักถูกถาม"),
      blocks: [
        { list: [
          L("**Repository**: hides data access behind a collection-like interface (Spring Data, a Prisma wrapper).", "**Repository**: ซ่อนการเข้าถึงข้อมูลไว้หลัง interface ที่ใช้เหมือน collection (Spring Data, ตัวห่อ Prisma)"),
          L("**Service layer**: business rules live in services, not in controllers or SQL.", "**Service layer**: กฎทางธุรกิจอยู่ใน service ไม่ใช่ใน controller หรือ SQL"),
          L("**DTO**: shapes data crossing a boundary so internal entities never leak, for example password hashes.", "**DTO**: กำหนดหน้าตาข้อมูลที่ข้ามขอบเขตของระบบ เพื่อไม่ให้ entity ภายในหลุดออกไป (เช่น password hash)"),
          L("**Middleware / chain of responsibility**: auth, logging and rate-limits as a pipeline.", "**Middleware / chain of responsibility**: auth, logging, rate-limit ต่อกันเป็น pipeline"),
          L("**Retry with backoff + circuit breaker**: survive flaky dependencies without hammering them.", "**Retry with backoff + circuit breaker**: รับมือกับ dependency ที่ไม่เสถียรโดยไม่ยิงซ้ำจนพัง"),
          L("**Outbox**: write the event to a table in the same transaction, then publish it, so a database write and its message can never disagree.", "**Outbox**: เขียน event ลงตารางใน transaction เดียวกัน แล้วค่อย publish ทำให้การเขียน database กับ message ไม่มีทางขัดกัน"),
        ]},
        { code: `async function withRetry<T>(fn: () => Promise<T>, tries = 3): Promise<T> {
  for (let attempt = 1; ; attempt++) {
    try {
      return await fn();
    } catch (err) {
      if (attempt >= tries) throw err;
      const delay = 2 ** attempt * 100 + Math.random() * 100;   // exponential backoff + jitter
      await new Promise((r) => setTimeout(r, delay));
    }
  }
}` },
      ],
    },
    {
      title: L("Hexagonal architecture (ports & adapters)", "Hexagonal architecture (ports & adapters)"),
      blocks: [
        { p: L(
          "Hexagonal architecture (Alistair Cockburn) puts the **domain and application logic at the centre** and pushes every technology to the edges. The core talks to the outside world only through **ports** (interfaces it owns). **Adapters** implement those ports for a specific technology: HTTP, CLI, Postgres, Kafka, Stripe, an in-memory fake.",
          "Hexagonal architecture (Alistair Cockburn) วาง **domain และ application logic ไว้ตรงกลาง** แล้วดันเทคโนโลยีทั้งหมดไปไว้ที่ขอบ แกนกลางคุยกับโลกภายนอกผ่าน **port** (interface ที่แกนกลางเป็นเจ้าของ) เท่านั้น ส่วน **adapter** คือตัวที่ implement port สำหรับเทคโนโลยีหนึ่งๆ เช่น HTTP, CLI, Postgres, Kafka, Stripe หรือของปลอมใน memory",
        )},
        { code: `            driving side (primary)                        driven side (secondary)
   HTTP controller ─┐                                         ┌─ PostgresOrderRepo
   CLI command ─────┼─► [inbound port] ─► APPLICATION ─► [outbound port] ─┼─ StripePaymentGateway
   test / script ───┘     PlaceOrder        + DOMAIN        OrderRepository └─ InMemoryOrderRepo (tests)
                                                            PaymentGateway

   Dependency rule: every arrow of source-code dependency points INWARD.
   The core imports nothing from Express, Prisma, Spring or any SDK.`, lang: "text" },
        { list: [
          L("**Inbound (driving / primary) port**: a use-case interface the outside calls, e.g. `PlaceOrder`. **Driving adapters** such as REST controllers, CLI commands, message consumers and tests call it.", "**Inbound (driving / primary) port**: interface ของ use case ที่ภายนอกเรียก เช่น `PlaceOrder` โดยมี **driving adapter** เช่น REST controller, คำสั่ง CLI, message consumer และ test เป็นผู้เรียก"),
          L("**Outbound (driven / secondary) port**: an interface the core needs, e.g. `OrderRepository` or `PaymentGateway`. **Driven adapters** implement it with a real database or API.", "**Outbound (driven / secondary) port**: interface ที่แกนกลางต้องใช้ เช่น `OrderRepository`, `PaymentGateway` และ **driven adapter** implement ด้วย database หรือ API จริง"),
          L("The **composition root** (`main`, or the Spring/Nest DI container) is the only place that knows the concrete adapters and wires them in.", "**Composition root** (`main` หรือ DI container ของ Spring/Nest) เป็นที่เดียวที่รู้จัก adapter ตัวจริงและเป็นคนประกอบเข้าด้วยกัน"),
          L("It is **dependency inversion applied to the whole application**. The same idea appears as *Onion* and *Clean Architecture*, which mostly differ in how they name the inner layers.", "นี่คือ **dependency inversion ที่ใช้กับทั้งแอป** แนวคิดเดียวกันปรากฏเป็น *Onion* และ *Clean Architecture* ซึ่งต่างกันหลักๆ แค่การตั้งชื่อชั้นด้านใน"),
        ]},
        { h: L("In code", "ในโค้ด") },
        { code: `// ── core/domain ───────────────────────────────────────────
export class Order {
  constructor(readonly id: string, readonly items: Item[], private status: "NEW" | "PAID" = "NEW") {}
  total() { return this.items.reduce((s, i) => s + i.price * i.qty, 0); }
  markPaid() {
    if (this.status !== "NEW") throw new Error("already paid");   // invariant lives here
    this.status = "PAID";
  }
}

// ── core/ports (owned by the core) ─────────────────────────
export interface OrderRepository { save(o: Order): Promise<void> }          // outbound
export interface PaymentGateway { charge(cents: number): Promise<string> }  // outbound
export interface PlaceOrder { execute(cmd: { items: Item[] }): Promise<string> } // inbound

// ── core/application: the use case, pure orchestration ─────
export class PlaceOrderService implements PlaceOrder {
  constructor(private orders: OrderRepository, private payments: PaymentGateway) {}
  async execute({ items }: { items: Item[] }) {
    const order = new Order(crypto.randomUUID(), items);
    await this.payments.charge(order.total());
    order.markPaid();
    await this.orders.save(order);
    return order.id;
  }
}` },
        { code: `// ── adapters/out: driven adapters implement outbound ports ─
export class PrismaOrderRepository implements OrderRepository {
  constructor(private db: PrismaClient) {}
  async save(o: Order) { await this.db.order.create({ data: toRow(o) }); }   // map domain ↔ DB row
}
export class StripePaymentGateway implements PaymentGateway {
  async charge(cents: number) { return (await stripe.paymentIntents.create({ amount: cents, currency: "thb" })).id; }
}

// ── adapters/in: a driving adapter calls the inbound port ──
export function orderRoutes(placeOrder: PlaceOrder) {
  const r = express.Router();
  r.post("/orders", async (req, res) => res.status(201).json({ id: await placeOrder.execute(req.body) }));
  return r;
}

// ── main.ts: the composition root ──────────────────────────
const placeOrder = new PlaceOrderService(new PrismaOrderRepository(prisma), new StripePaymentGateway());
app.use(orderRoutes(placeOrder));

// ── test: swap the adapters, no database or network needed ─
const svc = new PlaceOrderService(new InMemoryOrderRepo(), { charge: async () => "fake-123" });` },
        { h: L("Typical folder layout", "โครงสร้าง folder ที่พบบ่อย") },
        { code: `src/
  domain/          entities, value objects, domain services   (no framework imports)
  application/     use cases + port interfaces
  adapters/
    in/http/       controllers, request/response DTOs
    in/messaging/  queue consumers
    out/persistence/  Prisma/JPA repositories + mappers
    out/payment/   Stripe client
  main.ts          wiring (composition root)`, lang: "text" },
        { tip: L(
          "In an interview, frame it as a trade-off. Gains: the core is testable without infrastructure, technology can be swapped, and business rules can't leak into controllers. Costs: more interfaces, mapping code (domain ↔ DTO ↔ DB row) and indirection. It is overkill for a small CRUD app and pays off when the domain logic is rich and long-lived.",
          "ตอนสัมภาษณ์ให้ตอบในมุม trade-off: ได้แกนกลางที่ทดสอบได้โดยไม่ต้องมี infrastructure, เปลี่ยนเทคโนโลยีได้ และกฎทางธุรกิจไม่รั่วไปอยู่ใน controller แต่ต้องจ่ายด้วย interface ที่มากขึ้น โค้ดแปลงข้อมูล (domain ↔ DTO ↔ แถวใน DB) และชั้นที่ซ้อนกัน เกินจำเป็นสำหรับแอป CRUD เล็กๆ แต่คุ้มเมื่อ domain logic ซับซ้อนและต้องอยู่ไปอีกนาน",
        )},
        { warn: L(
          "Common mistakes: the domain imports ORM entities or `@Entity` annotations; ports are shaped like the database (`findByColumnX`) instead of the use case; or there is an interface for every class 'just in case'. Ports belong to the core and speak its language.",
          "จุดพลาดที่พบบ่อย: domain import entity ของ ORM หรือ annotation `@Entity`, ออกแบบ port ตามหน้าตา database (`findByColumnX`) แทนที่จะตาม use case หรือสร้าง interface ให้ทุก class 'เผื่อไว้' จำไว้ว่า port เป็นของแกนกลางและต้องใช้ภาษาของแกนกลาง",
        )},
      ],
    },
  ],
  quiz: [
    { type: "mcq", q: L("In hexagonal architecture, who owns the `OrderRepository` interface?", "ใน hexagonal architecture ใครเป็นเจ้าของ interface `OrderRepository`?"),
      options: [L("The database adapter", "adapter ของ database"), L("The application core (it is an outbound port)", "แกนกลางของแอป (เป็น outbound port)"), L("The HTTP controller", "HTTP controller"), L("The ORM library", "library ของ ORM")], answer: 1,
      explain: L("The core declares what it needs, and adapters on the outside implement it, so dependencies point inward.", "แกนกลางประกาศสิ่งที่ตัวเองต้องใช้ แล้ว adapter ข้างนอกเป็นคน implement dependency จึงชี้เข้าด้านใน") },
    { type: "mcq", q: L("A REST controller that calls the `PlaceOrder` use case is a…", "REST controller ที่เรียก use case `PlaceOrder` คือ…"),
      options: [L("Driven (secondary) adapter", "driven (secondary) adapter"), L("Driving (primary) adapter", "driving (primary) adapter"), L("Outbound port", "outbound port"), L("Domain entity", "domain entity")], answer: 1,
      explain: L("Driving adapters initiate interaction with the core through inbound ports. Driven adapters are called by the core through outbound ports.", "driving adapter เป็นฝ่ายเริ่มคุยกับแกนกลางผ่าน inbound port ส่วน driven adapter ถูกแกนกลางเรียกผ่าน outbound port") },
    { type: "mcq", q: L("Which statement violates hexagonal architecture?", "ข้อใดละเมิดหลักของ hexagonal architecture?"),
      options: [L("The use case depends on a `PaymentGateway` interface", "use case พึ่ง interface `PaymentGateway`"), L("`main.ts` wires the Stripe adapter into the service", "`main.ts` ประกอบ Stripe adapter เข้ากับ service"), L("The domain `Order` class imports `PrismaClient`", "class `Order` ใน domain import `PrismaClient`"), L("Tests use an in-memory repository", "test ใช้ repository ใน memory")], answer: 2,
      explain: L("The domain must not depend on infrastructure. Database access belongs in a driven adapter.", "domain ต้องไม่พึ่ง infrastructure การเข้าถึง database ต้องอยู่ใน driven adapter") },
    { type: "mcq", q: L("What is the main benefit of ports and adapters for testing?", "ประโยชน์หลักของ ports & adapters ต่อการทดสอบคืออะไร?"),
      options: [L("No tests are needed", "ไม่ต้องเขียน test"), L("You can test the core by plugging in fake adapters, with no DB or network", "ทดสอบแกนกลางได้โดยเสียบ adapter ปลอม ไม่ต้องมี DB หรือ network"), L("Faster production queries", "query บน production เร็วขึ้น"), L("Fewer interfaces", "interface น้อยลง")], answer: 1,
      explain: L("Swapping adapters gives you fast, deterministic unit tests of the business rules.", "การสลับ adapter ทำให้ได้ unit test ของกฎทางธุรกิจที่เร็วและผลแน่นอน") },
    { type: "fill", q: L("The one place that creates the concrete adapters and wires them in is the composition ____.", "ที่เดียวที่สร้าง adapter ตัวจริงและประกอบเข้าด้วยกันเรียกว่า composition ____"), lang: "text", code: `composition ____`, answer: ["root"],
      explain: L("Usually `main`, or the DI container's configuration.", "มักจะเป็น `main` หรือการตั้งค่าของ DI container") },
    { type: "mcq", q: L("A `switch` on payment type keeps growing every time a provider is added. Which pattern fits best?", "`switch` ตามประเภทการจ่ายเงินยาวขึ้นทุกครั้งที่เพิ่มผู้ให้บริการ pattern ไหนเหมาะที่สุด?"),
      options: ["Singleton", "Strategy", "Facade", "Builder"], answer: 1,
      explain: L("Each provider becomes an interchangeable strategy, so adding one means adding code, not editing it.", "แต่ละผู้ให้บริการกลายเป็น strategy ที่สลับกันได้ การเพิ่มคือเพิ่มโค้ด ไม่ต้องแก้ของเดิม") },
    { type: "mcq", q: L("You must use a third-party SDK whose methods do not match your interface. Use…", "ต้องใช้ SDK ภายนอกที่ method ไม่ตรงกับ interface ของเรา ควรใช้…"),
      options: ["Adapter", "Observer", "Command", "Prototype"], answer: 0,
      explain: L("An adapter translates one interface into another.", "Adapter แปลง interface หนึ่งให้เป็นอีกแบบ") },
    { type: "mcq", q: L("Which SOLID principle says 'depend on abstractions, not concretions'?", "หลัก SOLID ข้อไหนบอกว่า 'พึ่งพา abstraction ไม่ใช่ class จริง'?"),
      options: ["S", "O", "L", "D"], answer: 3,
      explain: L("Dependency inversion. Constructor injection is the usual way to apply it.", "Dependency inversion โดยทั่วไปใช้ผ่าน constructor injection") },
    { type: "mcq", q: L("Adding caching around a repository without changing it is…", "การเพิ่ม cache รอบ repository โดยไม่แก้ตัว repository คือ…"),
      options: ["Decorator", "Factory", "Adapter", "Singleton"], answer: 0,
      explain: L("A decorator implements the same interface and wraps the original object.", "Decorator implement interface เดียวกันแล้วห่อ object เดิมไว้") },
    { type: "mcq", q: L("What is the main criticism of Singleton?", "ข้อวิจารณ์หลักของ Singleton คืออะไร?"),
      options: [L("Too slow", "ช้าเกินไป"), L("It is hidden global state that makes testing hard", "เป็น global state ที่ซ่อนอยู่และทำให้ทดสอบยาก"), L("It needs inheritance", "ต้องใช้ inheritance"), L("It cannot be lazy", "ทำเป็น lazy ไม่ได้")], answer: 1,
      explain: L("Inject a single instance instead of reaching for a global one.", "ให้ inject instance เดียวเข้าไปแทนการเรียกใช้ตัว global") },
    { type: "mcq", q: L("A subclass `Square extends Rectangle` breaks code that sets width and height independently. Which principle is violated?", "`Square extends Rectangle` ทำให้โค้ดที่ตั้ง width และ height แยกกันพัง ละเมิดหลักไหน?"),
      options: ["Single responsibility", "Liskov substitution", "Interface segregation", "Open/closed"], answer: 1,
      explain: L("A subtype must behave like its parent everywhere the parent is used.", "subtype ต้องทำงานเหมือน type แม่ในทุกที่ที่ใช้ type แม่") },
    { type: "mcq", q: L("UI components re-render when a store changes. Which pattern is that?", "component ของ UI render ใหม่เมื่อ store เปลี่ยน นี่คือ pattern ไหน?"),
      options: ["Observer", "Builder", "Facade", "Command"], answer: 0,
      explain: L("Subscribers are notified when the subject's state changes.", "subscriber ได้รับแจ้งเมื่อ state ของ subject เปลี่ยน") },
    { type: "mcq", q: L("How do you make 'save order' and 'publish OrderCreated' consistent?", "จะทำให้ 'บันทึก order' กับ 'publish OrderCreated' สอดคล้องกันได้อย่างไร?"),
      options: [L("Publish first, then save", "publish ก่อนแล้วค่อย save"), L("Outbox: write the event in the same transaction, then relay it", "Outbox: เขียน event ใน transaction เดียวกัน แล้วค่อยส่งต่อ"), L("Retry forever", "retry ไปเรื่อยๆ"), L("Use a singleton", "ใช้ singleton")], answer: 1,
      explain: L("The outbox removes the dual-write problem.", "Outbox แก้ปัญหาการเขียนสองที่ (dual write)") },
  ],
  cheat: [
    { title: L("SOLID", "SOLID"), rows: [
      ["S — Single responsibility", L("One reason to change", "มีเหตุผลเดียวที่ต้องแก้")],
      ["O — Open / closed", L("Extend without modifying", "ขยายได้โดยไม่ต้องแก้ของเดิม")],
      ["L — Liskov substitution", L("Subtypes are drop-in replacements", "subtype ใช้แทน type แม่ได้เลย")],
      ["I — Interface segregation", L("Small, focused interfaces", "interface เล็กและเฉพาะทาง")],
      ["D — Dependency inversion", L("Depend on abstractions; inject concretions", "พึ่ง abstraction แล้ว inject class จริง")],
    ]},
    { title: L("Creational", "Creational"), rows: [
      ["Factory", L("Decide which class to create, in one place", "ตัดสินใจว่าจะสร้าง class ไหนในที่เดียว")],
      ["Abstract factory", L("Families of related objects (e.g. UI themes)", "สร้าง object ที่เกี่ยวข้องกันเป็นชุด (เช่น theme ของ UI)")],
      ["Builder", L("Step-by-step construction; fluent API", "สร้างทีละขั้น, API แบบต่อกัน")],
      ["Singleton", L("One instance; prefer DI scope instead", "instance เดียว (ใช้ scope ของ DI แทนจะดีกว่า)")],
      ["Prototype", L("Clone an existing object", "clone จาก object ที่มีอยู่")],
    ]},
    { title: L("Structural", "Structural"), rows: [
      ["Adapter", L("Convert interface A to B", "แปลง interface A เป็น B")],
      ["Decorator", L("Wrap to add behaviour: cache, log, retry", "ห่อเพื่อเพิ่มความสามารถ: cache, log, retry")],
      ["Facade", L("Simple front for a complex subsystem", "หน้าบ้านง่ายๆ ของระบบที่ซับซ้อน")],
      ["Proxy", L("Stand-in that controls access (lazy, auth, remote)", "ตัวแทนที่ควบคุมการเข้าถึง (lazy, auth, remote)")],
      ["Composite", L("Treat a tree and a leaf the same way", "ปฏิบัติกับ tree และ leaf แบบเดียวกัน")],
    ]},
    { title: L("Behavioural", "Behavioral"), rows: [
      ["Strategy", L("Pluggable algorithm; replaces switch chains", "algorithm ที่สลับได้ (แทน switch ยาวๆ)")],
      ["Observer / pub-sub", L("Notify subscribers of changes", "แจ้งผู้ติดตามเมื่อมีการเปลี่ยนแปลง")],
      ["Command", L("Request as an object: undo, queue, retry", "คำสั่งในรูป object: undo, คิว, retry")],
      ["Chain of responsibility", L("Pass along handlers (middleware)", "ส่งต่อไปตามลำดับ handler (middleware)")],
      ["Template method", L("Fixed skeleton, overridable steps", "โครงตายตัว แต่ override บางขั้นได้")],
      ["State", L("Behaviour changes with internal state", "พฤติกรรมเปลี่ยนตาม state ภายใน")],
    ]},
    { title: L("Backend architecture", "สถาปัตยกรรม backend"), rows: [
      ["Controller → Service → Repository", L("Layered architecture", "สถาปัตยกรรมแบบชั้น")],
      ["DTO / mapper", L("Never return entities directly", "อย่าคืน entity ออกไปตรงๆ")],
      ["Retry + exponential backoff + jitter", L("Transient failures", "ความผิดพลาดชั่วคราว")],
      ["Circuit breaker", L("Stop calling a failing dependency", "หยุดเรียก dependency ที่กำลังพัง")],
      ["Outbox", L("Atomic database write and event", "เขียน database และ event แบบ atomic")],
      ["Idempotency key", L("Safe retries of POST requests", "retry POST ได้อย่างปลอดภัย")],
    ]},
    { title: L("Hexagonal (ports & adapters)", "Hexagonal (ports & adapters)"), rows: [
      ["domain + application = the core", L("Business rules and use cases; no framework imports", "กฎทางธุรกิจและ use case; ไม่ import framework")],
      ["inbound port: interface PlaceOrder", L("Use case the outside world calls", "use case ที่ภายนอกเรียก")],
      ["outbound port: interface OrderRepository", L("What the core needs; owned by the core", "สิ่งที่แกนกลางต้องใช้; แกนกลางเป็นเจ้าของ")],
      ["driving adapter: REST, CLI, consumer, test", L("Calls an inbound port", "เรียก inbound port")],
      ["driven adapter: Prisma/JPA repo, Stripe, SMTP", L("Implements an outbound port", "implement outbound port")],
      ["dependencies point inward", L("Adapters know the core; the core never knows adapters", "adapter รู้จักแกนกลาง แต่แกนกลางไม่รู้จัก adapter")],
      ["composition root (main / DI config)", L("The only place that wires concrete adapters", "ที่เดียวที่ประกอบ adapter ตัวจริง")],
      ["vs layered (controller → service → repo)", L("Layered lets the service depend on the DB; hexagonal inverts that", "แบบชั้นให้ service พึ่ง DB ส่วน hexagonal กลับทิศนั้น")],
      ["≈ Onion ≈ Clean Architecture", L("Same dependency rule, different names for the rings", "กฎ dependency เดียวกัน แค่ชื่อชั้นต่างกัน")],
    ]},
  ],
};
