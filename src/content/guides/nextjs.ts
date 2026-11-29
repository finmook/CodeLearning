import { L, type Lesson } from "../types";

export const lessons: Lesson[] = [
  {
    title: L("Routing with folders", "Routing ด้วย folder"),
    blocks: [
      { p: L(
        "Next.js is a React framework that adds routing, server rendering, data fetching and a build system on top of React. In the **App Router** (the `app/` directory), your folder structure **is** your URL structure. There's no route config file to maintain: create a folder and a `page.tsx`, and you have a page. This lesson shows how folders, special files and dynamic segments map to URLs.",
        "Next.js คือ framework ของ React ที่เพิ่ม routing, การ render บน server, การดึงข้อมูล และระบบ build ไว้บน React ใน **App Router** (directory `app/`) โครงสร้าง folder **คือ** โครงสร้าง URL ไม่มีไฟล์ config ของ route ให้ดูแล สร้าง folder กับ `page.tsx` ก็ได้หน้าเว็บแล้ว บทนี้แสดงว่า folder, ไฟล์พิเศษ และ dynamic segment จับคู่กับ URL อย่างไร",
      )},
      { h: L("Folders become URL segments", "folder กลายเป็นส่วนของ URL") },
      { p: L(
        "Each folder inside `app/` is one segment of the URL. A folder only becomes a visitable page when it contains a `page.tsx`. Folders without one are just for organisation, so you can keep components next to the route that uses them.",
        "แต่ละ folder ใน `app/` คือหนึ่งส่วนของ URL folder จะกลายเป็นหน้าที่เข้าชมได้ก็ต่อเมื่อมี `page.tsx` folder ที่ไม่มีไฟล์นี้มีไว้จัดระเบียบเท่านั้น จึงวาง component ไว้ข้างๆ route ที่ใช้มันได้",
      )},
      { code: `app/
  layout.tsx            → wraps every page (must render <html> and <body>)
  page.tsx              → /
  blog/
    page.tsx            → /blog
    [slug]/page.tsx     → /blog/hello, /blog/anything
  (marketing)/
    about/page.tsx      → /about   (the "(group)" name is not in the URL)
  api/users/route.ts    → /api/users  (an API endpoint, no UI)`, lang: "text" },
      { h: L("Special files", "ไฟล์พิเศษ") },
      { p: L(
        "Besides `page.tsx`, a few file names have special meaning in any folder. They apply to that segment and everything below it.",
        "นอกจาก `page.tsx` ยังมีชื่อไฟล์อีกไม่กี่ชื่อที่มีความหมายพิเศษในทุก folder และมีผลกับ segment นั้นรวมถึงทุกอย่างที่อยู่ข้างใต้",
      )},
      { list: [
        L("`layout.tsx`: UI that wraps child pages and **stays mounted** when you navigate between them, such as a sidebar or header. State inside it is preserved.", "`layout.tsx`: UI ที่ครอบหน้าลูก และ **คงอยู่** ขณะเปลี่ยนหน้า เช่น sidebar หรือ header และ state ข้างในไม่หาย"),
        L("`loading.tsx`: shown instantly while the page loads its data (it becomes a Suspense fallback).", "`loading.tsx`: แสดงทันทีระหว่างที่หน้ากำลังโหลดข้อมูล (กลายเป็น fallback ของ Suspense)"),
        L("`error.tsx`: an error boundary that catches crashes in this segment; it must be a client component.", "`error.tsx`: error boundary ที่จับ error ใน segment นี้ และต้องเป็น client component"),
        L("`not-found.tsx`: shown when you call `notFound()` or no route matches.", "`not-found.tsx`: แสดงเมื่อเรียก `notFound()` หรือไม่มี route ที่ตรง"),
        L("`route.ts`: an API endpoint instead of a page (covered in a later lesson).", "`route.ts`: API endpoint แทนที่จะเป็นหน้าเว็บ (อยู่ในบทถัดๆ ไป)"),
      ]},
      { h: L("Dynamic segments", "Dynamic segment") },
      { p: L(
        "A folder name in square brackets, like `[slug]`, matches any value in that position. The value reaches your page through the `params` prop. Since Next.js 15, `params` is a **Promise**, so you `await` it. `PageProps<\"/blog/[slug]\">` is a generated type helper that types `params` for that exact route.",
        "ชื่อ folder ในวงเล็บเหลี่ยม เช่น `[slug]` จับคู่กับค่าอะไรก็ได้ในตำแหน่งนั้น ค่านั้นส่งถึงหน้าเว็บผ่าน prop `params` ตั้งแต่ Next.js 15 `params` เป็น **Promise** จึงต้อง `await` ส่วน `PageProps<\"/blog/[slug]\">` คือ type helper ที่ถูกสร้างให้ ซึ่งกำหนด type ของ `params` ให้ตรงกับ route นั้น",
      )},
      { code: `// app/blog/[slug]/page.tsx
import { notFound } from "next/navigation";

export default async function Post({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();               // renders not-found.tsx
  return <article><h1>{post.title}</h1></article>;
}` },
      { p: L(
        "If you know the possible values at build time, export `generateStaticParams`. Next.js will render those pages once during the build and serve them as static HTML, which is the fastest option.",
        "ถ้ารู้ค่าที่เป็นไปได้ตั้งแต่ตอน build ให้ export `generateStaticParams` Next.js จะ render หน้าเหล่านั้นครั้งเดียวตอน build แล้วส่งเป็น HTML แบบ static ซึ่งเร็วที่สุด",
      )},
      { code: `export async function generateStaticParams() {
  const posts = await getAllPosts();
  return posts.map((p) => ({ slug: p.slug }));   // one page per post at build time
}` },
      { warn: L(
        "Forgetting to `await params` is the most common error when upgrading to Next.js 15+. In a client component, unwrap it with React's `use(params)` instead.",
        "การลืม `await params` คือ error ที่เจอบ่อยที่สุดตอนอัปเกรดเป็น Next.js 15+ ถ้าอยู่ใน client component ให้แกะด้วย `use(params)` ของ React แทน",
      )},
      { summary: [
        L("Folder = URL segment; `page.tsx` makes it a page; `(group)` folders don't appear in URLs.", "folder = ส่วนของ URL, `page.tsx` ทำให้เป็นหน้าเว็บ และ folder แบบ `(group)` ไม่ปรากฏใน URL"),
        L("`layout` persists across navigation; `loading`, `error` and `not-found` handle states.", "`layout` คงอยู่ขณะเปลี่ยนหน้า ส่วน `loading`, `error` และ `not-found` จัดการสถานะต่างๆ"),
        L("`[slug]` is dynamic; `params` is a Promise, so await it.", "`[slug]` เป็นแบบ dynamic และ `params` เป็น Promise ต้อง await"),
        L("`generateStaticParams` prerenders known pages at build time.", "`generateStaticParams` render หน้าที่รู้ล่วงหน้าตอน build"),
      ]},
    ],
  },
  {
    title: L("Server vs Client Components", "Server Component vs Client Component"),
    blocks: [
      { p: L(
        "This is the most important idea in modern Next.js, and the topic interviewers ask about most. Every component runs in one of two places. **Server Components** run only on the server; their JavaScript is never sent to the browser. **Client Components** are sent to the browser and can be interactive. Deciding where each piece runs is the main design decision of every page.",
        "นี่คือแนวคิดที่สำคัญที่สุดของ Next.js สมัยใหม่ และเป็นหัวข้อที่ผู้สัมภาษณ์ถามมากที่สุด ทุก component ทำงานในที่ใดที่หนึ่งจากสองที่ **Server Component** ทำงานบน server เท่านั้น JavaScript ของมันไม่เคยถูกส่งไปที่ browser ส่วน **Client Component** ถูกส่งไปที่ browser และโต้ตอบกับผู้ใช้ได้ การตัดสินใจว่าแต่ละส่วนทำงานที่ไหนคือการออกแบบหลักของทุกหน้า",
      )},
      { h: L("Server Components (the default)", "Server Component (ค่าเริ่มต้น)") },
      { p: L(
        "In the `app/` directory, every component is a Server Component unless you say otherwise. It can be an `async` function, read files or the database directly, and keep secrets (API keys) safe because the code never reaches the browser. The page loads faster because there's less JavaScript to download. What it **can't** do is anything interactive: no `useState`, no `onClick`, no `window`.",
        "ใน directory `app/` ทุก component เป็น Server Component เว้นแต่จะบอกเป็นอย่างอื่น มันเป็น `async` function ได้ อ่านไฟล์หรือ database ได้ตรงๆ และเก็บความลับ (API key) ได้อย่างปลอดภัย เพราะโค้ดไม่เคยไปถึง browser หน้าเว็บจึงโหลดเร็วขึ้นเพราะมี JavaScript ให้ดาวน์โหลดน้อยลง สิ่งที่มัน **ทำไม่ได้** คืออะไรก็ตามที่โต้ตอบ: ไม่มี `useState`, ไม่มี `onClick`, ไม่มี `window`",
      )},
      { code: `// app/products/page.tsx — a Server Component
import { AddToCart } from "./add-to-cart";

export default async function Products() {
  const products = await db.product.findMany();   // runs on the server only
  return products.map((p) => (
    <div key={p.id}>
      {p.name} <AddToCart id={p.id} />
    </div>
  ));
}` },
      { h: L("Client Components", "Client Component") },
      { p: L(
        "Put `\"use client\"` at the top of a file when a component needs state, effects, event handlers or browser APIs. That file, and everything it imports, becomes part of the browser bundle. It is still rendered to HTML on the server first, then **hydrated** in the browser to become interactive.",
        "ใส่ `\"use client\"` ไว้บนสุดของไฟล์เมื่อ component ต้องใช้ state, effect, event handler หรือ API ของ browser ไฟล์นั้นและทุกอย่างที่มัน import จะกลายเป็นส่วนหนึ่งของ bundle ที่ส่งไป browser มันยังถูก render เป็น HTML บน server ก่อน แล้วจึงถูก **hydrate** ใน browser เพื่อให้โต้ตอบได้",
      )},
      { code: `// app/products/add-to-cart.tsx
"use client";
import { useState } from "react";

export function AddToCart({ id }: { id: string }) {
  const [added, setAdded] = useState(false);
  return <button onClick={() => setAdded(true)}>{added ? "Added" : "Add"}</button>;
}` },
      { h: L("Rules for mixing them", "กฎในการใช้ร่วมกัน") },
      { list: [
        L("**Push `\"use client\"` to the leaves.** Make only the small interactive parts client components (a button, a form), and keep the page and layout on the server. Marking a whole page as client ships all of it to the browser.", "**ดัน `\"use client\"` ไปที่ปลายของ tree** ให้แค่ส่วนเล็กๆ ที่โต้ตอบเป็น client component (ปุ่ม, form) และให้หน้ากับ layout อยู่บน server ถ้าทำทั้งหน้าเป็น client จะส่งทั้งหมดไปที่ browser"),
        L("**Props crossing from server to client must be serialisable:** strings, numbers, plain objects, arrays, Dates. You can't pass functions or class instances; the one exception is Server Actions.", "**props ที่ส่งข้ามจาก server ไป client ต้อง serialize ได้:** string, ตัวเลข, object ธรรมดา, array, Date ส่ง function หรือ instance ของ class ไม่ได้ ยกเว้น Server Action"),
        L("**A client component can't import a server component,** but it can render one passed to it as `children`. That's how a client-side modal or tabs component can contain server-rendered content.", "**client component import server component ไม่ได้** แต่แสดงตัวที่ส่งเข้ามาเป็น `children` ได้ นี่คือวิธีที่ modal หรือ tabs ฝั่ง client มีเนื้อหาที่ render บน server อยู่ข้างในได้"),
      ]},
      { code: `// a client wrapper that receives server content as children
"use client";
export function Tabs({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(0);
  return <div onClick={() => setOpen(1)}>{children}</div>;
}

// in a Server Component:
<Tabs>
  <ServerRenderedReviews />     {/* still runs on the server */}
</Tabs>` },
      { tip: L(
        "Interview answer: 'Server Components cut the JavaScript bundle and fetch data close to the database. Client Components add interactivity. I default to server and opt into client only where I need state or events.'",
        "คำตอบตอนสัมภาษณ์: 'Server Component ลดขนาด JavaScript bundle และดึงข้อมูลใกล้ database ส่วน Client Component เพิ่มการโต้ตอบ ผมใช้ server เป็นค่าเริ่มต้น และเลือกใช้ client เฉพาะจุดที่ต้องใช้ state หรือ event'",
      )},
      { summary: [
        L("Default = Server Component: async, direct data access, no JS shipped, no interactivity.", "ค่าเริ่มต้น = Server Component: เป็น async ได้, เข้าถึงข้อมูลตรงๆ, ไม่ส่ง JS และโต้ตอบไม่ได้"),
        L("`\"use client\"` for state, effects, events or browser APIs.", "ใช้ `\"use client\"` กับ state, effect, event หรือ API ของ browser"),
        L("Keep client components small, at the leaves.", "ให้ client component เล็กและอยู่ที่ปลายของ tree"),
        L("Server → client props must be serialisable; pass server content as `children`.", "props จาก server ไป client ต้อง serialize ได้ และส่งเนื้อหาจาก server เป็น `children`"),
      ]},
    ],
  },
  {
    title: L("Data fetching & caching", "การดึงข้อมูล และ caching"),
    blocks: [
      { p: L(
        "In the App Router you don't need `useEffect` or a special data function to load data. A Server Component just `await`s it. The harder question is **caching**: should this data be fetched on every request, or computed once and reused? Next.js 16 makes that choice explicit with Cache Components. This lesson covers fetching, the caching options, and streaming slow parts of a page.",
        "ใน App Router ไม่ต้องใช้ `useEffect` หรือ function พิเศษเพื่อโหลดข้อมูล Server Component แค่ `await` เอา คำถามที่ยากกว่าคือ **caching**: ข้อมูลนี้ควรดึงทุก request หรือคำนวณครั้งเดียวแล้วใช้ซ้ำ? Next.js 16 ทำให้การเลือกนี้ชัดเจนด้วย Cache Components บทนี้สอนการดึงข้อมูล ตัวเลือกของ caching และการ stream ส่วนที่ช้าของหน้า",
      )},
      { h: L("Fetching in Server Components", "การดึงข้อมูลใน Server Component") },
      { p: L(
        "Call your database or `fetch` directly inside an async Server Component. When two independent requests are needed, start them together with `Promise.all`; otherwise the second one waits for the first.",
        "เรียก database หรือ `fetch` ตรงๆ ใน async Server Component ได้เลย ถ้าต้องดึงข้อมูลสองอย่างที่ไม่ขึ้นต่อกัน ให้เริ่มพร้อมกันด้วย `Promise.all` ไม่งั้นตัวที่สองจะต้องรอตัวแรก",
      )},
      { code: `export default async function Dashboard() {
  const [user, orders] = await Promise.all([getUser(), getOrders()]);
  return <Summary user={user} orders={orders} />;
}` },
      { h: L("Caching with \"use cache\"", "Caching ด้วย \"use cache\"") },
      { p: L(
        "Since Next.js 15, nothing is cached unless you ask. With **Cache Components** enabled (Next 16), you mark a function or component with `\"use cache\"`, and its result is stored and reused. `cacheLife` sets how long it stays fresh. `cacheTag` gives it a label, so you can throw it away on demand when the data changes, for example after an admin edits a product.",
        "ตั้งแต่ Next.js 15 ไม่มีอะไรถูก cache เว้นแต่จะขอ เมื่อเปิด **Cache Components** (Next 16) เราระบุ function หรือ component ด้วย `\"use cache\"` แล้วผลลัพธ์จะถูกเก็บและใช้ซ้ำ `cacheLife` กำหนดว่าสดอยู่นานแค่ไหน ส่วน `cacheTag` ติดป้ายให้มัน จึงทิ้ง cache ได้ทันทีเมื่อข้อมูลเปลี่ยน เช่น หลัง admin แก้ไขสินค้า",
      )},
      { code: `import { cacheLife, cacheTag } from "next/cache";

export async function getProducts() {
  "use cache";
  cacheLife("hours");        // reuse for about an hour
  cacheTag("products");      // invalidate later with updateTag("products")
  return db.product.findMany();
}` },
      { p: L(
        "In older projects without Cache Components, you'll see caching configured per `fetch` call instead.",
        "ในโปรเจกต์เก่าที่ไม่ได้ใช้ Cache Components จะเห็นการตั้งค่า cache แยกในแต่ละการเรียก `fetch` แทน",
      )},
      { code: `await fetch(url, { cache: "force-cache" });          // cache indefinitely
await fetch(url, { next: { revalidate: 60 } });      // refresh at most every 60 s
await fetch(url, { next: { tags: ["products"] } });  // invalidate with revalidateTag` },
      { h: L("Streaming with Suspense", "Streaming ด้วย Suspense") },
      { p: L(
        "If one part of a page is slow (say, reviews from a slow API), you don't want the whole page to wait. Wrap that part in `<Suspense>`. Next.js immediately sends the rest of the page plus the fallback, then **streams** the slow part into place when it's ready. A `loading.tsx` file does the same thing for a whole route segment.",
        "ถ้าบางส่วนของหน้าช้า (เช่น รีวิวจาก API ที่ช้า) เราไม่อยากให้ทั้งหน้ารอ ให้ครอบส่วนนั้นด้วย `<Suspense>` Next.js จะส่งส่วนที่เหลือของหน้าพร้อม fallback ไปทันที แล้วจึง **stream** ส่วนที่ช้าเข้ามาแทนที่เมื่อพร้อม ไฟล์ `loading.tsx` ทำแบบเดียวกันสำหรับทั้ง route segment",
      )},
      { code: `import { Suspense } from "react";

export default function Page() {
  return (
    <>
      <Header />                                   {/* sent immediately */}
      <Suspense fallback={<p>Loading reviews…</p>}>
        <Reviews />                                {/* streams in when ready */}
      </Suspense>
    </>
  );
}` },
      { summary: [
        L("Await data directly in Server Components; parallelise with `Promise.all`.", "await ข้อมูลตรงๆ ใน Server Component และทำพร้อมกันด้วย `Promise.all`"),
        L("Nothing is cached by default; opt in with `\"use cache\"` + `cacheLife` + `cacheTag`.", "ไม่มีอะไรถูก cache โดยค่าเริ่มต้น ให้เลือกใช้ด้วย `\"use cache\"` + `cacheLife` + `cacheTag`"),
        L("Wrap slow parts in `<Suspense>` so the rest of the page isn't blocked.", "ครอบส่วนที่ช้าด้วย `<Suspense>` เพื่อไม่ให้ส่วนอื่นของหน้าต้องรอ"),
      ]},
    ],
  },
  {
    title: L("Route Handlers & Server Actions", "Route Handler และ Server Action"),
    blocks: [
      { p: L(
        "Reading data is half the story; apps also need to **change** data. Next.js gives you two tools. **Route Handlers** are classic HTTP endpoints, for webhooks, mobile apps or anything outside your site. **Server Actions** are functions that your forms and buttons call directly, without you writing an API route. This lesson shows both and when to choose each.",
        "การอ่านข้อมูลเป็นแค่ครึ่งเดียว app ยังต้อง **เปลี่ยน** ข้อมูลด้วย Next.js มีเครื่องมือสองอย่าง **Route Handler** คือ HTTP endpoint แบบดั้งเดิม ใช้กับ webhook, mobile app หรืออะไรก็ตามที่อยู่นอกเว็บของเรา ส่วน **Server Action** คือ function ที่ form และปุ่มเรียกได้ตรงๆ โดยไม่ต้องเขียน API route บทนี้แสดงทั้งสองแบบและเมื่อไรควรเลือกตัวไหน",
      )},
      { h: L("Route Handlers", "Route Handler") },
      { p: L(
        "A `route.ts` file exports one function per HTTP method. Each receives a standard Web `Request` and returns a `Response`. `NextResponse.json` is a shortcut for JSON responses.",
        "ไฟล์ `route.ts` export function หนึ่งตัวต่อหนึ่ง HTTP method แต่ละตัวรับ `Request` มาตรฐานของ Web และคืน `Response` ส่วน `NextResponse.json` เป็นทางลัดสำหรับตอบเป็น JSON",
      )},
      { code: `// app/api/users/route.ts
import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const q = new URL(request.url).searchParams.get("q");
  return NextResponse.json(await searchUsers(q));
}

export async function POST(request: Request) {
  const body = await request.json();
  const user = await createUser(body);
  return NextResponse.json(user, { status: 201 });
}` },
      { h: L("Server Actions", "Server Action") },
      { p: L(
        "A Server Action is an async function in a file (or function body) marked `\"use server\"`. Pass it to a form's `action` prop, and submitting the form calls the function on the server with the form's data. Next.js creates the endpoint and the network request for you. The form even works before JavaScript loads.",
        "Server Action คือ async function ในไฟล์ (หรือในตัว function) ที่มี `\"use server\"` ส่งมันให้ prop `action` ของ form แล้วการ submit form จะเรียก function นั้นบน server พร้อมข้อมูลของ form Next.js สร้าง endpoint และ network request ให้ form ยังทำงานได้แม้ JavaScript ยังโหลดไม่เสร็จ",
      )},
      { code: `// app/posts/actions.ts
"use server";
import { updateTag } from "next/cache";
import { redirect } from "next/navigation";

export async function createPost(formData: FormData) {
  const title = String(formData.get("title") ?? "");
  if (!title) return { error: "Title is required" };
  await db.post.create({ data: { title } });
  updateTag("posts");        // throw away cached data tagged "posts"
  redirect("/posts");
}` },
      { code: `// app/posts/new/page.tsx
import { createPost } from "../actions";

export default function NewPost() {
  return (
    <form action={createPost}>
      <input name="title" />
      <button>Save</button>
    </form>
  );
}` },
      { p: L(
        "After changing data, tell Next.js which cached data is now stale. `updateTag(\"posts\")` drops everything tagged `posts`, and `revalidatePath(\"/posts\")` refreshes a whole route. Otherwise users will keep seeing the old list.",
        "หลังเปลี่ยนข้อมูล ให้บอก Next.js ว่า cache ส่วนไหนเก่าแล้ว `updateTag(\"posts\")` ทิ้งทุกอย่างที่ติดป้าย `posts` และ `revalidatePath(\"/posts\")` refresh ทั้ง route ไม่งั้นผู้ใช้จะยังเห็นรายการเก่า",
      )},
      { warn: L(
        "A Server Action is a **public HTTP endpoint**, even though it looks like a normal function call. Anyone can call it with any data. Check the user's session and validate the input inside every action, just as you would in an API route.",
        "Server Action คือ **HTTP endpoint สาธารณะ** แม้จะดูเหมือนการเรียก function ธรรมดา ใครก็เรียกมันด้วยข้อมูลอะไรก็ได้ ต้องเช็ก session ของผู้ใช้และ validate input ในทุก action เหมือนที่ทำใน API route",
      )},
      { h: L("Which one?", "ใช้ตัวไหน?") },
      { list: [
        L("**Server Action:** mutations triggered from your own UI: forms, buttons, inline edits.", "**Server Action:** การเปลี่ยนข้อมูลที่มาจาก UI ของเราเอง เช่น form, ปุ่ม, การแก้ไขในหน้า"),
        L("**Route Handler:** anything called from outside: webhooks (Stripe, GitHub), a mobile app, a public API, or responses that aren't HTML/JSON for your UI (files, RSS).", "**Route Handler:** อะไรก็ตามที่ถูกเรียกจากภายนอก เช่น webhook (Stripe, GitHub), mobile app, API สาธารณะ หรือ response ที่ไม่ใช่ HTML/JSON สำหรับ UI (ไฟล์, RSS)"),
      ]},
      { summary: [
        L("`route.ts` exports GET/POST/… taking a Request and returning a Response.", "`route.ts` export GET/POST/… ที่รับ Request และคืน Response"),
        L("Server Actions (`\"use server\"`) are called directly from forms; Next.js handles the endpoint.", "Server Action (`\"use server\"`) ถูกเรียกจาก form ได้ตรงๆ และ Next.js จัดการ endpoint ให้"),
        L("After a write, `updateTag` or `revalidatePath` to refresh cached data.", "หลังเขียนข้อมูล ให้ใช้ `updateTag` หรือ `revalidatePath` เพื่อ refresh cache"),
        L("Actions are public: authenticate and validate every time.", "action เป็นแบบสาธารณะ ต้องยืนยันตัวตนและ validate ทุกครั้ง"),
      ]},
    ],
  },
  {
    title: L("Metadata, navigation & proxy", "Metadata, การนำทาง และ proxy"),
    blocks: [
      { p: L(
        "The last lesson covers three things every real site needs: page titles and descriptions for search engines and link previews, moving between pages, and running code before a request reaches a page, for example to redirect logged-out users.",
        "บทสุดท้ายสอน 3 อย่างที่เว็บจริงทุกเว็บต้องมี: title และ description ของหน้าสำหรับ search engine และการแสดงตัวอย่างลิงก์ การย้ายไปมาระหว่างหน้า และการรันโค้ดก่อนที่ request จะถึงหน้าเว็บ เช่น redirect ผู้ใช้ที่ยังไม่ได้ login",
      )},
      { h: L("Metadata", "Metadata") },
      { p: L(
        "Export a `metadata` object from a page or layout to set the `<title>`, description and Open Graph tags. When the values depend on data, such as a blog post's title, export an async `generateMetadata` function instead. Next.js de-duplicates identical data requests, so fetching the post here and in the page doesn't cost twice.",
        "export object `metadata` จาก page หรือ layout เพื่อกำหนด `<title>`, description และ tag ของ Open Graph ถ้าค่าขึ้นกับข้อมูล เช่น title ของบทความ ให้ export async function `generateMetadata` แทน Next.js ตัดการดึงข้อมูลที่ซ้ำกันออก การดึงบทความที่นี่และในหน้าเว็บจึงไม่เสียสองรอบ",
      )},
      { code: `// static
export const metadata = { title: "Blog", description: "Notes" };

// dynamic
export async function generateMetadata({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = await getPost(slug);
  return { title: post?.title };
}` },
      { h: L("Navigating between pages", "การนำทางระหว่างหน้า") },
      { p: L(
        "Use `<Link>` for links between your own pages. It navigates without a full page reload, keeps layouts mounted, and **prefetches** the target in the background so the click feels instant. For navigation from code, such as after a form succeeds, use the `useRouter` hook in a client component. On the server, call `redirect()` or `notFound()`.",
        "ใช้ `<Link>` สำหรับลิงก์ระหว่างหน้าของเราเอง มันเปลี่ยนหน้าโดยไม่ต้องโหลดใหม่ทั้งหน้า คง layout ไว้ และ **prefetch** หน้าปลายทางไว้ล่วงหน้า การคลิกจึงรู้สึกเร็วทันที ถ้าจะเปลี่ยนหน้าจากโค้ด เช่น หลัง submit form สำเร็จ ให้ใช้ hook `useRouter` ใน client component ส่วนบน server ให้เรียก `redirect()` หรือ `notFound()`",
      )},
      { code: `import Link from "next/link";
<Link href="/blog/hello">Read</Link>

// client component
"use client";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
const router = useRouter();
router.push("/dashboard");
const path = usePathname();          // "/blog/hello"

// server
import { redirect, notFound } from "next/navigation";
if (!session) redirect("/login");` },
      { tip: L(
        "Import these hooks from `next/navigation`, not `next/router`. The old `next/router` is for the Pages Router and doesn't work in `app/`.",
        "import hook เหล่านี้จาก `next/navigation` ไม่ใช่ `next/router` เพราะ `next/router` แบบเก่าใช้กับ Pages Router และใช้ใน `app/` ไม่ได้",
      )},
      { h: L("proxy.ts (formerly middleware)", "proxy.ts (เดิมคือ middleware)") },
      { p: L(
        "`proxy.ts` at the project root runs **before** a request reaches any route. It was called `middleware.ts` before Next.js 16. It's the right place for fast, cheap checks: redirecting logged-out users, rewriting URLs, or setting headers. The `matcher` config limits which paths it runs on, so it doesn't slow down every image and script.",
        "`proxy.ts` ที่ราก project ทำงาน **ก่อน** request จะถึง route ใดๆ ก่อน Next.js 16 ไฟล์นี้ชื่อ `middleware.ts` เหมาะกับการเช็กที่เร็วและเบา เช่น redirect ผู้ใช้ที่ยังไม่ login, rewrite URL หรือใส่ header ส่วน config `matcher` จำกัดว่าจะทำงานกับ path ไหน จะได้ไม่ทำให้ทุกรูปและทุก script ช้าลง",
      )},
      { code: `// proxy.ts
import { NextResponse, type NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  if (!request.cookies.get("session")) {
    return NextResponse.redirect(new URL("/login", request.url));
  }
}

export const config = { matcher: ["/dashboard/:path*"] };` },
      { warn: L(
        "The proxy is a first line of defence, not the only one. Checking a cookie exists doesn't prove the session is valid. Still verify the user inside pages, Server Actions and Route Handlers that touch private data.",
        "proxy เป็นด่านแรก ไม่ใช่ด่านเดียว การเช็กว่ามี cookie ไม่ได้พิสูจน์ว่า session ถูกต้อง ยังต้องตรวจผู้ใช้ในหน้าเว็บ, Server Action และ Route Handler ที่แตะข้อมูลส่วนตัวด้วย",
      )},
      { summary: [
        L("`metadata` for static titles; `generateMetadata` when they depend on data.", "`metadata` สำหรับ title แบบคงที่ และ `generateMetadata` เมื่อขึ้นกับข้อมูล"),
        L("`<Link>` prefetches and navigates client-side; `useRouter` comes from `next/navigation`.", "`<Link>` prefetch และเปลี่ยนหน้าฝั่ง client ส่วน `useRouter` มาจาก `next/navigation`"),
        L("`redirect()` and `notFound()` on the server.", "`redirect()` และ `notFound()` ใช้บน server"),
        L("`proxy.ts` (was middleware) runs before routes; scope it with `matcher` and still check auth in the route.", "`proxy.ts` (เดิมคือ middleware) ทำงานก่อน route จำกัดขอบเขตด้วย `matcher` และยังต้องเช็ก auth ใน route"),
      ]},
    ],
  },
];
