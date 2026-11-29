import { L, type Lesson } from "../types";

export const lessons: Lesson[] = [
  {
    title: L("The schema", "Schema"),
    blocks: [
      { p: L(
        "Prisma is an ORM for Node and TypeScript. Its central idea is a single file, `schema.prisma`, that describes your database. From that file Prisma does two things: it generates **migrations** (the SQL that creates and changes tables), and it generates a **fully typed client**, so `prisma.user.findMany()` knows exactly which fields a user has. This lesson explains how to read and write that file.",
        "Prisma คือ ORM สำหรับ Node และ TypeScript แนวคิดหลักคือไฟล์เดียว `schema.prisma` ที่อธิบาย database จากไฟล์นี้ Prisma ทำ 2 อย่าง: สร้าง **migration** (SQL ที่สร้างและแก้ตาราง) และสร้าง **client ที่มี type ครบ** ทำให้ `prisma.user.findMany()` รู้ว่า user มี field อะไรบ้าง บทนี้อธิบายวิธีอ่านและเขียนไฟล์นั้น",
      )},
      { h: L("Connecting to a database", "การเชื่อมต่อ database") },
      { p: L(
        "The `datasource` block says which database you use and where to find it. The URL is read from an environment variable, so the password stays out of git. The `generator` block says what code to generate, normally the JavaScript/TypeScript client.",
        "block `datasource` บอกว่าใช้ database อะไรและอยู่ที่ไหน URL อ่านจาก environment variable รหัสผ่านจึงไม่หลุดเข้า git ส่วน block `generator` บอกว่าจะสร้างโค้ดอะไร ปกติคือ client ของ JavaScript/TypeScript",
      )},
      { code: `datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

generator client {
  provider = "prisma-client-js"   // newer projects: "prisma-client" plus an output path
}`, lang: "prisma" },
      { h: L("Models", "Model") },
      { p: L(
        "Each `model` becomes a table and each line inside it becomes a column. A line reads as **name, type, then attributes**. A `?` after the type makes the column nullable. A field whose type is another model (`posts Post[]`) is a **relation**, not a real column; the next lesson explains it.",
        "แต่ละ `model` กลายเป็นตาราง และแต่ละบรรทัดในนั้นกลายเป็นคอลัมน์ อ่านบรรทัดเป็น **ชื่อ, type แล้วตามด้วย attribute** `?` หลัง type ทำให้คอลัมน์นั้นเป็น null ได้ ส่วน field ที่ type เป็น model อื่น (`posts Post[]`) คือ **relation** ไม่ใช่คอลัมน์จริง บทถัดไปจะอธิบาย",
      )},
      { code: `model User {
  id        Int      @id @default(autoincrement())
  email     String   @unique
  name      String?                     // nullable
  role      Role     @default(USER)
  posts     Post[]                      // relation, not a column
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt         // set automatically on every update
}

enum Role {
  USER
  ADMIN
}`, lang: "prisma" },
      { h: L("Attributes", "Attribute") },
      { p: L(
        "Attributes with **one** `@` apply to a single field. Attributes with **two** `@@` apply to the whole model, for things that involve several columns or the table itself.",
        "attribute ที่มี `@` **ตัวเดียว** ใช้กับ field เดียว ส่วนที่มี `@@` **สองตัว** ใช้กับทั้ง model สำหรับสิ่งที่เกี่ยวกับหลายคอลัมน์หรือตัวตาราง",
      )},
      { list: [
        L("`@id` primary key · `@unique` no duplicates · `@default(...)` value when none is given · `@updatedAt` timestamp maintained by Prisma.", "`@id` primary key · `@unique` ห้ามซ้ำ · `@default(...)` ค่าเมื่อไม่ได้ระบุ · `@updatedAt` เวลาที่ Prisma อัปเดตให้"),
        L("`@@unique([a, b])` the pair must be unique · `@@index([a])` add an index · `@@map(\"users\")` use a different table name.", "`@@unique([a, b])` คู่นี้ห้ามซ้ำ · `@@index([a])` เพิ่ม index · `@@map(\"users\")` ใช้ชื่อตารางอื่น"),
        L("For string IDs, use `String @id @default(uuid())` or `@default(cuid())`. They are safer to show in URLs than sequential numbers.", "ID แบบ string ใช้ `String @id @default(uuid())` หรือ `@default(cuid())` ปลอดภัยกว่าเมื่อแสดงใน URL เทียบกับเลขที่เรียงต่อกัน"),
      ]},
      { code: `model Enrollment {
  studentId Int
  courseId  Int
  @@unique([studentId, courseId])   // one enrollment per student per course
  @@index([courseId])
  @@map("enrollments")
}`, lang: "prisma" },
      { summary: [
        L("`schema.prisma` drives both migrations and the typed client.", "`schema.prisma` เป็นตัวกำหนดทั้ง migration และ client ที่มี type"),
        L("A field line is name, type, attributes; `?` means nullable.", "บรรทัด field คือ ชื่อ, type, attribute และ `?` แปลว่า null ได้"),
        L("`@` = one field, `@@` = whole model.", "`@` = field เดียว, `@@` = ทั้ง model"),
      ]},
    ],
  },
  {
    title: L("Relations", "Relation"),
    blocks: [
      { p: L(
        "Relations are where people get confused in Prisma, because a relation appears on **both** models but only one side is stored in the database. Once you see which side holds the foreign key, the syntax makes sense. This lesson covers one-to-many, one-to-one and many-to-many.",
        "relation คือจุดที่คนสับสนที่สุดใน Prisma เพราะ relation ปรากฏใน **ทั้งสอง** model แต่มีแค่ฝั่งเดียวที่ถูกเก็บใน database เมื่อเห็นแล้วว่าฝั่งไหนเก็บ foreign key ก็จะเข้าใจ syntax ทันที บทนี้สอน one-to-many, one-to-one และ many-to-many",
      )},
      { h: L("One-to-many", "One-to-many") },
      { p: L(
        "A user has many posts; each post has one author. In SQL, the `Post` table has an `authorId` column. In Prisma you write that column (`authorId Int`) **and** a relation field (`author User`) whose `@relation` attribute says 'this relation is stored in `authorId`, which points at `User.id`'. On the `User` side, `posts Post[]` is a **virtual** field: it lets you query a user's posts, but it isn't a column.",
        "user มีหลาย post และแต่ละ post มีผู้เขียนคนเดียว ใน SQL ตาราง `Post` มีคอลัมน์ `authorId` ใน Prisma เราเขียนคอลัมน์นั้น (`authorId Int`) **และ** field relation (`author User`) ที่ attribute `@relation` บอกว่า 'relation นี้เก็บอยู่ใน `authorId` ซึ่งชี้ไปที่ `User.id`' ส่วนฝั่ง `User` นั้น `posts Post[]` เป็น field **เสมือน** ใช้ query post ของ user ได้ แต่ไม่ใช่คอลัมน์",
      )},
      { code: `model Post {
  id       Int    @id @default(autoincrement())
  title    String
  author   User   @relation(fields: [authorId], references: [id], onDelete: Cascade)
  authorId Int                              // the real foreign key column
}

model User {
  id    Int    @id @default(autoincrement())
  posts Post[]                              // virtual: the other side of Post.author
}`, lang: "prisma" },
      { tip: L(
        "The side with `fields:` and `references:` **owns the foreign key**. `onDelete: Cascade` means deleting a user also deletes their posts; the default stops the delete if posts still exist.",
        "ฝั่งที่มี `fields:` และ `references:` คือฝั่งที่ **เก็บ foreign key** `onDelete: Cascade` แปลว่าลบ user แล้ว post ของเขาจะถูกลบด้วย ค่าเริ่มต้นคือไม่ยอมให้ลบถ้ายังมี post อยู่",
      )},
      { h: L("One-to-one", "One-to-one") },
      { p: L(
        "A one-to-one relation is written exactly like one-to-many, plus `@unique` on the foreign key. Uniqueness means at most one profile can point at each user.",
        "one-to-one เขียนเหมือน one-to-many ทุกอย่าง แค่เพิ่ม `@unique` บน foreign key ความไม่ซ้ำทำให้แต่ละ user มี profile ชี้มาได้ไม่เกินหนึ่งตัว",
      )},
      { code: `model Profile {
  id     Int  @id @default(autoincrement())
  bio    String
  user   User @relation(fields: [userId], references: [id])
  userId Int  @unique
}

model User {
  id      Int      @id @default(autoincrement())
  profile Profile?                          // optional: a user may have no profile
}`, lang: "prisma" },
      { h: L("Many-to-many", "Many-to-many") },
      { p: L(
        "A post has many tags and a tag belongs to many posts. In SQL that needs a third **join table**. If you write list fields on both sides, Prisma creates and manages that hidden table for you; this is an **implicit** many-to-many. If the join itself needs data, like 'when was this tag added', create the join model yourself (an **explicit** many-to-many).",
        "post มีหลาย tag และ tag หนึ่งอยู่ในหลาย post ใน SQL ต้องมี **ตารางเชื่อม** ตัวที่สาม ถ้าเขียน field แบบ list ทั้งสองฝั่ง Prisma จะสร้างและดูแลตารางที่ซ่อนอยู่นั้นให้ เรียกว่า many-to-many แบบ **implicit** ถ้าการเชื่อมต้องมีข้อมูลของตัวเอง เช่น 'เพิ่ม tag นี้เมื่อไร' ให้สร้าง model เชื่อมเอง (แบบ **explicit**)",
      )},
      { code: `// implicit
model Post { id Int @id @default(autoincrement())  tags Tag[] }
model Tag  { id Int @id @default(autoincrement())  name String @unique  posts Post[] }

// explicit, when the link needs its own fields
model PostTag {
  post    Post     @relation(fields: [postId], references: [id])
  postId  Int
  tag     Tag      @relation(fields: [tagId], references: [id])
  tagId   Int
  addedAt DateTime @default(now())
  @@id([postId, tagId])
}`, lang: "prisma" },
      { summary: [
        L("The side with `fields`/`references` holds the foreign key; the list side is virtual.", "ฝั่งที่มี `fields`/`references` เก็บ foreign key ส่วนฝั่งที่เป็น list เป็นแค่ field เสมือน"),
        L("One-to-one = one-to-many + `@unique` on the foreign key.", "one-to-one = one-to-many + `@unique` บน foreign key"),
        L("List fields on both sides = implicit many-to-many; write a join model when the link has data.", "field แบบ list ทั้งสองฝั่ง = many-to-many แบบ implicit ถ้าการเชื่อมมีข้อมูลให้เขียน model เชื่อมเอง"),
      ]},
    ],
  },
  {
    title: L("CRUD with the client", "CRUD ด้วย client"),
    blocks: [
      { p: L(
        "After `prisma generate`, you get a client with one property per model: `prisma.user`, `prisma.post`. Every query takes a single object argument with keys like `where`, `data`, `select`. Because the client is generated from your schema, your editor autocompletes every field and TypeScript rejects typos. This lesson covers create, read, update and delete.",
        "หลัง `prisma generate` จะได้ client ที่มี property ตาม model เช่น `prisma.user`, `prisma.post` ทุก query รับ argument เป็น object เดียวที่มี key อย่าง `where`, `data`, `select` เพราะ client ถูกสร้างจาก schema ของเรา editor จึง autocomplete ได้ทุก field และ TypeScript ไม่ยอมถ้าพิมพ์ผิด บทนี้สอน create, read, update และ delete",
      )},
      { h: L("Creating", "การสร้าง") },
      { code: `import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

const user = await prisma.user.create({
  data: { email: "ada@x.dev", name: "Ada" },
});                                         // returns the new row, including its id

await prisma.user.createMany({
  data: [{ email: "a@x" }, { email: "b@x" }],
  skipDuplicates: true,                     // ignore rows that break a unique constraint
});` },
      { h: L("Reading", "การอ่าน") },
      { p: L(
        "There are three read methods, and the difference matters. `findUnique` can only search by a field marked `@id` or `@unique`, and it's the fastest. `findFirst` takes any filter and returns the first match. `findMany` returns an array, which may be empty.",
        "มี method อ่าน 3 ตัว และความต่างสำคัญ `findUnique` ค้นได้เฉพาะ field ที่เป็น `@id` หรือ `@unique` และเร็วที่สุด `findFirst` รับเงื่อนไขอะไรก็ได้แล้วคืนตัวแรกที่เจอ ส่วน `findMany` คืน array ซึ่งอาจว่าง",
      )},
      { code: `await prisma.user.findUnique({ where: { email: "ada@x.dev" } });   // User | null
await prisma.user.findFirst({ where: { name: "Ada" } });            // User | null
await prisma.user.findMany();                                       // User[]` },
      { warn: L(
        "`findUnique` returns `null` when nothing matches. TypeScript will make you handle that. If missing means an error, use `findUniqueOrThrow`.",
        "`findUnique` คืน `null` เมื่อไม่เจอ TypeScript จะบังคับให้จัดการกรณีนี้ ถ้าการไม่เจอถือเป็น error ให้ใช้ `findUniqueOrThrow`",
      )},
      { h: L("Updating and deleting", "การแก้ไขและลบ") },
      { p: L(
        "`update` and `delete` need a unique `where` and throw if the row doesn't exist. `updateMany` and `deleteMany` take any filter and return a count instead of rows.",
        "`update` และ `delete` ต้องใช้ `where` ที่ unique และจะ throw ถ้าไม่มีแถวนั้น ส่วน `updateMany` และ `deleteMany` รับเงื่อนไขอะไรก็ได้ และคืนจำนวนแทนตัวแถว",
      )},
      { code: `await prisma.user.update({ where: { id: 1 }, data: { name: "Ada L." } });
await prisma.user.delete({ where: { id: 1 } });

await prisma.post.updateMany({ where: { authorId: 1 }, data: { title: "x" } });   // { count: 3 }

// numbers can be changed atomically, without reading first
await prisma.post.update({ where: { id: 5 }, data: { views: { increment: 1 } } });` },
      { h: L("Upsert", "Upsert") },
      { p: L(
        "`upsert` means 'update if it exists, otherwise create'. It is useful for syncing data from somewhere else, for example a user signing in with Google for the first or the tenth time.",
        "`upsert` แปลว่า 'ถ้ามีอยู่แล้วให้แก้ไข ถ้าไม่มีให้สร้าง' เหมาะกับการ sync ข้อมูลจากที่อื่น เช่น ผู้ใช้ login ด้วย Google ครั้งแรกหรือครั้งที่สิบ",
      )},
      { code: `await prisma.user.upsert({
  where:  { email: "ada@x.dev" },
  update: { name: "Ada" },
  create: { email: "ada@x.dev", name: "Ada" },
});` },
      { summary: [
        L("`findUnique` needs an `@id`/`@unique` field and may return `null`; `findFirst` takes any filter; `findMany` returns an array.", "`findUnique` ต้องใช้ field ที่เป็น `@id`/`@unique` และอาจคืน `null` `findFirst` รับเงื่อนไขอะไรก็ได้ `findMany` คืน array"),
        L("`update`/`delete` throw if missing; the `Many` versions return a count.", "`update`/`delete` throw ถ้าไม่เจอ ส่วนแบบ `Many` คืนจำนวน"),
        L("Use `{ increment: 1 }` for atomic counters and `upsert` for create-or-update.", "ใช้ `{ increment: 1 }` กับตัวนับแบบ atomic และ `upsert` กับการสร้างหรือแก้ไข"),
      ]},
    ],
  },
  {
    title: L("Filtering, relations & pagination", "การกรอง, relation และแบ่งหน้า"),
    blocks: [
      { p: L(
        "Real queries need more than 'find by id'. This lesson shows Prisma's filter language, how to load related data without extra round trips, how to page through results, and how to compute counts and sums.",
        "query จริงต้องการมากกว่า 'หาด้วย id' บทนี้แสดงภาษาการกรองของ Prisma วิธีโหลดข้อมูลที่เกี่ยวข้องโดยไม่ต้องไปกลับหลายรอบ วิธีแบ่งหน้าผลลัพธ์ และการนับและหาผลรวม",
      )},
      { h: L("Filters", "การกรอง") },
      { p: L(
        "A `where` object combines conditions with AND by default. Each field takes either a plain value (equality) or an object of **operators** like `contains`, `in`, `gte`. Use `OR` and `NOT` for other combinations. To filter by a related list, use `some`, `every` or `none`.",
        "object `where` รวมเงื่อนไขด้วย AND โดยค่าเริ่มต้น แต่ละ field รับค่าธรรมดา (เท่ากับ) หรือ object ของ **operator** เช่น `contains`, `in`, `gte` ใช้ `OR` และ `NOT` สำหรับการรวมแบบอื่น ถ้าจะกรองด้วย list ที่เกี่ยวข้องให้ใช้ `some`, `every` หรือ `none`",
      )},
      { code: `await prisma.user.findMany({
  where: {
    email: { endsWith: "@x.dev" },
    name: { contains: "ad", mode: "insensitive" },   // case-insensitive (Postgres, Mongo)
    role: { in: ["ADMIN", "USER"] },
    createdAt: { gte: new Date("2025-01-01") },
    OR: [
      { name: null },
      { posts: { some: { title: { contains: "Prisma" } } } },   // has at least one such post
    ],
    NOT: { email: { startsWith: "test" } },
  },
  orderBy: [{ createdAt: "desc" }, { name: "asc" }],
});` },
      { h: L("Loading related data: include vs select", "การโหลดข้อมูลที่เกี่ยวข้อง: include vs select") },
      { p: L(
        "By default a query returns only the model's own columns. **include** adds relations on top of every column. **select** returns **only** what you list, so the payload is smaller and you avoid sending private fields to the client. You can't use both at the same level, but you can nest them.",
        "โดยค่าเริ่มต้น query คืนแค่คอลัมน์ของ model นั้น **include** เพิ่ม relation เข้าไปนอกเหนือจากทุกคอลัมน์ ส่วน **select** คืน **เฉพาะ** สิ่งที่ระบุ payload จึงเล็กลงและไม่เผลอส่ง field ส่วนตัวไปให้ client ใช้ทั้งสองในระดับเดียวกันไม่ได้ แต่ซ้อนกันได้",
      )},
      { code: `// every user column + their posts
await prisma.user.findUnique({ where: { id: 1 }, include: { posts: true } });

// only id and name, plus a count of posts
await prisma.user.findMany({
  select: { id: true, name: true, _count: { select: { posts: true } } },
});` },
      { p: L(
        "Writes can be nested too. Creating a user and their first posts in one call runs in a single transaction.",
        "การเขียนก็ซ้อนกันได้ การสร้าง user พร้อม post แรกในคำสั่งเดียวจะทำงานใน transaction เดียว",
      )},
      { code: `await prisma.user.create({
  data: {
    email: "b@x",
    posts: { create: [{ title: "Hello" }, { title: "Second" }] },
  },
});` },
      { tip: L(
        "Avoid the **N+1** problem: don't load 50 users and then call `findMany` for each one's posts in a loop (51 queries). Use `include` and Prisma fetches them in one or two queries.",
        "เลี่ยงปัญหา **N+1**: อย่าโหลด user 50 คนแล้ววนเรียก `findMany` หา post ของแต่ละคน (51 query) ให้ใช้ `include` แล้ว Prisma จะดึงมาใน 1-2 query",
      )},
      { h: L("Pagination", "การแบ่งหน้า") },
      { p: L(
        "**Offset** pagination (`skip` + `take`) is simple and lets users jump to page 7, but the database still reads every skipped row, so deep pages get slow. **Cursor** pagination continues after the last item you saw, so it stays fast however far you scroll, which suits infinite feeds.",
        "การแบ่งหน้าแบบ **offset** (`skip` + `take`) ง่าย และให้ผู้ใช้กระโดดไปหน้า 7 ได้ แต่ database ยังต้องอ่านทุกแถวที่ข้าม หน้าลึกๆ จึงช้า ส่วนแบบ **cursor** ทำต่อจากรายการสุดท้ายที่เห็น จึงเร็วเสมอไม่ว่าจะเลื่อนไปไกลแค่ไหน เหมาะกับ feed ที่เลื่อนไม่สิ้นสุด",
      )},
      { code: `// offset: page 3, 10 per page
await prisma.post.findMany({ orderBy: { id: "asc" }, skip: 20, take: 10 });

// cursor: the 10 posts after the one with id = lastId
await prisma.post.findMany({
  orderBy: { id: "asc" },
  cursor: { id: lastId },
  skip: 1,          // skip the cursor row itself
  take: 10,
});` },
      { h: L("Counting and aggregating", "การนับและสรุปผล") },
      { code: `await prisma.post.count({ where: { authorId: 1 } });
await prisma.order.aggregate({ _sum: { total: true }, _avg: { total: true } });
await prisma.post.groupBy({ by: ["authorId"], _count: { _all: true } });` },
      { summary: [
        L("`where` fields AND together; use operators (`contains`, `in`, `gte`), `OR`/`NOT`, and `some`/`every`/`none` for relations.", "field ใน `where` รวมกันด้วย AND ใช้ operator (`contains`, `in`, `gte`), `OR`/`NOT` และ `some`/`every`/`none` กับ relation"),
        L("`include` adds relations; `select` returns only what you list.", "`include` เพิ่ม relation ส่วน `select` คืนเฉพาะที่ระบุ"),
        L("Offset is simple but slows on deep pages; cursor stays fast.", "offset ง่ายแต่ช้าในหน้าลึก ส่วน cursor เร็วเสมอ"),
        L("`count`, `aggregate` and `groupBy` for summaries.", "ใช้ `count`, `aggregate` และ `groupBy` สรุปข้อมูล"),
      ]},
    ],
  },
  {
    title: L("Transactions, migrations & setup", "Transaction, migration และการตั้งค่า"),
    blocks: [
      { p: L(
        "The last lesson covers what you need to run Prisma in a real project: grouping writes into transactions, changing the schema safely with migrations, and setting up the client so it doesn't open too many database connections during development.",
        "บทสุดท้ายสอนสิ่งที่ต้องใช้เมื่อรัน Prisma ในโปรเจกต์จริง: การรวมการเขียนเป็น transaction การเปลี่ยน schema อย่างปลอดภัยด้วย migration และการตั้งค่า client ไม่ให้เปิด connection กับ database มากเกินไปตอนพัฒนา",
      )},
      { h: L("Transactions", "Transaction") },
      { p: L(
        "A transaction makes several writes succeed or fail together, as in the classic bank transfer. Prisma has two forms. The **array** form runs a list of independent queries together. The **interactive** form gives you a `tx` client inside a function, so you can read data, decide, and then write. Throwing inside the function rolls everything back.",
        "transaction ทำให้การเขียนหลายครั้งสำเร็จหรือล้มเหลวพร้อมกัน เช่นการโอนเงินแบบคลาสสิก Prisma มีสองรูปแบบ แบบ **array** รัน query ที่ไม่ขึ้นต่อกันพร้อมกัน ส่วนแบบ **interactive** ให้ client `tx` ภายใน function เราจึงอ่านข้อมูล ตัดสินใจ แล้วค่อยเขียนได้ ถ้า throw ภายใน function ทุกอย่างจะ rollback",
      )},
      { code: `// array form
await prisma.$transaction([
  prisma.account.update({ where: { id: a }, data: { balance: { decrement: 50 } } }),
  prisma.account.update({ where: { id: b }, data: { balance: { increment: 50 } } }),
]);

// interactive form
await prisma.$transaction(async (tx) => {
  const from = await tx.account.findUniqueOrThrow({ where: { id: a } });
  if (from.balance < 50) throw new Error("insufficient funds");   // rolls back
  await tx.account.update({ where: { id: a }, data: { balance: { decrement: 50 } } });
  await tx.account.update({ where: { id: b }, data: { balance: { increment: 50 } } });
});` },
      { warn: L(
        "Inside an interactive transaction, use `tx`, not `prisma`. A query on `prisma` runs outside the transaction and won't be rolled back.",
        "ภายใน interactive transaction ให้ใช้ `tx` ไม่ใช่ `prisma` query ที่เรียกผ่าน `prisma` จะทำงานนอก transaction และจะไม่ถูก rollback",
      )},
      { h: L("Raw SQL", "SQL ดิบ") },
      { p: L(
        "When the client can't express a query, use `$queryRaw` with a tagged template. Values inside `${}` are sent as **parameters**, not pasted into the SQL text, so they are safe from SQL injection. Never build the string yourself with `+`.",
        "ถ้า client เขียน query ที่ต้องการไม่ได้ ให้ใช้ `$queryRaw` กับ tagged template ค่าใน `${}` ถูกส่งเป็น **parameter** ไม่ได้แปะลงในข้อความ SQL จึงปลอดภัยจาก SQL injection ห้ามต่อ string เองด้วย `+`",
      )},
      { code: `await prisma.$queryRaw\`SELECT * FROM "User" WHERE email = \${email}\`;` },
      { h: L("Migrations", "Migration") },
      { p: L(
        "When you change the schema, the database has to change too. In development, `migrate dev` compares your schema with the database, writes a SQL migration file, applies it and regenerates the client. Commit those files. In production and CI, `migrate deploy` only applies migrations that haven't run yet; it never generates new ones. `db push` syncs without creating files, which is handy for quick prototypes.",
        "เมื่อเปลี่ยน schema database ก็ต้องเปลี่ยนตาม ตอนพัฒนา `migrate dev` เทียบ schema กับ database เขียนไฟล์ migration ที่เป็น SQL แล้ว apply และสร้าง client ใหม่ ให้ commit ไฟล์พวกนั้น ส่วนใน production และ CI ใช้ `migrate deploy` ซึ่ง apply เฉพาะ migration ที่ยังไม่ได้รัน และไม่สร้างใหม่ ส่วน `db push` sync โดยไม่สร้างไฟล์ เหมาะกับ prototype เร็วๆ",
      )},
      { code: `npx prisma init                     # create schema.prisma and .env
npx prisma migrate dev --name init  # dev: create + apply a migration
npx prisma migrate deploy           # prod / CI: apply pending migrations only
npx prisma db push                  # prototype: sync without migration files
npx prisma generate                 # regenerate the client
npx prisma studio                   # browse your data in a web UI`, lang: "bash" },
      { h: L("One client per process", "client เดียวต่อ process") },
      { p: L(
        "Each `PrismaClient` opens its own pool of database connections. In Next.js development, hot reload re-runs your modules, and a naive `new PrismaClient()` creates a new pool every time until the database refuses connections. The standard fix stores the client on `globalThis` in development.",
        "`PrismaClient` แต่ละตัวเปิด pool ของ connection กับ database เป็นของตัวเอง ตอนพัฒนา Next.js การ hot reload จะรัน module ใหม่ ถ้าเขียน `new PrismaClient()` ตรงๆ จะได้ pool ใหม่ทุกครั้ง จนกว่า database จะไม่รับ connection อีก วิธีแก้มาตรฐานคือเก็บ client ไว้บน `globalThis` ตอนพัฒนา",
      )},
      { code: `// lib/prisma.ts
import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };
export const prisma = globalForPrisma.prisma ?? new PrismaClient();
if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;` },
      { summary: [
        L("Array `$transaction` for independent writes; interactive `$transaction(async tx => …)` for read-then-write. Use `tx` inside.", "`$transaction` แบบ array สำหรับการเขียนที่ไม่ขึ้นต่อกัน แบบ interactive `$transaction(async tx => …)` สำหรับอ่านแล้วค่อยเขียน และใช้ `tx` ข้างใน"),
        L("`$queryRaw` with a template literal is parameterised and safe.", "`$queryRaw` กับ template literal ส่งเป็น parameter จึงปลอดภัย"),
        L("`migrate dev` in development, `migrate deploy` in production; commit migration files.", "`migrate dev` ตอนพัฒนา, `migrate deploy` บน production และ commit ไฟล์ migration"),
        L("Keep one PrismaClient per process via `globalThis`.", "ใช้ PrismaClient ตัวเดียวต่อ process ผ่าน `globalThis`"),
      ]},
    ],
  },
];
