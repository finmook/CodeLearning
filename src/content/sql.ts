import { L, type Stack } from "./types";

export const sql: Stack = {
  id: "sql",
  name: "SQL",
  group: "backend",
  lang: "sql",
  tagline: L("Query, join, group and index relational data", "query, join, group และทำ index ข้อมูลเชิงสัมพันธ์"),
  blurb: L(
    "SQL comes up in almost every backend interview, either as a LeetCode-style database question or as 'how would you design this table'. Learn the order a query runs in, joins, GROUP BY, subqueries and CTEs, window functions, indexes, transactions and the classic interview queries. Examples use PostgreSQL; most of it works the same in MySQL.",
    "SQL โผล่ในสัมภาษณ์ backend แทบทุกที่ ทั้งโจทย์ database แบบ LeetCode และคำถาม 'จะออกแบบตารางนี้ยังไง' บทนี้สอนลำดับการทำงานของ query, join, GROUP BY, subquery และ CTE, window function, index, transaction และ query คลาสสิกที่ชอบออกสอบ ตัวอย่างใช้ PostgreSQL ส่วนใหญ่ใช้กับ MySQL ได้เหมือนกัน",
  ),
  lessons: [
    {
      title: L("SELECT and the order a query runs in", "SELECT และลำดับการทำงานของ query"),
      blocks: [
        { p: L(
          "You write `SELECT … FROM … WHERE … GROUP BY … HAVING … ORDER BY … LIMIT`, but the database **runs it in a different order**. Knowing that order explains most beginner errors.",
          "เราเขียน `SELECT … FROM … WHERE … GROUP BY … HAVING … ORDER BY … LIMIT` แต่ database **ทำงานคนละลำดับ** ถ้ารู้ลำดับนี้จะเข้าใจ error ที่มือใหม่เจอบ่อยเกือบทั้งหมด",
        )},
        { code: `-- written order                 -- run order
SELECT   name, salary            -- 5. pick columns, compute aliases
FROM     employees               -- 1. take the table (and joins)
WHERE    dept_id = 3             -- 2. filter rows
GROUP BY ...                     -- 3. make groups
HAVING   ...                     -- 4. filter groups
ORDER BY salary DESC             -- 6. sort
LIMIT    10 OFFSET 20;           -- 7. page

SELECT DISTINCT city FROM users;
SELECT * FROM users WHERE email LIKE '%@gmail.com';
SELECT * FROM orders WHERE total BETWEEN 100 AND 500;
SELECT * FROM users WHERE country IN ('TH', 'JP');
SELECT * FROM users WHERE deleted_at IS NULL;       -- never "= NULL"
SELECT name, COALESCE(phone, '-') AS phone FROM users;
SELECT name,
       CASE WHEN salary >= 100000 THEN 'senior'
            WHEN salary >= 50000  THEN 'mid'
            ELSE 'junior' END AS band
FROM employees;` },
        { warn: L(
          "`WHERE` runs before `SELECT`, so you **cannot use a column alias in WHERE** (`WHERE band = 'mid'` fails). Repeat the expression or wrap the query in a subquery or CTE. `ORDER BY` runs after `SELECT`, so aliases work there.",
          "`WHERE` ทำงานก่อน `SELECT` จึง **ใช้ alias ใน WHERE ไม่ได้** (`WHERE band = 'mid'` จะ error) ให้เขียน expression ซ้ำ หรือครอบด้วย subquery หรือ CTE ส่วน `ORDER BY` ทำงานหลัง `SELECT` จึงใช้ alias ได้",
        )},
        { tip: L(
          "`NULL` means 'unknown'. `NULL = NULL` is not true, it is NULL, so the row is filtered out. Always use `IS NULL` / `IS NOT NULL`. `NOT IN (subquery)` returns nothing if the subquery contains a NULL; prefer `NOT EXISTS`.",
          "`NULL` แปลว่า 'ไม่รู้ค่า' `NULL = NULL` ไม่ได้เป็น true แต่เป็น NULL แถวนั้นจึงถูกกรองทิ้ง ให้ใช้ `IS NULL` / `IS NOT NULL` เสมอ และ `NOT IN (subquery)` จะไม่คืนอะไรเลยถ้าใน subquery มี NULL ให้ใช้ `NOT EXISTS` แทน",
        )},
      ],
    },
    {
      title: L("Joins", "Join"),
      blocks: [
        { code: `-- INNER: only rows that match on both sides
SELECT o.id, u.name
FROM orders o
JOIN users u ON u.id = o.user_id;

-- LEFT: every user, with NULLs when there is no order
SELECT u.name, o.id AS order_id
FROM users u
LEFT JOIN orders o ON o.user_id = u.id;

-- anti-join: users who never ordered
SELECT u.*
FROM users u
LEFT JOIN orders o ON o.user_id = u.id
WHERE o.id IS NULL;

-- self join: employee and their manager
SELECT e.name AS employee, m.name AS manager
FROM employees e
LEFT JOIN employees m ON m.id = e.manager_id;

-- FULL OUTER: rows from both sides, matched where possible
-- CROSS JOIN: every combination (n × m rows)` },
        { list: [
          L("**INNER JOIN**: the intersection. Plain `JOIN` means INNER.", "**INNER JOIN**: เฉพาะส่วนที่ตรงกัน `JOIN` เฉยๆ คือ INNER"),
          L("**LEFT JOIN**: keep every row on the left, NULLs on the right where nothing matches. `RIGHT JOIN` is the mirror image and is rarely used.", "**LEFT JOIN**: เก็บทุกแถวทางซ้าย ทางขวาเป็น NULL ถ้าไม่มีที่ตรง `RIGHT JOIN` คือกลับด้านกันและไม่ค่อยมีใครใช้"),
          L("A filter on the right table in `WHERE` turns a LEFT JOIN back into an INNER JOIN. Put it in the `ON` clause if you want to keep unmatched rows.", "ถ้าใส่เงื่อนไขของตารางขวาไว้ใน `WHERE` LEFT JOIN จะกลายเป็น INNER JOIN ถ้าต้องการเก็บแถวที่ไม่ตรงไว้ ให้ย้ายเงื่อนไขไปไว้ใน `ON`"),
          L("Joining a one-to-many table multiplies rows. If a `SUM` looks too big after a join, that is usually why.", "การ join กับตารางแบบ one-to-many ทำให้แถวเพิ่มขึ้น ถ้า `SUM` หลัง join ดูใหญ่เกินจริง สาเหตุมักเป็นเรื่องนี้"),
        ]},
      ],
    },
    {
      title: L("Aggregates, GROUP BY and HAVING", "Aggregate, GROUP BY และ HAVING"),
      blocks: [
        { code: `SELECT dept_id,
       COUNT(*)              AS people,       -- counts rows
       COUNT(manager_id)     AS with_manager, -- skips NULLs
       COUNT(DISTINCT city)  AS cities,
       AVG(salary)           AS avg_salary,
       MAX(salary)           AS top
FROM employees
WHERE active = true          -- filter ROWS before grouping
GROUP BY dept_id
HAVING COUNT(*) >= 5         -- filter GROUPS after grouping
ORDER BY avg_salary DESC;

-- count per day
SELECT DATE(created_at) AS day, COUNT(*) AS orders
FROM orders
GROUP BY DATE(created_at)
ORDER BY day;

-- conditional count in one pass
SELECT COUNT(*) FILTER (WHERE status = 'paid')     AS paid,      -- Postgres
       SUM(CASE WHEN status = 'refunded' THEN 1 ELSE 0 END) AS refunded
FROM orders;` },
        { warn: L(
          "Every column in `SELECT` must either be in `GROUP BY` or be inside an aggregate. `SELECT dept_id, name, COUNT(*) … GROUP BY dept_id` is an error, because there are many names per department.",
          "ทุกคอลัมน์ใน `SELECT` ต้องอยู่ใน `GROUP BY` หรืออยู่ใน aggregate `SELECT dept_id, name, COUNT(*) … GROUP BY dept_id` จะ error เพราะแต่ละแผนกมีหลายชื่อ",
        )},
      ],
    },
    {
      title: L("Subqueries and CTEs", "Subquery และ CTE"),
      blocks: [
        { code: `-- scalar subquery: earns more than the company average
SELECT name, salary
FROM employees
WHERE salary > (SELECT AVG(salary) FROM employees);

-- correlated subquery: more than THEIR department's average
SELECT e.name
FROM employees e
WHERE e.salary > (SELECT AVG(salary) FROM employees WHERE dept_id = e.dept_id);

-- EXISTS: users with at least one paid order
SELECT u.*
FROM users u
WHERE EXISTS (SELECT 1 FROM orders o WHERE o.user_id = u.id AND o.status = 'paid');

-- CTE: name a step, read top to bottom
WITH dept_avg AS (
  SELECT dept_id, AVG(salary) AS avg_salary
  FROM employees
  GROUP BY dept_id
)
SELECT e.name, e.salary, d.avg_salary
FROM employees e
JOIN dept_avg d ON d.dept_id = e.dept_id
WHERE e.salary > d.avg_salary;

-- recursive CTE: everyone under manager 1
WITH RECURSIVE team AS (
  SELECT id, name, manager_id FROM employees WHERE id = 1
  UNION ALL
  SELECT e.id, e.name, e.manager_id
  FROM employees e JOIN team t ON e.manager_id = t.id
)
SELECT * FROM team;` },
        { tip: L(
          "In an interview, write a CTE for each step and say what each one returns. It is easier to read and easier to fix than nested subqueries. `UNION` removes duplicates (and sorts to do it); `UNION ALL` keeps them and is faster.",
          "ตอนสัมภาษณ์ให้เขียน CTE ทีละขั้นแล้วพูดว่าแต่ละอันคืนอะไร อ่านง่ายและแก้ง่ายกว่า subquery ซ้อนกัน `UNION` ตัดแถวซ้ำ (และต้อง sort เพื่อทำแบบนั้น) ส่วน `UNION ALL` เก็บแถวซ้ำไว้และเร็วกว่า",
        )},
      ],
    },
    {
      title: L("Window functions", "Window function"),
      blocks: [
        { p: L(
          "A window function computes over a set of related rows **without collapsing them** the way GROUP BY does. Each row keeps its identity and gets an extra column.",
          "window function คำนวณข้ามแถวที่เกี่ยวข้องกัน **โดยไม่ยุบแถว** เหมือน GROUP BY ทุกแถวยังอยู่ครบและได้คอลัมน์เพิ่มมาหนึ่งคอลัมน์",
        )},
        { code: `SELECT name, dept_id, salary,
       ROW_NUMBER() OVER (PARTITION BY dept_id ORDER BY salary DESC) AS rn,     -- 1,2,3,4
       RANK()       OVER (PARTITION BY dept_id ORDER BY salary DESC) AS rnk,    -- 1,2,2,4
       DENSE_RANK() OVER (PARTITION BY dept_id ORDER BY salary DESC) AS drnk,   -- 1,2,2,3
       AVG(salary)  OVER (PARTITION BY dept_id)                      AS dept_avg
FROM employees;

-- top 3 earners per department
WITH ranked AS (
  SELECT *, DENSE_RANK() OVER (PARTITION BY dept_id ORDER BY salary DESC) AS r
  FROM employees
)
SELECT * FROM ranked WHERE r <= 3;

-- running total and day-over-day change
SELECT day, revenue,
       SUM(revenue) OVER (ORDER BY day)            AS running_total,
       revenue - LAG(revenue) OVER (ORDER BY day)  AS change,
       AVG(revenue) OVER (ORDER BY day ROWS BETWEEN 6 PRECEDING AND CURRENT ROW) AS avg_7d
FROM daily_revenue;` },
        { warn: L(
          "You cannot filter on a window function in `WHERE`, because windows are computed after WHERE. Compute it in a CTE or subquery first, then filter outside.",
          "ใช้ window function ใน `WHERE` ไม่ได้ เพราะ window คำนวณหลัง WHERE ให้คำนวณใน CTE หรือ subquery ก่อน แล้วค่อยกรองข้างนอก",
        )},
      ],
    },
    {
      title: L("Tables, keys and indexes", "ตาราง, key และ index"),
      blocks: [
        { code: `CREATE TABLE users (
  id         BIGSERIAL PRIMARY KEY,
  email      TEXT NOT NULL UNIQUE,
  name       TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE orders (
  id       BIGSERIAL PRIMARY KEY,
  user_id  BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  status   TEXT NOT NULL CHECK (status IN ('pending', 'paid', 'refunded')),
  total    NUMERIC(12, 2) NOT NULL
);

CREATE INDEX idx_orders_user_status ON orders (user_id, status);

INSERT INTO users (email, name) VALUES ('ada@x.io', 'Ada') RETURNING id;
UPDATE orders SET status = 'paid' WHERE id = 9;
DELETE FROM orders WHERE status = 'pending' AND created_at < now() - interval '30 days';
INSERT INTO users (email, name) VALUES ('ada@x.io', 'Ada')
  ON CONFLICT (email) DO UPDATE SET name = EXCLUDED.name;     -- upsert

EXPLAIN ANALYZE SELECT * FROM orders WHERE user_id = 42;      -- see the plan` },
        { list: [
          L("An index is usually a **B-tree**: lookups become O(log n) instead of a full scan, but every write also has to update the index.", "index ส่วนใหญ่เป็น **B-tree** การค้นหาเป็น O(log n) แทนการ scan ทั้งตาราง แต่ทุกการเขียนต้องอัปเดต index ด้วย"),
          L("**Composite index** `(user_id, status)` helps queries on `user_id` alone or on both, but not on `status` alone (the leftmost-prefix rule).", "**Composite index** `(user_id, status)` ช่วย query ที่ใช้ `user_id` อย่างเดียวหรือใช้ทั้งคู่ แต่ไม่ช่วย query ที่ใช้ `status` อย่างเดียว (กฎ leftmost prefix)"),
          L("Indexes are skipped when you wrap the column in a function (`WHERE LOWER(email) = …`) or use a leading wildcard (`LIKE '%x'`). Create an expression index for the first case.", "index จะไม่ถูกใช้ถ้าครอบคอลัมน์ด้วย function (`WHERE LOWER(email) = …`) หรือใช้ wildcard ข้างหน้า (`LIKE '%x'`) กรณีแรกแก้ได้ด้วย expression index"),
          L("**Normalisation**: 1NF = atomic values, 2NF = no partial dependency on a composite key, 3NF = no column depends on another non-key column. Denormalise on purpose, for read speed.", "**Normalisation**: 1NF = ค่าแต่ละช่องเป็นค่าเดียว · 2NF = ไม่มีคอลัมน์ที่ขึ้นกับแค่บางส่วนของ composite key · 3NF = ไม่มีคอลัมน์ที่ขึ้นกับคอลัมน์อื่นที่ไม่ใช่ key ถ้าจะ denormalise ให้ตั้งใจทำเพื่อความเร็วในการอ่าน"),
        ]},
      ],
    },
    {
      title: L("Transactions and isolation", "Transaction และ isolation"),
      blocks: [
        { code: `BEGIN;
UPDATE accounts SET balance = balance - 100 WHERE id = 1;
UPDATE accounts SET balance = balance + 100 WHERE id = 2;
COMMIT;            -- or ROLLBACK; if anything went wrong

-- lock the row you are about to change (pessimistic)
BEGIN;
SELECT balance FROM accounts WHERE id = 1 FOR UPDATE;
UPDATE accounts SET balance = balance - 100 WHERE id = 1;
COMMIT;

-- optimistic: only update if nobody changed it since you read it
UPDATE products SET stock = stock - 1, version = version + 1
WHERE id = 7 AND version = 3;      -- 0 rows updated → retry` },
        { list: [
          L("**ACID**: Atomicity (all or nothing), Consistency (constraints hold), Isolation (concurrent transactions don't see each other's half-done work), Durability (committed data survives a crash).", "**ACID**: Atomicity (ทำทั้งหมดหรือไม่ทำเลย) · Consistency (constraint ยังถูกต้อง) · Isolation (transaction ที่ทำพร้อมกันไม่เห็นงานที่ทำค้างของกันและกัน) · Durability (commit แล้วข้อมูลไม่หายแม้เครื่องล่ม)"),
          L("**Anomalies**: dirty read (seeing uncommitted data), non-repeatable read (same row, different value), phantom read (same query, new rows).", "**ปัญหาที่เกิดได้**: dirty read (เห็นข้อมูลที่ยังไม่ commit) · non-repeatable read (อ่านแถวเดิมได้ค่าใหม่) · phantom read (query เดิมได้แถวเพิ่ม)"),
          L("**Levels**, weakest to strongest: Read Uncommitted → Read Committed (Postgres default) → Repeatable Read (MySQL InnoDB default) → Serializable.", "**ระดับ isolation** จากอ่อนไปแข็ง: Read Uncommitted → Read Committed (ค่าเริ่มต้นของ Postgres) → Repeatable Read (ค่าเริ่มต้นของ MySQL InnoDB) → Serializable"),
        ]},
      ],
    },
    {
      title: L("Classic interview queries", "Query คลาสสิกที่ชอบออกสัมภาษณ์"),
      blocks: [
        { code: `-- 1. second highest salary (NULL if there isn't one)
SELECT MAX(salary) AS second
FROM employees
WHERE salary < (SELECT MAX(salary) FROM employees);

-- 2. Nth highest, generalised
SELECT DISTINCT salary FROM employees
ORDER BY salary DESC
LIMIT 1 OFFSET 2;                      -- 3rd highest

-- 3. duplicate emails
SELECT email, COUNT(*) FROM users
GROUP BY email HAVING COUNT(*) > 1;

-- 4. delete duplicates, keep the lowest id
DELETE FROM users a
USING users b
WHERE a.email = b.email AND a.id > b.id;

-- 5. employees who earn more than their manager
SELECT e.name
FROM employees e JOIN employees m ON m.id = e.manager_id
WHERE e.salary > m.salary;

-- 6. each user's latest order
SELECT * FROM (
  SELECT o.*, ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY created_at DESC) AS rn
  FROM orders o
) t WHERE rn = 1;

-- 7. consecutive days logged in (gaps and islands)
SELECT user_id, MIN(day) AS start_day, COUNT(*) AS streak
FROM (
  SELECT user_id, day,
         day - (ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY day))::int AS grp
  FROM logins
) t
GROUP BY user_id, grp
HAVING COUNT(*) >= 3;` },
        { tip: L(
          "Before writing, say the grain out loud: 'one row per user per day'. Then check edge cases: NULLs, ties (RANK vs DENSE_RANK vs ROW_NUMBER), empty results and duplicates.",
          "ก่อนเขียนให้พูดว่าผลลัพธ์ละเอียดระดับไหน เช่น 'หนึ่งแถวต่อ user ต่อวัน' แล้วเช็ก edge case: NULL, ค่าเท่ากัน (RANK vs DENSE_RANK vs ROW_NUMBER), ผลลัพธ์ว่าง และแถวซ้ำ",
        )},
      ],
    },
  ],
  quiz: [
    { type: "mcq", q: L("Which clause runs first?", "clause ไหนทำงานก่อน?"),
      options: ["SELECT", "WHERE", "FROM", "ORDER BY"], answer: 2,
      explain: L("FROM (and joins) → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT.", "FROM (และ join) → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT") },
    { type: "mcq", q: L("What does this return when some rows have `bonus` = NULL?", "ถ้าบางแถวมี `bonus` เป็น NULL query นี้คืนอะไร?"),
      code: `SELECT * FROM employees WHERE bonus = NULL;`, lang: "sql",
      options: [L("Rows where bonus is NULL", "แถวที่ bonus เป็น NULL"), L("No rows", "ไม่มีแถวเลย"), L("Every row", "ทุกแถว"), L("A syntax error", "syntax error")], answer: 1,
      explain: L("`= NULL` is never true. Use `IS NULL`.", "`= NULL` ไม่มีวันเป็น true ให้ใช้ `IS NULL`") },
    { type: "fill", q: L("Keep only departments with more than 5 people.", "เก็บเฉพาะแผนกที่มีคนมากกว่า 5 คน"), lang: "sql",
      code: `SELECT dept_id, COUNT(*) FROM employees
GROUP BY dept_id
____ COUNT(*) > 5;`, answer: ["HAVING"],
      explain: L("WHERE filters rows before grouping; HAVING filters groups after.", "WHERE กรองแถวก่อน group ส่วน HAVING กรอง group หลังจากนั้น") },
    { type: "mcq", q: L("Find users who have never placed an order. Which works and is safe with NULLs?", "หา user ที่ไม่เคยสั่งซื้อ วิธีไหนถูกและปลอดภัยเมื่อมี NULL?"),
      options: [
        "INNER JOIN orders",
        "LEFT JOIN orders … WHERE orders.id IS NULL",
        "WHERE id NOT IN (SELECT user_id FROM orders) when user_id can be NULL",
        "CROSS JOIN orders",
      ], answer: 1,
      explain: L("An anti-join (or NOT EXISTS). NOT IN returns nothing if the subquery has a NULL.", "ใช้ anti-join (หรือ NOT EXISTS) ส่วน NOT IN จะไม่คืนอะไรเลยถ้า subquery มี NULL") },
    { type: "mcq", q: L("Salaries 100, 90, 90, 80. What does DENSE_RANK give 80?", "เงินเดือน 100, 90, 90, 80 DENSE_RANK ให้ 80 อันดับเท่าไร?"),
      options: ["2", "3", "4", "1"], answer: 1,
      explain: L("DENSE_RANK: 1, 2, 2, 3. RANK would give 4. ROW_NUMBER would give 4 with no ties.", "DENSE_RANK: 1, 2, 2, 3 · RANK จะได้ 4 · ROW_NUMBER ได้ 4 และไม่มีอันดับซ้ำ") },
    { type: "mcq", q: L("Index on `(user_id, status)`. Which query can NOT use it well?", "มี index บน `(user_id, status)` query ไหน **ใช้ไม่ได้ดี**?"),
      options: ["WHERE user_id = 1", "WHERE user_id = 1 AND status = 'paid'", "WHERE status = 'paid'", "WHERE user_id IN (1,2)"], answer: 2,
      explain: L("Leftmost-prefix rule: the index is sorted by user_id first.", "กฎ leftmost prefix: index เรียงตาม user_id ก่อน") },
    { type: "fill", q: L("Rank rows within each department.", "จัดอันดับแถวภายในแต่ละแผนก"), lang: "sql",
      code: `SELECT name, RANK() OVER (____ BY dept_id ORDER BY salary DESC) FROM employees;`, answer: ["PARTITION"],
      explain: L("PARTITION BY restarts the window for each group.", "PARTITION BY เริ่มนับใหม่ในแต่ละกลุ่ม") },
    { type: "mcq", q: L("Postgres default isolation level?", "isolation level เริ่มต้นของ Postgres?"),
      options: ["Read Uncommitted", "Read Committed", "Repeatable Read", "Serializable"], answer: 1,
      explain: L("Postgres defaults to Read Committed; MySQL InnoDB defaults to Repeatable Read.", "Postgres ใช้ Read Committed เป็นค่าเริ่มต้น ส่วน MySQL InnoDB ใช้ Repeatable Read") },
    { type: "mcq", q: L("Why does this fail?", "ทำไม query นี้ error?"),
      code: `SELECT salary * 12 AS yearly FROM employees WHERE yearly > 600000;`, lang: "sql",
      options: [L("`*` is not allowed in SELECT", "ใช้ `*` ใน SELECT ไม่ได้"), L("WHERE runs before SELECT, so the alias doesn't exist yet", "WHERE ทำงานก่อน SELECT จึงยังไม่มี alias"), L("Aliases need quotes", "alias ต้องใส่เครื่องหมายคำพูด"), L("It needs GROUP BY", "ต้องมี GROUP BY")], answer: 1,
      explain: L("Repeat the expression in WHERE, or use a subquery or CTE.", "ให้เขียน expression ซ้ำใน WHERE หรือใช้ subquery หรือ CTE") },
    { type: "mcq", q: L("UNION vs UNION ALL?", "UNION ต่างจาก UNION ALL อย่างไร?"),
      options: [L("Same thing", "เหมือนกัน"), L("UNION removes duplicates; UNION ALL keeps them and is faster", "UNION ตัดแถวซ้ำ · UNION ALL เก็บไว้และเร็วกว่า"), L("UNION ALL removes duplicates", "UNION ALL ตัดแถวซ้ำ"), L("UNION only works on one table", "UNION ใช้ได้กับตารางเดียว")], answer: 1,
      explain: L("Use UNION ALL unless you actually need de-duplication.", "ใช้ UNION ALL เว้นแต่ต้องการตัดแถวซ้ำจริงๆ") },
    { type: "mcq", q: L("After a LEFT JOIN, you add `WHERE orders.status = 'paid'`. What happens?", "หลัง LEFT JOIN แล้วเพิ่ม `WHERE orders.status = 'paid'` เกิดอะไรขึ้น?"),
      options: [L("Nothing changes", "ไม่มีอะไรเปลี่ยน"), L("Users without orders disappear; it acts like an INNER JOIN", "user ที่ไม่มี order หายไป เหมือน INNER JOIN"), L("Syntax error", "syntax error"), L("Duplicates are removed", "แถวซ้ำถูกตัด")], answer: 1,
      explain: L("NULL = 'paid' is not true. Move the condition into ON to keep unmatched users.", "NULL = 'paid' ไม่เป็น true ให้ย้ายเงื่อนไขไปไว้ใน ON เพื่อเก็บ user ที่ไม่มี order ไว้") },
  ],
  cheat: [
    { title: L("Query basics", "พื้นฐาน query"), rows: [
      ["FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT", L("Run order", "ลำดับการทำงาน")],
      ["IS NULL · COALESCE(x, 0)", L("Handle NULLs (never = NULL)", "จัดการ NULL (ห้ามใช้ = NULL)")],
      ["LIKE 'a%' · IN (…) · BETWEEN a AND b", L("Common filters", "ตัวกรองที่ใช้บ่อย")],
      ["CASE WHEN … THEN … ELSE … END", L("If/else in a column", "if/else ในคอลัมน์")],
      ["LIMIT n OFFSET m", L("Paging (keyset paging is faster for deep pages)", "แบ่งหน้า (keyset paging เร็วกว่าเมื่อหน้าลึกๆ)")],
      ["DISTINCT · UNION vs UNION ALL", L("De-duplicate", "ตัดแถวซ้ำ")],
    ]},
    { title: L("Joins & grouping", "Join และการ group"), rows: [
      ["JOIN … ON", L("Inner: matches only", "inner: เฉพาะที่ตรงกัน")],
      ["LEFT JOIN … WHERE r.id IS NULL", L("Anti-join: no match", "anti-join: หาแถวที่ไม่มีคู่")],
      ["employees e JOIN employees m ON m.id = e.manager_id", L("Self join", "self join")],
      ["COUNT(*) vs COUNT(col)", L("All rows vs non-NULL values", "ทุกแถว vs เฉพาะที่ไม่ใช่ NULL")],
      ["WHERE vs HAVING", L("Filter rows vs filter groups", "กรองแถว vs กรอง group")],
      ["SUM(CASE WHEN … THEN 1 ELSE 0 END)", L("Conditional count", "นับแบบมีเงื่อนไข")],
    ]},
    { title: L("Subqueries, CTEs & windows", "Subquery, CTE และ window"), rows: [
      ["WITH x AS (…) SELECT … FROM x", L("CTE: name a step", "CTE: ตั้งชื่อให้แต่ละขั้น")],
      ["WITH RECURSIVE", L("Trees and hierarchies", "tree และลำดับชั้น")],
      ["EXISTS (SELECT 1 …)", L("Semi-join, NULL-safe", "semi-join ปลอดภัยกับ NULL")],
      ["ROW_NUMBER · RANK · DENSE_RANK", L("1234 · 1224 · 1223", "1234 · 1224 · 1223")],
      ["OVER (PARTITION BY a ORDER BY b)", L("Window per group", "window แยกตามกลุ่ม")],
      ["LAG / LEAD · SUM() OVER (ORDER BY d)", L("Previous/next row · running total", "แถวก่อน/ถัดไป · ยอดสะสม")],
    ]},
    { title: L("Schema, indexes & transactions", "Schema, index และ transaction"), rows: [
      ["PRIMARY KEY · UNIQUE · NOT NULL · CHECK · REFERENCES", L("Constraints", "constraint")],
      ["CREATE INDEX ON t (a, b)", L("Composite: leftmost prefix", "composite: ใช้ได้ตาม leftmost prefix")],
      ["EXPLAIN ANALYZE", L("See the real plan and timings", "ดู plan และเวลาจริง")],
      ["INSERT … ON CONFLICT DO UPDATE", L("Upsert (Postgres)", "upsert (Postgres)")],
      ["BEGIN · COMMIT · ROLLBACK", L("Transaction", "transaction")],
      ["SELECT … FOR UPDATE", L("Lock rows (pessimistic)", "lock แถว (pessimistic)")],
      ["ACID · RC (PG) · RR (MySQL)", L("Guarantees · default isolation", "สิ่งที่รับประกัน · isolation เริ่มต้น")],
    ]},
    { title: L("Interview classics", "โจทย์คลาสสิก"), rows: [
      ["MAX(x) WHERE x < (SELECT MAX(x) …)", L("Second highest", "ค่าสูงสุดอันดับสอง")],
      ["DISTINCT … ORDER BY x DESC LIMIT 1 OFFSET n-1", L("Nth highest", "ค่าสูงสุดอันดับที่ N")],
      ["GROUP BY k HAVING COUNT(*) > 1", L("Find duplicates", "หาค่าซ้ำ")],
      ["ROW_NUMBER() … WHERE rn = 1", L("Latest / top row per group", "แถวล่าสุด / แถวแรกของแต่ละกลุ่ม")],
      ["day - ROW_NUMBER() AS grp", L("Gaps and islands (streaks)", "gaps and islands (หาวันติดกัน)")],
    ]},
  ],
};
