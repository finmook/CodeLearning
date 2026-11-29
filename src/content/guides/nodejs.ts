import { L, type Lesson } from "../types";

export const lessons: Lesson[] = [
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

// 1 sync → 2 sync → 3 nextTick → 4 promise → 5 timeout → 6 immediate`, lang: "js" },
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
];
