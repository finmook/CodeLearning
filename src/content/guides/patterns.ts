import { L, type Lesson } from "../types";

const PRINCIPLES = L("Principles", "หลักการ");
const CREATIONAL = L("Creational patterns", "Creational pattern");
const STRUCTURAL = L("Structural patterns", "Structural pattern");
const BEHAVIOURAL = L("Behavioural patterns", "Behavioral pattern");
const ARCH = L("Architecture", "สถาปัตยกรรม");

export const lessons: Lesson[] = [
  {
    section: PRINCIPLES,
    title: L("SOLID with before/after code", "SOLID พร้อมโค้ดก่อน/หลัง"),
    blocks: [
      { p: L(
        "Design patterns and SOLID principles are a shared vocabulary for one goal: code that is **easy to change**. Requirements always change, and badly structured code turns small changes into risky edits across many files. SOLID is five principles collected by Robert C. Martin. This lesson shows each one with code that breaks it, then the fixed version, so you can recognise the smell in real code. Interviewers usually ask: 'which principle does this code break, and how would you fix it?'",
        "design pattern และหลัก SOLID เป็นคำศัพท์ร่วมสำหรับเป้าหมายเดียว: โค้ดที่ **แก้ไขง่าย** requirement เปลี่ยนเสมอ และโค้ดที่โครงสร้างไม่ดีทำให้การแก้เล็กๆ กลายเป็นการแก้ที่เสี่ยงในหลายไฟล์ SOLID คือหลัก 5 ข้อที่ Robert C. Martin รวบรวมไว้ บทนี้แสดงแต่ละข้อด้วยโค้ดที่ละเมิดหลัก แล้วตามด้วยแบบที่แก้แล้ว เพื่อให้จำกลิ่นของปัญหาในโค้ดจริงได้ ผู้สัมภาษณ์มักถามว่า 'โค้ดนี้ละเมิดหลักข้อไหน และจะแก้อย่างไร?'",
      )},
      { h: L("Two words first: interface and abstraction", "สองคำที่ต้องรู้ก่อน: interface และ abstraction") },
      { p: L(
        "An **interface** describes what an object can do (method names and types) without saying how. An **abstraction** is anything that hides details behind a simpler description; interfaces are the most common kind. A **concrete class** is the real implementation. Most patterns in this track come down to 'code against the interface, choose the concrete class somewhere else'.",
        "**interface** อธิบายว่า object ทำอะไรได้ (ชื่อ method และ type) โดยไม่บอกว่าทำอย่างไร **abstraction** คืออะไรก็ตามที่ซ่อนรายละเอียดไว้หลังคำอธิบายที่ง่ายกว่า โดย interface เป็นแบบที่พบบ่อยที่สุด ส่วน **concrete class** คือตัวที่ทำงานจริง pattern ส่วนใหญ่ใน track นี้สรุปได้ว่า 'เขียนโค้ดโดยอิง interface แล้วเลือก concrete class ที่อื่น'",
      )},
      { h: L("S: Single responsibility", "S: Single responsibility") },
      { p: L(
        "A class should have **one reason to change**. 'Reason' means one group of people or one kind of requirement. The class below changes if the database changes, if the report maths changes, and if the email provider changes: three reasons.",
        "class หนึ่งควรมี **เหตุผลเดียวที่ต้องแก้** 'เหตุผล' หมายถึงคนกลุ่มหนึ่งหรือ requirement แบบหนึ่ง class ข้างล่างต้องแก้ถ้า database เปลี่ยน ถ้าสูตรคำนวณรายงานเปลี่ยน และถ้าผู้ให้บริการอีเมลเปลี่ยน รวมเป็นสามเหตุผล",
      )},
      { code: `// ❌ before: one class, three jobs
class ReportService {
  async sendMonthly(month: string) {
    const rows = await db.query("SELECT * FROM sales WHERE month = $1", [month]);  // data access
    const total = rows.reduce((s, r) => s + r.amount, 0);                         // business rule
    await smtp.send("boss@shop.dev", \`Total for \${month}: \${total}\`);             // delivery
  }
}

// ✅ after: each class changes for one reason
class SalesRepository { byMonth(m: string) { return db.query("SELECT * FROM sales WHERE month = $1", [m]); } }
class SalesReport     { total(rows: Sale[]) { return rows.reduce((s, r) => s + r.amount, 0); } }
class Mailer          { send(to: string, body: string) { return smtp.send(to, body); } }

class MonthlyReportJob {          // only coordinates the three
  constructor(private repo: SalesRepository, private report: SalesReport, private mail: Mailer) {}
  async run(m: string) {
    const total = this.report.total(await this.repo.byMonth(m));
    await this.mail.send("boss@shop.dev", \`Total for \${m}: \${total}\`);
  }
}` },
      { h: L("O: Open/closed", "O: Open/closed") },
      { p: L(
        "Code should be **open for extension but closed for modification**: you add new behaviour by adding new code, not by editing code that already works and is tested. The smell is a `switch` or `if` chain on a 'type' that you edit every time a new type arrives.",
        "โค้ดควร **เปิดให้ขยาย แต่ปิดไม่ให้แก้** คือเพิ่มพฤติกรรมใหม่ด้วยการเพิ่มโค้ด ไม่ใช่แก้โค้ดที่ทำงานได้และทดสอบแล้ว กลิ่นของปัญหาคือ `switch` หรือ `if` ต่อกันยาวตาม 'ชนิด' ที่ต้องแก้ทุกครั้งที่มีชนิดใหม่",
      )},
      { code: `// ❌ before: adding "promptpay" means editing this function
function fee(method: string, amount: number) {
  if (method === "card") return amount * 0.03;
  if (method === "bank") return 10;
  throw new Error("unknown");
}

// ✅ after: adding "promptpay" means adding one object; fee() never changes
interface PaymentMethod { fee(amount: number): number }
const methods: Record<string, PaymentMethod> = {
  card:      { fee: (a) => a * 0.03 },
  bank:      { fee: () => 10 },
  promptpay: { fee: () => 0 },          // new: added, nothing edited
};
const fee2 = (m: string, a: number) => methods[m].fee(a);` },
      { h: L("L: Liskov substitution", "L: Liskov substitution") },
      { p: L(
        "Anywhere code uses a parent type, a subtype must work **without surprises**. If code written for `Bird` breaks when you pass a `Penguin`, the hierarchy is wrong, even though 'a penguin is a bird' sounds right in English. Signs of trouble: a subclass that throws 'not supported', or one that ignores what the parent promised.",
        "ทุกที่ที่โค้ดใช้ type แม่ subtype ต้องใช้แทนได้ **โดยไม่มีอะไรผิดคาด** ถ้าโค้ดที่เขียนไว้สำหรับ `Bird` พังเมื่อส่ง `Penguin` เข้าไป ลำดับชั้นนั้นผิด แม้ 'เพนกวินเป็นนก' จะฟังดูถูกในภาษาพูด สัญญาณของปัญหา: subclass ที่ throw 'ไม่รองรับ' หรือ subclass ที่ไม่ทำตามที่ class แม่สัญญาไว้",
      )},
      { code: `// ❌ before
class Bird { fly() { /* ... */ } }
class Penguin extends Bird { fly() { throw new Error("penguins can't fly"); } }
function migrate(birds: Bird[]) { birds.forEach((b) => b.fly()); }   // crashes on a Penguin

// ✅ after: only promise what every subtype can do
interface Bird { eat(): void }
interface FlyingBird extends Bird { fly(): void }
class Sparrow implements FlyingBird { eat() {} fly() {} }
class Penguin implements Bird { eat() {} swim() {} }
function migrate2(birds: FlyingBird[]) { birds.forEach((b) => b.fly()); }  // Penguin can't be passed` },
      { p: L(
        "The textbook example is `Square extends Rectangle`: setting a square's width also changes its height, so code that sets width and height separately on a `Rectangle` gets a wrong area when handed a `Square`.",
        "ตัวอย่างในตำราคือ `Square extends Rectangle` การตั้งความกว้างของสี่เหลี่ยมจัตุรัสจะเปลี่ยนความสูงด้วย โค้ดที่ตั้งความกว้างและความสูงแยกกันบน `Rectangle` จึงได้พื้นที่ผิดเมื่อได้ `Square` มา",
      )},
      { h: L("I: Interface segregation", "I: Interface segregation") },
      { p: L(
        "Many small, focused interfaces are better than one large one. Code should not be forced to depend on methods it doesn't use.",
        "interface เล็กๆ ที่เฉพาะเจาะจงหลายตัวดีกว่า interface ใหญ่ตัวเดียว โค้ดไม่ควรถูกบังคับให้พึ่งพา method ที่ตัวเองไม่ได้ใช้",
      )},
      { code: `// ❌ before: a basic printer must fake scan() and fax()
interface Machine { print(d: Doc): void; scan(): Doc; fax(d: Doc): void }
class BasicPrinter implements Machine {
  print(d: Doc) { /* ok */ }
  scan(): Doc { throw new Error("no scanner"); }
  fax() { throw new Error("no fax"); }
}

// ✅ after
interface Printer { print(d: Doc): void }
interface Scanner { scan(): Doc }
class BasicPrinter2 implements Printer { print(d: Doc) {} }
class OfficeMachine implements Printer, Scanner { print(d: Doc) {} scan(): Doc { return new Doc(); } }` },
      { h: L("D: Dependency inversion", "D: Dependency inversion") },
      { p: L(
        "High-level business logic should depend on **abstractions**, not on concrete details like a specific database. The caller decides which implementation to pass in. This principle has the biggest practical payoff: it is what makes code testable, and it is the foundation of dependency injection and hexagonal architecture.",
        "business logic ระดับสูงควรพึ่งพา **abstraction** ไม่ใช่รายละเอียดที่เป็นตัวจริงอย่าง database ตัวใดตัวหนึ่ง ให้ผู้เรียกเป็นคนตัดสินว่าจะส่ง implementation ไหนเข้ามา หลักข้อนี้ให้ประโยชน์ในทางปฏิบัติมากที่สุด เพราะทำให้โค้ดทดสอบได้ และเป็นรากฐานของ dependency injection และ hexagonal architecture",
      )},
      { code: `// ❌ before: OrderService creates its own Postgres repo → tests need a real database
class OrderService {
  private repo = new PostgresOrderRepo();
  place(o: Order) { return this.repo.save(o); }
}

// ✅ after: depends on an interface; the caller chooses
interface OrderRepo { save(o: Order): Promise<void> }
class OrderService2 {
  constructor(private repo: OrderRepo) {}
  place(o: Order) { return this.repo.save(o); }
}
new OrderService2(new PostgresOrderRepo());    // production
new OrderService2(new InMemoryOrderRepo());    // tests: no database needed` },
      { warn: L(
        "SOLID is a guide, not a law. Splitting a 20-line script into ten classes 'for SRP' makes it harder to read. Apply a principle when you feel the pain it solves: frequent edits in one place, tests that need a database, a growing switch.",
        "SOLID เป็นแนวทาง ไม่ใช่กฎหมาย การแยก script 20 บรรทัดเป็นสิบ class 'เพื่อ SRP' ทำให้อ่านยากขึ้น ให้ใช้หลักการเมื่อรู้สึกถึงความเจ็บปวดที่มันแก้ได้ เช่น ต้องแก้ที่เดิมบ่อยๆ, test ต้องใช้ database, switch ยาวขึ้นเรื่อยๆ",
      )},
      { tip: L(
        "Patterns are vocabulary, not goals. In an interview, first describe the **problem** ('every new payment method means editing this switch'), then the fix, then the **trade-off** (more classes and indirection). Name the pattern last.",
        "pattern คือคำศัพท์ ไม่ใช่เป้าหมาย ตอนสัมภาษณ์ให้อธิบาย **ปัญหา** ก่อน ('ทุกครั้งที่มีวิธีจ่ายเงินใหม่ต้องแก้ switch นี้') แล้วจึงบอกวิธีแก้ แล้วบอก **ข้อแลกเปลี่ยน** (class และชั้นที่มากขึ้น) แล้วค่อยเอ่ยชื่อ pattern ทีหลังสุด",
      )},
      { summary: [
        L("S: one reason to change. O: extend by adding code, not editing it.", "S: มีเหตุผลเดียวที่ต้องแก้ · O: ขยายด้วยการเพิ่มโค้ด ไม่ใช่แก้โค้ด"),
        L("L: subtypes must be drop-in replacements; 'throws not supported' is a smell.", "L: subtype ต้องใช้แทนได้ทันที และ 'throw ไม่รองรับ' คือกลิ่นของปัญหา"),
        L("I: small interfaces. D: depend on interfaces and inject implementations.", "I: interface ขนาดเล็ก · D: พึ่งพา interface และ inject implementation เข้ามา"),
        L("Apply principles when you feel the pain; explain problem and trade-off before naming a pattern.", "ใช้หลักการเมื่อรู้สึกถึงปัญหา และอธิบายปัญหากับข้อแลกเปลี่ยนก่อนเอ่ยชื่อ pattern"),
      ]},
    ],
  },
  {
    section: PRINCIPLES,
    title: L("Dependency injection and composition over inheritance", "Dependency injection และ composition แทน inheritance"),
    blocks: [
      { p: L(
        "Two ideas sit underneath almost every pattern in this track. **Dependency injection** (DI) means an object receives the things it needs instead of creating them. **Composition over inheritance** means building behaviour by combining small objects rather than by long `extends` chains. This lesson explains both slowly, because the later patterns are mostly variations of them.",
        "มีสองแนวคิดที่อยู่ใต้ pattern เกือบทุกตัวใน track นี้ **Dependency injection** (DI) คือการที่ object ได้รับสิ่งที่ต้องใช้มาจากข้างนอก แทนที่จะสร้างเอง **Composition over inheritance** คือการสร้างพฤติกรรมด้วยการรวม object เล็กๆ เข้าด้วยกัน แทนการ `extends` ต่อกันยาวๆ บทนี้อธิบายทั้งสองอย่างช้าๆ เพราะ pattern ในบทหลังๆ ส่วนใหญ่คือรูปแบบย่อยของสองแนวคิดนี้",
      )},
      { h: L("Dependency injection, step by step", "Dependency injection ทีละขั้น") },
      { p: L(
        "A **dependency** is an object your class needs, such as a `Clock` or an `EmailSender`. Compare two versions of a class that sends a reminder if an invoice is overdue.",
        "**dependency** คือ object ที่ class ของเราต้องใช้ เช่น `Clock` หรือ `EmailSender` ลองเปรียบเทียบ class สองแบบที่ส่งการแจ้งเตือนเมื่อใบแจ้งหนี้เกินกำหนด",
      )},
      { code: `// ❌ before: creates its own dependencies
class ReminderService {
  async check(inv: Invoice) {
    if (inv.dueDate < new Date()) {                 // hidden dependency: the real clock
      await new SmtpEmailSender().send(inv.email, "Please pay");   // hidden: real SMTP
    }
  }
}
// To test "overdue" you must wait for the real date, and every test sends a real email.

// ✅ after: dependencies are passed in (constructor injection)
interface Clock { now(): Date }
interface EmailSender { send(to: string, body: string): Promise<void> }

class ReminderService2 {
  constructor(private clock: Clock, private email: EmailSender) {}
  async check(inv: Invoice) {
    if (inv.dueDate < this.clock.now()) await this.email.send(inv.email, "Please pay");
  }
}

// test
const sent: string[] = [];
const svc = new ReminderService2(
  { now: () => new Date("2030-01-01") },                  // fixed time
  { send: async (to) => { sent.push(to); } },             // fake sender records calls
);
await svc.check({ dueDate: new Date("2029-12-01"), email: "a@b.c" });
// sent is now ["a@b.c"]` },
      { p: L(
        "Notice what changed: the class no longer decides **which** clock or sender to use. Somebody else does. That 'somebody' is the **composition root**: `main.ts`, or a DI container like Spring, NestJS or Angular, which creates the real objects once and passes them in. DI is just the Dependency Inversion principle put into practice.",
        "สังเกตว่าอะไรเปลี่ยน: class ไม่ได้ตัดสินแล้วว่าจะใช้นาฬิกาหรือตัวส่งอีเมล **ตัวไหน** แต่ให้คนอื่นตัดสิน 'คนอื่น' นั้นคือ **composition root** เช่น `main.ts` หรือ DI container อย่าง Spring, NestJS หรือ Angular ซึ่งสร้าง object ตัวจริงครั้งเดียวแล้วส่งเข้าไป DI ก็คือหลัก Dependency Inversion ที่นำมาใช้จริงนั่นเอง",
      )},
      { list: [
        L("**Constructor injection** (shown above) is the default choice: dependencies are required and visible in one place.", "**Constructor injection** (แบบข้างบน) เป็นตัวเลือกหลัก dependency เป็นสิ่งที่ต้องมีและเห็นได้ในที่เดียว"),
        L("**Setter/field injection** sets dependencies after creation. It allows half-built objects, so prefer constructors.", "**Setter/field injection** ตั้งค่า dependency หลังสร้าง object ทำให้มี object ที่ยังสร้างไม่ครบได้ จึงควรใช้ constructor มากกว่า"),
        L("A **DI container** builds the object graph for you from declarations, such as Spring's `@Service` or Angular's `inject()`. It's convenient, but it is still the same idea.", "**DI container** สร้างกราฟของ object ให้จากการประกาศ เช่น `@Service` ของ Spring หรือ `inject()` ของ Angular สะดวก แต่ก็ยังเป็นแนวคิดเดียวกัน"),
      ]},
      { h: L("Composition over inheritance", "Composition แทน inheritance") },
      { p: L(
        "**Inheritance** (`class B extends A`) means 'B is a kind of A' and B gets all of A's code. It looks like easy reuse, but subclasses become tightly tied to the parent's internals, and mixing features multiplies classes. **Composition** means 'B **has** an A' and delegates to it.",
        "**Inheritance** (`class B extends A`) หมายถึง 'B เป็น A ชนิดหนึ่ง' และ B ได้โค้ดทั้งหมดของ A ดูเหมือนใช้ซ้ำได้ง่าย แต่ subclass จะผูกแน่นกับรายละเอียดภายในของ class แม่ และการผสม feature ทำให้จำนวน class ทวีคูณ **Composition** หมายถึง 'B **มี** A' แล้วส่งงานต่อให้มัน",
      )},
      { code: `// ❌ inheritance: every combination needs a new class
class Notifier {}
class EmailNotifier extends Notifier {}
class SmsNotifier extends Notifier {}
class EmailAndSmsNotifier extends Notifier {}          // and LoggedEmailNotifier, RetryingSms…

// ✅ composition: combine small parts at runtime
interface Channel { send(msg: string): Promise<void> }
class MultiNotifier {
  constructor(private channels: Channel[]) {}
  async notify(msg: string) {
    await Promise.all(this.channels.map((c) => c.send(msg)));
  }
}
new MultiNotifier([new EmailChannel(), new SmsChannel()]);   // any combination, no new class` },
      { warn: L(
        "Inheritance is still right for a genuine, stable 'is-a' relationship with shared behaviour, such as framework base classes. The warning sign is a hierarchy three or more levels deep, or subclasses that override methods just to switch behaviour off.",
        "inheritance ยังเหมาะกับความสัมพันธ์ 'เป็น' ที่จริงและคงที่และมีพฤติกรรมร่วมกัน เช่น base class ของ framework สัญญาณเตือนคือลำดับชั้นที่ลึกตั้งแต่สามชั้นขึ้นไป หรือ subclass ที่ override method เพียงเพื่อปิดพฤติกรรม",
      )},
      { summary: [
        L("DI: receive dependencies (usually via the constructor) instead of creating them.", "DI: รับ dependency (มักผ่าน constructor) แทนการสร้างเอง"),
        L("The composition root (main or a DI container) creates real objects; tests pass fakes.", "composition root (main หรือ DI container) สร้าง object ตัวจริง ส่วน test ส่งของปลอม"),
        L("Composition ('has-a') combines small parts at runtime; inheritance ('is-a') ties classes together.", "Composition ('มี') รวมชิ้นเล็กๆ ตอน runtime ส่วน inheritance ('เป็น') ผูก class เข้าด้วยกัน"),
      ]},
    ],
  },
  {
    section: CREATIONAL,
    title: L("Factory and Builder", "Factory และ Builder"),
    blocks: [
      { p: L(
        "**Creational** patterns are about how objects get created. Writing `new SomeClass(...)` everywhere ties the calling code to that specific class, and spreads complicated setup around the codebase. Factory and Builder each put creation in one place, for different reasons.",
        "pattern แบบ **creational** เกี่ยวกับวิธีสร้าง object การเขียน `new SomeClass(...)` ทุกที่ทำให้โค้ดที่เรียกผูกติดกับ class นั้น และกระจายการตั้งค่าที่ซับซ้อนไปทั่ว codebase Factory และ Builder ต่างก็รวมการสร้างไว้ที่เดียว แต่ด้วยเหตุผลต่างกัน",
      )},
      { h: L("Factory: hide which class gets created", "Factory: ซ่อนว่าจะสร้าง class ไหน") },
      { p: L(
        "**Problem:** callers need 'a notifier', but which class depends on configuration or input. If every caller writes its own `if (kind === \"email\") new EmailNotifier()`, adding SMS means hunting down every copy.",
        "**ปัญหา:** ผู้เรียกต้องการ 'ตัวส่งแจ้งเตือน' แต่ class ไหนขึ้นกับ config หรือ input ถ้าผู้เรียกทุกคนเขียน `if (kind === \"email\") new EmailNotifier()` เอง การเพิ่ม SMS จะต้องตามหาแก้ทุกจุดที่ copy ไว้",
      )},
      { code: `// ❌ before: the same decision copied in many files
// signup.ts
const n = user.pref === "sms" ? new SmsNotifier(twilioKey) : new EmailNotifier(smtpUrl);
// reset-password.ts
const n2 = user.pref === "sms" ? new SmsNotifier(twilioKey) : new EmailNotifier(smtpUrl);

// ✅ after: one factory decides; callers only know the interface
interface Notifier { send(to: string, msg: string): Promise<void> }

function createNotifier(kind: "email" | "sms" | "line"): Notifier {
  switch (kind) {
    case "email": return new EmailNotifier(process.env.SMTP_URL!);
    case "sms":   return new SmsNotifier(process.env.TWILIO_KEY!);
    case "line":  return new LineNotifier(process.env.LINE_TOKEN!);   // added in ONE place
  }
}

const n3 = createNotifier(user.pref);
await n3.send(user.contact, "Welcome!");` },
      { p: L(
        "The switch didn't disappear; it moved to **one** place. That's the point. Callers depend on `Notifier`, and the knowledge of constructor arguments and environment variables lives only in the factory. Related variants: a **factory method** is a method subclasses override to choose the class; an **abstract factory** creates a whole family of related objects, such as all the widgets of a light or dark theme.",
        "switch ไม่ได้หายไป แต่ย้ายไปอยู่ที่ **เดียว** นั่นคือประเด็น ผู้เรียกพึ่งพา `Notifier` และความรู้เรื่อง argument ของ constructor กับ environment variable อยู่แค่ใน factory รูปแบบที่เกี่ยวข้อง: **factory method** คือ method ที่ subclass override เพื่อเลือก class ส่วน **abstract factory** สร้าง object ที่เกี่ยวข้องกันทั้งชุด เช่น widget ทั้งหมดของ theme สว่างหรือมืด",
      )},
      { warn: L(
        "When NOT to use it: if there is only one implementation and no sign of a second, `new EmailNotifier()` is clearer. A factory for a single class is just an extra layer to read through.",
        "เมื่อไรไม่ควรใช้: ถ้ามี implementation ตัวเดียวและไม่มีวี่แววว่าจะมีตัวที่สอง `new EmailNotifier()` ชัดเจนกว่า factory สำหรับ class เดียวเป็นแค่ชั้นเพิ่มที่ต้องอ่านผ่าน",
      )},
      { h: L("Builder: assemble a complex object step by step", "Builder: ประกอบ object ที่ซับซ้อนทีละขั้น") },
      { p: L(
        "**Problem:** an object has many optional settings, so the constructor becomes a long list of positional arguments that nobody can read, and it's easy to swap two of them by accident.",
        "**ปัญหา:** object มีค่าตั้งค่าที่ไม่บังคับจำนวนมาก constructor จึงกลายเป็นรายการ argument ยาวๆ ตามตำแหน่งที่ไม่มีใครอ่านออก และสลับกันโดยไม่ตั้งใจได้ง่าย",
      )},
      { code: `// ❌ before: what is null? what is 5000? what is true?
const req = new HttpRequest("https://api.x.dev", "POST", null, headers, null, 5000, true);

// ✅ after: a builder with one named method per setting
class RequestBuilder {
  private method = "GET";
  private headers: Record<string, string> = {};
  private body?: string;
  private timeoutMs = 10_000;

  constructor(private url: string) {}

  post()                          { this.method = "POST"; return this; }   // return this → chainable
  header(k: string, v: string)    { this.headers[k] = v; return this; }
  json(data: unknown)             { this.body = JSON.stringify(data); return this.header("Content-Type", "application/json"); }
  timeout(ms: number)             { this.timeoutMs = ms; return this; }

  build(): HttpRequest {
    if (this.method === "GET" && this.body) throw new Error("GET can't have a body");  // validate the combination
    return new HttpRequest(this.url, this.method, this.body, this.headers, this.timeoutMs);
  }
}

const req2 = new RequestBuilder("https://api.x.dev")
  .post()
  .header("Authorization", token)
  .json({ name: "Ada" })
  .timeout(5000)
  .build();` },
      { p: L(
        "Each setter returns `this`, the builder itself, which is what lets you chain calls with dots. `build()` is the one place to check that the combination makes sense before the real object exists. You'll meet builders in HTTP clients, SQL query builders, test-data helpers and Java's Lombok `@Builder`.",
        "setter แต่ละตัวคืน `this` ซึ่งคือตัว builder เอง นี่คือสิ่งที่ทำให้ต่อการเรียกด้วยจุดได้ ส่วน `build()` เป็นที่เดียวที่ตรวจว่าการผสมค่าสมเหตุสมผลก่อนที่ object จริงจะเกิดขึ้น จะเจอ builder ใน HTTP client, SQL query builder, helper สร้างข้อมูลทดสอบ และ `@Builder` ของ Lombok ใน Java",
      )},
      { tip: L(
        "In TypeScript, an options object often does the job of a builder with less code: `new HttpRequest({ url, method: \"POST\", timeoutMs: 5000 })`. Reach for a full builder when construction has steps, validation, or many combinations.",
        "ใน TypeScript object ของตัวเลือกมักทำหน้าที่แทน builder ได้ด้วยโค้ดที่น้อยกว่า เช่น `new HttpRequest({ url, method: \"POST\", timeoutMs: 5000 })` ให้ใช้ builder เต็มรูปแบบเมื่อการสร้างมีหลายขั้นตอน มีการ validate หรือมีการผสมหลายแบบ",
      )},
      { summary: [
        L("Factory: one place decides which class to create; callers use the interface.", "Factory: ที่เดียวตัดสินว่าจะสร้าง class ไหน และผู้เรียกใช้แค่ interface"),
        L("Don't add a factory for a single implementation.", "อย่าสร้าง factory สำหรับ implementation ตัวเดียว"),
        L("Builder: named, chainable steps (`return this`) and a validating `build()`.", "Builder: ขั้นตอนที่มีชื่อและต่อกันได้ (`return this`) พร้อม `build()` ที่ตรวจความถูกต้อง"),
        L("In TS an options object is often enough.", "ใน TS object ของตัวเลือกมักเพียงพอ"),
      ]},
    ],
  },
  {
    section: CREATIONAL,
    title: L("Singleton and its problems", "Singleton และปัญหาของมัน"),
    blocks: [
      { p: L(
        "**Singleton** guarantees that a class has exactly one instance and gives global access to it. It is the most famous pattern and also the most criticised. This lesson shows the textbook version, why it causes trouble, and the alternative most teams use instead.",
        "**Singleton** รับประกันว่า class มี instance เดียวพอดี และให้เข้าถึงมันได้จากทุกที่ เป็น pattern ที่ดังที่สุด และถูกวิจารณ์มากที่สุดด้วย บทนี้แสดงแบบในตำรา ทำไมมันจึงสร้างปัญหา และทางเลือกที่ทีมส่วนใหญ่ใช้แทน",
      )},
      { h: L("The problem it solves", "ปัญหาที่มันแก้") },
      { p: L(
        "Some things should exist once per process: a database connection pool (opening a pool per request would exhaust the database), a cache, or the loaded configuration.",
        "บางอย่างควรมีแค่ตัวเดียวต่อ process เช่น connection pool ของ database (ถ้าเปิด pool ทุก request database จะรับไม่ไหว), cache หรือ config ที่โหลดมาแล้ว",
      )},
      { h: L("The textbook version", "แบบในตำรา") },
      { code: `class Config {
  private static instance: Config | null = null;
  private constructor(readonly dbUrl: string) {}          // private: no one else can call new

  static getInstance(): Config {
    if (!Config.instance) Config.instance = new Config(process.env.DB_URL!);   // created lazily
    return Config.instance;
  }
}

Config.getInstance() === Config.getInstance();   // true: always the same object` },
      { p: L(
        "In JavaScript and TypeScript you rarely need this. A module is evaluated once and cached, so an exported instance is already a singleton. In Java, the simplest thread-safe form is an `enum` with one value, or a Spring bean (beans are singletons by default).",
        "ใน JavaScript และ TypeScript แทบไม่ต้องเขียนแบบนี้ เพราะ module ถูกรันครั้งเดียวแล้ว cache ไว้ instance ที่ export ออกมาจึงเป็น singleton อยู่แล้ว ใน Java รูปแบบที่ง่ายและปลอดภัยต่อ thread ที่สุดคือ `enum` ที่มีค่าเดียว หรือ bean ของ Spring (bean เป็น singleton โดยค่าเริ่มต้น)",
      )},
      { code: `// db.ts: evaluated once; every importer gets the same object
export const db = new PrismaClient();` },
      { h: L("Why it causes trouble", "ทำไมมันจึงสร้างปัญหา") },
      { list: [
        L("**Hidden dependencies.** A function that calls `Config.getInstance()` inside doesn't show in its signature that it needs config. You only find out by reading every line.", "**dependency ที่ซ่อนอยู่** function ที่เรียก `Config.getInstance()` ข้างในไม่ได้แสดงใน signature ว่าต้องใช้ config จะรู้ได้ก็ต่อเมื่ออ่านทุกบรรทัด"),
        L("**Hard to test.** Tests can't easily swap the instance for a fake, and state left by one test leaks into the next.", "**ทดสอบยาก** test สลับ instance เป็นของปลอมได้ยาก และ state ที่ test หนึ่งทิ้งไว้รั่วไปที่ test ถัดไป"),
        L("**Global mutable state.** Any code can change it, so a bug can come from anywhere.", "**global state ที่แก้ได้** โค้ดไหนก็เปลี่ยนมันได้ บั๊กจึงมาจากที่ไหนก็ได้"),
        L("**Concurrency.** A lazy `getInstance()` in a multi-threaded language like Java can create two instances if two threads call it at the same moment, unless it's synchronised.", "**การทำงานพร้อมกัน** `getInstance()` แบบ lazy ในภาษาที่มีหลาย thread อย่าง Java อาจสร้างสอง instance ถ้าสอง thread เรียกพร้อมกัน เว้นแต่จะ synchronize"),
      ]},
      { h: L("The alternative: one instance, injected", "ทางเลือก: instance เดียว แต่ inject เข้าไป") },
      { p: L(
        "Keep the 'only one' part and drop the 'global access' part. Create the instance once at startup and pass it to whoever needs it. You still have one pool, but dependencies are visible and tests can pass a fake.",
        "เก็บส่วน 'มีแค่ตัวเดียว' ไว้ แล้วทิ้งส่วน 'เข้าถึงได้จากทุกที่' สร้าง instance ครั้งเดียวตอนเริ่มโปรแกรม แล้วส่งให้ผู้ที่ต้องใช้ ยังมี pool เดียวเหมือนเดิม แต่ dependency มองเห็นได้และ test ส่งของปลอมเข้าไปได้",
      )},
      { code: `// ❌ before
class UserService {
  find(id: string) { return Database.getInstance().query("…", [id]); }   // hidden global
}

// ✅ after
class UserService2 {
  constructor(private db: Database) {}                                  // visible dependency
  find(id: string) { return this.db.query("…", [id]); }
}

// main.ts: create once, share everywhere
const db = new Database(process.env.DB_URL!);
const users = new UserService2(db);
const orders = new OrderService(db);` },
      { warn: L(
        "When NOT to use a classic Singleton: almost always in application code. If you think you need one, ask whether 'one instance created in main and injected' works. It nearly always does.",
        "เมื่อไรไม่ควรใช้ Singleton แบบดั้งเดิม: แทบทุกครั้งในโค้ดของ application ถ้าคิดว่าต้องใช้ ให้ถามตัวเองว่า 'instance เดียวที่สร้างใน main แล้ว inject เข้าไป' ใช้ได้ไหม เกือบทุกครั้งใช้ได้",
      )},
      { summary: [
        L("Singleton = exactly one instance + global access.", "Singleton = instance เดียวพอดี + เข้าถึงได้จากทุกที่"),
        L("Problems: hidden dependencies, hard tests, global mutable state, thread-safety.", "ปัญหา: dependency ที่ซ่อนอยู่, ทดสอบยาก, global state ที่แก้ได้, ความปลอดภัยต่อ thread"),
        L("Prefer one instance created at startup and injected (DI container scopes do this).", "ให้ใช้ instance เดียวที่สร้างตอนเริ่มโปรแกรมแล้ว inject เข้าไป (scope ของ DI container ทำแบบนี้)"),
      ]},
    ],
  },
  {
    section: STRUCTURAL,
    title: L("Adapter, Decorator, Facade and Proxy", "Adapter, Decorator, Facade และ Proxy"),
    blocks: [
      { p: L(
        "**Structural** patterns are about how objects fit together. All four here **wrap** something, but for different reasons: to change its interface (Adapter), to add behaviour (Decorator), to simplify a whole subsystem (Facade), or to control access to it (Proxy). Telling them apart is a common interview question, so this lesson ends with a comparison.",
        "pattern แบบ **structural** เกี่ยวกับการประกอบ object เข้าด้วยกัน ทั้งสี่ตัวในบทนี้ **ห่อ** บางอย่างไว้ แต่ด้วยเหตุผลต่างกัน: เพื่อเปลี่ยน interface (Adapter), เพื่อเพิ่มพฤติกรรม (Decorator), เพื่อทำให้ระบบย่อยทั้งระบบใช้ง่ายขึ้น (Facade) หรือเพื่อควบคุมการเข้าถึง (Proxy) การแยกความต่างเป็นคำถามสัมภาษณ์ที่พบบ่อย บทนี้จึงปิดท้ายด้วยการเปรียบเทียบ",
      )},
      { h: L("Adapter: make one interface look like another", "Adapter: ทำให้ interface หนึ่งดูเหมือนอีกแบบ") },
      { p: L(
        "**Problem:** your code expects a `PaymentGateway` interface, but the Stripe SDK has a completely different shape. If you call Stripe directly everywhere, Stripe types spread through your codebase, and switching to Omise or 2C2P means editing all of it. **Solution:** an adapter class implements **your** interface and translates each call into the third-party API, like a travel plug adapter.",
        "**ปัญหา:** โค้ดของเราต้องการ interface `PaymentGateway` แต่ SDK ของ Stripe มีหน้าตาต่างไปโดยสิ้นเชิง ถ้าเรียก Stripe ตรงๆ ทุกที่ type ของ Stripe จะกระจายไปทั่วโค้ด และการเปลี่ยนไปใช้ Omise หรือ 2C2P หมายถึงต้องแก้ทั้งหมด **วิธีแก้:** class adapter ที่ implement interface **ของเรา** และแปลงแต่ละการเรียกไปเป็น API ของ third-party เหมือนหัวแปลงปลั๊กไฟตอนเดินทาง",
      )},
      { code: `// ❌ before: Stripe details inside business code
async function checkout(cart: Cart) {
  const intent = await stripe.paymentIntents.create({ amount: cart.totalSatang, currency: "thb" });
  return intent.id;
}

// ✅ after: business code only knows PaymentGateway
interface PaymentGateway { charge(satang: number): Promise<string> }

class StripeAdapter implements PaymentGateway {
  constructor(private stripe: Stripe) {}
  async charge(satang: number) {
    const r = await this.stripe.paymentIntents.create({ amount: satang, currency: "thb" });
    return r.id;                                     // translate Stripe's result into ours
  }
}
class OmiseAdapter implements PaymentGateway {
  async charge(satang: number) { return (await omise.charges.create({ amount: satang, currency: "thb" })).id; }
}

async function checkout2(cart: Cart, pay: PaymentGateway) { return pay.charge(cart.totalSatang); }` },
      { h: L("Decorator: wrap an object to add behaviour", "Decorator: ห่อ object เพื่อเพิ่มพฤติกรรม") },
      { p: L(
        "**Problem:** you want caching, logging or retries around a repository, without editing it and without a class explosion like `CachedLoggingSqlUserRepo`. **Solution:** a decorator implements the **same** interface as the object it wraps, adds its behaviour, and delegates the real work to the inner object. Because the interface is the same, decorators stack in any order and callers can't tell the difference.",
        "**ปัญหา:** ต้องการเพิ่ม cache, logging หรือ retry ให้ repository โดยไม่แก้ตัวมัน และไม่ให้เกิด class เต็มไปหมดอย่าง `CachedLoggingSqlUserRepo` **วิธีแก้:** decorator implement interface **เดียวกัน** กับ object ที่มันห่อ เพิ่มพฤติกรรมของตัวเอง แล้วส่งงานจริงต่อให้ object ข้างใน เพราะ interface เหมือนกัน decorator จึงซ้อนกันได้ทุกลำดับ และผู้เรียกแยกไม่ออก",
      )},
      { code: `interface UserRepo { find(id: string): Promise<User> }

class SqlUserRepo implements UserRepo {
  async find(id: string) { return db.user.findUniqueOrThrow({ where: { id } }); }
}

class LoggingRepo implements UserRepo {
  constructor(private inner: UserRepo) {}
  async find(id: string) {
    const t = Date.now();
    try { return await this.inner.find(id); }                       // delegate
    finally { console.log(\`find(\${id}) took \${Date.now() - t} ms\`); }  // added behaviour
  }
}

class CachedRepo implements UserRepo {
  private cache = new Map<string, User>();
  constructor(private inner: UserRepo) {}
  async find(id: string) {
    if (!this.cache.has(id)) this.cache.set(id, await this.inner.find(id));
    return this.cache.get(id)!;
  }
}

const repo: UserRepo = new CachedRepo(new LoggingRepo(new SqlUserRepo()));` },
      { p: L(
        "Trace `repo.find(\"7\")` twice. First call: `CachedRepo` misses, calls `LoggingRepo`, which times `SqlUserRepo` and logs 'took 12 ms'; the user is cached. Second call: `CachedRepo` hits and returns immediately; nothing is logged because the inner objects are never reached. Swap the order to `new LoggingRepo(new CachedRepo(...))` and every call is logged, including cache hits. Order is a design decision.",
        "ไล่ `repo.find(\"7\")` สองครั้ง ครั้งแรก: `CachedRepo` ไม่เจอใน cache จึงเรียก `LoggingRepo` ซึ่งจับเวลา `SqlUserRepo` แล้ว log 'took 12 ms' แล้วผู้ใช้ถูก cache ไว้ ครั้งที่สอง: `CachedRepo` เจอใน cache และคืนทันที ไม่มี log เพราะไม่ได้ไปถึง object ข้างในเลย ถ้าสลับลำดับเป็น `new LoggingRepo(new CachedRepo(...))` ทุกการเรียกจะถูก log รวมถึงตอนเจอใน cache ลำดับจึงเป็นการตัดสินใจเชิงออกแบบ",
      )},
      { tip: L(
        "TypeScript's `@decorator` syntax (used by Angular and NestJS) is a language feature with a similar name. It annotates classes and members. The Decorator **pattern** is about wrapping objects at runtime. Related ideas, different things.",
        "syntax `@decorator` ของ TypeScript (ที่ Angular และ NestJS ใช้) เป็น feature ของภาษาที่ชื่อคล้ายกัน ใช้ใส่ข้อมูลให้ class และสมาชิก ส่วน **pattern** Decorator คือการห่อ object ตอน runtime แนวคิดใกล้เคียงกัน แต่เป็นคนละเรื่อง",
      )},
      { h: L("Facade: one simple entry point to a messy subsystem", "Facade: ทางเข้าง่ายๆ ทางเดียวสู่ระบบย่อยที่ยุ่งเหยิง") },
      { p: L(
        "**Problem:** checking out involves inventory, payment, shipping and email, each with its own API and its own order of operations. If every controller does this itself, the steps get copied and slowly drift apart. **Solution:** a facade exposes one method, `checkout(cart)`, and coordinates the subsystems behind it. The subsystems still exist and can still be used directly when needed.",
        "**ปัญหา:** การ checkout เกี่ยวกับสต็อก, การชำระเงิน, การจัดส่ง และอีเมล แต่ละส่วนมี API และลำดับขั้นตอนของตัวเอง ถ้าทุก controller ทำเอง ขั้นตอนจะถูก copy ไปหลายที่แล้วค่อยๆ ไม่ตรงกัน **วิธีแก้:** facade เปิด method เดียวคือ `checkout(cart)` แล้วประสานระบบย่อยที่อยู่ข้างหลัง ระบบย่อยยังอยู่และใช้ตรงๆ ได้เมื่อจำเป็น",
      )},
      { code: `class CheckoutFacade {
  constructor(
    private inventory: Inventory, private payment: PaymentGateway,
    private shipping: Shipping, private mail: Mailer,
  ) {}

  async checkout(cart: Cart) {
    await this.inventory.reserve(cart.items);           // 1. hold stock
    try {
      const paymentId = await this.payment.charge(cart.totalSatang);   // 2. charge
      await this.shipping.schedule(cart, paymentId);     // 3. book delivery
      await this.mail.sendReceipt(cart.userEmail, paymentId);          // 4. receipt
      return paymentId;
    } catch (e) {
      await this.inventory.release(cart.items);         // undo step 1 on failure
      throw e;
    }
  }
}

// controllers stay tiny
app.post("/checkout", async (req, res) => res.json({ id: await checkout.checkout(req.body) }));` },
      { h: L("Proxy: a stand-in that controls access", "Proxy: ตัวแทนที่ควบคุมการเข้าถึง") },
      { p: L(
        "A **proxy** has the same interface as the real object and sits in front of it to control access: check permissions, create the real object lazily only when first needed, or forward calls over the network. Structurally it looks like a decorator; the difference is intent. A decorator adds features; a proxy decides whether and when the real object is used.",
        "**proxy** มี interface เดียวกับ object ตัวจริงและอยู่ด้านหน้ามันเพื่อควบคุมการเข้าถึง เช่น ตรวจสิทธิ์, สร้าง object ตัวจริงแบบ lazy เมื่อต้องใช้ครั้งแรก หรือส่งต่อการเรียกผ่าน network ในเชิงโครงสร้างมันคล้าย decorator ความต่างอยู่ที่เจตนา decorator เพิ่มความสามารถ ส่วน proxy ตัดสินว่าจะใช้ object ตัวจริงหรือไม่และเมื่อไร",
      )},
      { code: `class AdminOnlyReports implements Reports {
  constructor(private real: Reports, private currentUser: () => User) {}
  async salesSummary() {
    if (this.currentUser().role !== "admin") throw new Error("Forbidden");   // access control
    return this.real.salesSummary();
  }
}` },
      { h: L("Telling them apart", "แยกความต่าง") },
      { code: `Pattern     Interface it exposes        Why it wraps
Adapter     a DIFFERENT one (yours)     translate a third-party API
Decorator   the SAME one                add behaviour (cache, log, retry); stackable
Proxy       the SAME one                control access (auth, lazy, remote)
Facade      a NEW, simpler one          hide SEVERAL objects behind one entry point`, lang: "text" },
      { warn: L(
        "When NOT to use them: don't write an adapter around a library you'll never replace and only call in one place. Don't build a facade around a single object; that's just an extra name. Each wrapper is a layer someone must read through when debugging.",
        "เมื่อไรไม่ควรใช้: อย่าเขียน adapter ครอบ library ที่จะไม่มีวันเปลี่ยนและเรียกใช้แค่ที่เดียว อย่าสร้าง facade ครอบ object ตัวเดียว เพราะเป็นแค่ชื่อเพิ่ม wrapper ทุกชั้นคือชั้นที่คนต้องอ่านผ่านตอน debug",
      )},
      { summary: [
        L("Adapter: wrap a third-party API in your own interface.", "Adapter: ห่อ API ของ third-party ด้วย interface ของเราเอง"),
        L("Decorator: same interface, extra behaviour, stackable; order matters.", "Decorator: interface เดิม เพิ่มพฤติกรรม ซ้อนกันได้ และลำดับมีผล"),
        L("Facade: one simple method that coordinates several subsystems.", "Facade: method เดียวที่ใช้ง่ายและประสานระบบย่อยหลายตัว"),
        L("Proxy: same interface, controls access (auth, lazy loading, remote).", "Proxy: interface เดิม ควบคุมการเข้าถึง (auth, lazy loading, remote)"),
      ]},
    ],
  },
  {
    section: BEHAVIOURAL,
    title: L("Strategy and State", "Strategy และ State"),
    blocks: [
      { p: L(
        "**Behavioural** patterns are about how objects divide work and communicate. Strategy and State look almost identical in code: an object delegates to a swappable helper. The difference is **who** swaps the helper and **why**. This lesson builds both and compares them.",
        "pattern แบบ **behavioral** เกี่ยวกับการแบ่งงานและการสื่อสารระหว่าง object Strategy และ State ดูแทบเหมือนกันในโค้ด คือ object ส่งงานต่อให้ตัวช่วยที่สลับได้ ความต่างคือ **ใคร** เป็นคนสลับตัวช่วย และ **ทำไม** บทนี้สร้างทั้งสองแบบแล้วเปรียบเทียบ",
      )},
      { h: L("Strategy: swap an algorithm", "Strategy: สลับ algorithm") },
      { p: L(
        "**Problem:** pricing rules keep growing (regular, member, Black Friday, coupon), and they're all in one `if/else` chain that every new rule has to edit. **Solution:** make each rule its own function or class with the same signature, and pass the chosen one in. A new rule is new code, with no edits to existing code. In TypeScript, a strategy is often just a function.",
        "**ปัญหา:** กฎการคิดราคาเพิ่มขึ้นเรื่อยๆ (ปกติ, สมาชิก, Black Friday, คูปอง) และอยู่ใน `if/else` สายเดียวที่ต้องแก้ทุกครั้งที่มีกฎใหม่ **วิธีแก้:** ทำให้แต่ละกฎเป็น function หรือ class ของตัวเองที่มี signature เหมือนกัน แล้วส่งตัวที่เลือกเข้าไป กฎใหม่คือโค้ดใหม่ ไม่ต้องแก้โค้ดเดิม ใน TypeScript strategy มักเป็นแค่ function",
      )},
      { code: `// ❌ before
function price(base: number, kind: string) {
  if (kind === "member") return base * 0.9;
  if (kind === "blackFriday") return base * 0.7;
  if (kind === "coupon50") return Math.max(0, base - 50);
  return base;                                   // every new promotion edits this function
}

// ✅ after
type PricingStrategy = (base: number) => number;

const regular: PricingStrategy     = (b) => b;
const member: PricingStrategy      = (b) => b * 0.9;
const blackFriday: PricingStrategy = (b) => b * 0.7;
const coupon = (off: number): PricingStrategy => (b) => Math.max(0, b - off);   // configurable

function total(items: number[], pricing: PricingStrategy) {
  return items.reduce((sum, p) => sum + pricing(p), 0);
}

total([100, 200], blackFriday);   // 70 + 140 = 210
total([100, 200], coupon(50));    // 50 + 150 = 200` },
      { p: L(
        "The **caller** chooses the strategy, usually once, based on outside information (the user's membership, today's campaign). `Array.prototype.sort(compareFn)` is a strategy you already use: `sort` does the sorting, and you supply the comparison rule.",
        "**ผู้เรียก** เป็นคนเลือก strategy มักเลือกครั้งเดียวจากข้อมูลภายนอก (สมาชิกภาพของผู้ใช้, แคมเปญวันนี้) `Array.prototype.sort(compareFn)` คือ strategy ที่เราใช้อยู่แล้ว `sort` ทำการเรียง ส่วนเราให้กฎการเปรียบเทียบ",
      )},
      { h: L("State: behaviour changes with internal state", "State: พฤติกรรมเปลี่ยนตาม state ภายใน") },
      { p: L(
        "**Problem:** an order can be `NEW`, `PAID`, `SHIPPED` or `CANCELLED`, and every method (`pay`, `ship`, `cancel`) has its own `switch` on the status. The rules for one status are scattered across all the methods, and it's easy to forget a case, such as allowing 'cancel' after shipping. **Solution:** one class per state, each knowing what is allowed in that state and which state comes next. The order delegates to its current state object.",
        "**ปัญหา:** order อาจเป็น `NEW`, `PAID`, `SHIPPED` หรือ `CANCELLED` และทุก method (`pay`, `ship`, `cancel`) มี `switch` ตามสถานะของตัวเอง กฎของสถานะหนึ่งกระจายอยู่ในทุก method และลืมบางกรณีได้ง่าย เช่น ยอมให้ 'ยกเลิก' หลังส่งของแล้ว **วิธีแก้:** หนึ่ง class ต่อหนึ่ง state แต่ละตัวรู้ว่าสถานะนั้นทำอะไรได้และสถานะถัดไปคืออะไร order ส่งงานต่อให้ object ของ state ปัจจุบัน",
      )},
      { code: `// ❌ before: the rules for each status are spread across methods
class Order {
  status: "NEW" | "PAID" | "SHIPPED" | "CANCELLED" = "NEW";
  pay()    { if (this.status === "NEW") this.status = "PAID"; else throw new Error("can't pay"); }
  ship()   { if (this.status === "PAID") this.status = "SHIPPED"; else throw new Error("can't ship"); }
  cancel() { if (this.status === "NEW" || this.status === "PAID") this.status = "CANCELLED"; else throw new Error("can't cancel"); }
}

// ✅ after: each state class owns its rules and transitions
interface OrderState { pay(o: Order2): void; ship(o: Order2): void; cancel(o: Order2): void; name: string }

const fail = (msg: string) => { throw new Error(msg); };

const New: OrderState = {
  name: "NEW",
  pay: (o) => o.setState(Paid),
  ship: () => fail("pay first"),
  cancel: (o) => o.setState(Cancelled),
};
const Paid: OrderState = {
  name: "PAID",
  pay: () => fail("already paid"),
  ship: (o) => o.setState(Shipped),
  cancel: (o) => { refund(o); o.setState(Cancelled); },   // the refund rule lives with PAID
};
const Shipped: OrderState   = { name: "SHIPPED",   pay: () => fail("done"), ship: () => fail("done"), cancel: () => fail("already shipped") };
const Cancelled: OrderState = { name: "CANCELLED", pay: () => fail("cancelled"), ship: () => fail("cancelled"), cancel: () => {} };

class Order2 {
  private state: OrderState = New;
  setState(s: OrderState) { this.state = s; }
  pay()    { this.state.pay(this); }      // delegate to the current state
  ship()   { this.state.ship(this); }
  cancel() { this.state.cancel(this); }
  get status() { return this.state.name; }
}

const o = new Order2();
o.pay();      // NEW → PAID
o.ship();     // PAID → SHIPPED
o.cancel();   // throws "already shipped"` },
      { h: L("Strategy vs State", "Strategy vs State") },
      { list: [
        L("**Strategy:** the **client** picks the algorithm from outside; strategies don't know about each other.", "**Strategy:** **ผู้ใช้งาน** เลือก algorithm จากข้างนอก และ strategy แต่ละตัวไม่รู้จักกัน"),
        L("**State:** the **object itself** switches state as things happen; states know which state comes next.", "**State:** **ตัว object เอง** สลับ state ตามเหตุการณ์ที่เกิดขึ้น และ state รู้ว่าสถานะถัดไปคืออะไร"),
      ]},
      { warn: L(
        "When NOT to use them: two branches that rarely change are fine as an `if`. For State, a simple transition table (`{ NEW: [\"PAID\", \"CANCELLED\"], ... }`) is often enough until each state carries real behaviour such as refunds or notifications.",
        "เมื่อไรไม่ควรใช้: สองทางเลือกที่แทบไม่เปลี่ยน ใช้ `if` ก็พอ สำหรับ State ตารางการเปลี่ยนสถานะง่ายๆ (`{ NEW: [\"PAID\", \"CANCELLED\"], ... }`) มักเพียงพอ จนกว่าแต่ละ state จะมีพฤติกรรมจริง เช่น การคืนเงินหรือการแจ้งเตือน",
      )},
      { summary: [
        L("Strategy: interchangeable algorithms behind one signature; replaces growing if/else; the caller chooses.", "Strategy: algorithm ที่สลับได้ภายใต้ signature เดียว ใช้แทน if/else ที่ยาวขึ้น และผู้เรียกเป็นคนเลือก"),
        L("State: one object per state; the context delegates and states trigger transitions.", "State: หนึ่ง object ต่อหนึ่ง state ตัว context ส่งงานต่อ และ state เป็นตัวสั่งเปลี่ยนสถานะ"),
        L("Same shape, different intent: who switches the helper, and why.", "รูปร่างเหมือนกัน เจตนาต่างกัน: ใครสลับตัวช่วย และทำไม"),
      ]},
    ],
  },
  {
    section: BEHAVIOURAL,
    title: L("Observer and Command", "Observer และ Command"),
    blocks: [
      { p: L(
        "These two come up constantly in real code, often without people noticing: every event listener is an Observer, and every undo button is backed by Commands. Both **decouple** code, meaning the parts that trigger something and the parts that react to it don't need to know each other directly.",
        "สองตัวนี้โผล่ในโค้ดจริงตลอด บ่อยครั้งโดยที่คนไม่ทันสังเกต event listener ทุกตัวคือ Observer และปุ่ม undo ทุกปุ่มมี Command อยู่ข้างหลัง ทั้งคู่ช่วย **แยกการผูกมัด (decouple)** โค้ด หมายความว่าส่วนที่ทำให้เกิดเหตุการณ์กับส่วนที่ตอบสนองไม่ต้องรู้จักกันโดยตรง",
      )},
      { h: L("Observer: notify subscribers when something happens", "Observer: แจ้งผู้ติดตามเมื่อมีเหตุการณ์") },
      { p: L(
        "**Problem:** when a user signs up, you need to send a welcome email, create a trial and log an analytics event. If the signup code calls all of these directly, it depends on everything and grows with every new feature. **Solution:** the signup code **publishes** a `signup` event, and each feature **subscribes** to it independently. The publisher (also called the **subject**) doesn't know or care who's listening.",
        "**ปัญหา:** เมื่อผู้ใช้สมัครสมาชิก ต้องส่งอีเมลต้อนรับ สร้างช่วงทดลองใช้ และบันทึก event ของ analytics ถ้าโค้ดสมัครสมาชิกเรียกทุกอย่างเอง มันจะพึ่งพาทุกอย่างและยาวขึ้นทุกครั้งที่มี feature ใหม่ **วิธีแก้:** โค้ดสมัครสมาชิก **publish** event `signup` แล้วแต่ละ feature **subscribe** แยกกันเอง ผู้ publish (เรียกอีกชื่อว่า **subject**) ไม่รู้และไม่สนว่าใครฟังอยู่",
      )},
      { code: `// ❌ before: signup knows every feature
async function signup(data: SignupData) {
  const user = await users.create(data);
  await mailer.sendWelcome(user);        // signup depends on mailer…
  await billing.startTrial(user);        // …and billing…
  analytics.track("signup", user.id);    // …and analytics. Adding a feature = editing signup.
}

// ✅ after: signup publishes; features subscribe
class EventBus<T> {
  private handlers = new Set<(e: T) => void>();
  subscribe(h: (e: T) => void) {
    this.handlers.add(h);
    return () => this.handlers.delete(h);     // the returned function unsubscribes
  }
  publish(e: T) { this.handlers.forEach((h) => h(e)); }
}

const userSignedUp = new EventBus<User>();
userSignedUp.subscribe((u) => mailer.sendWelcome(u));
userSignedUp.subscribe((u) => billing.startTrial(u));
userSignedUp.subscribe((u) => analytics.track("signup", u.id));

async function signup2(data: SignupData) {
  const user = await users.create(data);
  userSignedUp.publish(user);              // signup knows only the event
}` },
      { p: L(
        "You already use Observer: `button.addEventListener(\"click\", fn)`, Node's `EventEmitter`, RxJS Observables, Angular signals and React state stores all notify subscribers. Across services, the same idea becomes a message broker such as Kafka or RabbitMQ.",
        "เราใช้ Observer อยู่แล้ว: `button.addEventListener(\"click\", fn)`, `EventEmitter` ของ Node, Observable ของ RxJS, signal ของ Angular และ store ของ state ใน React ล้วนแจ้งผู้ติดตาม เมื่อข้าม service แนวคิดเดียวกันกลายเป็น message broker อย่าง Kafka หรือ RabbitMQ",
      )},
      { warn: L(
        "Always unsubscribe when the listener goes away, such as a destroyed component. Otherwise the bus keeps a reference to it forever: a memory leak, and handlers that run on dead objects. Also, too many events make the flow hard to follow: 'who reacts to this?' becomes a search across the codebase.",
        "ต้อง unsubscribe เสมอเมื่อผู้ฟังหายไป เช่น component ที่ถูกทำลาย ไม่งั้น bus จะถือ reference ไว้ตลอดไป ทำให้ memory รั่วและ handler ทำงานกับ object ที่ตายไปแล้ว และ event ที่มากเกินไปทำให้ติดตามการทำงานยาก คำถาม 'ใครตอบสนองต่อสิ่งนี้?' จะกลายเป็นการค้นหาทั่วทั้ง codebase",
      )},
      { h: L("Command: turn a request into an object", "Command: เปลี่ยนคำสั่งให้เป็น object") },
      { p: L(
        "**Problem:** you need undo/redo, or to queue actions, retry them or log them. A plain method call disappears once it runs; there's nothing left to undo. **Solution:** wrap each action in an object with `execute()` and `undo()`. Now actions can be stored in a history stack, sent to a queue, replayed or reversed.",
        "**ปัญหา:** ต้องการ undo/redo หรือต้องการเข้าคิว retry หรือบันทึก action การเรียก method ธรรมดาหายไปทันทีที่ทำงานเสร็จ ไม่มีอะไรเหลือให้ undo **วิธีแก้:** ห่อแต่ละ action ไว้ใน object ที่มี `execute()` และ `undo()` ตอนนี้ action เก็บใน stack ประวัติได้ ส่งเข้าคิวได้ เล่นซ้ำหรือย้อนกลับได้",
      )},
      { code: `interface Command { execute(): void; undo(): void }

class AddText implements Command {
  constructor(private doc: Doc, private text: string) {}
  execute() { this.doc.append(this.text); }
  undo()    { this.doc.removeLast(this.text.length); }
}

class Editor {
  private done: Command[] = [];
  private undone: Command[] = [];

  run(c: Command) { c.execute(); this.done.push(c); this.undone = []; }   // new action clears redo
  undo() { const c = this.done.pop(); if (c) { c.undo(); this.undone.push(c); } }
  redo() { const c = this.undone.pop(); if (c) { c.execute(); this.done.push(c); } }
}

// doc = ""
editor.run(new AddText(doc, "Hello"));   // "Hello"
editor.run(new AddText(doc, " world"));  // "Hello world"
editor.undo();                           // "Hello"
editor.redo();                           // "Hello world"` },
      { p: L(
        "Trace the stacks: after two `run`s, `done = [Hello, world]`. `undo()` pops `world`, reverses it, and pushes it onto `undone`. `redo()` pops it back and executes it again. Running a brand-new command clears `undone`, because redoing an old branch after a new edit would make no sense.",
        "ไล่ stack: หลัง `run` สองครั้ง `done = [Hello, world]` `undo()` pop `world` ออกมา ย้อนมัน แล้ว push ลง `undone` `redo()` pop กลับมาแล้ว execute อีกครั้ง การ run command ใหม่จะล้าง `undone` เพราะการ redo ทางเก่าหลังจากแก้ไขใหม่แล้วไม่สมเหตุสมผล",
      )},
      { tip: L(
        "Background job queues (BullMQ, Sidekiq, a `jobs` table) are Commands too: each job is a serialised request with a name and arguments that a worker executes later, and can retry.",
        "คิวงานเบื้องหลัง (BullMQ, Sidekiq, ตาราง `jobs`) ก็เป็น Command เช่นกัน แต่ละ job คือคำขอที่ถูก serialize พร้อมชื่อและ argument ซึ่ง worker นำไป execute ทีหลังและ retry ได้",
      )},
      { summary: [
        L("Observer: publish events and let features subscribe; the publisher doesn't know its listeners.", "Observer: publish event แล้วให้ feature ต่างๆ subscribe ผู้ publish ไม่รู้จักผู้ฟัง"),
        L("Always unsubscribe; don't hide the whole flow in events.", "ต้อง unsubscribe เสมอ และอย่าซ่อนการทำงานทั้งหมดไว้ใน event"),
        L("Command: actions as objects with execute/undo, enabling undo/redo, queues and retries.", "Command: action ที่เป็น object มี execute/undo ทำให้ undo/redo, เข้าคิว และ retry ได้"),
      ]},
    ],
  },
  {
    section: BEHAVIOURAL,
    title: L("Template Method and Chain of Responsibility", "Template Method และ Chain of Responsibility"),
    blocks: [
      { p: L(
        "Both patterns organise a **sequence of steps**. Template Method fixes the order of steps and lets subclasses fill some in. Chain of Responsibility passes a request along a line of handlers, each deciding whether to handle it, pass it on, or stop it. You've used the second one if you've written Express or Spring middleware.",
        "ทั้งสอง pattern จัดระเบียบ **ลำดับขั้นตอน** Template Method กำหนดลำดับขั้นตอนไว้ตายตัว แล้วให้ subclass เติมบางขั้น ส่วน Chain of Responsibility ส่ง request ไปตามแถวของ handler แต่ละตัวตัดสินว่าจะจัดการเอง ส่งต่อ หรือหยุด ถ้าเคยเขียน middleware ของ Express หรือ Spring ก็เคยใช้ตัวที่สองแล้ว",
      )},
      { h: L("Template Method: a fixed skeleton with replaceable steps", "Template Method: โครงตายตัวพร้อมขั้นตอนที่เปลี่ยนได้") },
      { p: L(
        "**Problem:** you export reports as CSV and as PDF. Both load data, check it isn't empty, format it, and save the file, but you copied the whole flow twice and the copies drift apart (one forgot the empty check). **Solution:** a base class defines the algorithm once in a method that subclasses don't override, and declares the varying steps as abstract methods.",
        "**ปัญหา:** เรา export รายงานเป็น CSV และ PDF ทั้งสองแบบโหลดข้อมูล ตรวจว่าไม่ว่าง จัดรูปแบบ แล้วบันทึกไฟล์ แต่เรา copy ขั้นตอนทั้งหมดไว้สองที่ และสองชุดค่อยๆ ไม่ตรงกัน (ชุดหนึ่งลืมตรวจว่าว่าง) **วิธีแก้:** base class กำหนด algorithm ครั้งเดียวใน method ที่ subclass ไม่ override แล้วประกาศขั้นตอนที่ต่างกันเป็น abstract method",
      )},
      { code: `abstract class ReportExporter {
  // the template method: the order is fixed here, once
  async export(month: string): Promise<string> {
    const rows = await this.load(month);
    if (rows.length === 0) throw new Error("no data");     // shared rule, can't be forgotten
    const content = this.format(rows);                      // step that varies
    return this.save(content, \`report-\${month}.\${this.extension()}\`);
  }

  protected load(month: string) { return salesRepo.byMonth(month); }   // default step
  protected save(content: string, name: string) { return storage.put(name, content); }
  protected abstract format(rows: Sale[]): string;                     // subclasses fill in
  protected abstract extension(): string;
}

class CsvExporter extends ReportExporter {
  protected format(rows: Sale[]) { return rows.map((r) => \`\${r.id},\${r.amount}\`).join("\\n"); }
  protected extension() { return "csv"; }
}
class PdfExporter extends ReportExporter {
  protected format(rows: Sale[]) { return renderPdf(rows); }
  protected extension() { return "pdf"; }
}` },
      { tip: L(
        "Template Method uses inheritance. The composition-based alternative is to pass the varying step in as a strategy: `new ReportExporter(csvFormatter)`. Prefer that when the steps vary independently or you'd otherwise need many subclasses.",
        "Template Method ใช้ inheritance ทางเลือกที่ใช้ composition คือส่งขั้นตอนที่ต่างกันเข้าไปเป็น strategy เช่น `new ReportExporter(csvFormatter)` ควรเลือกแบบนี้เมื่อขั้นตอนต่างๆ เปลี่ยนแยกจากกัน หรือเมื่อไม่อย่างนั้นจะต้องมี subclass จำนวนมาก",
      )},
      { h: L("Chain of Responsibility: pass a request along handlers", "Chain of Responsibility: ส่ง request ไปตาม handler") },
      { p: L(
        "**Problem:** before a request reaches its handler you need to log it, check authentication, apply rate limiting and parse the body. Putting all of that at the top of every handler duplicates it and mixes concerns. **Solution:** each check is a separate handler in a chain. Each one either does its work and calls `next()` to pass the request on, or stops the chain by sending a response.",
        "**ปัญหา:** ก่อน request จะถึง handler ต้อง log, ตรวจการยืนยันตัวตน, จำกัดอัตราการเรียก และแปลง body การใส่ทั้งหมดไว้ด้านบนของทุก handler ทำให้โค้ดซ้ำและเรื่องต่างๆ ปนกัน **วิธีแก้:** การตรวจแต่ละอย่างเป็น handler แยกในสายโซ่ แต่ละตัวจะทำงานของตัวเองแล้วเรียก `next()` เพื่อส่ง request ต่อ หรือหยุดสายโซ่ด้วยการตอบ response",
      )},
      { code: `type Handler = (req: Req, res: Res, next: () => void) => void;

const logger: Handler = (req, res, next) => { console.log(req.method, req.url); next(); };
const auth: Handler = (req, res, next) => {
  if (!req.headers.authorization) return res.status(401).send("login required");  // stop here
  next();                                                                          // pass on
};
const rateLimit: Handler = (req, res, next) => (tooMany(req.ip) ? res.status(429).send("slow down") : next());

// a tiny runner: call each handler in order
function chain(handlers: Handler[]): Handler {
  return (req, res, done) => {
    let i = 0;
    const next = () => (i < handlers.length ? handlers[i++](req, res, next) : done());
    next();
  };
}

// Express does exactly this:
app.use(logger, auth, rateLimit);
app.get("/orders", listOrders);` },
      { p: L(
        "Trace a request without an `Authorization` header: `logger` prints it and calls `next()`. `auth` sees no header, sends 401, and does **not** call `next()`. `rateLimit` and `listOrders` never run. With a header, the request flows through all three and reaches `listOrders`. The order of the chain matters: putting `auth` before `logger` would hide failed logins from your logs.",
        "ไล่ request ที่ไม่มี header `Authorization`: `logger` พิมพ์มันแล้วเรียก `next()` `auth` ไม่เห็น header จึงตอบ 401 และ **ไม่** เรียก `next()` `rateLimit` และ `listOrders` จึงไม่ได้รัน ถ้ามี header request จะผ่านทั้งสามตัวไปถึง `listOrders` ลำดับของสายโซ่มีผล การวาง `auth` ก่อน `logger` จะทำให้การ login ที่ล้มเหลวไม่ปรากฏใน log",
      )},
      { warn: L(
        "A common bug in middleware: forgetting to call `next()` (the request hangs forever) or calling it after already sending a response (a 'headers already sent' error). Each handler must do exactly one of the two.",
        "บั๊กที่พบบ่อยใน middleware: ลืมเรียก `next()` (request ค้างไปตลอด) หรือเรียกหลังจากตอบ response ไปแล้ว (error 'headers already sent') handler แต่ละตัวต้องทำอย่างใดอย่างหนึ่งเท่านั้น",
      )},
      { summary: [
        L("Template Method: the base class fixes the order; subclasses fill in abstract steps.", "Template Method: base class กำหนดลำดับ และ subclass เติมขั้นตอนที่เป็น abstract"),
        L("Prefer passing a strategy when steps vary independently.", "ควรส่ง strategy เข้าไปแทนเมื่อขั้นตอนเปลี่ยนแยกจากกัน"),
        L("Chain of Responsibility: handlers in order; each handles, passes on with `next()`, or stops.", "Chain of Responsibility: handler เรียงตามลำดับ แต่ละตัวจัดการเอง ส่งต่อด้วย `next()` หรือหยุด"),
        L("Middleware in Express, Spring and Next.js is this pattern; order matters.", "middleware ใน Express, Spring และ Next.js คือ pattern นี้ และลำดับมีผล"),
      ]},
    ],
  },
  {
    section: ARCH,
    title: L("Repository, service layer and DTO", "Repository, service layer และ DTO"),
    blocks: [
      { p: L(
        "Beyond the classic Gang of Four patterns, backend code is usually organised into **layers**: controllers handle HTTP, services hold business rules, repositories talk to the database. This lesson explains the three patterns that make that layering work, with before/after code.",
        "นอกจาก pattern คลาสสิกของ Gang of Four แล้ว โค้ดฝั่ง backend มักจัดเป็น **ชั้น (layer)** คือ controller จัดการ HTTP, service เก็บกฎทางธุรกิจ, repository คุยกับ database บทนี้อธิบาย pattern สามตัวที่ทำให้การแบ่งชั้นนี้ใช้ได้ พร้อมโค้ดก่อน/หลัง",
      )},
      { code: `// ❌ before: one route handler does everything
app.post("/orders", async (req, res) => {
  const user = await db.query("SELECT * FROM users WHERE id = $1", [req.body.userId]);   // SQL
  if (user.rows[0].banned) return res.status(403).send("banned");                       // rule
  const total = req.body.items.reduce((s: number, i: any) => s + i.price * i.qty, 0);   // rule
  if (total > 50_000) return res.status(400).send("limit");                              // rule
  const row = await db.query("INSERT INTO orders(user_id, total) VALUES ($1, $2) RETURNING *",
    [req.body.userId, total]);
  res.json(row.rows[0]);                         // leaks every column, including internal ones
});
// Can't test the rules without HTTP and a database; can't reuse them from a CLI or a queue.` },
      { h: L("Repository: hide data access", "Repository: ซ่อนการเข้าถึงข้อมูล") },
      { p: L(
        "A **repository** offers a collection-like interface for one kind of entity (`findById`, `save`), hiding SQL or ORM details. Business code calls the repository and never writes queries, so it can be tested with an in-memory fake. Spring Data's `JpaRepository` is a ready-made example.",
        "**repository** ให้ interface ที่ใช้เหมือน collection สำหรับ entity ชนิดหนึ่ง (`findById`, `save`) และซ่อนรายละเอียดของ SQL หรือ ORM โค้ดธุรกิจเรียก repository และไม่เคยเขียน query เอง จึงทดสอบด้วยของปลอมใน memory ได้ `JpaRepository` ของ Spring Data คือตัวอย่างสำเร็จรูป",
      )},
      { code: `interface OrderRepository {
  save(o: NewOrder): Promise<Order>;
  findById(id: string): Promise<Order | null>;
}
interface UserRepository { findById(id: string): Promise<User | null> }

class PgOrderRepository implements OrderRepository {
  async save(o: NewOrder) {
    const r = await db.query("INSERT INTO orders(user_id, total) VALUES ($1, $2) RETURNING *", [o.userId, o.total]);
    return toOrder(r.rows[0]);                    // row → domain object
  }
  async findById(id: string) { /* SELECT … */ return null; }
}

class InMemoryOrderRepository implements OrderRepository {   // for tests
  private rows = new Map<string, Order>();
  async save(o: NewOrder) { const order = { ...o, id: String(this.rows.size + 1) }; this.rows.set(order.id, order); return order; }
  async findById(id: string) { return this.rows.get(id) ?? null; }
}` },
      { h: L("Service layer: business rules in one place", "Service layer: กฎทางธุรกิจในที่เดียว") },
      { code: `class OrderService {
  constructor(private users: UserRepository, private orders: OrderRepository) {}

  async place(userId: string, items: Item[]): Promise<Order> {
    const user = await this.users.findById(userId);
    if (!user) throw new NotFoundError("user");
    if (user.banned) throw new ForbiddenError("banned");
    const total = items.reduce((s, i) => s + i.price * i.qty, 0);
    if (total > 50_000) throw new ValidationError("order limit exceeded");
    return this.orders.save({ userId, total });
  }
}` },
      { p: L(
        "Now the same rule works from an API, a CLI command or a queue consumer, because none of them contain it; they all call `OrderService.place`. A test creates `new OrderService(fakeUsers, new InMemoryOrderRepository())` and checks the 50,000 limit in milliseconds.",
        "ตอนนี้กฎเดียวกันใช้ได้ทั้งจาก API, คำสั่ง CLI หรือ consumer ของคิว เพราะไม่มีตัวไหนเก็บกฎไว้เอง ทุกตัวเรียก `OrderService.place` test สร้าง `new OrderService(fakeUsers, new InMemoryOrderRepository())` แล้วตรวจเพดาน 50,000 ได้ในไม่กี่มิลลิวินาที",
      )},
      { h: L("DTO: a shape for one boundary", "DTO: หน้าตาข้อมูลสำหรับขอบเขตหนึ่ง") },
      { p: L(
        "A **DTO** (data transfer object) is a plain type shaped for one boundary, such as an API request or response. It stops internal fields (password hashes, internal flags, cost prices) from leaking, validates what comes in, and lets the API and the database change independently.",
        "**DTO** (data transfer object) คือ type ธรรมดาที่ออกแบบสำหรับขอบเขตหนึ่ง เช่น request หรือ response ของ API มันป้องกันไม่ให้ field ภายใน (password hash, flag ภายใน, ราคาทุน) หลุดออกไป ใช้ validate ข้อมูลที่เข้ามา และให้ API กับ database เปลี่ยนแปลงแยกกันได้",
      )},
      { code: `// request DTO: what the client may send
type PlaceOrderRequest = { items: { productId: string; qty: number }[] };
// response DTO: what the client may see
type OrderResponse = { id: string; total: number; status: string };

const toResponse = (o: Order): OrderResponse => ({ id: o.id, total: o.total, status: o.status });

// the controller only translates HTTP ↔ service
app.post("/orders", async (req, res) => {
  const body = parsePlaceOrder(req.body);                        // validate → PlaceOrderRequest
  const order = await orderService.place(req.user.id, await priceItems(body.items));
  res.status(201).json(toResponse(order));                       // never the raw entity
});` },
      { warn: L(
        "When NOT to layer heavily: a small CRUD app with no real rules gains little from controller → service → repository with DTOs for every endpoint. Start simple and extract a service when rules appear or when two entry points need the same logic.",
        "เมื่อไรไม่ควรแบ่งชั้นมาก: app CRUD เล็กๆ ที่ไม่มีกฎจริงจังได้ประโยชน์น้อยจาก controller → service → repository พร้อม DTO ทุก endpoint ให้เริ่มแบบง่ายๆ แล้วแยก service ออกมาเมื่อมีกฎเกิดขึ้น หรือเมื่อมีทางเข้าสองทางที่ต้องใช้ logic เดียวกัน",
      )},
      { summary: [
        L("Repository: collection-like interface over storage; swap in an in-memory fake for tests.", "Repository: interface แบบ collection ครอบการเก็บข้อมูล และสลับเป็นของปลอมใน memory ตอนทดสอบได้"),
        L("Service layer: business rules, reusable from API, CLI and queues.", "Service layer: กฎทางธุรกิจ ใช้ซ้ำได้จาก API, CLI และคิว"),
        L("DTOs shape what crosses a boundary; never return raw entities.", "DTO กำหนดหน้าตาข้อมูลที่ข้ามขอบเขต และอย่าคืน entity ดิบออกไป"),
        L("Controllers only translate HTTP in and out.", "controller แค่แปลง HTTP เข้าและออก"),
      ]},
    ],
  },
  {
    section: ARCH,
    title: L("Resilience: retry, circuit breaker, outbox", "ความทนทาน: retry, circuit breaker, outbox"),
    blocks: [
      { p: L(
        "In a distributed system, calls to other services and databases fail all the time: timeouts, restarts, brief network problems. These patterns keep one failure from turning into an outage or into inconsistent data. Interviewers ask about them in backend and system-design rounds.",
        "ในระบบกระจาย การเรียก service อื่นและ database ล้มเหลวอยู่ตลอด ทั้ง timeout, การ restart, ปัญหา network ชั่วครู่ pattern เหล่านี้กันไม่ให้ความล้มเหลวหนึ่งครั้งกลายเป็นระบบล่ม หรือกลายเป็นข้อมูลที่ไม่ตรงกัน ผู้สัมภาษณ์ถามเรื่องนี้ในรอบ backend และ system design",
      )},
      { h: L("Retry with exponential backoff", "Retry ด้วย exponential backoff") },
      { p: L(
        "Network calls fail temporarily all the time. Retrying immediately, in a tight loop, makes things worse: if a service is struggling, a thousand clients retrying at once will finish it off. **Exponential backoff** waits longer after each failure (200 ms, 400 ms, 800 ms…), and **jitter** adds randomness so clients don't all retry at the same instant.",
        "การเรียกผ่าน network ล้มเหลวชั่วคราวอยู่บ่อยๆ การ retry ทันทีแบบรัวๆ ทำให้แย่ลง ถ้า service กำลังแย่อยู่ client นับพันที่ retry พร้อมกันจะซ้ำเติมจนล่ม **exponential backoff** รอนานขึ้นหลังทุกครั้งที่ล้มเหลว (200 ms, 400 ms, 800 ms…) และ **jitter** เพิ่มความสุ่มเพื่อไม่ให้ client ทั้งหมด retry ในจังหวะเดียวกัน",
      )},
      { code: `async function withRetry<T>(fn: () => Promise<T>, tries = 3): Promise<T> {
  for (let attempt = 1; ; attempt++) {
    try {
      return await fn();
    } catch (err) {
      if (attempt >= tries) throw err;
      const delay = 2 ** attempt * 100 + Math.random() * 100;   // backoff + jitter
      await new Promise((r) => setTimeout(r, delay));
    }
  }
}` },
      { warn: L(
        "Only retry operations that are safe to repeat (**idempotent**), such as GET requests, or writes that carry an idempotency key. Retrying 'charge the card' without one can charge the customer twice.",
        "retry เฉพาะงานที่ทำซ้ำได้อย่างปลอดภัย (**idempotent**) เช่น GET request หรือการเขียนที่มี idempotency key ถ้า retry 'ตัดบัตร' โดยไม่มี key อาจตัดเงินลูกค้าสองครั้ง",
      )},
      { h: L("Circuit breaker", "Circuit breaker") },
      { p: L(
        "If a dependency is down, waiting for each request to time out wastes your threads and slows down your users. A **circuit breaker** counts failures. After too many, it **opens** and fails fast without calling the dependency at all. After a cool-down it lets a few test requests through (**half-open**), and **closes** again if they succeed.",
        "ถ้า dependency ล่ม การรอให้ทุก request timeout จะเปลือง thread และทำให้ผู้ใช้ช้า **circuit breaker** นับจำนวนครั้งที่ล้มเหลว เมื่อมากเกินไปมันจะ **เปิด (open)** และ fail ทันทีโดยไม่เรียก dependency เลย หลังพักสักครู่จะปล่อย request ทดสอบผ่านไปไม่กี่ตัว (**half-open**) ถ้าสำเร็จก็ **ปิด (closed)** กลับเป็นปกติ",
      )},
      { code: `// a minimal circuit breaker
class CircuitBreaker {
  private failures = 0;
  private state: "CLOSED" | "OPEN" | "HALF_OPEN" = "CLOSED";
  private openedAt = 0;
  constructor(private threshold = 5, private coolDownMs = 10_000) {}

  async call<T>(fn: () => Promise<T>): Promise<T> {
    if (this.state === "OPEN") {
      if (Date.now() - this.openedAt < this.coolDownMs) throw new Error("circuit open: failing fast");
      this.state = "HALF_OPEN";                       // cool-down over: allow one test call
    }
    try {
      const result = await fn();
      this.failures = 0;
      this.state = "CLOSED";                          // success: back to normal
      return result;
    } catch (err) {
      this.failures++;
      if (this.state === "HALF_OPEN" || this.failures >= this.threshold) {
        this.state = "OPEN";                          // too many failures: stop calling
        this.openedAt = Date.now();
      }
      throw err;
    }
  }
}

const inventoryBreaker = new CircuitBreaker();
const stock = await inventoryBreaker.call(() => inventoryApi.get(sku));` },
      { h: L("Transactional outbox", "Transactional outbox") },
      { p: L(
        "**Problem:** you save an order and publish an `OrderPlaced` message. If the database commit succeeds but publishing fails, or the other way round, the two disagree forever. **Solution:** in the **same database transaction** as the order, insert the event into an `outbox` table. A separate process reads the outbox and publishes the events, retrying until they're delivered. The database write and the message can no longer disagree.",
        "**ปัญหา:** เราบันทึก order และ publish message `OrderPlaced` ถ้า commit database สำเร็จแต่ publish ล้มเหลว หรือกลับกัน ทั้งสองจะไม่ตรงกันตลอดไป **วิธีแก้:** ใน **transaction เดียวกัน** กับ order ให้ insert event ลงตาราง `outbox` แล้วให้ process แยกอีกตัวอ่าน outbox และ publish event พร้อม retry จนกว่าจะส่งถึง การเขียน database กับ message จึงไม่มีทางไม่ตรงกันอีก",
      )},
      { code: `// transactional outbox
await db.$transaction(async (tx) => {
  const order = await tx.order.create({ data: { userId, total } });
  await tx.outbox.create({ data: { type: "OrderPlaced", payload: JSON.stringify({ id: order.id }) } });
});   // both rows commit together, or neither does

// a separate relay process, every second:
const pending = await db.outbox.findMany({ where: { sentAt: null }, take: 100 });
for (const e of pending) {
  await broker.publish(e.type, e.payload);                         // may run twice after a crash…
  await db.outbox.update({ where: { id: e.id }, data: { sentAt: new Date() } });
}
// …so consumers must be idempotent (ignore an event id they've already processed).` },
      { tip: L(
        "Libraries already implement these: resilience4j (Java), Polly (.NET), cockatiel or p-retry (Node). Know how they work so you can configure thresholds sensibly, but don't hand-roll them in production.",
        "มี library ที่ทำสิ่งเหล่านี้ไว้แล้ว เช่น resilience4j (Java), Polly (.NET), cockatiel หรือ p-retry (Node) ควรรู้ว่ามันทำงานอย่างไรเพื่อจะตั้งค่า threshold ได้เหมาะสม แต่อย่าเขียนเองใน production",
      )},
      { summary: [
        L("Retry with exponential backoff + jitter, only for idempotent operations.", "retry ด้วย exponential backoff + jitter เฉพาะงานที่ idempotent"),
        L("Circuit breaker: closed → open (fail fast) → half-open (test) → closed.", "Circuit breaker: closed → open (fail ทันที) → half-open (ทดสอบ) → closed"),
        L("Outbox: write the event in the same transaction, publish it later; consumers must be idempotent.", "Outbox: เขียน event ใน transaction เดียวกัน แล้ว publish ทีหลัง และ consumer ต้อง idempotent"),
      ]},
    ],
  },
  {
    section: ARCH,
    title: L("Hexagonal architecture (ports & adapters)", "Hexagonal architecture (ports & adapters)"),
    blocks: [
      { p: L(
        "In many codebases the business rules are tangled up with frameworks: a controller that runs SQL, an entity full of ORM annotations, a pricing rule that calls Stripe directly. That code can't be tested without a database, and switching technology means rewriting logic. **Hexagonal architecture** (Alistair Cockburn), also called **ports and adapters**, fixes this with one rule: business logic sits at the centre and knows nothing about the technology around it.",
        "ใน codebase จำนวนมาก กฎทางธุรกิจพันกันอยู่กับ framework เช่น controller ที่รัน SQL, entity ที่เต็มไปด้วย annotation ของ ORM, กฎการคิดราคาที่เรียก Stripe ตรงๆ โค้ดแบบนั้นทดสอบไม่ได้ถ้าไม่มี database และการเปลี่ยนเทคโนโลยีหมายถึงต้องเขียน logic ใหม่ **hexagonal architecture** (Alistair Cockburn) หรือเรียกว่า **ports and adapters** แก้ปัญหานี้ด้วยกฎข้อเดียว: business logic อยู่ตรงกลาง และไม่รู้อะไรเลยเกี่ยวกับเทคโนโลยีรอบๆ ตัว",
      )},
      { h: L("Core, ports and adapters", "แกนกลาง, port และ adapter") },
      { p: L(
        "The **core** holds the domain (entities and rules) and the application (use cases). It talks to the outside world only through **ports**: interfaces the core itself defines, in its own language. **Adapters** sit at the edges and connect a port to a specific technology. There are two directions.",
        "**แกนกลาง (core)** เก็บ domain (entity และกฎ) และ application (use case) มันคุยกับโลกภายนอกผ่าน **port** เท่านั้น ซึ่งเป็น interface ที่แกนกลางกำหนดเองด้วยภาษาของตัวเอง ส่วน **adapter** อยู่ที่ขอบและเชื่อม port เข้ากับเทคโนโลยีหนึ่งๆ มีสองทิศทาง",
      )},
      { code: `            driving side (primary)                        driven side (secondary)
   HTTP controller ─┐                                         ┌─ PostgresOrderRepo
   CLI command ─────┼─► [inbound port] ─► APPLICATION ─► [outbound port] ─┼─ StripePaymentGateway
   test / script ───┘     PlaceOrder        + DOMAIN        OrderRepository └─ InMemoryOrderRepo (tests)
                                                            PaymentGateway

   Dependency rule: every source-code dependency points INWARD.
   The core imports nothing from Express, Prisma, Spring or any SDK.`, lang: "text" },
      { list: [
        L("**Inbound (driving, primary) ports** are use cases the outside world calls, such as `PlaceOrder`. **Driving adapters** call them: REST controllers, CLI commands, message consumers and tests.", "**Inbound (driving, primary) port** คือ use case ที่โลกภายนอกเรียก เช่น `PlaceOrder` โดยมี **driving adapter** เป็นผู้เรียก ได้แก่ REST controller, คำสั่ง CLI, message consumer และ test"),
        L("**Outbound (driven, secondary) ports** are things the core needs from outside, such as `OrderRepository` or `PaymentGateway`. **Driven adapters** implement them with a real database, API or an in-memory fake.", "**Outbound (driven, secondary) port** คือสิ่งที่แกนกลางต้องการจากภายนอก เช่น `OrderRepository` หรือ `PaymentGateway` และ **driven adapter** implement มันด้วย database จริง, API หรือของปลอมใน memory"),
        L("The **composition root** (your `main`, or the Spring/Nest DI container) is the only place that knows the concrete adapters and wires them together.", "**composition root** (`main` หรือ DI container ของ Spring/Nest) เป็นที่เดียวที่รู้จัก adapter ตัวจริงและประกอบเข้าด้วยกัน"),
      ]},
      { p: L(
        "In other words, this is **dependency inversion applied to the whole application**. Onion Architecture and Clean Architecture are the same idea with different names for the inner layers.",
        "พูดอีกแบบคือ นี่คือ **dependency inversion ที่ใช้กับทั้ง application** ส่วน Onion Architecture และ Clean Architecture เป็นแนวคิดเดียวกันที่ตั้งชื่อชั้นด้านในต่างกัน",
      )},
      { h: L("The core in code", "แกนกลางในโค้ด") },
      { p: L(
        "The domain entity holds the rules (an order can't be paid twice). The ports are plain interfaces. The use case orchestrates the steps through ports only; it has no idea whether orders go to Postgres or a `Map`.",
        "entity ของ domain เก็บกฎไว้ (order จะถูกจ่ายสองครั้งไม่ได้) port เป็นแค่ interface ธรรมดา ส่วน use case ประสานขั้นตอนต่างๆ ผ่าน port เท่านั้น มันไม่รู้เลยว่า order ไปเก็บใน Postgres หรือใน `Map`",
      )},
      { code: `// ── core/domain ───────────────────────────────────────────
export class Order {
  constructor(readonly id: string, readonly items: Item[], private status: "NEW" | "PAID" = "NEW") {}
  total() { return this.items.reduce((s, i) => s + i.price * i.qty, 0); }
  markPaid() {
    if (this.status !== "NEW") throw new Error("already paid");   // the rule lives here
    this.status = "PAID";
  }
}

// ── core/ports (owned by the core) ─────────────────────────
export interface OrderRepository { save(o: Order): Promise<void> }               // outbound
export interface PaymentGateway  { charge(cents: number): Promise<string> }      // outbound
export interface PlaceOrder      { execute(cmd: { items: Item[] }): Promise<string> } // inbound

// ── core/application: the use case ─────────────────────────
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
      { h: L("Adapters and wiring", "Adapter และการประกอบ") },
      { p: L(
        "Adapters are where the technology lives. A driven adapter implements an outbound port and maps between domain objects and database rows. A driving adapter, here an Express router, receives HTTP and calls the inbound port. `main.ts` builds everything. In a test, you pass in-memory fakes and the use case runs with no database or network at all.",
        "adapter คือที่ที่เทคโนโลยีอยู่ driven adapter implement outbound port และแปลงข้อมูลระหว่าง object ของ domain กับแถวใน database ส่วน driving adapter ในที่นี้คือ router ของ Express รับ HTTP แล้วเรียก inbound port ส่วน `main.ts` สร้างทุกอย่าง ในเทสต์เราส่งของปลอมใน memory เข้าไป แล้ว use case ก็ทำงานได้โดยไม่ต้องมี database หรือ network เลย",
      )},
      { code: `// ── adapters/out: implement outbound ports ────────────────
export class PrismaOrderRepository implements OrderRepository {
  constructor(private db: PrismaClient) {}
  async save(o: Order) { await this.db.order.create({ data: toRow(o) }); }   // domain → row
}
export class StripePaymentGateway implements PaymentGateway {
  async charge(cents: number) {
    return (await stripe.paymentIntents.create({ amount: cents, currency: "thb" })).id;
  }
}

// ── adapters/in: call the inbound port ────────────────────
export function orderRoutes(placeOrder: PlaceOrder) {
  const r = express.Router();
  r.post("/orders", async (req, res) =>
    res.status(201).json({ id: await placeOrder.execute(req.body) }));
  return r;
}

// ── main.ts: the composition root ─────────────────────────
const placeOrder = new PlaceOrderService(new PrismaOrderRepository(prisma), new StripePaymentGateway());
app.use(orderRoutes(placeOrder));

// ── test: swap the adapters ───────────────────────────────
const svc = new PlaceOrderService(new InMemoryOrderRepo(), { charge: async () => "fake-123" });` },
      { h: L("Typical folder layout", "โครงสร้าง folder ที่พบบ่อย") },
      { code: `src/
  domain/              entities, value objects, domain services   (no framework imports)
  application/         use cases + port interfaces
  adapters/
    in/http/           controllers, request/response DTOs
    in/messaging/      queue consumers
    out/persistence/   Prisma/JPA repositories + mappers
    out/payment/       Stripe client
  main.ts              wiring (composition root)`, lang: "text" },
      { h: L("When it's worth it", "เมื่อไรจึงคุ้ม") },
      { tip: L(
        "Present it as a trade-off. **You gain:** a core you can test without infrastructure, the freedom to swap technology, and business rules that can't leak into controllers. **You pay:** more interfaces, mapping code (domain ↔ DTO ↔ database row) and more indirection. It's overkill for a small CRUD app, and pays off when the domain logic is rich and the system will live for years.",
        "ให้นำเสนอเป็น trade-off **สิ่งที่ได้:** แกนกลางที่ทดสอบได้โดยไม่ต้องมี infrastructure, อิสระในการเปลี่ยนเทคโนโลยี และกฎทางธุรกิจที่ไม่รั่วไปอยู่ใน controller **สิ่งที่ต้องจ่าย:** interface มากขึ้น, โค้ดแปลงข้อมูล (domain ↔ DTO ↔ แถวใน database) และชั้นที่ซ้อนกันมากขึ้น เกินจำเป็นสำหรับ app CRUD เล็กๆ แต่คุ้มเมื่อ domain logic ซับซ้อนและระบบต้องอยู่ไปอีกหลายปี",
      )},
      { warn: L(
        "Common mistakes: the domain imports ORM entities or `@Entity` annotations; ports are shaped like the database (`findByColumnX`) instead of the use case; or there's an interface for every class 'just in case'. Ports belong to the core and speak its language.",
        "จุดพลาดที่พบบ่อย: domain import entity ของ ORM หรือ annotation `@Entity`, ออกแบบ port ตามหน้าตา database (`findByColumnX`) แทนที่จะตาม use case หรือสร้าง interface ให้ทุก class 'เผื่อไว้' จำไว้ว่า port เป็นของแกนกลางและใช้ภาษาของแกนกลาง",
      )},
      { summary: [
        L("Core (domain + use cases) in the centre; technology at the edges; dependencies point inward.", "แกนกลาง (domain + use case) อยู่ตรงกลาง เทคโนโลยีอยู่ที่ขอบ และ dependency ชี้เข้าด้านใน"),
        L("Inbound ports are use cases called by driving adapters; outbound ports are needs implemented by driven adapters.", "inbound port คือ use case ที่ driving adapter เรียก ส่วน outbound port คือสิ่งที่ต้องการซึ่ง driven adapter implement"),
        L("The composition root wires the concrete adapters; tests swap in fakes.", "composition root ประกอบ adapter ตัวจริง และเทสต์สลับเป็นของปลอมได้"),
        L("Worth it for rich, long-lived domains; overkill for simple CRUD.", "คุ้มกับ domain ที่ซับซ้อนและอยู่นาน แต่เกินจำเป็นสำหรับ CRUD ง่ายๆ"),
      ]},
    ],
  },
];
