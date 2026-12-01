import { L, type SqlProblem } from "./types";

/* Shared table shapes */
const employees = { name: "employees", columns: [["id", "int"], ["name", "text"], ["salary", "int"], ["department_id", "int"]] } as SqlProblem["tables"][number];
const departments = { name: "departments", columns: [["id", "int"], ["name", "text"]] } as SqlProblem["tables"][number];

export const sqlProblems: SqlProblem[] = [
  {
    id: "customers-without-orders", title: "Customers Without Orders", difficulty: "Easy", pattern: "Joins",
    statement: L(
      "Return the `name` of every customer who has never placed an order.",
      "คืน `name` ของลูกค้าทุกคนที่ไม่เคยสั่งซื้อเลย",
    ),
    tables: [
      { name: "customers", columns: [["id", "int"], ["name", "text"]] },
      { name: "orders", columns: [["id", "int"], ["customer_id", "int"], ["amount", "numeric(10,2)"]] },
    ],
    datasets: [
      {
        customers: [[1, "Ada"], [2, "Bao"], [3, "Chai"], [4, "Dao"]],
        orders: [[1, 1, 250], [2, 3, 90], [3, 1, 40]],
      },
      { customers: [[1, "Ada"], [2, "Bao"]], orders: [[1, 1, 10], [2, 2, 20]] },
      { customers: [[1, "Ada"], [2, "Ada"], [3, "Bao"]], orders: [[1, 3, 5]] },
      { customers: [[1, "Ada"]], orders: [] },
    ],
    output: { columns: ["name"], rows: [["Bao"], ["Dao"]] },
    solution: `SELECT c.name
FROM customers c
LEFT JOIN orders o ON o.customer_id = c.id
WHERE o.id IS NULL;`,
    hints: [
      L("A `LEFT JOIN` keeps every customer; customers with no match get `NULL` in every order column.", "`LEFT JOIN` เก็บลูกค้าไว้ทุกคน ลูกค้าที่ไม่มีคู่จะได้ `NULL` ในทุกคอลัมน์ของ orders"),
      L("Another way: `WHERE NOT EXISTS (SELECT 1 FROM orders o WHERE o.customer_id = c.id)`.", "อีกวิธี: `WHERE NOT EXISTS (SELECT 1 FROM orders o WHERE o.customer_id = c.id)`"),
    ],
    explain: L(
      "LEFT JOIN + `IS NULL` is the 'anti-join' pattern. Avoid `NOT IN (SELECT customer_id ...)`: if that subquery ever returns a NULL, `NOT IN` matches nothing.",
      "LEFT JOIN + `IS NULL` คือ pattern 'anti-join' เลี่ยง `NOT IN (SELECT customer_id ...)` เพราะถ้า subquery คืน NULL แม้แต่ตัวเดียว `NOT IN` จะไม่ตรงกับอะไรเลย",
    ),
  },
  {
    id: "duplicate-emails", title: "Duplicate Emails", difficulty: "Easy", pattern: "GROUP BY",
    statement: L(
      "Return every `email` that appears in more than one row of `users`, once each.",
      "คืน `email` ทุกตัวที่ปรากฏมากกว่าหนึ่งแถวในตาราง `users` แสดงตัวละครั้งเดียว",
    ),
    tables: [{ name: "users", columns: [["id", "int"], ["email", "text"]] }],
    datasets: [
      { users: [[1, "ada@x.com"], [2, "bao@x.com"], [3, "ada@x.com"], [4, "chai@x.com"], [5, "bao@x.com"], [6, "ada@x.com"]] },
      { users: [[1, "a@x.com"], [2, "b@x.com"]] },
      { users: [[1, "a@x.com"], [2, "a@x.com"], [3, "a@x.com"]] },
    ],
    output: { columns: ["email"], rows: [["ada@x.com"], ["bao@x.com"]] },
    solution: `SELECT email
FROM users
GROUP BY email
HAVING COUNT(*) > 1;`,
    hints: [
      L("Group the rows by `email` and count each group.", "จัดกลุ่มแถวตาม `email` แล้วนับแต่ละกลุ่ม"),
      L("`WHERE` filters rows before grouping; `HAVING` filters groups after.", "`WHERE` กรองแถวก่อนจัดกลุ่ม ส่วน `HAVING` กรองกลุ่มหลังจัดกลุ่ม"),
    ],
    explain: L(
      "`GROUP BY` + `HAVING COUNT(*) > 1` is the standard duplicate finder. You can't use an aggregate like `COUNT(*)` in `WHERE`.",
      "`GROUP BY` + `HAVING COUNT(*) > 1` คือวิธีมาตรฐานในการหาค่าซ้ำ และใช้ aggregate อย่าง `COUNT(*)` ใน `WHERE` ไม่ได้",
    ),
  },
  {
    id: "earns-more-than-manager", title: "Earns More Than Their Manager", difficulty: "Easy", pattern: "Self join",
    statement: L(
      "Each employee may have a manager (`manager_id` points to another row of `staff`). Return the `name` of every employee whose salary is higher than their manager's, in a column called `employee`.",
      "พนักงานแต่ละคนอาจมีหัวหน้า (`manager_id` ชี้ไปยังแถวอื่นใน `staff`) คืน `name` ของพนักงานทุกคนที่เงินเดือนสูงกว่าหัวหน้าตัวเอง ในคอลัมน์ชื่อ `employee`",
    ),
    tables: [{ name: "staff", columns: [["id", "int"], ["name", "text"], ["salary", "int"], ["manager_id", "int"]] }],
    datasets: [
      { staff: [[1, "Ada", 70000, 3], [2, "Bao", 80000, 4], [3, "Chai", 60000, null], [4, "Dao", 90000, null]] },
      { staff: [[1, "Ada", 100, null]] },
      { staff: [[1, "Boss", 100, null], [2, "Eve", 100, 1], [3, "Fon", 150, 2], [4, "Gao", 90, 2]] },
    ],
    output: { columns: ["employee"], rows: [["Ada"]] },
    solution: `SELECT e.name AS employee
FROM staff e
JOIN staff m ON m.id = e.manager_id
WHERE e.salary > m.salary;`,
    hints: [
      L("Join the table to itself: one copy for the employee, one for the manager.", "join ตารางกับตัวเอง: สำเนาหนึ่งเป็นพนักงาน อีกสำเนาเป็นหัวหน้า"),
      L("Give each copy an alias (`e`, `m`) so you can tell their columns apart.", "ตั้ง alias ให้แต่ละสำเนา (`e`, `m`) เพื่อแยกคอลัมน์ออกจากกัน"),
    ],
    explain: L(
      "A self join treats one table as two. An inner join also drops employees without a manager, which is what we want here.",
      "self join มองตารางเดียวเป็นสองตาราง และ inner join ตัดพนักงานที่ไม่มีหัวหน้าออกไปด้วย ซึ่งตรงกับที่ต้องการ",
    ),
  },
  {
    id: "second-highest-salary", title: "Second Highest Salary", difficulty: "Medium", pattern: "Subquery",
    statement: L(
      "Return one row with one column, `second_highest_salary`: the second highest **distinct** salary in `employees`. If there is no second distinct salary, return `NULL` (still one row).",
      "คืนหนึ่งแถวหนึ่งคอลัมน์ชื่อ `second_highest_salary`: เงินเดือนที่ **ไม่ซ้ำ** สูงเป็นอันดับสองใน `employees` ถ้าไม่มีเงินเดือนที่ไม่ซ้ำอันดับสอง ให้คืน `NULL` (ยังคงเป็นหนึ่งแถว)",
    ),
    tables: [employees],
    datasets: [
      { employees: [[1, "Ada", 100, 1], [2, "Bao", 300, 1], [3, "Chai", 200, 2]] },
      { employees: [[1, "Ada", 100, 1]] },
      { employees: [[1, "Ada", 100, 1], [2, "Bao", 100, 2]] },
      { employees: [[1, "Ada", 300, 1], [2, "Bao", 300, 1], [3, "Chai", 200, 2], [4, "Dao", 200, 2]] },
    ],
    output: { columns: ["second_highest_salary"], rows: [[200]] },
    solution: `SELECT (
  SELECT DISTINCT salary
  FROM employees
  ORDER BY salary DESC
  OFFSET 1 LIMIT 1
) AS second_highest_salary;`,
    hints: [
      L("Sort distinct salaries from high to low and skip the first one with `OFFSET 1`.", "เรียงเงินเดือนที่ไม่ซ้ำจากสูงไปต่ำ แล้วข้ามตัวแรกด้วย `OFFSET 1`"),
      L("A query that finds nothing returns zero rows, not NULL. Wrapping it as a scalar subquery, `SELECT (subquery) AS ...`, turns 'nothing' into NULL.", "query ที่ไม่เจออะไรคืน 0 แถว ไม่ใช่ NULL การห่อเป็น scalar subquery `SELECT (subquery) AS ...` จะเปลี่ยน 'ไม่มี' ให้เป็น NULL"),
    ],
    explain: L(
      "The trap is the empty case. Another correct answer is `SELECT MAX(salary) FROM employees WHERE salary < (SELECT MAX(salary) FROM employees)`, because `MAX` over no rows is NULL.",
      "กับดักคือกรณีว่าง อีกคำตอบที่ถูกคือ `SELECT MAX(salary) FROM employees WHERE salary < (SELECT MAX(salary) FROM employees)` เพราะ `MAX` ของ 0 แถวได้ NULL",
    ),
  },
  {
    id: "top-earner-per-department", title: "Top Earner per Department", difficulty: "Medium", pattern: "Window functions",
    statement: L(
      "For each department, return the employee(s) with the highest salary. If several share the top salary, return all of them. Columns: `department` (the department's name), `employee`, `salary`.",
      "สำหรับแต่ละแผนก คืนพนักงานที่เงินเดือนสูงสุด ถ้ามีหลายคนเงินเดือนสูงสุดเท่ากัน ให้คืนทุกคน คอลัมน์: `department` (ชื่อแผนก), `employee`, `salary`",
    ),
    tables: [employees, departments],
    datasets: [
      {
        employees: [[1, "Ada", 90000, 1], [2, "Bao", 80000, 1], [3, "Chai", 60000, 2], [4, "Dao", 90000, 1], [5, "Eve", 70000, 2]],
        departments: [[1, "Engineering"], [2, "Sales"]],
      },
      {
        employees: [[1, "Ada", 10, 1]],
        departments: [[1, "Ops"], [2, "Empty"]],
      },
    ],
    output: { columns: ["department", "employee", "salary"], rows: [["Engineering", "Ada", 90000], ["Engineering", "Dao", 90000], ["Sales", "Eve", 70000]] },
    solution: `SELECT d.name AS department, r.name AS employee, r.salary
FROM (
  SELECT e.*, RANK() OVER (PARTITION BY department_id ORDER BY salary DESC) AS rk
  FROM employees e
) r
JOIN departments d ON d.id = r.department_id
WHERE r.rk = 1;`,
    hints: [
      L("`RANK() OVER (PARTITION BY department_id ORDER BY salary DESC)` numbers employees within each department; ties share a rank.", "`RANK() OVER (PARTITION BY department_id ORDER BY salary DESC)` ให้ลำดับพนักงานในแต่ละแผนก คนที่เท่ากันได้ลำดับเดียวกัน"),
      L("You can't filter on a window function in `WHERE` of the same query; compute it in a subquery or CTE, then filter outside.", "กรองด้วย window function ใน `WHERE` ของ query เดียวกันไม่ได้ ให้คำนวณใน subquery หรือ CTE แล้วกรองข้างนอก"),
    ],
    explain: L(
      "Window function + filter in an outer query. Without window functions: join each employee to `(SELECT department_id, MAX(salary) ... GROUP BY department_id)` and keep matching salaries. Both keep ties; `ROW_NUMBER()` would not.",
      "window function + กรองใน query ชั้นนอก ถ้าไม่ใช้ window function: join พนักงานกับ `(SELECT department_id, MAX(salary) ... GROUP BY department_id)` แล้วเก็บคนที่เงินเดือนตรงกัน ทั้งสองวิธีเก็บคนที่เท่ากันไว้ แต่ `ROW_NUMBER()` จะไม่เก็บ",
    ),
  },
  {
    id: "top-three-salaries", title: "Top Three Salaries per Department", difficulty: "Hard", pattern: "Window functions",
    statement: L(
      "A high earner is someone whose salary is among the top **three distinct** salaries of their department. Return every high earner with `department`, `employee`, `salary`.",
      "คนเงินเดือนสูงคือคนที่เงินเดือนอยู่ใน **สามอันดับแรกที่ไม่ซ้ำกัน** ของแผนกตัวเอง คืนคนเงินเดือนสูงทุกคนพร้อม `department`, `employee`, `salary`",
    ),
    tables: [employees, departments],
    datasets: [
      {
        employees: [[1, "Ada", 85000, 1], [2, "Bao", 80000, 2], [3, "Chai", 60000, 2], [4, "Dao", 90000, 1], [5, "Eve", 69000, 1], [6, "Fon", 85000, 1], [7, "Gao", 70000, 1]],
        departments: [[1, "Engineering"], [2, "Sales"]],
      },
      {
        employees: [[1, "A", 50, 1], [2, "B", 50, 1], [3, "C", 40, 1], [4, "D", 30, 1], [5, "E", 20, 1], [6, "F", 30, 1]],
        departments: [[1, "Ops"]],
      },
    ],
    output: {
      columns: ["department", "employee", "salary"],
      rows: [["Engineering", "Dao", 90000], ["Engineering", "Ada", 85000], ["Engineering", "Fon", 85000], ["Engineering", "Gao", 70000], ["Sales", "Bao", 80000], ["Sales", "Chai", 60000]],
    },
    solution: `WITH ranked AS (
  SELECT e.*, DENSE_RANK() OVER (PARTITION BY department_id ORDER BY salary DESC) AS rk
  FROM employees e
)
SELECT d.name AS department, r.name AS employee, r.salary
FROM ranked r
JOIN departments d ON d.id = r.department_id
WHERE r.rk <= 3;`,
    hints: [
      L("'Three distinct salaries' means equal salaries count once. Which ranking function gives 1, 2, 2, 3 instead of 1, 2, 2, 4?", "'สามเงินเดือนที่ไม่ซ้ำ' หมายถึงเงินเดือนเท่ากันนับครั้งเดียว ranking function ตัวไหนให้ 1, 2, 2, 3 แทน 1, 2, 2, 4?"),
      L("`DENSE_RANK()` has no gaps after ties. Partition by department.", "`DENSE_RANK()` ไม่เว้นช่องหลังค่าที่เท่ากัน และ partition ตามแผนก"),
    ],
    explain: L(
      "Know the three ranking functions cold: `ROW_NUMBER` 1,2,3,4 (unique), `RANK` 1,2,2,4 (gaps), `DENSE_RANK` 1,2,2,3 (no gaps). 'Top N distinct values' is always `DENSE_RANK`.",
      "ต้องจำ ranking function สามตัวให้แม่น: `ROW_NUMBER` 1,2,3,4 (ไม่ซ้ำ), `RANK` 1,2,2,4 (มีช่อง), `DENSE_RANK` 1,2,2,3 (ไม่มีช่อง) 'N ค่าแรกที่ไม่ซ้ำ' ใช้ `DENSE_RANK` เสมอ",
    ),
  },
  {
    id: "rank-scores", title: "Rank Scores", difficulty: "Medium", pattern: "Window functions",
    statement: L(
      "Rank the scores from highest to lowest. Equal scores get the same rank, and the next rank is the next consecutive number (no gaps). Return `score` and `rank`, ordered by `score` descending.",
      "จัดอันดับคะแนนจากสูงไปต่ำ คะแนนเท่ากันได้อันดับเดียวกัน และอันดับถัดไปเป็นเลขถัดไปทันที (ไม่มีช่อง) คืน `score` และ `rank` เรียงตาม `score` จากมากไปน้อย",
    ),
    tables: [{ name: "scores", columns: [["id", "int"], ["score", "numeric(4,2)"]] }],
    datasets: [
      { scores: [[1, 3.5], [2, 3.65], [3, 4.0], [4, 3.85], [5, 4.0], [6, 3.65]] },
      { scores: [[1, 1.0]] },
      { scores: [[1, 2.0], [2, 2.0], [3, 2.0]] },
    ],
    output: { columns: ["score", "rank"], rows: [[4, 1], [4, 1], [3.85, 2], [3.65, 3], [3.65, 3], [3.5, 4]] },
    ordered: true,
    solution: `SELECT score, DENSE_RANK() OVER (ORDER BY score DESC) AS rank
FROM scores
ORDER BY score DESC;`,
    hints: [
      L("'No gaps' is the definition of `DENSE_RANK()`.", "'ไม่มีช่อง' คือความหมายของ `DENSE_RANK()`"),
      L("The window's `ORDER BY` decides the ranking; you still need a final `ORDER BY` for the output order.", "`ORDER BY` ใน window กำหนดการจัดอันดับ แต่ยังต้องมี `ORDER BY` ตอนท้ายเพื่อกำหนดลำดับของผลลัพธ์"),
    ],
    explain: L(
      "One window function, no join or GROUP BY needed. Without window functions you would count distinct scores greater than or equal to each score with a correlated subquery, which is O(n²).",
      "ใช้ window function ตัวเดียว ไม่ต้อง join หรือ GROUP BY ถ้าไม่มี window function ต้องนับคะแนนที่ไม่ซ้ำที่มากกว่าหรือเท่ากับแต่ละคะแนนด้วย correlated subquery ซึ่งเป็น O(n²)",
    ),
  },
  {
    id: "monthly-revenue", title: "Monthly Revenue", difficulty: "Medium", pattern: "Dates & GROUP BY",
    statement: L(
      "Using only orders with `status = 'paid'`, return one row per month: `month` as text `'YYYY-MM'`, `revenue` (sum of `amount`) and `orders` (how many paid orders). Order by `month`.",
      "ใช้เฉพาะ order ที่ `status = 'paid'` คืนหนึ่งแถวต่อเดือน: `month` เป็นข้อความ `'YYYY-MM'`, `revenue` (ผลรวมของ `amount`) และ `orders` (จำนวน order ที่จ่ายแล้ว) เรียงตาม `month`",
    ),
    tables: [{ name: "orders", columns: [["id", "int"], ["ordered_on", "date"], ["amount", "numeric(10,2)"], ["status", "text"]] }],
    datasets: [
      {
        orders: [[1, "2025-01-03", 120, "paid"], [2, "2025-01-17", 80.5, "paid"], [3, "2025-01-20", 50, "cancelled"], [4, "2025-02-01", 200, "paid"], [5, "2025-03-09", 30, "pending"], [6, "2025-03-30", 45.25, "paid"]],
      },
      { orders: [[1, "2024-12-31", 10, "paid"], [2, "2025-01-01", 20, "paid"], [3, "2025-12-01", 5, "paid"]] },
      { orders: [[1, "2025-05-05", 10, "cancelled"]] },
    ],
    output: { columns: ["month", "revenue", "orders"], rows: [["2025-01", 200.5, 2], ["2025-02", 200, 1], ["2025-03", 45.25, 1]] },
    ordered: true,
    solution: `SELECT to_char(ordered_on, 'YYYY-MM') AS month,
       SUM(amount)                    AS revenue,
       COUNT(*)                       AS orders
FROM orders
WHERE status = 'paid'
GROUP BY month
ORDER BY month;`,
    hints: [
      L("`to_char(ordered_on, 'YYYY-MM')` turns a date into the month text. `date_trunc('month', ...)` also groups by month but returns a timestamp.", "`to_char(ordered_on, 'YYYY-MM')` แปลงวันที่เป็นข้อความเดือน ส่วน `date_trunc('month', ...)` ก็จัดกลุ่มตามเดือนได้ แต่คืนเป็น timestamp"),
      L("Filter with `WHERE` before grouping, so cancelled orders never enter the sums.", "กรองด้วย `WHERE` ก่อนจัดกลุ่ม order ที่ยกเลิกจะได้ไม่ถูกรวม"),
    ],
    explain: L(
      "Postgres lets `GROUP BY` and `ORDER BY` refer to a select alias like `month`. Group by the whole year-month, never by `EXTRACT(MONTH ...)` alone, or January 2024 and January 2025 merge.",
      "Postgres ให้ `GROUP BY` และ `ORDER BY` อ้างถึง alias ใน select อย่าง `month` ได้ ให้จัดกลุ่มด้วยปี-เดือนทั้งหมด อย่าใช้แค่ `EXTRACT(MONTH ...)` ไม่งั้นมกราคม 2024 กับมกราคม 2025 จะรวมกัน",
    ),
  },
  {
    id: "running-total", title: "Running Total per Customer", difficulty: "Medium", pattern: "Window functions",
    statement: L(
      "For each payment, show the customer's running total up to and including that payment. Return `customer_id`, `paid_on`, `amount`, `running_total`, ordered by `customer_id`, then `paid_on`. Each customer pays at most once per day.",
      "สำหรับการชำระเงินแต่ละครั้ง ให้แสดงยอดสะสมของลูกค้าคนนั้นจนถึงครั้งนั้น (รวมครั้งนั้นด้วย) คืน `customer_id`, `paid_on`, `amount`, `running_total` เรียงตาม `customer_id` แล้วตาม `paid_on` ลูกค้าแต่ละคนจ่ายได้ไม่เกินวันละครั้ง",
    ),
    tables: [{ name: "payments", columns: [["customer_id", "int"], ["paid_on", "date"], ["amount", "int"]] }],
    datasets: [
      { payments: [[1, "2025-01-01", 100], [2, "2025-01-01", 50], [1, "2025-01-05", 30], [1, "2025-01-03", 20], [2, "2025-01-10", 70]] },
      { payments: [[7, "2025-06-01", 5]] },
    ],
    output: {
      columns: ["customer_id", "paid_on", "amount", "running_total"],
      rows: [[1, "2025-01-01", 100, 100], [1, "2025-01-03", 20, 120], [1, "2025-01-05", 30, 150], [2, "2025-01-01", 50, 50], [2, "2025-01-10", 70, 120]],
    },
    ordered: true,
    solution: `SELECT customer_id, paid_on, amount,
       SUM(amount) OVER (PARTITION BY customer_id ORDER BY paid_on) AS running_total
FROM payments
ORDER BY customer_id, paid_on;`,
    hints: [
      L("`SUM(...) OVER (...)` keeps every row, unlike `GROUP BY`.", "`SUM(...) OVER (...)` เก็บทุกแถวไว้ ต่างจาก `GROUP BY`"),
      L("`PARTITION BY` restarts the total for each customer; `ORDER BY` inside the window makes it cumulative.", "`PARTITION BY` เริ่มนับยอดใหม่ทุกลูกค้า และ `ORDER BY` ใน window ทำให้เป็นยอดสะสม"),
    ],
    explain: L(
      "With `ORDER BY` in the window, the default frame is 'from the first row to the current row', which is a running total. Rows with the same `paid_on` would be added together, which is why the statement promises one payment per day.",
      "เมื่อมี `ORDER BY` ใน window, frame เริ่มต้นคือ 'ตั้งแต่แถวแรกถึงแถวปัจจุบัน' ซึ่งก็คือยอดสะสม แถวที่ `paid_on` เท่ากันจะถูกบวกพร้อมกัน โจทย์จึงรับประกันว่าจ่ายวันละครั้ง",
    ),
  },
  {
    id: "daily-order-status", title: "Daily Order Status Counts", difficulty: "Medium", pattern: "Conditional aggregation",
    statement: L(
      "Return one row per day with `day`, `total` (all orders), `paid` and `cancelled` (orders with that status). Order by `day`.",
      "คืนหนึ่งแถวต่อวันพร้อม `day`, `total` (order ทั้งหมด), `paid` และ `cancelled` (order ที่มีสถานะนั้น) เรียงตาม `day`",
    ),
    tables: [{ name: "orders", columns: [["id", "int"], ["day", "date"], ["status", "text"]] }],
    datasets: [
      { orders: [[1, "2025-03-01", "paid"], [2, "2025-03-01", "cancelled"], [3, "2025-03-01", "paid"], [4, "2025-03-02", "pending"], [5, "2025-03-03", "cancelled"]] },
      { orders: [[1, "2025-04-01", "pending"], [2, "2025-04-01", "pending"]] },
    ],
    output: { columns: ["day", "total", "paid", "cancelled"], rows: [["2025-03-01", 3, 2, 1], ["2025-03-02", 1, 0, 0], ["2025-03-03", 1, 0, 1]] },
    ordered: true,
    solution: `SELECT day,
       COUNT(*)                                   AS total,
       COUNT(*) FILTER (WHERE status = 'paid')      AS paid,
       COUNT(*) FILTER (WHERE status = 'cancelled') AS cancelled
FROM orders
GROUP BY day
ORDER BY day;`,
    hints: [
      L("One pass over the table: count different things in different columns.", "อ่านตารางรอบเดียว แล้วนับสิ่งต่างกันในคอลัมน์ต่างกัน"),
      L("`SUM(CASE WHEN status = 'paid' THEN 1 ELSE 0 END)` works everywhere; Postgres also has `COUNT(*) FILTER (WHERE ...)`.", "`SUM(CASE WHEN status = 'paid' THEN 1 ELSE 0 END)` ใช้ได้ทุก database ส่วน Postgres มี `COUNT(*) FILTER (WHERE ...)` ด้วย"),
    ],
    explain: L(
      "Conditional aggregation pivots values into columns without joins or extra queries. Note days with zero paid orders still show `0`, because the group exists.",
      "conditional aggregation หมุนค่าให้เป็นคอลัมน์ได้โดยไม่ต้อง join หรือ query เพิ่ม สังเกตว่าวันที่ไม่มี order ที่จ่ายแล้วยังแสดง `0` เพราะกลุ่มนั้นมีอยู่",
    ),
  },
  {
    id: "exam-attempts-matrix", title: "Exam Attempts Matrix", difficulty: "Medium", pattern: "Cross join",
    statement: L(
      "Show how many times each student attempted each subject, **including zero**. Return `student_id`, `name`, `subject`, `attempts`, ordered by `student_id`, then `subject`.",
      "แสดงจำนวนครั้งที่นักเรียนแต่ละคนสอบแต่ละวิชา **รวมถึงศูนย์ครั้ง** คืน `student_id`, `name`, `subject`, `attempts` เรียงตาม `student_id` แล้วตาม `subject`",
    ),
    tables: [
      { name: "students", columns: [["id", "int"], ["name", "text"]] },
      { name: "subjects", columns: [["name", "text"]] },
      { name: "exams", columns: [["student_id", "int"], ["subject", "text"]] },
    ],
    datasets: [
      {
        students: [[1, "Ada"], [2, "Bao"]],
        subjects: [["Maths"], ["Physics"]],
        exams: [[1, "Maths"], [1, "Maths"], [1, "Physics"], [2, "Maths"]],
      },
      { students: [[5, "Eve"]], subjects: [["Art"], ["Biology"], ["Chemistry"]], exams: [] },
    ],
    output: {
      columns: ["student_id", "name", "subject", "attempts"],
      rows: [[1, "Ada", "Maths", 2], [1, "Ada", "Physics", 1], [2, "Bao", "Maths", 1], [2, "Bao", "Physics", 0]],
    },
    ordered: true,
    solution: `SELECT s.id AS student_id, s.name, sub.name AS subject, COUNT(e.student_id) AS attempts
FROM students s
CROSS JOIN subjects sub
LEFT JOIN exams e ON e.student_id = s.id AND e.subject = sub.name
GROUP BY s.id, s.name, sub.name
ORDER BY s.id, sub.name;`,
    hints: [
      L("First build every (student, subject) pair with `CROSS JOIN`, then attach the attempts with a `LEFT JOIN`.", "สร้างทุกคู่ (นักเรียน, วิชา) ด้วย `CROSS JOIN` ก่อน แล้วแนบการสอบด้วย `LEFT JOIN`"),
      L("`COUNT(*)` counts the NULL row from a failed LEFT JOIN as 1; count a column from `exams` instead.", "`COUNT(*)` นับแถว NULL จาก LEFT JOIN ที่ไม่เจอคู่เป็น 1 ให้นับคอลัมน์จาก `exams` แทน"),
    ],
    explain: L(
      "Whenever a report must list combinations that have no data ('including zero'), generate the full grid first (CROSS JOIN), then LEFT JOIN the facts and `COUNT(column)`.",
      "เมื่อรายงานต้องแสดงชุดค่าที่ไม่มีข้อมูล ('รวมถึงศูนย์') ให้สร้างตารางครบทุกคู่ก่อน (CROSS JOIN) แล้ว LEFT JOIN ข้อมูลจริงและใช้ `COUNT(column)`",
    ),
  },
  {
    id: "three-day-streak", title: "Three-Day Login Streak", difficulty: "Hard", pattern: "Gaps and islands",
    statement: L(
      "Return the `user_id` of every user who logged in on at least **three consecutive days**. A user may log in several times on the same day. Each user once.",
      "คืน `user_id` ของผู้ใช้ทุกคนที่ login อย่างน้อย **สามวันติดต่อกัน** ผู้ใช้อาจ login หลายครั้งในวันเดียว แสดงผู้ใช้คนละครั้ง",
    ),
    tables: [{ name: "logins", columns: [["user_id", "int"], ["login_date", "date"]] }],
    datasets: [
      {
        logins: [[1, "2025-05-01"], [1, "2025-05-02"], [1, "2025-05-02"], [1, "2025-05-03"], [2, "2025-05-01"], [2, "2025-05-02"], [2, "2025-05-04"], [3, "2025-05-10"], [3, "2025-05-11"], [3, "2025-05-12"], [3, "2025-05-13"]],
      },
      { logins: [[4, "2025-01-30"], [4, "2025-01-31"], [4, "2025-02-01"], [5, "2025-01-01"], [5, "2025-01-01"], [5, "2025-01-01"]] },
      { logins: [[6, "2025-03-01"], [6, "2025-03-03"], [6, "2025-03-05"]] },
    ],
    output: { columns: ["user_id"], rows: [[1], [3]] },
    solution: `WITH days AS (
  SELECT DISTINCT user_id, login_date FROM logins
), grouped AS (
  SELECT user_id,
         login_date - (ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY login_date))::int AS grp
  FROM days
)
SELECT DISTINCT user_id
FROM grouped
GROUP BY user_id, grp
HAVING COUNT(*) >= 3;`,
    hints: [
      L("Remove repeated logins on the same day first (`DISTINCT`), or they break the counting.", "ตัดการ login ซ้ำในวันเดียวกันออกก่อน (`DISTINCT`) ไม่งั้นการนับจะผิด"),
      L("For consecutive dates, `date - row_number` is the same value. Use it as a group key: each group is one streak ('island').", "สำหรับวันที่ติดกัน `date - row_number` จะได้ค่าเดียวกัน ใช้เป็น key ของกลุ่ม แต่ละกลุ่มคือหนึ่งช่วงต่อเนื่อง ('island')"),
    ],
    explain: L(
      "The gaps-and-islands trick: subtracting a row number from a sequence that increases by one gives a constant per run. An alternative uses `LAG(login_date, 2)` and checks it equals `login_date - 2`.",
      "เทคนิค gaps-and-islands: เอาลำดับที่เพิ่มทีละหนึ่งมาลบด้วย row number จะได้ค่าคงที่ในแต่ละช่วง อีกวิธีใช้ `LAG(login_date, 2)` แล้วตรวจว่าเท่ากับ `login_date - 2`",
    ),
  },
];
