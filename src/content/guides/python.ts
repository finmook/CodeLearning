import { L, type Lesson } from "../types";

export const lessons: Lesson[] = [
  {
    title: L("Values, types & truthiness", "ค่า ชนิดข้อมูล และ truthiness"),
    blocks: [
      { p: L(
        "Python is the most popular language for coding interviews because it lets you write an idea in very few lines. Before writing algorithms, you need a clear picture of how Python thinks about **values** and **names**. This lesson covers that picture, the number operators that surprise people coming from Java or JavaScript, and the rules for what counts as true or false.",
        "Python เป็นภาษาที่คนใช้สัมภาษณ์ coding มากที่สุด เพราะเขียนไอเดียได้ด้วยโค้ดไม่กี่บรรทัด ก่อนจะเขียน algorithm ต้องเข้าใจก่อนว่า Python มอง **ค่า (value)** และ **ชื่อ (name)** อย่างไร บทนี้อธิบายเรื่องนั้น พร้อม operator ตัวเลขที่คนมาจาก Java หรือ JavaScript มักงง และกฎว่าอะไรนับเป็นจริงหรือเท็จ",
      )},
      { h: L("Names point to values", "ชื่อตัวแปรชี้ไปที่ค่า") },
      { p: L(
        "Python is **dynamically typed**. A variable is just a name that points to a value, and the type belongs to the value, not to the name. You never write `int x`. The same name can point to an int now and a string later, although doing that on purpose is rarely a good idea.",
        "Python เป็นภาษา **dynamic typing** ตัวแปรเป็นแค่ชื่อที่ชี้ไปยังค่า และชนิดข้อมูลเป็นของค่า ไม่ใช่ของชื่อ จึงไม่ต้องเขียน `int x` ชื่อเดียวกันอาจชี้ไปที่ int ตอนนี้และชี้ไปที่ string ทีหลังก็ได้ แต่ตั้งใจทำแบบนั้นมักไม่ใช่เรื่องดี",
      )},
      { code: `count = 3            # int
price: float = 9.5   # a type hint: optional, the runtime ignores it
name = "Ada"         # str
ok = True            # bool (capital T)
nothing = None       # the "no value" value` },
      { p: L(
        "The `price: float` part is a **type hint**. Editors and tools like mypy use it to warn you about mistakes, but Python itself does not check it when the code runs. In interviews, hints on function signatures make your code easier to read, so they are worth adding there.",
        "ส่วน `price: float` คือ **type hint** editor และเครื่องมืออย่าง mypy ใช้มันเตือนเมื่อเราเขียนผิด แต่ตัว Python เองไม่ได้ตรวจตอนรัน ตอนสัมภาษณ์ การใส่ hint ใน signature ของ function ช่วยให้โค้ดอ่านง่ายขึ้น จึงคุ้มที่จะใส่",
      )},
      { p: L(
        "Python can assign several names at once. This is called **tuple unpacking**, and it gives you a swap without a temporary variable. f-strings (`f\"...\"`) put expressions straight into text; `:.2f` formats a number with two decimals.",
        "Python assign หลายชื่อพร้อมกันได้ เรียกว่า **tuple unpacking** ทำให้สลับค่าได้โดยไม่ต้องมีตัวแปรชั่วคราว ส่วน f-string (`f\"...\"`) ใส่ expression ลงในข้อความได้ตรงๆ และ `:.2f` จัดรูปแบบตัวเลขให้มีทศนิยม 2 ตำแหน่ง",
      )},
      { code: `a, b = 1, 2
a, b = b, a          # swap: a is 2, b is 1
print(f"{name} has {count} items, total {count * price:.2f}")` },
      { h: L("Numbers and division", "ตัวเลขและการหาร") },
      { p: L(
        "Python has two division operators, and mixing them up is one of the most common bugs in binary-search and midpoint code. `/` is **true division** and always returns a float, even for `4 / 2`. `//` is **floor division** and rounds down.",
        "Python มี operator หาร 2 แบบ และการใช้สลับกันเป็นบั๊กที่เจอบ่อยที่สุดในโค้ด binary search และการหาจุดกึ่งกลาง `/` คือ **การหารจริง** และคืน float เสมอแม้แต่ `4 / 2` ส่วน `//` คือ **การหารปัดลง (floor division)**",
      )},
      { code: `7 / 2     # 3.5   always a float
7 // 2    # 3     floor division
-7 // 2   # -4    rounds toward negative infinity, not toward zero
7 % 3     # 1
2 ** 10   # 1024  power
mid = (lo + hi) // 2   # the usual midpoint` },
      { warn: L(
        "`-7 // 2` is `-4` in Python but `-3` in Java and C++. Python rounds toward negative infinity. Keep this in mind when a problem involves negative numbers.",
        "`-7 // 2` ได้ `-4` ใน Python แต่ได้ `-3` ใน Java และ C++ เพราะ Python ปัดไปทางลบอนันต์ ให้ระวังเมื่อโจทย์มีตัวเลขติดลบ",
      )},
      { p: L(
        "Python integers have no size limit, so you don't have to worry about overflow. For a starting value in a min/max search, use `float(\"inf\")` and `-float(\"inf\")`.",
        "int ใน Python ไม่มีขนาดจำกัด จึงไม่ต้องกังวลเรื่อง overflow ถ้าต้องการค่าเริ่มต้นสำหรับหาค่าน้อยสุด/มากสุด ให้ใช้ `float(\"inf\")` และ `-float(\"inf\")`",
      )},
      { code: `best = float("inf")
for x in nums:
    best = min(best, x)` },
      { h: L("What counts as true", "อะไรนับว่าเป็นจริง") },
      { p: L(
        "Every value can be used in an `if`. The **falsy** values are: `False`, `None`, `0`, `0.0`, the empty string `\"\"`, and every empty container (`[]`, `{}`, `set()`, `()`). Everything else is **truthy**.",
        "ทุกค่าใช้ใน `if` ได้ ค่าที่นับเป็นเท็จ (**falsy**) ได้แก่ `False`, `None`, `0`, `0.0`, string ว่าง `\"\"` และ container ที่ว่างทุกชนิด (`[]`, `{}`, `set()`, `()`) ค่าอื่นนับเป็นจริง (**truthy**) ทั้งหมด",
      )},
      { code: `stack = []
if not stack:          # idiomatic: "if the stack is empty"
    print("empty")

if len(stack) == 0:    # works, but reads as non-Pythonic
    print("empty")` },
      { tip: L(
        "`==` compares values; `is` checks whether two names point to the very same object. Use `is` only with `None`: write `if node is None:`. Using `is` to compare numbers or strings sometimes works by accident and then breaks.",
        "`==` เทียบค่า ส่วน `is` เช็กว่าสองชื่อชี้ไปที่ object ตัวเดียวกันหรือไม่ ใช้ `is` กับ `None` เท่านั้น เช่น `if node is None:` ถ้าใช้ `is` เทียบตัวเลขหรือ string บางครั้งจะบังเอิญได้ผลถูก แล้วพังทีหลัง",
      )},
      { summary: [
        L("Types belong to values, not names. Type hints are for readers and tools only.", "ชนิดข้อมูลเป็นของค่า ไม่ใช่ของชื่อ type hint มีไว้ให้คนอ่านและเครื่องมือเท่านั้น"),
        L("`/` always gives a float; use `//` for integer midpoints. `//` rounds toward negative infinity.", "`/` ได้ float เสมอ ใช้ `//` หาจุดกึ่งกลางแบบ int และ `//` ปัดไปทางลบอนันต์"),
        L("Empty containers, `0`, `\"\"` and `None` are falsy, so write `if not items:`.", "container ว่าง, `0`, `\"\"` และ `None` เป็น falsy จึงเขียน `if not items:` ได้"),
        L("Use `is` only for `None`.", "ใช้ `is` กับ `None` เท่านั้น"),
      ]},
    ],
  },
  {
    title: L("Lists, slicing & comprehensions", "List, slicing และ comprehension"),
    blocks: [
      { p: L(
        "The list is the data structure you will use in almost every Python solution. It is a **dynamic array**: items sit next to each other in memory and the list grows automatically. That layout decides what is fast and what is slow, so this lesson starts there and then covers slicing, sorting and comprehensions.",
        "list คือ data structure ที่ใช้ในเกือบทุกคำตอบที่เขียนด้วย Python มันคือ **dynamic array** ข้อมูลเรียงติดกันใน memory และขยายขนาดเองอัตโนมัติ รูปแบบนี้เป็นตัวกำหนดว่าอะไรเร็วอะไรช้า บทนี้จึงเริ่มจากเรื่องนั้น แล้วต่อด้วย slicing, การ sort และ comprehension",
      )},
      { h: L("Fast at the end, slow at the front", "ท้าย list เร็ว หน้า list ช้า") },
      { p: L(
        "Adding or removing at the **end** is O(1), because nothing else moves. Inserting or removing at the **front** is O(n), because every other item has to shift by one. If you need a queue (BFS, sliding window), use `collections.deque` instead, which is covered in the next lesson.",
        "การเพิ่มหรือลบที่ **ท้าย** list เป็น O(1) เพราะไม่ต้องขยับตัวอื่น แต่การ insert หรือลบที่ **หน้าสุด** เป็น O(n) เพราะทุกตัวต้องขยับหนึ่งช่อง ถ้าต้องการ queue (BFS, sliding window) ให้ใช้ `collections.deque` ซึ่งอยู่ในบทถัดไป",
      )},
      { code: `nums = [5, 2, 9]
nums.append(1)        # [5, 2, 9, 1]   O(1)
last = nums.pop()     # 1              O(1)
nums.insert(0, 7)     # [7, 5, 2, 9]   O(n): everything shifts
nums.pop(0)           # 7              O(n)` },
      { h: L("Sorting", "การ sort") },
      { p: L(
        "There are two ways to sort. `list.sort()` sorts **in place** and returns `None`. `sorted(x)` returns a **new** list and works on any iterable. A classic beginner bug is `nums = nums.sort()`, which leaves `nums` as `None`.",
        "การ sort มี 2 แบบ `list.sort()` sort **ใน list เดิม** และคืน `None` ส่วน `sorted(x)` คืน **list ใหม่** และใช้กับ iterable อะไรก็ได้ บั๊กคลาสสิกของมือใหม่คือ `nums = nums.sort()` ซึ่งทำให้ `nums` กลายเป็น `None`",
      )},
      { code: `nums.sort()                     # in place -> [2, 5, 9]
new = sorted(nums, reverse=True)  # new list [9, 5, 2]` },
      { p: L(
        "To sort by something other than the value itself, pass a `key` function. Python calls it once per item and sorts by what it returns. To sort by several things, return a tuple. Negate a number to flip its direction.",
        "ถ้าจะ sort ตามอย่างอื่นที่ไม่ใช่ตัวค่า ให้ส่ง function `key` Python จะเรียกมันกับทุกตัวแล้ว sort ตามค่าที่คืนมา ถ้าจะ sort หลายเงื่อนไขให้คืน tuple และใส่เครื่องหมายลบหน้าตัวเลขเพื่อกลับทิศ",
      )},
      { code: `words = ["kiwi", "fig", "banana"]
words.sort(key=len)                          # ['fig', 'kiwi', 'banana']
people.sort(key=lambda p: (-p.age, p.name))  # age high→low, then name A→Z` },
      { tip: L(
        "Python's sort is **stable**: items that compare equal keep their original order. It runs in O(n log n).",
        "การ sort ของ Python เป็นแบบ **stable** ตัวที่ค่าเท่ากันจะคงลำดับเดิมไว้ และใช้เวลา O(n log n)",
      )},
      { h: L("Slicing", "Slicing") },
      { p: L(
        "A slice `s[start:stop:step]` makes a copy of part of a sequence. `stop` is **exclusive**, so `s[1:4]` gives indexes 1, 2 and 3. Any part can be left out, and negative indexes count from the end. Slicing works the same way on lists, strings and tuples.",
        "slice `s[start:stop:step]` สร้างสำเนาของบางส่วนของ sequence โดย `stop` **ไม่รวม** ตัวมันเอง `s[1:4]` จึงได้ index 1, 2 และ 3 ละส่วนไหนก็ได้ และ index ติดลบนับจากท้าย slicing ใช้แบบเดียวกันทั้ง list, string และ tuple",
      )},
      { code: `s = [0, 1, 2, 3, 4, 5]
s[1:4]    # [1, 2, 3]
s[:2]     # [0, 1]      first two
s[-2:]    # [4, 5]      last two
s[::2]    # [0, 2, 4]   every second item
s[::-1]   # [5, 4, 3, 2, 1, 0]   reversed copy` },
      { warn: L(
        "A slice is a **copy**, so it costs O(k) time and memory. Slicing inside a loop or a recursion (`helper(nums[1:])`) quietly turns an O(n) solution into O(n²). Pass index bounds instead.",
        "slice คือ **สำเนา** จึงใช้เวลาและ memory O(k) ถ้า slice ในลูปหรือใน recursion (`helper(nums[1:])`) คำตอบ O(n) จะกลายเป็น O(n²) โดยไม่รู้ตัว ให้ส่ง index ขอบเขตแทน",
      )},
      { h: L("Comprehensions", "Comprehension") },
      { p: L(
        "A **comprehension** builds a new collection from a loop in one expression. Read `[x * x for x in range(5)]` as 'x squared, for every x in 0 to 4'. Add `if` at the end to filter. The same syntax works for dicts (`{k: v ...}`) and sets (`{x ...}`).",
        "**comprehension** สร้าง collection ใหม่จากลูปภายใน expression เดียว อ่าน `[x * x for x in range(5)]` ว่า 'x ยกกำลังสอง สำหรับทุก x ตั้งแต่ 0 ถึง 4' ใส่ `if` ท้ายสุดเพื่อกรอง และใช้รูปแบบเดียวกันกับ dict (`{k: v ...}`) และ set (`{x ...}`) ได้",
      )},
      { code: `squares = [x * x for x in range(5)]               # [0, 1, 4, 9, 16]
evens   = [x for x in nums if x % 2 == 0]         # keep even numbers
lengths = {w: len(w) for w in ["ab", "cde"]}      # {'ab': 2, 'cde': 3}
letters = {c for c in "hello"}                    # {'h', 'e', 'l', 'o'}` },
      { p: L(
        "Two built-ins make loops cleaner. `enumerate` gives you the index and the value together. `zip` walks two sequences side by side and stops at the shorter one.",
        "built-in สองตัวช่วยให้ลูปสะอาดขึ้น `enumerate` ให้ทั้ง index และค่าพร้อมกัน ส่วน `zip` เดินสอง sequence ไปพร้อมกันและหยุดเมื่อตัวที่สั้นกว่าหมด",
      )},
      { code: `for i, value in enumerate(["a", "b"]):
    print(i, value)        # 0 a, then 1 b

for x, y in zip([1, 2], [3, 4]):
    print(x + y)           # 4, then 6` },
      { h: L("Building a 2D grid", "การสร้าง grid 2 มิติ") },
      { p: L(
        "Grid problems (islands, DP tables) need a list of lists. There is one trap here that catches almost everyone once.",
        "โจทย์ grid (เช่น islands หรือตาราง DP) ต้องใช้ list ซ้อน list และมีกับดักหนึ่งที่เกือบทุกคนเคยโดน",
      )},
      { code: `bad  = [[0] * 3] * 3                     # 3 references to ONE inner list
bad[0][0] = 1                            # [[1,0,0],[1,0,0],[1,0,0]]  !!

grid = [[0] * cols for _ in range(rows)] # a new inner list for every row` },
      { warn: L(
        "`[[0] * 3] * 3` copies the **reference** to the inner list, not the list itself. Changing one row changes all of them. Always build grids with a comprehension.",
        "`[[0] * 3] * 3` คัดลอก **reference** ของ list ข้างใน ไม่ได้คัดลอกตัว list แก้แถวเดียวจึงเปลี่ยนทุกแถว ให้สร้าง grid ด้วย comprehension เสมอ",
      )},
      { summary: [
        L("A list is a dynamic array: end operations are O(1), front operations are O(n).", "list คือ dynamic array: ทำที่ท้ายเป็น O(1) ทำที่หน้าเป็น O(n)"),
        L("`.sort()` changes the list and returns `None`; `sorted()` returns a new list. Use `key=` with a tuple for multi-level sorts.", "`.sort()` แก้ list เดิมและคืน `None` ส่วน `sorted()` คืน list ใหม่ ใช้ `key=` คืน tuple เมื่อ sort หลายเงื่อนไข"),
        L("Slices are copies: `stop` is exclusive, `[::-1]` reverses, and slicing in a loop costs extra time.", "slice คือสำเนา: `stop` ไม่รวมตัวเอง `[::-1]` กลับลำดับ และการ slice ในลูปเสียเวลาเพิ่ม"),
        L("Build grids with `[[0] * cols for _ in range(rows)]`.", "สร้าง grid ด้วย `[[0] * cols for _ in range(rows)]`"),
      ]},
    ],
  },
  {
    title: L("Dicts, sets & collections", "Dict, set และ collections"),
    blocks: [
      { p: L(
        "When an interviewer asks 'can you make this faster?', the answer is very often 'use a hash map'. In Python that means a `dict` or a `set`. Both are **hash tables**: lookup, insert and delete take O(1) time on average. This lesson covers both, plus three tools from the `collections` module and the `heapq` heap, which together cover most interview data structures.",
        "เมื่อผู้สัมภาษณ์ถามว่า 'ทำให้เร็วขึ้นได้ไหม' คำตอบบ่อยครั้งคือ 'ใช้ hash map' ใน Python คือ `dict` หรือ `set` ทั้งสองเป็น **hash table** ค้นหา เพิ่ม และลบได้ใน O(1) โดยเฉลี่ย บทนี้สอนทั้งสองตัว พร้อมเครื่องมือ 3 ตัวจากโมดูล `collections` และ heap จาก `heapq` ซึ่งรวมกันแล้วครอบคลุม data structure ที่ใช้สัมภาษณ์เกือบทั้งหมด",
      )},
      { h: L("dict: key → value", "dict: key → value") },
      { p: L(
        "A dict maps keys to values. Keys must be **hashable**, which means immutable: numbers, strings and tuples work, lists do not. Since Python 3.7 a dict also remembers the order you inserted keys.",
        "dict จับคู่ key กับ value โดย key ต้อง **hash ได้** ซึ่งหมายถึงแก้ไขไม่ได้ (immutable) เช่น ตัวเลข string และ tuple ใช้ได้ แต่ list ใช้ไม่ได้ ตั้งแต่ Python 3.7 dict ยังจำลำดับที่เราใส่ key ด้วย",
      )},
      { code: `ages = {"ann": 31}
ages["bob"] = 25          # insert or overwrite
ages["zed"]               # KeyError: the key is missing
ages.get("zed", 0)        # 0: a default instead of an error
"ann" in ages             # True, O(1)

for name, age in ages.items():
    print(name, age)` },
      { tip: L(
        "Need a key made of two things, like a grid cell? Use a tuple: `seen[(row, col)] = True`. A list can't be a key because it can change.",
        "ถ้าต้องการ key ที่ประกอบด้วยสองค่า เช่น ช่องใน grid ให้ใช้ tuple: `seen[(row, col)] = True` list ใช้เป็น key ไม่ได้เพราะมันเปลี่ยนค่าได้",
      )},
      { h: L("set: membership and uniqueness", "set: เช็กการเป็นสมาชิกและค่าไม่ซ้ำ") },
      { p: L(
        "A set is a dict with keys only. Use it to answer 'have I seen this before?' in O(1), or to remove duplicates. Sets also support math-style operations.",
        "set คือ dict ที่มีแต่ key ใช้ตอบคำถาม 'เคยเจอค่านี้หรือยัง' ได้ใน O(1) หรือใช้ตัดค่าซ้ำ และ set ยังทำ operation แบบคณิตศาสตร์ได้ด้วย",
      )},
      { code: `seen = set()               # NOT {} — that is an empty dict
seen.add(3)
3 in seen                  # True

a, b = {1, 2, 3}, {2, 3, 4}
a & b    # {2, 3}       intersection
a | b    # {1, 2, 3, 4} union
a - b    # {1}          difference` },
      { h: L("Counter, defaultdict and deque", "Counter, defaultdict และ deque") },
      { p: L(
        "The `collections` module has three tools that remove a lot of boilerplate. **Counter** counts things for you. **defaultdict** creates a default value the first time you touch a missing key, which is perfect for building graphs. **deque** is a double-ended queue with O(1) operations at both ends.",
        "โมดูล `collections` มีเครื่องมือ 3 ตัวที่ช่วยตัดโค้ดซ้ำซากไปได้มาก **Counter** นับของให้ **defaultdict** สร้างค่าเริ่มต้นให้เมื่อแตะ key ที่ยังไม่มีครั้งแรก เหมาะกับการสร้าง graph และ **deque** คือ queue สองหัวที่ทำงาน O(1) ได้ทั้งสองฝั่ง",
      )},
      { code: `from collections import Counter, defaultdict, deque

Counter("banana")              # Counter({'a': 3, 'n': 2, 'b': 1})
Counter(nums).most_common(2)   # the 2 most common (value, count) pairs
Counter("abc") == Counter("cab")   # True: an anagram check

graph = defaultdict(list)      # a missing key starts as []
for u, v in edges:
    graph[u].append(v)

q = deque([start])
while q:
    node = q.popleft()         # O(1). list.pop(0) would be O(n)
    ...` },
      { warn: L(
        "Never use `list.pop(0)` as a queue in BFS. It is O(n) per pop, which makes BFS O(n²). Use `deque.popleft()`.",
        "อย่าใช้ `list.pop(0)` เป็น queue ใน BFS เพราะ pop แต่ละครั้งเป็น O(n) ทำให้ BFS กลายเป็น O(n²) ให้ใช้ `deque.popleft()`",
      )},
      { h: L("Heaps with heapq", "Heap ด้วย heapq") },
      { p: L(
        "A heap gives you the smallest item in O(1) and lets you add or remove in O(log n). Use it for 'top k', 'k-th largest', merging sorted lists and Dijkstra. Python's `heapq` works on a plain list and is always a **min-heap**.",
        "heap ให้ค่าที่น้อยที่สุดได้ใน O(1) และเพิ่มหรือลบได้ใน O(log n) ใช้กับโจทย์ 'top k', 'ค่าที่มากเป็นอันดับ k', การรวม list ที่เรียงแล้ว และ Dijkstra `heapq` ของ Python ทำงานบน list ธรรมดาและเป็น **min-heap** เสมอ",
      )},
      { code: `import heapq

h = []
heapq.heappush(h, 5)
heapq.heappush(h, 1)
h[0]                   # 1: peek at the smallest
heapq.heappop(h)       # 1

# max-heap: push negatives, negate again when you pop
heapq.heappush(h, -9)
-heapq.heappop(h)      # 9

# tuples compare by the first item, then the second
heapq.heappush(h, (dist, node))

heapq.nlargest(3, nums)   # top 3 without managing a heap yourself` },
      { summary: [
        L("dict and set are hash tables: O(1) average lookup. Keys must be immutable; use tuples for compound keys.", "dict และ set เป็น hash table ค้นหาเฉลี่ย O(1) key ต้อง immutable ใช้ tuple เป็น key ผสม"),
        L("`{}` is an empty dict; an empty set is `set()`.", "`{}` คือ dict ว่าง ส่วน set ว่างคือ `set()`"),
        L("Counter for counting, defaultdict(list) for graphs, deque for BFS queues.", "Counter สำหรับนับ, defaultdict(list) สำหรับ graph, deque สำหรับ queue ใน BFS"),
        L("heapq is a min-heap; push negatives for a max-heap.", "heapq เป็น min-heap ถ้าต้องการ max-heap ให้ push ค่าติดลบ"),
      ]},
    ],
  },
  {
    title: L("Functions & strings", "Function และ string"),
    blocks: [
      { p: L(
        "This lesson covers how to define functions, the different ways to pass arguments, one well-known trap with default values, and the string methods you'll use when parsing input or solving string problems.",
        "บทนี้สอนการนิยาม function วิธีส่ง argument แบบต่างๆ กับดักที่มีชื่อเสียงเรื่องค่า default และ method ของ string ที่ต้องใช้ตอนแยกข้อมูล input หรือแก้โจทย์ string",
      )},
      { h: L("Defining and calling functions", "การนิยามและเรียก function") },
      { p: L(
        "Define a function with `def`. Parameters can have default values. When calling, you can pass arguments by position or by name; named (keyword) arguments make calls clearer when there are several parameters.",
        "นิยาม function ด้วย `def` parameter มีค่า default ได้ ตอนเรียกส่ง argument ตามตำแหน่งหรือตามชื่อก็ได้ การส่งตามชื่อ (keyword argument) ทำให้อ่านง่ายขึ้นเมื่อมีหลาย parameter",
      )},
      { code: `def greet(name, greeting="Hello"):
    return f"{greeting}, {name}"

greet("Ada")                      # 'Hello, Ada'      by position
greet(greeting="Hi", name="Al")   # 'Hi, Al'          by name` },
      { p: L(
        "`*args` collects any extra positional arguments into a tuple, and `**kwargs` collects extra keyword arguments into a dict. A `lambda` is a small one-expression function, mostly used as a sort key.",
        "`*args` รวบ argument ตามตำแหน่งที่เกินมาเป็น tuple ส่วน `**kwargs` รวบ keyword argument ที่เกินมาเป็น dict ส่วน `lambda` คือ function เล็กๆ ที่มี expression เดียว ส่วนใหญ่ใช้เป็น key ตอน sort",
      )},
      { code: `def total(*args, **kwargs):
    print(args, kwargs)
total(1, 2, unit="kg")      # (1, 2) {'unit': 'kg'}

square = lambda x: x * x` },
      { h: L("The mutable default trap", "กับดักค่า default ที่แก้ไขได้") },
      { p: L(
        "Default values are created **once**, when Python reads the `def` line, not each time you call the function. If the default is a list or dict, every call shares that same object.",
        "ค่า default ถูกสร้าง **ครั้งเดียว** ตอนที่ Python อ่านบรรทัด `def` ไม่ได้สร้างใหม่ทุกครั้งที่เรียก ถ้าค่า default เป็น list หรือ dict ทุกการเรียกจะใช้ object ตัวเดียวกัน",
      )},
      { code: `def add(x, acc=[]):        # bug
    acc.append(x)
    return acc

add(1)   # [1]
add(2)   # [1, 2]   the same list again!

def add(x, acc=None):      # fix
    if acc is None:
        acc = []
    acc.append(x)
    return acc` },
      { h: L("Strings", "String") },
      { p: L(
        "Strings are **immutable**: every method returns a new string, and `s[0] = \"x\"` is an error. The methods below cover most parsing work.",
        "string **แก้ไขไม่ได้ (immutable)** ทุก method คืน string ใหม่ และ `s[0] = \"x\"` จะ error method ด้านล่างครอบคลุมงานแยกข้อความเกือบทั้งหมด",
      )},
      { code: `s = "  Hello World  "
s.strip()                  # 'Hello World'   remove outer spaces
s.lower(), s.upper()
"a,b,c".split(",")         # ['a', 'b', 'c']
"a b  c".split()           # ['a', 'b', 'c']  no argument = any whitespace
"-".join(["a", "b"])       # 'a-b'
"abc".isalnum(), "5".isdigit(), "a".isalpha()
"hello".startswith("he")   # True` },
      { p: L(
        "Many string problems need a letter's position in the alphabet, for example to use a 26-slot array instead of a dict. `ord` turns a character into its number and `chr` goes back.",
        "โจทย์ string หลายข้อต้องรู้ตำแหน่งของตัวอักษร เช่น เพื่อใช้ array 26 ช่องแทน dict `ord` แปลงตัวอักษรเป็นตัวเลข และ `chr` แปลงกลับ",
      )},
      { code: `ord("a"), chr(97)          # 97, 'a'
counts = [0] * 26
for c in "banana":
    counts[ord(c) - ord("a")] += 1` },
      { warn: L(
        "Building a string with `+=` inside a loop can be O(n²), because every step copies the whole string. Collect the pieces in a list and call `\"\".join(parts)` once at the end.",
        "การต่อ string ด้วย `+=` ในลูปอาจเป็น O(n²) เพราะทุกรอบต้องคัดลอกทั้ง string ให้เก็บชิ้นส่วนไว้ใน list แล้วเรียก `\"\".join(parts)` ครั้งเดียวตอนท้าย",
      )},
      { code: `parts = []
for ch in "abc":
    parts.append(ch.upper())
result = "".join(parts)    # 'ABC'` },
      { summary: [
        L("Use keyword arguments for clarity; `*args` and `**kwargs` collect extras.", "ใช้ keyword argument ให้อ่านง่าย `*args` และ `**kwargs` รวบ argument ที่เกินมา"),
        L("Never use a list or dict as a default value. Use `None` and create it inside.", "อย่าใช้ list หรือ dict เป็นค่า default ให้ใช้ `None` แล้วสร้างข้างใน"),
        L("Strings are immutable. Use `split`, `strip`, `join`, and `ord(c) - ord(\"a\")` for letter indexes.", "string แก้ไขไม่ได้ ใช้ `split`, `strip`, `join` และ `ord(c) - ord(\"a\")` หา index ของตัวอักษร"),
        L("Build strings with a list and `join`, not `+=` in a loop.", "สร้าง string ด้วย list แล้ว `join` ไม่ใช่ `+=` ในลูป"),
      ]},
    ],
  },
  {
    title: L("Classes & interview idioms", "Class และ idiom ที่ใช้ตอนสัมภาษณ์"),
    blocks: [
      { p: L(
        "The last lesson puts the pieces together: how to write a small class, how to get a class for free with `@dataclass`, how to add memoisation to a recursive function in one line, and what the LeetCode Python template expects from you.",
        "บทสุดท้ายรวมทุกอย่างเข้าด้วยกัน: วิธีเขียน class เล็กๆ วิธีได้ class มาฟรีด้วย `@dataclass` วิธีเพิ่ม memoisation ให้ function recursive ในบรรทัดเดียว และ template Python ของ LeetCode ต้องการอะไรจากเรา",
      )},
      { h: L("Writing a class", "การเขียน class") },
      { p: L(
        "`__init__` runs when you create an object and sets up its fields. Every method takes `self` as its first parameter; that is how the method reaches the object's data. Methods with double underscores, like `__len__`, let your object work with built-ins such as `len()`.",
        "`__init__` ทำงานตอนสร้าง object และกำหนด field เริ่มต้น ทุก method รับ `self` เป็น parameter แรก ซึ่งเป็นทางที่ method เข้าถึงข้อมูลของ object ส่วน method ที่มีขีดล่างคู่ เช่น `__len__` ทำให้ object ของเราใช้กับ built-in อย่าง `len()` ได้",
      )},
      { code: `class Stack:
    def __init__(self):
        self.items = []

    def push(self, x):
        self.items.append(x)

    def pop(self):
        return self.items.pop()

    def __len__(self):
        return len(self.items)

s = Stack()
s.push(1)
len(s)     # 1` },
      { h: L("dataclass", "dataclass") },
      { p: L(
        "When a class mostly holds data, `@dataclass` writes `__init__`, `__repr__` (printing) and `__eq__` (comparison) for you. You only list the fields.",
        "ถ้า class ส่วนใหญ่มีไว้เก็บข้อมูล `@dataclass` จะเขียน `__init__`, `__repr__` (การ print) และ `__eq__` (การเปรียบเทียบ) ให้ เราแค่ระบุ field",
      )},
      { code: `from dataclasses import dataclass

@dataclass
class Point:
    x: int
    y: int = 0

p = Point(1)          # Point(x=1, y=0)
p == Point(1, 0)      # True` },
      { h: L("Memoised recursion", "Recursion พร้อม memo") },
      { p: L(
        "Many DP problems start as a plain recursive function that repeats the same work. Adding `@cache` stores every result by its arguments, so each input is computed only once. This turns an exponential `fib` into a linear one. It is a fast way to get a correct top-down DP solution in an interview.",
        "โจทย์ DP หลายข้อเริ่มจาก function recursive ธรรมดาที่คำนวณซ้ำๆ การใส่ `@cache` จะเก็บผลลัพธ์ตาม argument ทุกชุดไว้ ทำให้แต่ละ input คำนวณแค่ครั้งเดียว `fib` จากเดิมที่เป็น exponential จะกลายเป็น linear เป็นวิธีที่เร็วในการได้คำตอบ DP แบบ top-down ที่ถูกต้องตอนสัมภาษณ์",
      )},
      { code: `from functools import cache

@cache
def fib(n):
    return n if n < 2 else fib(n - 1) + fib(n - 2)

fib(80)   # instant; without @cache it would take years` },
      { tip: L(
        "Arguments to a cached function must be hashable, so pass tuples rather than lists. Deep recursion can hit Python's limit (about 1000 frames); `sys.setrecursionlimit(10**6)` raises it, or you can switch to bottom-up DP.",
        "argument ของ function ที่ cache ต้อง hash ได้ จึงต้องส่ง tuple ไม่ใช่ list ถ้า recursion ลึกมากอาจชนขีดจำกัดของ Python (ประมาณ 1000 ชั้น) แก้ได้ด้วย `sys.setrecursionlimit(10**6)` หรือเปลี่ยนเป็น DP แบบ bottom-up",
      )},
      { h: L("Helpers that change outer variables", "helper ที่เปลี่ยนตัวแปรด้านนอก") },
      { p: L(
        "In DFS you often write a nested helper that updates a counter from the outer function. Assigning to that name inside the helper creates a new local variable instead, unless you declare it `nonlocal`. Mutating a list (`.append`) doesn't need `nonlocal`, because you aren't reassigning the name.",
        "ใน DFS เรามักเขียน helper ซ้อนข้างในที่ต้องอัปเดตตัวนับของ function ด้านนอก ถ้า assign ค่าให้ชื่อนั้นใน helper จะกลายเป็นการสร้างตัวแปร local ใหม่ เว้นแต่จะประกาศ `nonlocal` ส่วนการแก้ list (`.append`) ไม่ต้องใช้ `nonlocal` เพราะไม่ได้ assign ชื่อใหม่",
      )},
      { code: `def count_nodes(root):
    total = 0
    def dfs(node):
        nonlocal total
        if node is None:
            return
        total += 1
        dfs(node.left)
        dfs(node.right)
    dfs(root)
    return total` },
      { h: L("The LeetCode template", "Template ของ LeetCode") },
      { p: L(
        "LeetCode wraps your code in a `Solution` class and calls a method on it. The type hints come from `typing`. You only write the method body.",
        "LeetCode ครอบโค้ดเราไว้ใน class `Solution` แล้วเรียก method ของมัน type hint มาจาก `typing` เราเขียนแค่เนื้อใน method",
      )},
      { code: `from typing import List, Optional

class Solution:
    def twoSum(self, nums: List[int], target: int) -> List[int]:
        seen = {}                       # value -> index
        for i, n in enumerate(nums):
            if target - n in seen:
                return [seen[target - n], i]
            seen[n] = i
        return []` },
      { summary: [
        L("`__init__` sets up fields; every method takes `self` first.", "`__init__` กำหนด field เริ่มต้น และทุก method รับ `self` เป็นตัวแรก"),
        L("`@dataclass` writes init, repr and equality for data-holding classes.", "`@dataclass` เขียน init, repr และการเปรียบเทียบให้ class ที่ใช้เก็บข้อมูล"),
        L("`@cache` turns a slow recursive solution into top-down DP.", "`@cache` เปลี่ยน recursion ที่ช้าให้เป็น DP แบบ top-down"),
        L("Use `nonlocal` to reassign an outer variable from a nested helper.", "ใช้ `nonlocal` เพื่อ assign ตัวแปรด้านนอกจาก helper ที่ซ้อนข้างใน"),
      ]},
    ],
  },
];
