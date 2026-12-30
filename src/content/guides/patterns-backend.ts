import { L, type Figure, type FigBox, type FigTone, type Lesson } from "../types";

const ARCH = L("Architecture", "สถาปัตยกรรม");

const box = (x: number, y: number, w: number, h: number, t: FigBox["t"], c?: FigTone): FigBox => ({ x, y, w, h, t, c });

const cqrsFig: Figure = {
  w: 760, h: 215,
  boxes: [
    box(10, 85, 80, 42, L("Client", "Client")),
    box(150, 20, 150, 46, L("Command\nplaceOrder", "Command\nplaceOrder"), "bad"),
    box(370, 20, 130, 46, L("write model\n(rules)", "write model\n(กฎ)"), "bad"),
    box(590, 20, 150, 46, L("event\nOrderPlaced", "event\nOrderPlaced"), "warn"),
    box(150, 148, 150, 46, L("Query\ngetCustomerSummary", "Query\ngetCustomerSummary"), "ok"),
    box(370, 148, 130, 46, L("read model\n(ready to show)", "read model\n(พร้อมแสดง)"), "ok"),
    box(590, 148, 150, 46, L("event handler", "event handler"), "warn"),
  ],
  arrows: [
    { p: [[90, 98], [148, 45]] }, { p: [[300, 43], [368, 43]] }, { p: [[500, 43], [588, 43]] }, { p: [[665, 66], [665, 146]], dash: true },
    { p: [[590, 171], [502, 171]] }, { p: [[90, 114], [148, 168]] }, { p: [[300, 171], [368, 171]] },
  ],
  labels: [{ x: 612, y: 107, t: L("a little later", "ช้ากว่าเล็กน้อย") }],
  caption: L("Writes go along the top, reads along the bottom. The event keeps the read model up to date.", "การเขียนวิ่งแถวบน การอ่านวิ่งแถวล่าง event คอยอัปเดต read model ให้ทันสมัย"),
};

const checkoutFig: Figure = {
  w: 760, h: 235,
  boxes: [
    box(10, 95, 130, 46, L("Checkout", "Checkout"), "accent"),
    box(200, 15, 160, 44, L("Strategy: price", "Strategy: ราคา"), "ok"),
    box(200, 176, 160, 44, L("Repository: orders", "Repository: order"), "ok"),
    box(200, 95, 110, 46, L("Decorator:\nlog", "Decorator:\nlog"), "vio"),
    box(350, 95, 130, 46, L("Decorator:\ncircuit breaker", "Decorator:\ncircuit breaker"), "bad"),
    box(520, 95, 100, 46, L("Adapter", "Adapter"), "warn"),
    box(665, 95, 85, 46, "ThaiPay"),
    box(420, 15, 200, 44, L("Factory builds this chain", "Factory สร้างสายนี้"), "vio"),
    box(420, 176, 200, 44, L("Observer: email, stock", "Observer: อีเมล, สต็อก"), "warn"),
  ],
  arrows: [
    { p: [[75, 95], [75, 37], [198, 37]] }, { p: [[60, 141], [60, 198], [198, 198]] }, { p: [[140, 118], [198, 118]] }, { p: [[310, 118], [348, 118]] },
    { p: [[480, 118], [518, 118]] }, { p: [[620, 118], [663, 118]] }, { p: [[500, 59], [500, 90]], dash: true },
    { p: [[100, 141], [100, 159], [520, 159], [520, 174]], dash: true },
  ],
  caption: L("Every arrow leaves Checkout through a small interface, so each box can be changed alone.", "ทุกลูกศรออกจาก Checkout ผ่าน interface เล็กๆ จึงเปลี่ยนแต่ละกล่องได้โดยไม่กระทบกล่องอื่น"),
};

