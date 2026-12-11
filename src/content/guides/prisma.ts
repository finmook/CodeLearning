import { L, type Lesson } from "../types";

const BASICS = L("Schema and setup", "Schema และการติดตั้ง");
const QUERIES = L("Querying with the client", "การ query ด้วย client");
const REAL = L("In a real project", "ในโปรเจกต์จริง");

export const lessons: Lesson[] = [
  {
    section: BASICS,
    title: L("What Prisma is and setting it up", "Prisma คืออะไร และการติดตั้ง"),
    blocks: [
      { p: L(
        "Your app is written in TypeScript, but your data lives in a SQL database such as PostgreSQL. Writing raw SQL strings by hand works, but you get no autocomplete, typos only show up at runtime, and the result is an untyped `any`. An **ORM** (Object-Relational Mapper) sits in between: you call normal functions like `prisma.user.findMany()`, the ORM writes the SQL, and you get back typed objects.",
        "app ของเราเขียนด้วย TypeScript แต่ข้อมูลอยู่ใน SQL database อย่าง PostgreSQL การเขียน SQL เป็น string เองก็ทำได้ แต่ไม่มี autocomplete พิมพ์ผิดก็รู้ตอน runtime และผลลัพธ์เป็น `any` ที่ไม่มี type **ORM** (Object-Relational Mapper) อยู่ตรงกลาง: เราเรียก function ธรรมดาอย่าง `prisma.user.findMany()` แล้ว ORM เขียน SQL ให้ และเราได้ object ที่มี type กลับมา",
      )},
      { p: L(
        "Prisma's central idea is one file, `schema.prisma`, that describes your tables. From that file Prisma does two jobs: it creates **migrations** (SQL files that create and change tables), and it **generates a client**, TypeScript code made for your exact schema. Because the client is generated, your editor knows every model and field, and TypeScript rejects `prisma.user.findMany({ where: { emial: ... } })` before you run anything.",
        "แนวคิดหลักของ Prisma คือไฟล์เดียว `schema.prisma` ที่อธิบายตารางของเรา จากไฟล์นี้ Prisma ทำสองงาน: สร้าง **migration** (ไฟล์ SQL ที่สร้างและแก้ตาราง) และ **generate client** ซึ่งเป็นโค้ด TypeScript ที่ทำมาเพื่อ schema ของเราโดยเฉพาะ เพราะ client ถูก generate ขึ้นมา editor จึงรู้จักทุก model และ field และ TypeScript ไม่ยอม `prisma.user.findMany({ where: { emial: ... } })` ตั้งแต่ก่อนรัน",
      )},
      { code: `schema.prisma ──► prisma migrate dev ──► migration.sql ──► your database
       │
       └──────► prisma generate ──► generated client ──► import in your code`, lang: "text" },
      { h: L("Installing (Prisma 7)", "การติดตั้ง (Prisma 7)") },
      { p: L(
        "This track uses **Prisma 7**, the current stable version. Prisma 7 talks to the database through a **driver adapter**, a small package for your database's normal Node driver. For PostgreSQL that is `@prisma/adapter-pg`. Install the CLI as a dev dependency and the client plus adapter as normal dependencies:",
        "track นี้ใช้ **Prisma 7** ซึ่งเป็นเวอร์ชัน stable ปัจจุบัน Prisma 7 คุยกับ database ผ่าน **driver adapter** คือ package เล็กๆ ที่ห่อ driver ปกติของ Node สำหรับ database นั้น สำหรับ PostgreSQL คือ `@prisma/adapter-pg` ติดตั้ง CLI เป็น dev dependency และติดตั้ง client กับ adapter เป็น dependency ปกติ:",
      )},
      { code: `npm install -D prisma tsx dotenv
npm install @prisma/client @prisma/adapter-pg
npx prisma init          # creates prisma/schema.prisma, prisma.config.ts and .env`, lang: "bash" },
      { h: L("The three files init creates", "สามไฟล์ที่ init สร้างให้") },
      { p: L(
        "`.env` holds the database URL, which contains a password, so it is in `.gitignore`. `prisma.config.ts` tells the Prisma CLI where the schema and migrations are and which database to connect to. Prisma 7 does **not** load `.env` by itself, which is why the file starts with `import \"dotenv/config\"`.",
        "`.env` เก็บ URL ของ database ซึ่งมีรหัสผ่าน จึงอยู่ใน `.gitignore` ส่วน `prisma.config.ts` บอก CLI ของ Prisma ว่า schema และ migration อยู่ที่ไหน และต่อ database ตัวไหน Prisma 7 **ไม่** โหลด `.env` เอง ไฟล์นี้จึงเริ่มด้วย `import \"dotenv/config\"`",
      )},
      { code: `# .env
DATABASE_URL="postgresql://postgres:pw@localhost:5432/blog"
#             user     password host      port database`, lang: "bash" },
      { code: `// prisma.config.ts
import "dotenv/config";
import { defineConfig, env } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: { path: "prisma/migrations" },
  datasource: { url: env("DATABASE_URL") },
});`, lang: "ts" },
      { code: `// prisma/schema.prisma
generator client {
  provider = "prisma-client"            // the Prisma 7 generator
  output   = "../src/generated/prisma"  // where the generated code goes
}

datasource db {
  provider = "postgresql"               // the URL lives in prisma.config.ts
}`, lang: "prisma" },
      { h: L("Your first query", "query แรก") },
      { p: L(
        "After adding a model (next lesson) and running `npx prisma migrate dev` and `npx prisma generate`, you create a client with the adapter and query. Every query returns a **Promise**, so you `await` it.",
        "หลังเพิ่ม model (บทถัดไป) แล้วรัน `npx prisma migrate dev` และ `npx prisma generate` ก็สร้าง client พร้อม adapter แล้ว query ได้ ทุก query คืน **Promise** จึงต้อง `await`",
      )},
      { code: `// src/db.ts
import "dotenv/config";
import { PrismaClient } from "./generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL! });
export const prisma = new PrismaClient({ adapter });

// src/main.ts
const users = await prisma.user.findMany();
console.log(users);
// [ { id: 1, email: 'ada@x.dev', name: 'Ada', role: 'USER', createdAt: 2025-…, updatedAt: 2025-… } ]`, lang: "ts" },
      { warn: L(
        "Most tutorials online are for Prisma 5 or 6, which look different: `provider = \"prisma-client-js\"`, `url = env(\"DATABASE_URL\")` inside the `datasource` block, `import { PrismaClient } from \"@prisma/client\"`, and `new PrismaClient()` with no adapter. If you see those, the query API in the rest of this track is still the same. Only the setup differs.",
        "tutorial ส่วนใหญ่บนอินเทอร์เน็ตเป็น Prisma 5 หรือ 6 ซึ่งหน้าตาต่างไป: `provider = \"prisma-client-js\"`, `url = env(\"DATABASE_URL\")` อยู่ใน block `datasource`, `import { PrismaClient } from \"@prisma/client\"` และ `new PrismaClient()` แบบไม่มี adapter ถ้าเจอแบบนั้น API การ query ในส่วนที่เหลือของ track นี้ยังเหมือนเดิม ต่างกันแค่การตั้งค่า",
      )},
      { tip: L(
        "Need a database to practise on? `docker run -e POSTGRES_PASSWORD=pw -p 5432:5432 postgres` starts PostgreSQL locally. For a no-install option, use SQLite with `@prisma/adapter-better-sqlite3` and `DATABASE_URL=\"file:./dev.db\"`. `npx prisma studio` opens a web page where you can browse and edit your data.",
        "ต้องการ database ไว้ฝึก? `docker run -e POSTGRES_PASSWORD=pw -p 5432:5432 postgres` รัน PostgreSQL บนเครื่อง ถ้าไม่อยากติดตั้งอะไร ใช้ SQLite กับ `@prisma/adapter-better-sqlite3` และ `DATABASE_URL=\"file:./dev.db\"` ส่วน `npx prisma studio` เปิดหน้าเว็บให้ดูและแก้ข้อมูลได้",
      )},
      { summary: [
        L("An ORM turns function calls into SQL and returns typed objects.", "ORM แปลงการเรียก function เป็น SQL และคืน object ที่มี type"),
        L("`schema.prisma` drives both migrations and the generated client.", "`schema.prisma` เป็นตัวกำหนดทั้ง migration และ client ที่ถูก generate"),
        L("Prisma 7: `prisma-client` generator with an `output`, URL in `prisma.config.ts`, a driver adapter in `new PrismaClient({ adapter })`.", "Prisma 7: generator `prisma-client` ที่มี `output`, URL อยู่ใน `prisma.config.ts` และ driver adapter ใน `new PrismaClient({ adapter })`"),
        L("Every query returns a Promise: `await` it.", "ทุก query คืน Promise ต้อง `await`"),
      ]},
    ],
  },
  {
    section: BASICS,
    title: L("The schema: models, types and attributes", "Schema: model, type และ attribute"),
    blocks: [
      { p: L(
        "The schema is where you describe your data. Each `model` becomes a **table**, and each line inside it becomes a **column**. Read every line as three parts: **name, type, then attributes** (extra rules that start with `@`). Let's read a complete `User` model line by line, then see the SQL Prisma creates from it.",
        "schema คือที่ที่เราอธิบายข้อมูล แต่ละ `model` กลายเป็น **ตาราง** และแต่ละบรรทัดในนั้นกลายเป็น **คอลัมน์** ให้อ่านทุกบรรทัดเป็นสามส่วน: **ชื่อ, type แล้วตามด้วย attribute** (กฎเพิ่มเติมที่ขึ้นต้นด้วย `@`) ลองอ่าน model `User` ทั้งตัวทีละบรรทัด แล้วดู SQL ที่ Prisma สร้างจากมัน",
      )},
      { code: `model User {
  id        Int      @id @default(autoincrement())
  email     String   @unique
  name      String?                     // ? = nullable
  role      Role     @default(USER)
  posts     Post[]                      // relation, not a column
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt         // set automatically on every update
}

enum Role {
  USER
  ADMIN
}`, lang: "prisma" },
      { list: [
        L("`id Int @id @default(autoincrement())`: an integer column that is the **primary key** (`@id`); the database numbers new rows 1, 2, 3 by itself.", "`id Int @id @default(autoincrement())`: คอลัมน์จำนวนเต็มที่เป็น **primary key** (`@id`) database ให้เลขแถวใหม่ 1, 2, 3 เอง"),
        L("`email String @unique`: text that no two users may share. Prisma creates a unique index.", "`email String @unique`: ข้อความที่ห้ามซ้ำกันระหว่าง user Prisma สร้าง unique index ให้"),
        L("`name String?`: the `?` makes the column **nullable** (it may be empty). In TypeScript its type becomes `string | null`.", "`name String?`: `?` ทำให้คอลัมน์ **เป็น null ได้** (ว่างได้) ใน TypeScript type จะเป็น `string | null`"),
        L("`role Role @default(USER)`: the type is an **enum**, a fixed list of allowed values; if you don't give one, it's `USER`.", "`role Role @default(USER)`: type เป็น **enum** คือรายการค่าที่อนุญาตแบบตายตัว ถ้าไม่ระบุจะเป็น `USER`"),
        L("`posts Post[]`: the type is another model, so this is a **relation field**. It is not a column; it lets you load a user's posts. The next lesson covers it.", "`posts Post[]`: type เป็น model อื่น จึงเป็น **relation field** ไม่ใช่คอลัมน์ ใช้โหลด post ของ user บทถัดไปจะอธิบาย"),
        L("`createdAt DateTime @default(now())`: the current time when the row is created. `updatedAt DateTime @updatedAt`: Prisma sets it on every update.", "`createdAt DateTime @default(now())`: เวลาปัจจุบันตอนสร้างแถว `updatedAt DateTime @updatedAt`: Prisma ใส่ค่าให้ทุกครั้งที่ update"),
      ]},
      { p: L(
        "Here is the PostgreSQL that `prisma migrate dev` generates from that model. Seeing it once helps you trust what Prisma does. Note that table and column names keep the model's capital letters, so in raw SQL you must quote them: `\"User\"`.",
        "นี่คือ SQL ของ PostgreSQL ที่ `prisma migrate dev` สร้างจาก model นั้น การได้เห็นสักครั้งช่วยให้มั่นใจว่า Prisma ทำอะไร สังเกตว่าชื่อตารางและคอลัมน์ยังเป็นตัวพิมพ์ใหญ่ตาม model ถ้าเขียน SQL เองต้องใส่เครื่องหมายคำพูด: `\"User\"`",
      )},
      { code: `CREATE TYPE "Role" AS ENUM ('USER', 'ADMIN');

CREATE TABLE "User" (
    "id" SERIAL NOT NULL,
    "email" TEXT NOT NULL,
    "name" TEXT,                                          -- no NOT NULL: nullable
    "role" "Role" NOT NULL DEFAULT 'USER',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,                    -- Prisma fills it, not the DB
    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");`, lang: "sql" },
      { h: L("Scalar types", "Scalar type") },
      { p: L(
        "A **scalar** field holds a single value (not a relation). These are the types you will use, with their PostgreSQL column type and TypeScript type:",
        "field แบบ **scalar** เก็บค่าเดียว (ไม่ใช่ relation) นี่คือ type ที่จะได้ใช้ พร้อมชนิดคอลัมน์ใน PostgreSQL และ type ใน TypeScript:",
      )},
      { code: `Prisma     PostgreSQL         TypeScript      use for
---------  -----------------  --------------  ------------------------------
String     text               string          names, emails, any text
Int        integer            number          counts, small ids
BigInt     bigint             bigint          very large numbers
Float      double precision   number          measurements (not money!)
Decimal    decimal(65,30)     Prisma.Decimal  money, exact decimals
Boolean    boolean            boolean         flags like published
DateTime   timestamp(3)       Date            moments in time
Json       jsonb              JsonValue       flexible, unstructured data
Bytes      bytea              Uint8Array      small files, hashes`, lang: "text" },
      { tip: L(
        "Add a **native type** attribute when you need a specific column type: `price Decimal @db.Decimal(10, 2)` for money with 2 decimal places, or `title String @db.VarChar(200)` for a length limit.",
        "เพิ่ม attribute **native type** เมื่อต้องการชนิดคอลัมน์แบบเจาะจง: `price Decimal @db.Decimal(10, 2)` สำหรับเงินที่มีทศนิยม 2 ตำแหน่ง หรือ `title String @db.VarChar(200)` เพื่อจำกัดความยาว",
      )},
      { h: L("Field attributes (@) and model attributes (@@)", "attribute ของ field (@) และของ model (@@)") },
      { p: L(
        "Attributes with **one** `@` apply to a single field. Attributes with **two** `@@` apply to the whole model, for rules that involve several columns or the table itself. They go at the bottom of the model.",
        "attribute ที่มี `@` **ตัวเดียว** ใช้กับ field เดียว ส่วนที่มี `@@` **สองตัว** ใช้กับทั้ง model สำหรับกฎที่เกี่ยวกับหลายคอลัมน์หรือตัวตาราง และเขียนไว้ท้าย model",
      )},
      { list: [
        L("`@id` primary key · `@unique` no duplicates · `@default(...)` value when none is given · `@updatedAt` timestamp maintained by Prisma · `@map(\"first_name\")` use a different column name.", "`@id` primary key · `@unique` ห้ามซ้ำ · `@default(...)` ค่าเมื่อไม่ได้ระบุ · `@updatedAt` เวลาที่ Prisma อัปเดตให้ · `@map(\"first_name\")` ใช้ชื่อคอลัมน์อื่น"),
        L("`@@unique([a, b])` the pair must be unique · `@@index([a])` add an index · `@@id([a, b])` a primary key made of two columns · `@@map(\"users\")` use a different table name.", "`@@unique([a, b])` คู่นี้ห้ามซ้ำ · `@@index([a])` เพิ่ม index · `@@id([a, b])` primary key ที่ประกอบด้วยสองคอลัมน์ · `@@map(\"users\")` ใช้ชื่อตารางอื่น"),
        L("Defaults: `autoincrement()`, `now()`, `uuid()`, `cuid()`, or a constant like `@default(0)` or `@default(false)`.", "ค่าเริ่มต้น: `autoincrement()`, `now()`, `uuid()`, `cuid()` หรือค่าคงที่ เช่น `@default(0)` หรือ `@default(false)`"),
      ]},
      { code: `model Enrollment {
  studentId Int
  courseId  Int
  grade     String?
  @@unique([studentId, courseId])   // one enrollment per student per course
  @@index([courseId])               // fast "who is in this course?"
  @@map("enrollments")              // table name in the database
}

model Article {
  id    String @id @default(uuid())  // e.g. "3f2b9c1e-…" instead of 1, 2, 3
  title String @db.VarChar(200)
  slug  String @unique @map("url_slug")
}`, lang: "prisma" },
      { tip: L(
        "`@map` and `@@map` let you keep the usual TypeScript names (`createdAt`, `User`) while the database uses the usual SQL names (`created_at`, `users`). Many teams do this from the start so raw SQL doesn't need quotes.",
        "`@map` และ `@@map` ทำให้ใช้ชื่อแบบ TypeScript (`createdAt`, `User`) ในโค้ด ส่วน database ใช้ชื่อแบบ SQL (`created_at`, `users`) หลายทีมทำแบบนี้ตั้งแต่แรก เวลาเขียน SQL เองจะได้ไม่ต้องใส่เครื่องหมายคำพูด",
      )},
      { warn: L(
        "String IDs from `uuid()` or `cuid()` are safer to show in URLs than sequential numbers, because nobody can guess `/orders/1001` from `/orders/1000`. But they are bigger and slower to index. Pick one style per project and stay consistent.",
        "ID แบบ string จาก `uuid()` หรือ `cuid()` ปลอดภัยกว่าเมื่อแสดงใน URL เทียบกับเลขที่เรียงต่อกัน เพราะไม่มีใครเดา `/orders/1001` จาก `/orders/1000` ได้ แต่มันใหญ่กว่าและทำ index ได้ช้ากว่า เลือกแบบเดียวต่อโปรเจกต์แล้วใช้ให้สม่ำเสมอ",
      )},
      { summary: [
        L("A model is a table; a field line is name, type, attributes.", "model คือตาราง และบรรทัด field คือ ชื่อ, type, attribute"),
        L("`?` means nullable (`string | null` in TypeScript); `[]` means a list.", "`?` แปลว่า null ได้ (`string | null` ใน TypeScript) และ `[]` แปลว่า list"),
        L("Use `Decimal` for money, `DateTime` for time, an `enum` for a fixed set of values.", "ใช้ `Decimal` กับเงิน `DateTime` กับเวลา และ `enum` กับชุดค่าที่ตายตัว"),
        L("`@` = one field, `@@` = whole model; `@map`/`@@map` rename columns and tables in the database.", "`@` = field เดียว, `@@` = ทั้ง model และ `@map`/`@@map` เปลี่ยนชื่อคอลัมน์และตารางใน database"),
      ]},
    ],
  },
  {
    section: BASICS,
    title: L("Relations: 1-1, 1-n and m-n", "Relation: 1-1, 1-n และ m-n"),
    blocks: [
      { p: L(
        "Relations are where people get confused in Prisma, because a relation appears on **both** models but only one side is stored in the database. The key question is always: **which table holds the foreign key column?** A **foreign key** is a column that stores the id of a row in another table. Once you see where it is, the syntax makes sense.",
        "relation คือจุดที่คนสับสนที่สุดใน Prisma เพราะ relation ปรากฏใน **ทั้งสอง** model แต่มีแค่ฝั่งเดียวที่ถูกเก็บใน database คำถามสำคัญเสมอคือ: **ตารางไหนเก็บคอลัมน์ foreign key?** **foreign key** คือคอลัมน์ที่เก็บ id ของแถวในอีกตาราง เมื่อเห็นแล้วว่ามันอยู่ที่ไหน syntax ก็จะเข้าใจได้ทันที",
      )},
      { h: L("One-to-many (1-n)", "One-to-many (1-n)") },
      { p: L(
        "A user writes many posts; each post has exactly one author. In the database, the `Post` table has an `authorId` column. Look at the tables first, then the schema:",
        "user หนึ่งคนเขียนได้หลาย post และแต่ละ post มีผู้เขียนคนเดียว ใน database ตาราง `Post` มีคอลัมน์ `authorId` ดูตารางก่อน แล้วค่อยดู schema:",
      )},
      { code: `User                 Post
 id | name           id | title        | authorId
----+------         ----+--------------+----------
  1 | Ada              1 | Hello        |        1    ← Ada's
  2 | Ben              2 | Prisma tips  |        1    ← Ada's
                       3 | My trip      |        2    ← Ben's`, lang: "text" },
      { code: `model Post {
  id       Int    @id @default(autoincrement())
  title    String
  author   User   @relation(fields: [authorId], references: [id], onDelete: Cascade)
  authorId Int                              // the real foreign key column
  @@index([authorId])                       // Postgres doesn't index FKs for you
}

model User {
  id    Int    @id @default(autoincrement())
  name  String
  posts Post[]                              // virtual: the other side of Post.author
}`, lang: "prisma" },
      { p: L(
        "Read `@relation(fields: [authorId], references: [id])` as: 'this relation is stored in **my** `authorId` column, which points at `User.id`'. On `Post` there are two fields: `authorId` is the real column, and `author` is a relation field that lets you load the `User` object. On `User`, `posts Post[]` is purely **virtual**: there is no `posts` column anywhere. Prisma finds a user's posts by looking for `Post` rows with that `authorId`.",
        "อ่าน `@relation(fields: [authorId], references: [id])` ว่า: 'relation นี้เก็บอยู่ในคอลัมน์ `authorId` **ของฉัน** ซึ่งชี้ไปที่ `User.id`' ใน `Post` มีสอง field: `authorId` คือคอลัมน์จริง และ `author` คือ relation field ที่ใช้โหลด object `User` ส่วนใน `User` นั้น `posts Post[]` เป็น field **เสมือน** ล้วนๆ ไม่มีคอลัมน์ `posts` ที่ไหนเลย Prisma หา post ของ user โดยค้นแถวใน `Post` ที่มี `authorId` นั้น",
      )},
      { tip: L(
        "The side with `fields:` and `references:` **owns the foreign key**. Prisma requires both sides to exist; if you write only one, `npx prisma format` adds the missing side for you.",
        "ฝั่งที่มี `fields:` และ `references:` คือฝั่งที่ **เก็บ foreign key** Prisma บังคับให้มีทั้งสองฝั่ง ถ้าเขียนแค่ฝั่งเดียว `npx prisma format` จะเติมฝั่งที่ขาดให้",
      )},
      { h: L("Referential actions: what happens on delete", "Referential action: เมื่อลบจะเกิดอะไร") },
      { p: L(
        "If you delete Ada, what happens to her two posts? `onDelete` decides. `Cascade` deletes them too. `SetNull` keeps them with `authorId` set to NULL (the field must be optional: `authorId Int?`). `Restrict` refuses the delete while posts exist. If you write nothing, a required relation behaves like `Restrict`, so the delete fails with an error.",
        "ถ้าลบ Ada แล้ว post สองตัวของเธอจะเป็นอย่างไร? `onDelete` เป็นตัวตัดสิน `Cascade` ลบตามไปด้วย `SetNull` เก็บไว้แต่ตั้ง `authorId` เป็น NULL (field ต้องเป็น optional: `authorId Int?`) `Restrict` ไม่ยอมให้ลบขณะที่ยังมี post ถ้าไม่เขียนอะไรเลย relation ที่บังคับจะทำตัวเหมือน `Restrict` การลบจึงล้มเหลวด้วย error",
      )},
      { h: L("One-to-one (1-1)", "One-to-one (1-1)") },
      { p: L(
        "A user has at most one profile. A one-to-one relation is written exactly like one-to-many, plus `@unique` on the foreign key. Uniqueness means at most one profile can point at each user. The other side is a single optional field, `profile Profile?`, because a user may not have created a profile yet.",
        "user หนึ่งคนมี profile ได้ไม่เกินหนึ่งอัน one-to-one เขียนเหมือน one-to-many ทุกอย่าง แค่เพิ่ม `@unique` บน foreign key ความไม่ซ้ำทำให้แต่ละ user มี profile ชี้มาได้ไม่เกินหนึ่งตัว อีกฝั่งเป็น field เดี่ยวที่เป็น optional คือ `profile Profile?` เพราะ user อาจยังไม่ได้สร้าง profile",
      )},
      { code: `model Profile {
  id     Int    @id @default(autoincrement())
  bio    String
  user   User   @relation(fields: [userId], references: [id])
  userId Int    @unique                     // @unique turns 1-n into 1-1
}

model User {
  id      Int      @id @default(autoincrement())
  profile Profile?                          // optional: a user may have no profile
}`, lang: "prisma" },
      { h: L("Many-to-many (m-n)", "Many-to-many (m-n)") },
      { p: L(
        "A post has many tags, and a tag belongs to many posts. A foreign key column can hold only one id, so SQL needs a third **join table** with one row per (post, tag) pair. Prisma offers two ways to write it.",
        "post หนึ่งมีหลาย tag และ tag หนึ่งอยู่ในหลาย post คอลัมน์ foreign key เก็บ id ได้แค่ตัวเดียว SQL จึงต้องมี **ตารางเชื่อม (join table)** ตัวที่สาม ที่มีหนึ่งแถวต่อคู่ (post, tag) Prisma ให้เขียนได้สองแบบ",
      )},
      { p: L(
        "**Implicit:** write a list field on both sides and nothing else. Prisma creates and manages a hidden join table named `_PostToTag` with two columns, `A` (the post id) and `B` (the tag id). You never touch it directly.",
        "**Implicit:** เขียน field แบบ list ทั้งสองฝั่ง ไม่ต้องมีอะไรอื่น Prisma จะสร้างและดูแลตารางเชื่อมที่ซ่อนอยู่ชื่อ `_PostToTag` ซึ่งมีสองคอลัมน์ `A` (id ของ post) และ `B` (id ของ tag) เราไม่ต้องแตะมันโดยตรงเลย",
      )},
      { code: `model Post { id Int @id @default(autoincrement())  title String  tags Tag[] }
model Tag  { id Int @id @default(autoincrement())  name String @unique  posts Post[] }

// the hidden table Prisma creates:
// _PostToTag
//  A (post id) | B (tag id)
// -------------+------------
//            1 |          1      post 1 has tag 1
//            1 |          2      post 1 has tag 2
//            3 |          1      post 3 has tag 1`, lang: "prisma" },
      { p: L(
        "**Explicit:** when the link itself needs data, like 'when was this tag added' or 'who added it', write the join model yourself. It has two foreign keys and a composite primary key `@@id([postId, tagId])`, so the same pair can't appear twice. The trade-off: queries go through the join model, so they are one level deeper.",
        "**Explicit:** เมื่อการเชื่อมต้องมีข้อมูลของตัวเอง เช่น 'เพิ่ม tag นี้เมื่อไร' หรือ 'ใครเป็นคนเพิ่ม' ให้เขียน model เชื่อมเอง มันมี foreign key สองตัวและ primary key แบบผสม `@@id([postId, tagId])` คู่เดิมจึงซ้ำไม่ได้ ข้อแลกเปลี่ยนคือ query ต้องผ่าน model เชื่อม จึงลึกขึ้นหนึ่งชั้น",
      )},
      { code: `model PostTag {
  post    Post     @relation(fields: [postId], references: [id], onDelete: Cascade)
  postId  Int
  tag     Tag      @relation(fields: [tagId], references: [id], onDelete: Cascade)
  tagId   Int
  addedAt DateTime @default(now())
  @@id([postId, tagId])
}
model Post { id Int @id @default(autoincrement())  tags PostTag[] }
model Tag  { id Int @id @default(autoincrement())  posts PostTag[] }`, lang: "prisma" },
      { h: L("Self-relations and two relations between the same models", "Self-relation และสอง relation ระหว่าง model คู่เดียวกัน") },
      { p: L(
        "A model can relate to itself, such as an employee and their manager. When there is more than one relation between the same two models (or a model and itself), Prisma can't tell which fields belong together, so you give each relation a **name** as the first argument of `@relation`.",
        "model หนึ่งมี relation กับตัวเองได้ เช่น พนักงานกับหัวหน้า เมื่อมี relation มากกว่าหนึ่งตัวระหว่าง model คู่เดียวกัน (หรือ model กับตัวเอง) Prisma จะไม่รู้ว่า field ไหนเป็นคู่กัน จึงต้องตั้ง **ชื่อ** ให้แต่ละ relation เป็น argument แรกของ `@relation`",
      )},
      { code: `model Employee {
  id        Int        @id @default(autoincrement())
  name      String
  manager   Employee?  @relation("Manages", fields: [managerId], references: [id])
  managerId Int?
  reports   Employee[] @relation("Manages")      // people this employee manages
}

model Message {
  id         Int  @id @default(autoincrement())
  sender     User @relation("Sent", fields: [senderId], references: [id])
  senderId   Int
  receiver   User @relation("Received", fields: [receiverId], references: [id])
  receiverId Int
}
model User {
  id       Int       @id @default(autoincrement())
  sent     Message[] @relation("Sent")
  received Message[] @relation("Received")
}`, lang: "prisma" },
      { summary: [
        L("Find the foreign key first: the side with `fields`/`references` holds it; the list side is virtual.", "หา foreign key ก่อน: ฝั่งที่มี `fields`/`references` เก็บมัน ส่วนฝั่งที่เป็น list เป็นแค่ field เสมือน"),
        L("One-to-one = one-to-many + `@unique` on the foreign key.", "one-to-one = one-to-many + `@unique` บน foreign key"),
        L("Implicit m-n: list fields on both sides (hidden `_AToB` table). Explicit m-n: your own join model when the link has data.", "m-n แบบ implicit: field แบบ list ทั้งสองฝั่ง (ตารางซ่อน `_AToB`) แบบ explicit: model เชื่อมของเราเองเมื่อการเชื่อมมีข้อมูล"),
        L("`onDelete`: Cascade, SetNull, Restrict (default for required relations).", "`onDelete`: Cascade, SetNull, Restrict (ค่าเริ่มต้นของ relation ที่บังคับ)"),
        L("Name relations when there are several between the same models.", "ตั้งชื่อ relation เมื่อมีหลายตัวระหว่าง model คู่เดียวกัน"),
      ]},
    ],
  },
  {
    section: BASICS,
    title: L("Migrations: dev, deploy and db push", "Migration: dev, deploy และ db push"),
    blocks: [
      { p: L(
        "Your schema will change many times: a new column, a new table, a renamed field. The database must change in the same way on your laptop, your teammate's laptop, the test server and production. A **migration** is a SQL file that makes one such change. Migrations are kept in git and applied in order, so every database ends up identical. This lesson walks through the whole workflow.",
        "schema ของเราจะเปลี่ยนหลายครั้ง: คอลัมน์ใหม่ ตารางใหม่ เปลี่ยนชื่อ field database ต้องเปลี่ยนแบบเดียวกันทั้งบนเครื่องเรา เครื่องเพื่อนร่วมทีม server ทดสอบ และ production **migration** คือไฟล์ SQL ที่ทำการเปลี่ยนแปลงหนึ่งครั้ง migration ถูกเก็บใน git และ apply ตามลำดับ ทุก database จึงเหมือนกันทุกประการ บทนี้พาไล่ขั้นตอนทั้งหมด",
      )},
      { h: L("Step by step: adding a column", "ทีละขั้น: เพิ่มคอลัมน์") },
      { p: L(
        "Say you want users to have a `bio`. First edit the schema: add `bio String?` to `User`. Then run `migrate dev` with a short descriptive name:",
        "สมมติว่าอยากให้ user มี `bio` ขั้นแรกแก้ schema: เพิ่ม `bio String?` ใน `User` แล้วรัน `migrate dev` พร้อมชื่อสั้นๆ ที่บอกว่าทำอะไร:",
      )},
      { code: `$ npx prisma migrate dev --name add_user_bio

Applying migration \`20250301093000_add_user_bio\`

The following migration(s) have been created and applied from new schema changes:

prisma/migrations/
  └─ 20250301093000_add_user_bio/
    └─ migration.sql

Your database is now in sync with your schema.`, lang: "bash" },
      { code: `-- prisma/migrations/20250301093000_add_user_bio/migration.sql
-- AlterTable
ALTER TABLE "User" ADD COLUMN "bio" TEXT;`, lang: "sql" },
      { p: L(
        "Here is what `migrate dev` just did: (1) compared your schema with the current database; (2) wrote the difference as a new SQL file in a timestamped folder; (3) ran that SQL on your development database; (4) recorded it in a table called `_prisma_migrations`, so it never runs twice. Then run `npx prisma generate` so the client knows about `bio`. **Commit the migration folder** together with the schema change.",
        "นี่คือสิ่งที่ `migrate dev` เพิ่งทำ: (1) เทียบ schema กับ database ปัจจุบัน (2) เขียนส่วนที่ต่างเป็นไฟล์ SQL ใหม่ในโฟลเดอร์ที่มี timestamp (3) รัน SQL นั้นบน database สำหรับพัฒนา (4) บันทึกไว้ในตารางชื่อ `_prisma_migrations` จะได้ไม่รันซ้ำ จากนั้นรัน `npx prisma generate` เพื่อให้ client รู้จัก `bio` และ **commit โฟลเดอร์ migration** พร้อมกับการแก้ schema",
      )},
      { warn: L(
        "In Prisma 7, `migrate dev` no longer runs `prisma generate` for you. If TypeScript says a new field doesn't exist, you forgot to generate. Many teams add `\"postinstall\": \"prisma generate\"` to package.json so it runs after every `npm install`.",
        "ใน Prisma 7 `migrate dev` ไม่รัน `prisma generate` ให้แล้ว ถ้า TypeScript บอกว่า field ใหม่ไม่มีอยู่ แปลว่าลืม generate หลายทีมเพิ่ม `\"postinstall\": \"prisma generate\"` ใน package.json ให้รันหลัง `npm install` ทุกครั้ง",
      )},
      { h: L("migrate deploy: production and CI", "migrate deploy: production และ CI") },
      { p: L(
        "On production you must **never** run `migrate dev`. It can detect 'drift' and offer to reset (wipe) the database. Instead run `migrate deploy`. It doesn't compare or create anything; it only applies the committed migration files that aren't yet listed in `_prisma_migrations`, in order. It's safe to run on every deploy.",
        "บน production **ห้าม** รัน `migrate dev` เพราะมันอาจตรวจพบ 'drift' แล้วเสนอให้ reset (ล้าง) database ให้รัน `migrate deploy` แทน มันไม่เทียบและไม่สร้างอะไร แค่ apply ไฟล์ migration ที่ commit ไว้และยังไม่อยู่ใน `_prisma_migrations` ตามลำดับ จึงรันได้อย่างปลอดภัยทุกครั้งที่ deploy",
      )},
      { code: `# development (your laptop)
npx prisma migrate dev --name add_user_bio   # create + apply a new migration
npx prisma generate                          # update the client

# production / CI (e.g. in the deploy script)
npx prisma migrate deploy                    # apply pending migrations only
npx prisma migrate status                    # which migrations are applied / pending`, lang: "bash" },
      { h: L("db push and migrate reset", "db push และ migrate reset") },
      { list: [
        L("`prisma db push` makes the database match the schema **without** creating migration files. Great for quick prototypes and experiments; not for a project with shared or production databases, because there is no history to replay.", "`prisma db push` ทำให้ database ตรงกับ schema **โดยไม่** สร้างไฟล์ migration เหมาะกับ prototype และการทดลองเร็วๆ ไม่เหมาะกับโปรเจกต์ที่มี database ใช้ร่วมกันหรือมี production เพราะไม่มีประวัติให้รันซ้ำ"),
        L("`prisma migrate reset` drops the development database, recreates it and re-applies every migration. Use it when your local data is a mess. Never point it at production.", "`prisma migrate reset` ลบ database สำหรับพัฒนา สร้างใหม่ แล้ว apply ทุก migration ใหม่ ใช้เมื่อข้อมูลบนเครื่องยุ่งเหยิง ห้ามชี้ไปที่ production เด็ดขาด"),
        L("`prisma db pull` does the reverse: it reads an existing database and writes the models into `schema.prisma` (called **introspection**). Use it to adopt Prisma on a database that already exists.", "`prisma db pull` ทำกลับกัน: อ่าน database ที่มีอยู่แล้วเขียน model ลง `schema.prisma` (เรียกว่า **introspection**) ใช้เมื่อเริ่มใช้ Prisma กับ database ที่มีอยู่แล้ว"),
      ]},
      { h: L("Dangerous changes: renames and required columns", "การเปลี่ยนที่อันตราย: เปลี่ยนชื่อและคอลัมน์ที่บังคับ") },
      { p: L(
        "Prisma only sees the schema before and after. If you rename `name` to `fullName`, it sees 'a column disappeared and a new one appeared', so the generated SQL **drops** `name` (with all its data) and adds an empty `fullName`. Similarly, adding a required column (`phone String`) to a table that has rows fails, because existing rows have no value.",
        "Prisma เห็นแค่ schema ก่อนและหลัง ถ้าเปลี่ยนชื่อ `name` เป็น `fullName` มันจะเห็นว่า 'คอลัมน์หนึ่งหายไป และมีคอลัมน์ใหม่โผล่มา' SQL ที่สร้างจึง **ลบ** `name` (พร้อมข้อมูลทั้งหมด) แล้วเพิ่ม `fullName` ที่ว่างเปล่า ทำนองเดียวกัน การเพิ่มคอลัมน์ที่บังคับ (`phone String`) ในตารางที่มีแถวแล้วจะล้มเหลว เพราะแถวเดิมไม่มีค่าให้",
      )},
      { p: L(
        "The fix is to review and edit the SQL before applying it. `--create-only` writes the migration file but doesn't run it. Open it, replace the DROP/ADD with a rename, then apply.",
        "วิธีแก้คือตรวจและแก้ SQL ก่อน apply `--create-only` เขียนไฟล์ migration แต่ยังไม่รัน เปิดไฟล์ แทน DROP/ADD ด้วยการเปลี่ยนชื่อ แล้วค่อย apply",
      )},
      { code: `npx prisma migrate dev --name rename_name --create-only
# edit prisma/migrations/…_rename_name/migration.sql:
#   - ALTER TABLE "User" DROP COLUMN "name",
#   -   ADD COLUMN "fullName" TEXT;
#   + ALTER TABLE "User" RENAME COLUMN "name" TO "fullName";
npx prisma migrate dev        # applies the edited migration`, lang: "bash" },
      { tip: L(
        "For a new required column, either give it a `@default(...)`, or do it in two steps: add it as optional, fill existing rows with a script, then make it required in a second migration.",
        "สำหรับคอลัมน์ใหม่ที่บังคับ ให้ใส่ `@default(...)` หรือทำเป็นสองขั้น: เพิ่มเป็น optional ก่อน เติมค่าให้แถวเดิมด้วย script แล้วค่อยเปลี่ยนเป็นบังคับใน migration ที่สอง",
      )},
      { warn: L(
        "Never edit a migration that has already been applied to a shared database. Prisma stores a checksum of each file, and other environments will report it as modified. Make a new migration instead.",
        "ห้ามแก้ migration ที่ apply ไปแล้วบน database ที่ใช้ร่วมกัน Prisma เก็บ checksum ของแต่ละไฟล์ไว้ environment อื่นจะรายงานว่าไฟล์ถูกแก้ ให้สร้าง migration ใหม่แทน",
      )},
      { summary: [
        L("A migration is a committed SQL file; `_prisma_migrations` records which ones ran.", "migration คือไฟล์ SQL ที่ commit ไว้ และ `_prisma_migrations` บันทึกว่าตัวไหนรันแล้ว"),
        L("Dev: `migrate dev --name x`, then `generate`. Prod/CI: `migrate deploy`.", "ตอนพัฒนา: `migrate dev --name x` แล้ว `generate` บน prod/CI: `migrate deploy`"),
        L("`db push` = prototype without history; `migrate reset` = wipe dev DB; `db pull` = introspect an existing DB.", "`db push` = prototype ที่ไม่มีประวัติ, `migrate reset` = ล้าง DB สำหรับพัฒนา, `db pull` = อ่าน DB ที่มีอยู่"),
        L("Renames look like drop + add; use `--create-only` and edit the SQL.", "การเปลี่ยนชื่อดูเหมือนลบ + เพิ่ม ให้ใช้ `--create-only` แล้วแก้ SQL"),
      ]},
    ],
  },
  {
    section: QUERIES,
    title: L("CRUD with the client", "CRUD ด้วย client"),
    blocks: [
      { p: L(
        "**CRUD** stands for create, read, update, delete: the four basic things you do with data. The generated client has one property per model (`prisma.user`, `prisma.post`), and each has methods for these operations. Every method takes **one object** with keys like `where` (which rows), `data` (what to write) and `select` (what to return). This lesson shows each method together with what it returns, using the User model from earlier.",
        "**CRUD** ย่อมาจาก create, read, update, delete: สี่อย่างพื้นฐานที่ทำกับข้อมูล client ที่ generate มามี property ต่อ model หนึ่งตัว (`prisma.user`, `prisma.post`) และแต่ละตัวมี method สำหรับงานเหล่านี้ ทุก method รับ **object เดียว** ที่มี key อย่าง `where` (แถวไหน), `data` (จะเขียนอะไร) และ `select` (จะคืนอะไร) บทนี้แสดงแต่ละ method พร้อมสิ่งที่มันคืน โดยใช้ model User จากก่อนหน้า",
      )},
      { h: L("Create", "การสร้าง") },
      { p: L(
        "`create` inserts one row and returns the **whole new row**, including the generated `id` and defaults. `createMany` inserts many rows in one SQL statement but returns only a count. If you need the rows back, `createManyAndReturn` (PostgreSQL, CockroachDB, SQLite) returns them.",
        "`create` insert แถวเดียวและคืน **แถวใหม่ทั้งแถว** รวมถึง `id` ที่ถูกสร้างและค่า default ส่วน `createMany` insert หลายแถวในคำสั่ง SQL เดียวแต่คืนแค่จำนวน ถ้าต้องการแถวกลับมา `createManyAndReturn` (PostgreSQL, CockroachDB, SQLite) คืนให้",
      )},
      { code: `const ada = await prisma.user.create({
  data: { email: "ada@x.dev", name: "Ada" },
});
// { id: 1, email: 'ada@x.dev', name: 'Ada', role: 'USER',
//   createdAt: 2025-03-01T09:30:00.000Z, updatedAt: 2025-03-01T09:30:00.000Z }

await prisma.user.createMany({
  data: [{ email: "ben@x.dev", name: "Ben" }, { email: "chai@x.dev" }],
  skipDuplicates: true,     // ignore rows that break a unique constraint (not on SQLite)
});
// { count: 2 }

await prisma.user.createManyAndReturn({
  data: [{ email: "dao@x.dev", name: "Dao" }],
  select: { id: true, email: true },
});
// [ { id: 4, email: 'dao@x.dev' } ]`, lang: "ts" },
      { p: L(
        "The table now looks like this. We will use it for the rest of the lesson:",
        "ตอนนี้ตารางเป็นแบบนี้ เราจะใช้มันตลอดบทนี้:",
      )},
      { code: `User
 id | email       | name | role
----+-------------+------+------
  1 | ada@x.dev   | Ada  | USER
  2 | ben@x.dev   | Ben  | USER
  3 | chai@x.dev  |      | USER     ← name is NULL
  4 | dao@x.dev   | Dao  | USER`, lang: "text" },
      { h: L("Read: findUnique, findFirst, findMany", "การอ่าน: findUnique, findFirst, findMany") },
      { p: L(
        "There are three read methods, and the difference matters. `findUnique` can only search by a field marked `@id` or `@unique` (or a `@@unique` pair), so at most one row can match. `findFirst` takes any filter and returns the first match. Both return the object or **`null`**. `findMany` returns an **array**, which may be empty.",
        "มี method อ่านสามตัว และความต่างสำคัญ `findUnique` ค้นได้เฉพาะ field ที่เป็น `@id` หรือ `@unique` (หรือคู่ `@@unique`) จึงตรงได้ไม่เกินหนึ่งแถว `findFirst` รับเงื่อนไขอะไรก็ได้แล้วคืนตัวแรกที่เจอ ทั้งสองตัวคืน object หรือ **`null`** ส่วน `findMany` คืน **array** ซึ่งอาจว่าง",
      )},
      { code: `await prisma.user.findUnique({ where: { email: "ada@x.dev" } });
// { id: 1, email: 'ada@x.dev', name: 'Ada', ... }
await prisma.user.findUnique({ where: { email: "nope@x.dev" } });
// null

await prisma.user.findFirst({ where: { name: null } });
// { id: 3, email: 'chai@x.dev', name: null, ... }

await prisma.user.findMany({ select: { id: true, name: true }, orderBy: { id: "asc" } });
// [ { id: 1, name: 'Ada' }, { id: 2, name: 'Ben' }, { id: 3, name: null }, { id: 4, name: 'Dao' } ]

await prisma.user.findUnique({ where: { name: "Ada" } });
// TypeScript error: name is not unique, so it isn't allowed in findUnique's where`, lang: "ts" },
      { warn: L(
        "Because `findUnique` can return `null`, TypeScript makes you check before using the result (`user.name` on a possibly-null value is an error). If a missing row means a bug or a 404, use `findUniqueOrThrow` / `findFirstOrThrow`, which throw instead of returning null.",
        "เพราะ `findUnique` อาจคืน `null` TypeScript จึงบังคับให้ตรวจก่อนใช้ผลลัพธ์ (`user.name` บนค่าที่อาจเป็น null คือ error) ถ้าการไม่เจอแถวหมายถึงบั๊กหรือ 404 ให้ใช้ `findUniqueOrThrow` / `findFirstOrThrow` ซึ่ง throw แทนการคืน null",
      )},
      { h: L("Update", "การแก้ไข") },
      { p: L(
        "`update` needs a **unique** `where` and returns the updated row. `updateMany` takes any filter and returns `{ count }`. For numbers, use **atomic operations** like `increment`: Prisma sends `SET views = views + 1`, so two requests at the same time can't lose a count. Reading the value, adding 1 in JavaScript and writing it back would have that race.",
        "`update` ต้องใช้ `where` ที่ **unique** และคืนแถวที่แก้แล้ว `updateMany` รับเงื่อนไขอะไรก็ได้และคืน `{ count }` สำหรับตัวเลขให้ใช้ **atomic operation** อย่าง `increment`: Prisma ส่ง `SET views = views + 1` สอง request ที่มาพร้อมกันจึงไม่ทำให้ยอดหาย ถ้าอ่านค่ามาบวก 1 ใน JavaScript แล้วเขียนกลับจะเกิดปัญหาแย่งกันแบบนั้น",
      )},
      { code: `await prisma.user.update({ where: { id: 1 }, data: { name: "Ada L." } });
// { id: 1, email: 'ada@x.dev', name: 'Ada L.', ... }   (updatedAt changed too)

await prisma.user.updateMany({ where: { name: null }, data: { name: "Unknown" } });
// { count: 1 }

await prisma.post.update({
  where: { id: 5 },
  data: { views: { increment: 1 } },        // also: decrement, multiply, divide, set
  select: { id: true, views: true },
});
// { id: 5, views: 1 }`, lang: "ts" },
      { h: L("Delete", "การลบ") },
      { code: `await prisma.user.delete({ where: { id: 4 } });        // returns the deleted row
await prisma.user.deleteMany({ where: { name: null } }); // { count: 1 }
await prisma.user.deleteMany();                          // ⚠ no where: deletes EVERY user`, lang: "ts" },
      { h: L("Upsert", "Upsert") },
      { p: L(
        "`upsert` means 'update if it exists, otherwise create'. `where` must be unique. It's useful for syncing data from elsewhere, for example a user signing in with Google for the first or the tenth time, and for seed scripts that you run many times.",
        "`upsert` แปลว่า 'ถ้ามีอยู่แล้วให้แก้ไข ถ้าไม่มีให้สร้าง' `where` ต้อง unique เหมาะกับการ sync ข้อมูลจากที่อื่น เช่น ผู้ใช้ login ด้วย Google ครั้งแรกหรือครั้งที่สิบ และ seed script ที่รันซ้ำหลายครั้ง",
      )},
      { code: `await prisma.user.upsert({
  where:  { email: "ada@x.dev" },
  update: { name: "Ada L." },                       // used if ada@x.dev exists
  create: { email: "ada@x.dev", name: "Ada" },      // used if not
});
// { id: 1, email: 'ada@x.dev', name: 'Ada L.', ... }`, lang: "ts" },
      { h: L("Errors you will meet", "error ที่จะได้เจอ") },
      { p: L(
        "When the database rejects a query, Prisma throws `Prisma.PrismaClientKnownRequestError` with a `code`. Two codes cover most cases: **P2002** means a unique constraint failed (the email is taken), and **P2025** means a required record wasn't found (for example, `update` or `delete` on an id that doesn't exist). Catch them and return a proper HTTP status instead of a 500.",
        "เมื่อ database ปฏิเสธ query Prisma จะ throw `Prisma.PrismaClientKnownRequestError` ที่มี `code` มีสอง code ที่ครอบคลุมกรณีส่วนใหญ่: **P2002** แปลว่าผิด unique constraint (อีเมลถูกใช้แล้ว) และ **P2025** แปลว่าไม่เจอ record ที่ต้องมี (เช่น `update` หรือ `delete` id ที่ไม่มีอยู่) ให้ catch แล้วคืน HTTP status ที่เหมาะสมแทน 500",
      )},
      { code: `import { Prisma } from "./generated/prisma/client";

try {
  await prisma.user.create({ data: { email: "ada@x.dev" } });
} catch (e) {
  if (e instanceof Prisma.PrismaClientKnownRequestError && e.code === "P2002") {
    return res.status(409).json({ error: "Email already registered" });
  }
  throw e;                       // anything else: let it become a 500
}
// e.message ends with: Unique constraint failed on the fields: (\`email\`)`, lang: "ts" },
      { summary: [
        L("`create` returns the new row; `createMany` returns `{ count }`; `createManyAndReturn` returns rows.", "`create` คืนแถวใหม่, `createMany` คืน `{ count }`, `createManyAndReturn` คืนแถว"),
        L("`findUnique` needs an `@id`/`@unique` field and may return `null`; `findFirst` takes any filter; `findMany` returns an array.", "`findUnique` ต้องใช้ field ที่เป็น `@id`/`@unique` และอาจคืน `null`, `findFirst` รับเงื่อนไขอะไรก็ได้, `findMany` คืน array"),
        L("`update`/`delete` need a unique where and throw P2025 if missing; the `Many` versions return a count.", "`update`/`delete` ต้องใช้ where ที่ unique และ throw P2025 ถ้าไม่เจอ ส่วนแบบ `Many` คืนจำนวน"),
        L("Use `{ increment: 1 }` for atomic counters and `upsert` for create-or-update. P2002 = duplicate.", "ใช้ `{ increment: 1 }` กับตัวนับแบบ atomic และ `upsert` กับการสร้างหรือแก้ไข P2002 = ค่าซ้ำ"),
      ]},
    ],
  },
  {
    section: QUERIES,
    title: L("Filtering, sorting, pagination and aggregates", "การกรอง การเรียง การแบ่งหน้า และการสรุปผล"),
    blocks: [
      { p: L(
        "Real queries need more than 'find by id'. Prisma has its own small **filter language**: instead of writing `WHERE email LIKE '%@x.dev'`, you write a JavaScript object, and the types guide you. This lesson covers filters, relation filters, sorting, both kinds of pagination, and counting and summing.",
        "query จริงต้องการมากกว่า 'หาด้วย id' Prisma มี **ภาษาการกรอง** เล็กๆ ของตัวเอง แทนที่จะเขียน `WHERE email LIKE '%@x.dev'` เราเขียนเป็น object ของ JavaScript และ type ช่วยนำทาง บทนี้สอนการกรอง การกรองตาม relation การเรียง การแบ่งหน้าทั้งสองแบบ และการนับและหาผลรวม",
      )},
      { h: L("Filter operators", "operator สำหรับกรอง") },
      { p: L(
        "Each field in `where` takes either a plain value (meaning 'equals') or an object of **operators**. Fields listed together are combined with **AND**. Here is each common operator next to the SQL it becomes:",
        "แต่ละ field ใน `where` รับค่าธรรมดา (แปลว่า 'เท่ากับ') หรือ object ของ **operator** field ที่เขียนรวมกันถูกเชื่อมด้วย **AND** นี่คือ operator ที่ใช้บ่อยคู่กับ SQL ที่มันกลายเป็น:",
      )},
      { code: `where: { name: "Ada" }                      →  name = 'Ada'
where: { name: { not: "Ada" } }             →  name <> 'Ada'
where: { name: null }                       →  name IS NULL
where: { age: { gte: 18, lt: 65 } }         →  age >= 18 AND age < 65
where: { role: { in: ["ADMIN", "MOD"] } }   →  role IN ('ADMIN', 'MOD')       (also notIn)
where: { email: { endsWith: "@x.dev" } }    →  email LIKE '%@x.dev'
where: { title: { startsWith: "How" } }     →  title LIKE 'How%'
where: { title: { contains: "prisma",
                  mode: "insensitive" } }   →  title ILIKE '%prisma%'   (Postgres, MongoDB)`, lang: "text" },
      { p: L(
        "For anything other than AND, use `OR`, `AND` and `NOT` with arrays or objects. A full example: users with an `@x.dev` email, created this year, who either have no name or have written a post about Prisma, but not test accounts.",
        "ถ้าไม่ใช่ AND ให้ใช้ `OR`, `AND` และ `NOT` กับ array หรือ object ตัวอย่างเต็ม: user ที่อีเมลลงท้าย `@x.dev` สร้างในปีนี้ และไม่มีชื่อหรือเคยเขียน post เรื่อง Prisma แต่ไม่ใช่บัญชีทดสอบ",
      )},
      { code: `await prisma.user.findMany({
  where: {
    email: { endsWith: "@x.dev" },
    createdAt: { gte: new Date("2025-01-01") },
    OR: [
      { name: null },
      { posts: { some: { title: { contains: "Prisma" } } } },
    ],
    NOT: { email: { startsWith: "test" } },
  },
  orderBy: [{ createdAt: "desc" }, { name: "asc" }],   // newest first, then by name
});`, lang: "ts" },
      { h: L("Filtering by a relation: some, every, none, is", "การกรองตาม relation: some, every, none, is") },
      { p: L(
        "To filter by a **list** relation, use `some` (at least one related row matches), `every` (all related rows match) or `none` (no related row matches). For a **single** relation, use `is` and `isNot`. Assume Eve has two posts, 'Hello' and 'Prisma tips', and everyone else has none:",
        "ถ้าจะกรองด้วย relation แบบ **list** ให้ใช้ `some` (มีแถวที่เกี่ยวข้องตรงอย่างน้อยหนึ่งแถว), `every` (ทุกแถวที่เกี่ยวข้องตรง) หรือ `none` (ไม่มีแถวที่เกี่ยวข้องตรงเลย) ส่วน relation แบบ **เดี่ยว** ใช้ `is` และ `isNot` สมมติว่า Eve มีสอง post คือ 'Hello' และ 'Prisma tips' ส่วนคนอื่นไม่มีเลย:",
      )},
      { code: `await prisma.user.findMany({ where: { posts: { some: { title: { contains: "Prisma" } } } } });
// [ Eve ]

await prisma.user.findMany({ where: { posts: { none: {} } } });
// [ Ada, Ben, Chai, Dao ]           ← users with no posts at all

await prisma.user.findMany({ where: { posts: { every: { published: true } } } });
// careful: users with NO posts also match ("every one of zero posts is published")

await prisma.post.findMany({ where: { author: { is: { role: "ADMIN" } } } });
// posts whose author is an admin`, lang: "ts" },
      { warn: L(
        "`every` is true for an empty list. If you mean 'has posts, and all are published', combine it: `posts: { some: {}, every: { published: true } }`.",
        "`every` เป็นจริงสำหรับ list ว่าง ถ้าหมายถึง 'มี post และทุกตัว publish แล้ว' ให้รวมกัน: `posts: { some: {}, every: { published: true } }`",
      )},
      { h: L("Offset pagination: skip and take", "การแบ่งหน้าแบบ offset: skip และ take") },
      { p: L(
        "`take` is how many rows to return (like `LIMIT`) and `skip` is how many to jump over (like `OFFSET`). For page `p` with `size` rows per page, `skip = (p - 1) * size`. It's simple and lets users jump to any page number. The downside: the database still reads every skipped row, so page 5000 is slow, and if rows are inserted while someone is paging, items shift and can appear twice.",
        "`take` คือจำนวนแถวที่จะคืน (เหมือน `LIMIT`) และ `skip` คือจำนวนแถวที่จะข้าม (เหมือน `OFFSET`) สำหรับหน้า `p` ที่มี `size` แถวต่อหน้า `skip = (p - 1) * size` วิธีนี้ง่ายและให้ผู้ใช้กระโดดไปหน้าใดก็ได้ ข้อเสียคือ database ยังต้องอ่านทุกแถวที่ข้าม หน้า 5000 จึงช้า และถ้ามีแถวใหม่ถูก insert ระหว่างที่คนกำลังเปิดหน้า รายการจะเลื่อนและอาจปรากฏซ้ำได้",
      )},
      { code: `const page = 3, size = 10;
await prisma.post.findMany({
  orderBy: { id: "asc" },          // always sort when paginating
  skip: (page - 1) * size,         // 20
  take: size,                      // 10 → posts 21–30
});`, lang: "ts" },
      { h: L("Cursor pagination", "การแบ่งหน้าแบบ cursor") },
      { p: L(
        "**Cursor** pagination continues after the last item you saw. You pass that item as `cursor`, and `skip: 1` skips the cursor row itself (otherwise you'd see it again). Because the database jumps straight to the cursor through the index, page 5000 is as fast as page 1. It suits infinite-scroll feeds. Follow it with users whose ids are 1, 2, 3, 4, 5:",
        "การแบ่งหน้าแบบ **cursor** ทำต่อจากรายการสุดท้ายที่เห็น เราส่งรายการนั้นเป็น `cursor` และ `skip: 1` ข้ามแถว cursor เอง (ไม่งั้นจะเห็นมันซ้ำ) เพราะ database กระโดดไปที่ cursor ผ่าน index ได้ทันที หน้า 5000 จึงเร็วเท่าหน้า 1 เหมาะกับ feed ที่เลื่อนไม่สิ้นสุด ลองไล่กับ user ที่ id เป็น 1, 2, 3, 4, 5:",
      )},
      { code: `// first page: no cursor
const first = await prisma.user.findMany({ orderBy: { id: "asc" }, take: 2 });
// ids [1, 2]  → remember the last id: 2

const next = await prisma.user.findMany({
  orderBy: { id: "asc" },
  cursor: { id: 2 },     // start at id 2…
  skip: 1,               // …but skip id 2 itself
  take: 2,
});
// ids [3, 4]  → next time use cursor { id: 4 }`, lang: "ts" },
      { tip: L(
        "The cursor field must be unique and match your `orderBy`. To sort by something non-unique, like `createdAt`, add a unique tie-breaker: `orderBy: [{ createdAt: \"desc\" }, { id: \"desc\" }]`.",
        "field ที่ใช้เป็น cursor ต้อง unique และตรงกับ `orderBy` ถ้าจะเรียงด้วยสิ่งที่ไม่ unique อย่าง `createdAt` ให้เพิ่มตัวตัดสินที่ unique: `orderBy: [{ createdAt: \"desc\" }, { id: \"desc\" }]`",
      )},
      { h: L("Counting, aggregating and grouping", "การนับ การสรุปผล และการจัดกลุ่ม") },
      { p: L(
        "`count` returns a number. `aggregate` computes `_sum`, `_avg`, `_min`, `_max` and `_count` over the matching rows. `groupBy` is SQL's `GROUP BY`: one result per group. Here Eve's two posts have 1 and 0 views:",
        "`count` คืนตัวเลข `aggregate` คำนวณ `_sum`, `_avg`, `_min`, `_max` และ `_count` ของแถวที่ตรง ส่วน `groupBy` คือ `GROUP BY` ของ SQL: หนึ่งผลลัพธ์ต่อกลุ่ม ตัวอย่างนี้ post สองตัวของ Eve มียอดดู 1 และ 0:",
      )},
      { code: `await prisma.post.count({ where: { published: true } });
// 2

await prisma.post.aggregate({ _sum: { views: true }, _avg: { views: true }, _count: true });
// { _sum: { views: 1 }, _avg: { views: 0.5 }, _count: 2 }

await prisma.post.groupBy({
  by: ["authorId"],
  _count: { _all: true },
  _sum: { views: true },
  having: { views: { _sum: { gt: 0 } } },       // like SQL HAVING
});
// [ { authorId: 5, _count: { _all: 2 }, _sum: { views: 1 } } ]`, lang: "ts" },
      { summary: [
        L("`where` fields AND together; operators: `not`, `in`, `gte`/`lt`, `contains`, `startsWith`, `endsWith`, `mode: \"insensitive\"`.", "field ใน `where` รวมกันด้วย AND operator: `not`, `in`, `gte`/`lt`, `contains`, `startsWith`, `endsWith`, `mode: \"insensitive\"`"),
        L("Relations: `some`/`every`/`none` for lists, `is`/`isNot` for single relations. `every` matches empty lists.", "relation: `some`/`every`/`none` สำหรับ list และ `is`/`isNot` สำหรับ relation เดี่ยว `every` ตรงกับ list ว่างด้วย"),
        L("Offset: `skip: (page-1)*size, take: size`; simple but slow on deep pages.", "offset: `skip: (page-1)*size, take: size` ง่ายแต่ช้าในหน้าลึก"),
        L("Cursor: `cursor: { id: last }, skip: 1, take`; fast at any depth.", "cursor: `cursor: { id: last }, skip: 1, take` เร็วไม่ว่าลึกแค่ไหน"),
        L("`count`, `aggregate` and `groupBy` (with `having`) for summaries.", "ใช้ `count`, `aggregate` และ `groupBy` (พร้อม `having`) สรุปข้อมูล"),
      ]},
    ],
  },
  {
    section: QUERIES,
    title: L("Loading related data: include, select, omit and N+1", "การโหลดข้อมูลที่เกี่ยวข้อง: include, select, omit และ N+1"),
    blocks: [
      { p: L(
        "By default, a query returns only the model's own **scalar** columns, never its relations. `findUnique` on a user gives you the user, not their posts. To get related data, and to control exactly which fields come back, you use `include`, `select` and `omit`. Getting this right affects both correctness (not leaking a password hash) and speed (the N+1 problem).",
        "โดยค่าเริ่มต้น query คืนแค่คอลัมน์ **scalar** ของ model นั้น ไม่คืน relation เลย `findUnique` กับ user ได้ตัว user ไม่ได้ post ของเขา ถ้าจะได้ข้อมูลที่เกี่ยวข้อง และกำหนดได้ว่า field ไหนกลับมาบ้าง ให้ใช้ `include`, `select` และ `omit` การใช้ให้ถูกมีผลทั้งความถูกต้อง (ไม่หลุดส่ง password hash ออกไป) และความเร็ว (ปัญหา N+1)",
      )},
      { h: L("include: everything plus relations", "include: ทุกอย่างพร้อม relation") },
      { p: L(
        "`include` returns **every** scalar field **plus** the relations you name. Relations can be filtered, sorted and limited, and nested further.",
        "`include` คืน **ทุก** field แบบ scalar **บวก** relation ที่ระบุ relation กรอง เรียง และจำกัดจำนวนได้ และซ้อนต่อลงไปได้อีก",
      )},
      { code: `await prisma.user.findUnique({
  where: { id: 5 },
  include: {
    posts: {
      where: { published: true },
      orderBy: { id: "desc" },
      take: 5,
      include: { tags: true },     // nested: each post's tags
    },
  },
});
// {
//   id: 5, email: 'eve@x.dev', name: 'Eve', role: 'USER', createdAt: …, updatedAt: …,
//   posts: [
//     { id: 2, title: 'Prisma tips', published: true, views: 0, authorId: 5,
//       tags: [ { id: 1, name: 'db' } ] },
//     { id: 1, title: 'Hello', published: true, views: 1, authorId: 5, tags: [] }
//   ]
// }`, lang: "ts" },
      { h: L("select: only what you list", "select: เฉพาะที่ระบุ") },
      { p: L(
        "`select` returns **only** the fields you list, scalars and relations alike. The payload is smaller, and private fields can't slip out to the client. The TypeScript type of the result matches exactly what you selected, so `user.email` is a type error if you didn't select it. `_count` gives the number of related rows without loading them.",
        "`select` คืน **เฉพาะ** field ที่ระบุ ทั้ง scalar และ relation payload จึงเล็กลง และ field ส่วนตัวหลุดไปถึง client ไม่ได้ type ของผลลัพธ์ใน TypeScript ตรงกับสิ่งที่ select ทุกประการ `user.email` จึงเป็น type error ถ้าไม่ได้ select มัน ส่วน `_count` ให้จำนวนแถวที่เกี่ยวข้องโดยไม่ต้องโหลดมัน",
      )},
      { code: `await prisma.user.findMany({
  select: {
    id: true,
    name: true,
    posts: { select: { title: true } },
    _count: { select: { posts: true } },
  },
});
// [
//   { id: 1, name: 'Ada', posts: [], _count: { posts: 0 } },
//   { id: 5, name: 'Eve', posts: [ { title: 'Hello' }, { title: 'Prisma tips' } ], _count: { posts: 2 } }
// ]`, lang: "ts" },
      { warn: L(
        "You can't use `select` and `include` at the **same level** of one query; Prisma throws an error. Nest them instead: `select: { name: true, posts: { include: { tags: true } } }` is fine.",
        "ใช้ `select` และ `include` ใน **ระดับเดียวกัน** ของ query เดียวไม่ได้ Prisma จะ throw error ให้ซ้อนกันแทน: `select: { name: true, posts: { include: { tags: true } } }` ใช้ได้",
      )},
      { h: L("omit: everything except", "omit: ทุกอย่างยกเว้น") },
      { p: L(
        "`omit` is the opposite of `select`: all fields except the ones you list. It's the natural way to hide one sensitive field. You can also set it once on the client, so a field is hidden everywhere unless you explicitly ask for it.",
        "`omit` ตรงข้ามกับ `select`: ทุก field ยกเว้นที่ระบุ เป็นวิธีที่เป็นธรรมชาติที่สุดในการซ่อน field อ่อนไหวสักตัว ตั้งค่าครั้งเดียวที่ client ก็ได้ field นั้นจะถูกซ่อนทุกที่ เว้นแต่ขอมันอย่างชัดเจน",
      )},
      { code: `await prisma.user.findFirst({ omit: { passwordHash: true } });
// { id: 1, email: 'ada@x.dev', name: 'Ada', role: 'USER', ... }   no passwordHash

// global: hide passwordHash in every query
const prisma = new PrismaClient({ adapter, omit: { user: { passwordHash: true } } });`, lang: "ts" },
      { h: L("The N+1 problem", "ปัญหา N+1") },
      { p: L(
        "The **N+1 problem** is the most common ORM performance bug. You load N rows with one query, then run one more query **for each** row inside a loop: 1 + N queries. With 4 users that's 5 queries; with 500 users it's 501 round trips to the database, and the page takes seconds. Turn on query logging (`new PrismaClient({ adapter, log: [\"query\"] })`) and you can see it happen:",
        "**ปัญหา N+1** คือบั๊กด้านความเร็วของ ORM ที่พบบ่อยที่สุด เราโหลด N แถวด้วย query เดียว แล้วรัน query อีกหนึ่งครั้ง **ต่อทุกแถว** ใน loop: รวม 1 + N query ถ้ามี user 4 คนก็ 5 query ถ้ามี 500 คนก็ไปกลับ database 501 รอบ หน้าเว็บใช้เวลาหลายวินาที เปิดการ log query (`new PrismaClient({ adapter, log: [\"query\"] })`) แล้วจะเห็นมันเกิดขึ้น:",
      )},
      { code: `// ✘ N+1: one query for users, then one per user
const users = await prisma.user.findMany();
for (const u of users) {
  u.posts = await prisma.post.findMany({ where: { authorId: u.id } });
}
// prisma:query SELECT … FROM "User"
// prisma:query SELECT … FROM "Post" WHERE "authorId" = $1
// prisma:query SELECT … FROM "Post" WHERE "authorId" = $1
// prisma:query SELECT … FROM "Post" WHERE "authorId" = $1
// prisma:query SELECT … FROM "Post" WHERE "authorId" = $1     ← 5 queries for 4 users

// ✔ include: Prisma batches the children into one query
const users2 = await prisma.user.findMany({ include: { posts: true } });
// prisma:query SELECT … FROM "User"
// prisma:query SELECT … FROM "Post" WHERE "authorId" IN ($1,$2,$3,$4)   ← 2 queries, always`, lang: "ts" },
      { tip: L(
        "Watch for N+1 hiding behind helper functions: `await Promise.all(users.map(u => getPostsFor(u.id)))` runs in parallel but is still N+1 queries. Whenever you `await` a query inside a loop or `map`, ask whether one `include`, one `in: [...ids]` filter or one `groupBy` could replace it.",
        "ระวัง N+1 ที่ซ่อนอยู่หลัง helper function: `await Promise.all(users.map(u => getPostsFor(u.id)))` รันพร้อมกันก็จริง แต่ยังเป็น N+1 query ทุกครั้งที่ `await` query ใน loop หรือ `map` ให้ถามตัวเองว่า `include` ตัวเดียว ตัวกรอง `in: [...ids]` ตัวเดียว หรือ `groupBy` ตัวเดียวแทนได้ไหม",
      )},
      { summary: [
        L("Default: scalar fields only, no relations.", "ค่าเริ่มต้น: เฉพาะ field แบบ scalar ไม่มี relation"),
        L("`include` = all fields + named relations; `select` = only what you list; `omit` = all except.", "`include` = ทุก field + relation ที่ระบุ, `select` = เฉพาะที่ระบุ, `omit` = ทุกอย่างยกเว้น"),
        L("No `select` + `include` at the same level; nest them instead. `_count` counts relations cheaply.", "ห้ามใช้ `select` + `include` ในระดับเดียวกัน ให้ซ้อนกันแทน และ `_count` นับ relation ได้ถูก"),
        L("N+1 = a query inside a loop; fix with `include` or one batched `in` query. Use `log: [\"query\"]` to spot it.", "N+1 = query ใน loop แก้ด้วย `include` หรือ query `in` ครั้งเดียว และใช้ `log: [\"query\"]` เพื่อดู"),
      ]},
    ],
  },
  {
    section: QUERIES,
    title: L("Nested writes: creating and connecting related rows", "Nested write: การสร้างและเชื่อมแถวที่เกี่ยวข้อง"),
    blocks: [
      { p: L(
        "Often you write a parent and its children together: a user with their first posts, an order with its items. Prisma lets you nest related writes inside `data`, and runs the whole thing **in one transaction**: if any part fails, nothing is saved. Inside a relation field you use small verbs that say what to do with the related rows.",
        "บ่อยครั้งเราเขียนแม่และลูกไปพร้อมกัน เช่น user พร้อม post แรก หรือ order พร้อมรายการสินค้า Prisma ให้ซ้อนการเขียนที่เกี่ยวข้องไว้ใน `data` และรันทั้งหมด **ใน transaction เดียว** ถ้าส่วนไหนล้มเหลว จะไม่มีอะไรถูกบันทึกเลย ภายใน relation field เราใช้คำกริยาสั้นๆ บอกว่าจะทำอะไรกับแถวที่เกี่ยวข้อง",
      )},
      { list: [
        L("`create`: make new related rows.", "`create`: สร้างแถวที่เกี่ยวข้องใหม่"),
        L("`connect`: link to rows that already exist (by a unique field).", "`connect`: เชื่อมกับแถวที่มีอยู่แล้ว (ด้วย field ที่ unique)"),
        L("`connectOrCreate`: link if it exists, create it if not.", "`connectOrCreate`: เชื่อมถ้ามีอยู่แล้ว สร้างใหม่ถ้ายังไม่มี"),
        L("`disconnect`: remove the link but keep the row. `set`: replace all links with exactly this list.", "`disconnect`: ตัดการเชื่อมแต่เก็บแถวไว้ `set`: แทนที่การเชื่อมทั้งหมดด้วยรายการนี้พอดี"),
        L("`update`, `upsert`, `delete`, `deleteMany`: change related rows from the parent.", "`update`, `upsert`, `delete`, `deleteMany`: แก้แถวที่เกี่ยวข้องจากฝั่งแม่"),
      ]},
      { h: L("Create a parent with children", "สร้างแม่พร้อมลูก") },
      { p: L(
        "This single call inserts one user, two posts, and links the second post to the tag 'db', creating that tag only if it doesn't exist yet. Notice you never write `authorId`: Prisma fills it in from the parent.",
        "การเรียกครั้งเดียวนี้ insert user หนึ่งคน post สองตัว และเชื่อม post ตัวที่สองกับ tag 'db' โดยสร้าง tag นั้นเฉพาะเมื่อยังไม่มี สังเกตว่าเราไม่ต้องเขียน `authorId` เลย Prisma เติมให้จากแม่",
      )},
      { code: `const eve = await prisma.user.create({
  data: {
    email: "eve@x.dev",
    name: "Eve",
    posts: {
      create: [
        { title: "Hello" },
        {
          title: "Prisma tips",
          tags: {
            connectOrCreate: [{ where: { name: "db" }, create: { name: "db" } }],
          },
        },
      ],
    },
  },
  include: { posts: { include: { tags: true } } },
});
// { id: 5, email: 'eve@x.dev', name: 'Eve', …,
//   posts: [
//     { id: 1, title: 'Hello', authorId: 5, tags: [] },
//     { id: 2, title: 'Prisma tips', authorId: 5, tags: [ { id: 1, name: 'db' } ] } ] }`, lang: "ts" },
      { h: L("Connect to an existing row", "เชื่อมกับแถวที่มีอยู่แล้ว") },
      { p: L(
        "To create a post for an existing user, either `connect` the relation or set the foreign key directly. Both produce the same row. `connect` reads more clearly and is checked against unique fields; setting `authorId` is shorter.",
        "ถ้าจะสร้าง post ให้ user ที่มีอยู่แล้ว ใช้ `connect` relation หรือตั้ง foreign key ตรงๆ ก็ได้ ทั้งสองได้แถวเดียวกัน `connect` อ่านเข้าใจง่ายกว่าและตรวจกับ field ที่ unique ส่วนการตั้ง `authorId` สั้นกว่า",
      )},
      { code: `await prisma.post.create({
  data: { title: "Third", author: { connect: { email: "eve@x.dev" } } },
});
await prisma.post.create({
  data: { title: "Fourth", authorId: 5 },
});`, lang: "ts" },
      { h: L("Changing many-to-many links", "การเปลี่ยนการเชื่อม many-to-many") },
      { p: L(
        "For an implicit many-to-many, links live in the hidden join table, so you change them through the relation field. Follow post 2's tags through three updates:",
        "สำหรับ many-to-many แบบ implicit การเชื่อมอยู่ในตารางเชื่อมที่ซ่อนอยู่ จึงต้องเปลี่ยนผ่าน relation field ลองไล่ tag ของ post 2 ผ่านการ update สามครั้ง:",
      )},
      { code: `// start: post 2 has tags [db]
await prisma.post.update({ where: { id: 2 }, data: { tags: { connect: [{ name: "orm" }] } } });
// tags: [db, orm]       (connect adds; the "orm" tag must already exist)

await prisma.post.update({ where: { id: 2 }, data: { tags: { disconnect: [{ name: "db" }] } } });
// tags: [orm]           (the "db" tag itself still exists, just not linked)

await prisma.post.update({ where: { id: 2 }, data: { tags: { set: [] } } });
// tags: []              (set replaces everything; [] removes all links)`, lang: "ts" },
      { warn: L(
        "`connect` throws (P2025) if the row you connect to doesn't exist. Use `connectOrCreate` when it might not exist yet, such as tags typed by users.",
        "`connect` จะ throw (P2025) ถ้าแถวที่จะเชื่อมไม่มีอยู่ ให้ใช้ `connectOrCreate` เมื่อมันอาจยังไม่มี เช่น tag ที่ผู้ใช้พิมพ์เข้ามา",
      )},
      { h: L("Updating children from the parent", "แก้ลูกจากฝั่งแม่") },
      { code: `await prisma.user.update({
  where: { id: 5 },
  data: {
    name: "Eve K.",
    posts: {
      updateMany: { where: { published: false }, data: { published: true } },
      deleteMany: { title: { startsWith: "Draft" } },
    },
  },
});   // all in one transaction`, lang: "ts" },
      { summary: [
        L("Nested writes run in one transaction: all or nothing.", "nested write รันใน transaction เดียว: ทั้งหมดหรือไม่มีเลย"),
        L("Verbs: `create`, `connect`, `connectOrCreate`, `disconnect`, `set`, `update`, `upsert`, `delete`.", "คำกริยา: `create`, `connect`, `connectOrCreate`, `disconnect`, `set`, `update`, `upsert`, `delete`"),
        L("Prisma fills in foreign keys for nested creates; for existing parents, `connect` or set the FK.", "Prisma เติม foreign key ให้เองเมื่อสร้างแบบซ้อน ถ้าแม่มีอยู่แล้วใช้ `connect` หรือตั้ง FK"),
        L("m-n links: `connect` adds, `disconnect` removes, `set` replaces.", "การเชื่อม m-n: `connect` เพิ่ม, `disconnect` ลบ, `set` แทนที่"),
      ]},
    ],
  },
  {
    section: REAL,
    title: L("Transactions and concurrency", "Transaction และการทำงานพร้อมกัน"),
    blocks: [
      { p: L(
        "A **transaction** makes several writes succeed or fail **together**. The classic example is a bank transfer: subtract 50 from account A and add 50 to account B. If the server crashes in between, money vanishes. Prisma gives you three tools: nested writes (previous lesson, already transactional), the **array** form of `$transaction`, and the **interactive** form.",
        "**transaction** ทำให้การเขียนหลายครั้งสำเร็จหรือล้มเหลว **พร้อมกัน** ตัวอย่างคลาสสิกคือการโอนเงิน: หัก 50 จากบัญชี A แล้วเพิ่ม 50 ให้บัญชี B ถ้า server ล่มระหว่างนั้น เงินจะหายไป Prisma ให้เครื่องมือสามอย่าง: nested write (บทที่แล้ว เป็น transaction อยู่แล้ว), `$transaction` แบบ **array** และแบบ **interactive**",
      )},
      { h: L("The array form", "แบบ array") },
      { p: L(
        "Pass an array of queries. Prisma runs them in order inside one transaction and returns their results as an array in the same order. Use it when the queries don't depend on each other's results.",
        "ส่ง array ของ query เข้าไป Prisma รันตามลำดับใน transaction เดียว แล้วคืนผลลัพธ์เป็น array ในลำดับเดียวกัน ใช้เมื่อ query ไม่ได้ขึ้นกับผลลัพธ์ของกันและกัน",
      )},
      { code: `const [debited, credited] = await prisma.$transaction([
  prisma.account.update({ where: { id: a }, data: { balance: { decrement: 50 } } }),
  prisma.account.update({ where: { id: b }, data: { balance: { increment: 50 } } }),
]);

// also handy for reads that must match each other, e.g. a page and its total:
const [posts, total] = await prisma.$transaction([
  prisma.post.findMany({ take: 10 }),
  prisma.post.count(),
]);`, lang: "ts" },
      { h: L("The interactive form", "แบบ interactive") },
      { p: L(
        "The array form can't **read, decide, then write**: it can't check the balance first. The interactive form gives you a transaction client `tx` inside an async function. Everything you do through `tx` is in the transaction. If the function **throws**, everything is rolled back; if it returns, everything is committed and you get its return value.",
        "แบบ array ทำแบบ **อ่าน ตัดสินใจ แล้วค่อยเขียน** ไม่ได้ เช็กยอดเงินก่อนไม่ได้ แบบ interactive ให้ client ของ transaction ชื่อ `tx` ภายใน async function ทุกอย่างที่ทำผ่าน `tx` อยู่ใน transaction ถ้า function **throw** ทุกอย่างจะ rollback ถ้า return ทุกอย่างจะ commit และเราได้ค่าที่ return กลับมา",
      )},
      { code: `async function transfer(from: number, to: number, amount: number) {
  return prisma.$transaction(async (tx) => {
    const sender = await tx.account.update({
      where: { id: from },
      data: { balance: { decrement: amount } },
    });
    if (sender.balance < 0) {
      throw new Error("insufficient funds");     // → ROLLBACK: the decrement is undone
    }
    await tx.account.update({ where: { id: to }, data: { balance: { increment: amount } } });
    return sender.balance;                       // → COMMIT
  });
}

// balances before: A = 80, B = 0
await transfer(A, B, 50);   // returns 30;  A = 30, B = 50
await transfer(A, B, 50);   // throws "insufficient funds"; A stays 30, B stays 50`, lang: "ts" },
      { p: L(
        "Notice the trick: decrement **first**, then check the result. The update is atomic and locks the row, so two transfers at the same moment can't both see the old balance. Reading the balance first, checking it, then updating leaves a gap where another request can sneak in.",
        "สังเกตเคล็ดลับ: ลดค่า **ก่อน** แล้วค่อยเช็กผลลัพธ์ การ update เป็น atomic และ lock แถวไว้ การโอนสองครั้งในเวลาเดียวกันจึงไม่เห็นยอดเงินเดิมทั้งคู่ ถ้าอ่านยอดก่อน เช็ก แล้วค่อย update จะมีช่องว่างให้ request อื่นแทรกเข้ามาได้",
      )},
      { warn: L(
        "Inside an interactive transaction, use `tx`, not `prisma`. A query on `prisma` runs outside the transaction, can't see its uncommitted changes, and won't be rolled back.",
        "ภายใน interactive transaction ให้ใช้ `tx` ไม่ใช่ `prisma` query ที่เรียกผ่าน `prisma` ทำงานนอก transaction มองไม่เห็นการเปลี่ยนแปลงที่ยังไม่ commit และจะไม่ถูก rollback",
      )},
      { warn: L(
        "Keep interactive transactions short. They hold a database connection and row locks the whole time. Never call a slow external API (sending email, charging a card) inside one. The default timeout is 5 seconds; change it with options if you really need to: `$transaction(fn, { timeout: 10000, maxWait: 5000 })`.",
        "ทำ interactive transaction ให้สั้น เพราะมันถือ connection ของ database และ lock แถวไว้ตลอดเวลา ห้ามเรียก API ภายนอกที่ช้า (ส่งอีเมล ตัดบัตร) ข้างใน timeout ค่าเริ่มต้นคือ 5 วินาที เปลี่ยนได้ด้วย option ถ้าจำเป็นจริงๆ: `$transaction(fn, { timeout: 10000, maxWait: 5000 })`",
      )},
      { h: L("Isolation level", "Isolation level") },
      { p: L(
        "Both forms accept an `isolationLevel` option (see the SQL track's transactions lesson). With `Serializable`, the database may abort a transaction that conflicts with another; you then retry it.",
        "ทั้งสองแบบรับ option `isolationLevel` (ดูบท transaction ใน track SQL) ถ้าใช้ `Serializable` database อาจยกเลิก transaction ที่ชนกับตัวอื่น แล้วเราต้อง retry",
      )},
      { code: `import { Prisma } from "./generated/prisma/client";

await prisma.$transaction(async (tx) => { /* ... */ }, {
  isolationLevel: Prisma.TransactionIsolationLevel.Serializable,
});`, lang: "ts" },
      { h: L("Optimistic concurrency with a version field", "Optimistic concurrency ด้วย field version") },
      { p: L(
        "Two admins edit the same product page. Without care, the second save silently overwrites the first. Add a `version Int @default(0)` field, and update with `updateMany` so you can put the version in `where`. If someone saved in between, the version no longer matches, `count` is 0, and you tell the user to reload.",
        "admin สองคนแก้หน้าสินค้าเดียวกัน ถ้าไม่ระวัง การบันทึกครั้งที่สองจะเขียนทับครั้งแรกแบบเงียบๆ ให้เพิ่ม field `version Int @default(0)` แล้ว update ด้วย `updateMany` เพื่อใส่ version ใน `where` ได้ ถ้ามีคนบันทึกไปก่อน version จะไม่ตรง `count` จะเป็น 0 แล้วเราบอกผู้ใช้ให้โหลดใหม่",
      )},
      { code: `// the form was loaded when the product had version 3
const result = await prisma.product.updateMany({
  where: { id: 7, version: 3 },
  data: { price: 120, version: { increment: 1 } },
});
if (result.count === 0) {
  throw new Error("Someone else changed this product. Please reload.");
}`, lang: "ts" },
      { summary: [
        L("Nested writes and `$transaction([...])` cover independent writes; results come back as an array.", "nested write และ `$transaction([...])` ใช้กับการเขียนที่ไม่ขึ้นต่อกัน ผลลัพธ์กลับมาเป็น array"),
        L("Interactive `$transaction(async tx => …)`: read, decide, write; throw to roll back; use `tx` inside.", "แบบ interactive `$transaction(async tx => …)`: อ่าน ตัดสินใจ เขียน throw เพื่อ rollback และใช้ `tx` ข้างใน"),
        L("Keep transactions short (default timeout 5 s); no external API calls inside.", "ทำ transaction ให้สั้น (timeout ค่าเริ่มต้น 5 วินาที) และไม่เรียก API ภายนอกข้างใน"),
        L("Prefer atomic `increment`/`decrement` then check; use a version field + `updateMany` for optimistic locking.", "ใช้ `increment`/`decrement` แบบ atomic แล้วค่อยเช็ก และใช้ field version + `updateMany` สำหรับ optimistic locking"),
      ]},
    ],
  },
  {
    section: REAL,
    title: L("Raw SQL and when to drop down", "SQL ดิบ และเมื่อไรควรใช้") ,
    blocks: [
      { p: L(
        "The client covers most queries, but not all: window functions, complex reports, database-specific features. For those, Prisma lets you send SQL yourself. The important part is doing it **safely**, because hand-written SQL is where SQL injection happens.",
        "client ครอบคลุม query ส่วนใหญ่ แต่ไม่ทั้งหมด เช่น window function รายงานที่ซับซ้อน หรือความสามารถเฉพาะของ database สำหรับงานพวกนั้น Prisma ให้เราส่ง SQL เองได้ ส่วนที่สำคัญคือต้องทำ **อย่างปลอดภัย** เพราะ SQL ที่เขียนเองคือจุดที่เกิด SQL injection",
      )},
      { h: L("$queryRaw and $executeRaw", "$queryRaw และ $executeRaw") },
      { p: L(
        "`$queryRaw` runs a query and returns rows as plain objects. `$executeRaw` runs a statement (UPDATE, DELETE) and returns the number of affected rows. Both are **tagged templates**: you write them with backticks directly after the method name, not with parentheses.",
        "`$queryRaw` รัน query แล้วคืนแถวเป็น object ธรรมดา ส่วน `$executeRaw` รันคำสั่ง (UPDATE, DELETE) แล้วคืนจำนวนแถวที่ได้รับผล ทั้งสองเป็น **tagged template**: เขียนด้วย backtick ต่อท้ายชื่อ method ทันที ไม่ใช่ใช้วงเล็บ",
      )},
      { code: `const email = "ada@x.dev";
const users = await prisma.$queryRaw<{ id: number; name: string | null }[]>\`
  SELECT id, name FROM "User" WHERE email = \${email}
\`;
// [ { id: 1, name: 'Ada' } ]

const changed = await prisma.$executeRaw\`
  UPDATE "Post" SET views = 0 WHERE "authorId" = \${5}
\`;
// 2   (rows affected)`, lang: "ts" },
      { h: L("Why the template is safe", "ทำไม template จึงปลอดภัย") },
      { p: L(
        "In a tagged template, each `${value}` is **not** pasted into the SQL text. Prisma replaces it with a placeholder (`$1`) and sends the value separately as a **parameter**. The database never treats the value as SQL, so an input like `' OR 1=1 --` is just a strange email that matches nothing.",
        "ใน tagged template แต่ละ `${value}` **ไม่ได้** ถูกแปะลงในข้อความ SQL Prisma แทนมันด้วยตัวแทน (`$1`) แล้วส่งค่าแยกไปเป็น **parameter** database ไม่มีวันมองค่านั้นเป็น SQL input อย่าง `' OR 1=1 --` จึงเป็นแค่อีเมลแปลกๆ ที่ไม่ตรงกับอะไรเลย",
      )},
      { code: `// what actually reaches the database:
// SQL:    SELECT id, name FROM "User" WHERE email = $1
// params: ["ada@x.dev"]`, lang: "text" },
      { warn: L(
        "`$queryRawUnsafe(\"SELECT … WHERE email = '\" + email + \"'\")` pastes user input into the SQL text. An attacker sends `' OR '1'='1` and gets every user. Avoid the `Unsafe` methods; if you must use them, pass values as extra arguments (`$queryRawUnsafe(sql, value1, value2)`) with `$1`, `$2` placeholders, never by string concatenation.",
        "`$queryRawUnsafe(\"SELECT … WHERE email = '\" + email + \"'\")` แปะ input ของผู้ใช้ลงในข้อความ SQL ผู้โจมตีส่ง `' OR '1'='1` แล้วได้ user ทุกคน หลีกเลี่ยง method ที่ลงท้ายด้วย `Unsafe` ถ้าจำเป็นต้องใช้ ให้ส่งค่าเป็น argument เพิ่ม (`$queryRawUnsafe(sql, value1, value2)`) กับตัวแทน `$1`, `$2` ห้ามต่อ string เด็ดขาด",
      )},
      { h: L("Building dynamic raw queries", "การสร้าง raw query แบบ dynamic") },
      { p: L(
        "For an `IN` list, use `Prisma.join`. To assemble pieces conditionally, build them with `Prisma.sql` and combine them; each piece stays parameterised. Table and column **names** can't be parameters, so never take them from user input; pick from a fixed list in your code.",
        "สำหรับรายการ `IN` ให้ใช้ `Prisma.join` ถ้าจะประกอบชิ้นส่วนตามเงื่อนไข ให้สร้างด้วย `Prisma.sql` แล้วนำมารวมกัน แต่ละชิ้นยังเป็น parameter อยู่ ส่วน **ชื่อ** ตารางและคอลัมน์เป็น parameter ไม่ได้ จึงห้ามรับจาก input ของผู้ใช้ ให้เลือกจากรายการที่กำหนดตายตัวในโค้ด",
      )},
      { code: `import { Prisma } from "./generated/prisma/client";

const ids = [1, 2, 3];
await prisma.$queryRaw\`SELECT * FROM "User" WHERE id IN (\${Prisma.join(ids)})\`;
// SQL: … WHERE id IN ($1,$2,$3)

const onlyPublished = true;
const filter = onlyPublished ? Prisma.sql\`WHERE published = true\` : Prisma.empty;
await prisma.$queryRaw\`SELECT id, title FROM "Post" \${filter}\`;`, lang: "ts" },
      { h: L("Gotchas with raw results", "สิ่งที่ต้องระวังกับผลลัพธ์แบบ raw") },
      { list: [
        L("Results are **not** checked against your schema; the type you pass (`$queryRaw<T>`) is only a promise you make to TypeScript.", "ผลลัพธ์ **ไม่ได้** ถูกตรวจกับ schema type ที่ใส่ (`$queryRaw<T>`) เป็นแค่สัญญาที่เราให้กับ TypeScript"),
        L("`COUNT(*)` in PostgreSQL returns `bigint`, so Prisma gives you a JavaScript `BigInt`: `[ { n: 5n } ]`. `JSON.stringify` fails on BigInt; convert with `Number(n)` or cast in SQL: `COUNT(*)::int`.", "`COUNT(*)` ใน PostgreSQL คืน `bigint` Prisma จึงให้ `BigInt` ของ JavaScript: `[ { n: 5n } ]` `JSON.stringify` ใช้กับ BigInt ไม่ได้ ให้แปลงด้วย `Number(n)` หรือ cast ใน SQL: `COUNT(*)::int`"),
        L("Use the real table and column names (`\"User\"`, or the `@@map`/`@map` names), not the model names.", "ใช้ชื่อตารางและคอลัมน์จริง (`\"User\"` หรือชื่อจาก `@@map`/`@map`) ไม่ใช่ชื่อ model"),
      ]},
      { tip: L(
        "Prisma also has **TypedSQL**: you put queries in `.sql` files under `prisma/sql/`, and `prisma generate --sql` creates fully typed functions for them. Consider it when a project has many raw queries.",
        "Prisma ยังมี **TypedSQL**: เขียน query ไว้ในไฟล์ `.sql` ใต้ `prisma/sql/` แล้ว `prisma generate --sql` จะสร้าง function ที่มี type ครบให้ ลองพิจารณาเมื่อโปรเจกต์มี raw query เยอะ",
      )},
      { summary: [
        L("`$queryRaw` returns rows; `$executeRaw` returns an affected-row count. Both are tagged templates.", "`$queryRaw` คืนแถว `$executeRaw` คืนจำนวนแถวที่ได้รับผล ทั้งสองเป็น tagged template"),
        L("`${value}` becomes a parameter, so templates are safe from SQL injection.", "`${value}` กลายเป็น parameter template จึงปลอดภัยจาก SQL injection"),
        L("Avoid `$queryRawUnsafe` with string concatenation; use `Prisma.join` and `Prisma.sql` for dynamic parts.", "อย่าใช้ `$queryRawUnsafe` กับการต่อ string ใช้ `Prisma.join` และ `Prisma.sql` กับส่วนที่ dynamic"),
        L("Raw results are unchecked; COUNT(*) comes back as BigInt.", "ผลลัพธ์ raw ไม่ถูกตรวจสอบ และ COUNT(*) กลับมาเป็น BigInt"),
      ]},
    ],
  },
  {
    section: REAL,
    title: L("Seeding, the client in Node and Next.js", "Seeding และการใช้ client ใน Node และ Next.js"),
    blocks: [
      { p: L(
        "The last lesson covers the practical setup around Prisma: filling a fresh database with test data (**seeding**), creating the client once and sharing it, logging, and using Prisma from an Express API and from Next.js.",
        "บทสุดท้ายสอนการตั้งค่าที่ใช้จริงรอบๆ Prisma: การเติมข้อมูลทดสอบลง database ใหม่ (**seeding**) การสร้าง client ครั้งเดียวแล้วใช้ร่วมกัน การ log และการใช้ Prisma จาก Express API และจาก Next.js",
      )},
      { h: L("Seeding", "Seeding") },
      { p: L(
        "A **seed script** inserts the data every developer needs to start: an admin user, some categories, a few sample posts. Write it with `upsert`, so running it twice doesn't create duplicates or fail on unique constraints (this property is called **idempotent**). Register it in `prisma.config.ts` and run it with `npx prisma db seed`.",
        "**seed script** insert ข้อมูลที่นักพัฒนาทุกคนต้องมีเพื่อเริ่มงาน เช่น user ที่เป็น admin หมวดหมู่ และ post ตัวอย่างไม่กี่ตัว ให้เขียนด้วย `upsert` รันสองครั้งจะได้ไม่เกิดข้อมูลซ้ำหรือ error เรื่อง unique (คุณสมบัตินี้เรียกว่า **idempotent**) ลงทะเบียนไว้ใน `prisma.config.ts` แล้วรันด้วย `npx prisma db seed`",
      )},
      { code: `// prisma.config.ts
export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: { path: "prisma/migrations", seed: "tsx prisma/seed.ts" },
  datasource: { url: env("DATABASE_URL") },
});`, lang: "ts" },
      { code: `// prisma/seed.ts
import { prisma } from "../src/db";

async function main() {
  const admin = await prisma.user.upsert({
    where: { email: "admin@x.dev" },
    update: {},                                   // already there: change nothing
    create: { email: "admin@x.dev", name: "Admin", role: "ADMIN" },
  });
  for (const name of ["db", "orm", "typescript"]) {
    await prisma.tag.upsert({ where: { name }, update: {}, create: { name } });
  }
  console.log("seeded admin", admin.id);
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(() => prisma.$disconnect());          // let the script exit`, lang: "ts" },
      { code: `npx prisma db seed
# Running seed command \`tsx prisma/seed.ts\` ...
# seeded admin 1

npx prisma migrate reset     # wipe the dev DB and re-apply migrations…
npx prisma db seed           # …then seed again`, lang: "bash" },
      { tip: L(
        "Scripts and seeds should call `prisma.$disconnect()` at the end so Node can exit. A long-running server doesn't need to; Prisma closes connections when the process stops.",
        "script และ seed ควรเรียก `prisma.$disconnect()` ตอนจบเพื่อให้ Node ปิดตัวได้ ส่วน server ที่รันยาวๆ ไม่ต้องเรียก Prisma จะปิด connection เองเมื่อ process หยุด",
      )},
      { h: L("One client per process", "client เดียวต่อ process") },
      { p: L(
        "Each `PrismaClient` opens its own **pool** of database connections. Create **one** client in a module and import it everywhere. Creating a client per request quickly runs the database out of connections (PostgreSQL allows about 100 by default).",
        "`PrismaClient` แต่ละตัวเปิด **pool** ของ connection กับ database เป็นของตัวเอง ให้สร้าง client **ตัวเดียว** ใน module หนึ่งแล้ว import ไปใช้ทุกที่ การสร้าง client ทุก request จะทำให้ connection ของ database หมดอย่างรวดเร็ว (PostgreSQL ยอมให้ราว 100 connection เป็นค่าเริ่มต้น)",
      )},
      { p: L(
        "In Next.js development there is a twist: hot reload re-runs your modules every time you save, so a plain `new PrismaClient()` creates a new pool on each save until the database refuses connections. The standard fix stores the client on `globalThis`, which survives reloads, in development only.",
        "ใน Next.js ตอนพัฒนามีเรื่องที่ต้องระวัง: hot reload รัน module ใหม่ทุกครั้งที่บันทึกไฟล์ ถ้าเขียน `new PrismaClient()` ตรงๆ จะได้ pool ใหม่ทุกครั้งที่บันทึก จนกว่า database จะไม่รับ connection อีก วิธีแก้มาตรฐานคือเก็บ client ไว้บน `globalThis` ซึ่งอยู่รอดข้ามการ reload โดยทำเฉพาะตอนพัฒนา",
      )},
      { code: `// src/lib/prisma.ts
import { PrismaClient } from "@/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

function createClient() {
  const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL! });
  return new PrismaClient({
    adapter,
    log: process.env.NODE_ENV === "development" ? ["query", "warn", "error"] : ["error"],
  });
}

export const prisma = globalForPrisma.prisma ?? createClient();
if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;`, lang: "ts" },
      { h: L("Using it in an Express API", "การใช้ใน Express API") },
      { code: `import express from "express";
import { Prisma } from "./generated/prisma/client";
import { prisma } from "./db";

const app = express();
app.use(express.json());

app.get("/users/:id", async (req, res) => {
  const user = await prisma.user.findUnique({
    where: { id: Number(req.params.id) },
    select: { id: true, name: true, posts: { select: { id: true, title: true } } },
  });
  if (!user) return res.status(404).json({ error: "Not found" });
  res.json(user);
});

app.post("/users", async (req, res) => {
  try {
    const user = await prisma.user.create({ data: { email: req.body.email, name: req.body.name } });
    res.status(201).json(user);
  } catch (e) {
    if (e instanceof Prisma.PrismaClientKnownRequestError && e.code === "P2002") {
      return res.status(409).json({ error: "Email already registered" });
    }
    throw e;
  }
});`, lang: "ts" },
      { h: L("Using it in Next.js", "การใช้ใน Next.js") },
      { p: L(
        "In the Next.js App Router, **Server Components** run only on the server, so they can query the database directly; no API route is needed. Mutations go in **Server Actions** (functions marked `\"use server\"`). Import the shared `prisma` from `lib/prisma.ts`. Never import Prisma into a Client Component (`\"use client\"`), because that code runs in the browser, which has no database access.",
        "ใน App Router ของ Next.js **Server Component** รันบน server เท่านั้น จึง query database ได้ตรงๆ ไม่ต้องมี API route ส่วนการแก้ข้อมูลใส่ไว้ใน **Server Action** (function ที่ทำเครื่องหมาย `\"use server\"`) ให้ import `prisma` ที่ใช้ร่วมกันจาก `lib/prisma.ts` ห้าม import Prisma ใน Client Component (`\"use client\"`) เพราะโค้ดนั้นรันใน browser ซึ่งเข้าถึง database ไม่ได้",
      )},
      { code: `// app/posts/page.tsx: a Server Component
import { prisma } from "@/lib/prisma";

export default async function PostsPage() {
  const posts = await prisma.post.findMany({
    where: { published: true },
    select: { id: true, title: true, author: { select: { name: true } } },
    orderBy: { id: "desc" },
  });
  return (
    <ul>
      {posts.map((p) => <li key={p.id}>{p.title} by {p.author.name}</li>)}
    </ul>
  );
}`, lang: "tsx" },
      { warn: L(
        "On serverless platforms (Vercel functions, AWS Lambda), many function instances may each open a connection pool. Use a connection pooler such as PgBouncer or your provider's pooled connection URL, and keep the pool small per instance.",
        "บน serverless platform (Vercel function, AWS Lambda) function หลาย instance อาจเปิด connection pool ของตัวเองทุกตัว ให้ใช้ connection pooler อย่าง PgBouncer หรือ URL แบบ pooled ของผู้ให้บริการ และตั้ง pool ให้เล็กต่อ instance",
      )},
      { summary: [
        L("Seed with `upsert` (idempotent); register `seed` in `prisma.config.ts`; run `prisma db seed`.", "seed ด้วย `upsert` (idempotent) ลงทะเบียน `seed` ใน `prisma.config.ts` แล้วรัน `prisma db seed`"),
        L("Scripts call `$disconnect()`; servers create one client per process and share it.", "script เรียก `$disconnect()` ส่วน server สร้าง client ตัวเดียวต่อ process แล้วใช้ร่วมกัน"),
        L("Next.js dev: keep the client on `globalThis` to survive hot reload.", "Next.js ตอนพัฒนา: เก็บ client ไว้บน `globalThis` ให้อยู่รอดจาก hot reload"),
        L("Query in Server Components and Server Actions, never in Client Components; map P2002/P2025 to 409/404.", "query ใน Server Component และ Server Action ห้ามทำใน Client Component และแปลง P2002/P2025 เป็น 409/404"),
      ]},
    ],
  },
];
