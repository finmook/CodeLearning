import { L, type Lesson } from "../types";

export const lessons: Lesson[] = [
  {
    title: L("SOLID in one page", "SOLID ในหน้าเดียว"),
    blocks: [
      { p: L(
        "Design patterns and SOLID principles are a shared vocabulary for one goal: code that is **easy to change**. Requirements always change, and badly structured code turns small changes into risky edits across many files. SOLID is five principles collected by Robert C. Martin. Interviewers ask about them constantly, usually as 'which principle does this code break, and how would you fix it?'",
        "design pattern และหลัก SOLID เป็นคำศัพท์ร่วมสำหรับเป้าหมายเดียว: โค้ดที่ **แก้ไขง่าย** requirement เปลี่ยนเสมอ และโค้ดที่โครงสร้างไม่ดีทำให้การแก้เล็กๆ กลายเป็นการแก้ที่เสี่ยงในหลายไฟล์ SOLID คือหลัก 5 ข้อที่ Robert C. Martin รวบรวมไว้ ผู้สัมภาษณ์ถามบ่อยมาก ส่วนใหญ่ในรูป 'โค้ดนี้ละเมิดหลักข้อไหน และจะแก้อย่างไร?'",
      )},
      { h: L("S: Single responsibility", "S: Single responsibility") },
      { p: L(
        "A class should have **one reason to change**. Imagine a `ReportService` that queries the database, calculates totals, formats a PDF and emails it. A new PDF layout, a new database or a new email provider would each force you to edit the same class. Split it, so each part changes for one reason only.",
        "class หนึ่งควรมี **เหตุผลเดียวที่ต้องแก้** ลองนึกถึง `ReportService` ที่ query database, คำนวณยอดรวม, จัดรูปแบบ PDF และส่งอีเมล ไม่ว่าจะเปลี่ยน layout ของ PDF, เปลี่ยน database หรือเปลี่ยนผู้ให้บริการอีเมล ก็ต้องแก้ class เดียวกันหมด ให้แยกออก เพื่อให้แต่ละส่วนเปลี่ยนด้วยเหตุผลเดียว",
      )},
      { h: L("O: Open/closed", "O: Open/closed") },
      { p: L(
        "Code should be **open for extension but closed for modification**: you add new behaviour by adding new code, not by editing code that already works. A `switch` on payment type that you edit every time a new method arrives breaks this. Giving each method its own class behind one interface follows it.",
        "โค้ดควร **เปิดให้ขยาย แต่ปิดไม่ให้แก้** คือเพิ่มพฤติกรรมใหม่ด้วยการเพิ่มโค้ด ไม่ใช่แก้โค้ดที่ทำงานได้แล้ว `switch` ตามชนิดการชำระเงินที่ต้องแก้ทุกครั้งที่มีวิธีใหม่ถือว่าละเมิดหลักนี้ การให้แต่ละวิธีมี class ของตัวเองอยู่หลัง interface เดียวคือการทำตามหลักนี้",
      )},
      { h: L("L: Liskov substitution", "L: Liskov substitution") },
      { p: L(
        "Anywhere code uses a parent type, a subtype must work **without surprises**. The classic counter-example: `Square extends Rectangle`. Setting a square's width also changes its height, so code that sets width and height separately on a `Rectangle` breaks when handed a `Square`. If a subclass must throw 'not supported' for an inherited method, the hierarchy is probably wrong.",
        "ทุกที่ที่โค้ดใช้ type แม่ subtype ต้องใช้แทนได้ **โดยไม่มีอะไรผิดคาด** ตัวอย่างค้านคลาสสิก: `Square extends Rectangle` การตั้งความกว้างของสี่เหลี่ยมจัตุรัสจะเปลี่ยนความสูงด้วย โค้ดที่ตั้งความกว้างและความสูงแยกกันบน `Rectangle` จึงพังเมื่อได้ `Square` มา ถ้า subclass ต้อง throw 'ไม่รองรับ' กับ method ที่สืบทอดมา ลำดับชั้นนั้นน่าจะผิด",
      )},
      { h: L("I: Interface segregation", "I: Interface segregation") },
      { p: L(
        "Many small, focused interfaces are better than one large one. A `Printer` that also has to implement `scan()` and `fax()` forces every simple printer to stub out methods it doesn't support. Split them into `Printer`, `Scanner` and `Fax`, and implement only what applies.",
        "interface เล็กๆ ที่เฉพาะเจาะจงหลายตัวดีกว่า interface ใหญ่ตัวเดียว `Printer` ที่ต้อง implement `scan()` และ `fax()` ด้วย บังคับให้เครื่องพิมพ์ธรรมดาทุกเครื่องต้องเขียน method เปล่าๆ สำหรับสิ่งที่ไม่รองรับ ให้แยกเป็น `Printer`, `Scanner` และ `Fax` แล้ว implement เฉพาะที่ใช้ได้",
      )},
      { h: L("D: Dependency inversion", "D: Dependency inversion") },
      { p: L(
        "High-level business logic should depend on **abstractions** (interfaces), not on concrete details like a specific database. The caller decides which implementation to pass in. This is the principle with the biggest practical payoff: it's what makes code testable, and it's the foundation of dependency injection and hexagonal architecture.",
        "business logic ระดับสูงควรพึ่งพา **abstraction** (interface) ไม่ใช่รายละเอียดที่เป็นตัวจริงอย่าง database ตัวใดตัวหนึ่ง ให้ผู้เรียกเป็นคนตัดสินว่าจะส่ง implementation ไหนเข้ามา หลักข้อนี้ให้ประโยชน์ในทางปฏิบัติมากที่สุด เพราะทำให้โค้ดทดสอบได้ และเป็นรากฐานของ dependency injection และ hexagonal architecture",
      )},
      { code: `interface OrderRepo { save(o: Order): Promise<void> }

class OrderService {
  constructor(private repo: OrderRepo) {}     // depends on the interface
  place(o: Order) { return this.repo.save(o); }
}

new OrderService(new PostgresOrderRepo());    // production
new OrderService(new InMemoryOrderRepo());    // tests: no database needed` },
      { tip: L(
        "Patterns are vocabulary, not goals. In an interview, first describe the **problem** ('every new payment method means editing this switch'), then the fix, then the **trade-off** (more classes and indirection). Name the pattern last. Applying patterns where there's no problem is over-engineering.",
        "pattern คือคำศัพท์ ไม่ใช่เป้าหมาย ตอนสัมภาษณ์ให้อธิบาย **ปัญหา** ก่อน ('ทุกครั้งที่มีวิธีจ่ายเงินใหม่ต้องแก้ switch นี้') แล้วจึงบอกวิธีแก้ แล้วบอก **ข้อแลกเปลี่ยน** (class และชั้นที่มากขึ้น) แล้วค่อยเอ่ยชื่อ pattern ทีหลังสุด การใช้ pattern ในที่ที่ไม่มีปัญหาคือ over-engineering",
      )},
      { summary: [
        L("S: one reason to change. O: extend by adding code. L: subtypes must be drop-in replacements.", "S: มีเหตุผลเดียวที่ต้องแก้ · O: ขยายด้วยการเพิ่มโค้ด · L: subtype ต้องใช้แทนได้ทันที"),
        L("I: small interfaces. D: depend on interfaces and inject implementations.", "I: interface ขนาดเล็ก · D: พึ่งพา interface และ inject implementation เข้ามา"),
        L("Explain the problem and trade-off before naming a pattern.", "อธิบายปัญหาและข้อแลกเปลี่ยนก่อนเอ่ยชื่อ pattern"),
      ]},
    ],
  },
  {
    title: L("Creational: Factory, Builder, Singleton", "Creational: Factory, Builder, Singleton"),
    blocks: [
      { p: L(
        "**Creational** patterns are about how objects get created. Writing `new` everywhere couples code to specific classes and spreads complicated setup around. These three patterns put object creation in one place.",
        "pattern แบบ **creational** เกี่ยวกับวิธีสร้าง object การเขียน `new` ทุกที่ทำให้โค้ดผูกติดกับ class ตัวใดตัวหนึ่ง และกระจายการตั้งค่าที่ซับซ้อนไปทั่ว pattern ทั้งสามตัวนี้รวมการสร้าง object ไว้ที่เดียว",
      )},
      { h: L("Factory: hide which class gets created", "Factory: ซ่อนว่าจะสร้าง class ไหน") },
      { p: L(
        "**Problem:** callers need 'a notifier', but which class depends on configuration or input. If every caller writes its own `if (kind === \"email\") new EmailNotifier()`, adding SMS means hunting down every one. **Solution:** one function decides which class to create and returns it as the shared interface. Callers never mention concrete classes.",
        "**ปัญหา:** ผู้เรียกต้องการ 'ตัวส่งแจ้งเตือน' แต่ class ไหนขึ้นกับ config หรือ input ถ้าผู้เรียกทุกคนเขียน `if (kind === \"email\") new EmailNotifier()` เอง การเพิ่ม SMS จะต้องตามหาแก้ทุกจุด **วิธีแก้:** ให้ function เดียวตัดสินว่าจะสร้าง class ไหนแล้วคืนเป็น interface ที่ใช้ร่วมกัน ผู้เรียกจะไม่เอ่ยถึง class ตัวจริงเลย",
      )},
      { code: `interface Notifier { send(to: string, msg: string): Promise<void> }
class EmailNotifier implements Notifier { async send() { /* ... */ } }
class SmsNotifier   implements Notifier { async send() { /* ... */ } }

function createNotifier(kind: "email" | "sms"): Notifier {
  switch (kind) {
    case "email": return new EmailNotifier();
    case "sms":   return new SmsNotifier();
  }
}

const n = createNotifier(user.preference);   // the caller only knows Notifier` },
      { h: L("Builder: assemble a complex object step by step", "Builder: ประกอบ object ที่ซับซ้อนทีละขั้น") },
      { p: L(
        "**Problem:** an object has many optional settings, so the constructor becomes `new Request(url, \"POST\", null, headers, null, 5000, true)`, which nobody can read. **Solution:** a builder with one named method per setting, each returning the builder so calls can be chained, and a final `build()` that can validate the combination. You'll see this in HTTP clients, query builders, test data and Java's Lombok `@Builder`.",
        "**ปัญหา:** object มีค่าตั้งค่าที่ไม่บังคับจำนวนมาก constructor จึงกลายเป็น `new Request(url, \"POST\", null, headers, null, 5000, true)` ซึ่งไม่มีใครอ่านออก **วิธีแก้:** builder ที่มี method มีชื่อหนึ่งตัวต่อหนึ่งค่า แต่ละตัวคืน builder กลับมาเพื่อให้ต่อกันเป็นสายได้ และมี `build()` ตอนท้ายที่ตรวจความถูกต้องของการผสมได้ จะเห็นใน HTTP client, query builder, ข้อมูลสำหรับเทสต์ และ `@Builder` ของ Lombok ใน Java",
      )},
      { code: `const req = new RequestBuilder("https://api.x.dev")
  .method("POST")
  .header("Authorization", token)
  .json({ name: "Ada" })
  .timeout(5000)
  .build();` },
      { h: L("Singleton: exactly one instance", "Singleton: มี instance เดียวเท่านั้น") },
      { p: L(
        "**Problem:** some things should exist exactly once per process, like a database connection pool or a configuration object. The textbook singleton uses a private constructor and a static `getInstance()`. In JavaScript and TypeScript you rarely need that: a module is evaluated once and cached, so an exported instance is already a singleton.",
        "**ปัญหา:** บางอย่างควรมีแค่ตัวเดียวต่อ process เช่น connection pool ของ database หรือ object ของ config singleton แบบตำราใช้ constructor แบบ private และ method static `getInstance()` แต่ใน JavaScript และ TypeScript แทบไม่ต้องใช้ เพราะ module ถูกรันครั้งเดียวแล้ว cache ไว้ instance ที่ export ออกมาจึงเป็น singleton อยู่แล้ว",
      )},
      { code: `// db.ts — evaluated once; every importer gets the same object
export const db = new PrismaClient();` },
      { warn: L(
        "A singleton is global state in disguise. Any code can reach it, so you can't easily swap it in tests or tell what depends on it. Prefer creating one instance at startup and **injecting** it. Spring beans are singletons managed exactly this way.",
        "singleton คือ global state ที่แต่งตัวมา โค้ดไหนก็เข้าถึงได้ จึงสลับตอนเทสต์ได้ยาก และดูไม่ออกว่าอะไรพึ่งพามันอยู่ ควรสร้าง instance เดียวตอนเริ่มโปรแกรมแล้ว **inject** เข้าไปแทน bean ของ Spring ก็เป็น singleton ที่ถูกจัดการแบบนี้",
      )},
      { summary: [
        L("Factory: one place decides which class to create; callers use the interface.", "Factory: ที่เดียวตัดสินว่าจะสร้าง class ไหน และผู้เรียกใช้แค่ interface"),
        L("Builder: readable, chainable construction for objects with many options.", "Builder: สร้าง object ที่มีตัวเลือกมากแบบอ่านง่ายและต่อกันเป็นสายได้"),
        L("Singleton: one instance, but prefer injecting it over global access.", "Singleton: instance เดียว แต่ควร inject แทนการเข้าถึงแบบ global"),
      ]},
    ],
  },
  {
    title: L("Structural: Adapter, Decorator, Facade", "Structural: Adapter, Decorator, Facade"),
    blocks: [
      { p: L(
        "**Structural** patterns are about how objects fit together. All three here **wrap** something, but for different reasons: to change its interface (Adapter), to add behaviour (Decorator), or to simplify a whole subsystem (Facade). Telling them apart is a common interview question.",
        "pattern แบบ **structural** เกี่ยวกับการประกอบ object เข้าด้วยกัน ทั้งสามตัวในบทนี้ **ห่อ** บางอย่างไว้ แต่ด้วยเหตุผลต่างกัน: เพื่อเปลี่ยน interface (Adapter), เพื่อเพิ่มพฤติกรรม (Decorator) หรือเพื่อทำให้ระบบย่อยทั้งระบบใช้ง่ายขึ้น (Facade) การแยกความต่างของสามตัวนี้เป็นคำถามสัมภาษณ์ที่พบบ่อย",
      )},
      { h: L("Adapter: make one interface look like another", "Adapter: ทำให้ interface หนึ่งดูเหมือนอีกแบบ") },
      { p: L(
        "**Problem:** your code expects a `Payment` interface, but the Stripe SDK has a completely different shape, and you don't want Stripe types spread through your codebase. **Solution:** an adapter class implements **your** interface and translates each call into the third-party API. Switching to another provider means writing one new adapter.",
        "**ปัญหา:** โค้ดของเราต้องการ interface `Payment` แต่ SDK ของ Stripe มีหน้าตาต่างไปโดยสิ้นเชิง และเราไม่อยากให้ type ของ Stripe กระจายไปทั่วโค้ด **วิธีแก้:** class adapter ที่ implement interface **ของเรา** และแปลงแต่ละการเรียกไปเป็น API ของ third-party การเปลี่ยนไปใช้ผู้ให้บริการรายอื่นก็แค่เขียน adapter ใหม่ตัวเดียว",
      )},
      { code: `interface Payment { charge(cents: number): Promise<string> }

class StripeAdapter implements Payment {
  constructor(private stripe: Stripe) {}
  async charge(cents: number) {
    const r = await this.stripe.paymentIntents.create({ amount: cents, currency: "usd" });
    return r.id;
  }
}` },
      { h: L("Decorator: wrap an object to add behaviour", "Decorator: ห่อ object เพื่อเพิ่มพฤติกรรม") },
      { p: L(
        "**Problem:** you want caching, or logging, or retries, around a repository without editing it and without a class explosion like `CachedLoggingSqlRepo`. **Solution:** a decorator implements the **same** interface as the object it wraps, adds its behaviour, and delegates the real work to the inner object. Because it has the same interface, decorators stack in any combination.",
        "**ปัญหา:** ต้องการเพิ่ม cache, logging หรือ retry ให้ repository โดยไม่แก้ตัวมัน และไม่ให้เกิด class เต็มไปหมดอย่าง `CachedLoggingSqlRepo` **วิธีแก้:** decorator implement interface **เดียวกัน** กับ object ที่มันห่อ เพิ่มพฤติกรรมของตัวเอง แล้วส่งงานจริงต่อให้ object ข้างใน เพราะ interface เหมือนกัน decorator จึงซ้อนกันได้ทุกแบบ",
      )},
      { code: `class CachedRepo implements UserRepo {
  private cache = new Map<string, User>();
  constructor(private inner: UserRepo) {}
  async find(id: string) {
    if (!this.cache.has(id)) this.cache.set(id, await this.inner.find(id));
    return this.cache.get(id)!;
  }
}

const repo = new CachedRepo(new LoggingRepo(new SqlRepo()));   // stack them` },
      { h: L("Facade: one simple entry point to a messy subsystem", "Facade: ทางเข้าง่ายๆ ทางเดียวสู่ระบบย่อยที่ยุ่งเหยิง") },
      { p: L(
        "**Problem:** checking out involves inventory, payment, shipping and email, each with its own API and its own order of operations. If every controller does this itself, the steps get copied and drift apart. **Solution:** a facade exposes one method, `checkout(cart)`, and coordinates the subsystems behind it.",
        "**ปัญหา:** การ checkout เกี่ยวกับสต็อก, การชำระเงิน, การจัดส่ง และอีเมล แต่ละส่วนมี API และลำดับขั้นตอนของตัวเอง ถ้าทุก controller ทำเอง ขั้นตอนจะถูก copy ไปหลายที่แล้วค่อยๆ ไม่ตรงกัน **วิธีแก้:** facade เปิด method เดียวคือ `checkout(cart)` แล้วประสานระบบย่อยที่อยู่ข้างหลัง",
      )},
      { code: `class CheckoutFacade {
  async checkout(cart: Cart) {
    await this.inventory.reserve(cart);
    const id = await this.payment.charge(cart.total);
    await this.shipping.schedule(cart, id);
    await this.mail.sendReceipt(cart.user, id);
  }
}` },
      { tip: L(
        "Quick way to tell them apart: **Adapter** changes the interface. **Decorator** keeps the interface and adds behaviour. **Facade** offers a new, simpler interface over **several** objects.",
        "วิธีแยกแบบเร็ว: **Adapter** เปลี่ยน interface · **Decorator** คง interface เดิมแต่เพิ่มพฤติกรรม · **Facade** ให้ interface ใหม่ที่ง่ายกว่าครอบ object **หลายตัว**",
      )},
      { summary: [
        L("Adapter: wrap a third-party API in your own interface.", "Adapter: ห่อ API ของ third-party ด้วย interface ของเราเอง"),
        L("Decorator: same interface, extra behaviour, stackable.", "Decorator: interface เดิม เพิ่มพฤติกรรม และซ้อนกันได้"),
        L("Facade: one simple method that coordinates a subsystem.", "Facade: method เดียวที่ใช้ง่ายและประสานระบบย่อย"),
      ]},
    ],
  },
  {
    title: L("Behavioural: Strategy, Observer, Command", "Behavioral: Strategy, Observer, Command"),
    blocks: [
      { p: L(
        "**Behavioural** patterns are about how objects divide work and communicate. These three come up constantly in real code, often without people noticing: every callback you pass is a little Strategy, every event listener is an Observer, and every undo button is backed by Commands.",
        "pattern แบบ **behavioral** เกี่ยวกับการแบ่งงานและการสื่อสารระหว่าง object ทั้งสามตัวนี้โผล่ในโค้ดจริงตลอด บ่อยครั้งโดยที่คนไม่ทันสังเกต callback ทุกตัวที่ส่งเข้าไปคือ Strategy เล็กๆ, event listener ทุกตัวคือ Observer และปุ่ม undo ทุกปุ่มมี Command อยู่ข้างหลัง",
      )},
      { h: L("Strategy: swap an algorithm at runtime", "Strategy: สลับ algorithm ตอน runtime") },
      { p: L(
        "**Problem:** pricing rules keep growing (regular, member, Black Friday, coupon), and they're all in one `if/else` chain that every new rule has to edit. **Solution:** make each rule its own function or class with the same signature, and pass the chosen one in. A new rule is new code, with no edits to existing code: open/closed in practice. In TypeScript a strategy is often just a function.",
        "**ปัญหา:** กฎการคิดราคาเพิ่มขึ้นเรื่อยๆ (ปกติ, สมาชิก, Black Friday, คูปอง) และอยู่ใน `if/else` สายเดียวที่ต้องแก้ทุกครั้งที่มีกฎใหม่ **วิธีแก้:** ทำให้แต่ละกฎเป็น function หรือ class ของตัวเองที่มี signature เหมือนกัน แล้วส่งตัวที่เลือกเข้าไป กฎใหม่คือโค้ดใหม่ ไม่ต้องแก้โค้ดเดิม นี่คือหลัก open/closed ในทางปฏิบัติ ใน TypeScript strategy มักเป็นแค่ function",
      )},
      { code: `type PricingStrategy = (base: number) => number;

const regular: PricingStrategy     = (b) => b;
const blackFriday: PricingStrategy = (b) => b * 0.7;

function total(items: number[], pricing: PricingStrategy) {
  return items.reduce((sum, p) => sum + pricing(p), 0);
}

total([100, 200], blackFriday);   // 210` },
      { h: L("Observer: notify subscribers when something happens", "Observer: แจ้งผู้ติดตามเมื่อมีเหตุการณ์") },
      { p: L(
        "**Problem:** when a user signs up, you need to send a welcome email, create a trial and log an analytics event. If the signup code calls all of these directly, it depends on everything and grows with every new feature. **Solution:** the signup code **publishes** a `signup` event, and each feature **subscribes** to it independently. The publisher doesn't know or care who's listening.",
        "**ปัญหา:** เมื่อผู้ใช้สมัครสมาชิก ต้องส่งอีเมลต้อนรับ สร้างช่วงทดลองใช้ และบันทึก event ของ analytics ถ้าโค้ดสมัครสมาชิกเรียกทุกอย่างเอง มันจะพึ่งพาทุกอย่างและยาวขึ้นทุกครั้งที่มี feature ใหม่ **วิธีแก้:** โค้ดสมัครสมาชิก **publish** event `signup` แล้วแต่ละ feature **subscribe** แยกกันเอง ผู้ publish ไม่รู้และไม่สนว่าใครฟังอยู่",
      )},
      { code: `class EventBus<T> {
  private handlers = new Set<(e: T) => void>();

  subscribe(h: (e: T) => void) {
    this.handlers.add(h);
    return () => this.handlers.delete(h);     // call this to unsubscribe
  }

  publish(e: T) {
    this.handlers.forEach((h) => h(e));
  }
}

bus.subscribe((u) => sendWelcomeEmail(u));
bus.subscribe((u) => startTrial(u));
bus.publish(newUser);` },
      { warn: L(
        "Always unsubscribe when the listener goes away, such as a destroyed component. Otherwise the bus keeps a reference to it forever: a memory leak, and handlers that run on dead objects.",
        "ต้อง unsubscribe เสมอเมื่อผู้ฟังหายไป เช่น component ที่ถูกทำลาย ไม่งั้น bus จะถือ reference ไว้ตลอดไป ทำให้ memory รั่วและ handler ทำงานกับ object ที่ตายไปแล้ว",
      )},
      { h: L("Command: turn a request into an object", "Command: เปลี่ยนคำสั่งให้เป็น object") },
      { p: L(
        "**Problem:** you need undo/redo, or to queue actions, retry them or log them. A plain method call disappears once it runs. **Solution:** wrap each action in an object with `execute()` and `undo()`. Now actions can be stored in a history stack, sent to a queue, replayed or reversed.",
        "**ปัญหา:** ต้องการ undo/redo หรือต้องการเข้าคิว retry หรือบันทึก action การเรียก method ธรรมดาหายไปทันทีที่ทำงานเสร็จ **วิธีแก้:** ห่อแต่ละ action ไว้ใน object ที่มี `execute()` และ `undo()` ตอนนี้ action เก็บใน stack ประวัติได้ ส่งเข้าคิวได้ เล่นซ้ำหรือย้อนกลับได้",
      )},
      { code: `interface Command { execute(): void; undo(): void }

class AddText implements Command {
  constructor(private doc: Doc, private text: string) {}
  execute() { this.doc.append(this.text); }
  undo()    { this.doc.removeLast(this.text.length); }
}

const history: Command[] = [];
function run(c: Command) { c.execute(); history.push(c); }
function undo() { history.pop()?.undo(); }` },
      { summary: [
        L("Strategy: interchangeable algorithms behind one signature; it replaces growing if/else chains.", "Strategy: algorithm ที่สลับกันได้ภายใต้ signature เดียว ใช้แทน if/else ที่ยาวขึ้นเรื่อยๆ"),
        L("Observer: publish events and let features subscribe; always unsubscribe.", "Observer: publish event แล้วให้ feature ต่างๆ subscribe และต้อง unsubscribe เสมอ"),
        L("Command: actions as objects, enabling undo, queues and retries.", "Command: action ที่เป็น object ทำให้ undo, เข้าคิว และ retry ได้"),
      ]},
    ],
  },
  {
    title: L("Backend patterns you will be asked about", "Pattern ฝั่ง backend ที่มักถูกถาม"),
    blocks: [
      { p: L(
        "Beyond the classic Gang of Four patterns, backend interviews ask about patterns for structuring services and surviving failures in distributed systems. Here are the ones that come up most, each with the problem it solves.",
        "นอกจาก pattern คลาสสิกของ Gang of Four แล้ว การสัมภาษณ์ backend ยังถามถึง pattern สำหรับจัดโครงสร้าง service และรับมือกับความล้มเหลวในระบบกระจาย นี่คือตัวที่ถูกถามบ่อยที่สุด พร้อมปัญหาที่แต่ละตัวแก้",
      )},
      { h: L("Structuring a service", "การจัดโครงสร้าง service") },
      { list: [
        L("**Repository:** hides data access behind a collection-like interface (`findById`, `save`), so business code doesn't contain SQL and can be tested with an in-memory fake. Spring Data repositories are an example.", "**Repository:** ซ่อนการเข้าถึงข้อมูลไว้หลัง interface ที่ใช้เหมือน collection (`findById`, `save`) โค้ดธุรกิจจึงไม่มี SQL และทดสอบด้วยของปลอมใน memory ได้ repository ของ Spring Data เป็นตัวอย่าง"),
        L("**Service layer:** business rules live in services. Controllers only translate HTTP in and out, and repositories only store data. Then the same rule works from an API, a CLI or a queue consumer.", "**Service layer:** กฎทางธุรกิจอยู่ใน service controller แค่แปลง HTTP เข้าออก และ repository แค่เก็บข้อมูล กฎเดียวกันจึงใช้ได้ทั้งจาก API, CLI หรือ consumer ของคิว"),
        L("**DTO (data transfer object):** a type shaped for one boundary, such as an API response. It stops internal fields, like password hashes, from leaking, and lets the API and the database change independently.", "**DTO (data transfer object):** type ที่ออกแบบสำหรับขอบเขตหนึ่ง เช่น response ของ API ป้องกันไม่ให้ field ภายในอย่าง password hash หลุดออกไป และให้ API กับ database เปลี่ยนแปลงแยกกันได้"),
        L("**Middleware (chain of responsibility):** cross-cutting concerns such as auth, logging and rate limiting run as a pipeline before the handler. Each step either passes the request on or stops it.", "**Middleware (chain of responsibility):** เรื่องที่ตัดผ่านทุกส่วน เช่น auth, logging, rate limit ทำงานเป็น pipeline ก่อนถึง handler แต่ละขั้นจะส่ง request ต่อหรือหยุดมันไว้"),
      ]},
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
      { h: L("Transactional outbox", "Transactional outbox") },
      { p: L(
        "**Problem:** you save an order and publish an `OrderPlaced` message. If the database commit succeeds but publishing fails, or the other way round, the two disagree forever. **Solution:** in the **same database transaction** as the order, insert the event into an `outbox` table. A separate process reads the outbox and publishes the events, retrying until they're delivered. The database write and the message can no longer disagree.",
        "**ปัญหา:** เราบันทึก order และ publish message `OrderPlaced` ถ้า commit database สำเร็จแต่ publish ล้มเหลว หรือกลับกัน ทั้งสองจะไม่ตรงกันตลอดไป **วิธีแก้:** ใน **transaction เดียวกัน** กับ order ให้ insert event ลงตาราง `outbox` แล้วให้ process แยกอีกตัวอ่าน outbox และ publish event พร้อม retry จนกว่าจะส่งถึง การเขียน database กับ message จึงไม่มีทางไม่ตรงกันอีก",
      )},
      { summary: [
        L("Repository hides storage; the service layer holds business rules; DTOs shape boundaries.", "Repository ซ่อนการเก็บข้อมูล, service layer เก็บกฎธุรกิจ และ DTO กำหนดหน้าตาข้อมูลที่ขอบเขต"),
        L("Middleware = a pipeline of cross-cutting checks.", "Middleware = pipeline ของการตรวจที่ตัดผ่านทุกส่วน"),
        L("Retry with backoff + jitter, only for idempotent operations; a circuit breaker fails fast.", "retry ด้วย backoff + jitter เฉพาะงานที่ idempotent และ circuit breaker ทำให้ fail ทันที"),
        L("Outbox: write the event in the same transaction, publish it later.", "Outbox: เขียน event ใน transaction เดียวกัน แล้ว publish ทีหลัง"),
      ]},
    ],
  },
  {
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
