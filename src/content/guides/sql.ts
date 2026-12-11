import { L, type Lesson } from "../types";

const QUERY = L("Querying one table", "การดึงข้อมูลจากตารางเดียว");
const COMBINE = L("Combining and summarising", "การรวมและสรุปข้อมูล");
const DESIGN = L("Designing and changing data", "การออกแบบและแก้ไขข้อมูล");
const PROD = L("Speed, safety and interviews", "ความเร็ว ความปลอดภัย และการสัมภาษณ์");

export const lessons: Lesson[] = [
  {
    section: QUERY,
    title: L("SELECT and the order a query runs in", "SELECT และลำดับการทำงานของ query"),
    blocks: [
      { p: L(
        "SQL (Structured Query Language) is how you ask a **relational database** for data. A relational database stores data in **tables**. A table has named **columns** (like `name` or `salary`) and many **rows** (one per employee, one per order). In SQL you describe **what** you want, and the database works out **how** to get it. Almost every backend interview includes some SQL, either as a LeetCode-style database question or while you design a feature.",
        "SQL (Structured Query Language) คือวิธีขอข้อมูลจาก **database เชิงสัมพันธ์ (relational database)** database แบบนี้เก็บข้อมูลเป็น **ตาราง** ตารางหนึ่งมี **คอลัมน์** ที่มีชื่อ (เช่น `name` หรือ `salary`) และมีหลาย **แถว** (หนึ่งแถวต่อพนักงานหนึ่งคน หรือต่อ order หนึ่งรายการ) ใน SQL เราบอกว่าต้องการ **อะไร** แล้ว database หาวิธีเองว่า **จะได้มาอย่างไร** การสัมภาษณ์ backend แทบทุกที่มี SQL ทั้งในรูปโจทย์ database แบบ LeetCode หรือระหว่างออกแบบ feature",
      )},
      { h: L("The sample tables", "ตารางตัวอย่าง") },
      { p: L(
        "Most lessons in this track use the same small tables, so you can check every result by hand. Read them carefully once. Notice the empty cells: they are **NULL**, which means 'no value'. Ben has no bonus, Ada has no manager, and Fah has no department.",
        "บทส่วนใหญ่ใน track นี้ใช้ตารางเล็กๆ ชุดเดียวกัน จะได้ตรวจผลลัพธ์ทุกข้อด้วยมือได้ อ่านให้ละเอียดสักครั้ง สังเกตช่องที่ว่าง: มันคือ **NULL** แปลว่า 'ไม่มีค่า' Ben ไม่มีโบนัส Ada ไม่มีหัวหน้า และ Fah ไม่มีแผนก",
      )},
      { code: `employees
 id | name | dept_id | manager_id | salary | bonus | city
----+------+---------+------------+--------+-------+-----------
  1 | Ada  |       1 |            | 120000 | 10000 | Bangkok
  2 | Ben  |       1 |          1 |  90000 |       | Bangkok
  3 | Chai |       1 |          1 |  90000 |  5000 | Chiang Mai
  4 | Dao  |       2 |          1 |  70000 |       | Bangkok
  5 | Eve  |       2 |          4 |  50000 |  2000 | Phuket
  6 | Fah  |         |          1 |  60000 |     0 | Chiang Mai
  7 | Gun  |       2 |          4 |  75000 |       | Phuket

departments              users          orders
 id | name               id | name       id  | user_id | total | status   | created_at
----+-------------      ----+------     -----+---------+-------+----------+-----------
  1 | Engineering         1 | Ada        101 |       1 |   300 | paid     | 2025-01-05
  2 | Sales               2 | Ben        102 |       1 |   150 | refunded | 2025-01-07
  3 | Legal               3 | Chai       103 |       2 |   500 | paid     | 2025-01-07
                                         104 |       1 |   200 | paid     | 2025-01-08`, lang: "text" },
      { h: L("Your first SELECT", "SELECT แรก") },
      { p: L(
        "A query starts with `SELECT` (which columns you want) and `FROM` (which table). `WHERE` keeps only the rows that pass a condition. `ORDER BY` sorts the result; `DESC` means largest first, and a second column breaks ties. Let's follow one query step by step.",
        "query เริ่มด้วย `SELECT` (ต้องการคอลัมน์ไหน) และ `FROM` (จากตารางไหน) `WHERE` เก็บเฉพาะแถวที่ผ่านเงื่อนไข `ORDER BY` เรียงผลลัพธ์ `DESC` แปลว่าจากมากไปน้อย และคอลัมน์ที่สองใช้ตัดสินเมื่อค่าเท่ากัน ลองไล่ query หนึ่งทีละขั้น",
      )},
      { code: `SELECT name, salary
FROM employees
WHERE dept_id = 1
ORDER BY salary DESC, name;

-- 1. FROM employees         → start with all 7 rows
-- 2. WHERE dept_id = 1      → keep Ada, Ben, Chai (Fah's dept_id is NULL, so she is dropped too)
-- 3. SELECT name, salary    → keep only two columns
-- 4. ORDER BY salary DESC   → 120000 first; Ben and Chai tie at 90000, so sort them by name
--
--  name | salary
-- ------+--------
--  Ada  | 120000
--  Ben  |  90000
--  Chai |  90000`, lang: "sql" },
      { warn: L(
        "Without `ORDER BY`, the order of rows is **not guaranteed**. It may look sorted today and change tomorrow after an update or a new index. If the order matters, always write `ORDER BY`.",
        "ถ้าไม่มี `ORDER BY` ลำดับของแถว **ไม่มีการรับประกัน** วันนี้อาจดูเรียงอยู่ แต่พรุ่งนี้อาจเปลี่ยนหลังมีการ update หรือเพิ่ม index ถ้าลำดับสำคัญ ให้เขียน `ORDER BY` เสมอ",
      )},
      { h: L("Written order vs run order", "ลำดับที่เขียน vs ลำดับที่ทำงาน") },
      { p: L(
        "You write clauses in this order: `SELECT … FROM … WHERE … GROUP BY … HAVING … ORDER BY … LIMIT`. But the database processes them in a different order. First it gathers rows from the tables, then filters them, groups them, filters the groups, and only **then** computes the columns you asked for. Sorting and limiting come last. You will meet `GROUP BY` and `HAVING` in a later lesson; for now just remember where they sit.",
        "เราเขียน clause ตามลำดับนี้: `SELECT … FROM … WHERE … GROUP BY … HAVING … ORDER BY … LIMIT` แต่ database ประมวลผลคนละลำดับ เริ่มจากรวบรวมแถวจากตาราง จากนั้นกรอง จัดกลุ่ม กรองกลุ่ม แล้ว **จึง** คำนวณคอลัมน์ที่เราขอ ส่วนการเรียงและจำกัดจำนวนทำเป็นอย่างสุดท้าย `GROUP BY` และ `HAVING` จะได้เจอในบทต่อไป ตอนนี้แค่จำตำแหน่งของมันไว้",
      )},
      { code: `SELECT   name, salary        -- 5. compute the output columns and aliases
FROM     employees           -- 1. take the rows (and do the joins)
WHERE    dept_id = 1         -- 2. keep only matching rows
GROUP BY ...                 -- 3. form groups
HAVING   ...                 -- 4. keep only matching groups
ORDER BY salary DESC         -- 6. sort
LIMIT    10 OFFSET 20;       -- 7. take one page`, lang: "sql" },
      { p: L(
        "This order explains a very common error. An **alias** is a new name you give a column with `AS`, like `salary * 12 AS yearly`. Because `WHERE` runs before `SELECT`, the alias doesn't exist yet when `WHERE` runs. `ORDER BY` runs after `SELECT`, so it can use the alias.",
        "ลำดับนี้อธิบาย error ที่พบบ่อยมาก **alias** คือชื่อใหม่ที่ตั้งให้คอลัมน์ด้วย `AS` เช่น `salary * 12 AS yearly` เพราะ `WHERE` ทำงานก่อน `SELECT` alias จึงยังไม่มีตอนที่ `WHERE` ทำงาน ส่วน `ORDER BY` ทำงานหลัง `SELECT` จึงใช้ alias ได้",
      )},
      { code: `SELECT name, salary * 12 AS yearly FROM employees WHERE yearly > 1000000;
-- ERROR:  column "yearly" does not exist

SELECT name, salary * 12 AS yearly
FROM employees
WHERE salary * 12 > 1000000          -- repeat the expression instead
ORDER BY yearly DESC;                -- the alias is fine here
--  name |  yearly
-- ------+---------
--  Ada  | 1440000
--  Ben  | 1080000
--  Chai | 1080000`, lang: "sql" },
      { h: L("LIMIT and OFFSET", "LIMIT และ OFFSET") },
      { p: L(
        "`LIMIT n` keeps at most n rows. `OFFSET m` skips the first m rows before that. Together they make pages: page 3 with 10 rows per page is `LIMIT 10 OFFSET 20`. They run last, after sorting, so always combine them with `ORDER BY`.",
        "`LIMIT n` เก็บไม่เกิน n แถว `OFFSET m` ข้าม m แถวแรกก่อน ใช้ด้วยกันเพื่อแบ่งหน้า หน้า 3 ที่มีหน้าละ 10 แถวคือ `LIMIT 10 OFFSET 20` สองตัวนี้ทำงานสุดท้ายหลังการเรียง จึงต้องใช้คู่กับ `ORDER BY` เสมอ",
      )},
      { code: `SELECT name, salary FROM employees
ORDER BY salary DESC
LIMIT 3 OFFSET 1;        -- skip the top earner, then take 3
--  name | salary
-- ------+--------
--  Ben  |  90000
--  Chai |  90000
--  Gun  |  75000`, lang: "sql" },
      { h: L("Everyday filters", "ตัวกรองที่ใช้ทุกวัน") },
      { p: L(
        "`WHERE` takes any true/false condition. Combine conditions with `AND`, `OR` and `NOT`, and use parentheses when you mix `AND` with `OR`. `LIKE` matches text patterns: `%` means 'any number of characters (even zero)' and `_` means 'exactly one character'.",
        "`WHERE` รับเงื่อนไขที่เป็นจริง/เท็จอะไรก็ได้ รวมเงื่อนไขด้วย `AND`, `OR` และ `NOT` และใส่วงเล็บเมื่อผสม `AND` กับ `OR` `LIKE` ใช้จับคู่ pattern ของข้อความ: `%` แปลว่า 'ตัวอักษรอะไรก็ได้กี่ตัวก็ได้ (ศูนย์ตัวก็ได้)' และ `_` แปลว่า 'ตัวอักษรหนึ่งตัวพอดี'",
      )},
      { code: `SELECT DISTINCT city FROM employees;          -- unique values only
-- Bangkok, Chiang Mai, Phuket   (7 rows became 3)

SELECT name FROM employees WHERE name LIKE '_a%';
-- Dao, Fah     (any one letter, then 'a', then anything)

SELECT name FROM employees WHERE salary BETWEEN 60000 AND 75000;
-- Dao, Fah, Gun   (BETWEEN includes both ends)

SELECT name FROM employees WHERE city IN ('Phuket', 'Chiang Mai');
-- Chai, Eve, Fah, Gun

SELECT name FROM employees
WHERE city = 'Bangkok' AND (salary > 100000 OR bonus IS NULL);
-- Ada, Ben, Dao`, lang: "sql" },
      { warn: L(
        "In SQL, text values use **single quotes**: `'Bangkok'`. In Postgres, double quotes mean a **column or table name**, so `WHERE city = \"Bangkok\"` fails with `column \"Bangkok\" does not exist`.",
        "ใน SQL ค่าที่เป็นข้อความใช้ **เครื่องหมายคำพูดเดี่ยว**: `'Bangkok'` ใน Postgres เครื่องหมายคำพูดคู่หมายถึง **ชื่อคอลัมน์หรือตาราง** `WHERE city = \"Bangkok\"` จึง error ว่า `column \"Bangkok\" does not exist`",
      )},
      { h: L("CASE: if/else in a column", "CASE: if/else ในคอลัมน์") },
      { p: L(
        "`CASE` checks its `WHEN` conditions from top to bottom and returns the value of the **first** one that is true. If none match, it returns the `ELSE` value (or NULL if there is no `ELSE`). Because it stops at the first match, put the strictest condition first.",
        "`CASE` ตรวจเงื่อนไข `WHEN` จากบนลงล่าง แล้วคืนค่าของเงื่อนไข **แรก** ที่เป็นจริง ถ้าไม่มีอันไหนตรงเลยจะคืนค่าใน `ELSE` (หรือ NULL ถ้าไม่มี `ELSE`) เพราะมันหยุดที่ตัวแรกที่ตรง ให้เอาเงื่อนไขที่เข้มที่สุดไว้ก่อน",
      )},
      { code: `SELECT name, salary,
       CASE WHEN salary >= 100000 THEN 'senior'
            WHEN salary >= 70000  THEN 'mid'      -- only reached if the first is false
            ELSE 'junior'
       END AS band
FROM employees;
--  name | salary | band
-- ------+--------+--------
--  Ada  | 120000 | senior
--  Ben  |  90000 | mid
--  Chai |  90000 | mid
--  Dao  |  70000 | mid
--  Eve  |  50000 | junior
--  Fah  |  60000 | junior
--  Gun  |  75000 | mid`, lang: "sql" },
      { tip: L(
        "Practise with a real database in a few seconds: `sqlite3 test.db` opens a SQLite shell, or run Postgres with `docker run -e POSTGRES_PASSWORD=pw -p 5432:5432 postgres` and connect with `psql`. Typing the sample tables yourself and running each query is the fastest way to learn.",
        "ฝึกกับ database จริงได้ในไม่กี่วินาที: `sqlite3 test.db` เปิด shell ของ SQLite หรือรัน Postgres ด้วย `docker run -e POSTGRES_PASSWORD=pw -p 5432:5432 postgres` แล้วต่อด้วย `psql` การพิมพ์ตารางตัวอย่างเองแล้วรันทุก query คือวิธีเรียนที่เร็วที่สุด",
      )},
      { summary: [
        L("Run order: FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT.", "ลำดับการทำงาน: FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT"),
        L("Aliases can't be used in WHERE, but can in ORDER BY.", "ใช้ alias ใน WHERE ไม่ได้ แต่ใช้ใน ORDER BY ได้"),
        L("No ORDER BY means no guaranteed order; LIMIT/OFFSET need ORDER BY.", "ไม่มี ORDER BY = ไม่รับประกันลำดับ และ LIMIT/OFFSET ต้องใช้คู่กับ ORDER BY"),
        L("`%` = any characters, `_` = one character; text uses single quotes.", "`%` = ตัวอักษรกี่ตัวก็ได้, `_` = หนึ่งตัว และข้อความใช้เครื่องหมายคำพูดเดี่ยว"),
        L("CASE returns the first matching WHEN.", "CASE คืนค่าของ WHEN แรกที่ตรง"),
      ]},
    ],
  },
  {
    section: QUERY,
    title: L("NULL and three-valued logic", "NULL และตรรกะสามค่า"),
    blocks: [
      { p: L(
        "`NULL` causes more wrong answers in SQL than anything else, so it gets its own lesson. `NULL` does not mean zero or an empty string. It means **unknown** or **missing**. Ben's bonus is NULL: we don't know it. Fah's bonus is `0`: we know it, and it is zero. Those are different facts, and SQL treats them differently.",
        "`NULL` ทำให้ได้คำตอบผิดใน SQL มากกว่าเรื่องอื่นใด จึงได้บทของตัวเอง `NULL` ไม่ได้แปลว่าศูนย์หรือข้อความว่าง แต่แปลว่า **ไม่รู้ค่า** หรือ **ไม่มีข้อมูล** โบนัสของ Ben เป็น NULL คือเราไม่รู้ ส่วนโบนัสของ Fah เป็น `0` คือเรารู้และมันคือศูนย์ สองอย่างนี้เป็นข้อเท็จจริงคนละแบบ และ SQL ปฏิบัติต่อมันต่างกัน",
      )},
      { h: L("Three answers: true, false, unknown", "สามคำตอบ: จริง เท็จ และไม่รู้") },
      { p: L(
        "Most languages have two truth values. SQL has three: `TRUE`, `FALSE` and `UNKNOWN`. Any comparison with NULL gives UNKNOWN, because 'is an unknown number equal to 5?' has no answer. Even `NULL = NULL` is UNKNOWN: two unknown values are not known to be equal. The key rule: **`WHERE` keeps a row only when the condition is TRUE**. FALSE and UNKNOWN are both dropped.",
        "ภาษาส่วนใหญ่มีค่าความจริงสองค่า แต่ SQL มีสามค่า: `TRUE`, `FALSE` และ `UNKNOWN` การเปรียบเทียบอะไรกับ NULL ได้ UNKNOWN เสมอ เพราะคำถาม 'ตัวเลขที่ไม่รู้ค่าเท่ากับ 5 ไหม?' ไม่มีคำตอบ แม้แต่ `NULL = NULL` ก็ได้ UNKNOWN เพราะไม่รู้ว่าค่าที่ไม่รู้สองค่านั้นเท่ากันหรือไม่ กฎสำคัญคือ **`WHERE` เก็บแถวไว้เฉพาะเมื่อเงื่อนไขเป็น TRUE** ทั้ง FALSE และ UNKNOWN ถูกทิ้งหมด",
      )},
      { code: `5 = 5          → TRUE
5 = 3          → FALSE
5 = NULL       → UNKNOWN
NULL = NULL    → UNKNOWN
NULL <> 5      → UNKNOWN

AND / OR with UNKNOWN:
TRUE  AND UNKNOWN → UNKNOWN        TRUE  OR UNKNOWN → TRUE
FALSE AND UNKNOWN → FALSE          FALSE OR UNKNOWN → UNKNOWN
NOT UNKNOWN       → UNKNOWN`, lang: "text" },
      { p: L(
        "Now watch what that does to real queries on the employees table. The first query looks reasonable but returns nothing. The second asks for 'everyone whose bonus is not 5000', yet Ben, Dao and Gun are missing, because `NULL <> 5000` is UNKNOWN.",
        "ทีนี้ดูว่ามันส่งผลอย่างไรกับ query จริงบนตาราง employees query แรกดูสมเหตุสมผลแต่ไม่คืนอะไรเลย ส่วน query ที่สองขอ 'ทุกคนที่โบนัสไม่ใช่ 5000' แต่ Ben, Dao และ Gun หายไป เพราะ `NULL <> 5000` ได้ UNKNOWN",
      )},
      { code: `SELECT name FROM employees WHERE bonus = NULL;     -- 0 rows, always
SELECT name FROM employees WHERE bonus IS NULL;    -- Ben, Dao, Gun  ✔

SELECT name, bonus FROM employees WHERE bonus <> 5000;
--  name | bonus
-- ------+-------
--  Ada  | 10000
--  Eve  |  2000
--  Fah  |     0
-- Ben, Dao and Gun are missing!

-- to include them, say so explicitly:
SELECT name FROM employees WHERE bonus <> 5000 OR bonus IS NULL;`, lang: "sql" },
      { tip: L(
        "Postgres has `IS DISTINCT FROM`, a comparison that treats NULL like a normal value: `bonus IS DISTINCT FROM 5000` is TRUE for NULL bonuses. It is handy when comparing two columns that may both be NULL.",
        "Postgres มี `IS DISTINCT FROM` เป็นการเปรียบเทียบที่มอง NULL เหมือนค่าปกติ `bonus IS DISTINCT FROM 5000` เป็น TRUE สำหรับโบนัสที่เป็น NULL ใช้สะดวกเวลาเทียบสองคอลัมน์ที่อาจเป็น NULL ทั้งคู่",
      )},
      { h: L("NULL in arithmetic and COALESCE", "NULL ในการคำนวณ และ COALESCE") },
      { p: L(
        "Any arithmetic with NULL gives NULL: `90000 + NULL` is NULL, not 90000. So 'salary plus bonus' is empty for Ben, Dao and Gun. `COALESCE(a, b, ...)` returns its **first non-NULL argument**, so `COALESCE(bonus, 0)` means 'the bonus, or 0 if it's missing'.",
        "การคำนวณใดๆ กับ NULL ได้ NULL: `90000 + NULL` คือ NULL ไม่ใช่ 90000 ดังนั้น 'เงินเดือนบวกโบนัส' ของ Ben, Dao และ Gun จึงว่าง `COALESCE(a, b, ...)` คืน **argument ตัวแรกที่ไม่ใช่ NULL** ดังนั้น `COALESCE(bonus, 0)` แปลว่า 'โบนัส หรือ 0 ถ้าไม่มี'",
      )},
      { code: `SELECT name,
       salary + bonus              AS total,
       salary + COALESCE(bonus, 0) AS total_fixed
FROM employees;
--  name |  total | total_fixed
-- ------+--------+-------------
--  Ada  | 130000 |      130000
--  Ben  |        |       90000   ← NULL + anything = NULL
--  Chai |  95000 |       95000
--  Dao  |        |       70000
--  Eve  |  52000 |       52000
--  Fah  |  60000 |       60000
--  Gun  |        |       75000`, lang: "sql" },
      { p: L(
        "`NULLIF(a, b)` does the opposite: it returns NULL when `a` equals `b`. Its main use is avoiding division by zero: `x / NULLIF(y, 0)` gives NULL instead of an error when `y` is 0.",
        "`NULLIF(a, b)` ทำตรงข้าม: คืน NULL เมื่อ `a` เท่ากับ `b` ใช้บ่อยที่สุดเพื่อเลี่ยงการหารด้วยศูนย์ `x / NULLIF(y, 0)` ได้ NULL แทนที่จะ error เมื่อ `y` เป็น 0",
      )},
      { h: L("Aggregates skip NULL", "Aggregate ข้าม NULL") },
      { p: L(
        "`SUM`, `AVG`, `MIN`, `MAX` and `COUNT(column)` ignore NULLs. Only `COUNT(*)` counts every row. That changes averages: `AVG(bonus)` averages only the 4 known bonuses, while `AVG(COALESCE(bonus, 0))` treats missing bonuses as zero and divides by 7. Neither is 'right'; decide which question you are answering.",
        "`SUM`, `AVG`, `MIN`, `MAX` และ `COUNT(column)` ไม่สนใจ NULL มีแค่ `COUNT(*)` ที่นับทุกแถว เรื่องนี้ทำให้ค่าเฉลี่ยเปลี่ยน `AVG(bonus)` เฉลี่ยแค่โบนัส 4 ค่าที่รู้ ส่วน `AVG(COALESCE(bonus, 0))` มองโบนัสที่ไม่มีเป็นศูนย์แล้วหารด้วย 7 ไม่มีแบบไหน 'ถูก' ต้องตัดสินว่าเรากำลังตอบคำถามอะไร",
      )},
      { code: `SELECT COUNT(*)                AS people,        -- 7
       COUNT(bonus)            AS with_bonus,    -- 4  (Ben, Dao, Gun skipped)
       SUM(bonus)              AS total,         -- 17000
       AVG(bonus)              AS avg_known,     -- 4250     = 17000 / 4
       AVG(COALESCE(bonus, 0)) AS avg_all        -- 2428.57  = 17000 / 7
FROM employees;`, lang: "sql" },
      { h: L("The NOT IN trap", "กับดัก NOT IN") },
      { p: L(
        "Question: which departments have no employees? The answer is Legal. Here is a query that looks correct but returns **nothing**. Follow why, step by step.",
        "คำถาม: แผนกไหนไม่มีพนักงานเลย? คำตอบคือ Legal นี่คือ query ที่ดูถูกต้องแต่คืน **ไม่มีอะไรเลย** ลองไล่ดูทีละขั้นว่าทำไม",
      )},
      { code: `SELECT name FROM departments
WHERE id NOT IN (SELECT dept_id FROM employees);
-- 0 rows!

-- 1. The subquery returns: 1, 1, 1, 2, 2, NULL, 2      (Fah has no department)
-- 2. For Legal (id 3), NOT IN means:
--      3 <> 1 AND 3 <> 2 AND 3 <> NULL
--      TRUE   AND TRUE   AND UNKNOWN   → UNKNOWN
-- 3. WHERE drops UNKNOWN, so Legal is dropped. So is every other department.

-- Fix 1: NOT EXISTS (NULL-safe)
SELECT d.name FROM departments d
WHERE NOT EXISTS (SELECT 1 FROM employees e WHERE e.dept_id = d.id);
-- Legal

-- Fix 2: remove NULLs from the list
SELECT name FROM departments
WHERE id NOT IN (SELECT dept_id FROM employees WHERE dept_id IS NOT NULL);
-- Legal`, lang: "sql" },
      { warn: L(
        "`NOT IN (subquery)` returns **no rows at all** if the subquery produces even one NULL. Use `NOT EXISTS` by habit. Plain `IN` does not have this problem, because one TRUE is enough for `OR`.",
        "`NOT IN (subquery)` จะคืน **ไม่มีแถวเลย** ถ้า subquery มี NULL แม้แต่ตัวเดียว ให้ใช้ `NOT EXISTS` จนเป็นนิสัย ส่วน `IN` ธรรมดาไม่มีปัญหานี้ เพราะ `OR` ขอแค่ TRUE ตัวเดียวก็พอ",
      )},
      { h: L("Sorting and uniqueness with NULL", "การเรียงและความไม่ซ้ำกับ NULL") },
      { list: [
        L("**Sorting:** Postgres puts NULLs **last** in ascending order and first in descending order. SQLite and MySQL put them first in ascending order. Write `ORDER BY bonus NULLS LAST` (Postgres, SQLite) to be explicit.", "**การเรียง:** Postgres เอา NULL ไว้ **ท้าย** เมื่อเรียงจากน้อยไปมาก และไว้หน้าเมื่อเรียงจากมากไปน้อย ส่วน SQLite และ MySQL เอาไว้หน้าเมื่อเรียงจากน้อยไปมาก เขียน `ORDER BY bonus NULLS LAST` (Postgres, SQLite) ให้ชัดเจน"),
        L("**UNIQUE:** a UNIQUE column can hold many NULLs, because NULLs are not equal to each other. Postgres 15+ can forbid that with `UNIQUE NULLS NOT DISTINCT`.", "**UNIQUE:** คอลัมน์ UNIQUE เก็บ NULL ได้หลายแถว เพราะ NULL ไม่เท่ากัน Postgres 15 ขึ้นไปห้ามได้ด้วย `UNIQUE NULLS NOT DISTINCT`"),
        L("**GROUP BY and DISTINCT** do treat all NULLs as one group. That is the one place where NULLs count as 'the same'.", "**GROUP BY และ DISTINCT** มอง NULL ทั้งหมดเป็นกลุ่มเดียว นี่คือที่เดียวที่ NULL ถูกนับว่า 'เหมือนกัน'"),
        L("**Joins:** `ON a.x = b.x` never matches NULL to NULL, so rows with NULL keys never join.", "**Join:** `ON a.x = b.x` ไม่มีวันจับคู่ NULL กับ NULL แถวที่ key เป็น NULL จึงไม่ถูก join"),
      ]},
      { summary: [
        L("NULL means unknown. Comparisons with NULL are UNKNOWN, and WHERE keeps only TRUE.", "NULL แปลว่าไม่รู้ค่า การเปรียบเทียบกับ NULL ได้ UNKNOWN และ WHERE เก็บเฉพาะ TRUE"),
        L("Use `IS NULL` / `IS NOT NULL`, never `= NULL`.", "ใช้ `IS NULL` / `IS NOT NULL` ห้ามใช้ `= NULL`"),
        L("`x + NULL` is NULL; fix with `COALESCE(x, default)`. `NULLIF(y, 0)` avoids division by zero.", "`x + NULL` ได้ NULL แก้ด้วย `COALESCE(x, ค่าเริ่มต้น)` และ `NULLIF(y, 0)` ช่วยเลี่ยงการหารด้วยศูนย์"),
        L("Aggregates skip NULL except `COUNT(*)`.", "aggregate ข้าม NULL ยกเว้น `COUNT(*)`"),
        L("`NOT IN` with a NULL in the list returns nothing; use `NOT EXISTS`.", "`NOT IN` ที่ในรายการมี NULL จะไม่คืนอะไรเลย ให้ใช้ `NOT EXISTS`"),
      ]},
    ],
  },
  {
    section: COMBINE,
    title: L("Joins", "Join"),
    blocks: [
      { p: L(
        "Relational databases split data into separate tables to avoid duplication: users in one table, orders in another. They are linked by a **foreign key**: `orders.user_id` holds the `id` of a row in `users`. A **join** puts them back together for a query. The type of join decides what happens to rows that have **no partner** on the other side, and choosing the wrong one is the most common SQL bug.",
        "database เชิงสัมพันธ์แยกข้อมูลเป็นหลายตารางเพื่อเลี่ยงการซ้ำ เช่น user อยู่ตารางหนึ่ง order อยู่อีกตาราง เชื่อมกันด้วย **foreign key**: `orders.user_id` เก็บ `id` ของแถวในตาราง `users` **join** ประกอบมันกลับเข้าด้วยกันเพื่อ query ชนิดของ join เป็นตัวกำหนดว่าแถวที่ **ไม่มีคู่** อีกฝั่งจะเป็นอย่างไร และการเลือกผิดคือบั๊ก SQL ที่พบบ่อยที่สุด",
      )},
      { p: L(
        "Look at the sample data again: Ada has three orders (101, 102, 104), Ben has one (103), and Chai has none. Keep Chai in mind; he is the test for every join below.",
        "ดูข้อมูลตัวอย่างอีกครั้ง: Ada มี 3 order (101, 102, 104), Ben มี 1 order (103) และ Chai ไม่มีเลย จำ Chai ไว้ เขาคือตัวทดสอบของทุก join ด้านล่าง",
      )},
      { h: L("INNER JOIN: only matches", "INNER JOIN: เฉพาะที่ตรงกัน") },
      { p: L(
        "Think of a join like this: for every pair of (user row, order row), check the `ON` condition, and keep the pair if it is TRUE. An **inner join** keeps only those matched pairs. A user with no orders has no pair, so Chai disappears. Writing plain `JOIN` means INNER. Short aliases (`u`, `o`) keep column names readable.",
        "ลองคิดถึง join แบบนี้: สำหรับทุกคู่ของ (แถว user, แถว order) ให้ตรวจเงื่อนไขใน `ON` แล้วเก็บคู่นั้นถ้าเป็น TRUE **inner join** เก็บเฉพาะคู่ที่ตรงกันเท่านั้น user ที่ไม่มี order ก็ไม่มีคู่ Chai จึงหายไป การเขียน `JOIN` เฉยๆ หมายถึง INNER และ alias สั้นๆ (`u`, `o`) ช่วยให้ชื่อคอลัมน์อ่านง่าย",
      )},
      { code: `SELECT u.name, o.id AS order_id, o.total
FROM users u
JOIN orders o ON o.user_id = u.id
ORDER BY o.id;
--  name | order_id | total
-- ------+----------+-------
--  Ada  |      101 |   300
--  Ada  |      102 |   150
--  Ben  |      103 |   500
--  Ada  |      104 |   200
-- Ada appears 3 times (one per order). Chai is gone: no matching order.`, lang: "sql" },
      { h: L("LEFT JOIN: keep everything on the left", "LEFT JOIN: เก็บทุกแถวทางซ้าย") },
      { p: L(
        "A **left join** keeps **every** row from the left table (the one after `FROM`). Where a left row has no match, it still appears once, with the right-side columns filled with NULL. Use it whenever the question says 'all users, with their orders if they have any'.",
        "**left join** เก็บ **ทุก** แถวจากตารางซ้าย (ตารางหลัง `FROM`) ถ้าแถวซ้ายไม่มีคู่ ก็ยังปรากฏหนึ่งครั้ง โดยคอลัมน์ฝั่งขวาเป็น NULL ใช้เมื่อโจทย์บอกว่า 'user ทุกคน พร้อม order ถ้ามี'",
      )},
      { code: `SELECT u.name, o.id AS order_id, o.total
FROM users u
LEFT JOIN orders o ON o.user_id = u.id
ORDER BY u.id, o.id;
--  name | order_id | total
-- ------+----------+-------
--  Ada  |      101 |   300
--  Ada  |      102 |   150
--  Ada  |      104 |   200
--  Ben  |      103 |   500
--  Chai |          |          ← kept, with NULLs`, lang: "sql" },
      { p: L(
        "That NULL lets you find rows with **no** match, called an **anti-join**: left join, then keep only the rows where a right-side column that can never be NULL in a real match (like its primary key) is NULL.",
        "NULL ตรงนั้นทำให้หาแถวที่ **ไม่มี** คู่ได้ เรียกว่า **anti-join**: left join แล้วเก็บเฉพาะแถวที่คอลัมน์ฝั่งขวาซึ่งไม่มีทางเป็น NULL ในคู่จริง (เช่น primary key ของมัน) เป็น NULL",
      )},
      { code: `-- users who have never ordered
SELECT u.name
FROM users u
LEFT JOIN orders o ON o.user_id = u.id
WHERE o.id IS NULL;
-- Chai`, lang: "sql" },
      { h: L("ON vs WHERE in a LEFT JOIN", "ON vs WHERE ใน LEFT JOIN") },
      { p: L(
        "Question: 'all users, with their **paid** orders'. Where you put `status = 'paid'` changes the answer. In `WHERE`, the filter runs **after** the join, and Chai's NULL status fails the test, so he vanishes. In `ON`, the filter is part of the matching, so Chai simply has no matching paid order and is kept with NULLs.",
        "คำถาม: 'user ทุกคน พร้อม order ที่ **จ่ายแล้ว**' ตำแหน่งที่ใส่ `status = 'paid'` ทำให้คำตอบต่างกัน ถ้าใส่ใน `WHERE` ตัวกรองทำงาน **หลัง** join และ status ที่เป็น NULL ของ Chai ไม่ผ่าน เขาจึงหายไป ถ้าใส่ใน `ON` ตัวกรองเป็นส่วนหนึ่งของการจับคู่ Chai แค่ไม่มี order จ่ายแล้วที่ตรงกัน จึงยังอยู่พร้อม NULL",
      )},
      { code: `-- condition in WHERE: Chai disappears (acts like an INNER JOIN)
SELECT u.name, o.id FROM users u
LEFT JOIN orders o ON o.user_id = u.id
WHERE o.status = 'paid';
-- Ada 101 · Ada 104 · Ben 103

-- condition in ON: Chai stays
SELECT u.name, o.id FROM users u
LEFT JOIN orders o ON o.user_id = u.id AND o.status = 'paid';
-- Ada 101 · Ada 104 · Ben 103 · Chai NULL`, lang: "sql" },
      { warn: L(
        "A filter on the right table in `WHERE` silently turns a LEFT JOIN into an INNER JOIN. If you want to keep unmatched left rows, the right-table condition belongs in `ON`.",
        "ตัวกรองของตารางขวาที่อยู่ใน `WHERE` จะเปลี่ยน LEFT JOIN เป็น INNER JOIN แบบเงียบๆ ถ้าต้องการเก็บแถวซ้ายที่ไม่มีคู่ เงื่อนไขของตารางขวาต้องอยู่ใน `ON`",
      )},
      { h: L("Self joins", "Self join") },
      { p: L(
        "A table can join to itself. This is how you handle a hierarchy stored in one table, such as `employees.manager_id`, which points at another employee. Give the two copies different aliases (`e` for the employee, `m` for the manager) so the database knows which copy you mean.",
        "ตาราง join กับตัวเองได้ เป็นวิธีจัดการลำดับชั้นที่เก็บในตารางเดียว เช่น `employees.manager_id` ที่ชี้ไปที่พนักงานอีกคน ตั้ง alias ให้สองสำเนาต่างกัน (`e` สำหรับพนักงาน, `m` สำหรับหัวหน้า) เพื่อให้ database รู้ว่าหมายถึงสำเนาไหน",
      )},
      { code: `SELECT e.name AS employee, m.name AS manager
FROM employees e
LEFT JOIN employees m ON m.id = e.manager_id;   -- LEFT so Ada (no manager) still shows
--  employee | manager
-- ----------+---------
--  Ada      |
--  Ben      | Ada
--  Chai     | Ada
--  Dao      | Ada
--  Eve      | Dao
--  Fah      | Ada
--  Gun      | Dao`, lang: "sql" },
      { h: L("FULL OUTER and CROSS JOIN", "FULL OUTER และ CROSS JOIN") },
      { p: L(
        "A **FULL OUTER JOIN** keeps unmatched rows from **both** sides. Joining employees with departments shows Fah (no department) and Legal (no employees) in one result. A **CROSS JOIN** pairs every row with every row: 3 users × 4 orders = 12 rows. It is occasionally useful for generating combinations, such as every user × every day. **RIGHT JOIN** is a left join with the tables swapped; people usually rewrite it as a LEFT JOIN.",
        "**FULL OUTER JOIN** เก็บแถวที่ไม่มีคู่จาก **ทั้งสอง** ฝั่ง การ join employees กับ departments จะเห็นทั้ง Fah (ไม่มีแผนก) และ Legal (ไม่มีพนักงาน) ในผลลัพธ์เดียว **CROSS JOIN** จับคู่ทุกแถวกับทุกแถว: 3 user × 4 order = 12 แถว บางครั้งใช้สร้างทุกการผสม เช่น ทุก user × ทุกวัน ส่วน **RIGHT JOIN** คือ left join ที่สลับตาราง คนส่วนใหญ่เขียนใหม่เป็น LEFT JOIN",
      )},
      { code: `SELECT e.name, d.name AS dept
FROM employees e
FULL OUTER JOIN departments d ON d.id = e.dept_id;
--  name | dept
-- ------+-------------
--  Ada  | Engineering
--  Ben  | Engineering
--  Chai | Engineering
--  Dao  | Sales
--  Eve  | Sales
--  Fah  |                 ← employee with no department
--  Gun  | Sales
--       | Legal           ← department with no employee`, lang: "sql" },
      { h: L("Joins multiply rows", "Join ทำให้แถวเพิ่มขึ้น") },
      { p: L(
        "Joining a **one-to-many** table repeats the 'one' side once per match. That is fine until you join **two** one-to-many tables at once. Suppose Ada also has 2 rows in an `addresses` table. Joining users → orders → addresses gives 3 × 2 = 6 rows for Ada, and every order total is counted twice.",
        "การ join กับตารางแบบ **one-to-many** จะทำให้ฝั่ง 'one' ซ้ำหนึ่งครั้งต่อคู่ที่ตรงกัน ไม่มีปัญหาจนกว่าจะ join ตาราง one-to-many **สองตาราง** พร้อมกัน สมมติ Ada มี 2 แถวในตาราง `addresses` ด้วย การ join users → orders → addresses ได้ 3 × 2 = 6 แถวสำหรับ Ada และยอด order ทุกตัวถูกนับซ้ำสองครั้ง",
      )},
      { code: `SELECT u.name, SUM(o.total) AS spent
FROM users u
JOIN orders o    ON o.user_id = u.id
JOIN addresses a ON a.user_id = u.id     -- Ada has 2 addresses
GROUP BY u.name;
-- Ada | 1300      ← wrong! Her real total is 300 + 150 + 200 = 650`, lang: "sql" },
      { tip: L(
        "If a `SUM` or `COUNT` after a join looks too big, this is almost always why. Aggregate each child table in a subquery or CTE first (one row per user), then join the small results.",
        "ถ้า `SUM` หรือ `COUNT` หลัง join ดูใหญ่เกินจริง สาเหตุแทบทุกครั้งคือเรื่องนี้ ให้ aggregate ตารางลูกแต่ละตัวใน subquery หรือ CTE ก่อน (หนึ่งแถวต่อ user) แล้วค่อย join ผลลัพธ์ที่เล็กแล้ว",
      )},
      { summary: [
        L("INNER = only matches; LEFT = every left row, NULLs where nothing matches; FULL = unmatched from both sides.", "INNER = เฉพาะที่ตรงกัน, LEFT = ทุกแถวซ้ายและเป็น NULL ถ้าไม่มีคู่, FULL = แถวที่ไม่มีคู่จากทั้งสองฝั่ง"),
        L("Anti-join: LEFT JOIN … WHERE right.id IS NULL.", "anti-join: LEFT JOIN … WHERE right.id IS NULL"),
        L("Right-table filters belong in ON if you want to keep unmatched rows.", "ถ้าต้องการเก็บแถวที่ไม่มีคู่ เงื่อนไขของตารางขวาต้องอยู่ใน ON"),
        L("Self join = two aliases of the same table.", "self join = alias สองชื่อของตารางเดียวกัน"),
        L("Joining two one-to-many tables multiplies rows; aggregate first.", "การ join ตาราง one-to-many สองตารางทำให้แถวคูณกัน ให้ aggregate ก่อน"),
      ]},
    ],
  },
  {
    section: COMBINE,
    title: L("Aggregates, GROUP BY and HAVING", "Aggregate, GROUP BY และ HAVING"),
    blocks: [
      { p: L(
        "Questions like 'how many orders per day?' or 'average salary per department?' need you to collapse many rows into a summary. **Aggregate functions** (`COUNT`, `SUM`, `AVG`, `MIN`, `MAX`) do the summarising: they take many values and return one. `GROUP BY` decides what each summary row represents.",
        "คำถามอย่าง 'มี order กี่ตัวต่อวัน?' หรือ 'เงินเดือนเฉลี่ยของแต่ละแผนก?' ต้องยุบหลายแถวเป็นสรุป **aggregate function** (`COUNT`, `SUM`, `AVG`, `MIN`, `MAX`) ทำหน้าที่สรุป: รับหลายค่าแล้วคืนค่าเดียว ส่วน `GROUP BY` กำหนดว่าแถวสรุปแต่ละแถวหมายถึงอะไร",
      )},
      { h: L("Aggregates over the whole table", "Aggregate ทั้งตาราง") },
      { p: L(
        "Without `GROUP BY`, an aggregate turns the whole table into **one** row. Note the three kinds of `COUNT`: `COUNT(*)` counts rows, `COUNT(col)` counts rows where that column is **not NULL**, and `COUNT(DISTINCT col)` counts different values.",
        "ถ้าไม่มี `GROUP BY` aggregate จะเปลี่ยนทั้งตารางเป็น **แถวเดียว** ให้สังเกต `COUNT` สามแบบ: `COUNT(*)` นับแถว, `COUNT(col)` นับแถวที่คอลัมน์นั้น **ไม่เป็น NULL** และ `COUNT(DISTINCT col)` นับค่าที่ไม่ซ้ำกัน",
      )},
      { code: `SELECT COUNT(*)             AS people,         -- 7
       COUNT(manager_id)    AS with_manager,   -- 6  (Ada has none)
       COUNT(DISTINCT city) AS cities,         -- 3
       MAX(salary)          AS top,            -- 120000
       MIN(salary)          AS lowest          -- 50000
FROM employees;`, lang: "sql" },
      { h: L("GROUP BY: one row per group, step by step", "GROUP BY: หนึ่งแถวต่อกลุ่ม ทีละขั้น") },
      { p: L(
        "`GROUP BY dept_id` sorts rows into **buckets** by their `dept_id`. Every aggregate is then computed separately for each bucket, and each bucket becomes one output row. Follow it on the employees table:",
        "`GROUP BY dept_id` แยกแถวลง **ถัง** ตามค่า `dept_id` จากนั้น aggregate ทุกตัวคำนวณแยกตามถัง และแต่ละถังกลายเป็นแถวผลลัพธ์หนึ่งแถว ลองไล่บนตาราง employees:",
      )},
      { code: `SELECT dept_id, COUNT(*) AS people, AVG(salary) AS avg_salary, MAX(salary) AS top
FROM employees
GROUP BY dept_id
ORDER BY dept_id;

-- Step 1: buckets
--   dept_id 1    → Ada 120000, Ben 90000, Chai 90000
--   dept_id 2    → Dao 70000, Eve 50000, Gun 75000
--   dept_id NULL → Fah 60000          (all NULLs share one bucket)
-- Step 2: one row per bucket
--  dept_id | people | avg_salary |   top
-- ---------+--------+------------+--------
--        1 |      3 |     100000 | 120000
--        2 |      3 |      65000 |  75000
--          |      1 |      60000 |  60000   ← Postgres sorts NULL last`, lang: "sql" },
      { warn: L(
        "Every column in `SELECT` must be either in `GROUP BY` or inside an aggregate. `SELECT dept_id, name, COUNT(*) … GROUP BY dept_id` fails in Postgres with `column \"employees.name\" must appear in the GROUP BY clause or be used in an aggregate function`. Each department has three names, so which one should it show? (MySQL and SQLite may quietly pick one at random. Don't rely on that.)",
        "ทุกคอลัมน์ใน `SELECT` ต้องอยู่ใน `GROUP BY` หรืออยู่ใน aggregate `SELECT dept_id, name, COUNT(*) … GROUP BY dept_id` จะ error ใน Postgres ว่า `column \"employees.name\" must appear in the GROUP BY clause or be used in an aggregate function` เพราะแต่ละแผนกมีสามชื่อ แล้วจะให้แสดงชื่อไหน? (MySQL และ SQLite อาจเลือกมาสักชื่อแบบเงียบๆ อย่าพึ่งพาพฤติกรรมนั้น)",
      )},
      { p: L(
        "You can group by an expression, too. For example, orders per day, or per month with `date_trunc('month', created_at)` in Postgres.",
        "group ตาม expression ก็ได้ เช่น order ต่อวัน หรือต่อเดือนด้วย `date_trunc('month', created_at)` ใน Postgres",
      )},
      { code: `SELECT created_at AS day, COUNT(*) AS orders, SUM(total) AS revenue
FROM orders
GROUP BY created_at
ORDER BY day;
--     day     | orders | revenue
-- ------------+--------+---------
--  2025-01-05 |      1 |     300
--  2025-01-07 |      2 |     650
--  2025-01-08 |      1 |     200`, lang: "sql" },
      { h: L("WHERE vs HAVING", "WHERE vs HAVING") },
      { p: L(
        "Both filter, but at different moments. `WHERE` filters **rows** before grouping, so it can't see aggregates. `HAVING` filters **groups** after grouping, so it can. Follow this query: first WHERE removes Eve (50000), then grouping happens, then HAVING keeps only buckets with at least 2 people, which removes the NULL bucket (only Fah).",
        "ทั้งสองใช้กรอง แต่ต่างจังหวะกัน `WHERE` กรอง **แถว** ก่อนจัดกลุ่ม จึงมองไม่เห็น aggregate ส่วน `HAVING` กรอง **กลุ่ม** หลังจัดกลุ่ม จึงใช้ aggregate ได้ ลองไล่ query นี้: WHERE ตัด Eve (50000) ออกก่อน จากนั้นจัดกลุ่ม แล้ว HAVING เก็บเฉพาะถังที่มีอย่างน้อย 2 คน ซึ่งตัดถัง NULL (มีแค่ Fah) ออก",
      )},
      { code: `SELECT dept_id, COUNT(*) AS people
FROM employees
WHERE salary >= 60000        -- rows: drop Eve
GROUP BY dept_id             -- buckets: 1 → 3 people, 2 → 2 people, NULL → 1 person
HAVING COUNT(*) >= 2;        -- groups: drop the NULL bucket
--  dept_id | people
-- ---------+--------
--        1 |      3
--        2 |      2`, lang: "sql" },
      { tip: L(
        "Filter rows with WHERE whenever possible. Less data to group means a faster query. Use HAVING only for conditions on aggregates like `COUNT(*)` or `SUM(total)`.",
        "ถ้าเป็นไปได้ให้กรองแถวด้วย WHERE เพราะข้อมูลที่ต้องจัดกลุ่มน้อยลง query ก็เร็วขึ้น ใช้ HAVING เฉพาะเงื่อนไขที่เป็น aggregate เช่น `COUNT(*)` หรือ `SUM(total)`",
      )},
      { h: L("COUNT after a LEFT JOIN", "COUNT หลัง LEFT JOIN") },
      { p: L(
        "'How many orders does each user have, including zero?' needs a LEFT JOIN and **`COUNT(o.id)`**, not `COUNT(*)`. Chai's row exists after the join (with NULLs), so `COUNT(*)` counts it as 1. `COUNT(o.id)` skips the NULL and correctly gives 0.",
        "'user แต่ละคนมีกี่ order รวมคนที่มีศูนย์ด้วย?' ต้องใช้ LEFT JOIN และ **`COUNT(o.id)`** ไม่ใช่ `COUNT(*)` แถวของ Chai มีอยู่หลัง join (พร้อม NULL) `COUNT(*)` จึงนับเป็น 1 ส่วน `COUNT(o.id)` ข้าม NULL และได้ 0 อย่างถูกต้อง",
      )},
      { code: `SELECT u.name, COUNT(o.id) AS orders, COUNT(*) AS wrong, SUM(o.total) AS spent
FROM users u
LEFT JOIN orders o ON o.user_id = u.id
GROUP BY u.id, u.name;
--  name | orders | wrong | spent
-- ------+--------+-------+-------
--  Ada  |      3 |     3 |   650
--  Ben  |      1 |     1 |   500
--  Chai |      0 |     1 |          ← SUM of nothing is NULL; use COALESCE(SUM(...), 0)`, lang: "sql" },
      { h: L("Counting with conditions", "การนับแบบมีเงื่อนไข") },
      { p: L(
        "To count several categories in one pass, instead of running one query per category, put a `CASE` inside `SUM`. Each row adds 1 to the counter whose condition it matches. Postgres (and SQLite) also have a cleaner `FILTER` clause.",
        "ถ้าจะนับหลายประเภทในรอบเดียวแทนการ query ทีละประเภท ให้ใส่ `CASE` ไว้ใน `SUM` แต่ละแถวบวก 1 ให้ตัวนับที่เงื่อนไขตรง ส่วน Postgres (และ SQLite) ยังมี clause `FILTER` ที่อ่านง่ายกว่า",
      )},
      { code: `SELECT SUM(CASE WHEN status = 'paid'     THEN 1 ELSE 0 END) AS paid,         -- 3
       SUM(CASE WHEN status = 'refunded' THEN 1 ELSE 0 END) AS refunded,     -- 1
       SUM(total) FILTER (WHERE status = 'paid')            AS paid_total    -- 1000
FROM orders;`, lang: "sql" },
      { summary: [
        L("`COUNT(*)` counts rows; `COUNT(col)` skips NULLs; `COUNT(DISTINCT col)` counts unique values.", "`COUNT(*)` นับแถว, `COUNT(col)` ข้าม NULL, `COUNT(DISTINCT col)` นับค่าไม่ซ้ำ"),
        L("GROUP BY makes buckets; each bucket becomes one row; all NULLs share one bucket.", "GROUP BY สร้างถัง แต่ละถังกลายเป็นหนึ่งแถว และ NULL ทั้งหมดอยู่ถังเดียวกัน"),
        L("Non-aggregated SELECT columns must appear in GROUP BY.", "คอลัมน์ใน SELECT ที่ไม่ได้ aggregate ต้องอยู่ใน GROUP BY"),
        L("WHERE filters rows before grouping; HAVING filters groups after.", "WHERE กรองแถวก่อนจัดกลุ่ม ส่วน HAVING กรองกลุ่มหลังจัดกลุ่ม"),
        L("After a LEFT JOIN, count a right-side column, not `*`.", "หลัง LEFT JOIN ให้นับคอลัมน์ฝั่งขวา ไม่ใช่ `*`"),
      ]},
    ],
  },
  {
    section: COMBINE,
    title: L("Subqueries, CTEs and set operations", "Subquery, CTE และ set operation"),
    blocks: [
      { p: L(
        "Many questions need two steps: first compute something (an average, a list of IDs), then use it. You can nest the first step inside the second as a **subquery** (a query inside parentheses), or name it up front as a **CTE** (common table expression). This lesson covers the kinds of subqueries, `EXISTS`, CTEs, recursive CTEs for tree data, and the set operations `UNION`, `INTERSECT` and `EXCEPT`.",
        "คำถามหลายข้อต้องใช้สองขั้นตอน: คำนวณบางอย่างก่อน (ค่าเฉลี่ย, รายการ ID) แล้วจึงนำไปใช้ เราซ้อนขั้นแรกไว้ในขั้นที่สองเป็น **subquery** (query ที่อยู่ในวงเล็บ) หรือตั้งชื่อไว้ข้างหน้าเป็น **CTE** (common table expression) ก็ได้ บทนี้สอน subquery แบบต่างๆ, `EXISTS`, CTE, recursive CTE สำหรับข้อมูลแบบ tree และ set operation `UNION`, `INTERSECT` และ `EXCEPT`",
      )},
      { h: L("Scalar subqueries", "Scalar subquery") },
      { p: L(
        "A **scalar** subquery returns exactly one value (one row, one column), so it can be used anywhere a single value fits. Here the database runs the inner query once (the company average is 79285.71), then compares every employee with that number.",
        "subquery แบบ **scalar** คืนค่าเดียวพอดี (หนึ่งแถว หนึ่งคอลัมน์) จึงใช้ได้ทุกที่ที่ใส่ค่าเดียวได้ ตัวอย่างนี้ database รัน query ด้านในครั้งเดียว (ค่าเฉลี่ยของบริษัทคือ 79285.71) แล้วเทียบพนักงานทุกคนกับตัวเลขนั้น",
      )},
      { code: `SELECT name, salary
FROM employees
WHERE salary > (SELECT AVG(salary) FROM employees);   -- inner query → 79285.71
--  name | salary
-- ------+--------
--  Ada  | 120000
--  Ben  |  90000
--  Chai |  90000`, lang: "sql" },
      { warn: L(
        "If a subquery used with `=` or `>` returns more than one row, Postgres stops with `more than one row returned by a subquery used as an expression`. Use `IN` for a list of values.",
        "ถ้า subquery ที่ใช้กับ `=` หรือ `>` คืนมากกว่าหนึ่งแถว Postgres จะหยุดด้วย error `more than one row returned by a subquery used as an expression` ถ้าเป็นรายการค่าให้ใช้ `IN`",
      )},
      { h: L("Correlated subqueries", "Correlated subquery") },
      { p: L(
        "A **correlated** subquery refers to a column of the outer row (`e.dept_id`), so conceptually it is re-run for each outer row. This one compares each employee with **their own** department's average: Engineering averages 100000 and Sales 65000. Fah is missing because `dept_id = NULL` matches nothing, so her average is NULL and the comparison is UNKNOWN.",
        "subquery แบบ **correlated** อ้างถึงคอลัมน์ของแถวด้านนอก (`e.dept_id`) จึงเหมือนถูกรันใหม่ทุกแถวด้านนอก ตัวอย่างนี้เทียบพนักงานแต่ละคนกับค่าเฉลี่ยของแผนก **ของเขาเอง**: Engineering เฉลี่ย 100000 และ Sales เฉลี่ย 65000 Fah หายไปเพราะ `dept_id = NULL` ไม่ตรงกับอะไรเลย ค่าเฉลี่ยของเธอจึงเป็น NULL และการเทียบได้ UNKNOWN",
      )},
      { code: `SELECT e.name, e.dept_id, e.salary
FROM employees e
WHERE e.salary > (
  SELECT AVG(salary) FROM employees WHERE dept_id = e.dept_id
);
--  name | dept_id | salary
-- ------+---------+--------
--  Ada  |       1 | 120000     (> 100000)
--  Dao  |       2 |  70000     (> 65000)
--  Gun  |       2 |  75000     (> 65000)`, lang: "sql" },
      { h: L("IN and EXISTS", "IN และ EXISTS") },
      { p: L(
        "`IN (subquery)` checks whether a value appears in the list the subquery returns. `EXISTS (subquery)` asks 'is there at least one matching row?' It stops at the first match and handles NULLs correctly, so it is the safest way to write 'has some' (`EXISTS`) or 'has none' (`NOT EXISTS`). The `SELECT 1` inside doesn't matter; only whether a row exists does.",
        "`IN (subquery)` เช็กว่าค่าหนึ่งอยู่ในรายการที่ subquery คืนมาหรือไม่ ส่วน `EXISTS (subquery)` ถามว่า 'มีแถวที่ตรงอย่างน้อยหนึ่งแถวไหม?' มันหยุดทันทีที่เจอตัวแรกและจัดการ NULL ได้ถูกต้อง จึงเป็นวิธีที่ปลอดภัยที่สุดในการเขียน 'มีบ้าง' (`EXISTS`) หรือ 'ไม่มีเลย' (`NOT EXISTS`) ส่วน `SELECT 1` ข้างในไม่มีความหมาย สำคัญแค่ว่ามีแถวหรือไม่",
      )},
      { code: `-- users with at least one paid order
SELECT u.name FROM users u
WHERE u.id IN (SELECT user_id FROM orders WHERE status = 'paid');
-- Ada, Ben

SELECT u.name FROM users u
WHERE EXISTS (
  SELECT 1 FROM orders o WHERE o.user_id = u.id AND o.status = 'paid'
);
-- Ada, Ben   (same answer; Ada appears once even though she has 2 paid orders)`, lang: "sql" },
      { tip: L(
        "`EXISTS` never duplicates rows, but a JOIN does: joining users to their paid orders gives Ada twice. When you only want to know whether related rows exist, prefer `EXISTS` (a **semi-join**) over `JOIN` + `DISTINCT`.",
        "`EXISTS` ไม่ทำให้แถวซ้ำ แต่ JOIN ทำ: การ join user กับ order ที่จ่ายแล้วได้ Ada สองครั้ง ถ้าแค่อยากรู้ว่ามีแถวที่เกี่ยวข้องหรือไม่ ให้ใช้ `EXISTS` (เรียกว่า **semi-join**) แทน `JOIN` + `DISTINCT`",
      )},
      { h: L("Subqueries in FROM", "Subquery ใน FROM") },
      { p: L(
        "A subquery in `FROM` (a **derived table**) acts like a temporary table. It must have an alias. This is how you aggregate first and then join, which avoids the row multiplication problem from the joins lesson.",
        "subquery ใน `FROM` (เรียกว่า **derived table**) ทำตัวเหมือนตารางชั่วคราว ต้องตั้ง alias ให้มันเสมอ นี่คือวิธี aggregate ก่อนแล้วค่อย join ซึ่งเลี่ยงปัญหาแถวคูณกันจากบท join ได้",
      )},
      { code: `SELECT u.name, t.spent
FROM users u
JOIN (SELECT user_id, SUM(total) AS spent
      FROM orders GROUP BY user_id) t       -- one row per user
  ON t.user_id = u.id;
-- Ada 650 · Ben 500`, lang: "sql" },
      { h: L("CTEs: name each step", "CTE: ตั้งชื่อให้แต่ละขั้น") },
      { p: L(
        "A CTE starts with `WITH name AS (...)` and then behaves like a temporary table for the rest of the query. You can define several, separated by commas, and each can use the ones before it. The query reads top to bottom as a list of steps, which is much easier to follow and debug than subqueries nested three levels deep. This CTE gives the same answer as the correlated subquery above.",
        "CTE เริ่มด้วย `WITH name AS (...)` แล้วทำตัวเหมือนตารางชั่วคราวสำหรับส่วนที่เหลือของ query ประกาศได้หลายตัวคั่นด้วย comma และแต่ละตัวใช้ตัวก่อนหน้าได้ query จึงอ่านจากบนลงล่างเป็นรายการขั้นตอน ซึ่งติดตามและ debug ง่ายกว่า subquery ที่ซ้อนกันสามชั้นมาก CTE นี้ให้คำตอบเดียวกับ correlated subquery ด้านบน",
      )},
      { code: `WITH dept_avg AS (                     -- step 1: one row per department
  SELECT dept_id, AVG(salary) AS avg_salary
  FROM employees
  GROUP BY dept_id
)
SELECT e.name, e.salary, d.avg_salary  -- step 2: compare each employee
FROM employees e
JOIN dept_avg d ON d.dept_id = e.dept_id
WHERE e.salary > d.avg_salary;
--  name | salary | avg_salary
-- ------+--------+------------
--  Ada  | 120000 |     100000
--  Dao  |  70000 |      65000
--  Gun  |  75000 |      65000`, lang: "sql" },
      { tip: L(
        "In an interview, write one CTE per step and say aloud what each returns: 'dept_avg has one row per department with its average'. It shows clear thinking and makes your mistakes easy to spot. Debug by running `SELECT * FROM dept_avg` on its own.",
        "ตอนสัมภาษณ์ ให้เขียน CTE หนึ่งตัวต่อหนึ่งขั้น แล้วพูดออกมาว่าแต่ละตัวคืนอะไร เช่น 'dept_avg มีหนึ่งแถวต่อแผนกพร้อมค่าเฉลี่ย' มันแสดงว่าคิดเป็นระบบ และทำให้เห็นจุดผิดได้ง่าย debug ได้ด้วยการรัน `SELECT * FROM dept_avg` แยกเดี่ยวๆ",
      )},
      { h: L("Recursive CTEs", "Recursive CTE") },
      { p: L(
        "A recursive CTE walks a hierarchy of unknown depth, such as an org chart or a category tree. It has two parts joined by `UNION ALL`: the **anchor** (the starting rows) and the **recursive step** (rows that link to what has been found so far). The database repeats the step until it finds nothing new. Follow it for 'everyone under Dao':",
        "recursive CTE ใช้เดินลำดับชั้นที่ไม่รู้ความลึก เช่น ผังองค์กรหรือ tree ของหมวดหมู่ มีสองส่วนเชื่อมกันด้วย `UNION ALL`: **anchor** (แถวเริ่มต้น) และ **ขั้น recursive** (แถวที่เชื่อมกับสิ่งที่เจอแล้ว) database ทำขั้นนั้นซ้ำจนกว่าจะไม่เจออะไรใหม่ ลองไล่ 'ทุกคนที่อยู่ใต้ Dao':",
      )},
      { code: `WITH RECURSIVE team AS (
  SELECT id, name, manager_id, 0 AS depth
  FROM employees WHERE id = 4                       -- anchor: Dao
  UNION ALL
  SELECT e.id, e.name, e.manager_id, t.depth + 1    -- step: people whose manager is in team
  FROM employees e
  JOIN team t ON e.manager_id = t.id
)
SELECT * FROM team;

-- round 0 (anchor): Dao
-- round 1: whose manager_id is 4? → Eve, Gun
-- round 2: whose manager_id is 5 or 7? → nobody → stop
--  id | name | manager_id | depth
-- ----+------+------------+-------
--   4 | Dao  |          1 |     0
--   5 | Eve  |          4 |     1
--   7 | Gun  |          4 |     1`, lang: "sql" },
      { warn: L(
        "If the data has a cycle (A manages B, B manages A), a recursive CTE never stops. Add a depth limit like `WHERE t.depth < 20` in the recursive step when you can't trust the data.",
        "ถ้าข้อมูลมีวงวน (A เป็นหัวหน้า B และ B เป็นหัวหน้า A) recursive CTE จะไม่มีวันหยุด ให้เพิ่มการจำกัดความลึก เช่น `WHERE t.depth < 20` ในขั้น recursive เมื่อไว้ใจข้อมูลไม่ได้",
      )},
      { h: L("UNION, INTERSECT, EXCEPT", "UNION, INTERSECT, EXCEPT") },
      { p: L(
        "Set operations combine the results of two queries that have the same number and types of columns. Example: cities of Engineering staff (Bangkok, Bangkok, Chiang Mai) and cities of Sales staff (Bangkok, Phuket, Phuket).",
        "set operation รวมผลลัพธ์ของสอง query ที่มีจำนวนและชนิดคอลัมน์เหมือนกัน ตัวอย่าง: เมืองของพนักงาน Engineering (Bangkok, Bangkok, Chiang Mai) และเมืองของพนักงาน Sales (Bangkok, Phuket, Phuket)",
      )},
      { code: `SELECT city FROM employees WHERE dept_id = 1
UNION ALL                          -- stack everything: 6 rows, duplicates kept
SELECT city FROM employees WHERE dept_id = 2;

... UNION ...       -- Bangkok, Chiang Mai, Phuket    (duplicates removed)
... INTERSECT ...   -- Bangkok                        (in both)
... EXCEPT ...      -- Chiang Mai                     (in the first, not the second)`, lang: "sql" },
      { p: L(
        "`UNION` removes duplicate rows, which requires sorting or hashing. `UNION ALL` keeps everything and is faster. Use `UNION ALL` unless you really need de-duplication. (MySQL added `INTERSECT` and `EXCEPT` only in 8.0.31.)",
        "`UNION` ตัดแถวที่ซ้ำออก ซึ่งต้อง sort หรือ hash ส่วน `UNION ALL` เก็บทุกแถวและเร็วกว่า ให้ใช้ `UNION ALL` เว้นแต่ต้องการตัดแถวซ้ำจริงๆ (MySQL เพิ่งมี `INTERSECT` และ `EXCEPT` ในเวอร์ชัน 8.0.31)",
      )},
      { h: L("Which one should I use?", "ควรใช้แบบไหน?") },
      { list: [
        L("One value to compare against → scalar subquery.", "ค่าเดียวเพื่อนำไปเทียบ → scalar subquery"),
        L("'Has some / has none' → `EXISTS` / `NOT EXISTS`.", "'มีบ้าง / ไม่มีเลย' → `EXISTS` / `NOT EXISTS`"),
        L("More than one step, or the same intermediate result used twice → CTE.", "มากกว่าหนึ่งขั้น หรือใช้ผลลัพธ์ระหว่างทางซ้ำสองครั้ง → CTE"),
        L("Need columns from both tables in the output → JOIN.", "ต้องการคอลัมน์จากทั้งสองตารางในผลลัพธ์ → JOIN"),
      ]},
      { summary: [
        L("Scalar subqueries return one value; correlated ones reference the outer row.", "scalar subquery คืนค่าเดียว ส่วน correlated อ้างถึงแถวด้านนอก"),
        L("`EXISTS` / `NOT EXISTS` are the NULL-safe way to check for related rows, without duplicates.", "`EXISTS` / `NOT EXISTS` เป็นวิธีเช็กแถวที่เกี่ยวข้องที่ปลอดภัยกับ NULL และไม่ทำให้แถวซ้ำ"),
        L("CTEs turn nested logic into readable steps; `WITH RECURSIVE` walks trees (anchor + step).", "CTE เปลี่ยน logic ที่ซ้อนกันเป็นขั้นตอนที่อ่านง่าย และ `WITH RECURSIVE` ใช้เดิน tree (anchor + ขั้น recursive)"),
        L("UNION removes duplicates, UNION ALL keeps them; INTERSECT = in both, EXCEPT = in the first only.", "UNION ตัดแถวซ้ำ UNION ALL เก็บไว้ INTERSECT = อยู่ทั้งคู่ EXCEPT = อยู่เฉพาะตัวแรก"),
      ]},
    ],
  },
  {
    section: COMBINE,
    title: L("Window functions", "Window function"),
    blocks: [
      { p: L(
        "GROUP BY collapses rows: you get one row per group and lose the details. Often you want both, for example each employee **and** their rank within their department, or each day's revenue **and** the running total. **Window functions** compute across a set of related rows (the **window**) while keeping every row. They are the key to most 'top N per group' interview questions.",
        "GROUP BY ยุบแถว ได้หนึ่งแถวต่อกลุ่มและเสียรายละเอียดไป แต่บ่อยครั้งเราต้องการทั้งสองอย่าง เช่น พนักงานแต่ละคน **และ** อันดับของเขาในแผนก หรือรายได้ของแต่ละวัน **และ** ยอดสะสม **window function** คำนวณข้ามกลุ่มแถวที่เกี่ยวข้อง (เรียกว่า **window**) โดยเก็บทุกแถวไว้ เป็นกุญแจของโจทย์สัมภาษณ์ 'top N ต่อกลุ่ม' เกือบทั้งหมด",
      )},
      { h: L("The OVER clause", "OVER clause") },
      { p: L(
        "A window function is any function followed by `OVER (...)`. Inside the parentheses, `PARTITION BY` splits rows into groups (like GROUP BY, but without collapsing them), and `ORDER BY` sets the order within each group. With an empty `OVER ()`, the window is the whole result. Compare this with the GROUP BY lesson: the averages are the same, but every employee is still here.",
        "window function คือ function ใดๆ ที่ตามด้วย `OVER (...)` ในวงเล็บ `PARTITION BY` แบ่งแถวเป็นกลุ่ม (เหมือน GROUP BY แต่ไม่ยุบแถว) และ `ORDER BY` กำหนดลำดับภายในแต่ละกลุ่ม ถ้าเป็น `OVER ()` ว่างๆ window คือผลลัพธ์ทั้งหมด ลองเทียบกับบท GROUP BY: ค่าเฉลี่ยเหมือนกัน แต่พนักงานทุกคนยังอยู่ครบ",
      )},
      { code: `SELECT name, dept_id, salary,
       AVG(salary) OVER (PARTITION BY dept_id) AS dept_avg
FROM employees
WHERE dept_id IS NOT NULL;
--  name | dept_id | salary | dept_avg
-- ------+---------+--------+----------
--  Ada  |       1 | 120000 |   100000
--  Ben  |       1 |  90000 |   100000
--  Chai |       1 |  90000 |   100000
--  Dao  |       2 |  70000 |    65000
--  Eve  |       2 |  50000 |    65000
--  Gun  |       2 |  75000 |    65000`, lang: "sql" },
      { p: L(
        "Because every row keeps its own data, you can compute things like 'percentage of the department's payroll': `100.0 * salary / SUM(salary) OVER (PARTITION BY dept_id)`. For Ada that is 120000 / 300000 = 40%.",
        "เพราะทุกแถวยังมีข้อมูลของตัวเอง จึงคำนวณอย่าง 'สัดส่วนต่อเงินเดือนรวมของแผนก' ได้: `100.0 * salary / SUM(salary) OVER (PARTITION BY dept_id)` สำหรับ Ada คือ 120000 / 300000 = 40%",
      )},
      { h: L("Ranking functions", "Function สำหรับจัดอันดับ") },
      { p: L(
        "The three ranking functions differ only in how they treat **ties**. Ben and Chai both earn 90000. `ROW_NUMBER` gives every row a different number (it breaks the tie arbitrarily). `RANK` gives ties the same number, then **skips** (1, 2, 2, 4). `DENSE_RANK` gives ties the same number with **no gaps** (1, 2, 2, 3). Pick the one that matches the question's meaning of 'top 3'.",
        "function จัดอันดับทั้งสามต่างกันแค่วิธีจัดการ **ค่าที่เท่ากัน** Ben และ Chai ได้ 90000 ทั้งคู่ `ROW_NUMBER` ให้เลขไม่ซ้ำกันทุกแถว (ตัดสินค่าเท่ากันแบบสุ่ม) `RANK` ให้ค่าที่เท่ากันได้เลขเดียวกันแล้ว **ข้าม** (1, 2, 2, 4) `DENSE_RANK` ให้ค่าที่เท่ากันได้เลขเดียวกันและ **ไม่มีช่องว่าง** (1, 2, 2, 3) ให้เลือกตัวที่ตรงกับความหมายของ 'top 3' ในโจทย์",
      )},
      { code: `SELECT name, salary,
       ROW_NUMBER() OVER (ORDER BY salary DESC) AS rn,
       RANK()       OVER (ORDER BY salary DESC) AS rnk,
       DENSE_RANK() OVER (ORDER BY salary DESC) AS drnk
FROM employees;
--  name | salary | rn | rnk | drnk
-- ------+--------+----+-----+------
--  Ada  | 120000 |  1 |   1 |    1
--  Ben  |  90000 |  2 |   2 |    2
--  Chai |  90000 |  3 |   2 |    2     ← tie
--  Gun  |  75000 |  4 |   4 |    3     ← RANK skips 3, DENSE_RANK doesn't
--  Dao  |  70000 |  5 |   5 |    4
--  Fah  |  60000 |  6 |   6 |    5
--  Eve  |  50000 |  7 |   7 |    6`, lang: "sql" },
      { h: L("Top N per group", "Top N ต่อกลุ่ม") },
      { p: L(
        "Window functions are computed **after** `WHERE` (they belong to the SELECT step), so you can't filter on them in the same query. Compute the rank in a CTE, then filter in the outer query. This two-step pattern solves a huge number of interview questions. Here are the top 2 salaries in each department; because of the tie, Engineering returns 3 people.",
        "window function คำนวณ **หลัง** `WHERE` (มันอยู่ในขั้น SELECT) จึงกรองด้วยมันใน query เดียวกันไม่ได้ ให้คำนวณอันดับใน CTE แล้วกรองใน query ด้านนอก รูปแบบสองขั้นนี้แก้โจทย์สัมภาษณ์ได้จำนวนมาก นี่คือเงินเดือน 2 อันดับแรกของแต่ละแผนก เพราะมีค่าเท่ากัน Engineering จึงได้ 3 คน",
      )},
      { code: `WITH ranked AS (
  SELECT name, dept_id, salary,
         DENSE_RANK() OVER (PARTITION BY dept_id ORDER BY salary DESC) AS r
  FROM employees
  WHERE dept_id IS NOT NULL
)
SELECT * FROM ranked WHERE r <= 2;
--  name | dept_id | salary | r
-- ------+---------+--------+---
--  Ada  |       1 | 120000 | 1
--  Ben  |       1 |  90000 | 2
--  Chai |       1 |  90000 | 2
--  Gun  |       2 |  75000 | 1
--  Dao  |       2 |  70000 | 2

-- WHERE DENSE_RANK() OVER (...) <= 2   ← ERROR: window functions are not allowed in WHERE`, lang: "sql" },
      { h: L("Running totals, LAG and LEAD", "ยอดสะสม, LAG และ LEAD") },
      { p: L(
        "An aggregate with `ORDER BY` inside `OVER` becomes **cumulative**: `SUM(revenue) OVER (ORDER BY day)` is the total so far. `LAG(x)` reads `x` from the previous row and `LEAD(x)` from the next one; at the edges they return NULL. A **frame** like `ROWS BETWEEN 2 PRECEDING AND CURRENT ROW` limits the window to a sliding range, here a 3-day moving average. Use this `daily_revenue` table:",
        "aggregate ที่มี `ORDER BY` ใน `OVER` จะกลายเป็นแบบ **สะสม** `SUM(revenue) OVER (ORDER BY day)` คือผลรวมจนถึงตอนนี้ `LAG(x)` อ่าน `x` จากแถวก่อนหน้า และ `LEAD(x)` จากแถวถัดไป ที่ขอบจะคืน NULL ส่วน **frame** อย่าง `ROWS BETWEEN 2 PRECEDING AND CURRENT ROW` จำกัด window เป็นช่วงที่เลื่อนไป ในที่นี้คือค่าเฉลี่ยเคลื่อนที่ 3 วัน ใช้ตาราง `daily_revenue` นี้:",
      )},
      { code: `SELECT day, revenue,
       SUM(revenue) OVER (ORDER BY day)            AS running_total,
       revenue - LAG(revenue) OVER (ORDER BY day)  AS change,
       AVG(revenue) OVER (ORDER BY day
                          ROWS BETWEEN 2 PRECEDING AND CURRENT ROW) AS avg_3d
FROM daily_revenue;
--  day | revenue | running_total | change | avg_3d
-- -----+---------+---------------+--------+--------
--    1 |     100 |           100 |        | 100.0     (only 1 row so far)
--    2 |     150 |           250 |     50 | 125.0     (100+150)/2
--    3 |     150 |           400 |      0 | 133.3     (100+150+150)/3
--    4 |      90 |           490 |    -60 | 130.0     (150+150+90)/3
--    5 |     200 |           690 |    110 | 146.7     (150+90+200)/3`, lang: "sql" },
      { warn: L(
        "With `ORDER BY` and no frame, the default frame is `RANGE ... CURRENT ROW`, which includes **all rows tied** with the current one. If two rows share the same sort value, they get the same 'running' total. In Engineering ordered by salary, Ben and Chai (both 90000) both show 180000. Add `ROWS UNBOUNDED PRECEDING` or a unique tie-breaker to get a true row-by-row total.",
        "เมื่อมี `ORDER BY` แต่ไม่ระบุ frame ค่าเริ่มต้นคือ `RANGE ... CURRENT ROW` ซึ่งรวม **ทุกแถวที่ค่าเท่ากัน** กับแถวปัจจุบัน ถ้าสองแถวมีค่าที่ใช้เรียงเท่ากัน จะได้ยอด 'สะสม' เท่ากัน ใน Engineering เมื่อเรียงตามเงินเดือน Ben และ Chai (90000 ทั้งคู่) ได้ 180000 ทั้งคู่ ให้เพิ่ม `ROWS UNBOUNDED PRECEDING` หรือคอลัมน์ตัดสินที่ไม่ซ้ำ เพื่อให้ได้ยอดสะสมทีละแถวจริงๆ",
      )},
      { code: `SELECT name, salary,
       SUM(salary) OVER (ORDER BY salary)                          AS default_frame,
       SUM(salary) OVER (ORDER BY salary ROWS UNBOUNDED PRECEDING) AS rows_frame
FROM employees WHERE dept_id = 1;
--  name | salary | default_frame | rows_frame
-- ------+--------+---------------+------------
--  Ben  |  90000 |        180000 |      90000
--  Chai |  90000 |        180000 |     180000
--  Ada  | 120000 |        300000 |     300000`, lang: "sql" },
      { h: L("Other useful window functions", "window function อื่นที่มีประโยชน์") },
      { list: [
        L("`FIRST_VALUE(name) OVER (PARTITION BY dept_id ORDER BY salary DESC)`: the top earner's name on every row of the department.", "`FIRST_VALUE(name) OVER (PARTITION BY dept_id ORDER BY salary DESC)`: ชื่อคนที่ได้เงินเดือนสูงสุดในทุกแถวของแผนก"),
        L("`NTILE(4) OVER (ORDER BY salary)`: splits rows into 4 roughly equal buckets (quartiles).", "`NTILE(4) OVER (ORDER BY salary)`: แบ่งแถวเป็น 4 ถังที่ขนาดใกล้เคียงกัน (ควอไทล์)"),
        L("`COUNT(*) OVER ()`: the total number of rows, repeated on every row. Handy for 'page 2 of 9'.", "`COUNT(*) OVER ()`: จำนวนแถวทั้งหมด ซ้ำอยู่ทุกแถว ใช้สะดวกกับ 'หน้า 2 จาก 9'"),
      ]},
      { summary: [
        L("Window functions add a computed column without collapsing rows.", "window function เพิ่มคอลัมน์ที่คำนวณได้โดยไม่ยุบแถว"),
        L("PARTITION BY = groups, ORDER BY = order within each group.", "PARTITION BY = กลุ่ม, ORDER BY = ลำดับในแต่ละกลุ่ม"),
        L("Ties: ROW_NUMBER 1234 · RANK 1224 · DENSE_RANK 1223.", "ค่าเท่ากัน: ROW_NUMBER 1234 · RANK 1224 · DENSE_RANK 1223"),
        L("Filter on a window result in an outer query or CTE, never in WHERE.", "กรองผลของ window ใน query ด้านนอกหรือ CTE ห้ามกรองใน WHERE"),
        L("Running totals: SUM() OVER (ORDER BY …); use a ROWS frame when the sort column has ties.", "ยอดสะสม: SUM() OVER (ORDER BY …) และใช้ frame แบบ ROWS เมื่อคอลัมน์ที่เรียงมีค่าเท่ากัน"),
      ]},
    ],
  },
  {
    section: DESIGN,
    title: L("Creating tables and constraints", "การสร้างตารางและ constraint"),
    blocks: [
      { p: L(
        "So far we have only read data. Before you can store data, you define tables with `CREATE TABLE`: every column gets a name and a **data type**. You also add **constraints**, which are rules the database checks on every insert and update. Constraints matter because application code has bugs; the database is the last line of defence that keeps bad data out.",
        "ที่ผ่านมาเราอ่านข้อมูลอย่างเดียว ก่อนจะเก็บข้อมูลได้ต้องนิยามตารางด้วย `CREATE TABLE`: ทุกคอลัมน์มีชื่อและ **ชนิดข้อมูล (data type)** และเรายังเพิ่ม **constraint** ซึ่งเป็นกฎที่ database ตรวจทุกครั้งที่ insert และ update constraint สำคัญเพราะโค้ดของ application มีบั๊กได้ database จึงเป็นด่านสุดท้ายที่กันข้อมูลผิดไม่ให้เข้ามา",
      )},
      { h: L("Common data types (Postgres)", "ชนิดข้อมูลที่ใช้บ่อย (Postgres)") },
      { list: [
        L("`INTEGER` / `BIGINT`: whole numbers. Use `BIGINT` for IDs that might pass 2.1 billion.", "`INTEGER` / `BIGINT`: จำนวนเต็ม ใช้ `BIGINT` กับ ID ที่อาจเกิน 2.1 พันล้าน"),
        L("`NUMERIC(12, 2)`: exact decimals, 12 digits with 2 after the point. Use it for **money**. Never use `REAL`/`DOUBLE PRECISION` for money; they are approximate (0.1 + 0.2 is not exactly 0.3).", "`NUMERIC(12, 2)`: ทศนิยมแบบแม่นยำ 12 หลัก มี 2 หลักหลังจุด ใช้กับ **เงิน** ห้ามใช้ `REAL`/`DOUBLE PRECISION` กับเงิน เพราะเป็นค่าประมาณ (0.1 + 0.2 ไม่ได้เท่ากับ 0.3 พอดี)"),
        L("`TEXT` / `VARCHAR(n)`: strings. In Postgres they perform the same; `VARCHAR(n)` just adds a length limit.", "`TEXT` / `VARCHAR(n)`: ข้อความ ใน Postgres ทั้งสองเร็วเท่ากัน `VARCHAR(n)` แค่เพิ่มการจำกัดความยาว"),
        L("`BOOLEAN`, `DATE`, `TIMESTAMPTZ` (a moment in time with time zone; prefer it over `TIMESTAMP`), `JSONB`, `UUID`.", "`BOOLEAN`, `DATE`, `TIMESTAMPTZ` (จุดเวลาที่มี time zone ควรใช้แทน `TIMESTAMP`), `JSONB`, `UUID`"),
      ]},
      { h: L("The five constraints", "constraint ห้าแบบ") },
      { list: [
        L("**PRIMARY KEY:** uniquely identifies each row. It implies UNIQUE and NOT NULL. Each table has one.", "**PRIMARY KEY:** ระบุแต่ละแถวแบบไม่ซ้ำ มีความหมายรวมถึง UNIQUE และ NOT NULL แต่ละตารางมีหนึ่งตัว"),
        L("**UNIQUE:** no two rows may have the same value (NULLs excepted, see the NULL lesson).", "**UNIQUE:** ห้ามสองแถวมีค่าเดียวกัน (ยกเว้น NULL ดูในบท NULL)"),
        L("**NOT NULL:** the value is required.", "**NOT NULL:** ต้องมีค่า"),
        L("**FOREIGN KEY** (`REFERENCES`): the value must exist in another table's key, so an order can't point at a user who doesn't exist.", "**FOREIGN KEY** (`REFERENCES`): ค่าต้องมีอยู่ใน key ของอีกตาราง order จึงชี้ไปที่ user ที่ไม่มีอยู่จริงไม่ได้"),
        L("**CHECK:** any condition, such as `price >= 0`.", "**CHECK:** เงื่อนไขอะไรก็ได้ เช่น `price >= 0`"),
      ]},
      { code: `CREATE TABLE users (
  id         BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,   -- auto-numbered 1, 2, 3...
  email      TEXT NOT NULL UNIQUE,
  name       TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()                -- filled in if you omit it
);

CREATE TABLE orders (
  id         BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  user_id    BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  status     TEXT NOT NULL CHECK (status IN ('pending', 'paid', 'refunded')),
  total      NUMERIC(12, 2) NOT NULL CHECK (total >= 0),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);`, lang: "sql" },
      { p: L(
        "`GENERATED ALWAYS AS IDENTITY` is the standard way to auto-number IDs in modern Postgres. You will also see the older `BIGSERIAL`, which does the same job. `DEFAULT now()` means 'if the insert doesn't give a value, use the current time'.",
        "`GENERATED ALWAYS AS IDENTITY` คือวิธีมาตรฐานในการให้เลข ID อัตโนมัติใน Postgres รุ่นใหม่ เราจะเห็น `BIGSERIAL` แบบเก่าด้วย ซึ่งทำงานเหมือนกัน ส่วน `DEFAULT now()` แปลว่า 'ถ้า insert ไม่ได้ให้ค่ามา ให้ใช้เวลาปัจจุบัน'",
      )},
      { h: L("What a constraint violation looks like", "เมื่อทำผิด constraint จะเห็นอะไร") },
      { p: L(
        "When a write breaks a rule, the whole statement fails and nothing is written. Learn to read these Postgres messages; you will see them often, and your application should turn them into friendly errors (for example, 'this email is already registered' for a unique violation).",
        "เมื่อการเขียนผิดกฎ ทั้งคำสั่งจะล้มเหลวและไม่มีอะไรถูกเขียน ฝึกอ่านข้อความของ Postgres เหล่านี้ไว้ เพราะจะเจอบ่อย และ application ควรแปลงเป็น error ที่อ่านง่าย (เช่น 'อีเมลนี้ลงทะเบียนแล้ว' เมื่อผิด unique)",
      )},
      { code: `INSERT INTO users (email, name) VALUES ('ada@x.io', 'Ada');   -- OK, id 1
INSERT INTO users (email, name) VALUES ('ada@x.io', 'Ada 2');
-- ERROR:  duplicate key value violates unique constraint "users_email_key"
-- DETAIL:  Key (email)=(ada@x.io) already exists.

INSERT INTO users (email) VALUES ('ben@x.io');
-- ERROR:  null value in column "name" of relation "users" violates not-null constraint

INSERT INTO orders (user_id, status, total) VALUES (99, 'paid', 10);
-- ERROR:  insert or update on table "orders" violates foreign key constraint "orders_user_id_fkey"
-- DETAIL:  Key (user_id)=(99) is not present in table "users".

INSERT INTO orders (user_id, status, total) VALUES (1, 'shipped', 10);
-- ERROR:  new row for relation "orders" violates check constraint "orders_status_check"`, lang: "sql" },
      { h: L("What happens on delete: ON DELETE", "เมื่อลบจะเกิดอะไร: ON DELETE") },
      { p: L(
        "If you delete a user who still has orders, the foreign key must decide what happens to those orders. You choose with `ON DELETE`:",
        "ถ้าลบ user ที่ยังมี order อยู่ foreign key ต้องตัดสินว่า order เหล่านั้นจะเป็นอย่างไร เราเลือกได้ด้วย `ON DELETE`:",
      )},
      { list: [
        L("**NO ACTION / RESTRICT** (the default): the delete fails with an error while orders still point at the user.", "**NO ACTION / RESTRICT** (ค่าเริ่มต้น): การลบล้มเหลวด้วย error ตราบใดที่ยังมี order ชี้มาที่ user"),
        L("**CASCADE:** the orders are deleted too. Good for data that has no meaning without its parent, like order items.", "**CASCADE:** order ถูกลบตามไปด้วย เหมาะกับข้อมูลที่ไม่มีความหมายถ้าไม่มีแม่ เช่น รายการสินค้าใน order"),
        L("**SET NULL:** the orders stay, with `user_id` set to NULL. The column must allow NULL.", "**SET NULL:** order ยังอยู่ แต่ `user_id` ถูกตั้งเป็น NULL คอลัมน์ต้องยอมให้เป็น NULL"),
      ]},
      { warn: L(
        "`ON DELETE CASCADE` can delete far more than you expect: users → orders → order_items → shipments. For important business records, the default (refuse) or a 'soft delete' column like `deleted_at` is usually safer.",
        "`ON DELETE CASCADE` อาจลบมากกว่าที่คาดไว้มาก: users → orders → order_items → shipments สำหรับข้อมูลธุรกิจที่สำคัญ ค่าเริ่มต้น (ไม่ยอมให้ลบ) หรือ 'soft delete' ด้วยคอลัมน์อย่าง `deleted_at` มักปลอดภัยกว่า",
      )},
      { h: L("Changing a table later: ALTER TABLE", "แก้ตารางทีหลัง: ALTER TABLE") },
      { code: `ALTER TABLE users ADD COLUMN phone TEXT;                         -- new nullable column
ALTER TABLE users ADD CONSTRAINT phone_len CHECK (length(phone) <= 20);
ALTER TABLE users ALTER COLUMN name SET DEFAULT 'anonymous';
ALTER TABLE users RENAME COLUMN phone TO mobile;
ALTER TABLE users DROP COLUMN mobile;                            -- the data is gone`, lang: "sql" },
      { tip: L(
        "Adding a `NOT NULL` column to a table that already has rows fails unless you also give a `DEFAULT`, because existing rows would have no value. In real projects, schema changes go through **migration** files (see the Prisma track) so every environment changes the same way.",
        "การเพิ่มคอลัมน์ `NOT NULL` ให้ตารางที่มีแถวอยู่แล้วจะล้มเหลว เว้นแต่ใส่ `DEFAULT` ด้วย เพราะแถวเดิมไม่มีค่าให้ ในโปรเจกต์จริง การเปลี่ยน schema ทำผ่านไฟล์ **migration** (ดูใน track Prisma) ทุก environment จึงเปลี่ยนแบบเดียวกัน",
      )},
      { summary: [
        L("Pick types carefully: NUMERIC for money, TIMESTAMPTZ for time, BIGINT identity for IDs.", "เลือกชนิดข้อมูลให้ดี: NUMERIC สำหรับเงิน TIMESTAMPTZ สำหรับเวลา และ BIGINT identity สำหรับ ID"),
        L("PRIMARY KEY, UNIQUE, NOT NULL, FOREIGN KEY, CHECK are checked on every write.", "PRIMARY KEY, UNIQUE, NOT NULL, FOREIGN KEY, CHECK ถูกตรวจทุกครั้งที่เขียน"),
        L("A violation fails the whole statement; read the constraint name in the error.", "การผิด constraint ทำให้ทั้งคำสั่งล้มเหลว ให้อ่านชื่อ constraint ใน error"),
        L("ON DELETE: default refuses, CASCADE deletes children, SET NULL keeps them.", "ON DELETE: ค่าเริ่มต้นไม่ยอมให้ลบ CASCADE ลบลูกตาม SET NULL เก็บลูกไว้"),
      ]},
    ],
  },
  {
    section: DESIGN,
    title: L("Changing data: INSERT, UPDATE, DELETE, upsert", "การเปลี่ยนข้อมูล: INSERT, UPDATE, DELETE, upsert"),
    blocks: [
      { p: L(
        "Reading data never breaks anything. Writing data can, so this lesson goes slowly and shows each table before and after. The four commands that change data are `INSERT` (add rows), `UPDATE` (change rows), `DELETE` (remove rows) and the **upsert** (insert, or update if it already exists). Together with SELECT they are often called **CRUD**: create, read, update, delete.",
        "การอ่านข้อมูลไม่ทำให้อะไรพัง แต่การเขียนทำได้ บทนี้จึงไปช้าๆ และแสดงตารางก่อนและหลังทุกครั้ง คำสั่งที่เปลี่ยนข้อมูลมีสี่ตัว คือ `INSERT` (เพิ่มแถว), `UPDATE` (แก้แถว), `DELETE` (ลบแถว) และ **upsert** (insert หรือ update ถ้ามีอยู่แล้ว) รวมกับ SELECT มักเรียกว่า **CRUD**: create, read, update, delete",
      )},
      { h: L("INSERT and RETURNING", "INSERT และ RETURNING") },
      { p: L(
        "`INSERT` adds one or many rows. List the columns, then the values in the same order. Columns you leave out get their `DEFAULT` (or NULL). `RETURNING` (Postgres and SQLite 3.35+) sends back columns of the new rows, so you learn the generated id without a second query.",
        "`INSERT` เพิ่มแถวเดียวหรือหลายแถว ให้ระบุคอลัมน์ แล้วตามด้วยค่าในลำดับเดียวกัน คอลัมน์ที่ไม่ระบุจะได้ค่า `DEFAULT` (หรือ NULL) ส่วน `RETURNING` (Postgres และ SQLite 3.35 ขึ้นไป) ส่งคอลัมน์ของแถวใหม่กลับมา จึงรู้ id ที่ถูกสร้างโดยไม่ต้อง query ครั้งที่สอง",
      )},
      { code: `-- products(id, name UNIQUE, price CHECK (price >= 0), stock DEFAULT 0)
INSERT INTO products (name, price, stock)
VALUES ('pen', 20, 100), ('book', 250, 10), ('bag', 900, 0)
RETURNING id, name;
--  id | name
-- ----+------
--   1 | pen
--   2 | book
--   3 | bag

-- copy rows from a query instead of VALUES
INSERT INTO low_stock (product_id, name)
SELECT id, name FROM products WHERE stock < 10;`, lang: "sql" },
      { h: L("UPDATE: before and after", "UPDATE: ก่อนและหลัง") },
      { p: L(
        "`UPDATE` changes the columns in `SET` for every row that matches `WHERE`. The right side of `SET` can use the row's current values, so `price = price + 10` reads the old price and writes the new one in one atomic step.",
        "`UPDATE` เปลี่ยนคอลัมน์ใน `SET` ของทุกแถวที่ตรงกับ `WHERE` ด้านขวาของ `SET` ใช้ค่าปัจจุบันของแถวได้ `price = price + 10` จึงอ่านราคาเก่าและเขียนราคาใหม่ในขั้นเดียวแบบ atomic",
      )},
      { code: `-- before:  pen 20 · book 250 · bag 900
UPDATE products SET price = price + 10 WHERE price < 300
RETURNING id, name, price;
--  id | name | price
-- ----+------+-------
--   1 | pen  |    30
--   2 | book |   260
-- after:   pen 30 · book 260 · bag 900  (bag didn't match WHERE)`, lang: "sql" },
      { p: L(
        "To update using values from another table, Postgres uses `UPDATE … FROM` (MySQL writes it as `UPDATE a JOIN b …`). Here each sale reduces the product's stock:",
        "ถ้าจะ update โดยใช้ค่าจากอีกตาราง Postgres ใช้ `UPDATE … FROM` (MySQL เขียนเป็น `UPDATE a JOIN b …`) ตัวอย่างนี้แต่ละรายการขายจะลดสต็อกของสินค้า:",
      )},
      { code: `-- sales: (product_id 1, qty 30), (product_id 2, qty 4)
UPDATE products p
SET stock = p.stock - s.qty
FROM sales s
WHERE s.product_id = p.id;
-- pen stock 100 → 70, book stock 10 → 6`, lang: "sql" },
      { h: L("DELETE", "DELETE") },
      { code: `DELETE FROM products WHERE stock = 0 RETURNING name;
-- bag

DELETE FROM orders
WHERE status = 'pending' AND created_at < now() - interval '30 days';

TRUNCATE TABLE logs;   -- removes ALL rows instantly; no WHERE, no per-row work`, lang: "sql" },
      { warn: L(
        "An `UPDATE` or `DELETE` without `WHERE` changes **every row** in the table. Before running one on real data: (1) run the same `WHERE` as a `SELECT` and check the rows; (2) run the change inside `BEGIN; … ` and look at the row count it reports (`UPDATE 3`) before you `COMMIT` or `ROLLBACK`.",
        "`UPDATE` หรือ `DELETE` ที่ไม่มี `WHERE` จะเปลี่ยน **ทุกแถว** ในตาราง ก่อนรันกับข้อมูลจริง: (1) รัน `WHERE` เดียวกันเป็น `SELECT` แล้วตรวจแถวที่ได้ (2) รันการเปลี่ยนภายใน `BEGIN; … ` แล้วดูจำนวนแถวที่รายงาน (`UPDATE 3`) ก่อนจะ `COMMIT` หรือ `ROLLBACK`",
      )},
      { h: L("Upsert: insert or update", "Upsert: insert หรือ update") },
      { p: L(
        "An **upsert** inserts a row, or updates the existing row if one with the same unique key is already there. In Postgres (and SQLite) you write `INSERT … ON CONFLICT (unique_column) DO UPDATE`. Inside the update, `EXCLUDED` refers to the row you **tried** to insert, and the table name refers to the row already there. Follow it:",
        "**upsert** insert แถวใหม่ หรือ update แถวเดิมถ้ามีแถวที่ unique key เดียวกันอยู่แล้ว ใน Postgres (และ SQLite) เขียนเป็น `INSERT … ON CONFLICT (คอลัมน์ unique) DO UPDATE` ภายในส่วน update `EXCLUDED` หมายถึงแถวที่เรา **พยายาม** insert ส่วนชื่อตารางหมายถึงแถวที่มีอยู่แล้ว ลองไล่ดู:",
      )},
      { code: `-- before: pen | price 30 | stock 70
INSERT INTO products (name, price, stock) VALUES ('pen', 25, 50)
ON CONFLICT (name) DO UPDATE
SET price = EXCLUDED.price,                     -- new price: 25
    stock = products.stock + EXCLUDED.stock     -- old 70 + new 50
RETURNING *;
--  id | name | price | stock
-- ----+------+-------+-------
--   1 | pen  |    25 |   120

-- or ignore the duplicate quietly:
INSERT INTO products (name, price) VALUES ('pen', 5) ON CONFLICT (name) DO NOTHING;`, lang: "sql" },
      { tip: L(
        "Don't write an upsert as 'SELECT, and if nothing is found, INSERT' in application code. Two requests can both see 'nothing found' and both insert. `ON CONFLICT` is a single atomic statement, so it has no such race. MySQL's version is `INSERT … ON DUPLICATE KEY UPDATE`.",
        "อย่าเขียน upsert เป็น 'SELECT แล้วถ้าไม่เจอค่อย INSERT' ในโค้ด application เพราะสอง request อาจเห็น 'ไม่เจอ' พร้อมกันแล้ว insert ทั้งคู่ `ON CONFLICT` เป็นคำสั่งเดียวแบบ atomic จึงไม่มีปัญหาแย่งกันแบบนั้น ส่วนของ MySQL คือ `INSERT … ON DUPLICATE KEY UPDATE`",
      )},
      { summary: [
        L("INSERT adds rows; omitted columns get their DEFAULT; RETURNING gives back new ids.", "INSERT เพิ่มแถว คอลัมน์ที่ไม่ระบุได้ค่า DEFAULT และ RETURNING คืน id ใหม่"),
        L("UPDATE … SET col = col + 1 is atomic; UPDATE … FROM joins another table (Postgres).", "UPDATE … SET col = col + 1 เป็น atomic และ UPDATE … FROM ใช้ join อีกตาราง (Postgres)"),
        L("No WHERE = every row. Test with SELECT and a transaction first.", "ไม่มี WHERE = ทุกแถว ให้ทดสอบด้วย SELECT และ transaction ก่อน"),
        L("Upsert: `ON CONFLICT (key) DO UPDATE SET x = EXCLUDED.x` or `DO NOTHING`.", "upsert: `ON CONFLICT (key) DO UPDATE SET x = EXCLUDED.x` หรือ `DO NOTHING`"),
      ]},
    ],
  },
  {
    section: DESIGN,
    title: L("Normalization: designing good tables", "Normalization: การออกแบบตารางที่ดี"),
    blocks: [
      { p: L(
        "**Normalization** means organising tables so each fact is stored in exactly **one** place. When a fact is stored in two places, sooner or later someone updates one copy and forgets the other, and the database contradicts itself. This lesson starts from one messy table and fixes it step by step, which is exactly how interviewers ask about it.",
        "**Normalization** คือการจัดตารางให้แต่ละข้อเท็จจริงถูกเก็บไว้ **ที่เดียว** ถ้าข้อเท็จจริงเดียวถูกเก็บสองที่ ไม่ช้าก็เร็วจะมีคนแก้สำเนาหนึ่งแล้วลืมอีกสำเนา จน database ขัดแย้งกับตัวเอง บทนี้เริ่มจากตารางที่ยุ่งเหยิงหนึ่งตาราง แล้วแก้ทีละขั้น ซึ่งตรงกับวิธีที่ผู้สัมภาษณ์ถามพอดี",
      )},
      { h: L("The starting point: one big sheet", "จุดเริ่มต้น: ตารางใหญ่ก้อนเดียว") },
      { p: L(
        "Imagine someone copied a spreadsheet straight into a table:",
        "ลองนึกว่ามีคนคัดลอก spreadsheet มาเป็นตารางตรงๆ:",
      )},
      { code: `order_sheet
 order_id | customer | customer_city | products          | prices
----------+----------+---------------+-------------------+----------
      101 | Ada      | Bangkok       | pen, book         | 20, 250
      102 | Ada      | Bangkok       | bag               | 900
      103 | Ben      | Phuket        | pen               | 20`, lang: "text" },
      { p: L(
        "This design causes three kinds of problems, called **anomalies**:",
        "การออกแบบนี้ทำให้เกิดปัญหาสามแบบ เรียกว่า **anomaly**:",
      )},
      { list: [
        L("**Update anomaly:** Ada moves to Chiang Mai. You must change every one of her rows; miss one and she lives in two cities.", "**Update anomaly:** Ada ย้ายไปเชียงใหม่ ต้องแก้ทุกแถวของเธอ ถ้าพลาดไปแถวเดียว เธอจะอยู่สองเมือง"),
        L("**Insert anomaly:** you can't record a new product, or a customer who hasn't ordered yet, without inventing a fake order.", "**Insert anomaly:** บันทึกสินค้าใหม่ หรือลูกค้าที่ยังไม่เคยสั่งซื้อไม่ได้ ถ้าไม่สร้าง order ปลอมขึ้นมา"),
        L("**Delete anomaly:** delete order 103 and you lose the fact that Ben lives in Phuket.", "**Delete anomaly:** ลบ order 103 แล้วข้อมูลว่า Ben อยู่ภูเก็ตก็หายไปด้วย"),
      ]},
      { h: L("1NF: one value per cell", "1NF: หนึ่งค่าต่อช่อง") },
      { p: L(
        "**First normal form** says each cell holds a single value. `'pen, book'` is a list, so you can't index it, join on it or sum the prices. Split it into one row per product in the order. The key is now the pair `(order_id, product)`.",
        "**First normal form** กำหนดว่าแต่ละช่องเก็บค่าเดียว `'pen, book'` เป็นรายการ จึงทำ index, join หรือรวมราคาไม่ได้ ให้แยกเป็นหนึ่งแถวต่อสินค้าหนึ่งชิ้นใน order ตอนนี้ key คือคู่ `(order_id, product)`",
      )},
      { code: `order_lines (1NF)
 order_id | product | customer | customer_city | price
----------+---------+----------+---------------+------
      101 | pen     | Ada      | Bangkok       |   20
      101 | book    | Ada      | Bangkok       |  250
      102 | bag     | Ada      | Bangkok       |  900
      103 | pen     | Ben      | Phuket        |   20`, lang: "text" },
      { h: L("2NF: depend on the whole key", "2NF: ขึ้นกับ key ทั้งหมด") },
      { p: L(
        "**Second normal form** applies when the key has several columns. Every other column must depend on the **whole** key, not just part of it. Here `customer` depends only on `order_id` (an order has one customer, whatever the product), and `price` depends only on `product`. So move them out: an `orders` table keyed by `order_id`, a `products` table keyed by product, and `order_items` keeps only what depends on both.",
        "**Second normal form** ใช้เมื่อ key มีหลายคอลัมน์ ทุกคอลัมน์อื่นต้องขึ้นกับ key **ทั้งหมด** ไม่ใช่แค่บางส่วน ตรงนี้ `customer` ขึ้นกับ `order_id` อย่างเดียว (order หนึ่งมีลูกค้าคนเดียว ไม่ว่าสินค้าคืออะไร) และ `price` ขึ้นกับ `product` อย่างเดียว จึงย้ายออกไป: ตาราง `orders` ที่มี key เป็น `order_id` ตาราง `products` ที่มี key เป็นสินค้า และ `order_items` เก็บเฉพาะสิ่งที่ขึ้นกับทั้งสองอย่าง",
      )},
      { h: L("3NF: no facts about non-key columns", "3NF: ไม่มีข้อมูลที่ขึ้นกับคอลัมน์ที่ไม่ใช่ key") },
      { p: L(
        "**Third normal form** says no column may depend on another **non-key** column. In `orders`, `customer_city` depends on `customer`, not on the order. That's why Ada's city was repeated. Move customer facts to a `customers` table and keep only `customer_id` in `orders`. A short way to remember 1NF–3NF: every column depends on 'the key, the whole key, and nothing but the key'.",
        "**Third normal form** กำหนดว่าห้ามมีคอลัมน์ที่ขึ้นกับคอลัมน์อื่นที่ **ไม่ใช่ key** ใน `orders` คอลัมน์ `customer_city` ขึ้นกับ `customer` ไม่ได้ขึ้นกับ order นั่นคือเหตุที่เมืองของ Ada ซ้ำหลายครั้ง ให้ย้ายข้อมูลลูกค้าไปตาราง `customers` แล้วเก็บแค่ `customer_id` ใน `orders` วิธีจำ 1NF–3NF สั้นๆ: ทุกคอลัมน์ขึ้นกับ 'key, key ทั้งหมด และไม่มีอะไรนอกจาก key'",
      )},
      { code: `customers                 products               orders
 id | name | city          id | name | price       id  | customer_id
----+------+---------     ----+------+------     -----+-------------
  1 | Ada  | Bangkok        1 | pen  |    20      101 |           1
  2 | Ben  | Phuket         2 | book |   250      102 |           1
                            3 | bag  |   900      103 |           2

order_items (key: order_id + product_id)
 order_id | product_id | quantity | unit_price
----------+------------+----------+------------
      101 |          1 |        1 |         20
      101 |          2 |        1 |        250
      102 |          3 |        1 |        900
      103 |          1 |        1 |         20`, lang: "text" },
      { p: L(
        "Now every anomaly is gone. Ada moves? Change one row in `customers`. New product? Insert into `products`. Delete order 103? Ben is still in `customers`. And you can rebuild the original sheet at any time with joins.",
        "ตอนนี้ anomaly ทุกแบบหายไป Ada ย้ายบ้าน? แก้แถวเดียวใน `customers` สินค้าใหม่? insert ลง `products` ลบ order 103? Ben ยังอยู่ใน `customers` และเราประกอบตารางเดิมกลับมาได้ทุกเมื่อด้วย join",
      )},
      { tip: L(
        "Why does `order_items` still have `unit_price` when `products` has `price`? Because they are **different facts**: the price today versus the price the customer actually paid. When the product price changes next month, old orders must not change. Spotting this is a sign of good design, not a 3NF violation.",
        "ทำไม `order_items` ยังมี `unit_price` ทั้งที่ `products` มี `price` อยู่แล้ว? เพราะเป็น **ข้อเท็จจริงคนละอย่าง**: ราคาวันนี้ กับราคาที่ลูกค้าจ่ายจริง เมื่อราคาสินค้าเปลี่ยนเดือนหน้า order เก่าต้องไม่เปลี่ยนตาม การมองเห็นเรื่องนี้แสดงว่าออกแบบเป็น ไม่ได้ผิด 3NF",
      )},
      { h: L("When to denormalize", "เมื่อไรควร denormalize") },
      { p: L(
        "**Denormalizing** means deliberately storing a copy of data to make reads faster, for example keeping `order_count` on `users` so a profile page doesn't count orders every time. It's fine when it's a conscious trade-off you can explain, and you have a plan to keep the copy correct (update it in the same transaction, or recompute it regularly). Normalize first; denormalize only where measurements show you need to.",
        "**การ denormalize** คือการตั้งใจเก็บสำเนาข้อมูลเพื่อให้อ่านเร็วขึ้น เช่น เก็บ `order_count` ไว้ใน `users` หน้าโปรไฟล์จะได้ไม่ต้องนับ order ทุกครั้ง ทำได้ถ้าเป็น trade-off ที่ตั้งใจและอธิบายได้ และมีแผนทำให้สำเนาถูกต้อง (update ใน transaction เดียวกัน หรือคำนวณใหม่เป็นระยะ) ให้ normalize ก่อน แล้วค่อย denormalize เฉพาะจุดที่วัดแล้วว่าจำเป็น",
      )},
      { summary: [
        L("Anomalies (update, insert, delete) come from storing a fact in more than one place.", "anomaly (update, insert, delete) เกิดจากการเก็บข้อเท็จจริงเดียวไว้หลายที่"),
        L("1NF: one value per cell. 2NF: depend on the whole key. 3NF: nothing depends on a non-key column.", "1NF: หนึ่งค่าต่อช่อง 2NF: ขึ้นกับ key ทั้งหมด 3NF: ไม่มีอะไรขึ้นกับคอลัมน์ที่ไม่ใช่ key"),
        L("Many-to-many becomes a join table such as `order_items`.", "many-to-many กลายเป็นตารางเชื่อม เช่น `order_items`"),
        L("Denormalize deliberately, for measured read performance, with a plan to keep copies in sync.", "denormalize อย่างตั้งใจ เพื่อความเร็วในการอ่านที่วัดแล้ว และมีแผนให้สำเนาตรงกันเสมอ"),
      ]},
    ],
  },
  {
    section: PROD,
    title: L("Indexes and EXPLAIN", "Index และ EXPLAIN"),
    blocks: [
      { p: L(
        "A query that takes 2 ms on your laptop can take 20 seconds in production, because production has 50 million rows. Interviewers often ask 'why is this query slow?', and the answer is usually an **index**. This lesson explains what an index is, which queries it helps, and how to check with `EXPLAIN`.",
        "query ที่ใช้ 2 ms บนเครื่องเราอาจใช้ 20 วินาทีบน production เพราะ production มี 50 ล้านแถว ผู้สัมภาษณ์มักถามว่า 'ทำไม query นี้ช้า?' และคำตอบมักเป็นเรื่อง **index** บทนี้อธิบายว่า index คืออะไร ช่วย query แบบไหน และตรวจสอบอย่างไรด้วย `EXPLAIN`",
      )},
      { h: L("Without an index: a full table scan", "ถ้าไม่มี index: full table scan") },
      { p: L(
        "Without an index, `WHERE user_id = 42` makes the database read **every row** and test each one. That is a **full table scan** (Postgres calls it a 'Seq Scan'), and it costs O(n): twice the rows, twice the time.",
        "ถ้าไม่มี index, `WHERE user_id = 42` ทำให้ database ต้องอ่าน **ทุกแถว** แล้วทดสอบทีละแถว เรียกว่า **full table scan** (Postgres เรียกว่า 'Seq Scan') ใช้เวลา O(n): แถวเพิ่มสองเท่า เวลาก็เพิ่มสองเท่า",
      )},
      { h: L("What an index is", "index คืออะไร") },
      { p: L(
        "An index is a separate, **sorted** structure that maps column values to row locations, like the index at the back of a textbook: to find 'B-tree', you jump to the B section instead of reading every page. Most indexes are **B-trees**, balanced trees where a lookup takes O(log n) steps. For 50 million rows that's about 26 comparisons instead of 50 million.",
        "index คือโครงสร้างที่ **เรียงลำดับ** แยกไว้ต่างหาก จับคู่ค่าในคอลัมน์กับตำแหน่งของแถว เหมือนดัชนีท้ายหนังสือเรียน: จะหาคำว่า 'B-tree' ก็กระโดดไปหมวด B แทนการอ่านทุกหน้า index ส่วนใหญ่เป็น **B-tree** ซึ่งเป็น tree ที่สมดุล การค้นหาใช้ O(log n) ขั้น สำหรับ 50 ล้านแถวคือราว 26 ครั้งของการเปรียบเทียบ แทนที่จะเป็น 50 ล้านครั้ง",
      )},
      { p: L(
        "The cost: an index uses disk space, and **every** insert, update or delete must also update every index on the table. So index the columns you filter, join and sort on, not every column. Primary keys and UNIQUE columns get an index automatically. Foreign key columns do **not** in Postgres, so add one yourself; joins on them are very common.",
        "ราคาที่ต้องจ่ายคือ index ใช้พื้นที่ดิสก์ และ **ทุก** การ insert, update หรือ delete ต้องอัปเดตทุก index ของตารางด้วย จึงควรทำ index กับคอลัมน์ที่ใช้กรอง join และเรียง ไม่ใช่ทุกคอลัมน์ primary key และคอลัมน์ UNIQUE ได้ index อัตโนมัติ แต่คอลัมน์ foreign key **ไม่ได้** ใน Postgres ต้องเพิ่มเอง เพราะ join ด้วยคอลัมน์พวกนี้บ่อยมาก",
      )},
      { h: L("Reading EXPLAIN", "การอ่าน EXPLAIN") },
      { p: L(
        "`EXPLAIN` shows the **plan**: how the database intends to run a query. `EXPLAIN ANALYZE` actually runs it and adds real timings. Read the plan from the most indented line outwards. Here is the same query before and after adding an index (Postgres output, shortened; your numbers will differ):",
        "`EXPLAIN` แสดง **plan**: วิธีที่ database ตั้งใจจะรัน query ส่วน `EXPLAIN ANALYZE` รันจริงและเพิ่มเวลาที่ใช้จริงเข้าไป อ่าน plan จากบรรทัดที่เยื้องเข้าไปมากที่สุดออกมา นี่คือ query เดียวกันก่อนและหลังเพิ่ม index (ผลลัพธ์ของ Postgres แบบย่อ ตัวเลขของเราจะต่างไป):",
      )},
      { code: `EXPLAIN ANALYZE SELECT * FROM orders WHERE user_id = 42;
-- Seq Scan on orders  (cost=0.00..18334.00 rows=5 width=40) (actual time=0.9..95.1 rows=5 loops=1)
--   Filter: (user_id = 42)
--   Rows Removed by Filter: 999995              ← read a million rows to keep 5
-- Execution Time: 95.2 ms

CREATE INDEX idx_orders_user ON orders (user_id);

EXPLAIN ANALYZE SELECT * FROM orders WHERE user_id = 42;
-- Index Scan using idx_orders_user on orders  (cost=0.42..8.5 rows=5 width=40) (actual time=0.02..0.03 rows=5 loops=1)
--   Index Cond: (user_id = 42)
-- Execution Time: 0.05 ms`, lang: "sql" },
      { list: [
        L("**Seq Scan:** reads the whole table. Fine for small tables or when you need most rows.", "**Seq Scan:** อ่านทั้งตาราง ไม่เป็นไรถ้าตารางเล็ก หรือต้องการแถวส่วนใหญ่"),
        L("**Index Scan:** uses the index to find rows, then reads each row from the table.", "**Index Scan:** ใช้ index หาแถว แล้วอ่านแต่ละแถวจากตาราง"),
        L("**Index Only Scan:** every needed column is in the index, so the table isn't touched at all.", "**Index Only Scan:** ทุกคอลัมน์ที่ต้องใช้อยู่ใน index แล้ว จึงไม่ต้องแตะตารางเลย"),
        L("**Bitmap Heap Scan:** uses the index for many matching rows, then reads them in disk order.", "**Bitmap Heap Scan:** ใช้ index กับแถวที่ตรงจำนวนมาก แล้วอ่านตามลำดับบนดิสก์"),
        L("Joins appear as **Nested Loop**, **Hash Join** or **Merge Join**. A big gap between estimated `rows=` and actual rows means the statistics are stale; run `ANALYZE`.", "join จะปรากฏเป็น **Nested Loop**, **Hash Join** หรือ **Merge Join** ถ้า `rows=` ที่ประมาณไว้ต่างจากจำนวนจริงมาก แปลว่าสถิติเก่าแล้ว ให้รัน `ANALYZE`"),
      ]},
      { h: L("Composite indexes and the leftmost-prefix rule", "Composite index และกฎ leftmost prefix") },
      { p: L(
        "A **composite** index covers several columns. An index on `(user_id, status)` is sorted by `user_id` first, then by `status` within each user, like a phone book sorted by last name then first name. It helps queries on `user_id` alone, or on `user_id` and `status` together. It does **not** help a query on `status` alone, just as a phone book can't quickly find everyone named 'Ada'. You can check this yourself in SQLite with `EXPLAIN QUERY PLAN`:",
        "index แบบ **composite** ครอบคลุมหลายคอลัมน์ index บน `(user_id, status)` เรียงตาม `user_id` ก่อน แล้วเรียงตาม `status` ภายในแต่ละ user เหมือนสมุดโทรศัพท์ที่เรียงตามนามสกุลแล้วตามชื่อ มันช่วย query ที่ใช้ `user_id` อย่างเดียว หรือใช้ `user_id` กับ `status` พร้อมกัน แต่ **ไม่** ช่วย query ที่ใช้ `status` อย่างเดียว เหมือนสมุดโทรศัพท์ที่หาทุกคนชื่อ 'Ada' ได้ไม่เร็ว ตรวจเองได้ใน SQLite ด้วย `EXPLAIN QUERY PLAN`:",
      )},
      { code: `CREATE INDEX idx_orders_user_status ON orders (user_id, status);

EXPLAIN QUERY PLAN SELECT * FROM orders WHERE user_id = 1;
-- SEARCH orders USING INDEX idx_orders_user_status (user_id=?)              ✔
EXPLAIN QUERY PLAN SELECT * FROM orders WHERE user_id = 1 AND status = 'paid';
-- SEARCH orders USING INDEX idx_orders_user_status (user_id=? AND status=?) ✔
EXPLAIN QUERY PLAN SELECT * FROM orders WHERE status = 'paid';
-- SCAN orders                                                               ✘ full scan
EXPLAIN QUERY PLAN SELECT status FROM orders WHERE user_id = 1;
-- SEARCH orders USING COVERING INDEX idx_orders_user_status (user_id=?)     ✔ index only`, lang: "sql" },
      { p: L(
        "The last line shows a **covering index**: the query needs only `user_id` and `status`, both stored in the index, so the table is never read.",
        "บรรทัดสุดท้ายแสดง **covering index**: query ต้องใช้แค่ `user_id` และ `status` ซึ่งเก็บอยู่ใน index ทั้งคู่ จึงไม่ต้องอ่านตารางเลย",
      )},
      { h: L("When an index is not used", "เมื่อ index ไม่ถูกใช้") },
      { list: [
        L("You wrap the column in a function: `WHERE LOWER(email) = 'a@x.io'`. Fix: an expression index, `CREATE INDEX ON users (LOWER(email))`.", "ครอบคอลัมน์ด้วย function: `WHERE LOWER(email) = 'a@x.io'` แก้ด้วย expression index: `CREATE INDEX ON users (LOWER(email))`"),
        L("A `LIKE` that starts with a wildcard: `LIKE '%gmail.com'`. A B-tree can only use a known prefix like `LIKE 'ada%'`.", "`LIKE` ที่ขึ้นต้นด้วย wildcard: `LIKE '%gmail.com'` B-tree ใช้ได้เฉพาะเมื่อรู้ส่วนต้น เช่น `LIKE 'ada%'`"),
        L("The condition matches a large share of the table (low **selectivity**), such as `WHERE active = true` when 95% are active. Scanning is cheaper, so the planner skips the index.", "เงื่อนไขตรงกับแถวสัดส่วนใหญ่ของตาราง (**selectivity** ต่ำ) เช่น `WHERE active = true` เมื่อ 95% active อยู่แล้ว การ scan ถูกกว่า planner จึงไม่ใช้ index"),
        L("The table is tiny. Reading 100 rows directly is faster than walking an index.", "ตารางเล็กมาก การอ่าน 100 แถวตรงๆ เร็วกว่าการเดินผ่าน index"),
      ]},
      { h: L("Fast deep pages: keyset pagination", "หน้าลึกที่เร็ว: keyset pagination") },
      { p: L(
        "`LIMIT 20 OFFSET 100000` still reads and throws away 100000 rows, so deep pages get slower and slower. **Keyset** (or cursor) pagination remembers the last row you showed and asks for rows after it. With an index on `id`, every page is equally fast.",
        "`LIMIT 20 OFFSET 100000` ยังต้องอ่านแล้วทิ้ง 100000 แถว หน้าลึกๆ จึงช้าลงเรื่อยๆ ส่วนการแบ่งหน้าแบบ **keyset** (หรือ cursor) จำแถวสุดท้ายที่แสดงไปแล้วขอแถวที่อยู่ถัดจากนั้น ถ้ามี index บน `id` ทุกหน้าจะเร็วเท่ากัน",
      )},
      { code: `-- page 1
SELECT id, title FROM posts ORDER BY id LIMIT 20;
-- the last id shown was 3480 → page 2:
SELECT id, title FROM posts WHERE id > 3480 ORDER BY id LIMIT 20;`, lang: "sql" },
      { summary: [
        L("No index → full scan, O(n). B-tree index → O(log n) lookup, but slower writes and more disk.", "ไม่มี index → full scan O(n) มี B-tree index → ค้นหา O(log n) แต่เขียนช้าลงและใช้ดิสก์มากขึ้น"),
        L("Index the columns you filter, join and sort on; Postgres doesn't index foreign keys for you.", "ทำ index คอลัมน์ที่ใช้กรอง join และเรียง และ Postgres ไม่ทำ index ให้ foreign key เอง"),
        L("`EXPLAIN ANALYZE`: Seq Scan vs Index Scan vs Index Only Scan.", "`EXPLAIN ANALYZE`: Seq Scan vs Index Scan vs Index Only Scan"),
        L("Composite indexes follow the leftmost-prefix rule; functions and leading `%` defeat indexes.", "composite index ทำตามกฎ leftmost prefix และ function กับ `%` ที่ขึ้นต้นทำให้ใช้ index ไม่ได้"),
        L("Keyset pagination (`WHERE id > last`) keeps deep pages fast.", "keyset pagination (`WHERE id > last`) ทำให้หน้าลึกยังเร็ว"),
      ]},
    ],
  },
  {
    section: PROD,
    title: L("Transactions and isolation", "Transaction และ isolation"),
    blocks: [
      { p: L(
        "Imagine transferring 100 baht: subtract from one account, then add to another. If the server crashes between the two statements, money disappears. A **transaction** groups statements so they succeed or fail as **one unit**. This lesson covers how to use transactions, the ACID guarantees, what goes wrong when transactions run at the same time (with timelines), and how isolation levels and locks prevent it.",
        "ลองนึกถึงการโอนเงิน 100 บาท: หักจากบัญชีหนึ่ง แล้วเพิ่มเข้าอีกบัญชี ถ้า server ล่มระหว่างสองคำสั่ง เงินจะหายไป **transaction** รวมคำสั่งไว้ให้สำเร็จหรือล้มเหลวพร้อมกันเป็น **หน่วยเดียว** บทนี้สอนวิธีใช้ transaction, คุณสมบัติ ACID, ปัญหาที่เกิดเมื่อหลาย transaction ทำงานพร้อมกัน (พร้อม timeline) และวิธีที่ isolation level กับ lock ป้องกันมัน",
      )},
      { h: L("BEGIN, COMMIT, ROLLBACK", "BEGIN, COMMIT, ROLLBACK") },
      { p: L(
        "Everything between `BEGIN` and `COMMIT` becomes permanent together. `ROLLBACK` undoes all of it, as if none of it happened. Other sessions don't see your changes until you commit. Without `BEGIN`, each statement is its own tiny transaction (**autocommit**).",
        "ทุกอย่างระหว่าง `BEGIN` กับ `COMMIT` ถูกบันทึกถาวรพร้อมกัน `ROLLBACK` ยกเลิกทั้งหมดเหมือนไม่เคยเกิดขึ้น และ session อื่นจะไม่เห็นการเปลี่ยนแปลงจนกว่าเราจะ commit ถ้าไม่มี `BEGIN` แต่ละคำสั่งเป็น transaction เล็กๆ ของตัวเอง (**autocommit**)",
      )},
      { code: `-- accounts before:  id 1 → 500,  id 2 → 300
BEGIN;
UPDATE accounts SET balance = balance - 100 WHERE id = 1;   -- 1 → 400 (only we see it)
UPDATE accounts SET balance = balance + 100 WHERE id = 2;   -- 2 → 400 (only we see it)
COMMIT;
-- accounts after:   id 1 → 400,  id 2 → 400   (total still 800)

BEGIN;
UPDATE accounts SET balance = balance - 100 WHERE id = 1;
ROLLBACK;
-- nothing changed: id 1 is still 400`, lang: "sql" },
      { warn: L(
        "In Postgres, once a statement inside a transaction fails, the transaction is broken: every following statement fails with `current transaction is aborted, commands ignored until end of transaction block`. You must `ROLLBACK` (or roll back to a `SAVEPOINT`) and start again.",
        "ใน Postgres เมื่อคำสั่งใดใน transaction ล้มเหลว transaction นั้นก็เสียไปแล้ว ทุกคำสั่งต่อจากนั้นจะ error ว่า `current transaction is aborted, commands ignored until end of transaction block` ต้อง `ROLLBACK` (หรือ rollback กลับไปที่ `SAVEPOINT`) แล้วเริ่มใหม่",
      )},
      { h: L("ACID", "ACID") },
      { list: [
        L("**Atomicity:** all of the transaction happens, or none of it.", "**Atomicity:** transaction เกิดขึ้นทั้งหมด หรือไม่เกิดเลย"),
        L("**Consistency:** every constraint still holds after it commits.", "**Consistency:** ทุก constraint ยังถูกต้องหลัง commit"),
        L("**Isolation:** concurrent transactions don't see each other's half-finished work.", "**Isolation:** transaction ที่ทำพร้อมกันไม่เห็นงานที่ทำค้างของกันและกัน"),
        L("**Durability:** once committed, the data survives a crash, because it is already in the write-ahead log (WAL) on disk.", "**Durability:** เมื่อ commit แล้ว ข้อมูลไม่หายแม้เครื่องล่ม เพราะอยู่ใน write-ahead log (WAL) บนดิสก์แล้ว"),
      ]},
      { h: L("What goes wrong under concurrency", "ปัญหาเมื่อทำงานพร้อมกัน") },
      { p: L(
        "When two transactions overlap, several classic problems (**anomalies**) can appear. Read each timeline from top to bottom; T1 and T2 are two sessions running at the same time.",
        "เมื่อสอง transaction ทับซ้อนกัน อาจเกิดปัญหาคลาสสิก (**anomaly**) หลายแบบ อ่านแต่ละ timeline จากบนลงล่าง T1 และ T2 คือสอง session ที่ทำงานพร้อมกัน",
      )},
      { code: `DIRTY READ: reading data that was never committed
  T1: UPDATE accounts SET balance = 0 WHERE id = 1;
  T2:                                  SELECT balance ... → 0      ← sees uncommitted data
  T1: ROLLBACK;                                                   ← the 0 never really existed

NON-REPEATABLE READ: same row, two different answers
  T1: SELECT balance WHERE id = 1 → 400
  T2:                                  UPDATE ... SET balance = 900 WHERE id = 1; COMMIT;
  T1: SELECT balance WHERE id = 1 → 900                            ← changed under us

PHANTOM READ: same query, new rows appear
  T1: SELECT COUNT(*) FROM orders WHERE user_id = 1 → 3
  T2:                                  INSERT INTO orders (user_id ...) VALUES (1 ...); COMMIT;
  T1: SELECT COUNT(*) FROM orders WHERE user_id = 1 → 4

LOST UPDATE: read-modify-write in the application
  T1: SELECT stock → 1                 T2: SELECT stock → 1
  T1: UPDATE ... SET stock = 0         T2: UPDATE ... SET stock = 0
  → two items sold, stock only went down by one`, lang: "text" },
      { h: L("Isolation levels", "Isolation level") },
      { p: L(
        "The SQL standard defines four **isolation levels** by which anomalies they forbid. Stronger levels are safer but cause more waiting or more retries.",
        "มาตรฐาน SQL นิยาม **isolation level** สี่ระดับตามว่าห้าม anomaly แบบไหนบ้าง ระดับที่แข็งกว่าปลอดภัยกว่า แต่ต้องรอหรือ retry มากขึ้น",
      )},
      { code: `level              dirty read   non-repeatable   phantom
------------------ ------------ ---------------- ---------------------------
READ UNCOMMITTED   possible*    possible         possible
READ COMMITTED     prevented    possible         possible      ← Postgres default
REPEATABLE READ    prevented    prevented        possible**    ← MySQL InnoDB default
SERIALIZABLE       prevented    prevented        prevented

*  Postgres never shows dirty reads, even at READ UNCOMMITTED.
** Postgres's REPEATABLE READ uses a snapshot, so it also prevents phantoms.`, lang: "text" },
      { code: `BEGIN ISOLATION LEVEL SERIALIZABLE;
-- ... reads and writes ...
COMMIT;
-- may fail with:
-- ERROR:  could not serialize access due to read/write dependencies among transactions
-- → this is expected: retry the whole transaction`, lang: "sql" },
      { tip: L(
        "If you use SERIALIZABLE (or REPEATABLE READ in Postgres), your code **must** retry on serialization errors (SQLSTATE `40001`). That's the price of the stronger guarantee.",
        "ถ้าใช้ SERIALIZABLE (หรือ REPEATABLE READ ใน Postgres) โค้ดของเรา **ต้อง** retry เมื่อเจอ serialization error (SQLSTATE `40001`) นั่นคือราคาของการรับประกันที่แข็งกว่า",
      )},
      { h: L("Fixing the lost update", "การแก้ lost update") },
      { p: L(
        "Two people buy the last item at once. There are three standard fixes, from simplest to most flexible:",
        "สองคนซื้อสินค้าชิ้นสุดท้ายพร้อมกัน วิธีแก้มาตรฐานมีสามแบบ จากง่ายที่สุดไปยืดหยุ่นที่สุด:",
      )},
      { list: [
        L("**Do it in one atomic statement.** `UPDATE products SET stock = stock - 1 WHERE id = 7 AND stock > 0`. The database locks the row while updating. If it reports `UPDATE 0`, the item was sold out.", "**ทำในคำสั่งเดียวแบบ atomic** `UPDATE products SET stock = stock - 1 WHERE id = 7 AND stock > 0` database lock แถวระหว่าง update ถ้ารายงาน `UPDATE 0` แปลว่าสินค้าหมดแล้ว"),
        L("**Pessimistic lock:** `SELECT … FOR UPDATE` locks the row, so the second buyer **waits** until the first commits, then reads the new value.", "**Pessimistic lock:** `SELECT … FOR UPDATE` lock แถวไว้ คนที่สองจึงต้อง **รอ** จนคนแรก commit แล้วจึงอ่านค่าใหม่"),
        L("**Optimistic lock:** keep a `version` column and only update if it hasn't changed since you read it. Zero rows updated means someone beat you, so retry.", "**Optimistic lock:** มีคอลัมน์ `version` และ update เฉพาะเมื่อมันยังไม่เปลี่ยนตั้งแต่ที่อ่าน ถ้า update ได้ 0 แถว แปลว่ามีคนทำก่อน ให้ retry"),
      ]},
      { code: `-- 1. atomic statement
UPDATE products SET stock = stock - 1 WHERE id = 7 AND stock > 0;   -- UPDATE 1 or UPDATE 0

-- 2. pessimistic
BEGIN;
SELECT stock FROM products WHERE id = 7 FOR UPDATE;   -- other buyers wait here
UPDATE products SET stock = stock - 1 WHERE id = 7;
COMMIT;                                               -- the next buyer continues

-- 3. optimistic (read version 3 earlier)
UPDATE products
SET stock = stock - 1, version = version + 1
WHERE id = 7 AND version = 3;          -- UPDATE 0 → someone changed it, retry`, lang: "sql" },
      { tip: L(
        "Use pessimistic locks when conflicts are frequent and short (inventory, seat booking). Use optimistic locks when conflicts are rare (editing a profile), because nobody waits.",
        "ใช้ lock แบบ pessimistic เมื่อชนกันบ่อยและใช้เวลาสั้น (สต็อกสินค้า, จองที่นั่ง) ใช้แบบ optimistic เมื่อชนกันน้อย (แก้ไขโปรไฟล์) เพราะไม่มีใครต้องรอ",
      )},
      { h: L("Deadlocks", "Deadlock") },
      { p: L(
        "A **deadlock** happens when two transactions each hold a lock the other needs. Neither can continue, so Postgres detects it after about a second and kills one of them with `ERROR: deadlock detected`. The standard prevention is to always lock rows in the **same order** (for example, by ascending id).",
        "**deadlock** เกิดเมื่อสอง transaction ต่างถือ lock ที่อีกฝ่ายต้องการ ไม่มีใครไปต่อได้ Postgres จึงตรวจพบหลังประมาณหนึ่งวินาที แล้วยกเลิกตัวหนึ่งด้วย `ERROR: deadlock detected` วิธีป้องกันมาตรฐานคือ lock แถวใน **ลำดับเดียวกัน** เสมอ (เช่น เรียงตาม id จากน้อยไปมาก)",
      )},
      { code: `T1: UPDATE accounts ... WHERE id = 1;   -- T1 locks row 1
T2: UPDATE accounts ... WHERE id = 2;   -- T2 locks row 2
T1: UPDATE accounts ... WHERE id = 2;   -- T1 waits for T2
T2: UPDATE accounts ... WHERE id = 1;   -- T2 waits for T1 → deadlock, one is aborted`, lang: "text" },
      { summary: [
        L("A transaction is all-or-nothing: BEGIN … COMMIT / ROLLBACK.", "transaction เป็นแบบทั้งหมดหรือไม่มีเลย: BEGIN … COMMIT / ROLLBACK"),
        L("ACID = Atomicity, Consistency, Isolation, Durability.", "ACID = Atomicity, Consistency, Isolation, Durability"),
        L("Anomalies: dirty, non-repeatable, phantom, lost update. Defaults: Postgres Read Committed, MySQL Repeatable Read.", "anomaly: dirty, non-repeatable, phantom, lost update ค่าเริ่มต้น: Postgres Read Committed, MySQL Repeatable Read"),
        L("Prefer one atomic UPDATE with a condition; otherwise `FOR UPDATE` (pessimistic) or a version column (optimistic).", "ใช้ UPDATE คำสั่งเดียวที่มีเงื่อนไขก่อน ไม่งั้นใช้ `FOR UPDATE` (pessimistic) หรือคอลัมน์ version (optimistic)"),
        L("Retry on serialization errors; lock rows in a consistent order to avoid deadlocks.", "retry เมื่อเจอ serialization error และ lock แถวในลำดับเดียวกันเพื่อเลี่ยง deadlock"),
      ]},
    ],
  },
  {
    section: PROD,
    title: L("Classic interview queries", "Query คลาสสิกที่ชอบออกสัมภาษณ์"),
    blocks: [
      { p: L(
        "A small set of SQL problems comes up in interviews again and again, often with a different story wrapped around it. If you recognise the pattern, you can solve the question quickly and spend your time on edge cases. Each section names the pattern, explains the idea, then shows the query and its result on the sample tables.",
        "โจทย์ SQL ชุดเล็กๆ ออกสัมภาษณ์ซ้ำแล้วซ้ำอีก บ่อยครั้งแค่เปลี่ยนเรื่องที่ครอบไว้ ถ้าจำรูปแบบได้ก็แก้ได้เร็ว และเหลือเวลาไปคิดเรื่อง edge case แต่ละหัวข้อบอกชื่อรูปแบบ อธิบายแนวคิด แล้วแสดง query และผลลัพธ์บนตารางตัวอย่าง",
      )},
      { h: L("Second highest and Nth highest", "ค่าสูงสุดอันดับสองและอันดับ N") },
      { p: L(
        "For the second highest, find the maximum among values **smaller than** the maximum. Because `MAX` of no rows is NULL, it correctly returns NULL when there is no second value, which interviewers check. For the Nth highest, take **distinct** values, sort them in descending order and skip N−1. `DISTINCT` matters: salaries 120000, 90000, 90000 have a 2nd highest of 90000 and a 3rd highest of 75000, not 90000 again.",
        "ค่าสูงสุดอันดับสอง: หาค่ามากที่สุดในบรรดาค่าที่ **น้อยกว่า** ค่าสูงสุด เพราะ `MAX` ของเซตว่างคือ NULL มันจึงคืน NULL ได้ถูกต้องเมื่อไม่มีค่าอันดับสอง ซึ่งผู้สัมภาษณ์มักเช็ก ส่วนอันดับ N: เอาค่าที่ **ไม่ซ้ำ** มาเรียงจากมากไปน้อยแล้วข้าม N−1 ตัว `DISTINCT` สำคัญ: เงินเดือน 120000, 90000, 90000 มีอันดับสองเป็น 90000 และอันดับสามเป็น 75000 ไม่ใช่ 90000 อีกรอบ",
      )},
      { code: `SELECT MAX(salary) AS second_highest
FROM employees
WHERE salary < (SELECT MAX(salary) FROM employees);
-- 90000

SELECT DISTINCT salary FROM employees
ORDER BY salary DESC
LIMIT 1 OFFSET 2;           -- 3rd highest (N − 1 = 2)
-- 75000`, lang: "sql" },
      { h: L("Finding and removing duplicates", "การหาและลบข้อมูลซ้ำ") },
      { p: L(
        "To **find** duplicates, group by the column and keep groups with more than one row. To **delete** them but keep one copy, delete every row for which another row with the same value and a smaller id exists.",
        "**หา** ข้อมูลซ้ำ: group ตามคอลัมน์แล้วเก็บกลุ่มที่มีมากกว่าหนึ่งแถว **ลบ** ข้อมูลซ้ำแต่เก็บไว้หนึ่งตัว: ลบทุกแถวที่มีอีกแถวซึ่งค่าเดียวกันและ id น้อยกว่าอยู่",
      )},
      { code: `-- subscribers: (1, a@x.io) (2, b@x.io) (3, a@x.io) (4, c@x.io) (5, b@x.io)
SELECT email, COUNT(*) AS n
FROM subscribers
GROUP BY email
HAVING COUNT(*) > 1;
-- a@x.io 2 · b@x.io 2

DELETE FROM subscribers a
USING subscribers b
WHERE a.email = b.email AND a.id > b.id;    -- Postgres: deletes ids 3 and 5
-- left: (1, a@x.io) (2, b@x.io) (4, c@x.io)`, lang: "sql" },
      { h: L("Comparing a row with a related row", "การเทียบแถวกับแถวที่เกี่ยวข้อง") },
      { p: L(
        "'Employees who earn more than their manager' is a self join: match each employee to their manager's row, then compare the two salaries. Gun earns 75000 and his manager Dao earns 70000.",
        "'พนักงานที่ได้เงินเดือนมากกว่าหัวหน้า' คือ self join: จับคู่พนักงานแต่ละคนกับแถวของหัวหน้า แล้วเทียบเงินเดือนทั้งสอง Gun ได้ 75000 และหัวหน้าของเขา Dao ได้ 70000",
      )},
      { code: `SELECT e.name
FROM employees e
JOIN employees m ON m.id = e.manager_id
WHERE e.salary > m.salary;
-- Gun`, lang: "sql" },
      { h: L("Latest row per group", "แถวล่าสุดของแต่ละกลุ่ม") },
      { p: L(
        "'Each user's most recent order' means numbering each user's orders from newest to oldest and keeping number 1. Use `ROW_NUMBER`, not `RANK`, if you want exactly one row even when two orders have the same timestamp. Postgres also has a shortcut: `SELECT DISTINCT ON (user_id) * FROM orders ORDER BY user_id, created_at DESC`.",
        "'order ล่าสุดของ user แต่ละคน' คือการให้เลขลำดับ order ของแต่ละ user จากใหม่ไปเก่าแล้วเก็บแถวที่เป็นเลข 1 ใช้ `ROW_NUMBER` ไม่ใช่ `RANK` ถ้าต้องการแถวเดียวพอดีแม้มีสอง order ที่เวลาเท่ากัน Postgres ยังมีทางลัด: `SELECT DISTINCT ON (user_id) * FROM orders ORDER BY user_id, created_at DESC`",
      )},
      { code: `SELECT *
FROM (
  SELECT o.*,
         ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY created_at DESC) AS rn
  FROM orders o
) t
WHERE rn = 1;
--  id  | user_id | total | status | created_at | rn
-- -----+---------+-------+--------+------------+----
--  104 |       1 |   200 | paid   | 2025-01-08 |  1
--  103 |       2 |   500 | paid   | 2025-01-07 |  1`, lang: "sql" },
      { h: L("Streaks: gaps and islands", "วันติดกัน: gaps and islands") },
      { p: L(
        "'Users who logged in 3 or more days in a row' is the famous **gaps and islands** problem. The trick: number each user's login days in order. For consecutive days, the day and the row number both go up by 1, so `day − row_number` stays **constant** within a streak and jumps when there is a gap. Group by that constant and count. Follow user 1, who logged in on days 1, 2, 3, 5, 6:",
        "'user ที่ login ติดกัน 3 วันขึ้นไป' คือโจทย์ **gaps and islands** ที่มีชื่อเสียง เคล็ดลับคือให้เลขลำดับวันที่ login ของแต่ละ user ถ้าเป็นวันติดกัน ทั้งวันที่และเลขลำดับจะเพิ่มทีละ 1 ค่า `day − row_number` จึง **คงที่** ตลอดช่วงที่ติดกัน และกระโดดเมื่อมีช่องว่าง แล้ว group ด้วยค่าคงที่นั้นและนับ ลองไล่ user 1 ที่ login วันที่ 1, 2, 3, 5, 6:",
      )},
      { code: `-- day:          1  2  3  5  6
-- row_number:   1  2  3  4  5
-- day - rn:     0  0  0  1  1     → island "0" has 3 days, island "1" has 2 days
SELECT user_id, MIN(day) AS start_day, COUNT(*) AS streak
FROM (
  SELECT user_id, day,
         day - ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY day) AS grp
  FROM logins
) t
GROUP BY user_id, grp
HAVING COUNT(*) >= 3;
--  user_id | start_day | streak
-- ---------+-----------+--------
--        1 |         1 |      3
--        2 |         3 |      4      (user 2: days 1, 3, 4, 5, 6)`, lang: "sql" },
      { p: L(
        "With real dates in Postgres, subtract an integer from a date: `login_date - (ROW_NUMBER() OVER (...))::int` gives a date that stays the same for each streak.",
        "ถ้าเป็นวันที่จริงใน Postgres ให้ลบจำนวนเต็มออกจาก date: `login_date - (ROW_NUMBER() OVER (...))::int` จะได้วันที่ที่คงที่ในแต่ละช่วงที่ติดกัน",
      )},
      { tip: L(
        "Before writing anything, say the **grain** of the answer out loud: 'one row per user' or 'one row per user per day'. Then check the edge cases: NULLs, ties (ROW_NUMBER vs RANK vs DENSE_RANK), an empty table and duplicates. Interviewers care about this more than syntax.",
        "ก่อนเขียนอะไร ให้พูด **ความละเอียด (grain)** ของคำตอบออกมา เช่น 'หนึ่งแถวต่อ user' หรือ 'หนึ่งแถวต่อ user ต่อวัน' แล้วเช็ก edge case: NULL, ค่าเท่ากัน (ROW_NUMBER vs RANK vs DENSE_RANK), ตารางว่าง และข้อมูลซ้ำ ผู้สัมภาษณ์สนใจเรื่องนี้มากกว่า syntax",
      )},
      { summary: [
        L("Second highest: MAX below the MAX; Nth: DISTINCT + ORDER BY DESC + OFFSET N−1.", "อันดับสอง: MAX ของค่าที่ต่ำกว่า MAX ส่วนอันดับ N: DISTINCT + ORDER BY DESC + OFFSET N−1"),
        L("Duplicates: GROUP BY … HAVING COUNT(*) > 1; delete with a self join keeping the smallest id.", "ข้อมูลซ้ำ: GROUP BY … HAVING COUNT(*) > 1 และลบด้วย self join โดยเก็บ id ที่เล็กที่สุด"),
        L("Compare with a related row: self join.", "เทียบกับแถวที่เกี่ยวข้อง: self join"),
        L("Latest per group: ROW_NUMBER() … WHERE rn = 1.", "ล่าสุดต่อกลุ่ม: ROW_NUMBER() … WHERE rn = 1"),
        L("Streaks: group by `day − ROW_NUMBER()`.", "วันติดกัน: group ด้วย `day − ROW_NUMBER()`"),
      ]},
    ],
  },
];
