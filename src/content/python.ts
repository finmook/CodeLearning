import { L, type Stack } from "./types";
import { lessons } from "./guides/python";

export const python: Stack = {
  id: "python",
  name: "Python",
  group: "language",
  lang: "py",
  tagline: L("The interview language", "ภาษายอดนิยมสำหรับสัมภาษณ์"),
  blurb: L(
    "Short syntax and a strong standard library make Python the fastest way to write a correct answer under time pressure. Learn how Python really works (references, mutability, iterators), the idioms interviewers expect, and the tools you need for real projects.",
    "syntax สั้น และ standard library ครบ ทำให้ Python เป็นภาษาที่เขียนคำตอบให้ถูกได้เร็วที่สุดตอนโดนจับเวลา เรียนรู้ว่า Python ทำงานจริงอย่างไร (reference, mutability, iterator) idiom ที่ผู้สัมภาษณ์คาดหวัง และเครื่องมือที่ต้องใช้ในโปรเจกต์จริง",
  ),
  lessons,
  quiz: [
    // values, types & truthiness
    { type: "mcq", q: L("What do `7 // 2` and `-7 // 2` evaluate to?", "`7 // 2` และ `-7 // 2` ได้ค่าอะไร?"),
      options: ["`3` and `-3`", "`3.5` and `-3.5`", "`4` and `-4`", "`3` and `-4`"], answer: 3,
      explain: L("`//` floors toward negative infinity, so -3.5 becomes -4. Java would give -3.", "`//` ปัดลงไปทางลบอนันต์ -3.5 จึงกลายเป็น -4 ส่วน Java จะได้ -3") },
    { type: "mcq", q: L("What does `print(bool([0]))` print?", "`print(bool([0]))` พิมพ์อะไร?"),
      options: ["`True`", "`False`", "`0`", "Error"], answer: 0,
      explain: L("Only empty containers are falsy. `[0]` is a list with one item, so it is truthy, even though the item is 0.", "เฉพาะ container ที่ว่างเท่านั้นที่เป็น falsy `[0]` คือ list ที่มีหนึ่งตัว จึงเป็น truthy แม้ตัวข้างในจะเป็น 0") },
    // names & references
    { type: "mcq", q: L("What does this print?", "โค้ดนี้พิมพ์อะไร?"), code: `a = [1, 2]
b = a
b.append(3)
print(a)`,
      options: ["`[1, 2]`", "`[3]`", "`[1, 2, 3]`", "Error"], answer: 2,
      explain: L("Assignment copies the reference, not the list: `a` and `b` are two names for one list. Use `a.copy()` or `a[:]` to get a copy.", "การ assign คัดลอกแค่ reference ไม่ได้คัดลอก list `a` และ `b` คือสองชื่อของ list ตัวเดียว ถ้าจะ copy ให้ใช้ `a.copy()` หรือ `a[:]`") },
    { type: "mcq", q: L("What does this print?", "โค้ดนี้พิมพ์อะไร?"), code: `a = [1, 2]
b = [1, 2]
print(a == b, a is b)`,
      options: ["`True True`", "`True False`", "`False False`", "`False True`"], answer: 1,
      explain: L("`==` compares values (equal), `is` compares identity. They are two separate list objects, so `is` is False.", "`==` เทียบค่า (เท่ากัน) ส่วน `is` เทียบว่าเป็น object ตัวเดียวกันไหม นี่คือ list สองตัวที่แยกกัน `is` จึงเป็น False") },
    { type: "mcq", q: L("What does this print?", "โค้ดนี้พิมพ์อะไร?"),
      code: `grid = [[0] * 2] * 2
grid[0][0] = 1
print(grid)`,
      options: ["`[[1, 0], [1, 0]]`", "`[[1, 0], [0, 0]]`", "`[[1, 1], [0, 0]]`", "Error"], answer: 0,
      explain: L("`* 2` on the outer list copies the reference, so both rows are the same list object. Build grids with `[[0] * c for _ in range(r)]`.", "`* 2` กับ list ด้านนอก copy แค่ reference ทั้งสองแถวจึงเป็น list ตัวเดียวกัน ให้สร้าง grid ด้วย `[[0] * c for _ in range(r)]`") },
    // strings
    { type: "mcq", q: L("What does this print?", "โค้ดนี้พิมพ์อะไร?"), code: `s = "hello"
s.upper()
print(s)`,
      options: ["`HELLO`", "`hello`", "`None`", "Error"], answer: 1,
      explain: L("Strings are immutable. `upper()` returns a new string, which is thrown away here. Write `s = s.upper()`.", "string เป็น immutable `upper()` คืน string ใหม่ซึ่งถูกทิ้งไปในโค้ดนี้ ต้องเขียน `s = s.upper()`") },
    { type: "mcq", q: L("What does this print?", "โค้ดนี้พิมพ์อะไร?"), code: `print("a  b".split(" "))`,
      options: ["`['a', 'b']`", "`['a  b']`", "`['a', '', 'b']`", "`['a', ' ', 'b']`"], answer: 2,
      explain: L("`split(\" \")` splits at every single space, so two spaces leave an empty string between them. `split()` with no argument would give `['a', 'b']`.", "`split(\" \")` แยกทุกช่องว่างตัวเดียว ช่องว่างสองตัวจึงเหลือ string ว่างอยู่ตรงกลาง ถ้าใช้ `split()` แบบไม่ใส่ argument จะได้ `['a', 'b']`") },
    { type: "fill", q: L("Print `price` with exactly two decimal places.", "พิมพ์ `price` ให้มีทศนิยมสองตำแหน่งพอดี"),
      code: `print(f"{price:____}")`, answer: [".2f"],
      explain: L("After `:` comes the format spec. `.2f` means fixed-point with 2 digits after the decimal point.", "หลัง `:` คือ format spec ส่วน `.2f` หมายถึงทศนิยมแบบ fixed-point 2 ตำแหน่ง") },
    { type: "fill", q: L("Reverse the string `s` with a slice.", "กลับลำดับ string `s` ด้วย slice"), code: `reversed_s = s[____]`, answer: ["::-1"],
      explain: L("A step of -1 walks from the end to the start.", "step -1 คือเดินจากท้ายมาหน้า") },
    // lists
    { type: "mcq", q: L("What does this print?", "โค้ดนี้พิมพ์อะไร?"), code: `print([1, 2, 3, 4, 5][1:4])`,
      options: ["`[1, 2, 3, 4]`", "`[2, 3, 4]`", "`[2, 3, 4, 5]`", "`[1, 2, 3]`"], answer: 1,
      explain: L("Slices include the start index and exclude the stop index, so you get indices 1, 2 and 3.", "slice รวม index เริ่มต้น แต่ไม่รวม index ที่หยุด จึงได้ index 1, 2, 3") },
    { type: "mcq", q: L("What is wrong with `nums = nums.sort()`?", "`nums = nums.sort()` ผิดตรงไหน?"),
      options: [L("Nothing, it sorts nums", "ไม่ผิด มัน sort nums"), L("`sort()` needs a key", "`sort()` ต้องมี key"), L("It sorts in descending order", "มันเรียงจากมากไปน้อย"), L("`sort()` returns None, so nums becomes None", "`sort()` คืน None ทำให้ nums กลายเป็น None")], answer: 3,
      explain: L("`list.sort()` sorts in place and returns `None`. Call `nums.sort()` alone, or use `nums = sorted(nums)`.", "`list.sort()` sort ในที่เดิมและคืน `None` ให้เรียก `nums.sort()` เดี่ยวๆ หรือใช้ `nums = sorted(nums)`") },
    // tuples, dicts, sets
    { type: "mcq", q: L("What does `type((5)).__name__` give?", "`type((5)).__name__` ได้อะไร?"),
      options: ["`tuple`", "`list`", "`int`", "Error"], answer: 2,
      explain: L("Parentheses alone don't make a tuple; the comma does. A one-item tuple is `(5,)`.", "วงเล็บอย่างเดียวไม่ได้ทำให้เป็น tuple จุลภาคต่างหากที่ทำ tuple ตัวเดียวต้องเขียน `(5,)`") },
    { type: "mcq", q: L("What does `print(type({}).__name__)` print?", "`print(type({}).__name__)` พิมพ์อะไร?"),
      options: ["`set`", "`dict`", "`frozenset`", "`list`"], answer: 1,
      explain: L("`{}` is an empty dict. An empty set must be written `set()`.", "`{}` คือ dict ว่าง ส่วน set ว่างต้องเขียน `set()`") },
    { type: "mcq", q: L("`d = {}` then `d['a'] += 1` raises KeyError. What is the cleanest fix?", "`d = {}` แล้ว `d['a'] += 1` เกิด KeyError วิธีแก้ที่สะอาดที่สุดคือ?"),
      options: ["`d = defaultdict(int)`", "`d = []`", L("`try/except` around every line", "ครอบทุกบรรทัดด้วย `try/except`"), "`d = set()`"], answer: 0,
      explain: L("`defaultdict(int)` creates a missing key with the value 0. `d[k] = d.get(k, 0) + 1` also works with a plain dict.", "`defaultdict(int)` สร้าง key ที่ยังไม่มีให้อัตโนมัติด้วยค่า 0 หรือจะใช้ `d[k] = d.get(k, 0) + 1` กับ dict ธรรมดาก็ได้") },
    { type: "mcq", q: L("Why can't a list be a dict key?", "ทำไม list ใช้เป็น key ของ dict ไม่ได้?"),
      options: [L("Lists are too slow to compare", "list เปรียบเทียบช้าเกินไป"), L("Dict keys must be strings", "key ของ dict ต้องเป็น string"), L("Lists are ordered", "list มีลำดับ"), L("Lists are mutable, so their hash could change after being stored", "list เป็น mutable ค่า hash จึงอาจเปลี่ยนหลังถูกเก็บไปแล้ว")], answer: 3,
      explain: L("A hash table finds a key by its hash. A key that can change would end up in the wrong slot, so keys must be hashable. Use a tuple instead.", "hash table หา key ด้วยค่า hash ถ้า key เปลี่ยนได้มันจะไปอยู่ผิดช่อง key จึงต้อง hashable ให้ใช้ tuple แทน") },
    { type: "fill", q: L("Sort the keys of `scores` by their values.", "เรียง key ของ `scores` ตาม value"), code: `ranked = sorted(scores, key=scores.____)`, answer: ["get"],
      explain: L("`scores.get(k)` returns the value for `k`, so each key is sorted by its value.", "`scores.get(k)` คืน value ของ `k` แต่ละ key จึงถูกเรียงตาม value ของมัน") },
    // loops & comprehensions
    { type: "mcq", q: L("What does this print?", "โค้ดนี้พิมพ์อะไร?"), code: `print([x for row in [[1, 2], [3]] for x in row])`,
      options: ["`[1, 2, 3]`", "`[[1, 2], [3]]`", "`[3, 1, 2]`", "Error"], answer: 0,
      explain: L("Multiple `for` parts run like nested loops, top to bottom: for each row, for each x in it. This flattens the list.", "`for` หลายตัวทำงานเหมือนลูปซ้อนจากบนลงล่าง: สำหรับแต่ละแถว สำหรับแต่ละ x ในแถวนั้น ผลคือ list ที่แบนลง") },
    { type: "fill", q: L("Keep only the even numbers.", "เก็บเฉพาะเลขคู่"), code: `evens = [n for n in nums ____ n % 2 == 0]`, answer: ["if"],
      explain: L("An `if` at the end of a comprehension filters items out.", "`if` ที่ท้าย comprehension ใช้กรองตัวที่ไม่ต้องการออก") },
    { type: "mcq", q: L("What does this print?", "โค้ดนี้พิมพ์อะไร?"), code: `print(list(zip([1, 2, 3], "ab")))`,
      options: ["`[(1, 'a'), (2, 'b'), (3, None)]`", "Error", "`[1, 'a', 2, 'b']`", "`[(1, 'a'), (2, 'b')]`"], answer: 3,
      explain: L("`zip` stops at the shorter input without an error. Use `strict=True` if unequal lengths should fail.", "`zip` หยุดที่ตัวที่สั้นกว่าโดยไม่ error ถ้าความยาวไม่เท่ากันควรเป็น error ให้ใช้ `strict=True`") },
    { type: "mcq", q: L("What does this print?", "โค้ดนี้พิมพ์อะไร?"), code: `for n in [1, 3]:
    if n % 2 == 0:
        break
else:
    print("none")`,
      options: [L("Nothing", "ไม่พิมพ์อะไร"), "`none`", "`1 3`", "Error"], answer: 1,
      explain: L("A loop's `else` runs when the loop finishes without `break`. No even number was found, so it runs.", "`else` ของลูปทำงานเมื่อลูปจบโดยไม่เจอ `break` ในที่นี้ไม่มีเลขคู่ จึงทำงาน") },
    // functions
    { type: "mcq", q: L("What does the second call return?", "การเรียกครั้งที่สองคืนค่าอะไร?"),
      code: `def add(x, acc=[]):
    acc.append(x)
    return acc

add(1)
add(2)`,
      options: ["`[2]`", "`[1]`", "`[1, 2]`", "Error"], answer: 2,
      explain: L("The default list is created once, when `def` runs, and shared by every call. Use `acc=None` and create the list inside.", "list ที่เป็นค่า default ถูกสร้างครั้งเดียวตอน `def` ทำงาน และใช้ร่วมกันทุกครั้งที่เรียก ให้ใช้ `acc=None` แล้วสร้าง list ข้างใน") },
    { type: "mcq", q: L("Inside `def f(*args):`, what type is `args`?", "ใน `def f(*args):` ตัว `args` เป็นชนิดอะไร?"),
      options: ["`list`", "`dict`", "`set`", "`tuple`"], answer: 3,
      explain: L("`*args` collects extra positional arguments into a tuple; `**kwargs` collects keyword arguments into a dict.", "`*args` รวบ positional argument ที่เกินมาเป็น tuple ส่วน `**kwargs` รวบ keyword argument เป็น dict") },
    { type: "mcq", q: L("What does this print?", "โค้ดนี้พิมพ์อะไร?"), code: `funcs = [lambda: i for i in range(3)]
print([f() for f in funcs])`,
      options: ["`[0, 1, 2]`", "`[0, 0, 0]`", "`[2, 2, 2]`", "Error"], answer: 2,
      explain: L("Closures look up `i` when called, not when created, and by then `i` is 2. Fix with `lambda i=i: i`.", "closure ค้นหา `i` ตอนถูกเรียก ไม่ใช่ตอนสร้าง ซึ่งตอนนั้น `i` เป็น 2 แล้ว แก้ด้วย `lambda i=i: i`") },
    { type: "mcq", q: L("What happens when `bump()` is called?", "เกิดอะไรขึ้นเมื่อเรียก `bump()`?"), code: `count = 0
def bump():
    count += 1`,
      options: ["`UnboundLocalError`", L("`count` becomes 1", "`count` กลายเป็น 1"), "`NameError`", L("Nothing happens", "ไม่มีอะไรเกิดขึ้น")], answer: 0,
      explain: L("Assigning to `count` makes it local for the whole function, so reading it first fails. Add `global count` (or `nonlocal` in a nested function).", "การ assign `count` ทำให้มันเป็น local ทั้ง function การอ่านค่าก่อนจึงล้มเหลว ต้องเพิ่ม `global count` (หรือ `nonlocal` ใน function ที่ซ้อน)") },
    { type: "fill", q: L("Let the nested helper reassign `total` from the outer function.", "ให้ helper ที่ซ้อนอยู่ assign `total` ของ function ด้านนอกได้"), code: `def outer():
    total = 0
    def dfs():
        ____ total
        total += 1`, answer: ["nonlocal"],
      explain: L("`nonlocal` binds the name to the enclosing function's variable. Mutating (like `.append`) would not need it.", "`nonlocal` ผูกชื่อกับตัวแปรของ function ที่ครอบอยู่ ถ้าแค่แก้ object (เช่น `.append`) ไม่ต้องใช้") },
    // iterators & generators
    { type: "mcq", q: L("What does the last line print?", "บรรทัดสุดท้ายพิมพ์อะไร?"), code: `sq = map(lambda x: x * x, [1, 2])
list(sq)
print(list(sq))`,
      options: ["`[]`", "`[1, 4]`", "`[1, 4, 1, 4]`", "Error"], answer: 0,
      explain: L("`map` returns an iterator, which can be consumed only once. The first `list(sq)` used it up.", "`map` คืน iterator ซึ่งใช้ได้แค่ครั้งเดียว `list(sq)` ครั้งแรกใช้มันหมดไปแล้ว") },
    { type: "mcq", q: L("What does `gen = g()` print?", "`gen = g()` พิมพ์อะไร?"), code: `def g():
    print("start")
    yield 1

gen = g()`,
      options: ["`start`", "`1`", L("Nothing", "ไม่พิมพ์อะไร"), "`start` then `1`"], answer: 2,
      explain: L("Calling a generator function only creates the generator. The body runs on the first `next(gen)`.", "การเรียก generator function แค่สร้าง generator เนื้อหาจะเริ่มทำงานเมื่อเรียก `next(gen)` ครั้งแรก") },
    { type: "fill", q: L("Make this function a generator that produces each square lazily.", "ทำให้ function นี้เป็น generator ที่ผลิตเลขยกกำลังสองทีละตัว"), code: `def squares(n):
    for i in range(n):
        ____ i * i`, answer: ["yield"],
      explain: L("`yield` hands out one value and pauses the function until the next value is requested.", "`yield` ส่งค่าออกไปหนึ่งค่าแล้วพัก function ไว้จนกว่าจะมีการขอค่าถัดไป") },
    // classes
    { type: "mcq", q: L("What does this print?", "โค้ดนี้พิมพ์อะไร?"), code: `class Bag:
    items = []
    def add(self, x):
        self.items.append(x)

a, b = Bag(), Bag()
a.add(1)
print(b.items)`,
      options: ["`[]`", "Error", "`None`", "`[1]`"], answer: 3,
      explain: L("`items` is a class attribute: one list shared by all instances. Create it in `__init__` with `self.items = []`.", "`items` เป็น class attribute คือ list ตัวเดียวที่ทุก instance แชร์กัน ให้สร้างใน `__init__` ด้วย `self.items = []`") },
    { type: "mcq", q: L("Which method makes `sorted()` and `heapq` work on your objects?", "method ใดทำให้ `sorted()` และ `heapq` ใช้กับ object ของเราได้?"),
      options: ["`__len__`", "`__lt__`", "`__repr__`", "`__init__`"], answer: 1,
      explain: L("Both compare items with `<`, which calls `__lt__`. `@dataclass(order=True)` can generate it.", "ทั้งสองเปรียบเทียบด้วย `<` ซึ่งเรียก `__lt__` และ `@dataclass(order=True)` สร้างให้ได้") },
    { type: "fill", q: L("Give each `Team` its own empty list.", "ให้ `Team` แต่ละตัวมี list ว่างเป็นของตัวเอง"), code: `@dataclass
class Team:
    members: list[str] = field(____=list)`, answer: ["default_factory"],
      explain: L("`default_factory` is called for every new instance, avoiding the shared mutable default.", "`default_factory` ถูกเรียกทุกครั้งที่สร้าง instance ใหม่ จึงเลี่ยงค่า default ที่ mutable และถูกแชร์") },
    // exceptions
    { type: "mcq", q: L("What does this print?", "โค้ดนี้พิมพ์อะไร?"), code: `try:
    int("x")
except ValueError:
    print("A")
else:
    print("B")
finally:
    print("C")`,
      options: ["`A`", "`A` then `C`", "`B` then `C`", "`A`, `B`, `C`"], answer: 1,
      explain: L("The `except` runs because `int(\"x\")` fails; `else` runs only on success; `finally` always runs.", "`except` ทำงานเพราะ `int(\"x\")` ล้มเหลว `else` ทำงานเฉพาะเมื่อสำเร็จ และ `finally` ทำงานเสมอ") },
    { type: "mcq", q: L("Why is `with open(path) as f:` better than `f = open(path)`?", "ทำไม `with open(path) as f:` ดีกว่า `f = open(path)`?"),
      options: [L("It reads faster", "อ่านเร็วกว่า"), L("It allows writing", "ทำให้เขียนไฟล์ได้"), L("It closes the file even if an exception happens", "ปิดไฟล์ให้แม้จะเกิด exception"), L("It detects the encoding", "ตรวจหา encoding ให้")], answer: 2,
      explain: L("`with` calls the file's `__exit__` when the block ends, however it ends, so the file is always closed.", "`with` เรียก `__exit__` ของไฟล์เมื่อ block จบ ไม่ว่าจะจบแบบไหน ไฟล์จึงถูกปิดเสมอ") },
    // collections & heapq
    { type: "fill", q: L("Count the characters in a word in one line.", "นับตัวอักษรในคำด้วยบรรทัดเดียว"), code: `from collections import ____
counts = ____("banana")`, answer: ["Counter"],
      explain: L("`Counter` is a dict subclass that counts hashable items.", "`Counter` คือ dict ชนิดพิเศษที่ใช้นับของที่ hash ได้") },
    { type: "mcq", q: L("How do you get a max-heap with `heapq`?", "จะใช้ `heapq` ทำ max-heap ได้อย่างไร?"),
      options: [L("Call `heapq.maxheap()`", "เรียก `heapq.maxheap()`"), L("Pass `reverse=True`", "ใส่ `reverse=True`"), L("Sort the list after every push", "sort list ทุกครั้งที่ push"), L("Push negated values and negate again when you pop", "push ค่าติดลบ แล้วกลับเครื่องหมายตอน pop")], answer: 3,
      explain: L("`heapq` only provides a min-heap. Negating the values flips the order.", "`heapq` มีแค่ min-heap การกลับเครื่องหมายทำให้ลำดับกลับกัน") },
    { type: "mcq", q: L("Which data structure gives O(1) `popleft` for BFS?", "โครงสร้างข้อมูลใดให้ `popleft` เป็น O(1) สำหรับ BFS?"),
      options: ["`collections.deque`", "`list`", "`set`", "`tuple`"], answer: 0,
      explain: L("`list.pop(0)` is O(n) because every item shifts. A deque is O(1) at both ends.", "`list.pop(0)` เป็น O(n) เพราะทุกตัวต้องขยับ แต่ deque เป็น O(1) ทั้งสองฝั่ง") },
    // bisect, itertools, functools
    { type: "mcq", q: L("What does `bisect_left([1, 3, 3, 7], 3)` return?", "`bisect_left([1, 3, 3, 7], 3)` คืนค่าอะไร?"),
      options: ["`0`", "`2`", "`1`", "`3`"], answer: 2,
      explain: L("`bisect_left` returns the index of the first 3. `bisect_right` would return 3, just after the last 3.", "`bisect_left` คืน index ของ 3 ตัวแรก ส่วน `bisect_right` จะคืน 3 คือตำแหน่งถัดจาก 3 ตัวสุดท้าย") },
    { type: "mcq", q: L("A recursive `fib(n)` is far too slow. What is the quickest fix?", "`fib(n)` แบบ recursive ช้าเกินไป วิธีแก้ที่เร็วที่สุดคือ?"),
      options: [L("Add `@functools.cache` above it", "ใส่ `@functools.cache` เหนือ function"), L("Use `sys.setrecursionlimit`", "ใช้ `sys.setrecursionlimit`"), L("Make it a generator", "เปลี่ยนเป็น generator"), L("Use `async def`", "ใช้ `async def`")], answer: 0,
      explain: L("`@cache` stores each result by its arguments, so every `fib(k)` is computed once: exponential becomes linear.", "`@cache` เก็บผลลัพธ์ตาม argument `fib(k)` แต่ละตัวจึงถูกคำนวณครั้งเดียว จาก exponential กลายเป็น linear") },
    // sorting
    { type: "mcq", q: L("What does this print?", "โค้ดนี้พิมพ์อะไร?"), code: `print(sorted(["bb", "a", "cc", "d"], key=len))`,
      options: ["`['a', 'd', 'bb', 'cc']`", "`['d', 'a', 'cc', 'bb']`", "`['a', 'bb', 'cc', 'd']`", "`['a', 'd', 'cc', 'bb']`"], answer: 0,
      explain: L("Python's sort is stable: items with equal keys keep their original order (a before d, bb before cc).", "การ sort ของ Python เป็น stable: ตัวที่ key เท่ากันคงลำดับเดิม (a ก่อน d, bb ก่อน cc)") },
    { type: "fill", q: L("Sort words by their length.", "เรียงคำตามความยาว"), code: `words.sort(key=____)`, answer: ["len"],
      explain: L("`key` takes a function (without brackets) that is called on each item.", "`key` รับ function (ไม่ใส่วงเล็บ) ที่จะถูกเรียกกับทุกตัว") },
    { type: "mcq", q: L("A recursive DFS on a 10,000-node linked list crashes. Why?", "DFS แบบ recursive บน linked list 10,000 node พัง เพราะอะไร?"),
      options: [L("Python ints overflow", "int ของ Python overflow"), L("Lists can't hold 10,000 items", "list เก็บ 10,000 ตัวไม่ได้"), L("`None` has no `.next`", "`None` ไม่มี `.next`"), L("It exceeds the default recursion limit of about 1000", "เกินขีดจำกัด recursion เริ่มต้นประมาณ 1000 ชั้น")], answer: 3,
      explain: L("Python raises `RecursionError` past ~1000 frames. Raise the limit with `sys.setrecursionlimit` or use an explicit stack.", "Python เกิด `RecursionError` เมื่อเกินประมาณ 1000 ชั้น ให้เพิ่มขีดจำกัดด้วย `sys.setrecursionlimit` หรือใช้ stack เอง") },
    // modules, typing, files, async
    { type: "fill", q: L("Run `main()` only when this file is executed directly, not when imported.", "ให้ `main()` ทำงานเฉพาะเมื่อรันไฟล์นี้โดยตรง ไม่ใช่ตอนถูก import"), code: `if __name__ == "____":
    main()`, answer: ["__main__"],
      explain: L("Python sets `__name__` to `\"__main__\"` for the file you run, and to the module name when it is imported.", "Python ตั้ง `__name__` เป็น `\"__main__\"` สำหรับไฟล์ที่เรารัน และเป็นชื่อ module เมื่อถูก import") },
    { type: "mcq", q: L("What does this print?", "โค้ดนี้พิมพ์อะไร?"), code: `def add(a: int, b: int) -> int:
    return a + b

print(add("ab", "cd"))`,
      options: ["`TypeError`", "`abcd`", "`None`", "`SyntaxError`"], answer: 1,
      explain: L("Type hints are not checked at runtime. Only a tool like mypy would report the mistake.", "type hint ไม่ถูกตรวจตอนรัน มีแค่เครื่องมืออย่าง mypy ที่จะรายงานข้อผิดพลาดนี้") },
    { type: "fill", q: L("Open a file containing Thai text safely on every OS.", "เปิดไฟล์ที่มีภาษาไทยให้ปลอดภัยบนทุกระบบปฏิบัติการ"), code: `with open("notes.txt", encoding="____") as f:`, answer: ["utf-8", "utf8", "UTF-8"],
      explain: L("Without an explicit encoding, Python uses the OS default, which isn't always UTF-8.", "ถ้าไม่ระบุ encoding Python จะใช้ค่าเริ่มต้นของระบบปฏิบัติการ ซึ่งไม่ใช่ UTF-8 เสมอไป") },
    { type: "mcq", q: L("What does `json.dumps({\"ok\": True, \"x\": None})` return?", "`json.dumps({\"ok\": True, \"x\": None})` คืนค่าอะไร?"),
      options: ["`{'ok': True, 'x': None}`", "`{\"ok\": True, \"x\": None}`", "`{\"ok\": true, \"x\": null}`", "`{\"ok\": \"True\", \"x\": \"None\"}`"], answer: 2,
      explain: L("JSON writes booleans as `true`/`false` and `None` as `null`, with double-quoted keys.", "JSON เขียน boolean เป็น `true`/`false` และ `None` เป็น `null` โดย key อยู่ในเครื่องหมายคำพูดคู่") },
    { type: "mcq", q: L("Two coroutines each `await asyncio.sleep(1)`. How long does `await asyncio.gather(a(), b())` take?", "coroutine สองตัวต่าง `await asyncio.sleep(1)` การ `await asyncio.gather(a(), b())` ใช้เวลาเท่าไร?"),
      options: [L("About 1 second", "ประมาณ 1 วินาที"), L("About 2 seconds", "ประมาณ 2 วินาที"), L("0 seconds", "0 วินาที"), L("It never finishes", "ไม่มีวันเสร็จ")], answer: 0,
      explain: L("`gather` runs them concurrently, so their waits overlap. Awaiting them one after another would take about 2 seconds.", "`gather` รันพร้อมกัน ช่วงรอจึงซ้อนกัน ถ้า await ทีละตัวจะใช้เวลาประมาณ 2 วินาที") },
  ],
  cheat: [
    { title: L("Basics", "พื้นฐาน"), rows: [
      ["a, b = b, a", L("Swap", "สลับค่า")],
      ["x // y,  x % y,  x ** y", L("Floor division, modulo, power", "หารปัดลง, หารเอาเศษ, ยกกำลัง")],
      ["divmod(x, y)", L("Quotient and remainder together", "ได้ผลหารและเศษพร้อมกัน")],
      ["float('inf'), math.inf", L("Infinity, for min/max seeds", "ค่าอนันต์ ใช้เป็นค่าเริ่มต้นตอนหา min/max")],
      ["x if cond else y", L("Ternary expression", "ternary")],
      ["0 <= r < rows", L("Chained comparison", "การเปรียบเทียบแบบต่อกัน")],
      ["name or 'guest'", L("Default when falsy", "ใช้ค่า default เมื่อเป็น falsy")],
      ["int('42'), str(42), float('2.5')", L("Explicit conversions", "แปลงชนิดข้อมูลเอง")],
      ["math.isclose(a, b)", L("Compare floats", "เปรียบเทียบ float")],
    ]},
    { title: L("References & copies", "Reference และการ copy"), rows: [
      ["b = a", L("Same object, no copy", "object ตัวเดียวกัน ไม่ได้ copy")],
      ["a == b,  a is b", L("Equal values / same object", "ค่าเท่ากัน / object ตัวเดียวกัน")],
      ["x is None", L("The only common use of `is`", "การใช้ `is` ที่ถูกต้องเพียงแบบเดียวที่ใช้บ่อย")],
      ["a.copy(), a[:], list(a)", L("Shallow copy", "shallow copy")],
      ["copy.deepcopy(a)", L("Copy every nested level", "copy ทุกชั้นที่ซ้อนกัน")],
      ["result.append(path[:])", L("Store a snapshot in backtracking", "เก็บสำเนาตอน backtracking")],
    ]},
    { title: L("Strings", "String"), rows: [
      ["s.split(), ' '.join(xs)", L("Split on whitespace / join strings", "แยกตามช่องว่าง / ต่อ string")],
      ["s.strip(), s.lower(), s.upper()", L("Clean and change case (returns new)", "ตัดช่องว่าง, เปลี่ยนตัวพิมพ์ (คืนตัวใหม่)")],
      ["s.isalnum(), s.isdigit(), s.isalpha()", L("Character tests", "เช็กชนิดตัวอักษร")],
      ["ord('a'), chr(97)", L("Char ↔ code point", "แปลงตัวอักษร ↔ รหัส")],
      ["ord(c) - ord('a')", L("Letter → 0..25", "ตัวอักษร → 0..25")],
      ["s.startswith('ab'), s.find('x')", L("Search; find returns -1 when missing", "ค้นหา (find คืน -1 ถ้าไม่เจอ)")],
      ["f'{x:.2f} {n:>5} {n:05} {x=}'", L("Format: decimals, right-align, zero-pad, debug", "จัดรูปแบบ: ทศนิยม, ชิดขวา, เติมศูนย์, debug")],
      ["''.join(parts)", L("Build strings, not += in a loop", "สร้าง string แทนการ += ในลูป")],
    ]},
    { title: L("Lists", "List"), rows: [
      ["xs[a:b:step], xs[::-1]", L("Slice (copy), reversed copy", "slice (สำเนา), กลับลำดับ")],
      ["first, *rest = xs", L("Star unpacking", "unpack ด้วยดอกจัน")],
      ["xs.append(x), xs.extend(ys)", L("Add one item / add each item", "เพิ่มหนึ่งชิ้น / เพิ่มทีละตัว")],
      ["xs.sort(key=f, reverse=True)", L("In-place sort, returns None", "sort ในที่เดิม คืน None")],
      ["sorted(xs, key=lambda t: (t[1], -t[0]))", L("New sorted list, multi-key", "ได้ list ใหม่, เรียงหลาย key")],
      ["[[0] * c for _ in range(r)]", L("2D grid, the safe way", "grid 2 มิติแบบถูกต้อง")],
      ["enumerate(xs, start=1), zip(a, b)", L("Index + value, parallel walk", "index + ค่า, วนคู่กัน")],
      ["any(...), all(...), sum(...), max(xs, key=f)", L("Aggregates", "ฟังก์ชันสรุปผล")],
    ]},
    { title: L("Dicts, sets & tuples", "Dict, set และ tuple"), rows: [
      ["d.get(k, default)", L("Safe lookup", "ดึงค่าแบบไม่ error")],
      ["d[k] = d.get(k, 0) + 1", L("Count with a plain dict", "นับด้วย dict ธรรมดา")],
      ["d.setdefault(k, []).append(v)", L("Group without defaultdict", "จัดกลุ่มโดยไม่ใช้ defaultdict")],
      ["for k, v in d.items():", L("Iterate pairs", "วนทั้ง key และ value")],
      ["for k in list(d): del d[k]", L("Delete while looping (loop a copy)", "ลบขณะวนลูป (วนบนสำเนา)")],
      ["a | b  # dicts", L("Merge, right side wins", "รวม dict ฝั่งขวาชนะ")],
      ["a & b, a | b, a - b, a ^ b", L("Set algebra", "การดำเนินการของ set")],
      ["set(), (5,), frozenset(s)", L("Empty set, one-item tuple, hashable set", "set ว่าง, tuple ตัวเดียว, set ที่ hash ได้")],
      ["list(dict.fromkeys(xs))", L("Remove duplicates, keep order", "ตัดค่าซ้ำโดยคงลำดับ")],
    ]},
    { title: L("Loops & comprehensions", "ลูปและ comprehension"), rows: [
      ["range(start, stop, step)", L("Numbers, stop excluded", "ตัวเลข ไม่รวม stop")],
      ["[f(x) for x in xs if cond]", L("Map + filter", "แปลง + กรอง")],
      ["[a if c else b for x in xs]", L("Choose a value per item", "เลือกค่าต่อตัว")],
      ["[x for row in grid for x in row]", L("Flatten", "ทำให้แบน")],
      ["{k: v for k, v in pairs}, {x for x in xs}", L("Dict / set comprehension", "dict / set comprehension")],
      ["sum(x * x for x in xs)", L("Generator expression, no list built", "generator expression ไม่สร้าง list")],
      ["for ... else:", L("`else` runs if no `break`", "`else` ทำงานถ้าไม่มี `break`")],
      ["next((x for x in xs if p(x)), None)", L("First match or None", "ตัวแรกที่ตรง หรือ None")],
    ]},
    { title: L("collections · heapq · bisect", "collections · heapq · bisect"), rows: [
      ["Counter(xs).most_common(k)", L("Top-k frequent", "k ตัวที่เจอบ่อยสุด")],
      ["Counter(a) == Counter(b)", L("Anagram check", "เช็ก anagram")],
      ["defaultdict(list) / defaultdict(int)", L("Auto-create missing keys", "สร้าง key อัตโนมัติ")],
      ["deque(); q.append(x); q.popleft()", L("Queue for BFS", "queue สำหรับ BFS")],
      ["deque(maxlen=k)", L("Keep only the last k items", "เก็บแค่ k ตัวล่าสุด")],
      ["heapq.heappush(h, (prio, i, item))", L("Min-heap ordered by tuple, i breaks ties", "min-heap เรียงตาม tuple โดย i ตัดสินเมื่อเท่ากัน")],
      ["heapq.heappush(h, -x); -heapq.heappop(h)", L("Max-heap trick", "เทคนิค max-heap")],
      ["heapq.heapify(xs), heapq.nlargest(k, xs)", L("Heap in O(n), top k", "ทำ heap ใน O(n), k อันดับแรก")],
      ["bisect_left(xs, x), insort(xs, x)", L("Binary search / sorted insert", "binary search / แทรกแบบคงลำดับ")],
    ]},
    { title: L("itertools · functools · math", "itertools · functools · math"), rows: [
      ["permutations(xs, k), combinations(xs, k)", L("Orderings / selections", "การเรียงลำดับ / การเลือก")],
      ["product(a, b)", L("Every pairing, like nested loops", "จับคู่ทุกแบบเหมือนลูปซ้อน")],
      ["accumulate(xs, initial=0)", L("Prefix sums", "prefix sum")],
      ["groupby(sorted(xs))", L("Groups consecutive equal items", "จัดกลุ่มตัวที่เท่ากันและอยู่ติดกัน")],
      ["@cache  # from functools", L("Memoise, for DP", "จำผลลัพธ์ (ใช้กับ DP)")],
      ["cmp_to_key(compare)", L("Use a two-item comparator", "ใช้ comparator ที่เทียบสองตัว")],
      ["math.gcd, math.isqrt, math.comb, math.prod", L("Number helpers", "ตัวช่วยด้านตัวเลข")],
      ["pow(a, b, m)", L("Fast modular power", "ยกกำลังแบบ mod ที่เร็ว")],
    ]},
    { title: L("Functions & classes", "Function และ class"), rows: [
      ["def f(a, b=1, *args, key=None, **kw):", L("Full signature", "signature เต็มรูปแบบ")],
      ["def f(acc=None):\n    if acc is None: acc = []", L("Avoid mutable defaults", "เลี่ยงค่า default ที่ mutable")],
      ["f(*xs), f(**opts)", L("Unpack at the call", "unpack ตอนเรียก")],
      ["nonlocal count", L("Reassign an outer variable", "assign ค่าใหม่ให้ตัวแปรด้านนอก")],
      ["lambda i=i: i", L("Capture the current loop value", "จับค่าปัจจุบันของลูป")],
      ["@functools.wraps(func)", L("Keep metadata in a decorator", "รักษาข้อมูลของ function ใน decorator")],
      ["@dataclass(order=True, frozen=True)", L("Generated init/repr/eq, comparisons, hashable", "สร้าง init/repr/eq, เปรียบเทียบ, hash ได้")],
      ["field(default_factory=list)", L("Mutable default in a dataclass", "ค่า default ที่ mutable ใน dataclass")],
      ["def __lt__(self, o): ...", L("Make objects comparable, e.g. for a heap", "ทำให้ object เปรียบเทียบได้ (เช่นใส่ heap)")],
      ["def gen(): yield x", L("Generator function", "generator function")],
    ]},
    { title: L("Errors, files & tooling", "Error, ไฟล์ และเครื่องมือ"), rows: [
      ["try: ... except KeyError as e: ... else: ... finally: ...", L("Exceptions", "จัดการ exception")],
      ["raise ValueError('msg') from e", L("Raise, keeping the cause", "raise โดยเก็บสาเหตุเดิม")],
      ["with open(p, 'w', encoding='utf-8') as f:", L("Write a file safely", "เขียนไฟล์อย่างปลอดภัย")],
      ["Path('data') / 'x.txt'", L("pathlib join", "ต่อ path ด้วย pathlib")],
      ["json.dumps(d, ensure_ascii=False, indent=2)", L("JSON with readable Thai", "JSON ที่อ่านภาษาไทยได้")],
      ["sys.setrecursionlimit(10**6)", L("Deep recursion", "recursion ที่ลึก")],
      ["python3 -m venv .venv && source .venv/bin/activate", L("Per-project environment", "environment แยกต่อโปรเจกต์")],
      ["def f(xs: list[int]) -> int | None:", L("Type hints (not checked at runtime)", "type hint (ไม่ถูกตรวจตอนรัน)")],
      ["await asyncio.gather(a(), b())", L("Run coroutines concurrently", "รัน coroutine พร้อมกัน")],
    ]},
  ],
};
