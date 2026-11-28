import { L, type Stack } from "./types";

export const prisma: Stack = {
  id: "prisma",
  name: "Prisma",
  group: "backend",
  lang: "ts",
  tagline: L("A typed database client", "database client ที่มี type"),
  blurb: L(
    "You describe tables in `schema.prisma`, and Prisma generates a fully typed client and migrations from it. This covers the schema language, queries, relations and the CLI workflow.",
    "อธิบายตารางใน `schema.prisma` แล้ว Prisma จะสร้าง client ที่มี type ครบและ migration ให้ บทนี้ครอบคลุมภาษา schema, query, relation และขั้นตอนการใช้ CLI",
  ),
  lessons: [
    {
      title: L("The schema", "Schema"),
      blocks: [
        { code: `datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

generator client {
  provider = "prisma-client-js"   // newer projects: "prisma-client" plus an output path
}

model User {
  id        Int      @id @default(autoincrement())
  email     String   @unique
  name      String?                     // ? means nullable
  role      Role     @default(USER)
  posts     Post[]                      // one-to-many
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}

enum Role {
  USER
  ADMIN
}`, lang: "prisma" },
        { list: [
          L("`@id`, `@unique`, `@default(...)`, `@updatedAt` are field attributes.", "`@id`, `@unique`, `@default(...)`, `@updatedAt` คือ attribute ของ field"),
          L("`@@unique([a, b])`, `@@index([a])`, `@@map(\"users\")` are block attributes that apply to the whole model.", "`@@unique([a, b])`, `@@index([a])`, `@@map(\"users\")` คือ attribute ระดับ model"),
          L("Common IDs: `@default(uuid())` or `@default(cuid())` for string IDs.", "ID ที่ใช้บ่อย: `@default(uuid())` หรือ `@default(cuid())` สำหรับ ID แบบ string"),
        ]},
      ],
    },
    {
      title: L("Relations", "Relation"),
      blocks: [
        { code: `model Post {
  id       Int    @id @default(autoincrement())
  title    String
  author   User   @relation(fields: [authorId], references: [id], onDelete: Cascade)
  authorId Int                              // the actual foreign key column
  tags     Tag[]                            // implicit many-to-many
}

model Tag {
  id    Int    @id @default(autoincrement())
  name  String @unique
  posts Post[]
}

model Profile {                             // one-to-one
  id     Int  @id @default(autoincrement())
  user   User @relation(fields: [userId], references: [id])
  userId Int  @unique                       // @unique makes it 1-1
}`, lang: "prisma" },
        { tip: L(
          "The side with `fields:` and `references:` owns the foreign key. The other side (`posts Post[]`) is virtual and does not exist in the database.",
          "ฝั่งที่มี `fields:` และ `references:` คือฝั่งที่เก็บ foreign key ส่วนอีกฝั่ง (`posts Post[]`) เป็นแค่ field เสมือน ไม่มีอยู่ใน database",
        )},
      ],
    },
    {
      title: L("CRUD with the client", "CRUD ด้วย client"),
      blocks: [
        { code: `import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

const user = await prisma.user.create({
  data: { email: "ada@x.dev", name: "Ada" },
});

await prisma.user.findUnique({ where: { email: "ada@x.dev" } }); // unique fields only
await prisma.user.findFirst({ where: { name: "Ada" } });
await prisma.user.findMany();

await prisma.user.update({ where: { id: 1 }, data: { name: "Ada L." } });
await prisma.user.delete({ where: { id: 1 } });

await prisma.user.upsert({
  where: { email: "ada@x.dev" },
  update: { name: "Ada" },
  create: { email: "ada@x.dev", name: "Ada" },
});

await prisma.user.createMany({ data: [{ email: "a@x" }, { email: "b@x" }], skipDuplicates: true });
await prisma.post.updateMany({ where: { authorId: 1 }, data: { title: "x" } });` },
        { warn: L(
          "`findUnique` returns `null` when nothing matches. `findUniqueOrThrow` throws instead. Handle the `null` case.",
          "`findUnique` คืน `null` ถ้าไม่เจอ ส่วน `findUniqueOrThrow` จะ throw แทน อย่าลืมจัดการกรณี `null`",
        )},
      ],
    },
    {
      title: L("Filtering, relations & pagination", "การกรอง, relation และแบ่งหน้า"),
      blocks: [
        { code: `await prisma.user.findMany({
  where: {
    email: { endsWith: "@x.dev" },
    name: { contains: "ad", mode: "insensitive" },   // Postgres/Mongo
    role: { in: ["ADMIN", "USER"] },
    createdAt: { gte: new Date("2025-01-01") },
    OR: [{ name: null }, { posts: { some: { title: { contains: "Prisma" } } } }],
    NOT: { email: { startsWith: "test" } },
  },
  orderBy: [{ createdAt: "desc" }, { name: "asc" }],
  skip: 20,          // offset pagination
  take: 10,
});` },
        { h: L("select vs include", "select vs include") },
        { code: `// include: every scalar field plus the listed relations
await prisma.user.findUnique({ where: { id: 1 }, include: { posts: true } });

// select: ONLY the listed fields, which gives a smaller payload
await prisma.user.findMany({
  select: { id: true, name: true, _count: { select: { posts: true } } },
});

// nested write: create a user and their posts in one call
await prisma.user.create({
  data: { email: "b@x", posts: { create: [{ title: "Hi" }] } },
});` },
        { h: L("Aggregates", "การสรุปผล") },
        { code: `await prisma.post.count({ where: { authorId: 1 } });
await prisma.order.aggregate({ _sum: { total: true }, _avg: { total: true } });
await prisma.post.groupBy({ by: ["authorId"], _count: { _all: true } });` },
      ],
    },
    {
      title: L("Transactions, migrations & setup", "Transaction, migration และการตั้งค่า"),
      blocks: [
        { code: `// several independent writes: all succeed or all fail
await prisma.$transaction([
  prisma.account.update({ where: { id: a }, data: { balance: { decrement: 50 } } }),
  prisma.account.update({ where: { id: b }, data: { balance: { increment: 50 } } }),
]);

// interactive: use reads to decide what to write
await prisma.$transaction(async (tx) => {
  const from = await tx.account.findUniqueOrThrow({ where: { id: a } });
  if (from.balance < 50) throw new Error("insufficient funds");   // rolls back
  await tx.account.update({ where: { id: a }, data: { balance: { decrement: 50 } } });
});

// raw SQL, safely parameterised
await prisma.$queryRaw\`SELECT * FROM "User" WHERE email = \${email}\`;` },
        { code: `npx prisma init                     # creates the schema and .env
npx prisma migrate dev --name init  # dev: create and apply a migration
npx prisma migrate deploy           # production / CI: apply pending migrations
npx prisma db push                  # prototype: sync the schema without migration files
npx prisma generate                 # regenerate the client after schema changes
npx prisma studio                   # browse data in the browser`, lang: "bash" },
        { code: `// lib/prisma.ts: one client in dev, even with hot reload
import { PrismaClient } from "@prisma/client";
const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };
export const prisma = globalForPrisma.prisma ?? new PrismaClient();
if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;` },
        { tip: L(
          "Avoid N+1 queries: fetch related rows with `include` or `select` in one call instead of looping with `findUnique`.",
          "เลี่ยงปัญหา N+1: ดึงข้อมูลที่เกี่ยวข้องด้วย `include`/`select` ในครั้งเดียว แทนการวน loop เรียก `findUnique`",
        )},
      ],
    },
  ],
  quiz: [
    { type: "mcq", q: L("What does `name String?` mean?", "`name String?` หมายถึงอะไร?"),
      options: [L("Optional, nullable column", "column ที่เป็น null ได้"), L("Unique column", "column ที่ห้ามซ้ำ"), L("Array of strings", "array ของ string"), L("Indexed column", "column ที่มี index")], answer: 0,
      explain: L("`?` makes the field optional (NULL in SQL).", "`?` ทำให้ field เป็น optional (NULL ใน SQL)") },
    { type: "fill", q: L("Auto-update the timestamp on every write.", "อัปเดตเวลาอัตโนมัติทุกครั้งที่เขียน"), lang: "prisma", code: `updatedAt DateTime ____`, answer: ["@updatedAt"],
      explain: L("Prisma sets `@updatedAt` fields on every update.", "Prisma ใส่ค่าให้ field ที่มี `@updatedAt` ทุกครั้งที่ update") },
    { type: "mcq", q: L("Which method can only search by `@id` or `@unique` fields?", "method ไหนค้นหาได้เฉพาะ field ที่เป็น `@id` หรือ `@unique`?"),
      options: ["`findMany`", "`findFirst`", "`findUnique`", "`count`"], answer: 2,
      explain: L("Use `findFirst` for non-unique filters.", "ถ้ากรองด้วย field ที่ไม่ unique ให้ใช้ `findFirst`") },
    { type: "mcq", q: L("What is the difference between `select` and `include`?", "`select` กับ `include` ต่างกันอย่างไร?"),
      options: [L("No difference", "ไม่ต่างกัน"), L("`include` adds relations to all fields; `select` returns only what you list", "`include` เพิ่ม relation เข้าไปกับทุก field ส่วน `select` คืนเฉพาะที่ระบุ"), L("`select` is for writes only", "`select` ใช้กับการเขียนเท่านั้น"), L("`include` is deprecated", "`include` เลิกใช้แล้ว")], answer: 1,
      explain: L("You cannot use both at the same level of a query.", "ใช้ทั้งสองอย่างในระดับเดียวกันของ query ไม่ได้") },
    { type: "fill", q: L("Apply migrations in production.", "apply migration บน production"), lang: "bash", code: `npx prisma migrate ____`, answer: ["deploy"],
      explain: L("`migrate dev` is for development only. It can reset the database.", "`migrate dev` ใช้ตอนพัฒนาเท่านั้น เพราะอาจ reset database") },
    { type: "mcq", q: L("Which side of a 1-n relation stores the foreign key?", "ใน relation 1-n ฝั่งไหนเก็บ foreign key?"),
      options: [L("The side with `@relation(fields, references)`", "ฝั่งที่มี `@relation(fields, references)`"), L("The side with the list `Post[]`", "ฝั่งที่เป็น list `Post[]`"), L("Both sides", "ทั้งสองฝั่ง"), L("A hidden join table", "ตาราง join ที่ซ่อนอยู่")], answer: 0,
      explain: L("For example, `authorId Int` on `Post`.", "เช่น `authorId Int` ใน `Post`") },
    { type: "mcq", q: L("You need to read a balance and then conditionally update it atomically. Use…", "ต้องอ่านยอดเงินแล้วค่อยอัปเดตตามเงื่อนไขแบบ atomic ควรใช้…"),
      options: ["`$transaction([...])`", "`$transaction(async (tx) => ...)`", L("Two separate awaits", "await แยกกันสองครั้ง"), "`createMany`"], answer: 1,
      explain: L("The interactive form lets later writes depend on earlier reads.", "แบบ interactive ทำให้การเขียนขึ้นกับผลการอ่านก่อนหน้าได้") },
    { type: "fill", q: L("Get page 3 with 10 rows per page.", "ดึงหน้า 3 หน้าละ 10 แถว"), code: `findMany({ skip: ____, take: 10 })`, answer: ["20"],
      explain: L("Skip (page - 1) × size = 20 rows.", "ข้าม (หน้า - 1) × ขนาด = 20 แถว") },
  ],
  cheat: [
    { title: L("Schema", "Schema"), rows: [
      ["id Int @id @default(autoincrement())", L("Integer primary key", "primary key แบบตัวเลข")],
      ["id String @id @default(uuid())", L("UUID primary key", "primary key แบบ UUID")],
      ["email String @unique", L("Unique constraint", "ห้ามซ้ำ")],
      ["name String?   tags String[]", L("Nullable / list", "null ได้ / list")],
      ["createdAt DateTime @default(now())\nupdatedAt DateTime @updatedAt", L("Timestamps", "เวลาสร้าง / แก้ไข")],
      ["@@unique([a, b])  @@index([c])  @@map(\"t\")", L("Model-level attributes", "attribute ระดับ model")],
    ]},
    { title: L("Relations", "Relation"), rows: [
      ["author User @relation(fields: [authorId], references: [id])\nauthorId Int", L("Many-to-one (owns the FK)", "many-to-one (ฝั่งที่เก็บ FK)")],
      ["posts Post[]", L("One-to-many (virtual)", "one-to-many (field เสมือน)")],
      ["userId Int @unique", L("Makes the relation one-to-one", "ทำให้เป็น one-to-one")],
      ["tags Tag[] ↔ posts Post[]", L("Implicit many-to-many", "many-to-many แบบอัตโนมัติ")],
      ["onDelete: Cascade", L("Delete children with the parent", "ลบลูกเมื่อแม่ถูกลบ")],
    ]},
    { title: L("Queries", "Query"), rows: [
      ["findUnique / findFirst / findMany", L("Read", "อ่าน")],
      ["create / createMany / upsert", L("Insert", "เพิ่ม")],
      ["update / updateMany / delete / deleteMany", L("Modify", "แก้ไข / ลบ")],
      ["where: { a: { in: [], contains, gte, not } }", L("Filter operators", "operator สำหรับกรอง")],
      ["where: { OR: [...], AND: [...], NOT: {...} }", L("Logic", "ตรรกะ")],
      ["posts: { some | every | none: {...} }", L("Filter on a relation", "กรองตาม relation")],
      ["orderBy, skip, take, cursor", L("Sort and paginate", "เรียง และแบ่งหน้า")],
      ["select: {...} | include: {...}", L("Shape the result", "กำหนดรูปร่างผลลัพธ์")],
      ["data: { balance: { increment: 5 } }", L("Atomic number update", "อัปเดตตัวเลขแบบ atomic")],
    ]},
    { title: L("CLI", "CLI"), rows: [
      ["prisma migrate dev --name x", L("Create and apply a migration (dev)", "สร้าง + apply migration (dev)")],
      ["prisma migrate deploy", L("Apply migrations (prod)", "apply migration (prod)")],
      ["prisma db push", L("Sync without migrations (prototyping)", "sync โดยไม่มี migration (ช่วงทดลอง)")],
      ["prisma generate", L("Rebuild the client", "สร้าง client ใหม่")],
      ["prisma studio", L("Data browser", "ดูข้อมูลผ่าน browser")],
      ["prisma migrate reset", L("Drop, recreate and seed (dev only)", "ลบ สร้างใหม่ และ seed (dev เท่านั้น)")],
    ]},
  ],
};
