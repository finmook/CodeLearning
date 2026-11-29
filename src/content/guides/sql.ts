import { L, type Lesson } from "../types";

export const lessons: Lesson[] = [
  {
    title: L("SELECT and the order a query runs in", "SELECT และลำดับการทำงานของ query"),
    blocks: [
      { p: L(
        "SQL is how you ask a relational database for data. You describe **what** you want, and the database works out **how** to get it. Almost every backend interview includes some SQL, either as a LeetCode-style database question or while you design a feature. This lesson covers the basic `SELECT`, the filters you'll use daily, and the single most useful idea for avoiding confusing errors: the order in which a query actually runs.",
        "SQL คือวิธีขอข้อมูลจาก database เชิงสัมพันธ์ เราบอกว่าต้องการ **อะไร** แล้ว database หาวิธีเอง **ว่าจะได้มาอย่างไร** การสัมภาษณ์ backend แทบทุกที่มี SQL ทั้งในรูปโจทย์ database แบบ LeetCode หรือระหว่างออกแบบ feature บทนี้สอน `SELECT` พื้นฐาน ตัวกรองที่ใช้ทุกวัน และแนวคิดที่มีประโยชน์ที่สุดในการเลี่ยง error ที่ชวนงง นั่นคือลำดับที่ query ทำงานจริง",
      )},
      { h: L("Written order vs run order", "ลำดับที่เขียน vs ลำดับที่ทำงาน") },
      { p: L(
        "You write clauses in this order: `SELECT … FROM … WHERE … GROUP BY … HAVING … ORDER BY … LIMIT`. But the database processes them differently. First it gathers rows from the tables, then filters them, groups them, filters the groups, and only **then** computes the columns you asked for. Sorting and limiting come last.",
        "เราเขียน clause ตามลำดับนี้: `SELECT … FROM … WHERE … GROUP BY … HAVING … ORDER BY … LIMIT` แต่ database ประมวลผลคนละลำดับ เริ่มจากรวบรวมแถวจากตาราง จากนั้นกรอง จัดกลุ่ม กรองกลุ่ม แล้ว **จึง** คำนวณคอลัมน์ที่เราขอ ส่วนการเรียงและจำกัดจำนวนทำเป็นอย่างสุดท้าย",
      )},
      { code: `SELECT   name, salary        -- 5. compute the output columns and aliases
FROM     employees           -- 1. take the rows (and do the joins)
WHERE    dept_id = 3         -- 2. keep only matching rows
GROUP BY ...                 -- 3. form groups
HAVING   ...                 -- 4. keep only matching groups
ORDER BY salary DESC         -- 6. sort
LIMIT    10 OFFSET 20;       -- 7. take one page` },
      { p: L(
        "This order explains a common error. Because `WHERE` runs before `SELECT`, an alias you define in `SELECT` doesn't exist yet when `WHERE` runs. `ORDER BY` runs after `SELECT`, so it can use the alias.",
        "ลำดับนี้อธิบาย error ที่พบบ่อย เพราะ `WHERE` ทำงานก่อน `SELECT` alias ที่ตั้งใน `SELECT` จึงยังไม่มีตอนที่ `WHERE` ทำงาน ส่วน `ORDER BY` ทำงานหลัง `SELECT` จึงใช้ alias ได้",
      )},
      { code: `SELECT salary * 12 AS yearly FROM employees WHERE yearly > 600000;      -- error
SELECT salary * 12 AS yearly FROM employees WHERE salary * 12 > 600000; -- OK
SELECT salary * 12 AS yearly FROM employees ORDER BY yearly DESC;       -- OK` },
      { h: L("Everyday filters", "ตัวกรองที่ใช้ทุกวัน") },
      { p: L(
        "`WHERE` takes any true/false condition. These operators cover most needs. `LIKE` matches patterns: `%` means 'any characters' and `_` means 'exactly one character'.",
        "`WHERE` รับเงื่อนไขที่เป็นจริง/เท็จอะไรก็ได้ operator เหล่านี้ครอบคลุมงานส่วนใหญ่ `LIKE` ใช้จับคู่ pattern: `%` แปลว่า 'ตัวอักษรอะไรก็ได้กี่ตัวก็ได้' และ `_` แปลว่า 'ตัวอักษรหนึ่งตัวพอดี'",
      )},
      { code: `SELECT DISTINCT city FROM users;                         -- unique values only
SELECT * FROM users  WHERE email LIKE '%@gmail.com';
SELECT * FROM orders WHERE total BETWEEN 100 AND 500;    -- inclusive on both ends
SELECT * FROM users  WHERE country IN ('TH', 'JP');
SELECT * FROM users  WHERE deleted_at IS NULL;` },
      { h: L("NULL is not a value", "NULL ไม่ใช่ค่า") },
      { p: L(
        "`NULL` means **unknown**. Any comparison with an unknown is also unknown, so `NULL = NULL` is not true; it is NULL, and `WHERE` drops the row. That is why you must write `IS NULL` and `IS NOT NULL`. `COALESCE` returns the first non-null argument, which is handy for display defaults.",
        "`NULL` แปลว่า **ไม่รู้ค่า** การเปรียบเทียบอะไรกับสิ่งที่ไม่รู้ก็ได้ผลเป็นไม่รู้ `NULL = NULL` จึงไม่ได้เป็นจริง แต่เป็น NULL และ `WHERE` จะทิ้งแถวนั้น จึงต้องเขียน `IS NULL` และ `IS NOT NULL` ส่วน `COALESCE` คืน argument ตัวแรกที่ไม่ใช่ null ใช้ใส่ค่าเริ่มต้นตอนแสดงผล",
      )},
      { code: `SELECT * FROM employees WHERE bonus = NULL;     -- always returns nothing
SELECT * FROM employees WHERE bonus IS NULL;    -- correct
SELECT name, COALESCE(phone, '-') AS phone FROM users;` },
      { warn: L(
        "`NOT IN (subquery)` returns **no rows at all** if the subquery produces even one NULL, because `x <> NULL` is unknown. Use `NOT EXISTS` instead; it handles NULLs correctly.",
        "`NOT IN (subquery)` จะคืน **ไม่มีแถวเลย** ถ้า subquery มี NULL แม้แต่ตัวเดียว เพราะ `x <> NULL` ได้ผลเป็นไม่รู้ ให้ใช้ `NOT EXISTS` แทน ซึ่งจัดการ NULL ได้ถูกต้อง",
      )},
      { h: L("CASE: if/else in a column", "CASE: if/else ในคอลัมน์") },
      { p: L(
        "`CASE` checks conditions in order and returns the first match. You can use it in `SELECT` to label rows, or inside an aggregate to count conditionally (see the GROUP BY lesson).",
        "`CASE` ตรวจเงื่อนไขตามลำดับแล้วคืนค่าของเงื่อนไขแรกที่ตรง ใช้ใน `SELECT` เพื่อติดป้ายให้แถว หรือใช้ใน aggregate เพื่อนับแบบมีเงื่อนไข (ดูในบท GROUP BY)",
      )},
      { code: `SELECT name,
       CASE WHEN salary >= 100000 THEN 'senior'
            WHEN salary >= 50000  THEN 'mid'
            ELSE 'junior'
       END AS band
FROM employees;` },
      { summary: [
        L("Run order: FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT.", "ลำดับการทำงาน: FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT"),
        L("Aliases can't be used in WHERE, but can in ORDER BY.", "ใช้ alias ใน WHERE ไม่ได้ แต่ใช้ใน ORDER BY ได้"),
        L("Use `IS NULL`, never `= NULL`; prefer `NOT EXISTS` over `NOT IN`.", "ใช้ `IS NULL` ห้ามใช้ `= NULL` และใช้ `NOT EXISTS` แทน `NOT IN`"),
      ]},
    ],
  },
  {
    title: L("Joins", "Join"),
    blocks: [
      { p: L(
        "Relational databases split data into separate tables to avoid duplication: users in one table, orders in another, linked by `orders.user_id`. A **join** puts them back together for a query. The type of join decides what happens to rows that have no partner on the other side, and getting that wrong is the most common SQL bug.",
        "database เชิงสัมพันธ์แยกข้อมูลเป็นหลายตารางเพื่อเลี่ยงการซ้ำ เช่น user อยู่ตารางหนึ่ง order อยู่อีกตาราง เชื่อมกันด้วย `orders.user_id` **join** ประกอบมันกลับเข้าด้วยกันเพื่อ query ชนิดของ join เป็นตัวกำหนดว่าแถวที่ไม่มีคู่อีกฝั่งจะเป็นอย่างไร และการเลือกผิดคือบั๊ก SQL ที่พบบ่อยที่สุด",
      )},
      { h: L("INNER JOIN: only matches", "INNER JOIN: เฉพาะที่ตรงกัน") },
      { p: L(
        "An inner join keeps only rows that match on **both** sides. A user with no orders doesn't appear, and neither does an order whose user was deleted. Writing plain `JOIN` means INNER. Give tables short aliases (`o`, `u`) so the column names stay readable.",
        "inner join เก็บเฉพาะแถวที่ตรงกันทั้ง **สองฝั่ง** user ที่ไม่มี order จะไม่ปรากฏ order ที่ user ถูกลบไปแล้วก็เช่นกัน การเขียน `JOIN` เฉยๆ หมายถึง INNER และควรตั้ง alias สั้นๆ ให้ตาราง (`o`, `u`) เพื่อให้ชื่อคอลัมน์อ่านง่าย",
      )},
      { code: `SELECT o.id, u.name
FROM orders o
JOIN users u ON u.id = o.user_id;` },
      { h: L("LEFT JOIN: keep everything on the left", "LEFT JOIN: เก็บทุกแถวทางซ้าย") },
      { p: L(
        "A left join keeps **every** row from the left table. Where there's no match on the right, the right-side columns are filled with NULL. Use it whenever the question says 'all users, with their orders if they have any'.",
        "left join เก็บ **ทุก** แถวจากตารางซ้าย ถ้าไม่มีคู่ทางขวา คอลัมน์ฝั่งขวาจะเป็น NULL ใช้เมื่อโจทย์บอกว่า 'user ทุกคน พร้อม order ถ้ามี'",
      )},
      { code: `SELECT u.name, o.id AS order_id
FROM users u
LEFT JOIN orders o ON o.user_id = u.id;
-- users with no orders appear once, with order_id = NULL` },
      { p: L(
        "That NULL lets you find rows with **no** match, called an **anti-join**: left join, then keep only the rows where the right side is NULL.",
        "NULL ตรงนั้นทำให้หาแถวที่ **ไม่มี** คู่ได้ เรียกว่า **anti-join**: left join แล้วเก็บเฉพาะแถวที่ฝั่งขวาเป็น NULL",
      )},
      { code: `-- users who have never ordered
SELECT u.*
FROM users u
LEFT JOIN orders o ON o.user_id = u.id
WHERE o.id IS NULL;` },
      { warn: L(
        "Putting a condition on the right table in `WHERE` (`WHERE o.status = 'paid'`) silently turns a LEFT JOIN into an INNER JOIN, because NULL rows fail the test. To filter the right side but still keep unmatched left rows, put the condition in `ON`: `LEFT JOIN orders o ON o.user_id = u.id AND o.status = 'paid'`.",
        "การใส่เงื่อนไขของตารางขวาไว้ใน `WHERE` (`WHERE o.status = 'paid'`) จะเปลี่ยน LEFT JOIN เป็น INNER JOIN แบบเงียบๆ เพราะแถวที่เป็น NULL ไม่ผ่านเงื่อนไข ถ้าต้องการกรองฝั่งขวาแต่ยังเก็บแถวซ้ายที่ไม่มีคู่ไว้ ให้ย้ายเงื่อนไขไปไว้ใน `ON`: `LEFT JOIN orders o ON o.user_id = u.id AND o.status = 'paid'`",
      )},
      { h: L("Self joins", "Self join") },
      { p: L(
        "A table can join to itself. This is how you handle hierarchies stored in one table, such as employees with a `manager_id` that points at another employee. Use two different aliases so the database knows which copy you mean.",
        "ตาราง join กับตัวเองได้ เป็นวิธีจัดการลำดับชั้นที่เก็บในตารางเดียว เช่นพนักงานที่มี `manager_id` ชี้ไปที่พนักงานอีกคน ใช้ alias สองชื่อเพื่อให้ database รู้ว่าหมายถึงสำเนาไหน",
      )},
      { code: `SELECT e.name AS employee, m.name AS manager
FROM employees e
LEFT JOIN employees m ON m.id = e.manager_id;   -- LEFT so the CEO (no manager) still shows` },
      { h: L("Other joins", "join แบบอื่น") },
      { list: [
        L("**RIGHT JOIN** is a left join with the tables swapped. People almost always rewrite it as a LEFT JOIN for readability.", "**RIGHT JOIN** คือ left join ที่สลับตาราง คนส่วนใหญ่เขียนใหม่เป็น LEFT JOIN เพื่อให้อ่านง่าย"),
        L("**FULL OUTER JOIN** keeps unmatched rows from both sides. It's useful for comparing two lists.", "**FULL OUTER JOIN** เก็บแถวที่ไม่มีคู่จากทั้งสองฝั่ง ใช้เปรียบเทียบสองรายการ"),
        L("**CROSS JOIN** pairs every row with every row (n × m). It's occasionally useful for generating combinations, such as every user × every day.", "**CROSS JOIN** จับคู่ทุกแถวกับทุกแถว (n × m) บางครั้งใช้สร้างทุกการผสม เช่น ทุก user × ทุกวัน"),
      ]},
      { tip: L(
        "Joining a **one-to-many** table multiplies rows: a user with 3 orders appears 3 times. If a `SUM` or `COUNT` looks too big after a join, this is almost always why. Aggregate in a subquery first, then join.",
        "การ join กับตารางแบบ **one-to-many** ทำให้แถวเพิ่มขึ้น user ที่มี 3 order จะปรากฏ 3 ครั้ง ถ้า `SUM` หรือ `COUNT` หลัง join ดูใหญ่เกินจริง สาเหตุแทบทุกครั้งคือเรื่องนี้ ให้ aggregate ใน subquery ก่อนแล้วค่อย join",
      )},
      { summary: [
        L("INNER = only matches; LEFT = every left row, NULLs where nothing matches.", "INNER = เฉพาะที่ตรงกัน, LEFT = ทุกแถวซ้ายและเป็น NULL ถ้าไม่มีคู่"),
        L("Anti-join: LEFT JOIN … WHERE right.id IS NULL.", "anti-join: LEFT JOIN … WHERE right.id IS NULL"),
        L("Right-table filters belong in ON if you want to keep unmatched rows.", "ถ้าต้องการเก็บแถวที่ไม่มีคู่ เงื่อนไขของตารางขวาต้องอยู่ใน ON"),
        L("One-to-many joins multiply rows; watch your sums.", "join แบบ one-to-many ทำให้แถวเพิ่ม ระวังผลรวม"),
      ]},
    ],
  },
  {
    title: L("Aggregates, GROUP BY and HAVING", "Aggregate, GROUP BY และ HAVING"),
    blocks: [
      { p: L(
        "Questions like 'how many orders per day?' or 'average salary per department?' need you to collapse many rows into a summary. **Aggregate functions** (`COUNT`, `SUM`, `AVG`, `MIN`, `MAX`) do the summarising, and `GROUP BY` decides what each summary row represents.",
        "คำถามอย่าง 'มี order กี่ตัวต่อวัน?' หรือ 'เงินเดือนเฉลี่ยของแต่ละแผนก?' ต้องยุบหลายแถวเป็นสรุป **aggregate function** (`COUNT`, `SUM`, `AVG`, `MIN`, `MAX`) ทำหน้าที่สรุป ส่วน `GROUP BY` กำหนดว่าแถวสรุปแต่ละแถวหมายถึงอะไร",
      )},
      { h: L("Aggregates over the whole table", "Aggregate ทั้งตาราง") },
      { p: L(
        "Without `GROUP BY`, an aggregate turns the whole table into one row. Note the three kinds of `COUNT`: `COUNT(*)` counts rows, `COUNT(col)` counts rows where that column is **not NULL**, and `COUNT(DISTINCT col)` counts different values.",
        "ถ้าไม่มี `GROUP BY` aggregate จะเปลี่ยนทั้งตารางเป็นแถวเดียว ให้สังเกต `COUNT` สามแบบ: `COUNT(*)` นับแถว, `COUNT(col)` นับแถวที่คอลัมน์นั้น **ไม่เป็น NULL** และ `COUNT(DISTINCT col)` นับค่าที่ไม่ซ้ำกัน",
      )},
      { code: `SELECT COUNT(*)             AS people,
       COUNT(manager_id)    AS with_manager,
       COUNT(DISTINCT city) AS cities,
       AVG(salary)          AS avg_salary,
       MAX(salary)          AS top
FROM employees;` },
      { h: L("GROUP BY: one row per group", "GROUP BY: หนึ่งแถวต่อกลุ่ม") },
      { p: L(
        "`GROUP BY dept_id` puts rows with the same department into one bucket, and every aggregate is computed per bucket. The result has one row per department.",
        "`GROUP BY dept_id` รวมแถวที่แผนกเดียวกันไว้ในถังเดียว และทุก aggregate คำนวณแยกตามถัง ผลลัพธ์จึงมีหนึ่งแถวต่อแผนก",
      )},
      { code: `SELECT dept_id, COUNT(*) AS people, AVG(salary) AS avg_salary
FROM employees
GROUP BY dept_id
ORDER BY avg_salary DESC;

-- group by an expression: orders per day
SELECT DATE(created_at) AS day, COUNT(*) AS orders
FROM orders
GROUP BY DATE(created_at)
ORDER BY day;` },
      { warn: L(
        "Every column in `SELECT` must be either in `GROUP BY` or inside an aggregate. `SELECT dept_id, name, COUNT(*) … GROUP BY dept_id` is an error: each department has many names, so which one should be shown?",
        "ทุกคอลัมน์ใน `SELECT` ต้องอยู่ใน `GROUP BY` หรืออยู่ใน aggregate `SELECT dept_id, name, COUNT(*) … GROUP BY dept_id` จะ error เพราะแต่ละแผนกมีหลายชื่อ แล้วจะให้แสดงชื่อไหน?",
      )},
      { h: L("WHERE vs HAVING", "WHERE vs HAVING") },
      { p: L(
        "Both filter, but at different moments. `WHERE` filters **rows** before grouping, so it can't see aggregates. `HAVING` filters **groups** after grouping, so it can. Filter rows with WHERE whenever possible; less data to group means a faster query.",
        "ทั้งสองใช้กรอง แต่ต่างจังหวะกัน `WHERE` กรอง **แถว** ก่อนจัดกลุ่ม จึงมองไม่เห็น aggregate ส่วน `HAVING` กรอง **กลุ่ม** หลังจัดกลุ่ม จึงใช้ aggregate ได้ ถ้าเป็นไปได้ให้กรองแถวด้วย WHERE เพราะข้อมูลที่ต้องจัดกลุ่มน้อยลง query ก็เร็วขึ้น",
      )},
      { code: `SELECT dept_id, COUNT(*) AS people
FROM employees
WHERE active = true          -- rows: only active employees
GROUP BY dept_id
HAVING COUNT(*) >= 5;        -- groups: only departments with 5+ of them` },
      { h: L("Counting with conditions", "การนับแบบมีเงื่อนไข") },
      { p: L(
        "To count several categories in one pass instead of running one query per category, put a `CASE` inside `SUM`. Postgres also has a cleaner `FILTER` clause.",
        "ถ้าจะนับหลายประเภทในรอบเดียวแทนการ query ทีละประเภท ให้ใส่ `CASE` ไว้ใน `SUM` ส่วน Postgres ยังมี clause `FILTER` ที่อ่านง่ายกว่า",
      )},
      { code: `SELECT SUM(CASE WHEN status = 'paid'     THEN 1 ELSE 0 END) AS paid,
       SUM(CASE WHEN status = 'refunded' THEN 1 ELSE 0 END) AS refunded,
       COUNT(*) FILTER (WHERE status = 'pending')           AS pending   -- Postgres
FROM orders;` },
      { summary: [
        L("`COUNT(*)` counts rows; `COUNT(col)` skips NULLs; `COUNT(DISTINCT col)` counts unique values.", "`COUNT(*)` นับแถว, `COUNT(col)` ข้าม NULL, `COUNT(DISTINCT col)` นับค่าไม่ซ้ำ"),
        L("Non-aggregated SELECT columns must appear in GROUP BY.", "คอลัมน์ใน SELECT ที่ไม่ได้ aggregate ต้องอยู่ใน GROUP BY"),
        L("WHERE filters rows before grouping; HAVING filters groups after.", "WHERE กรองแถวก่อนจัดกลุ่ม ส่วน HAVING กรองกลุ่มหลังจัดกลุ่ม"),
        L("`SUM(CASE WHEN … THEN 1 ELSE 0 END)` counts by condition in one pass.", "`SUM(CASE WHEN … THEN 1 ELSE 0 END)` นับตามเงื่อนไขในรอบเดียว"),
      ]},
    ],
  },
  {
    title: L("Subqueries and CTEs", "Subquery และ CTE"),
    blocks: [
      { p: L(
        "Many questions need two steps: first compute something (an average, a ranking, a list of IDs), then use it. You can nest the first step inside the second as a **subquery**, or name it up front as a **CTE** (common table expression). This lesson covers the different kinds of subqueries, `EXISTS`, CTEs and recursive CTEs for tree data.",
        "คำถามหลายข้อต้องใช้สองขั้นตอน: คำนวณบางอย่างก่อน (ค่าเฉลี่ย, อันดับ, รายการ ID) แล้วจึงนำไปใช้ เราซ้อนขั้นแรกไว้ในขั้นที่สองเป็น **subquery** หรือตั้งชื่อไว้ข้างหน้าเป็น **CTE** (common table expression) ก็ได้ บทนี้สอน subquery แบบต่างๆ, `EXISTS`, CTE และ recursive CTE สำหรับข้อมูลแบบ tree",
      )},
      { h: L("Scalar subqueries", "Scalar subquery") },
      { p: L(
        "A subquery that returns a single value can be used anywhere a value fits. Here it computes the company average once, and the outer query compares every employee with it.",
        "subquery ที่คืนค่าเดียวใช้ได้ทุกที่ที่ใส่ค่าได้ ตัวอย่างนี้คำนวณค่าเฉลี่ยของทั้งบริษัทครั้งเดียว แล้ว query ด้านนอกเทียบพนักงานทุกคนกับค่านั้น",
      )},
      { code: `SELECT name, salary
FROM employees
WHERE salary > (SELECT AVG(salary) FROM employees);` },
      { h: L("Correlated subqueries", "Correlated subquery") },
      { p: L(
        "A **correlated** subquery refers to the outer row (`e.dept_id`), so it is conceptually re-run for each row. This one compares each employee with **their own** department's average. It's easy to read, though a join with a pre-aggregated table is often faster on large data.",
        "subquery แบบ **correlated** อ้างถึงแถวด้านนอก (`e.dept_id`) จึงเหมือนถูกรันใหม่ทุกแถว ตัวอย่างนี้เทียบพนักงานแต่ละคนกับค่าเฉลี่ยของแผนก **ของเขาเอง** อ่านง่าย แต่ถ้าข้อมูลใหญ่ การ join กับตารางที่ aggregate ไว้ก่อนมักเร็วกว่า",
      )},
      { code: `SELECT e.name
FROM employees e
WHERE e.salary > (
  SELECT AVG(salary) FROM employees WHERE dept_id = e.dept_id
);` },
      { h: L("EXISTS", "EXISTS") },
      { p: L(
        "`EXISTS` asks 'is there at least one matching row?' It stops at the first match and handles NULLs correctly, so it is the safest way to express 'has some' (`EXISTS`) or 'has none' (`NOT EXISTS`). The `SELECT 1` inside doesn't matter; only whether a row exists does.",
        "`EXISTS` ถามว่า 'มีแถวที่ตรงอย่างน้อยหนึ่งแถวไหม?' มันหยุดทันทีที่เจอตัวแรกและจัดการ NULL ได้ถูกต้อง จึงเป็นวิธีที่ปลอดภัยที่สุดในการเขียน 'มีบ้าง' (`EXISTS`) หรือ 'ไม่มีเลย' (`NOT EXISTS`) ส่วน `SELECT 1` ข้างในไม่มีความหมาย สำคัญแค่ว่ามีแถวหรือไม่",
      )},
      { code: `-- users with at least one paid order
SELECT u.*
FROM users u
WHERE EXISTS (
  SELECT 1 FROM orders o WHERE o.user_id = u.id AND o.status = 'paid'
);` },
      { h: L("CTEs: name each step", "CTE: ตั้งชื่อให้แต่ละขั้น") },
      { p: L(
        "A CTE starts with `WITH name AS (...)` and then behaves like a temporary table for the rest of the query. You can define several, separated by commas, and each can use the ones before it. The query reads top to bottom as a list of steps, which is much easier to follow and debug than subqueries nested three levels deep.",
        "CTE เริ่มด้วย `WITH name AS (...)` แล้วทำตัวเหมือนตารางชั่วคราวสำหรับส่วนที่เหลือของ query ประกาศได้หลายตัวคั่นด้วย comma และแต่ละตัวใช้ตัวก่อนหน้าได้ query จึงอ่านจากบนลงล่างเป็นรายการขั้นตอน ซึ่งติดตามและ debug ง่ายกว่า subquery ที่ซ้อนกันสามชั้นมาก",
      )},
      { code: `WITH dept_avg AS (
  SELECT dept_id, AVG(salary) AS avg_salary
  FROM employees
  GROUP BY dept_id
)
SELECT e.name, e.salary, d.avg_salary
FROM employees e
JOIN dept_avg d ON d.dept_id = e.dept_id
WHERE e.salary > d.avg_salary;` },
      { tip: L(
        "In an interview, write one CTE per step and say aloud what each returns: 'dept_avg has one row per department with its average'. It shows clear thinking and makes your mistakes easy to spot.",
        "ตอนสัมภาษณ์ ให้เขียน CTE หนึ่งตัวต่อหนึ่งขั้น แล้วพูดออกมาว่าแต่ละตัวคืนอะไร เช่น 'dept_avg มีหนึ่งแถวต่อแผนกพร้อมค่าเฉลี่ย' มันแสดงว่าคิดเป็นระบบ และทำให้เห็นจุดผิดได้ง่าย",
      )},
      { h: L("Recursive CTEs", "Recursive CTE") },
      { p: L(
        "A recursive CTE walks a hierarchy of unknown depth, such as an org chart or a category tree. It has two parts joined by `UNION ALL`: the **anchor** (the starting rows) and the **recursive step** (rows that link to what has been found so far). It repeats until the step finds nothing new.",
        "recursive CTE ใช้เดินลำดับชั้นที่ไม่รู้ความลึก เช่น ผังองค์กรหรือ tree ของหมวดหมู่ มีสองส่วนเชื่อมกันด้วย `UNION ALL`: **anchor** (แถวเริ่มต้น) และ **ขั้น recursive** (แถวที่เชื่อมกับสิ่งที่เจอแล้ว) ทำซ้ำจนกว่าขั้นนั้นจะไม่เจออะไรใหม่",
      )},
      { code: `-- everyone who reports (directly or indirectly) to employee 1
WITH RECURSIVE team AS (
  SELECT id, name, manager_id FROM employees WHERE id = 1      -- anchor
  UNION ALL
  SELECT e.id, e.name, e.manager_id                            -- step
  FROM employees e
  JOIN team t ON e.manager_id = t.id
)
SELECT * FROM team;` },
      { h: L("UNION vs UNION ALL", "UNION vs UNION ALL") },
      { p: L(
        "Both stack the results of two queries on top of each other (they need the same columns). `UNION` also removes duplicate rows, which requires sorting or hashing. `UNION ALL` keeps everything and is faster. Use `UNION ALL` unless you really need de-duplication.",
        "ทั้งสองนำผลลัพธ์ของสอง query มาต่อกัน (ต้องมีคอลัมน์เหมือนกัน) `UNION` ตัดแถวที่ซ้ำออกด้วย ซึ่งต้อง sort หรือ hash ส่วน `UNION ALL` เก็บทุกแถวและเร็วกว่า ให้ใช้ `UNION ALL` เว้นแต่ต้องการตัดแถวซ้ำจริงๆ",
      )},
      { summary: [
        L("Scalar subqueries return one value; correlated ones reference the outer row.", "scalar subquery คืนค่าเดียว ส่วน correlated อ้างถึงแถวด้านนอก"),
        L("`EXISTS` / `NOT EXISTS` are the NULL-safe way to check for related rows.", "`EXISTS` / `NOT EXISTS` เป็นวิธีเช็กแถวที่เกี่ยวข้องที่ปลอดภัยกับ NULL"),
        L("CTEs turn nested logic into readable steps; `WITH RECURSIVE` walks trees.", "CTE เปลี่ยน logic ที่ซ้อนกันเป็นขั้นตอนที่อ่านง่าย และ `WITH RECURSIVE` ใช้เดิน tree"),
        L("Prefer `UNION ALL` to `UNION`.", "ใช้ `UNION ALL` แทน `UNION`"),
      ]},
    ],
  },
  {
    title: L("Window functions", "Window function"),
    blocks: [
      { p: L(
        "GROUP BY collapses rows: you get one row per group and lose the details. Often you want both, for example each employee **and** their rank within their department, or each day's revenue **and** the running total. **Window functions** compute across a set of related rows while keeping every row. They are the key to most 'top N per group' interview questions.",
        "GROUP BY ยุบแถว ได้หนึ่งแถวต่อกลุ่มและเสียรายละเอียดไป แต่บ่อยครั้งเราต้องการทั้งสองอย่าง เช่น พนักงานแต่ละคน **และ** อันดับของเขาในแผนก หรือรายได้ของแต่ละวัน **และ** ยอดสะสม **window function** คำนวณข้ามแถวที่เกี่ยวข้องโดยเก็บทุกแถวไว้ เป็นกุญแจของโจทย์สัมภาษณ์ 'top N ต่อกลุ่ม' เกือบทั้งหมด",
      )},
      { h: L("The OVER clause", "OVER clause") },
      { p: L(
        "A window function is any function followed by `OVER (...)`. Inside the parentheses, `PARTITION BY` splits rows into groups (like GROUP BY, but without collapsing them), and `ORDER BY` sets the order within each group. With an empty `OVER ()`, the window is the whole result.",
        "window function คือ function ใดๆ ที่ตามด้วย `OVER (...)` ในวงเล็บ `PARTITION BY` แบ่งแถวเป็นกลุ่ม (เหมือน GROUP BY แต่ไม่ยุบแถว) และ `ORDER BY` กำหนดลำดับภายในแต่ละกลุ่ม ถ้าเป็น `OVER ()` ว่างๆ window คือผลลัพธ์ทั้งหมด",
      )},
      { code: `SELECT name, dept_id, salary,
       AVG(salary) OVER (PARTITION BY dept_id) AS dept_avg,   -- every row keeps its own data
       salary - AVG(salary) OVER (PARTITION BY dept_id) AS diff_from_avg
FROM employees;` },
      { h: L("Ranking functions", "Function สำหรับจัดอันดับ") },
      { p: L(
        "The three ranking functions differ only in how they treat ties. With salaries 100, 90, 90, 80: `ROW_NUMBER` gives 1, 2, 3, 4 (ties broken arbitrarily), `RANK` gives 1, 2, 2, 4 (skips after a tie), and `DENSE_RANK` gives 1, 2, 2, 3 (no gaps). Pick the one that matches the question's meaning of 'top 3'.",
        "function จัดอันดับทั้งสามต่างกันแค่วิธีจัดการค่าที่เท่ากัน ถ้าเงินเดือนคือ 100, 90, 90, 80: `ROW_NUMBER` ให้ 1, 2, 3, 4 (ตัดสินค่าเท่ากันแบบสุ่ม), `RANK` ให้ 1, 2, 2, 4 (ข้ามเลขหลังค่าเท่ากัน) และ `DENSE_RANK` ให้ 1, 2, 2, 3 (ไม่มีช่องว่าง) ให้เลือกตัวที่ตรงกับความหมายของ 'top 3' ในโจทย์",
      )},
      { code: `SELECT name, dept_id, salary,
       ROW_NUMBER() OVER (PARTITION BY dept_id ORDER BY salary DESC) AS rn,     -- 1,2,3,4
       RANK()       OVER (PARTITION BY dept_id ORDER BY salary DESC) AS rnk,    -- 1,2,2,4
       DENSE_RANK() OVER (PARTITION BY dept_id ORDER BY salary DESC) AS drnk    -- 1,2,2,3
FROM employees;` },
      { h: L("Top N per group", "Top N ต่อกลุ่ม") },
      { p: L(
        "Window functions are computed **after** `WHERE`, so you can't filter on them directly. Compute the rank in a CTE, then filter in the outer query. This two-step pattern solves a huge number of interview questions.",
        "window function คำนวณ **หลัง** `WHERE` จึงกรองด้วยมันตรงๆ ไม่ได้ ให้คำนวณอันดับใน CTE แล้วกรองใน query ด้านนอก รูปแบบสองขั้นนี้แก้โจทย์สัมภาษณ์ได้จำนวนมาก",
      )},
      { code: `WITH ranked AS (
  SELECT *,
         DENSE_RANK() OVER (PARTITION BY dept_id ORDER BY salary DESC) AS r
  FROM employees
)
SELECT * FROM ranked WHERE r <= 3;      -- top 3 salaries in each department` },
      { h: L("Running totals and comparing rows", "ยอดสะสมและการเปรียบเทียบแถว") },
      { p: L(
        "An aggregate with `ORDER BY` inside `OVER` becomes **cumulative**: `SUM(revenue) OVER (ORDER BY day)` is the total so far. `LAG` reads a value from the previous row and `LEAD` from the next, which is how you compute day-over-day changes. A **frame** like `ROWS BETWEEN 6 PRECEDING AND CURRENT ROW` limits the window to a sliding range, for example a 7-day moving average.",
        "aggregate ที่มี `ORDER BY` ใน `OVER` จะกลายเป็นแบบ **สะสม** `SUM(revenue) OVER (ORDER BY day)` คือผลรวมจนถึงตอนนี้ `LAG` อ่านค่าจากแถวก่อนหน้าและ `LEAD` จากแถวถัดไป ใช้คำนวณการเปลี่ยนแปลงรายวัน ส่วน **frame** อย่าง `ROWS BETWEEN 6 PRECEDING AND CURRENT ROW` จำกัด window เป็นช่วงที่เลื่อนไป เช่นค่าเฉลี่ยเคลื่อนที่ 7 วัน",
      )},
      { code: `SELECT day, revenue,
       SUM(revenue) OVER (ORDER BY day)                                  AS running_total,
       revenue - LAG(revenue) OVER (ORDER BY day)                        AS change,
       AVG(revenue) OVER (ORDER BY day ROWS BETWEEN 6 PRECEDING AND CURRENT ROW) AS avg_7d
FROM daily_revenue;` },
      { summary: [
        L("Window functions add a computed column without collapsing rows.", "window function เพิ่มคอลัมน์ที่คำนวณได้โดยไม่ยุบแถว"),
        L("PARTITION BY = groups, ORDER BY = order within each group.", "PARTITION BY = กลุ่ม, ORDER BY = ลำดับในแต่ละกลุ่ม"),
        L("ROW_NUMBER 1234 · RANK 1224 · DENSE_RANK 1223.", "ROW_NUMBER 1234 · RANK 1224 · DENSE_RANK 1223"),
        L("Filter on a window result in an outer query or CTE; use LAG/LEAD and running SUMs for time series.", "กรองผลของ window ใน query ด้านนอกหรือ CTE และใช้ LAG/LEAD กับ SUM สะสมสำหรับข้อมูลตามเวลา"),
      ]},
    ],
  },
  {
    title: L("Tables, keys and indexes", "ตาราง, key และ index"),
    blocks: [
      { p: L(
        "So far we've only read data. This lesson covers how tables are defined, the constraints that keep data valid, how to insert, update and delete, and indexes, which are what make queries fast. Interviewers often ask 'why is this query slow?', and the answer is usually an index.",
        "ที่ผ่านมาเราอ่านข้อมูลอย่างเดียว บทนี้สอนวิธีนิยามตาราง constraint ที่ทำให้ข้อมูลถูกต้อง การ insert, update และ delete และ index ซึ่งเป็นสิ่งที่ทำให้ query เร็ว ผู้สัมภาษณ์มักถามว่า 'ทำไม query นี้ช้า?' และคำตอบมักเป็นเรื่อง index",
      )},
      { h: L("Creating tables with constraints", "การสร้างตารางพร้อม constraint") },
      { p: L(
        "**Constraints** are rules the database enforces on every write, so bad data can't get in even if the application has a bug. `PRIMARY KEY` uniquely identifies each row. `UNIQUE` forbids duplicates. `NOT NULL` makes a value required. `REFERENCES` creates a **foreign key**, so an order can't point at a user that doesn't exist. `CHECK` validates any condition.",
        "**constraint** คือกฎที่ database บังคับทุกครั้งที่เขียน ข้อมูลผิดจึงเข้าไปไม่ได้แม้ application จะมีบั๊ก `PRIMARY KEY` ระบุแต่ละแถวแบบไม่ซ้ำ `UNIQUE` ห้ามค่าซ้ำ `NOT NULL` บังคับให้ต้องมีค่า `REFERENCES` สร้าง **foreign key** order จึงชี้ไปที่ user ที่ไม่มีอยู่จริงไม่ได้ และ `CHECK` ตรวจเงื่อนไขอะไรก็ได้",
      )},
      { code: `CREATE TABLE users (
  id         BIGSERIAL PRIMARY KEY,
  email      TEXT NOT NULL UNIQUE,
  name       TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE orders (
  id      BIGSERIAL PRIMARY KEY,
  user_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  status  TEXT NOT NULL CHECK (status IN ('pending', 'paid', 'refunded')),
  total   NUMERIC(12, 2) NOT NULL          -- exact decimal for money
);` },
      { h: L("Changing data", "การเปลี่ยนข้อมูล") },
      { p: L(
        "`RETURNING` (Postgres) gives back the inserted or updated rows, so you get the new id without a second query. An **upsert** with `ON CONFLICT` inserts a row, or updates it if one with the same unique key already exists; `EXCLUDED` refers to the row you tried to insert.",
        "`RETURNING` (Postgres) คืนแถวที่ insert หรือ update กลับมา จึงได้ id ใหม่โดยไม่ต้อง query ครั้งที่สอง ส่วน **upsert** ด้วย `ON CONFLICT` จะ insert แถว หรือ update ถ้ามีแถวที่ unique key เดียวกันอยู่แล้ว โดย `EXCLUDED` หมายถึงแถวที่เราพยายาม insert",
      )},
      { code: `INSERT INTO users (email, name) VALUES ('ada@x.io', 'Ada') RETURNING id;

UPDATE orders SET status = 'paid' WHERE id = 9;
DELETE FROM orders WHERE status = 'pending' AND created_at < now() - interval '30 days';

INSERT INTO users (email, name) VALUES ('ada@x.io', 'Ada L.')
ON CONFLICT (email) DO UPDATE SET name = EXCLUDED.name;` },
      { warn: L(
        "An `UPDATE` or `DELETE` without `WHERE` changes **every row** in the table. Run the `WHERE` as a `SELECT` first to see what you're about to touch.",
        "`UPDATE` หรือ `DELETE` ที่ไม่มี `WHERE` จะเปลี่ยน **ทุกแถว** ในตาราง ให้ลองรัน `WHERE` นั้นเป็น `SELECT` ก่อน เพื่อดูว่ากำลังจะแตะแถวไหน",
      )},
      { h: L("How indexes work", "index ทำงานอย่างไร") },
      { p: L(
        "Without an index, `WHERE user_id = 42` makes the database read every row: a **full table scan**, O(n). An index is a separate sorted structure, usually a **B-tree**, that maps column values to row locations, so the lookup becomes O(log n). The cost: the index uses disk space, and every insert or update must also update it. So index the columns you filter, join and sort on, not everything.",
        "ถ้าไม่มี index, `WHERE user_id = 42` ทำให้ database ต้องอ่านทุกแถว เรียกว่า **full table scan** เป็น O(n) index คือโครงสร้างที่เรียงลำดับแยกไว้ ส่วนใหญ่เป็น **B-tree** ที่จับคู่ค่าในคอลัมน์กับตำแหน่งของแถว การค้นหาจึงเป็น O(log n) ราคาที่ต้องจ่ายคือ index ใช้พื้นที่ดิสก์ และทุกการ insert หรือ update ต้องอัปเดต index ด้วย จึงควรทำ index กับคอลัมน์ที่ใช้กรอง join และเรียง ไม่ใช่ทุกคอลัมน์",
      )},
      { code: `CREATE INDEX idx_orders_user_status ON orders (user_id, status);

EXPLAIN ANALYZE SELECT * FROM orders WHERE user_id = 42;
-- look for "Index Scan" (good) vs "Seq Scan" (full scan) in the plan` },
      { h: L("Composite indexes and the leftmost-prefix rule", "Composite index และกฎ leftmost prefix") },
      { p: L(
        "An index on `(user_id, status)` is sorted by `user_id` first, then by `status` within each user, like a phone book sorted by last name then first name. It helps queries on `user_id` alone, or on `user_id` and `status` together. It does **not** help a query on `status` alone, just as a phone book can't quickly find everyone named 'Ada'.",
        "index บน `(user_id, status)` เรียงตาม `user_id` ก่อน แล้วเรียงตาม `status` ภายในแต่ละ user เหมือนสมุดโทรศัพท์ที่เรียงตามนามสกุลแล้วตามชื่อ มันช่วย query ที่ใช้ `user_id` อย่างเดียว หรือใช้ `user_id` กับ `status` พร้อมกัน แต่ **ไม่** ช่วย query ที่ใช้ `status` อย่างเดียว เหมือนสมุดโทรศัพท์ที่หาทุกคนชื่อ 'Ada' ได้ไม่เร็ว",
      )},
      { tip: L(
        "An index is also skipped when you wrap the column in a function (`WHERE LOWER(email) = 'a@x.io'`) or start a `LIKE` with a wildcard (`LIKE '%gmail'`). For the first case, create an expression index: `CREATE INDEX ON users (LOWER(email))`.",
        "index จะไม่ถูกใช้ถ้าครอบคอลัมน์ด้วย function (`WHERE LOWER(email) = 'a@x.io'`) หรือขึ้นต้น `LIKE` ด้วย wildcard (`LIKE '%gmail'`) กรณีแรกแก้ได้ด้วย expression index: `CREATE INDEX ON users (LOWER(email))`",
      )},
      { h: L("Normalisation", "Normalisation") },
      { p: L(
        "**Normalisation** means organising tables so each fact is stored in exactly one place, so it can't get out of sync. The first three normal forms are what interviews ask about:",
        "**normalisation** คือการจัดตารางให้แต่ละข้อเท็จจริงถูกเก็บไว้ที่เดียว จะได้ไม่เกิดข้อมูลไม่ตรงกัน normal form สามระดับแรกคือสิ่งที่สัมภาษณ์ถาม:",
      )},
      { list: [
        L("**1NF:** each cell holds a single value. No comma-separated lists in a column.", "**1NF:** แต่ละช่องเก็บค่าเดียว ห้ามเก็บรายการคั่นด้วย comma ในคอลัมน์"),
        L("**2NF:** with a composite key, every column depends on the **whole** key, not just part of it.", "**2NF:** ถ้ามี composite key ทุกคอลัมน์ต้องขึ้นกับ key **ทั้งหมด** ไม่ใช่แค่บางส่วน"),
        L("**3NF:** no column depends on another non-key column. For example, don't store `city_name` next to `city_id`; look it up from a cities table.", "**3NF:** ไม่มีคอลัมน์ที่ขึ้นกับคอลัมน์อื่นที่ไม่ใช่ key เช่น อย่าเก็บ `city_name` คู่กับ `city_id` ให้ไปดูจากตาราง cities"),
        L("**Denormalising** (copying data for faster reads) is fine when it's a deliberate trade-off you can explain.", "**การ denormalise** (คัดลอกข้อมูลเพื่อให้อ่านเร็วขึ้น) ทำได้ถ้าเป็น trade-off ที่ตั้งใจและอธิบายได้"),
      ]},
      { summary: [
        L("Constraints (PK, UNIQUE, NOT NULL, FK, CHECK) protect data on every write.", "constraint (PK, UNIQUE, NOT NULL, FK, CHECK) ปกป้องข้อมูลทุกครั้งที่เขียน"),
        L("`RETURNING` and `ON CONFLICT … DO UPDATE` save round trips.", "`RETURNING` และ `ON CONFLICT … DO UPDATE` ลดการไปกลับ"),
        L("B-tree indexes turn scans into O(log n) lookups but slow down writes.", "B-tree index เปลี่ยนการ scan เป็นการค้นหา O(log n) แต่ทำให้การเขียนช้าลง"),
        L("Composite indexes follow the leftmost-prefix rule; check plans with `EXPLAIN ANALYZE`.", "composite index ทำตามกฎ leftmost prefix และตรวจ plan ด้วย `EXPLAIN ANALYZE`"),
      ]},
    ],
  },
  {
    title: L("Transactions and isolation", "Transaction และ isolation"),
    blocks: [
      { p: L(
        "Imagine transferring 100 baht: subtract from one account, add to another. If the server crashes between the two statements, money disappears. A **transaction** groups statements so they succeed or fail as one unit. This lesson covers how to use transactions, the ACID guarantees, what goes wrong when transactions run at the same time, and how isolation levels and locks prevent it.",
        "ลองนึกถึงการโอนเงิน 100 บาท: หักจากบัญชีหนึ่ง แล้วเพิ่มเข้าอีกบัญชี ถ้า server ล่มระหว่างสองคำสั่ง เงินจะหายไป **transaction** รวมคำสั่งไว้ให้สำเร็จหรือล้มเหลวพร้อมกันเป็นหน่วยเดียว บทนี้สอนวิธีใช้ transaction, คุณสมบัติ ACID, ปัญหาที่เกิดเมื่อหลาย transaction ทำงานพร้อมกัน และวิธีที่ isolation level กับ lock ป้องกันมัน",
      )},
      { h: L("BEGIN, COMMIT, ROLLBACK", "BEGIN, COMMIT, ROLLBACK") },
      { p: L(
        "Everything between `BEGIN` and `COMMIT` becomes permanent together. If anything goes wrong, `ROLLBACK` undoes all of it, as if none of it happened. Other sessions don't see your changes until you commit.",
        "ทุกอย่างระหว่าง `BEGIN` กับ `COMMIT` จะถูกบันทึกถาวรพร้อมกัน ถ้ามีอะไรผิดพลาด `ROLLBACK` จะยกเลิกทั้งหมดเหมือนไม่เคยเกิดขึ้น และ session อื่นจะไม่เห็นการเปลี่ยนแปลงจนกว่าเราจะ commit",
      )},
      { code: `BEGIN;
UPDATE accounts SET balance = balance - 100 WHERE id = 1;
UPDATE accounts SET balance = balance + 100 WHERE id = 2;
COMMIT;          -- or ROLLBACK; to undo both` },
      { h: L("ACID", "ACID") },
      { list: [
        L("**Atomicity:** all of the transaction happens, or none of it.", "**Atomicity:** transaction เกิดขึ้นทั้งหมด หรือไม่เกิดเลย"),
        L("**Consistency:** every constraint still holds after it commits.", "**Consistency:** ทุก constraint ยังถูกต้องหลัง commit"),
        L("**Isolation:** concurrent transactions don't see each other's half-finished work.", "**Isolation:** transaction ที่ทำพร้อมกันไม่เห็นงานที่ทำค้างของกันและกัน"),
        L("**Durability:** once committed, the data survives a crash (it's in the write-ahead log).", "**Durability:** เมื่อ commit แล้ว ข้อมูลไม่หายแม้เครื่องล่ม (เพราะอยู่ใน write-ahead log แล้ว)"),
      ]},
      { h: L("What goes wrong under concurrency", "ปัญหาเมื่อทำงานพร้อมกัน") },
      { p: L(
        "When two transactions overlap, three classic problems can appear. Isolation levels are defined by which of these they prevent.",
        "เมื่อสอง transaction ทับซ้อนกัน อาจเกิดปัญหาคลาสสิกสามอย่าง และ isolation level ถูกนิยามตามว่าป้องกันอะไรได้บ้าง",
      )},
      { list: [
        L("**Dirty read:** you read data another transaction wrote but hasn't committed, and it may roll back.", "**Dirty read:** อ่านข้อมูลที่ transaction อื่นเขียนแต่ยังไม่ commit และอาจถูก rollback"),
        L("**Non-repeatable read:** you read the same row twice and get different values, because someone committed in between.", "**Non-repeatable read:** อ่านแถวเดิมสองครั้งได้ค่าต่างกัน เพราะมีคน commit ระหว่างนั้น"),
        L("**Phantom read:** you run the same query twice and new rows appear.", "**Phantom read:** รัน query เดิมสองครั้งแล้วมีแถวใหม่โผล่มา"),
      ]},
      { h: L("Isolation levels", "Isolation level") },
      { p: L(
        "From weakest to strongest: **Read Uncommitted** allows dirty reads; **Read Committed** (Postgres's default) prevents them; **Repeatable Read** (MySQL InnoDB's default) also prevents non-repeatable reads; **Serializable** behaves as if transactions ran one after another. Stronger levels are safer but cause more waiting or retries.",
        "จากอ่อนไปแข็ง: **Read Uncommitted** ยอมให้เกิด dirty read, **Read Committed** (ค่าเริ่มต้นของ Postgres) ป้องกัน dirty read, **Repeatable Read** (ค่าเริ่มต้นของ MySQL InnoDB) ป้องกัน non-repeatable read ด้วย และ **Serializable** ทำตัวเหมือน transaction รันต่อกันทีละตัว ระดับที่แข็งกว่าปลอดภัยกว่า แต่ต้องรอหรือ retry มากขึ้น",
      )},
      { h: L("Locking: pessimistic and optimistic", "การ lock: แบบ pessimistic และ optimistic") },
      { p: L(
        "Consider two people buying the last item at once. Both read `stock = 1`, both subtract, and you've sold two. There are two standard fixes. **Pessimistic** locking: `SELECT … FOR UPDATE` locks the row, so the second buyer waits until the first commits. **Optimistic** locking: keep a `version` column and only update if it hasn't changed since you read it; if zero rows were updated, someone beat you, so retry.",
        "ลองนึกถึงสองคนซื้อสินค้าชิ้นสุดท้ายพร้อมกัน ทั้งคู่อ่านได้ `stock = 1` ทั้งคู่ลบหนึ่ง แล้วเราขายไปสองชิ้น วิธีแก้มาตรฐานมีสองแบบ แบบ **pessimistic**: `SELECT … FOR UPDATE` lock แถวไว้ คนที่สองจึงต้องรอจนกว่าคนแรก commit แบบ **optimistic**: มีคอลัมน์ `version` และ update เฉพาะเมื่อมันยังไม่เปลี่ยนตั้งแต่ที่เราอ่าน ถ้า update ได้ 0 แถว แปลว่ามีคนทำก่อน ให้ retry",
      )},
      { code: `-- pessimistic
BEGIN;
SELECT stock FROM products WHERE id = 7 FOR UPDATE;   -- others wait here
UPDATE products SET stock = stock - 1 WHERE id = 7;
COMMIT;

-- optimistic
UPDATE products
SET stock = stock - 1, version = version + 1
WHERE id = 7 AND version = 3;          -- 0 rows updated → someone changed it, retry` },
      { tip: L(
        "Use pessimistic locks when conflicts are frequent and short (inventory, seat booking). Use optimistic locks when conflicts are rare (editing a profile), because nobody waits.",
        "ใช้ lock แบบ pessimistic เมื่อชนกันบ่อยและใช้เวลาสั้น (สต็อกสินค้า, จองที่นั่ง) ใช้แบบ optimistic เมื่อชนกันน้อย (แก้ไขโปรไฟล์) เพราะไม่มีใครต้องรอ",
      )},
      { summary: [
        L("A transaction is all-or-nothing: BEGIN … COMMIT / ROLLBACK.", "transaction เป็นแบบทั้งหมดหรือไม่มีเลย: BEGIN … COMMIT / ROLLBACK"),
        L("ACID = Atomicity, Consistency, Isolation, Durability.", "ACID = Atomicity, Consistency, Isolation, Durability"),
        L("Anomalies: dirty, non-repeatable, phantom. Defaults: Postgres Read Committed, MySQL Repeatable Read.", "ปัญหา: dirty, non-repeatable, phantom ค่าเริ่มต้น: Postgres Read Committed, MySQL Repeatable Read"),
        L("`FOR UPDATE` = pessimistic; a version column = optimistic.", "`FOR UPDATE` = pessimistic ส่วนคอลัมน์ version = optimistic"),
      ]},
    ],
  },
  {
    title: L("Classic interview queries", "Query คลาสสิกที่ชอบออกสัมภาษณ์"),
    blocks: [
      { p: L(
        "A small set of SQL problems comes up in interviews again and again, often with a different story wrapped around it. If you recognise the pattern, you can solve the question quickly and spend your time on edge cases. Each section below names the pattern, explains the idea, then shows the query.",
        "โจทย์ SQL ชุดเล็กๆ ออกสัมภาษณ์ซ้ำแล้วซ้ำอีก บ่อยครั้งแค่เปลี่ยนเรื่องที่ครอบไว้ ถ้าจำรูปแบบได้ก็แก้ได้เร็ว และเหลือเวลาไปคิดเรื่อง edge case แต่ละหัวข้อด้านล่างบอกชื่อรูปแบบ อธิบายแนวคิด แล้วแสดง query",
      )},
      { h: L("Second highest and Nth highest", "ค่าสูงสุดอันดับสองและอันดับ N") },
      { p: L(
        "For the second highest, find the maximum among values smaller than the maximum. Because `MAX` of nothing is NULL, it correctly returns NULL when there is no second value, which interviewers check. For the Nth highest, take distinct values, sort them in descending order and skip N−1. Or use `DENSE_RANK` as in the window functions lesson.",
        "ค่าสูงสุดอันดับสอง: หาค่ามากที่สุดในบรรดาค่าที่น้อยกว่าค่าสูงสุด เพราะ `MAX` ของเซตว่างคือ NULL มันจึงคืน NULL ได้ถูกต้องเมื่อไม่มีค่าอันดับสอง ซึ่งผู้สัมภาษณ์มักเช็ก ส่วนอันดับ N: เอาค่าที่ไม่ซ้ำมาเรียงจากมากไปน้อยแล้วข้าม N−1 ตัว หรือใช้ `DENSE_RANK` แบบในบท window function",
      )},
      { code: `SELECT MAX(salary) AS second_highest
FROM employees
WHERE salary < (SELECT MAX(salary) FROM employees);

SELECT DISTINCT salary FROM employees
ORDER BY salary DESC
LIMIT 1 OFFSET 2;           -- 3rd highest (N − 1 = 2)` },
      { h: L("Finding and removing duplicates", "การหาและลบข้อมูลซ้ำ") },
      { p: L(
        "To **find** duplicates, group by the column and keep groups with more than one row. To **delete** them but keep one copy, join the table to itself on the duplicated value and delete the row with the larger id.",
        "**หา** ข้อมูลซ้ำ: group ตามคอลัมน์แล้วเก็บกลุ่มที่มีมากกว่าหนึ่งแถว **ลบ** ข้อมูลซ้ำแต่เก็บไว้หนึ่งตัว: join ตารางกับตัวเองด้วยค่าที่ซ้ำ แล้วลบแถวที่ id มากกว่า",
      )},
      { code: `SELECT email, COUNT(*) AS n
FROM users
GROUP BY email
HAVING COUNT(*) > 1;

DELETE FROM users a
USING users b
WHERE a.email = b.email AND a.id > b.id;    -- keeps the lowest id (Postgres)` },
      { h: L("Comparing a row with a related row", "การเทียบแถวกับแถวที่เกี่ยวข้อง") },
      { p: L(
        "'Employees who earn more than their manager' is a self join: match each employee to their manager's row, then compare the two salaries.",
        "'พนักงานที่ได้เงินเดือนมากกว่าหัวหน้า' คือ self join: จับคู่พนักงานแต่ละคนกับแถวของหัวหน้า แล้วเทียบเงินเดือนทั้งสอง",
      )},
      { code: `SELECT e.name
FROM employees e
JOIN employees m ON m.id = e.manager_id
WHERE e.salary > m.salary;` },
      { h: L("Latest row per group", "แถวล่าสุดของแต่ละกลุ่ม") },
      { p: L(
        "'Each user's most recent order' means numbering each user's orders from newest to oldest and keeping number 1. Use `ROW_NUMBER`, not `RANK`, if you want exactly one row even when two orders have the same timestamp.",
        "'order ล่าสุดของ user แต่ละคน' คือการให้เลขลำดับ order ของแต่ละ user จากใหม่ไปเก่าแล้วเก็บแถวที่เป็นเลข 1 ใช้ `ROW_NUMBER` ไม่ใช่ `RANK` ถ้าต้องการแถวเดียวพอดีแม้มีสอง order ที่เวลาเท่ากัน",
      )},
      { code: `SELECT *
FROM (
  SELECT o.*,
         ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY created_at DESC) AS rn
  FROM orders o
) t
WHERE rn = 1;` },
      { h: L("Streaks: gaps and islands", "วันติดกัน: gaps and islands") },
      { p: L(
        "'Users who logged in 3 or more days in a row' is the famous **gaps and islands** problem. The trick: number each user's login days in order. For consecutive days, the date and the row number both go up by 1, so `day − row_number` stays **constant** within a streak. Group by that constant and count.",
        "'user ที่ login ติดกัน 3 วันขึ้นไป' คือโจทย์ **gaps and islands** ที่มีชื่อเสียง เคล็ดลับคือให้เลขลำดับวันที่ login ของแต่ละ user ถ้าเป็นวันติดกัน ทั้งวันที่และเลขลำดับจะเพิ่มทีละ 1 ค่า `day − row_number` จึง **คงที่** ตลอดช่วงที่ติดกัน แล้ว group ด้วยค่าคงที่นั้นและนับ",
      )},
      { code: `-- day:  1  2  3  5  6       row_number: 1 2 3 4 5       day - rn: 0 0 0 1 1
SELECT user_id, MIN(day) AS start_day, COUNT(*) AS streak
FROM (
  SELECT user_id, day,
         day - (ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY day))::int AS grp
  FROM logins
) t
GROUP BY user_id, grp
HAVING COUNT(*) >= 3;` },
      { tip: L(
        "Before writing anything, say the **grain** of the answer out loud: 'one row per user' or 'one row per user per day'. Then check the edge cases: NULLs, ties (ROW_NUMBER vs RANK vs DENSE_RANK), an empty table and duplicates. Interviewers care about this more than syntax.",
        "ก่อนเขียนอะไร ให้พูด **ความละเอียด (grain)** ของคำตอบออกมา เช่น 'หนึ่งแถวต่อ user' หรือ 'หนึ่งแถวต่อ user ต่อวัน' แล้วเช็ก edge case: NULL, ค่าเท่ากัน (ROW_NUMBER vs RANK vs DENSE_RANK), ตารางว่าง และข้อมูลซ้ำ ผู้สัมภาษณ์สนใจเรื่องนี้มากกว่า syntax",
      )},
      { summary: [
        L("Second highest: MAX below the MAX; Nth: DISTINCT + ORDER BY DESC + OFFSET N−1.", "อันดับสอง: MAX ของค่าที่ต่ำกว่า MAX ส่วนอันดับ N: DISTINCT + ORDER BY DESC + OFFSET N−1"),
        L("Duplicates: GROUP BY … HAVING COUNT(*) > 1; delete with a self join.", "ข้อมูลซ้ำ: GROUP BY … HAVING COUNT(*) > 1 และลบด้วย self join"),
        L("Latest per group: ROW_NUMBER() … WHERE rn = 1.", "ล่าสุดต่อกลุ่ม: ROW_NUMBER() … WHERE rn = 1"),
        L("Streaks: group by `day − ROW_NUMBER()`.", "วันติดกัน: group ด้วย `day − ROW_NUMBER()`"),
      ]},
    ],
  },
];
