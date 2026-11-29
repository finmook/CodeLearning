import { L, type Lesson } from "../types";

export const lessons: Lesson[] = [
  {
    title: L("Standalone components & templates", "Standalone component และ template"),
    blocks: [
      { p: L(
        "Angular is a complete front-end framework from Google, popular in large companies and enterprise apps. Unlike React, it includes everything in one package: components, routing, forms, HTTP and dependency injection, all written in TypeScript. Modern Angular (v17+) looks quite different from older tutorials: components are **standalone** (no `NgModule`), and state uses **signals**. This lesson builds one component and explains the template syntax.",
        "Angular คือ front-end framework ครบวงจรจาก Google เป็นที่นิยมในบริษัทใหญ่และ enterprise app ต่างจาก React ตรงที่มีทุกอย่างในแพ็กเกจเดียว ทั้ง component, routing, form, HTTP และ dependency injection เขียนด้วย TypeScript ทั้งหมด Angular สมัยใหม่ (v17+) ดูต่างจาก tutorial เก่าพอสมควร component เป็นแบบ **standalone** (ไม่มี `NgModule`) และ state ใช้ **signal** บทนี้สร้าง component หนึ่งตัวและอธิบาย syntax ของ template",
      )},
      { h: L("Anatomy of a component", "โครงสร้างของ component") },
      { p: L(
        "A component is a TypeScript class with a `@Component` decorator. The decorator says which HTML tag uses it (`selector`) and what it renders (`template`, or `templateUrl` for a separate file). The class holds the data and methods the template uses. Since Angular 19, `standalone: true` is the default, so you can leave it out.",
        "component คือ class ของ TypeScript ที่มี decorator `@Component` decorator บอกว่า tag HTML ไหนใช้มัน (`selector`) และมัน render อะไร (`template` หรือ `templateUrl` ถ้าแยกไฟล์) ส่วน class เก็บข้อมูลและ method ที่ template ใช้ ตั้งแต่ Angular 19 `standalone: true` เป็นค่าเริ่มต้น จึงละไว้ได้",
      )},
      { code: `import { Component, input, output, signal, computed } from "@angular/core";

@Component({
  selector: "app-counter",
  template: \`
    <h2>{{ label() }}: {{ count() }}</h2>
    <p>Double: {{ double() }}</p>
    <button (click)="inc()">+1</button>
  \`,
})
export class CounterComponent {
  label = input<string>("Count");        // data in from the parent
  changed = output<number>();            // events out to the parent
  count = signal(0);                     // local state
  double = computed(() => this.count() * 2);

  inc() {
    this.count.update((c) => c + 1);
    this.changed.emit(this.count());
  }
}` },
      { h: L("Inputs and outputs", "Input และ output") },
      { p: L(
        "Components talk to their parent in two directions. An **input** receives data from the parent (`input<string>(\"Count\")`, with a default value). An **output** sends events up (`changed.emit(value)`). Both are read as signals, which is why the template writes `label()` with parentheses.",
        "component สื่อสารกับ parent สองทิศทาง **input** รับข้อมูลจาก parent (`input<string>(\"Count\")` พร้อมค่าเริ่มต้น) **output** ส่ง event ขึ้นไป (`changed.emit(value)`) ทั้งสองอ่านเป็น signal จึงต้องเขียน `label()` มีวงเล็บใน template",
      )},
      { h: L("Template syntax", "Syntax ของ template") },
      { p: L(
        "Angular templates are HTML with four kinds of binding. The bracket shape tells you the direction data flows: **square brackets** push a value **into** the element, **parentheses** listen for events coming **out** of it, and both together (\"banana in a box\") do two-way binding.",
        "template ของ Angular คือ HTML ที่มี binding 4 แบบ รูปวงเล็บบอกทิศทางของข้อมูล: **วงเล็บเหลี่ยม** ส่งค่า **เข้า** element **วงเล็บกลม** ฟัง event ที่ **ออกมา** จาก element และใช้ทั้งสองพร้อมกัน (\"กล้วยในกล่อง\") คือ two-way binding",
      )},
      { code: `{{ value }}                      interpolation: show a value as text
[disabled]="isBusy()"            property binding: component → DOM
(click)="save()"                 event binding: DOM → component
[(ngModel)]="name"               two-way binding (needs FormsModule)

<app-counter [label]="'Likes'" (changed)="onChange($event)" />
<input #box />  <button (click)="box.focus()">Focus</button>   template reference`, lang: "html" },
      { tip: L(
        "`[label]=\"'Likes'\"` has quotes inside quotes because the value in brackets is a **TypeScript expression**. Without the inner quotes, Angular would look for a property called `Likes`. For a fixed string you can also write `label=\"Likes\"` without brackets.",
        "`[label]=\"'Likes'\"` มีเครื่องหมายคำพูดซ้อนกัน เพราะค่าในวงเล็บเหลี่ยมเป็น **expression ของ TypeScript** ถ้าไม่มีเครื่องหมายคำพูดข้างใน Angular จะหา property ชื่อ `Likes` ถ้าเป็นข้อความคงที่ เขียน `label=\"Likes\"` โดยไม่ใส่วงเล็บก็ได้",
      )},
      { summary: [
        L("A component = class + `@Component({ selector, template })`. Standalone is the default.", "component = class + `@Component({ selector, template })` และ standalone เป็นค่าเริ่มต้น"),
        L("`input()` brings data in; `output()` + `emit` sends events out.", "`input()` รับข้อมูลเข้า ส่วน `output()` + `emit` ส่ง event ออก"),
        L("`{{ }}` text · `[prop]` in · `(event)` out · `[(ngModel)]` both ways.", "`{{ }}` ข้อความ · `[prop]` เข้า · `(event)` ออก · `[(ngModel)]` สองทาง"),
      ]},
    ],
  },
  {
    title: L("Control flow & signals", "Control flow และ signal"),
    blocks: [
      { p: L(
        "This lesson covers how a template shows things conditionally or in lists, and how **signals**, Angular's reactive state, let Angular know exactly what to update when data changes.",
        "บทนี้สอนวิธีที่ template แสดงผลแบบมีเงื่อนไขหรือเป็นรายการ และวิธีที่ **signal** ซึ่งเป็น state แบบ reactive ของ Angular ทำให้ Angular รู้ว่าต้องอัปเดตตรงไหนเมื่อข้อมูลเปลี่ยน",
      )},
      { h: L("Signals", "Signal") },
      { p: L(
        "A **signal** is a value wrapped in a function. You read it by calling it (`count()`) and change it with `set` or `update`. When a signal changes, Angular knows which templates and computations read it, and updates only those.",
        "**signal** คือค่าที่ถูกห่อไว้ใน function อ่านค่าด้วยการเรียกมัน (`count()`) และเปลี่ยนค่าด้วย `set` หรือ `update` เมื่อ signal เปลี่ยน Angular รู้ว่า template และการคำนวณไหนอ่านมันอยู่ และอัปเดตเฉพาะส่วนนั้น",
      )},
      { code: `count = signal(0);
count();                         // read: 0
count.set(5);                    // replace
count.update((c) => c + 1);      // based on the old value

double = computed(() => this.count() * 2);   // derived, cached
constructor() {
  effect(() => console.log("count is", this.count()));   // side effect on change
}` },
      { list: [
        L("`computed` is **derived** state. It's cached and only recalculates when a signal it read has changed. Use it instead of storing duplicate values.", "`computed` คือ state ที่ **คำนวณจากค่าอื่น** ถูก cache ไว้และคำนวณใหม่เฉพาะเมื่อ signal ที่อ่านเปลี่ยน ให้ใช้แทนการเก็บค่าซ้ำ"),
        L("`effect` runs code when the signals it reads change: logging, saving to localStorage, syncing with a non-Angular library. Don't use it to set other signals; use `computed` for that.", "`effect` รันโค้ดเมื่อ signal ที่อ่านเปลี่ยน เช่น log, บันทึกลง localStorage, sync กับ library ที่ไม่ใช่ Angular อย่าใช้มันตั้งค่า signal อื่น ให้ใช้ `computed` แทน"),
      ]},
      { h: L("@if and @switch", "@if และ @switch") },
      { p: L(
        "Angular 17 introduced built-in control flow blocks that read like normal code. `@if` with `as` gives you a local name for the value, which avoids calling the signal repeatedly.",
        "Angular 17 เพิ่ม control flow block ในตัวที่อ่านเหมือนโค้ดปกติ `@if` ที่มี `as` ให้ชื่อ local แก่ค่านั้น ทำให้ไม่ต้องเรียก signal ซ้ำๆ",
      )},
      { code: `@if (user(); as u) {
  <p>Hello {{ u.name }}</p>
} @else {
  <a routerLink="/login">Sign in</a>
}

@switch (status()) {
  @case ("loading") { <app-spinner /> }
  @case ("error")   { <p>Something went wrong</p> }
  @default          { <app-content /> }
}`, lang: "html" },
      { h: L("@for and track", "@for และ track") },
      { p: L(
        "`@for` repeats a block for each item. The `track` expression is **required**: it tells Angular how to identify each item, so when the list changes it can move, add or remove only the DOM nodes that changed, instead of rebuilding them all. Track by a stable id. `@empty` renders when the list is empty, and `$index` is available inside.",
        "`@for` ทำซ้ำ block สำหรับทุกรายการ expression `track` เป็น **ข้อบังคับ** มันบอก Angular ว่าจะระบุแต่ละรายการอย่างไร เมื่อ list เปลี่ยนจะได้ย้าย เพิ่ม หรือลบเฉพาะ DOM node ที่เปลี่ยน แทนการสร้างใหม่ทั้งหมด ให้ track ด้วย id ที่คงที่ `@empty` แสดงเมื่อ list ว่าง และใช้ `$index` ข้างในได้",
      )},
      { code: `@for (item of items(); track item.id) {
  <li>{{ $index + 1 }}. {{ item.title }}</li>
} @empty {
  <li>No items yet</li>
}`, lang: "html" },
      { h: L("@defer: lazy-load part of a page", "@defer: โหลดบางส่วนของหน้าทีหลัง") },
      { p: L(
        "`@defer` splits its contents into a separate JavaScript chunk that is only downloaded when a trigger fires, for example when the block scrolls into view. Use it for heavy widgets below the fold, like charts or comment sections.",
        "`@defer` แยกเนื้อหาข้างในเป็น JavaScript chunk ต่างหาก ซึ่งจะดาวน์โหลดเมื่อ trigger ทำงานเท่านั้น เช่น เมื่อ block เลื่อนเข้ามาในจอ ใช้กับ widget หนักๆ ที่อยู่ด้านล่าง เช่น กราฟหรือส่วนคอมเมนต์",
      )},
      { code: `@defer (on viewport) {
  <app-heavy-chart />
} @placeholder {
  <p>Chart loads when you scroll here…</p>
}`, lang: "html" },
      { tip: L(
        "Older code uses `*ngIf` and `*ngFor` (structural directives). They still work and you'll see them in interviews, but new code should use `@if` and `@for`. They need no imports and run faster.",
        "โค้ดเก่าใช้ `*ngIf` และ `*ngFor` (structural directive) ยังใช้ได้และจะเจอในการสัมภาษณ์ แต่โค้ดใหม่ควรใช้ `@if` และ `@for` เพราะไม่ต้อง import และเร็วกว่า",
      )},
      { summary: [
        L("Read a signal with `s()`; change it with `set`/`update`.", "อ่าน signal ด้วย `s()` และเปลี่ยนค่าด้วย `set`/`update`"),
        L("`computed` for derived values; `effect` only for side effects.", "`computed` สำหรับค่าที่คำนวณจากค่าอื่น และ `effect` สำหรับ side effect เท่านั้น"),
        L("`@for` needs `track` with a stable id; `@empty` handles empty lists.", "`@for` ต้องมี `track` ด้วย id ที่คงที่ และ `@empty` จัดการ list ว่าง"),
        L("`@defer` lazy-loads heavy parts of a page.", "`@defer` โหลดส่วนที่หนักของหน้าทีหลัง"),
      ]},
    ],
  },
  {
    title: L("Services, DI & HTTP", "Service, DI และ HTTP"),
    blocks: [
      { p: L(
        "Components should focus on display. Logic that is shared, or that talks to a server, belongs in a **service**: a plain class that Angular creates and hands to whoever needs it. That hand-off is **dependency injection** (DI), and it is built into Angular's core. This lesson shows how to write a service, inject it, call an API with `HttpClient`, and add behaviour to every request with an interceptor.",
        "component ควรเน้นที่การแสดงผล logic ที่ใช้ร่วมกันหรือที่คุยกับ server ควรอยู่ใน **service** ซึ่งเป็น class ธรรมดาที่ Angular สร้างให้และส่งให้ใครก็ตามที่ต้องการ การส่งต่อนั้นคือ **dependency injection** (DI) ซึ่งเป็นส่วนหลักของ Angular บทนี้แสดงวิธีเขียน service, inject มัน, เรียก API ด้วย `HttpClient` และเพิ่มพฤติกรรมให้ทุก request ด้วย interceptor",
      )},
      { h: L("Writing a service", "การเขียน service") },
      { p: L(
        "`@Injectable({ providedIn: \"root\" })` registers the service once for the whole app, so every component gets the **same** instance, and Angular can drop it from the bundle if nothing uses it. Use `inject()` to get dependencies; it is the modern alternative to constructor parameters.",
        "`@Injectable({ providedIn: \"root\" })` ลงทะเบียน service ครั้งเดียวสำหรับทั้ง app ทุก component จึงได้ instance **ตัวเดียวกัน** และ Angular ตัดมันออกจาก bundle ได้ถ้าไม่มีใครใช้ ใช้ `inject()` เพื่อรับ dependency ซึ่งเป็นทางเลือกสมัยใหม่แทน parameter ของ constructor",
      )},
      { code: `import { Injectable, inject } from "@angular/core";
import { HttpClient } from "@angular/common/http";

@Injectable({ providedIn: "root" })
export class TodoService {
  private http = inject(HttpClient);

  list() { return this.http.get<Todo[]>("/api/todos"); }          // Observable<Todo[]>
  add(title: string) { return this.http.post<Todo>("/api/todos", { title }); }
}` },
      { h: L("HttpClient returns Observables", "HttpClient คืน Observable") },
      { p: L(
        "`HttpClient` methods return an **Observable**, not a Promise. Two consequences: the request is **not sent until something subscribes**, and you get RxJS operators for retrying, cancelling and combining calls (next lesson). To use the result as a signal in a component, convert it with `toSignal`, which also unsubscribes for you.",
        "method ของ `HttpClient` คืน **Observable** ไม่ใช่ Promise ผลที่ตามมาสองอย่าง: request **ยังไม่ถูกส่งจนกว่าจะมีคน subscribe** และเราใช้ operator ของ RxJS เพื่อ retry, ยกเลิก และรวมการเรียกได้ (บทถัดไป) ถ้าจะใช้ผลลัพธ์เป็น signal ใน component ให้แปลงด้วย `toSignal` ซึ่ง unsubscribe ให้ด้วย",
      )},
      { code: `import { toSignal } from "@angular/core/rxjs-interop";

export class TodoPage {
  private todos = inject(TodoService);
  items = toSignal(this.todos.list(), { initialValue: [] });   // Signal<Todo[]>
}` },
      { h: L("App-wide configuration", "การตั้งค่าทั้ง app") },
      { p: L(
        "Standalone apps configure providers in `app.config.ts`. `provideHttpClient` makes `HttpClient` available. `withInterceptors` adds functions that see every request and response, the right place for attaching an auth token, global error handling or logging.",
        "app แบบ standalone ตั้งค่า provider ใน `app.config.ts` `provideHttpClient` ทำให้ใช้ `HttpClient` ได้ ส่วน `withInterceptors` เพิ่ม function ที่เห็นทุก request และ response เหมาะกับการแนบ auth token จัดการ error รวม หรือ log",
      )},
      { code: `// app.config.ts
export const appConfig = {
  providers: [
    provideRouter(routes),
    provideHttpClient(withInterceptors([authInterceptor])),
  ],
};

// auth.interceptor.ts
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token = inject(AuthService).token();
  return next(token ? req.clone({ setHeaders: { Authorization: \`Bearer \${token}\` } }) : req);
};` },
      { tip: L(
        "Requests are immutable, so an interceptor must `clone` the request to change it. To give each component instance its own copy of a service (such as form state for an editor), list the service in that component's `providers` array instead of using `providedIn: \"root\"`.",
        "request แก้ไขไม่ได้ interceptor จึงต้อง `clone` request ถ้าจะเปลี่ยนมัน ถ้าต้องการให้แต่ละ instance ของ component มี service ของตัวเอง (เช่น state ของ form ในหน้าแก้ไข) ให้ใส่ service นั้นใน `providers` ของ component แทนการใช้ `providedIn: \"root\"`",
      )},
      { summary: [
        L("Services hold shared logic; `providedIn: \"root\"` = one app-wide instance.", "service เก็บ logic ที่ใช้ร่วมกัน และ `providedIn: \"root\"` = instance เดียวทั้ง app"),
        L("Use `inject()` to get dependencies.", "ใช้ `inject()` เพื่อรับ dependency"),
        L("HttpClient returns lazy Observables; `toSignal` turns them into signals.", "HttpClient คืน Observable ที่ยังไม่ทำงานจนกว่าจะ subscribe และ `toSignal` แปลงเป็น signal"),
        L("Interceptors add tokens and error handling to every request; clone to modify.", "interceptor เพิ่ม token และการจัดการ error ให้ทุก request และต้อง clone ก่อนแก้"),
      ]},
    ],
  },
  {
    title: L("RxJS essentials", "RxJS ที่ต้องรู้"),
    blocks: [
      { p: L(
        "RxJS is the library Angular uses for streams of values over time: keystrokes, HTTP responses, router events. An **Observable** is like an array that arrives slowly, and **operators** are like array methods (`map`, `filter`) that work on it. Signals now cover most local state, but HTTP and user-input streams still use RxJS, and interviewers almost always ask about `switchMap`.",
        "RxJS คือ library ที่ Angular ใช้กับ stream ของค่าที่มาตามเวลา เช่น การกดแป้นพิมพ์, HTTP response, event ของ router **Observable** เหมือน array ที่ค่อยๆ มาถึง และ **operator** เหมือน method ของ array (`map`, `filter`) ที่ใช้กับมัน ปัจจุบัน signal ครอบคลุม state ภายในส่วนใหญ่แล้ว แต่ stream ของ HTTP และ input จากผู้ใช้ยังใช้ RxJS และผู้สัมภาษณ์แทบจะถามเรื่อง `switchMap` ทุกครั้ง",
      )},
      { h: L("A search-as-you-type pipeline", "Pipeline สำหรับค้นหาขณะพิมพ์") },
      { p: L(
        "This is the classic RxJS example, and each operator solves a real problem. Without them, typing \"angular\" would fire seven requests, and the responses could come back out of order and show the wrong results.",
        "นี่คือตัวอย่าง RxJS คลาสสิก และแต่ละ operator แก้ปัญหาจริงหนึ่งข้อ ถ้าไม่มี operator เหล่านี้ การพิมพ์คำว่า \"angular\" จะยิง request 7 ครั้ง และ response อาจกลับมาผิดลำดับจนแสดงผลลัพธ์ผิด",
      )},
      { code: `search = new FormControl("");

results$ = this.search.valueChanges.pipe(
  debounceTime(300),                          // 1. wait until typing pauses for 300 ms
  distinctUntilChanged(),                     // 2. skip if the text didn't actually change
  filter((q) => (q ?? "").length > 1),        // 3. ignore one-letter queries
  switchMap((q) => this.api.search(q!)),      // 4. cancel the previous request, start a new one
  catchError(() => of([])),                   // 5. on error, show nothing instead of breaking
);` },
      { h: L("The four flattening operators", "operator สำหรับ flatten ทั้งสี่ตัว") },
      { p: L(
        "When each value triggers another async call (an 'inner' Observable), you must decide what happens if a new value arrives while the previous call is still running. That decision is the only difference between these four operators, and choosing wrong causes real bugs.",
        "เมื่อแต่ละค่าทำให้เกิดการเรียก async อีกครั้ง (Observable 'ด้านใน') เราต้องตัดสินใจว่าจะทำอย่างไรถ้ามีค่าใหม่มาขณะที่การเรียกก่อนหน้ายังไม่เสร็จ การตัดสินใจนี้คือความต่างเดียวของ operator ทั้งสี่ตัว และการเลือกผิดทำให้เกิดบั๊กจริง",
      )},
      { list: [
        L("**switchMap:** cancel the old call, keep only the newest. Use it for search, autocomplete and route-parameter loads.", "**switchMap:** ยกเลิกตัวเก่า เก็บแค่ตัวล่าสุด ใช้กับการค้นหา, autocomplete และการโหลดตาม parameter ของ route"),
        L("**mergeMap:** run all calls at the same time. Use it for independent work like uploading several files.", "**mergeMap:** รันทุกตัวพร้อมกัน ใช้กับงานที่ไม่ขึ้นต่อกัน เช่นอัปโหลดหลายไฟล์"),
        L("**concatMap:** queue them and run one after another, in order. Use it when order matters, such as saving edits.", "**concatMap:** เข้าคิวและรันทีละตัวตามลำดับ ใช้เมื่อลำดับสำคัญ เช่นบันทึกการแก้ไข"),
        L("**exhaustMap:** ignore new values while one is running. Use it for a login button someone clicks five times.", "**exhaustMap:** ไม่สนค่าใหม่ระหว่างที่ตัวหนึ่งกำลังทำงาน ใช้กับปุ่ม login ที่มีคนกดห้าครั้ง"),
      ]},
      { h: L("Subscribing without leaks", "การ subscribe โดยไม่รั่ว") },
      { p: L(
        "An Observable does nothing until subscribed, and a subscription keeps running until it completes or you unsubscribe. A component that subscribes manually and is then destroyed leaves the subscription running: a **memory leak**, and sometimes duplicate work. There are three safe options.",
        "Observable ไม่ทำอะไรจนกว่าจะถูก subscribe และ subscription ทำงานไปเรื่อยๆ จนกว่าจะจบหรือเรา unsubscribe ถ้า component subscribe เองแล้วถูกทำลาย subscription จะยังทำงานอยู่ นี่คือ **memory รั่ว** และบางทีก็ทำงานซ้ำ มีวิธีที่ปลอดภัย 3 วิธี",
      )},
      { code: `<!-- 1. async pipe: subscribes and unsubscribes automatically -->
@for (r of results$ | async; track r.id) { <li>{{ r.name }}</li> }

// 2. toSignal: same, but gives you a signal
results = toSignal(this.results$, { initialValue: [] });

// 3. takeUntilDestroyed: when you really must .subscribe()
this.route.params.pipe(takeUntilDestroyed()).subscribe((p) => this.load(p["id"]));`, lang: "ts" },
      { warn: L(
        "A bare `.subscribe()` in a component with no cleanup is the most common Angular code-review comment. HTTP calls complete by themselves, but valueChanges, router events and intervals do not.",
        "`.subscribe()` เปล่าๆ ใน component ที่ไม่มีการ cleanup คือคอมเมนต์ใน code review ที่พบบ่อยที่สุดของ Angular การเรียก HTTP จบเองได้ แต่ valueChanges, event ของ router และ interval ไม่จบเอง",
      )},
      { summary: [
        L("Observable = values over time; operators transform them in `pipe()`.", "Observable = ค่าที่มาตามเวลา และ operator แปลงค่าใน `pipe()`"),
        L("Search = debounceTime + distinctUntilChanged + switchMap + catchError.", "การค้นหา = debounceTime + distinctUntilChanged + switchMap + catchError"),
        L("switch = latest only · merge = all at once · concat = in order · exhaust = ignore while busy.", "switch = ตัวล่าสุดเท่านั้น · merge = พร้อมกันทั้งหมด · concat = ตามลำดับ · exhaust = ไม่สนตัวใหม่ระหว่างที่ทำงาน"),
        L("Use the async pipe, `toSignal` or `takeUntilDestroyed` to avoid leaks.", "ใช้ async pipe, `toSignal` หรือ `takeUntilDestroyed` เพื่อเลี่ยง memory รั่ว"),
      ]},
    ],
  },
  {
    title: L("Routing, forms & change detection", "Routing, form และ change detection"),
    blocks: [
      { p: L(
        "The last lesson covers the parts that make a multi-page app: the router (including lazy loading and guards), reactive forms with validation, and how Angular decides when to re-render, which is the basis for performance questions.",
        "บทสุดท้ายสอนส่วนที่ทำให้เป็น app หลายหน้า: router (รวมถึง lazy loading และ guard), reactive form พร้อม validation และวิธีที่ Angular ตัดสินใจว่าจะ render ใหม่เมื่อไร ซึ่งเป็นพื้นฐานของคำถามเรื่อง performance",
      )},
      { h: L("Routes", "Route") },
      { p: L(
        "Routes are an array of objects matching a path to a component. Use `loadComponent` (or `loadChildren` for a group of routes) to **lazy-load**: that page's code is downloaded only when someone visits it, which keeps the initial bundle small. `**` is the catch-all for unknown URLs, and must come last.",
        "route คือ array ของ object ที่จับคู่ path กับ component ใช้ `loadComponent` (หรือ `loadChildren` สำหรับกลุ่มของ route) เพื่อ **lazy-load**: โค้ดของหน้านั้นจะถูกดาวน์โหลดเมื่อมีคนเข้าชมเท่านั้น bundle เริ่มต้นจึงเล็ก ส่วน `**` จับทุก URL ที่ไม่รู้จัก และต้องอยู่ท้ายสุด",
      )},
      { code: `export const routes: Routes = [
  { path: "", component: HomePage },
  { path: "todos/:id", loadComponent: () => import("./todo.page").then((m) => m.TodoPage) },
  { path: "admin", canActivate: [authGuard], loadChildren: () => import("./admin/routes") },
  { path: "**", component: NotFoundPage },
];` },
      { h: L("Guards and route parameters", "Guard และ parameter ของ route") },
      { p: L(
        "A **guard** is a function that decides whether navigation may continue. Return `true` to allow it, or a `UrlTree` to redirect. With `withComponentInputBinding()` enabled in the router, a route parameter like `:id` arrives directly as a component input, with no need to read `ActivatedRoute`.",
        "**guard** คือ function ที่ตัดสินว่าการนำทางจะไปต่อได้หรือไม่ คืน `true` เพื่ออนุญาต หรือคืน `UrlTree` เพื่อ redirect เมื่อเปิด `withComponentInputBinding()` ใน router parameter ของ route อย่าง `:id` จะเข้ามาเป็น input ของ component โดยตรง ไม่ต้องอ่าน `ActivatedRoute`",
      )},
      { code: `export const authGuard: CanActivateFn = () =>
  inject(AuthService).isLoggedIn() || inject(Router).createUrlTree(["/login"]);

// in TodoPage, receives the :id from the URL
id = input.required<string>();` },
      { h: L("Reactive forms", "Reactive form") },
      { p: L(
        "**Reactive forms** define the form's structure and validation in TypeScript. They are typed, easy to test and easy to build dynamically. The template only connects inputs to controls with `formControlName`. `nonNullable: true` means resetting returns to the initial value instead of `null`. **Template-driven forms** (`ngModel`) are quicker for a two-field form, but harder to scale.",
        "**reactive form** กำหนดโครงสร้างและ validation ของ form ใน TypeScript มี type ทดสอบง่าย และสร้างแบบ dynamic ได้ง่าย ส่วน template แค่เชื่อม input กับ control ด้วย `formControlName` `nonNullable: true` ทำให้การ reset กลับเป็นค่าเริ่มต้นแทน `null` ส่วน **template-driven form** (`ngModel`) เร็วกว่าสำหรับ form สองช่อง แต่ขยายยากกว่า",
      )},
      { code: `form = new FormGroup({
  email: new FormControl("", { nonNullable: true, validators: [Validators.required, Validators.email] }),
  password: new FormControl("", { nonNullable: true, validators: [Validators.minLength(8)] }),
});

submit() {
  if (this.form.valid) this.auth.login(this.form.getRawValue());
}` },
      { code: `<form [formGroup]="form" (ngSubmit)="submit()">
  <input formControlName="email" />
  @if (form.controls.email.invalid && form.controls.email.touched) {
    <small>Please enter a valid email</small>
  }
  <button [disabled]="form.invalid">Log in</button>
</form>`, lang: "html" },
      { tip: L(
        "Show errors only after `touched` (the user has left the field). Showing 'invalid email' while they're still typing the first letter is irritating.",
        "แสดง error หลังจาก `touched` เท่านั้น (ผู้ใช้ออกจากช่องนั้นแล้ว) การแสดง 'อีเมลไม่ถูกต้อง' ตั้งแต่ผู้ใช้เพิ่งพิมพ์ตัวแรกนั้นน่ารำคาญ",
      )},
      { h: L("Change detection", "Change detection") },
      { p: L(
        "**Change detection** is how Angular decides when to update the screen. Traditionally, a library called **zone.js** noticed every async event (clicks, timers, HTTP) and Angular re-checked **every** component after each one. That's simple, but wasteful in big apps.",
        "**change detection** คือวิธีที่ Angular ตัดสินว่าจะอัปเดตหน้าจอเมื่อไร เดิมที library ชื่อ **zone.js** คอยจับทุก event แบบ async (คลิก, timer, HTTP) แล้ว Angular ตรวจ **ทุก** component ใหม่หลังแต่ละครั้ง วิธีนี้ง่ายแต่สิ้นเปลืองใน app ใหญ่",
      )},
      { list: [
        L("`ChangeDetectionStrategy.OnPush` tells Angular to check a component only when an input changes (by reference), an event fires inside it, or a signal it reads updates.", "`ChangeDetectionStrategy.OnPush` บอก Angular ให้ตรวจ component เฉพาะเมื่อ input เปลี่ยน (เทียบด้วย reference), มี event ข้างใน หรือ signal ที่อ่านอยู่อัปเดต"),
        L("Signals tell Angular exactly what changed, so newer apps can run **zoneless** (without zone.js), which is faster and easier to reason about.", "signal บอก Angular ได้แม่นยำว่าอะไรเปลี่ยน app รุ่นใหม่จึงทำงานแบบ **zoneless** (ไม่ใช้ zone.js) ได้ ซึ่งเร็วกว่าและเข้าใจง่ายกว่า"),
        L("Lifecycle hooks still exist: `ngOnInit` (inputs are ready), `ngOnChanges`, `ngAfterViewInit` (child views exist), `ngOnDestroy` (clean up). With signals and `takeUntilDestroyed`, you need them less often.", "lifecycle hook ยังมีอยู่: `ngOnInit` (input พร้อมแล้ว), `ngOnChanges`, `ngAfterViewInit` (view ลูกถูกสร้างแล้ว), `ngOnDestroy` (cleanup) เมื่อใช้ signal และ `takeUntilDestroyed` ก็แทบไม่ต้องใช้แล้ว"),
      ]},
      { warn: L(
        "With OnPush, mutating an input in place (`this.items.push(x)`) doesn't trigger an update, because the reference is unchanged. Create a new array (`[...items, x]`) or use a signal.",
        "เมื่อใช้ OnPush การแก้ input ในที่เดิม (`this.items.push(x)`) จะไม่ทำให้อัปเดต เพราะ reference ไม่เปลี่ยน ให้สร้าง array ใหม่ (`[...items, x]`) หรือใช้ signal",
      )},
      { summary: [
        L("Lazy-load with `loadComponent`/`loadChildren`; guards return true or a UrlTree.", "lazy-load ด้วย `loadComponent`/`loadChildren` และ guard คืน true หรือ UrlTree"),
        L("Reactive forms: FormGroup + validators in TS, `formControlName` in HTML; show errors after touched.", "reactive form: FormGroup + validator ใน TS และ `formControlName` ใน HTML แสดง error หลัง touched"),
        L("OnPush + signals = fewer checks; zoneless is the direction.", "OnPush + signal = ตรวจน้อยลง และ zoneless คือทิศทางต่อไป"),
        L("With OnPush, replace arrays/objects instead of mutating them.", "เมื่อใช้ OnPush ให้สร้าง array/object ใหม่แทนการแก้ในที่เดิม"),
      ]},
    ],
  },
];
