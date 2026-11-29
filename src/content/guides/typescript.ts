import { L, type Lesson } from "../types";

export const lessons: Lesson[] = [
  {
    title: L("Basic types & inference", "Type พื้นฐาน และ inference"),
    blocks: [
      { p: L(
        "TypeScript is JavaScript with a type checker in front of it. The types exist only while you write and compile the code; the browser or Node runs plain JavaScript with every type erased. So TypeScript catches mistakes earlier, but it never changes what your program does at runtime.",
        "TypeScript คือ JavaScript ที่มีตัวตรวจ type อยู่ข้างหน้า type มีอยู่แค่ตอนเขียนและ compile เท่านั้น browser หรือ Node รัน JavaScript ธรรมดาที่ถูกลบ type ออกหมดแล้ว TypeScript จึงช่วยจับข้อผิดพลาดได้เร็วขึ้น แต่ไม่ได้เปลี่ยนพฤติกรรมของโปรแกรมตอน runtime",
      )},
      { h: L("Let inference do the work", "ปล่อยให้ inference ทำงาน") },
      { p: L(
        "You rarely need to write a type on a local variable. TypeScript **infers** it from the value. Note the difference between `let` and `const`: a `const` string can never change, so its type is the exact text (a **literal type**), not just `string`.",
        "ตัวแปร local แทบไม่ต้องเขียน type เอง TypeScript จะ **infer** จากค่าที่ใส่ ให้สังเกตความต่างระหว่าง `let` กับ `const` string ที่เป็น `const` เปลี่ยนค่าไม่ได้ type ของมันจึงเป็นข้อความนั้นเป๊ะๆ (**literal type**) ไม่ใช่แค่ `string`",
      )},
      { code: `let count = 0;          // number
const name = "Ada";     // "Ada"  (a literal type, because const)
let ids: number[] = [1, 2];
let pair: [string, number] = ["age", 31];   // a tuple: fixed length and types` },
      { p: L(
        "Where you **should** write types is on function parameters. TypeScript cannot guess what callers will pass. Return types are usually inferred, but writing them on exported functions makes mistakes show up at the function instead of at every caller.",
        "จุดที่ **ควร** เขียน type คือ parameter ของ function เพราะ TypeScript เดาไม่ได้ว่าคนเรียกจะส่งอะไรมา ส่วน return type ปกติ infer ได้ แต่ถ้าเขียนไว้ใน function ที่ export จะทำให้ error ไปโผล่ที่ตัว function แทนที่จะโผล่ทุกจุดที่เรียกใช้",
      )},
      { code: `function add(a: number, b: number): number {
  return a + b;
}
const double = (n: number) => n * 2;   // return type inferred as number` },
      { h: L("any, unknown and never", "any, unknown และ never") },
      { p: L(
        "These three special types come up in interviews all the time. `any` switches checking off completely: anything goes, and mistakes slip through. `unknown` also accepts anything, but you must check what it is before using it, so it is the safe choice for data you don't control. `never` is the type of something that can't happen, like a function that always throws.",
        "type พิเศษ 3 ตัวนี้ถูกถามในสัมภาษณ์บ่อยมาก `any` ปิดการตรวจทั้งหมด ทำอะไรก็ได้ และข้อผิดพลาดจะหลุดไป `unknown` รับได้ทุกอย่างเหมือนกัน แต่ต้องเช็กก่อนว่าเป็นอะไรถึงจะใช้ได้ จึงเป็นตัวเลือกที่ปลอดภัยสำหรับข้อมูลที่เราควบคุมไม่ได้ ส่วน `never` คือ type ของสิ่งที่เกิดขึ้นไม่ได้ เช่น function ที่ throw ทุกครั้ง",
      )},
      { code: `let a: any = JSON.parse(raw);
a.foo.bar();                    // compiles, may crash at runtime

let u: unknown = JSON.parse(raw);
u.toUpperCase();                // error: check it first
if (typeof u === "string") u.toUpperCase();   // OK

function fail(msg: string): never {
  throw new Error(msg);
}` },
      { tip: L(
        "Always turn on `\"strict\": true` in tsconfig. Among other things it enables `strictNullChecks`, so a value that might be `null` or `undefined` must be checked before use. Without it, TypeScript misses the most common bug in JavaScript.",
        "เปิด `\"strict\": true` ใน tsconfig เสมอ มันจะเปิด `strictNullChecks` ด้วย ค่าที่อาจเป็น `null` หรือ `undefined` จึงต้องเช็กก่อนใช้ ถ้าไม่เปิด TypeScript จะพลาดบั๊กที่พบบ่อยที่สุดใน JavaScript",
      )},
      { summary: [
        L("Types are erased at compile time; they never change runtime behaviour.", "type ถูกลบตอน compile และไม่เปลี่ยนพฤติกรรมตอน runtime"),
        L("Annotate parameters and exported APIs; let local variables be inferred.", "ใส่ type ที่ parameter และ API ที่ export ส่วนตัวแปร local ปล่อยให้ infer"),
        L("Prefer `unknown` over `any` for outside data. `never` means 'cannot happen'.", "ใช้ `unknown` แทน `any` กับข้อมูลภายนอก `never` แปลว่า 'เกิดขึ้นไม่ได้'"),
        L("Turn on `strict`.", "เปิด `strict`"),
      ]},
    ],
  },
  {
    title: L("Object types: interface & type", "Object type: interface และ type"),
    blocks: [
      { p: L(
        "Most of the types you write describe objects: a user, an API response, component props. TypeScript gives you two ways to name an object shape, `interface` and `type`. This lesson shows both, how to combine them, and the rule TypeScript uses to decide whether two shapes are compatible.",
        "type ส่วนใหญ่ที่เราเขียนใช้อธิบาย object เช่น user, response ของ API หรือ props ของ component TypeScript มีสองวิธีในการตั้งชื่อหน้าตา object คือ `interface` และ `type` บทนี้แสดงทั้งสองแบบ วิธีรวมกัน และกฎที่ TypeScript ใช้ตัดสินว่าสองหน้าตาใช้แทนกันได้หรือไม่",
      )},
      { h: L("Describing an object", "การอธิบาย object") },
      { p: L(
        "A `?` after a field name makes it optional, so its type becomes `string | undefined`. `readonly` stops reassignment after creation (at compile time only).",
        "`?` หลังชื่อ field ทำให้ field นั้นไม่บังคับ type ของมันจึงเป็น `string | undefined` ส่วน `readonly` ห้ามแก้ค่าหลังสร้าง (ตรวจแค่ตอน compile)",
      )},
      { code: `interface User {
  id: number;
  name: string;
  email?: string;            // optional
  readonly createdAt: Date;  // can't be reassigned
}

type Point = { x: number; y: number };   // the same idea with 'type'` },
      { h: L("Combining shapes", "การรวมหน้าตา object") },
      { p: L(
        "An `interface` grows with `extends`. A `type` combines with `&` (an **intersection**: it must have both shapes). Only `type` can name a **union**, such as an ID that is either a string or a number.",
        "`interface` ขยายด้วย `extends` ส่วน `type` รวมกันด้วย `&` (**intersection**: ต้องมีครบทั้งสองหน้าตา) และมีแค่ `type` ที่ตั้งชื่อให้ **union** ได้ เช่น ID ที่เป็น string หรือ number",
      )},
      { code: `interface Admin extends User { role: "admin" }
type Staff = User & { team: string };
type ID = string | number;` },
      { p: L(
        "For objects used as dictionaries, with keys you don't know ahead of time, use `Record<K, V>` or an index signature.",
        "ถ้าใช้ object เป็น dictionary ที่ไม่รู้ key ล่วงหน้า ให้ใช้ `Record<K, V>` หรือ index signature",
      )},
      { code: `type Scores = Record<string, number>;
const s: { [key: string]: number } = {};   // the same thing, longer` },
      { h: L("Which one should I use?", "ควรใช้ตัวไหน?") },
      { list: [
        L("Use `interface` for object shapes that other code may extend, such as props or public models. Interfaces with the same name merge together, which libraries use for plug-ins.", "ใช้ `interface` กับหน้าตา object ที่โค้ดอื่นอาจ extend เช่น props หรือ model สาธารณะ interface ชื่อเดียวกันจะ merge รวมกัน ซึ่ง library ใช้ทำ plug-in"),
        L("Use `type` for everything else: unions, tuples, function types and mapped types.", "ใช้ `type` กับอย่างอื่นทั้งหมด: union, tuple, type ของ function และ mapped type"),
        L("In an interview, say both work for objects and you would follow the codebase convention.", "ตอนสัมภาษณ์ ตอบว่าใช้กับ object ได้ทั้งคู่ และจะทำตาม convention ของโปรเจกต์"),
      ]},
      { h: L("Structural typing", "Structural typing") },
      { p: L(
        "TypeScript compares types by their **shape**, not their name. If an object has every field a type asks for, it fits, even if it was never declared with that type. This is different from Java, where a class must explicitly `implements` an interface.",
        "TypeScript เปรียบเทียบ type จาก **หน้าตา** ไม่ใช่จากชื่อ ถ้า object มี field ครบตามที่ type ต้องการ ก็ใช้ได้ แม้ไม่เคยประกาศว่าเป็น type นั้น ซึ่งต่างจาก Java ที่ class ต้องเขียน `implements` interface ชัดๆ",
      )},
      { code: `interface Named { name: string }
const dog = { name: "Rex", legs: 4 };
const n: Named = dog;   // OK: dog has a name, the extra field is fine` },
      { summary: [
        L("`?` makes a field optional; `readonly` blocks reassignment at compile time.", "`?` ทำให้ field ไม่บังคับ `readonly` ห้ามแก้ค่าตอน compile"),
        L("`extends` for interfaces, `&` for types; only `type` can name a union.", "`extends` สำหรับ interface, `&` สำหรับ type และมีแค่ `type` ที่ตั้งชื่อ union ได้"),
        L("TypeScript is structural: matching shape is enough.", "TypeScript เป็น structural: หน้าตาตรงกันก็พอ"),
      ]},
    ],
  },
  {
    title: L("Unions & narrowing", "Union และการ narrowing"),
    blocks: [
      { p: L(
        "A union type says a value is **one of several** types. Real data is full of these: a response that is either success or error, an ID that is a string or a number, a field that might be missing. Before you use such a value, you have to **narrow** it: prove to TypeScript which case you are in. This lesson covers the narrowing tools and the operators for handling `null` safely.",
        "union type บอกว่าค่าหนึ่งเป็น **อย่างใดอย่างหนึ่ง** ในหลาย type ข้อมูลจริงเต็มไปด้วยแบบนี้ เช่น response ที่สำเร็จหรือ error, ID ที่เป็น string หรือ number, field ที่อาจไม่มี ก่อนใช้ค่าพวกนี้ต้อง **narrow** คือพิสูจน์ให้ TypeScript เห็นว่าอยู่ในกรณีไหน บทนี้สอนเครื่องมือ narrowing และ operator สำหรับจัดการ `null` อย่างปลอดภัย",
      )},
      { h: L("Basic narrowing", "Narrowing พื้นฐาน") },
      { p: L(
        "Inside an `if` that checks the type, TypeScript knows the narrower type. `typeof` works for primitives, `instanceof` for classes, and `in` checks whether a property exists.",
        "ภายใน `if` ที่เช็ก type, TypeScript จะรู้ type ที่แคบลง `typeof` ใช้กับ primitive, `instanceof` ใช้กับ class และ `in` เช็กว่ามี property นั้นหรือไม่",
      )},
      { code: `function format(id: string | number) {
  if (typeof id === "string") return id.toUpperCase();  // id: string here
  return id.toFixed(0);                                 // id: number here
}

if (err instanceof Error) console.log(err.message);
if ("email" in user) send(user.email);` },
      { h: L("Discriminated unions", "Discriminated union") },
      { p: L(
        "The most useful pattern: give every case a shared field with a unique literal value, often called `kind` or `type`. A `switch` on that field narrows each branch. Adding a `never` check in `default` means that if someone adds a new case later, the compiler will point at every switch that forgot it.",
        "รูปแบบที่มีประโยชน์ที่สุด: ให้ทุกกรณีมี field ร่วมที่มีค่า literal ไม่ซ้ำกัน มักชื่อ `kind` หรือ `type` แล้ว `switch` บน field นั้นจะ narrow ให้ทุก branch ถ้าใส่การเช็ก `never` ใน `default` เมื่อมีคนเพิ่มกรณีใหม่ภายหลัง compiler จะชี้ทุก switch ที่ลืมจัดการ",
      )},
      { code: `type Shape =
  | { kind: "circle"; r: number }
  | { kind: "rect"; w: number; h: number };

function area(s: Shape): number {
  switch (s.kind) {
    case "circle": return Math.PI * s.r ** 2;   // s.r exists here
    case "rect":   return s.w * s.h;            // s.w and s.h exist here
    default: {
      const _exhaustive: never = s;   // error if a case is missing
      return _exhaustive;
    }
  }
}` },
      { h: L("Handling null and undefined", "การจัดการ null และ undefined") },
      { p: L(
        "Optional chaining `?.` stops and returns `undefined` if the left side is null or undefined, instead of crashing. Nullish coalescing `??` supplies a fallback only for null or undefined. Compare it with `||`, which also replaces `0`, `\"\"` and `false`, and that is usually a bug for numbers.",
        "optional chaining `?.` หยุดและคืน `undefined` ถ้าทางซ้ายเป็น null หรือ undefined แทนที่จะ crash ส่วน nullish coalescing `??` ใช้ค่าสำรองเฉพาะเมื่อเป็น null หรือ undefined ต่างจาก `||` ที่แทนค่า `0`, `\"\"` และ `false` ด้วย ซึ่งมักเป็นบั๊กเมื่อใช้กับตัวเลข",
      )},
      { code: `const city = user.address?.city;      // undefined if there is no address
const port = config.port ?? 3000;     // 0 stays 0
const count = input || 10;            // 0 becomes 10 — probably not what you meant

const el = document.getElementById("app")!;   // '!' = "trust me, it's not null"` },
      { warn: L(
        "The `!` non-null assertion turns the check off, and if you're wrong it crashes at runtime. Use it only when you are certain, and prefer a real `if` check.",
        "`!` (non-null assertion) ปิดการตรวจ ถ้าเราคิดผิดจะ crash ตอน runtime ใช้เมื่อมั่นใจจริงๆ เท่านั้น และควรใช้ `if` เช็กจริงมากกว่า",
      )},
      { h: L("Custom type guards", "Type guard ที่เขียนเอง") },
      { p: L(
        "When the check is more complex, write a function whose return type is `x is SomeType`. When it returns true, TypeScript narrows the argument at the call site.",
        "ถ้าการเช็กซับซ้อนกว่านั้น ให้เขียน function ที่มี return type เป็น `x is SomeType` เมื่อมันคืน true, TypeScript จะ narrow argument ที่จุดเรียก",
      )},
      { code: `function isUser(x: unknown): x is User {
  return typeof x === "object" && x !== null && "id" in x;
}

if (isUser(data)) data.name;   // data: User here` },
      { summary: [
        L("Narrow unions with `typeof`, `instanceof`, `in`, or a tag field.", "narrow union ด้วย `typeof`, `instanceof`, `in` หรือ field ที่เป็น tag"),
        L("Discriminated union + `switch` + `never` in default = exhaustive checks.", "discriminated union + `switch` + `never` ใน default = ตรวจครบทุกกรณี"),
        L("Use `?.` and `??`; `||` also replaces 0 and empty strings.", "ใช้ `?.` และ `??` ส่วน `||` แทนค่า 0 และ string ว่างด้วย"),
        L("`x is T` return types create your own guards.", "return type `x is T` ใช้สร้าง guard เอง"),
      ]},
    ],
  },
  {
    title: L("Generics", "Generic"),
    blocks: [
      { p: L(
        "Suppose you write a function that returns the first item of an array. With `any`, you lose the type: whatever goes in, `any` comes out. A **generic** is a type parameter, a placeholder that is filled in when the function is called. You write the function once and it keeps the exact type for every caller.",
        "สมมติเราเขียน function ที่คืนตัวแรกของ array ถ้าใช้ `any` จะเสีย type ไป ใส่อะไรเข้าไปก็ได้ `any` ออกมา **generic** คือ parameter ของ type เป็นที่ว่างที่จะถูกเติมตอนเรียก function เราเขียน function ครั้งเดียว และมันคง type ที่ถูกต้องให้ทุกคนที่เรียก",
      )},
      { h: L("A first generic function", "Generic function แรก") },
      { p: L(
        "`<T>` declares the type parameter. When you call `first([1, 2])`, TypeScript sees an array of numbers and fills in `T = number` for you.",
        "`<T>` ประกาศ type parameter เมื่อเรียก `first([1, 2])`, TypeScript เห็นว่าเป็น array ของ number จึงเติม `T = number` ให้",
      )},
      { code: `function first<T>(xs: T[]): T | undefined {
  return xs[0];
}
first([1, 2]);      // number | undefined
first(["a"]);       // string | undefined` },
      { h: L("Constraints with extends", "การจำกัดด้วย extends") },
      { p: L(
        "Sometimes you need to know something about `T`. `T extends { length: number }` means 'any type, as long as it has a numeric `length`'. Strings and arrays both qualify.",
        "บางครั้งเราต้องรู้บางอย่างเกี่ยวกับ `T` `T extends { length: number }` แปลว่า 'type อะไรก็ได้ ขอแค่มี `length` ที่เป็นตัวเลข' ทั้ง string และ array จึงใช้ได้",
      )},
      { code: `function longest<T extends { length: number }>(a: T, b: T): T {
  return a.length >= b.length ? a : b;
}
longest("abc", "de");      // "abc"
longest([1], [1, 2]);      // [1, 2]
longest(1, 2);             // error: number has no length` },
      { h: L("keyof and indexed access", "keyof และ indexed access") },
      { p: L(
        "`keyof T` is the union of a type's keys. Combined with a second type parameter, it lets you write a function that reads a property and returns exactly that property's type. `T[K]` means 'the type of property K in T'.",
        "`keyof T` คือ union ของ key ทั้งหมดใน type เมื่อใช้คู่กับ type parameter ตัวที่สอง จะเขียน function ที่อ่าน property แล้วคืน type ของ property นั้นได้ตรงๆ `T[K]` แปลว่า 'type ของ property K ใน T'",
      )},
      { code: `function pluck<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}
pluck(user, "name");    // string
pluck(user, "age");     // error if User has no "age"` },
      { h: L("Generic types", "Generic type") },
      { p: L(
        "Types can take parameters too. This is how you describe wrappers, such as an API response whose `data` changes per endpoint.",
        "type ก็รับ parameter ได้ ใช้อธิบาย wrapper เช่น response ของ API ที่ `data` เปลี่ยนไปตาม endpoint",
      )},
      { code: `interface ApiResponse<T> {
  data: T;
  error?: string;
}
type UserRes = ApiResponse<User>;
type ListRes = ApiResponse<User[]>;` },
      { summary: [
        L("A generic is a type parameter filled in at the call site; it keeps types where `any` loses them.", "generic คือ type parameter ที่ถูกเติมตอนเรียก มันคง type ไว้ในจุดที่ `any` ทำหาย"),
        L("`T extends X` constrains what T can be.", "`T extends X` จำกัดว่า T เป็นอะไรได้บ้าง"),
        L("`K extends keyof T` + `T[K]` gives typed property access.", "`K extends keyof T` + `T[K]` ทำให้อ่าน property ได้แบบมี type"),
      ]},
    ],
  },
  {
    title: L("Utility types & handy tricks", "Utility type และเทคนิคที่ใช้บ่อย"),
    blocks: [
      { p: L(
        "TypeScript ships with **utility types** that build new types from existing ones. Instead of writing a second `User` type where every field is optional, you write `Partial<User>`. Knowing these saves a lot of duplicated code, and interviewers like asking about them.",
        "TypeScript มี **utility type** ติดมาให้ ใช้สร้าง type ใหม่จาก type เดิม แทนที่จะเขียน `User` อีกตัวที่ทุก field ไม่บังคับ ก็เขียน `Partial<User>` ได้เลย การรู้จักพวกนี้ช่วยลดโค้ดซ้ำได้มาก และผู้สัมภาษณ์ชอบถาม",
      )},
      { h: L("Reshaping object types", "ปรับหน้าตา object type") },
      { code: `type Draft   = Partial<User>;             // every field optional (e.g. a PATCH body)
type Full    = Required<User>;            // every field required
type Preview = Pick<User, "id" | "name">; // keep only these fields
type NoEmail = Omit<User, "email">;       // drop these fields
type Frozen  = Readonly<User>;            // every field readonly` },
      { h: L("Types from functions", "type จาก function") },
      { p: L(
        "You can pull types out of existing functions, which keeps them in sync automatically when the function changes. `typeof fn` gives the function's type; `ReturnType` and `Parameters` take it apart. `Awaited` unwraps a Promise.",
        "ดึง type ออกมาจาก function ที่มีอยู่ได้ ทำให้ type ตรงกับ function อัตโนมัติเมื่อ function เปลี่ยน `typeof fn` ให้ type ของ function ส่วน `ReturnType` และ `Parameters` แยกส่วนประกอบของมัน และ `Awaited` แกะ Promise ออก",
      )},
      { code: `type R = ReturnType<typeof fetchUser>;   // Promise<User>
type U = Awaited<R>;                      // User
type P = Parameters<typeof add>;          // [number, number]` },
      { h: L("as const", "as const") },
      { p: L(
        "`as const` tells TypeScript a value will never change, so it keeps the exact literal types. A common trick is to define a list of options once as an array and derive the union type from it, so the runtime list and the type can never drift apart.",
        "`as const` บอก TypeScript ว่าค่านี้จะไม่เปลี่ยน มันจึงเก็บ literal type แบบเป๊ะๆ ไว้ เทคนิคที่ใช้บ่อยคือประกาศรายการตัวเลือกครั้งเดียวเป็น array แล้วดึง union type ออกมาจากมัน ทำให้ list ตอน runtime กับ type ไม่มีวันไม่ตรงกัน",
      )},
      { code: `const ROLES = ["user", "admin"] as const;
type Role = (typeof ROLES)[number];   // "user" | "admin"

ROLES.includes(input);                // usable at runtime too` },
      { h: L("satisfies", "satisfies") },
      { p: L(
        "Annotating `const theme: Record<string, string>` checks the object but throws away the specific keys. `satisfies` checks the object against the type **and** keeps its precise inferred type, so `theme.bg` still autocompletes.",
        "ถ้าเขียน `const theme: Record<string, string>` จะตรวจ object ได้ แต่ทิ้ง key เฉพาะไป `satisfies` ตรวจ object กับ type **และ** เก็บ type ที่ infer ได้แบบละเอียดไว้ `theme.bg` จึงยัง autocomplete ได้",
      )},
      { code: `const theme = {
  bg: "#fff",
  fg: "#000",
} satisfies Record<string, string>;

theme.bg;     // OK, known key
theme.oops;   // error` },
      { h: L("Mapped and conditional types", "Mapped type และ conditional type") },
      { p: L(
        "The built-in utilities are written with two features you can use yourself. A **mapped type** loops over keys (`[K in keyof T]`). A **conditional type** is an if/else for types (`T extends X ? A : B`), and `infer` captures part of a type.",
        "utility ที่ติดมาเขียนด้วยสองความสามารถที่เราใช้เองได้ **mapped type** วนผ่าน key (`[K in keyof T]`) ส่วน **conditional type** คือ if/else ของ type (`T extends X ? A : B`) และ `infer` ใช้จับบางส่วนของ type",
      )},
      { code: `type Nullable<T> = { [K in keyof T]: T[K] | null };
type IsString<T> = T extends string ? true : false;
type ElementOf<T> = T extends (infer E)[] ? E : never;   // ElementOf<number[]> = number` },
      { tip: L(
        "Prefer a union of string literals (`type Status = \"open\" | \"closed\"`) to `enum`. A union has no runtime code, matches JSON directly, and works with everything above.",
        "ใช้ union ของ string literal (`type Status = \"open\" | \"closed\"`) แทน `enum` จะดีกว่า เพราะไม่มีโค้ดตอน runtime ตรงกับ JSON โดยตรง และใช้ร่วมกับทุกอย่างข้างบนได้",
      )},
      { summary: [
        L("Partial, Required, Pick, Omit and Readonly reshape object types.", "Partial, Required, Pick, Omit และ Readonly ใช้ปรับหน้าตา object type"),
        L("ReturnType, Parameters and Awaited derive types from functions.", "ReturnType, Parameters และ Awaited ดึง type ออกจาก function"),
        L("`as const` keeps literal types; `satisfies` checks without widening.", "`as const` เก็บ literal type ส่วน `satisfies` ตรวจโดยไม่ทำให้ type กว้างขึ้น"),
        L("Prefer string literal unions to enums.", "ใช้ union ของ string literal แทน enum"),
      ]},
    ],
  },
  {
    title: L("Classes & async", "Class และ async"),
    blocks: [
      { p: L(
        "TypeScript classes are JavaScript classes with access modifiers and typed fields. Most TypeScript backends (NestJS, Express services, repositories) use them, and almost every program uses `async`/`await`. This lesson covers both, plus one important limit of `as`.",
        "class ใน TypeScript คือ class ของ JavaScript ที่เพิ่ม access modifier และ field ที่มี type backend ที่เขียนด้วย TypeScript ส่วนใหญ่ (NestJS, service ใน Express, repository) ใช้ class และแทบทุกโปรแกรมใช้ `async`/`await` บทนี้สอนทั้งสองเรื่อง พร้อมข้อจำกัดสำคัญของ `as`",
      )},
      { h: L("Classes", "Class") },
      { p: L(
        "`private` hides a field from code outside the class (at compile time; use `#field` for real runtime privacy). A **parameter property** (`public readonly owner` inside the constructor's parentheses) declares and assigns a field in one go. Returning `this` lets callers chain method calls.",
        "`private` ซ่อน field จากโค้ดนอก class (ตรวจตอน compile ถ้าต้องการซ่อนจริงตอน runtime ให้ใช้ `#field`) ส่วน **parameter property** (`public readonly owner` ในวงเล็บของ constructor) ประกาศและกำหนดค่า field ในขั้นตอนเดียว และการคืน `this` ทำให้คนเรียกต่อ method เป็นสายได้",
      )},
      { code: `class Account {
  private balance = 0;
  constructor(public readonly owner: string) {}   // declares this.owner

  deposit(amount: number): this {
    if (amount <= 0) throw new Error("amount must be positive");
    this.balance += amount;
    return this;
  }

  get total() {          // a getter: read as acc.total, no ()
    return this.balance;
  }
}

new Account("Ada").deposit(50).deposit(25).total;   // 75` },
      { p: L(
        "An `abstract` class can't be created directly. It defines methods that subclasses must implement, which is a common way to write a repository interface with some shared code.",
        "`abstract` class สร้างโดยตรงไม่ได้ มันกำหนด method ที่ subclass ต้อง implement เป็นวิธีที่นิยมใช้เขียน interface ของ repository ที่มีโค้ดใช้ร่วมกันบางส่วน",
      )},
      { code: `abstract class Repo<T> {
  abstract find(id: string): Promise<T | null>;
  async mustFind(id: string): Promise<T> {
    const x = await this.find(id);
    if (!x) throw new Error("not found");
    return x;
  }
}` },
      { h: L("async functions", "async function") },
      { p: L(
        "An `async` function always returns a Promise, so its return type is `Promise<Something>`. `await` pauses until the Promise settles. A thrown error becomes a rejected Promise, which the caller handles with `try/catch`.",
        "`async` function คืน Promise เสมอ return type จึงเป็น `Promise<Something>` ส่วน `await` หยุดรอจนกว่า Promise จะเสร็จ error ที่ throw จะกลายเป็น Promise ที่ reject และคนเรียกจัดการด้วย `try/catch`",
      )},
      { code: `async function getUser(id: string): Promise<User> {
  const res = await fetch(\`/api/users/\${id}\`);
  if (!res.ok) throw new Error(\`HTTP \${res.status}\`);
  return (await res.json()) as User;
}

try {
  const u = await getUser("42");
} catch (e) {
  // e is 'unknown' in strict mode: narrow it first
  if (e instanceof Error) console.error(e.message);
}` },
      { warn: L(
        "`as User` does not check anything. It only tells the compiler to trust you. If the API sends something else, your code will break later in a confusing place. For data from outside (APIs, forms, files), validate at runtime with a library such as Zod.",
        "`as User` ไม่ได้ตรวจอะไรเลย แค่บอก compiler ให้เชื่อเรา ถ้า API ส่งอย่างอื่นมา โค้ดจะพังทีหลังในจุดที่งงมาก ข้อมูลจากภายนอก (API, form, file) ต้อง validate ตอน runtime เช่นใช้ Zod",
      )},
      { code: `import { z } from "zod";
const UserSchema = z.object({ id: z.number(), name: z.string() });
const user = UserSchema.parse(await res.json());   // throws if the shape is wrong` },
      { summary: [
        L("`private` is compile-time; `#field` is runtime-private. Parameter properties save boilerplate.", "`private` ตรวจตอน compile ส่วน `#field` ซ่อนจริงตอน runtime parameter property ช่วยลดโค้ด"),
        L("`async` functions return `Promise<T>`; errors become rejections.", "`async` function คืน `Promise<T>` และ error กลายเป็นการ reject"),
        L("Caught errors are `unknown`; narrow with `instanceof Error`.", "error ที่ catch ได้เป็น `unknown` ให้ narrow ด้วย `instanceof Error`"),
        L("`as` is not validation. Validate outside data with a schema.", "`as` ไม่ใช่การ validate ให้ตรวจข้อมูลภายนอกด้วย schema"),
      ]},
    ],
  },
];
