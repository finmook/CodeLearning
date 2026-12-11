import { L, type Lesson } from "../types";

const BASICS = L("Components & templates", "Component และ template");
const STATE = L("State & services", "State และ service");
const APP = L("Building the app", "สร้าง app");

export const lessons: Lesson[] = [
  {
    section: BASICS,
    title: L("What Angular is and how an app starts", "Angular คืออะไร และ app เริ่มทำงานอย่างไร"),
    blocks: [
      { p: L(
        "Angular is a complete front-end framework from Google, popular in large companies and enterprise apps. Unlike React, which is a UI library you combine with other libraries, Angular includes everything in one package: components, routing, forms, HTTP, testing tools and **dependency injection**. Everything is written in TypeScript. This lesson explains how a project is laid out and what happens, in order, when the browser opens an Angular app.",
        "Angular คือ front-end framework ครบวงจรจาก Google เป็นที่นิยมในบริษัทใหญ่และ enterprise app ต่างจาก React ที่เป็น library สำหรับ UI แล้วต้องนำไปรวมกับ library อื่น Angular มีทุกอย่างในแพ็กเกจเดียว ทั้ง component, routing, form, HTTP, เครื่องมือทดสอบ และ **dependency injection** ทั้งหมดเขียนด้วย TypeScript บทนี้อธิบายโครงสร้างของ project และสิ่งที่เกิดขึ้นตามลำดับเมื่อ browser เปิด app ของ Angular",
      )},
      { h: L("Old Angular vs modern Angular", "Angular แบบเก่า vs Angular สมัยใหม่") },
      { p: L(
        "Angular changed a lot between versions 14 and 21, so tutorials online look very different from each other. This track teaches the modern style. If you see the left column in old code, you'll know what it means, but write the right column.",
        "Angular เปลี่ยนไปมากระหว่างเวอร์ชัน 14 ถึง 21 tutorial ออนไลน์จึงดูต่างกันมาก track นี้สอนแบบสมัยใหม่ ถ้าเจอคอลัมน์ซ้ายในโค้ดเก่าก็จะรู้ว่าหมายถึงอะไร แต่ให้เขียนแบบคอลัมน์ขวา",
      )},
      { code: `Older style (still works)                Modern style (this track)
NgModule with declarations: [...]        standalone components (default since v19)
@Input() / @Output() + EventEmitter      input() / output() / model()  (signals)
*ngIf / *ngFor / [ngSwitch]              @if / @for / @switch  (built-in control flow)
constructor(private http: HttpClient)    private http = inject(HttpClient)
class-based guards (CanActivate)         functional guards (CanActivateFn)
zone.js decides when to re-render        signals + zoneless change detection`, lang: "text" },
      { h: L("Creating and running a project", "การสร้างและรัน project") },
      { p: L(
        "The **Angular CLI** (`ng`) creates projects, runs the development server, generates files and builds for production. You install it once with npm.",
        "**Angular CLI** (`ng`) ใช้สร้าง project, รัน development server, สร้างไฟล์ และ build สำหรับ production ติดตั้งครั้งเดียวด้วย npm",
      )},
      { code: `npm install -g @angular/cli
ng new shop            # create a project (asks about styles, SSR, etc.)
cd shop
ng serve               # dev server on http://localhost:4200, reloads on save
ng generate component product-card   # or: ng g c product-card
ng generate service cart              # ng g s cart
ng build               # production build into dist/
ng test                # run unit tests`, lang: "bash" },
      { h: L("The files that start the app", "ไฟล์ที่ทำให้ app เริ่มทำงาน") },
      { code: `src/
  index.html          ← the only HTML page; contains <app-root></app-root>
  main.ts             ← entry point: bootstraps the root component
  app/
    app.ts            ← the root component (selector: "app-root")
    app.html          ← its template
    app.config.ts     ← app-wide providers: router, HttpClient, …
    app.routes.ts     ← the list of routes
  styles.css          ← global styles`, lang: "text" },
      { p: L(
        "File names vary a little between versions: projects made before Angular 20 use `app.component.ts` instead of `app.ts`. The roles are the same.",
        "ชื่อไฟล์ต่างกันเล็กน้อยตามเวอร์ชัน project ที่สร้างก่อน Angular 20 ใช้ `app.component.ts` แทน `app.ts` แต่หน้าที่เหมือนกัน",
      )},
      { code: `// main.ts
import { bootstrapApplication } from "@angular/platform-browser";
import { App } from "./app/app";
import { appConfig } from "./app/app.config";

bootstrapApplication(App, appConfig).catch((err) => console.error(err));

// app/app.config.ts
import { ApplicationConfig } from "@angular/core";
import { provideRouter } from "@angular/router";
import { provideHttpClient } from "@angular/common/http";
import { routes } from "./app.routes";

export const appConfig: ApplicationConfig = {
  providers: [provideRouter(routes), provideHttpClient()],
};`, lang: "ts" },
      { h: L("What happens when the browser opens the app", "เกิดอะไรขึ้นเมื่อ browser เปิด app") },
      { code: `1. Browser loads index.html. It contains an empty <app-root></app-root>.
2. Browser loads the JavaScript bundle and runs main.ts.
3. bootstrapApplication(App, appConfig):
     a. creates the root injector from appConfig.providers
        (router, HttpClient, … become available for injection)
     b. finds <app-root> in index.html (App's selector)
     c. creates the App component and renders its template inside it
4. App's template contains other components (<app-header>, <router-outlet>),
   so Angular creates those too → a tree of components.
5. The router reads the URL and renders the matching page component
   inside <router-outlet>.
6. From now on, when data changes (a click, an HTTP response, a signal),
   Angular updates only the parts of the DOM that depend on it.`, lang: "text" },
      { p: L(
        "The key idea is the **component tree**. Your app is one root component that contains child components, which contain their own children. Data usually flows down the tree through inputs, and events flow up through outputs. Shared data that many components need lives in **services**, outside the tree.",
        "แนวคิดหลักคือ **component tree** app ของเราคือ root component หนึ่งตัวที่มี component ลูก ซึ่งก็มีลูกของตัวเองอีก ข้อมูลมักไหลลงตาม tree ผ่าน input และ event ไหลขึ้นผ่าน output ส่วนข้อมูลที่หลาย component ต้องใช้ร่วมกันจะอยู่ใน **service** นอก tree",
      )},
      { tip: L(
        "Angular is opinionated: it tells you where things go (components, services, routes, config). That feels strict at first, but it is why large teams like it. Any Angular project you join will look familiar.",
        "Angular มีความเห็นของตัวเองชัดเจน มันบอกว่าอะไรควรอยู่ตรงไหน (component, service, route, config) ตอนแรกอาจรู้สึกเข้มงวด แต่นี่คือเหตุผลที่ทีมใหญ่ชอบมัน project Angular ไหนที่เข้าไปร่วมก็จะดูคุ้นเคย",
      )},
      { summary: [
        L("Angular = a full framework: components, router, forms, HTTP, DI, testing, in TypeScript.", "Angular = framework เต็มรูปแบบ: component, router, form, HTTP, DI, การทดสอบ ด้วย TypeScript"),
        L("Modern style: standalone, signals, `@if/@for`, `inject()`, functional guards.", "แบบสมัยใหม่: standalone, signal, `@if/@for`, `inject()`, guard แบบ function"),
        L("`main.ts` calls `bootstrapApplication(App, appConfig)`; providers live in `app.config.ts`.", "`main.ts` เรียก `bootstrapApplication(App, appConfig)` และ provider อยู่ใน `app.config.ts`"),
        L("The app is a tree of components; shared data lives in services.", "app คือ tree ของ component และข้อมูลที่ใช้ร่วมกันอยู่ใน service"),
      ]},
    ],
  },
  {
    section: BASICS,
    title: L("Components and template syntax", "Component และ syntax ของ template"),
    blocks: [
      { p: L(
        "A **component** is one piece of UI: a button, a product card, a whole page. Each component has three parts: a TypeScript class that holds the data and methods, a template (HTML) that shows them, and optional styles. This lesson builds a component and explains each kind of template binding, because every later lesson uses them.",
        "**component** คือ UI หนึ่งชิ้น เช่น ปุ่ม การ์ดสินค้า หรือทั้งหน้า แต่ละ component มีสามส่วน: class ของ TypeScript ที่เก็บข้อมูลและ method, template (HTML) ที่แสดงมัน และ style ที่ใส่หรือไม่ใส่ก็ได้ บทนี้สร้าง component หนึ่งตัวและอธิบาย binding แต่ละแบบใน template เพราะทุกบทหลังจากนี้ใช้มัน",
      )},
      { h: L("Anatomy of a component", "โครงสร้างของ component") },
      { p: L(
        "A **decorator** is a function written with `@` above a class that attaches extra information to it. `@Component` tells Angular three main things: `selector` (the HTML tag that places this component), `template` or `templateUrl` (what it renders), and `imports` (other components, directives and pipes the template uses). Since Angular 19 every component is **standalone** by default, which means it declares its own imports and needs no `NgModule`.",
        "**decorator** คือ function ที่เขียนด้วย `@` ไว้เหนือ class เพื่อแนบข้อมูลเพิ่มเติมให้ `@Component` บอก Angular สามเรื่องหลัก: `selector` (tag HTML ที่ใช้วาง component นี้), `template` หรือ `templateUrl` (สิ่งที่มัน render) และ `imports` (component, directive และ pipe อื่นที่ template ใช้) ตั้งแต่ Angular 19 ทุก component เป็น **standalone** โดยค่าเริ่มต้น หมายความว่ามันประกาศ import ของตัวเองและไม่ต้องใช้ `NgModule`",
      )},
      { code: `// product-card.ts
import { Component, signal } from "@angular/core";
import { CurrencyPipe } from "@angular/common";

@Component({
  selector: "app-product-card",            // used as <app-product-card />
  imports: [CurrencyPipe],                 // things the template uses
  template: \`
    <h3>{{ name }}</h3>
    <p>{{ price | currency: "THB" }}</p>
    <button (click)="addOne()" [disabled]="qty() >= 5">Add</button>
    <span>In cart: {{ qty() }}</span>
  \`,
  styles: \`h3 { color: navy; }\`,           // scoped to this component only
})
export class ProductCard {
  name = "Coffee";
  price = 120;
  qty = signal(0);                          // state; read with qty()

  addOne() {
    this.qty.update((q) => q + 1);
  }
}` },
      { p: L(
        "Walk through it. Angular creates one `ProductCard` object for each `<app-product-card />` on the page. The template reads `name`, `price` and `qty()` from that object. When you click Add, `addOne()` runs, the `qty` signal changes, and Angular updates only the 'In cart' text and the button's `disabled` state. Styles in `styles` apply only inside this component, so `h3` here doesn't affect other components' headings.",
        "ลองไล่ดู Angular สร้าง object `ProductCard` หนึ่งตัวต่อ `<app-product-card />` หนึ่งตัวบนหน้า template อ่าน `name`, `price` และ `qty()` จาก object นั้น เมื่อคลิก Add `addOne()` จะรัน signal `qty` เปลี่ยน และ Angular อัปเดตเฉพาะข้อความ 'In cart' กับสถานะ `disabled` ของปุ่ม style ใน `styles` มีผลเฉพาะใน component นี้ `h3` ตรงนี้จึงไม่กระทบหัวข้อของ component อื่น",
      )},
      { h: L("The four kinds of binding", "binding สี่แบบ") },
      { p: L(
        "A **binding** connects the template to the class. The bracket shape tells you which way data flows: **square brackets** push a value **into** the element, **parentheses** listen for events coming **out** of it, and both together (\"banana in a box\") do two-way binding.",
        "**binding** คือการเชื่อม template เข้ากับ class รูปวงเล็บบอกทิศทางของข้อมูล: **วงเล็บเหลี่ยม** ส่งค่า **เข้า** element **วงเล็บกลม** ฟัง event ที่ **ออกมา** จาก element และใช้ทั้งสองพร้อมกัน (\"กล้วยในกล่อง\") คือ two-way binding",
      )},
      { code: `{{ value }}                      interpolation: show a value as text
[disabled]="isBusy()"            property binding: component → DOM
(click)="save()"                 event binding: DOM → component
[(ngModel)]="name"               two-way binding (needs FormsModule in imports)

[class.active]="isActive()"      add/remove one CSS class
[style.width.px]="width()"       set one style, with a unit
[attr.aria-label]="label"        set an HTML attribute (not a DOM property)
(keyup.enter)="search()"         key event filter: only the Enter key
<input #box />  <button (click)="box.focus()">Focus</button>   template reference variable`, lang: "html" },
      { list: [
        L("**Interpolation `{{ }}`** turns a value into text. Anything inside is a TypeScript-like expression evaluated against the component.", "**Interpolation `{{ }}`** แปลงค่าเป็นข้อความ สิ่งที่อยู่ข้างในคือ expression คล้าย TypeScript ที่ถูกประเมินกับ component"),
        L("**Property binding `[x]`** sets a DOM property or a child component's input. The value is an expression, not a string.", "**Property binding `[x]`** ตั้งค่า property ของ DOM หรือ input ของ component ลูก ค่าเป็น expression ไม่ใช่ string"),
        L("**Event binding `(x)`** runs a statement when the event fires. `$event` holds the event object, such as `(input)=\"onType($event)\"`.", "**Event binding `(x)`** รันคำสั่งเมื่อ event เกิดขึ้น `$event` เก็บ object ของ event เช่น `(input)=\"onType($event)\"`"),
        L("**Template reference `#box`** gives an element a name you can use elsewhere in the same template.", "**Template reference `#box`** ตั้งชื่อให้ element เพื่อใช้ที่อื่นใน template เดียวกัน"),
      ]},
      { tip: L(
        "`[label]=\"'Likes'\"` has quotes inside quotes because the value in brackets is an **expression**. Without the inner quotes, Angular would look for a property called `Likes`. For a fixed string you can drop the brackets: `label=\"Likes\"`.",
        "`[label]=\"'Likes'\"` มีเครื่องหมายคำพูดซ้อนกัน เพราะค่าในวงเล็บเหลี่ยมเป็น **expression** ถ้าไม่มีเครื่องหมายคำพูดข้างใน Angular จะหา property ชื่อ `Likes` ถ้าเป็นข้อความคงที่ให้ตัดวงเล็บออกได้: `label=\"Likes\"`",
      )},
      { h: L("Pipes: formatting in the template", "Pipe: จัดรูปแบบใน template") },
      { p: L(
        "A **pipe** transforms a value for display, written with `|`. Built-in pipes include `date`, `currency`, `uppercase`, `json` and `async`. Import each pipe in the component's `imports`. Pipes are only for display; they never change the original value.",
        "**pipe** แปลงค่าเพื่อแสดงผล เขียนด้วย `|` pipe ในตัวมีเช่น `date`, `currency`, `uppercase`, `json` และ `async` ต้อง import pipe แต่ละตัวใน `imports` ของ component pipe ใช้แสดงผลเท่านั้น ไม่เคยเปลี่ยนค่าต้นฉบับ",
      )},
      { code: `{{ order.createdAt | date: "d MMM y" }}      <!-- 5 Mar 2026 -->
{{ total | currency: "THB" }}                <!-- THB1,250.00 -->
{{ user | json }}                            <!-- debug: prints the object -->`, lang: "html" },
      { warn: L(
        "Common mistake: using a component or pipe in a template without adding it to `imports`. Angular reports something like 'is not a known element' or 'The pipe could not be found'. The fix is always to import it in that component.",
        "ข้อผิดพลาดที่พบบ่อย: ใช้ component หรือ pipe ใน template โดยไม่ได้ใส่ใน `imports` Angular จะแจ้งประมาณว่า 'is not a known element' หรือ 'The pipe could not be found' วิธีแก้คือ import มันใน component นั้นเสมอ",
      )},
      { warn: L(
        "Keep template expressions simple. Calling a heavy method like `{{ calculateTotal() }}` runs it on every check. Store derived values in a `computed` signal instead (next lessons).",
        "ให้ expression ใน template เรียบง่าย การเรียก method ที่หนักอย่าง `{{ calculateTotal() }}` จะรันทุกครั้งที่ตรวจ ให้เก็บค่าที่คำนวณได้ไว้ใน signal แบบ `computed` แทน (บทถัดไป)",
      )},
      { summary: [
        L("A component = class + `@Component({ selector, imports, template, styles })`; standalone by default.", "component = class + `@Component({ selector, imports, template, styles })` และเป็น standalone โดยค่าเริ่มต้น"),
        L("`{{ }}` text · `[prop]` in · `(event)` out · `[(ngModel)]` both ways.", "`{{ }}` ข้อความ · `[prop]` เข้า · `(event)` ออก · `[(ngModel)]` สองทาง"),
        L("`[class.x]`, `[style.x]`, `[attr.x]`, `#ref` and `$event` are everyday tools.", "`[class.x]`, `[style.x]`, `[attr.x]`, `#ref` และ `$event` คือเครื่องมือที่ใช้ทุกวัน"),
        L("Pipes format values for display; everything used in a template must be in `imports`.", "pipe จัดรูปแบบค่าเพื่อแสดงผล และทุกอย่างที่ใช้ใน template ต้องอยู่ใน `imports`"),
      ]},
    ],
  },
  {
    section: BASICS,
    title: L("Inputs, outputs and component communication", "Input, output และการสื่อสารระหว่าง component"),
    blocks: [
      { p: L(
        "A component is only reusable if the parent can configure it and hear back from it. A `ProductCard` should show whatever product the parent gives it, and tell the parent when someone clicks Add. Angular has three tools for this: **inputs** (data in), **outputs** (events out) and **model inputs** (two-way). All three are signal-based in modern Angular.",
        "component จะนำกลับมาใช้ซ้ำได้ก็ต่อเมื่อ parent ตั้งค่ามันได้และรับข่าวกลับจากมันได้ `ProductCard` ควรแสดงสินค้าอะไรก็ได้ที่ parent ส่งมา และบอก parent เมื่อมีคนคลิก Add Angular มีเครื่องมือสามอย่างสำหรับเรื่องนี้: **input** (ข้อมูลเข้า), **output** (event ออก) และ **model input** (สองทาง) ทั้งสามเป็นแบบ signal ใน Angular สมัยใหม่",
      )},
      { h: L("input(): data from the parent", "input(): ข้อมูลจาก parent") },
      { code: `import { Component, input, output, computed } from "@angular/core";

export type Product = { id: number; name: string; price: number };

@Component({
  selector: "app-product-card",
  template: \`
    <h3>{{ product().name }}</h3>
    <p>{{ priceLabel() }}</p>
    <button (click)="add.emit(product().id)">Add</button>
  \`,
})
export class ProductCard {
  product = input.required<Product>();          // the parent MUST pass this
  currency = input("THB");                      // optional, default "THB"
  add = output<number>();                       // emits a product id

  priceLabel = computed(() => \`\${this.product().price} \${this.currency()}\`);
}` },
      { p: L(
        "`input.required<Product>()` means the parent must provide it, and the compiler checks that. `input(\"THB\")` is optional with a default. Inputs are **read-only signals**: you read them as `product()`, and only the parent can change them. Because they are signals, `computed` values based on them update automatically when the parent passes something new.",
        "`input.required<Product>()` หมายความว่า parent ต้องส่งมา และ compiler จะตรวจให้ `input(\"THB\")` ไม่บังคับและมีค่าเริ่มต้น input เป็น **signal แบบอ่านอย่างเดียว** อ่านด้วย `product()` และมีแค่ parent ที่เปลี่ยนมันได้ เพราะเป็น signal ค่า `computed` ที่สร้างจากมันจึงอัปเดตเองเมื่อ parent ส่งค่าใหม่มา",
      )},
      { h: L("output(): events to the parent", "output(): event ไปหา parent") },
      { code: `// cart-page.ts (the parent)
@Component({
  selector: "app-cart-page",
  imports: [ProductCard],
  template: \`
    @for (p of products(); track p.id) {
      <app-product-card [product]="p" (add)="onAdd($event)" />
    }
    <p>Items: {{ count() }}</p>
  \`,
})
export class CartPage {
  products = signal<Product[]>([{ id: 1, name: "Coffee", price: 120 }]);
  count = signal(0);
  onAdd(id: number) {
    this.count.update((c) => c + 1);
  }
}` },
      { p: L(
        "Follow one click from bottom to top. (1) The user clicks Add inside `ProductCard`. (2) The child runs `add.emit(1)`. (3) The parent's template listens with `(add)=\"onAdd($event)\"`, and `$event` is the emitted value, `1`. (4) `onAdd(1)` updates `count`. (5) Angular re-renders 'Items: 1'. The child never touches the parent's state directly; it only announces what happened.",
        "ไล่การคลิกหนึ่งครั้งจากล่างขึ้นบน (1) ผู้ใช้คลิก Add ใน `ProductCard` (2) ลูกเรียก `add.emit(1)` (3) template ของ parent ฟังด้วย `(add)=\"onAdd($event)\"` และ `$event` คือค่าที่ส่งมา คือ `1` (4) `onAdd(1)` อัปเดต `count` (5) Angular render 'Items: 1' ใหม่ ลูกไม่เคยแตะ state ของ parent ตรงๆ มันแค่ประกาศว่าเกิดอะไรขึ้น",
      )},
      { h: L("model(): two-way binding for your own components", "model(): two-way binding สำหรับ component ของเราเอง") },
      { p: L(
        "Sometimes a child both shows a value and changes it, such as a rating picker or a toggle. `model()` creates a writable signal that is also an input. When the child sets it, the parent's signal updates. The parent uses the banana-in-a-box syntax `[(value)]`.",
        "บางครั้งลูกทั้งแสดงค่าและเปลี่ยนค่า เช่น ตัวเลือกคะแนนหรือปุ่มเปิดปิด `model()` สร้าง signal ที่เขียนได้และเป็น input ด้วย เมื่อลูกตั้งค่า signal ของ parent ก็อัปเดตตาม parent ใช้ syntax กล้วยในกล่อง `[(value)]`",
      )},
      { code: `// star-rating.ts
@Component({
  selector: "app-star-rating",
  template: \`
    @for (n of [1, 2, 3, 4, 5]; track n) {
      <button (click)="rating.set(n)">{{ n <= rating() ? "★" : "☆" }}</button>
    }
  \`,
})
export class StarRating {
  rating = model(0);              // input + output in one
}

// parent template
<app-star-rating [(rating)]="myRating" />    <!-- myRating = signal(3) in the parent -->
<p>You chose {{ myRating() }}</p>`, lang: "ts" },
      { h: L("Content projection with <ng-content>", "Content projection ด้วย <ng-content>") },
      { p: L(
        "Inputs pass data. To pass **markup** (HTML), use content projection. Whatever the parent puts between the child's tags is inserted where the child writes `<ng-content />`. This is how card, modal and layout components accept any content.",
        "input ใช้ส่งข้อมูล ถ้าจะส่ง **markup** (HTML) ให้ใช้ content projection อะไรก็ตามที่ parent ใส่ไว้ระหว่าง tag ของลูก จะถูกแทรกตรงที่ลูกเขียน `<ng-content />` นี่คือวิธีที่ component แบบการ์ด, modal และ layout รับเนื้อหาอะไรก็ได้",
      )},
      { code: `// card.ts
@Component({
  selector: "app-card",
  template: \`
    <div class="card">
      <header><ng-content select="[card-title]" /></header>
      <ng-content />                     <!-- everything else goes here -->
    </div>
  \`,
})
export class Card {}

<!-- usage -->
<app-card>
  <h2 card-title>Order #42</h2>
  <p>Shipped yesterday.</p>
</app-card>`, lang: "ts" },
      { warn: L(
        "Don't try to set an input from inside the child (`this.product.set(...)`). Inputs are read-only; they belong to the parent. If the child needs its own editable copy, use `model()` or a separate `signal`, or `linkedSignal` (see the signals lesson).",
        "อย่าพยายามตั้งค่า input จากในลูก (`this.product.set(...)`) input เป็นแบบอ่านอย่างเดียวและเป็นของ parent ถ้าลูกต้องการสำเนาที่แก้ได้ของตัวเอง ให้ใช้ `model()` หรือ `signal` แยก หรือ `linkedSignal` (ดูบทเรื่อง signal)",
      )},
      { tip: L(
        "Older code uses `@Input() name!: string;` and `@Output() add = new EventEmitter<number>();`. They work the same way in the template. The signal versions are shorter, type-safe for required inputs, and work well with `computed`.",
        "โค้ดเก่าใช้ `@Input() name!: string;` และ `@Output() add = new EventEmitter<number>();` ซึ่งใช้ใน template แบบเดียวกัน แบบ signal สั้นกว่า มี type ปลอดภัยสำหรับ input ที่บังคับ และทำงานร่วมกับ `computed` ได้ดี",
      )},
      { summary: [
        L("`input()` / `input.required()`: read-only data from the parent, read as `x()`.", "`input()` / `input.required()`: ข้อมูลอ่านอย่างเดียวจาก parent อ่านด้วย `x()`"),
        L("`output()` + `emit(value)`: the parent listens with `(name)=\"handler($event)\"`.", "`output()` + `emit(value)`: parent ฟังด้วย `(name)=\"handler($event)\"`"),
        L("`model()` + `[(name)]` for two-way binding.", "`model()` + `[(name)]` สำหรับ two-way binding"),
        L("`<ng-content />` projects the parent's markup into the child.", "`<ng-content />` นำ markup ของ parent ไปแสดงในลูก"),
      ]},
    ],
  },
  {
    section: BASICS,
    title: L("Control flow: @if, @for, @switch, @let and @defer", "Control flow: @if, @for, @switch, @let และ @defer"),
    blocks: [
      { p: L(
        "Templates need to show things conditionally, repeat things for lists, and sometimes delay heavy parts. Angular 17 introduced **built-in control flow** blocks that start with `@` and read like normal code. They need no imports and are faster than the older `*ngIf` and `*ngFor` directives.",
        "template ต้องแสดงบางอย่างตามเงื่อนไข ทำซ้ำสำหรับรายการ และบางครั้งต้องเลื่อนการโหลดส่วนที่หนัก Angular 17 เพิ่ม **control flow ในตัว** ที่ขึ้นต้นด้วย `@` และอ่านเหมือนโค้ดปกติ ไม่ต้อง import และเร็วกว่า directive แบบเก่าอย่าง `*ngIf` และ `*ngFor`",
      )},
      { h: L("@if, @else if, @else", "@if, @else if, @else") },
      { code: `@if (user(); as u) {
  <p>Hello {{ u.name }}</p>
} @else if (loading()) {
  <p>Checking your session…</p>
} @else {
  <a routerLink="/login">Sign in</a>
}`, lang: "html" },
      { p: L(
        "The condition is an expression. `as u` stores the result under a short name, so inside the block you write `u.name` instead of calling `user()!.name` again. When the condition becomes false, Angular **removes** the block's elements from the DOM entirely; it doesn't just hide them.",
        "เงื่อนไขคือ expression `as u` เก็บผลไว้ในชื่อสั้นๆ ใน block จึงเขียน `u.name` แทนการเรียก `user()!.name` ซ้ำ เมื่อเงื่อนไขเป็นเท็จ Angular จะ **ลบ** element ของ block ออกจาก DOM ทั้งหมด ไม่ใช่แค่ซ่อน",
      )},
      { h: L("@for and track", "@for และ track") },
      { p: L(
        "`@for` repeats a block for each item. The `track` expression is **required**. It tells Angular how to identify each item, so when the list changes it can move, add or remove only the DOM nodes that changed instead of rebuilding them all. Track by a stable, unique id. Inside the block you also get `$index`, `$first`, `$last`, `$even`, `$odd` and `$count`. `@empty` renders when the list is empty.",
        "`@for` ทำซ้ำ block สำหรับทุกรายการ expression `track` เป็น **ข้อบังคับ** มันบอก Angular ว่าจะระบุแต่ละรายการอย่างไร เมื่อ list เปลี่ยนจะได้ย้าย เพิ่ม หรือลบเฉพาะ DOM node ที่เปลี่ยน แทนการสร้างใหม่ทั้งหมด ให้ track ด้วย id ที่คงที่และไม่ซ้ำ ใน block ยังมี `$index`, `$first`, `$last`, `$even`, `$odd` และ `$count` ให้ใช้ ส่วน `@empty` แสดงเมื่อ list ว่าง",
      )},
      { code: `<ul>
  @for (item of items(); track item.id; let i = $index, last = $last) {
    <li [class.last]="last">{{ i + 1 }}. {{ item.title }}</li>
  } @empty {
    <li>No items yet</li>
  }
</ul>`, lang: "html" },
      { p: L(
        "Why `track` matters, with an example: the list is `[A, B, C]` and you delete `A`. With `track item.id`, Angular sees that B and C still exist and simply removes A's `<li>`. If B's row had a half-typed input or a running animation, it is kept. With `track $index`, Angular thinks 'row 0 is now B, row 1 is now C, row 2 is gone', so it rewrites every row's content and B's input text could end up in the wrong row.",
        "ทำไม `track` จึงสำคัญ ดูตัวอย่าง: list คือ `[A, B, C]` แล้วลบ `A` ถ้าใช้ `track item.id` Angular เห็นว่า B และ C ยังอยู่ จึงแค่ลบ `<li>` ของ A ถ้าแถวของ B มีช่อง input ที่พิมพ์ค้างไว้หรือ animation ที่กำลังเล่นอยู่ ก็ยังคงอยู่ แต่ถ้าใช้ `track $index` Angular จะคิดว่า 'แถว 0 ตอนนี้คือ B, แถว 1 คือ C, แถว 2 หายไป' จึงเขียนเนื้อหาทุกแถวใหม่ และข้อความใน input ของ B อาจไปโผล่ผิดแถว",
      )},
      { h: L("@switch", "@switch") },
      { code: `@switch (status()) {
  @case ("loading") { <app-spinner /> }
  @case ("error")   { <p>Something went wrong</p> }
  @default          { <app-content /> }
}`, lang: "html" },
      { h: L("@let: a local variable in the template", "@let: ตัวแปร local ใน template") },
      { p: L(
        "`@let` declares a read-only variable in the template, useful when you would otherwise repeat a long expression. It is recalculated whenever its inputs change.",
        "`@let` ประกาศตัวแปรแบบอ่านอย่างเดียวใน template มีประโยชน์เมื่อต้องเขียน expression ยาวๆ ซ้ำ มันถูกคำนวณใหม่ทุกครั้งที่ค่าที่มันใช้เปลี่ยน",
      )},
      { code: `@let total = cart().items.length;
<p>{{ total }} item{{ total === 1 ? "" : "s" }} in your cart</p>`, lang: "html" },
      { h: L("@defer: lazy-load part of a page", "@defer: โหลดบางส่วนของหน้าทีหลัง") },
      { p: L(
        "`@defer` splits its contents into a separate JavaScript chunk that is only downloaded when a **trigger** fires. Triggers include `on viewport` (scrolled into view), `on interaction` (clicked or focused), `on idle` (the browser is idle, the default) and `on timer(2s)`. Use it for heavy widgets below the fold, such as charts or comment sections. `@placeholder` shows before loading starts, `@loading` while the chunk downloads, and `@error` if it fails.",
        "`@defer` แยกเนื้อหาข้างในเป็น JavaScript chunk ต่างหาก ซึ่งจะดาวน์โหลดเมื่อ **trigger** ทำงานเท่านั้น trigger มีเช่น `on viewport` (เลื่อนเข้ามาในจอ), `on interaction` (ถูกคลิกหรือ focus), `on idle` (browser ว่าง เป็นค่าเริ่มต้น) และ `on timer(2s)` ใช้กับ widget หนักๆ ที่อยู่ด้านล่างของหน้า เช่น กราฟหรือส่วนคอมเมนต์ `@placeholder` แสดงก่อนเริ่มโหลด `@loading` แสดงระหว่างดาวน์โหลด chunk และ `@error` ถ้าโหลดไม่สำเร็จ",
      )},
      { code: `@defer (on viewport) {
  <app-heavy-chart [data]="sales()" />
} @placeholder {
  <p>Chart loads when you scroll here…</p>
} @loading (minimum 300ms) {
  <app-spinner />
} @error {
  <p>Couldn't load the chart.</p>
}`, lang: "html" },
      { warn: L(
        "`@defer` only creates a separate chunk if the deferred components are not referenced anywhere else in the same file (for example, not used outside the `@defer` block). Also, `on viewport` needs a `@placeholder`, because Angular watches the placeholder element to know when the block scrolls into view.",
        "`@defer` จะแยก chunk ได้ก็ต่อเมื่อ component ที่ถูก defer ไม่ถูกอ้างถึงที่อื่นในไฟล์เดียวกัน (เช่น ไม่ได้ใช้นอก block `@defer`) และ `on viewport` ต้องมี `@placeholder` เพราะ Angular เฝ้าดู element ของ placeholder เพื่อรู้ว่า block เลื่อนเข้ามาในจอเมื่อไร",
      )},
      { tip: L(
        "Older code uses `*ngIf=\"user; else login\"` and `*ngFor=\"let item of items; trackBy: trackById\"`. You'll still see them in interviews and legacy projects. The CLI can convert them: `ng generate @angular/core:control-flow`.",
        "โค้ดเก่าใช้ `*ngIf=\"user; else login\"` และ `*ngFor=\"let item of items; trackBy: trackById\"` ยังจะเจอในการสัมภาษณ์และ project เก่า CLI แปลงให้ได้ด้วย `ng generate @angular/core:control-flow`",
      )},
      { summary: [
        L("`@if (x; as v) { } @else { }` adds or removes elements.", "`@if (x; as v) { } @else { }` เพิ่มหรือลบ element"),
        L("`@for (item of list; track item.id) { } @empty { }`: `track` is required; use a stable id.", "`@for (item of list; track item.id) { } @empty { }`: ต้องมี `track` และใช้ id ที่คงที่"),
        L("`@switch` / `@case` / `@default` for many branches; `@let` for local template variables.", "`@switch` / `@case` / `@default` สำหรับหลายทางเลือก และ `@let` สำหรับตัวแปรใน template"),
        L("`@defer (on viewport)` lazy-loads heavy parts with `@placeholder`/`@loading`/`@error`.", "`@defer (on viewport)` โหลดส่วนที่หนักทีหลัง พร้อม `@placeholder`/`@loading`/`@error`"),
      ]},
    ],
  },
  {
    section: STATE,
    title: L("Signals in depth", "Signal แบบละเอียด"),
    blocks: [
      { p: L(
        "**State** is data that can change while the app runs: a counter, the items in a cart, whether a menu is open. When state changes, the screen must update. A **signal** is Angular's way of holding state so that Angular knows exactly who uses each value and can update only those places. This lesson covers the four signal tools: `signal`, `computed`, `effect` and `linkedSignal`.",
        "**State** คือข้อมูลที่เปลี่ยนได้ระหว่างที่ app ทำงาน เช่น ตัวนับ, สินค้าในตะกร้า, เมนูเปิดอยู่หรือไม่ เมื่อ state เปลี่ยน หน้าจอต้องอัปเดตตาม **signal** คือวิธีของ Angular ในการเก็บ state เพื่อให้ Angular รู้แน่ชัดว่าใครใช้ค่าแต่ละค่า และอัปเดตเฉพาะที่เหล่านั้น บทนี้สอนเครื่องมือ signal สี่ตัว: `signal`, `computed`, `effect` และ `linkedSignal`",
      )},
      { h: L("signal(): a value you can watch", "signal(): ค่าที่เฝ้าดูได้") },
      { p: L(
        "A signal is a value wrapped in a function. You **read** it by calling it: `count()`. You **change** it with `set(newValue)` or `update(old => new)`. Whenever template code or a `computed` calls `count()`, Angular records 'this place depends on count'. When `count` changes, Angular knows exactly what to refresh.",
        "signal คือค่าที่ถูกห่อไว้ใน function **อ่าน** ค่าด้วยการเรียกมัน: `count()` **เปลี่ยน** ค่าด้วย `set(newValue)` หรือ `update(old => new)` ทุกครั้งที่โค้ดใน template หรือ `computed` เรียก `count()` Angular จะจดว่า 'ที่นี่ขึ้นกับ count' เมื่อ `count` เปลี่ยน Angular จึงรู้แน่ชัดว่าต้อง refresh อะไร",
      )},
      { code: `import { signal, computed, effect } from "@angular/core";

count = signal(0);
count();                         // read: 0
count.set(5);                    // replace: now 5
count.update((c) => c + 1);      // based on the old value: now 6` },
      { h: L("Signals and arrays/objects: replace, don't mutate", "signal กับ array/object: สร้างใหม่ อย่าแก้ของเดิม") },
      { p: L(
        "A signal decides 'did I change?' by comparing the old and new value with `===`. If you push into the same array, it is still the same array object, so the signal thinks nothing changed and the screen may not update. Always produce a **new** array or object.",
        "signal ตัดสินว่า 'ฉันเปลี่ยนไหม?' โดยเทียบค่าเก่ากับค่าใหม่ด้วย `===` ถ้า push เข้า array เดิม มันก็ยังเป็น object array ตัวเดิม signal จึงคิดว่าไม่มีอะไรเปลี่ยน และหน้าจออาจไม่อัปเดต ต้องสร้าง array หรือ object **ใหม่** เสมอ",
      )},
      { code: `todos = signal<Todo[]>([]);

// ❌ same array object: the signal may not notice
this.todos().push(newTodo);

// ✅ a new array each time
this.todos.update((list) => [...list, newTodo]);                         // add
this.todos.update((list) => list.filter((t) => t.id !== id));            // remove
this.todos.update((list) => list.map((t) => t.id === id ? { ...t, done: true } : t)); // edit one` },
      { h: L("computed(): derived values", "computed(): ค่าที่คำนวณจากค่าอื่น") },
      { p: L(
        "`computed` creates a **read-only** signal calculated from other signals. It is **lazy** (calculated only when someone reads it) and **memoised** (the result is cached until one of the signals it read changes). Use it instead of storing duplicate state that you'd have to keep in sync by hand.",
        "`computed` สร้าง signal แบบ **อ่านอย่างเดียว** ที่คำนวณจาก signal อื่น มันเป็นแบบ **lazy** (คำนวณเมื่อมีคนอ่านเท่านั้น) และ **memoised** (ผลถูก cache ไว้จนกว่า signal ที่มันอ่านจะเปลี่ยน) ให้ใช้แทนการเก็บ state ซ้ำที่ต้องคอยทำให้ตรงกันเอง",
      )},
      { code: `items = signal([{ price: 100, qty: 2 }, { price: 50, qty: 1 }]);
discount = signal(0.1);

subtotal = computed(() => this.items().reduce((s, i) => s + i.price * i.qty, 0)); // 250
total    = computed(() => this.subtotal() * (1 - this.discount()));               // 225

// change one input → both recompute the next time they're read
this.discount.set(0.2);   // total() is now 200` },
      { p: L(
        "Trace the dependencies: `total` reads `subtotal` and `discount`; `subtotal` reads `items`. Changing `discount` marks only `total` as stale. `subtotal` is still valid and is not recalculated. Changing `items` marks both stale. Angular builds this dependency graph automatically from which signals each function called.",
        "ไล่ dependency: `total` อ่าน `subtotal` และ `discount` ส่วน `subtotal` อ่าน `items` การเปลี่ยน `discount` ทำให้แค่ `total` ล้าสมัย `subtotal` ยังใช้ได้และไม่ถูกคำนวณใหม่ การเปลี่ยน `items` ทำให้ทั้งสองตัวล้าสมัย Angular สร้างกราฟ dependency นี้เองจาก signal ที่แต่ละ function เรียก",
      )},
      { h: L("effect(): side effects", "effect(): side effect") },
      { p: L(
        "A **side effect** is something a function does outside returning a value: writing to `localStorage`, logging, calling a non-Angular library. `effect` runs a function once, then again whenever any signal it read changes. Create effects in a constructor or field initializer, because they need an injection context.",
        "**side effect** คือสิ่งที่ function ทำนอกเหนือจากการคืนค่า เช่น เขียนลง `localStorage`, log, เรียก library ที่ไม่ใช่ Angular `effect` รัน function หนึ่งครั้ง แล้วรันอีกทุกครั้งที่ signal ที่มันอ่านเปลี่ยน ให้สร้าง effect ใน constructor หรือตอนกำหนดค่า field เพราะมันต้องอยู่ใน injection context",
      )},
      { code: `export class SettingsPage {
  theme = signal(localStorage.getItem("theme") ?? "light");

  constructor() {
    effect(() => {
      localStorage.setItem("theme", this.theme());   // runs now, and whenever theme changes
    });
  }
}` },
      { warn: L(
        "Don't use `effect` to copy one signal into another (`effect(() => this.b.set(this.a() * 2))`). It runs later than you expect, can cause extra renders, and hides the relationship. That's exactly what `computed` is for.",
        "อย่าใช้ `effect` เพื่อ copy signal หนึ่งไปอีกตัว (`effect(() => this.b.set(this.a() * 2))`) มันรันช้ากว่าที่คิด อาจทำให้ render เกิน และซ่อนความสัมพันธ์ไว้ นั่นคืองานของ `computed` โดยตรง",
      )},
      { h: L("linkedSignal(): writable, but resets from a source", "linkedSignal(): เขียนได้ แต่ reset ตาม source") },
      { p: L(
        "Sometimes you need a value that the user can change, but that should reset when something else changes. Example: a 'selected shipping option' that defaults to the first option, the user can pick another, and it resets when the list of options changes. `computed` is read-only and a plain `signal` doesn't reset. `linkedSignal` does both.",
        "บางครั้งต้องการค่าที่ผู้ใช้เปลี่ยนได้ แต่ควร reset เมื่อสิ่งอื่นเปลี่ยน ตัวอย่าง: 'ตัวเลือกการจัดส่งที่เลือกอยู่' ที่เริ่มต้นเป็นตัวเลือกแรก ผู้ใช้เลือกตัวอื่นได้ และ reset เมื่อรายการตัวเลือกเปลี่ยน `computed` เป็นแบบอ่านอย่างเดียว และ `signal` ธรรมดาไม่ reset `linkedSignal` ทำได้ทั้งสองอย่าง",
      )},
      { code: `options = signal(["Standard", "Express"]);
selected = linkedSignal(() => this.options()[0]);   // starts as "Standard"

this.selected.set("Express");                       // user picks: "Express"
this.options.set(["Pickup", "Courier"]);            // source changed → selected is "Pickup" again` },
      { h: L("Where signals fit", "signal เหมาะกับตรงไหน") },
      { list: [
        L("**Local UI state** (open/closed, current tab, form draft): a `signal` in the component.", "**state ของ UI ภายใน** (เปิด/ปิด, แท็บปัจจุบัน, ร่างของ form): `signal` ใน component"),
        L("**Shared state** (cart, current user): a `signal` inside a service, exposed read-only with `asReadonly()`.", "**state ที่ใช้ร่วมกัน** (ตะกร้า, ผู้ใช้ปัจจุบัน): `signal` ใน service แล้วเปิดให้อ่านอย่างเดียวด้วย `asReadonly()`"),
        L("**Streams over time** (keystrokes, websockets, cancelling HTTP calls): RxJS, converted to a signal at the end with `toSignal`.", "**stream ตามเวลา** (การกดแป้น, websocket, การยกเลิก HTTP): ใช้ RxJS แล้วแปลงเป็น signal ตอนท้ายด้วย `toSignal`"),
      ]},
      { tip: L(
        "In templates, always call the signal: `{{ count() }}`. Writing `{{ count }}` prints the function itself, something like `[Signal: 0]`, which is a classic beginner bug.",
        "ใน template ต้องเรียก signal เสมอ: `{{ count() }}` ถ้าเขียน `{{ count }}` จะพิมพ์ตัว function ออกมา ประมาณ `[Signal: 0]` ซึ่งเป็นบั๊กคลาสสิกของมือใหม่",
      )},
      { summary: [
        L("`signal(v)`: read with `s()`, change with `set` / `update`; replace arrays and objects.", "`signal(v)`: อ่านด้วย `s()`, เปลี่ยนด้วย `set` / `update` และสร้าง array/object ใหม่"),
        L("`computed` = derived, lazy, memoised, read-only.", "`computed` = ค่าที่คำนวณต่อ, lazy, จำผลไว้ และอ่านอย่างเดียว"),
        L("`effect` only for side effects (storage, logging, external libraries).", "`effect` สำหรับ side effect เท่านั้น (storage, log, library ภายนอก)"),
        L("`linkedSignal` = writable value that resets when its source changes.", "`linkedSignal` = ค่าที่เขียนได้และ reset เมื่อ source เปลี่ยน"),
      ]},
    ],
  },
  {
    section: STATE,
    title: L("Services and dependency injection", "Service และ dependency injection"),
    blocks: [
      { p: L(
        "Components should focus on display. Logic that is shared between components, or that talks to a server, belongs in a **service**: a plain class that Angular creates and hands to whoever needs it. That hand-off is called **dependency injection** (DI). This lesson explains why DI exists, then how to write, provide and inject services.",
        "component ควรเน้นที่การแสดงผล logic ที่ใช้ร่วมกันระหว่าง component หรือที่คุยกับ server ควรอยู่ใน **service** ซึ่งเป็น class ธรรมดาที่ Angular สร้างให้และส่งให้ใครก็ตามที่ต้องการ การส่งต่อนั้นเรียกว่า **dependency injection** (DI) บทนี้อธิบายว่าทำไมต้องมี DI แล้วจึงสอนวิธีเขียน, provide และ inject service",
      )},
      { h: L("Why not just use `new`?", "ทำไมไม่ใช้ `new` ไปเลย?") },
      { p: L(
        "A **dependency** is an object your code needs to do its job, like `CartService` needing `HttpClient`. If every component wrote `new CartService(new HttpClient(...))`, each would get its **own** cart (so the header and the checkout page would disagree), each would need to know how to build `HttpClient`, and tests couldn't swap in a fake. With DI, a component just says 'I need a `CartService`', and Angular's **injector** decides which instance to give it.",
        "**dependency** คือ object ที่โค้ดต้องใช้ในการทำงาน เช่น `CartService` ต้องใช้ `HttpClient` ถ้าทุก component เขียน `new CartService(new HttpClient(...))` แต่ละตัวจะได้ตะกร้า **ของตัวเอง** (header กับหน้า checkout จึงเห็นไม่ตรงกัน) แต่ละตัวต้องรู้วิธีสร้าง `HttpClient` และ test จะสลับเป็นของปลอมไม่ได้ เมื่อใช้ DI component แค่บอกว่า 'ฉันต้องการ `CartService`' แล้ว **injector** ของ Angular จะตัดสินว่าจะให้ instance ไหน",
      )},
      { h: L("Writing a service", "การเขียน service") },
      { code: `// cart.service.ts
import { Injectable, signal, computed } from "@angular/core";

@Injectable({ providedIn: "root" })          // one shared instance for the whole app
export class CartService {
  private readonly _items = signal<CartItem[]>([]);
  readonly items = this._items.asReadonly();   // others can read, not write
  readonly count = computed(() => this._items().reduce((n, i) => n + i.qty, 0));

  add(product: Product) {
    this._items.update((list) => {
      const found = list.find((i) => i.id === product.id);
      return found
        ? list.map((i) => (i.id === product.id ? { ...i, qty: i.qty + 1 } : i))
        : [...list, { id: product.id, name: product.name, qty: 1 }];
    });
  }
}` },
      { p: L(
        "`@Injectable({ providedIn: \"root\" })` registers the service with the **root injector**, so the whole app shares one instance (a **singleton**). Angular creates it the first time someone asks for it, and if nothing ever uses it, it is removed from the bundle (**tree-shaking**). The private writable signal plus a public read-only view means only the service can change the cart, which keeps changes in one place.",
        "`@Injectable({ providedIn: \"root\" })` ลงทะเบียน service กับ **root injector** ทั้ง app จึงใช้ instance เดียวกัน (**singleton**) Angular สร้างมันครั้งแรกเมื่อมีคนขอ และถ้าไม่มีใครใช้เลย มันจะถูกตัดออกจาก bundle (**tree-shaking**) การมี signal ที่เขียนได้แบบ private คู่กับมุมมองแบบอ่านอย่างเดียวที่เป็น public ทำให้มีแค่ service ที่เปลี่ยนตะกร้าได้ การเปลี่ยนแปลงจึงอยู่ในที่เดียว",
      )},
      { h: L("Injecting with inject()", "การ inject ด้วย inject()") },
      { code: `// header.ts
@Component({
  selector: "app-header",
  template: \`<a routerLink="/cart">Cart ({{ cart.count() }})</a>\`,
})
export class Header {
  protected cart = inject(CartService);     // the same instance the product page uses
}

// product-page.ts
export class ProductPage {
  private cart = inject(CartService);
  buy(p: Product) { this.cart.add(p); }     // the header's count updates automatically
}` },
      { p: L(
        "Trace it: `ProductPage` asks for `CartService`. The root injector has none yet, so it creates one. `Header` asks too and gets the **same** object. When `buy()` calls `add()`, the `_items` signal changes, `count` recomputes, and the header's text updates, even though the two components never talk to each other directly.",
        "ไล่ดู: `ProductPage` ขอ `CartService` root injector ยังไม่มี จึงสร้างขึ้นหนึ่งตัว `Header` ขอบ้างและได้ object **ตัวเดียวกัน** เมื่อ `buy()` เรียก `add()` signal `_items` เปลี่ยน `count` คำนวณใหม่ และข้อความใน header อัปเดต แม้ทั้งสอง component ไม่เคยคุยกันโดยตรง",
      )},
      { p: L(
        "`inject()` must be called in an **injection context**: a field initializer, a constructor, or a function Angular runs for you (guards, interceptors, resolvers). Calling it later, such as inside a click handler or `setTimeout`, throws an error. Older code uses constructor parameters, `constructor(private cart: CartService) {}`, which does the same thing.",
        "`inject()` ต้องถูกเรียกใน **injection context** คือตอนกำหนดค่า field, ใน constructor หรือใน function ที่ Angular รันให้ (guard, interceptor, resolver) ถ้าเรียกทีหลัง เช่น ใน click handler หรือ `setTimeout` จะเกิด error โค้ดเก่าใช้ parameter ของ constructor `constructor(private cart: CartService) {}` ซึ่งทำงานแบบเดียวกัน",
      )},
      { h: L("Injector hierarchy: one per app or one per component", "ลำดับชั้นของ injector: หนึ่งตัวต่อ app หรือหนึ่งตัวต่อ component") },
      { p: L(
        "Injectors form a tree that mirrors the component tree. When a component asks for something, Angular looks in the component's own injector, then its parent's, and so on up to the root. If you list a service in a component's `providers`, that component and its children get a **new, separate** instance, which is destroyed with the component.",
        "injector เรียงเป็น tree ที่สะท้อน component tree เมื่อ component ขออะไร Angular จะหาใน injector ของ component นั้นก่อน แล้วไปที่ของ parent ไล่ขึ้นไปจนถึง root ถ้าใส่ service ใน `providers` ของ component นั้นกับลูกของมันจะได้ instance **ใหม่แยกต่างหาก** ซึ่งถูกทำลายพร้อม component",
      )},
      { code: `@Injectable()                                   // no providedIn: must be provided somewhere
export class EditorState { draft = signal(""); }

@Component({
  selector: "app-editor",
  providers: [EditorState],                     // each <app-editor> gets its own EditorState
  template: \`<textarea [value]="state.draft()"></textarea>\`,
})
export class Editor { state = inject(EditorState); }` },
      { h: L("Injection tokens for non-class values", "Injection token สำหรับค่าที่ไม่ใช่ class") },
      { p: L(
        "To inject a plain value, like an API base URL or a config object, create an `InjectionToken` and provide a value for it. Tests can provide a different value.",
        "ถ้าจะ inject ค่าธรรมดา เช่น base URL ของ API หรือ object ของ config ให้สร้าง `InjectionToken` แล้ว provide ค่าให้มัน test ก็ provide ค่าอื่นได้",
      )},
      { code: `export const API_URL = new InjectionToken<string>("API_URL");

// app.config.ts
providers: [{ provide: API_URL, useValue: "https://api.shop.dev" }]

// anywhere
private baseUrl = inject(API_URL);` },
      { warn: L(
        "Putting a service in a component's `providers` by accident is a common bug: you expected shared state, but each component got its own copy, so updates in one place don't show up in another. For app-wide state, use `providedIn: \"root\"` and don't list it in `providers`.",
        "การเผลอใส่ service ใน `providers` ของ component เป็นบั๊กที่พบบ่อย คาดว่าจะได้ state ที่ใช้ร่วมกัน แต่แต่ละ component ได้สำเนาของตัวเอง การอัปเดตที่หนึ่งจึงไม่ไปโผล่อีกที่ สำหรับ state ทั้ง app ให้ใช้ `providedIn: \"root\"` และไม่ต้องใส่ใน `providers`",
      )},
      { summary: [
        L("Services hold shared logic and state; DI hands the right instance to whoever asks.", "service เก็บ logic และ state ที่ใช้ร่วมกัน ส่วน DI ส่ง instance ที่ถูกต้องให้ผู้ที่ขอ"),
        L("`providedIn: \"root\"` = one app-wide, tree-shakable singleton.", "`providedIn: \"root\"` = singleton ตัวเดียวทั้ง app และตัดทิ้งได้ถ้าไม่ใช้"),
        L("`inject()` only in an injection context (fields, constructor, guards, interceptors).", "`inject()` ใช้ได้เฉพาะใน injection context (field, constructor, guard, interceptor)"),
        L("Component `providers` = a separate instance per component; `InjectionToken` for plain values.", "`providers` ของ component = instance แยกต่อ component และ `InjectionToken` สำหรับค่าธรรมดา"),
      ]},
    ],
  },
  {
    section: STATE,
    title: L("HttpClient and interceptors", "HttpClient และ interceptor"),
    blocks: [
      { p: L(
        "Most apps load and save data through an HTTP API. Angular's `HttpClient` sends requests, parses JSON, and lets you plug in **interceptors**: functions that see every request and response, for adding auth tokens or handling errors in one place. This lesson shows the setup, a typical data service, error handling, and interceptors.",
        "app ส่วนใหญ่โหลดและบันทึกข้อมูลผ่าน HTTP API `HttpClient` ของ Angular ส่ง request แปลง JSON และให้เราเสียบ **interceptor** ได้ ซึ่งคือ function ที่เห็นทุก request และ response ใช้แนบ auth token หรือจัดการ error ในที่เดียว บทนี้แสดงการตั้งค่า, data service ทั่วไป, การจัดการ error และ interceptor",
      )},
      { h: L("Setup", "การตั้งค่า") },
      { code: `// app.config.ts
import { provideHttpClient, withInterceptors, withFetch } from "@angular/common/http";

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideHttpClient(withFetch(), withInterceptors([authInterceptor])),
  ],
};`, lang: "ts" },
      { h: L("A data service", "data service") },
      { code: `// todo.service.ts
import { Injectable, inject } from "@angular/core";
import { HttpClient } from "@angular/common/http";

export type Todo = { id: number; title: string; done: boolean };

@Injectable({ providedIn: "root" })
export class TodoService {
  private http = inject(HttpClient);
  private base = "/api/todos";

  list()                 { return this.http.get<Todo[]>(this.base); }                // Observable<Todo[]>
  get(id: number)        { return this.http.get<Todo>(\`\${this.base}/\${id}\`); }
  add(title: string)     { return this.http.post<Todo>(this.base, { title }); }
  toggle(t: Todo)        { return this.http.patch<Todo>(\`\${this.base}/\${t.id}\`, { done: !t.done }); }
  remove(id: number)     { return this.http.delete<void>(\`\${this.base}/\${id}\`); }
}` },
      { p: L(
        "The `<Todo[]>` after `get` is a **type hint**, not a check. Angular trusts that the server returns that shape. If the server sends something else, TypeScript won't notice at runtime, so validate important data at the boundary.",
        "`<Todo[]>` หลัง `get` เป็น **type hint** ไม่ใช่การตรวจ Angular เชื่อว่า server คืนข้อมูลหน้าตาแบบนั้น ถ้า server ส่งอย่างอื่นมา TypeScript จะไม่รู้ตอน runtime จึงควร validate ข้อมูลสำคัญที่ขอบเขต",
      )},
      { h: L("Observables are lazy", "Observable เป็นแบบ lazy") },
      { p: L(
        "`HttpClient` methods return an **Observable**, not a Promise. An Observable is a description of work that starts only when someone **subscribes**. So calling `this.todos.add(\"Milk\")` alone sends **nothing**. Something must subscribe: `.subscribe()`, the `async` pipe, `toSignal`, or `firstValueFrom` if you prefer `await`.",
        "method ของ `HttpClient` คืน **Observable** ไม่ใช่ Promise Observable คือคำอธิบายของงานที่จะเริ่มเมื่อมีคน **subscribe** เท่านั้น การเรียก `this.todos.add(\"Milk\")` อย่างเดียวจึง **ไม่ส่งอะไรเลย** ต้องมีบางอย่าง subscribe เช่น `.subscribe()`, `async` pipe, `toSignal` หรือ `firstValueFrom` ถ้าชอบใช้ `await`",
      )},
      { code: `// ❌ nothing happens: no one subscribed
this.todos.add("Milk");

// ✅ subscribe (HTTP completes by itself, so no cleanup needed)
this.todos.add("Milk").subscribe((created) => this.items.update((l) => [...l, created]));

// ✅ or with await
import { firstValueFrom } from "rxjs";
const created = await firstValueFrom(this.todos.add("Milk"));` },
      { h: L("Showing data in a component with toSignal", "แสดงข้อมูลใน component ด้วย toSignal") },
      { code: `import { toSignal } from "@angular/core/rxjs-interop";

@Component({
  selector: "app-todo-page",
  template: \`
    @for (t of todos(); track t.id) {
      <li>{{ t.title }}</li>
    } @empty {
      <li>Loading or empty…</li>
    }
  \`,
})
export class TodoPage {
  private api = inject(TodoService);
  todos = toSignal(this.api.list(), { initialValue: [] as Todo[] });   // subscribes for you
}` },
      { p: L(
        "`toSignal` subscribes immediately, gives you a signal that starts as `initialValue`, updates when the response arrives, and unsubscribes when the component is destroyed. Order of events: the component is created, the request goes out, the template renders with `[]`, the response arrives, `todos()` becomes the list, and the `@for` re-renders.",
        "`toSignal` subscribe ทันที ให้ signal ที่เริ่มจาก `initialValue` อัปเดตเมื่อ response มาถึง และ unsubscribe เมื่อ component ถูกทำลาย ลำดับเหตุการณ์: component ถูกสร้าง, request ถูกส่งออกไป, template render ด้วย `[]`, response มาถึง, `todos()` กลายเป็นรายการ แล้ว `@for` render ใหม่",
      )},
      { h: L("Handling errors", "การจัดการ error") },
      { p: L(
        "A failed request (404, 500, network down) makes the Observable **error**. If nothing handles it, the stream stops and the user sees nothing. Use `catchError` to turn the error into a safe value, and keep an error signal for the UI.",
        "request ที่ล้มเหลว (404, 500, network ล่ม) ทำให้ Observable **error** ถ้าไม่มีใครจัดการ stream จะหยุดและผู้ใช้ไม่เห็นอะไร ให้ใช้ `catchError` แปลง error เป็นค่าที่ปลอดภัย และเก็บ signal ของ error ไว้ให้ UI",
      )},
      { code: `import { catchError, of } from "rxjs";

error = signal<string | null>(null);
todos = toSignal(
  this.api.list().pipe(
    catchError((err) => {
      this.error.set("Could not load todos. Please try again.");
      return of([] as Todo[]);           // continue with an empty list
    }),
  ),
  { initialValue: [] as Todo[] },
);` },
      { h: L("Interceptors", "Interceptor") },
      { p: L(
        "An interceptor is a function `(req, next) => ...` that runs for every request. It can change the request before passing it on with `next(req)`, and can react to the response. Requests are **immutable** (they can't be changed in place), so you `clone` them with the changes you want.",
        "interceptor คือ function `(req, next) => ...` ที่รันกับทุก request มันแก้ request ได้ก่อนส่งต่อด้วย `next(req)` และตอบสนองต่อ response ได้ request เป็นแบบ **immutable** (แก้ในที่เดิมไม่ได้) จึงต้อง `clone` พร้อมสิ่งที่อยากเปลี่ยน",
      )},
      { code: `// auth.interceptor.ts
import { HttpInterceptorFn, HttpErrorResponse } from "@angular/common/http";
import { catchError, throwError } from "rxjs";

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token = inject(AuthService).token();                    // 1. read the token
  const authReq = token
    ? req.clone({ setHeaders: { Authorization: \`Bearer \${token}\` } })   // 2. copy + add header
    : req;
  return next(authReq).pipe(                                    // 3. send it on
    catchError((err: HttpErrorResponse) => {
      if (err.status === 401) inject(Router).navigate(["/login"]);  // 4. expired session
      return throwError(() => err);                             // 5. let callers see it too
    }),
  );
};` },
      { warn: L(
        "Calling `inject()` inside `catchError` like above only works because Angular runs interceptors in an injection context and the callback runs synchronously in that call. To be safe, inject everything at the top of the interceptor: `const router = inject(Router);` then use `router` later.",
        "การเรียก `inject()` ใน `catchError` แบบข้างบนใช้ได้เพราะ Angular รัน interceptor ใน injection context และ callback รันแบบ synchronous ในการเรียกนั้น เพื่อความปลอดภัยให้ inject ทุกอย่างไว้ด้านบนของ interceptor เช่น `const router = inject(Router);` แล้วค่อยใช้ `router` ทีหลัง",
      )},
      { tip: L(
        "Keep components free of URLs and HTTP details. Components call `todoService.list()`; only the service knows the endpoint. When the API changes, you edit one file.",
        "อย่าให้ component รู้ URL และรายละเอียดของ HTTP component เรียก `todoService.list()` มีแค่ service ที่รู้ endpoint เมื่อ API เปลี่ยน ก็แก้แค่ไฟล์เดียว",
      )},
      { summary: [
        L("`provideHttpClient(withInterceptors([...]))` in `app.config.ts`.", "`provideHttpClient(withInterceptors([...]))` ใน `app.config.ts`"),
        L("HttpClient returns lazy Observables: no subscribe, no request.", "HttpClient คืน Observable แบบ lazy: ไม่ subscribe ก็ไม่มี request"),
        L("`toSignal(obs, { initialValue })` for templates; `catchError` to recover.", "`toSignal(obs, { initialValue })` สำหรับ template และ `catchError` เพื่อกู้คืนจาก error"),
        L("Interceptors add tokens and global error handling; `clone` to modify a request.", "interceptor เพิ่ม token และจัดการ error รวม ต้อง `clone` เพื่อแก้ request"),
      ]},
    ],
  },
  {
    section: STATE,
    title: L("RxJS essentials", "RxJS ที่ต้องรู้"),
    blocks: [
      { p: L(
        "RxJS is the library Angular uses for **streams**: values that arrive over time, such as keystrokes, HTTP responses or router events. An **Observable** is like an array that arrives slowly, and **operators** are like array methods (`map`, `filter`) that work on it. Signals now cover most local state, but HTTP and user-input streams still use RxJS, and interviewers almost always ask about `switchMap`.",
        "RxJS คือ library ที่ Angular ใช้กับ **stream** คือค่าที่มาตามเวลา เช่น การกดแป้นพิมพ์, HTTP response, event ของ router **Observable** เหมือน array ที่ค่อยๆ มาถึง และ **operator** เหมือน method ของ array (`map`, `filter`) ที่ใช้กับมัน ปัจจุบัน signal ครอบคลุม state ภายในส่วนใหญ่แล้ว แต่ stream ของ HTTP และ input จากผู้ใช้ยังใช้ RxJS และผู้สัมภาษณ์แทบจะถามเรื่อง `switchMap` ทุกครั้ง",
      )},
      { h: L("Observable, subscribe, pipe", "Observable, subscribe, pipe") },
      { code: `import { of, interval, map, filter, take } from "rxjs";

of(1, 2, 3, 4)                         // emits 1, 2, 3, 4 then completes
  .pipe(
    filter((n) => n % 2 === 0),        // 2, 4
    map((n) => n * 10),                // 20, 40
  )
  .subscribe((v) => console.log(v));   // logs 20 then 40

interval(1000).pipe(take(3))           // 0, 1, 2 (one per second) then completes
  .subscribe({ next: console.log, complete: () => console.log("done") });`, lang: "ts" },
      { list: [
        L("**`subscribe`** starts the stream. You can pass `next` (each value), `error` and `complete` callbacks.", "**`subscribe`** เริ่ม stream ส่ง callback `next` (แต่ละค่า), `error` และ `complete` ได้"),
        L("**`pipe(op1, op2, …)`** chains operators. Each operator takes an Observable and returns a new one, like an assembly line.", "**`pipe(op1, op2, …)`** ต่อ operator เป็นสาย แต่ละ operator รับ Observable แล้วคืนตัวใหม่ เหมือนสายพานการผลิต"),
        L("An Observable can emit many values, then **complete** (finish normally) or **error** (finish with a failure). After either, it emits nothing more.", "Observable ส่งค่าได้หลายครั้ง แล้วจึง **complete** (จบปกติ) หรือ **error** (จบด้วยความล้มเหลว) หลังจากนั้นจะไม่ส่งอะไรอีก"),
      ]},
      { h: L("A search-as-you-type pipeline", "Pipeline สำหรับค้นหาขณะพิมพ์") },
      { p: L(
        "This is the classic RxJS example, and each operator solves a real problem. Without them, typing \"angular\" would fire seven requests, and the responses could come back out of order and show results for \"angu\" after \"angular\".",
        "นี่คือตัวอย่าง RxJS คลาสสิก และแต่ละ operator แก้ปัญหาจริงหนึ่งข้อ ถ้าไม่มี operator เหล่านี้ การพิมพ์คำว่า \"angular\" จะยิง request 7 ครั้ง และ response อาจกลับมาผิดลำดับจนแสดงผลของ \"angu\" หลังจากผลของ \"angular\"",
      )},
      { code: `search = new FormControl("");

results$ = this.search.valueChanges.pipe(
  debounceTime(300),                          // 1. wait until typing pauses for 300 ms
  distinctUntilChanged(),                     // 2. skip if the text didn't actually change
  filter((q) => (q ?? "").length > 1),        // 3. ignore one-letter queries
  switchMap((q) => this.api.search(q!)),      // 4. cancel the previous request, start a new one
  catchError(() => of([])),                   // 5. on error, show nothing instead of breaking
);

results = toSignal(this.results$, { initialValue: [] });` },
      { p: L(
        "Trace typing \"ng\" quickly then pausing: 'n' arrives, debounce starts a 300 ms timer. 'ng' arrives 100 ms later, the timer restarts. 300 ms of silence passes, so 'ng' goes through. It differs from the last value, it's longer than 1, so `switchMap` calls the API. If the user types 'ngx' while that request is in flight, `switchMap` **unsubscribes** from the 'ng' request (the browser cancels it) and starts 'ngx'. Only the latest results ever reach the screen.",
        "ลองไล่การพิมพ์ \"ng\" เร็วๆ แล้วหยุด: 'n' มาถึง debounce เริ่มจับเวลา 300 ms 'ng' มาถึงหลังจากนั้น 100 ms ตัวจับเวลาเริ่มใหม่ ผ่านไป 300 ms ไม่มีการพิมพ์ 'ng' จึงผ่านไปได้ มันต่างจากค่าก่อนและยาวกว่า 1 ตัวอักษร `switchMap` จึงเรียก API ถ้าผู้ใช้พิมพ์ 'ngx' ระหว่างที่ request นั้นยังไม่เสร็จ `switchMap` จะ **unsubscribe** จาก request ของ 'ng' (browser ยกเลิกมัน) แล้วเริ่ม 'ngx' มีแค่ผลล่าสุดเท่านั้นที่ไปถึงหน้าจอ",
      )},
      { h: L("The four flattening operators", "operator สำหรับ flatten ทั้งสี่ตัว") },
      { p: L(
        "When each value triggers another async call (an 'inner' Observable), you must decide what happens if a new value arrives while the previous call is still running. That decision is the only difference between these four operators, and choosing wrong causes real bugs.",
        "เมื่อแต่ละค่าทำให้เกิดการเรียก async อีกครั้ง (Observable 'ด้านใน') เราต้องตัดสินใจว่าจะทำอย่างไรถ้ามีค่าใหม่มาขณะที่การเรียกก่อนหน้ายังไม่เสร็จ การตัดสินใจนี้คือความต่างเดียวของ operator ทั้งสี่ตัว และการเลือกผิดทำให้เกิดบั๊กจริง",
      )},
      { list: [
        L("**switchMap:** cancel the old call, keep only the newest. Use it for search, autocomplete and loading data for the current route parameter.", "**switchMap:** ยกเลิกตัวเก่า เก็บแค่ตัวล่าสุด ใช้กับการค้นหา, autocomplete และการโหลดข้อมูลตาม parameter ของ route ปัจจุบัน"),
        L("**mergeMap:** run all calls at the same time. Use it for independent work like uploading several files.", "**mergeMap:** รันทุกตัวพร้อมกัน ใช้กับงานที่ไม่ขึ้นต่อกัน เช่นอัปโหลดหลายไฟล์"),
        L("**concatMap:** queue them and run one after another, in order. Use it when order matters, such as saving a sequence of edits.", "**concatMap:** เข้าคิวและรันทีละตัวตามลำดับ ใช้เมื่อลำดับสำคัญ เช่นบันทึกการแก้ไขที่ต่อเนื่องกัน"),
        L("**exhaustMap:** ignore new values while one is running. Use it for a login or payment button someone clicks five times.", "**exhaustMap:** ไม่สนค่าใหม่ระหว่างที่ตัวหนึ่งกำลังทำงาน ใช้กับปุ่ม login หรือปุ่มจ่ายเงินที่มีคนกดห้าครั้ง"),
      ]},
      { code: `// clicks: A ... B (while A's request is still running) ... C (after both finish)
switchMap   → A cancelled, B runs, C runs
mergeMap    → A and B run in parallel, then C
concatMap   → A, then B (waits), then C
exhaustMap  → A runs, B ignored, C runs`, lang: "text" },
      { h: L("Subscribing without leaks", "การ subscribe โดยไม่รั่ว") },
      { p: L(
        "A subscription keeps running until the Observable completes or you unsubscribe. HTTP calls complete by themselves after one response, but `valueChanges`, router events, `interval` and websockets never complete. If a component subscribes to one manually and is then destroyed, the subscription keeps running: a **memory leak**, and sometimes duplicate work. There are three safe options.",
        "subscription ทำงานไปเรื่อยๆ จนกว่า Observable จะ complete หรือเรา unsubscribe การเรียก HTTP complete เองหลังได้ response หนึ่งครั้ง แต่ `valueChanges`, event ของ router, `interval` และ websocket ไม่มีวัน complete ถ้า component subscribe มันเองแล้วถูกทำลาย subscription จะยังทำงานอยู่ นี่คือ **memory รั่ว** และบางทีก็ทำงานซ้ำ มีวิธีที่ปลอดภัย 3 วิธี",
      )},
      { code: `<!-- 1. async pipe: subscribes and unsubscribes automatically (import AsyncPipe) -->
@for (r of results$ | async; track r.id) { <li>{{ r.name }}</li> }

// 2. toSignal: same, but gives you a signal
results = toSignal(this.results$, { initialValue: [] });

// 3. takeUntilDestroyed: when you really must .subscribe() (call it in an injection context)
this.route.paramMap.pipe(takeUntilDestroyed()).subscribe((p) => this.load(p.get("id")!));`, lang: "ts" },
      { warn: L(
        "A bare `.subscribe()` on a never-ending stream with no cleanup is the most common Angular code-review comment. Also avoid nesting `subscribe` inside `subscribe`; use `switchMap` (or one of its siblings) to chain dependent calls.",
        "`.subscribe()` เปล่าๆ กับ stream ที่ไม่มีวันจบและไม่มี cleanup คือคอมเมนต์ใน code review ที่พบบ่อยที่สุดของ Angular และอย่าซ้อน `subscribe` ใน `subscribe` ให้ใช้ `switchMap` (หรือ operator พี่น้องของมัน) เพื่อต่อการเรียกที่ขึ้นต่อกัน",
      )},
      { tip: L(
        "By convention, variables holding Observables end with `$` (`results$`). It tells readers 'this needs subscribing'.",
        "ตามธรรมเนียม ตัวแปรที่เก็บ Observable จะลงท้ายด้วย `$` (`results$`) เพื่อบอกผู้อ่านว่า 'ตัวนี้ต้อง subscribe'",
      )},
      { summary: [
        L("Observable = values over time; nothing happens until `subscribe`; operators go in `pipe()`.", "Observable = ค่าที่มาตามเวลา ไม่มีอะไรเกิดจนกว่าจะ `subscribe` และ operator อยู่ใน `pipe()`"),
        L("Search = debounceTime + distinctUntilChanged + switchMap + catchError.", "การค้นหา = debounceTime + distinctUntilChanged + switchMap + catchError"),
        L("switch = latest only · merge = all at once · concat = in order · exhaust = ignore while busy.", "switch = ตัวล่าสุดเท่านั้น · merge = พร้อมกันทั้งหมด · concat = ตามลำดับ · exhaust = ไม่สนตัวใหม่ระหว่างที่ทำงาน"),
        L("Use the async pipe, `toSignal` or `takeUntilDestroyed` to avoid leaks.", "ใช้ async pipe, `toSignal` หรือ `takeUntilDestroyed` เพื่อเลี่ยง memory รั่ว"),
      ]},
    ],
  },
  {
    section: APP,
    title: L("Routing, lazy loading and guards", "Routing, lazy loading และ guard"),
    blocks: [
      { p: L(
        "An Angular app is a **single-page application** (SPA): the browser loads one HTML page, and Angular swaps components when the URL changes, without asking the server for a new page. The **router** maps URLs to components, handles links and the back button, loads page code only when needed, and can block navigation with **guards**.",
        "app ของ Angular เป็น **single-page application** (SPA) คือ browser โหลดหน้า HTML หน้าเดียว แล้ว Angular สลับ component เมื่อ URL เปลี่ยน โดยไม่ต้องขอหน้าใหม่จาก server **router** จับคู่ URL กับ component จัดการลิงก์และปุ่มย้อนกลับ โหลดโค้ดของหน้าเมื่อจำเป็นเท่านั้น และกันการนำทางได้ด้วย **guard**",
      )},
      { h: L("Defining routes", "การกำหนด route") },
      { p: L(
        "Routes are an array of objects. Each object matches a `path` to a component. The router checks them **in order** and uses the first match, so put specific paths before general ones. `**` matches anything and must come last.",
        "route คือ array ของ object แต่ละ object จับคู่ `path` กับ component router ตรวจ **ตามลำดับ** และใช้ตัวแรกที่ตรง จึงต้องวาง path ที่เฉพาะเจาะจงก่อน path ทั่วไป `**` จับทุกอย่างและต้องอยู่ท้ายสุด",
      )},
      { code: `// app.routes.ts
import { Routes } from "@angular/router";

export const routes: Routes = [
  { path: "", component: HomePage },                                     // /
  { path: "products", component: ProductListPage },                      // /products
  { path: "products/:id",                                                // /products/42
    loadComponent: () => import("./product-detail").then((m) => m.ProductDetail) },
  { path: "admin", canActivate: [authGuard],
    loadChildren: () => import("./admin/admin.routes").then((m) => m.ADMIN_ROUTES) },
  { path: "old-shop", redirectTo: "products" },
  { path: "**", component: NotFoundPage },                               // anything else
];

// app.config.ts
provideRouter(routes, withComponentInputBinding())`, lang: "ts" },
      { h: L("Where the page appears: <router-outlet>", "หน้าเว็บไปแสดงที่ไหน: <router-outlet>") },
      { code: `// app.ts (root component)
@Component({
  selector: "app-root",
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: \`
    <nav>
      <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }">Home</a>
      <a routerLink="/products" routerLinkActive="active">Products</a>
    </nav>
    <router-outlet />          <!-- the matched page component renders here -->
  \`,
})
export class App {}`, lang: "ts" },
      { p: L(
        "Trace a click on 'Products'. `routerLink` prevents the normal page load and tells the router to go to `/products`. The router finds the `products` route, creates `ProductListPage`, and renders it inside `<router-outlet>`. The nav stays where it is. `routerLinkActive` adds the `active` class to the link whose URL matches, so you can highlight it. Use `routerLink` instead of `href` for internal links; `href` would reload the whole app.",
        "ไล่การคลิก 'Products' `routerLink` กันการโหลดหน้าแบบปกติ และบอก router ให้ไปที่ `/products` router หา route `products` สร้าง `ProductListPage` แล้ว render ใน `<router-outlet>` ส่วน nav ยังอยู่ที่เดิม `routerLinkActive` เพิ่ม class `active` ให้ลิงก์ที่ URL ตรงกัน จึงไฮไลต์ได้ ให้ใช้ `routerLink` แทน `href` สำหรับลิงก์ภายใน เพราะ `href` จะโหลดทั้ง app ใหม่",
      )},
      { h: L("Route parameters as inputs", "parameter ของ route เป็น input") },
      { p: L(
        "With `withComponentInputBinding()` enabled, a route parameter like `:id` (and query parameters) arrive directly as component **inputs** with the same name. Combined with a `computed` or `toObservable` + `switchMap`, the page reloads data whenever the id changes, even when Angular reuses the same component instance (for example, going from `/products/1` to `/products/2`).",
        "เมื่อเปิด `withComponentInputBinding()` parameter ของ route อย่าง `:id` (และ query parameter) จะเข้ามาเป็น **input** ของ component ที่ชื่อเดียวกันโดยตรง เมื่อใช้ร่วมกับ `computed` หรือ `toObservable` + `switchMap` หน้าเว็บจะโหลดข้อมูลใหม่ทุกครั้งที่ id เปลี่ยน แม้ Angular จะใช้ instance ของ component เดิมซ้ำ (เช่น จาก `/products/1` ไป `/products/2`)",
      )},
      { code: `// product-detail.ts  →  /products/42
import { toObservable, toSignal } from "@angular/core/rxjs-interop";
import { switchMap } from "rxjs";

export class ProductDetail {
  id = input.required<string>();                 // "42", from the URL
  private api = inject(ProductService);

  product = toSignal(
    toObservable(this.id).pipe(switchMap((id) => this.api.get(Number(id)))),
  );                                             // reloads when id changes, cancels old calls
}` },
      { h: L("Navigating from code", "การนำทางจากโค้ด") },
      { code: `private router = inject(Router);

save() {
  this.api.save(this.form.getRawValue()).subscribe(() => {
    this.router.navigate(["/products", 42]);                  // → /products/42
    // this.router.navigate(["/products"], { queryParams: { page: 2 } });  → /products?page=2
  });
}` },
      { h: L("Lazy loading", "Lazy loading") },
      { p: L(
        "`loadComponent` and `loadChildren` take a function that dynamically `import()`s the file. The build tool puts that code in a separate chunk, downloaded only the first time someone visits the route. The admin area's code isn't downloaded by customers who never open it, which makes the first load faster.",
        "`loadComponent` และ `loadChildren` รับ function ที่ `import()` ไฟล์แบบ dynamic เครื่องมือ build จะแยกโค้ดนั้นเป็น chunk ต่างหาก ซึ่งถูกดาวน์โหลดครั้งแรกเมื่อมีคนเข้า route นั้น โค้ดของส่วน admin จึงไม่ถูกดาวน์โหลดโดยลูกค้าที่ไม่เคยเปิดมัน การโหลดครั้งแรกจึงเร็วขึ้น",
      )},
      { h: L("Guards", "Guard") },
      { p: L(
        "A **guard** is a function the router calls before activating a route. It returns `true` to allow navigation, `false` to block it, or a `UrlTree` to redirect somewhere else. It may also return an Observable or Promise of those. `canActivate` protects a route; `canMatch` decides whether a route config is even considered (useful to hide lazy routes from users without access); `canDeactivate` can warn about unsaved changes when leaving.",
        "**guard** คือ function ที่ router เรียกก่อนเปิด route มันคืน `true` เพื่ออนุญาต, `false` เพื่อกัน หรือ `UrlTree` เพื่อ redirect ไปที่อื่น หรือคืน Observable หรือ Promise ของค่าเหล่านั้นก็ได้ `canActivate` ป้องกัน route, `canMatch` ตัดสินว่าจะพิจารณา route นั้นหรือไม่ (มีประโยชน์ในการซ่อน lazy route จากผู้ใช้ที่ไม่มีสิทธิ์) และ `canDeactivate` เตือนเรื่องการแก้ไขที่ยังไม่บันทึกตอนออกจากหน้าได้",
      )},
      { code: `// auth.guard.ts
import { CanActivateFn, Router } from "@angular/router";

export const authGuard: CanActivateFn = (route, state) => {
  const auth = inject(AuthService);
  const router = inject(Router);
  if (auth.isLoggedIn()) return true;                                        // allow
  return router.createUrlTree(["/login"], { queryParams: { next: state.url } });  // redirect
};` },
      { warn: L(
        "Guards run in the browser, and anyone can change browser code. A guard improves the user experience; it does not protect data. The server API must check permissions on every request.",
        "guard รันใน browser และใครก็แก้โค้ดใน browser ได้ guard ช่วยเรื่องประสบการณ์ผู้ใช้ แต่ไม่ได้ป้องกันข้อมูล API ฝั่ง server ต้องตรวจสิทธิ์ทุก request",
      )},
      { tip: L(
        "Return a `UrlTree` instead of calling `router.navigate()` inside a guard and returning `false`. The router handles the redirect cleanly, and it's easier to test.",
        "ให้คืน `UrlTree` แทนการเรียก `router.navigate()` ใน guard แล้วคืน `false` router จะจัดการ redirect ได้เรียบร้อยกว่าและทดสอบง่ายกว่า",
      )},
      { summary: [
        L("Routes are checked in order; `**` last; pages render in `<router-outlet>`.", "route ถูกตรวจตามลำดับ, `**` อยู่ท้ายสุด และหน้าเว็บ render ใน `<router-outlet>`"),
        L("`routerLink` / `routerLinkActive` for links; `Router.navigate` from code.", "`routerLink` / `routerLinkActive` สำหรับลิงก์ และ `Router.navigate` จากโค้ด"),
        L("`withComponentInputBinding()` turns `:id` into an input; `loadComponent`/`loadChildren` lazy-load.", "`withComponentInputBinding()` เปลี่ยน `:id` เป็น input และ `loadComponent`/`loadChildren` ทำ lazy-load"),
        L("Functional guards return true, false or a UrlTree; the server still checks permissions.", "guard แบบ function คืน true, false หรือ UrlTree และ server ยังต้องตรวจสิทธิ์"),
      ]},
    ],
  },
  {
    section: APP,
    title: L("Reactive forms", "Reactive form"),
    blocks: [
      { p: L(
        "Forms look simple but have a lot of state: the current value of each field, whether it is valid, whether the user has touched it, and whether the whole form can be submitted. Angular has two form systems. **Template-driven forms** (`ngModel`) put the logic in the HTML and are quick for tiny forms. **Reactive forms** define the form's structure and rules in TypeScript, which makes them typed, testable and easy to build dynamically. This lesson uses reactive forms.",
        "form ดูเหมือนง่ายแต่มี state เยอะ ทั้งค่าปัจจุบันของแต่ละช่อง ถูกต้องหรือไม่ ผู้ใช้แตะช่องนั้นแล้วหรือยัง และทั้ง form submit ได้หรือไม่ Angular มีระบบ form สองแบบ **Template-driven form** (`ngModel`) วาง logic ไว้ใน HTML และเร็วสำหรับ form เล็กๆ **Reactive form** กำหนดโครงสร้างและกฎของ form ใน TypeScript จึงมี type ทดสอบได้ และสร้างแบบ dynamic ได้ง่าย บทนี้ใช้ reactive form",
      )},
      { h: L("The building blocks", "ชิ้นส่วนพื้นฐาน") },
      { list: [
        L("**`FormControl`**: one field. Holds a value, validators and status flags.", "**`FormControl`**: ช่องเดียว เก็บค่า, validator และสถานะต่างๆ"),
        L("**`FormGroup`**: a named set of controls, like an object. Valid only when every child is valid.", "**`FormGroup`**: ชุดของ control ที่มีชื่อ เหมือน object จะ valid เมื่อลูกทุกตัว valid"),
        L("**`FormArray`**: a list of controls that can grow and shrink, such as several phone numbers.", "**`FormArray`**: รายการของ control ที่เพิ่มลดได้ เช่น เบอร์โทรหลายเบอร์"),
        L("**Status flags**: `valid`/`invalid`, `touched` (the user focused and left the field), `dirty` (the user changed the value), `pending` (an async validator is running).", "**สถานะ**: `valid`/`invalid`, `touched` (ผู้ใช้ focus แล้วออกจากช่อง), `dirty` (ผู้ใช้เปลี่ยนค่า), `pending` (validator แบบ async กำลังทำงาน)"),
      ]},
      { h: L("A login form", "form สำหรับ login") },
      { code: `// login.ts
import { ReactiveFormsModule, FormBuilder, Validators } from "@angular/forms";

@Component({
  selector: "app-login",
  imports: [ReactiveFormsModule],
  templateUrl: "./login.html",
})
export class Login {
  private fb = inject(FormBuilder).nonNullable;      // reset() returns to "" not null
  private auth = inject(AuthService);

  form = this.fb.group({
    email: ["", [Validators.required, Validators.email]],
    password: ["", [Validators.required, Validators.minLength(8)]],
  });

  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();                  // show every error at once
      return;
    }
    this.auth.login(this.form.getRawValue());        // { email: string; password: string }
  }
}` },
      { code: `<!-- login.html -->
<form [formGroup]="form" (ngSubmit)="submit()">
  <label>Email <input formControlName="email" type="email" /></label>
  @if (form.controls.email.touched && form.controls.email.hasError("required")) {
    <small>Email is required</small>
  } @else if (form.controls.email.touched && form.controls.email.hasError("email")) {
    <small>Please enter a valid email</small>
  }

  <label>Password <input formControlName="password" type="password" /></label>
  @if (form.controls.password.touched && form.controls.password.hasError("minlength")) {
    <small>At least 8 characters</small>
  }

  <button type="submit">Log in</button>
</form>`, lang: "html" },
      { p: L(
        "How it connects: `[formGroup]=\"form\"` links the `<form>` to the group, and each `formControlName` links an input to a control by name. Typing in the email box updates `form.controls.email.value` immediately, and the validators run on every change. On submit, `(ngSubmit)` calls `submit()`. If anything is invalid, `markAllAsTouched()` sets every field to touched, so all the `@if` error messages appear, and nothing is sent.",
        "การเชื่อมต่อ: `[formGroup]=\"form\"` ผูก `<form>` กับ group และ `formControlName` แต่ละตัวผูก input กับ control ตามชื่อ การพิมพ์ในช่องอีเมลอัปเดต `form.controls.email.value` ทันที และ validator รันทุกครั้งที่เปลี่ยน เมื่อ submit `(ngSubmit)` เรียก `submit()` ถ้ามีช่องไหนไม่ valid `markAllAsTouched()` จะตั้งทุกช่องเป็น touched ข้อความ error ใน `@if` จึงแสดงทั้งหมด และไม่มีอะไรถูกส่งออกไป",
      )},
      { h: L("A custom validator", "validator ที่เขียนเอง") },
      { p: L(
        "A validator is a function that receives a control and returns `null` when valid, or an error object when not. A validator on a group can compare fields, such as 'password and confirm must match'.",
        "validator คือ function ที่รับ control แล้วคืน `null` เมื่อ valid หรือคืน object ของ error เมื่อไม่ valid validator ที่ใส่ใน group เปรียบเทียบหลายช่องได้ เช่น 'password กับ confirm ต้องตรงกัน'",
      )},
      { code: `import { AbstractControl, ValidationErrors, ValidatorFn } from "@angular/forms";

export const noSpaces: ValidatorFn = (c: AbstractControl): ValidationErrors | null =>
  String(c.value ?? "").includes(" ") ? { noSpaces: true } : null;

export const passwordsMatch: ValidatorFn = (g: AbstractControl) =>
  g.get("password")?.value === g.get("confirm")?.value ? null : { mismatch: true };

form = this.fb.group(
  { username: ["", [Validators.required, noSpaces]], password: [""], confirm: [""] },
  { validators: [passwordsMatch] },          // group-level validator
);
// template: @if (form.hasError("mismatch")) { <small>Passwords don't match</small> }` },
      { h: L("FormArray: a list of fields", "FormArray: รายการของช่อง") },
      { code: `form = this.fb.group({ phones: this.fb.array([this.fb.control("")]) });
get phones() { return this.form.controls.phones; }
addPhone() { this.phones.push(this.fb.control("")); }
removePhone(i: number) { this.phones.removeAt(i); }

<!-- template -->
<div formArrayName="phones">
  @for (c of phones.controls; track c; let i = $index) {
    <input [formControlName]="i" /> <button type="button" (click)="removePhone(i)">×</button>
  }
</div>
<button type="button" (click)="addPhone()">Add phone</button>`, lang: "ts" },
      { warn: L(
        "Buttons inside a `<form>` are `type=\"submit\"` by default. An 'Add phone' button without `type=\"button\"` will submit the form. Also, `form.value` skips disabled controls; use `getRawValue()` when you need every field.",
        "ปุ่มใน `<form>` เป็น `type=\"submit\"` โดยค่าเริ่มต้น ปุ่ม 'Add phone' ที่ไม่ได้ใส่ `type=\"button\"` จะ submit form และ `form.value` ข้าม control ที่ถูก disable ให้ใช้ `getRawValue()` เมื่อต้องการทุกช่อง",
      )},
      { tip: L(
        "Show errors only after `touched` (the user has left the field). Showing 'invalid email' while they're still typing the first letter is irritating. Angular 21 also introduces experimental Signal Forms; reactive forms remain the stable choice to learn first.",
        "แสดง error หลังจาก `touched` เท่านั้น (ผู้ใช้ออกจากช่องนั้นแล้ว) การแสดง 'อีเมลไม่ถูกต้อง' ตั้งแต่ผู้ใช้เพิ่งพิมพ์ตัวแรกนั้นน่ารำคาญ Angular 21 ยังเพิ่ม Signal Forms ที่ยังเป็นแบบทดลอง reactive form จึงยังเป็นตัวเลือกที่ stable ที่ควรเรียนก่อน",
      )},
      { summary: [
        L("FormControl = one field; FormGroup = object of fields; FormArray = list of fields.", "FormControl = ช่องเดียว, FormGroup = object ของช่อง, FormArray = รายการของช่อง"),
        L("Bind with `[formGroup]`, `formControlName`, `(ngSubmit)`; import `ReactiveFormsModule`.", "ผูกด้วย `[formGroup]`, `formControlName`, `(ngSubmit)` และ import `ReactiveFormsModule`"),
        L("Validators return `null` or an error object; group validators compare fields.", "validator คืน `null` หรือ object ของ error และ validator ระดับ group เปรียบเทียบหลายช่อง"),
        L("Show errors after touched; `markAllAsTouched()` on a bad submit; `getRawValue()` for typed values.", "แสดง error หลัง touched, `markAllAsTouched()` เมื่อ submit ไม่ผ่าน และ `getRawValue()` เพื่อได้ค่าที่มี type"),
      ]},
    ],
  },
  {
    section: APP,
    title: L("Change detection, lifecycle and zoneless", "Change detection, lifecycle และ zoneless"),
    blocks: [
      { p: L(
        "**Change detection** is how Angular decides when to update the screen after data changes. Understanding it explains many 'why didn't my view update?' bugs, and it's the basis of most Angular performance questions. This lesson compares the old zone.js approach, `OnPush`, and the signal-based zoneless approach, then covers lifecycle hooks.",
        "**change detection** คือวิธีที่ Angular ตัดสินว่าจะอัปเดตหน้าจอเมื่อไรหลังข้อมูลเปลี่ยน การเข้าใจเรื่องนี้อธิบายบั๊กแบบ 'ทำไม view ไม่อัปเดต?' ได้หลายตัว และเป็นพื้นฐานของคำถามเรื่อง performance ส่วนใหญ่ของ Angular บทนี้เปรียบเทียบวิธีเก่าที่ใช้ zone.js, `OnPush` และวิธี zoneless ที่ใช้ signal แล้วจึงสอน lifecycle hook",
      )},
      { h: L("The zone.js way (default in older apps)", "วิธีของ zone.js (ค่าเริ่มต้นใน app เก่า)") },
      { p: L(
        "Plain class fields don't tell anyone when they change. So Angular used a library called **zone.js**, which patches every async browser API (clicks, `setTimeout`, HTTP, promises). After **any** async event finishes, zone.js tells Angular 'something might have changed', and Angular re-checks the template bindings of **every** component from the root down. It's automatic, but in a big app most of those checks find nothing changed.",
        "field ธรรมดาของ class ไม่ได้บอกใครเมื่อมันเปลี่ยน Angular จึงใช้ library ชื่อ **zone.js** ซึ่ง patch ทุก API แบบ async ของ browser (คลิก, `setTimeout`, HTTP, promise) หลัง event async **ใดๆ** จบ zone.js จะบอก Angular ว่า 'อาจมีบางอย่างเปลี่ยน' แล้ว Angular ตรวจ binding ใน template ของ **ทุก** component ตั้งแต่ root ลงมาใหม่ มันอัตโนมัติ แต่ใน app ใหญ่ การตรวจส่วนใหญ่ไม่เจออะไรเปลี่ยนเลย",
      )},
      { h: L("OnPush: check less", "OnPush: ตรวจให้น้อยลง") },
      { p: L(
        "`ChangeDetectionStrategy.OnPush` tells Angular to skip a component (and its children) unless one of these happens: an input gets a **new reference**, an event fires inside the component, an `async` pipe emits, or a **signal** it reads in the template changes.",
        "`ChangeDetectionStrategy.OnPush` บอก Angular ให้ข้าม component นั้น (และลูกของมัน) เว้นแต่จะเกิดอย่างใดอย่างหนึ่งต่อไปนี้: input ได้ **reference ใหม่**, มี event เกิดขึ้นใน component, `async` pipe ส่งค่า หรือ **signal** ที่มันอ่านใน template เปลี่ยน",
      )},
      { code: `@Component({
  selector: "app-todo-list",
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: \`@for (t of todos(); track t.id) { <li>{{ t.title }}</li> }\`,
})
export class TodoList {
  todos = input.required<Todo[]>();
}

// parent:
this.list.push(newTodo);              // ❌ same array reference → TodoList is skipped
this.list = [...this.list, newTodo];  // ✅ new reference → TodoList updates
this.listSignal.update((l) => [...l, newTodo]);   // ✅ best: a signal with a new array` },
      { h: L("Zoneless: signals say exactly what changed", "Zoneless: signal บอกได้ชัดว่าอะไรเปลี่ยน") },
      { p: L(
        "Signals know who reads them. When a signal changes, Angular can mark just the components that use it and update them, so it no longer needs zone.js to guess. Running without zone.js is called **zoneless**. It is stable (`provideZonelessChangeDetection()`), and Angular 21 creates new projects zoneless by default. Benefits: smaller bundles, fewer unnecessary checks, and clearer reasons why a view updated.",
        "signal รู้ว่าใครอ่านมัน เมื่อ signal เปลี่ยน Angular จึงทำเครื่องหมายเฉพาะ component ที่ใช้มันแล้วอัปเดตได้ ไม่ต้องใช้ zone.js มาเดาอีก การทำงานโดยไม่มี zone.js เรียกว่า **zoneless** ซึ่ง stable แล้ว (`provideZonelessChangeDetection()`) และ Angular 21 สร้าง project ใหม่แบบ zoneless โดยค่าเริ่มต้น ข้อดี: bundle เล็กลง ตรวจโดยไม่จำเป็นน้อยลง และเห็นเหตุผลชัดเจนว่าทำไม view ถึงอัปเดต",
      )},
      { warn: L(
        "In a zoneless app, changing a plain field inside `setTimeout` or a manual `subscribe` won't update the screen, because nothing tells Angular. Store view state in signals (or use the `async` pipe), and the view updates correctly.",
        "ใน app แบบ zoneless การเปลี่ยน field ธรรมดาใน `setTimeout` หรือใน `subscribe` ที่เขียนเองจะไม่อัปเดตหน้าจอ เพราะไม่มีอะไรบอก Angular ให้เก็บ state ของ view ไว้ใน signal (หรือใช้ `async` pipe) แล้ว view จะอัปเดตอย่างถูกต้อง",
      )},
      { code: `// app.config.ts (older projects migrating to zoneless)
import { provideZonelessChangeDetection } from "@angular/core";
providers: [provideZonelessChangeDetection(), provideRouter(routes)]

// ❌ zoneless: the view never shows "done"
status = "loading";
ngOnInit() { setTimeout(() => (this.status = "done"), 1000); }

// ✅ a signal notifies Angular
status = signal("loading");
ngOnInit() { setTimeout(() => this.status.set("done"), 1000); }`, lang: "ts" },
      { h: L("Lifecycle hooks", "Lifecycle hook") },
      { p: L(
        "A component goes through stages: created, inputs set, rendered, updated, destroyed. **Lifecycle hooks** are methods Angular calls at those moments. The ones you'll actually use:",
        "component ผ่านขั้นตอนต่างๆ: ถูกสร้าง, ได้รับ input, render, อัปเดต, ถูกทำลาย **lifecycle hook** คือ method ที่ Angular เรียกในช่วงเวลาเหล่านั้น ตัวที่ใช้จริงมีดังนี้:",
      )},
      { list: [
        L("**`constructor`**: the class is created. Inject dependencies here (or in field initializers). Inputs are **not** set yet.", "**`constructor`**: class ถูกสร้าง ให้ inject dependency ที่นี่ (หรือตอนกำหนดค่า field) input **ยังไม่** ถูกตั้งค่า"),
        L("**`ngOnInit`**: called once after the first inputs are set. A good place to start loading data that depends on inputs.", "**`ngOnInit`**: ถูกเรียกครั้งเดียวหลังได้รับ input ครั้งแรก เหมาะกับการเริ่มโหลดข้อมูลที่ขึ้นกับ input"),
        L("**`ngOnChanges`**: called when an `@Input()` changes. With signal inputs you usually use `computed` instead.", "**`ngOnChanges`**: ถูกเรียกเมื่อ `@Input()` เปลี่ยน ถ้าใช้ signal input มักใช้ `computed` แทน"),
        L("**`ngAfterViewInit`**: the component's view and child components exist; safe to measure the DOM.", "**`ngAfterViewInit`**: view และ component ลูกถูกสร้างแล้ว วัดขนาด DOM ได้อย่างปลอดภัย"),
        L("**`ngOnDestroy`** or **`DestroyRef.onDestroy()`**: clean up timers, listeners and subscriptions.", "**`ngOnDestroy`** หรือ **`DestroyRef.onDestroy()`**: cleanup timer, listener และ subscription"),
        L("**`afterNextRender()`**: run code once after the next render, in the browser only. Useful for third-party DOM libraries such as charts.", "**`afterNextRender()`**: รันโค้ดครั้งเดียวหลัง render ครั้งถัดไป เฉพาะใน browser มีประโยชน์กับ library ภายนอกที่จัดการ DOM เช่นกราฟ"),
      ]},
      { code: `export class Clock implements OnInit {
  now = signal(new Date());
  private destroyRef = inject(DestroyRef);

  ngOnInit() {
    const id = setInterval(() => this.now.set(new Date()), 1000);
    this.destroyRef.onDestroy(() => clearInterval(id));   // no leak when the component goes away
  }
}` },
      { tip: L(
        "A good default for new code: signals for state, `OnPush` on every component, zoneless change detection. Then the view updates exactly when your signals change, and nothing else.",
        "ค่าเริ่มต้นที่ดีสำหรับโค้ดใหม่: ใช้ signal เก็บ state, ใส่ `OnPush` ทุก component และใช้ change detection แบบ zoneless แล้ว view จะอัปเดตตรงตามที่ signal เปลี่ยน ไม่มากไม่น้อย",
      )},
      { summary: [
        L("zone.js: after any async event, check every component. Simple but wasteful.", "zone.js: หลัง event async ใดๆ ตรวจทุก component ง่ายแต่สิ้นเปลือง"),
        L("OnPush: check only on new input references, inner events, async pipe or read signals. Replace, don't mutate.", "OnPush: ตรวจเฉพาะเมื่อ input ได้ reference ใหม่, มี event ข้างใน, async pipe หรือ signal ที่อ่านอยู่เปลี่ยน ให้สร้างใหม่ อย่าแก้ของเดิม"),
        L("Zoneless (default for new Angular 21 apps): signals drive updates; plain fields changed in timers don't.", "Zoneless (ค่าเริ่มต้นของ app ใหม่ใน Angular 21): signal เป็นตัวขับการอัปเดต ส่วน field ธรรมดาที่เปลี่ยนใน timer ไม่อัปเดต"),
        L("`ngOnInit` after inputs; `DestroyRef.onDestroy` / `ngOnDestroy` to clean up; `afterNextRender` for DOM work.", "`ngOnInit` หลังได้ input, `DestroyRef.onDestroy` / `ngOnDestroy` เพื่อ cleanup และ `afterNextRender` สำหรับงาน DOM"),
      ]},
    ],
  },
  {
    section: APP,
    title: L("Testing components and services", "การทดสอบ component และ service"),
    blocks: [
      { p: L(
        "A **unit test** checks one small piece (a service method, a component) in isolation, quickly and automatically. Angular's DI makes this easy: in a test you can hand a component a fake service instead of the real one. This lesson shows how to test a service, a component, and code that makes HTTP calls.",
        "**unit test** ตรวจชิ้นส่วนเล็กๆ หนึ่งชิ้น (method ของ service, component) แบบแยกเดี่ยว รวดเร็วและอัตโนมัติ DI ของ Angular ทำให้เรื่องนี้ง่าย เพราะใน test เราส่ง service ปลอมให้ component แทนตัวจริงได้ บทนี้แสดงวิธีทดสอบ service, component และโค้ดที่เรียก HTTP",
      )},
      { h: L("Tools", "เครื่องมือ") },
      { p: L(
        "`ng test` runs the tests. Angular 21 projects use **Vitest** as the default runner; older projects use Karma with Jasmine. The test code looks almost the same: `describe` groups tests, `it` defines one test, `expect(...)` checks a result. **`TestBed`** is Angular's testing helper. It creates a small Angular environment with the providers you choose.",
        "`ng test` รัน test project ของ Angular 21 ใช้ **Vitest** เป็นตัวรันเริ่มต้น ส่วน project เก่าใช้ Karma กับ Jasmine โค้ดทดสอบแทบเหมือนกัน: `describe` จัดกลุ่ม test, `it` กำหนด test หนึ่งตัว, `expect(...)` ตรวจผลลัพธ์ **`TestBed`** คือตัวช่วยทดสอบของ Angular มันสร้างสภาพแวดล้อม Angular ขนาดเล็กพร้อม provider ที่เราเลือก",
      )},
      { h: L("Testing a service", "การทดสอบ service") },
      { code: `// cart.service.spec.ts
import { TestBed } from "@angular/core/testing";

describe("CartService", () => {
  let cart: CartService;

  beforeEach(() => {
    TestBed.configureTestingModule({});      // providedIn: "root" needs no extra setup
    cart = TestBed.inject(CartService);
  });

  it("counts quantities across items", () => {
    cart.add({ id: 1, name: "Coffee", price: 120 });
    cart.add({ id: 1, name: "Coffee", price: 120 });
    cart.add({ id: 2, name: "Tea", price: 80 });
    expect(cart.count()).toBe(3);            // signals can be read directly in tests
  });
});`, lang: "ts" },
      { h: L("Testing a component", "การทดสอบ component") },
      { p: L(
        "A component test creates the component, sets its inputs, renders it, and then checks the DOM like a user would: find the button, click it, read the text. `fixture` is a wrapper around the created component. After changing something, `await fixture.whenStable()` waits for Angular to finish updating the view.",
        "test ของ component สร้าง component ตั้งค่า input render แล้วตรวจ DOM แบบที่ผู้ใช้เห็น: หาปุ่ม คลิก อ่านข้อความ `fixture` คือตัวห่อ component ที่ถูกสร้าง หลังเปลี่ยนอะไรสักอย่าง `await fixture.whenStable()` จะรอให้ Angular อัปเดต view เสร็จ",
      )},
      { code: `// product-card.spec.ts
describe("ProductCard", () => {
  it("shows the name and emits the id on Add", async () => {
    await TestBed.configureTestingModule({ imports: [ProductCard] }).compileComponents();
    const fixture = TestBed.createComponent(ProductCard);

    fixture.componentRef.setInput("product", { id: 7, name: "Coffee", price: 120 });  // 1. inputs
    let emitted: number | undefined;
    fixture.componentInstance.add.subscribe((id) => (emitted = id));                 // 2. listen
    await fixture.whenStable();                                                       // 3. render

    const el: HTMLElement = fixture.nativeElement;
    expect(el.querySelector("h3")?.textContent).toContain("Coffee");                 // 4. check DOM
    el.querySelector("button")!.click();                                              // 5. act
    expect(emitted).toBe(7);                                                          // 6. assert
  });
});`, lang: "ts" },
      { h: L("Replacing a dependency with a fake", "แทน dependency ด้วยของปลอม") },
      { code: `const fakeTodos = { list: () => of([{ id: 1, title: "Milk", done: false }]) };

await TestBed.configureTestingModule({
  imports: [TodoPage],
  providers: [{ provide: TodoService, useValue: fakeTodos }],   // DI hands out the fake
}).compileComponents();

const fixture = TestBed.createComponent(TodoPage);
await fixture.whenStable();
expect(fixture.nativeElement.textContent).toContain("Milk");`, lang: "ts" },
      { h: L("Testing HTTP calls", "การทดสอบการเรียก HTTP") },
      { p: L(
        "To test a service that uses `HttpClient` without a real server, provide `provideHttpClientTesting()`. `HttpTestingController` lets you assert which request was made and reply with fake data using `flush`.",
        "ถ้าจะทดสอบ service ที่ใช้ `HttpClient` โดยไม่มี server จริง ให้ provide `provideHttpClientTesting()` แล้ว `HttpTestingController` จะให้เราตรวจว่ามี request อะไรถูกส่ง และตอบกลับด้วยข้อมูลปลอมผ่าน `flush`",
      )},
      { code: `import { provideHttpClient } from "@angular/common/http";
import { provideHttpClientTesting, HttpTestingController } from "@angular/common/http/testing";

it("GETs /api/todos", () => {
  TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting()] });
  const api = TestBed.inject(TodoService);
  const http = TestBed.inject(HttpTestingController);

  let result: Todo[] = [];
  api.list().subscribe((t) => (result = t));          // subscribe, or no request is made

  const req = http.expectOne("/api/todos");           // exactly one request to this URL
  expect(req.request.method).toBe("GET");
  req.flush([{ id: 1, title: "Milk", done: false }]); // reply with fake data
  expect(result.length).toBe(1);
  http.verify();                                      // no unexpected requests left
});`, lang: "ts" },
      { warn: L(
        "Test behaviour, not implementation. Check what the user sees and what the component emits, not private fields. Tests that depend on internal details break every time you refactor, even when nothing is wrong.",
        "ทดสอบพฤติกรรม ไม่ใช่วิธีเขียนข้างใน ให้ตรวจสิ่งที่ผู้ใช้เห็นและสิ่งที่ component ส่งออกมา ไม่ใช่ field ที่เป็น private test ที่ขึ้นกับรายละเอียดภายในจะพังทุกครั้งที่ refactor แม้ไม่มีอะไรผิด",
      )},
      { tip: L(
        "Keep logic in services and `computed` signals. They're plain TypeScript and easy to test without rendering anything. Components then become thin and need only a few DOM tests.",
        "เก็บ logic ไว้ใน service และ signal แบบ `computed` ซึ่งเป็น TypeScript ธรรมดาและทดสอบได้ง่ายโดยไม่ต้อง render อะไร component จะบางลงและต้องการ test ของ DOM แค่ไม่กี่ตัว",
      )},
      { summary: [
        L("`ng test` runs the suite (Vitest in new projects, Karma/Jasmine in older ones).", "`ng test` รันชุด test (Vitest ใน project ใหม่, Karma/Jasmine ใน project เก่า)"),
        L("`TestBed.inject` for services; `TestBed.createComponent` + `setInput` + `whenStable` for components.", "`TestBed.inject` สำหรับ service และ `TestBed.createComponent` + `setInput` + `whenStable` สำหรับ component"),
        L("Swap dependencies with `{ provide: X, useValue: fake }`.", "สลับ dependency ด้วย `{ provide: X, useValue: fake }`"),
        L("`provideHttpClientTesting` + `HttpTestingController.expectOne(...).flush(...)` for HTTP.", "`provideHttpClientTesting` + `HttpTestingController.expectOne(...).flush(...)` สำหรับ HTTP"),
      ]},
    ],
  },
];
