import { L, type Lesson } from "../types";

const basics = L("Python basics", "พื้นฐาน Python");
const data = L("Data structures", "Data structure");
const funcs = L("Functions & iteration", "Function และการวนซ้ำ");
const objects = L("Objects & errors", "Object และ error");
const toolkit = L("Interview toolkit", "ชุดเครื่องมือสำหรับสัมภาษณ์");
const real = L("Real-world Python", "Python ในงานจริง");

export const lessons: Lesson[] = [
  {
    section: basics,
    title: L("Values, types & truthiness", "ค่า ชนิดข้อมูล และ truthiness"),
    blocks: [
      { p: L(
        "Python is the most popular language for coding interviews because it lets you write an idea in very few lines. Before writing algorithms, you need a clear picture of how Python thinks about **values** and **names**. This lesson covers that picture, the number operators that surprise people coming from Java or JavaScript, and the rules for what counts as true or false.",
        "Python เป็นภาษาที่คนใช้สัมภาษณ์ coding มากที่สุด เพราะเขียนไอเดียได้ด้วยโค้ดไม่กี่บรรทัด ก่อนจะเขียน algorithm ต้องเข้าใจก่อนว่า Python มอง **ค่า (value)** และ **ชื่อ (name)** อย่างไร บทนี้อธิบายเรื่องนั้น พร้อม operator ตัวเลขที่คนมาจาก Java หรือ JavaScript มักงง และกฎว่าอะไรนับเป็นจริงหรือเท็จ",
      )},
      { h: L("Running Python and reading its syntax", "การรัน Python และการอ่าน syntax") },
      { p: L(
        "Save code in a file such as `hello.py` and run it with `python3 hello.py`. You can also type `python3` alone to open the **REPL** (Read-Eval-Print Loop). The REPL shows a `>>>` prompt, runs each line as you type it, and prints the result. It is the fastest way to test a small idea.",
        "เก็บโค้ดไว้ในไฟล์ เช่น `hello.py` แล้วรันด้วย `python3 hello.py` หรือพิมพ์ `python3` เฉยๆ เพื่อเปิด **REPL** (Read-Eval-Print Loop) REPL จะแสดง prompt `>>>` รันทีละบรรทัดที่เราพิมพ์ และพิมพ์ผลลัพธ์ออกมาให้ เป็นวิธีที่เร็วที่สุดในการลองไอเดียเล็กๆ",
      )},
      { code: `$ python3 hello.py
Hello, world

$ python3
>>> 2 + 3
5
>>> exit()`, lang: "bash" },
      { p: L(
        "Java and JavaScript use `{ }` to mark a block of code and `;` to end a statement. Python uses neither. A line that opens a block ends with `:`, and the block itself is the lines below it that are **indented** (pushed right, usually by 4 spaces). The indentation is not decoration. It is the syntax, so wrong indentation is an error. Comments start with `#`.",
        "Java และ JavaScript ใช้ `{ }` บอกขอบเขตของ block และใช้ `;` ปิดท้ายคำสั่ง Python ไม่ใช้ทั้งสองอย่าง บรรทัดที่เปิด block จะลงท้ายด้วย `:` และตัว block คือบรรทัดด้านล่างที่ **ย่อหน้า (indent)** เข้าไป ปกติ 4 ช่องว่าง การย่อหน้าไม่ใช่แค่ความสวยงาม มันคือ syntax ถ้าย่อหน้าผิดก็ error ส่วน comment ขึ้นต้นด้วย `#`",
      )},
      { code: `# Java:  if (x > 0) { System.out.println("positive"); }
# JS:    if (x > 0) { console.log("positive"); }
x = 5
if x > 0:
    print("positive")      # inside the if: indented
print("done")              # back at the left edge: after the if

# Output:
# positive
# done` },
      { h: L("Names point to values", "ชื่อตัวแปรชี้ไปที่ค่า") },
      { p: L(
        "Python is **dynamically typed**. This means a variable has no fixed type. A variable is just a name that points to a value, and the type belongs to the value, not to the name. In Java you write `int count = 3;` and `count` can only ever hold ints. In Python you write `count = 3`. There is no `let` or `var` keyword like JavaScript either: the first assignment creates the name.",
        "Python เป็นภาษา **dynamic typing** หมายความว่าตัวแปรไม่มีชนิดตายตัว ตัวแปรเป็นแค่ชื่อที่ชี้ไปยังค่า และชนิดข้อมูลเป็นของค่า ไม่ใช่ของชื่อ ใน Java เราเขียน `int count = 3;` และ `count` เก็บได้แค่ int ตลอดไป แต่ใน Python เขียนแค่ `count = 3` และไม่มีคำว่า `let` หรือ `var` แบบ JavaScript ด้วย การ assign ครั้งแรกคือการสร้างชื่อนั้นขึ้นมา",
      )},
      { code: `count = 3            # int
price = 9.5          # float
name = "Ada"         # str
ok = True            # bool (capital T)
nothing = None       # the "no value" value

print(type(count))   # <class 'int'>
print(type(price))   # <class 'float'>
print(type(name))    # <class 'str'>
print(type(ok))      # <class 'bool'>
print(type(nothing)) # <class 'NoneType'>

count = "three"      # allowed: the name now points to a str
print(type(count))   # <class 'str'>` },
      { p: L(
        "The built-in `type()` function tells you the type of the value a name points to. Notice that the last two lines change what `count` points to. Python allows it, but doing it on purpose makes code hard to follow, so give each name one job.",
        "function `type()` ที่มีมาให้ในตัว บอกชนิดของค่าที่ชื่อนั้นชี้อยู่ สังเกตว่าสองบรรทัดสุดท้ายเปลี่ยนสิ่งที่ `count` ชี้ไป Python ยอมให้ทำ แต่ถ้าตั้งใจทำแบบนี้โค้ดจะอ่านยาก ให้แต่ละชื่อมีหน้าที่เดียว",
      )},
      { p: L(
        "`None` is Python's single 'no value' value. It plays the role of `null` in Java and of both `null` and `undefined` in JavaScript. A function that has no `return` statement gives back `None`.",
        "`None` คือค่า 'ไม่มีค่า' ตัวเดียวของ Python ทำหน้าที่เหมือน `null` ใน Java และเหมือนทั้ง `null` และ `undefined` ใน JavaScript function ที่ไม่มีคำสั่ง `return` จะคืนค่า `None`",
      )},
      { h: L("Type hints", "Type hint") },
      { p: L(
        "You can write `price: float = 9.5`. The `: float` part is a **type hint**: a note that says which type you intend. Editors and tools like mypy read it and warn you about mistakes. Python itself does **not** check it when the code runs. A later lesson covers hints in depth.",
        "เราเขียน `price: float = 9.5` ได้ ส่วน `: float` คือ **type hint** เป็นหมายเหตุบอกว่าเราตั้งใจให้เป็นชนิดไหน editor และเครื่องมืออย่าง mypy อ่านแล้วเตือนเมื่อเราเขียนผิด แต่ตัว Python เอง **ไม่** ตรวจตอนรัน บทหลังจะอธิบาย hint อย่างละเอียด",
      )},
      { code: `price: float = "not a number"   # runs without any error
print(price)                     # not a number` },
      { h: L("Converting between types", "การแปลงชนิดข้อมูล") },
      { p: L(
        "Python is dynamic but also **strongly typed**: it does not mix types silently. In JavaScript, `\"3\" + 4` gives `\"34\"`. In Python it is a `TypeError`. You convert on purpose with `int()`, `float()`, `str()` and `bool()`. This matters in interviews when you read numbers from input, because input always arrives as text.",
        "Python เป็น dynamic แต่ก็เป็น **strongly typed** ด้วย คือไม่ผสมชนิดข้อมูลให้แบบเงียบๆ ใน JavaScript `\"3\" + 4` ได้ `\"34\"` แต่ใน Python เป็น `TypeError` เราต้องแปลงเองอย่างตั้งใจด้วย `int()`, `float()`, `str()` และ `bool()` เรื่องนี้สำคัญตอนสัมภาษณ์เวลาอ่านตัวเลขจาก input เพราะ input เข้ามาเป็นข้อความเสมอ",
      )},
      { code: `print(int("42") + 1)     # 43
print(str(42) + "!")     # 42!
print(float("2.5") * 2)  # 5.0
print(int(3.9))          # 3

try:
    "3" + 4
except TypeError as e:
    print("TypeError:", e)
try:
    int("4.5")
except ValueError as e:
    print("ValueError:", e)

# Output:
# 43
# 42!
# 5.0
# 3
# TypeError: can only concatenate str (not "int") to str
# ValueError: invalid literal for int() with base 10: '4.5'` },
      { warn: L(
        "`int(3.9)` is `3`, not `4`. `int()` cuts off the decimal part (it moves toward zero). Use `round()` to round, or `math.floor` / `math.ceil` to choose the direction yourself.",
        "`int(3.9)` ได้ `3` ไม่ใช่ `4` เพราะ `int()` ตัดส่วนทศนิยมทิ้ง (ปัดเข้าหาศูนย์) ถ้าจะปัดเศษให้ใช้ `round()` หรือใช้ `math.floor` / `math.ceil` เพื่อเลือกทิศทางเอง",
      )},
      { h: L("Assigning several names at once", "การ assign หลายชื่อพร้อมกัน") },
      { p: L(
        "Python can assign several names in one line. This is called **tuple unpacking**: the right side is built into a tuple first, then each item is given to the name in the same position. That is why `a, b = b, a` swaps two values without a temporary variable. In Java you need three lines and a `temp`.",
        "Python assign หลายชื่อได้ในบรรทัดเดียว เรียกว่า **tuple unpacking** ฝั่งขวาจะถูกสร้างเป็น tuple ก่อน แล้วแต่ละตัวถูกส่งให้ชื่อที่อยู่ตำแหน่งเดียวกัน นี่คือเหตุผลที่ `a, b = b, a` สลับค่าได้โดยไม่ต้องมีตัวแปรชั่วคราว ใน Java ต้องเขียน 3 บรรทัดและมี `temp`",
      )},
      { code: `a, b = 1, 2
a, b = b, a          # right side becomes (2, 1) first, then unpacks
print(a, b)          # 2 1

x = y = 0            # both names point to the same 0
print(x, y)          # 0 0` },
      { h: L("Numbers and division", "ตัวเลขและการหาร") },
      { p: L(
        "Python has two division operators, and mixing them up is one of the most common bugs in binary-search and midpoint code. `/` is **true division** and always returns a float, even for `4 / 2`. `//` is **floor division**: it divides and then rounds down to a whole number. `%` gives the remainder and `**` is power.",
        "Python มี operator หาร 2 แบบ และการใช้สลับกันเป็นบั๊กที่เจอบ่อยที่สุดในโค้ด binary search และการหาจุดกึ่งกลาง `/` คือ **การหารจริง** และคืน float เสมอแม้แต่ `4 / 2` ส่วน `//` คือ **การหารปัดลง (floor division)** หารแล้วปัดลงเป็นจำนวนเต็ม `%` คือเศษจากการหาร และ `**` คือยกกำลัง",
      )},
      { code: `print(7 / 2)      # 3.5
print(4 / 2)      # 2.0
print(7 // 2)     # 3
print(-7 // 2)    # -4
print(7 % 3)      # 1
print(-7 % 3)     # 2
print(2 ** 10)    # 1024
print(divmod(17, 5))  # (3, 2)

lo, hi = 0, 9
mid = (lo + hi) // 2
print(mid)        # 4` },
      { p: L(
        "Follow `-7 // 2` step by step. The exact answer is -3.5. 'Floor' means 'round down', and down on the number line is toward negative infinity, so -3.5 becomes -4. The remainder follows the same rule: `-7 % 3` is `2`, because -7 = 3 × (-3) + 2. In Python the result of `%` always has the sign of the right-hand number. `divmod(a, b)` gives both `a // b` and `a % b` at once.",
        "ลองไล่ `-7 // 2` ทีละขั้น คำตอบจริงคือ -3.5 คำว่า 'floor' แปลว่า 'ปัดลง' และทิศลงบนเส้นจำนวนคือไปทางลบอนันต์ -3.5 จึงกลายเป็น -4 เศษก็ใช้กฎเดียวกัน `-7 % 3` ได้ `2` เพราะ -7 = 3 × (-3) + 2 ใน Python ผลของ `%` มีเครื่องหมายตามตัวเลขฝั่งขวาเสมอ ส่วน `divmod(a, b)` ให้ทั้ง `a // b` และ `a % b` พร้อมกัน",
      )},
      { warn: L(
        "`-7 // 2` is `-4` in Python but `-3` in Java and C++, and `-7 % 3` is `2` in Python but `-1` in Java. Java rounds toward zero; Python rounds toward negative infinity. Keep this in mind when a problem involves negative numbers.",
        "`-7 // 2` ได้ `-4` ใน Python แต่ได้ `-3` ใน Java และ C++ และ `-7 % 3` ได้ `2` ใน Python แต่ได้ `-1` ใน Java เพราะ Java ปัดเข้าหาศูนย์ ส่วน Python ปัดไปทางลบอนันต์ ให้ระวังเมื่อโจทย์มีตัวเลขติดลบ",
      )},
      { p: L(
        "Python integers have **no size limit**. Java's `int` overflows after about 2.1 billion, and JavaScript loses precision after 2^53. Python just keeps growing the number, so you never need `long` or `BigInteger`. For a starting value in a min/max search, use `float(\"inf\")` (infinity), which is larger than every number.",
        "int ใน Python **ไม่มีขนาดจำกัด** int ของ Java จะ overflow หลังประมาณ 2,100 ล้าน และ JavaScript จะเริ่มไม่แม่นหลัง 2^53 แต่ Python ขยายตัวเลขไปเรื่อยๆ จึงไม่ต้องใช้ `long` หรือ `BigInteger` ถ้าต้องการค่าเริ่มต้นสำหรับหาค่าน้อยสุด/มากสุด ให้ใช้ `float(\"inf\")` (อนันต์) ซึ่งมากกว่าทุกตัวเลข",
      )},
      { code: `print(2 ** 100)        # 1267650600228229401496703205376

nums = [4, -2, 7]
best = float("inf")
for x in nums:
    best = min(best, x)
print(best)            # -2` },
      { p: L(
        "Floats have the same rounding problem as in every language: `0.1` cannot be stored exactly in binary, so `0.1 + 0.2` is not exactly `0.3`. Never compare floats with `==`. Use `math.isclose`. Also, `round()` uses **banker's rounding**: a value exactly halfway goes to the nearest even number.",
        "float มีปัญหาเรื่องการปัดเศษเหมือนทุกภาษา `0.1` เก็บเป็นเลขฐานสองแบบเป๊ะๆ ไม่ได้ `0.1 + 0.2` จึงไม่เท่ากับ `0.3` พอดี อย่าเทียบ float ด้วย `==` ให้ใช้ `math.isclose` และ `round()` ใช้ **banker's rounding** คือค่าที่อยู่กึ่งกลางพอดีจะปัดไปหาเลขคู่ที่ใกล้ที่สุด",
      )},
      { code: `import math
print(0.1 + 0.2)                     # 0.30000000000000004
print(0.1 + 0.2 == 0.3)              # False
print(math.isclose(0.1 + 0.2, 0.3))  # True
print(round(2.5), round(3.5))        # 2 4
print(round(3.14159, 2))             # 3.14` },
      { h: L("Comparisons and boolean operators", "การเปรียบเทียบและ operator ทางตรรกะ") },
      { p: L(
        "Python writes the logic operators as words: `and`, `or`, `not` instead of `&&`, `||`, `!`. Comparisons can also be **chained**: `0 <= i < n` means `0 <= i and i < n`, which reads like maths and is handy for bounds checks in grid problems.",
        "Python เขียน operator ทางตรรกะเป็นคำ: `and`, `or`, `not` แทน `&&`, `||`, `!` และการเปรียบเทียบเขียน **ต่อกัน (chain)** ได้ `0 <= i < n` หมายถึง `0 <= i and i < n` อ่านเหมือนคณิตศาสตร์และสะดวกมากตอนเช็กขอบเขตในโจทย์ grid",
      )},
      { code: `r, c, rows, cols = 2, 5, 3, 4
inside = 0 <= r < rows and 0 <= c < cols
print(inside)                 # False
print(not inside)             # True

name = ""
display = name or "guest"     # 'or' returns the first truthy operand
print(display)                # guest` },
      { p: L(
        "The last example shows that `and` and `or` return one of their operands, not always `True` or `False`. `a or b` returns `a` if `a` is truthy, otherwise `b`. That is why `name or \"guest\"` works as 'use a default when empty'. JavaScript's `||` works the same way.",
        "ตัวอย่างสุดท้ายแสดงว่า `and` และ `or` คืนค่าหนึ่งในสองฝั่ง ไม่ได้คืน `True` หรือ `False` เสมอ `a or b` คืน `a` ถ้า `a` เป็น truthy ไม่เช่นนั้นคืน `b` นี่คือเหตุผลที่ `name or \"guest\"` ใช้เป็น 'ถ้าว่างให้ใช้ค่า default' ได้ `||` ของ JavaScript ทำงานแบบเดียวกัน",
      )},
      { h: L("What counts as true", "อะไรนับว่าเป็นจริง") },
      { p: L(
        "In Java, `if` only accepts a real `boolean`. In Python, every value can be used in an `if`, and Python converts it with `bool()` first. The **falsy** values (those that become `False`) are: `False`, `None`, `0`, `0.0`, the empty string `\"\"`, and every empty container (`[]`, `{}`, `set()`, `()`). Everything else is **truthy**.",
        "ใน Java `if` รับได้แค่ `boolean` จริงๆ แต่ใน Python ทุกค่าใช้ใน `if` ได้ โดย Python แปลงด้วย `bool()` ก่อน ค่าที่นับเป็นเท็จ (**falsy**) คือค่าที่แปลงแล้วได้ `False` ได้แก่ `False`, `None`, `0`, `0.0`, string ว่าง `\"\"` และ container ที่ว่างทุกชนิด (`[]`, `{}`, `set()`, `()`) ค่าอื่นนับเป็นจริง (**truthy**) ทั้งหมด",
      )},
      { code: `print(bool(0), bool(""), bool([]), bool(None))   # False False False False
print(bool(-1), bool("0"), bool([0]), bool(" ")) # True True True True

stack = []
if not stack:          # idiomatic: "if the stack is empty"
    print("empty")     # empty` },
      { warn: L(
        "JavaScript programmers expect `[]` to be truthy. In Python an empty list is **falsy**. Also, `\"0\"` and `\" \"` are non-empty strings, so they are truthy.",
        "คนที่มาจาก JavaScript จะคิดว่า `[]` เป็น truthy แต่ใน Python list ว่างเป็น **falsy** และ `\"0\"` กับ `\" \"` เป็น string ที่ไม่ว่าง จึงเป็น truthy",
      )},
      { tip: L(
        "Write `if not items:` instead of `if len(items) == 0:`. Both work, but the first is what Python programmers expect to read. One exception: when `0` is a valid value, write `if x is None:` so that `0` is not treated as missing.",
        "เขียน `if not items:` แทน `if len(items) == 0:` ได้ผลเหมือนกัน แต่แบบแรกคือแบบที่คนเขียน Python คาดว่าจะเห็น ข้อยกเว้นคือเมื่อ `0` เป็นค่าที่ใช้ได้ ให้เขียน `if x is None:` เพื่อไม่ให้ `0` ถูกมองว่าไม่มีค่า",
      )},
      { summary: [
        L("Blocks are marked by `:` and indentation, not braces. Indentation is syntax.", "block ใช้ `:` และการย่อหน้า ไม่ใช้วงเล็บปีกกา การย่อหน้าคือ syntax"),
        L("Types belong to values, not names. Python does not convert types silently; use `int()`, `str()`, `float()`.", "ชนิดข้อมูลเป็นของค่า ไม่ใช่ของชื่อ Python ไม่แปลงชนิดให้เงียบๆ ต้องใช้ `int()`, `str()`, `float()` เอง"),
        L("`/` always gives a float; use `//` for integer midpoints. `//` and `%` round toward negative infinity.", "`/` ได้ float เสมอ ใช้ `//` หาจุดกึ่งกลางแบบ int และ `//` กับ `%` ปัดไปทางลบอนันต์"),
        L("Integers never overflow. Compare floats with `math.isclose`, not `==`.", "int ไม่มีวัน overflow และเทียบ float ด้วย `math.isclose` ไม่ใช่ `==`"),
        L("Empty containers, `0`, `\"\"` and `None` are falsy, so write `if not items:`.", "container ว่าง, `0`, `\"\"` และ `None` เป็น falsy จึงเขียน `if not items:` ได้"),
      ]},
    ],
  },
  {
    section: basics,
    title: L("Names, references & mutability", "ชื่อ reference และการแก้ไขได้ (mutability)"),
    blocks: [
      { p: L(
        "Many Python bugs, in interviews and in real work, come from one misunderstanding: thinking that `b = a` makes a copy. It does not. This lesson builds the correct mental model step by step: what a reference is, which values can change, how `is` differs from `==`, how to copy properly, and what happens when you pass a list to a function.",
        "บั๊กของ Python จำนวนมาก ทั้งตอนสัมภาษณ์และในงานจริง มาจากความเข้าใจผิดเรื่องเดียว คือคิดว่า `b = a` เป็นการ copy ซึ่งไม่ใช่ บทนี้สร้างภาพในหัวที่ถูกต้องทีละขั้น: reference คืออะไร ค่าไหนแก้ไขได้ `is` ต่างจาก `==` อย่างไร copy ให้ถูกทำอย่างไร และเกิดอะไรขึ้นเมื่อส่ง list เข้า function",
      )},
      { h: L("Every value is an object; names are labels", "ทุกค่าคือ object ส่วนชื่อคือป้าย") },
      { p: L(
        "In Python, every value (a number, a string, a list, even a function) is an **object** that lives somewhere in memory. A name is a label tied to one object. The connection between a name and its object is called a **reference**. `id(x)` returns a number that identifies the object `x` points to; two names with the same `id` point to the same object.",
        "ใน Python ทุกค่า (ตัวเลข string list หรือแม้แต่ function) เป็น **object** ที่อยู่ที่ไหนสักแห่งใน memory ส่วนชื่อคือป้ายที่ผูกกับ object หนึ่งตัว การเชื่อมระหว่างชื่อกับ object เรียกว่า **reference** `id(x)` คืนตัวเลขที่ระบุ object ที่ `x` ชี้อยู่ ถ้าสองชื่อมี `id` เท่ากันแสดงว่าชี้ไปที่ object ตัวเดียวกัน",
      )},
      { code: `a = [1, 2]
b = a                  # no copy: b is a second label on the same list
print(id(a) == id(b))  # True
b.append(3)            # change the list through b
print(a)               # [1, 2, 3]` },
      { p: L(
        "Step by step: line 1 creates a list object and ties the label `a` to it. Line 2 ties a second label `b` to the **same** object. Line 4 changes that one object, so looking at it through `a` shows the change too. Two names for one object is called **aliasing**.",
        "ไล่ทีละขั้น: บรรทัด 1 สร้าง object list แล้วผูกป้าย `a` กับมัน บรรทัด 2 ผูกป้ายที่สอง `b` กับ object **ตัวเดียวกัน** บรรทัด 4 แก้ object ตัวนั้น ดังนั้นเมื่อดูผ่าน `a` ก็เห็นการเปลี่ยนแปลงด้วย การที่ object ตัวเดียวมีสองชื่อเรียกว่า **aliasing**",
      )},
      { p: L(
        "This is the same as objects in Java and JavaScript: `List<Integer> b = a;` in Java and `const b = a;` for an array in JS also share one object. The difference is that in Python **everything** is an object, including ints and strings, so the rule is the same for every value.",
        "เรื่องนี้เหมือนกับ object ใน Java และ JavaScript: `List<Integer> b = a;` ใน Java และ `const b = a;` กับ array ใน JS ก็แชร์ object ตัวเดียวกัน ความต่างคือใน Python **ทุกอย่าง** เป็น object รวมถึง int และ string กฎจึงเหมือนกันกับทุกค่า",
      )},
      { h: L("Mutable and immutable", "Mutable และ immutable") },
      { p: L(
        "If everything is shared, why does changing an int never affect another name? Because some objects can be changed after they are created and some cannot. A **mutable** object can be changed in place: `list`, `dict`, `set` and most objects you create from your own classes. An **immutable** object can never change: `int`, `float`, `bool`, `str`, `tuple`, `frozenset` and `None`.",
        "ถ้าทุกอย่างถูกแชร์ ทำไมการเปลี่ยน int ถึงไม่กระทบชื่ออื่น? เพราะ object บางชนิดแก้ไขได้หลังสร้าง และบางชนิดแก้ไม่ได้ object ที่ **mutable** แก้ไขในที่เดิมได้ ได้แก่ `list`, `dict`, `set` และ object ส่วนใหญ่ที่สร้างจาก class ของเราเอง ส่วน object ที่ **immutable** เปลี่ยนไม่ได้เลย ได้แก่ `int`, `float`, `bool`, `str`, `tuple`, `frozenset` และ `None`",
      )},
      { p: L(
        "With an immutable value, an operation that looks like a change actually builds a **new** object and moves the label to it. The old object is untouched, so other names that point to it see no change.",
        "กับค่าที่ immutable operation ที่ดูเหมือนการแก้ไข จริงๆ คือการสร้าง object **ใหม่** แล้วย้ายป้ายไปที่ object ใหม่ object เดิมไม่ถูกแตะ ชื่ออื่นที่ชี้อยู่จึงไม่เห็นการเปลี่ยนแปลง",
      )},
      { code: `x = 10
y = x                  # y and x point to the same 10
x += 1                 # builds a new int 11 and moves the label x
print(x, y)            # 11 10

s = "hi"
t = s
s += "!"               # strings are immutable: a new string is built
print(s, t)            # hi! hi` },
      { h: L("`is` versus `==`", "`is` กับ `==`") },
      { p: L(
        "`==` asks 'do these two objects have equal **values**?'. `is` asks 'are these the **same object**?' (same `id`). Two separate lists with the same contents are `==` but not `is`. In Java terms, Python's `==` is like `.equals()` and Python's `is` is like Java's `==` on objects.",
        "`==` ถามว่า 'สอง object นี้มี **ค่า** เท่ากันไหม' ส่วน `is` ถามว่า 'เป็น **object ตัวเดียวกัน** ไหม' (`id` เท่ากัน) list สองตัวที่แยกกันแต่ข้างในเหมือนกันจะ `==` แต่ไม่ `is` ถ้าเทียบกับ Java `==` ของ Python เหมือน `.equals()` และ `is` ของ Python เหมือน `==` ของ Java เมื่อใช้กับ object",
      )},
      { code: `a = [1, 2]
b = [1, 2]
c = a
print(a == b)    # True
print(a is b)    # False
print(a is c)    # True

node = None
print(node is None)   # True` },
      { warn: L(
        "Use `is` only for `None` (and `True`/`False` in rare cases). `x is 5` or `name is \"bob\"` sometimes gives `True` because Python reuses some small ints and short strings internally. That is an implementation detail and can change, so the same code may break with other values. Python 3.8+ even prints a `SyntaxWarning` for `is` with a literal.",
        "ใช้ `is` กับ `None` เท่านั้น (และกับ `True`/`False` ในบางกรณีที่หายาก) `x is 5` หรือ `name is \"bob\"` บางครั้งได้ `True` เพราะ Python นำ int เล็กๆ และ string สั้นๆ บางตัวกลับมาใช้ซ้ำภายใน นั่นเป็นรายละเอียดภายในที่เปลี่ยนได้ โค้ดเดียวกันอาจพังเมื่อใช้ค่าอื่น Python 3.8 ขึ้นไปถึงกับพิมพ์ `SyntaxWarning` เมื่อใช้ `is` กับ literal",
      )},
      { h: L("Copying: shallow and deep", "การ copy: shallow และ deep") },
      { p: L(
        "When you really need a separate list, you must ask for a copy. `a.copy()`, `a[:]` and `list(a)` all make a **shallow copy**: a new outer list whose items are the same objects as before. That is enough when the items are immutable (numbers, strings). When the items are themselves lists, the inner lists are still shared. Then you need `copy.deepcopy`, which copies every level.",
        "เมื่อต้องการ list แยกจริงๆ ต้องขอ copy เอง `a.copy()`, `a[:]` และ `list(a)` สร้าง **shallow copy** ทั้งหมด คือ list ตัวนอกใหม่ แต่ของข้างในยังเป็น object ตัวเดิม ซึ่งเพียงพอเมื่อของข้างใน immutable (ตัวเลข string) แต่ถ้าของข้างในเป็น list อีกที list ข้างในยังถูกแชร์อยู่ กรณีนี้ต้องใช้ `copy.deepcopy` ซึ่ง copy ทุกชั้น",
      )},
      { code: `import copy

flat = [1, 2, 3]
flat2 = flat.copy()
flat2.append(4)
print(flat)            # [1, 2, 3]

grid = [[1, 2], [3, 4]]
shallow = grid.copy()
shallow[0].append(99)  # the inner list is shared
print(grid)            # [[1, 2, 99], [3, 4]]

grid = [[1, 2], [3, 4]]
deep = copy.deepcopy(grid)
deep[0].append(99)
print(grid)            # [[1, 2], [3, 4]]` },
      { tip: L(
        "In backtracking problems you often append the current path to the answer: `result.append(path)`. That stores a reference, and later changes to `path` change the stored answer too. Store a copy: `result.append(path[:])` or `result.append(path.copy())`.",
        "ในโจทย์ backtracking เรามัก append path ปัจจุบันเข้าไปในคำตอบ: `result.append(path)` แบบนี้เก็บแค่ reference และการแก้ `path` ทีหลังจะเปลี่ยนคำตอบที่เก็บไว้ด้วย ให้เก็บสำเนา: `result.append(path[:])` หรือ `result.append(path.copy())`",
      )},
      { h: L("Passing values to functions", "การส่งค่าเข้า function") },
      { p: L(
        "When you call `f(x)`, the parameter inside `f` becomes one more label on the same object. Nothing is copied. This model is sometimes called **pass by object reference**. It leads to two rules: (1) if the function **mutates** a mutable object, the caller sees the change; (2) if the function **reassigns** its parameter to a new object, the caller does not see it, because only the local label moved.",
        "เมื่อเรียก `f(x)` parameter ข้างใน `f` จะเป็นป้ายอีกอันบน object ตัวเดียวกัน ไม่มีการ copy รูปแบบนี้บางครั้งเรียกว่า **pass by object reference** ทำให้เกิดกฎสองข้อ: (1) ถ้า function **แก้ไข** object ที่ mutable ผู้เรียกจะเห็นการเปลี่ยนแปลง (2) ถ้า function **assign ใหม่** ให้ parameter ชี้ไป object ใหม่ ผู้เรียกจะไม่เห็น เพราะแค่ป้ายใน function ที่ย้าย",
      )},
      { code: `def add_item(items):
    items.append("new")     # mutates the caller's list

def replace(items):
    items = ["other"]       # only moves the local label

def bump(n):
    n += 1                  # ints are immutable: local label moves

data = ["a"]
add_item(data)
print(data)    # ['a', 'new']
replace(data)
print(data)    # ['a', 'new']

count = 5
bump(count)
print(count)   # 5` },
      { p: L(
        "Java behaves the same way for objects (a method can call `list.add` but cannot make the caller's variable point to a new list). The difference is only that Java's `int` is a primitive copied by value, while Python's `int` is an immutable object. The visible result is the same: a function cannot change the caller's number.",
        "Java ทำงานแบบเดียวกันกับ object (method เรียก `list.add` ได้ แต่ทำให้ตัวแปรของผู้เรียกชี้ไป list ใหม่ไม่ได้) ความต่างมีแค่ว่า `int` ของ Java เป็น primitive ที่ copy ตามค่า ส่วน `int` ของ Python เป็น object ที่ immutable ผลที่เห็นจึงเหมือนกัน คือ function เปลี่ยนตัวเลขของผู้เรียกไม่ได้",
      )},
      { h: L("`+=` on a list mutates; `a = a + b` does not", "`+=` กับ list คือการแก้ไข แต่ `a = a + b` ไม่ใช่") },
      { p: L(
        "For immutable types, `x += 1` and `x = x + 1` are the same. For lists they are different. `a += [3]` extends the existing list in place, so every alias sees it. `a = a + [3]` builds a new list and moves only the label `a`.",
        "กับชนิดที่ immutable `x += 1` และ `x = x + 1` เหมือนกัน แต่กับ list ไม่เหมือน `a += [3]` ขยาย list เดิมในที่เดิม ทุก alias จึงเห็น ส่วน `a = a + [3]` สร้าง list ใหม่และย้ายแค่ป้าย `a`",
      )},
      { code: `a = [1, 2]
alias = a
a += [3]
print(alias)    # [1, 2, 3]

b = [1, 2]
alias2 = b
b = b + [3]
print(alias2)   # [1, 2]
print(b)        # [1, 2, 3]` },
      { h: L("Immutable containers can hold mutable things", "container ที่ immutable เก็บของที่ mutable ได้") },
      { p: L(
        "A tuple cannot change which objects it holds, but if one of those objects is a list, the list itself can still change. 'Immutable' only protects the container's own slots. This is also why a tuple containing a list cannot be used as a dict key.",
        "tuple เปลี่ยนไม่ได้ว่าตัวเองเก็บ object ตัวไหน แต่ถ้าหนึ่งในนั้นเป็น list ตัว list เองยังเปลี่ยนได้ คำว่า 'immutable' ปกป้องแค่ช่องของ container เอง นี่ก็เป็นเหตุผลที่ tuple ที่มี list อยู่ข้างในใช้เป็น key ของ dict ไม่ได้",
      )},
      { code: `t = (1, [2, 3])
t[1].append(4)
print(t)        # (1, [2, 3, 4])
try:
    t[0] = 9
except TypeError as e:
    print(e)    # 'tuple' object does not support item assignment` },
      { summary: [
        L("A name is a label on an object. `b = a` never copies; both names share one object.", "ชื่อคือป้ายบน object `b = a` ไม่เคย copy ทั้งสองชื่อแชร์ object ตัวเดียวกัน"),
        L("list, dict, set are mutable; int, float, str, tuple, None are immutable.", "list, dict, set เป็น mutable ส่วน int, float, str, tuple, None เป็น immutable"),
        L("`==` compares values, `is` compares identity. Use `is` only with `None`.", "`==` เทียบค่า `is` เทียบว่าเป็นตัวเดียวกันไหม ใช้ `is` กับ `None` เท่านั้น"),
        L("`.copy()` and `[:]` are shallow; nested lists need `copy.deepcopy`.", "`.copy()` และ `[:]` เป็น shallow copy ถ้า list ซ้อนกันต้องใช้ `copy.deepcopy`"),
        L("A function can mutate a list you pass in, but reassigning the parameter does not affect the caller.", "function แก้ list ที่ส่งเข้าไปได้ แต่การ assign parameter ใหม่ไม่กระทบผู้เรียก"),
      ]},
    ],
  },
  {
    section: basics,
    title: L("Strings & f-strings", "String และ f-string"),
    blocks: [
      { p: L(
        "Strings appear in almost every interview: parsing input, checking palindromes, counting letters, formatting output. Python strings are simple to use, but they have two properties you must remember: they are **sequences** (so indexing and slicing work) and they are **immutable** (so every method returns a new string).",
        "string มีอยู่ในเกือบทุกการสัมภาษณ์: แยกข้อมูล input, เช็ก palindrome, นับตัวอักษร, จัดรูปแบบ output string ของ Python ใช้ง่าย แต่มีสองคุณสมบัติที่ต้องจำ: มันเป็น **sequence** (จึงใช้ index และ slice ได้) และเป็น **immutable** (ทุก method จึงคืน string ใหม่)",
      )},
      { h: L("Writing strings", "การเขียน string") },
      { p: L(
        "Single quotes and double quotes mean exactly the same thing in Python. Pick one and be consistent; use the other kind when the text contains a quote. Triple quotes (`\"\"\"...\"\"\"`) allow text across several lines. Python has no separate `char` type like Java: a single character is just a string of length 1.",
        "ใน Python เครื่องหมายคำพูดเดี่ยวและคู่มีความหมายเหมือนกันทุกประการ เลือกแบบหนึ่งแล้วใช้ให้สม่ำเสมอ และใช้อีกแบบเมื่อในข้อความมีเครื่องหมายคำพูด ส่วน triple quote (`\"\"\"...\"\"\"`) เขียนข้อความหลายบรรทัดได้ Python ไม่มีชนิด `char` แยกแบบ Java ตัวอักษรเดียวก็คือ string ที่ยาว 1",
      )},
      { code: `a = 'hello'
b = "it's fine"
c = """line one
line two"""
print(len(c))           # 17
print(type("x"))        # <class 'str'>` },
      { h: L("Indexing, slicing and searching", "การใช้ index, slice และการค้นหา") },
      { p: L(
        "A string is a sequence of characters, so `s[0]` is the first character and `s[-1]` is the last. Negative indexes count from the end. Slicing `s[start:stop]` works exactly as on lists (the next data-structure lesson covers it in detail). The `in` operator checks whether one string appears inside another.",
        "string คือ sequence ของตัวอักษร `s[0]` จึงเป็นตัวแรกและ `s[-1]` เป็นตัวสุดท้าย index ติดลบนับจากท้าย การ slice `s[start:stop]` ทำงานเหมือนกับ list ทุกอย่าง (บท data structure ถัดไปจะอธิบายละเอียด) ส่วน operator `in` เช็กว่า string หนึ่งอยู่ในอีก string หรือไม่",
      )},
      { code: `s = "python"
print(s[0], s[-1])        # p n
print(s[1:4])             # yth
print(s[::-1])            # nohtyp
print("th" in s)          # True
print(s.find("th"))       # 2
print(s.find("zz"))       # -1
print(s.count("p"))       # 1` },
      { p: L(
        "`find` returns the index of the first match or `-1` when there is none. There is also `index`, which does the same but raises `ValueError` when the text is missing. Use `find` when 'not found' is a normal case.",
        "`find` คืน index ของตัวแรกที่เจอ หรือ `-1` ถ้าไม่เจอ ยังมี `index` ที่ทำเหมือนกันแต่ raise `ValueError` เมื่อไม่เจอ ใช้ `find` เมื่อ 'ไม่เจอ' เป็นกรณีปกติ",
      )},
      { h: L("Strings are immutable", "string แก้ไขไม่ได้") },
      { p: L(
        "You cannot change one character of a string. `s[0] = \"P\"` raises `TypeError`. To build a modified version, slice and join, or turn the string into a list of characters, change the list, and join it back.",
        "เราแก้ตัวอักษรตัวเดียวใน string ไม่ได้ `s[0] = \"P\"` จะ raise `TypeError` ถ้าจะสร้างแบบที่แก้แล้ว ให้ slice แล้วต่อกัน หรือแปลง string เป็น list ของตัวอักษร แก้ list แล้ว join กลับ",
      )},
      { code: `s = "python"
try:
    s[0] = "P"
except TypeError as e:
    print(e)                  # 'str' object does not support item assignment

print("P" + s[1:])            # Python
chars = list(s)
chars[0] = "J"
print("".join(chars))         # Jython` },
      { h: L("The methods you will use most", "method ที่ใช้บ่อยที่สุด") },
      { p: L(
        "Because strings are immutable, each method below returns a **new** string (or a list) and leaves the original alone. A common mistake is calling `s.strip()` on its own line and expecting `s` to change. You must assign the result: `s = s.strip()`.",
        "เพราะ string เป็น immutable ทุก method ด้านล่างคืน string ใหม่ (หรือ list) และไม่แตะตัวเดิม ความผิดพลาดที่เจอบ่อยคือเรียก `s.strip()` เดี่ยวๆ ในบรรทัดเดียวแล้วคิดว่า `s` จะเปลี่ยน ต้อง assign ผลลัพธ์: `s = s.strip()`",
      )},
      { code: `s = "  Hello World  "
print(repr(s.strip()))          # 'Hello World'
print(s.strip().lower())        # hello world
print(s.strip().upper())        # HELLO WORLD
print("a,b,c".split(","))       # ['a', 'b', 'c']
print("a b   c".split())        # ['a', 'b', 'c']
print("-".join(["a", "b", "c"]))  # a-b-c
print("banana".replace("a", "o")) # bonono
print("hello".startswith("he"), "hello".endswith("lo"))  # True True
print("abc1".isalnum(), "123".isdigit(), "abc".isalpha())  # True True True
print("Hello".swapcase(), "hello world".title())  # hELLO Hello World` },
      { p: L(
        "Two details are worth slowing down for. First, `split()` with **no argument** splits on any run of whitespace and drops empty pieces, while `split(\" \")` splits on every single space and keeps empty strings. Second, `join` is called on the **separator**, not on the list: `\"-\".join(items)`. Java writes `String.join(\"-\", items)` and JavaScript writes `items.join(\"-\")`, so Python's order feels backwards at first.",
        "มีสองรายละเอียดที่ควรช้าลงดู อย่างแรก `split()` ที่ **ไม่ใส่ argument** จะแยกตามช่องว่างกี่ตัวก็ได้และทิ้งชิ้นที่ว่าง ส่วน `split(\" \")` แยกทุกช่องว่างตัวเดียวและเก็บ string ว่างไว้ อย่างที่สอง `join` ถูกเรียกบน **ตัวคั่น** ไม่ใช่บน list: `\"-\".join(items)` Java เขียน `String.join(\"-\", items)` และ JavaScript เขียน `items.join(\"-\")` ลำดับของ Python จึงดูกลับด้านในตอนแรก",
      )},
      { code: `print("a  b".split())       # ['a', 'b']
print("a  b".split(" "))    # ['a', '', 'b']` },
      { warn: L(
        "`\"\".join(...)` only accepts strings. `\",\".join([1, 2, 3])` raises `TypeError`. Convert first: `\",\".join(map(str, nums))` or `\",\".join(str(n) for n in nums)`.",
        "`\"\".join(...)` รับได้แค่ string `\",\".join([1, 2, 3])` จะ raise `TypeError` ต้องแปลงก่อน: `\",\".join(map(str, nums))` หรือ `\",\".join(str(n) for n in nums)`",
      )},
      { h: L("f-strings: putting values into text", "f-string: การใส่ค่าลงในข้อความ") },
      { p: L(
        "An **f-string** is a string with an `f` before the opening quote. Anything inside `{ }` is a Python expression; it is evaluated and its result is inserted into the text. It is the same idea as JavaScript template literals (`` `${x}` ``) and easier to read than Java's `String.format`.",
        "**f-string** คือ string ที่มี `f` อยู่หน้าเครื่องหมายคำพูดเปิด อะไรที่อยู่ใน `{ }` คือ expression ของ Python ซึ่งจะถูกคำนวณแล้วใส่ผลลงในข้อความ แนวคิดเดียวกับ template literal ของ JavaScript (`` `${x}` ``) และอ่านง่ายกว่า `String.format` ของ Java",
      )},
      { code: `name, score = "Mook", 92.456
print(f"{name} scored {score}")         # Mook scored 92.456
print(f"{name} scored {score:.1f}")     # Mook scored 92.5
print(f"{len(name) * 2} letters")       # 8 letters
print(f"{score=}")                      # score=92.456` },
      { p: L(
        "After the expression you can add `:` and a **format spec** that controls how the value looks. The ones below cover nearly everything. `{x=}` (with `=`) prints both the expression and its value, which is very handy for quick debugging.",
        "หลัง expression ใส่ `:` ตามด้วย **format spec** เพื่อกำหนดรูปแบบการแสดงผลได้ ตัวด้านล่างครอบคลุมเกือบทุกกรณี ส่วน `{x=}` (มี `=`) พิมพ์ทั้ง expression และค่า สะดวกมากตอน debug เร็วๆ",
      )},
      { code: `n, pi = 42, 3.14159
print(f"[{pi:.2f}]")      # [3.14]
print(f"[{n:5}]")         # [   42]
print(f"[{n:<5}]")        # [42   ]
print(f"[{n:^6}]")        # [  42  ]
print(f"[{n:05}]")        # [00042]
print(f"[{1234567:,}]")   # [1,234,567]
print(f"[{0.256:.1%}]")   # [25.6%]
print(f"[{n:b}] [{n:x}]") # [101010] [2a]` },
      { tip: L(
        "Inside an f-string, use the other kind of quote for strings in the expression: `f\"{d['key']}\"`. To print a literal brace, double it: `f\"{{x}}\"` prints `{x}`.",
        "ใน f-string ให้ใช้เครื่องหมายคำพูดอีกแบบสำหรับ string ใน expression: `f\"{d['key']}\"` ถ้าจะพิมพ์วงเล็บปีกกาจริงๆ ให้เขียนซ้ำสองตัว: `f\"{{x}}\"` จะพิมพ์ `{x}`",
      )},
      { h: L("Characters as numbers: `ord` and `chr`", "ตัวอักษรเป็นตัวเลข: `ord` และ `chr`") },
      { p: L(
        "Each character has a number called its **code point**. `ord(c)` turns a character into that number and `chr(n)` goes back. Lowercase letters `a` to `z` are consecutive (97 to 122), so `ord(c) - ord(\"a\")` gives a letter's position from 0 to 25. This lets you count letters with a 26-slot list instead of a dict, which is common in anagram problems.",
        "ตัวอักษรแต่ละตัวมีตัวเลขประจำเรียกว่า **code point** `ord(c)` แปลงตัวอักษรเป็นตัวเลขนั้น และ `chr(n)` แปลงกลับ ตัวพิมพ์เล็ก `a` ถึง `z` เรียงติดกัน (97 ถึง 122) `ord(c) - ord(\"a\")` จึงได้ตำแหน่งตัวอักษรตั้งแต่ 0 ถึง 25 ทำให้นับตัวอักษรด้วย list 26 ช่องแทน dict ได้ ซึ่งใช้บ่อยในโจทย์ anagram",
      )},
      { code: `print(ord("a"), ord("b"), chr(99))   # 97 98 c

counts = [0] * 26
for c in "banana":
    counts[ord(c) - ord("a")] += 1
print(counts[:3])                      # [3, 1, 0]
print(chr(ord("a") + 25))              # z` },
      { h: L("Comparing and looping over strings", "การเปรียบเทียบและวนลูป string") },
      { p: L(
        "Strings compare **lexicographically**, like words in a dictionary: character by character, using code points. Because uppercase letters have smaller code points than lowercase ones, `\"Z\" < \"a\"` is `True`. A `for` loop over a string gives one character at a time.",
        "string เปรียบเทียบแบบ **lexicographic** เหมือนเรียงคำในพจนานุกรม คือเทียบทีละตัวอักษรตาม code point เพราะตัวพิมพ์ใหญ่มี code point น้อยกว่าตัวพิมพ์เล็ก `\"Z\" < \"a\"` จึงเป็น `True` ส่วนลูป `for` บน string ให้ตัวอักษรทีละตัว",
      )},
      { code: `print("apple" < "banana")    # True
print("Z" < "a")             # True
print("app" < "apple")       # True

for ch in "hi!":
    print(ch, end=" ")
print()

# Output:
# True
# True
# True
# h i ! ` },
      { h: L("Worked example: valid palindrome", "ตัวอย่างเต็ม: เช็ก palindrome") },
      { p: L(
        "A classic problem: ignoring case and non-letters, does a sentence read the same backwards? Step 1 keeps only letters and digits and lowercases them. Step 2 compares the cleaned string with its reverse. Both steps take O(n) time.",
        "โจทย์คลาสสิก: ถ้าไม่สนตัวพิมพ์เล็กใหญ่และตัวที่ไม่ใช่ตัวอักษร ประโยคนี้อ่านกลับหลังแล้วเหมือนเดิมไหม ขั้นที่ 1 เก็บเฉพาะตัวอักษรและตัวเลขแล้วทำเป็นตัวพิมพ์เล็ก ขั้นที่ 2 เทียบ string ที่ทำความสะอาดแล้วกับตัวที่กลับด้าน ทั้งสองขั้นใช้เวลา O(n)",
      )},
      { code: `def is_palindrome(s: str) -> bool:
    cleaned = "".join(ch.lower() for ch in s if ch.isalnum())
    return cleaned == cleaned[::-1]

print(is_palindrome("A man, a plan, a canal: Panama"))  # True
print(is_palindrome("race a car"))                      # False` },
      { h: L("Building strings efficiently", "การสร้าง string อย่างมีประสิทธิภาพ") },
      { warn: L(
        "Building a string with `+=` inside a loop can be O(n²), because each step may copy the whole string so far. Collect the pieces in a list and call `\"\".join(parts)` once at the end. Java has `StringBuilder` for the same reason.",
        "การต่อ string ด้วย `+=` ในลูปอาจเป็น O(n²) เพราะแต่ละรอบอาจต้อง copy string ทั้งหมดที่มี ให้เก็บชิ้นส่วนไว้ใน list แล้วเรียก `\"\".join(parts)` ครั้งเดียวตอนท้าย Java มี `StringBuilder` ด้วยเหตุผลเดียวกัน",
      )},
      { code: `parts = []
for ch in "abc":
    parts.append(ch.upper() * 2)
result = "".join(parts)
print(result)          # AABBCC` },
      { summary: [
        L("Strings are immutable sequences: index, slice and `in` work; methods return new strings, so assign the result.", "string คือ sequence ที่ immutable: ใช้ index, slice และ `in` ได้ method คืน string ใหม่ จึงต้อง assign ผลลัพธ์"),
        L("`split()` with no argument splits on any whitespace; `sep.join(items)` joins strings only.", "`split()` ที่ไม่ใส่ argument แยกตามช่องว่างทุกแบบ ส่วน `sep.join(items)` ต่อได้แค่ string"),
        L("f-strings: `f\"{x:.2f}\"`, `{n:>5}`, `{n:05}`, `{x=}` for debugging.", "f-string: `f\"{x:.2f}\"`, `{n:>5}`, `{n:05}` และ `{x=}` สำหรับ debug"),
        L("`ord(c) - ord(\"a\")` maps letters to 0..25 for a 26-slot count array.", "`ord(c) - ord(\"a\")` แปลงตัวอักษรเป็น 0..25 สำหรับ array นับ 26 ช่อง"),
        L("Build long strings with a list and `\"\".join`, not `+=` in a loop.", "สร้าง string ยาวๆ ด้วย list แล้ว `\"\".join` ไม่ใช่ `+=` ในลูป"),
      ]},
    ],
  },
  {
    section: data,
    title: L("Lists & slicing", "List และ slicing"),
    blocks: [
      { p: L(
        "The list is the data structure you will use in almost every Python solution. It plays the role of Java's `ArrayList` and JavaScript's array. Under the hood it is a **dynamic array**: the items sit next to each other in memory, and when the list runs out of room Python moves it to a bigger block automatically. That layout decides what is fast and what is slow, so this lesson starts there, then covers the methods, slicing, and the traps beginners hit.",
        "list คือ data structure ที่ใช้ในเกือบทุกคำตอบที่เขียนด้วย Python ทำหน้าที่เหมือน `ArrayList` ของ Java และ array ของ JavaScript เบื้องหลังมันคือ **dynamic array** ข้อมูลเรียงติดกันใน memory และเมื่อที่เต็ม Python จะย้ายไปยังพื้นที่ที่ใหญ่กว่าให้อัตโนมัติ รูปแบบนี้เป็นตัวกำหนดว่าอะไรเร็วอะไรช้า บทนี้จึงเริ่มจากเรื่องนั้น แล้วต่อด้วย method, slicing และกับดักที่มือใหม่มักเจอ",
      )},
      { h: L("Creating and indexing", "การสร้างและการใช้ index") },
      { p: L(
        "Write a list with square brackets. A list can hold mixed types, although in practice you usually keep one type per list. Indexes start at 0, and negative indexes count from the end: `-1` is the last item, `-2` the one before it. Reading an index that does not exist raises `IndexError`.",
        "เขียน list ด้วยวงเล็บเหลี่ยม list เก็บข้อมูลหลายชนิดปนกันได้ แต่ในทางปฏิบัติมักใช้ชนิดเดียวต่อ list index เริ่มที่ 0 และ index ติดลบนับจากท้าย: `-1` คือตัวสุดท้าย `-2` คือตัวก่อนหน้านั้น ถ้าอ่าน index ที่ไม่มีอยู่จะเกิด `IndexError`",
      )},
      { code: `nums = [5, 2, 9, 1]
print(nums[0], nums[-1], nums[-2])  # 5 1 9
print(len(nums))                    # 4
nums[1] = 20                        # lists are mutable
print(nums)                         # [5, 20, 9, 1]
print(list("abc"))                  # ['a', 'b', 'c']
print(list(range(4)))               # [0, 1, 2, 3]
print([0] * 3)                      # [0, 0, 0]

try:
    nums[10]
except IndexError as e:
    print(e)                        # list index out of range` },
      { h: L("Fast at the end, slow at the front", "ท้าย list เร็ว หน้า list ช้า") },
      { p: L(
        "Picture the list as a row of numbered boxes. Adding or removing at the **end** is O(1), because nothing else moves. Inserting or removing at the **front** is O(n), because every other item has to shift one box. Checking `x in nums` is also O(n), because Python has to look at items one by one until it finds a match.",
        "ลองนึกภาพ list เป็นกล่องที่มีหมายเลขเรียงกัน การเพิ่มหรือลบที่ **ท้าย** เป็น O(1) เพราะไม่ต้องขยับตัวอื่น แต่การ insert หรือลบที่ **หน้าสุด** เป็น O(n) เพราะทุกตัวต้องขยับไปหนึ่งกล่อง การเช็ก `x in nums` ก็เป็น O(n) เพราะ Python ต้องดูทีละตัวจนกว่าจะเจอ",
      )},
      { code: `nums = [5, 2, 9]
nums.append(1)        # O(1)
print(nums)           # [5, 2, 9, 1]
print(nums.pop())     # 1
nums.insert(0, 7)     # O(n): everything shifts right
print(nums)           # [7, 5, 2, 9]
print(nums.pop(0))    # 7
print(9 in nums)      # True
print(nums.index(9))  # 2
nums.remove(5)        # removes the first 5, O(n)
print(nums)           # [2, 9]` },
      { code: `Operation                 Time
------------------------  --------
xs[i], xs[i] = v          O(1)
xs.append(v), xs.pop()    O(1)  (amortised)
xs.insert(0, v), pop(0)   O(n)
x in xs, xs.index(x)      O(n)
xs.remove(x)              O(n)
xs[a:b]                   O(b - a)  makes a copy
xs.sort(), sorted(xs)     O(n log n)
len(xs)                   O(1)`, lang: "text" },
      { p: L(
        "**Amortised** O(1) means: most appends are instant, and once in a while the list has to grow and copy everything, but spread over many appends the average cost per append is still constant. If you need fast operations at the front (a queue for BFS), use `collections.deque`, which a later lesson covers.",
        "**Amortised** O(1) หมายความว่า append ส่วนใหญ่ทำเสร็จทันที นานๆ ครั้ง list ต้องขยายและ copy ทุกตัว แต่ถ้าเฉลี่ยกับการ append หลายๆ ครั้ง ต้นทุนเฉลี่ยต่อครั้งยังคงที่ ถ้าต้องการ operation ที่เร็วที่หน้า list (queue สำหรับ BFS) ให้ใช้ `collections.deque` ซึ่งอยู่ในบทถัดๆ ไป",
      )},
      { h: L("`append` versus `extend`", "`append` กับ `extend`") },
      { p: L(
        "`append(x)` adds `x` as **one** item, even when `x` is a list. `extend(xs)` adds **each item** of `xs`. Mixing them up gives you a nested list by accident.",
        "`append(x)` เพิ่ม `x` เป็นของ **หนึ่งชิ้น** แม้ว่า `x` จะเป็น list ก็ตาม ส่วน `extend(xs)` เพิ่ม **ทีละตัว** ของ `xs` ถ้าใช้สลับกันจะได้ list ซ้อนโดยไม่ตั้งใจ",
      )},
      { code: `a = [1, 2]
a.append([3, 4])
print(a)          # [1, 2, [3, 4]]

b = [1, 2]
b.extend([3, 4])
print(b)          # [1, 2, 3, 4]` },
      { h: L("Slicing", "Slicing") },
      { p: L(
        "A **slice** `s[start:stop:step]` makes a new list containing part of the old one. Read it as 'start at index `start`, go up to but **not including** `stop`, moving `step` at a time'. Any of the three parts can be left out: `start` defaults to the beginning, `stop` to the end, and `step` to 1. Slicing works the same way on lists, strings and tuples.",
        "**slice** `s[start:stop:step]` สร้าง list ใหม่ที่มีบางส่วนของ list เดิม อ่านว่า 'เริ่มที่ index `start` ไปจนถึง `stop` แต่ **ไม่รวม** `stop` โดยก้าวทีละ `step`' ละส่วนไหนก็ได้ `start` ค่าเริ่มต้นคือจุดเริ่ม `stop` คือจุดท้าย และ `step` คือ 1 slicing ใช้แบบเดียวกันทั้ง list, string และ tuple",
      )},
      { code: `s = [0, 1, 2, 3, 4, 5]
print(s[1:4])     # [1, 2, 3]
print(s[:2])      # [0, 1]
print(s[2:])      # [2, 3, 4, 5]
print(s[-2:])     # [4, 5]
print(s[:-2])     # [0, 1, 2, 3]
print(s[::2])     # [0, 2, 4]
print(s[1::2])    # [1, 3, 5]
print(s[::-1])    # [5, 4, 3, 2, 1, 0]
print(s[4:1:-1])  # [4, 3, 2]` },
      { p: L(
        "Why is `stop` exclusive? Because then `s[:k]` has exactly `k` items, and `s[:k] + s[k:]` always gives back the whole list with no overlap. With a negative step, Python walks backwards, so `start` must be to the right of `stop`: `s[4:1:-1]` starts at index 4 and stops before index 1.",
        "ทำไม `stop` ถึงไม่รวมตัวเอง? เพราะแบบนี้ `s[:k]` จะมี `k` ตัวพอดี และ `s[:k] + s[k:]` ได้ list เดิมครบทุกตัวโดยไม่ซ้ำกัน เมื่อ step ติดลบ Python เดินถอยหลัง `start` จึงต้องอยู่ทางขวาของ `stop`: `s[4:1:-1]` เริ่มที่ index 4 และหยุดก่อนถึง index 1",
      )},
      { p: L(
        "Slices are forgiving: an index past the end does not raise an error, it is just clipped. You can also **assign** to a slice to replace a whole range in place.",
        "slice ยืดหยุ่น: index ที่เกินท้ายไม่ทำให้ error แค่ถูกตัดให้พอดี และเรายัง **assign** ให้ slice เพื่อแทนที่ทั้งช่วงในที่เดิมได้ด้วย",
      )},
      { code: `s = [0, 1, 2, 3]
print(s[2:100])   # [2, 3]
print(s[10:])     # []
s[1:3] = ["a", "b", "c"]
print(s)          # [0, 'a', 'b', 'c', 3]` },
      { warn: L(
        "A slice is a **copy**, so it costs O(k) time and memory, where k is its length. Slicing inside a loop or a recursion (`helper(nums[1:])`) quietly turns an O(n) solution into O(n²). Pass index bounds instead: `helper(nums, start)`.",
        "slice คือ **สำเนา** จึงใช้เวลาและ memory O(k) โดย k คือความยาวของมัน ถ้า slice ในลูปหรือใน recursion (`helper(nums[1:])`) คำตอบ O(n) จะกลายเป็น O(n²) โดยไม่รู้ตัว ให้ส่ง index ขอบเขตแทน: `helper(nums, start)`",
      )},
      { h: L("Unpacking with a star", "การ unpack ด้วยเครื่องหมายดอกจัน") },
      { p: L(
        "Unpacking works with lists too. A name with `*` in front collects 'everything else' into a list. This is a neat way to split off the head or tail of a list.",
        "การ unpack ใช้กับ list ได้ด้วย ชื่อที่มี `*` อยู่ข้างหน้าจะเก็บ 'ส่วนที่เหลือทั้งหมด' เป็น list เป็นวิธีที่สวยในการแยกตัวแรกหรือตัวท้ายออกจาก list",
      )},
      { code: `first, *rest = [1, 2, 3, 4]
print(first, rest)       # 1 [2, 3, 4]
*init, last = [1, 2, 3, 4]
print(init, last)        # [1, 2, 3] 4
a, b, c = [7, 8, 9]
print(b)                 # 8` },
      { h: L("Sorting basics", "พื้นฐานการ sort") },
      { p: L(
        "There are two ways to sort. `list.sort()` sorts **in place** (it changes the list) and returns `None`. `sorted(x)` returns a **new** list and works on any iterable, including strings and dicts. A later lesson covers sorting with keys in depth.",
        "การ sort มี 2 แบบ `list.sort()` sort **ในที่เดิม** (แก้ list เดิม) และคืน `None` ส่วน `sorted(x)` คืน **list ใหม่** และใช้กับ iterable อะไรก็ได้ รวมถึง string และ dict บทหลังจะอธิบายการ sort ด้วย key อย่างละเอียด",
      )},
      { code: `nums = [3, 1, 2]
print(sorted(nums))                # [1, 2, 3]
print(nums)                        # [3, 1, 2]
nums.sort(reverse=True)
print(nums)                        # [3, 2, 1]
print(sorted("cab"))               # ['a', 'b', 'c']

nums = nums.sort()                 # classic bug
print(nums)                        # None` },
      { warn: L(
        "Never write `nums = nums.sort()`. `sort()` returns `None`, so you lose your list. Either call `nums.sort()` on its own line, or write `nums = sorted(nums)`. The same goes for `reverse()`, `append()` and other methods that change a list: they all return `None`.",
        "อย่าเขียน `nums = nums.sort()` เพราะ `sort()` คืน `None` เราจะเสีย list ไป ให้เรียก `nums.sort()` เดี่ยวๆ ในบรรทัดเดียว หรือเขียน `nums = sorted(nums)` เช่นเดียวกับ `reverse()`, `append()` และ method อื่นที่แก้ list ทุกตัวคืน `None`",
      )},
      { h: L("Building a 2D grid", "การสร้าง grid 2 มิติ") },
      { p: L(
        "Grid problems (islands, DP tables) need a list of lists. `[0] * 3` is fine because ints are immutable. But `[[0] * 3] * 3` copies the **reference** to the inner list three times, so all three rows are the same object. This trap catches almost everyone once; the previous lesson on references explains why.",
        "โจทย์ grid (เช่น islands หรือตาราง DP) ต้องใช้ list ซ้อน list `[0] * 3` ใช้ได้เพราะ int เป็น immutable แต่ `[[0] * 3] * 3` copy **reference** ของ list ข้างในสามครั้ง ทั้งสามแถวจึงเป็น object ตัวเดียวกัน กับดักนี้เกือบทุกคนเคยโดน บทเรื่อง reference ก่อนหน้าอธิบายเหตุผลไว้",
      )},
      { code: `bad = [[0] * 3] * 3
bad[0][0] = 1
print(bad)                 # [[1, 0, 0], [1, 0, 0], [1, 0, 0]]

rows, cols = 3, 3
grid = [[0] * cols for _ in range(rows)]   # a new inner list per row
grid[0][0] = 1
print(grid)                # [[1, 0, 0], [0, 0, 0], [0, 0, 0]]` },
      { tip: L(
        "The `_` in `for _ in range(rows)` is a normal variable name. By convention it means 'I don't use this value'. Readers immediately see that the loop just repeats.",
        "`_` ใน `for _ in range(rows)` เป็นชื่อตัวแปรธรรมดา ตามธรรมเนียมหมายถึง 'ไม่ได้ใช้ค่านี้' คนอ่านจะเห็นทันทีว่าลูปนี้แค่ทำซ้ำ",
      )},
      { summary: [
        L("A list is a dynamic array: end operations are O(1); front operations and `in` are O(n).", "list คือ dynamic array: ทำที่ท้ายเป็น O(1) ส่วนทำที่หน้าและ `in` เป็น O(n)"),
        L("`append` adds one item; `extend` adds each item of another list.", "`append` เพิ่มหนึ่งชิ้น ส่วน `extend` เพิ่มทีละตัวจากอีก list"),
        L("Slices `s[start:stop:step]` exclude `stop`, never raise IndexError, and always copy.", "slice `s[start:stop:step]` ไม่รวม `stop` ไม่เคยเกิด IndexError และ copy เสมอ"),
        L("`.sort()` returns `None`; `sorted()` returns a new list.", "`.sort()` คืน `None` ส่วน `sorted()` คืน list ใหม่"),
        L("Build grids with `[[0] * cols for _ in range(rows)]`, never `[[0] * cols] * rows`.", "สร้าง grid ด้วย `[[0] * cols for _ in range(rows)]` อย่าใช้ `[[0] * cols] * rows`"),
      ]},
    ],
  },
  {
    section: data,
    title: L("Tuples, dicts & sets", "Tuple, dict และ set"),
    blocks: [
      { p: L(
        "When an interviewer asks 'can you make this faster?', the answer is very often 'use a hash map'. In Python that means a `dict` or a `set`. This lesson explains what a hash table is in plain terms, how to use dicts and sets well, and where the tuple fits in, because tuples are what you use as keys made of several values.",
        "เมื่อผู้สัมภาษณ์ถามว่า 'ทำให้เร็วขึ้นได้ไหม' คำตอบบ่อยครั้งคือ 'ใช้ hash map' ใน Python คือ `dict` หรือ `set` บทนี้อธิบายด้วยภาษาง่ายๆ ว่า hash table คืออะไร ใช้ dict และ set อย่างไรให้ดี และ tuple อยู่ตรงไหน เพราะ tuple คือสิ่งที่เราใช้เป็น key ที่ประกอบด้วยหลายค่า",
      )},
      { h: L("Tuples: fixed groups of values", "Tuple: กลุ่มค่าที่ตายตัว") },
      { p: L(
        "A **tuple** is like a list that cannot be changed. You write it with commas, usually inside parentheses. Use a tuple for a small group of values that belong together, such as a point `(x, y)` or a function returning two results. Because tuples are immutable, they can be dict keys and set members, and lists cannot.",
        "**tuple** คล้าย list ที่แก้ไขไม่ได้ เขียนด้วยเครื่องหมายจุลภาค มักอยู่ในวงเล็บ ใช้ tuple กับกลุ่มค่าเล็กๆ ที่ไปด้วยกัน เช่น จุด `(x, y)` หรือ function ที่คืนผลลัพธ์สองค่า เพราะ tuple เป็น immutable จึงใช้เป็น key ของ dict และสมาชิกของ set ได้ แต่ list ใช้ไม่ได้",
      )},
      { code: `point = (3, 4)
x, y = point            # unpack
print(x, y)             # 3 4
print(point[0])         # 3

def min_max(nums):
    return min(nums), max(nums)   # returns one tuple

lo, hi = min_max([4, 1, 7])
print(lo, hi)           # 1 7

single = (5,)           # one-item tuple needs a trailing comma
not_tuple = (5)         # just the number 5 in parentheses
print(type(single).__name__, type(not_tuple).__name__)  # tuple int` },
      { warn: L(
        "A one-item tuple needs a trailing comma: `(5,)`. Without the comma, `(5)` is just the number 5 in brackets. It is the comma that makes a tuple, not the parentheses.",
        "tuple ที่มีตัวเดียวต้องมีจุลภาคต่อท้าย: `(5,)` ถ้าไม่มีจุลภาค `(5)` เป็นแค่เลข 5 ในวงเล็บ สิ่งที่ทำให้เป็น tuple คือจุลภาค ไม่ใช่วงเล็บ",
      )},
      { h: L("What a hash table does", "hash table ทำงานอย่างไร") },
      { p: L(
        "A **hash function** turns a key into a number. The hash table uses that number to pick a slot in an internal array, then stores the value there. To look up the key later, Python hashes it again and jumps straight to the same slot, without scanning anything. That is why lookup, insert and delete take **O(1) on average**, compared with O(n) for searching a list.",
        "**hash function** แปลง key ให้เป็นตัวเลข hash table ใช้ตัวเลขนั้นเลือกช่องใน array ภายใน แล้วเก็บค่าไว้ที่นั่น เวลาค้นหา key ทีหลัง Python จะ hash อีกครั้งแล้วกระโดดไปช่องเดิมทันทีโดยไม่ต้องไล่หา นี่คือเหตุผลที่ค้นหา เพิ่ม และลบใช้ **O(1) โดยเฉลี่ย** เทียบกับ O(n) เมื่อค้นใน list",
      )},
      { p: L(
        "This only works if a key's hash never changes. So keys must be **hashable**: in practice, immutable. Numbers, strings, `None`, and tuples of hashable values work. Lists, dicts and sets do not, because they can change after they are stored.",
        "วิธีนี้ใช้ได้ก็ต่อเมื่อค่า hash ของ key ไม่เปลี่ยน key จึงต้อง **hashable** ในทางปฏิบัติคือ immutable ตัวเลข string `None` และ tuple ของค่าที่ hash ได้ใช้ได้ แต่ list, dict และ set ใช้ไม่ได้ เพราะมันเปลี่ยนได้หลังจากถูกเก็บไปแล้ว",
      )},
      { code: `seen = {}
seen[(1, 2)] = True       # tuple key: fine
try:
    seen[[1, 2]] = True   # list key
except TypeError as e:
    print(e)              # unhashable type: 'list'` },
      { h: L("dict: key → value", "dict: key → value") },
      { p: L(
        "A **dict** maps keys to values. It is Python's `HashMap` (Java) or `Map` (JavaScript). Write it with `{key: value}`. Since Python 3.7, a dict also remembers the order in which keys were inserted, so looping over it is predictable.",
        "**dict** จับคู่ key กับ value เทียบได้กับ `HashMap` ของ Java หรือ `Map` ของ JavaScript เขียนด้วย `{key: value}` ตั้งแต่ Python 3.7 dict ยังจำลำดับที่ใส่ key ด้วย การวนลูปจึงคาดเดาได้",
      )},
      { code: `ages = {"ann": 31, "bob": 25}
ages["cat"] = 40           # insert
ages["bob"] = 26           # overwrite
print(ages)                # {'ann': 31, 'bob': 26, 'cat': 40}
print(ages["ann"])         # 31
print("zed" in ages)       # False
print(ages.get("zed"))     # None
print(ages.get("zed", 0))  # 0
print(len(ages))           # 3

try:
    ages["zed"]
except KeyError as e:
    print("KeyError:", e)  # KeyError: 'zed'` },
      { p: L(
        "Reading a missing key with `d[key]` raises `KeyError`. `d.get(key, default)` returns the default instead. `key in d` checks for a key in O(1). Note that `in` on a dict checks **keys**, not values.",
        "การอ่าน key ที่ไม่มีด้วย `d[key]` จะเกิด `KeyError` ส่วน `d.get(key, default)` คืนค่า default แทน `key in d` เช็ก key ได้ใน O(1) สังเกตว่า `in` กับ dict เช็ก **key** ไม่ใช่ value",
      )},
      { h: L("Looping, removing and merging", "การวนลูป การลบ และการรวม") },
      { code: `ages = {"ann": 31, "bob": 26}
for name in ages:                 # keys
    print(name, end=" ")
print()
for name, age in ages.items():    # (key, value) pairs
    print(f"{name}={age}", end=" ")
print()
print(list(ages.values()))        # [31, 26]

del ages["ann"]                   # remove, KeyError if missing
print(ages.pop("bob"))            # 26
print(ages.pop("zzz", None))      # None
print(ages)                       # {}

a = {"x": 1, "y": 2}
b = {"y": 20, "z": 3}
print(a | b)                      # {'x': 1, 'y': 20, 'z': 3}

# Output:
# ann bob
# ann=31 bob=26
# [31, 26]
# 26
# None
# {}
# {'x': 1, 'y': 20, 'z': 3}` },
      { p: L(
        "`a | b` (Python 3.9+) builds a new dict with all keys; when both have the same key, the right side wins. `a.update(b)` does the same thing in place.",
        "`a | b` (Python 3.9 ขึ้นไป) สร้าง dict ใหม่ที่มี key ทั้งหมด ถ้าทั้งสองมี key เดียวกัน ฝั่งขวาชนะ ส่วน `a.update(b)` ทำแบบเดียวกันแต่แก้ในที่เดิม",
      )},
      { warn: L(
        "Do not add or remove keys while looping over a dict. Python raises `RuntimeError: dictionary changed size during iteration`. Loop over a copy instead: `for k in list(d):`.",
        "อย่าเพิ่มหรือลบ key ขณะวนลูป dict Python จะเกิด `RuntimeError: dictionary changed size during iteration` ให้วนบนสำเนาแทน: `for k in list(d):`",
      )},
      { h: L("Counting and grouping patterns", "รูปแบบการนับและการจัดกลุ่ม") },
      { p: L(
        "Two patterns come up constantly: counting how often each item appears, and grouping items by some property. Both can be written with a plain dict and `get` or `setdefault`. The `collections` lesson later shows shorter tools (`Counter`, `defaultdict`), but you should understand the plain version first.",
        "มีสองรูปแบบที่เจอตลอด: นับว่าแต่ละค่าปรากฏกี่ครั้ง และจัดกลุ่มตามคุณสมบัติบางอย่าง ทั้งสองเขียนด้วย dict ธรรมดากับ `get` หรือ `setdefault` ได้ บท `collections` ภายหลังจะแสดงเครื่องมือที่สั้นกว่า (`Counter`, `defaultdict`) แต่ควรเข้าใจแบบธรรมดาก่อน",
      )},
      { code: `counts = {}
for ch in "banana":
    counts[ch] = counts.get(ch, 0) + 1
print(counts)          # {'b': 1, 'a': 3, 'n': 2}

groups = {}
for word in ["eat", "tea", "tan", "ate", "nat"]:
    key = "".join(sorted(word))          # anagrams share a key
    groups.setdefault(key, []).append(word)
print(list(groups.values()))  # [['eat', 'tea', 'ate'], ['tan', 'nat']]` },
      { p: L(
        "Follow `counts.get(ch, 0) + 1` for the first `\"a\"`: the key is missing, so `get` returns 0, plus 1 is 1, and that is stored. For the second `\"a\"`, `get` returns 1, so 2 is stored. `setdefault(key, [])` returns the existing list for `key`, or stores and returns a new empty list if the key is missing; then `.append` adds the word to it.",
        "ไล่ `counts.get(ch, 0) + 1` กับ `\"a\"` ตัวแรก: ยังไม่มี key `get` จึงคืน 0 บวก 1 ได้ 1 แล้วเก็บไว้ พอเจอ `\"a\"` ตัวที่สอง `get` คืน 1 จึงเก็บ 2 ส่วน `setdefault(key, [])` คืน list ที่มีอยู่แล้วของ `key` หรือถ้ายังไม่มี จะเก็บ list ว่างใหม่แล้วคืนมัน จากนั้น `.append` เพิ่มคำเข้าไป",
      )},
      { h: L("set: membership and uniqueness", "set: เช็กการเป็นสมาชิกและค่าไม่ซ้ำ") },
      { p: L(
        "A **set** is a hash table with keys only, like Java's `HashSet` or JavaScript's `Set`. Use it to answer 'have I seen this before?' in O(1), or to remove duplicates. A set has no order and no indexes, so `s[0]` is an error. Sets also support maths-style operations.",
        "**set** คือ hash table ที่มีแต่ key เหมือน `HashSet` ของ Java หรือ `Set` ของ JavaScript ใช้ตอบคำถาม 'เคยเจอค่านี้หรือยัง' ได้ใน O(1) หรือใช้ตัดค่าซ้ำ set ไม่มีลำดับและไม่มี index `s[0]` จึง error และ set ยังทำ operation แบบคณิตศาสตร์ได้ด้วย",
      )},
      { code: `seen = set()               # NOT {}: that is an empty dict
seen.add(3)
seen.add(3)                # duplicates are ignored
print(seen, len(seen))     # {3} 1
print(3 in seen)           # True
seen.discard(99)           # no error if missing
print(type({}).__name__)   # dict

a, b = {1, 2, 3}, {2, 3, 4}
print(a & b)               # {2, 3}
print(a | b)               # {1, 2, 3, 4}
print(a - b)               # {1}
print(a ^ b)               # {1, 4}
print(sorted(set([3, 1, 3, 2, 1])))  # [1, 2, 3]` },
      { p: L(
        "`&` is **intersection** (in both), `|` is **union** (in either), `-` is **difference** (in the first but not the second) and `^` is **symmetric difference** (in exactly one). `remove(x)` raises `KeyError` when `x` is missing, while `discard(x)` does nothing.",
        "`&` คือ **intersection** (อยู่ในทั้งสอง) `|` คือ **union** (อยู่ในตัวใดตัวหนึ่ง) `-` คือ **difference** (อยู่ในตัวแรกแต่ไม่อยู่ในตัวที่สอง) และ `^` คือ **symmetric difference** (อยู่ในตัวเดียวเท่านั้น) `remove(x)` เกิด `KeyError` ถ้าไม่มี `x` ส่วน `discard(x)` ไม่ทำอะไร",
      )},
      { warn: L(
        "`set(nums)` removes duplicates but loses the original order. If you need unique values in their first-seen order, use `list(dict.fromkeys(nums))`, because dicts keep insertion order.",
        "`set(nums)` ตัดค่าซ้ำได้แต่เสียลำดับเดิม ถ้าต้องการค่าไม่ซ้ำตามลำดับที่เจอก่อน ให้ใช้ `list(dict.fromkeys(nums))` เพราะ dict จำลำดับการใส่",
      )},
      { h: L("Worked example: two sum in O(n)", "ตัวอย่างเต็ม: two sum ใน O(n)") },
      { p: L(
        "Given a list and a target, find two indexes whose values add up to the target. The brute force checks every pair: O(n²). With a dict we walk once. For each number `n`, the partner we need is `target - n`. If we have already seen the partner, we are done; if not, we remember `n` and its index.",
        "ให้ list และค่าเป้าหมาย หา index สองตัวที่ค่ารวมกันได้เป้าหมาย วิธี brute force เช็กทุกคู่: O(n²) ถ้าใช้ dict เราเดินรอบเดียว สำหรับแต่ละตัวเลข `n` คู่ที่ต้องการคือ `target - n` ถ้าเคยเจอคู่นั้นแล้วก็จบ ถ้ายังไม่เจอ ให้จำ `n` และ index ของมันไว้",
      )},
      { code: `def two_sum(nums, target):
    seen = {}                        # value -> index
    for i, n in enumerate(nums):
        if target - n in seen:
            return [seen[target - n], i]
        seen[n] = i
    return []

print(two_sum([2, 7, 11, 15], 9))    # [0, 1]
print(two_sum([3, 2, 4], 6))         # [1, 2]` },
      { p: L(
        "Trace `[3, 2, 4]` with target 6. i=0, n=3: need 3, `seen` is empty, store `{3: 0}`. i=1, n=2: need 4, not seen, store `{3: 0, 2: 1}`. i=2, n=4: need 2, found at index 1, return `[1, 2]`. Checking before storing also stops a number from pairing with itself.",
        "ไล่ `[3, 2, 4]` กับเป้าหมาย 6 i=0, n=3: ต้องการ 3 `seen` ยังว่าง เก็บ `{3: 0}` i=1, n=2: ต้องการ 4 ยังไม่เจอ เก็บ `{3: 0, 2: 1}` i=2, n=4: ต้องการ 2 เจอที่ index 1 คืน `[1, 2]` การเช็กก่อนเก็บยังป้องกันไม่ให้ตัวเลขจับคู่กับตัวเอง",
      )},
      { h: L("Choosing a structure", "การเลือก structure") },
      { list: [
        L("**list**: ordered, indexable, duplicates allowed. Use for sequences you walk through or index.", "**list**: มีลำดับ ใช้ index ได้ มีค่าซ้ำได้ ใช้กับลำดับข้อมูลที่ต้องวนหรือเข้าถึงด้วย index"),
        L("**tuple**: like a list but fixed. Use for records like `(x, y)` and as compound dict keys.", "**tuple**: เหมือน list แต่ตายตัว ใช้กับข้อมูลแบบ `(x, y)` และเป็น key ผสมของ dict"),
        L("**dict**: key → value, O(1) lookup. Use for counts, indexes, caches, graphs.", "**dict**: key → value ค้นหา O(1) ใช้นับ เก็บ index ทำ cache หรือ graph"),
        L("**set**: unique keys, O(1) membership. Use for 'seen' checks and removing duplicates.", "**set**: key ไม่ซ้ำ เช็กสมาชิก O(1) ใช้เช็ก 'เคยเจอแล้ว' และตัดค่าซ้ำ"),
      ]},
      { tip: L(
        "Need a set that can itself be a dict key or go inside another set? Use `frozenset`, the immutable version of `set`.",
        "ถ้าต้องการ set ที่ใช้เป็น key ของ dict หรือใส่ใน set อีกตัวได้ ให้ใช้ `frozenset` ซึ่งเป็น set แบบ immutable",
      )},
      { summary: [
        L("Tuples are immutable lists; the comma makes a tuple, so a single item is `(5,)`.", "tuple คือ list ที่ immutable จุลภาคคือสิ่งที่ทำให้เป็น tuple ตัวเดียวจึงเขียน `(5,)`"),
        L("dict and set are hash tables: O(1) average lookup. Keys must be hashable (immutable).", "dict และ set เป็น hash table ค้นหาเฉลี่ย O(1) key ต้อง hashable (immutable)"),
        L("`d[k]` raises KeyError for a missing key; `d.get(k, default)` does not. `in` checks keys.", "`d[k]` เกิด KeyError ถ้าไม่มี key ส่วน `d.get(k, default)` ไม่เกิด และ `in` เช็ก key"),
        L("`{}` is an empty dict; an empty set is `set()`.", "`{}` คือ dict ว่าง ส่วน set ว่างคือ `set()`"),
        L("Don't change a dict's size while looping over it.", "อย่าเปลี่ยนขนาด dict ขณะวนลูปมัน"),
      ]},
    ],
  },
  {
    section: data,
    title: L("Loops & comprehensions", "ลูปและ comprehension"),
    blocks: [
      { p: L(
        "Python loops look different from Java and JavaScript. There is no `for (int i = 0; i < n; i++)`. Instead, a `for` loop walks directly over the **items** of a collection. On top of that, Python has **comprehensions**, a compact way to build a list, dict or set from a loop. Interviewers expect you to use both naturally.",
        "ลูปของ Python ดูต่างจาก Java และ JavaScript ไม่มี `for (int i = 0; i < n; i++)` แต่ลูป `for` เดินผ่าน **สมาชิก** ของ collection โดยตรง นอกจากนี้ Python ยังมี **comprehension** ซึ่งเป็นวิธีสั้นๆ ในการสร้าง list, dict หรือ set จากลูป ผู้สัมภาษณ์คาดหวังว่าเราจะใช้ทั้งสองอย่างได้อย่างเป็นธรรมชาติ",
      )},
      { h: L("`for` walks over items", "`for` เดินผ่านสมาชิก") },
      { p: L(
        "`for x in collection:` gives you each item in turn. It works on lists, strings, tuples, sets, dicts (keys), files (lines) and anything else that is **iterable**. When you need numbers, use `range(start, stop, step)`, which counts from `start` up to but not including `stop`, just like slicing.",
        "`for x in collection:` ให้สมาชิกทีละตัว ใช้ได้กับ list, string, tuple, set, dict (ได้ key), ไฟล์ (ได้ทีละบรรทัด) และอะไรก็ตามที่ **iterable** ถ้าต้องการตัวเลข ให้ใช้ `range(start, stop, step)` ซึ่งนับตั้งแต่ `start` ไปจนถึงแต่ไม่รวม `stop` เหมือนกับ slicing",
      )},
      { code: `for fruit in ["apple", "kiwi"]:
    print(fruit)
print(list(range(5)))         # [0, 1, 2, 3, 4]
print(list(range(2, 8, 2)))   # [2, 4, 6]
print(list(range(5, 0, -1)))  # [5, 4, 3, 2, 1]

# Output:
# apple
# kiwi
# [0, 1, 2, 3, 4]
# [2, 4, 6]
# [5, 4, 3, 2, 1]` },
      { p: L(
        "`range` does not build a list in memory; it produces numbers one at a time, so `range(10**9)` costs nothing until you loop. We wrap it in `list()` above only so it prints.",
        "`range` ไม่ได้สร้าง list ไว้ใน memory แต่ผลิตตัวเลขทีละตัว `range(10**9)` จึงไม่เสียอะไรจนกว่าจะวนลูป ด้านบนเราครอบด้วย `list()` เพื่อให้พิมพ์ออกมาดูได้เท่านั้น",
      )},
      { h: L("Index and value together: `enumerate`", "ได้ทั้ง index และค่า: `enumerate`") },
      { p: L(
        "When you need the index too, do not write `for i in range(len(xs))` and then `xs[i]`. Use `enumerate`, which gives `(index, item)` pairs. You can choose the starting number with `start=`.",
        "เมื่อต้องการ index ด้วย อย่าเขียน `for i in range(len(xs))` แล้วใช้ `xs[i]` ให้ใช้ `enumerate` ซึ่งให้คู่ `(index, item)` และเลือกเลขเริ่มต้นได้ด้วย `start=`",
      )},
      { code: `names = ["ann", "bob"]
for i, name in enumerate(names):
    print(i, name)
for rank, name in enumerate(names, start=1):
    print(f"{rank}. {name}")

# Output:
# 0 ann
# 1 bob
# 1. ann
# 2. bob` },
      { h: L("Walking in parallel: `zip`", "เดินคู่กัน: `zip`") },
      { p: L(
        "`zip(a, b)` walks two (or more) sequences side by side and gives tuples of matching items. It stops at the **shorter** one, silently. Pass `strict=True` (Python 3.10+) if different lengths should be an error. `zip` is also a neat way to build a dict from two lists.",
        "`zip(a, b)` เดินสอง sequence (หรือมากกว่า) ไปพร้อมกันและให้ tuple ของสมาชิกที่ตรงกัน มันหยุดเมื่อตัวที่ **สั้นกว่า** หมดแบบเงียบๆ ถ้าความยาวต่างกันควรเป็น error ให้ใส่ `strict=True` (Python 3.10 ขึ้นไป) `zip` ยังเป็นวิธีที่สวยในการสร้าง dict จากสอง list",
      )},
      { code: `names = ["ann", "bob", "cat"]
scores = [90, 85]
print(list(zip(names, scores)))   # [('ann', 90), ('bob', 85)]
print(dict(zip(names, scores)))   # {'ann': 90, 'bob': 85}

nums = [1, 5, 3, 8]
diffs = [b - a for a, b in zip(nums, nums[1:])]
print(diffs)                      # [4, -2, 5]` },
      { p: L(
        "The last example is a common trick: `zip(nums, nums[1:])` pairs each item with the next one: (1, 5), (5, 3), (3, 8). It is a clean way to compare neighbours.",
        "ตัวอย่างสุดท้ายเป็นเทคนิคที่ใช้บ่อย: `zip(nums, nums[1:])` จับคู่แต่ละตัวกับตัวถัดไป: (1, 5), (5, 3), (3, 8) เป็นวิธีที่สะอาดในการเทียบตัวที่อยู่ติดกัน",
      )},
      { h: L("`while`, `break`, `continue` and `for`-`else`", "`while`, `break`, `continue` และ `for`-`else`") },
      { p: L(
        "`while cond:` repeats as long as the condition is truthy; use it when you don't know the number of steps in advance, such as two pointers or binary search. `break` leaves the loop and `continue` skips to the next round. Python also has an unusual `else` on loops: it runs only if the loop finished **without** a `break`. It is a tidy way to write 'search, and do something if not found'.",
        "`while cond:` ทำซ้ำตราบใดที่เงื่อนไขเป็น truthy ใช้เมื่อไม่รู้จำนวนรอบล่วงหน้า เช่น two pointers หรือ binary search `break` ออกจากลูป และ `continue` ข้ามไปรอบถัดไป Python ยังมี `else` บนลูปซึ่งไม่ค่อยเห็นที่อื่น: มันทำงานเฉพาะเมื่อลูปจบ **โดยไม่** เจอ `break` เป็นวิธีที่เรียบร้อยในการเขียน 'ค้นหา และทำบางอย่างถ้าไม่เจอ'",
      )},
      { code: `lo, hi = 0, 10
steps = 0
while lo < hi:
    lo += 3
    steps += 1
print(steps)              # 4

for n in [1, 3, 5]:
    if n % 2 == 0:
        print("found even", n)
        break
else:
    print("no even number")   # no even number` },
      { tip: L(
        "Python has no `do ... while` and no `i++`. Write `i += 1`. For an infinite loop with an exit in the middle, use `while True:` with `break`.",
        "Python ไม่มี `do ... while` และไม่มี `i++` ให้เขียน `i += 1` ถ้าต้องการลูปไม่รู้จบที่มีทางออกตรงกลาง ให้ใช้ `while True:` กับ `break`",
      )},
      { h: L("List comprehensions", "List comprehension") },
      { p: L(
        "A **comprehension** builds a new list from a loop in one expression. The shape is `[expression for item in iterable if condition]`. Read `[x * x for x in range(5)]` from the middle: 'for every x in 0 to 4, take x times x'. The optional `if` at the end filters items out. It does the same job as `map` and `filter` in JavaScript or streams in Java.",
        "**comprehension** สร้าง list ใหม่จากลูปภายใน expression เดียว รูปแบบคือ `[expression for item in iterable if condition]` อ่าน `[x * x for x in range(5)]` จากตรงกลาง: 'สำหรับทุก x ตั้งแต่ 0 ถึง 4 เอา x คูณ x' ส่วน `if` ท้ายสุดที่ใส่หรือไม่ก็ได้ใช้กรองออก ทำหน้าที่เดียวกับ `map` และ `filter` ใน JavaScript หรือ stream ใน Java",
      )},
      { code: `squares = [x * x for x in range(5)]
print(squares)            # [0, 1, 4, 9, 16]

# the same thing as a normal loop:
squares = []
for x in range(5):
    squares.append(x * x)

nums = [3, 8, 1, 6]
evens = [n for n in nums if n % 2 == 0]
print(evens)              # [8, 6]
words = ["Hi", "THERE"]
print([w.lower() for w in words])   # ['hi', 'there']` },
      { p: L(
        "There are two places an `if` can go, and they mean different things. An `if` at the **end** filters: items that fail are dropped. An `if ... else` at the **front** chooses a value: every item stays, but it is transformed one way or the other.",
        "`if` วางได้สองตำแหน่งและมีความหมายต่างกัน `if` ที่ **ท้าย** ใช้กรอง: ตัวที่ไม่ผ่านถูกตัดทิ้ง ส่วน `if ... else` ที่ **หน้า** ใช้เลือกค่า: ทุกตัวยังอยู่ แต่ถูกแปลงแบบใดแบบหนึ่ง",
      )},
      { code: `nums = [3, 8, 1, 6]
print([n for n in nums if n > 2])               # [3, 8, 6]
print(["big" if n > 2 else "small" for n in nums])  # ['big', 'big', 'small', 'big']` },
      { h: L("Nested loops in a comprehension", "ลูปซ้อนใน comprehension") },
      { p: L(
        "A comprehension can have several `for` parts. They run in the **same order** as if you wrote nested loops from top to bottom. So `[x for row in grid for x in row]` means 'for each row, for each x in that row'. This flattens a 2D list.",
        "comprehension มี `for` ได้หลายตัว ทำงานใน **ลำดับเดียวกัน** กับการเขียนลูปซ้อนจากบนลงล่าง ดังนั้น `[x for row in grid for x in row]` หมายถึง 'สำหรับแต่ละแถว สำหรับแต่ละ x ในแถวนั้น' ซึ่งทำให้ list 2 มิติแบนลง",
      )},
      { code: `grid = [[1, 2], [3, 4], [5]]
flat = [x for row in grid for x in row]
print(flat)                 # [1, 2, 3, 4, 5]

pairs = [(i, j) for i in range(3) for j in range(i + 1, 3)]
print(pairs)                # [(0, 1), (0, 2), (1, 2)]

transposed = [[row[c] for row in [[1, 2], [3, 4]]] for c in range(2)]
print(transposed)           # [[1, 3], [2, 4]]` },
      { h: L("Dict and set comprehensions", "Dict และ set comprehension") },
      { code: `words = ["ab", "cde", "f"]
lengths = {w: len(w) for w in words}
print(lengths)                         # {'ab': 2, 'cde': 3, 'f': 1}
inverse = {v: k for k, v in lengths.items()}
print(inverse)                         # {2: 'ab', 3: 'cde', 1: 'f'}
print(sorted({c for c in "hello"}))    # ['e', 'h', 'l', 'o']` },
      { h: L("Generator expressions and aggregate functions", "Generator expression และ function สรุปผล") },
      { p: L(
        "Write a comprehension with round brackets and you get a **generator expression**. It produces items one at a time instead of building a whole list, so it uses almost no memory. It is perfect inside `sum`, `min`, `max`, `any` and `all`, and you can drop the extra brackets when it is the only argument.",
        "ถ้าเขียน comprehension ด้วยวงเล็บกลม จะได้ **generator expression** มันผลิตทีละตัวแทนการสร้าง list ทั้งก้อน จึงแทบไม่ใช้ memory เหมาะมากเมื่อใช้ใน `sum`, `min`, `max`, `any` และ `all` และถ้าเป็น argument ตัวเดียวก็ละวงเล็บซ้ำได้",
      )},
      { code: `nums = [3, 8, 1, 6]
print(sum(n * n for n in nums))          # 110
print(any(n > 7 for n in nums))          # True
print(all(n > 0 for n in nums))          # True
print(max(len(w) for w in ["a", "abc"])) # 3
print(sum(1 for n in nums if n % 2 == 0))  # 2` },
      { p: L(
        "`any` returns `True` as soon as one item is truthy and `all` returns `False` as soon as one item is falsy. Both stop early, so with a generator they can skip most of the work. On an empty input, `any` is `False` and `all` is `True`.",
        "`any` คืน `True` ทันทีที่เจอตัวที่เป็น truthy และ `all` คืน `False` ทันทีที่เจอตัวที่เป็น falsy ทั้งสองหยุดเร็ว เมื่อใช้กับ generator จึงข้ามงานส่วนใหญ่ได้ ถ้า input ว่าง `any` ได้ `False` และ `all` ได้ `True`",
      )},
      { warn: L(
        "Use a comprehension to **build** a collection, not for side effects. `[print(x) for x in xs]` works but builds a useless list of `None`. Use a normal `for` loop for actions. Also, if a comprehension needs more than two `for` parts or a long condition, a normal loop is easier to read.",
        "ใช้ comprehension เพื่อ **สร้าง** collection ไม่ใช่เพื่อทำ side effect `[print(x) for x in xs]` ทำงานได้ แต่สร้าง list ของ `None` ที่ไม่มีประโยชน์ ให้ใช้ลูป `for` ธรรมดาเมื่อต้องการทำการกระทำ และถ้า comprehension ต้องมี `for` มากกว่าสองตัวหรือเงื่อนไขยาว ลูปธรรมดาจะอ่านง่ายกว่า",
      )},
      { summary: [
        L("`for x in xs` walks items; use `range` for numbers, `enumerate` for index + item, `zip` for parallel walks.", "`for x in xs` เดินผ่านสมาชิก ใช้ `range` สำหรับตัวเลข `enumerate` สำหรับ index + ค่า และ `zip` สำหรับเดินคู่กัน"),
        L("`zip` stops at the shorter input; loop `else` runs only when there was no `break`.", "`zip` หยุดที่ตัวที่สั้นกว่า และ `else` ของลูปทำงานเฉพาะเมื่อไม่มี `break`"),
        L("`[expr for x in xs if cond]`: `if` at the end filters; `a if c else b` at the front transforms.", "`[expr for x in xs if cond]`: `if` ท้ายใช้กรอง ส่วน `a if c else b` ด้านหน้าใช้แปลงค่า"),
        L("Multiple `for` parts run in nested-loop order: `[x for row in grid for x in row]`.", "`for` หลายตัวทำงานตามลำดับลูปซ้อน: `[x for row in grid for x in row]`"),
        L("Generator expressions inside `sum`, `any`, `all`, `max` save memory and can stop early.", "generator expression ใน `sum`, `any`, `all`, `max` ประหยัด memory และหยุดเร็วได้"),
      ]},
    ],
  },
  {
    section: funcs,
    title: L("Functions: parameters & arguments", "Function: parameter และ argument"),
    blocks: [
      { p: L(
        "Functions in Python are more flexible than in Java. You can give parameters default values, pass arguments by name, accept any number of arguments, and return several values at once. This lesson goes through each feature slowly, including one famous trap with default values that interviewers like to ask about.",
        "function ใน Python ยืดหยุ่นกว่าใน Java เรากำหนดค่า default ให้ parameter ได้ ส่ง argument ตามชื่อได้ รับ argument กี่ตัวก็ได้ และคืนหลายค่าพร้อมกันได้ บทนี้อธิบายทีละเรื่องอย่างช้าๆ รวมถึงกับดักที่มีชื่อเสียงเรื่องค่า default ที่ผู้สัมภาษณ์ชอบถาม",
      )},
      { h: L("Two words: parameter and argument", "สองคำ: parameter และ argument") },
      { p: L(
        "A **parameter** is the name in the function definition (`name` in `def greet(name)`). An **argument** is the actual value you pass when you call it (`\"Ada\"` in `greet(\"Ada\")`). People often mix the words up, but keeping them apart makes the rules below easier to follow.",
        "**parameter** คือชื่อที่อยู่ในการนิยาม function (`name` ใน `def greet(name)`) ส่วน **argument** คือค่าจริงที่ส่งเข้าไปตอนเรียก (`\"Ada\"` ใน `greet(\"Ada\")`) คนมักใช้สองคำนี้สลับกัน แต่ถ้าแยกให้ชัด กฎด้านล่างจะเข้าใจง่ายขึ้น",
      )},
      { h: L("Defining a function", "การนิยาม function") },
      { p: L(
        "Use `def`, the function name, the parameters in brackets, and a colon. The body is indented. `return` sends a value back. There are no return types or parameter types to declare, although you can add type hints. A function that ends without `return` gives back `None`.",
        "ใช้ `def` ตามด้วยชื่อ function, parameter ในวงเล็บ และเครื่องหมาย `:` ตัวเนื้อหาย่อหน้าเข้าไป `return` ส่งค่ากลับ ไม่ต้องประกาศชนิดของค่าที่คืนหรือของ parameter แต่จะใส่ type hint ก็ได้ function ที่จบโดยไม่มี `return` จะคืน `None`",
      )},
      { code: `def area(width: float, height: float) -> float:
    """Return the area of a rectangle."""
    return width * height

def say_hi(name):          # no return statement
    print("hi", name)

print(area(3, 4))         # 12
result = say_hi("Ada")    # hi Ada
print(result)             # None` },
      { p: L(
        "The string in triple quotes right under `def` is a **docstring**. It documents what the function does; editors show it when you hover over the function, and `help(area)` prints it.",
        "string ใน triple quote ที่อยู่ใต้ `def` คือ **docstring** ใช้อธิบายว่า function ทำอะไร editor แสดงมันเมื่อเอาเมาส์ไปชี้ที่ function และ `help(area)` จะพิมพ์มันออกมา",
      )},
      { warn: L(
        "Forgetting `return` is a common bug in recursive helpers. The function computes the right value and then throws it away, and the caller receives `None`. If you see `None` where you expected a number, check every path for a `return`.",
        "การลืม `return` เป็นบั๊กที่เจอบ่อยใน helper ที่เป็น recursion function คำนวณค่าที่ถูกต้องแล้วโยนทิ้ง ผู้เรียกได้ `None` ไป ถ้าเห็น `None` ในที่ที่ควรเป็นตัวเลข ให้เช็กว่าทุกเส้นทางมี `return`",
      )},
      { h: L("Positional and keyword arguments", "Positional argument และ keyword argument") },
      { p: L(
        "You can pass arguments **by position** (matched to parameters left to right) or **by keyword** (`name=value`, matched by name, in any order). Keyword arguments make a call self-explaining: `connect(timeout=5)` says more than `connect(5)`. Once you use a keyword argument in a call, every argument after it must also be a keyword.",
        "เราส่ง argument **ตามตำแหน่ง** ได้ (จับคู่กับ parameter จากซ้ายไปขวา) หรือ **ตามชื่อ** (`name=value` จับคู่ตามชื่อ ลำดับไหนก็ได้) keyword argument ทำให้การเรียกอธิบายตัวเองได้: `connect(timeout=5)` บอกอะไรมากกว่า `connect(5)` เมื่อใช้ keyword argument ในการเรียกแล้ว ทุก argument ที่ตามหลังต้องเป็น keyword ด้วย",
      )},
      { code: `def greet(name, greeting="Hello", punct="!"):
    return f"{greeting}, {name}{punct}"

print(greet("Ada"))                       # Hello, Ada!
print(greet("Ada", "Hi"))                 # Hi, Ada!
print(greet("Ada", punct="?"))            # Hello, Ada?
print(greet(greeting="Yo", name="Bo"))    # Yo, Bo!` },
      { p: L(
        "Parameters with defaults (`greeting=\"Hello\"`) are optional when calling. In the definition, parameters with defaults must come **after** those without. Java has no default values and solves this with method overloading (several methods with the same name). Python does not support overloading; defaults do that job.",
        "parameter ที่มีค่า default (`greeting=\"Hello\"`) ไม่ต้องส่งก็ได้ตอนเรียก ในการนิยาม parameter ที่มีค่า default ต้องอยู่ **หลัง** ตัวที่ไม่มี Java ไม่มีค่า default และแก้ปัญหานี้ด้วย method overloading (หลาย method ชื่อเดียวกัน) Python ไม่รองรับ overloading ค่า default ทำหน้าที่นั้นแทน",
      )},
      { h: L("The mutable default trap", "กับดักค่า default ที่แก้ไขได้") },
      { p: L(
        "Default values are created **once**, when Python runs the `def` line, not each time you call the function. For an immutable default like `0` or `\"Hello\"` this never matters. But if the default is a list or dict, every call that uses the default shares that **same object**, and changes pile up between calls.",
        "ค่า default ถูกสร้าง **ครั้งเดียว** ตอนที่ Python รันบรรทัด `def` ไม่ได้สร้างใหม่ทุกครั้งที่เรียก ถ้าค่า default เป็น immutable เช่น `0` หรือ `\"Hello\"` จะไม่มีปัญหาเลย แต่ถ้าเป็น list หรือ dict ทุกการเรียกที่ใช้ค่า default จะแชร์ **object ตัวเดียวกัน** และการเปลี่ยนแปลงจะสะสมข้ามการเรียก",
      )},
      { code: `def add(x, acc=[]):        # bug
    acc.append(x)
    return acc

print(add(1))              # [1]
print(add(2))              # [1, 2]
print(add.__defaults__)    # ([1, 2],)` },
      { p: L(
        "Step by step: when Python reads `def add`, it creates one empty list and stores it with the function (you can see it in `add.__defaults__`). The first call appends 1 to that list. The second call does not get a fresh list; it gets the same one, which already holds 1, and appends 2. The fix is to use `None` as the default and create the list inside the function, so every call builds its own.",
        "ไล่ทีละขั้น: เมื่อ Python อ่าน `def add` มันสร้าง list ว่างหนึ่งตัวและเก็บไว้กับ function (ดูได้ใน `add.__defaults__`) การเรียกครั้งแรก append 1 เข้า list นั้น การเรียกครั้งที่สองไม่ได้ list ใหม่ แต่ได้ตัวเดิมที่มี 1 อยู่แล้ว แล้ว append 2 วิธีแก้คือใช้ `None` เป็นค่า default แล้วสร้าง list ข้างใน function ทุกการเรียกจึงสร้าง list ของตัวเอง",
      )},
      { code: `def add(x, acc=None):      # fix
    if acc is None:
        acc = []
    acc.append(x)
    return acc

print(add(1))              # [1]
print(add(2))              # [2]` },
      { h: L("Any number of arguments: `*args` and `**kwargs`", "argument กี่ตัวก็ได้: `*args` และ `**kwargs`") },
      { p: L(
        "A parameter with one star, `*args`, collects all extra positional arguments into a **tuple**. A parameter with two stars, `**kwargs`, collects all extra keyword arguments into a **dict**. The names `args` and `kwargs` are only a convention; the stars do the work. Java's closest feature is varargs (`int... nums`); JavaScript uses rest parameters (`...nums`).",
        "parameter ที่มีดอกจันหนึ่งตัว `*args` รวบ positional argument ที่เกินมาทั้งหมดเป็น **tuple** ส่วน parameter ที่มีดอกจันสองตัว `**kwargs` รวบ keyword argument ที่เกินมาทั้งหมดเป็น **dict** ชื่อ `args` และ `kwargs` เป็นแค่ธรรมเนียม ดอกจันคือตัวที่ทำงาน สิ่งที่ใกล้เคียงที่สุดใน Java คือ varargs (`int... nums`) ส่วน JavaScript ใช้ rest parameter (`...nums`)",
      )},
      { code: `def describe(first, *args, **kwargs):
    print("first:", first)
    print("args:", args)
    print("kwargs:", kwargs)

describe(1, 2, 3, unit="kg", exact=True)

# Output:
# first: 1
# args: (2, 3)
# kwargs: {'unit': 'kg', 'exact': True}` },
      { h: L("Unpacking when calling", "การ unpack ตอนเรียก") },
      { p: L(
        "The stars also work in the other direction, at the **call**. `f(*items)` spreads a list into separate positional arguments, and `f(**options)` spreads a dict into keyword arguments. This is like JavaScript's spread syntax `f(...items)`.",
        "ดอกจันใช้ในทิศทางกลับกันได้ด้วย คือตอน **เรียก** `f(*items)` กระจาย list ออกเป็น positional argument แยกกัน และ `f(**options)` กระจาย dict ออกเป็น keyword argument เหมือน spread syntax ของ JavaScript `f(...items)`",
      )},
      { code: `def point(x, y, z=0):
    return (x, y, z)

coords = [1, 2]
opts = {"z": 9}
print(point(*coords))            # (1, 2, 0)
print(point(*coords, **opts))    # (1, 2, 9)
print(max(*[4, 8, 2]))           # 8
print(*["a", "b", "c"])          # a b c` },
      { h: L("Keyword-only and positional-only parameters", "parameter ที่ส่งได้แค่ตามชื่อ หรือแค่ตามตำแหน่ง") },
      { p: L(
        "A bare `*` in the parameter list means 'every parameter after this must be passed by keyword'. This forces callers to write readable calls for flags like `reverse=True`. A `/` means 'every parameter before this must be passed by position'. You will see both in the signatures of built-ins such as `sorted(iterable, /, *, key=None, reverse=False)`.",
        "`*` เดี่ยวๆ ในรายการ parameter หมายถึง 'ทุก parameter หลังจากนี้ต้องส่งตามชื่อ' ทำให้ผู้เรียกต้องเขียนให้อ่านง่ายสำหรับ flag เช่น `reverse=True` ส่วน `/` หมายถึง 'ทุก parameter ก่อนหน้านี้ต้องส่งตามตำแหน่ง' เราจะเห็นทั้งสองแบบใน signature ของ built-in เช่น `sorted(iterable, /, *, key=None, reverse=False)`",
      )},
      { code: `def search(items, target, *, exact=True):
    return target in items if exact else any(target in s for s in items)

print(search(["apple"], "app", exact=False))   # True
try:
    search(["apple"], "app", False)
except TypeError as e:
    print(e)   # search() takes 2 positional arguments but 3 were given` },
      { h: L("Returning several values", "การคืนหลายค่า") },
      { p: L(
        "`return a, b` returns one tuple `(a, b)`, and the caller can unpack it straight away. In Java you would need a small class or an array for this.",
        "`return a, b` คืน tuple หนึ่งตัว `(a, b)` และผู้เรียก unpack ได้ทันที ใน Java ต้องสร้าง class เล็กๆ หรือใช้ array เพื่อทำแบบนี้",
      )},
      { code: `def stats(nums):
    return min(nums), max(nums), sum(nums) / len(nums)

lo, hi, avg = stats([2, 4, 9])
print(lo, hi, avg)        # 2 9 5.0
print(stats([1, 3]))      # (1, 3, 2.0)` },
      { h: L("Functions are values", "function คือค่าอย่างหนึ่ง") },
      { p: L(
        "A function is an object like any other. You can store it in a variable, put it in a dict, and pass it to another function. A function that takes or returns another function is called a **higher-order function**. `sorted(words, key=len)` is one: you hand it the function `len` itself (no brackets), and `sorted` calls it on each item.",
        "function เป็น object เหมือนค่าอื่นๆ เก็บในตัวแปรได้ ใส่ใน dict ได้ และส่งให้ function อื่นได้ function ที่รับหรือคืน function อื่นเรียกว่า **higher-order function** `sorted(words, key=len)` ก็เป็นแบบนั้น: เราส่ง function `len` ตัวมันเอง (ไม่มีวงเล็บ) แล้ว `sorted` เรียกมันกับแต่ละตัว",
      )},
      { code: `def double(x):
    return x * 2

def apply_twice(f, x):
    return f(f(x))

print(apply_twice(double, 3))       # 12
ops = {"+": lambda a, b: a + b, "*": lambda a, b: a * b}
print(ops["*"](4, 5))               # 20
print(sorted(["kiwi", "fig", "banana"], key=len))  # ['fig', 'kiwi', 'banana']` },
      { warn: L(
        "`key=len` passes the function. `key=len()` calls it immediately with no argument and fails. Pass functions without brackets.",
        "`key=len` คือการส่ง function ส่วน `key=len()` คือการเรียกมันทันทีโดยไม่มี argument ซึ่งจะ error ให้ส่ง function โดยไม่ใส่วงเล็บ",
      )},
      { summary: [
        L("A function without `return` returns `None`; check every path in recursive helpers.", "function ที่ไม่มี `return` คืน `None` ให้เช็กทุกเส้นทางใน helper ที่เป็น recursion"),
        L("Arguments can be positional or keyword; parameters with defaults come last.", "argument ส่งตามตำแหน่งหรือตามชื่อได้ parameter ที่มีค่า default ต้องอยู่ท้าย"),
        L("Defaults are created once. Never use `[]` or `{}` as a default; use `None`.", "ค่า default ถูกสร้างครั้งเดียว อย่าใช้ `[]` หรือ `{}` เป็นค่า default ให้ใช้ `None`"),
        L("`*args` → tuple, `**kwargs` → dict; `f(*xs)` and `f(**d)` unpack at the call.", "`*args` → tuple, `**kwargs` → dict และ `f(*xs)`, `f(**d)` unpack ตอนเรียก"),
        L("`return a, b` returns a tuple. Functions are values you can pass around.", "`return a, b` คืน tuple และ function เป็นค่าที่ส่งต่อได้"),
      ]},
    ],
  },
  {
    section: funcs,
    title: L("Scope, closures, lambdas & decorators", "Scope, closure, lambda และ decorator"),
    blocks: [
      { p: L(
        "This lesson answers 'which variable does this name refer to?'. That question is called **scope**. Once scope is clear, three useful tools follow naturally: closures (functions that remember variables), lambdas (tiny unnamed functions) and decorators (functions that wrap other functions). DFS helpers, sort keys and `@cache` all depend on them.",
        "บทนี้ตอบคำถามว่า 'ชื่อนี้หมายถึงตัวแปรไหน' คำถามนี้เรียกว่า **scope** เมื่อเข้าใจ scope แล้ว เครื่องมือที่มีประโยชน์สามอย่างจะตามมาเอง: closure (function ที่จำตัวแปรได้) lambda (function เล็กๆ ที่ไม่มีชื่อ) และ decorator (function ที่ห่อ function อื่น) helper ของ DFS, key ตอน sort และ `@cache` ล้วนพึ่งเรื่องเหล่านี้",
      )},
      { h: L("The LEGB rule", "กฎ LEGB") },
      { p: L(
        "When Python meets a name, it searches four places in order and uses the first match: **L**ocal (inside the current function), **E**nclosing (inside any outer function this one is nested in), **G**lobal (the top level of the file) and **B**uilt-in (names like `len` and `print`). Unlike Java and JavaScript, `if` and `for` blocks do **not** create their own scope. A variable created inside a loop is still visible after it.",
        "เมื่อ Python เจอชื่อ มันค้นหาสี่ที่ตามลำดับและใช้ตัวแรกที่เจอ: **L**ocal (ใน function ปัจจุบัน) **E**nclosing (ใน function ด้านนอกที่ซ้อนอยู่) **G**lobal (ระดับบนสุดของไฟล์) และ **B**uilt-in (ชื่ออย่าง `len` และ `print`) ต่างจาก Java และ JavaScript ตรงที่ block ของ `if` และ `for` **ไม่** สร้าง scope ของตัวเอง ตัวแปรที่สร้างในลูปยังมองเห็นได้หลังลูปจบ",
      )},
      { code: `x = "global"

def outer():
    x = "enclosing"
    def inner():
        # x is not local, so Python finds it in outer()
        print(x)
    inner()

outer()                   # enclosing

for i in range(3):
    last = i
print(i, last)            # 2 2` },
      { h: L("Assigning makes a name local", "การ assign ทำให้ชื่อกลายเป็น local") },
      { p: L(
        "Here is the rule that surprises people: if a function **assigns** to a name anywhere in its body, Python treats that name as local for the **whole** function. Reading it before the assignment then fails with `UnboundLocalError`, even though a global with that name exists.",
        "กฎที่ทำให้คนงงคือ: ถ้า function **assign** ค่าให้ชื่อใดที่ไหนก็ตามในตัวมัน Python จะถือว่าชื่อนั้นเป็น local ตลอด **ทั้ง** function การอ่านค่าก่อนบรรทัดที่ assign จึง error ด้วย `UnboundLocalError` แม้จะมี global ชื่อนั้นอยู่ก็ตาม",
      )},
      { code: `count = 0

def bump():
    count += 1     # count = count + 1 assigns, so count is local

try:
    bump()
except UnboundLocalError as e:
    print(type(e).__name__)   # UnboundLocalError` },
      { p: L(
        "To assign to an outer variable, declare it first: `global name` for a top-level variable, or `nonlocal name` for a variable in an enclosing function. Mutating an outer list or dict (`.append`, `d[k] = v`) does **not** need either keyword, because you are not reassigning the name, only changing the object it points to.",
        "ถ้าจะ assign ให้ตัวแปรด้านนอก ต้องประกาศก่อน: `global name` สำหรับตัวแปรระดับบนสุด หรือ `nonlocal name` สำหรับตัวแปรใน function ที่ครอบอยู่ ส่วนการแก้ list หรือ dict ด้านนอก (`.append`, `d[k] = v`) **ไม่** ต้องใช้ทั้งสองคำ เพราะไม่ได้ assign ชื่อใหม่ แค่เปลี่ยน object ที่ชื่อนั้นชี้อยู่",
      )},
      { code: `def count_nodes(tree):
    total = 0
    seen = []
    def dfs(node):
        nonlocal total            # needed: we reassign total
        if node is None:
            return
        total += 1
        seen.append(node[0])      # not needed: we only mutate seen
        dfs(node[1])
        dfs(node[2])
    dfs(tree)
    return total, seen

# a tiny tree as (value, left, right)
tree = (1, (2, None, None), (3, None, None))
print(count_nodes(tree))          # (3, [1, 2, 3])` },
      { tip: L(
        "In interviews, many people avoid `nonlocal` by making the helper **return** its result (`return 1 + dfs(left) + dfs(right)`), or by storing the answer in a one-item list or on `self`. Any of these is fine; pick the one you can explain clearly.",
        "ตอนสัมภาษณ์ หลายคนเลี่ยง `nonlocal` โดยให้ helper **คืน** ผลลัพธ์ (`return 1 + dfs(left) + dfs(right)`) หรือเก็บคำตอบไว้ใน list ที่มีตัวเดียว หรือเก็บใน `self` แบบไหนก็ได้ เลือกแบบที่อธิบายได้ชัดที่สุด",
      )},
      { h: L("Closures", "Closure") },
      { p: L(
        "A **closure** is an inner function that remembers variables from the function that created it, even after that outer function has returned. Below, `make_counter` returns `step`. Each call to `make_counter` creates a fresh `count`, and each returned `step` keeps its own `count` alive. JavaScript closures work exactly the same way.",
        "**closure** คือ function ข้างในที่จำตัวแปรจาก function ที่สร้างมันได้ แม้ function ด้านนอกจะ return ไปแล้ว ด้านล่าง `make_counter` คืน `step` การเรียก `make_counter` แต่ละครั้งสร้าง `count` ใหม่ และ `step` แต่ละตัวที่คืนออกมาจะรักษา `count` ของตัวเองไว้ closure ของ JavaScript ทำงานแบบเดียวกันทุกประการ",
      )},
      { code: `def make_counter():
    count = 0
    def step():
        nonlocal count
        count += 1
        return count
    return step

a = make_counter()
b = make_counter()
print(a(), a(), a())   # 1 2 3
print(b())             # 1` },
      { h: L("The late-binding trap", "กับดัก late binding") },
      { p: L(
        "A closure remembers the **variable**, not the value it had when the function was created. The value is looked up when the function is **called**. So functions created in a loop all see the loop variable's final value. Fix it by passing the current value as a default argument, which is evaluated at creation time.",
        "closure จำ **ตัวแปร** ไม่ได้จำค่าตอนที่สร้าง function ค่าจะถูกค้นหาเมื่อ function ถูก **เรียก** ดังนั้น function ที่สร้างในลูปจะเห็นค่าสุดท้ายของตัวแปรลูปทั้งหมด แก้โดยส่งค่าปัจจุบันเป็น default argument ซึ่งถูกคำนวณตอนสร้าง",
      )},
      { code: `funcs = [lambda: i for i in range(3)]
print([f() for f in funcs])        # [2, 2, 2]

funcs = [lambda i=i: i for i in range(3)]
print([f() for f in funcs])        # [0, 1, 2]` },
      { h: L("Lambdas", "Lambda") },
      { p: L(
        "`lambda params: expression` creates a small function without a name. Its body must be a **single expression**, and the value of that expression is returned automatically (no `return` keyword). It is Python's version of JavaScript's arrow function `x => x * 2`, but limited to one expression. Its main use is as a short `key` for `sorted`, `min`, `max` or `heapq`.",
        "`lambda params: expression` สร้าง function เล็กๆ ที่ไม่มีชื่อ เนื้อหาต้องเป็น **expression เดียว** และค่าของ expression นั้นถูกคืนอัตโนมัติ (ไม่ต้องเขียน `return`) เทียบได้กับ arrow function ของ JavaScript `x => x * 2` แต่จำกัดแค่ expression เดียว ใช้หลักๆ เป็น `key` สั้นๆ ให้ `sorted`, `min`, `max` หรือ `heapq`",
      )},
      { code: `people = [("ann", 31), ("bob", 25), ("cat", 31)]
print(sorted(people, key=lambda p: p[1]))
print(max(people, key=lambda p: p[1]))
square = lambda x: x * x      # works, but a def is clearer here
print(square(5))

# Output:
# [('bob', 25), ('ann', 31), ('cat', 31)]
# ('ann', 31)
# 25` },
      { p: L(
        "`max` with a key returns the **first** item that has the largest key, which is why it picks `ann` over `cat`. Style guides (PEP 8) say not to assign a lambda to a name; if it deserves a name, use `def`.",
        "`max` ที่ใส่ key คืนตัว **แรก** ที่มีค่า key มากที่สุด จึงเลือก `ann` แทน `cat` แนวทางการเขียน (PEP 8) บอกว่าไม่ควร assign lambda ให้ชื่อ ถ้ามันสมควรมีชื่อ ให้ใช้ `def`",
      )},
      { h: L("`map` and `filter` versus comprehensions", "`map` และ `filter` เทียบกับ comprehension") },
      { p: L(
        "`map(f, xs)` applies `f` to each item and `filter(f, xs)` keeps items where `f` returns truthy. Both return lazy iterators, so you wrap them in `list()` to see the result. In Python, a comprehension usually reads better, so most people prefer it. `map` is still nice with an existing function, such as `map(int, line.split())` for reading numbers.",
        "`map(f, xs)` เรียก `f` กับทุกตัว และ `filter(f, xs)` เก็บตัวที่ `f` คืนค่า truthy ทั้งสองคืน iterator แบบ lazy จึงต้องครอบด้วย `list()` เพื่อดูผล ใน Python comprehension มักอ่านง่ายกว่า คนส่วนใหญ่จึงเลือกใช้ แต่ `map` ยังสะดวกเมื่อมี function อยู่แล้ว เช่น `map(int, line.split())` สำหรับอ่านตัวเลข",
      )},
      { code: `line = "3 8 1"
nums = list(map(int, line.split()))
print(nums)                                   # [3, 8, 1]
print(list(filter(lambda n: n > 2, nums)))    # [3, 8]
print([n for n in nums if n > 2])             # [3, 8]` },
      { h: L("Decorators", "Decorator") },
      { p: L(
        "A **decorator** is a function that takes a function and returns a new function, usually one that adds some behaviour around the original. Writing `@timer` above `def work()` is just shorthand for `work = timer(work)`. You have already seen `@cache` and `@dataclass`; frameworks like FastAPI and Flask use decorators for routes.",
        "**decorator** คือ function ที่รับ function แล้วคืน function ใหม่ ซึ่งมักเพิ่มพฤติกรรมบางอย่างรอบ function เดิม การเขียน `@timer` เหนือ `def work()` เป็นแค่ทางลัดของ `work = timer(work)` เราเคยเห็น `@cache` และ `@dataclass` แล้ว และ framework อย่าง FastAPI และ Flask ก็ใช้ decorator กับ route",
      )},
      { code: `import functools

def log_calls(func):
    @functools.wraps(func)            # keep func's name and docstring
    def wrapper(*args, **kwargs):
        print(f"calling {func.__name__}{args}")
        result = func(*args, **kwargs)
        print(f"{func.__name__} returned {result}")
        return result
    return wrapper

@log_calls                            # same as: add = log_calls(add)
def add(a, b):
    return a + b

add(2, 3)
print(add.__name__)

# Output:
# calling add(2, 3)
# add returned 5
# add` },
      { p: L(
        "Follow it step by step. When Python reads `@log_calls def add`, it calls `log_calls(add)`. That builds `wrapper`, a closure that remembers the original `func`, and the name `add` now points to `wrapper`. Calling `add(2, 3)` runs `wrapper(2, 3)`: it prints, calls the original function with the same arguments (forwarded with `*args, **kwargs`), prints again, and returns the result. `functools.wraps` copies the original name onto the wrapper, so `add.__name__` is still `add`.",
        "ไล่ทีละขั้น เมื่อ Python อ่าน `@log_calls def add` มันเรียก `log_calls(add)` ซึ่งสร้าง `wrapper` เป็น closure ที่จำ `func` ตัวเดิมไว้ และชื่อ `add` ตอนนี้ชี้ไปที่ `wrapper` การเรียก `add(2, 3)` จึงรัน `wrapper(2, 3)`: พิมพ์ข้อความ เรียก function เดิมด้วย argument เดิม (ส่งต่อด้วย `*args, **kwargs`) พิมพ์อีกครั้ง แล้วคืนผลลัพธ์ `functools.wraps` copy ชื่อเดิมไปให้ wrapper ดังนั้น `add.__name__` ยังเป็น `add`",
      )},
      { summary: [
        L("Name lookup order is Local, Enclosing, Global, Built-in. `if`/`for` don't create scopes.", "ลำดับการค้นหาชื่อคือ Local, Enclosing, Global, Built-in และ `if`/`for` ไม่สร้าง scope"),
        L("Assigning to a name makes it local; use `nonlocal`/`global` to reassign outer names. Mutating needs neither.", "การ assign ทำให้ชื่อเป็น local ใช้ `nonlocal`/`global` เพื่อ assign ชื่อด้านนอก ส่วนการแก้ object ไม่ต้องใช้"),
        L("Closures remember variables, not values: loop lambdas need `lambda i=i: ...`.", "closure จำตัวแปร ไม่ได้จำค่า lambda ในลูปจึงต้องใช้ `lambda i=i: ...`"),
        L("`lambda` is a one-expression function, mainly for `key=`.", "`lambda` คือ function ที่มี expression เดียว ใช้หลักๆ กับ `key=`"),
        L("`@deco` above `def f` means `f = deco(f)`; use `functools.wraps` in the wrapper.", "`@deco` เหนือ `def f` หมายถึง `f = deco(f)` และใช้ `functools.wraps` ใน wrapper"),
      ]},
    ],
  },
  {
    section: funcs,
    title: L("Iterators & generators", "Iterator และ generator"),
    blocks: [
      { p: L(
        "Every `for` loop in Python relies on one small protocol: ask an object for an **iterator**, then ask the iterator for the next item until it says it is done. Understanding this explains why some objects can only be looped over once, and it leads to **generators**, a simple way to produce values lazily, one at a time, without building a whole list.",
        "ลูป `for` ทุกตัวใน Python พึ่งข้อตกลงเล็กๆ ข้อเดียว: ขอ **iterator** จาก object แล้วขอสมาชิกถัดไปจาก iterator ไปเรื่อยๆ จนกว่ามันจะบอกว่าหมดแล้ว การเข้าใจเรื่องนี้อธิบายได้ว่าทำไมบาง object วนลูปได้แค่ครั้งเดียว และนำไปสู่ **generator** ซึ่งเป็นวิธีง่ายๆ ในการผลิตค่าแบบ lazy ทีละตัวโดยไม่ต้องสร้าง list ทั้งก้อน",
      )},
      { h: L("Iterable and iterator", "Iterable และ iterator") },
      { p: L(
        "An **iterable** is anything you can loop over: a list, string, dict, file, range. An **iterator** is the object that does the walking: it remembers where it is and hands out the next item each time you call `next()` on it. When nothing is left, it raises `StopIteration`. `iter(x)` gets an iterator from an iterable.",
        "**iterable** คืออะไรก็ตามที่วนลูปได้ เช่น list, string, dict, ไฟล์, range ส่วน **iterator** คือ object ที่ทำหน้าที่เดิน มันจำว่าตอนนี้อยู่ตรงไหน และส่งสมาชิกถัดไปทุกครั้งที่เรียก `next()` กับมัน เมื่อหมดแล้วจะ raise `StopIteration` และ `iter(x)` ใช้ขอ iterator จาก iterable",
      )},
      { code: `nums = [10, 20]
it = iter(nums)
print(next(it))        # 10
print(next(it))        # 20
try:
    next(it)
except StopIteration:
    print("done")      # done
print(next(it, "no more"))  # no more` },
      { p: L(
        "This is exactly what a `for` loop does behind the scenes. `for x in nums:` calls `iter(nums)` once, then calls `next()` again and again, running the body with each item, and stops quietly when `StopIteration` appears. Java's `Iterator` with `hasNext()`/`next()` is the same idea; Python signals the end with an exception instead of `hasNext()`.",
        "นี่คือสิ่งที่ลูป `for` ทำอยู่เบื้องหลัง `for x in nums:` เรียก `iter(nums)` หนึ่งครั้ง แล้วเรียก `next()` ซ้ำไปเรื่อยๆ รันเนื้อหาของลูปกับแต่ละตัว และหยุดเงียบๆ เมื่อเจอ `StopIteration` `Iterator` ของ Java ที่มี `hasNext()`/`next()` ก็เป็นแนวคิดเดียวกัน แต่ Python บอกจุดจบด้วย exception แทน `hasNext()`",
      )},
      { h: L("Iterators run out", "Iterator ใช้แล้วหมด") },
      { p: L(
        "A list can be looped over many times, because each loop asks for a **new** iterator. But many built-ins (`map`, `filter`, `zip`, `reversed`, generators, open files) return an iterator directly. An iterator can be walked only **once**; after that it is empty.",
        "list วนลูปได้หลายครั้ง เพราะแต่ละลูปขอ iterator **ตัวใหม่** แต่ built-in หลายตัว (`map`, `filter`, `zip`, `reversed`, generator, ไฟล์ที่เปิดอยู่) คืน iterator ออกมาโดยตรง iterator เดินได้แค่ **ครั้งเดียว** หลังจากนั้นจะว่างเปล่า",
      )},
      { code: `squares = map(lambda x: x * x, [1, 2, 3])
print(list(squares))   # [1, 4, 9]
print(list(squares))   # []

pairs = list(zip("ab", [1, 2]))   # keep a list if you need it twice
print(pairs, pairs)    # [('a', 1), ('b', 2)] [('a', 1), ('b', 2)]` },
      { warn: L(
        "If a result from `map`, `zip` or a generator seems to vanish the second time you use it, it was an iterator. Convert it with `list(...)` once and reuse the list.",
        "ถ้าผลลัพธ์จาก `map`, `zip` หรือ generator ดูเหมือนหายไปตอนใช้ครั้งที่สอง แสดงว่ามันเป็น iterator ให้แปลงด้วย `list(...)` ครั้งเดียวแล้วใช้ list นั้นซ้ำ",
      )},
      { h: L("Generators with `yield`", "Generator ด้วย `yield`") },
      { p: L(
        "A **generator function** is a function that contains `yield`. Calling it does not run the body. It returns a generator object (an iterator). Each `next()` runs the body until the next `yield`, hands out that value, and **pauses** right there, keeping all local variables. The next `next()` resumes from the pause. When the function ends, the generator raises `StopIteration`. JavaScript has the same feature as `function*`.",
        "**generator function** คือ function ที่มี `yield` อยู่ข้างใน การเรียกมันไม่ได้รันเนื้อหา แต่คืน generator object (ซึ่งเป็น iterator) การเรียก `next()` แต่ละครั้งจะรันเนื้อหาไปจนถึง `yield` ถัดไป ส่งค่านั้นออกมา แล้ว **หยุดพัก** ตรงนั้นโดยเก็บตัวแปร local ไว้ครบ `next()` ครั้งถัดไปจะทำต่อจากจุดที่พัก เมื่อ function จบ generator จะ raise `StopIteration` JavaScript มีความสามารถเดียวกันในชื่อ `function*`",
      )},
      { code: `def countdown(n):
    print("start")
    while n > 0:
        yield n
        n -= 1
    print("end")

gen = countdown(2)     # nothing printed yet
print(next(gen))
print(next(gen))
for x in countdown(2):
    print("loop got", x)

# Output:
# start
# 2
# 1
# start
# loop got 2
# loop got 1
# end` },
      { p: L(
        "Trace it. `countdown(2)` only creates the generator; `start` is not printed yet. The first `next` runs from the top, prints `start`, reaches `yield 2` and pauses. The second `next` resumes after the yield, sets `n` to 1, loops, and yields 1. We never call `next` a third time, so `end` is never printed for `gen`. The `for` loop then runs a fresh generator to the end, so we see `end` there.",
        "ไล่ดู `countdown(2)` แค่สร้าง generator `start` จึงยังไม่ถูกพิมพ์ `next` ครั้งแรกรันจากบนสุด พิมพ์ `start` ไปถึง `yield 2` แล้วหยุดพัก `next` ครั้งที่สองทำต่อหลัง yield ตั้ง `n` เป็น 1 วนลูป แล้ว yield 1 เราไม่ได้เรียก `next` ครั้งที่สาม `end` จึงไม่ถูกพิมพ์สำหรับ `gen` จากนั้นลูป `for` รัน generator ตัวใหม่จนจบ เราจึงเห็น `end` ตรงนั้น",
      )},
      { h: L("Why generators are useful", "ทำไม generator ถึงมีประโยชน์") },
      { list: [
        L("**Memory**: values are made one at a time, so a generator over a billion items uses almost no memory, while a list of a billion items would not fit.", "**Memory**: ค่าถูกสร้างทีละตัว generator ที่มีพันล้านตัวจึงแทบไม่ใช้ memory ขณะที่ list พันล้านตัวจะใส่ไม่พอ"),
        L("**Infinite sequences**: a generator can go on forever; the consumer decides when to stop.", "**ลำดับไม่รู้จบ**: generator ทำงานไปได้เรื่อยๆ ผู้ใช้เป็นคนตัดสินใจว่าจะหยุดเมื่อไร"),
        L("**Pipelines**: you can chain generators so each item flows through all steps before the next item is read, for example when processing a large log file line by line.", "**Pipeline**: ต่อ generator เป็นทอดๆ ได้ แต่ละตัวไหลผ่านทุกขั้นก่อนจะอ่านตัวถัดไป เช่น เวลาประมวลผลไฟล์ log ขนาดใหญ่ทีละบรรทัด"),
      ]},
      { code: `from itertools import islice

def fibonacci():
    a, b = 0, 1
    while True:            # infinite, but lazy
        yield a
        a, b = b, a + b

print(list(islice(fibonacci(), 8)))    # [0, 1, 1, 2, 3, 5, 8, 13]

def evens(nums):
    for n in nums:
        if n % 2 == 0:
            yield n

def squared(nums):
    for n in nums:
        yield n * n

print(list(squared(evens(range(7)))))  # [0, 4, 16, 36]` },
      { p: L(
        "`itertools.islice(iterable, n)` takes the first `n` items from any iterator, which is how you safely read from an infinite generator. In the pipeline, `range(7)` feeds `evens`, which feeds `squared`; no intermediate list is ever built.",
        "`itertools.islice(iterable, n)` ดึง `n` ตัวแรกจาก iterator ใดก็ได้ ซึ่งเป็นวิธีอ่านจาก generator ไม่รู้จบอย่างปลอดภัย ใน pipeline `range(7)` ส่งค่าให้ `evens` และ `evens` ส่งต่อให้ `squared` โดยไม่มี list ตรงกลางถูกสร้างขึ้นเลย",
      )},
      { h: L("`yield from` and generator expressions", "`yield from` และ generator expression") },
      { p: L(
        "`yield from other` yields every item of another iterable, which is handy in recursive generators such as walking a tree. And as the loops lesson showed, `(x * x for x in xs)` is a one-line generator, a **generator expression**.",
        "`yield from other` yield ทุกตัวจาก iterable อื่น สะดวกใน generator ที่เป็น recursion เช่น การเดินต้นไม้ และอย่างที่บทเรื่องลูปแสดงไว้ `(x * x for x in xs)` คือ generator ในบรรทัดเดียว เรียกว่า **generator expression**",
      )},
      { code: `def flatten(items):
    for item in items:
        if isinstance(item, list):
            yield from flatten(item)    # recurse into the sub-list
        else:
            yield item

print(list(flatten([1, [2, [3, 4]], 5])))   # [1, 2, 3, 4, 5]

gen = (x * x for x in range(4))
print(next(gen), next(gen))                 # 0 1
print(sum(gen))                             # 13` },
      { p: L(
        "The last line is a good check of understanding: after two `next` calls, the generator has already produced 0 and 1, so `sum` only adds the remaining 4 and 9.",
        "บรรทัดสุดท้ายเป็นตัวเช็กความเข้าใจที่ดี: หลังจากเรียก `next` สองครั้ง generator ผลิต 0 และ 1 ไปแล้ว `sum` จึงบวกแค่ 4 และ 9 ที่เหลือ",
      )},
      { summary: [
        L("`for` calls `iter()` once, then `next()` until `StopIteration`.", "`for` เรียก `iter()` หนึ่งครั้ง แล้วเรียก `next()` จนกว่าจะเจอ `StopIteration`"),
        L("Lists can be looped many times; iterators (`map`, `zip`, generators) only once.", "list วนลูปได้หลายครั้ง แต่ iterator (`map`, `zip`, generator) ได้ครั้งเดียว"),
        L("A function with `yield` returns a generator that runs lazily and pauses at each `yield`.", "function ที่มี `yield` คืน generator ที่ทำงานแบบ lazy และหยุดพักที่ทุก `yield`"),
        L("Generators save memory, allow infinite sequences, and chain into pipelines; use `islice` to take n items.", "generator ประหยัด memory ทำลำดับไม่รู้จบได้ และต่อเป็น pipeline ได้ ใช้ `islice` เพื่อดึง n ตัว"),
      ]},
    ],
  },
  {
    section: objects,
    title: L("Classes, dataclasses & dunder methods", "Class, dataclass และ dunder method"),
    blocks: [
      { p: L(
        "Interview problems often ask you to design a small class: an LRU cache, a min-stack, a trie node, a linked-list node. Python classes are shorter than Java classes: no access modifiers, no getters and setters, no overloading. This lesson builds a class step by step, then shows **dunder methods** (methods that plug your object into Python's built-in syntax) and `@dataclass`, which writes the boring parts for you.",
        "โจทย์สัมภาษณ์มักให้ออกแบบ class เล็กๆ เช่น LRU cache, min-stack, node ของ trie, node ของ linked list class ของ Python สั้นกว่า class ของ Java: ไม่มี access modifier ไม่มี getter และ setter ไม่มี overloading บทนี้สร้าง class ทีละขั้น แล้วแสดง **dunder method** (method ที่ทำให้ object ของเราใช้กับ syntax ในตัวของ Python ได้) และ `@dataclass` ซึ่งเขียนส่วนที่น่าเบื่อให้",
      )},
      { h: L("A first class", "class แรก") },
      { p: L(
        "`class Name:` starts a class. `__init__` is the **initialiser**: Python calls it automatically right after creating a new object, and it sets up the object's fields. It plays the role of a Java constructor. Every method's first parameter is `self`, the object the method was called on. Java and JavaScript pass `this` invisibly; Python makes you write `self` explicitly, both in the parameter list and when you read a field (`self.items`).",
        "`class Name:` เริ่มต้น class `__init__` คือ **initialiser** Python เรียกมันอัตโนมัติทันทีหลังสร้าง object ใหม่ และใช้กำหนด field ของ object ทำหน้าที่เหมือน constructor ของ Java parameter ตัวแรกของทุก method คือ `self` ซึ่งคือ object ที่ method ถูกเรียก Java และ JavaScript ส่ง `this` ให้แบบมองไม่เห็น แต่ Python ให้เราเขียน `self` เองชัดๆ ทั้งในรายการ parameter และตอนอ่าน field (`self.items`)",
      )},
      { code: `class Stack:
    def __init__(self):
        self.items = []          # a field on this object

    def push(self, x):
        self.items.append(x)

    def pop(self):
        return self.items.pop()

    def peek(self):
        return self.items[-1]

s = Stack()                      # no 'new' keyword
s.push(1)
s.push(2)
print(s.pop(), s.peek())         # 2 1
print(Stack.peek(s))             # 1` },
      { p: L(
        "The last line shows what `s.peek()` really means: Python looks up `peek` on the class and calls it with `s` as the first argument, so `s.peek()` is the same as `Stack.peek(s)`. That is where `self` comes from. Also note there is no `new`: you create an object by calling the class like a function.",
        "บรรทัดสุดท้ายแสดงความหมายจริงของ `s.peek()`: Python หา `peek` บน class แล้วเรียกโดยส่ง `s` เป็น argument ตัวแรก `s.peek()` จึงเหมือนกับ `Stack.peek(s)` นี่คือที่มาของ `self` และสังเกตว่าไม่มี `new` เราสร้าง object โดยเรียก class เหมือนเรียก function",
      )},
      { h: L("Instance attributes and class attributes", "Attribute ของ instance และของ class") },
      { p: L(
        "A field set with `self.x = ...` belongs to one object (an **instance attribute**). A variable written directly in the class body belongs to the class and is **shared by all instances** (a **class attribute**), like a Java `static` field. That sharing is a trap when the class attribute is a mutable list.",
        "field ที่ตั้งด้วย `self.x = ...` เป็นของ object ตัวเดียว (**instance attribute**) ส่วนตัวแปรที่เขียนตรงใน class body เป็นของ class และ **ถูกแชร์โดยทุก instance** (**class attribute**) เหมือน field `static` ของ Java การแชร์นี้เป็นกับดักเมื่อ class attribute เป็น list ที่แก้ไขได้",
      )},
      { code: `class Bad:
    items = []                 # class attribute: ONE list for all objects
    def add(self, x):
        self.items.append(x)

a, b = Bad(), Bad()
a.add(1)
print(b.items)                 # [1]

class Good:
    def __init__(self):
        self.items = []        # a new list per object
    def add(self, x):
        self.items.append(x)

a, b = Good(), Good()
a.add(1)
print(b.items)                 # []` },
      { warn: L(
        "Put mutable fields in `__init__`, not in the class body. It is the same 'created once and shared' problem as mutable default arguments.",
        "ให้วาง field ที่ mutable ไว้ใน `__init__` ไม่ใช่ใน class body เป็นปัญหา 'สร้างครั้งเดียวแล้วแชร์กัน' แบบเดียวกับ default argument ที่ mutable",
      )},
      { h: L("Dunder methods", "Dunder method") },
      { p: L(
        "Methods whose names start and end with double underscores, like `__init__`, are called **dunder** (double underscore) or **magic** methods. You rarely call them yourself. Python calls them when you use built-in syntax: `len(x)` calls `x.__len__()`, `a == b` calls `a.__eq__(b)`, `print(x)` uses `x.__str__()`. Defining them makes your class feel like a built-in type. Java does similar things with `toString()`, `equals()` and `compareTo()`.",
        "method ที่ชื่อขึ้นต้นและลงท้ายด้วยขีดล่างคู่ เช่น `__init__` เรียกว่า **dunder** (double underscore) หรือ **magic** method เราแทบไม่เรียกมันเอง Python เรียกให้เมื่อเราใช้ syntax ในตัว: `len(x)` เรียก `x.__len__()`, `a == b` เรียก `a.__eq__(b)`, `print(x)` ใช้ `x.__str__()` การนิยามพวกนี้ทำให้ class ของเราใช้งานเหมือนชนิดในตัว Java ทำคล้ายๆ กันด้วย `toString()`, `equals()` และ `compareTo()`",
      )},
      { code: `class Vector:
    def __init__(self, x, y):
        self.x, self.y = x, y

    def __repr__(self):              # used by print, the REPL, debugging
        return f"Vector({self.x}, {self.y})"

    def __eq__(self, other):         # ==
        return (self.x, self.y) == (other.x, other.y)

    def __add__(self, other):        # +
        return Vector(self.x + other.x, self.y + other.y)

    def __lt__(self, other):         # <, also used by sorted() and heapq
        return (self.x, self.y) < (other.x, other.y)

    def __len__(self):               # len()
        return 2

v = Vector(1, 2) + Vector(3, 4)
print(v)                             # Vector(4, 6)
print(v == Vector(4, 6))             # True
print(sorted([Vector(2, 0), Vector(1, 5)]))  # [Vector(1, 5), Vector(2, 0)]
print(len(v))                        # 2` },
      { p: L(
        "`__repr__` should return an unambiguous description, ideally code that would recreate the object. `__str__` is an optional, friendlier version for end users; when it is missing, `print` falls back to `__repr__`. Without `__repr__`, printing an object shows something useless like `<__main__.Vector object at 0x10a3...>`.",
        "`__repr__` ควรคืนคำอธิบายที่ชัดเจนไม่กำกวม ถ้าเป็นไปได้ให้เป็นโค้ดที่สร้าง object นั้นขึ้นใหม่ได้ ส่วน `__str__` เป็นแบบที่อ่านง่ายสำหรับผู้ใช้ ใส่หรือไม่ก็ได้ ถ้าไม่มี `print` จะใช้ `__repr__` แทน ถ้าไม่มี `__repr__` การ print object จะได้อะไรที่ไม่มีประโยชน์ เช่น `<__main__.Vector object at 0x10a3...>`",
      )},
      { list: [
        L("`__len__`, `__getitem__`, `__contains__`, `__iter__`: make `len(x)`, `x[i]`, `v in x` and `for v in x` work.", "`__len__`, `__getitem__`, `__contains__`, `__iter__`: ทำให้ `len(x)`, `x[i]`, `v in x` และ `for v in x` ใช้ได้"),
        L("`__eq__`, `__lt__`, `__le__`, ...: comparisons. `__lt__` alone is enough for `sorted` and `heapq`.", "`__eq__`, `__lt__`, `__le__`, ...: การเปรียบเทียบ แค่ `__lt__` ตัวเดียวก็พอสำหรับ `sorted` และ `heapq`"),
        L("`__hash__`: needed to use the object as a dict key or in a set. Defining `__eq__` without `__hash__` makes instances unhashable.", "`__hash__`: จำเป็นถ้าจะใช้ object เป็น key ของ dict หรือใส่ใน set ถ้านิยาม `__eq__` โดยไม่มี `__hash__` instance จะ hash ไม่ได้"),
        L("`__add__`, `__mul__`, ...: arithmetic operators.", "`__add__`, `__mul__`, ...: operator ทางคณิตศาสตร์"),
      ]},
      { h: L("Inheritance and `super()`", "Inheritance และ `super()`") },
      { p: L(
        "`class Child(Parent):` makes `Child` inherit every method of `Parent`. A child can **override** a method by defining one with the same name, and can call the parent's version with `super()`. Python has no `private` keyword. By convention, a name starting with one underscore (`self._cache`) means 'internal, please don't touch from outside'.",
        "`class Child(Parent):` ทำให้ `Child` สืบทอดทุก method ของ `Parent` ตัวลูก **override** method ได้โดยนิยาม method ชื่อเดียวกัน และเรียกเวอร์ชันของตัวแม่ได้ด้วย `super()` Python ไม่มีคำว่า `private` ตามธรรมเนียม ชื่อที่ขึ้นต้นด้วยขีดล่างหนึ่งตัว (`self._cache`) หมายถึง 'ใช้ภายใน กรุณาอย่าแตะจากข้างนอก'",
      )},
      { code: `class Animal:
    def __init__(self, name):
        self.name = name
    def speak(self):
        return "..."
    def intro(self):
        return f"{self.name} says {self.speak()}"

class Dog(Animal):
    def __init__(self, name, breed):
        super().__init__(name)       # let Animal set up name
        self.breed = breed
    def speak(self):                 # override
        return "woof"

d = Dog("Rex", "lab")
print(d.intro())                     # Rex says woof
print(isinstance(d, Animal))         # True` },
      { h: L("Properties", "Property") },
      { p: L(
        "In Java you write `getX()` and `setX()` 'just in case'. In Python you start with a plain attribute. If you later need logic, add `@property`, and callers keep writing `obj.area` without brackets.",
        "ใน Java เราเขียน `getX()` และ `setX()` เผื่อไว้ก่อน แต่ใน Python ให้เริ่มจาก attribute ธรรมดา ถ้าภายหลังต้องมี logic ค่อยเพิ่ม `@property` และผู้เรียกยังเขียน `obj.area` แบบไม่มีวงเล็บได้เหมือนเดิม",
      )},
      { code: `class Square:
    def __init__(self, side):
        self.side = side

    @property
    def area(self):              # computed on access
        return self.side ** 2

sq = Square(3)
print(sq.area)                   # 9
sq.side = 4
print(sq.area)                   # 16` },
      { h: L("dataclass", "dataclass") },
      { p: L(
        "When a class mostly holds data, writing `__init__`, `__repr__` and `__eq__` by hand is repetitive. `@dataclass` generates them from a list of annotated fields. Fields with defaults must come after fields without. For a mutable default, use `field(default_factory=list)`, for the same reason as the mutable default trap.",
        "เมื่อ class ส่วนใหญ่มีไว้เก็บข้อมูล การเขียน `__init__`, `__repr__` และ `__eq__` เองซ้ำซาก `@dataclass` สร้างให้จากรายการ field ที่มี annotation field ที่มีค่า default ต้องอยู่หลัง field ที่ไม่มี ถ้าค่า default เป็น mutable ให้ใช้ `field(default_factory=list)` ด้วยเหตุผลเดียวกับกับดักค่า default ที่แก้ไขได้",
      )},
      { code: `from dataclasses import dataclass, field

@dataclass
class Point:
    x: int
    y: int = 0

@dataclass
class Team:
    name: str
    members: list[str] = field(default_factory=list)

p = Point(1)
print(p)                    # Point(x=1, y=0)
print(p == Point(1, 0))     # True
t = Team("core")
t.members.append("mook")
print(t)                    # Team(name='core', members=['mook'])
print(Team("other"))        # Team(name='other', members=[])` },
      { p: L(
        "Two options are especially useful. `order=True` adds `<`, `<=`, `>`, `>=` that compare fields in order, like tuples. `frozen=True` makes instances immutable, which also makes them hashable, so they can be dict keys or set members.",
        "มีสองตัวเลือกที่มีประโยชน์มาก `order=True` เพิ่ม `<`, `<=`, `>`, `>=` ที่เทียบ field ตามลำดับเหมือน tuple ส่วน `frozen=True` ทำให้ instance แก้ไขไม่ได้ ซึ่งทำให้ hash ได้ด้วย จึงใช้เป็น key ของ dict หรือสมาชิกของ set ได้",
      )},
      { code: `from dataclasses import dataclass

@dataclass(order=True, frozen=True)
class Task:
    priority: int
    name: str

tasks = [Task(2, "write"), Task(1, "plan"), Task(2, "test")]
print(min(tasks))                    # Task(priority=1, name='plan')
print(len({Task(1, "a"), Task(1, "a")}))   # 1
try:
    tasks[0].priority = 0
except Exception as e:
    print(type(e).__name__)          # FrozenInstanceError` },
      { h: L("Worked example: a linked-list node", "ตัวอย่างเต็ม: node ของ linked list") },
      { p: L(
        "LeetCode defines `ListNode` with `val` and `next`. Here is how to build a list from Python values, walk it, and reverse it in place. Reversing is a classic: keep three references (`prev`, `cur`, `nxt`) and turn each arrow around one at a time.",
        "LeetCode นิยาม `ListNode` ที่มี `val` และ `next` ด้านล่างแสดงวิธีสร้าง list จากค่าใน Python เดินผ่านมัน และกลับลำดับในที่เดิม การกลับลำดับเป็นโจทย์คลาสสิก: เก็บ reference สามตัว (`prev`, `cur`, `nxt`) แล้วกลับลูกศรทีละอัน",
      )},
      { code: `class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

def build(values):
    head = None
    for v in reversed(values):
        head = ListNode(v, head)
    return head

def to_list(head):
    out = []
    while head:
        out.append(head.val)
        head = head.next
    return out

def reverse(head):
    prev, cur = None, head
    while cur:
        nxt = cur.next      # remember the rest
        cur.next = prev     # turn the arrow around
        prev, cur = cur, nxt
    return prev

head = build([1, 2, 3])
print(to_list(head))           # [1, 2, 3]
print(to_list(reverse(head)))  # [3, 2, 1]` },
      { summary: [
        L("`__init__` sets up fields; every method takes `self` first; `obj.m()` means `Class.m(obj)`.", "`__init__` กำหนด field เริ่มต้น ทุก method รับ `self` เป็นตัวแรก และ `obj.m()` หมายถึง `Class.m(obj)`"),
        L("Class-body variables are shared by all instances; put mutable fields in `__init__`.", "ตัวแปรใน class body ถูกแชร์โดยทุก instance ให้วาง field ที่ mutable ไว้ใน `__init__`"),
        L("Dunder methods (`__repr__`, `__eq__`, `__lt__`, `__len__`, `__hash__`) connect your class to built-in syntax.", "dunder method (`__repr__`, `__eq__`, `__lt__`, `__len__`, `__hash__`) เชื่อม class ของเรากับ syntax ในตัว"),
        L("No private keyword: `_name` means internal. Use `@property` instead of getters.", "ไม่มีคำว่า private: `_name` หมายถึงใช้ภายใน และใช้ `@property` แทน getter"),
        L("`@dataclass` writes init/repr/eq; `order=True` adds comparisons, `frozen=True` makes it hashable.", "`@dataclass` เขียน init/repr/eq ให้ `order=True` เพิ่มการเปรียบเทียบ และ `frozen=True` ทำให้ hash ได้"),
      ]},
    ],
  },
  {
    section: objects,
    title: L("Exceptions & context managers", "Exception และ context manager"),
    blocks: [
      { p: L(
        "An **exception** is Python's way of saying 'something went wrong and I cannot continue here'. Instead of returning an error code, the code **raises** an exception, and it travels up through the callers until some code **catches** it. If nobody catches it, the program stops and prints a traceback. This lesson covers catching, raising, defining your own exceptions, and the `with` statement, which guarantees clean-up.",
        "**exception** คือวิธีที่ Python บอกว่า 'มีบางอย่างผิดพลาด และทำต่อตรงนี้ไม่ได้' แทนที่จะคืน error code โค้ดจะ **raise** exception แล้วมันจะเดินทางขึ้นไปผ่านผู้เรียกจนกว่าจะมีโค้ด **catch** มันไว้ ถ้าไม่มีใคร catch โปรแกรมจะหยุดและพิมพ์ traceback บทนี้สอนการ catch, การ raise, การสร้าง exception ของเราเอง และคำสั่ง `with` ซึ่งรับประกันว่าจะมีการเก็บกวาด",
      )},
      { h: L("Reading a traceback", "การอ่าน traceback") },
      { p: L(
        "A **traceback** is the error report Python prints when an exception is not caught. Read it from the **bottom up**: the last line names the exception type and message; the lines above show the chain of calls, with the line where it happened just above the message.",
        "**traceback** คือรายงาน error ที่ Python พิมพ์เมื่อ exception ไม่ถูก catch ให้อ่าน **จากล่างขึ้นบน**: บรรทัดสุดท้ายบอกชนิดของ exception และข้อความ บรรทัดด้านบนแสดงลำดับการเรียก โดยบรรทัดที่เกิดปัญหาอยู่เหนือข้อความพอดี",
      )},
      { code: `Traceback (most recent call last):
  File "app.py", line 5, in <module>
    print(average([]))
          ^^^^^^^^^^^
  File "app.py", line 2, in average
    return sum(nums) / len(nums)
           ~~~~~~~~~~^~~~~~~~~~~
ZeroDivisionError: division by zero`, lang: "text" },
      { h: L("try / except / else / finally", "try / except / else / finally") },
      { p: L(
        "Put code that might fail in `try`. Each `except SomeError:` handles one kind of exception; `as e` gives you the exception object. The optional `else` runs only if `try` raised nothing. The optional `finally` runs **always**, whether there was an exception or not, even if the block returns. It is the same structure as Java's `try/catch/finally`, with `else` added.",
        "ใส่โค้ดที่อาจล้มเหลวไว้ใน `try` แต่ละ `except SomeError:` จัดการ exception หนึ่งชนิด `as e` ให้ object ของ exception มา ส่วน `else` ที่ใส่หรือไม่ก็ได้ ทำงานเฉพาะเมื่อ `try` ไม่ raise อะไร และ `finally` ที่ใส่หรือไม่ก็ได้ ทำงาน **เสมอ** ไม่ว่าจะมี exception หรือไม่ แม้ block จะ return ไปแล้ว โครงสร้างเดียวกับ `try/catch/finally` ของ Java แต่มี `else` เพิ่มมา",
      )},
      { code: `def parse(text):
    try:
        n = int(text)
    except ValueError as e:
        print("bad input:", e)
        return None
    else:
        print("parsed", n)
        return n
    finally:
        print("finally runs for", repr(text))

parse("42")
parse("abc")

# Output:
# parsed 42
# finally runs for '42'
# bad input: invalid literal for int() with base 10: 'abc'
# finally runs for 'abc'` },
      { p: L(
        "Trace `parse(\"abc\")`: `int(\"abc\")` raises `ValueError`, so Python skips the rest of `try` and jumps to the matching `except`. It prints and reaches `return None`, but before the function actually returns, `finally` runs. For `parse(\"42\")`, nothing is raised, so `else` runs, and again `finally` runs before the return completes.",
        "ไล่ `parse(\"abc\")`: `int(\"abc\")` raise `ValueError` Python จึงข้ามส่วนที่เหลือของ `try` แล้วกระโดดไปที่ `except` ที่ตรงกัน พิมพ์ข้อความแล้วไปถึง `return None` แต่ก่อนที่ function จะ return จริง `finally` ทำงานก่อน ส่วน `parse(\"42\")` ไม่มีอะไรถูก raise `else` จึงทำงาน แล้ว `finally` ก็ทำงานก่อนการ return จะเสร็จเช่นกัน",
      )},
      { h: L("Common built-in exceptions", "exception ในตัวที่เจอบ่อย") },
      { code: `def show(f):
    try:
        f()
    except Exception as e:
        print(type(e).__name__, "-", e)

show(lambda: [1, 2][5])
show(lambda: {"a": 1}["b"])
show(lambda: int("x"))
show(lambda: "a" + 1)
show(lambda: 1 / 0)
show(lambda: None.upper())

# Output:
# IndexError - list index out of range
# KeyError - 'b'
# ValueError - invalid literal for int() with base 10: 'x'
# TypeError - can only concatenate str (not "int") to str
# ZeroDivisionError - division by zero
# AttributeError - 'NoneType' object has no attribute 'upper'` },
      { p: L(
        "The last one, `AttributeError: 'NoneType' object has no attribute ...`, is the Python version of Java's `NullPointerException`. It usually means a variable you thought held an object actually holds `None`, often because a function forgot to `return`.",
        "ตัวสุดท้าย `AttributeError: 'NoneType' object has no attribute ...` คือ `NullPointerException` ในแบบของ Python มักหมายความว่าตัวแปรที่คิดว่าเก็บ object อยู่ จริงๆ เก็บ `None` บ่อยครั้งเพราะ function ลืม `return`",
      )},
      { warn: L(
        "Never write a bare `except:` or a broad `except Exception:` that silently passes. It hides real bugs, including typos, and a bare `except:` even catches Ctrl+C. Catch the **specific** exception you expect, and let the others crash loudly.",
        "อย่าเขียน `except:` เปล่าๆ หรือ `except Exception:` แบบกว้างๆ แล้วปล่อยผ่านเงียบๆ มันซ่อนบั๊กจริง รวมถึงการพิมพ์ผิด และ `except:` เปล่าๆ ยัง catch การกด Ctrl+C ด้วย ให้ catch exception **ที่เจาะจง** ที่คาดว่าจะเกิด แล้วปล่อยให้ตัวอื่น crash ให้เห็นชัดๆ",
      )},
      { h: L("Raising exceptions and custom types", "การ raise exception และชนิดที่สร้างเอง") },
      { p: L(
        "Use `raise` to signal a problem yourself. Pick the closest built-in type: `ValueError` for a bad value, `TypeError` for a wrong type, `KeyError` or `IndexError` for missing items. For errors specific to your program, define a class that inherits from `Exception`. Catching a parent class also catches all its children.",
        "ใช้ `raise` เพื่อแจ้งปัญหาเอง เลือกชนิดในตัวที่ใกล้ที่สุด: `ValueError` สำหรับค่าที่ไม่ถูกต้อง `TypeError` สำหรับชนิดผิด `KeyError` หรือ `IndexError` สำหรับของที่หาไม่เจอ ถ้าเป็น error เฉพาะของโปรแกรมเรา ให้นิยาม class ที่สืบทอดจาก `Exception` การ catch class แม่จะ catch ลูกทั้งหมดด้วย",
      )},
      { code: `class InsufficientFunds(Exception):
    pass

def withdraw(balance, amount):
    if amount <= 0:
        raise ValueError(f"amount must be positive, got {amount}")
    if amount > balance:
        raise InsufficientFunds(f"need {amount - balance} more")
    return balance - amount

for amt in [30, -5, 500]:
    try:
        print(withdraw(100, amt))
    except (ValueError, InsufficientFunds) as e:
        print(type(e).__name__ + ":", e)

# Output:
# 70
# ValueError: amount must be positive, got -5
# InsufficientFunds: need 400 more` },
      { tip: L(
        "When you catch one exception and raise another, write `raise NewError(...) from e`. The traceback will then show both, with the original cause, which makes debugging much easier.",
        "เมื่อ catch exception หนึ่งแล้ว raise อีกตัว ให้เขียน `raise NewError(...) from e` traceback จะแสดงทั้งสองตัวพร้อมสาเหตุเดิม ทำให้ debug ง่ายขึ้นมาก",
      )},
      { h: L("EAFP versus LBYL", "EAFP กับ LBYL") },
      { p: L(
        "There are two styles for handling cases that might fail. **LBYL** (Look Before You Leap) checks first: `if key in d: ...`. **EAFP** (Easier to Ask Forgiveness than Permission) just tries and catches the failure. Python culture leans toward EAFP when failure is rare, because it avoids doing the check twice and avoids race conditions. Both are acceptable in interviews; `d.get(k, default)` is often cleaner than either.",
        "การจัดการกรณีที่อาจล้มเหลวมีสองแบบ **LBYL** (Look Before You Leap = ดูก่อนกระโดด) เช็กก่อน: `if key in d: ...` ส่วน **EAFP** (Easier to Ask Forgiveness than Permission = ขอโทษทีหลังง่ายกว่าขออนุญาต) ลองทำเลยแล้ว catch เมื่อล้มเหลว วัฒนธรรม Python เอนไปทาง EAFP เมื่อความล้มเหลวเกิดไม่บ่อย เพราะไม่ต้องเช็กซ้ำสองรอบและเลี่ยง race condition ได้ ตอนสัมภาษณ์ใช้ได้ทั้งสองแบบ และ `d.get(k, default)` มักสะอาดกว่าทั้งสองแบบ",
      )},
      { code: `d = {"a": 1}

# LBYL
if "b" in d:
    value = d["b"]
else:
    value = 0

# EAFP
try:
    value = d["b"]
except KeyError:
    value = 0

# usually best for dicts
value = d.get("b", 0)
print(value)          # 0` },
      { h: L("The `with` statement", "คำสั่ง `with`") },
      { p: L(
        "Some resources must be released after use: open files, network connections, locks, database sessions. Forgetting to close them leaks resources, and an exception halfway through makes forgetting easy. The `with` statement solves this. `with open(path) as f:` opens the file, runs the block, and closes the file when the block ends, **even if an exception is raised inside**. Java's try-with-resources is the same idea.",
        "ทรัพยากรบางอย่างต้องคืนหลังใช้เสร็จ เช่น ไฟล์ที่เปิดอยู่ การเชื่อมต่อเครือข่าย lock และ session ของฐานข้อมูล การลืมปิดทำให้ทรัพยากรรั่ว และ exception ที่เกิดกลางทางทำให้ลืมได้ง่าย คำสั่ง `with` แก้ปัญหานี้ `with open(path) as f:` เปิดไฟล์ รัน block แล้วปิดไฟล์เมื่อ block จบ **แม้จะมี exception ถูก raise ข้างใน** try-with-resources ของ Java เป็นแนวคิดเดียวกัน",
      )},
      { p: L(
        "An object that works with `with` is called a **context manager**. It has two dunder methods: `__enter__` runs at the start (its return value goes into the `as` name), and `__exit__` runs at the end, always. You can write your own as a class, or more simply as a generator with `@contextmanager`: code before `yield` is the setup, code after `yield` (in `finally`) is the clean-up.",
        "object ที่ใช้กับ `with` ได้เรียกว่า **context manager** มันมี dunder method สองตัว: `__enter__` ทำงานตอนเริ่ม (ค่าที่คืนจะไปอยู่ในชื่อหลัง `as`) และ `__exit__` ทำงานตอนจบเสมอ เราเขียนเองได้ทั้งแบบ class หรือแบบที่ง่ายกว่าคือ generator กับ `@contextmanager`: โค้ดก่อน `yield` คือการเตรียม โค้ดหลัง `yield` (ใน `finally`) คือการเก็บกวาด",
      )},
      { code: `from contextlib import contextmanager
import time

class Timer:
    def __enter__(self):
        print("enter")
        return self
    def __exit__(self, exc_type, exc, tb):
        print("exit, error was", exc_type.__name__ if exc_type else None)
        return False               # False: don't swallow the exception

@contextmanager
def tag(name):
    print(f"<{name}>")
    try:
        yield
    finally:
        print(f"</{name}>")

with Timer() as t:
    print("working")

try:
    with tag("b"):
        raise ValueError("boom")
except ValueError:
    print("caught outside")

# Output:
# enter
# working
# exit, error was None
# <b>
# </b>
# caught outside` },
      { summary: [
        L("Read tracebacks from the bottom: the last line names the exception.", "อ่าน traceback จากล่างขึ้นบน: บรรทัดสุดท้ายบอกชื่อ exception"),
        L("`try`/`except` catches, `else` runs on success, `finally` always runs.", "`try`/`except` ใช้ catch, `else` ทำงานเมื่อสำเร็จ และ `finally` ทำงานเสมอ"),
        L("Catch specific exceptions; never a silent bare `except:`.", "catch exception ที่เจาะจง อย่าใช้ `except:` เปล่าๆ แบบเงียบๆ"),
        L("`raise ValueError(...)`; custom errors subclass `Exception`; use `raise ... from e` to keep the cause.", "`raise ValueError(...)` error ที่สร้างเองให้สืบทอด `Exception` และใช้ `raise ... from e` เพื่อเก็บสาเหตุเดิม"),
        L("`with` guarantees clean-up via `__enter__`/`__exit__`; `@contextmanager` is the short way to write one.", "`with` รับประกันการเก็บกวาดผ่าน `__enter__`/`__exit__` และ `@contextmanager` เป็นวิธีเขียนแบบสั้น"),
      ]},
    ],
  },
  {
    section: toolkit,
    title: L("collections & heapq", "collections และ heapq"),
    blocks: [
      { p: L(
        "Python's standard library comes with every installation, so you can use it in any interview without asking. Four tools from it cover most interview data structures: `Counter`, `defaultdict` and `deque` from the `collections` module, and the heap functions in `heapq`. Each one replaces several lines of manual code, which leaves you more time for the algorithm itself.",
        "standard library ของ Python มากับทุกการติดตั้ง จึงใช้ได้ในทุกการสัมภาษณ์โดยไม่ต้องขออนุญาต มีเครื่องมือสี่ตัวที่ครอบคลุม data structure ที่ใช้สัมภาษณ์เกือบทั้งหมด: `Counter`, `defaultdict` และ `deque` จากโมดูล `collections` และ function heap ใน `heapq` แต่ละตัวแทนโค้ดที่ต้องเขียนเองได้หลายบรรทัด ทำให้มีเวลาเหลือไปคิด algorithm มากขึ้น",
      )},
      { h: L("Counter: counting made short", "Counter: การนับแบบสั้น") },
      { p: L(
        "`Counter` is a dict subclass that maps each item to how many times it appears. Give it any iterable and it counts for you. Reading a missing key returns `0` instead of raising `KeyError`. `most_common(k)` returns the `k` most frequent `(item, count)` pairs, sorted from most to least.",
        "`Counter` คือ dict ชนิดพิเศษที่จับคู่แต่ละค่ากับจำนวนครั้งที่ปรากฏ ส่ง iterable อะไรก็ได้เข้าไปแล้วมันจะนับให้ การอ่าน key ที่ไม่มีจะได้ `0` แทนการเกิด `KeyError` ส่วน `most_common(k)` คืนคู่ `(item, count)` ที่เจอบ่อยที่สุด `k` คู่ เรียงจากมากไปน้อย",
      )},
      { code: `from collections import Counter

c = Counter("banana")
print(c)                         # Counter({'a': 3, 'n': 2, 'b': 1})
print(c["a"], c["z"])            # 3 0
print(c.most_common(2))          # [('a', 3), ('n', 2)]
c["z"] += 1                      # works even though z was missing
print(c["z"])                    # 1

print(Counter("listen") == Counter("silent"))   # True
need = Counter("aab")
have = Counter("abcab")
print(need - have)               # Counter()
print(Counter(["x", "y", "x"]) + Counter(["x"]))  # Counter({'x': 3, 'y': 1})` },
      { p: L(
        "Comparing two Counters is an O(n) **anagram** check: two words are anagrams if they contain the same letters the same number of times. Subtraction keeps only positive counts, so `need - have` being empty means `have` contains everything `need` asks for. That is the core test in 'ransom note' and many sliding-window problems.",
        "การเทียบ Counter สองตัวคือการเช็ก **anagram** ใน O(n): สองคำเป็น anagram กันถ้ามีตัวอักษรเหมือนกันด้วยจำนวนเท่ากัน การลบเก็บเฉพาะจำนวนที่เป็นบวก ดังนั้นถ้า `need - have` ว่าง หมายความว่า `have` มีทุกอย่างที่ `need` ต้องการ นี่คือการทดสอบหลักในโจทย์ 'ransom note' และโจทย์ sliding window หลายข้อ",
      )},
      { h: L("defaultdict: no more missing keys", "defaultdict: ไม่ต้องกังวลเรื่อง key ที่ไม่มี") },
      { p: L(
        "`defaultdict(factory)` is a dict that, when you read a missing key, calls `factory()` to create a starting value, stores it, and returns it. `defaultdict(int)` starts missing keys at `0` (because `int()` is 0), `defaultdict(list)` at `[]`, and `defaultdict(set)` at `set()`. Note that you pass the type itself, without brackets.",
        "`defaultdict(factory)` คือ dict ที่เมื่ออ่าน key ที่ไม่มี จะเรียก `factory()` เพื่อสร้างค่าเริ่มต้น เก็บไว้ แล้วคืนค่านั้น `defaultdict(int)` ให้ key ที่ไม่มีเริ่มที่ `0` (เพราะ `int()` คือ 0) `defaultdict(list)` เริ่มที่ `[]` และ `defaultdict(set)` เริ่มที่ `set()` สังเกตว่าเราส่งตัวชนิดเองโดยไม่ใส่วงเล็บ",
      )},
      { code: `from collections import defaultdict

edges = [(1, 2), (1, 3), (2, 3)]
graph = defaultdict(list)
for u, v in edges:
    graph[u].append(v)        # no need to check if u exists
    graph[v].append(u)        # undirected
print(dict(graph))            # {1: [2, 3], 2: [1, 3], 3: [1, 2]}

by_len = defaultdict(list)
for w in ["hi", "yo", "hey"]:
    by_len[len(w)].append(w)
print(dict(by_len))           # {2: ['hi', 'yo'], 3: ['hey']}

d = defaultdict(int)
print(d["missing"])           # 0
print("missing" in d)         # True` },
      { warn: L(
        "Just **reading** `d[key]` on a defaultdict inserts the key. That can surprise you: checking `graph[node]` for a node with no edges adds an empty entry, and changes `len(graph)`. Use `key in d` or `d.get(key)` when you only want to look.",
        "แค่ **อ่าน** `d[key]` บน defaultdict ก็เป็นการเพิ่ม key แล้ว ซึ่งอาจทำให้แปลกใจ: การเช็ก `graph[node]` ของ node ที่ไม่มี edge จะเพิ่มรายการว่างและทำให้ `len(graph)` เปลี่ยน ถ้าแค่อยากดูให้ใช้ `key in d` หรือ `d.get(key)`",
      )},
      { h: L("deque: a fast queue", "deque: queue ที่เร็ว") },
      { p: L(
        "`deque` (say 'deck', short for double-ended queue) supports O(1) adding and removing at **both** ends. A list is O(1) only at the end; `list.pop(0)` shifts every item, which is O(n). So BFS, sliding window maximum and any queue should use a deque. `deque(maxlen=k)` keeps only the last `k` items, dropping old ones automatically.",
        "`deque` (อ่านว่า 'เด็ค' ย่อจาก double-ended queue) เพิ่มและลบได้ใน O(1) ที่ **ทั้งสองฝั่ง** list เป็น O(1) แค่ที่ท้าย ส่วน `list.pop(0)` ต้องขยับทุกตัว จึงเป็น O(n) ดังนั้น BFS, sliding window maximum และ queue ทุกแบบควรใช้ deque และ `deque(maxlen=k)` เก็บแค่ `k` ตัวล่าสุด โดยทิ้งตัวเก่าให้อัตโนมัติ",
      )},
      { code: `from collections import deque

q = deque([1, 2, 3])
q.append(4)            # right end
q.appendleft(0)        # left end
print(q)               # deque([0, 1, 2, 3, 4])
print(q.popleft(), q.pop())   # 0 4
print(q[0], q[-1])     # 1 3

last3 = deque(maxlen=3)
for x in range(6):
    last3.append(x)
print(list(last3))     # [3, 4, 5]` },
      { h: L("Worked example: BFS on a grid", "ตัวอย่างเต็ม: BFS บน grid") },
      { p: L(
        "**BFS** (breadth-first search) explores a graph level by level, so it finds the shortest path in an unweighted grid. Put the start in a queue; repeatedly take the oldest cell from the front, and add its unvisited neighbours to the back with distance + 1. Mark cells as seen **when you add them**, not when you pop them, so no cell is queued twice.",
        "**BFS** (breadth-first search) สำรวจ graph ทีละชั้น จึงหาเส้นทางที่สั้นที่สุดใน grid ที่ไม่มีน้ำหนักได้ ใส่จุดเริ่มต้นลงใน queue แล้วทำซ้ำ: เอาช่องที่เก่าที่สุดออกจากด้านหน้า และเพิ่มเพื่อนบ้านที่ยังไม่เคยไปลงด้านหลังพร้อมระยะ + 1 ให้ทำเครื่องหมายว่าเจอแล้ว **ตอนเพิ่มเข้า queue** ไม่ใช่ตอน pop เพื่อไม่ให้ช่องใดถูกใส่ queue สองครั้ง",
      )},
      { code: `from collections import deque

def shortest(grid):
    rows, cols = len(grid), len(grid[0])
    q = deque([(0, 0, 0)])            # (row, col, distance)
    seen = {(0, 0)}
    while q:
        r, c, d = q.popleft()
        if (r, c) == (rows - 1, cols - 1):
            return d
        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            nr, nc = r + dr, c + dc
            if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] == 0 \\
                    and (nr, nc) not in seen:
                seen.add((nr, nc))
                q.append((nr, nc, d + 1))
    return -1

grid = [[0, 0, 0],
        [1, 1, 0],
        [0, 0, 0]]
print(shortest(grid))     # 4` },
      { h: L("heapq: always get the smallest", "heapq: ได้ค่าที่น้อยที่สุดเสมอ") },
      { p: L(
        "A **heap** is a structure that always lets you see the smallest item in O(1), and add or remove items in O(log n). It is the tool for 'top k', 'k-th largest', merging sorted lists, scheduling and Dijkstra. Python's `heapq` is not a class; it is a set of functions that treat a plain list as a **min-heap**. Java's equivalent is `PriorityQueue`.",
        "**heap** คือโครงสร้างที่ให้เราเห็นค่าที่น้อยที่สุดได้ใน O(1) และเพิ่มหรือลบได้ใน O(log n) เป็นเครื่องมือสำหรับ 'top k', 'ค่าที่มากเป็นอันดับ k', การรวม list ที่เรียงแล้ว, การจัดตาราง และ Dijkstra `heapq` ของ Python ไม่ใช่ class แต่เป็นชุด function ที่ใช้ list ธรรมดาเป็น **min-heap** ใน Java ตัวที่เทียบเท่าคือ `PriorityQueue`",
      )},
      { code: `import heapq

h = []
for x in [5, 1, 8, 3]:
    heapq.heappush(h, x)
print(h[0])                 # 1
print(heapq.heappop(h))     # 1
print(heapq.heappop(h))     # 3

nums = [9, 4, 7, 1]
heapq.heapify(nums)         # O(n), in place
print(nums[0])              # 1
print(heapq.nlargest(2, [9, 4, 7, 1]))   # [9, 7]
print(heapq.nsmallest(2, [9, 4, 7, 1]))  # [1, 4]` },
      { p: L(
        "`h[0]` is always the smallest item, but the rest of the list is **not** sorted; it is only arranged so the heap rules hold. Never index into a heap beyond `h[0]` expecting order.",
        "`h[0]` คือค่าที่น้อยที่สุดเสมอ แต่ส่วนที่เหลือของ list **ไม่ได้** เรียงลำดับ มันถูกจัดแค่ให้ตรงกับกฎของ heap อย่าใช้ index อื่นนอกจาก `h[0]` แล้วคาดหวังว่าจะมีลำดับ",
      )},
      { h: L("Max-heaps and tuples", "Max-heap และ tuple") },
      { p: L(
        "`heapq` has no max-heap. The standard trick is to push **negated** values: the smallest negative is the largest original. Negate again when you pop. To attach data to a priority, push a tuple `(priority, item)`: tuples compare by the first element, then the second on ties. If items themselves can't be compared (dicts, custom objects), add a counter as a tie-breaker in the middle.",
        "`heapq` ไม่มี max-heap เทคนิคมาตรฐานคือ push ค่า **ติดลบ** ค่าลบที่น้อยที่สุดคือค่าเดิมที่มากที่สุด แล้วกลับเครื่องหมายอีกครั้งตอน pop ถ้าจะผูกข้อมูลกับ priority ให้ push tuple `(priority, item)` tuple เปรียบเทียบตัวแรกก่อน ถ้าเท่ากันค่อยเทียบตัวที่สอง ถ้าตัว item เองเปรียบเทียบไม่ได้ (dict หรือ object ที่สร้างเอง) ให้ใส่ตัวนับเป็นตัวตัดสินไว้ตรงกลาง",
      )},
      { code: `import heapq
from itertools import count

maxh = []
for x in [5, 1, 8]:
    heapq.heappush(maxh, -x)
print(-heapq.heappop(maxh))     # 8

tasks = []
heapq.heappush(tasks, (2, "write"))
heapq.heappush(tasks, (1, "plan"))
heapq.heappush(tasks, (2, "test"))
print([heapq.heappop(tasks) for _ in range(3)])
# [(1, 'plan'), (2, 'test'), (2, 'write')]

tie = count()
jobs = []
heapq.heappush(jobs, (1, next(tie), {"id": "a"}))
heapq.heappush(jobs, (1, next(tie), {"id": "b"}))   # dicts never compared
print(heapq.heappop(jobs)[2])   # {'id': 'a'}` },
      { h: L("Worked example: k-th largest", "ตัวอย่างเต็ม: ค่าที่มากเป็นอันดับ k") },
      { p: L(
        "To find the k-th largest number, keep a min-heap of size `k` holding the `k` largest numbers seen so far. When it grows past `k`, pop the smallest. At the end, the smallest of the top `k`, `h[0]`, is the answer. This takes O(n log k) time and O(k) memory, better than sorting when `k` is small.",
        "ถ้าจะหาค่าที่มากเป็นอันดับ k ให้เก็บ min-heap ขนาด `k` ที่มี `k` ค่าที่มากที่สุดที่เจอมาจนถึงตอนนี้ เมื่อขนาดเกิน `k` ให้ pop ตัวที่น้อยที่สุดออก ตอนจบ ค่าที่น้อยที่สุดใน top `k` คือ `h[0]` ซึ่งเป็นคำตอบ ใช้เวลา O(n log k) และ memory O(k) ดีกว่าการ sort เมื่อ `k` มีค่าน้อย",
      )},
      { code: `import heapq

def kth_largest(nums, k):
    h = []
    for n in nums:
        heapq.heappush(h, n)
        if len(h) > k:
            heapq.heappop(h)      # drop the smallest
    return h[0]

print(kth_largest([3, 2, 1, 5, 6, 4], 2))   # 5` },
      { summary: [
        L("`Counter` counts any iterable; missing keys are 0; `most_common(k)` gives the top k.", "`Counter` นับ iterable อะไรก็ได้ key ที่ไม่มีได้ 0 และ `most_common(k)` ให้ k อันดับแรก"),
        L("`defaultdict(list/int/set)` creates missing keys on access, even on a read.", "`defaultdict(list/int/set)` สร้าง key ที่ไม่มีเมื่อเข้าถึง แม้แค่การอ่าน"),
        L("`deque` is O(1) at both ends: use it for every queue and BFS.", "`deque` เป็น O(1) ทั้งสองฝั่ง ใช้กับทุก queue และ BFS"),
        L("`heapq` is a min-heap on a list: `h[0]` peeks, push/pop are O(log n), `heapify` is O(n).", "`heapq` คือ min-heap บน list: `h[0]` ดูค่าน้อยสุด push/pop เป็น O(log n) และ `heapify` เป็น O(n)"),
        L("Max-heap: push `-x`. Priorities: push tuples; add a counter as a tie-breaker.", "max-heap: push `-x` ส่วน priority: push tuple และเพิ่มตัวนับเป็นตัวตัดสินเมื่อเท่ากัน"),
      ]},
    ],
  },
  {
    section: toolkit,
    title: L("bisect, itertools, functools & math", "bisect, itertools, functools และ math"),
    blocks: [
      { p: L(
        "This lesson covers four more modules that save time in interviews. `bisect` does binary search for you. `itertools` generates permutations, combinations, running totals and more. `functools` gives you memoisation for dynamic programming. `math` has the number helpers you would otherwise write by hand.",
        "บทนี้สอนอีกสี่โมดูลที่ช่วยประหยัดเวลาตอนสัมภาษณ์ `bisect` ทำ binary search ให้ `itertools` สร้าง permutation, combination, ผลรวมสะสม และอื่นๆ `functools` ให้ memoisation สำหรับ dynamic programming และ `math` มี function เกี่ยวกับตัวเลขที่ไม่ต้องเขียนเอง",
      )},
      { h: L("bisect: binary search on a sorted list", "bisect: binary search บน list ที่เรียงแล้ว") },
      { p: L(
        "On a **sorted** list, `bisect_left(xs, x)` returns the first index where `x` could be inserted while keeping the list sorted, in O(log n). If `x` is already present, that is the index of its **first** occurrence. `bisect_right(xs, x)` returns the index just **after** the last occurrence. The difference `right - left` is how many times `x` appears.",
        "บน list ที่ **เรียงแล้ว** `bisect_left(xs, x)` คืน index แรกที่ใส่ `x` ได้โดยที่ list ยังเรียงอยู่ ใช้เวลา O(log n) ถ้า `x` มีอยู่แล้ว นั่นคือ index ของตัว **แรก** ส่วน `bisect_right(xs, x)` คืน index ที่อยู่ **ถัดจาก** ตัวสุดท้าย ผลต่าง `right - left` คือจำนวนครั้งที่ `x` ปรากฏ",
      )},
      { code: `from bisect import bisect_left, bisect_right, insort

xs = [1, 3, 3, 3, 7]
print(bisect_left(xs, 3))    # 1
print(bisect_right(xs, 3))   # 4
print(bisect_left(xs, 5))    # 4
print(bisect_left(xs, 100))  # 5

def contains(xs, x):
    i = bisect_left(xs, x)
    return i < len(xs) and xs[i] == x

print(contains(xs, 7), contains(xs, 4))   # True False
insort(xs, 4)                # insert and keep it sorted
print(xs)                    # [1, 3, 3, 3, 4, 7]` },
      { p: L(
        "`bisect_left(xs, 5)` returns 4: 5 is not in the list, and index 4 (where 7 is) is where 5 would go. That is why `contains` must also check `xs[i] == x`. Since Python 3.10, the functions accept `key=` too. Note that `insort` finds the spot in O(log n) but inserting into a list still shifts items, O(n).",
        "`bisect_left(xs, 5)` คืน 4: ไม่มี 5 ใน list และ index 4 (ที่ 7 อยู่) คือที่ที่ 5 ควรจะอยู่ นี่คือเหตุผลที่ `contains` ต้องเช็ก `xs[i] == x` ด้วย ตั้งแต่ Python 3.10 function เหล่านี้รับ `key=` ได้ด้วย และสังเกตว่า `insort` หาตำแหน่งได้ใน O(log n) แต่การ insert ลง list ยังต้องขยับตัวอื่น ซึ่งเป็น O(n)",
      )},
      { tip: L(
        "Interviewers may ask you to write binary search yourself. Learn the loop (`lo, hi = 0, len(xs)`, `while lo < hi`, `mid = (lo + hi) // 2`), then mention `bisect` as the production choice. Showing both is a good signal.",
        "ผู้สัมภาษณ์อาจขอให้เขียน binary search เอง ให้จำลูป (`lo, hi = 0, len(xs)`, `while lo < hi`, `mid = (lo + hi) // 2`) แล้วบอกว่า `bisect` คือตัวที่ใช้ในงานจริง การแสดงได้ทั้งสองแบบเป็นสัญญาณที่ดี",
      )},
      { h: L("itertools: combinatorics and more", "itertools: การจัดหมู่และอื่นๆ") },
      { p: L(
        "`itertools` returns lazy iterators, so wrap them in `list()` to see the values. **Permutations** are orderings (order matters), **combinations** are selections (order does not matter), and **product** is every pairing, like nested loops. These are great for brute-force checks and for testing your clever solution against a slow but obviously correct one.",
        "`itertools` คืน iterator แบบ lazy จึงต้องครอบด้วย `list()` เพื่อดูค่า **permutation** คือการเรียงลำดับ (ลำดับมีผล) **combination** คือการเลือก (ลำดับไม่มีผล) และ **product** คือการจับคู่ทุกแบบเหมือนลูปซ้อน เหมาะกับการเช็กแบบ brute force และใช้ทดสอบคำตอบที่ฉลาดของเราเทียบกับคำตอบที่ช้าแต่ถูกแน่นอน",
      )},
      { code: `from itertools import permutations, combinations, product, accumulate, chain

print(list(permutations([1, 2, 3], 2)))
# [(1, 2), (1, 3), (2, 1), (2, 3), (3, 1), (3, 2)]
print(list(combinations([1, 2, 3], 2)))
# [(1, 2), (1, 3), (2, 3)]
print(list(product("ab", [0, 1])))
# [('a', 0), ('a', 1), ('b', 0), ('b', 1)]
print(list(accumulate([1, 2, 3, 4])))
# [1, 3, 6, 10]
print(list(chain([1, 2], [3], [4, 5])))
# [1, 2, 3, 4, 5]` },
      { p: L(
        "`accumulate` gives running totals, which is the **prefix sum** array used in range-sum problems: the sum of `nums[i:j]` is `prefix[j] - prefix[i]` when the prefix list starts with 0. `accumulate(nums, initial=0)` gives exactly that list. `chain` joins several iterables end to end without copying them.",
        "`accumulate` ให้ผลรวมสะสม ซึ่งคือ array **prefix sum** ที่ใช้ในโจทย์ผลรวมช่วง: ผลรวมของ `nums[i:j]` คือ `prefix[j] - prefix[i]` เมื่อ prefix เริ่มด้วย 0 `accumulate(nums, initial=0)` ให้ list นั้นพอดี ส่วน `chain` ต่อ iterable หลายตัวเข้าด้วยกันโดยไม่ copy",
      )},
      { code: `from itertools import accumulate, groupby

nums = [2, 4, 1, 3]
prefix = list(accumulate(nums, initial=0))
print(prefix)                   # [0, 2, 6, 7, 10]
i, j = 1, 3
print(prefix[j] - prefix[i])    # 5

s = "aaabccdd"
print([(ch, len(list(g))) for ch, g in groupby(s)])
# [('a', 3), ('b', 1), ('c', 2), ('d', 2)]` },
      { warn: L(
        "`groupby` only groups **consecutive** equal items. `groupby(\"abab\")` gives four groups, not two. Sort first if you want all equal items together, or use a `Counter` / `defaultdict` instead.",
        "`groupby` จัดกลุ่มเฉพาะตัวที่เท่ากันและ **อยู่ติดกัน** `groupby(\"abab\")` ได้สี่กลุ่ม ไม่ใช่สอง ถ้าต้องการให้ตัวที่เท่ากันทั้งหมดอยู่กลุ่มเดียวกัน ให้ sort ก่อน หรือใช้ `Counter` / `defaultdict` แทน",
      )},
      { h: L("functools: memoisation for DP", "functools: memoisation สำหรับ DP") },
      { p: L(
        "**Memoisation** means remembering the result of a function call so the same call is never computed twice. Many dynamic programming problems start as a plain recursive function that repeats work. Adding `@cache` (Python 3.9+) stores results in a dict keyed by the arguments. `@lru_cache(maxsize=None)` is the older spelling that does the same thing.",
        "**Memoisation** หมายถึงการจำผลลัพธ์ของการเรียก function เพื่อไม่ให้การเรียกแบบเดิมถูกคำนวณซ้ำ โจทย์ dynamic programming หลายข้อเริ่มจาก function recursive ธรรมดาที่ทำงานซ้ำ การใส่ `@cache` (Python 3.9 ขึ้นไป) จะเก็บผลลัพธ์ไว้ใน dict ที่ใช้ argument เป็น key ส่วน `@lru_cache(maxsize=None)` เป็นชื่อแบบเก่าที่ทำงานเหมือนกัน",
      )},
      { code: `from functools import cache

calls = 0

@cache
def fib(n):
    global calls
    calls += 1
    return n if n < 2 else fib(n - 1) + fib(n - 2)

print(fib(80))          # 23416728348467685
print(calls)            # 81` },
      { p: L(
        "Why only 81 calls? Without the cache, `fib(80)` would call `fib(79)` and `fib(78)`, each of which calls two more, and so on: roughly 2^80 calls, which would take years. With the cache, each `fib(k)` for k = 0..80 is computed once and every later request is a dict lookup. Exponential time becomes linear.",
        "ทำไมเรียกแค่ 81 ครั้ง? ถ้าไม่มี cache `fib(80)` จะเรียก `fib(79)` และ `fib(78)` ซึ่งแต่ละตัวเรียกต่ออีกสองตัวไปเรื่อยๆ ประมาณ 2^80 ครั้ง ซึ่งใช้เวลาหลายปี เมื่อมี cache `fib(k)` สำหรับ k = 0..80 ถูกคำนวณครั้งเดียว และการขอครั้งต่อๆ ไปเป็นแค่การค้นใน dict เวลาแบบ exponential จึงกลายเป็น linear",
      )},
      { code: `from functools import cache

def unique_paths(rows, cols):
    @cache
    def go(r, c):                     # number of paths from (r, c) to the end
        if r == rows - 1 or c == cols - 1:
            return 1
        return go(r + 1, c) + go(r, c + 1)
    return go(0, 0)

print(unique_paths(3, 7))   # 28` },
      { warn: L(
        "Arguments of a cached function must be **hashable**. Passing a list raises `TypeError: unhashable type: 'list'`. Pass a tuple, or keep the list outside and pass only indexes, as `go(r, c)` does above.",
        "argument ของ function ที่ cache ต้อง **hashable** การส่ง list จะเกิด `TypeError: unhashable type: 'list'` ให้ส่ง tuple หรือเก็บ list ไว้ข้างนอกแล้วส่งแค่ index อย่างที่ `go(r, c)` ทำด้านบน",
      )},
      { h: L("Small helpers in functools and math", "helper เล็กๆ ใน functools และ math") },
      { code: `import math
from functools import reduce
import operator

print(reduce(operator.mul, [1, 2, 3, 4]))  # 24
print(math.prod([1, 2, 3, 4]))             # 24
print(math.gcd(12, 18), math.lcm(4, 6))    # 6 12
print(math.isqrt(17))                      # 4
print(math.comb(5, 2), math.perm(5, 2))    # 10 20
print(math.ceil(7 / 2), math.floor(-3.5))  # 4 -4
print(math.inf > 10**100)                  # True` },
      { p: L(
        "`reduce(f, xs)` folds a list into one value by applying `f` to a running result and each next item; `math.prod` is the clearer choice for products. `math.isqrt` is the integer square root, exact even for huge numbers. `math.comb(n, k)` is 'n choose k'. `math.inf` is the same as `float(\"inf\")`.",
        "`reduce(f, xs)` พับ list ให้เหลือค่าเดียวโดยเรียก `f` กับผลลัพธ์สะสมและตัวถัดไปทีละตัว แต่ถ้าเป็นผลคูณ `math.prod` อ่านง่ายกว่า `math.isqrt` คือรากที่สองแบบจำนวนเต็มที่แม่นยำแม้กับตัวเลขขนาดใหญ่ `math.comb(n, k)` คือ 'n เลือก k' และ `math.inf` เหมือนกับ `float(\"inf\")`",
      )},
      { summary: [
        L("`bisect_left`/`bisect_right` binary-search a sorted list in O(log n); check `xs[i] == x` for membership.", "`bisect_left`/`bisect_right` ทำ binary search บน list ที่เรียงแล้วใน O(log n) และต้องเช็ก `xs[i] == x` เมื่อจะดูว่ามีค่าไหม"),
        L("`permutations`, `combinations`, `product` for brute force; `accumulate(nums, initial=0)` for prefix sums.", "`permutations`, `combinations`, `product` สำหรับ brute force และ `accumulate(nums, initial=0)` สำหรับ prefix sum"),
        L("`groupby` groups only consecutive items.", "`groupby` จัดกลุ่มเฉพาะตัวที่อยู่ติดกัน"),
        L("`@cache` turns exponential recursion into top-down DP; arguments must be hashable.", "`@cache` เปลี่ยน recursion แบบ exponential เป็น DP แบบ top-down และ argument ต้อง hashable"),
        L("`math.gcd`, `isqrt`, `comb`, `prod`, `inf` save you from writing helpers.", "`math.gcd`, `isqrt`, `comb`, `prod`, `inf` ช่วยให้ไม่ต้องเขียน helper เอง"),
      ]},
    ],
  },
  {
    section: toolkit,
    title: L("Sorting with keys", "การ sort ด้วย key"),
    blocks: [
      { p: L(
        "Sorting is the first step of many solutions: intervals, meeting rooms, greedy choices, two pointers. Java makes you write a `Comparator` that compares two items and returns -1, 0 or 1. Python usually asks for something simpler: a **key function** that turns **one** item into the value to sort by. This lesson shows how keys work, how to sort by several things, and what to do when a key is not enough.",
        "การ sort คือขั้นแรกของหลายคำตอบ: interval, meeting room, การเลือกแบบ greedy, two pointers Java ให้เราเขียน `Comparator` ที่เทียบของสองชิ้นแล้วคืน -1, 0 หรือ 1 แต่ Python มักขอสิ่งที่ง่ายกว่า: **key function** ที่แปลงของ **หนึ่ง** ชิ้นให้เป็นค่าที่จะใช้เรียง บทนี้แสดงว่า key ทำงานอย่างไร การ sort ตามหลายเงื่อนไข และทำอย่างไรเมื่อ key อย่างเดียวไม่พอ",
      )},
      { h: L("How a key function works", "key function ทำงานอย่างไร") },
      { p: L(
        "`sorted(items, key=f)` calls `f` once on every item, then sorts the items by those results. The items themselves are not changed; only their order is. The key can be a built-in like `len` or `str.lower`, or a lambda.",
        "`sorted(items, key=f)` เรียก `f` หนึ่งครั้งกับทุกชิ้น แล้วเรียงของตามผลลัพธ์เหล่านั้น ตัวของเองไม่ถูกเปลี่ยน มีแค่ลำดับที่เปลี่ยน key จะเป็น built-in เช่น `len` หรือ `str.lower` หรือเป็น lambda ก็ได้",
      )},
      { code: `words = ["banana", "Kiwi", "fig", "apple"]
print(sorted(words))                    # ['Kiwi', 'apple', 'banana', 'fig']
print(sorted(words, key=str.lower))     # ['apple', 'banana', 'fig', 'Kiwi']
print(sorted(words, key=len))           # ['fig', 'Kiwi', 'apple', 'banana']
print(sorted(words, key=len, reverse=True))  # ['banana', 'apple', 'Kiwi', 'fig']` },
      { p: L(
        "Look at the first line: uppercase `K` comes before lowercase letters because of code points. `key=str.lower` compares lowercase versions while still returning the original words. In the `key=len` result, the words are ordered by length: 3, 4, 5 and 6 letters. The next section explains what happens when two items have the same key.",
        "ดูบรรทัดแรก: `K` ตัวพิมพ์ใหญ่มาก่อนตัวพิมพ์เล็กเพราะ code point `key=str.lower` เทียบด้วยตัวพิมพ์เล็กแต่ยังคืนคำเดิม ในผลของ `key=len` คำเรียงตามความยาว: 3, 4, 5 และ 6 ตัวอักษร ส่วนถัดไปอธิบายว่าเกิดอะไรขึ้นเมื่อของสองชิ้นมีค่า key เท่ากัน",
      )},
      { h: L("Stability: ties keep their order", "ความ stable: ตัวที่เท่ากันคงลำดับเดิม") },
      { p: L(
        "Python's sort is **stable**: when two items have equal keys, they stay in the order they had before sorting. This is guaranteed, not luck. It runs in O(n log n) time using an algorithm called Timsort, which is also very fast on data that is already partly sorted.",
        "การ sort ของ Python เป็นแบบ **stable**: เมื่อของสองชิ้นมี key เท่ากัน จะคงลำดับเดิมก่อน sort ไว้ เป็นสิ่งที่รับประกัน ไม่ใช่โชค ใช้เวลา O(n log n) ด้วย algorithm ชื่อ Timsort ซึ่งเร็วมากกับข้อมูลที่เรียงมาแล้วบางส่วนด้วย",
      )},
      { code: `words = ["bb", "a", "cc", "d"]
print(sorted(words, key=len))   # ['a', 'd', 'bb', 'cc']` },
      { p: L(
        "`a` and `d` both have length 1 and keep their original order (a before d); same for `bb` and `cc`.",
        "`a` และ `d` ยาว 1 เท่ากันและคงลำดับเดิม (a ก่อน d) เช่นเดียวกับ `bb` และ `cc`",
      )},
      { h: L("Sorting by several things with a tuple key", "การ sort หลายเงื่อนไขด้วย tuple key") },
      { p: L(
        "To sort by one thing and break ties with another, return a **tuple** from the key. Tuples compare element by element: first items first, and only if those are equal, the second items, and so on. To reverse one part only, negate it if it is a number. For example, 'highest score first, then name A to Z' is `key=lambda p: (-p[1], p[0])`.",
        "ถ้าจะ sort ตามสิ่งหนึ่งและตัดสินตัวที่เท่ากันด้วยอีกสิ่ง ให้ key คืน **tuple** tuple เปรียบเทียบทีละตัว: ตัวแรกก่อน ถ้าเท่ากันจึงเทียบตัวที่สอง ไปเรื่อยๆ ถ้าจะกลับทิศเฉพาะบางส่วน ให้ใส่เครื่องหมายลบถ้าเป็นตัวเลข เช่น 'คะแนนสูงก่อน แล้วชื่อ A ถึง Z' คือ `key=lambda p: (-p[1], p[0])`",
      )},
      { code: `print((1, "b") < (1, "c"), (2, "a") < (1, "z"))   # True False

people = [("cat", 90), ("ann", 85), ("bob", 90)]
print(sorted(people, key=lambda p: (-p[1], p[0])))
# [('bob', 90), ('cat', 90), ('ann', 85)]

intervals = [[5, 6], [1, 3], [2, 4], [1, 2]]
intervals.sort()                 # lists also compare item by item
print(intervals)                 # [[1, 2], [1, 3], [2, 4], [5, 6]]` },
      { h: L("When you can't negate: sort twice", "เมื่อใส่เครื่องหมายลบไม่ได้: sort สองรอบ") },
      { p: L(
        "Negation only works for numbers. To sort strings descending inside a tuple key, use stability instead: sort by the **secondary** key first, then by the **primary** key. The second sort keeps the first sort's order among ties.",
        "การใส่เครื่องหมายลบใช้ได้แค่กับตัวเลข ถ้าต้องการเรียง string จากมากไปน้อยใน tuple key ให้ใช้ความ stable แทน: sort ตาม key **รอง** ก่อน แล้วค่อย sort ตาม key **หลัก** การ sort รอบที่สองจะคงลำดับจากรอบแรกไว้ในกลุ่มที่เท่ากัน",
      )},
      { code: `people = [("cat", 90), ("ann", 85), ("bob", 90)]
# score high→low, then name Z→A
people.sort(key=lambda p: p[0], reverse=True)   # secondary first
people.sort(key=lambda p: p[1], reverse=True)   # then primary
print(people)    # [('cat', 90), ('bob', 90), ('ann', 85)]` },
      { h: L("Sorting dicts, and min/max with keys", "การ sort dict และ min/max ด้วย key") },
      { code: `scores = {"ann": 85, "bob": 92, "cat": 78}
print(sorted(scores))                          # ['ann', 'bob', 'cat']
print(sorted(scores, key=scores.get))          # ['cat', 'ann', 'bob']
print(sorted(scores.items(), key=lambda kv: kv[1], reverse=True))
# [('bob', 92), ('ann', 85), ('cat', 78)]
print(max(scores, key=scores.get))             # bob
print(min(["pear", "fig", "kiwi"], key=len))   # fig` },
      { p: L(
        "Sorting a dict sorts its **keys**. `key=scores.get` uses each key's value as the sort key, because `scores.get(\"ann\")` is 85. `max` and `min` accept the same `key=` and return the item, not the key value, in O(n), so never sort just to find a maximum.",
        "การ sort dict คือการ sort **key** ของมัน `key=scores.get` ใช้ value ของแต่ละ key เป็นค่าที่ใช้เรียง เพราะ `scores.get(\"ann\")` คือ 85 `max` และ `min` รับ `key=` แบบเดียวกันและคืนตัวของ ไม่ใช่ค่า key ใน O(n) จึงไม่ควร sort เพื่อหาค่ามากที่สุดอย่างเดียว",
      )},
      { h: L("Comparator functions with `cmp_to_key`", "comparator function ด้วย `cmp_to_key`") },
      { p: L(
        "A few problems can't be expressed as a key, because the order depends on comparing two items together. The classic is 'largest number': arrange `[3, 30, 34, 5, 9]` to form the biggest number. Whether `a` goes before `b` depends on whether `a + b` beats `b + a` as strings. Write a Java-style comparator that returns negative, zero or positive, and wrap it with `functools.cmp_to_key`.",
        "มีบางโจทย์ที่เขียนเป็น key ไม่ได้ เพราะลำดับขึ้นกับการเทียบของสองชิ้นด้วยกัน ตัวอย่างคลาสสิกคือ 'largest number': จัด `[3, 30, 34, 5, 9]` ให้ได้ตัวเลขที่ใหญ่ที่สุด `a` จะมาก่อน `b` หรือไม่ขึ้นกับว่า `a + b` ชนะ `b + a` เมื่อเป็น string หรือเปล่า ให้เขียน comparator แบบ Java ที่คืนค่าลบ ศูนย์ หรือบวก แล้วครอบด้วย `functools.cmp_to_key`",
      )},
      { code: `from functools import cmp_to_key

def largest_number(nums):
    strs = [str(n) for n in nums]
    def compare(a, b):
        if a + b > b + a:
            return -1          # a should come first
        if a + b < b + a:
            return 1
        return 0
    strs.sort(key=cmp_to_key(compare))
    result = "".join(strs)
    return "0" if result[0] == "0" else result

print(largest_number([3, 30, 34, 5, 9]))   # 9534330
print(largest_number([0, 0]))              # 0` },
      { h: L("Worked example: merge intervals", "ตัวอย่างเต็ม: รวม interval") },
      { p: L(
        "Sort the intervals by start. Then walk through them: if the current interval starts before (or exactly when) the last merged one ends, they overlap, so extend the end; otherwise start a new merged interval. Sorting is O(n log n) and the walk is O(n).",
        "sort interval ตามจุดเริ่ม แล้วเดินผ่านทีละตัว: ถ้า interval ปัจจุบันเริ่มก่อน (หรือพอดีกับ) จุดจบของตัวที่รวมล่าสุด แสดงว่าซ้อนกัน ให้ขยายจุดจบ ไม่เช่นนั้นเริ่ม interval ใหม่ การ sort ใช้ O(n log n) และการเดินใช้ O(n)",
      )},
      { code: `def merge(intervals):
    intervals.sort(key=lambda iv: iv[0])
    merged = []
    for start, end in intervals:
        if merged and start <= merged[-1][1]:
            merged[-1][1] = max(merged[-1][1], end)
        else:
            merged.append([start, end])
    return merged

print(merge([[1, 3], [8, 10], [2, 6], [15, 18]]))  # [[1, 6], [8, 10], [15, 18]]` },
      { summary: [
        L("`key=f` calls `f` once per item and sorts by the results; the items stay unchanged.", "`key=f` เรียก `f` หนึ่งครั้งต่อชิ้นแล้วเรียงตามผลลัพธ์ ตัวของไม่เปลี่ยน"),
        L("The sort is stable and O(n log n); equal keys keep their original order.", "การ sort เป็นแบบ stable และ O(n log n) ตัวที่ key เท่ากันคงลำดับเดิม"),
        L("Multi-level sorts: return a tuple; negate numbers to reverse one part.", "sort หลายระดับ: คืน tuple และใส่เครื่องหมายลบให้ตัวเลขเพื่อกลับทิศเฉพาะส่วนนั้น"),
        L("Can't negate? Sort by the secondary key first, then the primary.", "ใส่เครื่องหมายลบไม่ได้? sort ตาม key รองก่อน แล้วค่อย key หลัก"),
        L("Pairwise rules need `functools.cmp_to_key`. Use `max/min(key=...)` instead of sorting for one extreme.", "กฎที่ต้องเทียบเป็นคู่ใช้ `functools.cmp_to_key` และใช้ `max/min(key=...)` แทนการ sort เมื่อต้องการแค่ค่าสุดขั้วค่าเดียว"),
      ]},
    ],
  },
  {
    section: toolkit,
    title: L("Interview templates & recursion", "Template สำหรับสัมภาษณ์และ recursion"),
    blocks: [
      { p: L(
        "This lesson puts the pieces together for a real interview: what the LeetCode Python template expects, how to read input on other judges, how recursion works in Python and its depth limit, and a set of short idioms that make solutions look fluent.",
        "บทนี้รวมทุกอย่างเข้าด้วยกันสำหรับการสัมภาษณ์จริง: template Python ของ LeetCode ต้องการอะไร การอ่าน input บนระบบตรวจอื่นๆ recursion ใน Python ทำงานอย่างไรและมีขีดจำกัดความลึกเท่าไร และชุด idiom สั้นๆ ที่ทำให้คำตอบดูคล่อง",
      )},
      { h: L("The LeetCode template", "Template ของ LeetCode") },
      { p: L(
        "LeetCode wraps your code in a `Solution` class and calls one method on it. You only write the method body. The type hints in the signature are information for you: `List[int]` means a list of ints, `Optional[TreeNode]` means a `TreeNode` or `None`. Helper classes like `ListNode` and `TreeNode` are already defined for you.",
        "LeetCode ครอบโค้ดเราไว้ใน class `Solution` แล้วเรียก method หนึ่งตัว เราเขียนแค่เนื้อใน method type hint ใน signature เป็นข้อมูลให้เรา: `List[int]` คือ list ของ int ส่วน `Optional[TreeNode]` คือ `TreeNode` หรือ `None` class ช่วยอย่าง `ListNode` และ `TreeNode` ถูกนิยามไว้ให้แล้ว",
      )},
      { code: `from typing import List, Optional

class TreeNode:                     # LeetCode provides this
    def __init__(self, val=0, left=None, right=None):
        self.val, self.left, self.right = val, left, right

class Solution:
    def maxDepth(self, root: Optional[TreeNode]) -> int:
        if root is None:
            return 0
        return 1 + max(self.maxDepth(root.left), self.maxDepth(root.right))

    def twoSum(self, nums: List[int], target: int) -> List[int]:
        seen = {}
        for i, n in enumerate(nums):
            if target - n in seen:
                return [seen[target - n], i]
            seen[n] = i
        return []

root = TreeNode(1, TreeNode(2, TreeNode(4)), TreeNode(3))
print(Solution().maxDepth(root))          # 3
print(Solution().twoSum([2, 7, 11], 9))   # [0, 1]` },
      { tip: L(
        "Inside a `Solution` method, recursive calls to another method need `self.`: `self.maxDepth(...)`. Forgetting it gives `NameError`. A nested `def helper` inside the method avoids this and can read the method's variables directly.",
        "ใน method ของ `Solution` การเรียก method อื่นแบบ recursive ต้องมี `self.` เช่น `self.maxDepth(...)` ถ้าลืมจะเกิด `NameError` การเขียน `def helper` ซ้อนไว้ใน method ช่วยเลี่ยงปัญหานี้ และอ่านตัวแปรของ method ได้โดยตรง",
      )},
      { h: L("Reading input on other judges", "การอ่าน input บนระบบตรวจอื่น") },
      { p: L(
        "HackerRank, Codeforces and many university graders give input on standard input as text. Read lines with `input()`, or read everything at once with `sys.stdin` for speed. Then split and convert with `map(int, ...)`.",
        "HackerRank, Codeforces และระบบตรวจของมหาวิทยาลัยหลายแห่งให้ input ผ่าน standard input เป็นข้อความ อ่านทีละบรรทัดด้วย `input()` หรืออ่านทั้งหมดทีเดียวด้วย `sys.stdin` เพื่อความเร็ว จากนั้นแยกและแปลงด้วย `map(int, ...)`",
      )},
      { code: `import sys

def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    nums = list(map(int, data[1:1 + n]))
    print(sum(nums))

main()`, lang: "py" },
      { code: `$ printf '3\\n4 5 6\\n' | python3 solve.py
15`, lang: "bash" },
      { h: L("Recursion and the depth limit", "Recursion และขีดจำกัดความลึก") },
      { p: L(
        "Every function call adds a **frame** to the call stack, holding that call's local variables. Python limits the stack to about 1000 frames by default to protect itself from crashing. A recursive DFS on a linked list or a skewed tree with 10,000 nodes goes deeper than that and raises `RecursionError`. Java has a similar limit (`StackOverflowError`), but Java's is usually much deeper.",
        "การเรียก function แต่ละครั้งเพิ่ม **frame** หนึ่งชั้นบน call stack เพื่อเก็บตัวแปร local ของการเรียกนั้น Python จำกัด stack ไว้ประมาณ 1000 ชั้นโดยค่าเริ่มต้นเพื่อป้องกันตัวเองจากการ crash DFS แบบ recursive บน linked list หรือต้นไม้ที่เอียงข้างเดียว 10,000 node จะลึกกว่านั้นและเกิด `RecursionError` Java มีขีดจำกัดคล้ายกัน (`StackOverflowError`) แต่ของ Java มักลึกกว่ามาก",
      )},
      { code: `import sys

def depth(n):
    return 0 if n == 0 else 1 + depth(n - 1)

print(sys.getrecursionlimit())   # 1000
print(depth(500))                # 500
try:
    depth(5000)
except RecursionError as e:
    print("RecursionError:", e)
sys.setrecursionlimit(10_000)
print(depth(5000))               # 5000

# Output:
# 1000
# 500
# RecursionError: maximum recursion depth exceeded
# 5000` },
      { p: L(
        "Two fixes: raise the limit with `sys.setrecursionlimit` (fine on LeetCode), or rewrite the recursion as a loop with an explicit stack. The iterative version below does the same DFS but keeps its own list of nodes to visit, so it has no depth limit.",
        "มีสองวิธีแก้: เพิ่มขีดจำกัดด้วย `sys.setrecursionlimit` (ใช้ได้บน LeetCode) หรือเขียน recursion ใหม่เป็นลูปที่มี stack ของตัวเอง เวอร์ชันวนลูปด้านล่างทำ DFS แบบเดียวกัน แต่เก็บรายการ node ที่ต้องไปเอง จึงไม่มีขีดจำกัดความลึก",
      )},
      { code: `def count_reachable(graph, start):
    stack = [start]
    seen = {start}
    while stack:
        node = stack.pop()          # last in, first out
        for nxt in graph.get(node, []):
            if nxt not in seen:
                seen.add(nxt)
                stack.append(nxt)
    return len(seen)

chain = {i: [i + 1] for i in range(100_000)}   # very deep path
print(count_reachable(chain, 0))    # 100001` },
      { tip: L(
        "Numbers like `100_000` and `10_000` use underscores as thousands separators. Python ignores them; they just make big numbers readable.",
        "ตัวเลขอย่าง `100_000` และ `10_000` ใช้ขีดล่างคั่นหลักพัน Python ไม่สนใจขีดล่างเหล่านี้ มีไว้ให้อ่านตัวเลขใหญ่ๆ ได้ง่ายเท่านั้น",
      )},
      { h: L("Worked example: backtracking subsets", "ตัวอย่างเต็ม: backtracking หา subset") },
      { p: L(
        "**Backtracking** builds a solution step by step and undoes the last step to try the next option. For subsets, each call decides 'include `nums[i]` or not'. Notice `path[:]`: as the references lesson explained, appending `path` itself would store the same list again and again, and it ends up empty.",
        "**Backtracking** สร้างคำตอบทีละขั้น แล้วย้อนขั้นล่าสุดเพื่อลองทางเลือกถัดไป สำหรับ subset การเรียกแต่ละครั้งตัดสินใจว่า 'เอา `nums[i]` หรือไม่เอา' สังเกต `path[:]`: อย่างที่บทเรื่อง reference อธิบายไว้ ถ้า append `path` ตัวมันเอง จะเก็บ list ตัวเดิมซ้ำๆ และสุดท้ายมันจะว่างเปล่า",
      )},
      { code: `def subsets(nums):
    result, path = [], []
    def go(i):
        if i == len(nums):
            result.append(path[:])     # a copy of the current choice
            return
        path.append(nums[i])           # choose
        go(i + 1)
        path.pop()                     # undo
        go(i + 1)                      # skip
    go(0)
    return result

print(subsets([1, 2]))   # [[1, 2], [1], [2], []]` },
      { h: L("Idioms that read as fluent Python", "idiom ที่ทำให้เขียน Python ได้คล่อง") },
      { code: `nums = [4, 1, 7]
print(max(nums), min(nums), sum(nums))  # 7 1 12
print(list(reversed(nums)))             # [7, 1, 4]
print(" ".join(map(str, nums)))         # 4 1 7
print(divmod(17, 5))                    # (3, 2)
print([x for x in nums if x > 2][:1])   # [4]
print(next((x for x in nums if x > 5), None))  # 7
print(sorted(set("mississippi")))       # ['i', 'm', 'p', 's']
print(abs(-3), pow(2, 10, 1000))        # 3 24
print(any(c.isdigit() for c in "ab3"))  # True` },
      { p: L(
        "`next((x for x in xs if cond), None)` returns the first matching item, or `None` if none match, without building a list. `pow(a, b, m)` computes `a ** b % m` quickly even for huge `b`, which appears in problems that say 'return the answer modulo 10^9 + 7'.",
        "`next((x for x in xs if cond), None)` คืนตัวแรกที่ตรงเงื่อนไข หรือ `None` ถ้าไม่มี โดยไม่ต้องสร้าง list `pow(a, b, m)` คำนวณ `a ** b % m` ได้เร็วแม้ `b` จะใหญ่มาก ซึ่งเจอในโจทย์ที่บอกว่า 'คืนคำตอบ modulo 10^9 + 7'",
      )},
      { tip: L(
        "While you code, talk through complexity using the tables from earlier lessons: 'this `in` check is on a set, so O(1)', 'this slice copies, so I pass indexes instead'. Interviewers want to hear that you know what each Python operation costs.",
        "ระหว่างเขียนโค้ด ให้พูดถึง complexity โดยอ้างตารางจากบทก่อนๆ: 'การเช็ก `in` นี้ทำกับ set จึงเป็น O(1)' หรือ 'slice นี้ copy ผมเลยส่ง index แทน' ผู้สัมภาษณ์อยากได้ยินว่าเรารู้ต้นทุนของแต่ละ operation ใน Python",
      )},
      { summary: [
        L("LeetCode: write the method body in `Solution`; call sibling methods with `self.`.", "LeetCode: เขียนเนื้อ method ใน `Solution` และเรียก method อื่นด้วย `self.`"),
        L("Other judges: `sys.stdin.read().split()` then `map(int, ...)`.", "ระบบตรวจอื่น: `sys.stdin.read().split()` แล้ว `map(int, ...)`"),
        L("Recursion depth is about 1000 by default: raise it with `sys.setrecursionlimit` or use an explicit stack.", "ความลึกของ recursion ประมาณ 1000 โดยค่าเริ่มต้น เพิ่มด้วย `sys.setrecursionlimit` หรือใช้ stack เอง"),
        L("Backtracking: choose, recurse, undo; store `path[:]`, not `path`.", "Backtracking: เลือก, เรียกต่อ, ย้อนกลับ และเก็บ `path[:]` ไม่ใช่ `path`"),
      ]},
    ],
  },
  {
    section: real,
    title: L("Modules, packages, venv & pip", "Module, package, venv และ pip"),
    blocks: [
      { p: L(
        "Interview code usually fits in one file, but real projects do not. This lesson explains how Python finds code in other files (**modules** and **packages**), how to install third-party libraries with **pip**, and why every project should have its own **virtual environment**. These come up in take-home assignments and in your own university projects.",
        "โค้ดตอนสัมภาษณ์มักอยู่ในไฟล์เดียว แต่โปรเจกต์จริงไม่ใช่ บทนี้อธิบายว่า Python หาโค้ดจากไฟล์อื่นอย่างไร (**module** และ **package**) วิธีติดตั้ง library ภายนอกด้วย **pip** และทำไมทุกโปรเจกต์ควรมี **virtual environment** ของตัวเอง เรื่องเหล่านี้เจอในงาน take-home และในโปรเจกต์มหาวิทยาลัยของเราเอง",
      )},
      { h: L("Modules and imports", "Module และการ import") },
      { p: L(
        "A **module** is simply a `.py` file. If you have `geometry.py`, another file in the same folder can write `import geometry` and use `geometry.area(...)`. Python runs the imported file once, the first time it is imported, and keeps the result; importing it again elsewhere reuses that same module object.",
        "**module** ก็คือไฟล์ `.py` ธรรมดา ถ้ามี `geometry.py` ไฟล์อื่นในโฟลเดอร์เดียวกันเขียน `import geometry` แล้วใช้ `geometry.area(...)` ได้ Python รันไฟล์ที่ถูก import หนึ่งครั้งตอนที่ import ครั้งแรก แล้วเก็บผลไว้ การ import ซ้ำที่อื่นจะใช้ module object ตัวเดิม",
      )},
      { code: `import math                       # use as math.sqrt(16)
import collections as col         # a shorter alias: col.Counter
from math import sqrt, pi         # bring names in directly: sqrt(16)
from os import path

print(math.sqrt(16), sqrt(16))    # 4.0 4.0
print(col.Counter("aab")["a"])    # 2
print(round(pi, 3))               # 3.142
print(path.basename("/a/b/c.txt"))  # c.txt` },
      { warn: L(
        "Avoid `from module import *`. It dumps every name into your file, so readers can't tell where a name came from, and it can silently overwrite your own names. Also never name your own file after a standard module (`random.py`, `json.py`, `math.py`): `import random` would then import **your** file instead.",
        "หลีกเลี่ยง `from module import *` มันเทชื่อทั้งหมดเข้ามาในไฟล์ คนอ่านจึงไม่รู้ว่าชื่อไหนมาจากไหน และอาจทับชื่อของเราเองแบบเงียบๆ และอย่าตั้งชื่อไฟล์ของเราซ้ำกับ module มาตรฐาน (`random.py`, `json.py`, `math.py`) เพราะ `import random` จะ import **ไฟล์ของเรา** แทน",
      )},
      { h: L("`if __name__ == \"__main__\":`", "`if __name__ == \"__main__\":`") },
      { p: L(
        "Every module has a variable `__name__`. When you run a file directly (`python3 tool.py`), Python sets it to `\"__main__\"`. When the same file is imported, it is set to the module's name (`\"tool\"`). So code inside `if __name__ == \"__main__\":` runs only when the file is the program, not when another file imports it. This is Python's version of Java's `public static void main`.",
        "ทุก module มีตัวแปร `__name__` เมื่อรันไฟล์โดยตรง (`python3 tool.py`) Python ตั้งค่าเป็น `\"__main__\"` แต่เมื่อไฟล์เดียวกันถูก import จะตั้งเป็นชื่อ module (`\"tool\"`) โค้ดใน `if __name__ == \"__main__\":` จึงทำงานเฉพาะเมื่อไฟล์นั้นเป็นตัวโปรแกรม ไม่ใช่ตอนที่ไฟล์อื่น import มัน นี่คือ `public static void main` ของ Java ในแบบ Python",
      )},
      { code: `# tool.py
def double(x):
    return x * 2

if __name__ == "__main__":
    print(double(21))     # 42` },
      { h: L("Packages", "Package") },
      { p: L(
        "A **package** is a folder of modules. Adding an `__init__.py` file (it can be empty) marks the folder as a regular package. You then import with dots, which follow the folder path.",
        "**package** คือโฟลเดอร์ที่มี module อยู่ข้างใน การเพิ่มไฟล์ `__init__.py` (ว่างก็ได้) ทำให้โฟลเดอร์นั้นเป็น package แบบปกติ จากนั้น import ด้วยจุด ซึ่งตามเส้นทางของโฟลเดอร์",
      )},
      { code: `myproject/
├── main.py              # from shop.cart import Cart
└── shop/
    ├── __init__.py
    ├── cart.py          # class Cart
    └── pricing.py       # inside cart.py: from .pricing import total`, lang: "text" },
      { p: L(
        "`from .pricing import total` is a **relative import**: the dot means 'the package I am in'. Run the program from the project root (`python3 main.py`, or `python3 -m shop.cart` for a module inside the package) so that Python can find the top-level package.",
        "`from .pricing import total` คือ **relative import** จุดหมายถึง 'package ที่ไฟล์นี้อยู่' ให้รันโปรแกรมจากโฟลเดอร์บนสุดของโปรเจกต์ (`python3 main.py` หรือ `python3 -m shop.cart` สำหรับ module ใน package) เพื่อให้ Python หา package ชั้นบนสุดเจอ",
      )},
      { h: L("pip and virtual environments", "pip และ virtual environment") },
      { p: L(
        "**pip** installs packages from PyPI, the public Python package index (like npm for JavaScript or Maven Central for Java). If you install everything globally, two projects that need different versions of the same library will fight. A **virtual environment** (venv) is a folder containing a private copy of Python and its own installed packages, one per project. Activate it, and `python` and `pip` use that folder.",
        "**pip** ติดตั้ง package จาก PyPI ซึ่งเป็นคลัง package สาธารณะของ Python (เหมือน npm ของ JavaScript หรือ Maven Central ของ Java) ถ้าติดตั้งทุกอย่างแบบ global สองโปรเจกต์ที่ต้องการ library เดียวกันคนละเวอร์ชันจะชนกัน **virtual environment** (venv) คือโฟลเดอร์ที่มี Python สำเนาส่วนตัวและ package ที่ติดตั้งแยกไว้ หนึ่งโฟลเดอร์ต่อหนึ่งโปรเจกต์ เมื่อ activate แล้ว `python` และ `pip` จะใช้โฟลเดอร์นั้น",
      )},
      { code: `$ python3 -m venv .venv              # create it once per project
$ source .venv/bin/activate          # macOS/Linux  (Windows: .venv\\Scripts\\activate)
(.venv) $ pip install requests       # installs into .venv only
(.venv) $ pip freeze > requirements.txt
(.venv) $ deactivate

# on another machine:
$ python3 -m venv .venv && source .venv/bin/activate
(.venv) $ pip install -r requirements.txt`, lang: "bash" },
      { list: [
        L("`requirements.txt` lists exact versions so others can recreate your environment; commit it to git.", "`requirements.txt` ระบุเวอร์ชันที่แน่นอน ให้คนอื่นสร้าง environment แบบเดียวกันได้ ให้ commit ไว้ใน git"),
        L("Never commit the `.venv` folder itself; add it to `.gitignore`.", "อย่า commit โฟลเดอร์ `.venv` ให้เพิ่มไว้ใน `.gitignore`"),
        L("Prefer `python3 -m pip` over plain `pip` if you are unsure which Python `pip` belongs to.", "ใช้ `python3 -m pip` แทน `pip` เฉยๆ ถ้าไม่แน่ใจว่า `pip` เป็นของ Python ตัวไหน"),
        L("Newer tools like `uv` and Poetry do the same job faster; the ideas are identical.", "เครื่องมือใหม่อย่าง `uv` และ Poetry ทำงานเดียวกันได้เร็วกว่า แต่แนวคิดเหมือนกันทุกอย่าง"),
      ]},
      { summary: [
        L("A module is a `.py` file; a package is a folder of modules with `__init__.py`.", "module คือไฟล์ `.py` และ package คือโฟลเดอร์ของ module ที่มี `__init__.py`"),
        L("Prefer `import x` or `from x import name`; avoid `import *` and file names that shadow standard modules.", "ใช้ `import x` หรือ `from x import name` หลีกเลี่ยง `import *` และชื่อไฟล์ที่ซ้ำกับ module มาตรฐาน"),
        L("`if __name__ == \"__main__\":` runs only when the file is executed directly.", "`if __name__ == \"__main__\":` ทำงานเฉพาะเมื่อรันไฟล์นั้นโดยตรง"),
        L("One venv per project: `python3 -m venv .venv`, activate, `pip install`, `pip freeze > requirements.txt`.", "หนึ่ง venv ต่อหนึ่งโปรเจกต์: `python3 -m venv .venv`, activate, `pip install`, `pip freeze > requirements.txt`"),
      ]},
    ],
  },
  {
    section: real,
    title: L("Type hints", "Type hint"),
    blocks: [
      { p: L(
        "Python does not require types, but large codebases and modern libraries (FastAPI, Pydantic, SQLAlchemy) rely heavily on **type hints**. Hints document what a function expects and returns, let your editor autocomplete and warn about mistakes, and let a **type checker** such as mypy or pyright find bugs before the code runs. This lesson covers the syntax you need to read and write them.",
        "Python ไม่บังคับให้ใส่ชนิดข้อมูล แต่ codebase ขนาดใหญ่และ library สมัยใหม่ (FastAPI, Pydantic, SQLAlchemy) พึ่ง **type hint** อย่างมาก hint บอกว่า function ต้องการอะไรและคืนอะไร ช่วยให้ editor เติมโค้ดอัตโนมัติและเตือนเมื่อผิด และให้ **type checker** เช่น mypy หรือ pyright หาบั๊กได้ก่อนรันโค้ด บทนี้สอน syntax ที่ต้องใช้อ่านและเขียน hint",
      )},
      { h: L("Hints are not checked at runtime", "hint ไม่ถูกตรวจตอนรัน") },
      { p: L(
        "This is the most important fact, and the biggest difference from Java. In Java, `int add(int a, int b)` called with strings does not compile. In Python, hints are stored as information on the function but ignored when the code runs. Only an external checker, run separately, complains.",
        "นี่คือข้อเท็จจริงที่สำคัญที่สุดและเป็นความต่างที่ใหญ่ที่สุดจาก Java ใน Java `int add(int a, int b)` ที่ถูกเรียกด้วย string จะ compile ไม่ผ่าน แต่ใน Python hint ถูกเก็บเป็นข้อมูลบน function และถูกเพิกเฉยตอนรันโค้ด มีแค่ checker ภายนอกที่รันแยกต่างหากเท่านั้นที่จะเตือน",
      )},
      { code: `def add(a: int, b: int) -> int:
    return a + b

print(add(2, 3))              # 5
print(add("ab", "cd"))        # abcd
print(add.__annotations__)    # {'a': <class 'int'>, 'b': <class 'int'>, 'return': <class 'int'>}` },
      { code: `$ pip install mypy
$ mypy app.py
app.py:5: error: Argument 1 to "add" has incompatible type "str"; expected "int"  [arg-type]
app.py:5: error: Argument 2 to "add" has incompatible type "str"; expected "int"  [arg-type]
Found 2 errors in 1 file (checked 1 source file)`, lang: "bash" },
      { h: L("The basic syntax", "syntax พื้นฐาน") },
      { p: L(
        "Write `name: Type` for parameters and variables, and `-> Type` for the return value. Since Python 3.9 you can use the built-in collection names directly with square brackets: `list[int]`, `dict[str, int]`, `set[str]`, `tuple[int, str]`. Older code imports `List`, `Dict` and so on from `typing`, which is what LeetCode still shows; they mean the same thing.",
        "เขียน `name: Type` สำหรับ parameter และตัวแปร และ `-> Type` สำหรับค่าที่คืน ตั้งแต่ Python 3.9 ใช้ชื่อ collection ในตัวกับวงเล็บเหลี่ยมได้โดยตรง: `list[int]`, `dict[str, int]`, `set[str]`, `tuple[int, str]` โค้ดเก่าจะ import `List`, `Dict` และอื่นๆ จาก `typing` ซึ่งเป็นแบบที่ LeetCode ยังแสดงอยู่ ความหมายเหมือนกัน",
      )},
      { code: `def word_lengths(words: list[str]) -> dict[str, int]:
    return {w: len(w) for w in words}

def first_and_count(xs: list[int]) -> tuple[int, int]:
    return xs[0], len(xs)

point: tuple[float, float] = (1.0, 2.5)
matrix: list[list[int]] = [[0] * 3 for _ in range(2)]
print(word_lengths(["hi", "hey"]))   # {'hi': 2, 'hey': 3}
print(first_and_count([7, 8, 9]))    # (7, 3)` },
      { h: L("Optional values and unions", "ค่าที่อาจไม่มี และ union") },
      { p: L(
        "`int | None` (Python 3.10+) means 'an int or `None`'. The older spelling is `Optional[int]`. The `|` means **union**: any one of the listed types. A type checker then forces you to handle the `None` case before using the value, which prevents the Python version of a null pointer error.",
        "`int | None` (Python 3.10 ขึ้นไป) หมายถึง 'int หรือ `None`' แบบเก่าเขียนว่า `Optional[int]` เครื่องหมาย `|` หมายถึง **union** คือชนิดใดชนิดหนึ่งในรายการ type checker จะบังคับให้เราจัดการกรณี `None` ก่อนใช้ค่า ซึ่งป้องกัน error แบบ null pointer ในเวอร์ชันของ Python",
      )},
      { code: `def find_index(xs: list[str], target: str) -> int | None:
    for i, x in enumerate(xs):
        if x == target:
            return i
    return None

def parse(value: str | int) -> int:
    return int(value)

i = find_index(["a", "b"], "b")
if i is not None:          # the checker knows i is an int inside here
    print(i + 1)           # 2
print(parse("7") + parse(3))  # 10` },
      { h: L("Functions, aliases and generics", "Function, alias และ generic") },
      { p: L(
        "`Callable[[int, int], int]` describes a function that takes two ints and returns an int. A **type alias** gives a long type a short name. A **generic** function works with any type while keeping track of which one: in Python 3.12+, `def first[T](xs: list[T]) -> T` says 'whatever type the list holds, the result is that same type'. Java writes this as `<T> T first(List<T> xs)`.",
        "`Callable[[int, int], int]` อธิบาย function ที่รับ int สองตัวและคืน int **type alias** ตั้งชื่อสั้นให้ชนิดที่ยาว ส่วน function แบบ **generic** ใช้กับชนิดใดก็ได้โดยยังติดตามว่าเป็นชนิดไหน ใน Python 3.12 ขึ้นไป `def first[T](xs: list[T]) -> T` หมายถึง 'list เก็บชนิดอะไร ผลลัพธ์ก็เป็นชนิดนั้น' Java เขียนแบบนี้ว่า `<T> T first(List<T> xs)`",
      )},
      { code: `from collections.abc import Callable

type Grid = list[list[int]]          # type alias (Python 3.12+)

def apply(f: Callable[[int, int], int], a: int, b: int) -> int:
    return f(a, b)

def first[T](xs: list[T]) -> T:      # generic (Python 3.12+)
    return xs[0]

def count_ones(g: Grid) -> int:
    return sum(row.count(1) for row in g)

print(apply(lambda x, y: x * y, 3, 4))   # 12
print(first(["a", "b"]))                 # a
print(count_ones([[1, 0], [1, 1]]))      # 3` },
      { tip: L(
        "In interviews, add hints to function signatures only: they make your intent clear at a glance and cost a few seconds. Don't spend time hinting every local variable; the checker infers those.",
        "ตอนสัมภาษณ์ ให้ใส่ hint เฉพาะใน signature ของ function ทำให้เห็นเจตนาได้ทันทีและใช้เวลาแค่ไม่กี่วินาที ไม่ต้องเสียเวลาใส่ hint ให้ตัวแปร local ทุกตัว checker อนุมานเองได้",
      )},
      { summary: [
        L("Hints are ignored at runtime; mypy or pyright check them separately.", "hint ถูกเพิกเฉยตอนรัน mypy หรือ pyright ตรวจแยกต่างหาก"),
        L("Use `list[int]`, `dict[str, int]`, `tuple[int, str]` (3.9+); `List`/`Dict` from typing are the old names.", "ใช้ `list[int]`, `dict[str, int]`, `tuple[int, str]` (3.9 ขึ้นไป) ส่วน `List`/`Dict` จาก typing เป็นชื่อแบบเก่า"),
        L("`X | None` (or `Optional[X]`) for values that may be missing; check `is not None` before use.", "`X | None` (หรือ `Optional[X]`) สำหรับค่าที่อาจไม่มี และเช็ก `is not None` ก่อนใช้"),
        L("`Callable[[A, B], R]` for functions; `type Alias = ...` and `def f[T]` in 3.12+.", "`Callable[[A, B], R]` สำหรับ function และ `type Alias = ...` กับ `def f[T]` ใน 3.12 ขึ้นไป"),
      ]},
    ],
  },
  {
    section: real,
    title: L("Files & JSON", "ไฟล์และ JSON"),
    blocks: [
      { p: L(
        "Reading and writing files is the first thing most real scripts do: load a CSV of grades, save results, read a config. This lesson covers opening files safely with `with`, text encodings (important for Thai text), the modern `pathlib` way to handle paths, and the `json` module for exchanging data with web APIs and JavaScript.",
        "การอ่านและเขียนไฟล์คือสิ่งแรกที่ script จริงส่วนใหญ่ทำ: โหลด CSV ของคะแนน บันทึกผลลัพธ์ อ่าน config บทนี้สอนการเปิดไฟล์อย่างปลอดภัยด้วย `with` เรื่อง encoding ของข้อความ (สำคัญกับภาษาไทย) วิธีจัดการ path แบบใหม่ด้วย `pathlib` และโมดูล `json` สำหรับแลกเปลี่ยนข้อมูลกับ web API และ JavaScript",
      )},
      { h: L("Opening, writing and reading", "การเปิด เขียน และอ่าน") },
      { p: L(
        "`open(path, mode, encoding=...)` returns a file object. The **mode** says what you want: `\"r\"` read (the default), `\"w\"` write (creates the file, or **erases** it if it exists), `\"a\"` append to the end, and `\"rb\"`/`\"wb\"` for binary data like images. Always open files with `with`, so they are closed even if an error happens, as the exceptions lesson explained.",
        "`open(path, mode, encoding=...)` คืน file object **mode** บอกว่าต้องการทำอะไร: `\"r\"` อ่าน (ค่าเริ่มต้น) `\"w\"` เขียน (สร้างไฟล์ หรือ **ลบเนื้อหาเดิม** ถ้ามีอยู่แล้ว) `\"a\"` เขียนต่อท้าย และ `\"rb\"`/`\"wb\"` สำหรับข้อมูล binary เช่นรูปภาพ ให้เปิดไฟล์ด้วย `with` เสมอ ไฟล์จะถูกปิดแม้เกิด error อย่างที่บท exception อธิบายไว้",
      )},
      { code: `with open("notes.txt", "w", encoding="utf-8") as f:
    f.write("line one\\n")
    f.write("สวัสดี\\n")
    print("third line", file=f)      # print can write to a file

with open("notes.txt", encoding="utf-8") as f:
    for line in f:                   # one line at a time, memory friendly
        print(repr(line.rstrip("\\n")))

with open("notes.txt", encoding="utf-8") as f:
    lines = f.read().splitlines()    # whole file, then split into lines
print(lines)

# Output:
# 'line one'
# 'สวัสดี'
# 'third line'
# ['line one', 'สวัสดี', 'third line']` },
      { p: L(
        "Each line read from a file keeps its newline character `\\n` at the end. That is why the loop strips it with `rstrip(\"\\n\")`. `f.read().splitlines()` reads everything and splits without keeping the newlines. Looping over `f` directly reads one line at a time, so it works even on files larger than your memory.",
        "แต่ละบรรทัดที่อ่านจากไฟล์ยังมีตัวขึ้นบรรทัดใหม่ `\\n` อยู่ท้าย ลูปจึงตัดมันออกด้วย `rstrip(\"\\n\")` ส่วน `f.read().splitlines()` อ่านทั้งหมดแล้วแยกบรรทัดโดยไม่เก็บตัวขึ้นบรรทัดใหม่ การวนลูปบน `f` โดยตรงอ่านทีละบรรทัด จึงใช้ได้แม้ไฟล์จะใหญ่กว่า memory",
      )},
      { warn: L(
        "Always pass `encoding=\"utf-8\"`. Without it, Python uses the operating system's default, which on some Windows machines is not UTF-8. Thai text then raises `UnicodeDecodeError` or turns into garbage characters. Also remember that `\"w\"` erases the file immediately when opened.",
        "ใส่ `encoding=\"utf-8\"` เสมอ ถ้าไม่ใส่ Python จะใช้ค่าเริ่มต้นของระบบปฏิบัติการ ซึ่งบนเครื่อง Windows บางเครื่องไม่ใช่ UTF-8 ข้อความภาษาไทยจะเกิด `UnicodeDecodeError` หรือกลายเป็นตัวอักษรขยะ และจำไว้ว่า `\"w\"` ลบเนื้อหาไฟล์ทันทีที่เปิด",
      )},
      { h: L("Paths with pathlib", "path ด้วย pathlib") },
      { p: L(
        "`pathlib.Path` represents a file path as an object. The `/` operator joins parts in a way that works on every operating system, and shortcuts like `read_text` and `write_text` open, read or write, and close in one call.",
        "`pathlib.Path` แทน path ของไฟล์เป็น object operator `/` ต่อส่วนต่างๆ ในแบบที่ใช้ได้กับทุกระบบปฏิบัติการ และทางลัดอย่าง `read_text` และ `write_text` เปิด อ่านหรือเขียน แล้วปิด ในคำสั่งเดียว",
      )},
      { code: `from pathlib import Path

folder = Path("data")
folder.mkdir(exist_ok=True)          # no error if it already exists
p = folder / "scores.txt"
p.write_text("90\\n85\\n", encoding="utf-8")
print(p.name, p.suffix, p.exists())  # scores.txt .txt True
nums = [int(x) for x in p.read_text(encoding="utf-8").split()]
print(sum(nums))                     # 175
print(sorted(f.name for f in folder.glob("*.txt")))  # ['scores.txt']` },
      { h: L("JSON", "JSON") },
      { p: L(
        "**JSON** is the text format web APIs use, and it maps almost directly onto Python: objects become dicts, arrays become lists, strings, numbers, `true`/`false` become `True`/`False`, and `null` becomes `None`. `json.dumps` turns Python data into a JSON string and `json.loads` parses a string back. `json.dump` and `json.load` (no `s`) do the same with a file.",
        "**JSON** คือรูปแบบข้อความที่ web API ใช้ และแปลงเป็น Python ได้แทบตรงตัว: object กลายเป็น dict, array กลายเป็น list, string และตัวเลขเหมือนเดิม, `true`/`false` กลายเป็น `True`/`False` และ `null` กลายเป็น `None` `json.dumps` แปลงข้อมูล Python เป็น string JSON และ `json.loads` แปลง string กลับ ส่วน `json.dump` และ `json.load` (ไม่มี `s`) ทำแบบเดียวกันกับไฟล์",
      )},
      { code: `import json

data = {"name": "มุก", "scores": [90, 85], "active": True, "team": None}
text = json.dumps(data)
print(text)
print(json.dumps(data, ensure_ascii=False))
back = json.loads(text)
print(back == data, back["scores"][0])

with open("data.json", "w", encoding="utf-8") as f:
    json.dump(data, f, ensure_ascii=False, indent=2)
with open("data.json", encoding="utf-8") as f:
    print(json.load(f)["name"])

# Output:
# {"name": "\\u0e21\\u0e38\\u0e01", "scores": [90, 85], "active": true, "team": null}
# {"name": "มุก", "scores": [90, 85], "active": true, "team": null}
# True 90
# มุก` },
      { p: L(
        "By default `dumps` escapes every non-English character as `\\uXXXX`, which is valid JSON but unreadable. `ensure_ascii=False` keeps Thai text as it is. `indent=2` pretty-prints with line breaks. JSON has no tuples, sets or dates: tuples come back as lists, and sets or `datetime` objects raise `TypeError` unless you convert them first.",
        "โดยค่าเริ่มต้น `dumps` แปลงตัวอักษรที่ไม่ใช่ภาษาอังกฤษทุกตัวเป็น `\\uXXXX` ซึ่งเป็น JSON ที่ถูกต้องแต่อ่านไม่ออก `ensure_ascii=False` เก็บข้อความภาษาไทยไว้ตามเดิม `indent=2` จัดรูปแบบให้อ่านง่ายด้วยการขึ้นบรรทัด JSON ไม่มี tuple, set หรือวันที่: tuple กลับมาเป็น list ส่วน set หรือ object `datetime` จะเกิด `TypeError` ถ้าไม่แปลงก่อน",
      )},
      { code: `import json
print(json.loads(json.dumps((1, 2))))    # [1, 2]
try:
    json.dumps({1, 2})
except TypeError as e:
    print(e)          # Object of type set is not JSON serializable
print(json.dumps(sorted({2, 1})))        # [1, 2]` },
      { h: L("CSV files", "ไฟล์ CSV") },
      { p: L(
        "For spreadsheet-style data, use the `csv` module instead of splitting on commas yourself, because real CSV files contain quoted values with commas inside. `csv.DictReader` reads each row as a dict keyed by the header row. Every value comes back as a **string**, so convert numbers yourself.",
        "สำหรับข้อมูลแบบตาราง ให้ใช้โมดูล `csv` แทนการแยกด้วยจุลภาคเอง เพราะไฟล์ CSV จริงมีค่าที่อยู่ในเครื่องหมายคำพูดและมีจุลภาคอยู่ข้างใน `csv.DictReader` อ่านแต่ละแถวเป็น dict ที่ใช้หัวตารางเป็น key ทุกค่ากลับมาเป็น **string** จึงต้องแปลงตัวเลขเอง",
      )},
      { code: `import csv

with open("grades.csv", "w", encoding="utf-8", newline="") as f:
    w = csv.writer(f)
    w.writerow(["name", "score"])
    w.writerow(["Lee, Ann", 91])
    w.writerow(["Bo", 78])

with open("grades.csv", encoding="utf-8", newline="") as f:
    rows = list(csv.DictReader(f))
print(rows[0])                                  # {'name': 'Lee, Ann', 'score': '91'}
print(sum(int(r["score"]) for r in rows) / len(rows))  # 84.5` },
      { summary: [
        L("Open files with `with open(path, mode, encoding=\"utf-8\")`; `\"w\"` erases, `\"a\"` appends.", "เปิดไฟล์ด้วย `with open(path, mode, encoding=\"utf-8\")` โดย `\"w\"` ลบของเดิม และ `\"a\"` เขียนต่อท้าย"),
        L("Loop over the file for one line at a time; lines keep their `\\n`.", "วนลูปบนไฟล์เพื่ออ่านทีละบรรทัด และแต่ละบรรทัดยังมี `\\n` อยู่"),
        L("`pathlib.Path`: join with `/`, `read_text`, `write_text`, `glob`.", "`pathlib.Path`: ต่อด้วย `/` และมี `read_text`, `write_text`, `glob`"),
        L("`json.dumps`/`loads` for strings, `dump`/`load` for files; `ensure_ascii=False` keeps Thai readable.", "`json.dumps`/`loads` สำหรับ string และ `dump`/`load` สำหรับไฟล์ `ensure_ascii=False` ทำให้ภาษาไทยอ่านได้"),
        L("Use the `csv` module for CSV; every value is read as a string.", "ใช้โมดูล `csv` กับไฟล์ CSV และทุกค่าถูกอ่านเป็น string"),
      ]},
    ],
  },
  {
    section: real,
    title: L("Async basics", "พื้นฐาน async"),
    blocks: [
      { p: L(
        "Some programs spend most of their time **waiting**: for a web server to answer, a database to return rows, a file to download. While one request waits, the program could start the next one. `async`/`await` lets one thread juggle many waiting tasks. You will meet it in FastAPI, web scrapers and bots. If you know JavaScript promises and `async`/`await`, the ideas carry over almost directly.",
        "บางโปรแกรมใช้เวลาส่วนใหญ่ไปกับการ **รอ**: รอ web server ตอบ รอฐานข้อมูลส่งแถวกลับมา รอไฟล์ดาวน์โหลด ระหว่างที่คำขอหนึ่งรอ โปรแกรมเริ่มคำขอถัดไปได้ `async`/`await` ทำให้ thread เดียวจัดการงานที่รออยู่หลายงานพร้อมกันได้ เราจะเจอมันใน FastAPI, web scraper และ bot ถ้ารู้จัก promise และ `async`/`await` ของ JavaScript แนวคิดใช้ต่อได้แทบตรงตัว",
      )},
      { h: L("Coroutines and the event loop", "Coroutine และ event loop") },
      { p: L(
        "`async def` defines a **coroutine function**. Calling it does not run the body; it creates a coroutine object, like a paused task. `await something` runs another coroutine and pauses the current one until the result is ready; while it is paused, the **event loop** (the scheduler that `asyncio` provides) runs other tasks. `asyncio.run(main())` starts the event loop and runs `main` to completion. JavaScript starts its event loop for you; Python makes you start it.",
        "`async def` นิยาม **coroutine function** การเรียกมันไม่ได้รันเนื้อหา แต่สร้าง coroutine object ขึ้นมาเหมือนงานที่หยุดพักไว้ `await something` รัน coroutine อื่นและพักตัวปัจจุบันไว้จนกว่าผลจะพร้อม ระหว่างที่พัก **event loop** (ตัวจัดตารางที่ `asyncio` มีให้) จะรันงานอื่น `asyncio.run(main())` เริ่ม event loop แล้วรัน `main` จนเสร็จ JavaScript เริ่ม event loop ให้เราเอง แต่ Python ให้เราเริ่มเอง",
      )},
      { code: `import asyncio
import time

async def fetch(name, seconds):
    print(f"start {name}")
    await asyncio.sleep(seconds)     # pretend to wait for the network
    print(f"done {name}")
    return name.upper()

async def main():
    t0 = time.perf_counter()
    a = await fetch("a", 0.2)        # one after the other
    b = await fetch("b", 0.2)
    print(a, b, round(time.perf_counter() - t0, 1))

    t0 = time.perf_counter()
    results = await asyncio.gather(fetch("c", 0.2), fetch("d", 0.2))
    print(results, round(time.perf_counter() - t0, 1))

asyncio.run(main())

# Output:
# start a
# done a
# start b
# done b
# A B 0.4
# start c
# start d
# done c
# done d
# ['C', 'D'] 0.2` },
      { p: L(
        "Follow the timing. Awaiting `fetch(\"a\")` and then `fetch(\"b\")` runs them one after another: 0.2 + 0.2 = 0.4 seconds. `asyncio.gather` starts both coroutines together. Both reach `asyncio.sleep` and pause, so their waits overlap, and the total is about 0.2 seconds. `gather` returns the results in the order you passed the coroutines, like `Promise.all` in JavaScript.",
        "ไล่ดูเวลา การ await `fetch(\"a\")` แล้วค่อย `fetch(\"b\")` รันทีละตัว: 0.2 + 0.2 = 0.4 วินาที ส่วน `asyncio.gather` เริ่มทั้งสอง coroutine พร้อมกัน ทั้งคู่ไปถึง `asyncio.sleep` แล้วพัก ช่วงรอจึงซ้อนกัน รวมแล้วประมาณ 0.2 วินาที `gather` คืนผลลัพธ์ตามลำดับที่เราส่ง coroutine เข้าไป เหมือน `Promise.all` ใน JavaScript",
      )},
      { warn: L(
        "Async helps only with **waiting** (I/O). It does not make CPU-heavy work faster, because there is still one thread. Also, calling a blocking function like `time.sleep` or `requests.get` inside `async def` freezes the whole event loop; use async versions (`asyncio.sleep`, `httpx.AsyncClient`) instead. Forgetting `await` gives you a coroutine object instead of a result, plus a 'coroutine was never awaited' warning.",
        "async ช่วยได้แค่กับการ **รอ** (I/O) มันไม่ได้ทำให้งานที่ใช้ CPU หนักเร็วขึ้น เพราะยังมีแค่ thread เดียว และการเรียก function ที่ block เช่น `time.sleep` หรือ `requests.get` ใน `async def` จะทำให้ event loop ทั้งตัวค้าง ให้ใช้เวอร์ชัน async (`asyncio.sleep`, `httpx.AsyncClient`) แทน ถ้าลืม `await` จะได้ coroutine object แทนผลลัพธ์ พร้อมคำเตือน 'coroutine was never awaited'",
      )},
      { code: `import asyncio

async def answer():
    return 42

async def main():
    wrong = answer()            # forgot await
    print(type(wrong).__name__) # coroutine
    print(await wrong)          # 42

asyncio.run(main())` },
      { summary: [
        L("`async def` makes a coroutine; `await` pauses it until a result is ready.", "`async def` สร้าง coroutine และ `await` พักมันไว้จนกว่าผลจะพร้อม"),
        L("`asyncio.run(main())` starts the event loop; `asyncio.gather(...)` runs coroutines concurrently.", "`asyncio.run(main())` เริ่ม event loop และ `asyncio.gather(...)` รัน coroutine พร้อมกัน"),
        L("Async speeds up waiting (I/O), not CPU work. Never call blocking functions inside `async def`.", "async ช่วยเรื่องการรอ (I/O) ไม่ใช่งาน CPU และอย่าเรียก function ที่ block ใน `async def`"),
      ]},
    ],
  },
];
