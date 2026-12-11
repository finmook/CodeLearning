import { L, type Lesson } from "../types";

export const lessons: Lesson[] = [
  {
    title: L("JavaScript data types", "Data type ของ JavaScript"),
    blocks: [
      { p: L(
        "Node.js runs JavaScript, so everything starts with JavaScript's types. There are only a few, values can change type at runtime, and the language converts between types silently in places you might not expect. Knowing the rules prevents a whole class of bugs and answers several classic interview questions.",
        "Node.js รัน JavaScript ทุกอย่างจึงเริ่มจาก type ของ JavaScript ซึ่งมีไม่กี่ตัว ค่าเปลี่ยน type ได้ตอน runtime และภาษาแปลง type ให้เงียบๆ ในจุดที่อาจไม่คาดคิด การรู้กฎพวกนี้ป้องกันบั๊กได้ทั้งกลุ่ม และตอบคำถามสัมภาษณ์คลาสสิกได้หลายข้อ",
      )},
      { h: L("The seven primitives and objects", "Primitive เจ็ดตัวและ object") },
      { p: L(
        "**Primitives** are simple, immutable values: `string`, `number`, `boolean`, `undefined`, `null`, `bigint` and `symbol`. Everything else is an **object**: plain objects, arrays, functions, dates, maps. Primitives are copied by value; objects are shared by reference, so changing an object through one variable changes it for every variable pointing at it.",
        "**primitive** คือค่าเรียบง่ายที่แก้ไขไม่ได้: `string`, `number`, `boolean`, `undefined`, `null`, `bigint` และ `symbol` ที่เหลือทั้งหมดเป็น **object**: object ธรรมดา, array, function, date, map primitive ถูก copy ตามค่า ส่วน object ถูกแชร์ตาม reference ดังนั้นการแก้ object ผ่านตัวแปรหนึ่งจะเปลี่ยนมันสำหรับทุกตัวแปรที่ชี้ไปที่มัน",
      )},
      { code: `let a = 5;
let b = a;   b++;          // a is still 5: primitives are copied

const u1 = { name: "Ada" };
const u2 = u1;
u2.name = "Bob";           // u1.name is now "Bob" too: same object

const copy = { ...u1 };              // shallow copy
const deep = structuredClone(u1);    // deep copy (Node 17+)`, lang: "js" },
      { h: L("Checking types", "การตรวจ type") },
      { p: L(
        "`typeof` returns a string naming the type, with two famous quirks: `typeof null` is `\"object\"` (a bug kept for compatibility), and arrays are also `\"object\"`. Use `Array.isArray` for arrays and `x === null` for null.",
        "`typeof` คืน string ที่เป็นชื่อ type และมีความแปลกสองข้อที่มีชื่อเสียง: `typeof null` เป็น `\"object\"` (บั๊กที่เก็บไว้เพื่อความเข้ากันได้) และ array ก็เป็น `\"object\"` เช่นกัน ใช้ `Array.isArray` กับ array และ `x === null` กับ null",
      )},
      { code: `typeof "hi"        // "string"
typeof 42          // "number"   (integers and decimals share one type)
typeof 10n         // "bigint"
typeof undefined   // "undefined"
typeof null        // "object"   ← the quirk
typeof [1, 2]      // "object"   → use Array.isArray([1, 2])
typeof (() => 1)   // "function"`, lang: "js" },
      { h: L("Numbers", "ตัวเลข") },
      { p: L(
        "Java has `int`, `long` and `double`. JavaScript has just **one** number type, `number`, for everything: `5`, `-3` and `5.5` are all the same type. Internally every `number` is a 64-bit floating-point value (the same as Java's `double`). That one design choice explains all five surprises below.",
        "Java มี `int`, `long`, `double` แยกกัน แต่ JavaScript มี type ตัวเลขแค่ **ตัวเดียว** คือ `number` ใช้กับทุกอย่าง `5`, `-3` และ `5.5` เป็น type เดียวกันหมด ข้างในเครื่อง `number` ทุกตัวเก็บเป็นทศนิยมแบบ float 64 bit (แบบเดียวกับ `double` ของ Java) เรื่องนี้เรื่องเดียวอธิบายความแปลก 5 ข้อด้านล่างได้ทั้งหมด",
      )},
      { list: [
        L(
          "**1. Decimals are slightly off.** The computer stores numbers in binary, and `0.1` cannot be written exactly in binary, just as 1/3 cannot be written exactly in decimal (0.3333…). So `0.1 + 0.2` gives `0.30000000000000004`, not `0.3`, and comparing it with `=== 0.3` is false. **For money**, don't store `10.50` baht; store `1050` satang as a whole number, do the maths on whole numbers, and divide by 100 only when you display it.",
          "**1. ทศนิยมคลาดเคลื่อนนิดหน่อย** คอมพิวเตอร์เก็บตัวเลขเป็นเลขฐานสอง และ `0.1` เขียนเป็นฐานสองแบบเป๊ะๆ ไม่ได้ เหมือนที่ 1/3 เขียนเป็นทศนิยมแบบเป๊ะๆ ไม่ได้ (0.3333… ไม่มีวันจบ) ผลคือ `0.1 + 0.2` ได้ `0.30000000000000004` ไม่ใช่ `0.3` เอาไปเทียบ `=== 0.3` จึงได้ false **เรื่องเงิน** อย่าเก็บ `10.50` บาท ให้เก็บเป็น `1050` สตางค์ (จำนวนเต็ม) คำนวณด้วยจำนวนเต็ม แล้วค่อยหาร 100 ตอนแสดงผล",
        ),
        L(
          "**2. Very large whole numbers lose precision.** Whole numbers are exact only up to `Number.MAX_SAFE_INTEGER` = 9,007,199,254,740,991 (about 9 quadrillion). Above that, nearby numbers collapse into the same value, so `2 ** 53 + 1 === 2 ** 53` is true. For bigger values, such as some database IDs, use `bigint` by adding `n` to the end: `9007199254740993n`.",
          "**2. จำนวนเต็มที่ใหญ่มากๆ จะไม่แม่น** จำนวนเต็มแม่นยำได้ถึง `Number.MAX_SAFE_INTEGER` = 9,007,199,254,740,991 (ราวๆ 9 พันล้านล้าน) เกินจากนี้ ตัวเลขที่อยู่ติดกันจะกลายเป็นค่าเดียวกัน เช่น `2 ** 53 + 1 === 2 ** 53` ได้ true ถ้าต้องใช้เลขใหญ่กว่านี้ (เช่น ID บางแบบในฐานข้อมูล) ให้ใช้ `bigint` โดยเติม `n` ท้ายตัวเลข เช่น `9007199254740993n`",
        ),
        L(
          "**3. Turning text into a number: `Number` vs `parseInt`.** `Number(\"42px\")` is strict: the *whole* text must be a number, otherwise you get `NaN`. `parseInt(\"42px\", 10)` is lenient: it reads digits from the left and stops at the first non-digit, giving `42`. The `10` means 'read it as base 10'.",
          "**3. แปลงข้อความเป็นตัวเลข: `Number` กับ `parseInt` ต่างกัน** `Number(\"42px\")` เข้มงวด ข้อความ *ทั้งก้อน* ต้องเป็นตัวเลข ไม่งั้นได้ `NaN` ส่วน `parseInt(\"42px\", 10)` ผ่อนปรน อ่านตัวเลขจากซ้ายไปเรื่อยๆ แล้วหยุดเมื่อเจอตัวที่ไม่ใช่ตัวเลข จึงได้ `42` เลข `10` หมายถึง 'อ่านเป็นเลขฐานสิบ'",
        ),
        L(
          "**4. Two special values: `Infinity` and `NaN`.** JavaScript doesn't crash on bad maths; it returns a special value instead. `1 / 0` gives `Infinity`. Something that makes no sense, such as `0 / 0` or `Number(\"abc\")`, gives `NaN` ('Not a Number'). The odd part: `NaN === NaN` is **false**, so you can't check for it with `===`. Use `Number.isNaN(x)` instead.",
          "**4. ค่าพิเศษสองตัว: `Infinity` และ `NaN`** JavaScript ไม่ crash เวลาคำนวณผิด แต่คืนค่าพิเศษมาแทน `1 / 0` ได้ `Infinity` (อนันต์) ส่วนการคำนวณที่ไม่มีความหมาย เช่น `0 / 0` หรือ `Number(\"abc\")` ได้ `NaN` (ย่อจาก Not a Number = 'ไม่ใช่ตัวเลข') จุดที่แปลกคือ `NaN === NaN` ได้ **false** (มันไม่เท่ากับแม้แต่ตัวเอง) จึงใช้ `===` ตรวจไม่ได้ ต้องใช้ `Number.isNaN(x)` แทน",
        ),
        L(
          "**5. Division always keeps the decimal.** In Java `7 / 2` is `3`, but in JavaScript it is `3.5`, because there is no separate integer type. To drop the decimal part, wrap it: `Math.floor(7 / 2)` gives `3`.",
          "**5. การหารได้ทศนิยมเสมอ** ใน Java `7 / 2` ได้ `3` แต่ใน JavaScript ได้ `3.5` เพราะไม่มี type จำนวนเต็มแยก ถ้าอยากตัดเศษทิ้งให้ครอบด้วย `Math.floor(7 / 2)` จะได้ `3`",
        ),
      ]},
      { code: `// 1. decimals are slightly off
0.1 + 0.2                  // 0.30000000000000004
0.1 + 0.2 === 0.3          // false
10 + 20                    // 30 → do money in satang (whole numbers)

// 2. huge whole numbers
2 ** 53 + 1 === 2 ** 53    // true  ← precision lost
2n ** 53n + 1n             // 9007199254740993n  ← bigint is exact

// 3. text → number
Number("42")               // 42
Number("42px")             // NaN   (whole text must be a number)
parseInt("42px", 10)       // 42    (reads digits until it stops)

// 4. special values
1 / 0                      // Infinity
Number("abc")              // NaN
NaN === NaN                // false ← can't test NaN with ===
Number.isNaN(NaN)          // true  ← use this instead

// 5. division
7 / 2                      // 3.5
Math.floor(7 / 2)          // 3`, lang: "js" },
      { h: L("== versus ===", "== กับ ===") },
      { p: L(
        "Both check whether two values are equal. The difference is what happens when the two values are **different types**, such as a string and a number:",
        "ทั้งคู่ใช้ตรวจว่าสองค่าเท่ากันไหม ต่างกันตรงที่ถ้าสองค่านั้นเป็น **type ต่างกัน** (เช่น string กับ number) จะทำอย่างไร:",
      )},
      { list: [
        L(
          "**`===` (strict equality)** says: different types → `false`, full stop. `\"5\" === 5` is false because one is text and one is a number. Simple and predictable.",
          "**`===` (เท่ากันแบบเข้มงวด)** ถ้า type ต่างกัน → `false` ทันที จบ `\"5\" === 5` ได้ false เพราะตัวหนึ่งเป็นข้อความ อีกตัวเป็นตัวเลข เรียบง่าย เดาผลได้",
        ),
        L(
          "**`==` (loose equality)** says: different types → first **convert** them to the same type (usually to numbers), then compare. `\"5\" == 5` is true because `\"5\"` is turned into `5` first.",
          "**`==` (เท่ากันแบบหลวม)** ถ้า type ต่างกัน → **แปลง** ให้เป็น type เดียวกันก่อน (ส่วนใหญ่แปลงเป็นตัวเลข) แล้วค่อยเทียบ `\"5\" == 5` ได้ true เพราะ `\"5\"` ถูกแปลงเป็น `5` ก่อน",
        ),
      ]},
      { p: L(
        "That hidden conversion is where the surprises come from. Follow it step by step:",
        "การแปลงที่แอบเกิดขึ้นนี่แหละที่ทำให้ได้ผลแปลกๆ ลองไล่ทีละขั้น:",
      )},
      { code: `// "" == 0
//   "" is a string, 0 is a number → convert "" to a number
//   Number("") is 0  → 0 == 0 → true   (surprise: empty text "equals" zero)

// "0" == false
//   false is converted to a number → 0
//   "0" is converted to a number   → 0
//   0 == 0 → true                         (surprise: the text "0" "equals" false)

// with === there is no conversion, so both are simply false:
"" === 0        // false  (string vs number)
"0" === false   // false  (string vs boolean)`, lang: "js" },
      { tip: L(
        "Rule: **always use `===`** (and `!==`). There is one common, accepted use of `==`: `x == null` is a shortcut for `x === null || x === undefined`, i.e. 'is x missing?'.",
        "กฎ: **ใช้ `===` เสมอ** (และ `!==`) มีกรณีเดียวที่คนยอมให้ใช้ `==` คือ `x == null` ซึ่งเป็นทางลัดของ `x === null || x === undefined` แปลว่า 'x ไม่มีค่าใช่ไหม'",
      )},
      { h: L("Truthy and falsy", "Truthy และ falsy") },
      { p: L(
        "In Java, `if` only accepts a real `boolean`; `if (5)` doesn't compile. JavaScript accepts **any** value in an `if` and quietly converts it to `true` or `false` first, as if you had written `Boolean(x)`. A value that turns into `false` is called **falsy**; a value that turns into `true` is called **truthy**.",
        "ใน Java `if` รับได้แค่ `boolean` จริงๆ เขียน `if (5)` จะ compile ไม่ผ่าน แต่ JavaScript รับค่า **อะไรก็ได้** ใน `if` แล้วแอบแปลงเป็น `true` หรือ `false` ก่อน เหมือนเราเขียน `Boolean(x)` ค่าที่แปลงแล้วได้ `false` เรียกว่า **falsy** ค่าที่แปลงแล้วได้ `true` เรียกว่า **truthy**",
      )},
      { p: L(
        "The falsy list is short, so memorise it. There are exactly 8: `false`, `0`, `-0`, `0n` (bigint zero), `\"\"` (empty string), `null`, `undefined` and `NaN`. **Everything else is truthy**, including some that look 'empty':",
        "รายการ falsy สั้นมาก ท่องจำได้เลย มีแค่ 8 ตัว: `false`, `0`, `-0`, `0n` (ศูนย์แบบ bigint), `\"\"` (string ว่าง), `null`, `undefined` และ `NaN` **นอกนั้นเป็น truthy หมด** รวมถึงค่าที่ดูเหมือน 'ว่าง' ด้วย:",
      )},
      { code: `// the 8 falsy values
Boolean(false)       // false
Boolean(0)           // false
Boolean("")          // false
Boolean(null)        // false
Boolean(undefined)   // false
Boolean(NaN)         // false   (also -0 and 0n)

// these LOOK empty but are truthy
Boolean("0")         // true  ← a string with one character in it, not the number 0
Boolean(" ")         // true  ← a space is still a character
Boolean([])          // true  ← an empty array is still an object
Boolean({})          // true  ← an empty object is still an object

if ([]) console.log("runs!")   // prints, because [] is truthy
if (list.length) { ... }       // the right way to ask "is the array non-empty?"`, lang: "js" },
      { h: L("How || picks a default", "|| เลือกค่า default อย่างไร") },
      { p: L(
        "`a || b` is not just 'or' for booleans. It reads left to right and **returns a value**: if `a` is truthy it returns `a`; otherwise it returns `b`. People use it to say 'use this value, or a default if it's missing'. Let's step through `Number(process.env.PORT) || 3000`. Remember that `process.env.PORT` is always a **string** (or `undefined` if not set):",
        "`a || b` ไม่ได้ใช้แค่กับ boolean มันอ่านจากซ้ายไปขวาแล้ว **คืนค่าออกมา**: ถ้า `a` เป็น truthy คืน `a` ถ้าไม่ใช่ คืน `b` คนจึงใช้มันเพื่อบอกว่า 'ใช้ค่านี้ ถ้าไม่มีก็ใช้ค่า default' ลองไล่ `Number(process.env.PORT) || 3000` ทีละขั้น จำไว้ว่า `process.env.PORT` เป็น **string** เสมอ (หรือเป็น `undefined` ถ้าไม่ได้ตั้งค่า):",
      )},
      { code: `const port = Number(process.env.PORT) || 3000;

// case A: PORT="8080"
//   Number("8080")   → 8080
//   8080 is truthy   → || returns the left side → port = 8080   ✅

// case B: PORT not set
//   Number(undefined) → NaN
//   NaN is falsy      → || returns the right side → port = 3000 ✅

// case C: PORT="0"
//   Number("0") → 0
//   0 is falsy  → || returns the right side → port = 3000
//   That's OK here: port 0 is not something we'd want anyway.`, lang: "js" },
      { h: L("The bug: when 0 is a real answer", "บั๊ก: เมื่อ 0 เป็นคำตอบที่ถูกต้อง") },
      { p: L(
        "Case C was fine for a port, but now imagine a shopping cart where the user typed quantity `0`. With `||`, the `0` is falsy, so it gets **thrown away** and replaced with the default. `||` can't tell 'missing' apart from 'zero' or 'empty string'.",
        "กรณี C ไม่เป็นไรสำหรับ port แต่ลองนึกถึงตะกร้าสินค้าที่ผู้ใช้กรอกจำนวน `0` ถ้าใช้ `||` ค่า `0` เป็น falsy จึงถูก **ทิ้ง** แล้วแทนด้วยค่า default `||` แยกไม่ออกว่า 'ไม่มีค่า' กับ 'เป็นศูนย์' หรือ 'string ว่าง' ต่างกัน",
      )},
      { p: L(
        "`a ?? b` (the **nullish coalescing** operator) fixes this. It falls back to `b` **only** when `a` is `null` or `undefined`, i.e. truly missing. `0`, `\"\"` and `false` are kept as they are.",
        "`a ?? b` (เรียกว่า **nullish coalescing**) แก้ปัญหานี้ มันใช้ `b` **เฉพาะ** ตอนที่ `a` เป็น `null` หรือ `undefined` เท่านั้น คือไม่มีค่าจริงๆ ส่วน `0`, `\"\"` และ `false` จะถูกเก็บไว้ตามเดิม",
      )},
      { code: `// user typed 0
input.qty = 0;
input.qty || 1      // 0 is falsy           → 1   ❌ the user's 0 is lost
input.qty ?? 1      // 0 is not null/undef  → 0   ✅ kept

// user didn't send qty at all
input.qty = undefined;
input.qty || 1      // → 1  ✅
input.qty ?? 1      // → 1  ✅ (same result when it's really missing)

// same idea with text
const nickname = "";
nickname || "Anonymous"   // "Anonymous"  (empty string thrown away)
nickname ?? "Anonymous"   // ""           (empty string kept)`, lang: "js" },
      { tip: L(
        "How to choose: use `??` by default. Use `||` only when you *want* `0`, `\"\"` and `false` to also be replaced, as in the port example.",
        "วิธีเลือก: ใช้ `??` เป็นหลัก ใช้ `||` เฉพาะตอนที่ *อยากให้* `0`, `\"\"` และ `false` ถูกแทนด้วย default ด้วย เหมือนตัวอย่าง port",
      )},
      { h: L("?. : reading deep properties safely", "?. : อ่าน property ลึกๆ อย่างปลอดภัย") },
      { p: L(
        "Reading a property of `undefined` or `null` crashes the program. If a user has no address, `user.address` is `undefined`, and then `.city` on it throws `TypeError: Cannot read properties of undefined (reading 'city')`. **Optional chaining** `?.` checks first: if the thing on its left is `null` or `undefined`, it stops and gives back `undefined` instead of crashing.",
        "การอ่าน property ของ `undefined` หรือ `null` ทำให้โปรแกรม crash ถ้า user ไม่มีที่อยู่ `user.address` จะเป็น `undefined` แล้วพอ `.city` ต่อจะเกิด error `TypeError: Cannot read properties of undefined (reading 'city')` **Optional chaining** `?.` จะเช็คก่อน: ถ้าสิ่งที่อยู่ทางซ้ายเป็น `null` หรือ `undefined` จะหยุดแล้วคืน `undefined` แทนที่จะ crash",
      )},
      { code: `const user = { name: "Mook" };     // no address

user.address.city
//   user.address → undefined
//   undefined.city → 💥 TypeError, program crashes

user?.address?.city
//   user is an object      → keep going: user.address → undefined
//   undefined?.            → stop here, the whole thing is undefined
//   result: undefined (no crash)

// it's the short form of:
user && user.address && user.address.city

// combine with ?? to get a default:
const city = user?.address?.city ?? "unknown";   // "unknown"

// also works for methods and array indexes:
user.greet?.()        // call only if greet exists
orders?.[0]?.total    // first order's total, or undefined`, lang: "js" },
      { warn: L(
        "Don't put `?.` everywhere. Use it only where the value is **allowed** to be missing. If `user` must always exist, write `user.address?.city`: a crash on a missing `user` tells you about a real bug instead of hiding it.",
        "อย่าใส่ `?.` ทุกที่ ใช้เฉพาะตรงที่ค่า **มีสิทธิ์** หายไปได้จริงๆ ถ้า `user` ต้องมีเสมอ ให้เขียน `user.address?.city` เพราะถ้า `user` หายแล้ว crash จะบอกเราว่ามีบั๊กจริง แทนที่จะซ่อนมันไว้",
      )},
      { h: L("null and undefined", "null และ undefined") },
      { p: L(
        "`undefined` means 'never set': a missing property, a function with no `return`, an argument that wasn't passed. `null` means 'deliberately empty', and you set it yourself. JSON has `null` but no `undefined`; `JSON.stringify` drops properties whose value is `undefined`.",
        "`undefined` แปลว่า 'ไม่เคยถูกตั้งค่า': property ที่ไม่มี, function ที่ไม่มี `return`, argument ที่ไม่ได้ส่ง ส่วน `null` แปลว่า 'ตั้งใจให้ว่าง' และเราเป็นคนตั้งเอง JSON มี `null` แต่ไม่มี `undefined` และ `JSON.stringify` จะตัด property ที่มีค่าเป็น `undefined` ทิ้ง",
      )},
      { summary: [
        L("7 primitives (copied by value) + objects (shared by reference).", "primitive 7 ตัว (copy ตามค่า) + object (แชร์ตาม reference)"),
        L("`typeof null === \"object\"`; use `Array.isArray` for arrays.", "`typeof null === \"object\"` และใช้ `Array.isArray` กับ array"),
        L("One float `number` type: `0.1 + 0.2 !== 0.3`; use `bigint` for huge integers.", "มี `number` แบบ float ตัวเดียว: `0.1 + 0.2 !== 0.3` และใช้ `bigint` กับจำนวนเต็มขนาดใหญ่"),
        L("Always `===`. Use `??` when `0` or `\"\"` are valid values, `?.` for optional chains.", "ใช้ `===` เสมอ ใช้ `??` เมื่อ `0` หรือ `\"\"` เป็นค่าที่ถูกต้อง และ `?.` กับสายที่อาจไม่มีค่า"),
      ]},
    ],
  },
  {
    title: L("Data structures: arrays, objects, Map & Set", "Data structure: array, object, Map และ Set"),
    blocks: [
      { p: L(
        "JavaScript gives you four built-in containers, and choosing the right one matters for both readability and speed. Arrays hold ordered lists, objects hold records with known fields, `Map` holds key-value lookups, and `Set` holds unique values. This lesson shows the operations you'll use daily, plus JSON, the format every Node API speaks.",
        "JavaScript มี container ในตัว 4 แบบ และการเลือกให้ถูกมีผลทั้งความอ่านง่ายและความเร็ว array เก็บรายการที่มีลำดับ object เก็บ record ที่รู้ field ล่วงหน้า `Map` ใช้ค้นหาแบบ key-value และ `Set` เก็บค่าที่ไม่ซ้ำ บทนี้แสดง operation ที่ใช้ทุกวัน รวมถึง JSON ซึ่งเป็นรูปแบบที่ทุก API ของ Node ใช้",
      )},
      { h: L("Arrays", "Array") },
      { p: L(
        "Arrays grow and shrink as needed. Adding or removing at the **end** (`push`, `pop`) is fast, O(1). Adding or removing at the **start** (`unshift`, `shift`) moves every element, O(n). So use an array as a stack directly, but think twice before using `shift` as a queue in a hot loop.",
        "array ขยายและหดได้ตามต้องการ การเพิ่มหรือลบที่ **ท้าย** (`push`, `pop`) เร็ว O(1) แต่การเพิ่มหรือลบที่ **ต้น** (`unshift`, `shift`) ต้องเลื่อนทุกสมาชิก O(n) จึงใช้ array เป็น stack ได้ตรงๆ แต่ควรคิดก่อนใช้ `shift` เป็น queue ในลูปที่ทำงานบ่อย",
      )},
      { code: `const xs = [3, 1, 2];
xs.push(4);  xs.pop();             // end: fast
xs.includes(2);                    // true
xs.indexOf(9);                     // -1 when missing
xs.slice(1, 3);                    // copy of part (end exclusive), doesn't change xs
xs.splice(1, 1);                   // removes 1 item at index 1, changes xs
xs.at(-1);                         // last element

[...xs].sort((a, b) => a - b);     // numeric sort on a copy
xs.toSorted((a, b) => a - b);      // same, Node 20+`, lang: "js" },
      { warn: L(
        "`sort()` without a comparator sorts as **strings**: `[10, 9, 1].sort()` gives `[1, 10, 9]`. Always pass `(a, b) => a - b` for numbers. `sort` also changes the array in place.",
        "`sort()` ที่ไม่ส่ง comparator จะเรียงแบบ **string**: `[10, 9, 1].sort()` ได้ `[1, 10, 9]` ให้ส่ง `(a, b) => a - b` เสมอเมื่อเรียงตัวเลข และ `sort` แก้ array เดิมด้วย",
      )},
      { h: L("Transforming arrays", "การแปลง array") },
      { p: L(
        "Most array work is a chain of `filter` (keep some), `map` (change each), and `reduce` (combine into one value). They return new arrays and leave the original alone.",
        "งาน array ส่วนใหญ่คือการต่อ `filter` (เก็บบางตัว), `map` (เปลี่ยนแต่ละตัว) และ `reduce` (รวมเป็นค่าเดียว) ทั้งหมดคืน array ใหม่และไม่แตะ array เดิม",
      )},
      { code: `const orders = [
  { id: 1, user: "ada", total: 120 },
  { id: 2, user: "bob", total: 40 },
  { id: 3, user: "ada", total: 60 },
];

orders.filter(o => o.total > 50).map(o => o.id);         // [1, 3]
orders.reduce((sum, o) => sum + o.total, 0);              // 220
orders.find(o => o.user === "bob");                       // first match or undefined
orders.some(o => o.total > 100);                          // true
Object.groupBy(orders, o => o.user);                      // { ada: [...], bob: [...] } (Node 21+)`, lang: "js" },
      { h: L("Objects", "Object") },
      { p: L(
        "Objects are records: a fixed shape like a user or a config. Destructuring pulls fields out, and the spread operator builds updated copies without changing the original, which is how most Node and React code 'edits' data.",
        "object คือ record: รูปร่างคงที่ เช่นผู้ใช้หรือ config destructuring ดึง field ออกมา และ spread operator สร้างสำเนาที่อัปเดตโดยไม่แก้ตัวเดิม ซึ่งเป็นวิธีที่โค้ด Node และ React ส่วนใหญ่ใช้ 'แก้' ข้อมูล",
      )},
      { p: L(
        "In Java you'd write a `class User` with fields first, then `new User(...)`. In JavaScript you can just write the object directly with `{ key: value }`. Each `key: value` pair is called a **property**. You read a property with a dot, or with square brackets when the key is in a variable. Reading a key that doesn't exist does **not** crash; it gives `undefined`.",
        "ใน Java ต้องเขียน `class User` พร้อม field ก่อน แล้วค่อย `new User(...)` แต่ใน JavaScript เขียน object ตรงๆ ได้เลยด้วย `{ key: value }` แต่ละคู่ `key: value` เรียกว่า **property** อ่านค่าด้วยจุด หรือใช้วงเล็บเหลี่ยมเมื่อชื่อ key อยู่ในตัวแปร การอ่าน key ที่ไม่มีอยู่ **ไม่** crash แต่จะได้ `undefined`",
      )},
      { code: `const user = { id: 7, name: "Ada", role: "admin" };

user.name          // "Ada"     ← dot: when you know the key while writing code
const k = "role";
user[k]            // "admin"   ← brackets: when the key is inside a variable
user.email         // undefined ← no such key, but no crash either

user.name = "Bob"  // allowed even though user is const!
//  const only stops you doing  user = somethingElse
//  it does NOT freeze what's inside the object`, lang: "js" },
      { h: L("Destructuring: pulling fields out", "Destructuring: ดึง field ออกมา") },
      { p: L(
        "Destructuring is a shortcut for 'make variables with the same names as these keys'. The `{ }` on the **left** of `=` doesn't build an object; it says which keys to take out. A default after `=` is used only when that key is `undefined` (missing).",
        "destructuring คือทางลัดของ 'สร้างตัวแปรชื่อเดียวกับ key เหล่านี้' เครื่องหมาย `{ }` ที่อยู่ **ซ้าย** ของ `=` ไม่ได้สร้าง object แต่บอกว่าจะดึง key ไหนออกมา ค่า default หลัง `=` จะถูกใช้เฉพาะตอนที่ key นั้นเป็น `undefined` (ไม่มี)",
      )},
      { code: `const { name, role = "user" } = user;

// is exactly the same as writing:
const name = user.name;                                  // "Ada"
const role = user.role !== undefined ? user.role : "user"; // "admin" (exists, so default ignored)

// with an object that has no role:
const { role: r2 = "user" } = { id: 8, name: "Bob" };    // r2 = "user" (missing → default)

// rename while pulling out:  key: newName
const { name: userName } = user;   // makes a variable called userName = "Ada"

// very common in function parameters:
function greet({ name, role = "user" }) {
  return \`\${name} (\${role})\`;
}
greet(user);   // "Ada (admin)"`, lang: "js" },
      { h: L("Spread: copying with a change", "Spread: copy พร้อมแก้บางค่า") },
      { p: L(
        "Objects are shared by reference: `const b = a` does **not** copy, both names point to the same object, so changing `b` also changes `a`. To make a real copy, use spread `...`. Inside `{ }`, `...user` means 'paste all of user's properties here'. If the same key appears twice, **the later one wins**, which is how you change one field.",
        "object แชร์กันตาม reference: `const b = a` **ไม่ได้** copy ทั้งสองชื่อชี้ไปที่ object ตัวเดียวกัน แก้ `b` ก็คือแก้ `a` ด้วย ถ้าอยาก copy จริงๆ ให้ใช้ spread `...` ภายใน `{ }` การเขียน `...user` แปลว่า 'วาง property ทั้งหมดของ user ลงตรงนี้' ถ้ามี key ซ้ำ **ตัวที่อยู่หลังชนะ** นี่คือวิธีเปลี่ยนค่าแค่ field เดียว",
      )},
      { code: `// ❌ no copy: same object, two names
const same = user;
same.name = "Zed";
user.name                      // "Zed"  ← the original changed too!

// ✅ spread makes a new object
const updated = { ...user, name: "Ada L." };
// step 1: ...user pastes   { id: 7, name: "Ada", role: "admin" }
// step 2: name: "Ada L."   overwrites name (later wins)
// result: { id: 7, name: "Ada L.", role: "admin" }
user.name                      // still "Ada" ← original untouched

// order matters:
{ name: "Ada L.", ...user }    // name is "Ada" again, because ...user came later`, lang: "js" },
      { warn: L(
        "Spread is a **shallow** copy: only the top level is new. If `user.address` is an object, `updated.address` is still the *same* object as `user.address`. To copy everything, use `structuredClone(user)`.",
        "spread เป็นการ copy แบบ **ตื้น (shallow)**: ใหม่แค่ชั้นบนสุด ถ้า `user.address` เป็น object `updated.address` ก็ยังเป็น object *ตัวเดียวกัน* กับ `user.address` ถ้าอยาก copy ทุกชั้นให้ใช้ `structuredClone(user)`",
      )},
      { h: L("Rest: copying without a field", "Rest: copy โดยตัดบาง field ทิ้ง") },
      { p: L(
        "The same `...` on the **left** side of `=` means the opposite: 'collect everything I didn't name into a new object'. A typical use is removing a password before sending a user to the browser. Let's read `const { role: _, ...publicUser } = user;` piece by piece:",
        "`...` ตัวเดียวกันนี้ ถ้าอยู่ **ซ้าย** ของ `=` จะหมายถึงตรงกันข้าม: 'เก็บทุกอย่างที่ไม่ได้ระบุชื่อ ไปไว้ใน object ใหม่' ใช้บ่อยตอนตัด password ออกก่อนส่งข้อมูล user ไปที่ browser ลองอ่าน `const { role: _, ...publicUser } = user;` ทีละส่วน:",
      )},
      { code: `const { role: _, ...publicUser } = user;
//   role: _        take "role" out and put it in a variable named _
//                  (_ is just a normal name that means "I don't care about this")
//   ...publicUser  collect every OTHER key into a new object
// result:
//   _          = "admin"
//   publicUser = { id: 7, name: "Ada" }   ← no role
//   user is unchanged

// real-world example:
const row = { id: 7, email: "a@x.com", passwordHash: "$2b$..." };
const { passwordHash, ...safe } = row;
res.json(safe);   // { id: 7, email: "a@x.com" }  ← hash never leaves the server`, lang: "js" },
      { tip: L(
        "Same symbol `...`, two jobs. On the **right** of `=` (building) it **spreads** things out. On the **left** of `=` (taking apart) it **collects** the rest.",
        "สัญลักษณ์ `...` ตัวเดียว ทำได้สองหน้าที่ อยู่ **ขวา** ของ `=` (ตอนสร้าง) คือ **กระจาย** ออก อยู่ **ซ้าย** ของ `=` (ตอนแยก) คือ **เก็บรวบ** ส่วนที่เหลือ",
      )},
      { h: L("Looking inside an object", "ดูข้างใน object") },
      { p: L(
        "`Object.keys` gives an array of the key names, `Object.values` the values, and `Object.entries` an array of `[key, value]` pairs. Because they return arrays, you can loop over them or use `map` and `filter`. `\"key\" in obj` asks 'does this key exist?'.",
        "`Object.keys` คืน array ของชื่อ key, `Object.values` คืนค่า และ `Object.entries` คืน array ของคู่ `[key, value]` เพราะได้ array กลับมา จึงวนลูปหรือใช้ `map` และ `filter` ต่อได้ ส่วน `\"key\" in obj` ใช้ถามว่า 'มี key นี้ไหม'",
      )},
      { code: `Object.keys(user);     // ["id", "name", "role"]
Object.values(user);   // [7, "Ada", "admin"]
Object.entries(user);  // [["id", 7], ["name", "Ada"], ["role", "admin"]]

// loop over key and value together (destructuring the pair):
for (const [key, value] of Object.entries(user)) {
  console.log(key, "=", value);   // id = 7, name = Ada, role = admin
}

"name" in user;        // true
"email" in user;       // false

// why not just  user.email !== undefined ?
const o = { email: undefined };
"email" in o;              // true  ← the key exists, its value is undefined
o.email !== undefined;     // false ← can't tell "missing" from "set to undefined"`, lang: "js" },
      { h: L("Map and Set", "Map และ Set") },
      { p: L(
        "Use a `Map` for lookups where keys come from data (user ids, words): any type can be a key, it remembers insertion order, has `.size`, and avoids collisions with built-in object keys like `constructor`. Use a `Set` to remove duplicates or to check membership in O(1).",
        "ใช้ `Map` กับการค้นหาที่ key มาจากข้อมูล (id ผู้ใช้, คำ): key เป็น type อะไรก็ได้ จำลำดับการใส่ มี `.size` และไม่ชนกับ key ในตัวของ object อย่าง `constructor` ใช้ `Set` เพื่อตัดค่าซ้ำหรือเช็กว่ามีอยู่ไหมใน O(1)",
      )},
      { code: `const count = new Map();
for (const w of words) count.set(w, (count.get(w) ?? 0) + 1);
count.get("hi");  count.has("hi");  count.delete("hi");  count.size;
for (const [word, n] of count) console.log(word, n);

const unique = [...new Set([1, 2, 2, 3])];     // [1, 2, 3]
const seen = new Set();
if (!seen.has(id)) seen.add(id);`, lang: "js" },
      { h: L("JSON", "JSON") },
      { p: L(
        "JSON is text. `JSON.stringify` turns a value into JSON; `JSON.parse` turns JSON back into a value. Dates become strings and don't come back as `Date` objects; `Map`, `Set`, `undefined` and functions are lost. `JSON.parse` throws on invalid input, so wrap untrusted input in `try`.",
        "JSON คือข้อความ `JSON.stringify` แปลงค่าเป็น JSON และ `JSON.parse` แปลง JSON กลับเป็นค่า Date กลายเป็น string และไม่กลับมาเป็น object `Date` ส่วน `Map`, `Set`, `undefined` และ function จะหายไป `JSON.parse` throw เมื่อเจอข้อมูลที่ไม่ถูกต้อง จึงควรครอบ input ที่ไม่น่าเชื่อถือด้วย `try`",
      )},
      { code: `JSON.stringify({ a: 1, at: new Date(0) });   // '{"a":1,"at":"1970-01-01T00:00:00.000Z"}'
JSON.stringify(obj, null, 2);                  // pretty-printed
JSON.stringify(Object.fromEntries(map));       // a Map must be converted first`, lang: "js" },
      { summary: [
        L("Array: `push`/`pop` are O(1), `shift`/`unshift` are O(n); sort numbers with `(a, b) => a - b`.", "array: `push`/`pop` เป็น O(1) ส่วน `shift`/`unshift` เป็น O(n) และเรียงตัวเลขด้วย `(a, b) => a - b`"),
        L("`filter` → `map` → `reduce` return new arrays; `find`, `some`, `includes` search.", "`filter` → `map` → `reduce` คืน array ใหม่ และ `find`, `some`, `includes` ใช้ค้นหา"),
        L("Objects for records (destructure, spread to copy); `Map` for data-driven keys; `Set` for uniqueness.", "object สำหรับ record (destructure และ spread เพื่อ copy), `Map` สำหรับ key ที่มาจากข้อมูล และ `Set` สำหรับค่าไม่ซ้ำ"),
        L("JSON loses Dates, Maps, Sets and `undefined`; `JSON.parse` can throw.", "JSON ทำ Date, Map, Set และ `undefined` หาย และ `JSON.parse` throw ได้"),
      ]},
    ],
  },
  {
    title: L("Control flow: if, switch & loops", "Control flow: if, switch และลูป"),
    blocks: [
      { p: L(
        "JavaScript has many ways to branch and loop, and some of them behave differently from what their names suggest. This lesson shows which form to use for which job, the classic `for...in` trap, and how loops interact with `await`, which matters a lot in Node.",
        "JavaScript มีหลายวิธีในการแยกทางและวนลูป และบางแบบทำงานต่างจากที่ชื่อบอก บทนี้แสดงว่าควรใช้แบบไหนกับงานไหน กับดักคลาสสิกของ `for...in` และลูปทำงานร่วมกับ `await` อย่างไร ซึ่งสำคัญมากใน Node",
      )},
      { h: L("Branching", "การแยกทาง") },
      { p: L(
        "`if` / `else` for general decisions, the ternary for choosing a value, and **early returns** (guard clauses) to avoid deep nesting: handle the error cases first and return, so the main path stays flat.",
        "ใช้ `if` / `else` กับการตัดสินใจทั่วไป ใช้ ternary เมื่อเลือกค่า และใช้ **early return** (guard clause) เพื่อเลี่ยงการซ้อนลึก: จัดการกรณี error ก่อนแล้ว return เส้นทางหลักจะได้แบนราบ",
      )},
      { code: `function shippingFee(order) {
  if (!order) throw new Error("order required");    // guard clause
  if (order.total >= 1000) return 0;                // free shipping
  return order.express ? 100 : 40;                  // ternary
}`, lang: "js" },
      { h: L("switch and lookup objects", "switch และ object สำหรับค้นค่า") },
      { p: L(
        "`switch` compares with `===` and **falls through** to the next case unless you `break` or `return`. When each case just maps a key to a value, a lookup object is shorter and easier to extend.",
        "`switch` เปรียบเทียบด้วย `===` และ **ไหลต่อ** ไปยัง case ถัดไปถ้าไม่ `break` หรือ `return` ถ้าแต่ละ case แค่จับคู่ key กับค่า การใช้ object สำหรับค้นค่าจะสั้นกว่าและเพิ่มได้ง่ายกว่า",
      )},
      { code: `function statusText(code) {
  switch (code) {
    case 200: return "OK";
    case 404: return "Not found";
    default:  return "Unknown";
  }
}

const STATUS = { 200: "OK", 404: "Not found" };
const text = STATUS[code] ?? "Unknown";`, lang: "js" },
      { h: L("Which loop?", "ใช้ลูปไหน?") },
      { list: [
        L("`for (let i = 0; i < n; i++)`: when you need the index, or to step differently.", "`for (let i = 0; i < n; i++)`: เมื่อต้องการ index หรือต้องการก้าวแบบอื่น"),
        L("`for (const x of arr)`: the values of an array, string, Map or Set. Supports `break`, `continue` and `await`.", "`for (const x of arr)`: ค่าของ array, string, Map หรือ Set ใช้ `break`, `continue` และ `await` ได้"),
        L("`for (const key in obj)`: the **keys** of an object. Don't use it on arrays.", "`for (const key in obj)`: **key** ของ object ห้ามใช้กับ array"),
        L("`while (cond)`: when you don't know how many rounds (polling, two pointers).", "`while (cond)`: เมื่อไม่รู้ว่ากี่รอบ (polling, two pointers)"),
        L("`arr.forEach(fn)`: a callback per item. Can't `break`, and ignores `await`.", "`arr.forEach(fn)`: callback ต่อสมาชิกหนึ่งตัว `break` ไม่ได้ และไม่สนใจ `await`"),
      ]},
      { code: `for (const [i, name] of names.entries()) console.log(i, name);   // index + value
for (const [key, value] of Object.entries(config)) console.log(key, value);

let lo = 0, hi = arr.length - 1;
while (lo < hi) { /* ... */ lo++; hi--; }`, lang: "js" },
      { warn: L(
        "`for...in` on an array gives the indexes as **strings** (`\"0\"`, `\"1\"`), and can include inherited properties. Use `for...of` for arrays.",
        "`for...in` บน array ให้ index เป็น **string** (`\"0\"`, `\"1\"`) และอาจรวม property ที่สืบทอดมาด้วย ให้ใช้ `for...of` กับ array",
      )},
      { h: L("Loops and await", "ลูปและ await") },
      { p: L(
        "This is the Node-specific part. `await` inside `for...of` runs tasks **one after another**, which is right when order matters or you must limit load. `Promise.all` with `map` runs them **at the same time**, which is much faster for independent work. `forEach` with an async callback is a bug: it starts everything and doesn't wait for any of it.",
        "นี่คือส่วนที่เฉพาะกับ Node `await` ใน `for...of` รันงาน **ทีละตัวตามลำดับ** ซึ่งถูกต้องเมื่อลำดับสำคัญหรือต้องจำกัดภาระ ส่วน `Promise.all` กับ `map` รันงาน **พร้อมกัน** ซึ่งเร็วกว่ามากสำหรับงานที่ไม่ขึ้นต่อกัน `forEach` กับ async callback เป็นบั๊ก: มันเริ่มทุกอย่างแล้วไม่รอเลยสักตัว",
      )},
      { code: `// one at a time
for (const id of ids) {
  await sendEmail(id);
}

// all at once, wait for all
const users = await Promise.all(ids.map(id => db.user.find(id)));

// BUG: the function returns before any email is sent
ids.forEach(async id => { await sendEmail(id); });`, lang: "js" },
      { h: L("Errors", "Error") },
      { p: L(
        "`try` / `catch` works with `await`. Throw `Error` objects (not strings), so you get a stack trace. `finally` runs whether or not something threw, which is the place to close files or release locks.",
        "`try` / `catch` ใช้กับ `await` ได้ ให้ throw object `Error` (ไม่ใช่ string) เพื่อจะได้ stack trace ส่วน `finally` ทำงานไม่ว่าจะ throw หรือไม่ เป็นที่สำหรับปิดไฟล์หรือปล่อย lock",
      )},
      { code: `try {
  const data = await readConfig();
  return JSON.parse(data);
} catch (err) {
  throw new Error("bad config", { cause: err });   // keep the original error
} finally {
  console.log("config step done");
}`, lang: "js" },
      { summary: [
        L("Guard clauses and early returns keep code flat.", "guard clause และ early return ทำให้โค้ดแบนราบ"),
        L("`switch` falls through without `break`/`return`; a lookup object is often cleaner.", "`switch` ไหลต่อถ้าไม่มี `break`/`return` และ object สำหรับค้นค่ามักสะอาดกว่า"),
        L("`for...of` for values, `for...in` only for object keys, `while` for unknown counts.", "`for...of` สำหรับค่า, `for...in` เฉพาะ key ของ object และ `while` เมื่อไม่รู้จำนวนรอบ"),
        L("`await` in `for...of` = sequential; `Promise.all(map)` = parallel; never `forEach(async …)`.", "`await` ใน `for...of` = ทีละตัว, `Promise.all(map)` = พร้อมกัน และห้ามใช้ `forEach(async …)`"),
      ]},
    ],
  },
  {
    title: L("Modules: ESM & CommonJS", "Module: ESM และ CommonJS"),
    blocks: [
      { p: L(
        "Node.js runs JavaScript outside the browser, mostly for servers, CLIs and build tools. Every Node project is split into **modules**: files that export some values and import others. Node has two module systems for historical reasons, and you'll meet both in real codebases, so it helps to recognise each one and know which to use.",
        "Node.js รัน JavaScript นอก browser ส่วนใหญ่ใช้ทำ server, CLI และเครื่องมือ build ทุกโปรเจกต์ Node แบ่งเป็น **module** คือไฟล์ที่ export ค่าบางอย่างและ import ค่าจากไฟล์อื่น Node มีระบบ module สองแบบด้วยเหตุผลทางประวัติศาสตร์ และจะเจอทั้งสองแบบในโค้ดจริง จึงควรดูออกว่าเป็นแบบไหนและรู้ว่าควรใช้แบบไหน",
      )},
      { h: L("ES modules (the modern way)", "ES module (แบบสมัยใหม่)") },
      { p: L(
        "**ES modules** (ESM) are the JavaScript standard, the same `import`/`export` syntax browsers use. Turn them on by adding `\"type\": \"module\"` to `package.json`, or by naming files `.mjs`. A file can have many **named** exports and at most one **default** export.",
        "**ES module** (ESM) คือมาตรฐานของ JavaScript เป็น syntax `import`/`export` แบบเดียวกับที่ browser ใช้ เปิดใช้ได้โดยใส่ `\"type\": \"module\"` ใน `package.json` หรือตั้งชื่อไฟล์เป็น `.mjs` ไฟล์หนึ่งมี export แบบ **มีชื่อ** ได้หลายตัว และมี export แบบ **default** ได้ไม่เกินหนึ่งตัว",
      )},
      { code: `// math.js
export function add(a, b) { return a + b; }        // named export
export default function mul(a, b) { return a * b; } // default export

// app.js
import mul, { add } from "./math.js";   // default first, named in braces
import fs from "node:fs/promises";       // built-ins use the "node:" prefix` },
      { warn: L(
        "In ESM the file extension is **required** in relative imports: `./math.js`, not `./math`. Forgetting it is the most common 'module not found' error after switching to ESM.",
        "ใน ESM ต้องใส่นามสกุลไฟล์ **เสมอ** ใน import แบบ relative: `./math.js` ไม่ใช่ `./math` การลืมใส่เป็น error 'module not found' ที่เจอบ่อยที่สุดหลังเปลี่ยนมาใช้ ESM",
      )},
      { h: L("CommonJS (the older way)", "CommonJS (แบบเก่า)") },
      { p: L(
        "**CommonJS** came first and is still the default when `package.json` has no `type` field. It uses `require()` to import and `module.exports` to export. `require` is a normal function call, so it loads synchronously and can appear anywhere, even inside an `if`.",
        "**CommonJS** มาก่อน และยังเป็นค่าเริ่มต้นเมื่อ `package.json` ไม่มี field `type` ใช้ `require()` เพื่อ import และ `module.exports` เพื่อ export `require` เป็นการเรียก function ธรรมดา จึงโหลดแบบ synchronous และเขียนไว้ตรงไหนก็ได้ แม้แต่ใน `if`",
      )},
      { code: `const { add } = require("./math");
module.exports = { add };

console.log(__dirname);              // exists in CommonJS only
// in ESM: import.meta.dirname (Node 20.11+)` },
      { tip: L(
        "For new projects, use ESM. Add `\"type\": \"module\"` and use `import`. Mention in interviews that ESM imports are static, which lets bundlers remove unused code (tree-shaking).",
        "โปรเจกต์ใหม่ให้ใช้ ESM ใส่ `\"type\": \"module\"` แล้วใช้ `import` ตอนสัมภาษณ์บอกได้ว่า import ของ ESM เป็นแบบ static ทำให้ bundler ตัดโค้ดที่ไม่ได้ใช้ออกได้ (tree-shaking)",
      )},
      { summary: [
        L("ESM = `import`/`export`, enabled with `\"type\": \"module\"`. Use it for new code.", "ESM = `import`/`export` เปิดด้วย `\"type\": \"module\"` ใช้กับโค้ดใหม่"),
        L("CommonJS = `require`/`module.exports`, the default without a `type` field.", "CommonJS = `require`/`module.exports` เป็นค่าเริ่มต้นถ้าไม่มี field `type`"),
        L("ESM relative imports need the `.js` extension; built-ins use `node:`.", "import แบบ relative ใน ESM ต้องมี `.js` และ built-in ใช้ `node:`"),
      ]},
    ],
  },
  {
    title: L("The event loop", "Event loop"),
    blocks: [
      { p: L(
        "Node runs your JavaScript on a **single thread**. It can still serve thousands of requests at once because it never waits for I/O: it starts a database query or file read, moves on, and comes back when the result is ready. The mechanism that decides 'what runs next' is the **event loop**. Interviewers love asking you to predict the output order of a snippet, and this lesson gives you the rules to do that.",
        "Node รัน JavaScript บน **thread เดียว** แต่ยังรับ request ได้เป็นพันพร้อมกัน เพราะไม่เคยนั่งรอ I/O มันเริ่ม query database หรืออ่านไฟล์แล้วไปทำอย่างอื่นต่อ แล้วกลับมาเมื่อผลลัพธ์พร้อม กลไกที่ตัดสินว่า 'อะไรจะทำงานต่อไป' คือ **event loop** ผู้สัมภาษณ์ชอบให้ทายลำดับ output ของโค้ด บทนี้ให้กฎสำหรับตอบคำถามนั้น",
      )},
      { h: L("The three kinds of work", "งานสามประเภท") },
      { list: [
        L("**Synchronous code** runs first, top to bottom, until the call stack is empty.", "**โค้ด synchronous** ทำงานก่อน จากบนลงล่าง จนกว่า call stack จะว่าง"),
        L("**Microtasks** run next, all of them, before anything else: first every `process.nextTick` callback, then every promise callback (`.then`, code after `await`).", "**Microtask** ทำงานต่อจากนั้น ทำให้หมดทุกตัวก่อนอย่างอื่น: เริ่มจาก callback ของ `process.nextTick` ทั้งหมด แล้วต่อด้วย callback ของ promise (`.then` และโค้ดหลัง `await`)"),
        L("**Macrotasks** run one at a time, with microtasks drained after each: timers (`setTimeout`), I/O callbacks, then `setImmediate`.", "**Macrotask** ทำทีละตัว และเคลียร์ microtask ให้หมดหลังแต่ละตัว: timer (`setTimeout`), callback ของ I/O แล้วจึง `setImmediate`"),
      ]},
      { h: L("Predicting the order", "การทายลำดับ") },
      { p: L(
        "Apply those rules to this snippet. The two `console.log` calls are synchronous, so they print first. Then the microtasks: `nextTick` before the promise. Then the macrotasks: the timer, then the immediate.",
        "ลองใช้กฎข้างบนกับโค้ดนี้ `console.log` สองตัวเป็น synchronous จึงพิมพ์ก่อน จากนั้นเป็น microtask: `nextTick` ก่อน promise แล้วจึงเป็น macrotask: timer แล้วตามด้วย immediate",
      )},
      { code: `console.log("1 sync");
setTimeout(() => console.log("5 timeout"), 0);
setImmediate(() => console.log("6 immediate"));
Promise.resolve().then(() => console.log("4 promise"));
process.nextTick(() => console.log("3 nextTick"));
console.log("2 sync");

// as a CommonJS file (node app.js, no "type": "module"):
// 1 sync → 2 sync → 3 nextTick → 4 promise → 5 timeout → 6 immediate`, lang: "js" },
      { warn: L(
        "Two details change this order. **ES modules:** in an `.mjs` file or a project with `\"type\": \"module\"`, the module body itself runs as a promise job, so the promise callback prints **before** `nextTick` (1, 2, 4, 3, 5, 6). **Timer vs immediate:** in the main script, `setTimeout(..., 0)` and `setImmediate` can come out in either order, depending on how fast the process starts. Inside an I/O callback (e.g. after reading a file), `setImmediate` always runs first. So never write code that depends on these exact orders.",
        "มีสองเรื่องที่ทำให้ลำดับนี้เปลี่ยน **ES module:** ในไฟล์ `.mjs` หรือโปรเจกต์ที่มี `\"type\": \"module\"` ตัวโค้ดของ module เองรันเป็นงานของ promise ทำให้ callback ของ promise พิมพ์ **ก่อน** `nextTick` (1, 2, 4, 3, 5, 6) **timer กับ immediate:** ใน script หลัก `setTimeout(..., 0)` กับ `setImmediate` อาจออกมาลำดับไหนก็ได้ ขึ้นกับว่า process เริ่มเร็วแค่ไหน แต่ภายใน callback ของ I/O (เช่นหลังอ่านไฟล์) `setImmediate` จะรันก่อนเสมอ ดังนั้นอย่าเขียนโค้ดที่ขึ้นกับลำดับเป๊ะๆ เหล่านี้",
      )},
      { tip: L(
        "`setTimeout(fn, 0)` and `setImmediate(fn)` can swap places when called from the main module, because it depends on how fast the loop starts. Inside an I/O callback, `setImmediate` always runs first. Mentioning this detail shows you really understand the loop.",
        "`setTimeout(fn, 0)` กับ `setImmediate(fn)` อาจสลับลำดับกันได้ถ้าเรียกจาก main module เพราะขึ้นกับว่า loop เริ่มเร็วแค่ไหน แต่ถ้าเรียกภายใน callback ของ I/O, `setImmediate` จะทำก่อนเสมอ การพูดถึงรายละเอียดนี้แสดงว่าเข้าใจ loop จริง",
      )},
      { h: L("Don't block the loop", "อย่า block loop") },
      { p: L(
        "Because there is only one thread, any long synchronous work stops **every** other request until it finishes: a huge loop, parsing a giant JSON string, synchronous hashing like `bcrypt.hashSync`. I/O is fine because Node hands it off. CPU work is the danger.",
        "เพราะมีแค่ thread เดียว งาน synchronous ที่นานจะหยุด request อื่น **ทั้งหมด** จนกว่าจะเสร็จ เช่น loop ขนาดใหญ่ การ parse JSON ก้อนยักษ์ หรือการ hash แบบ sync อย่าง `bcrypt.hashSync` งาน I/O ไม่เป็นไรเพราะ Node ส่งต่อออกไปทำ งานที่กิน CPU ต่างหากที่อันตราย",
      )},
      { code: `import { Worker } from "node:worker_threads";

// move heavy CPU work off the main thread
const worker = new Worker(new URL("./resize.js", import.meta.url), {
  workerData: { file: "big.png" },
});
worker.on("message", (result) => console.log("done", result));`, lang: "js" },
      { summary: [
        L("Order: synchronous code → all microtasks (nextTick, then promises) → one macrotask → microtasks again…", "ลำดับ: โค้ด synchronous → microtask ทั้งหมด (nextTick แล้ว promise) → macrotask หนึ่งตัว → microtask อีกรอบ…"),
        L("Code after `await` is a promise callback, so it is a microtask.", "โค้ดหลัง `await` คือ callback ของ promise จึงเป็น microtask"),
        L("I/O doesn't block; CPU-heavy work does. Use `worker_threads` or another service.", "I/O ไม่ block แต่งานที่กิน CPU block ให้ใช้ `worker_threads` หรือแยก service"),
      ]},
    ],
  },
  {
    title: L("Async patterns", "รูปแบบการเขียน async"),
    blocks: [
      { p: L(
        "Nearly everything in a Node server is asynchronous: database calls, HTTP requests, file reads. `async`/`await` makes that code read top to bottom, but it is easy to accidentally make independent work wait in line, or to lose errors. This lesson shows how to run work in parallel, how to handle failures, and one trap with `forEach`.",
        "เกือบทุกอย่างใน server ของ Node เป็น asynchronous ทั้ง database, HTTP request และการอ่านไฟล์ `async`/`await` ทำให้โค้ดอ่านจากบนลงล่างได้ แต่ก็ง่ายที่จะทำให้งานที่ไม่เกี่ยวกันต้องรอต่อคิวโดยไม่ตั้งใจ หรือทำ error หาย บทนี้สอนวิธีรันงานพร้อมกัน การจัดการความล้มเหลว และกับดักหนึ่งของ `forEach`",
      )},
      { h: L("Sequential vs parallel", "ทำทีละตัว vs ทำพร้อมกัน") },
      { p: L(
        "Each `await` pauses until its promise settles. If two calls don't depend on each other, awaiting them one by one wastes time. Start both first, then wait for both with `Promise.all`.",
        "`await` แต่ละตัวหยุดรอจนกว่า promise จะเสร็จ ถ้าสองคำสั่งไม่ได้ขึ้นต่อกัน การ await ทีละตัวจะเสียเวลา ให้เริ่มทั้งสองก่อนแล้วรอพร้อมกันด้วย `Promise.all`",
      )},
      { code: `// sequential: about 2 s
const a = await getA();   // 1 s
const b = await getB();   // 1 s

// parallel: about 1 s
const [x, y] = await Promise.all([getA(), getB()]);`, lang: "js" },
      { p: L(
        "`Promise.all` fails fast: if any promise rejects, the whole thing rejects. When you want every result even if some fail, for example sending 100 emails, use `Promise.allSettled`. `Promise.race` settles with whichever finishes first, which is how you build a timeout.",
        "`Promise.all` ล้มเร็ว ถ้า promise ตัวไหน reject ทั้งก้อนจะ reject ทันที ถ้าต้องการผลลัพธ์ทุกตัวแม้บางตัวจะล้มเหลว เช่นส่งอีเมล 100 ฉบับ ให้ใช้ `Promise.allSettled` ส่วน `Promise.race` จบด้วยตัวที่เสร็จก่อน ใช้สร้าง timeout ได้",
      )},
      { code: `const results = await Promise.allSettled(tasks);
const failed = results.filter((r) => r.status === "rejected");

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const timeout = sleep(3000).then(() => { throw new Error("timeout"); });
await Promise.race([fetchData(), timeout]);`, lang: "js" },
      { h: L("Handling errors", "การจัดการ error") },
      { p: L(
        "A rejected promise becomes a thrown error at the `await`, so you catch it with a normal `try/catch`. If you catch an error only to log it, **rethrow** it so the caller still knows the operation failed. `finally` runs either way and is the place for cleanup.",
        "promise ที่ reject จะกลายเป็น error ที่ถูก throw ตรง `await` จึงจับได้ด้วย `try/catch` ธรรมดา ถ้าจับ error มาแค่เพื่อ log ให้ **throw ต่อ** เพื่อให้ผู้เรียกยังรู้ว่างานล้มเหลว ส่วน `finally` ทำงานเสมอ เหมาะกับการ cleanup",
      )},
      { code: `async function load(url) {
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(\`HTTP \${res.status}\`);   // fetch doesn't throw on 404/500
    return await res.json();
  } catch (err) {
    console.error("load failed", err);
    throw err;
  } finally {
    console.log("done");
  }
}`, lang: "js" },
      { warn: L(
        "`fetch` only rejects on network failure. A `404` or `500` is a **successful** response, so always check `res.ok`.",
        "`fetch` reject เฉพาะเมื่อ network ล้มเหลว `404` หรือ `500` ถือเป็น response ที่ **สำเร็จ** จึงต้องเช็ก `res.ok` เสมอ",
      )},
      { h: L("The forEach trap", "กับดักของ forEach") },
      { p: L(
        "`forEach` ignores what its callback returns, including promises. So `items.forEach(async ...)` starts every task and moves on immediately, without waiting, and errors go unhandled. Choose `for...of` to go one by one, or `Promise.all` with `map` to run them together.",
        "`forEach` ไม่สนใจค่าที่ callback คืน รวมถึง promise ด้วย `items.forEach(async ...)` จึงเริ่มทุกงานแล้วไปต่อทันทีโดยไม่รอ และ error ก็ไม่มีใครจัดการ ให้ใช้ `for...of` ถ้าต้องการทำทีละตัว หรือใช้ `Promise.all` กับ `map` ถ้าต้องการทำพร้อมกัน",
      )},
      { code: `items.forEach(async (it) => await save(it));   // does NOT wait
console.log("saved?");                           // prints before any save finishes

for (const it of items) await save(it);          // one by one
await Promise.all(items.map((it) => save(it)));  // all at once`, lang: "js" },
      { summary: [
        L("Independent awaits should run together with `Promise.all`.", "await ที่ไม่ขึ้นต่อกันควรรันพร้อมกันด้วย `Promise.all`"),
        L("`allSettled` keeps every result; `race` is for timeouts.", "`allSettled` เก็บผลทุกตัว ส่วน `race` ใช้ทำ timeout"),
        L("Catch with try/catch, rethrow after logging, and check `res.ok` with fetch.", "จับด้วย try/catch, throw ต่อหลัง log และเช็ก `res.ok` เมื่อใช้ fetch"),
        L("Never `forEach(async …)`; use `for…of` or `Promise.all(map)`.", "อย่าใช้ `forEach(async …)` ให้ใช้ `for…of` หรือ `Promise.all(map)`"),
      ]},
    ],
  },
  {
    title: L("Core modules", "Core module"),
    blocks: [
      { p: L(
        "Node ships with a standard library of **core modules**, so many tasks need no npm packages: reading files, building paths, reading environment variables, emitting events and streaming large data. This lesson tours the ones you'll use most.",
        "Node มี standard library เป็น **core module** ติดมาให้ งานหลายอย่างจึงไม่ต้องลง package จาก npm เลย เช่น อ่านไฟล์ สร้าง path อ่าน environment variable ส่ง event และ stream ข้อมูลขนาดใหญ่ บทนี้พาดูตัวที่ใช้บ่อยที่สุด",
      )},
      { h: L("Files and paths", "ไฟล์และ path") },
      { p: L(
        "Use the promise version of `fs` so you can `await` it. Build paths with `path.join` rather than string concatenation: it handles slashes correctly on every OS. Anchor paths to the current file with `import.meta.dirname`, not the directory you happened to start Node from.",
        "ใช้ `fs` แบบ promise เพื่อให้ `await` ได้ สร้าง path ด้วย `path.join` แทนการต่อ string เพราะจัดการเครื่องหมาย / ได้ถูกต้องทุก OS และอ้างอิง path จากไฟล์ปัจจุบันด้วย `import.meta.dirname` ไม่ใช่จาก directory ที่บังเอิญสั่งรัน Node",
      )},
      { code: `import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const file = path.join(import.meta.dirname, "data", "users.json");
const users = JSON.parse(await readFile(file, "utf8"));
users.push({ name: "Ada" });
await writeFile(file, JSON.stringify(users, null, 2));`, lang: "js" },
      { h: L("Process: environment and arguments", "Process: environment และ argument") },
      { p: L(
        "`process.env` holds environment variables, which is where configuration like ports and database URLs comes from. Every value is a **string** (or undefined), so convert numbers yourself. `process.argv` holds command-line arguments; the first two entries are the Node binary and the script path.",
        "`process.env` เก็บ environment variable ซึ่งเป็นที่มาของ config อย่าง port และ URL ของ database ทุกค่าเป็น **string** (หรือ undefined) จึงต้องแปลงเป็นตัวเลขเอง ส่วน `process.argv` เก็บ argument จาก command line สองตัวแรกคือ binary ของ Node และ path ของ script",
      )},
      { code: `const port = Number(process.env.PORT ?? 3000);
const args = process.argv.slice(2);      // node app.js --verbose → ["--verbose"]`, lang: "js" },
      { h: L("Events", "Event") },
      { p: L(
        "`EventEmitter` is the observer pattern built into Node. Many core objects (servers, streams) are emitters. You can use one to decouple parts of your app: the code that signs a user up just emits `signup`, and other modules decide what to do about it.",
        "`EventEmitter` คือ observer pattern ที่มีใน Node object หลักหลายตัว (server, stream) เป็น emitter เราใช้มันแยกส่วนต่างๆ ของ app ออกจากกันได้ โค้ดที่สมัครสมาชิกแค่ส่ง event `signup` แล้ว module อื่นตัดสินใจเองว่าจะทำอะไร",
      )},
      { code: `import { EventEmitter } from "node:events";

const bus = new EventEmitter();
bus.on("signup", (user) => console.log("welcome", user.name));
bus.emit("signup", { name: "Ada" });`, lang: "js" },
      { h: L("Streams", "Stream") },
      { p: L(
        "`readFile` loads the whole file into memory. That is fine for a config file but not for a 5 GB log. A **stream** processes data in small chunks as it arrives, so memory use stays flat whatever the size. `pipeline` connects streams and handles errors and cleanup for you.",
        "`readFile` โหลดทั้งไฟล์เข้า memory ซึ่งไม่เป็นไรกับไฟล์ config แต่ไม่ไหวกับ log ขนาด 5 GB **stream** ประมวลผลข้อมูลเป็นชิ้นเล็กๆ ตามที่เข้ามา memory ที่ใช้จึงคงที่ไม่ว่าไฟล์จะใหญ่แค่ไหน `pipeline` เชื่อม stream เข้าด้วยกันและจัดการ error กับ cleanup ให้",
      )},
      { code: `import { createReadStream, createWriteStream } from "node:fs";
import { pipeline } from "node:stream/promises";
import { createGzip } from "node:zlib";

await pipeline(
  createReadStream("big.log"),
  createGzip(),
  createWriteStream("big.log.gz"),
);`, lang: "js" },
      { summary: [
        L("Use `node:fs/promises` and `path.join` with `import.meta.dirname`.", "ใช้ `node:fs/promises` และ `path.join` คู่กับ `import.meta.dirname`"),
        L("`process.env` values are strings; convert them.", "ค่าใน `process.env` เป็น string ต้องแปลงเอง"),
        L("`EventEmitter` decouples parts of an app.", "`EventEmitter` แยกส่วนของ app ออกจากกัน"),
        L("Streams + `pipeline` handle big data with constant memory.", "stream + `pipeline` จัดการข้อมูลใหญ่ได้ด้วย memory คงที่"),
      ]},
    ],
  },
  {
    title: L("A REST API with Express", "สร้าง REST API ด้วย Express"),
    blocks: [
      { p: L(
        "Express is the most widely used web framework for Node. It is small: you register **routes** (a method plus a path) and **middleware** (functions that run before routes), and Express calls them for each request. This lesson builds a tiny users API to show each piece, then lists the HTTP status codes you should know by heart.",
        "Express คือ web framework ที่ใช้มากที่สุดของ Node มันเล็กมาก เราลงทะเบียน **route** (method กับ path) และ **middleware** (function ที่ทำงานก่อน route) แล้ว Express เรียกมันในทุก request บทนี้สร้าง API ผู้ใช้ขนาดเล็กเพื่อแสดงแต่ละส่วน แล้วสรุป HTTP status code ที่ควรจำให้ได้",
      )},
      { h: L("Setting up", "การตั้งค่า") },
      { p: L(
        "`express.json()` is middleware that reads the request body and parses JSON into `req.body`. Without it, `req.body` is `undefined`, which is the most common Express beginner bug.",
        "`express.json()` คือ middleware ที่อ่าน body ของ request แล้ว parse JSON ไปไว้ใน `req.body` ถ้าไม่ใส่ `req.body` จะเป็น `undefined` ซึ่งเป็นบั๊กที่มือใหม่ Express เจอบ่อยที่สุด",
      )},
      { code: `import express from "express";

const app = express();
app.use(express.json());
const users = new Map();`, lang: "js" },
      { h: L("Routes", "Route") },
      { p: L(
        "A route handler gets `req` (the request) and `res` (the response). Path parameters like `:id` appear in `req.params`; query strings in `req.query`. Use `return` when you send an early error response, so the handler doesn't continue and try to respond twice.",
        "route handler รับ `req` (request) และ `res` (response) path parameter อย่าง `:id` อยู่ใน `req.params` ส่วน query string อยู่ใน `req.query` ใช้ `return` เมื่อส่ง error กลับก่อนกำหนด เพื่อไม่ให้ handler ทำงานต่อแล้วพยายามตอบซ้ำสองครั้ง",
      )},
      { code: `app.get("/users/:id", (req, res) => {
  const user = users.get(req.params.id);
  if (!user) return res.status(404).json({ error: "Not found" });
  res.json(user);
});

app.post("/users", (req, res) => {
  const { name } = req.body;
  if (!name) return res.status(400).json({ error: "name is required" });
  const user = { id: crypto.randomUUID(), name };
  users.set(user.id, user);
  res.status(201).json(user);          // 201 Created
});`, lang: "js" },
      { h: L("Middleware", "Middleware") },
      { p: L(
        "Middleware is a function `(req, res, next)` that runs before your routes, in the order you register it. It can read or change the request, end the response early (say, for a failed auth check), or call `next()` to pass control on. Forgetting `next()` leaves the request hanging forever.",
        "middleware คือ function `(req, res, next)` ที่ทำงานก่อน route ตามลำดับที่ลงทะเบียน มันอ่านหรือแก้ request ได้ ตอบกลับก่อนได้ (เช่นตรวจ auth ไม่ผ่าน) หรือเรียก `next()` เพื่อส่งต่อ ถ้าลืม `next()` request จะค้างตลอดไป",
      )},
      { code: `function logger(req, res, next) {
  console.log(req.method, req.url);
  next();
}
app.use(logger);

function requireAuth(req, res, next) {
  if (!req.headers.authorization) return res.status(401).json({ error: "Login required" });
  next();
}
app.delete("/users/:id", requireAuth, (req, res) => { /* ... */ });`, lang: "js" },
      { h: L("Error handling", "การจัดการ error") },
      { p: L(
        "An error-handling middleware has **four** parameters, which is how Express recognises it. Register it last. Express 5 forwards errors thrown in async handlers to it automatically; in Express 4 you had to call `next(err)` yourself.",
        "middleware สำหรับจัดการ error มี parameter **4 ตัว** ซึ่งเป็นวิธีที่ Express ใช้แยกแยะ ให้ลงทะเบียนไว้ท้ายสุด Express 5 ส่ง error ที่ throw จาก async handler มาที่นี่อัตโนมัติ ส่วน Express 4 ต้องเรียก `next(err)` เอง",
      )},
      { code: `app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: "Internal error" });   // never leak stack traces
});

app.listen(3000, () => console.log("listening on :3000"));`, lang: "js" },
      { h: L("Status codes to know", "status code ที่ต้องรู้") },
      { list: [
        L("**2xx success:** `200` OK · `201` Created (after a POST) · `204` No Content (after a DELETE).", "**2xx สำเร็จ:** `200` OK · `201` สร้างแล้ว (หลัง POST) · `204` ไม่มีเนื้อหา (หลัง DELETE)"),
        L("**4xx the client's fault:** `400` bad input · `401` not logged in · `403` logged in but not allowed · `404` not found · `409` conflict (e.g. duplicate email) · `429` too many requests.", "**4xx ฝั่ง client ผิด:** `400` ข้อมูลผิด · `401` ยังไม่ login · `403` login แล้วแต่ไม่มีสิทธิ์ · `404` ไม่พบ · `409` ข้อมูลชนกัน (เช่นอีเมลซ้ำ) · `429` request มากเกินไป"),
        L("**5xx the server's fault:** `500` a bug · `502`/`504` an upstream service failed or timed out · `503` temporarily unavailable.", "**5xx ฝั่ง server ผิด:** `500` บั๊ก · `502`/`504` service ปลายทางพังหรือ timeout · `503` ใช้งานไม่ได้ชั่วคราว"),
      ]},
      { summary: [
        L("Add `express.json()` or `req.body` is undefined.", "ใส่ `express.json()` ไม่งั้น `req.body` เป็น undefined"),
        L("`req.params` for path parts, `req.query` for query strings; `return` after an early response.", "`req.params` สำหรับส่วนของ path, `req.query` สำหรับ query string และ `return` หลังตอบกลับก่อนกำหนด"),
        L("Middleware runs in order and must call `next()`; the 4-argument error handler goes last.", "middleware ทำงานตามลำดับและต้องเรียก `next()` ส่วน error handler 4 argument อยู่ท้ายสุด"),
        L("401 = who are you? 403 = I know you, but no.", "401 = คุณเป็นใคร? 403 = รู้ว่าเป็นใคร แต่ไม่ให้"),
      ]},
    ],
  },
  {
    title: L("Connecting to a database", "การเชื่อมต่อ database"),
    blocks: [
      { p: L(
        "An API that forgets everything on restart isn't much use, so the next step after Express is a database. This lesson connects to PostgreSQL with the `pg` driver, shows how to write queries safely, explains connection pools and transactions, and briefly covers MongoDB and ORMs so you can choose.",
        "API ที่ลืมทุกอย่างเมื่อ restart ไม่ค่อยมีประโยชน์ ขั้นต่อไปหลัง Express จึงเป็น database บทนี้เชื่อมต่อ PostgreSQL ด้วย driver `pg` แสดงวิธีเขียน query อย่างปลอดภัย อธิบาย connection pool และ transaction และพูดถึง MongoDB กับ ORM สั้นๆ เพื่อให้เลือกได้",
      )},
      { h: L("Configuration from the environment", "ตั้งค่าจาก environment") },
      { p: L(
        "Connection details differ between your laptop and production, and passwords must never be committed. Put them in environment variables. In development, keep them in a `.env` file (listed in `.gitignore`) and load it with Node's built-in `--env-file` flag (Node 20.6+) or the `dotenv` package.",
        "ข้อมูลการเชื่อมต่อบนเครื่องเรากับบน production ต่างกัน และห้าม commit รหัสผ่านเด็ดขาด ให้เก็บใน environment variable ตอนพัฒนาให้เก็บในไฟล์ `.env` (ที่อยู่ใน `.gitignore`) แล้วโหลดด้วย flag `--env-file` ที่มีในตัว Node (Node 20.6+) หรือ package `dotenv`",
      )},
      { code: `# .env  (never commit this file)
DATABASE_URL=postgres://app:secret@localhost:5432/shop

# start the server with it
node --env-file=.env server.js`, lang: "bash" },
      { h: L("A connection pool", "Connection pool") },
      { p: L(
        "Opening a database connection takes time, so you create one **pool** when the app starts and reuse it. `pool.query` borrows a connection, runs the query and returns it automatically. Create the pool once in its own module and import it everywhere; never create a pool per request.",
        "การเปิด connection ของ database ใช้เวลา จึงสร้าง **pool** หนึ่งตัวตอนแอปเริ่มแล้วใช้ซ้ำ `pool.query` ยืม connection มารัน query แล้วคืนให้อัตโนมัติ ให้สร้าง pool ครั้งเดียวใน module ของมันเองแล้ว import ไปใช้ทุกที่ ห้ามสร้าง pool ทุก request",
      )},
      { code: `// db.js
import pg from "pg";
export const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL,
  max: 10,                          // at most 10 open connections
});`, lang: "js" },
      { h: L("Parameterised queries", "Query แบบใช้ parameter") },
      { p: L(
        "Never build SQL by gluing strings together with user input. Pass values separately as `$1`, `$2`…; the driver sends them apart from the SQL text, so input like `'; DROP TABLE users; --` is treated as plain data. This one habit prevents **SQL injection**, one of the most common security holes.",
        "ห้ามสร้าง SQL ด้วยการต่อ string กับ input ของผู้ใช้ ให้ส่งค่าแยกเป็น `$1`, `$2`… driver จะส่งค่าแยกจากข้อความ SQL ดังนั้น input อย่าง `'; DROP TABLE users; --` จะถูกมองเป็นข้อมูลธรรมดา นิสัยนี้ข้อเดียวป้องกัน **SQL injection** ซึ่งเป็นช่องโหว่ที่พบบ่อยที่สุดอย่างหนึ่ง",
      )},
      { code: `import { pool } from "./db.js";

// BAD: SQL injection
await pool.query(\`SELECT * FROM users WHERE email = '\${email}'\`);

// GOOD
const { rows } = await pool.query(
  "SELECT id, email, name FROM users WHERE email = $1",
  [email],
);
const user = rows[0];          // undefined if not found

app.post("/users", async (req, res) => {
  const { rows } = await pool.query(
    "INSERT INTO users (email, name) VALUES ($1, $2) RETURNING id, email, name",
    [req.body.email, req.body.name],
  );
  res.status(201).json(rows[0]);
});`, lang: "js" },
      { h: L("Transactions", "Transaction") },
      { p: L(
        "When several statements must succeed or fail together (move money, create an order and its lines), use a transaction. It must run on **one** connection, so take a client from the pool, and always release it in `finally`; a leaked client eventually exhausts the pool and the app hangs.",
        "เมื่อหลายคำสั่งต้องสำเร็จหรือล้มเหลวไปด้วยกัน (โอนเงิน, สร้าง order พร้อมรายการ) ให้ใช้ transaction ซึ่งต้องรันบน connection **ตัวเดียว** จึงต้องยืม client จาก pool และคืนใน `finally` เสมอ client ที่ไม่ถูกคืนจะทำให้ pool หมดและแอปค้างในที่สุด",
      )},
      { code: `const client = await pool.connect();
try {
  await client.query("BEGIN");
  await client.query("UPDATE accounts SET balance = balance - $1 WHERE id = $2", [amt, from]);
  await client.query("UPDATE accounts SET balance = balance + $1 WHERE id = $2", [amt, to]);
  await client.query("COMMIT");
} catch (err) {
  await client.query("ROLLBACK");
  throw err;
} finally {
  client.release();
}`, lang: "js" },
      { h: L("MongoDB with Mongoose", "MongoDB ด้วย Mongoose") },
      { p: L(
        "MongoDB stores JSON-like **documents** instead of rows, which feels natural from JavaScript. Mongoose adds schemas and validation on top. Connect once at startup, define a model, then query with methods instead of SQL.",
        "MongoDB เก็บ **document** ที่คล้าย JSON แทนแถว จึงรู้สึกเป็นธรรมชาติเมื่อใช้จาก JavaScript ส่วน Mongoose เพิ่ม schema และ validation ด้านบน เชื่อมต่อครั้งเดียวตอน startup สร้าง model แล้ว query ด้วย method แทน SQL",
      )},
      { code: `import mongoose from "mongoose";
await mongoose.connect(process.env.MONGO_URL);

const User = mongoose.model("User", new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  name: String,
}, { timestamps: true }));

await User.create({ email: "ada@x.com", name: "Ada" });
const ada = await User.findOne({ email: "ada@x.com" });`, lang: "js" },
      { h: L("Driver, query builder or ORM?", "Driver, query builder หรือ ORM?") },
      { list: [
        L("**Driver (`pg`, `mysql2`):** you write SQL. Full control and speed; more typing.", "**Driver (`pg`, `mysql2`):** เขียน SQL เอง ควบคุมได้เต็มที่และเร็ว แต่พิมพ์เยอะกว่า"),
        L("**Query builder (Knex, Kysely):** build SQL with functions; Kysely adds TypeScript types.", "**Query builder (Knex, Kysely):** สร้าง SQL ด้วย function และ Kysely เพิ่ม type ของ TypeScript"),
        L("**ORM (Prisma, Drizzle, TypeORM, Sequelize):** a schema file, generated types, migrations and a high-level API. Prisma is the most popular today; see the Prisma track.", "**ORM (Prisma, Drizzle, TypeORM, Sequelize):** มีไฟล์ schema, type ที่สร้างให้, migration และ API ระดับสูง ปัจจุบัน Prisma นิยมที่สุด ดูได้ในแทร็ก Prisma"),
      ]},
      { summary: [
        L("Connection strings live in env variables (`.env` + `--env-file`), never in git.", "connection string อยู่ใน env variable (`.env` + `--env-file`) ไม่อยู่ใน git"),
        L("Create one pool at startup; `pool.query` borrows and returns connections.", "สร้าง pool ตัวเดียวตอน startup และ `pool.query` ยืมแล้วคืน connection ให้"),
        L("Always use `$1` parameters: no string-built SQL.", "ใช้ parameter `$1` เสมอ ห้ามสร้าง SQL จากการต่อ string"),
        L("Transactions use one client: BEGIN / COMMIT / ROLLBACK, then `release()` in `finally`.", "transaction ใช้ client ตัวเดียว: BEGIN / COMMIT / ROLLBACK แล้ว `release()` ใน `finally`"),
      ]},
    ],
  },
  {
    title: L("Authentication: passwords, sessions & JWT", "Authentication: รหัสผ่าน, session และ JWT"),
    blocks: [
      { p: L(
        "Almost every API needs to know who is calling. This lesson builds the standard pieces in Express: storing passwords safely, a register and login flow, issuing a token, and middleware that protects routes and checks roles. It ends with how to choose between sessions and JWTs.",
        "API เกือบทุกตัวต้องรู้ว่าใครเป็นคนเรียก บทนี้สร้างส่วนประกอบมาตรฐานใน Express: เก็บรหัสผ่านอย่างปลอดภัย, ขั้นตอนสมัครและ login, ออก token และ middleware ที่ป้องกัน route และตรวจ role แล้วปิดท้ายด้วยวิธีเลือกระหว่าง session กับ JWT",
      )},
      { h: L("Hashing passwords", "การ hash รหัสผ่าน") },
      { p: L(
        "Store a **hash** of the password, never the password itself. Use a deliberately slow algorithm with a salt, such as **bcrypt** or **argon2**, so stolen hashes take years to crack. Fast hashes like SHA-256 are wrong here; attackers can try billions per second.",
        "เก็บ **hash** ของรหัสผ่าน ห้ามเก็บรหัสผ่านตรงๆ ใช้ algorithm ที่ตั้งใจให้ช้าและมี salt อย่าง **bcrypt** หรือ **argon2** เพื่อให้ hash ที่ถูกขโมยต้องใช้เวลาหลายปีกว่าจะแกะได้ hash ที่เร็วอย่าง SHA-256 ใช้ไม่ได้ เพราะผู้โจมตีลองได้หลายพันล้านครั้งต่อวินาที",
      )},
      { code: `import bcrypt from "bcrypt";

app.post("/auth/register", async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password || password.length < 8)
    return res.status(400).json({ error: "email and an 8+ character password are required" });

  const hash = await bcrypt.hash(password, 12);     // 12 = cost factor
  try {
    const { rows } = await pool.query(
      "INSERT INTO users (email, password_hash) VALUES ($1, $2) RETURNING id",
      [email, hash],
    );
    res.status(201).json({ id: rows[0].id });
  } catch (err) {
    if (err.code === "23505") return res.status(409).json({ error: "email already used" });  // unique violation
    throw err;
  }
});`, lang: "js" },
      { h: L("Logging in and issuing a JWT", "Login และออก JWT") },
      { p: L(
        "A **JWT** (JSON Web Token) is three base64 parts: a header, a payload with **claims** (`sub` = user id, `role`, `exp` = expiry), and a signature made with a secret only the server knows. Anyone can read the payload, so never put secrets in it, but nobody can change it without breaking the signature.",
        "**JWT** (JSON Web Token) คือ 3 ส่วนที่เข้ารหัส base64: header, payload ที่มี **claim** (`sub` = id ผู้ใช้, `role`, `exp` = เวลาหมดอายุ) และลายเซ็นที่สร้างด้วย secret ที่ server รู้คนเดียว ใครก็อ่าน payload ได้ จึงห้ามใส่ข้อมูลลับ แต่ไม่มีใครแก้ได้โดยไม่ทำให้ลายเซ็นเสีย",
      )},
      { code: `import jwt from "jsonwebtoken";

app.post("/auth/login", async (req, res) => {
  const { email, password } = req.body;
  const { rows } = await pool.query("SELECT id, role, password_hash FROM users WHERE email = $1", [email]);
  const user = rows[0];
  const ok = user && await bcrypt.compare(password, user.password_hash);
  if (!ok) return res.status(401).json({ error: "invalid email or password" });   // same message for both

  const token = jwt.sign(
    { sub: user.id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: "15m" },
  );
  res.json({ token });
});`, lang: "js" },
      { h: L("Protecting routes with middleware", "ป้องกัน route ด้วย middleware") },
      { p: L(
        "The client sends the token in the `Authorization: Bearer <token>` header. An auth middleware verifies it and attaches the user to `req`. A second, smaller middleware checks roles. Because they're just middleware, you add them to exactly the routes that need them.",
        "client ส่ง token ใน header `Authorization: Bearer <token>` middleware ของ auth ตรวจมันแล้วแนบผู้ใช้ไว้ที่ `req` และ middleware ตัวเล็กอีกตัวตรวจ role เพราะเป็นแค่ middleware จึงใส่ได้เฉพาะ route ที่ต้องการ",
      )},
      { code: `function requireAuth(req, res, next) {
  const header = req.headers.authorization ?? "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : null;
  if (!token) return res.status(401).json({ error: "login required" });
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);   // throws if forged or expired
    next();
  } catch {
    res.status(401).json({ error: "invalid or expired token" });
  }
}

const requireRole = (role) => (req, res, next) =>
  req.user?.role === role ? next() : res.status(403).json({ error: "forbidden" });

app.get("/me", requireAuth, (req, res) => res.json({ id: req.user.sub }));
app.delete("/users/:id", requireAuth, requireRole("admin"), deleteUser);`, lang: "js" },
      { h: L("Sessions or JWT?", "Session หรือ JWT?") },
      { list: [
        L("**Session:** the server stores a session (in Redis or the DB) and the browser holds only a random id in a cookie. Logout and bans take effect instantly. Use `express-session`.", "**Session:** server เก็บ session (ใน Redis หรือ DB) และ browser ถือแค่ id สุ่มใน cookie การ logout และแบนมีผลทันที ใช้ `express-session`"),
        L("**JWT:** nothing stored on the server; any service with the secret (or public key) can verify it. But you can't revoke a token early, so keep it short-lived and pair it with a refresh token.", "**JWT:** ไม่ต้องเก็บอะไรบน server service ไหนที่มี secret (หรือ public key) ก็ตรวจได้ แต่ยกเลิก token ก่อนหมดอายุไม่ได้ จึงควรให้อายุสั้นและใช้คู่กับ refresh token"),
        L("For a browser app, store tokens in an **httpOnly, Secure, SameSite** cookie rather than `localStorage`, so injected scripts can't read them.", "สำหรับแอปบน browser ให้เก็บ token ใน cookie ที่เป็น **httpOnly, Secure, SameSite** แทน `localStorage` เพื่อให้ script ที่ถูกแทรกเข้ามาอ่านไม่ได้"),
        L("Don't want to build it? Use a provider: Auth.js, Passport strategies (Google, GitHub), Clerk, Auth0 or Supabase Auth.", "ไม่อยากสร้างเอง? ใช้ provider: Auth.js, strategy ของ Passport (Google, GitHub), Clerk, Auth0 หรือ Supabase Auth"),
      ]},
      { warn: L(
        "Rate-limit the login route (for example with `express-rate-limit`) so attackers can't guess passwords at full speed, and always serve auth over HTTPS.",
        "จำกัดอัตรา request ของ route login (เช่นด้วย `express-rate-limit`) เพื่อไม่ให้ผู้โจมตีเดารหัสผ่านได้เต็มความเร็ว และให้บริการ auth ผ่าน HTTPS เสมอ",
      )},
      { summary: [
        L("Hash with bcrypt/argon2; check with `bcrypt.compare`.", "hash ด้วย bcrypt/argon2 และตรวจด้วย `bcrypt.compare`"),
        L("Login → `jwt.sign({ sub, role }, secret, { expiresIn })`; same error for wrong email or password.", "login → `jwt.sign({ sub, role }, secret, { expiresIn })` และใช้ error เดียวกันเมื่ออีเมลหรือรหัสผ่านผิด"),
        L("`requireAuth` middleware verifies the Bearer token and sets `req.user`; `requireRole` returns 403.", "middleware `requireAuth` ตรวจ Bearer token แล้วตั้ง `req.user` และ `requireRole` คืน 403"),
        L("Sessions revoke instantly; JWTs scale statelessly but need short expiry.", "session ยกเลิกได้ทันที ส่วน JWT ขยายแบบ stateless ได้ แต่ต้องอายุสั้น"),
      ]},
    ],
  },
  {
    title: L("Popular libraries", "Library ยอดนิยม"),
    blocks: [
      { p: L(
        "npm has millions of packages, but real Node backends lean on a small, well-known set. This lesson lists them by job with a one-line reason to use each, so you can recognise them in a codebase and pick sensible defaults for your own projects.",
        "npm มี package หลายล้านตัว แต่ backend Node จริงใช้ชุดเล็กๆ ที่รู้จักกันดี บทนี้แบ่งตามหน้าที่พร้อมเหตุผลบรรทัดเดียวที่ควรใช้แต่ละตัว เพื่อให้ดูออกเมื่อเจอในโค้ด และเลือกค่าเริ่มต้นที่เหมาะกับโปรเจกต์ของตัวเองได้",
      )},
      { h: L("Web frameworks", "Web framework") },
      { list: [
        L("**Express:** the classic; minimal, huge ecosystem of middleware.", "**Express:** ตัวคลาสสิก เรียบง่าย มี middleware ให้เลือกมหาศาล"),
        L("**Fastify:** faster than Express, built-in schema validation and logging.", "**Fastify:** เร็วกว่า Express มี validation ด้วย schema และ logging ในตัว"),
        L("**NestJS:** structured, Angular/Spring-style framework with modules, decorators and dependency injection. Popular in larger teams.", "**NestJS:** framework ที่มีโครงสร้างแบบ Angular/Spring มี module, decorator และ dependency injection นิยมในทีมใหญ่"),
        L("**Hono:** tiny and runs everywhere (Node, Bun, Cloudflare Workers).", "**Hono:** เล็กมาก และรันได้ทุกที่ (Node, Bun, Cloudflare Workers)"),
      ]},
      { h: L("Validation and data", "Validation และข้อมูล") },
      { list: [
        L("**Zod:** declare the shape of input once and validate `req.body` against it; gives TypeScript types too.", "**Zod:** ประกาศรูปร่างของ input ครั้งเดียวแล้วใช้ validate `req.body` และได้ type ของ TypeScript ด้วย"),
        L("**Prisma** / **Drizzle:** type-safe ORMs with migrations. **pg**, **mysql2:** raw drivers. **Mongoose:** MongoDB.", "**Prisma** / **Drizzle:** ORM ที่ type-safe พร้อม migration ส่วน **pg**, **mysql2:** driver ตรงๆ และ **Mongoose:** สำหรับ MongoDB"),
        L("**ioredis:** Redis for caching, sessions and rate limits. **BullMQ:** background job queues on Redis.", "**ioredis:** Redis สำหรับ cache, session และ rate limit ส่วน **BullMQ:** คิวงานเบื้องหลังบน Redis"),
      ]},
      { code: `import { z } from "zod";

const CreateUser = z.object({
  email: z.string().email(),
  name: z.string().min(1),
  age: z.number().int().min(0).optional(),
});

app.post("/users", (req, res) => {
  const parsed = CreateUser.safeParse(req.body);
  if (!parsed.success) return res.status(400).json(parsed.error.flatten());
  // parsed.data is now known to be valid
});`, lang: "js" },
      { h: L("Security and HTTP", "Security และ HTTP") },
      { list: [
        L("**helmet:** sets safe HTTP headers in one line.", "**helmet:** ตั้ง HTTP header ที่ปลอดภัยในบรรทัดเดียว"),
        L("**cors:** allow a frontend on another origin to call your API.", "**cors:** อนุญาตให้ frontend จาก origin อื่นเรียก API ได้"),
        L("**express-rate-limit:** limit requests per IP. **bcrypt** / **argon2**, **jsonwebtoken** / **jose:** auth building blocks.", "**express-rate-limit:** จำกัด request ต่อ IP ส่วน **bcrypt** / **argon2**, **jsonwebtoken** / **jose:** ชิ้นส่วนของ auth"),
        L("**Built-in `fetch`** (Node 18+) for calling other APIs; **axios** if you want interceptors and older-Node support.", "**`fetch` ในตัว** (Node 18+) สำหรับเรียก API อื่น และ **axios** ถ้าต้องการ interceptor หรือรองรับ Node รุ่นเก่า"),
      ]},
      { code: `import helmet from "helmet";
import cors from "cors";

app.use(helmet());
app.use(cors({ origin: "https://myapp.com", credentials: true }));

const res = await fetch("https://api.example.com/rates", { signal: AbortSignal.timeout(5000) });
if (!res.ok) throw new Error(\`rates API failed: \${res.status}\`);
const rates = await res.json();`, lang: "js" },
      { h: L("Logging, testing and tooling", "Logging, การทดสอบ และเครื่องมือ") },
      { list: [
        L("**pino:** fast structured (JSON) logging; **winston** is the older alternative.", "**pino:** logging แบบมีโครงสร้าง (JSON) ที่เร็ว ส่วน **winston** เป็นตัวเลือกที่เก่ากว่า"),
        L("**Vitest** or **Jest:** unit tests. **Supertest:** send requests to your Express app in tests. Node also has a built-in `node:test` runner.", "**Vitest** หรือ **Jest:** unit test ส่วน **Supertest:** ส่ง request ไปที่แอป Express ในเทสต์ และ Node มี runner `node:test` ในตัวด้วย"),
        L("**tsx:** run TypeScript files directly. **nodemon** or `node --watch`: restart on changes.", "**tsx:** รันไฟล์ TypeScript ได้ตรงๆ ส่วน **nodemon** หรือ `node --watch`: restart เมื่อไฟล์เปลี่ยน"),
        L("**ESLint** + **Prettier:** lint and format. **dayjs** / **date-fns:** dates. **lodash:** utilities (less needed today).", "**ESLint** + **Prettier:** lint และจัดรูปแบบโค้ด ส่วน **dayjs** / **date-fns:** จัดการวันที่ และ **lodash:** utility (ปัจจุบันจำเป็นน้อยลง)"),
      ]},
      { code: `import request from "supertest";
import { test, expect } from "vitest";
import { app } from "./app.js";

test("GET /users/:id returns 404 for a missing user", async () => {
  const res = await request(app).get("/users/does-not-exist");
  expect(res.status).toBe(404);
});`, lang: "js" },
      { tip: L(
        "Export `app` from one file and call `app.listen` in another (`server.js`). Then tests can import the app without opening a real port.",
        "export `app` จากไฟล์หนึ่ง แล้วเรียก `app.listen` ในอีกไฟล์ (`server.js`) เทสต์จะ import แอปได้โดยไม่ต้องเปิด port จริง",
      )},
      { summary: [
        L("Frameworks: Express (classic), Fastify (fast), NestJS (structured), Hono (portable).", "framework: Express (คลาสสิก), Fastify (เร็ว), NestJS (มีโครงสร้าง), Hono (ย้ายที่รันได้)"),
        L("Validate input with Zod; store data with Prisma/Drizzle, pg or Mongoose; cache with ioredis.", "validate input ด้วย Zod เก็บข้อมูลด้วย Prisma/Drizzle, pg หรือ Mongoose และ cache ด้วย ioredis"),
        L("Always: helmet, cors, rate limiting, and timeouts on `fetch`.", "ใส่เสมอ: helmet, cors, rate limiting และ timeout ของ `fetch`"),
        L("pino for logs; Vitest + Supertest for tests.", "ใช้ pino สำหรับ log และ Vitest + Supertest สำหรับเทสต์"),
      ]},
    ],
  },
];
