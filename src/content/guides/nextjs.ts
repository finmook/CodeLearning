import { L, type Lesson } from "../types";

const BASICS = L("Routing basics", "พื้นฐาน routing");
const RENDER = L("Rendering & data", "การ render และข้อมูล");
const SERVER = L("Mutations & the server", "การแก้ไขข้อมูล และฝั่ง server");

export const lessons: Lesson[] = [
  {
    section: BASICS,
    title: L("How a Next.js app works", "Next.js ทำงานอย่างไร"),
    blocks: [
      { p: L(
        "Before writing any page, it helps to know what Next.js adds to React and what actually happens when someone opens your site. React by itself is a library for building UI in the browser. It does not decide your URLs, it does not run on a server, and it does not build your files for production. **Next.js** is a framework that adds those missing parts: routing, server rendering, data fetching, caching and a build system. This lesson explains the big picture and the words you will see in every later lesson.",
        "ก่อนเขียนหน้าแรก ควรรู้ก่อนว่า Next.js เพิ่มอะไรให้ React และเกิดอะไรขึ้นจริงๆ ตอนมีคนเปิดเว็บของเรา React เพียงตัวเดียวคือ library สำหรับสร้าง UI ใน browser มันไม่ได้กำหนด URL ไม่ได้รันบน server และไม่ได้ build ไฟล์สำหรับ production **Next.js** คือ framework ที่เติมส่วนที่ขาดเหล่านั้น ได้แก่ routing, การ render บน server, การดึงข้อมูล, caching และระบบ build บทนี้อธิบายภาพรวมและคำศัพท์ที่จะเจอในทุกบทถัดไป",
      )},
      { h: L("Words you need first", "คำศัพท์ที่ต้องรู้ก่อน") },
      { list: [
        L("**Server:** the computer that runs `next start` (or Vercel, or a Docker container). Code here can read the database and secret keys. The user never sees this code.", "**Server:** เครื่องที่รัน `next start` (หรือ Vercel หรือ Docker container) โค้ดที่นี่อ่าน database และ secret key ได้ ผู้ใช้ไม่เคยเห็นโค้ดส่วนนี้"),
        L("**Browser (client):** the user's Chrome or Safari. Code here can react to clicks and use `window`, but everything sent here can be read by anyone.", "**Browser (client):** Chrome หรือ Safari ของผู้ใช้ โค้ดที่นี่ตอบสนองต่อการคลิกและใช้ `window` ได้ แต่ทุกอย่างที่ส่งมาที่นี่ใครก็อ่านได้"),
        L("**Bundle:** the JavaScript files the browser downloads. Smaller bundles mean faster pages, especially on phones.", "**Bundle:** ไฟล์ JavaScript ที่ browser ดาวน์โหลด bundle เล็กลงหน้าเว็บก็เร็วขึ้น โดยเฉพาะบนมือถือ"),
        L("**Rendering:** turning components into HTML. Next.js renders on the server first, so the user sees content before any JavaScript runs.", "**Rendering:** การแปลง component ให้เป็น HTML Next.js render บน server ก่อน ผู้ใช้จึงเห็นเนื้อหาก่อนที่ JavaScript จะรัน"),
        L("**Hydration:** after the HTML arrives, React runs in the browser and attaches event handlers to it, so buttons start working. Before hydration the page is visible but not interactive.", "**Hydration:** หลัง HTML มาถึง React จะรันใน browser และผูก event handler เข้ากับ HTML นั้น ปุ่มจึงเริ่มกดได้ ก่อน hydration หน้าเว็บมองเห็นได้แต่ยังโต้ตอบไม่ได้"),
        L("**Prerendering:** rendering a page ahead of time, during `next build`, so the server can send ready-made HTML instantly instead of building it on every request.", "**Prerendering:** การ render หน้าเว็บไว้ล่วงหน้าตอน `next build` server จึงส่ง HTML สำเร็จรูปได้ทันที แทนที่จะสร้างใหม่ทุก request"),
      ]},
      { h: L("What happens when someone opens a page", "เกิดอะไรขึ้นเมื่อมีคนเปิดหน้าเว็บ") },
      { p: L(
        "Follow one request from start to finish. The order matters, because most beginner bugs come from assuming code runs somewhere it doesn't.",
        "ลองไล่ request หนึ่งตัวตั้งแต่ต้นจนจบ ลำดับนี้สำคัญ เพราะบั๊กส่วนใหญ่ของมือใหม่มาจากการคิดว่าโค้ดรันในที่ที่มันไม่ได้รัน",
      )},
      { code: `1. Browser asks for  GET /blog/hello
2. (optional) proxy.ts runs first: redirect, rewrite or add headers
3. Next.js matches the URL to app/blog/[slug]/page.tsx
4. On the SERVER: layouts + page render. Server Components fetch data here.
   → output: HTML  +  the "RSC payload" (a compact description of the tree)
5. Browser shows the HTML immediately (visible, not yet clickable)
6. Browser downloads JS only for Client Components ("use client")
7. Hydration: React attaches onClick etc. → the page is now interactive
8. User clicks a <Link>: no full reload. Next.js fetches the new
   RSC payload and swaps only the part of the page that changed.`, lang: "text" },
      { p: L(
        "Step 4 is the key idea of the modern App Router. Most of your components run **only on the server** and send no JavaScript at all. Only the parts that must react to the user are sent to the browser. That is why Next.js pages can be fast even when the app is large.",
        "ขั้นที่ 4 คือหัวใจของ App Router สมัยใหม่ component ส่วนใหญ่ของเรารัน **บน server เท่านั้น** และไม่ส่ง JavaScript ไปเลย เฉพาะส่วนที่ต้องตอบสนองต่อผู้ใช้เท่านั้นที่ถูกส่งไป browser นี่คือเหตุผลที่หน้าเว็บของ Next.js เร็วได้แม้ app จะใหญ่",
      )},
      { h: L("Project structure and commands", "โครงสร้าง project และคำสั่ง") },
      { code: `my-app/
  app/                 ← routes live here (the App Router)
    layout.tsx         ← the root layout: wraps every page, renders <html> and <body>
    page.tsx           ← the home page "/"
    globals.css
  public/              ← static files served as-is: /logo.png
  next.config.ts       ← framework options (e.g. cacheComponents: true)
  proxy.ts             ← optional: runs before every matched request
  .env.local           ← secrets for local development (never commit)
  package.json`, lang: "text" },
      { code: `npx create-next-app@latest my-app   # create a project
npm run dev                         # next dev: development server with hot reload
npm run build                       # next build: compile and prerender for production
npm run start                       # next start: run the production build`, lang: "bash" },
      { p: L(
        "The root layout is the one file every app must have. It wraps every page, and it is the only place that renders `<html>` and `<body>`.",
        "root layout คือไฟล์เดียวที่ทุก app ต้องมี มันครอบทุกหน้า และเป็นที่เดียวที่ render `<html>` และ `<body>`",
      )},
      { code: `// app/layout.tsx
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>   {/* children = the current page */}
    </html>
  );
}

// app/page.tsx  →  "/"
export default function Home() {
  return <h1>Hello Next.js</h1>;
}` },
      { warn: L(
        "There are two routers in Next.js. The old **Pages Router** lives in `pages/` and uses `getServerSideProps` and `next/router`. The **App Router** lives in `app/` and is what this track teaches. Many tutorials online still use the old one. If you see `getServerSideProps` or `router.query`, the tutorial is about the Pages Router.",
        "Next.js มี router สองแบบ **Pages Router** แบบเก่าอยู่ใน `pages/` และใช้ `getServerSideProps` กับ `next/router` ส่วน **App Router** อยู่ใน `app/` และเป็นสิ่งที่ track นี้สอน tutorial ออนไลน์จำนวนมากยังใช้แบบเก่า ถ้าเห็น `getServerSideProps` หรือ `router.query` แปลว่า tutorial นั้นพูดถึง Pages Router",
      )},
      { tip: L(
        "Next.js 16 uses Turbopack as the default bundler for both `next dev` and `next build`, so you don't need any flag for it. The development server is fast, but always run `npm run build` once before deploying. Some errors only appear during the production build.",
        "Next.js 16 ใช้ Turbopack เป็น bundler เริ่มต้นทั้ง `next dev` และ `next build` จึงไม่ต้องใส่ flag อะไร development server เร็วก็จริง แต่ควรรัน `npm run build` สักครั้งก่อน deploy เสมอ error บางอย่างจะโผล่เฉพาะตอน build สำหรับ production",
      )},
      { summary: [
        L("Next.js = React + routing + server rendering + data fetching + caching + build.", "Next.js = React + routing + การ render บน server + การดึงข้อมูล + caching + build"),
        L("Pages render on the server first; the browser shows HTML, then hydrates the interactive parts.", "หน้าเว็บ render บน server ก่อน browser แสดง HTML แล้วจึง hydrate ส่วนที่โต้ตอบได้"),
        L("`app/layout.tsx` (root layout) is required and renders `<html>` and `<body>`.", "`app/layout.tsx` (root layout) ต้องมีเสมอ และ render `<html>` กับ `<body>`"),
        L("`dev` for development, `build` + `start` for production.", "`dev` สำหรับพัฒนา, `build` + `start` สำหรับ production"),
      ]},
    ],
  },
  {
    section: BASICS,
    title: L("Routing with folders", "Routing ด้วย folder"),
    blocks: [
      { p: L(
        "In many frameworks you write a route table: 'URL `/about` → component `About`'. In the **App Router** (the `app/` directory) there is no table. Your folder structure **is** your URL structure. Create a folder and put a `page.tsx` in it, and you have a page. This lesson shows how folders, special files and route groups map to URLs.",
        "ใน framework หลายตัวเราต้องเขียนตาราง route เช่น 'URL `/about` → component `About`' แต่ใน **App Router** (directory `app/`) ไม่มีตารางแบบนั้น โครงสร้าง folder **คือ** โครงสร้าง URL สร้าง folder แล้วใส่ `page.tsx` ก็ได้หน้าเว็บแล้ว บทนี้แสดงว่า folder, ไฟล์พิเศษ และ route group จับคู่กับ URL อย่างไร",
      )},
      { h: L("Folders become URL segments", "folder กลายเป็นส่วนของ URL") },
      { p: L(
        "A **segment** is one piece of the URL between slashes. In `/blog/hello`, the segments are `blog` and `hello`. Each folder inside `app/` is one segment. A folder becomes a page people can visit only when it contains a `page.tsx`. Folders without one are just for organisation, so you can keep components next to the route that uses them.",
        "**segment** คือ URL หนึ่งท่อนระหว่างเครื่องหมาย / ใน `/blog/hello` มี segment คือ `blog` และ `hello` แต่ละ folder ใน `app/` คือหนึ่ง segment folder จะกลายเป็นหน้าที่คนเข้าชมได้ก็ต่อเมื่อมี `page.tsx` อยู่ข้างใน folder ที่ไม่มีไฟล์นี้มีไว้จัดระเบียบเท่านั้น จึงวาง component ไว้ข้างๆ route ที่ใช้มันได้",
      )},
      { code: `app/
  layout.tsx            → wraps every page (must render <html> and <body>)
  page.tsx              → /
  blog/
    page.tsx            → /blog
    [slug]/page.tsx     → /blog/hello, /blog/anything
    _components/        → private folder: never a route
      post-card.tsx
  (marketing)/
    about/page.tsx      → /about   (the "(group)" name is not in the URL)
  api/users/route.ts    → /api/users  (an API endpoint, no UI)`, lang: "text" },
      { p: L(
        "Read the tree line by line. `app/page.tsx` is the home page `/`. `app/blog/page.tsx` is `/blog`. `post-card.tsx` inside `_components` is just a component file. Even without the underscore it would not be a route, because it is not named `page.tsx`. The underscore makes the intention clear and guarantees Next.js ignores the folder.",
        "อ่าน tree ทีละบรรทัด `app/page.tsx` คือหน้าแรก `/` `app/blog/page.tsx` คือ `/blog` ส่วน `post-card.tsx` ใน `_components` เป็นแค่ไฟล์ component แม้ไม่มีขีดล่างมันก็ไม่ใช่ route เพราะไม่ได้ชื่อ `page.tsx` แต่ขีดล่างทำให้เจตนาชัดเจนและรับประกันว่า Next.js จะไม่สนใจ folder นี้",
      )},
      { h: L("Route groups and private folders", "Route group และ private folder") },
      { list: [
        L("**`(group)`**: a folder in parentheses organises routes without adding a URL segment. `app/(marketing)/about/page.tsx` is just `/about`. Groups are also useful for giving one set of pages its own layout, such as `(shop)` with a cart header and `(auth)` with a plain centred box.", "**`(group)`**: folder ในวงเล็บใช้จัดกลุ่ม route โดยไม่เพิ่ม segment ใน URL `app/(marketing)/about/page.tsx` เป็นแค่ `/about` group ยังมีประโยชน์ในการให้หน้ากลุ่มหนึ่งมี layout ของตัวเอง เช่น `(shop)` มี header ตะกร้าสินค้า และ `(auth)` เป็นกล่องเรียบๆ ตรงกลาง"),
        L("**`_folder`**: a folder starting with an underscore is private. Next.js never turns anything inside it into a route.", "**`_folder`**: folder ที่ขึ้นต้นด้วยขีดล่างเป็น folder ส่วนตัว Next.js จะไม่เปลี่ยนอะไรในนั้นให้เป็น route"),
      ]},
      { h: L("Special files", "ไฟล์พิเศษ") },
      { p: L(
        "Besides `page.tsx`, a few file names have special meaning in any folder. They apply to that segment and everything below it. Later lessons cover each in depth.",
        "นอกจาก `page.tsx` ยังมีชื่อไฟล์อีกไม่กี่ชื่อที่มีความหมายพิเศษในทุก folder และมีผลกับ segment นั้นรวมถึงทุกอย่างที่อยู่ข้างใต้ บทถัดๆ ไปจะลงรายละเอียดแต่ละตัว",
      )},
      { list: [
        L("`layout.tsx`: UI that wraps child pages and **stays mounted** when you navigate between them, such as a sidebar or header. State inside it is preserved.", "`layout.tsx`: UI ที่ครอบหน้าลูก และ **คงอยู่** ขณะเปลี่ยนหน้า เช่น sidebar หรือ header และ state ข้างในไม่หาย"),
        L("`loading.tsx`: shown instantly while the page loads its data (it becomes a Suspense fallback).", "`loading.tsx`: แสดงทันทีระหว่างที่หน้ากำลังโหลดข้อมูล (กลายเป็น fallback ของ Suspense)"),
        L("`error.tsx`: an error boundary that catches crashes in this segment; it must be a client component.", "`error.tsx`: error boundary ที่จับ error ใน segment นี้ และต้องเป็น client component"),
        L("`not-found.tsx`: shown when you call `notFound()` in this segment.", "`not-found.tsx`: แสดงเมื่อเรียก `notFound()` ใน segment นี้"),
        L("`route.ts`: an API endpoint instead of a page.", "`route.ts`: API endpoint แทนที่จะเป็นหน้าเว็บ"),
        L("`template.tsx`: like a layout, but it is re-created on every navigation, so its state resets.", "`template.tsx`: คล้าย layout แต่ถูกสร้างใหม่ทุกครั้งที่เปลี่ยนหน้า state ข้างในจึงถูก reset"),
      ]},
      { p: L(
        "When a segment has several of these files, Next.js nests them in a fixed order. Knowing the order explains, for example, why an `error.tsx` cannot catch an error thrown by the `layout.tsx` in the same folder: the layout is outside the error boundary.",
        "เมื่อ segment หนึ่งมีไฟล์เหล่านี้หลายตัว Next.js จะซ้อนมันตามลำดับที่ตายตัว การรู้ลำดับนี้อธิบายได้ เช่น ทำไม `error.tsx` จับ error ที่ `layout.tsx` ใน folder เดียวกัน throw ออกมาไม่ได้ เพราะ layout อยู่นอก error boundary",
      )},
      { code: `<Layout>
  <Template>
    <ErrorBoundary fallback={<Error />}>        ← error.tsx
      <Suspense fallback={<Loading />}>         ← loading.tsx
        <NotFoundBoundary fallback={<NotFound />}>  ← not-found.tsx
          <Page />                              ← page.tsx
        </NotFoundBoundary>
      </Suspense>
    </ErrorBoundary>
  </Template>
</Layout>`, lang: "tsx" },
      { warn: L(
        "A folder cannot have both `page.tsx` and `route.ts`. They would both answer the same URL, and Next.js reports a conflict. Put API endpoints under their own path, such as `app/api/...`.",
        "folder เดียวมีทั้ง `page.tsx` และ `route.ts` ไม่ได้ เพราะทั้งสองจะตอบ URL เดียวกัน และ Next.js จะแจ้งว่าชนกัน ให้วาง API endpoint ไว้ใต้ path ของมันเอง เช่น `app/api/...`",
      )},
      { tip: L(
        "Keep files close to where they are used. A component used only by `/blog` can live in `app/blog/_components/`. Shared code (database client, utilities) usually goes in a top-level `lib/` folder outside `app/`.",
        "วางไฟล์ไว้ใกล้ที่ใช้ component ที่ใช้แค่ใน `/blog` วางไว้ใน `app/blog/_components/` ได้ ส่วนโค้ดที่ใช้ร่วมกัน (database client, utility) มักอยู่ใน folder `lib/` ระดับบนสุดนอก `app/`",
      )},
      { summary: [
        L("Folder = URL segment; `page.tsx` makes it a page.", "folder = segment ของ URL และ `page.tsx` ทำให้เป็นหน้าเว็บ"),
        L("`(group)` folders don't appear in URLs; `_private` folders are never routes.", "folder แบบ `(group)` ไม่ปรากฏใน URL และ folder แบบ `_private` ไม่มีวันเป็น route"),
        L("Special files: layout, template, loading, error, not-found, route.", "ไฟล์พิเศษ: layout, template, loading, error, not-found, route"),
        L("They nest in a fixed order; an `error.tsx` doesn't catch its sibling layout's errors.", "ไฟล์เหล่านี้ซ้อนกันตามลำดับตายตัว และ `error.tsx` ไม่จับ error ของ layout ใน folder เดียวกัน"),
      ]},
    ],
  },
  {
    section: BASICS,
    title: L("Layouts and navigation", "Layout และการนำทาง"),
    blocks: [
      { p: L(
        "Most sites repeat the same frame on many pages: a header, a sidebar, a footer. Copying that frame into every page would be slow to change and would re-draw it on every click. **Layouts** solve this. This lesson also covers how users move between pages with `<Link>`, and why that feels instant.",
        "เว็บส่วนใหญ่มีกรอบเดิมซ้ำในหลายหน้า เช่น header, sidebar, footer ถ้า copy กรอบนี้ใส่ทุกหน้า จะแก้ยากและต้องวาดใหม่ทุกครั้งที่คลิก **Layout** แก้ปัญหานี้ บทนี้ยังสอนว่าผู้ใช้ย้ายไปมาระหว่างหน้าด้วย `<Link>` อย่างไร และทำไมจึงรู้สึกเร็วทันที",
      )},
      { h: L("Layouts nest", "Layout ซ้อนกันได้") },
      { p: L(
        "A `layout.tsx` receives a `children` prop. `children` is whatever is below it: a nested layout or the page. Layouts in parent folders wrap layouts in child folders, so a page at `/dashboard/settings` is rendered inside the root layout and then inside the dashboard layout.",
        "`layout.tsx` รับ prop ชื่อ `children` ซึ่งคือสิ่งที่อยู่ข้างใต้มัน อาจเป็น layout ที่ซ้อนอยู่หรือหน้าเว็บ layout ใน folder แม่จะครอบ layout ใน folder ลูก หน้า `/dashboard/settings` จึงถูก render อยู่ใน root layout แล้วอยู่ใน dashboard layout อีกชั้น",
      )},
      { code: `// app/dashboard/layout.tsx
import Link from "next/link";

export default function DashboardLayout({ children }: LayoutProps<"/dashboard">) {
  return (
    <div className="flex">
      <nav>
        <Link href="/dashboard">Overview</Link>
        <Link href="/dashboard/settings">Settings</Link>
      </nav>
      <main>{children}</main>     {/* the current dashboard page goes here */}
    </div>
  );
}

// What renders for /dashboard/settings:
// <RootLayout>
//   <DashboardLayout>
//     <SettingsPage />
//   </DashboardLayout>
// </RootLayout>` },
      { p: L(
        "`LayoutProps<\"/dashboard\">` and `PageProps<\"/blog/[slug]\">` are **global type helpers** that Next.js generates from your folders. You don't import them. They give `params` and `children` the correct types for that exact route.",
        "`LayoutProps<\"/dashboard\">` และ `PageProps<\"/blog/[slug]\">` คือ **type helper แบบ global** ที่ Next.js สร้างจาก folder ของเรา ไม่ต้อง import มันช่วยกำหนด type ของ `params` และ `children` ให้ตรงกับ route นั้นพอดี",
      )},
      { h: L("Why layouts stay mounted", "ทำไม layout จึงคงอยู่") },
      { p: L(
        "When you click from `/dashboard` to `/dashboard/settings`, only the `children` part changes. The dashboard layout is **not** re-rendered and its state is kept. If the sidebar has a search box with text in it, the text is still there. This is called **partial rendering**, and it is why navigation inside a section feels smooth.",
        "เมื่อคลิกจาก `/dashboard` ไป `/dashboard/settings` จะเปลี่ยนแค่ส่วน `children` dashboard layout **ไม่** ถูก render ใหม่ และ state ของมันยังอยู่ ถ้า sidebar มีช่องค้นหาที่พิมพ์ไว้ ข้อความก็ยังอยู่ เรียกว่า **partial rendering** และเป็นเหตุผลที่การนำทางภายในส่วนเดียวกันรู้สึกลื่น",
      )},
      { warn: L(
        "Because a layout does not re-render on navigation, it cannot read `searchParams`, and it should not be where you check 'is this user allowed to see this page?'. The check would run once and then be skipped on later navigations. Do auth checks in the page or close to the data (see the auth lesson).",
        "เพราะ layout ไม่ render ใหม่เมื่อเปลี่ยนหน้า มันจึงอ่าน `searchParams` ไม่ได้ และไม่ควรเป็นที่เช็กว่า 'ผู้ใช้คนนี้มีสิทธิ์ดูหน้านี้ไหม' เพราะการเช็กจะรันครั้งเดียวแล้วถูกข้ามในการนำทางครั้งต่อๆ ไป ให้เช็ก auth ในหน้าเว็บหรือใกล้กับข้อมูล (ดูบทเรื่อง auth)",
      )},
      { h: L("Linking with <Link>", "การลิงก์ด้วย <Link>") },
      { p: L(
        "A normal `<a href>` makes the browser throw away the page and download a new one: every layout re-renders and all state is lost. `<Link>` from `next/link` renders an `<a>` too, but intercepts the click. It fetches only what is new and swaps it in. It also **prefetches**: when a link scrolls into view, Next.js loads the target route in the background, so by the time you click, the data is often already there.",
        "`<a href>` ธรรมดาทำให้ browser ทิ้งหน้าเดิมแล้วดาวน์โหลดหน้าใหม่ทั้งหมด ทุก layout render ใหม่และ state หายหมด `<Link>` จาก `next/link` ก็ render เป็น `<a>` เช่นกัน แต่ดักการคลิกไว้ แล้วดึงเฉพาะส่วนที่ใหม่มาสลับใส่ มันยัง **prefetch** ด้วย คือเมื่อลิงก์เลื่อนเข้ามาในจอ Next.js จะโหลด route ปลายทางไว้เบื้องหลัง พอคลิกข้อมูลก็มักจะพร้อมแล้ว",
      )},
      { code: `import Link from "next/link";

<Link href="/blog/hello">Read the post</Link>
<Link href={{ pathname: "/search", query: { q: "next" } }}>Search</Link>   // → /search?q=next
<Link href="/terms" prefetch={false}>Terms</Link>                          // don't prefetch
<a href="https://react.dev">React docs</a>                                // external: plain <a> is fine` },
      { h: L("Navigating from code and highlighting the active link", "การนำทางจากโค้ด และไฮไลต์ลิงก์ที่ใช้อยู่") },
      { p: L(
        "Sometimes you navigate after something happens, not from a link. In a Client Component, the `useRouter` hook gives you `router.push(url)`, `router.replace(url)` (no new history entry), `router.back()` and `router.refresh()`. `usePathname()` returns the current path, which is useful for styling the active link. These hooks need the browser, so the file needs `\"use client\"`.",
        "บางครั้งเรานำทางหลังมีเหตุการณ์บางอย่าง ไม่ใช่จากลิงก์ ใน Client Component hook `useRouter` ให้ `router.push(url)`, `router.replace(url)` (ไม่เพิ่มประวัติ), `router.back()` และ `router.refresh()` ส่วน `usePathname()` คืน path ปัจจุบัน ใช้ตกแต่งลิงก์ที่กำลังเปิดอยู่ได้ hook เหล่านี้ต้องใช้ browser ไฟล์จึงต้องมี `\"use client\"`",
      )},
      { code: `// app/dashboard/_components/nav-link.tsx
"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  const pathname = usePathname();               // e.g. "/dashboard/settings"
  const active = pathname === href;
  return (
    <Link href={href} className={active ? "font-bold" : ""}>
      {children}
    </Link>
  );
}` },
      { p: L(
        "On the server there is no router object. Instead you call `redirect(\"/login\")` or `notFound()` from `next/navigation`. Both work by throwing a special signal that Next.js catches, so any code after them does not run.",
        "บน server ไม่มี object router ให้เรียก `redirect(\"/login\")` หรือ `notFound()` จาก `next/navigation` แทน ทั้งคู่ทำงานโดย throw สัญญาณพิเศษที่ Next.js จับไว้ โค้ดหลังจากนั้นจึงไม่ถูกรัน",
      )},
      { tip: L(
        "Import navigation hooks from `next/navigation`, not `next/router`. The old `next/router` belongs to the Pages Router and doesn't work in `app/`.",
        "import hook สำหรับการนำทางจาก `next/navigation` ไม่ใช่ `next/router` เพราะ `next/router` แบบเก่าเป็นของ Pages Router และใช้ใน `app/` ไม่ได้",
      )},
      { h: L("template.tsx: when you want a reset", "template.tsx: เมื่ออยากให้ reset") },
      { p: L(
        "A `template.tsx` wraps children like a layout, but it gets a new instance on every navigation, so its state and effects start fresh. Use it rarely, for example for an enter animation that should replay on each page, or a form that must reset when you move to a sibling page.",
        "`template.tsx` ครอบ children เหมือน layout แต่ได้ instance ใหม่ทุกครั้งที่นำทาง state และ effect จึงเริ่มใหม่ ใช้ไม่บ่อย เช่น animation ตอนเข้าหน้าที่ควรเล่นซ้ำทุกหน้า หรือ form ที่ต้อง reset เมื่อย้ายไปหน้าพี่น้อง",
      )},
      { summary: [
        L("`layout.tsx` wraps `children`; parent layouts wrap child layouts.", "`layout.tsx` ครอบ `children` และ layout แม่ครอบ layout ลูก"),
        L("Layouts stay mounted and keep state; don't do auth checks or read `searchParams` there.", "layout คงอยู่และเก็บ state ไว้ อย่าเช็ก auth หรืออ่าน `searchParams` ที่นั่น"),
        L("`<Link>` navigates without a full reload and prefetches routes in view.", "`<Link>` นำทางโดยไม่โหลดใหม่ทั้งหน้า และ prefetch route ที่อยู่ในจอ"),
        L("`useRouter`/`usePathname` in client code; `redirect`/`notFound` on the server; all from `next/navigation`.", "`useRouter`/`usePathname` ในโค้ดฝั่ง client, `redirect`/`notFound` บน server ทั้งหมดมาจาก `next/navigation`"),
      ]},
    ],
  },
  {
    section: BASICS,
    title: L("Dynamic routes, params and searchParams", "Dynamic route, params และ searchParams"),
    blocks: [
      { p: L(
        "A blog may have a thousand posts. You don't create a thousand folders. You create one **dynamic segment** that matches any value, and the page reads which value it got. This lesson covers the three kinds of dynamic segments, how to read them (they are Promises since Next.js 15), how to read the query string, and how to prerender known values.",
        "blog อาจมีพันบทความ เราไม่สร้างพัน folder แต่สร้าง **dynamic segment** หนึ่งตัวที่จับค่าอะไรก็ได้ แล้วให้หน้าเว็บอ่านว่าได้ค่าอะไรมา บทนี้สอน dynamic segment ทั้งสามแบบ วิธีอ่านค่า (เป็น Promise ตั้งแต่ Next.js 15) วิธีอ่าน query string และวิธี prerender ค่าที่รู้ล่วงหน้า",
      )},
      { h: L("Three kinds of dynamic segments", "dynamic segment สามแบบ") },
      { code: `Folder                         Matches                       params
app/blog/[slug]/page.tsx       /blog/hello                   { slug: "hello" }
app/shop/[...parts]/page.tsx   /shop/a  /shop/a/b/c          { parts: ["a", "b", "c"] }
                               (NOT /shop)
app/docs/[[...parts]]/page.tsx /docs  /docs/a/b              { parts: undefined } or ["a","b"]`, lang: "text" },
      { list: [
        L("**`[slug]`** matches exactly one segment. The name inside the brackets becomes the key in `params`.", "**`[slug]`** จับ segment หนึ่งตัวพอดี ชื่อในวงเล็บกลายเป็น key ใน `params`"),
        L("**`[...parts]`** is **catch-all**: one or more segments, given to you as an array.", "**`[...parts]`** คือ **catch-all**: จับหนึ่ง segment ขึ้นไป และให้มาเป็น array"),
        L("**`[[...parts]]`** is **optional catch-all**: zero or more segments, so it also matches the bare `/docs`.", "**`[[...parts]]`** คือ **optional catch-all**: จับศูนย์ segment ขึ้นไป จึงจับ `/docs` เปล่าๆ ได้ด้วย"),
      ]},
      { h: L("Reading params in a page", "อ่าน params ในหน้าเว็บ") },
      { p: L(
        "The page receives a `params` prop. Since Next.js 15, `params` is a **Promise**: a value that will be ready later. You must `await` it before you can read `slug`. The reason is performance: Next.js can start rendering parts of the page that don't need the params before the values are resolved.",
        "หน้าเว็บรับ prop ชื่อ `params` ตั้งแต่ Next.js 15 `params` เป็น **Promise** คือค่าที่จะพร้อมทีหลัง ต้อง `await` ก่อนจึงอ่าน `slug` ได้ เหตุผลคือเรื่อง performance Next.js เริ่ม render ส่วนของหน้าที่ไม่ต้องใช้ params ได้ก่อนที่ค่าจะพร้อม",
      )},
      { code: `// app/blog/[slug]/page.tsx
import { notFound } from "next/navigation";

export default async function Post({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;        // 1. wait for the params: slug = "hello"
  const post = await getPost(slug);     // 2. load the post from the database
  if (!post) notFound();                // 3. unknown slug → show not-found.tsx (404)
  return (                              // 4. only reached when the post exists
    <article>
      <h1>{post.title}</h1>
      <p>{post.body}</p>
    </article>
  );
}` },
      { p: L(
        "Walk through `/blog/hello`: `params` resolves to `{ slug: \"hello\" }`, the database is queried, and the article renders. For `/blog/missing`, `getPost` returns `null`, `notFound()` throws, and the nearest `not-found.tsx` is shown with a 404 status.",
        "ลองไล่ `/blog/hello`: `params` ได้ค่าเป็น `{ slug: \"hello\" }`, query database แล้ว render บทความ ส่วน `/blog/missing` `getPost` คืน `null`, `notFound()` throw และแสดง `not-found.tsx` ที่ใกล้ที่สุดพร้อม status 404",
      )},
      { warn: L(
        "Forgetting to `await params` is the most common error when upgrading to Next.js 15+. `params.slug` without await gives `undefined`, and TypeScript complains. In a Client Component that receives `params` as a prop, unwrap it with React's `use(params)`, or call the `useParams()` hook instead.",
        "การลืม `await params` คือ error ที่เจอบ่อยที่สุดตอนอัปเกรดเป็น Next.js 15+ `params.slug` โดยไม่ await จะได้ `undefined` และ TypeScript จะเตือน ถ้าอยู่ใน Client Component ที่รับ `params` เป็น prop ให้แกะด้วย `use(params)` ของ React หรือเรียก hook `useParams()` แทน",
      )},
      { h: L("Reading the query string", "การอ่าน query string") },
      { p: L(
        "The **query string** is the part after `?`, such as `/products?page=2&sort=price`. A page gets it as `searchParams`, which is also a Promise. Each value can be a string, an array (when the key repeats, like `?tag=a&tag=b`) or `undefined`, so convert it carefully.",
        "**query string** คือส่วนหลัง `?` เช่น `/products?page=2&sort=price` หน้าเว็บได้รับมันเป็น `searchParams` ซึ่งเป็น Promise เช่นกัน แต่ละค่าอาจเป็น string, array (เมื่อ key ซ้ำ เช่น `?tag=a&tag=b`) หรือ `undefined` จึงต้องแปลงอย่างระวัง",
      )},
      { code: `// app/products/page.tsx   →   /products?page=2&sort=price
export default async function Products({ searchParams }: PageProps<"/products">) {
  const sp = await searchParams;                 // { page: "2", sort: "price" }
  const page = Number(sp.page ?? "1");           // strings! convert to a number
  const sort = sp.sort === "price" ? "price" : "name";   // never trust input
  const products = await listProducts({ page, sort });
  return <ProductList items={products} />;
}` },
      { p: L(
        "Reading `searchParams` means the page depends on the request, so it is rendered when the request arrives, not prerendered at build time. In a Client Component, use the `useSearchParams()` hook instead, for example in a filter box that updates the URL as the user types.",
        "การอ่าน `searchParams` ทำให้หน้าเว็บขึ้นกับ request จึงถูก render ตอน request มาถึง ไม่ได้ prerender ตอน build ถ้าอยู่ใน Client Component ให้ใช้ hook `useSearchParams()` แทน เช่น ในช่องกรองที่อัปเดต URL ตามที่ผู้ใช้พิมพ์",
      )},
      { h: L("Prerendering known values with generateStaticParams", "prerender ค่าที่รู้ล่วงหน้าด้วย generateStaticParams") },
      { p: L(
        "If you know the possible values at build time, export `generateStaticParams`. During `next build`, Next.js calls it, gets a list of params, and renders one HTML page for each. Visitors then get ready-made HTML, the fastest option. It runs only at build time, never in the browser.",
        "ถ้ารู้ค่าที่เป็นไปได้ตั้งแต่ตอน build ให้ export `generateStaticParams` ระหว่าง `next build` Next.js จะเรียกมัน ได้รายการ params มา แล้ว render HTML หนึ่งหน้าต่อหนึ่งค่า ผู้เข้าชมจึงได้ HTML สำเร็จรูป ซึ่งเร็วที่สุด function นี้รันตอน build เท่านั้น ไม่เคยรันใน browser",
      )},
      { code: `// app/blog/[slug]/page.tsx
export async function generateStaticParams() {
  const posts = await getAllPosts();               // runs during next build
  return posts.map((p) => ({ slug: p.slug }));     // [{ slug: "hello" }, { slug: "intro" }]
}
// build output: /blog/hello and /blog/intro are prerendered HTML` },
      { tip: L(
        "Treat `params` and `searchParams` as user input. Anyone can type any URL. Validate them (check the type, allowed values, length) before using them in a database query.",
        "ให้มอง `params` และ `searchParams` เป็น input จากผู้ใช้ ใครจะพิมพ์ URL อะไรก็ได้ ต้อง validate (เช็ก type, ค่าที่อนุญาต, ความยาว) ก่อนนำไปใช้ใน query ของ database",
      )},
      { summary: [
        L("`[slug]` = one segment; `[...x]` = one or more; `[[...x]]` = zero or more.", "`[slug]` = หนึ่ง segment, `[...x]` = หนึ่งขึ้นไป, `[[...x]]` = ศูนย์ขึ้นไป"),
        L("`params` and `searchParams` are Promises: `await` them in server pages.", "`params` และ `searchParams` เป็น Promise ต้อง `await` ในหน้าเว็บฝั่ง server"),
        L("Client components use `useParams()` / `useSearchParams()` or `use(params)`.", "client component ใช้ `useParams()` / `useSearchParams()` หรือ `use(params)`"),
        L("`generateStaticParams` prerenders known pages at build time.", "`generateStaticParams` prerender หน้าที่รู้ล่วงหน้าตอน build"),
      ]},
    ],
  },
  {
    section: RENDER,
    title: L("Server vs Client Components", "Server Component vs Client Component"),
    blocks: [
      { p: L(
        "This is the most important idea in modern Next.js, and the topic interviewers ask about most. Every component runs in one of two places. **Server Components** run only on the server; their JavaScript is never sent to the browser. **Client Components** are sent to the browser and can be interactive. Deciding where each piece runs is the main design decision of every page.",
        "นี่คือแนวคิดที่สำคัญที่สุดของ Next.js สมัยใหม่ และเป็นหัวข้อที่ผู้สัมภาษณ์ถามมากที่สุด ทุก component ทำงานในที่ใดที่หนึ่งจากสองที่ **Server Component** ทำงานบน server เท่านั้น JavaScript ของมันไม่เคยถูกส่งไปที่ browser ส่วน **Client Component** ถูกส่งไปที่ browser และโต้ตอบกับผู้ใช้ได้ การตัดสินใจว่าแต่ละส่วนทำงานที่ไหนคือการออกแบบหลักของทุกหน้า",
      )},
      { h: L("Server Components (the default)", "Server Component (ค่าเริ่มต้น)") },
      { p: L(
        "In the `app/` directory, every component is a Server Component unless you say otherwise. It can be an `async` function, read files or the database directly, and keep secrets (API keys) safe because the code never reaches the browser. The page loads faster because there's less JavaScript to download. What it **can't** do is anything interactive: no `useState`, no `useEffect`, no `onClick`, no `window` or `localStorage`.",
        "ใน directory `app/` ทุก component เป็น Server Component เว้นแต่จะบอกเป็นอย่างอื่น มันเป็น `async` function ได้ อ่านไฟล์หรือ database ได้ตรงๆ และเก็บความลับ (API key) ได้อย่างปลอดภัย เพราะโค้ดไม่เคยไปถึง browser หน้าเว็บจึงโหลดเร็วขึ้นเพราะมี JavaScript ให้ดาวน์โหลดน้อยลง สิ่งที่มัน **ทำไม่ได้** คืออะไรก็ตามที่โต้ตอบ: ไม่มี `useState`, ไม่มี `useEffect`, ไม่มี `onClick`, ไม่มี `window` หรือ `localStorage`",
      )},
      { code: `// app/products/page.tsx — a Server Component (no directive needed)
import { AddToCart } from "./add-to-cart";

export default async function Products() {
  const products = await db.product.findMany();   // runs on the server only
  return products.map((p) => (
    <div key={p.id}>
      {p.name} <AddToCart id={p.id} />            {/* a Client Component inside */}
    </div>
  ));
}` },
      { h: L("Client Components", "Client Component") },
      { p: L(
        "Put `\"use client\"` at the very top of a file when a component needs state, effects, event handlers or browser APIs. The directive marks a **boundary**: that file, and everything it imports, becomes part of the browser bundle. A Client Component is still rendered to HTML on the server first, so the user sees it immediately, and is then **hydrated** in the browser to become interactive.",
        "ใส่ `\"use client\"` ไว้บนสุดของไฟล์เมื่อ component ต้องใช้ state, effect, event handler หรือ API ของ browser directive นี้ทำเครื่องหมาย **ขอบเขต (boundary)** ไฟล์นั้นและทุกอย่างที่มัน import จะกลายเป็นส่วนหนึ่งของ bundle ที่ส่งไป browser Client Component ยังถูก render เป็น HTML บน server ก่อน ผู้ใช้จึงเห็นทันที แล้วจึงถูก **hydrate** ใน browser เพื่อให้โต้ตอบได้",
      )},
      { code: `// app/products/add-to-cart.tsx
"use client";
import { useState } from "react";

export function AddToCart({ id }: { id: string }) {
  const [added, setAdded] = useState(false);
  return <button onClick={() => setAdded(true)}>{added ? "Added" : "Add"}</button>;
}` },
      { p: L(
        "Trace what happens for the products page above. On the server, `Products` runs, queries the database, and renders. When it reaches `<AddToCart>`, the server renders the button's initial HTML (\"Add\") and leaves a note saying 'the browser must load `add-to-cart.js` here'. In the browser, the list appears from the HTML. Then `add-to-cart.js` downloads, React hydrates each button, and clicks start working. The database code never left the server.",
        "ลองไล่สิ่งที่เกิดกับหน้า products ข้างบน บน server `Products` รัน query database แล้ว render เมื่อถึง `<AddToCart>` server จะ render HTML เริ่มต้นของปุ่ม (\"Add\") และทิ้งโน้ตไว้ว่า 'browser ต้องโหลด `add-to-cart.js` ตรงนี้' ใน browser รายการสินค้าแสดงจาก HTML จากนั้น `add-to-cart.js` ถูกดาวน์โหลด React hydrate ทุกปุ่ม แล้วการคลิกจึงเริ่มทำงาน โค้ด database ไม่เคยออกจาก server เลย",
      )},
      { h: L("Which one do I need?", "ควรใช้แบบไหน?") },
      { code: `Need to…                                          Use
fetch data from a database or API, use secrets     Server Component
reduce JavaScript sent to the browser              Server Component
useState / useReducer / useEffect                  Client Component
onClick, onChange, onSubmit handlers               Client Component
window, localStorage, navigator, geolocation       Client Component
React context (createContext / useContext)         Client Component`, lang: "text" },
      { h: L("Rules for mixing them", "กฎในการใช้ร่วมกัน") },
      { list: [
        L("**Push `\"use client\"` to the leaves.** Make only the small interactive parts client components (a button, a form, a search box), and keep the page and layout on the server. Marking a whole page as client ships all of it, and everything it imports, to the browser.", "**ดัน `\"use client\"` ไปที่ปลายของ tree** ให้แค่ส่วนเล็กๆ ที่โต้ตอบเป็น client component (ปุ่ม, form, ช่องค้นหา) และให้หน้ากับ layout อยู่บน server ถ้าทำทั้งหน้าเป็น client จะส่งทั้งหมด รวมทั้งทุกอย่างที่มัน import ไปที่ browser"),
        L("**Props crossing from server to client must be serialisable.** To serialise means to turn a value into text so it can travel over the network. Strings, numbers, booleans, plain objects, arrays, `Date`, `Map`, `Set` and Promises are fine. Functions and class instances are not. The one exception is Server Actions, which you can pass as props.", "**props ที่ส่งข้ามจาก server ไป client ต้อง serialize ได้** การ serialize คือการแปลงค่าให้เป็นข้อความเพื่อส่งผ่าน network ได้ string, ตัวเลข, boolean, object ธรรมดา, array, `Date`, `Map`, `Set` และ Promise ส่งได้ แต่ function และ instance ของ class ส่งไม่ได้ ยกเว้น Server Action ที่ส่งเป็น prop ได้"),
        L("**A Client Component can't import a Server Component,** because anything imported into a client file becomes client code. But it can render one passed to it as `children` or another prop. That's how a client-side modal or tabs component can contain server-rendered content.", "**Client Component import Server Component ไม่ได้** เพราะอะไรก็ตามที่ถูก import เข้าไฟล์ client จะกลายเป็นโค้ด client แต่มันแสดงตัวที่ส่งเข้ามาเป็น `children` หรือ prop อื่นได้ นี่คือวิธีที่ modal หรือ tabs ฝั่ง client มีเนื้อหาที่ render บน server อยู่ข้างในได้"),
      ]},
      { code: `// app/_components/tabs.tsx — a client wrapper that receives server content
"use client";
import { useState } from "react";

export function Tabs({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(true);
  return (
    <section>
      <button onClick={() => setOpen(!open)}>Toggle</button>
      {open && children}
    </section>
  );
}

// app/product/page.tsx — a Server Component
<Tabs>
  <Reviews />        {/* still a Server Component: rendered on the server, passed in as children */}
</Tabs>` },
      { h: L("Context providers", "Context provider") },
      { p: L(
        "React context (for a theme, or the current user) only works in Client Components. The usual pattern is a small client `Providers` component that wraps `children`, used in the root layout. Because the layout passes the page in as `children`, the pages stay Server Components.",
        "React context (สำหรับ theme หรือผู้ใช้ปัจจุบัน) ใช้ได้เฉพาะใน Client Component วิธีที่นิยมคือสร้าง component `Providers` ฝั่ง client ตัวเล็กๆ ที่ครอบ `children` แล้วใช้ใน root layout เพราะ layout ส่งหน้าเว็บเข้าไปเป็น `children` หน้าเว็บจึงยังเป็น Server Component",
      )},
      { code: `// app/providers.tsx
"use client";
import { createContext, useState } from "react";
export const ThemeContext = createContext("light");

export function Providers({ children }: { children: React.ReactNode }) {
  const [theme] = useState("light");
  return <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>;
}

// app/layout.tsx (Server Component)
<body><Providers>{children}</Providers></body>` },
      { h: L("Keeping secrets on the server", "เก็บความลับไว้บน server") },
      { p: L(
        "A shared helper file can be imported by both kinds of component. If a client file accidentally imports a helper that uses `process.env.DB_PASSWORD`, that code is bundled for the browser. Add `import \"server-only\"` at the top of server-only modules. Then importing them from a Client Component becomes a build error instead of a silent leak.",
        "ไฟล์ helper ที่ใช้ร่วมกันถูก import ได้จาก component ทั้งสองแบบ ถ้าไฟล์ client เผลอ import helper ที่ใช้ `process.env.DB_PASSWORD` โค้ดนั้นจะถูกรวมไปใน bundle ของ browser ให้ใส่ `import \"server-only\"` ไว้บนสุดของ module ที่ใช้เฉพาะ server การ import มันจาก Client Component จะกลายเป็น error ตอน build แทนที่จะรั่วออกไปเงียบๆ",
      )},
      { code: `// lib/data.ts
import "server-only";          // build error if a Client Component imports this file

export async function getSecretReport() {
  const res = await fetch("https://internal.api/report", {
    headers: { authorization: process.env.API_KEY! },   // never reaches the browser
  });
  return res.json();
}` },
      { warn: L(
        "Common mistake: adding `\"use client\"` to a page just to use one `useState`. Now the page can't be `async`, can't query the database, and ships every import to the browser. Instead, move the interactive bit into its own small client component and keep the page on the server.",
        "ข้อผิดพลาดที่พบบ่อย: ใส่ `\"use client\"` ที่หน้าเว็บเพียงเพื่อใช้ `useState` ตัวเดียว ผลคือหน้านั้นเป็น `async` ไม่ได้, query database ไม่ได้ และส่งทุก import ไปที่ browser ให้ย้ายส่วนที่โต้ตอบไปเป็น client component เล็กๆ ของมันเอง แล้วให้หน้าเว็บอยู่บน server",
      )},
      { tip: L(
        "Interview answer: 'Server Components cut the JavaScript bundle and fetch data close to the database. Client Components add interactivity. I default to server and opt into client only where I need state or events.'",
        "คำตอบตอนสัมภาษณ์: 'Server Component ลดขนาด JavaScript bundle และดึงข้อมูลใกล้ database ส่วน Client Component เพิ่มการโต้ตอบ ผมใช้ server เป็นค่าเริ่มต้น และเลือกใช้ client เฉพาะจุดที่ต้องใช้ state หรือ event'",
      )},
      { summary: [
        L("Default = Server Component: async, direct data access, no JS shipped, no interactivity.", "ค่าเริ่มต้น = Server Component: เป็น async ได้, เข้าถึงข้อมูลตรงๆ, ไม่ส่ง JS และโต้ตอบไม่ได้"),
        L("`\"use client\"` marks a boundary for state, effects, events, browser APIs and context.", "`\"use client\"` ทำเครื่องหมายขอบเขต สำหรับ state, effect, event, API ของ browser และ context"),
        L("Keep client components small, at the leaves; pass server content in as `children`.", "ให้ client component เล็กและอยู่ที่ปลายของ tree และส่งเนื้อหาจาก server เข้าไปเป็น `children`"),
        L("Server → client props must be serialisable; protect secrets with `import \"server-only\"`.", "props จาก server ไป client ต้อง serialize ได้ และป้องกันความลับด้วย `import \"server-only\"`"),
      ]},
    ],
  },
  {
    section: RENDER,
    title: L("Fetching data and streaming", "การดึงข้อมูล และ streaming"),
    blocks: [
      { p: L(
        "In a plain React app you load data with `useEffect`: the page renders empty, then the browser calls an API, then the page renders again. That means a blank screen, two round trips, and an API you must build. In the App Router, a Server Component simply `await`s the data before it renders. This lesson covers fetching, doing requests in parallel, avoiding duplicate requests, and **streaming** slow parts so they don't block the page.",
        "ใน React app ธรรมดาเราโหลดข้อมูลด้วย `useEffect` คือหน้าเว็บ render ว่างๆ ก่อน แล้ว browser เรียก API แล้วหน้าเว็บ render อีกรอบ ผลคือจอว่าง ต้องไปกลับสองรอบ และต้องสร้าง API เอง ใน App Router Server Component แค่ `await` ข้อมูลก่อน render บทนี้สอนการดึงข้อมูล การทำ request แบบขนาน การหลีกเลี่ยง request ซ้ำ และการ **stream** ส่วนที่ช้าเพื่อไม่ให้ขวางทั้งหน้า",
      )},
      { h: L("Fetching in a Server Component", "การดึงข้อมูลใน Server Component") },
      { p: L(
        "Make the component `async` and await whatever you need: `fetch`, an ORM like Prisma or Drizzle, or a file read. The code runs on the server, so the database connection and credentials stay private, and the HTML that reaches the browser already contains the data.",
        "ทำ component ให้เป็น `async` แล้ว await สิ่งที่ต้องการ ไม่ว่าจะเป็น `fetch`, ORM อย่าง Prisma หรือ Drizzle หรือการอ่านไฟล์ โค้ดรันบน server การเชื่อมต่อ database และ credential จึงเป็นความลับ และ HTML ที่ไปถึง browser มีข้อมูลอยู่แล้ว",
      )},
      { code: `// app/posts/page.tsx
export default async function Posts() {
  const res = await fetch("https://api.example.com/posts");
  const posts: { id: string; title: string }[] = await res.json();
  return (
    <ul>
      {posts.map((p) => <li key={p.id}>{p.title}</li>)}
    </ul>
  );
}` },
      { h: L("Sequential vs parallel", "ทำทีละตัว vs ทำพร้อมกัน") },
      { p: L(
        "Each `await` pauses the function until that promise finishes. Two awaits in a row therefore run **one after the other**, even when the second doesn't need the first. If each takes 1 second, the page waits 2 seconds. Start both first, then await them together with `Promise.all`, and the page waits about 1 second.",
        "`await` แต่ละตัวหยุด function ไว้จนกว่า promise นั้นจะเสร็จ await สองตัวติดกันจึงรัน **ทีละตัว** แม้ตัวที่สองไม่ต้องใช้ผลของตัวแรก ถ้าแต่ละตัวใช้ 1 วินาที หน้าเว็บจะรอ 2 วินาที ให้เริ่มทั้งสองตัวก่อน แล้ว await พร้อมกันด้วย `Promise.all` หน้าเว็บจะรอประมาณ 1 วินาที",
      )},
      { code: `// ❌ sequential: about 2 s
const user = await getUser(id);       // 1 s
const orders = await getOrders(id);   // 1 s, starts only after getUser finishes

// ✅ parallel: about 1 s
const [user2, orders2] = await Promise.all([getUser(id), getOrders(id)]);

// ✅ sequential is correct when the second call NEEDS the first result
const author = await getAuthor(id);
const books = await getBooks(author.publisherId);` },
      { h: L("Avoiding duplicate requests with React cache", "หลีกเลี่ยง request ซ้ำด้วย cache ของ React") },
      { p: L(
        "Often the layout, the page and `generateMetadata` all need the same user or post. Passing it down through props everywhere is awkward. Instead, wrap the loader in React's `cache()`. During one request, the first call runs the query and later calls with the same arguments reuse the result. It is per request only: the next visitor triggers a fresh query.",
        "บ่อยครั้งที่ layout, หน้าเว็บ และ `generateMetadata` ต้องใช้ผู้ใช้หรือบทความเดียวกัน การส่งต่อผ่าน props ทุกที่นั้นลำบาก ให้ห่อ function โหลดข้อมูลด้วย `cache()` ของ React แทน ภายใน request เดียว การเรียกครั้งแรกจะรัน query และการเรียกครั้งต่อไปด้วย argument เดียวกันจะใช้ผลเดิม มันมีผลแค่ภายใน request เดียว ผู้เข้าชมคนถัดไปจะ query ใหม่",
      )},
      { code: `// lib/data.ts
import { cache } from "react";

export const getPost = cache(async (slug: string) => {
  return db.post.findUnique({ where: { slug } });   // runs once per request per slug
});

// page.tsx and generateMetadata both call getPost(slug) → one database query` },
      { h: L("Streaming with Suspense", "Streaming ด้วย Suspense") },
      { p: L(
        "If one part of a page is slow (say, reviews from a slow API), you don't want the whole page to wait. Wrap that part in `<Suspense>`. Next.js immediately sends the rest of the page plus the **fallback**, then **streams** the slow part into place when it's ready, over the same HTTP response. **Streaming** means sending the HTML in pieces instead of all at once.",
        "ถ้าบางส่วนของหน้าช้า (เช่น รีวิวจาก API ที่ช้า) เราไม่อยากให้ทั้งหน้ารอ ให้ครอบส่วนนั้นด้วย `<Suspense>` Next.js จะส่งส่วนที่เหลือของหน้าพร้อม **fallback** ไปทันที แล้วจึง **stream** ส่วนที่ช้าเข้ามาแทนที่เมื่อพร้อม ผ่าน HTTP response เดิม **streaming** คือการส่ง HTML ทีละส่วนแทนที่จะส่งทีเดียวทั้งหมด",
      )},
      { code: `import { Suspense } from "react";

export default function ProductPage() {
  return (
    <>
      <ProductInfo />                              {/* fast: in the first chunk */}
      <Suspense fallback={<p>Loading reviews…</p>}>
        <Reviews />                                {/* slow: streams in when ready */}
      </Suspense>
    </>
  );
}

async function Reviews() {
  const reviews = await getReviews();             // takes 3 s
  return <ul>{reviews.map((r) => <li key={r.id}>{r.text}</li>)}</ul>;
}` },
      { p: L(
        "Timeline for the page above: at 0 s the user sees the product info and 'Loading reviews…'. At 3 s the reviews arrive and replace the fallback. Without Suspense, the user would stare at a blank page for 3 seconds. A `loading.tsx` file does the same thing for a whole route segment: Next.js wraps the page in a Suspense boundary that uses it as the fallback.",
        "ลำดับเวลาของหน้าข้างบน: วินาทีที่ 0 ผู้ใช้เห็นข้อมูลสินค้าและ 'Loading reviews…' วินาทีที่ 3 รีวิวมาถึงและแทนที่ fallback ถ้าไม่มี Suspense ผู้ใช้จะจ้องหน้าว่างๆ 3 วินาที ไฟล์ `loading.tsx` ทำแบบเดียวกันสำหรับทั้ง route segment โดย Next.js ครอบหน้าเว็บด้วย Suspense ที่ใช้ไฟล์นั้นเป็น fallback",
      )},
      { h: L("Passing a promise to a Client Component", "ส่ง promise ให้ Client Component") },
      { p: L(
        "A Server Component can start a fetch **without awaiting it** and pass the promise down. The Client Component reads it with React's `use()` hook, which suspends until the data is ready. This lets an interactive component show server data without its own `useEffect`.",
        "Server Component เริ่ม fetch ได้ **โดยไม่ต้อง await** แล้วส่ง promise ลงไป Client Component อ่านมันด้วย hook `use()` ของ React ซึ่งจะรอ (suspend) จนกว่าข้อมูลจะพร้อม วิธีนี้ทำให้ component ที่โต้ตอบได้แสดงข้อมูลจาก server ได้โดยไม่ต้องมี `useEffect` ของตัวเอง",
      )},
      { code: `// app/blog/page.tsx (server)
export default function Page() {
  const posts = getPosts();                 // no await: a Promise
  return (
    <Suspense fallback={<p>Loading…</p>}>
      <PostList posts={posts} />
    </Suspense>
  );
}

// app/blog/post-list.tsx (client)
"use client";
import { use } from "react";
export function PostList({ posts }: { posts: Promise<Post[]> }) {
  const all = use(posts);                   // suspends until resolved
  return <ul>{all.map((p) => <li key={p.id}>{p.title}</li>)}</ul>;
}` },
      { warn: L(
        "Don't create a Route Handler just so your own Server Component can `fetch(\"/api/...\")` from it. That adds an extra HTTP hop for nothing. A Server Component can call the database or the data function directly.",
        "อย่าสร้าง Route Handler เพียงเพื่อให้ Server Component ของเราเอง `fetch(\"/api/...\")` จากมัน เพราะเพิ่มการเรียก HTTP อีกรอบโดยไม่ได้อะไร Server Component เรียก database หรือ function ดึงข้อมูลได้ตรงๆ",
      )},
      { tip: L(
        "Client-side fetching (SWR or TanStack Query) still has a place: data that changes while the user is on the page, such as live notifications, or data that depends on what the user is typing. For the first load of a page, prefer the server.",
        "การดึงข้อมูลฝั่ง client (SWR หรือ TanStack Query) ยังมีที่ใช้ เช่น ข้อมูลที่เปลี่ยนขณะผู้ใช้อยู่บนหน้า อย่างการแจ้งเตือนสด หรือข้อมูลที่ขึ้นกับสิ่งที่ผู้ใช้พิมพ์ แต่สำหรับการโหลดหน้าครั้งแรก ให้ใช้ server เป็นหลัก",
      )},
      { summary: [
        L("Await data directly in async Server Components; no `useEffect`, no extra API.", "await ข้อมูลตรงๆ ใน async Server Component ไม่ต้องมี `useEffect` หรือ API เพิ่ม"),
        L("Independent requests: start together with `Promise.all`.", "request ที่ไม่ขึ้นต่อกัน: เริ่มพร้อมกันด้วย `Promise.all`"),
        L("React `cache()` dedupes the same call within one request.", "`cache()` ของ React ตัดการเรียกซ้ำภายใน request เดียว"),
        L("`<Suspense>` / `loading.tsx` stream slow parts; `use(promise)` reads server data in client code.", "`<Suspense>` / `loading.tsx` stream ส่วนที่ช้า และ `use(promise)` อ่านข้อมูลจาก server ในโค้ดฝั่ง client"),
      ]},
    ],
  },
  {
    section: RENDER,
    title: L("Caching and revalidation", "Caching และ revalidation"),
    blocks: [
      { p: L(
        "Fetching on every request is always fresh but can be slow and expensive. **Caching** means storing a result so the next request can reuse it instead of doing the work again. The hard part is deciding how long a result stays valid and how to throw it away when the data changes. That second part is called **revalidation**. Next.js 16 makes caching explicit with **Cache Components**: nothing is cached unless you ask.",
        "การดึงข้อมูลทุก request ได้ข้อมูลสดเสมอ แต่อาจช้าและเปลือง **caching** คือการเก็บผลลัพธ์ไว้ให้ request ถัดไปใช้ซ้ำแทนการทำงานเดิมอีกรอบ ส่วนที่ยากคือการตัดสินว่าผลลัพธ์ใช้ได้นานแค่ไหน และจะทิ้งมันอย่างไรเมื่อข้อมูลเปลี่ยน ส่วนหลังนี้เรียกว่า **revalidation** Next.js 16 ทำให้ caching ชัดเจนด้วย **Cache Components** คือไม่มีอะไรถูก cache เว้นแต่จะขอ",
      )},
      { h: L("Turning on Cache Components", "เปิดใช้ Cache Components") },
      { p: L(
        "New apps from `create-next-app` have it on. In an existing app, enable it in `next.config.ts`. The rest of this lesson assumes it is on.",
        "app ใหม่ที่สร้างด้วย `create-next-app` เปิดไว้แล้ว ถ้าเป็น app เดิมให้เปิดใน `next.config.ts` เนื้อหาที่เหลือของบทนี้ถือว่าเปิดแล้ว",
      )},
      { code: `// next.config.ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,   // the docs recommend setting this explicitly
};
export default nextConfig;`, lang: "ts" },
      { h: L("\"use cache\": cache a function or a component", "\"use cache\": cache function หรือ component") },
      { p: L(
        "Put `\"use cache\"` as the first line inside an async function or component. Its return value is stored. The **arguments become part of the cache key**, so `getProduct(1)` and `getProduct(2)` are cached separately. `cacheLife` says how long the entry stays fresh, and `cacheTag` gives it a label so you can throw it away on demand.",
        "ใส่ `\"use cache\"` เป็นบรรทัดแรกใน async function หรือ component ค่าที่มันคืนจะถูกเก็บไว้ **argument กลายเป็นส่วนหนึ่งของ cache key** `getProduct(1)` กับ `getProduct(2)` จึงถูก cache แยกกัน `cacheLife` บอกว่าข้อมูลสดอยู่นานแค่ไหน และ `cacheTag` ติดป้ายให้ จึงสั่งทิ้งได้ทันทีเมื่อต้องการ",
      )},
      { code: `import { cacheLife, cacheTag } from "next/cache";

// data-level: cache a function
export async function getProducts() {
  "use cache";
  cacheLife("hours");        // fresh for about an hour
  cacheTag("products");      // label: invalidate later with updateTag("products")
  return db.product.findMany();
}

// UI-level: cache a whole component
async function BlogPosts() {
  "use cache";
  cacheLife("days");
  const posts = await getPosts();
  return <ul>{posts.map((p) => <li key={p.id}>{p.title}</li>)}</ul>;
}` },
      { p: L(
        "`cacheLife` takes a profile name. Each profile sets three times: **stale** (how long the browser may use it without asking), **revalidate** (after this, the server refreshes it in the background) and **expire** (after this, it must be regenerated before use). You can also pass your own `{ stale, revalidate, expire }` in seconds.",
        "`cacheLife` รับชื่อ profile แต่ละ profile กำหนดเวลาสามค่า: **stale** (browser ใช้ได้นานแค่ไหนโดยไม่ต้องถาม), **revalidate** (หลังจากนี้ server จะ refresh เบื้องหลัง) และ **expire** (หลังจากนี้ต้องสร้างใหม่ก่อนใช้) หรือจะส่ง `{ stale, revalidate, expire }` เป็นวินาทีเองก็ได้",
      )},
      { code: `profile    stale   revalidate   expire
default    5m      15m          never
seconds    30s     1s           60s
minutes    5m      1m           1h
hours      5m      1h           1d
days       5m      1d           1w
weeks      5m      1w           30d
max        5m      30d          1y`, lang: "text" },
      { h: L("Static, cached and dynamic parts on one page", "ส่วน static, cached และ dynamic ในหน้าเดียว") },
      { p: L(
        "With Cache Components, one page can mix three kinds of content. Static and cached parts are prerendered into a **static shell** that is sent instantly. Parts that need the request, such as `cookies()`, `headers()` or `searchParams`, must sit inside `<Suspense>` and stream in at request time. If you read request data outside Suspense, the dev overlay shows a 'blocking route' warning with this fix.",
        "เมื่อใช้ Cache Components หน้าเดียวผสมเนื้อหาได้สามแบบ ส่วน static และส่วนที่ cache ถูก prerender เป็น **static shell** ที่ส่งได้ทันที ส่วนที่ต้องใช้ request เช่น `cookies()`, `headers()` หรือ `searchParams` ต้องอยู่ใน `<Suspense>` และ stream มาตอน request ถ้าอ่านข้อมูลของ request นอก Suspense หน้าต่าง dev จะเตือนว่า 'blocking route' พร้อมวิธีแก้นี้",
      )},
      { code: `import { Suspense } from "react";
import { cookies } from "next/headers";

export default function BlogPage() {
  return (
    <>
      <h1>Our Blog</h1>                               {/* static: in the shell */}
      <BlogPosts />                                   {/* "use cache": in the shell */}
      <Suspense fallback={<p>Loading preferences…</p>}>
        <UserPrefs />                                 {/* runtime: streams per request */}
      </Suspense>
    </>
  );
}

async function UserPrefs() {
  const theme = (await cookies()).get("theme")?.value ?? "light";
  return <p>Your theme: {theme}</p>;
}` },
      { h: L("Revalidating: throwing cached data away", "Revalidation: ทิ้งข้อมูลที่ cache ไว้") },
      { p: L(
        "After you change data, cached copies are out of date. You have four tools, and choosing the right one matters:",
        "หลังเปลี่ยนข้อมูล สำเนาที่ cache ไว้ก็ล้าสมัย เรามีเครื่องมือสี่ตัว และการเลือกให้ถูกนั้นสำคัญ:",
      )},
      { list: [
        L("**`updateTag(\"posts\")`**: expire now. The next read waits for fresh data. Use it in a Server Action when the user must see their own change immediately ('read your own writes'). Server Actions only.", "**`updateTag(\"posts\")`**: ให้หมดอายุทันที การอ่านครั้งถัดไปจะรอข้อมูลใหม่ ใช้ใน Server Action เมื่อผู้ใช้ต้องเห็นสิ่งที่ตัวเองเพิ่งแก้ทันที ('read your own writes') ใช้ได้ใน Server Action เท่านั้น"),
        L("**`revalidateTag(\"posts\", \"max\")`**: stale-while-revalidate. Visitors keep getting the old copy while a new one is built in the background. Good for a CMS webhook. Works in Server Actions and Route Handlers. The second argument is a `cacheLife` profile and is now expected.", "**`revalidateTag(\"posts\", \"max\")`**: stale-while-revalidate ผู้เข้าชมยังได้สำเนาเก่าระหว่างที่สร้างสำเนาใหม่เบื้องหลัง เหมาะกับ webhook จาก CMS ใช้ได้ทั้งใน Server Action และ Route Handler argument ตัวที่สองคือ profile ของ `cacheLife` และตอนนี้ควรใส่เสมอ"),
        L("**`revalidatePath(\"/posts\")`**: invalidate everything for one path when you don't know the tags. Less precise.", "**`revalidatePath(\"/posts\")`**: ล้างทุกอย่างของ path หนึ่ง เมื่อไม่รู้ว่ามี tag อะไร แม่นยำน้อยกว่า"),
        L("**`refresh()`**: re-render the current page for the user in a Server Action. It does not clear tagged caches.", "**`refresh()`**: render หน้าปัจจุบันใหม่ให้ผู้ใช้ใน Server Action แต่ไม่ล้าง cache ที่ติด tag"),
      ]},
      { code: `"use server";
import { updateTag, revalidateTag } from "next/cache";

export async function publishPost(id: string) {
  await db.post.update({ where: { id }, data: { published: true } });
  updateTag("posts");               // the author sees the change right away
}

// app/api/cms-webhook/route.ts
export async function POST() {
  revalidateTag("posts", "max");    // readers get fresh data soon; no one waits
  return Response.json({ ok: true });
}` },
      { h: L("Without Cache Components (the previous model)", "เมื่อไม่ใช้ Cache Components (รูปแบบเดิม)") },
      { p: L(
        "Many existing projects don't enable Cache Components. There, `fetch` is **not cached by default** (since Next.js 15), and you opt in per call or per route. You will see these options in older code and job interviews.",
        "project ที่มีอยู่จำนวนมากไม่ได้เปิด Cache Components ในกรณีนั้น `fetch` **ไม่ถูก cache โดยค่าเริ่มต้น** (ตั้งแต่ Next.js 15) และเลือกเปิดเป็นรายการเรียกหรือราย route จะเห็นตัวเลือกเหล่านี้ในโค้ดเก่าและในการสัมภาษณ์งาน",
      )},
      { code: `await fetch(url, { cache: "force-cache" });          // cache indefinitely
await fetch(url, { next: { revalidate: 60 } });      // refresh at most every 60 s
await fetch(url, { next: { tags: ["products"] } });  // invalidate with revalidateTag
export const revalidate = 3600;                       // route segment config: whole page` },
      { warn: L(
        "Never cache user-specific data under a shared key. If a cached function reads the current user's cookie internally, one user could see another user's data. Read `cookies()` outside the cached function and pass the user id in as an argument, so it becomes part of the cache key.",
        "อย่า cache ข้อมูลเฉพาะผู้ใช้ไว้ใต้ key ที่ใช้ร่วมกัน ถ้า function ที่ถูก cache อ่าน cookie ของผู้ใช้ข้างในเอง ผู้ใช้คนหนึ่งอาจเห็นข้อมูลของอีกคน ให้อ่าน `cookies()` นอก function ที่ถูก cache แล้วส่ง user id เข้าไปเป็น argument เพื่อให้มันเป็นส่วนหนึ่งของ cache key",
      )},
      { tip: L(
        "Prefer tags over paths. A tag like `products` describes the data, so one `updateTag(\"products\")` refreshes every page that shows products, wherever they are.",
        "ใช้ tag ดีกว่า path tag อย่าง `products` อธิบายตัวข้อมูล `updateTag(\"products\")` ครั้งเดียวจึง refresh ทุกหน้าที่แสดงสินค้า ไม่ว่าจะอยู่ที่ไหน",
      )},
      { summary: [
        L("Nothing is cached by default; opt in with `\"use cache\"` + `cacheLife` + `cacheTag`.", "ไม่มีอะไรถูก cache โดยค่าเริ่มต้น ให้เลือกใช้ด้วย `\"use cache\"` + `cacheLife` + `cacheTag`"),
        L("Arguments are part of the cache key; request data (cookies) goes in `<Suspense>`.", "argument เป็นส่วนหนึ่งของ cache key และข้อมูลจาก request (cookie) ต้องอยู่ใน `<Suspense>`"),
        L("`updateTag` = expire now (actions only); `revalidateTag(tag, \"max\")` = background refresh.", "`updateTag` = หมดอายุทันที (ใช้ใน action เท่านั้น), `revalidateTag(tag, \"max\")` = refresh เบื้องหลัง"),
        L("`revalidatePath` by URL; `refresh()` re-renders without clearing tags.", "`revalidatePath` ตาม URL และ `refresh()` render ใหม่โดยไม่ล้าง tag"),
      ]},
    ],
  },
  {
    section: RENDER,
    title: L("Loading, error and not-found UI", "UI ตอนโหลด, เกิด error และไม่พบหน้า"),
    blocks: [
      { p: L(
        "Real pages wait for data, fail, and get asked for things that don't exist. Next.js gives each of these cases a special file, so you design the UI once per segment instead of writing `if (loading)` and `try/catch` in every component. This lesson also separates two kinds of errors that need different handling.",
        "หน้าเว็บจริงต้องรอข้อมูล ล้มเหลว และถูกขอสิ่งที่ไม่มีอยู่ Next.js ให้ไฟล์พิเศษสำหรับแต่ละกรณี เราจึงออกแบบ UI ครั้งเดียวต่อ segment แทนการเขียน `if (loading)` และ `try/catch` ในทุก component บทนี้ยังแยก error สองแบบที่ต้องจัดการต่างกัน",
      )},
      { h: L("loading.tsx", "loading.tsx") },
      { p: L(
        "Add `loading.tsx` next to a `page.tsx` and Next.js wraps that page in `<Suspense fallback={<Loading />}>`. When a user navigates there, the loading UI appears immediately, and the layout around it stays interactive. A **skeleton** (grey boxes in the shape of the content) usually feels better than a spinner.",
        "เพิ่ม `loading.tsx` ข้าง `page.tsx` แล้ว Next.js จะครอบหน้านั้นด้วย `<Suspense fallback={<Loading />}>` เมื่อผู้ใช้นำทางมา UI ตอนโหลดจะแสดงทันที และ layout รอบๆ ยังโต้ตอบได้ **skeleton** (กล่องสีเทาที่มีรูปร่างเหมือนเนื้อหา) มักให้ความรู้สึกดีกว่า spinner",
      )},
      { code: `// app/dashboard/loading.tsx
export default function Loading() {
  return <div className="h-40 animate-pulse rounded bg-gray-200" />;
}` },
      { h: L("Two kinds of errors", "error สองแบบ") },
      { list: [
        L("**Expected errors** are part of normal use: a form field is empty, a login password is wrong, an API returns 404. Don't throw. Return a value that describes the problem and show it in the UI.", "**error ที่คาดไว้** เป็นส่วนหนึ่งของการใช้งานปกติ เช่น ช่องใน form ว่าง, รหัสผ่านผิด, API คืน 404 อย่า throw ให้คืนค่าที่อธิบายปัญหาแล้วแสดงใน UI"),
        L("**Uncaught exceptions** are bugs or outages: the database is down, a value is unexpectedly `undefined`. Let them throw. An **error boundary** catches them and shows a fallback instead of a white screen.", "**exception ที่ไม่ได้จับ** คือบั๊กหรือระบบล่ม เช่น database ล่ม, ค่าเป็น `undefined` โดยไม่คาดคิด ปล่อยให้มัน throw แล้ว **error boundary** จะจับไว้และแสดง fallback แทนจอขาว"),
      ]},
      { h: L("error.tsx", "error.tsx") },
      { p: L(
        "An `error.tsx` file creates an error boundary around its segment. It must be a Client Component, because it uses state to switch between the page and the fallback. It receives the `error` and a `retry` function. Calling `retry()` re-fetches and re-renders the segment, which often fixes a temporary failure. Errors bubble up to the **nearest** parent `error.tsx`, so you can place them at different levels.",
        "ไฟล์ `error.tsx` สร้าง error boundary รอบ segment ของมัน ต้องเป็น Client Component เพราะใช้ state ในการสลับระหว่างหน้าเว็บกับ fallback มันได้รับ `error` และ function `retry` การเรียก `retry()` จะดึงข้อมูลใหม่และ render segment ใหม่ ซึ่งมักแก้ปัญหาชั่วคราวได้ error จะลอยขึ้นไปหา `error.tsx` ที่ **ใกล้ที่สุด** ในระดับบน จึงวางไว้หลายระดับได้",
      )},
      { code: `// app/dashboard/error.tsx
"use client";                       // error boundaries must be Client Components
import { useEffect } from "react";

export default function DashboardError({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);           // send to your error-tracking service
  }, [error]);

  return (
    <div>
      <h2>Something went wrong.</h2>
      <button onClick={() => retry()}>Try again</button>
    </div>
  );
}` },
      { p: L(
        "Step by step: the dashboard page throws while rendering. React stops rendering that segment and renders `DashboardError` in its place. The dashboard layout and the root layout are still visible. The user clicks 'Try again', `retry()` runs the segment again, and if it succeeds the real page replaces the fallback.",
        "ทีละขั้น: หน้า dashboard throw ระหว่าง render React หยุด render segment นั้นแล้ว render `DashboardError` แทน dashboard layout และ root layout ยังมองเห็นอยู่ ผู้ใช้คลิก 'Try again' แล้ว `retry()` รัน segment ใหม่ ถ้าสำเร็จหน้าจริงจะแทนที่ fallback",
      )},
      { tip: L(
        "Older tutorials name the prop `reset`. In Next.js 16.3+, `retry` is the stable prop and is what you normally want: it re-fetches. `reset` still exists but only clears the error state without re-fetching.",
        "tutorial เก่าตั้งชื่อ prop ว่า `reset` ใน Next.js 16.3+ `retry` คือ prop ที่ stable แล้วและเป็นสิ่งที่ต้องการโดยทั่วไป เพราะมันดึงข้อมูลใหม่ด้วย ส่วน `reset` ยังมีอยู่ แต่แค่ล้างสถานะ error โดยไม่ดึงข้อมูลใหม่",
      )},
      { warn: L(
        "`error.tsx` does not catch errors from the `layout.tsx` in the same folder, because the layout sits outside the boundary. To catch errors in the root layout, add `app/global-error.tsx`. It replaces the whole page, so it must render its own `<html>` and `<body>`.",
        "`error.tsx` ไม่จับ error จาก `layout.tsx` ใน folder เดียวกัน เพราะ layout อยู่นอก boundary ถ้าจะจับ error ใน root layout ให้เพิ่ม `app/global-error.tsx` ซึ่งจะแทนที่ทั้งหน้า จึงต้อง render `<html>` และ `<body>` ของตัวเอง",
      )},
      { h: L("not-found.tsx and notFound()", "not-found.tsx และ notFound()") },
      { p: L(
        "Call `notFound()` when the thing the URL points to doesn't exist. Next.js stops rendering, returns a 404 status, and shows the nearest `not-found.tsx`. Unknown URLs that match no route at all use `app/not-found.tsx`.",
        "เรียก `notFound()` เมื่อสิ่งที่ URL ชี้ไปไม่มีอยู่จริง Next.js จะหยุด render, ตอบ status 404 และแสดง `not-found.tsx` ที่ใกล้ที่สุด ส่วน URL ที่ไม่ตรงกับ route ใดเลยจะใช้ `app/not-found.tsx`",
      )},
      { code: `// app/blog/[slug]/not-found.tsx
import Link from "next/link";

export default function PostNotFound() {
  return (
    <div>
      <h2>Post not found</h2>
      <Link href="/blog">Back to all posts</Link>
    </div>
  );
}` },
      { h: L("Expected errors in Server Components", "error ที่คาดไว้ใน Server Component") },
      { p: L(
        "For an expected failure while fetching, check the response and render a message, instead of throwing. Save throwing for things that should never happen.",
        "สำหรับความล้มเหลวที่คาดไว้ระหว่างดึงข้อมูล ให้ตรวจ response แล้ว render ข้อความ แทนการ throw เก็บการ throw ไว้สำหรับสิ่งที่ไม่ควรเกิดขึ้นเลย",
      )},
      { code: `export default async function Weather() {
  const res = await fetch("https://api.weather.example/today");
  if (!res.ok) {
    return <p>Weather is unavailable right now.</p>;   // expected: handled in the UI
  }
  const data = await res.json();
  return <p>{data.summary}</p>;
}` },
      { summary: [
        L("`loading.tsx` = automatic Suspense fallback for a segment.", "`loading.tsx` = fallback ของ Suspense อัตโนมัติสำหรับ segment"),
        L("Expected errors: return values and show them. Bugs: throw and let an error boundary catch.", "error ที่คาดไว้: คืนค่าแล้วแสดงผล ส่วนบั๊ก: throw แล้วให้ error boundary จับ"),
        L("`error.tsx` is a Client Component with `error` and `retry`; it doesn't cover its sibling layout.", "`error.tsx` เป็น Client Component ที่ได้ `error` และ `retry` และไม่ครอบ layout ใน folder เดียวกัน"),
        L("`notFound()` → nearest `not-found.tsx` with a 404; `global-error.tsx` for the root layout.", "`notFound()` → `not-found.tsx` ที่ใกล้ที่สุดพร้อม 404 และ `global-error.tsx` สำหรับ root layout"),
      ]},
    ],
  },
  {
    section: SERVER,
    title: L("Server Actions and forms", "Server Action และ form"),
    blocks: [
      { p: L(
        "Reading data is half the story; apps also need to **change** data: create a post, update a profile, delete a comment. Traditionally that meant building an API endpoint, writing a `fetch` call in the browser, and handling loading and errors yourself. A **Server Action** removes most of that work: it is an async function that runs on the server, and your form calls it directly.",
        "การอ่านข้อมูลเป็นแค่ครึ่งเดียว app ยังต้อง **เปลี่ยน** ข้อมูลด้วย เช่น สร้างบทความ แก้โปรไฟล์ ลบคอมเมนต์ แต่ก่อนต้องสร้าง API endpoint, เขียน `fetch` ใน browser และจัดการสถานะโหลดกับ error เอง **Server Action** ตัดงานส่วนใหญ่นั้นออก มันคือ async function ที่รันบน server และ form ของเราเรียกมันได้ตรงๆ",
      )},
      { h: L("Defining a Server Action", "การสร้าง Server Action") },
      { p: L(
        "Write `\"use server\"` at the top of a file, and every exported async function in it becomes a Server Action. (You can also put `\"use server\"` as the first line inside one function in a Server Component.) Next.js gives each action a hidden endpoint. When the browser calls it, Next.js sends a POST request, runs the function on the server, and sends back the result.",
        "เขียน `\"use server\"` ไว้บนสุดของไฟล์ แล้วทุก async function ที่ export จากไฟล์นั้นจะกลายเป็น Server Action (หรือจะใส่ `\"use server\"` เป็นบรรทัดแรกใน function เดียวใน Server Component ก็ได้) Next.js สร้าง endpoint ที่ซ่อนอยู่ให้ทุก action เมื่อ browser เรียก Next.js จะส่ง POST request รัน function บน server แล้วส่งผลลัพธ์กลับมา",
      )},
      { code: `// app/posts/actions.ts
"use server";
import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { verifySession } from "@/lib/dal";

export async function createPost(formData: FormData) {
  const session = await verifySession();                 // 1. who is calling?
  const title = String(formData.get("title") ?? "").trim();  // 2. read the field
  if (!title) return;                                    // 3. (better errors below)
  await db.post.create({ data: { title, authorId: session.userId } });  // 4. write
  updateTag("posts");                                    // 5. cached lists are stale now
  redirect("/posts");                                    // 6. go to the list (throws, so last)
}` },
      { code: `// app/posts/new/page.tsx (a Server Component)
import { createPost } from "../actions";

export default function NewPost() {
  return (
    <form action={createPost}>
      <input name="title" />          {/* name="title" → formData.get("title") */}
      <button>Save</button>
    </form>
  );
}` },
      { p: L(
        "Trace one submit. The user types 'Hello' and clicks Save. The browser collects the inputs into a `FormData` object (keys come from each input's `name`). Next.js POSTs it to the action's endpoint. On the server the six numbered steps run in order. `redirect` throws a special signal, so the browser moves to `/posts`, which shows fresh data because the tag was updated. Because it is a real HTML form, it even works before the JavaScript has loaded. This is called **progressive enhancement**.",
        "ลองไล่การ submit หนึ่งครั้ง ผู้ใช้พิมพ์ 'Hello' แล้วคลิก Save browser รวบรวม input เป็น object `FormData` (key มาจาก `name` ของแต่ละ input) Next.js ส่ง POST ไปที่ endpoint ของ action บน server ขั้นตอนทั้งหกที่มีเลขกำกับรันตามลำดับ `redirect` throw สัญญาณพิเศษ browser จึงไปที่ `/posts` ซึ่งแสดงข้อมูลใหม่เพราะ tag ถูกอัปเดตแล้ว และเพราะเป็น HTML form จริง มันจึงทำงานได้แม้ JavaScript ยังโหลดไม่เสร็จ เรียกว่า **progressive enhancement**",
      )},
      { warn: L(
        "`redirect()` works by throwing. Code after it never runs, and if you call it inside a `try { } catch { }`, your catch block swallows it. Call `updateTag`/`revalidatePath` **before** `redirect`, and keep `redirect` outside `try/catch`.",
        "`redirect()` ทำงานด้วยการ throw โค้ดหลังมันจึงไม่ถูกรัน และถ้าเรียกใน `try { } catch { }` catch จะกลืนมันไป ให้เรียก `updateTag`/`revalidatePath` **ก่อน** `redirect` และวาง `redirect` ไว้นอก `try/catch`",
      )},
      { h: L("Showing validation errors and a pending state", "แสดง error จากการ validate และสถานะ pending") },
      { p: L(
        "Validation errors are **expected errors**, so the action should return them, not throw. React's `useActionState` hook connects a form to an action and gives you three things: the last value the action returned (`state`), a wrapped action to put on the form (`formAction`), and `pending`, which is `true` while the request is in flight. With this hook, the action receives the previous state as its first argument.",
        "error จากการ validate เป็น **error ที่คาดไว้** action จึงควร return มัน ไม่ใช่ throw hook `useActionState` ของ React เชื่อม form กับ action และให้สามอย่าง: ค่าล่าสุดที่ action คืนมา (`state`), action ที่ถูกห่อไว้สำหรับใส่ใน form (`formAction`) และ `pending` ซึ่งเป็น `true` ระหว่างที่ request ยังไม่เสร็จ เมื่อใช้ hook นี้ action จะได้รับ state ก่อนหน้าเป็น argument ตัวแรก",
      )},
      { code: `// app/signup/actions.ts
"use server";
import { z } from "zod";

const Schema = z.object({ email: z.email(), name: z.string().min(2) });
export type State = { errors?: Record<string, string[]>; message?: string };

export async function signup(prev: State, formData: FormData): Promise<State> {
  const parsed = Schema.safeParse({
    email: formData.get("email"),
    name: formData.get("name"),
  });
  if (!parsed.success) {
    return { errors: z.flattenError(parsed.error).fieldErrors };   // return, don't throw
  }
  await db.user.create({ data: parsed.data });
  return { message: "Welcome!" };
}` },
      { code: `// app/signup/form.tsx
"use client";
import { useActionState } from "react";
import { signup, type State } from "./actions";

export function SignupForm() {
  const [state, formAction, pending] = useActionState<State, FormData>(signup, {});
  return (
    <form action={formAction}>
      <input name="email" />
      {state.errors?.email && <p>{state.errors.email[0]}</p>}
      <input name="name" />
      {state.errors?.name && <p>{state.errors.name[0]}</p>}
      <button disabled={pending}>{pending ? "Saving…" : "Sign up"}</button>
      {state.message && <p>{state.message}</p>}
    </form>
  );
}` },
      { p: L(
        "Order of events: first render, `state` is `{}`, so no errors show. On submit, `pending` becomes `true` and the button is disabled, which prevents double submits. The server validates. If the email is invalid, the action returns `{ errors: { email: [...] } }`, React stores it as the new `state`, `pending` turns `false`, and the message appears under the field.",
        "ลำดับเหตุการณ์: render ครั้งแรก `state` เป็น `{}` จึงไม่มี error แสดง เมื่อ submit `pending` เป็น `true` และปุ่มถูกปิด ป้องกันการกดซ้ำ server ทำการ validate ถ้าอีเมลไม่ถูกต้อง action คืน `{ errors: { email: [...] } }` React เก็บเป็น `state` ใหม่ `pending` กลับเป็น `false` และข้อความแสดงใต้ช่องนั้น",
      )},
      { h: L("Calling an action from a button", "เรียก action จากปุ่ม") },
      { p: L(
        "Actions aren't limited to forms. A Client Component can import one and call it in an event handler like any async function. Wrap the call in `useTransition` if you want a pending flag.",
        "action ไม่ได้ใช้แค่กับ form Client Component import มันแล้วเรียกใน event handler ได้เหมือน async function ทั่วไป ถ้าอยากได้สถานะ pending ให้ห่อการเรียกด้วย `useTransition`",
      )},
      { code: `"use client";
import { useTransition } from "react";
import { likePost } from "./actions";

export function LikeButton({ id }: { id: string }) {
  const [pending, startTransition] = useTransition();
  return (
    <button disabled={pending} onClick={() => startTransition(() => likePost(id))}>
      Like
    </button>
  );
}` },
      { warn: L(
        "A Server Action is a **public HTTP endpoint**, even though it looks like a normal function call. Anyone can call it with any data, even if the form is only shown to admins. Check the session, check permissions and validate the input inside **every** action.",
        "Server Action คือ **HTTP endpoint สาธารณะ** แม้จะดูเหมือนการเรียก function ธรรมดา ใครก็เรียกมันด้วยข้อมูลอะไรก็ได้ แม้ form จะแสดงเฉพาะ admin ก็ตาม ต้องเช็ก session ตรวจสิทธิ์ และ validate input ใน **ทุก** action",
      )},
      { tip: L(
        "Server Actions run one at a time from the same client (they are queued). They're designed for mutations. For loading data, use Server Components, not actions.",
        "Server Action จาก client เดียวกันรันทีละตัว (เข้าคิว) มันออกแบบมาสำหรับการเปลี่ยนข้อมูล ถ้าจะโหลดข้อมูลให้ใช้ Server Component ไม่ใช่ action",
      )},
      { summary: [
        L("`\"use server\"` turns exported async functions into actions callable from forms and buttons.", "`\"use server\"` ทำให้ async function ที่ export กลายเป็น action ที่ form และปุ่มเรียกได้"),
        L("`<form action={fn}>` sends `FormData`; it works even before JS loads.", "`<form action={fn}>` ส่ง `FormData` และทำงานได้แม้ JS ยังโหลดไม่เสร็จ"),
        L("`useActionState` gives `[state, formAction, pending]`; return validation errors, don't throw.", "`useActionState` ให้ `[state, formAction, pending]` และให้ return error จากการ validate ไม่ใช่ throw"),
        L("Revalidate before `redirect`; authenticate and validate in every action.", "revalidate ก่อน `redirect` และยืนยันตัวตนกับ validate ในทุก action"),
      ]},
    ],
  },
  {
    section: SERVER,
    title: L("Route Handlers", "Route Handler"),
    blocks: [
      { p: L(
        "Sometimes you need a real HTTP endpoint that something **outside** your React UI calls: a payment provider's webhook, a mobile app, a cron job, or a file download. **Route Handlers** are those endpoints. They use the standard Web `Request` and `Response` objects, so if you know `fetch`, you already know most of the API.",
        "บางครั้งเราต้องการ HTTP endpoint จริงที่สิ่ง **ภายนอก** UI ของ React เรียก เช่น webhook ของผู้ให้บริการชำระเงิน, mobile app, cron job หรือการดาวน์โหลดไฟล์ **Route Handler** คือ endpoint เหล่านั้น มันใช้ object `Request` และ `Response` มาตรฐานของ Web ถ้ารู้จัก `fetch` ก็รู้ API ส่วนใหญ่แล้ว",
      )},
      { h: L("Writing route.ts", "การเขียน route.ts") },
      { p: L(
        "A `route.ts` file exports one function per HTTP method: `GET`, `POST`, `PUT`, `PATCH`, `DELETE`, `HEAD`, `OPTIONS`. Each receives the `Request` and returns a `Response`. `Response.json(data, { status })` is a short way to send JSON. Unsupported methods automatically get `405 Method Not Allowed`.",
        "ไฟล์ `route.ts` export function หนึ่งตัวต่อหนึ่ง HTTP method ได้แก่ `GET`, `POST`, `PUT`, `PATCH`, `DELETE`, `HEAD`, `OPTIONS` แต่ละตัวรับ `Request` และคืน `Response` `Response.json(data, { status })` เป็นวิธีสั้นๆ ในการตอบ JSON ส่วน method ที่ไม่ได้ export จะได้ `405 Method Not Allowed` อัตโนมัติ",
      )},
      { code: `// app/api/users/route.ts   →   /api/users
export async function GET(request: Request) {
  const q = new URL(request.url).searchParams.get("q") ?? "";   // /api/users?q=ann
  const users = await searchUsers(q);
  return Response.json(users);                                  // 200 + JSON
}

export async function POST(request: Request) {
  const body = await request.json();                            // parse the JSON body
  if (typeof body.name !== "string") {
    return Response.json({ error: "name is required" }, { status: 400 });
  }
  const user = await createUser(body);
  return Response.json(user, { status: 201 });                  // 201 Created
}` },
      { h: L("Dynamic segments in route handlers", "dynamic segment ใน route handler") },
      { p: L(
        "Dynamic folders work the same as for pages. The second argument holds `params`, which is a Promise. The global `RouteContext<\"/api/users/[id]\">` type gives it the right shape.",
        "folder แบบ dynamic ทำงานเหมือนกับหน้าเว็บ argument ตัวที่สองมี `params` ซึ่งเป็น Promise และ type global `RouteContext<\"/api/users/[id]\">` กำหนดรูปร่างให้ถูกต้อง",
      )},
      { code: `// app/api/users/[id]/route.ts   →   /api/users/42
export async function GET(_req: Request, ctx: RouteContext<"/api/users/[id]">) {
  const { id } = await ctx.params;                  // "42"
  const user = await db.user.findUnique({ where: { id } });
  if (!user) return Response.json({ error: "not found" }, { status: 404 });
  return Response.json({ id: user.id, name: user.name });   // don't leak every column
}

export async function DELETE(_req: Request, ctx: RouteContext<"/api/users/[id]">) {
  const { id } = await ctx.params;
  await db.user.delete({ where: { id } });
  return new Response(null, { status: 204 });       // 204 No Content
}` },
      { h: L("A webhook example", "ตัวอย่าง webhook") },
      { p: L(
        "A **webhook** is an HTTP request that another service sends to you when something happens, such as 'payment succeeded'. Read the raw body, verify the signature with the provider's secret so strangers can't fake it, then update your data.",
        "**webhook** คือ HTTP request ที่บริการอื่นส่งมาหาเราเมื่อมีเหตุการณ์เกิดขึ้น เช่น 'ชำระเงินสำเร็จ' ให้อ่าน body แบบดิบ ตรวจ signature ด้วย secret ของผู้ให้บริการเพื่อไม่ให้คนแปลกหน้าปลอมได้ แล้วจึงอัปเดตข้อมูล",
      )},
      { code: `// app/api/webhooks/payment/route.ts
import { revalidateTag } from "next/cache";

export async function POST(request: Request) {
  const raw = await request.text();
  const signature = request.headers.get("x-signature");
  if (!verifySignature(raw, signature, process.env.PAYMENT_SECRET!)) {
    return new Response("invalid signature", { status: 401 });
  }
  const event = JSON.parse(raw);
  await markOrderPaid(event.orderId);
  revalidateTag("orders", "max");      // refresh cached order pages
  return Response.json({ received: true });
}` },
      { h: L("Caching notes", "เรื่อง caching") },
      { p: L(
        "Route Handlers are not cached by default. With Cache Components, a `GET` handler that does only static work can be prerendered. You can't put `\"use cache\"` directly in the handler body; move the cached work into a helper function marked `\"use cache\"` and call it.",
        "Route Handler ไม่ถูก cache โดยค่าเริ่มต้น เมื่อใช้ Cache Components handler `GET` ที่ทำแต่งาน static จะถูก prerender ได้ แต่ใส่ `\"use cache\"` ใน body ของ handler ตรงๆ ไม่ได้ ให้ย้ายงานที่ต้องการ cache ไปไว้ใน helper function ที่มี `\"use cache\"` แล้วเรียกมัน",
      )},
      { h: L("Server Action or Route Handler?", "Server Action หรือ Route Handler?") },
      { list: [
        L("**Server Action:** mutations triggered from your own UI: forms, buttons, inline edits. Less code, typed end to end, progressive forms.", "**Server Action:** การเปลี่ยนข้อมูลที่มาจาก UI ของเราเอง เช่น form, ปุ่ม, การแก้ไขในหน้า โค้ดน้อยกว่า มี type ตั้งแต่ต้นจนจบ และ form ทำงานได้แม้ไม่มี JS"),
        L("**Route Handler:** anything called from outside: webhooks (Stripe, GitHub), a mobile app, a public API, or responses that aren't UI (files, RSS, images, CSV).", "**Route Handler:** อะไรก็ตามที่ถูกเรียกจากภายนอก เช่น webhook (Stripe, GitHub), mobile app, API สาธารณะ หรือ response ที่ไม่ใช่ UI (ไฟล์, RSS, รูปภาพ, CSV)"),
        L("**Neither:** reading data for your own pages. Do that in Server Components.", "**ไม่ใช่ทั้งสองแบบ:** การอ่านข้อมูลให้หน้าเว็บของเราเอง ให้ทำใน Server Component"),
      ]},
      { warn: L(
        "Route Handlers are public too. Check authentication, validate the body, and return only the fields the caller needs. Returning a whole database row can leak password hashes or internal flags.",
        "Route Handler ก็เป็นแบบสาธารณะเช่นกัน ต้องเช็กการยืนยันตัวตน validate body และคืนเฉพาะ field ที่ผู้เรียกต้องใช้ การคืนแถวทั้งแถวจาก database อาจทำให้ password hash หรือ flag ภายในรั่วออกไป",
      )},
      { summary: [
        L("`route.ts` exports GET/POST/…: Request in, Response out.", "`route.ts` export GET/POST/… รับ Request คืน Response"),
        L("`params` in the second argument is a Promise; type it with `RouteContext`.", "`params` ใน argument ตัวที่สองเป็น Promise และกำหนด type ด้วย `RouteContext`"),
        L("Use for webhooks, external clients and non-HTML responses; verify signatures.", "ใช้กับ webhook, client ภายนอก และ response ที่ไม่ใช่ HTML และต้องตรวจ signature"),
        L("No `page.tsx` and `route.ts` in the same folder.", "ห้ามมี `page.tsx` และ `route.ts` ใน folder เดียวกัน"),
      ]},
    ],
  },
  {
    section: SERVER,
    title: L("Metadata and SEO", "Metadata และ SEO"),
    blocks: [
      { p: L(
        "**Metadata** is information about a page that isn't shown in the page body: the `<title>` in the browser tab, the description Google shows under a search result, and the image and text that appear when someone shares the link on LINE or Facebook (**Open Graph** tags). **SEO** (search engine optimisation) depends heavily on it. Next.js generates these `<head>` tags from objects you export.",
        "**Metadata** คือข้อมูลเกี่ยวกับหน้าเว็บที่ไม่ได้แสดงในเนื้อหา เช่น `<title>` ในแท็บของ browser, คำอธิบายที่ Google แสดงใต้ผลการค้นหา และรูปกับข้อความที่ขึ้นเมื่อมีคนแชร์ลิงก์ใน LINE หรือ Facebook (tag ของ **Open Graph**) **SEO** (การปรับให้ติดอันดับ search engine) ขึ้นกับมันมาก Next.js สร้าง tag ใน `<head>` เหล่านี้จาก object ที่เรา export",
      )},
      { h: L("Static metadata", "Metadata แบบคงที่") },
      { code: `// app/about/page.tsx
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About us",
  description: "Who we are and what we build.",
  openGraph: { title: "About us", images: ["/og/about.png"] },
};` },
      { h: L("A title template in the layout", "template ของ title ใน layout") },
      { p: L(
        "Set `title.template` in a layout to add the site name to every child page's title. `%s` is replaced by the child's title. A `default` is required and is used when a child sets no title.",
        "ตั้ง `title.template` ใน layout เพื่อเติมชื่อเว็บให้ title ของทุกหน้าลูก `%s` จะถูกแทนด้วย title ของหน้าลูก ต้องมี `default` เสมอ ซึ่งใช้เมื่อหน้าลูกไม่ได้ตั้ง title",
      )},
      { code: `// app/layout.tsx
export const metadata: Metadata = {
  title: { template: "%s | Acme", default: "Acme" },
};

// app/about/page.tsx: title "About us"   →   <title>About us | Acme</title>
// app/page.tsx: no title                 →   <title>Acme</title>` },
      { h: L("Metadata that depends on data", "Metadata ที่ขึ้นกับข้อมูล") },
      { p: L(
        "For a blog post, the title is the post's title, which you only know after loading it. Export an async `generateMetadata` function instead of the object. It receives the same `params` as the page. To avoid querying the database twice (once here, once in the page), wrap the loader in React's `cache()`.",
        "สำหรับบทความ title คือหัวข้อของบทความ ซึ่งรู้ได้หลังโหลดมาแล้วเท่านั้น ให้ export async function `generateMetadata` แทน object มันได้รับ `params` แบบเดียวกับหน้าเว็บ เพื่อไม่ให้ query database สองรอบ (ที่นี่หนึ่งครั้ง ในหน้าเว็บอีกครั้ง) ให้ห่อ function โหลดข้อมูลด้วย `cache()` ของ React",
      )},
      { code: `// lib/posts.ts
import { cache } from "react";
export const getPost = cache(async (slug: string) => db.post.findUnique({ where: { slug } }));

// app/blog/[slug]/page.tsx
import type { Metadata } from "next";

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);                 // query #1 …
  return { title: post?.title ?? "Post not found", description: post?.excerpt };
}

export default async function Page({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = await getPost(slug);                 // … reused, no second query
  return <h1>{post?.title}</h1>;
}` },
      { h: L("File-based metadata", "Metadata จากไฟล์") },
      { p: L(
        "Some metadata comes from special files instead of code: `favicon.ico` or `icon.png` for the tab icon, `opengraph-image.png` (or a `.tsx` that generates one) for share images, `sitemap.ts` and `robots.ts` for search engines. Put them in `app/` or in a route folder and Next.js adds the right tags.",
        "metadata บางอย่างมาจากไฟล์พิเศษแทนโค้ด เช่น `favicon.ico` หรือ `icon.png` สำหรับไอคอนในแท็บ, `opengraph-image.png` (หรือไฟล์ `.tsx` ที่สร้างรูป) สำหรับรูปตอนแชร์, `sitemap.ts` และ `robots.ts` สำหรับ search engine วางไว้ใน `app/` หรือใน folder ของ route แล้ว Next.js จะเพิ่ม tag ที่ถูกต้องให้",
      )},
      { code: `// app/sitemap.ts   →   /sitemap.xml
import type { MetadataRoute } from "next";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getAllPosts();
  return [
    { url: "https://acme.dev", lastModified: new Date() },
    ...posts.map((p) => ({ url: \`https://acme.dev/blog/\${p.slug}\`, lastModified: p.updatedAt })),
  ];
}` },
      { warn: L(
        "`metadata` and `generateMetadata` only work in Server Components (pages and layouts). You can't export them from a file marked `\"use client\"`. Also, a single file can't export both.",
        "`metadata` และ `generateMetadata` ใช้ได้เฉพาะใน Server Component (page และ layout) export จากไฟล์ที่มี `\"use client\"` ไม่ได้ และไฟล์เดียวก็ export ทั้งสองอย่างพร้อมกันไม่ได้",
      )},
      { summary: [
        L("`export const metadata` for fixed titles; `generateMetadata` when they depend on data.", "`export const metadata` สำหรับ title คงที่ และ `generateMetadata` เมื่อขึ้นกับข้อมูล"),
        L("`title.template: \"%s | Site\"` in a layout decorates child titles; `default` is required.", "`title.template: \"%s | Site\"` ใน layout ตกแต่ง title ของหน้าลูก และต้องมี `default`"),
        L("Wrap loaders in React `cache()` so metadata and page share one query.", "ห่อ function โหลดข้อมูลด้วย `cache()` ของ React ให้ metadata กับหน้าเว็บใช้ query เดียวกัน"),
        L("Files like `icon.png`, `opengraph-image`, `sitemap.ts`, `robots.ts` add metadata automatically.", "ไฟล์อย่าง `icon.png`, `opengraph-image`, `sitemap.ts`, `robots.ts` เพิ่ม metadata ให้อัตโนมัติ"),
      ]},
    ],
  },
  {
    section: SERVER,
    title: L("Proxy and authentication", "Proxy และการยืนยันตัวตน"),
    blocks: [
      { p: L(
        "Most apps have pages only logged-in users may see. Two words first. **Authentication** answers 'who are you?' (logging in). **Authorization** answers 'are you allowed to do this?' (permissions). This lesson shows where each check belongs in a Next.js app. The short answer: in several layers, and the most important one is closest to the data.",
        "app ส่วนใหญ่มีหน้าที่เฉพาะผู้ใช้ที่ login แล้วเท่านั้นที่ดูได้ มีสองคำที่ต้องรู้ก่อน **Authentication** ตอบคำถาม 'คุณคือใคร?' (การ login) **Authorization** ตอบคำถาม 'คุณได้รับอนุญาตให้ทำสิ่งนี้ไหม?' (สิทธิ์) บทนี้แสดงว่าการเช็กแต่ละแบบควรอยู่ตรงไหนใน app ของ Next.js คำตอบสั้นๆ คือ อยู่หลายชั้น และชั้นที่สำคัญที่สุดคือชั้นที่ใกล้ข้อมูลที่สุด",
      )},
      { h: L("proxy.ts (formerly middleware)", "proxy.ts (เดิมคือ middleware)") },
      { p: L(
        "`proxy.ts` at the project root (next to `app/`) runs **before** a request reaches any route. It was called `middleware.ts` before Next.js 16; the old name is deprecated and the function is now called `proxy`. It can redirect, rewrite the URL, or set headers. It runs on the Node.js runtime by default. The `matcher` config limits which paths it runs on. Without one it runs on every request, including CSS, JS and images.",
        "`proxy.ts` ที่ราก project (ข้าง `app/`) ทำงาน **ก่อน** request จะถึง route ใดๆ ก่อน Next.js 16 ไฟล์นี้ชื่อ `middleware.ts` ชื่อเดิมถูก deprecate แล้ว และ function ตอนนี้ชื่อ `proxy` มัน redirect, rewrite URL หรือใส่ header ได้ และรันบน Node.js runtime โดยค่าเริ่มต้น config `matcher` จำกัดว่าจะรันกับ path ไหน ถ้าไม่ใส่ มันจะรันกับทุก request รวมถึง CSS, JS และรูปภาพ",
      )},
      { code: `// proxy.ts
import { NextResponse, type NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  const hasSession = request.cookies.has("session");
  if (!hasSession) {
    const url = new URL("/login", request.url);
    url.searchParams.set("next", request.nextUrl.pathname);   // come back after login
    return NextResponse.redirect(url);
  }
  return NextResponse.next();                                 // continue as normal
}

export const config = { matcher: ["/dashboard/:path*", "/settings/:path*"] };`, lang: "ts" },
      { p: L(
        "Walk through it: a logged-out user opens `/dashboard/billing`. The path matches `/dashboard/:path*`, so `proxy` runs. There is no `session` cookie, so it redirects to `/login?next=/dashboard/billing`. The dashboard page never runs. A logged-in user passes through with `NextResponse.next()`.",
        "ลองไล่: ผู้ใช้ที่ยังไม่ login เปิด `/dashboard/billing` path ตรงกับ `/dashboard/:path*` จึงรัน `proxy` ไม่มี cookie `session` จึง redirect ไป `/login?next=/dashboard/billing` หน้า dashboard ไม่ได้รันเลย ส่วนผู้ใช้ที่ login แล้วจะผ่านไปด้วย `NextResponse.next()`",
      )},
      { warn: L(
        "The proxy is an **optimistic** first check, not real security. Checking that a cookie exists doesn't prove the session is valid or that the user has permission. Keep it fast: read the cookie, don't query the database, because it runs on many requests, including prefetches.",
        "proxy เป็นการเช็กด่านแรกแบบ **มองโลกในแง่ดี** ไม่ใช่ความปลอดภัยจริง การเช็กว่ามี cookie ไม่ได้พิสูจน์ว่า session ถูกต้องหรือผู้ใช้มีสิทธิ์ ให้มันเร็วเข้าไว้ อ่าน cookie ได้ แต่อย่า query database เพราะมันรันกับ request จำนวนมาก รวมถึง prefetch",
      )},
      { h: L("A Data Access Layer: the real check", "Data Access Layer: การเช็กที่แท้จริง") },
      { p: L(
        "The Next.js docs recommend a **Data Access Layer (DAL)**: one server-only module that verifies the session and is the only way to reach private data. Every page, Server Action and Route Handler goes through it, so you can't forget the check. React `cache()` makes repeated calls in one request cost nothing.",
        "เอกสารของ Next.js แนะนำให้มี **Data Access Layer (DAL)** คือ module เดียวที่ใช้เฉพาะบน server ซึ่งตรวจ session และเป็นทางเดียวที่จะเข้าถึงข้อมูลส่วนตัว ทุกหน้า, Server Action และ Route Handler ต้องผ่านมัน จึงลืมเช็กไม่ได้ ส่วน `cache()` ของ React ทำให้การเรียกซ้ำใน request เดียวไม่มีค่าใช้จ่าย",
      )},
      { code: `// lib/dal.ts
import "server-only";
import { cache } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export const verifySession = cache(async () => {
  const token = (await cookies()).get("session")?.value;
  const session = await decryptSession(token);          // check signature + expiry
  if (!session?.userId) redirect("/login");
  return { userId: session.userId, role: session.role };
});

export async function getMyInvoices() {
  const { userId } = await verifySession();             // authentication
  return db.invoice.findMany({
    where: { ownerId: userId },                         // authorization: only MY invoices
    select: { id: true, amount: true, status: true },   // return only safe fields (a DTO)
  });
}` },
      { code: `// app/dashboard/invoices/page.tsx
import { getMyInvoices } from "@/lib/dal";

export default async function Invoices() {
  const invoices = await getMyInvoices();   // checked inside; the page can't skip it
  return <InvoiceTable rows={invoices} />;
}

// app/invoices/actions.ts
"use server";
export async function deleteInvoice(id: string) {
  const { userId, role } = await verifySession();
  const inv = await db.invoice.findUnique({ where: { id } });
  if (!inv || (inv.ownerId !== userId && role !== "admin")) throw new Error("Forbidden");
  await db.invoice.delete({ where: { id } });
}` },
      { h: L("Defence in depth", "การป้องกันหลายชั้น") },
      { list: [
        L("**Proxy:** fast redirect for logged-out users. Nice user experience, not security.", "**Proxy:** redirect ผู้ใช้ที่ยังไม่ login อย่างรวดเร็ว ดีต่อประสบการณ์ผู้ใช้ แต่ไม่ใช่ความปลอดภัย"),
        L("**DAL:** verifies the session and filters data by owner. The real protection.", "**DAL:** ตรวจ session และกรองข้อมูลตามเจ้าของ นี่คือการป้องกันจริง"),
        L("**Every Server Action and Route Handler:** re-check the user and their permission on the specific record.", "**ทุก Server Action และ Route Handler:** เช็กผู้ใช้และสิทธิ์ต่อ record นั้นๆ ซ้ำอีกครั้ง"),
        L("**Session cookie:** `httpOnly` (JavaScript can't read it), `secure` (HTTPS only), `sameSite: \"lax\"`, with an expiry.", "**cookie ของ session:** `httpOnly` (JavaScript อ่านไม่ได้), `secure` (เฉพาะ HTTPS), `sameSite: \"lax\"` และมีวันหมดอายุ"),
      ]},
      { tip: L(
        "Don't build password hashing and session encryption yourself unless you are learning. Libraries such as Auth.js, Better Auth or Clerk handle the hard parts. You still write the DAL-style checks for your own data.",
        "อย่าเขียนการ hash รหัสผ่านและการเข้ารหัส session เอง เว้นแต่กำลังฝึก library อย่าง Auth.js, Better Auth หรือ Clerk จัดการส่วนที่ยากให้ แต่เรายังต้องเขียนการเช็กแบบ DAL สำหรับข้อมูลของเราเอง",
      )},
      { summary: [
        L("Authentication = who you are; authorization = what you may do.", "Authentication = คุณคือใคร, authorization = คุณทำอะไรได้บ้าง"),
        L("`proxy.ts` (was `middleware.ts`) runs before routes; scope it with `matcher`; keep it light.", "`proxy.ts` (เดิมคือ `middleware.ts`) รันก่อน route จำกัดขอบเขตด้วย `matcher` และให้เบาเข้าไว้"),
        L("Real checks live in a server-only Data Access Layer used by pages, actions and handlers.", "การเช็กจริงอยู่ใน Data Access Layer ที่ใช้เฉพาะ server ซึ่งหน้าเว็บ, action และ handler ใช้ร่วมกัน"),
        L("Filter by owner and return only safe fields.", "กรองตามเจ้าของ และคืนเฉพาะ field ที่ปลอดภัย"),
      ]},
    ],
  },
  {
    section: SERVER,
    title: L("Environment variables and deployment", "Environment variable และการ deploy"),
    blocks: [
      { p: L(
        "An app needs settings that differ between your laptop and production: database URLs, API keys, the site address. These live in **environment variables**, not in code. This final lesson covers how Next.js loads them, the one prefix that decides whether a value is exposed to the browser, and how to build and run the app in production.",
        "app ต้องมีค่าตั้งที่ต่างกันระหว่างเครื่องของเรากับ production เช่น URL ของ database, API key, ที่อยู่ของเว็บ ค่าเหล่านี้อยู่ใน **environment variable** ไม่ใช่ในโค้ด บทสุดท้ายนี้สอนว่า Next.js โหลดมันอย่างไร, prefix ตัวเดียวที่ตัดสินว่าค่าจะถูกเปิดให้ browser เห็นหรือไม่ และวิธี build กับรัน app ใน production",
      )},
      { h: L(".env files", "ไฟล์ .env") },
      { code: `# .env.local   (local secrets; add to .gitignore, never commit)
DATABASE_URL=postgres://localhost:5432/app
STRIPE_SECRET_KEY=sk_test_123
NEXT_PUBLIC_SITE_URL=http://localhost:3000`, lang: "bash" },
      { p: L(
        "Next.js loads `.env`, `.env.local`, and environment-specific files like `.env.production` into `process.env`. Real deployments usually set variables in the hosting dashboard or the container instead of a file.",
        "Next.js โหลด `.env`, `.env.local` และไฟล์ตามสภาพแวดล้อมอย่าง `.env.production` เข้า `process.env` การ deploy จริงมักตั้งค่าตัวแปรใน dashboard ของผู้ให้บริการหรือใน container แทนการใช้ไฟล์",
      )},
      { h: L("Server-only vs NEXT_PUBLIC_", "ใช้เฉพาะ server vs NEXT_PUBLIC_") },
      { list: [
        L("A variable **without** a prefix, like `DATABASE_URL`, is available only on the server. In browser code it is `undefined`. This is what you want for secrets.", "ตัวแปรที่ **ไม่มี** prefix เช่น `DATABASE_URL` ใช้ได้เฉพาะบน server ในโค้ดฝั่ง browser จะเป็น `undefined` นี่คือสิ่งที่ต้องการสำหรับความลับ"),
        L("A variable **with** `NEXT_PUBLIC_`, like `NEXT_PUBLIC_SITE_URL`, is **inlined** into the JavaScript bundle at build time: `process.env.NEXT_PUBLIC_SITE_URL` is replaced by the literal text. Anyone can read it in the browser.", "ตัวแปรที่ **มี** `NEXT_PUBLIC_` เช่น `NEXT_PUBLIC_SITE_URL` จะถูก **ฝัง (inline)** ลงใน JavaScript bundle ตอน build คือ `process.env.NEXT_PUBLIC_SITE_URL` ถูกแทนที่ด้วยข้อความจริง ใครก็อ่านได้ใน browser"),
      ]},
      { warn: L(
        "Never put a secret behind `NEXT_PUBLIC_`. Also remember these values are frozen at **build** time. If you build one Docker image and run it in staging and production, both get the value from the build. Changing the variable later doesn't change the bundle.",
        "อย่าใส่ความลับไว้ใต้ `NEXT_PUBLIC_` เด็ดขาด และจำไว้ว่าค่าเหล่านี้ถูกตรึงไว้ตอน **build** ถ้า build Docker image ครั้งเดียวแล้วรันทั้งใน staging และ production ทั้งสองจะได้ค่าจากตอน build การเปลี่ยนตัวแปรทีหลังไม่ได้เปลี่ยน bundle",
      )},
      { h: L("Building and running", "การ build และการรัน") },
      { p: L(
        "`next build` compiles the app, prerenders everything it can, and prints a route summary showing which routes are static and which are rendered per request. `next start` runs that build as a Node.js server. A Node.js server or Docker container supports every Next.js feature. A **static export** (`output: \"export\"`) produces plain HTML files for any static host, but loses server features such as Server Actions, proxy and request-time rendering.",
        "`next build` compile app, prerender ทุกอย่างที่ทำได้ และพิมพ์สรุป route ที่บอกว่า route ไหน static และ route ไหน render ทุก request ส่วน `next start` รันผลการ build นั้นเป็น Node.js server การรันเป็น Node.js server หรือ Docker container รองรับทุก feature ของ Next.js ส่วน **static export** (`output: \"export\"`) สร้างไฟล์ HTML ธรรมดาสำหรับ host แบบ static ใดก็ได้ แต่เสีย feature ฝั่ง server เช่น Server Action, proxy และการ render ตอน request",
      )},
      { code: `npm run build      # next build: compile + prerender + route summary
npm run start      # next start: serve on port 3000

# Docker: output: "standalone" in next.config.ts copies only the files
# needed to run, which makes a much smaller image.`, lang: "bash" },
      { tip: L(
        "Before deploying, check the build output. If a page you expected to be static shows as dynamic, something in it reads request data (`cookies()`, `searchParams`) outside a cached or Suspense boundary.",
        "ก่อน deploy ให้ดูผลของ build ถ้าหน้าที่คาดว่าจะ static กลับเป็น dynamic แปลว่ามีบางอย่างในหน้านั้นอ่านข้อมูลของ request (`cookies()`, `searchParams`) นอก boundary ของ cache หรือ Suspense",
      )},
      { summary: [
        L("Secrets go in `.env.local` (never committed) or the host's settings.", "ความลับอยู่ใน `.env.local` (ไม่ commit) หรือในการตั้งค่าของผู้ให้บริการ"),
        L("Unprefixed vars are server-only; `NEXT_PUBLIC_` vars are inlined into the bundle at build time.", "ตัวแปรที่ไม่มี prefix ใช้ได้เฉพาะ server ส่วนตัวแปร `NEXT_PUBLIC_` ถูกฝังลงใน bundle ตอน build"),
        L("`next build` + `next start` (Node.js or Docker) support every feature; static export is limited.", "`next build` + `next start` (Node.js หรือ Docker) รองรับทุก feature ส่วน static export มีข้อจำกัด"),
      ]},
    ],
  },
];
