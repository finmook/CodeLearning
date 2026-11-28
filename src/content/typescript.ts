import { L, type Stack } from "./types";

export const typescript: Stack = {
  id: "typescript",
  name: "TypeScript",
  group: "language",
  lang: "ts",
  tagline: L("JavaScript with a safety net", "JavaScript ที่มีตาข่ายนิรภัย"),
  blurb: L(
    "Types exist only at compile time. They describe the shape of your data so the compiler catches mistakes before users do. These are the parts interviewers actually ask about.",
    "type มีอยู่แค่ตอน compile ใช้บอกหน้าตาของข้อมูล เพื่อให้ compiler จับข้อผิดพลาดก่อนถึงมือผู้ใช้ บทนี้รวมเฉพาะส่วนที่ผู้สัมภาษณ์ถามจริง",
  ),
  lessons: [
    {
      title: L("Basic types & inference", "Type พื้นฐาน และ inference"),
      blocks: [
        { p: L(
          "TypeScript infers most types from their initial value. Annotate function parameters and public APIs, and let inference handle local variables.",
          "TypeScript เดา type จากค่าเริ่มต้นได้เกือบทั้งหมด ให้ระบุ type ที่ parameter ของ function และ API สาธารณะ ส่วนตัวแปรภายในปล่อยให้ inference ทำงาน",
        )},
        { code: `let count = 0;                 // inferred: number
const name = "Ada";            // inferred: "Ada" (a literal type, because const)
let ids: number[] = [1, 2];
let pair: [string, number] = ["age", 31];   // tuple

function add(a: number, b: number): number {
  return a + b;
}
const double = (n: number) => n * 2;      // return type inferred` },
        { h: L("any vs unknown vs never", "any vs unknown vs never") },
        { code: `let a: any = JSON.parse(raw);   // switches checking off. Avoid.
let u: unknown = JSON.parse(raw); // must be narrowed before use
if (typeof u === "string") u.toUpperCase();

function fail(msg: string): never {  // never returns
  throw new Error(msg);
}` },
        { tip: L(
          "Turn on `\"strict\": true` in tsconfig. It enables `strictNullChecks`, which forces you to handle `null` and `undefined`.",
          "เปิด `\"strict\": true` ใน tsconfig ซึ่งจะเปิด `strictNullChecks` บังคับให้จัดการ `null`/`undefined` ทุกครั้ง",
        )},
      ],
    },
    {
      title: L("Object types: interface & type", "Object type: interface และ type"),
      blocks: [
        { code: `interface User {
  id: number;
  name: string;
  email?: string;          // optional
  readonly createdAt: Date;
}

type Point = { x: number; y: number };
type ID = string | number;            // only 'type' can name a union

interface Admin extends User { role: "admin" }
type Staff = User & { team: string }; // intersection

type Scores = Record<string, number>;
const s: { [key: string]: number } = {};   // index signature` },
        { h: L("Which one should I use?", "ควรใช้ตัวไหน?") },
        { list: [
          L("`interface` is for object shapes you may extend later. It supports declaration merging.", "`interface` ใช้กับหน้าตา object ที่อาจ extend ภายหลัง และ merge declaration ได้"),
          L("`type` is for unions, tuples, mapped types and anything that is not a plain object.", "`type` ใช้กับ union, tuple, mapped type และสิ่งที่ไม่ใช่ object ธรรมดา"),
          L("In an interview, say that you would follow the codebase convention. Both work for objects.", "ตอนสัมภาษณ์ ตอบว่าจะทำตาม convention ของโปรเจกต์ เพราะใช้กับ object ได้ทั้งคู่"),
        ]},
        { p: L(
          "TypeScript is **structurally** typed: two types with the same shape are compatible, whatever their names.",
          "TypeScript ใช้ **structural typing**: ถ้าหน้าตาเหมือนกันก็ใช้แทนกันได้ ไม่สนชื่อ type",
        )},
      ],
    },
    {
      title: L("Unions & narrowing", "Union และการ narrowing"),
      blocks: [
        { p: L(
          "A union means 'one of these'. Before you use the value, **narrow** it with `typeof`, `in`, `instanceof` or a shared tag field.",
          "union หมายถึง 'เป็นอย่างใดอย่างหนึ่ง' ก่อนใช้งานต้อง **narrow** ด้วย `typeof`, `in`, `instanceof` หรือ field ที่ใช้เป็น tag ร่วมกัน",
        )},
        { code: `type Shape =
  | { kind: "circle"; r: number }
  | { kind: "rect"; w: number; h: number };

function area(s: Shape): number {
  switch (s.kind) {               // discriminated union
    case "circle": return Math.PI * s.r ** 2;
    case "rect":   return s.w * s.h;
    default: {
      const _exhaustive: never = s; // compile error if a case is missing
      return _exhaustive;
    }
  }
}` },
        { h: L("Null-safe operators", "Operator สำหรับค่า null") },
        { code: `const city = user.address?.city;      // undefined instead of crashing
const port = config.port ?? 3000;     // only null/undefined fall back
const count = input || 10;            // careful: 0 and "" also fall back
const el = document.getElementById("app")!; // non-null assertion: "trust me"` },
        { h: L("Custom type guards", "Type guard ที่เขียนเอง") },
        { code: `function isString(x: unknown): x is string {
  return typeof x === "string";
}` },
      ],
    },
    {
      title: L("Generics", "Generic"),
      blocks: [
        { p: L(
          "Generics are type parameters. They let one function or type work with many types without losing information the way `any` does.",
          "generic คือ parameter ของ type ทำให้ function หรือ type เดียวใช้ได้กับหลาย type โดยไม่สูญเสียข้อมูลเหมือนการใช้ `any`",
        )},
        { code: `function first<T>(xs: T[]): T | undefined {
  return xs[0];
}
first([1, 2]);        // T = number
first(["a"]);         // T = string

// constraint: T must have a length
function longest<T extends { length: number }>(a: T, b: T): T {
  return a.length >= b.length ? a : b;
}

// keyof: K must be a key of T
function pluck<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

interface ApiResponse<T> { data: T; error?: string }
type UserRes = ApiResponse<User>;` },
      ],
    },
    {
      title: L("Utility types & handy tricks", "Utility type และเทคนิคที่ใช้บ่อย"),
      blocks: [
        { code: `type Draft = Partial<User>;            // every field optional
type Full = Required<User>;
type Preview = Pick<User, "id" | "name">;
type NoEmail = Omit<User, "email">;
type Frozen = Readonly<User>;
type R = ReturnType<typeof fetchUser>; // type of the return value
type A = Awaited<Promise<number>>;     // number
type P = Parameters<typeof add>;       // [number, number]` },
        { h: L("as const & satisfies", "as const และ satisfies") },
        { code: `const ROLES = ["user", "admin"] as const;
type Role = (typeof ROLES)[number];     // "user" | "admin"

const theme = {
  bg: "#fff",
  fg: "#000",
} satisfies Record<string, string>;    // checked, but keeps literal types` },
        { h: L("Mapped & conditional types", "Mapped type และ conditional type") },
        { code: `type Nullable<T> = { [K in keyof T]: T[K] | null };
type IsString<T> = T extends string ? true : false;
type ElementOf<T> = T extends (infer E)[] ? E : never;` },
        { tip: L(
          "Prefer a union of string literals over `enum`. It has no runtime code and works naturally with JSON.",
          "ใช้ union ของ string literal แทน `enum` จะดีกว่า เพราะไม่มีโค้ดตอน runtime และใช้กับ JSON ได้ตรงๆ",
        )},
      ],
    },
    {
      title: L("Classes & async", "Class และ async"),
      blocks: [
        { code: `class Account {
  private balance = 0;
  constructor(public readonly owner: string) {}  // parameter property

  deposit(amount: number): this {
    if (amount <= 0) throw new Error("amount must be positive");
    this.balance += amount;
    return this;
  }
  get total() { return this.balance; }
}

abstract class Repo<T> {
  abstract find(id: string): Promise<T | null>;
}` },
        { code: `async function getUser(id: string): Promise<User> {
  const res = await fetch(\`/api/users/\${id}\`);
  if (!res.ok) throw new Error(\`HTTP \${res.status}\`);
  return (await res.json()) as User;  // 'as' does not validate at runtime
}` },
        { warn: L(
          "`as` only tells the compiler to trust you. For data coming from outside (APIs, forms), validate it at runtime with a library such as Zod.",
          "`as` แค่บอก compiler ให้เชื่อเรา ข้อมูลจากภายนอก (API, form) ต้อง validate ตอน runtime ด้วย เช่นใช้ Zod",
        )},
      ],
    },
  ],
  quiz: [
    { type: "mcq", q: L("What is the inferred type of `x`?", "type ของ `x` ที่ถูก infer คืออะไร?"), code: `const x = "hello";`,
      options: ["`string`", "`\"hello\"`", "`any`", "`String`"], answer: 1,
      explain: L("A `const` can never change, so TypeScript infers the literal type.", "`const` เปลี่ยนค่าไม่ได้ TypeScript จึง infer เป็น literal type") },
    { type: "mcq", q: L("Which is true about `unknown`?", "ข้อใดถูกเกี่ยวกับ `unknown`?"),
      options: [L("Same as `any`", "เหมือน `any`"), L("You must narrow it before using it", "ต้อง narrow ก่อนใช้งาน"), L("It can only hold `undefined`", "เก็บได้แค่ `undefined`"), L("It is a runtime type", "เป็น type ตอน runtime")], answer: 1,
      explain: L("`unknown` is the type-safe counterpart of `any`.", "`unknown` คือ `any` แบบปลอดภัย") },
    { type: "fill", q: L("Make every field of `User` optional.", "ทำให้ทุก field ของ `User` เป็น optional"), code: `type Draft = ____<User>;`, answer: ["Partial"],
      explain: L("`Partial<T>` adds `?` to every property.", "`Partial<T>` เติม `?` ให้ทุก property") },
    { type: "mcq", q: L("What does `config.port ?? 3000` return when `port` is `0`?", "`config.port ?? 3000` ได้อะไรถ้า `port` เป็น `0`?"),
      options: ["`3000`", "`0`", "`undefined`", "`null`"], answer: 1,
      explain: L("`??` only falls back on `null` or `undefined`. `||` would have returned 3000.", "`??` ใช้ค่าสำรองเฉพาะเมื่อเป็น `null`/`undefined` ถ้าใช้ `||` จะได้ 3000") },
    { type: "fill", q: L("Constrain `K` to be a key of `T`.", "จำกัดให้ `K` เป็น key ของ `T`"), code: `function get<T, K extends ____ T>(o: T, k: K) {}`, answer: ["keyof"],
      explain: L("`keyof T` is the union of T's property names.", "`keyof T` คือ union ของชื่อ property ใน T") },
    { type: "mcq", q: L("What is the type of `Role`?", "`Role` มี type อะไร?"), code: `const R = ["a", "b"] as const;
type Role = (typeof R)[number];`,
      options: ["`string`", "`string[]`", "`\"a\" | \"b\"`", "`readonly string[]`"], answer: 2,
      explain: L("`as const` keeps the literals, and indexing with `[number]` gives the union of the elements.", "`as const` เก็บ literal ไว้ และ `[number]` ดึงเป็น union ของสมาชิก") },
    { type: "mcq", q: L("What does assigning to a `never` variable in the `default` branch give you?", "การ assign ให้ตัวแปร `never` ใน `default` ช่วยอะไร?"),
      options: [L("Faster code", "โค้ดเร็วขึ้น"), L("A compile error when a union member is not handled", "compile error ถ้ามีสมาชิกของ union ที่ไม่ได้จัดการ"), L("Removes the `default` branch", "ลบ `default` ทิ้ง"), L("Nothing", "ไม่มีผลอะไร")], answer: 1,
      explain: L("If a case is missing, the value is not `never`, so the assignment fails to compile.", "ถ้าขาด case ใด ค่านั้นจะไม่ใช่ `never` จึง compile ไม่ผ่าน") },
    { type: "mcq", q: L("Does `res.json() as User` validate the data?", "`res.json() as User` ตรวจสอบข้อมูลหรือไม่?"),
      options: [L("Yes, at runtime", "ใช่ ตอน runtime"), L("No, it is only a compile-time assertion", "ไม่ เป็นแค่การยืนยันตอน compile"), L("Only in strict mode", "เฉพาะ strict mode"), L("Only for interfaces", "เฉพาะ interface")], answer: 1,
      explain: L("Types are erased at runtime, so a cast checks nothing.", "type ถูกลบตอน runtime การ cast จึงไม่ได้ตรวจอะไรเลย") },
    { type: "fill", q: L("Get the return type of a function.", "ดึง type ที่ function คืนค่า"), code: `type R = ____<typeof fetchUser>;`, answer: ["ReturnType"],
      explain: L("`ReturnType<F>` extracts what F returns.", "`ReturnType<F>` ดึง type ที่ F คืนค่า") },
    { type: "mcq", q: L("Which can **only** be written with `type`, not `interface`?", "ข้อใดเขียนได้ **เฉพาะ** `type` ไม่ใช่ `interface`?"),
      options: [L("An object with optional fields", "object ที่มี field optional"), L("A union like `string | number`", "union เช่น `string | number`"), L("Methods", "method"), L("Readonly fields", "field แบบ readonly")], answer: 1,
      explain: L("Interfaces describe object shapes. Unions need a type alias.", "interface ใช้บอกหน้าตา object ส่วน union ต้องใช้ type alias") },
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
  ],
};
