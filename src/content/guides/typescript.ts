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
    title: L("Typed data structures: arrays, tuples, Map & Set", "Data structure ที่มี type: array, tuple, Map และ Set"),
    blocks: [
      { p: L(
        "TypeScript uses JavaScript's containers (arrays, objects, `Map`, `Set`) and adds types to what goes inside them. Once the container is typed, the compiler checks every push, lookup and loop for you. This lesson shows how to type each container, plus **tuples** and **readonly** arrays.",
        "TypeScript ใช้ container ของ JavaScript (array, object, `Map`, `Set`) แล้วเพิ่ม type ให้ของที่อยู่ข้างใน เมื่อ container มี type แล้ว compiler จะตรวจทุกการ push, การค้นหา และการวนลูปให้ บทนี้แสดงวิธีใส่ type ให้แต่ละ container รวมถึง **tuple** และ array แบบ **readonly**",
      )},
      { h: L("Arrays", "Array") },
      { p: L(
        "Write `number[]` or the equivalent `Array<number>`. An empty array needs an annotation, or TypeScript can't know what will go in it. Array methods keep the types flowing: `map` on a `User[]` with `u => u.name` gives a `string[]`.",
        "เขียน `number[]` หรือแบบเดียวกัน `Array<number>` array ว่างต้องระบุ type ไม่งั้น TypeScript ไม่รู้ว่าจะใส่อะไร method ของ array ส่งต่อ type ให้เอง: `map` บน `User[]` ด้วย `u => u.name` ได้ `string[]`",
      )},
      { code: `const scores: number[] = [];
scores.push(90);
scores.push("A");                      // error: string is not number

type User = { id: number; name: string; active: boolean };
const users: User[] = [{ id: 1, name: "Ada", active: true }];

const names = users.map(u => u.name);              // string[]
const firstActive = users.find(u => u.active);     // User | undefined
const total = scores.reduce((sum, s) => sum + s, 0);` },
      { warn: L(
        "`arr[i]` is typed as the element type even when `i` is out of range, so it may really be `undefined`. Turn on `noUncheckedIndexedAccess` in tsconfig to make the compiler include `undefined` in index results.",
        "`arr[i]` มี type เป็น type ของสมาชิกแม้ `i` จะเกินขอบเขต จึงอาจเป็น `undefined` จริงๆ ให้เปิด `noUncheckedIndexedAccess` ใน tsconfig เพื่อให้ compiler รวม `undefined` ในผลของการเข้าถึงด้วย index",
      )},
      { h: L("readonly arrays and tuples", "Array แบบ readonly และ tuple") },
      { p: L(
        "`readonly string[]` forbids `push`, `pop` and assignment, which is good for function parameters you don't intend to change. A **tuple** is a fixed-length array where each position has its own type, often used to return two values. `as const` turns a literal into a deeply readonly tuple or object with exact values.",
        "`readonly string[]` ห้าม `push`, `pop` และการกำหนดค่า เหมาะกับ parameter ของ function ที่ไม่ตั้งใจจะแก้ **tuple** คือ array ความยาวคงที่ที่แต่ละตำแหน่งมี type ของตัวเอง มักใช้คืนค่าสองค่า ส่วน `as const` เปลี่ยน literal ให้เป็น tuple หรือ object ที่ readonly ทั้งหมดและมีค่าตรงตัว",
      )},
      { code: `function sum(xs: readonly number[]) {
  xs.push(1);                          // error: push doesn't exist on readonly
  return xs.reduce((a, b) => a + b, 0);
}

function minMax(xs: number[]): [number, number] {
  return [Math.min(...xs), Math.max(...xs)];
}
const [lo, hi] = minMax([3, 1, 4]);    // lo: number, hi: number

const ROLES = ["admin", "editor", "viewer"] as const;
type Role = (typeof ROLES)[number];    // "admin" | "editor" | "viewer"` },
      { h: L("Objects as dictionaries", "Object ในฐานะ dictionary") },
      { p: L(
        "When the keys come from data rather than a fixed list, type the object as `Record<string, V>` or with an index signature. If the keys are a known set, use a union as the key type and the compiler will require every key.",
        "เมื่อ key มาจากข้อมูลแทนที่จะเป็นรายการที่รู้ล่วงหน้า ให้ระบุ type ของ object เป็น `Record<string, V>` หรือใช้ index signature ถ้า key เป็นชุดที่รู้แน่นอน ให้ใช้ union เป็น type ของ key แล้ว compiler จะบังคับให้มีทุก key",
      )},
      { code: `const stock: Record<string, number> = { apple: 3 };
stock["pear"] = 0;

const labels: Record<Role, string> = {          // must have all three roles
  admin: "Administrator",
  editor: "Editor",
  viewer: "Read only",
};` },
      { h: L("Map and Set", "Map และ Set") },
      { p: L(
        "`Map<K, V>` and `Set<T>` take their types as generics. `map.get(key)` returns `V | undefined`, because the key may be missing, so you have to handle that case. This is safer than a plain object, where a missing key isn't flagged.",
        "`Map<K, V>` และ `Set<T>` รับ type เป็น generic `map.get(key)` คืน `V | undefined` เพราะ key อาจไม่มี จึงต้องจัดการกรณีนั้น ซึ่งปลอดภัยกว่า object ธรรมดาที่ไม่เตือนเมื่อ key หายไป",
      )},
      { code: `const byId = new Map<number, User>();
for (const u of users) byId.set(u.id, u);

const u = byId.get(7);          // User | undefined
console.log(u?.name ?? "not found");

const tags = new Set<string>(["ts", "node"]);
tags.has("ts");                 // true
const unique = [...new Set(names)];` },
      { h: L("Which container?", "ใช้ container ไหน?") },
      { list: [
        L("**Array `T[]`:** an ordered list; you loop over it or access by index.", "**Array `T[]`:** รายการที่มีลำดับ ใช้วนลูปหรือเข้าถึงด้วย index"),
        L("**Tuple `[A, B]`:** a small fixed group of positions, like a function returning two values.", "**Tuple `[A, B]`:** กลุ่มตำแหน่งเล็กๆ ที่คงที่ เช่น function ที่คืนสองค่า"),
        L("**Object type / interface:** a record with known field names (a user, an order).", "**Object type / interface:** record ที่รู้ชื่อ field (ผู้ใช้, order)"),
        L("**`Map<K, V>`:** lookups by keys that come from data; O(1) get/set.", "**`Map<K, V>`:** ค้นหาด้วย key ที่มาจากข้อมูล get/set เป็น O(1)"),
        L("**`Set<T>`:** uniqueness and fast membership checks.", "**`Set<T>`:** ค่าไม่ซ้ำ และเช็กว่ามีอยู่ได้เร็ว"),
      ]},
      { summary: [
        L("Type empty arrays (`const xs: number[] = []`); methods like `map` and `find` infer the rest.", "ระบุ type ให้ array ว่าง (`const xs: number[] = []`) แล้ว method อย่าง `map` และ `find` อนุมานส่วนที่เหลือให้"),
        L("`readonly T[]` for inputs you won't change; tuples for fixed positions; `as const` for literal values.", "ใช้ `readonly T[]` กับ input ที่ไม่แก้, tuple กับตำแหน่งคงที่ และ `as const` กับค่า literal"),
        L("`Record<K, V>` for dictionaries; a union key forces every key to exist.", "`Record<K, V>` สำหรับ dictionary และ key ที่เป็น union บังคับให้มีทุก key"),
        L("`Map.get` returns `V | undefined`: handle the missing case.", "`Map.get` คืน `V | undefined` ต้องจัดการกรณีที่ไม่มี"),
      ]},
    ],
  },
  {
    title: L("Control flow: if, switch & loops", "Control flow: if, switch และลูป"),
    blocks: [
      { p: L(
        "TypeScript's `if`, `switch` and loops are exactly JavaScript's. What TypeScript adds is that it **follows your control flow**: after `if (x === null) return`, it knows `x` isn't null below. This lesson covers the loop forms and shows how control flow and types work together, including the `never` trick that catches a forgotten case.",
        "`if`, `switch` และลูปของ TypeScript เหมือน JavaScript ทุกอย่าง สิ่งที่ TypeScript เพิ่มคือมัน **ติดตาม control flow** ของเรา: หลัง `if (x === null) return` มันรู้ว่าข้างล่าง `x` ไม่เป็น null บทนี้สอนรูปแบบของลูปและแสดงว่า control flow กับ type ทำงานร่วมกันอย่างไร รวมถึงเทคนิค `never` ที่จับ case ที่ลืมเขียน",
      )},
      { h: L("if and early returns narrow types", "if และ early return ช่วย narrow type") },
      { code: `function greet(name: string | null) {
  if (name === null) return "Hello, guest";   // guard clause
  return \`Hello, \${name.toUpperCase()}\`;     // name: string here
}

const discount = isMember ? 0.1 : 0;           // ternary picks a value
const city = user?.address?.city ?? "unknown"; // optional chaining + default` },
      { h: L("switch with exhaustiveness checking", "switch พร้อมการตรวจว่าครบทุกกรณี") },
      { p: L(
        "When you `switch` over a union, each `case` narrows the value. In the `default` branch, assign the value to a variable of type `never`. If every case is handled, nothing can reach there and it compiles. If someone later adds a new member to the union, this line becomes a compile error that points at the switch you forgot to update.",
        "เมื่อ `switch` บน union แต่ละ `case` จะ narrow ค่าให้ ในส่วน `default` ให้กำหนดค่าให้ตัวแปร type `never` ถ้าจัดการครบทุก case จะไม่มีอะไรไปถึงตรงนั้นและ compile ผ่าน ถ้าวันหลังมีคนเพิ่มสมาชิกใหม่ใน union บรรทัดนี้จะกลายเป็น compile error ที่ชี้ไปยัง switch ที่ลืมแก้",
      )},
      { code: `type Status = "pending" | "paid" | "shipped";

function label(s: Status): string {
  switch (s) {
    case "pending": return "Waiting for payment";
    case "paid":    return "Preparing";
    case "shipped": return "On the way";
    default: {
      const unreachable: never = s;     // error here if a case is missing
      return unreachable;
    }
  }
}` },
      { h: L("Loops", "ลูป") },
      { list: [
        L("`for (let i = 0; i < n; i++)`: when you need the index.", "`for (let i = 0; i < n; i++)`: เมื่อต้องการ index"),
        L("`for (const x of xs)`: each value of an array, string, Map or Set; works with `break`, `continue` and `await`.", "`for (const x of xs)`: แต่ละค่าของ array, string, Map หรือ Set ใช้กับ `break`, `continue` และ `await` ได้"),
        L("`for (const key in obj)`: object keys only. `key` is typed `string`, not `keyof typeof obj`.", "`for (const key in obj)`: key ของ object เท่านั้น และ `key` มี type เป็น `string` ไม่ใช่ `keyof typeof obj`"),
        L("`while` / `do...while`: an unknown number of rounds.", "`while` / `do...while`: จำนวนรอบที่ไม่รู้ล่วงหน้า"),
        L("`xs.forEach(fn)`: no `break`, ignores `await`. Prefer `for...of`.", "`xs.forEach(fn)`: `break` ไม่ได้และไม่สนใจ `await` ใช้ `for...of` ดีกว่า"),
      ]},
      { code: `for (const [i, u] of users.entries()) console.log(i, u.name);

for (const [key, value] of Object.entries(config)) {
  // key: string, value: the union of config's value types
}

for (const [id, user] of byId) { /* Map iterates as [key, value] */ }` },
      { tip: L(
        "`Object.keys(obj)` is typed as `string[]`, not as the object's exact keys, because an object may have extra properties at runtime. If you are sure, cast: `(Object.keys(obj) as (keyof typeof obj)[])`.",
        "`Object.keys(obj)` มี type เป็น `string[]` ไม่ใช่ key ตรงตัวของ object เพราะตอน runtime object อาจมี property อื่นเพิ่มมา ถ้ามั่นใจให้ cast: `(Object.keys(obj) as (keyof typeof obj)[])`",
      )},
      { h: L("Errors", "Error") },
      { p: L(
        "In a `catch`, the error is typed `unknown`, because JavaScript can throw anything. Narrow it with `instanceof Error` before reading `.message`. For expected failures (validation, not found), many TypeScript codebases return a **result object** instead of throwing, so the caller must handle both outcomes.",
        "ใน `catch` error มี type เป็น `unknown` เพราะ JavaScript throw อะไรก็ได้ ต้อง narrow ด้วย `instanceof Error` ก่อนอ่าน `.message` สำหรับความล้มเหลวที่คาดไว้ (validation, ไม่พบข้อมูล) โค้ด TypeScript หลายที่คืน **result object** แทนการ throw เพื่อบังคับให้ผู้เรียกจัดการทั้งสองผลลัพธ์",
      )},
      { code: `type Result<T> = { ok: true; value: T } | { ok: false; error: string };

function parseAge(input: string): Result<number> {
  const n = Number(input);
  if (!Number.isInteger(n) || n < 0) return { ok: false, error: "not a valid age" };
  return { ok: true, value: n };
}

const r = parseAge("42");
if (r.ok) console.log(r.value + 1);   // narrowed to the success shape
else console.error(r.error);` },
      { summary: [
        L("Control flow narrows types: after a guard clause, the checked case is gone.", "control flow narrow type ให้: หลัง guard clause กรณีที่ตรวจแล้วจะหายไป"),
        L("Add `const x: never = value` in `default` to catch unhandled union members.", "ใส่ `const x: never = value` ใน `default` เพื่อจับสมาชิกของ union ที่ไม่ได้จัดการ"),
        L("`for...of` for values (and `await`), `for...in` only for keys; avoid `forEach` with async.", "`for...of` สำหรับค่า (และ `await`), `for...in` เฉพาะ key และเลี่ยง `forEach` กับ async"),
        L("Caught errors are `unknown`; a `Result<T>` union makes failures explicit.", "error ที่ catch ได้เป็น `unknown` และ union `Result<T>` ทำให้ความล้มเหลวชัดเจน"),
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
  {
    title: L("Building and calling APIs", "สร้างและเรียก API"),
    blocks: [
      { p: L(
        "TypeScript is most useful at the edges of a program, where data comes in from the network. This lesson builds a small typed REST API with Express, validates requests with Zod so the types are actually true at runtime, and then writes a typed client that calls an API with `fetch`.",
        "TypeScript มีประโยชน์ที่สุดที่ขอบของโปรแกรม ตรงที่ข้อมูลเข้ามาจากเครือข่าย บทนี้สร้าง REST API เล็กๆ ที่มี type ด้วย Express ใช้ Zod validate request เพื่อให้ type เป็นจริงตอน runtime แล้วเขียน client ที่มี type ซึ่งเรียก API ด้วย `fetch`",
      )},
      { h: L("Setting up a TypeScript server", "ตั้งค่า server ที่เป็น TypeScript") },
      { code: `npm init -y
npm i express zod
npm i -D typescript tsx @types/express @types/node
npx tsc --init
npx tsx watch src/server.ts      # run TypeScript directly, restart on change`, lang: "bash" },
      { p: L(
        "Packages written in plain JavaScript ship their types separately as `@types/<name>`. Express is one of them. Packages written in TypeScript (Zod, Prisma) include their own types.",
        "package ที่เขียนด้วย JavaScript ธรรมดาแยก type ไว้ใน `@types/<name>` ซึ่ง Express ก็เป็นแบบนั้น ส่วน package ที่เขียนด้วย TypeScript (Zod, Prisma) มี type มาในตัว",
      )},
      { h: L("One schema, two jobs", "schema เดียว ใช้สองงาน") },
      { p: L(
        "A Zod schema validates data at runtime **and** produces a TypeScript type with `z.infer`. Define the request shape once and you never have a type that says one thing while the data says another.",
        "schema ของ Zod validate ข้อมูลตอน runtime **และ** สร้าง type ของ TypeScript ด้วย `z.infer` ประกาศรูปร่างของ request ครั้งเดียว แล้วจะไม่มีวันที่ type บอกอย่างหนึ่งแต่ข้อมูลเป็นอีกอย่าง",
      )},
      { code: `import { z } from "zod";

export const CreateUser = z.object({
  email: z.string().email(),
  name: z.string().min(1).max(100),
  age: z.number().int().nonnegative().optional(),
});
export type CreateUser = z.infer<typeof CreateUser>;
// { email: string; name: string; age?: number | undefined }` },
      { h: L("Typed Express routes", "Route ของ Express ที่มี type") },
      { p: L(
        "`Request` takes generics for the route params, response body and request body, in that order. Use `safeParse` on `req.body`: it returns either the typed data or a list of errors, without throwing.",
        "`Request` รับ generic สำหรับ route param, response body และ request body ตามลำดับ ใช้ `safeParse` กับ `req.body` ซึ่งคืนข้อมูลที่มี type หรือรายการ error โดยไม่ throw",
      )},
      { code: `import express, { type Request, type Response } from "express";

type User = CreateUser & { id: string };
const users = new Map<string, User>();

const app = express();
app.use(express.json());

app.get("/users/:id", (req: Request<{ id: string }>, res: Response<User | { error: string }>) => {
  const user = users.get(req.params.id);
  if (!user) return res.status(404).json({ error: "not found" });
  res.json(user);
});

app.post("/users", (req, res) => {
  const parsed = CreateUser.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: parsed.error.issues });
  const user: User = { id: crypto.randomUUID(), ...parsed.data };
  users.set(user.id, user);
  res.status(201).json(user);
});

app.listen(3000);` },
      { tip: L(
        "Want this structure built in? **NestJS** is a TypeScript-first framework with controllers, services and dependency injection (similar to Spring Boot), and **Fastify** generates types from JSON schemas. For a full-stack TypeScript app, **tRPC** lets the frontend call server functions with shared types and no REST layer at all.",
        "อยากได้โครงสร้างนี้มาในตัว? **NestJS** คือ framework ที่ออกแบบมาสำหรับ TypeScript มี controller, service และ dependency injection (คล้าย Spring Boot) ส่วน **Fastify** สร้าง type จาก JSON schema และสำหรับแอป full-stack ที่เป็น TypeScript **tRPC** ให้ frontend เรียก function ของ server ด้วย type ที่แชร์กันโดยไม่ต้องมีชั้น REST เลย",
      )},
      { h: L("A typed API client", "API client ที่มี type") },
      { p: L(
        "On the calling side, `res.json()` returns `Promise<any>`. Wrap `fetch` in a small generic helper that checks the status, sets a timeout and validates the body with a schema. Every call site then gets a real, checked type.",
        "ฝั่งที่เรียก `res.json()` คืน `Promise<any>` ให้ครอบ `fetch` ด้วย helper ที่เป็น generic ซึ่งตรวจ status ตั้ง timeout และ validate body ด้วย schema ทุกจุดที่เรียกจะได้ type ที่ถูกตรวจแล้วจริงๆ",
      )},
      { code: `async function api<T>(path: string, schema: z.ZodType<T>, init?: RequestInit): Promise<T> {
  const res = await fetch(\`https://api.example.com\${path}\`, {
    ...init,
    headers: { "Content-Type": "application/json", ...init?.headers },
    signal: AbortSignal.timeout(5000),
  });
  if (!res.ok) throw new Error(\`\${init?.method ?? "GET"} \${path} failed: \${res.status}\`);
  return schema.parse(await res.json());
}

const UserOut = z.object({ id: z.string(), email: z.string(), name: z.string() });

const user = await api("/users/42", UserOut);         // typed as { id; email; name }
const created = await api("/users", UserOut, {
  method: "POST",
  body: JSON.stringify({ email: "ada@x.com", name: "Ada" }),
});` },
      { summary: [
        L("JavaScript packages need `@types/…`; run TS directly with `tsx`.", "package ที่เป็น JavaScript ต้องมี `@types/…` และรัน TS ได้ตรงๆ ด้วย `tsx`"),
        L("Zod schema = runtime validation + `z.infer` type, from one definition.", "schema ของ Zod = validation ตอน runtime + type จาก `z.infer` จากการประกาศครั้งเดียว"),
        L("`Request<Params, ResBody, ReqBody>` types Express handlers; `safeParse` the body.", "`Request<Params, ResBody, ReqBody>` ใส่ type ให้ handler ของ Express และใช้ `safeParse` กับ body"),
        L("Wrap `fetch` in a generic helper that checks status, times out and validates.", "ครอบ `fetch` ด้วย helper แบบ generic ที่ตรวจ status, มี timeout และ validate"),
      ]},
    ],
  },
  {
    title: L("Connecting to a database", "การเชื่อมต่อ database"),
    blocks: [
      { p: L(
        "The big win of TypeScript with a database is that query results get real types, so a renamed column becomes a compile error instead of a production bug. There are three common levels: a raw driver where you declare the row type yourself, a type-safe query builder, and an ORM that generates types from a schema. This lesson shows each, with PostgreSQL.",
        "ข้อดีใหญ่ของการใช้ TypeScript กับ database คือผลของ query ได้ type จริง คอลัมน์ที่เปลี่ยนชื่อจึงกลายเป็น compile error แทนที่จะเป็นบั๊กบน production มี 3 ระดับที่นิยม: driver ตรงๆ ที่เราประกาศ type ของแถวเอง, query builder ที่ type-safe และ ORM ที่สร้าง type จาก schema บทนี้แสดงแต่ละแบบกับ PostgreSQL",
      )},
      { h: L("The connection string", "Connection string") },
      { p: L(
        "Read it from an environment variable and fail fast at startup if it's missing. Parsing `process.env` with Zod gives you a typed, validated config object instead of `string | undefined` everywhere.",
        "อ่านจาก environment variable และให้ fail ทันทีตอน startup ถ้าไม่มี การ parse `process.env` ด้วย Zod ทำให้ได้ object config ที่มี type และผ่านการตรวจแล้ว แทนที่จะเป็น `string | undefined` ทุกที่",
      )},
      { code: `// env.ts
import { z } from "zod";
export const env = z.object({
  DATABASE_URL: z.string().url(),
  JWT_SECRET: z.string().min(32),
  PORT: z.coerce.number().default(3000),
}).parse(process.env);          // throws at startup with a clear message` },
      { h: L("1. Raw driver: pg with typed rows", "1. Driver ตรงๆ: pg กับแถวที่มี type") },
      { p: L(
        "`pool.query<Row>` lets you say what each row looks like. TypeScript trusts you here (it can't read your SQL), so keep the row type next to the query. Always pass values as `$1` parameters.",
        "`pool.query<Row>` ให้เราบอกว่าแต่ละแถวหน้าตาเป็นอย่างไร ตรงนี้ TypeScript เชื่อเรา (มันอ่าน SQL ไม่ได้) จึงควรวาง type ของแถวไว้ข้าง query และส่งค่าเป็น parameter `$1` เสมอ",
      )},
      { code: `import pg from "pg";
import { env } from "./env";

export const pool = new pg.Pool({ connectionString: env.DATABASE_URL, max: 10 });

type UserRow = { id: number; email: string; name: string; created_at: Date };

export async function findUser(email: string): Promise<UserRow | null> {
  const { rows } = await pool.query<UserRow>(
    "SELECT id, email, name, created_at FROM users WHERE email = $1",
    [email],
  );
  return rows[0] ?? null;
}` },
      { h: L("2. ORM: Prisma", "2. ORM: Prisma") },
      { p: L(
        "With Prisma you describe tables in `schema.prisma`, run a migration, and Prisma generates a client whose methods and results are fully typed from that schema. Selecting only some fields even narrows the result type. See the Prisma track for the details.",
        "กับ Prisma เราอธิบายตารางใน `schema.prisma` รัน migration แล้ว Prisma สร้าง client ที่ method และผลลัพธ์มี type ครบจาก schema นั้น การเลือกแค่บาง field ยัง narrow type ของผลลัพธ์ด้วย รายละเอียดดูได้ในแทร็ก Prisma",
      )},
      { code: `// schema.prisma
model User {
  id        Int      @id @default(autoincrement())
  email     String   @unique
  name      String
  posts     Post[]
}`, lang: "prisma" },
      { code: `import { PrismaClient } from "@prisma/client";
export const prisma = new PrismaClient();          // create once, reuse

const user = await prisma.user.findUnique({
  where: { email: "ada@x.com" },
  select: { id: true, name: true },
});
// user: { id: number; name: string } | null

await prisma.$transaction(async (tx) => {
  const u = await tx.user.create({ data: { email: "b@x.com", name: "B" } });
  await tx.post.create({ data: { title: "Hi", authorId: u.id } });
});` },
      { h: L("3. Query builder: Drizzle or Kysely", "3. Query builder: Drizzle หรือ Kysely") },
      { p: L(
        "A middle ground: you write something close to SQL in TypeScript, and the result types come from your table definitions. Drizzle is light, SQL-like and serverless-friendly, and it's popular in Next.js projects.",
        "ทางสายกลาง: เขียนสิ่งที่ใกล้เคียง SQL ใน TypeScript แล้ว type ของผลลัพธ์มาจากการประกาศตาราง Drizzle เบา คล้าย SQL และเหมาะกับ serverless จึงนิยมในโปรเจกต์ Next.js",
      )},
      { code: `import { pgTable, serial, text } from "drizzle-orm/pg-core";
import { eq } from "drizzle-orm";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  email: text("email").notNull().unique(),
  name: text("name").notNull(),
});

const rows = await db.select().from(users).where(eq(users.email, email));
// rows: { id: number; email: string; name: string }[]` },
      { warn: L(
        "In dev servers with hot reload (Next.js, `tsx watch`), each reload can create a new client and pool until the database runs out of connections. Store the client on `globalThis` in development so it's reused.",
        "ใน dev server ที่มี hot reload (Next.js, `tsx watch`) การ reload แต่ละครั้งอาจสร้าง client และ pool ใหม่จน database หมด connection ให้เก็บ client ไว้บน `globalThis` ตอน development เพื่อใช้ซ้ำ",
      )},
      { summary: [
        L("Parse `process.env` with Zod at startup: typed config, fail fast.", "parse `process.env` ด้วย Zod ตอน startup: config มี type และ fail ทันที"),
        L("`pg`: `pool.query<Row>(sql, [params])`; you declare the row type.", "`pg`: `pool.query<Row>(sql, [params])` เราประกาศ type ของแถวเอง"),
        L("Prisma generates fully typed queries from `schema.prisma`; Drizzle/Kysely give typed SQL-like builders.", "Prisma สร้าง query ที่มี type ครบจาก `schema.prisma` ส่วน Drizzle/Kysely ให้ builder ที่คล้าย SQL และมี type"),
        L("Create one client/pool and reuse it (watch out for hot reload).", "สร้าง client/pool ตัวเดียวแล้วใช้ซ้ำ (ระวัง hot reload)"),
      ]},
    ],
  },
  {
    title: L("Authentication", "Authentication"),
    blocks: [
      { p: L(
        "The authentication flow is the same in TypeScript as in JavaScript: hash passwords, log in, issue a token or session, protect routes. What TypeScript adds is making the **logged-in user** a typed value: the token payload is validated, `req.user` has a known shape, and routes that need a user can't forget to check. This lesson builds that in Express, then looks at ready-made options.",
        "ขั้นตอน authentication ใน TypeScript เหมือนกับ JavaScript: hash รหัสผ่าน, login, ออก token หรือ session, ป้องกัน route สิ่งที่ TypeScript เพิ่มคือทำให้ **ผู้ใช้ที่ login แล้ว** เป็นค่าที่มี type: payload ของ token ถูก validate, `req.user` มีรูปร่างที่รู้แน่นอน และ route ที่ต้องการผู้ใช้จะลืมตรวจไม่ได้ บทนี้สร้างสิ่งนั้นใน Express แล้วดูตัวเลือกสำเร็จรูป",
      )},
      { h: L("Hashing and signing", "การ hash และการเซ็น") },
      { p: L(
        "Hash passwords with **bcrypt** or **argon2** (slow, salted). Sign tokens with **jose**, a modern, fully typed JWT library that works in Node, edge runtimes and the browser. Keep tokens short-lived.",
        "hash รหัสผ่านด้วย **bcrypt** หรือ **argon2** (ช้าและมี salt) และเซ็น token ด้วย **jose** ซึ่งเป็น library JWT สมัยใหม่ที่มี type ครบ ใช้ได้ทั้ง Node, edge runtime และ browser ให้ token อายุสั้น",
      )},
      { code: `import bcrypt from "bcrypt";
import { SignJWT, jwtVerify } from "jose";
import { z } from "zod";
import { env } from "./env";

const secret = new TextEncoder().encode(env.JWT_SECRET);

export const Claims = z.object({
  sub: z.string(),
  role: z.enum(["user", "admin"]),
});
export type Claims = z.infer<typeof Claims>;

export const hashPassword = (pw: string) => bcrypt.hash(pw, 12);
export const checkPassword = (pw: string, hash: string) => bcrypt.compare(pw, hash);

export function signToken(c: Claims): Promise<string> {
  return new SignJWT({ role: c.role })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(c.sub)
    .setExpirationTime("15m")
    .sign(secret);
}

export async function verifyToken(token: string): Promise<Claims> {
  const { payload } = await jwtVerify(token, secret);   // throws if forged or expired
  return Claims.parse(payload);                         // and check the shape
}` },
      { h: L("Adding user to the Request type", "เพิ่ม user เข้าไปใน type ของ Request") },
      { p: L(
        "Express's `Request` has no `user` property. Use **declaration merging** to add one: declare the same interface again in a `.d.ts` file, and TypeScript merges the two. Now `req.user` is typed in every handler.",
        "`Request` ของ Express ไม่มี property `user` ให้ใช้ **declaration merging** เพิ่มเข้าไป: ประกาศ interface เดิมอีกครั้งในไฟล์ `.d.ts` แล้ว TypeScript จะรวมทั้งสองเข้าด้วยกัน ตอนนี้ `req.user` มี type ในทุก handler",
      )},
      { code: `// src/types/express.d.ts
import type { Claims } from "../auth";

declare global {
  namespace Express {
    interface Request {
      user?: Claims;
    }
  }
}
export {};` },
      { h: L("Middleware that guarantees a user", "Middleware ที่รับประกันว่ามีผู้ใช้") },
      { code: `import type { RequestHandler } from "express";

export const requireAuth: RequestHandler = async (req, res, next) => {
  const token = req.headers.authorization?.replace(/^Bearer /, "");
  if (!token) return res.status(401).json({ error: "login required" });
  try {
    req.user = await verifyToken(token);
    next();
  } catch {
    res.status(401).json({ error: "invalid or expired token" });
  }
};

export const requireRole = (role: Claims["role"]): RequestHandler => (req, res, next) =>
  req.user?.role === role ? next() : res.status(403).json({ error: "forbidden" });

app.post("/auth/login", async (req, res) => {
  const { email, password } = LoginBody.parse(req.body);
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user || !(await checkPassword(password, user.passwordHash)))
    return res.status(401).json({ error: "invalid email or password" });
  res.json({ token: await signToken({ sub: String(user.id), role: user.role }) });
});

app.delete("/posts/:id", requireAuth, requireRole("admin"), deletePost);` },
      { tip: L(
        "`req.user` is still optional (`Claims | undefined`) inside handlers, because TypeScript can't see that the middleware ran. Either use `req.user!` right after `requireAuth`, or write a small `authed(handler)` wrapper that passes the user in as a non-optional argument.",
        "`req.user` ยังเป็น optional (`Claims | undefined`) ใน handler เพราะ TypeScript มองไม่เห็นว่า middleware ทำงานแล้ว จะใช้ `req.user!` ต่อจาก `requireAuth` เลยก็ได้ หรือเขียน wrapper เล็กๆ `authed(handler)` ที่ส่ง user เข้าไปเป็น argument ที่ไม่ใช่ optional",
      )},
      { h: L("Ready-made options", "ตัวเลือกสำเร็จรูป") },
      { list: [
        L("**Auth.js (NextAuth):** sign in with Google, GitHub, email links; sessions in cookies; built for Next.js.", "**Auth.js (NextAuth):** login ด้วย Google, GitHub, ลิงก์ทางอีเมล เก็บ session ใน cookie ออกแบบมาสำหรับ Next.js"),
        L("**Better Auth** / **Lucia-style** libraries: TypeScript-first auth you host yourself with your own database.", "library อย่าง **Better Auth** / **แบบ Lucia**: auth ที่ออกแบบมาสำหรับ TypeScript โฮสต์เองด้วย database ของเรา"),
        L("**Clerk, Auth0, Supabase Auth, Firebase Auth:** hosted services with typed SDKs; least code, monthly cost at scale.", "**Clerk, Auth0, Supabase Auth, Firebase Auth:** บริการที่โฮสต์ให้พร้อม SDK ที่มี type โค้ดน้อยที่สุด แต่มีค่าใช้จ่ายรายเดือนเมื่อขยาย"),
        L("**Passport.js:** the classic Express middleware with hundreds of login strategies.", "**Passport.js:** middleware คลาสสิกของ Express ที่มี strategy การ login หลายร้อยแบบ"),
      ]},
      { summary: [
        L("bcrypt/argon2 for passwords; `jose` for typed JWT sign/verify.", "ใช้ bcrypt/argon2 กับรหัสผ่าน และ `jose` สำหรับเซ็น/ตรวจ JWT ที่มี type"),
        L("Validate the token payload with a schema; don't trust it as `any`.", "validate payload ของ token ด้วย schema อย่าเชื่อมันเป็น `any`"),
        L("Declaration merging adds `user` to Express's `Request` type.", "declaration merging เพิ่ม `user` เข้าไปใน type `Request` ของ Express"),
        L("For real products, consider Auth.js, Better Auth or a hosted provider.", "สำหรับผลิตภัณฑ์จริง ลองพิจารณา Auth.js, Better Auth หรือ provider ที่โฮสต์ให้"),
      ]},
    ],
  },
  {
    title: L("Popular libraries", "Library ยอดนิยม"),
    blocks: [
      { p: L(
        "Most TypeScript projects use the same core set of libraries, chosen because their types are excellent: the compiler can check how you use them. This lesson groups them by job, for both the backend and the frontend, so you can recognise a stack at a glance and pick good defaults.",
        "โปรเจกต์ TypeScript ส่วนใหญ่ใช้ library ชุดหลักเดียวกัน ที่ถูกเลือกเพราะ type ดีมาก compiler จึงตรวจวิธีที่เราใช้ได้ บทนี้แบ่งตามหน้าที่ทั้งฝั่ง backend และ frontend เพื่อให้ดู stack ออกได้ทันทีและเลือกค่าเริ่มต้นที่ดีได้",
      )},
      { h: L("Validation", "Validation") },
      { list: [
        L("**Zod:** the standard. Schemas that validate at runtime and infer types. Used by tRPC, React Hook Form, Astro and many more.", "**Zod:** ตัวมาตรฐาน schema ที่ validate ตอน runtime และอนุมาน type ได้ tRPC, React Hook Form, Astro และอื่นๆ อีกมากใช้มัน"),
        L("**Valibot** (smaller bundles) and **ArkType** (very fast) are alternatives with the same idea.", "**Valibot** (bundle เล็กกว่า) และ **ArkType** (เร็วมาก) เป็นตัวเลือกอื่นที่ใช้แนวคิดเดียวกัน"),
      ]},
      { h: L("Backend", "Backend") },
      { list: [
        L("**NestJS:** structured framework with decorators and DI, close to Spring Boot.", "**NestJS:** framework ที่มีโครงสร้าง ใช้ decorator และ DI ใกล้เคียง Spring Boot"),
        L("**Express** + `@types/express`, **Fastify**, **Hono:** lighter HTTP frameworks.", "**Express** + `@types/express`, **Fastify**, **Hono:** HTTP framework ที่เบากว่า"),
        L("**tRPC:** end-to-end typed API calls between your own frontend and backend.", "**tRPC:** การเรียก API ที่มี type ตลอดเส้นทางระหว่าง frontend และ backend ของเราเอง"),
        L("**Prisma**, **Drizzle**, **Kysely**, **TypeORM:** typed database access.", "**Prisma**, **Drizzle**, **Kysely**, **TypeORM:** เข้าถึง database แบบมี type"),
      ]},
      { code: `// NestJS: looks familiar if you know Spring
@Controller("users")
export class UsersController {
  constructor(private readonly users: UsersService) {}   // injected

  @Get(":id")
  find(@Param("id") id: string) {
    return this.users.find(id);
  }
}` },
      { h: L("Frontend", "Frontend") },
      { list: [
        L("**React** / **Next.js**, **Angular** (TypeScript by default), **Vue**, **Svelte:** UI frameworks.", "**React** / **Next.js**, **Angular** (ใช้ TypeScript เป็นค่าเริ่มต้น), **Vue**, **Svelte:** UI framework"),
        L("**TanStack Query:** fetching, caching and refetching server data, with typed results.", "**TanStack Query:** ดึงข้อมูล, cache และดึงซ้ำข้อมูลจาก server พร้อมผลลัพธ์ที่มี type"),
        L("**React Hook Form** + Zod: forms with typed, validated values.", "**React Hook Form** + Zod: form ที่ค่ามี type และผ่านการ validate"),
        L("**Zustand:** small global state store. **Tailwind CSS:** utility-first styling.", "**Zustand:** store สำหรับ state กลางขนาดเล็ก ส่วน **Tailwind CSS:** การจัดสไตล์แบบ utility-first"),
      ]},
      { h: L("Utilities", "Utility") },
      { list: [
        L("**date-fns** or **dayjs:** dates. The new built-in `Temporal` API is arriving in runtimes.", "**date-fns** หรือ **dayjs:** จัดการวันที่ และ API `Temporal` ใหม่ที่มีในตัวกำลังมาถึงใน runtime ต่างๆ"),
        L("**ts-pattern:** pattern matching with exhaustiveness checks, a cleaner `switch` for unions.", "**ts-pattern:** pattern matching พร้อมการตรวจว่าครบทุกกรณี เป็น `switch` ที่สะอาดกว่าสำหรับ union"),
        L("**type-fest:** a collection of extra utility types.", "**type-fest:** ชุด utility type เพิ่มเติม"),
        L("**pino:** structured logging. **ky** / **ofetch:** small typed wrappers around `fetch`.", "**pino:** logging แบบมีโครงสร้าง ส่วน **ky** / **ofetch:** wrapper ขนาดเล็กที่มี type รอบ `fetch`"),
      ]},
      { h: L("Tooling", "เครื่องมือ") },
      { list: [
        L("**tsc --noEmit:** type-check only (bundlers usually strip types without checking).", "**tsc --noEmit:** ตรวจ type อย่างเดียว (bundler ส่วนใหญ่แค่ลบ type ทิ้งโดยไม่ตรวจ)"),
        L("**tsx:** run `.ts` files directly in Node. Node 23+ can also strip types natively.", "**tsx:** รันไฟล์ `.ts` ใน Node ได้ตรงๆ และ Node 23+ ลบ type เองได้ด้วย"),
        L("**Vite** (frontend builds), **tsup** (bundle a library), **Vitest** (tests with the same config as Vite).", "**Vite** (build frontend), **tsup** (bundle library), **Vitest** (เทสต์ด้วย config เดียวกับ Vite)"),
        L("**ESLint** with **typescript-eslint**, plus **Prettier** or **Biome** for formatting.", "**ESLint** กับ **typescript-eslint** และ **Prettier** หรือ **Biome** สำหรับจัดรูปแบบโค้ด"),
      ]},
      { code: `// Vitest: tests are TypeScript too
import { describe, it, expect } from "vitest";
import { parseAge } from "./parse";

describe("parseAge", () => {
  it("rejects negative numbers", () => {
    expect(parseAge("-1")).toEqual({ ok: false, error: "not a valid age" });
  });
});` },
      { summary: [
        L("Zod for validation and inferred types.", "Zod สำหรับ validation และ type ที่อนุมานได้"),
        L("Backend: NestJS (structured) or Express/Fastify/Hono; Prisma/Drizzle for data; tRPC for full-stack types.", "backend: NestJS (มีโครงสร้าง) หรือ Express/Fastify/Hono, Prisma/Drizzle สำหรับข้อมูล และ tRPC สำหรับ type แบบ full-stack"),
        L("Frontend: React/Next.js, TanStack Query, React Hook Form, Zustand.", "frontend: React/Next.js, TanStack Query, React Hook Form, Zustand"),
        L("Run `tsc --noEmit` in CI: most tools strip types without checking them.", "รัน `tsc --noEmit` ใน CI เพราะเครื่องมือส่วนใหญ่ลบ type โดยไม่ตรวจ"),
      ]},
    ],
  },
];
