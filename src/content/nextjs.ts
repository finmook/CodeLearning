import { L, type Stack } from "./types";

export const nextjs: Stack = {
  id: "nextjs",
  name: "Next.js",
  group: "frontend",
  lang: "tsx",
  tagline: L("React with a server", "React ที่มี server"),
  blurb: L(
    "The App Router: folders are routes, components render on the server by default, and caching is something you opt into. Written for Next.js 15–16.",
    "App Router: folder คือ route, component render บน server เป็นค่าเริ่มต้น และ cache เป็นสิ่งที่ต้องเลือกเปิดเอง เนื้อหาอ้างอิง Next.js 15–16",
  ),
  lessons: [
    {
      title: L("Routing with folders", "Routing ด้วย folder"),
      blocks: [
        { p: L(
          "Each folder inside `app/` is a URL segment. A `page.tsx` file makes the segment public. Special files add UI for layouts, loading and error states.",
          "แต่ละ folder ใน `app/` คือส่วนหนึ่งของ URL ไฟล์ `page.tsx` ทำให้ segment นั้นเข้าถึงได้ และไฟล์พิเศษอื่นๆ เพิ่ม UI สำหรับ layout, loading และ error",
        )},
        { code: `app/
  layout.tsx          // root layout: <html> and <body>, wraps every page
  page.tsx            // "/"
  blog/
    page.tsx          // "/blog"
    [slug]/page.tsx   // "/blog/hello", dynamic segment
    loading.tsx       // shown while the page streams
    error.tsx         // error boundary ('use client')
  (marketing)/about/page.tsx   // "/about", the group name is not in the URL
  api/users/route.ts  // route handler, no UI
  not-found.tsx`, lang: "text" },
        { code: `// app/blog/[slug]/page.tsx
export async function generateStaticParams() {
  return [{ slug: "hello" }, { slug: "world" }];   // prerender at build time
}

export default async function Post({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;        // params is a Promise since Next 15
  const post = await getPost(slug);
  if (!post) notFound();
  return <article><h1>{post.title}</h1></article>;
}` },
        { tip: L(
          "Since Next.js 15, `params` and `searchParams` are Promises. Always `await` them in server components, or call `use(params)` in client components.",
          "ตั้งแต่ Next.js 15 `params` และ `searchParams` เป็น Promise ต้อง `await` ใน server component หรือใช้ `use(params)` ใน client component",
        )},
      ],
    },
    {
      title: L("Server vs Client Components", "Server Component vs Client Component"),
      blocks: [
        { p: L(
          "Components are **Server Components** by default. They can be `async`, read the database directly, and ship no JavaScript to the browser. Add `'use client'` only when you need state, effects, event handlers or browser APIs.",
          "component เป็น **Server Component** เป็นค่าเริ่มต้น เป็น `async` ได้ อ่าน database ได้ตรงๆ และไม่ส่ง JavaScript ไปที่ browser ให้ใส่ `'use client'` เฉพาะเมื่อต้องใช้ state, effect, event handler หรือ API ของ browser",
        )},
        { code: `// app/products/page.tsx (Server Component)
import { AddToCart } from "./add-to-cart";

export default async function Products() {
  const products = await db.product.findMany();   // runs on the server only
  return products.map((p) => (
    <div key={p.id}>
      {p.name} <AddToCart id={p.id} />
    </div>
  ));
}` },
        { code: `// app/products/add-to-cart.tsx
"use client";
import { useState } from "react";

export function AddToCart({ id }: { id: string }) {
  const [added, setAdded] = useState(false);
  return <button onClick={() => setAdded(true)}>{added ? "Added" : "Add"}</button>;
}` },
        { list: [
          L("Props passed from server to client must be serialisable. No functions, except Server Actions.", "props ที่ส่งจาก server ไป client ต้อง serialize ได้ ห้ามส่ง function (ยกเว้น Server Action)"),
          L("Keep `'use client'` at the leaves of the tree so most of the page stays on the server.", "ใส่ `'use client'` ไว้ที่ปลายๆ ของ tree เพื่อให้หน้าส่วนใหญ่ยังอยู่บน server"),
          L("A client component can render server components passed to it as `children`.", "client component แสดง server component ได้ถ้าส่งเข้ามาเป็น `children`"),
        ]},
      ],
    },
    {
      title: L("Data fetching & caching", "การดึงข้อมูล และ caching"),
      blocks: [
        { p: L(
          "Fetch data directly in async server components. In Next.js 15 and later, `fetch` is **not** cached by default. With Cache Components (Next 16), you mark what can be cached with `'use cache'`.",
          "ดึงข้อมูลตรงๆ ใน async server component ตั้งแต่ Next.js 15 `fetch` **ไม่** ถูก cache เป็นค่าเริ่มต้น และเมื่อใช้ Cache Components (Next 16) ให้ระบุส่วนที่ cache ได้ด้วย `'use cache'`",
        )},
        { code: `import { cacheLife, cacheTag } from "next/cache";

export async function getProducts() {
  "use cache";
  cacheLife("hours");          // how long the cached value stays fresh
  cacheTag("products");        // label it for on-demand invalidation
  return db.product.findMany();
}` },
        { code: `// Without Cache Components: per-request options on fetch
await fetch(url, { cache: "force-cache" });          // cache it
await fetch(url, { next: { revalidate: 60 } });      // refresh at most every 60s
await fetch(url, { next: { tags: ["products"] } });  // tag for revalidateTag` },
        { h: L("Streaming with Suspense", "Streaming ด้วย Suspense") },
        { code: `import { Suspense } from "react";

export default function Page() {
  return (
    <>
      <Header />                          {/* sent immediately */}
      <Suspense fallback={<p>Loading reviews…</p>}>
        <Reviews />                       {/* streams in when it is ready */}
      </Suspense>
    </>
  );
}` },
      ],
    },
    {
      title: L("Route Handlers & Server Actions", "Route Handler และ Server Action"),
      blocks: [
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
        { p: L(
          "**Server Actions** are async functions marked `'use server'`. A form or a client component can call one directly, with no API route in between.",
          "**Server Action** คือ async function ที่มี `'use server'` เรียกจาก form หรือ client component ได้เลยโดยไม่ต้องสร้าง API route",
        )},
        { code: `// app/posts/actions.ts
"use server";
import { updateTag } from "next/cache";
import { redirect } from "next/navigation";

export async function createPost(formData: FormData) {
  const title = String(formData.get("title") ?? "");
  if (!title) return { error: "Title is required" };
  await db.post.create({ data: { title } });
  updateTag("posts");          // or revalidatePath("/posts")
  redirect("/posts");
}

// app/posts/new/page.tsx
import { createPost } from "../actions";
export default function NewPost() {
  return (
    <form action={createPost}>
      <input name="title" />
      <button>Save</button>
    </form>
  );
}` },
        { warn: L(
          "A Server Action is a public HTTP endpoint. Check authentication and validate the input inside every action.",
          "Server Action คือ HTTP endpoint สาธารณะ ต้องเช็กการยืนยันตัวตนและ validate input ในทุก action",
        )},
      ],
    },
    {
      title: L("Metadata, navigation & proxy", "Metadata, การนำทาง และ proxy"),
      blocks: [
        { code: `// static metadata
export const metadata = { title: "Blog", description: "Notes" };

// dynamic metadata
export async function generateMetadata({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  return { title: (await getPost(slug))?.title };
}` },
        { code: `import Link from "next/link";
<Link href="/blog/hello">Read</Link>       // prefetches, client-side navigation

"use client";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
const router = useRouter();
router.push("/dashboard");

import { redirect, notFound } from "next/navigation";   // server-side` },
        { p: L(
          "In Next.js 16, `middleware.ts` was renamed to `proxy.ts`. It runs before a request reaches a route, so it suits redirects, rewrites and quick auth checks.",
          "ใน Next.js 16 ไฟล์ `middleware.ts` เปลี่ยนชื่อเป็น `proxy.ts` ทำงานก่อน request จะถึง route เหมาะกับ redirect, rewrite และเช็ก auth แบบเร็วๆ",
        )},
        { code: `// proxy.ts (project root)
import { NextResponse, type NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  if (!request.cookies.get("session")) {
    return NextResponse.redirect(new URL("/login", request.url));
  }
}
export const config = { matcher: ["/dashboard/:path*"] };` },
      ],
    },
  ],
  quiz: [
    { type: "mcq", q: L("Which file makes `/about` a page?", "ไฟล์ไหนทำให้ `/about` เป็นหน้าเว็บ?"),
      options: ["`app/about.tsx`", "`app/about/page.tsx`", "`pages/about/index.tsx` (App Router)", "`app/about/route.tsx`"], answer: 1,
      explain: L("In the App Router, a folder is a segment and `page.tsx` makes it routable.", "ใน App Router, folder คือ segment และ `page.tsx` ทำให้เข้าถึงได้") },
    { type: "mcq", q: L("What is the default component type in the `app/` directory?", "component ใน `app/` เป็นแบบไหนโดยค่าเริ่มต้น?"),
      options: ["Client Component", "Server Component", L("Depends on the file name", "ขึ้นกับชื่อไฟล์"), "Static HTML"], answer: 1,
      explain: L("Everything is a Server Component until you add `'use client'`.", "ทุกอย่างเป็น Server Component จนกว่าจะใส่ `'use client'`") },
    { type: "fill", q: L("Allow `useState` in this component.", "ทำให้ component นี้ใช้ `useState` ได้"), code: `"use ____";
import { useState } from "react";`, answer: ["client"],
      explain: L("Hooks need a Client Component.", "hook ต้องใช้ใน Client Component") },
    { type: "mcq", q: L("In Next.js 15+, how do you read `slug` in a server page?", "ใน Next.js 15+ อ่าน `slug` ใน server page อย่างไร?"),
      options: ["`params.slug`", "`const { slug } = await params`", "`useParams().slug` only", "`router.query.slug`"], answer: 1,
      explain: L("`params` is a Promise now. `router.query` belongs to the old Pages Router.", "`params` เป็น Promise แล้ว ส่วน `router.query` เป็นของ Pages Router แบบเก่า") },
    { type: "mcq", q: L("Where can you NOT pass a regular function prop?", "ส่ง function ธรรมดาเป็น prop ไม่ได้ในกรณีใด?"),
      options: [L("Server → Client component", "Server → Client component"), L("Client → Client component", "Client → Client component"), L("Server → Server component", "Server → Server component"), L("Any of these is fine", "ส่งได้ทุกกรณี")], answer: 0,
      explain: L("Props that cross the server/client boundary must be serialisable. Server Actions are the one exception.", "props ที่ข้ามจาก server ไป client ต้อง serialize ได้ ยกเว้น Server Action") },
    { type: "fill", q: L("Mark a function as a Server Action.", "ทำให้ function เป็น Server Action"), code: `"use ____";
export async function save(formData: FormData) {}`, answer: ["server"],
      explain: L("`'use server'` turns exported async functions into callable actions.", "`'use server'` ทำให้ async function ที่ export กลายเป็น action ที่เรียกได้") },
    { type: "mcq", q: L("Which file defines `GET /api/health`?", "ไฟล์ไหนกำหนด `GET /api/health`?"),
      options: ["`app/api/health/page.tsx`", "`app/api/health/route.ts`", "`app/api/health.ts`", "`api/health/index.js`"], answer: 1,
      explain: L("A `route.ts` file exports functions named after HTTP methods.", "`route.ts` export function ที่ตั้งชื่อตาม HTTP method") },
    { type: "mcq", q: L("In Next.js 16, what is `middleware.ts` called?", "ใน Next.js 16 `middleware.ts` เปลี่ยนชื่อเป็นอะไร?"),
      options: ["`edge.ts`", "`proxy.ts`", "`guard.ts`", L("It was not renamed", "ไม่ได้เปลี่ยน")], answer: 1,
      explain: L("It became `proxy.ts`, and the exported function is called `proxy`.", "เปลี่ยนเป็น `proxy.ts` และ function ที่ export ชื่อ `proxy`") },
    { type: "mcq", q: L("What does wrapping a slow component in `<Suspense>` do?", "การห่อ component ที่ช้าด้วย `<Suspense>` ทำอะไร?"),
      options: [L("Caches it forever", "cache ไว้ตลอดไป"), L("Sends the rest of the page first and streams it in later", "ส่งส่วนอื่นของหน้าก่อน แล้วค่อย stream ส่วนนั้นตามมา"), L("Makes it a client component", "ทำให้เป็น client component"), L("Skips server rendering", "ข้ามการ render บน server")], answer: 1,
      explain: L("Suspense boundaries let the server stream HTML in chunks.", "Suspense ทำให้ server stream HTML ออกไปทีละส่วนได้") },
  ],
  cheat: [
    { title: L("File conventions", "ไฟล์พิเศษ"), rows: [
      ["page.tsx", L("Route UI", "UI ของ route")],
      ["layout.tsx", L("Shared wrapper; keeps state across navigation", "ส่วนครอบที่ใช้ร่วมกัน (state ไม่หาย)")],
      ["loading.tsx / error.tsx / not-found.tsx", L("Suspense fallback / error boundary / 404", "fallback ตอนโหลด / ตัวจับ error / 404")],
      ["route.ts", L("API endpoint: export GET, POST…", "API endpoint (export GET, POST…)")],
      ["[id]  [...all]  [[...opt]]", L("Dynamic, catch-all, optional catch-all", "dynamic, catch-all, catch-all แบบ optional")],
      ["(group)  _private  @slot", L("Route group, private folder, parallel route", "route group, folder ส่วนตัว, parallel route")],
    ]},
    { title: L("Rendering", "การ render"), rows: [
      ["export default async function Page()", L("Server component: await data directly", "server component, await ข้อมูลได้เลย")],
      ["'use client'", L("Enables hooks and events (top of the file)", "เปิดใช้ hook/event (บนสุดของไฟล์)")],
      ["const { id } = await params", L("Read route params (Promise)", "อ่าน param ของ route (Promise)")],
      ["const { q } = await searchParams", L("Read the query string (Promise)", "อ่าน query string (Promise)")],
      ["generateStaticParams()", L("Prerender dynamic routes", "prerender route แบบ dynamic")],
      ["<Suspense fallback={…}>", L("Stream slow parts", "stream ส่วนที่ช้า")],
    ]},
    { title: L("Caching & revalidating", "Cache และ revalidate"), rows: [
      ["'use cache'; cacheLife('hours')", L("Cache a function or component (Cache Components)", "cache function/component (Cache Components)")],
      ["cacheTag('posts')", L("Tag cached data", "ติด tag ให้ข้อมูลที่ cache")],
      ["updateTag('posts')", L("Expire now: read-your-own-writes (Server Actions only)", "ทำให้หมดอายุทันที (ใช้ใน Server Action เท่านั้น)")],
      ["revalidateTag('posts', 'max')", L("Stale-while-revalidate", "ใช้ของเก่าระหว่างรอของใหม่")],
      ["revalidatePath('/posts')", L("Invalidate by path", "ล้าง cache ตาม path")],
      ["fetch(u, { next: { revalidate: 60 } })", L("Time-based fetch cache", "cache fetch ตามเวลา")],
    ]},
    { title: L("Mutations & navigation", "แก้ไขข้อมูล และการนำทาง"), rows: [
      ["'use server'", L("Server Action module or function", "module/function ที่เป็น Server Action")],
      ["<form action={createPost}>", L("Progressive form", "form ที่ทำงานได้แม้ไม่มี JS")],
      ["useActionState(action, init)", L("Pending state and result of an action", "สถานะ pending และผลของ action")],
      ["<Link href='/x'>", L("Client navigation + prefetch", "นำทางฝั่ง client + prefetch")],
      ["useRouter().push / refresh()", L("Imperative navigation (client)", "สั่งนำทางด้วยโค้ด (client)")],
      ["redirect('/login'), notFound()", L("Server-side control flow", "ควบคุมการไหลฝั่ง server")],
    ]},
  ],
};