export const moreLessons: Lesson[] = [
  {
    section: ARCH,
    title: L("CQRS: separate writing from reading", "CQRS: แยกการเขียนออกจากการอ่าน"),
    blocks: [
      { p: L(
        "**Problem:** writing and reading want different things. Placing an order must check rules and touch a few rows. The 'my account' page wants totals over many orders, many times a second. One model for both ends up slow to read and messy to write.",
        "**ปัญหา:** การเขียนกับการอ่านต้องการคนละอย่าง การสั่งซื้อต้องตรวจกฎและแตะไม่กี่แถว แต่หน้า 'บัญชีของฉัน' ต้องการยอดรวมจากหลาย order วินาทีละหลายครั้ง ถ้าใช้ model เดียวทำทั้งสองอย่าง จะอ่านช้าและโค้ดเขียนก็รก",
      )},
      { p: L(
        "**Solution:** **CQRS** (Command Query Responsibility Segregation) splits them. A **command** changes data. A **query** only returns data. Each side gets the shape that suits it.",
        "**วิธีแก้:** **CQRS** (Command Query Responsibility Segregation) แยกสองฝั่งออกจากกัน **command** เปลี่ยนข้อมูล ส่วน **query** คืนข้อมูลอย่างเดียว แต่ละฝั่งใช้หน้าตาข้อมูลที่เหมาะกับตัวเอง",
      )},
      { fig: cqrsFig },
      { h: L("The code", "โค้ด") },
      { code: `type OrderPlaced = { eventId: string; orderId: string; customer: string; total: number };
const listeners: ((e: OrderPlaced) => void)[] = [];

// ── write side: protects the rules ────────────────────────
const orders = new Map<string, { customer: string; items: { price: number; qty: number }[] }>();

function placeOrder(cmd: { customer: string; items: { price: number; qty: number }[] }): string {
  if (cmd.items.length === 0) throw new Error("empty order");
  const orderId = \`o\${orders.size + 1}\`;
  orders.set(orderId, cmd);
  const total = cmd.items.reduce((s, i) => s + i.price * i.qty, 0);
  const event = { eventId: \`e-\${orderId}\`, orderId, customer: cmd.customer, total };
  setTimeout(() => listeners.forEach((l) => l(event)), 50);   // delivered a little later
  return orderId;                                             // only the id, not a report
}

// ── read side: already in the shape the screen needs ──────
const summary = new Map<string, { orders: number; spent: number }>();
const seen = new Set<string>();

function onOrderPlaced(e: OrderPlaced) {
  if (seen.has(e.eventId)) return;                            // the same event may arrive twice
  seen.add(e.eventId);
  const row = summary.get(e.customer) ?? { orders: 0, spent: 0 };
  summary.set(e.customer, { orders: row.orders + 1, spent: row.spent + e.total });
}
listeners.push(onOrderPlaced);

const getCustomerSummary = (customer: string) => summary.get(customer) ?? { orders: 0, spent: 0 };` },
      { h: L("Try it: the read side is a little behind", "ลองดู: ฝั่งอ่านช้ากว่าเล็กน้อย") },
      { code: `placeOrder({ customer: "mali", items: [{ price: 100, qty: 2 }] });
placeOrder({ customer: "mali", items: [{ price: 50, qty: 1 }] });
console.log("right away:", getCustomerSummary("mali"));
setTimeout(() => {
  console.log("100 ms later:", getCustomerSummary("mali"));
  onOrderPlaced({ eventId: "e-o1", orderId: "o1", customer: "mali", total: 200 });   // duplicate
  console.log("after a duplicate:", getCustomerSummary("mali"));
}, 100);` },
      { code: `right away:         { orders: 0, spent: 0 }       ← not there yet!
100 ms later:       { orders: 2, spent: 250 }
after a duplicate:  { orders: 2, spent: 250 }     ← counted once, thanks to \`seen\``, lang: "text" },
      { warn: L(
        "The first line is the price of CQRS: **eventual consistency**. Right after ordering, the customer may see old numbers. Common answers: show the result of the command itself ('order o1 received'), or read that one page from the write side.",
        "บรรทัดแรกคือราคาที่ต้องจ่ายของ CQRS: **eventual consistency** หลังสั่งซื้อทันที ลูกค้าอาจเห็นตัวเลขเก่า วิธีแก้ที่ใช้บ่อย: แสดงผลจาก command เอง ('ได้รับ order o1 แล้ว') หรือให้หน้านั้นอ่านจากฝั่งเขียน",
      )},
      { h: L("Three levels: take the smallest that works", "สามระดับ: เลือกระดับเล็กสุดที่พอใช้") },
      { code: `level   what is separate                           stale reads?
1       the code only: command and query classes   no, same tables
2       + a read table or materialized view        until it is refreshed
3       + another database, updated by events      yes, for a short time`, lang: "text" },
      { p: L(
        "CQRS does **not** require two databases, and it is not the same as **event sourcing** (storing every event as the truth). They are often used together, but each works alone. In a real system, send the events with the **outbox** from the resilience lesson, so none are lost.",
        "CQRS **ไม่ได้** บังคับให้มีสอง database และไม่ใช่สิ่งเดียวกับ **event sourcing** (เก็บทุก event เป็นข้อมูลจริง) มักใช้ด้วยกันแต่แยกใช้ได้ ในระบบจริงให้ส่ง event ด้วย **outbox** จากบท resilience เพื่อไม่ให้ event หาย",
      )},
      { list: [
        L("**Use it when** reads are far more frequent or far heavier than writes, or a screen joins many tables or services.", "**ใช้เมื่อ** การอ่านบ่อยหรือหนักกว่าการเขียนมาก หรือหน้าจอต้อง join หลายตารางหรือหลาย service"),
        L("**Skip it when** it's simple CRUD. Try an index, a better query or a cache first.", "**ไม่ต้องใช้เมื่อ** เป็น CRUD ง่ายๆ ให้ลอง index, query ที่ดีขึ้น หรือ cache ก่อน"),
      ]},
      { summary: [
        L("Command = change data. Query = return data. Keep them apart.", "Command = เปลี่ยนข้อมูล Query = คืนข้อมูล แยกออกจากกัน"),
        L("The read model is stored in the shape the screen needs.", "read model เก็บในหน้าตาที่หน้าจอต้องใช้"),
        L("With events, reads can be stale and handlers must ignore duplicates.", "ถ้าใช้ event การอ่านอาจได้ข้อมูลเก่า และ handler ต้องไม่นับซ้ำ"),
        L("Start with level 1; most apps never need level 3.", "เริ่มที่ระดับ 1 app ส่วนใหญ่ไม่ต้องไปถึงระดับ 3"),
      ]},
    ],
  },
  {
    section: ARCH,
    title: L("Backend patterns together in one checkout", "ใช้ pattern ร่วมกันในระบบสั่งซื้อเดียว"),
    blocks: [
      { p: L(
        "Articles often list ten backend patterns. Real systems combine them, one per problem. Here is each one, the problem it solves, and where this track teaches it:",
        "บทความมักรวม 10 pattern ของ backend ไว้ ระบบจริงใช้หลายตัวร่วมกัน ตัวละหนึ่งปัญหา นี่คือแต่ละตัว ปัญหาที่มันแก้ และบทที่สอนใน track นี้:",
      )},
      { list: [
        L("**Repository**: SQL is everywhere → one place for data access (lesson 9).", "**Repository**: SQL กระจายไปทั่ว → รวมการเข้าถึงข้อมูลไว้ที่เดียว (บท 9)"),
        L("**Factory**: `new StripePayment()` in many files → one place chooses (lesson 3).", "**Factory**: `new StripePayment()` อยู่หลายไฟล์ → เลือกที่เดียว (บท 3)"),
        L("**Builder**: a constructor with ten arguments → named steps (lesson 3).", "**Builder**: constructor มีสิบ argument → ใส่ทีละขั้นแบบมีชื่อ (บท 3)"),
        L("**Singleton**: a resource must exist once → build it once and share it (lesson 4).", "**Singleton**: ทรัพยากรที่ต้องมีอันเดียว → สร้างครั้งเดียวแล้วใช้ร่วมกัน (บท 4)"),
        L("**Adapter**: their API looks different from yours → translate at the edge (lesson 5).", "**Adapter**: API ของเขาหน้าตาไม่เหมือนของเรา → แปลงที่ขอบ (บท 5)"),
        L("**Decorator**: add logging or caching without editing the class → wrap it (lesson 5).", "**Decorator**: เพิ่ม log หรือ cache โดยไม่แก้ class เดิม → ห่อมัน (บท 5)"),
        L("**Strategy**: a long `if/else` of rules → one function per rule (lesson 6).", "**Strategy**: `if/else` ยาวๆ ของกฎ → หนึ่งฟังก์ชันต่อหนึ่งกฎ (บท 6)"),
        L("**Observer**: one action triggers many → publish an event (lesson 7).", "**Observer**: หนึ่งการกระทำทำให้เกิดหลายอย่าง → publish event (บท 7)"),
        L("**Circuit breaker**: a dead service drags you down → stop calling it (lesson 10).", "**Circuit breaker**: service ที่ล่มลากเราล่มด้วย → หยุดเรียกมัน (บท 10)"),
        L("**CQRS**: reads and writes need different shapes → split them (lesson 12).", "**CQRS**: การอ่านกับเขียนต้องการหน้าตาต่างกัน → แยกกัน (บท 12)"),
      ]},
      { h: L("One small program", "โปรแกรมเล็กๆ หนึ่งตัว") },
      { fig: checkoutFig },
      { p: L(
        "Part 1: the rules, the storage, and the payment provider with its own strange format.",
        "ส่วนที่ 1: กฎราคา ที่เก็บข้อมูล และผู้ให้บริการจ่ายเงินที่มีรูปแบบของตัวเอง",
      )},
      { code: `type Order = { id: string; member: boolean; total: number; status: "PENDING" | "PAID" | "FAILED" };

// Strategy: one pricing rule each
type Pricing = (total: number) => number;
const regular: Pricing = (t) => t;
const member: Pricing = (t) => t * 0.9;

// Repository: hides where orders are stored
interface OrderRepo { save(o: Order): Promise<void>; find(id: string): Promise<Order | undefined> }
class MemoryOrderRepo implements OrderRepo {
  private rows = new Map<string, Order>();
  async save(o: Order) { this.rows.set(o.id, { ...o }); }
  async find(id: string) { return this.rows.get(id); }
}

// Our own payment interface, in baht
interface Payment { pay(orderId: string, baht: number): Promise<void> }

// Adapter: this provider wants snake_case and satang
const thaiPayApi = {
  down: false,
  async create_charge(p: { ref_id: string; amount_satang: number }) {
    if (this.down) throw new Error("ThaiPay timeout");
    console.log("  ThaiPay got", p);
  },
};
class ThaiPayAdapter implements Payment {
  pay(orderId: string, baht: number) {
    return thaiPayApi.create_charge({ ref_id: orderId, amount_satang: Math.round(baht * 100) });
  }
}` },
      { p: L(
        "Part 2: extra behaviour is wrapped around the adapter. `WithLog`, `WithBreaker` and `ThaiPayAdapter` all look like a `Payment`, so they stack.",
        "ส่วนที่ 2: ห่อความสามารถเพิ่มรอบ adapter ทั้ง `WithLog`, `WithBreaker` และ `ThaiPayAdapter` หน้าตาเป็น `Payment` เหมือนกัน จึงซ้อนกันได้",
      )},
      { code: `// Circuit breaker, written as a Decorator: same interface, extra behaviour
class WithBreaker implements Payment {
  private failures = 0;
  private openUntil = 0;
  constructor(private inner: Payment, private limit = 2, private coolDownMs = 10_000) {}
  async pay(id: string, baht: number) {
    if (Date.now() < this.openUntil) throw new Error("circuit open");
    try {
      await this.inner.pay(id, baht);
      this.failures = 0;
    } catch (err) {
      if (++this.failures >= this.limit) this.openUntil = Date.now() + this.coolDownMs;
      throw err;
    }
  }
}
// Decorator: adds logging
class WithLog implements Payment {
  constructor(private inner: Payment) {}
  async pay(id: string, baht: number) {
    try { await this.inner.pay(id, baht); console.log(\`  log: \${id} ok\`); }
    catch (err) { console.log(\`  log: \${id} failed, \${(err as Error).message}\`); throw err; }
  }
}

// Factory: the only place that knows which class to build
const makePayment: Record<string, () => Payment> = {
  thaipay: () => new WithLog(new WithBreaker(new ThaiPayAdapter())),
};

// Observer: listeners react, checkout doesn't know them
const onPaid: ((o: Order) => void)[] = [];` },
      { p: L(
        "Part 3: `Checkout` reads like the business process. It never mentions ThaiPay, satang, logs or emails.",
        "ส่วนที่ 3: `Checkout` อ่านแล้วเหมือนขั้นตอนธุรกิจ ไม่มีคำว่า ThaiPay, สตางค์, log หรืออีเมลเลย",
      )},
      { code: `class Checkout {
  constructor(private repo: OrderRepo, private payment: Payment) {}
  async place(id: string, isMember: boolean, price: number): Promise<Order> {
    const pricing = isMember ? member : regular;                     // Strategy
    const order: Order = { id, member: isMember, total: pricing(price), status: "PENDING" };
    await this.repo.save(order);                                     // Repository
    try {
      await this.payment.pay(order.id, order.total);                 // Adapter + Decorators
      order.status = "PAID";
    } catch {
      order.status = "FAILED";
    }
    await this.repo.save(order);
    if (order.status === "PAID") onPaid.forEach((tell) => tell(order));   // Observer
    return order;
  }
}

// main: build each object once and share it (Singleton, without the global)
const checkout = new Checkout(new MemoryOrderRepo(), makePayment["thaipay"]());
onPaid.push((o) => console.log(\`  email: receipt for \${o.id}\`));
onPaid.push((o) => console.log(\`  stock: reserve items of \${o.id}\`));

console.log((await checkout.place("A1", true, 1000)).status);
thaiPayApi.down = true;
for (const id of ["A2", "A3", "A4"]) console.log((await checkout.place(id, false, 500)).status);` },
      { code: `  ThaiPay got { ref_id: 'A1', amount_satang: 90000 }    ← 1000 - 10% = 900 baht
  log: A1 ok
  email: receipt for A1
  stock: reserve items of A1
PAID
  log: A2 failed, ThaiPay timeout
FAILED
  log: A3 failed, ThaiPay timeout                        ← 2nd failure: circuit opens
FAILED
  log: A4 failed, circuit open                           ← ThaiPay was not called
FAILED`, lang: "text" },
      { warn: L(
        "Two things to fix before real money. A **timeout** doesn't prove the card wasn't charged, so check with the provider before marking `FAILED`, and send an **idempotency key**. And these listeners run in memory: if the server dies after `PAID`, the email is lost. Use an **outbox**.",
        "สองเรื่องที่ต้องแก้ก่อนใช้กับเงินจริง **timeout** ไม่ได้แปลว่ายังไม่ตัดเงิน ต้องเช็คกับผู้ให้บริการก่อนตั้งเป็น `FAILED` และส่ง **idempotency key** ไปด้วย อีกเรื่องคือ listener ทำงานใน memory ถ้า server ตายหลัง `PAID` อีเมลจะหาย ให้ใช้ **outbox**",
      )},
      { h: L("What is missing, on purpose", "สิ่งที่ตั้งใจไม่ใส่") },
      { p: L(
        "**Builder** and **CQRS** are not used. An order here has four fields, and nothing is slow to read. Adding them would mean more code and no benefit. A pattern is an answer: no problem, no pattern.",
        "ไม่ได้ใช้ **Builder** และ **CQRS** เพราะ order ที่นี่มีแค่สี่ field และไม่มีอะไรอ่านช้า ใส่ไปก็ได้โค้ดเพิ่มโดยไม่ได้ประโยชน์ pattern คือคำตอบ ถ้าไม่มีปัญหาก็ไม่ต้องมี pattern",
      )},
      { h: L("In an interview", "ตอนสัมภาษณ์") },
      { tip: L(
        "Don't start with the definition. Say it in this order: **the problem** ('every new payment provider changed ten files'), **the pattern** ('so I put a factory in front'), **the cost** ('one more file to read'). Mention frameworks too: Spring's `JpaRepository` is a Repository, and Express middleware works much like a Decorator.",
        "อย่าเริ่มด้วยนิยาม ให้เล่าตามลำดับนี้: **ปัญหา** ('เพิ่มผู้ให้บริการจ่ายเงินทีต้องแก้สิบไฟล์') **pattern** ('เลยเอา factory มาคั่น') **สิ่งที่แลก** ('มีไฟล์ให้อ่านเพิ่มหนึ่งไฟล์') และพูดถึง framework ด้วย: `JpaRepository` ของ Spring คือ Repository ส่วน middleware ของ Express ทำงานคล้าย Decorator",
      )},
      { summary: [
        L("Each pattern solves one problem; real systems combine several.", "แต่ละ pattern แก้หนึ่งปัญหา ระบบจริงใช้หลายตัวร่วมกัน"),
        L("Small interfaces (`Payment`, `OrderRepo`) are what let the pieces fit.", "interface เล็กๆ (`Payment`, `OrderRepo`) คือสิ่งที่ทำให้ชิ้นส่วนต่อกันได้"),
        L("Patterns are not a checklist: leave out the ones you don't need.", "pattern ไม่ใช่ checklist ตัวไหนไม่จำเป็นก็ไม่ต้องใส่"),
        L("Explain problem → pattern → cost.", "อธิบาย ปัญหา → pattern → สิ่งที่แลก"),
      ]},
    ],
  },
];
