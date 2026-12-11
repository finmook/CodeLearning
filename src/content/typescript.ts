import { L, type Stack } from "./types";
import { lessons } from "./guides/typescript";

export const typescript: Stack = {
  id: "typescript",
  name: "TypeScript",
  group: "language",
  lang: "ts",
  tagline: L("JavaScript with a safety net", "JavaScript ที่มีตาข่ายนิรภัย"),
  blurb: L(
    "Types exist only at compile time. They describe the shape of your data so the compiler catches mistakes before users do. Covers types, data structures and control flow, the type features interviewers ask about, then building a real backend: APIs, a database, authentication and the popular libraries.",
    "type มีอยู่แค่ตอน compile ใช้บอกหน้าตาของข้อมูล เพื่อให้ compiler จับข้อผิดพลาดก่อนถึงมือผู้ใช้ ครอบคลุม type, data structure และ control flow, ฟีเจอร์ของ type ที่ผู้สัมภาษณ์ถาม แล้วต่อด้วยการสร้าง backend จริง: API, database, authentication และ library ยอดนิยม",
  ),
  lessons,
  quiz: [
    { type: "mcq", q: L("What is the inferred type of `x`?", "type ของ `x` ที่ถูก infer คืออะไร?"), code: `const x = "hello";`,
      options: ["`any`", "`string`", "`\"hello\"`", "`String`"], answer: 2,
      explain: L("A `const` can never change, so TypeScript infers the literal type.", "`const` เปลี่ยนค่าไม่ได้ TypeScript จึง infer เป็น literal type") },
    { type: "mcq", q: L("Which is true about `unknown`?", "ข้อใดถูกเกี่ยวกับ `unknown`?"),
      options: [L("You must narrow it before using it", "ต้อง narrow ก่อนใช้งาน"), L("It is a runtime type", "เป็น type ตอน runtime"), L("It can only hold `undefined`", "เก็บได้แค่ `undefined`"), L("Same as `any`", "เหมือน `any`")], answer: 0,
      explain: L("`unknown` is the type-safe counterpart of `any`.", "`unknown` คือ `any` แบบปลอดภัย") },
    { type: "fill", q: L("Make every field of `User` optional.", "ทำให้ทุก field ของ `User` เป็น optional"), code: `type Draft = ____<User>;`, answer: ["Partial"],
      explain: L("`Partial<T>` adds `?` to every property.", "`Partial<T>` เติม `?` ให้ทุก property") },
    { type: "mcq", q: L("What does `config.port ?? 3000` return when `port` is `0`?", "`config.port ?? 3000` ได้อะไรถ้า `port` เป็น `0`?"),
      options: ["`null`", "`undefined`", "`3000`", "`0`"], answer: 3,
      explain: L("`??` only falls back on `null` or `undefined`. `||` would have returned 3000.", "`??` ใช้ค่าสำรองเฉพาะเมื่อเป็น `null`/`undefined` ถ้าใช้ `||` จะได้ 3000") },
    { type: "fill", q: L("Constrain `K` to be a key of `T`.", "จำกัดให้ `K` เป็น key ของ `T`"), code: `function get<T, K extends ____ T>(o: T, k: K) {}`, answer: ["keyof"],
      explain: L("`keyof T` is the union of T's property names.", "`keyof T` คือ union ของชื่อ property ใน T") },
    { type: "mcq", q: L("What is the type of `Role`?", "`Role` มี type อะไร?"), code: `const R = ["a", "b"] as const;
type Role = (typeof R)[number];`,
      options: ["`string[]`", "`string`", "`readonly string[]`", "`\"a\" | \"b\"`"], answer: 3,
      explain: L("`as const` keeps the literals, and indexing with `[number]` gives the union of the elements.", "`as const` เก็บ literal ไว้ และ `[number]` ดึงเป็น union ของสมาชิก") },
    { type: "mcq", q: L("What does assigning to a `never` variable in the `default` branch give you?", "การ assign ให้ตัวแปร `never` ใน `default` ช่วยอะไร?"),
      options: [L("Faster code", "โค้ดเร็วขึ้น"), L("Nothing", "ไม่มีผลอะไร"), L("A compile error when a union member is not handled", "compile error ถ้ามีสมาชิกของ union ที่ไม่ได้จัดการ"), L("Removes the `default` branch", "ลบ `default` ทิ้ง")], answer: 2,
      explain: L("If a case is missing, the value is not `never`, so the assignment fails to compile.", "ถ้าขาด case ใด ค่านั้นจะไม่ใช่ `never` จึง compile ไม่ผ่าน") },
    { type: "mcq", q: L("Does `res.json() as User` validate the data?", "`res.json() as User` ตรวจสอบข้อมูลหรือไม่?"),
      options: [L("Only for interfaces", "เฉพาะ interface"), L("No, it is only a compile-time assertion", "ไม่ เป็นแค่การยืนยันตอน compile"), L("Only in strict mode", "เฉพาะ strict mode"), L("Yes, at runtime", "ใช่ ตอน runtime")], answer: 1,
      explain: L("Types are erased at runtime, so a cast checks nothing.", "type ถูกลบตอน runtime การ cast จึงไม่ได้ตรวจอะไรเลย") },
    { type: "fill", q: L("Get the return type of a function.", "ดึง type ที่ function คืนค่า"), code: `type R = ____<typeof fetchUser>;`, answer: ["ReturnType"],
      explain: L("`ReturnType<F>` extracts what F returns.", "`ReturnType<F>` ดึง type ที่ F คืนค่า") },
    { type: "mcq", q: L("Which can **only** be written with `type`, not `interface`?", "ข้อใดเขียนได้ **เฉพาะ** `type` ไม่ใช่ `interface`?"),
      options: [L("A union like `string | number`", "union เช่น `string | number`"), L("An object with optional fields", "object ที่มี field optional"), L("Methods", "method"), L("Readonly fields", "field แบบ readonly")], answer: 0,
      explain: L("Interfaces describe object shapes. Unions need a type alias.", "interface ใช้บอกหน้าตา object ส่วน union ต้องใช้ type alias") },
    { type: "mcq", q: L("`const m = new Map<string, number>()`. What is the type of `m.get(\"a\")`?", "`const m = new Map<string, number>()` type ของ `m.get(\"a\")` คืออะไร?"),
      options: ["`number | null`", "`any`", "`number`", "`number | undefined`"], answer: 3,
      explain: L("The key may be missing, so you must handle `undefined`.", "key อาจไม่มี จึงต้องจัดการ `undefined`") },
    { type: "fill", q: L("Make the compiler complain if a union member isn't handled.", "ทำให้ compiler เตือนถ้ามีสมาชิกของ union ที่ไม่ได้จัดการ"), code: `default: { const x: ____ = status; }`, answer: ["never"],
      explain: L("If every case is handled, `status` is `never` here; a new member breaks the build.", "ถ้าจัดการครบทุกกรณี `status` ตรงนี้เป็น `never` และสมาชิกใหม่จะทำให้ build พัง") },
    { type: "mcq", q: L("What does `z.infer<typeof Schema>` give you?", "`z.infer<typeof Schema>` ให้อะไร?"),
      options: [L("A JSON Schema file", "ไฟล์ JSON Schema"), L("Runtime validation", "validation ตอน runtime"), L("The TypeScript type that matches the schema", "type ของ TypeScript ที่ตรงกับ schema"), L("A database table", "ตารางใน database")], answer: 2,
      explain: L("One schema both validates at runtime (`parse`) and produces a static type (`z.infer`).", "schema เดียวทั้ง validate ตอน runtime (`parse`) และสร้าง type ตอน compile (`z.infer`)") },
    { type: "mcq", q: L("How do you add `user` to Express's `Request` type?", "จะเพิ่ม `user` เข้าไปใน type `Request` ของ Express อย่างไร?"),
      options: [L("Edit node_modules", "แก้ node_modules"), L("Declaration merging in a `.d.ts` file", "declaration merging ในไฟล์ `.d.ts`"), L("It's impossible", "ทำไม่ได้"), L("Cast every `req` to `any`", "cast ทุก `req` เป็น `any`")], answer: 1,
      explain: L("Re-declaring `namespace Express { interface Request { … } }` merges with the original.", "การประกาศ `namespace Express { interface Request { … } }` ซ้ำจะรวมกับของเดิม") },
    { type: "mcq", q: L("What does TypeScript change about how your program behaves at runtime?", "TypeScript เปลี่ยนพฤติกรรมของโปรแกรมตอน runtime อย่างไร?"),
      options: [L("It converts values to the declared types", "แปลงค่าเป็น type ที่ประกาศไว้"), L("It makes code faster", "ทำให้โค้ดเร็วขึ้น"), L("It adds type checks to every function call", "เพิ่มการตรวจ type ในทุกการเรียก function"), L("Nothing: types are erased and plain JavaScript runs", "ไม่เปลี่ยนเลย: type ถูกลบ แล้วรัน JavaScript ธรรมดา")], answer: 3,
      explain: L("Types exist only while you write and compile. That's why outside data still needs runtime validation.", "type มีอยู่แค่ตอนเขียนและ compile นั่นคือเหตุผลที่ข้อมูลจากภายนอกยังต้อง validate ตอน runtime") },
    { type: "mcq", q: L("Which line is a compile error?", "บรรทัดไหน compile ไม่ผ่าน?"), lang: "ts",
      code: `let a: any = JSON.parse(raw);
let u: unknown = JSON.parse(raw);
a.foo.bar();                                   // line A
if (typeof u === "string") u.toUpperCase();    // line B
u.toUpperCase();                               // line C`,
      options: [L("Line B", "บรรทัด B"), L("Line A", "บรรทัด A"), L("None of them", "ไม่มีเลย"), L("Line C", "บรรทัด C")], answer: 3,
      explain: L("`unknown` must be narrowed before use, so line C fails. Line A compiles because `any` turns checking off, even though it may crash at runtime.", "`unknown` ต้อง narrow ก่อนใช้ บรรทัด C จึงไม่ผ่าน บรรทัด A compile ผ่านเพราะ `any` ปิดการตรวจ แม้อาจ crash ตอน runtime") },
    { type: "fill", q: L("The return type of a function that always throws.", "return type ของ function ที่ throw ทุกครั้ง"), lang: "ts",
      code: `function fail(msg: string): ____ {
  throw new Error(msg);
}`, answer: ["never"],
      explain: L("`never` means 'this can't happen': the function never returns normally. `void` would mean it returns with no value.", "`never` แปลว่า 'เกิดขึ้นไม่ได้': function นี้ไม่เคย return ตามปกติ ส่วน `void` หมายถึง return แบบไม่มีค่า") },
    { type: "fill", q: L("Turn on the tsconfig option that includes `strictNullChecks`.", "เปิด option ใน tsconfig ที่รวม `strictNullChecks` ไว้ด้วย"), lang: "text",
      code: `{ "compilerOptions": { "____": true } }`, answer: ["strict"],
      explain: L("`strict` forces you to check values that may be null or undefined, which catches the most common JavaScript bug.", "`strict` บังคับให้เช็กค่าที่อาจเป็น null หรือ undefined ซึ่งจับบั๊กที่พบบ่อยที่สุดใน JavaScript ได้") },
    { type: "mcq", q: L("What is the type of `firstActive`?", "`firstActive` มี type อะไร?"), lang: "ts",
      code: `const users: User[] = [...];
const firstActive = users.find(u => u.active);`,
      options: ["`User | undefined`", "`User[]`", "`User`", "`boolean`"], answer: 0,
      explain: L("`find` may find nothing, so the result includes `undefined` and you must handle it.", "`find` อาจหาไม่เจอ ผลจึงรวม `undefined` และต้องจัดการกรณีนั้น") },
    { type: "mcq", q: L("What happens here?", "เกิดอะไรขึ้นที่นี่?"), lang: "ts",
      code: `function sum(xs: readonly number[]) {
  xs.push(1);
  return xs.reduce((a, b) => a + b, 0);
}`,
      options: [L("Compile error: push doesn't exist on a readonly array", "compile error: array แบบ readonly ไม่มี push"), L("It compiles and pushes 1", "compile ผ่านและ push 1"), L("push is silently ignored", "push ถูกเพิกเฉยแบบเงียบๆ"), L("Runtime error only", "error ตอน runtime เท่านั้น")], answer: 0,
      explain: L("`readonly T[]` removes push, pop and assignment from the type, which protects inputs you don't mean to change.", "`readonly T[]` เอา push, pop และการกำหนดค่าออกจาก type ช่วยป้องกัน input ที่ไม่ตั้งใจจะแก้") },
    { type: "mcq", q: L("Why does this fail to compile?", "ทำไมโค้ดนี้ compile ไม่ผ่าน?"), lang: "ts",
      code: `type Role = "admin" | "editor" | "viewer";
const labels: Record<Role, string> = {
  admin: "Administrator",
  editor: "Editor",
};`,
      options: [L("The `viewer` key is missing", "ไม่มี key `viewer`"), L("Record can't use a union as its key", "Record ใช้ union เป็น key ไม่ได้"), L("The values must be numbers", "ค่าต้องเป็นตัวเลข"), L("It compiles fine", "compile ผ่านปกติ")], answer: 0,
      explain: L("With a union as the key type, the compiler requires every key. Add `viewer` and it compiles.", "เมื่อใช้ union เป็น type ของ key compiler จะบังคับให้มีทุก key เพิ่ม `viewer` แล้วจะผ่าน") },
    { type: "mcq", q: L("Inside `for (const key in config)`, what is the type of `key`?", "ภายใน `for (const key in config)` `key` มี type อะไร?"),
      options: ["`number`", "`string`", "`keyof typeof config`", "`unknown`"], answer: 1,
      explain: L("An object may have extra properties at runtime, so TypeScript types the key as `string`. Cast `Object.keys(...)` if you're sure.", "ตอน runtime object อาจมี property เพิ่ม TypeScript จึงให้ key เป็น `string` ถ้ามั่นใจให้ cast `Object.keys(...)`") },
    { type: "mcq", q: L("In strict mode, what is the type of `e` in `catch (e)`?", "ใน strict mode `e` ใน `catch (e)` มี type อะไร?"),
      options: ["`unknown`", "`never`", "`any`", "`Error`"], answer: 0,
      explain: L("JavaScript can throw anything, not just Errors. Narrow with `e instanceof Error` before reading `e.message`.", "JavaScript throw อะไรก็ได้ ไม่ใช่แค่ Error ต้อง narrow ด้วย `e instanceof Error` ก่อนอ่าน `e.message`") },
    { type: "mcq", q: L("Which line is a compile error?", "บรรทัดไหน compile ไม่ผ่าน?"), lang: "ts",
      code: `type Result<T> = { ok: true; value: T } | { ok: false; error: string };
const r = parseAge("42");          // Result<number>

if (r.ok) console.log(r.value);    // line A
console.log(r.value);              // line B`,
      options: [L("Line B", "บรรทัด B"), L("Both", "ทั้งสองบรรทัด"), L("Line A", "บรรทัด A"), L("Neither", "ไม่มีเลย")], answer: 0,
      explain: L("`value` exists only on the success shape. Checking `r.ok` narrows the union; outside the check it may be the error shape.", "`value` มีเฉพาะในรูปแบบที่สำเร็จ การเช็ก `r.ok` narrow union ให้ นอกการเช็กมันอาจเป็นรูปแบบ error") },
    { type: "mcq", q: L("Does this compile?", "โค้ดนี้ compile ผ่านไหม?"), lang: "ts",
      code: `interface Named { name: string }
const dog = { name: "Rex", legs: 4 };
const n: Named = dog;`,
      options: [L("Only with `implements`", "ผ่านเฉพาะเมื่อมี `implements`"), L("No: legs is not allowed", "ไม่ผ่าน: ไม่อนุญาตให้มี legs"), L("No: dog was never declared as Named", "ไม่ผ่าน: dog ไม่เคยถูกประกาศเป็น Named"), L("Yes: dog has every field Named needs; the extra field is fine", "ผ่าน: dog มี field ครบตามที่ Named ต้องการ field ที่เกินไม่เป็นไร")], answer: 3,
      explain: L("TypeScript is structural: matching shape is enough, unlike Java where a class must `implements` the interface.", "TypeScript เป็น structural: หน้าตาตรงกันก็พอ ต่างจาก Java ที่ class ต้อง `implements` interface") },
    { type: "fill", q: L("Make `Admin` include every field of `User`, plus `role`.", "ทำให้ `Admin` มีทุก field ของ `User` บวก `role`"), lang: "ts",
      code: `interface Admin ____ User { role: "admin" }`, answer: ["extends"],
      explain: L("Interfaces grow with `extends`. With `type`, the same idea is an intersection: `User & { role: \"admin\" }`.", "interface ขยายด้วย `extends` ถ้าใช้ `type` จะเป็น intersection: `User & { role: \"admin\" }`") },
    { type: "fill", q: L("Write a custom type guard: when it returns true, `x` is a `User`.", "เขียน type guard เอง: เมื่อคืน true แปลว่า `x` เป็น `User`"), lang: "ts",
      code: `function isUser(x: unknown): x ____ User {
  return typeof x === "object" && x !== null && "id" in x;
}`, answer: ["is"],
      explain: L("A return type of `x is User` tells TypeScript to narrow the argument at the call site when the function returns true.", "return type `x is User` บอก TypeScript ให้ narrow argument ที่จุดเรียกเมื่อ function คืน true") },
    { type: "mcq", q: L("What's the risk of `document.getElementById(\"app\")!`?", "ความเสี่ยงของ `document.getElementById(\"app\")!` คืออะไร?"),
      options: [L("It's slower", "ช้ากว่า"), L("It always returns null", "คืน null เสมอ"), L("It turns the null check off; if the element is missing, it crashes at runtime", "มันปิดการเช็ก null ถ้าไม่มี element จะ crash ตอน runtime"), L("It doesn't compile", "compile ไม่ผ่าน")], answer: 2,
      explain: L("`!` means 'trust me, it's not null'. Use it only when certain, and prefer a real `if` check.", "`!` แปลว่า 'เชื่อฉัน มันไม่ใช่ null' ใช้เมื่อมั่นใจจริงๆ เท่านั้น และควรใช้ `if` เช็กจริงมากกว่า") },
    { type: "mcq", q: L("What is the type of `f`?", "`f` มี type อะไร?"), lang: "ts",
      code: `function first<T>(xs: T[]): T | undefined {
  return xs[0];
}
const f = first(["a"]);`,
      options: ["`string`", "`string | undefined`", "`any`", "`T | undefined`"], answer: 1,
      explain: L("TypeScript fills in `T = string` from the argument. The `| undefined` stays because the array might be empty.", "TypeScript เติม `T = string` จาก argument และ `| undefined` ยังอยู่เพราะ array อาจว่าง") },
    { type: "mcq", q: L("Which call is a compile error?", "การเรียกแบบไหน compile ไม่ผ่าน?"), lang: "ts",
      code: `function longest<T extends { length: number }>(a: T, b: T): T {
  return a.length >= b.length ? a : b;
}`,
      options: [`longest("abc", "de")`, `longest([1], [1, 2])`, L("None", "ไม่มีเลย"), `longest(1, 2)`], answer: 3,
      explain: L("`T extends { length: number }` accepts anything with a numeric length. Strings and arrays have one; numbers don't.", "`T extends { length: number }` รับอะไรก็ได้ที่มี length เป็นตัวเลข string และ array มี แต่ number ไม่มี") },
    { type: "mcq", q: L("What is the type of `nm`?", "`nm` มี type อะไร?"), lang: "ts",
      code: `type User = { id: number; name: string; active: boolean };
function pluck<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}
const nm = pluck(user, "name");`,
      options: ["`string | number | boolean`", "`string`", "`any`", "`keyof User`"], answer: 1,
      explain: L("`K` becomes the literal \"name\", and `T[K]` is the type of that property: string. Without the second type parameter you'd get the union of all value types.", "`K` กลายเป็น literal \"name\" และ `T[K]` คือ type ของ property นั้น: string ถ้าไม่มี type parameter ตัวที่สองจะได้ union ของ type ค่าทั้งหมด") },
    { type: "fill", q: L("Keep only `id` and `name` from `User`.", "เก็บแค่ `id` และ `name` จาก `User`"), lang: "ts",
      code: `type Preview = ____<User, "id" | "name">;`, answer: ["Pick"],
      explain: L("`Pick` keeps the listed fields; `Omit` drops them. `Partial`, `Required` and `Readonly` change every field.", "`Pick` เก็บ field ที่ระบุ ส่วน `Omit` ตัดทิ้ง `Partial`, `Required` และ `Readonly` เปลี่ยนทุก field") },
    { type: "mcq", q: L("`fetchUser` is `async` and returns `Promise<User>`. What is `Awaited<ReturnType<typeof fetchUser>>`?", "`fetchUser` เป็น `async` และคืน `Promise<User>` `Awaited<ReturnType<typeof fetchUser>>` คืออะไร?"),
      options: ["`Promise<User>`", "`User`", "`unknown`", "`Promise<Promise<User>>`"], answer: 1,
      explain: L("`ReturnType` gives `Promise<User>`; `Awaited` unwraps the Promise to `User`.", "`ReturnType` ได้ `Promise<User>` แล้ว `Awaited` แกะ Promise ออกเหลือ `User`") },
    { type: "mcq", q: L("What does `ElementOf<number[]>` resolve to?", "`ElementOf<number[]>` ได้ type อะไร?"), lang: "ts",
      code: `type ElementOf<T> = T extends (infer E)[] ? E : never;`,
      options: ["`never`", "`number[]`", "`unknown`", "`number`"], answer: 3,
      explain: L("The conditional type matches `number[]` against `(infer E)[]` and captures `E = number`. A non-array like `string` would give `never`.", "conditional type จับคู่ `number[]` กับ `(infer E)[]` แล้วได้ `E = number` ถ้าไม่ใช่ array เช่น `string` จะได้ `never`") },
    { type: "mcq", q: L("Why use `satisfies` instead of `const theme: Record<string, string> = {...}`?", "ทำไมใช้ `satisfies` แทน `const theme: Record<string, string> = {...}`?"), lang: "ts",
      code: `const theme = { bg: "#fff", fg: "#000" } satisfies Record<string, string>;
theme.bg;     // OK
theme.oops;   // error`,
      options: [L("It converts values to strings", "แปลงค่าเป็น string"), L("It checks the object and keeps its precise keys, so typos are caught", "ตรวจ object และเก็บ key ที่แน่นอนไว้ คำพิมพ์ผิดจึงถูกจับได้"), L("It makes the object readonly at runtime", "ทำให้ object เป็น readonly ตอน runtime"), L("It skips type checking", "ข้ามการตรวจ type")], answer: 1,
      explain: L("With the annotation, the type becomes `Record<string, string>`, so `theme.oops` is allowed. `satisfies` checks without widening.", "ถ้าใช้ annotation type จะกลายเป็น `Record<string, string>` `theme.oops` จึงผ่าน ส่วน `satisfies` ตรวจโดยไม่ทำให้ type กว้างขึ้น") },
    { type: "mcq", q: L("Why does the lesson prefer `type Status = \"open\" | \"closed\"` over an `enum`?", "ทำไมบทเรียนแนะนำ `type Status = \"open\" | \"closed\"` แทน `enum`?"),
      options: [L("Enums don't compile", "enum compile ไม่ผ่าน"), L("Unions are checked at runtime", "union ถูกตรวจตอน runtime"), L("Enums can't be used in switch", "enum ใช้ใน switch ไม่ได้"), L("A union has no runtime code and matches JSON values directly", "union ไม่มีโค้ดตอน runtime และตรงกับค่าใน JSON โดยตรง")], answer: 3,
      explain: L("A string-literal union is erased like any type, and the JSON value \"open\" already fits it.", "union ของ string literal ถูกลบเหมือน type อื่นๆ และค่า \"open\" ใน JSON ก็ตรงกับมันอยู่แล้ว") },
    { type: "mcq", q: L("What does this print?", "โค้ดนี้พิมพ์อะไร?"), lang: "ts",
      code: `class Account {
  private balance = 0;
  constructor(public readonly owner: string) {}
  deposit(amount: number): this {
    this.balance += amount;
    return this;
  }
  get total() { return this.balance; }
}
console.log(new Account("Ada").deposit(50).deposit(25).total);`,
      options: ["25", "75", "50", "undefined"], answer: 1,
      explain: L("`deposit` returns `this`, so calls chain on the same object: 0 + 50 + 25. `total` is a getter, read without `()`.", "`deposit` คืน `this` จึงต่อการเรียกบน object เดิมได้: 0 + 50 + 25 และ `total` เป็น getter อ่านโดยไม่ต้องมี `()`") },
    { type: "mcq", q: L("What is the difference between `private balance` and `#balance`?", "`private balance` กับ `#balance` ต่างกันอย่างไร?"),
      options: [L("`private` is runtime-only", "`private` ตรวจตอน runtime เท่านั้น"), L("No difference", "ไม่ต่างกัน"), L("`#balance` is public", "`#balance` เป็น public"), L("`private` is checked only at compile time; `#balance` is private at runtime too", "`private` ตรวจแค่ตอน compile ส่วน `#balance` เป็น private ตอน runtime ด้วย")], answer: 3,
      explain: L("Types are erased, so `private` disappears in the JavaScript output. `#field` is a real JavaScript private field.", "type ถูกลบ `private` จึงหายไปใน JavaScript ที่ได้ ส่วน `#field` เป็น private field จริงของ JavaScript") },
    { type: "mcq", q: L("`Request<{ id: string }>` in Express. What do Request's three generics describe, in order?", "`Request<{ id: string }>` ใน Express generic สามตัวของ Request อธิบายอะไร ตามลำดับ?"),
      options: [L("User, session, cookies", "user, session, cookie"), L("Route params, response body, request body", "route param, response body, request body"), L("Request body, response body, params", "request body, response body, param"), L("Body, query, headers", "body, query, header")], answer: 1,
      explain: L("`Request<Params, ResBody, ReqBody>`. Here only Params is given, so `req.params.id` is a string.", "`Request<Params, ResBody, ReqBody>` ในที่นี้ระบุแค่ Params `req.params.id` จึงเป็น string") },
    { type: "mcq", q: L("Why call `CreateUser.safeParse(req.body)` in a route rather than `parse`?", "ทำไมใน route จึงเรียก `CreateUser.safeParse(req.body)` แทน `parse`?"),
      options: [L("safeParse skips optional fields", "safeParse ข้าม field ที่ไม่บังคับ"), L("parse doesn't validate", "parse ไม่ได้ validate"), L("It returns success or a list of errors without throwing, so you can reply 400", "มันคืนผลสำเร็จหรือรายการ error โดยไม่ throw จึงตอบ 400 ได้"), L("safeParse is faster", "safeParse เร็วกว่า")], answer: 2,
      explain: L("`parse` throws on bad input. `safeParse` gives `{ success, data | error }`, which fits a 400 response.", "`parse` throw เมื่อ input ผิด ส่วน `safeParse` ให้ `{ success, data | error }` ซึ่งเหมาะกับการตอบ 400") },
    { type: "fill", q: L("Express is written in JavaScript. Install its type definitions.", "Express เขียนด้วย JavaScript ให้ติดตั้ง type ของมัน"), lang: "bash",
      code: `npm i -D @types/____`, answer: ["express"],
      explain: L("JavaScript packages ship types separately as `@types/<name>`. Packages written in TypeScript, like Zod, include their own.", "package ที่เป็น JavaScript แยก type ไว้ใน `@types/<name>` ส่วน package ที่เขียนด้วย TypeScript อย่าง Zod มี type มาในตัว") },
    { type: "mcq", q: L("`env` is parsed with this schema and PORT is not set. What is `env.PORT`?", "`env` ถูก parse ด้วย schema นี้และไม่ได้ตั้ง PORT `env.PORT` คืออะไร?"), lang: "ts",
      code: `const env = z.object({
  PORT: z.coerce.number().default(3000),
}).parse(process.env);`,
      options: [`undefined`, `NaN`, `3000`, `"3000"`], answer: 2,
      explain: L("The default fills in a missing value, and `coerce` turns a set value like \"8080\" into the number 8080. Either way PORT is a number.", "default เติมค่าที่ไม่มี และ `coerce` แปลงค่าที่ตั้งไว้อย่าง \"8080\" เป็นตัวเลข 8080 ไม่ว่าแบบไหน PORT ก็เป็น number") },
    { type: "mcq", q: L("`pool.query<UserRow>(\"SELECT ...\")`. Does TypeScript check that the SQL really returns UserRow?", "`pool.query<UserRow>(\"SELECT ...\")` TypeScript ตรวจไหมว่า SQL คืน UserRow จริง?"),
      options: [L("No, it trusts you; keep the row type next to the query", "ไม่ตรวจ มันเชื่อเรา จึงควรวาง type ของแถวไว้ข้าง query"), L("Only with strict mode", "เฉพาะ strict mode"), L("Only for SELECT *", "เฉพาะ SELECT *"), L("Yes, it parses the SQL", "ตรวจ มัน parse SQL")], answer: 0,
      explain: L("TypeScript can't read your SQL. An ORM like Prisma or a builder like Drizzle generates result types from the schema instead.", "TypeScript อ่าน SQL ไม่ได้ ORM อย่าง Prisma หรือ builder อย่าง Drizzle สร้าง type ของผลลัพธ์จาก schema แทน") },
    { type: "mcq", q: L("After `requireAuth`, why is `req.user` still typed `Claims | undefined` in the handler?", "หลัง `requireAuth` ทำไม `req.user` ใน handler ยังมี type เป็น `Claims | undefined`?"),
      options: [L("Declaration merging failed", "declaration merging ล้มเหลว"), L("TypeScript can't see that the middleware ran before the handler", "TypeScript มองไม่เห็นว่า middleware รันก่อน handler"), L("requireAuth didn't run", "requireAuth ไม่ได้รัน"), L("Claims is optional in Zod", "Claims เป็น optional ใน Zod")], answer: 1,
      explain: L("The merged `Request` says `user?: Claims`. Use `req.user!` after requireAuth, or an `authed(handler)` wrapper that passes the user in.", "`Request` ที่ merge แล้วเขียนว่า `user?: Claims` ให้ใช้ `req.user!` หลัง requireAuth หรือ wrapper `authed(handler)` ที่ส่ง user เข้าไป") },
    { type: "mcq", q: L("Why run `tsc --noEmit` in CI when Vite or tsx already builds your code?", "ทำไมต้องรัน `tsc --noEmit` ใน CI ในเมื่อ Vite หรือ tsx build โค้ดได้อยู่แล้ว?"),
      options: [L("To produce smaller bundles", "เพื่อให้ bundle เล็กลง"), L("To generate @types packages", "เพื่อสร้าง package @types"), L("Most tools strip types without checking them; tsc actually type-checks", "เครื่องมือส่วนใหญ่ลบ type ทิ้งโดยไม่ตรวจ tsc เป็นตัวตรวจ type จริง"), L("To run the tests", "เพื่อรัน test")], answer: 2,
      explain: L("A bundler can happily build code with type errors. `--noEmit` checks types without writing any files.", "bundler build โค้ดที่มี type error ได้สบายๆ `--noEmit` ตรวจ type โดยไม่เขียนไฟล์ใดๆ") },
  ],
  cheat: [
    { title: L("Primitives & annotations", "Primitive และการระบุ type"), rows: [
      ["let n: number; let s: string; let b: boolean", L("Primitives", "type พื้นฐาน")],
      ["number[]  |  Array<number>", L("Arrays", "array")],
      ["[string, number]", L("Tuple", "tuple")],
      ["(a: number, b?: number) => number", L("Function type, optional parameter", "type ของ function, param optional")],
      ["unknown, never, void, any", L("Special types", "type พิเศษ")],
      ["let x = 1 as const", L("Keep the literal type", "คง literal type")],
    ]},
    { title: L("Objects", "Object"), rows: [
      ["interface A { x: number; y?: string }", L("Interface with an optional field", "interface มี field optional")],
      ["interface B extends A { z: boolean }", L("Extend", "สืบทอด")],
      ["type C = A & { z: boolean }", L("Intersection", "intersection")],
      ["Record<string, number>", L("Dictionary type", "type แบบ dictionary")],
      ["readonly id: string", L("Immutable field", "field ที่แก้ไม่ได้")],
      ["{ [key: string]: number }", L("Index signature", "index signature")],
    ]},
    { title: L("Narrowing", "Narrowing"), rows: [
      ["typeof x === 'string'", L("Primitives", "สำหรับ primitive")],
      ["'swim' in animal", L("Property check", "เช็ก property")],
      ["err instanceof Error", L("Classes", "สำหรับ class")],
      ["switch (s.kind) { ... }", L("Discriminated union", "discriminated union")],
      ["function isX(v): v is X", L("Custom type guard", "type guard ที่เขียนเอง")],
      ["a?.b ?? fallback", L("Optional chaining + nullish fallback", "optional chaining + ค่าสำรอง")],
    ]},
    { title: L("Generics", "Generic"), rows: [
      ["function id<T>(x: T): T", L("Generic function", "generic function")],
      ["<T extends { id: string }>", L("Constraint", "เงื่อนไขของ T")],
      ["<T, K extends keyof T>(o: T, k: K): T[K]", L("Key-safe access", "เข้าถึง key อย่างปลอดภัย")],
      ["interface Box<T = string> { v: T }", L("Default type parameter", "ค่า default ของ type param")],
      ["T extends U ? X : Y", L("Conditional type", "conditional type")],
      ["T extends (infer E)[] ? E : never", L("Infer the element type", "infer type ของสมาชิก")],
    ]},
    { title: L("Utility types", "Utility type"), rows: [
      ["Partial<T>, Required<T>, Readonly<T>", L("Change every field", "เปลี่ยนทุก field")],
      ["Pick<T, 'a' | 'b'>, Omit<T, 'c'>", L("Select / drop fields", "เลือก / ตัด field")],
      ["Exclude<U, X>, Extract<U, X>, NonNullable<T>", L("Filter unions", "กรอง union")],
      ["ReturnType<F>, Parameters<F>, Awaited<P>", L("Inspect functions and promises", "ดึง type จาก function / promise")],
      ["(typeof ARR)[number]", L("Array of literals → union", "array ของ literal → union")],
      ["obj satisfies Type", L("Check without widening", "ตรวจ type โดยไม่ทำให้ type กว้างขึ้น")],
    ]},
    { title: L("Collections & control flow", "Collection และ control flow"), rows: [
      ["const xs: number[] = []; readonly T[]", L("Typed / read-only arrays", "array ที่มี type / อ่านอย่างเดียว")],
      ["function f(): [number, string]", L("Tuple return", "คืนค่าเป็น tuple")],
      ["Record<string, number>, Record<Role, string>", L("Dictionaries", "dictionary")],
      ["new Map<K, V>(); map.get(k) // V | undefined", L("Typed Map", "Map ที่มี type")],
      ["default: { const x: never = v; }", L("Exhaustive switch", "switch ที่ครบทุกกรณี")],
      ["type Result<T> = { ok: true; value: T } | { ok: false; error: string }", L("Errors as values", "error ในรูปของค่า")],
    ]},
    { title: L("Backend", "Backend"), rows: [
      ["const S = z.object({...}); type S = z.infer<typeof S>", L("Schema + type in one", "schema + type ในที่เดียว")],
      ["S.safeParse(req.body)", L("Validate input without throwing", "validate input โดยไม่ throw")],
      ["Request<Params, ResBody, ReqBody>", L("Typed Express handler", "handler ของ Express ที่มี type")],
      ["pool.query<Row>(sql, [a, b])", L("Typed rows with pg", "แถวที่มี type ด้วย pg")],
      ["declare global { namespace Express { interface Request { user?: U } } }", L("Add req.user", "เพิ่ม req.user")],
      ["new SignJWT(c).setExpirationTime('15m').sign(key)", L("Sign a JWT with jose", "เซ็น JWT ด้วย jose")],
    ]},
  ],
};
