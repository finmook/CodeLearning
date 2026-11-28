import { L, type Stack } from "./types";

export const angular: Stack = {
  id: "angular",
  name: "Angular",
  group: "frontend",
  lang: "ts",
  tagline: L("Components, signals & dependency injection", "Component, signal และ dependency injection"),
  blurb: L(
    "Modern Angular (v17+): standalone components, signals for state, the built-in `@if` / `@for` control flow, `inject()` for DI, RxJS for streams, and a router with lazy loading.",
    "Angular ยุคใหม่ (v17+): standalone component, signal สำหรับ state, control flow ในตัว `@if` / `@for`, `inject()` สำหรับ DI, RxJS สำหรับ stream และ router ที่ทำ lazy loading ได้",
  ),
  lessons: [
    {
      title: L("Standalone components & templates", "Standalone component และ template"),
      blocks: [
        { code: `import { Component, input, output, signal, computed } from "@angular/core";

@Component({
  selector: "app-counter",
  standalone: true,                    // the default since v19
  template: \`
    <h2>{{ label() }}: {{ count() }}</h2>
    <p>Double: {{ double() }}</p>
    <button (click)="inc()">+1</button>
  \`,
})
export class CounterComponent {
  label = input<string>("Count");      // signal input
  changed = output<number>();          // event to the parent
  count = signal(0);
  double = computed(() => this.count() * 2);

  inc() {
    this.count.update((c) => c + 1);
    this.changed.emit(this.count());
  }
}` },
        { h: L("Template syntax", "Syntax ของ template") },
        { code: `{{ value }}                         interpolation
[disabled]="isBusy()"               property binding (component → DOM)
(click)="save()"                    event binding (DOM → component)
[(ngModel)]="name"                  two-way binding (FormsModule)
<app-counter [label]="'Likes'" (changed)="onChange($event)" />
#box  →  (click)="box.focus()"      template reference variable`, lang: "html" },
      ],
    },
    {
      title: L("Control flow & signals", "Control flow และ signal"),
      blocks: [
        { code: `@if (user(); as u) {
  <p>Hello {{ u.name }}</p>
} @else {
  <a routerLink="/login">Sign in</a>
}

@for (item of items(); track item.id) {
  <li>{{ $index + 1 }}. {{ item.title }}</li>
} @empty {
  <li>No items</li>
}

@switch (status()) {
  @case ("loading") { <spinner /> }
  @default { <content /> }
}

@defer (on viewport) { <heavy-chart /> } @placeholder { <p>…</p> }`, lang: "html" },
        { list: [
          L("`signal(v)` is writable state: read it with `s()`, change it with `s.set(x)` or `s.update(fn)`.", "`signal(v)` คือ state ที่เขียนได้: อ่านด้วย `s()` เปลี่ยนด้วย `s.set(x)` หรือ `s.update(fn)`"),
          L("`computed(() => …)` is derived and cached, and recalculates only when its dependencies change. `effect(() => …)` runs side effects when the signals it reads change.", "`computed(() => …)` คือค่าที่คำนวณจาก signal อื่นและถูก cache ไว้ คำนวณใหม่เมื่อ dependency เปลี่ยนเท่านั้น ส่วน `effect(() => …)` รัน side effect เมื่อ signal ที่อ่านเปลี่ยน"),
          L("`track` in `@for` is **required**. Track by a stable id so Angular reuses DOM nodes.", "`track` ใน `@for` เป็น **ข้อบังคับ** ให้ track ด้วย id ที่คงที่เพื่อให้ Angular ใช้ DOM node เดิมซ้ำได้"),
          L("The old `*ngIf` and `*ngFor` structural directives still work, but the new control flow is preferred.", "`*ngIf` และ `*ngFor` แบบเดิมยังใช้ได้ แต่แนะนำให้ใช้ control flow แบบใหม่"),
        ]},
      ],
    },
    {
      title: L("Services, DI & HTTP", "Service, DI และ HTTP"),
      blocks: [
        { code: `import { Injectable, inject } from "@angular/core";
import { HttpClient } from "@angular/common/http";

@Injectable({ providedIn: "root" })     // app-wide singleton
export class TodoService {
  private http = inject(HttpClient);
  list() { return this.http.get<Todo[]>("/api/todos"); }   // Observable<Todo[]>
  add(title: string) { return this.http.post<Todo>("/api/todos", { title }); }
}

// in a component
export class TodoPage {
  private todos = inject(TodoService);
  items = toSignal(this.todos.list(), { initialValue: [] });  // Observable → signal
}

// app.config.ts
export const appConfig = {
  providers: [provideRouter(routes), provideHttpClient(withInterceptors([authInterceptor]))],
};` },
        { list: [
          L("`providedIn: 'root'` creates one shared instance that is tree-shakable. Providing in a component's `providers` gives each component instance its own copy.", "`providedIn: 'root'` สร้าง instance เดียวที่ใช้ร่วมกันและถูกตัดทิ้งได้ถ้าไม่ใช้ การใส่ใน `providers` ของ component ทำให้แต่ละ component มี instance ของตัวเอง"),
          L("**Interceptors** add auth headers, handle errors and log requests for every HttpClient call.", "**Interceptor** เพิ่ม auth header จัดการ error และ log ให้ทุกการเรียก HttpClient"),
        ]},
      ],
    },
    {
      title: L("RxJS essentials", "RxJS ที่ต้องรู้"),
      blocks: [
        { code: `search = new FormControl("");

results$ = this.search.valueChanges.pipe(
  debounceTime(300),                 // wait for the user to pause typing
  distinctUntilChanged(),
  filter((q) => (q ?? "").length > 1),
  switchMap((q) => this.api.search(q!)),   // cancels the previous request
  catchError(() => of([])),
);` },
        { code: `switchMap   cancel the previous inner call → search-as-you-type
mergeMap    run all concurrently           → fire-and-forget saves
concatMap   one after another, in order    → ordered writes
exhaustMap  ignore new ones while busy     → login button spam

{{ results$ | async }}  subscribes AND unsubscribes automatically
takeUntilDestroyed()     unsubscribe when the component is destroyed`, lang: "text" },
        { warn: L(
          "Manual `.subscribe()` without unsubscribing leaks memory and keeps running after the component is gone. Prefer the `async` pipe, `toSignal`, or `takeUntilDestroyed()`.",
          "การ `.subscribe()` เองโดยไม่ unsubscribe ทำให้ memory รั่วและยังทำงานต่อหลัง component ถูกทำลาย ให้ใช้ `async` pipe, `toSignal` หรือ `takeUntilDestroyed()` แทน",
        )},
      ],
    },
    {
      title: L("Routing, forms & change detection", "Routing, form และ change detection"),
      blocks: [
        { code: `export const routes: Routes = [
  { path: "", component: HomePage },
  { path: "todos/:id", loadComponent: () => import("./todo.page").then((m) => m.TodoPage) }, // lazy
  { path: "admin", canActivate: [authGuard], loadChildren: () => import("./admin/routes") },
  { path: "**", component: NotFoundPage },
];

export const authGuard: CanActivateFn = () =>
  inject(AuthService).isLoggedIn() || inject(Router).createUrlTree(["/login"]);

// read a route param (withComponentInputBinding lets it arrive as an input)
id = input.required<string>();` },
        { code: `form = new FormGroup({
  email: new FormControl("", { nonNullable: true, validators: [Validators.required, Validators.email] }),
  password: new FormControl("", { nonNullable: true, validators: [Validators.minLength(8)] }),
});
submit() { if (this.form.valid) this.auth.login(this.form.getRawValue()); }

<form [formGroup]="form" (ngSubmit)="submit()">
  <input formControlName="email" />
  @if (form.controls.email.invalid && form.controls.email.touched) { <small>Invalid email</small> }
</form>` },
        { list: [
          L("**Reactive forms** (`FormGroup`, `FormControl`) are typed and testable. **Template-driven forms** (`ngModel`) are quicker for simple cases.", "**Reactive form** (`FormGroup`, `FormControl`) มี type และทดสอบง่าย ส่วน **template-driven form** (`ngModel`) เร็วกว่าสำหรับกรณีง่ายๆ"),
          L("`ChangeDetectionStrategy.OnPush` checks a component only when its inputs change, an event fires or a signal it reads updates. Combined with signals, this gives fast, predictable rendering, and newer apps can go **zoneless**.", "`ChangeDetectionStrategy.OnPush` ตรวจ component เฉพาะเมื่อ input เปลี่ยน มี event หรือ signal ที่อ่านอยู่อัปเดต เมื่อใช้คู่กับ signal จะ render เร็วและคาดเดาได้ และแอปรุ่นใหม่ทำงานแบบ **zoneless** ได้"),
          L("Lifecycle hooks: `ngOnInit` (after the first inputs are set), `ngOnChanges`, `ngAfterViewInit`, `ngOnDestroy`. With signals, many of these become unnecessary.", "lifecycle hook: `ngOnInit` (หลังได้ input ครั้งแรก), `ngOnChanges`, `ngAfterViewInit`, `ngOnDestroy` เมื่อใช้ signal หลายตัวก็ไม่จำเป็นแล้ว"),
        ]},
      ],
    },
  ],
  quiz: [
    { type: "mcq", q: L("How do you read the value of a signal `count`?", "อ่านค่าของ signal `count` อย่างไร?"),
      options: ["`count`", "`count()`", "`count.value`", "`count.get()`"], answer: 1,
      explain: L("Signals are getter functions. Calling them inside a template or computed also tracks the dependency.", "signal คือ function สำหรับดึงค่า การเรียกใน template หรือ computed ยังทำให้ถูกติดตามเป็น dependency ด้วย") },
    { type: "fill", q: L("Derived state that recalculates when `count` changes.", "state ที่คำนวณใหม่เมื่อ `count` เปลี่ยน"), code: `double = ____(() => this.count() * 2);`, answer: ["computed"],
      explain: L("`computed` is lazy and memoised.", "`computed` คำนวณเมื่อถูกใช้และจำผลไว้") },
    { type: "mcq", q: L("What is required in `@for`?", "อะไรที่บังคับต้องมีใน `@for`?"),
      options: ["`index`", "`track`", "`async`", "`let`"], answer: 1,
      explain: L("`track item.id` lets Angular reuse DOM nodes efficiently.", "`track item.id` ทำให้ Angular ใช้ DOM node เดิมซ้ำได้อย่างมีประสิทธิภาพ") },
    { type: "mcq", q: L("Search-as-you-type should cancel stale requests. Which operator?", "ค้นหาขณะพิมพ์และต้องยกเลิก request เก่า ใช้ operator ไหน?"),
      options: ["mergeMap", "concatMap", "switchMap", "exhaustMap"], answer: 2,
      explain: L("switchMap unsubscribes from the previous inner observable.", "switchMap จะ unsubscribe observable ตัวก่อนหน้า") },
    { type: "mcq", q: L("`(click)=\"save()\"` is which kind of binding?", "`(click)=\"save()\"` เป็น binding แบบไหน?"),
      options: [L("Property binding", "property binding"), L("Event binding", "event binding"), L("Two-way binding", "two-way binding"), L("Interpolation", "interpolation")], answer: 1,
      explain: L("Parentheses = events from the DOM, square brackets = properties into the DOM, `[( )]` = both.", "วงเล็บ = event จาก DOM, วงเล็บเหลี่ยม = ส่ง property เข้า DOM, `[( )]` = ทั้งสองทาง") },
    { type: "mcq", q: L("`@Injectable({ providedIn: 'root' })` gives you…", "`@Injectable({ providedIn: 'root' })` ให้อะไร?"),
      options: [L("A new instance per component", "instance ใหม่ทุก component"), L("One app-wide singleton, tree-shakable", "singleton เดียวทั้งแอป และตัดทิ้งได้ถ้าไม่ใช้"), L("A lazy route", "lazy route"), L("A pipe", "pipe")], answer: 1,
      explain: L("Provide it in a component's `providers` if you want one instance per component.", "ถ้าต้องการ instance ต่อ component ให้ใส่ใน `providers` ของ component") },
    { type: "mcq", q: L("Best way to avoid subscription leaks in templates?", "วิธีที่ดีที่สุดในการเลี่ยง subscription รั่วใน template?"),
      options: [L("Never use observables", "ไม่ใช้ observable เลย"), L("The `async` pipe or `toSignal`", "`async` pipe หรือ `toSignal`"), "`setTimeout`", L("A global variable", "ตัวแปร global")], answer: 1,
      explain: L("Both unsubscribe automatically when the view is destroyed.", "ทั้งสองแบบ unsubscribe ให้อัตโนมัติเมื่อ view ถูกทำลาย") },
    { type: "fill", q: L("Lazy-load a standalone component in a route.", "lazy load standalone component ใน route"), code: `{ path: "x", ____: () => import("./x").then(m => m.X) }`, answer: ["loadComponent"],
      explain: L("`loadChildren` loads a whole set of routes instead.", "`loadChildren` ใช้โหลดชุด route ทั้งชุดแทน") },
  ],
  cheat: [
    { title: L("Components & templates", "Component และ template"), rows: [
      ["@Component({ selector, template, imports })", L("Standalone component", "standalone component")],
      ["input<T>() · input.required<T>() · output<T>()", L("Signal-based inputs and outputs", "input/output แบบ signal")],
      ["{{ x }} · [prop]=\"x\" · (event)=\"f()\"", L("Interpolation, property, event", "interpolation, property, event")],
      ["[(ngModel)]=\"name\"", L("Two-way binding", "two-way binding")],
      ["@if / @else · @for (…; track id) / @empty", L("Built-in control flow", "control flow ในตัว")],
      ["@defer (on viewport) { … }", L("Lazy-render a block", "render ส่วนนั้นแบบ lazy")],
    ]},
    { title: L("Signals", "Signal"), rows: [
      ["s = signal(0) · s() · s.set(1) · s.update(f)", L("Writable state", "state ที่เขียนได้")],
      ["computed(() => …)", L("Derived and memoised", "ค่าที่คำนวณต่อและถูกจำไว้")],
      ["effect(() => …)", L("Side effect on change", "side effect เมื่อเปลี่ยน")],
      ["toSignal(obs$, { initialValue })", L("Observable → signal", "observable → signal")],
      ["ChangeDetectionStrategy.OnPush", L("Check only on input, event or signal change", "ตรวจเฉพาะเมื่อ input/event/signal เปลี่ยน")],
    ]},
    { title: L("DI, HTTP & RxJS", "DI, HTTP และ RxJS"), rows: [
      ["@Injectable({ providedIn: 'root' })", L("Singleton service", "service แบบ singleton")],
      ["private x = inject(Service)", L("Inject without a constructor", "inject โดยไม่ต้องใช้ constructor")],
      ["provideHttpClient(withInterceptors([…]))", L("HTTP setup and interceptors", "ตั้งค่า HTTP และ interceptor")],
      ["switchMap · mergeMap · concatMap · exhaustMap", L("Cancel · parallel · ordered · ignore while busy", "ยกเลิก · ขนาน · ตามลำดับ · ไม่รับใหม่ระหว่างทำงาน")],
      ["debounceTime · distinctUntilChanged · catchError", L("Typing, dedupe, recovery", "การพิมพ์, ตัดค่าซ้ำ, กู้คืน error")],
      ["| async · takeUntilDestroyed()", L("Automatic unsubscribe", "unsubscribe อัตโนมัติ")],
    ]},
    { title: L("Routing & forms", "Routing และ form"), rows: [
      ["{ path: 'a/:id', component: A }", L("Route with a parameter", "route ที่มี param")],
      ["loadComponent / loadChildren", L("Lazy loading", "lazy loading")],
      ["canActivate: [authGuard] (CanActivateFn)", L("Functional guard", "guard แบบ function")],
      ["routerLink=\"/x\" · inject(Router).navigate([...])", L("Navigate", "การนำทาง")],
      ["new FormGroup({ a: new FormControl('', validators) })", L("Reactive form", "reactive form")],
      ["[formGroup] · formControlName · (ngSubmit)", L("Bind a form in the template", "ผูก form ใน template")],
    ]},
  ],
};
