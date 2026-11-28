import { L, type Stack } from "./types";

export const nodejs: Stack = {
  id: "nodejs",
  name: "Node.js",
  group: "backend",
  lang: "js",
  tagline: L("JavaScript on the server", "JavaScript ฝั่ง server"),
  blurb: L(
    "One thread, an event loop and non-blocking I/O. If you understand the loop, every async question becomes predictable, including the favourite 'what order does this print?'",
    "thread เดียว + event loop + I/O แบบไม่ block ถ้าเข้าใจ loop นี้ คำถาม async ทุกข้อจะเดาได้หมด รวมถึงคำถามยอดฮิต 'พิมพ์ออกมาลำดับไหน?'",
  ),
  lessons: [
    {
      title: L("Modules: ESM & CommonJS", "Module: ESM และ CommonJS"),
      blocks: [
        { p: L(
          "Node supports two module systems. Modern projects use **ES modules** (`import`/`export`). Older code and many tutorials use **CommonJS** (`require`).",
          "Node มีระบบ module สองแบบ โปรเจกต์ใหม่ใช้ **ES modules** (`import`/`export`) ส่วนโค้ดเก่าและ tutorial จำนวนมากใช้ **CommonJS** (`require`)",
        )},
        { code: `// math.js (ESM). Needs "type": "module" in package.json, or a .mjs extension
export function add(a, b) { return a + b; }
export default function mul(a, b) { return a * b; }

// app.js
import mul, { add } from "./math.js";   // the extension is required in ESM
import fs from "node:fs/promises";       // "node:" prefix for built-ins` },
        { code: `// CommonJS
const { add } = require("./math");
module.exports = { add };
// __dirname exists in CJS. In ESM use import.meta.dirname (Node 20.11+)` },
      ],
    },
    {
      title: L("The event loop", "Event loop"),
      blocks: [
        { p: L(
          "Synchronous code runs to completion first. Then Node drains the **microtask** queues (`process.nextTick` first, then promise callbacks). Only after that does it move to **macrotasks** such as timers and I/O.",
          "โค้ด synchronous จะรันจนจบก่อน จากนั้น Node จะเคลียร์คิว **microtask** (`process.nextTick` ก่อน แล้วตามด้วย callback ของ promise) หลังจากนั้นจึงไปทำ **macrotask** เช่น timer และ I/O",
        )},
        { code: `console.log("1 sync");
setTimeout(() => console.log("5 timeout"), 0);
setImmediate(() => console.log("6 immediate"));
Promise.resolve().then(() => console.log("4 promise"));
process.nextTick(() => console.log("3 nextTick"));
console.log("2 sync");
// 1 sync, 2 sync, 3 nextTick, 4 promise, 5 timeout, 6 immediate
// (timeout vs immediate can swap at the top level of the main module)` },
        { warn: L(
          "CPU-heavy work, such as a huge loop or synchronous crypto, blocks **every** request. Move it to `worker_threads` or a separate service.",
          "งานที่กิน CPU หนัก เช่น loop ขนาดใหญ่หรือ crypto แบบ sync จะ block **ทุก** request ให้ย้ายไป `worker_threads` หรือแยกเป็น service อื่น",
        )},
      ],
    },
    {
      title: L("Async patterns", "รูปแบบการเขียน async"),
      blocks: [
        { code: `// sequential: about 2s in total
const a = await getA();   // 1s
const b = await getB();   // 1s

// parallel: about 1s in total
const [x, y] = await Promise.all([getA(), getB()]);

// keep going even when some fail
const results = await Promise.allSettled(tasks);
results.filter(r => r.status === "rejected");

// first one to settle wins, e.g. a timeout
await Promise.race([fetchData(), sleep(3000).then(() => { throw new Error("timeout"); })]);` },
        { code: `async function load() {
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(\`HTTP \${res.status}\`);
    return await res.json();
  } catch (err) {
    console.error("load failed", err);
    throw err;               // rethrow so the caller knows it failed
  } finally {
    console.log("done");
  }
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));` },
        { tip: L(
          "`array.forEach(async ...)` does **not** wait for anything. Use `for...of` with `await` for sequential work, or `Promise.all(array.map(...))` for parallel work.",
          "`array.forEach(async ...)` **ไม่** รออะไรเลย ถ้าต้องการทำทีละตัวใช้ `for...of` + `await` ถ้าต้องการทำพร้อมกันใช้ `Promise.all(array.map(...))`",
        )},
      ],
    },
    {
      title: L("Core modules", "Core module"),
      blocks: [
        { code: `import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { EventEmitter } from "node:events";

const file = path.join(import.meta.dirname, "data", "users.json");
const users = JSON.parse(await readFile(file, "utf8"));
await writeFile(file, JSON.stringify(users, null, 2));

const port = Number(process.env.PORT ?? 3000);   // env vars are strings
process.argv.slice(2);                           // CLI arguments

const bus = new EventEmitter();
bus.on("signup", (user) => console.log("welcome", user.name));
bus.emit("signup", { name: "Ada" });` },
        { h: L("Streams", "Stream") },
        { p: L(
          "Streams process data piece by piece, so a 5 GB file never has to fit in memory.",
          "stream ประมวลผลข้อมูลทีละส่วน ไฟล์ขนาด 5 GB จึงไม่ต้องโหลดเข้า memory ทั้งก้อน",
        )},
        { code: `import { createReadStream, createWriteStream } from "node:fs";
import { pipeline } from "node:stream/promises";
import { createGzip } from "node:zlib";

await pipeline(createReadStream("big.log"), createGzip(), createWriteStream("big.log.gz"));` },
      ],
    },
    {
      title: L("A REST API with Express", "สร้าง REST API ด้วย Express"),
      blocks: [
        { code: `import express from "express";
const app = express();
app.use(express.json());                     // parse JSON bodies

const users = new Map();

app.get("/users/:id", (req, res) => {
  const user = users.get(req.params.id);
  if (!user) return res.status(404).json({ error: "Not found" });
  res.json(user);
});

app.post("/users", (req, res) => {
  const { name } = req.body;
  if (!name) return res.status(400).json({ error: "name is required" });
  const user = { id: crypto.randomUUID(), name };
  users.set(user.id, user);
  res.status(201).json(user);
});

// middleware: runs before routes, must call next()
function logger(req, res, next) {
  console.log(req.method, req.url);
  next();
}

// error handler: has 4 arguments and is registered last
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: "Internal error" });
});

app.listen(3000);` },
        { h: L("Status codes to know", "status code ที่ต้องรู้") },
        { list: [
          L("`200` OK · `201` Created · `204` No Content", "`200` OK · `201` สร้างแล้ว · `204` ไม่มีเนื้อหา"),
          L("`400` bad input · `401` not logged in · `403` logged in but not allowed · `404` not found · `409` conflict", "`400` ข้อมูลผิด · `401` ยังไม่ login · `403` login แล้วแต่ไม่มีสิทธิ์ · `404` ไม่พบ · `409` ข้อมูลชนกัน"),
          L("`500` server bug · `503` temporarily unavailable", "`500` server ผิดพลาด · `503` ใช้งานไม่ได้ชั่วคราว"),
        ]},
      ],
    },
  ],
  quiz: [
    { type: "mcq", q: L("What order is printed?", "พิมพ์ออกมาลำดับไหน?"), lang: "js", code: `setTimeout(() => console.log("A"), 0);
Promise.resolve().then(() => console.log("B"));
console.log("C");`,
      options: ["A B C", "C B A", "C A B", "B C A"], answer: 1,
      explain: L("Synchronous code first (C), then microtasks (B), then timers (A).", "โค้ด sync ก่อน (C) ตามด้วย microtask (B) แล้วจึง timer (A)") },
    { type: "mcq", q: L("Which runs first: `process.nextTick` or `Promise.then`?", "อะไรรันก่อน: `process.nextTick` หรือ `Promise.then`?"),
      options: ["`process.nextTick`", "`Promise.then`", L("Random", "สุ่ม"), L("Both at the same time", "พร้อมกัน")], answer: 0,
      explain: L("Node drains the nextTick queue before the promise microtask queue.", "Node เคลียร์คิว nextTick ก่อนคิว microtask ของ promise") },
    { type: "mcq", q: L("Two independent 1-second calls. Which runs in about 1 second?", "มีการเรียก 1 วินาทีสองตัวที่ไม่ขึ้นต่อกัน แบบไหนใช้เวลาประมาณ 1 วินาที?"),
      options: ["`await a(); await b();`", "`await Promise.all([a(), b()])`", "`[a, b].forEach(async f => await f())`", L("None of them", "ไม่มีแบบไหนเลย")], answer: 1,
      explain: L("`Promise.all` starts both calls together. `forEach` does not wait for anything at all.", "`Promise.all` เริ่มทั้งสองพร้อมกัน ส่วน `forEach` ไม่รออะไรเลย") },
    { type: "fill", q: L("Parse JSON request bodies in Express.", "ให้ Express อ่าน JSON body ได้"), code: `app.use(express.____());`, answer: ["json"],
      explain: L("`express.json()` fills `req.body` with the parsed JSON.", "`express.json()` แปลง JSON แล้วใส่ไว้ใน `req.body`") },
    { type: "mcq", q: L("How many arguments does an Express error-handling middleware take?", "middleware ที่จัดการ error ของ Express รับกี่ argument?"),
      options: ["2", "3", "4", "5"], answer: 2,
      explain: L("`(err, req, res, next)`. Express recognises it by having 4 parameters.", "`(err, req, res, next)` Express รู้ว่าเป็นตัวจัดการ error จากการมี 4 parameter") },
    { type: "mcq", q: L("What is the type of `process.env.PORT`?", "`process.env.PORT` เป็น type อะไร?"),
      options: ["`number`", "`string | undefined`", "`any`", "`boolean`"], answer: 1,
      explain: L("Environment variables are always strings, or missing. Convert them with `Number()`.", "env var เป็น string เสมอ (หรือไม่มีค่า) ต้องแปลงด้วย `Number()`") },
    { type: "fill", q: L("Import the promise-based file system API.", "import fs แบบ promise"), code: `import { readFile } from "node:____";`, answer: ["fs/promises"],
      explain: L("`node:fs/promises` exposes async functions that return promises.", "`node:fs/promises` มี function async ที่คืน promise") },
    { type: "mcq", q: L("What is the best way to process a 10 GB log file?", "วิธีที่ดีที่สุดในการประมวลผลไฟล์ log ขนาด 10 GB คือ?"),
      options: ["`readFileSync`", L("Streams with `pipeline`", "stream + `pipeline`"), "`JSON.parse`", L("Load it into an array", "โหลดใส่ array")], answer: 1,
      explain: L("Streams use roughly constant memory. Reading the whole file can crash the process.", "stream ใช้ memory คงที่ การอ่านทั้งไฟล์อาจทำให้ process ล่ม") },
    { type: "mcq", q: L("Which status code fits 'logged in but not allowed'?", "status code ไหนตรงกับ 'login แล้วแต่ไม่มีสิทธิ์'?"),
      options: ["401", "403", "404", "409"], answer: 1,
      explain: L("401 means not authenticated. 403 means authenticated but not authorised.", "401 = ยังไม่ยืนยันตัวตน, 403 = ยืนยันตัวตนแล้วแต่ไม่มีสิทธิ์") },
  ],
  cheat: [
    { title: L("Modules", "Module"), rows: [
      ["import x, { y } from './m.js'", L("ESM import (extension required)", "import แบบ ESM (ต้องมีนามสกุลไฟล์)")],
      ["export default fn; export const a = 1", L("ESM export", "export แบบ ESM")],
      ["const x = require('./m'); module.exports = x", L("CommonJS", "CommonJS")],
      ["\"type\": \"module\"", L("package.json: treat .js as ESM", "package.json: ให้ .js เป็น ESM")],
      ["import.meta.dirname", L("ESM equivalent of `__dirname`", "แทน `__dirname` ใน ESM")],
      ["await import('./heavy.js')", L("Dynamic import", "dynamic import")],
    ]},
    { title: L("Event loop order", "ลำดับของ event loop"), rows: [
      ["sync code", L("1. Runs first, to completion", "1. รันก่อนจนจบ")],
      ["process.nextTick(cb)", L("2. nextTick queue", "2. คิว nextTick")],
      ["Promise.then / queueMicrotask", L("3. Promise microtasks", "3. microtask ของ promise")],
      ["setTimeout(cb, 0)", L("4. Timers phase", "4. phase ของ timer")],
      ["I/O callbacks", L("5. Poll phase", "5. phase poll")],
      ["setImmediate(cb)", L("6. Check phase", "6. phase check")],
    ]},
    { title: L("Promises", "Promise"), rows: [
      ["await Promise.all([a(), b()])", L("Parallel; rejects if any one fails", "ทำพร้อมกัน, fail ถ้ามีตัวใดล้ม")],
      ["await Promise.allSettled(ps)", L("Never rejects; check each status", "ไม่ reject, ดู status ทีละตัว")],
      ["await Promise.race(ps)", L("First to settle", "ตัวแรกที่จบ")],
      ["await Promise.any(ps)", L("First to succeed", "ตัวแรกที่สำเร็จ")],
      ["for (const x of xs) await f(x)", L("Sequential", "ทำทีละตัว")],
      ["new Promise((res, rej) => ...)", L("Wrap a callback API", "ห่อ API แบบ callback")],
    ]},
    { title: L("Core APIs", "Core API"), rows: [
      ["await readFile(p, 'utf8')", L("Read a text file", "อ่านไฟล์ข้อความ")],
      ["path.join(a, b), path.extname(p)", L("Build and inspect paths", "จัดการ path")],
      ["process.env.X, process.argv", L("Environment variables, CLI arguments", "env var, argument จาก CLI")],
      ["new EventEmitter(); on / emit", L("Pub/sub", "pub/sub")],
      ["pipeline(src, transform, dest)", L("Stream with backpressure", "stream พร้อม backpressure")],
      ["crypto.randomUUID()", L("Random ID", "สุ่ม ID")],
    ]},
    { title: L("Express", "Express"), rows: [
      ["app.get('/u/:id', (req, res) => ...)", L("Route with a path parameter", "route ที่มี param")],
      ["req.params, req.query, req.body", L("Request inputs", "ข้อมูลที่มากับ request")],
      ["res.status(201).json(obj)", L("Respond with JSON", "ตอบกลับเป็น JSON")],
      ["app.use(mw)  // (req, res, next)", L("Middleware", "middleware")],
      ["app.use((err, req, res, next) => ...)", L("Error handler, registered last", "ตัวจัดการ error (ใส่ท้ายสุด)")],
      ["express.Router()", L("Group routes", "จัดกลุ่ม route")],
    ]},
  ],
};
