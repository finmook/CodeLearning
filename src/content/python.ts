import { L, type Stack } from "./types";

export const python: Stack = {
  id: "python",
  name: "Python",
  group: "language",
  lang: "py",
  tagline: L("The interview language", "ภาษายอดนิยมสำหรับสัมภาษณ์"),
  blurb: L(
    "Short syntax and a strong standard library make Python the fastest way to write a correct answer under time pressure. Learn the idioms interviewers expect.",
    "syntax สั้น และ standard library ครบ ทำให้ Python เป็นภาษาที่เขียนคำตอบให้ถูกได้เร็วที่สุดตอนโดนจับเวลา บทนี้รวม idiom ที่ผู้สัมภาษณ์คาดหวังว่าเราจะใช้เป็น",
  ),
  lessons: [
    {
      title: L("Values, types & truthiness", "ค่า ชนิดข้อมูล และ truthiness"),
      blocks: [
        { p: L(
          "Python is dynamically typed: a name points to a value, and the value carries the type. You never declare `int x`. You can still add **type hints**, which editors check but the runtime ignores.",
          "Python เป็นภาษา dynamic typing ตัวแปรเป็นแค่ชื่อที่ชี้ไปยังค่า และชนิดข้อมูลติดอยู่กับค่า ไม่ต้องประกาศ `int x` แต่ใส่ **type hint** ได้ ซึ่ง editor จะช่วยเช็กให้ แต่ตอนรันจริงจะไม่สนใจ",
        )},
        { code: `count = 3            # int
price: float = 9.5   # type hint, optional
name = "Ada"         # str
ok = True            # bool (capital T)
nothing = None       # the "no value" value

a, b = 1, 2
a, b = b, a          # swap without a temp variable
print(f"{name} has {count} items, total {count * price:.2f}")` },
        { h: L("Numbers", "ตัวเลข") },
        { code: `7 / 2     # 3.5  true division always gives a float
7 // 2    # 3    floor division
-7 // 2   # -4   floors toward negative infinity
7 % 3     # 1
2 ** 10   # 1024
float("inf"), -float("inf")   # handy for min/max initial values` },
        { h: L("Truthiness", "Truthiness — อะไรนับว่าเป็นจริง") },
        { p: L(
          "Empty containers, `0`, `0.0`, `\"\"` and `None` are falsy. Everything else is truthy. That is why idiomatic Python writes `if not stack:` instead of `if len(stack) == 0:`.",
          "container ที่ว่าง, `0`, `0.0`, `\"\"` และ `None` นับเป็นเท็จ (falsy) ส่วนค่าอื่นนับเป็นจริงทั้งหมด จึงนิยมเขียน `if not stack:` แทน `if len(stack) == 0:`",
        )},
        { tip: L(
          "`==` compares values and `is` compares identity. Use `is` only with `None`: `if node is None:`.",
          "`==` เทียบค่า ส่วน `is` เทียบว่าเป็น object ตัวเดียวกันหรือไม่ ใช้ `is` กับ `None` เท่านั้น เช่น `if node is None:`",
        )},
      ],
    },
    {
      title: L("Lists, slicing & comprehensions", "List, slicing และ comprehension"),
      blocks: [
        { p: L(
          "A list is a dynamic array. Appending and popping at the end are O(1). Inserting or removing at the front is O(n), so use `deque` for that.",
          "list คือ dynamic array การ append/pop ท้ายเป็น O(1) แต่ insert/ลบหน้าสุดเป็น O(n) ถ้าต้องทำบ่อยให้ใช้ `deque`",
        )},
        { code: `nums = [5, 2, 9]
nums.append(1)        # [5, 2, 9, 1]
last = nums.pop()     # 1
nums.sort()           # in place -> [2, 5, 9]
new = sorted(nums, reverse=True)  # returns a new list

# slicing: [start:stop:step], stop is exclusive
s = [0, 1, 2, 3, 4, 5]
s[1:4]    # [1, 2, 3]
s[-2:]    # [4, 5]
s[::-1]   # reversed copy
s[::2]    # [0, 2, 4]` },
        { h: L("Comprehensions", "Comprehension") },
        { code: `squares = [x * x for x in range(5)]          # [0, 1, 4, 9, 16]
evens = [x for x in nums if x % 2 == 0]
pairs = {name: len(name) for name in ["ab", "cde"]}  # dict
unique = {c for c in "hello"}                         # set

for i, value in enumerate(["a", "b"]):   # index + value
    print(i, value)
for x, y in zip([1, 2], [3, 4]):          # walk two lists together
    print(x + y)` },
        { warn: L(
          "`[[0] * 3] * 3` creates three references to the **same** inner list. To build a 2D grid, use `[[0] * cols for _ in range(rows)]`.",
          "`[[0] * 3] * 3` ได้ list ข้างใน 3 ตัวที่เป็น **ตัวเดียวกัน** ถ้าจะสร้าง grid 2 มิติ ให้ใช้ `[[0] * cols for _ in range(rows)]`",
        )},
        { code: `words = ["kiwi", "fig", "banana"]
words.sort(key=len)                         # by length
people.sort(key=lambda p: (-p.age, p.name)) # age desc, then name asc` },
      ],
    },
    {
      title: L("Dicts, sets & collections", "Dict, set และ collections"),
      blocks: [
        { p: L(
          "Dicts and sets are hash tables, so lookup, insert and delete are O(1) on average. Most 'make it faster' interview answers come down to using one of these.",
          "dict และ set คือ hash table ค้นหา/เพิ่ม/ลบเฉลี่ย O(1) โจทย์สัมภาษณ์ที่ถามว่า 'ทำให้เร็วขึ้นได้ไหม' มักจบที่ใช้สองตัวนี้",
        )},
        { code: `ages = {"ann": 31}
ages["bob"] = 25
ages.get("zed", 0)        # 0 instead of KeyError
"ann" in ages             # True, O(1)
for k, v in ages.items():
    print(k, v)

seen = set()
seen.add(3)
a, b = {1, 2, 3}, {2, 3, 4}
a & b, a | b, a - b       # intersection, union, difference` },
        { h: L("The collections module", "โมดูล collections") },
        { code: `from collections import Counter, defaultdict, deque

Counter("banana")              # Counter({'a': 3, 'n': 2, 'b': 1})
Counter(nums).most_common(2)   # top 2 (value, count) pairs

graph = defaultdict(list)      # missing key -> []
graph["a"].append("b")

q = deque([1, 2])
q.appendleft(0); q.append(3)
q.popleft()                    # O(1), use this for BFS` },
        { h: L("Heaps", "Heap") },
        { code: `import heapq
h = []
heapq.heappush(h, 5)
heapq.heappush(h, 1)
heapq.heappop(h)          # 1, always the smallest (min-heap)
heapq.heappush(h, -9)     # push negatives to simulate a max-heap
heapq.nlargest(3, nums)` },
      ],
    },
    {
      title: L("Functions & strings", "Function และ string"),
      blocks: [
        { code: `def greet(name, greeting="Hello"):
    return f"{greeting}, {name}"

greet("Ada")                    # positional
greet(greeting="Hi", name="Al") # keyword arguments

def total(*args, **kwargs):     # extra positional / keyword args
    return sum(args)

square = lambda x: x * x` },
        { warn: L(
          "Default values are evaluated **once**, when the function is defined. `def f(acc=[])` shares one list across every call. Use `acc=None`, then `acc = acc or []` inside the function.",
          "ค่า default ถูกสร้าง **ครั้งเดียว** ตอนนิยาม function `def f(acc=[])` จะใช้ list เดียวกันทุกครั้งที่เรียก ให้ใช้ `acc=None` แล้วเขียน `acc = acc or []` ข้างใน",
        )},
        { h: L("Strings are immutable", "String แก้ไขไม่ได้ (immutable)") },
        { code: `s = "  Hello World  "
s.strip().lower()         # "hello world"
"a,b,c".split(",")        # ['a', 'b', 'c']
"-".join(["a", "b"])      # "a-b"
"abc".isalnum(), "5".isdigit()
ord("a"), chr(97)         # 97, 'a'
ord(c) - ord("a")         # letter index 0..25

# build strings with a list and join, not += in a loop
parts = []
for ch in "abc":
    parts.append(ch.upper())
"".join(parts)` },
      ],
    },
    {
      title: L("Classes & interview idioms", "Class และ idiom ที่ใช้ตอนสัมภาษณ์"),
      blocks: [
        { code: `from dataclasses import dataclass

class Stack:
    def __init__(self):
        self.items = []
    def push(self, x):
        self.items.append(x)
    def __len__(self):
        return len(self.items)

@dataclass
class Point:
    x: int
    y: int = 0

p = Point(1)      # Point(x=1, y=0), __init__ and __repr__ are generated` },
        { h: L("Memoised recursion", "Recursion พร้อม memo") },
        { code: `from functools import cache

@cache
def fib(n):
    return n if n < 2 else fib(n - 1) + fib(n - 2)` },
        { h: L("LeetCode-style signature", "รูปแบบ signature แบบ LeetCode") },
        { code: `from typing import List, Optional

class Solution:
    def twoSum(self, nums: List[int], target: int) -> List[int]:
        seen = {}
        for i, n in enumerate(nums):
            if target - n in seen:
                return [seen[target - n], i]
            seen[n] = i
        return []` },
        { tip: L(
          "Use `nonlocal` to reassign a variable from an enclosing function inside a nested helper, such as a DFS counter. Mutating a list does not need it.",
          "ใช้ `nonlocal` เมื่อต้อง assign ค่าใหม่ให้ตัวแปรของ function ด้านนอกจาก helper ด้านใน เช่น ตัวนับใน DFS ถ้าแค่แก้ของใน list ไม่ต้องใช้",
        )},
      ],
    },
  ],
  quiz: [
    { type: "mcq", q: L("What does this print?", "โค้ดนี้พิมพ์อะไร?"), code: `print([1, 2, 3, 4, 5][1:4])`,
      options: ["`[1, 2, 3, 4]`", "`[2, 3, 4]`", "`[2, 3, 4, 5]`", "`[1, 2, 3]`"], answer: 1,
      explain: L("Slices include the start index and exclude the stop index, so you get indices 1, 2 and 3.", "slice รวม index เริ่มต้น แต่ไม่รวม index ที่หยุด จึงได้ index 1, 2, 3") },
    { type: "mcq", q: L("What do `7 // 2` and `-7 // 2` evaluate to?", "`7 // 2` และ `-7 // 2` ได้ค่าอะไร?"),
      options: ["`3` and `-3`", "`3` and `-4`", "`3.5` and `-3.5`", "`4` and `-4`"], answer: 1,
      explain: L("`//` floors toward negative infinity, so -3.5 becomes -4.", "`//` ปัดลงไปทางลบอนันต์ -3.5 จึงกลายเป็น -4") },
    { type: "mcq", q: L("What does the second call return?", "การเรียกครั้งที่สองคืนค่าอะไร?"),
      code: `def add(x, acc=[]):
    acc.append(x)
    return acc

add(1)
add(2)`,
      options: ["`[2]`", "`[1, 2]`", "`[1]`", "Error"], answer: 1,
      explain: L("The default list is created once and shared by every call.", "list ที่เป็นค่า default ถูกสร้างครั้งเดียวและใช้ร่วมกันทุกครั้งที่เรียก") },
    { type: "fill", q: L("Reverse the string `s` with a slice.", "กลับลำดับ string `s` ด้วย slice"), code: `reversed_s = s[____]`, answer: ["::-1"],
      explain: L("A step of -1 walks from the end to the start.", "step -1 คือเดินจากท้ายมาหน้า") },
    { type: "mcq", q: L("What does this print?", "โค้ดนี้พิมพ์อะไร?"),
      code: `grid = [[0] * 2] * 2
grid[0][0] = 1
print(grid)`,
      options: ["`[[1, 0], [0, 0]]`", "`[[1, 0], [1, 0]]`", "`[[1, 1], [0, 0]]`", "Error"], answer: 1,
      explain: L("Both rows are the same list object. Build grids with a comprehension instead.", "ทั้งสองแถวคือ list ตัวเดียวกัน ให้สร้าง grid ด้วย comprehension แทน") },
    { type: "fill", q: L("Count the characters in a word in one line.", "นับตัวอักษรในคำด้วยบรรทัดเดียว"), code: `from collections import ____
counts = ____("banana")`, answer: ["Counter"],
      explain: L("`Counter` is a dict subclass that counts hashable items.", "`Counter` คือ dict ชนิดพิเศษที่ใช้นับของที่ hash ได้") },
    { type: "mcq", q: L("How do you get a max-heap with `heapq`?", "จะใช้ `heapq` ทำ max-heap ได้อย่างไร?"),
      options: [L("Call `heapq.maxheap()`", "เรียก `heapq.maxheap()`"), L("Push negated values and negate again when you pop", "push ค่าติดลบ แล้วกลับเครื่องหมายตอน pop"), L("Pass `reverse=True`", "ใส่ `reverse=True`"), L("Sort the list after every push", "sort list ทุกครั้งที่ push")], answer: 1,
      explain: L("`heapq` only provides a min-heap. Negating the values flips the order.", "`heapq` มีแค่ min-heap การกลับเครื่องหมายทำให้ลำดับกลับกัน") },
    { type: "mcq", q: L("`d = {}` then `d['a'] += 1` raises KeyError. What is the cleanest fix?", "`d = {}` แล้ว `d['a'] += 1` เกิด KeyError วิธีแก้ที่สะอาดที่สุดคือ?"),
      options: ["`d = defaultdict(int)`", "`d = []`", "`try/except` around every line", "`d = set()`"], answer: 0,
      explain: L("`defaultdict(int)` creates a missing key with the value 0.", "`defaultdict(int)` สร้าง key ที่ยังไม่มีให้อัตโนมัติด้วยค่า 0") },
    { type: "fill", q: L("Sort words by their length.", "เรียงคำตามความยาว"), code: `words.sort(key=____)`, answer: ["len"],
      explain: L("`key` takes a function that is called on each item.", "`key` รับ function ที่จะถูกเรียกกับทุกตัว") },
    { type: "mcq", q: L("What does this print?", "โค้ดนี้พิมพ์อะไร?"), code: `a = [1, 2]
b = a
b.append(3)
print(a)`,
      options: ["`[1, 2]`", "`[1, 2, 3]`", "`[3]`", "Error"], answer: 1,
      explain: L("Assignment copies the reference, not the list. Use `a.copy()` or `a[:]` to get a copy.", "การ assign คัดลอกแค่ reference ไม่ได้คัดลอก list ถ้าจะ copy ให้ใช้ `a.copy()` หรือ `a[:]`") },
    { type: "mcq", q: L("Which data structure gives O(1) `popleft` for BFS?", "โครงสร้างข้อมูลใดให้ `popleft` เป็น O(1) สำหรับ BFS?"),
      options: ["`list`", "`collections.deque`", "`set`", "`tuple`"], answer: 1,
      explain: L("`list.pop(0)` is O(n). A deque is O(1) at both ends.", "`list.pop(0)` เป็น O(n) แต่ deque เป็น O(1) ทั้งสองฝั่ง") },
  ],
  cheat: [
    { title: L("Basics", "พื้นฐาน"), rows: [
      ["a, b = b, a", L("Swap", "สลับค่า")],
      ["x // y,  x % y,  x ** y", L("Floor division, modulo, power", "หารปัดลง, หารเอาเศษ, ยกกำลัง")],
      ["float('inf')", L("Infinity, for min/max seeds", "ค่าอนันต์ ใช้เป็นค่าเริ่มต้นตอนหา min/max")],
      ["x if cond else y", L("Ternary expression", "ternary")],
      ["for i in range(n - 1, -1, -1):", L("Loop backwards", "วนถอยหลัง")],
      ["isinstance(x, int)", L("Type check", "เช็กชนิด")],
    ]},
    { title: L("Strings", "String"), rows: [
      ["s.split(), ' '.join(xs)", L("Split / join", "แยก / รวม")],
      ["s.strip(), s.lower(), s.upper()", L("Clean and change case", "ตัดช่องว่าง, เปลี่ยนตัวพิมพ์")],
      ["s.isalnum(), s.isdigit(), s.isalpha()", L("Character tests", "เช็กชนิดตัวอักษร")],
      ["ord('a'), chr(97)", L("Char ↔ code point", "แปลงตัวอักษร ↔ รหัส")],
      ["s.startswith('ab'), s.find('x')", L("Search; find returns -1 when missing", "ค้นหา (find คืน -1 ถ้าไม่เจอ)")],
      ["f'{x:.2f} {n:>5}'", L("Format: 2 decimals, right-aligned", "จัดรูปแบบ: ทศนิยม 2 ตำแหน่ง, ชิดขวา")],
    ]},
    { title: L("Lists", "List"), rows: [
      ["xs[a:b:step], xs[::-1]", L("Slice, reversed copy", "slice, กลับลำดับ")],
      ["xs.sort(key=f, reverse=True)", L("In-place sort", "sort ในตัว")],
      ["sorted(xs, key=lambda t: (t[1], -t[0]))", L("New sorted list, multi-key", "ได้ list ใหม่, เรียงหลาย key")],
      ["[[0] * c for _ in range(r)]", L("2D grid, the safe way", "grid 2 มิติแบบถูกต้อง")],
      ["enumerate(xs), zip(a, b)", L("Index + value, parallel walk", "index + ค่า, วนคู่กัน")],
      ["any(...), all(...), sum(...), max(xs, key=f)", L("Aggregates", "ฟังก์ชันสรุปผล")],
    ]},
    { title: L("Dicts & sets", "Dict และ set"), rows: [
      ["d.get(k, default)", L("Safe lookup", "ดึงค่าแบบไม่ error")],
      ["d.setdefault(k, []).append(v)", L("Group without defaultdict", "จัดกลุ่มโดยไม่ใช้ defaultdict")],
      ["for k, v in d.items():", L("Iterate pairs", "วนทั้ง key และ value")],
      ["sorted(d, key=d.get)", L("Keys ordered by value", "key เรียงตาม value")],
      ["a & b, a | b, a - b, a ^ b", L("Set algebra", "การดำเนินการของ set")],
      ["frozenset(s), tuple(xs)", L("Hashable versions, usable as dict keys", "แบบที่ hash ได้ (ใช้เป็น key)")],
    ]},
    { title: L("collections · heapq · bisect", "collections · heapq · bisect"), rows: [
      ["Counter(xs).most_common(k)", L("Top-k frequent", "k ตัวที่เจอบ่อยสุด")],
      ["defaultdict(list) / defaultdict(int)", L("Auto-create missing keys", "สร้าง key อัตโนมัติ")],
      ["deque(); q.append(x); q.popleft()", L("Queue for BFS", "queue สำหรับ BFS")],
      ["heapq.heappush(h, (prio, item))", L("Min-heap ordered by tuple", "min-heap เรียงตาม tuple")],
      ["heapq.heapify(xs)", L("Turn a list into a heap in O(n)", "แปลง list เป็น heap ใน O(n)")],
      ["bisect_left(xs, x), insort(xs, x)", L("Binary search / sorted insert", "binary search / แทรกแบบคงลำดับ")],
    ]},
    { title: L("Functions & classes", "Function และ class"), rows: [
      ["def f(a, b=1, *args, **kw):", L("Full signature", "signature เต็มรูปแบบ")],
      ["@cache  # from functools", L("Memoise, for DP", "จำผลลัพธ์ (ใช้กับ DP)")],
      ["nonlocal count", L("Reassign an outer variable", "assign ค่าใหม่ให้ตัวแปรด้านนอก")],
      ["@dataclass\nclass P: x: int; y: int = 0", L("Generated `__init__` and `__repr__`", "ได้ `__init__` และ `__repr__` อัตโนมัติ")],
      ["def __lt__(self, o): ...", L("Make objects comparable, e.g. for a heap", "ทำให้ object เปรียบเทียบได้ (เช่นใส่ heap)")],
      ["try: ... except KeyError as e: ... finally: ...", L("Exceptions", "จัดการ exception")],
    ]},
  ],
};
