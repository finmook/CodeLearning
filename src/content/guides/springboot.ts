import { L, type Lesson } from "../types";

const JAVA = L("Java basics", "พื้นฐาน Java");
const CORE = L("Spring core", "แกนหลักของ Spring");
const WEB = L("Building REST APIs", "สร้าง REST API");
const DATA = L("Databases & data", "Database และข้อมูล");
const MORE = L("Security, testing & libraries", "Security, การทดสอบ และ library");

export const lessons: Lesson[] = [
  {
    title: L("Java essentials for interviews", "Java ที่จำเป็นสำหรับสัมภาษณ์"),
    section: JAVA,
    blocks: [
      { p: L(
        "Spring Boot is a Java framework, so you need Java first. You don't need all of Java for interviews, just the types and collections you'll use to solve problems and model data. This lesson covers those, plus the one comparison bug every Java interviewer checks for.",
        "Spring Boot เป็น framework ของ Java จึงต้องรู้ Java ก่อน ไม่ต้องรู้ Java ทั้งหมดเพื่อสัมภาษณ์ แค่ type และ collection ที่ใช้แก้โจทย์และออกแบบข้อมูล บทนี้สอนส่วนนั้น พร้อมบั๊กเรื่องการเปรียบเทียบที่ผู้สัมภาษณ์ Java ทุกคนจะเช็ก",
      )},
      { h: L("Primitives and objects", "Primitive และ object") },
      { p: L(
        "Java has **primitive** types (`int`, `long`, `double`, `boolean`, `char`) that hold values directly, and **object** types that hold references. Collections can only hold objects, so `int` gets automatically wrapped (**boxed**) into `Integer` when you put it in a `List`. Use `long` when values can exceed about 2.1 billion; `int` silently overflows.",
        "Java มี type แบบ **primitive** (`int`, `long`, `double`, `boolean`, `char`) ที่เก็บค่าโดยตรง และ type แบบ **object** ที่เก็บ reference collection เก็บได้แค่ object ดังนั้น `int` จะถูกห่อ (**boxing**) เป็น `Integer` อัตโนมัติเมื่อใส่ลงใน `List` ใช้ `long` เมื่อค่าอาจเกินประมาณ 2.1 พันล้าน เพราะ `int` จะ overflow แบบเงียบๆ",
      )},
      { code: `int n = 5;
long big = 1L << 40;          // the L suffix makes it a long literal
double d = 3.14;
char c = 'a';                 // single quotes for char
String s = "hello";           // double quotes for String
var list = new ArrayList<Integer>();   // 'var' infers the type (Java 10+)` },
      { p: L(
        "If you come from JavaScript, this is the first big difference. In JavaScript every number is one type, `number`, and a variable can hold anything. In Java you must say the type once, and the compiler then refuses to put the wrong kind of value in that variable. `var` does not change this: it only means 'work out the type from the right-hand side'. After `var n = 5;` the variable `n` is an `int` forever.",
        "ถ้ามาจาก JavaScript นี่คือความต่างใหญ่ข้อแรก ใน JavaScript ตัวเลขทุกตัวเป็น type เดียวคือ `number` และตัวแปรเก็บอะไรก็ได้ ส่วนใน Java ต้องบอก type หนึ่งครั้ง แล้ว compiler จะไม่ยอมให้ใส่ค่าผิดชนิดลงในตัวแปรนั้น `var` ไม่ได้เปลี่ยนกฎนี้ มันแค่แปลว่า 'ดู type จากฝั่งขวาเอง' หลัง `var n = 5;` ตัวแปร `n` จะเป็น `int` ตลอดไป",
      )},
      { p: L(
        "**What overflow looks like.** An `int` has 32 bits, so its largest value is `2,147,483,647`. Adding 1 does not give an error. The value wraps around to the most negative number. This is why sums of money, timestamps in milliseconds and IDs should be `long` (64 bits, up to about 9.2 × 10^18).",
        "**overflow หน้าตาเป็นอย่างไร** `int` มี 32 bit ค่าสูงสุดจึงเป็น `2,147,483,647` ถ้าบวก 1 จะไม่มี error แต่ค่าจะวนกลับไปเป็นเลขติดลบที่น้อยที่สุด นี่คือเหตุผลที่ผลรวมของเงิน เวลาหน่วย millisecond และ ID ควรเป็น `long` (64 bit ได้ถึงประมาณ 9.2 × 10^18)",
      )},
      { code: `int max = Integer.MAX_VALUE;      // 2147483647
System.out.println(max + 1);      // -2147483648   (wrapped around, no error!)

long safe = Integer.MAX_VALUE;
System.out.println(safe + 1);     // 2147483648    (long has room)

int a = 50_000, b = 50_000;
long wrong = a * b;               // -1794967296: multiplied as int FIRST, then widened
long right = (long) a * b;        // 2500000000:  cast one side before multiplying

System.out.println(7 / 2);        // 3    (int / int drops the decimal part)
System.out.println(7 / 2.0);      // 3.5  (one double makes it a double division)`, lang: "java" },
      { warn: L(
        "Unboxing `null` crashes. `Map.get` returns `null` for a missing key, so `int n = map.get(\"x\");` throws `NullPointerException` when `\"x\"` is not in the map: Java tries to turn `null` into an `int`. Use `getOrDefault` or keep the value as `Integer` and check it.",
        "การแกะ (unbox) `null` ทำให้ crash `Map.get` คืน `null` เมื่อไม่มี key ดังนั้น `int n = map.get(\"x\");` จะ throw `NullPointerException` ถ้าไม่มี `\"x\"` ใน map เพราะ Java พยายามแปลง `null` เป็น `int` ให้ใช้ `getOrDefault` หรือเก็บเป็น `Integer` แล้วตรวจก่อน",
      )},
      { h: L("Arrays", "Array") },
      { p: L(
        "Arrays have a fixed size chosen when you create them, and are filled with default values (`0`, `false`, `null`). The `Arrays` helper class sorts, fills and prints them.",
        "array มีขนาดคงที่ที่กำหนดตอนสร้าง และถูกเติมด้วยค่าเริ่มต้น (`0`, `false`, `null`) class ช่วย `Arrays` ใช้ sort, เติมค่า และพิมพ์ array",
      )},
      { code: `int[] arr = new int[n];
int[][] grid = new int[3][4];
Arrays.sort(arr);
Arrays.fill(arr, -1);
Arrays.toString(arr);         // "[-1, -1, ...]" — printing arr directly shows an address` },
      { h: L("The collections you'll use", "collection ที่ต้องใช้") },
      { p: L(
        "Declare variables with the **interface** type (`List`, `Map`) and create them with a concrete class (`ArrayList`, `HashMap`). That way you can swap the implementation later without changing other code.",
        "ประกาศตัวแปรด้วย type ที่เป็น **interface** (`List`, `Map`) แล้วสร้างด้วย class ที่เป็นตัวจริง (`ArrayList`, `HashMap`) ทำให้เปลี่ยน implementation ทีหลังได้โดยไม่ต้องแก้โค้ดส่วนอื่น",
      )},
      { code: `List<Integer> xs = new ArrayList<>(List.of(3, 1, 2));   // List.of alone is immutable
xs.add(4); xs.get(0); xs.size();
Collections.sort(xs);

Map<String, Integer> count = new HashMap<>();
count.put("a", count.getOrDefault("a", 0) + 1);
count.merge("b", 1, Integer::sum);            // the same idea, shorter

Set<Integer> seen = new HashSet<>();
seen.add(3); seen.contains(3);` },
      { p: L(
        "Let's trace the counting code on the word list `[\"a\", \"b\", \"a\"]`. It is the most common pattern in interview problems, so it helps to see each step:",
        "ลองไล่โค้ดนับคำกับ list `[\"a\", \"b\", \"a\"]` ทีละขั้น นี่คือรูปแบบที่เจอบ่อยที่สุดในโจทย์สัมภาษณ์ การเห็นทุกขั้นจึงช่วยได้มาก:",
      )},
      { list: [
        L("Start: `count` is `{}`.", "เริ่มต้น: `count` เป็น `{}`"),
        L("Word `\"a\"`: `getOrDefault(\"a\", 0)` returns `0` because the key is missing. We put `0 + 1`, so `count` is `{a=1}`.", "คำ `\"a\"`: `getOrDefault(\"a\", 0)` คืน `0` เพราะยังไม่มี key เราใส่ `0 + 1` ได้ `count` เป็น `{a=1}`"),
        L("Word `\"b\"`: same thing, `count` is `{a=1, b=1}`.", "คำ `\"b\"`: เหมือนเดิม ได้ `count` เป็น `{a=1, b=1}`"),
        L("Word `\"a\"` again: `getOrDefault` now returns `1`, we put `2`, so `count` is `{a=2, b=1}`. `put` on an existing key replaces the old value.", "คำ `\"a\"` อีกครั้ง: ตอนนี้ `getOrDefault` คืน `1` เราใส่ `2` ได้ `count` เป็น `{a=2, b=1}` การ `put` ซ้ำ key เดิมจะแทนที่ค่าเก่า"),
      ]},
      { code: `List<String> words = List.of("a", "b", "a");
Map<String, Integer> count = new HashMap<>();
for (String w : words) {
  count.merge(w, 1, Integer::sum);   // missing -> put 1; present -> old + 1
}
System.out.println(count);           // {a=2, b=1}   (HashMap order is not guaranteed)
System.out.println(count.get("z"));  // null         (missing key)`, lang: "java" },
      { tip: L(
        "`HashMap` and `HashSet` have no order. If you need keys in insertion order use `LinkedHashMap`; if you need them sorted use `TreeMap`. In JavaScript, a `Map` keeps insertion order, so this can surprise you.",
        "`HashMap` และ `HashSet` ไม่มีลำดับ ถ้าต้องการ key ตามลำดับที่ใส่ให้ใช้ `LinkedHashMap` ถ้าต้องการเรียงให้ใช้ `TreeMap` ใน JavaScript `Map` จำลำดับที่ใส่ไว้ เรื่องนี้จึงอาจทำให้แปลกใจได้",
      )},
      { p: L(
        "For stacks and queues, use `ArrayDeque`. The old `Stack` class is synchronised and slow. For a heap, use `PriorityQueue`, which is a min-heap by default.",
        "stack และ queue ให้ใช้ `ArrayDeque` class `Stack` แบบเก่า synchronized และช้า ส่วน heap ให้ใช้ `PriorityQueue` ซึ่งเป็น min-heap โดยค่าเริ่มต้น",
      )},
      { code: `Deque<Integer> stack = new ArrayDeque<>();
stack.push(1); stack.pop(); stack.peek();

Queue<Integer> q = new ArrayDeque<>();
q.offer(1); q.poll();

PriorityQueue<Integer> minHeap = new PriorityQueue<>();
PriorityQueue<Integer> maxHeap = new PriorityQueue<>(Comparator.reverseOrder());
PriorityQueue<int[]> byDist = new PriorityQueue<>((a, b) -> a[0] - b[0]);` },
      { h: L("== versus .equals()", "== กับ .equals()") },
      { p: L(
        "`==` on objects compares **references**: are these the same object in memory? `.equals()` compares **contents**. For Strings this matters constantly. For `Integer` it is sneakier: Java caches the objects for -128 to 127, so `==` returns true for small numbers in your tests and false for bigger ones in production.",
        "`==` กับ object เทียบ **reference** คือเป็น object ตัวเดียวกันใน memory หรือไม่ ส่วน `.equals()` เทียบ **เนื้อหา** เรื่องนี้สำคัญกับ String ตลอดเวลา และกับ `Integer` จะแอบซ่อนกว่า เพราะ Java cache object ของค่า -128 ถึง 127 ไว้ `==` จึงได้ true กับเลขเล็กๆ ตอนเทสต์ และได้ false กับเลขใหญ่ตอนใช้งานจริง",
      )},
      { code: `Integer a = 1000, b = 1000;
a == b          // false!
a.equals(b)     // true

String x = new String("hi");
x == "hi"       // false
x.equals("hi")  // true` },
      { p: L(
        "A picture helps. Think of a variable of object type as a piece of paper with an address written on it. `a == b` asks 'are the two addresses the same?'. `a.equals(b)` asks 'go to both houses and compare what is inside'. Two different `Integer` objects that both hold 1000 live at different addresses, so `==` says false.",
        "ลองนึกภาพ ตัวแปรที่เป็น object เหมือนกระดาษที่เขียนที่อยู่บ้านไว้ `a == b` ถามว่า 'ที่อยู่สองใบนี้เหมือนกันไหม' ส่วน `a.equals(b)` ถามว่า 'ไปที่บ้านทั้งสองหลังแล้วเทียบของข้างใน' object `Integer` สองตัวที่ต่างก็เก็บ 1000 อยู่คนละที่อยู่ `==` จึงตอบ false",
      )},
      { tip: L(
        "If either side can be `null`, use `Objects.equals(a, b)`. It returns true when both are null and never throws. `a.equals(b)` throws `NullPointerException` when `a` is null. A common trick is to put the constant first: `\"admin\".equals(role)` is safe even if `role` is null.",
        "ถ้าฝั่งใดฝั่งหนึ่งอาจเป็น `null` ให้ใช้ `Objects.equals(a, b)` ซึ่งคืน true เมื่อทั้งคู่เป็น null และไม่เคย throw ส่วน `a.equals(b)` จะ throw `NullPointerException` ถ้า `a` เป็น null เทคนิคที่ใช้บ่อยคือวางค่าคงที่ไว้หน้า: `\"admin\".equals(role)` ปลอดภัยแม้ `role` เป็น null",
      )},
      { h: L("Strings and records", "String และ record") },
      { p: L(
        "Strings are immutable, so build them with `StringBuilder` in loops. Note the inconsistent naming: arrays use `.length` (a field), Strings use `.length()` (a method), and collections use `.size()`. A **record** (Java 16+) is an immutable data class with the constructor, getters, `equals` and `toString` generated for you.",
        "String แก้ไขไม่ได้ จึงควรใช้ `StringBuilder` สร้าง string ในลูป ให้สังเกตชื่อที่ไม่เหมือนกัน: array ใช้ `.length` (field), String ใช้ `.length()` (method) และ collection ใช้ `.size()` ส่วน **record** (Java 16+) คือ data class ที่แก้ไขไม่ได้ ซึ่งสร้าง constructor, getter, `equals` และ `toString` ให้อัตโนมัติ",
      )},
      { code: `StringBuilder sb = new StringBuilder();
for (char ch : s.toCharArray()) sb.append(Character.toUpperCase(ch));
sb.reverse().toString();
s.charAt(0); s.substring(1, 3);      // end index is exclusive

record Point(int x, int y) {}
var p = new Point(1, 2);
p.x();                               // accessor is x(), not getX()` },
      { p: L(
        "Why does `StringBuilder` matter? A `String` can never change. So `s = s + ch` inside a loop creates a brand-new string each time and copies all the old characters into it. For 10,000 characters that is about 50 million character copies. `StringBuilder` keeps one growing buffer, so each `append` is cheap.",
        "ทำไม `StringBuilder` ถึงสำคัญ? `String` เปลี่ยนแปลงไม่ได้เลย ดังนั้น `s = s + ch` ในลูปจะสร้าง string ใหม่ทุกรอบ และ copy ตัวอักษรเก่าทั้งหมดลงไป ถ้ามี 10,000 ตัวอักษรจะ copy ประมาณ 50 ล้านครั้ง ส่วน `StringBuilder` มี buffer เดียวที่ขยายได้ การ `append` แต่ละครั้งจึงถูก",
      )},
      { p: L(
        "Records are worth learning well, because Spring code uses them for every request and response body. One line replaces a whole class. Here is what Java writes for you, and what it prints:",
        "record ควรเรียนให้เข้าใจ เพราะโค้ด Spring ใช้มันกับ body ของทุก request และ response บรรทัดเดียวแทน class ทั้ง class ได้ นี่คือสิ่งที่ Java เขียนให้ และสิ่งที่มันพิมพ์ออกมา:",
      )},
      { code: `record User(String name, int age) {
  User {                                    // "compact constructor": runs before fields are set
    if (age < 0) throw new IllegalArgumentException("age < 0");
  }
}

var u1 = new User("Ada", 36);
var u2 = new User("Ada", 36);
System.out.println(u1);              // User[name=Ada, age=36]   (toString is generated)
System.out.println(u1.equals(u2));   // true   (equals compares every field)
System.out.println(u1 == u2);        // false  (still two different objects)
System.out.println(u1.name());       // Ada
// u1.age = 40;                      // compile error: record fields are final
var older = new User(u1.name(), 37); // to "change" a record, make a new one`, lang: "java" },
      { warn: L(
        "Don't use records for JPA `@Entity` classes. JPA needs a no-argument constructor and changes fields after loading, and record fields are `final`. Use records for DTOs (data you send or receive) and normal classes for entities.",
        "อย่าใช้ record เป็น class `@Entity` ของ JPA เพราะ JPA ต้องการ constructor ที่ไม่มี argument และแก้ field หลังโหลด แต่ field ของ record เป็น `final` ให้ใช้ record กับ DTO (ข้อมูลที่ส่งหรือรับ) และใช้ class ธรรมดากับ entity",
      )},
      { summary: [
        L("Primitives hold values; collections hold boxed objects. Use `long` for big numbers.", "primitive เก็บค่าตรงๆ collection เก็บ object ที่ถูก box ใช้ `long` กับเลขใหญ่"),
        L("Declare with interfaces (`List`, `Map`); use `ArrayDeque` for stacks and queues, `PriorityQueue` for heaps.", "ประกาศด้วย interface (`List`, `Map`) ใช้ `ArrayDeque` ทำ stack และ queue และ `PriorityQueue` ทำ heap"),
        L("Compare objects with `.equals()`, never `==`.", "เทียบ object ด้วย `.equals()` ห้ามใช้ `==`"),
        L("`StringBuilder` in loops; `record` for immutable data.", "ใช้ `StringBuilder` ในลูป และ `record` กับข้อมูลที่แก้ไขไม่ได้"),
      ]},
    ],
  },
  {
    title: L("Control flow: if, switch & loops", "Control flow: if, switch และลูป"),
    section: JAVA,
    blocks: [
      { p: L(
        "Every program is built from three moves: do things in order, choose between paths (`if`, `switch`), and repeat (loops). Java's versions look like C, but modern Java adds a cleaner `switch` and pattern matching. This lesson shows each form and when to reach for it.",
        "ทุกโปรแกรมสร้างจาก 3 อย่าง: ทำตามลำดับ เลือกทาง (`if`, `switch`) และทำซ้ำ (ลูป) ของ Java หน้าตาคล้าย C แต่ Java สมัยใหม่เพิ่ม `switch` ที่สะอาดกว่าและ pattern matching บทนี้แสดงแต่ละแบบและบอกว่าควรใช้เมื่อไหร่",
      )},
      { h: L("if / else and the ternary", "if / else และ ternary") },
      { p: L(
        "Conditions must be a real `boolean`. Unlike JavaScript, Java won't treat `0` or `null` as false, so `if (count)` doesn't compile. Use `&&` and `||`, which short-circuit: in `user != null && user.isAdmin()`, the second part never runs when `user` is null. For a simple choice between two values, the ternary `cond ? a : b` is shorter.",
        "เงื่อนไขต้องเป็น `boolean` จริงๆ Java ไม่ถือว่า `0` หรือ `null` เป็น false แบบ JavaScript ดังนั้น `if (count)` จะ compile ไม่ผ่าน ใช้ `&&` และ `||` ซึ่ง short-circuit: ใน `user != null && user.isAdmin()` ส่วนหลังจะไม่ถูกรันเลยถ้า `user` เป็น null ถ้าแค่เลือกระหว่างสองค่า ternary `cond ? a : b` จะสั้นกว่า",
      )},
      { code: `if (score >= 80) {
  grade = "A";
} else if (score >= 70) {
  grade = "B";
} else {
  grade = "F";
}

String label = stock > 0 ? "in stock" : "sold out";

// pattern matching for instanceof (Java 16+): test and cast in one step
if (shape instanceof Circle c) {
  area = Math.PI * c.r() * c.r();
}` },
      { h: L("switch: old and new", "switch: แบบเก่าและแบบใหม่") },
      { p: L(
        "The old `switch` with `case X:` falls through to the next case unless you write `break`, a classic bug. The **arrow switch** (Java 14+) never falls through, can return a value, and the compiler checks that an enum switch covers every value.",
        "`switch` แบบเก่าที่ใช้ `case X:` จะไหลต่อไป case ถัดไปถ้าไม่เขียน `break` ซึ่งเป็นบั๊กคลาสสิก **switch แบบลูกศร** (Java 14+) ไม่ไหลต่อ คืนค่าได้ และ compiler เช็กให้ว่า switch ของ enum ครอบคลุมทุกค่า",
      )},
      { code: `// old style: needs break
switch (day) {
  case SAT:
  case SUN:
    type = "weekend";
    break;
  default:
    type = "weekday";
}

// arrow style: an expression, no fall-through
String type = switch (day) {
  case SAT, SUN -> "weekend";
  default -> "weekday";
};

int fee = switch (status) {
  case NEW -> 0;
  case LATE -> {
    log.warn("late order");
    yield 50;                 // 'yield' returns a value from a block
  }
  default -> 10;
};` },
      { p: L(
        "Here is the fall-through bug in action. Someone forgot the `break` after `case 1`. Follow what happens when `level` is `1`: Java jumps to `case 1`, runs its line, sees no `break`, and keeps running the lines of `case 2` and `default` too.",
        "นี่คือบั๊กการไหลต่อของจริง มีคนลืม `break` หลัง `case 1` ลองตามดูว่าเกิดอะไรเมื่อ `level` เป็น `1`: Java กระโดดไปที่ `case 1` รันบรรทัดของมัน ไม่เจอ `break` จึงรันบรรทัดของ `case 2` และ `default` ต่อไปด้วย",
      )},
      { code: `int level = 1;
switch (level) {
  case 1:
    System.out.println("bronze");
  case 2:
    System.out.println("silver");
    break;
  default:
    System.out.println("none");
}
// prints:
// bronze
// silver      <- fell through from case 1 because there was no break

String tier = switch (level) {   // the arrow form cannot fall through
  case 1 -> "bronze";
  case 2 -> "silver";
  default -> "none";
};
System.out.println(tier);        // bronze`, lang: "java" },
      { tip: L(
        "Switch on strings works too: `case \"GET\" -> ...`. With an `enum`, an arrow `switch` used as an expression must cover every constant (or have `default`), so adding a new enum value later gives you a compile error in every switch you forgot to update. That is a feature, not an annoyance.",
        "switch กับ string ก็ได้: `case \"GET\" -> ...` ถ้าใช้กับ `enum` switch แบบลูกศรที่ใช้เป็น expression ต้องครอบคลุมทุกค่า (หรือมี `default`) เมื่อเพิ่มค่าใหม่ใน enum ทีหลัง จะได้ compile error ในทุก switch ที่ลืมแก้ นี่เป็นข้อดี ไม่ใช่ความน่ารำคาญ",
      )},
      { h: L("Loops", "ลูป") },
      { p: L(
        "Use the **classic for** when you need the index, the **for-each** when you just need each element, and **while** when you don't know in advance how many times to loop. `break` leaves the loop; `continue` skips to the next round. To leave nested loops at once, put a **label** on the outer loop.",
        "ใช้ **for แบบคลาสสิก** เมื่อต้องการ index, ใช้ **for-each** เมื่อแค่ต้องการแต่ละสมาชิก และใช้ **while** เมื่อไม่รู้ล่วงหน้าว่าจะวนกี่รอบ `break` ออกจากลูป `continue` ข้ามไปรอบถัดไป ถ้าต้องการออกจากลูปซ้อนในครั้งเดียว ให้ติด **label** ที่ลูปนอก",
      )},
      { code: `for (int i = 0; i < arr.length; i++) { sum += arr[i]; }

for (String name : names) { System.out.println(name); }

for (Map.Entry<String, Integer> e : counts.entrySet()) {
  System.out.println(e.getKey() + " = " + e.getValue());
}

int lo = 0, hi = n - 1;
while (lo <= hi) { /* binary search */ }

outer:
for (int r = 0; r < rows; r++) {
  for (int c = 0; c < cols; c++) {
    if (grid[r][c] == target) break outer;
  }
}` },
      { warn: L(
        "Don't remove items from a list inside a for-each over the same list; it throws `ConcurrentModificationException`. Use `list.removeIf(x -> ...)` or an explicit `Iterator` instead.",
        "อย่าลบสมาชิกออกจาก list ระหว่าง for-each บน list เดียวกัน จะได้ `ConcurrentModificationException` ให้ใช้ `list.removeIf(x -> ...)` หรือ `Iterator` แทน",
      )},
      { h: L("Exceptions as control flow", "Exception ในฐานะ control flow") },
      { p: L(
        "`try` / `catch` / `finally` handles errors. **Checked** exceptions (like `IOException`) must be caught or declared with `throws`; **unchecked** ones (`RuntimeException` and its children) don't. Spring code mostly throws unchecked exceptions. Use **try-with-resources** for anything that must be closed.",
        "`try` / `catch` / `finally` ใช้จัดการ error exception แบบ **checked** (เช่น `IOException`) ต้อง catch หรือประกาศ `throws` ส่วนแบบ **unchecked** (`RuntimeException` และลูกของมัน) ไม่ต้อง โค้ด Spring ส่วนใหญ่ throw แบบ unchecked และใช้ **try-with-resources** กับทุกอย่างที่ต้องปิด",
      )},
      { code: `try (var reader = Files.newBufferedReader(path)) {   // closed automatically
  return reader.readLine();
} catch (IOException e) {
  throw new UncheckedIOException(e);
} finally {
  log.info("done");
}` },
      { p: L(
        "Follow the order of execution in the example below. `parse(\"42\")` runs the `try` block, returns, and then `finally` still runs before the caller gets the value. `parse(\"abc\")` throws inside `Integer.parseInt`, so the rest of the `try` block is skipped, the `catch` block runs, and then `finally` runs. `finally` always runs, which is why it is used for clean-up.",
        "ลองตามลำดับการทำงานในตัวอย่างข้างล่าง `parse(\"42\")` รันบล็อก `try` แล้ว return แต่ `finally` ยังทำงานก่อนที่ผู้เรียกจะได้ค่า ส่วน `parse(\"abc\")` throw ใน `Integer.parseInt` โค้ดที่เหลือใน `try` จึงถูกข้าม บล็อก `catch` ทำงาน แล้ว `finally` ทำงาน `finally` ทำงานเสมอ จึงใช้สำหรับเก็บกวาด",
      )},
      { code: `static int parse(String s) {
  try {
    int n = Integer.parseInt(s);
    System.out.println("parsed " + n);
    return n;
  } catch (NumberFormatException e) {
    System.out.println("bad input: " + s);
    return -1;
  } finally {
    System.out.println("finally");
  }
}

parse("42");    // prints: parsed 42 / finally        returns 42
parse("abc");   // prints: bad input: abc / finally   returns -1`, lang: "java" },
      { warn: L(
        "Never write an empty `catch (Exception e) {}`. The error disappears, the program continues with wrong data, and nobody knows why. At minimum log it, or wrap it and throw again. In Spring, it is usually best to let the exception travel up to a global handler (you will see `@RestControllerAdvice` later).",
        "ห้ามเขียน `catch (Exception e) {}` ที่ว่างเปล่า error จะหายไป โปรแกรมทำงานต่อด้วยข้อมูลที่ผิด และไม่มีใครรู้สาเหตุ อย่างน้อยให้ log ไว้ หรือห่อแล้ว throw ต่อ ใน Spring วิธีที่ดีที่สุดมักเป็นการปล่อยให้ exception ขึ้นไปถึงตัวจัดการรวม (จะเห็น `@RestControllerAdvice` ในบทหลัง)",
      )},
      { summary: [
        L("Conditions must be `boolean`; `&&` / `||` short-circuit.", "เงื่อนไขต้องเป็น `boolean` และ `&&` / `||` short-circuit"),
        L("Prefer the arrow `switch`: no fall-through, returns a value, `yield` inside blocks.", "ใช้ `switch` แบบลูกศร: ไม่ไหลต่อ คืนค่าได้ และใช้ `yield` ในบล็อก"),
        L("for = need index, for-each = each element, while = unknown count; labels break nested loops.", "for = ต้องการ index, for-each = แต่ละสมาชิก, while = ไม่รู้จำนวนรอบ และใช้ label ออกจากลูปซ้อน"),
        L("Don't modify a list while for-each-ing it; use `removeIf`.", "อย่าแก้ list ระหว่าง for-each ให้ใช้ `removeIf`"),
      ]},
    ],
  },
  {
    title: L("Lambdas, streams & Optional", "Lambda, stream และ Optional"),
    section: JAVA,
    blocks: [
      { p: L(
        "Modern Java code processes collections with **streams**: a chain of steps like filter, map and collect, instead of hand-written loops. Spring code also uses **Optional** everywhere, for example as the return type of `findById`. This lesson shows how to read and write both.",
        "โค้ด Java สมัยใหม่จัดการ collection ด้วย **stream** คือการต่อขั้นตอนเป็นสาย เช่น filter, map และ collect แทนการเขียนลูปเอง และโค้ด Spring ใช้ **Optional** ทุกที่ เช่นเป็น return type ของ `findById` บทนี้สอนวิธีอ่านและเขียนทั้งสองอย่าง",
      )},
      { h: L("Lambdas and method references", "Lambda และ method reference") },
      { p: L(
        "A **lambda** is a short anonymous function: `u -> u.age() >= 18`. When a lambda just calls one existing method, you can write a **method reference** instead: `User::name` means `u -> u.name()`.",
        "**lambda** คือ function สั้นๆ ที่ไม่มีชื่อ เช่น `u -> u.age() >= 18` ถ้า lambda แค่เรียก method ที่มีอยู่แล้วตัวเดียว เขียนเป็น **method reference** แทนได้ `User::name` แปลว่า `u -> u.name()`",
      )},
      { p: L(
        "It looks like a JavaScript arrow function, with `->` instead of `=>`. The difference is that Java needs a **type** for every value, so a lambda always becomes an object of some **functional interface**: an interface with exactly one abstract method. You rarely write these interfaces yourself; Java ships the common ones.",
        "หน้าตาเหมือน arrow function ของ JavaScript แต่ใช้ `->` แทน `=>` ความต่างคือ Java ต้องมี **type** ให้ทุกค่า lambda จึงกลายเป็น object ของ **functional interface** เสมอ คือ interface ที่มี abstract method แค่ตัวเดียว เราแทบไม่ต้องเขียน interface พวกนี้เอง เพราะ Java มีตัวที่ใช้บ่อยมาให้แล้ว",
      )},
      { code: `Predicate<User> isAdult = u -> u.age() >= 18;      // takes a User, returns boolean
Function<User, String> getName = User::name;        // takes a User, returns a String
Supplier<List<String>> newList = ArrayList::new;    // takes nothing, returns a value
Consumer<String> print = System.out::println;       // takes a value, returns nothing
Comparator<User> byAge = (a, b) -> Integer.compare(a.age(), b.age());

isAdult.test(new User("Ada", 36));   // true
getName.apply(new User("Bo", 9));    // "Bo"

// JavaScript:  users.filter(u => u.age >= 18)
// Java:        users.stream().filter(u -> u.age() >= 18).toList()`, lang: "java" },
      { warn: L(
        "A lambda can only read local variables that are **effectively final** (never reassigned). `int total = 0; list.forEach(x -> total += x);` does not compile. Use a stream terminal operation such as `sum()` instead of changing an outer variable.",
        "lambda อ่านตัวแปร local ได้เฉพาะตัวที่เป็น **effectively final** (ไม่เคยถูกกำหนดค่าใหม่) `int total = 0; list.forEach(x -> total += x);` จะ compile ไม่ผ่าน ให้ใช้ operation ปลายทางของ stream อย่าง `sum()` แทนการแก้ตัวแปรข้างนอก",
      )},
      { h: L("A stream pipeline", "Stream pipeline") },
      { p: L(
        "A stream has three parts: a **source** (`users.stream()`), zero or more **intermediate** operations that each return a new stream (`filter`, `map`, `sorted`), and one **terminal** operation that produces the result (`toList`, `collect`, `sum`). Read the chain top to bottom like a sentence.",
        "stream มี 3 ส่วน: **ต้นทาง** (`users.stream()`), operation **ระหว่างทาง** กี่ตัวก็ได้ที่แต่ละตัวคืน stream ใหม่ (`filter`, `map`, `sorted`) และ operation **ปลายทาง** หนึ่งตัวที่ให้ผลลัพธ์ (`toList`, `collect`, `sum`) อ่านสายนี้จากบนลงล่างเหมือนอ่านประโยค",
      )},
      { code: `List<String> adultNames = users.stream()       // for each user
    .filter(u -> u.age() >= 18)                 // keep adults
    .sorted(Comparator.comparing(User::name))   // sort by name
    .map(User::name)                            // take the name
    .toList();                                  // collect into a list (Java 16+)` },
      { p: L(
        "Let's run it by hand on three users: Ada (36), Bo (9) and Cy (20). Each step takes the output of the step above:",
        "ลองรันด้วยมือกับผู้ใช้สามคน: Ada (36), Bo (9) และ Cy (20) แต่ละขั้นรับผลลัพธ์จากขั้นก่อนหน้า:",
      )},
      { list: [
        L("`stream()`: Ada(36), Bo(9), Cy(20).", "`stream()`: Ada(36), Bo(9), Cy(20)"),
        L("`filter(age >= 18)`: Bo is dropped. Ada(36), Cy(20).", "`filter(age >= 18)`: ตัด Bo ออก เหลือ Ada(36), Cy(20)"),
        L("`sorted(by name)`: already in order. Ada(36), Cy(20).", "`sorted(by name)`: เรียงอยู่แล้ว ได้ Ada(36), Cy(20)"),
        L("`map(User::name)`: each user becomes just a string. \"Ada\", \"Cy\".", "`map(User::name)`: ผู้ใช้แต่ละคนกลายเป็น string อย่างเดียว ได้ \"Ada\", \"Cy\""),
        L("`toList()`: the result is `[Ada, Cy]`, an unmodifiable list.", "`toList()`: ผลลัพธ์คือ `[Ada, Cy]` เป็น list ที่แก้ไขไม่ได้"),
      ]},
      { p: L(
        "The same thing written as a plain loop, for comparison. Both are correct; the stream version says *what* you want, the loop says *how* to do it step by step.",
        "เทียบกับการเขียนเป็นลูปธรรมดา ทั้งสองแบบถูกต้อง แบบ stream บอกว่า *ต้องการอะไร* ส่วนลูปบอกว่า *ทำอย่างไร* ทีละขั้น",
      )},
      { code: `List<User> adults = new ArrayList<>();
for (User u : users) {
  if (u.age() >= 18) adults.add(u);
}
adults.sort(Comparator.comparing(User::name));
List<String> adultNames = new ArrayList<>();
for (User u : adults) adultNames.add(u.name());`, lang: "java" },
      { p: L(
        "`Collectors` handles grouping and joining. `mapToInt` switches to a stream of primitives, which has `sum`, `average` and `max`.",
        "`Collectors` ใช้จัดกลุ่มและต่อข้อความ ส่วน `mapToInt` เปลี่ยนเป็น stream ของ primitive ซึ่งมี `sum`, `average` และ `max`",
      )},
      { code: `Map<String, List<User>> byCity = users.stream()
    .collect(Collectors.groupingBy(User::city));

Map<String, Long> countByCity = users.stream()
    .collect(Collectors.groupingBy(User::city, Collectors.counting()));

int total = orders.stream().mapToInt(Order::amount).sum();
boolean anyAdmin = users.stream().anyMatch(User::isAdmin);
String csv = names.stream().collect(Collectors.joining(", "));` },
      { p: L(
        "What do these produce? With users Ada (Bangkok), Bo (Chiang Mai) and Cy (Bangkok), and orders of 100, 250 and 50:",
        "ผลลัพธ์เป็นอย่างไร? สมมติผู้ใช้ Ada (Bangkok), Bo (Chiang Mai), Cy (Bangkok) และ order ราคา 100, 250, 50:",
      )},
      { code: `byCity       // {Bangkok=[Ada, Cy], Chiang Mai=[Bo]}   (users shown by name; map order may vary)
countByCity  // {Bangkok=2, Chiang Mai=1}
total        // 400
anyAdmin     // false (if nobody is an admin)
csv          // "Ada, Bo, Cy"`, lang: "text" },
      { tip: L(
        "Streams are **lazy**: nothing runs until the terminal operation. A stream can also be used only once; calling a second terminal operation on it throws an exception.",
        "stream เป็นแบบ **lazy** ไม่มีอะไรทำงานจนกว่าจะถึง operation ปลายทาง และ stream ใช้ได้ครั้งเดียว ถ้าเรียก operation ปลายทางซ้ำจะได้ exception",
      )},
      { h: L("Optional", "Optional") },
      { p: L(
        "`Optional<T>` is a box that either holds a value or is empty. It makes 'this might be missing' part of the method signature, so callers can't forget to handle it. Don't call `.get()` directly; it throws if empty. Transform with `map`, supply a default with `orElse`, or fail clearly with `orElseThrow`.",
        "`Optional<T>` คือกล่องที่มีค่าหรือว่างเปล่า มันทำให้ 'ค่านี้อาจไม่มี' เป็นส่วนหนึ่งของ signature ของ method ผู้เรียกจึงลืมจัดการไม่ได้ อย่าเรียก `.get()` ตรงๆ เพราะจะ throw ถ้าว่าง ให้แปลงด้วย `map` ใส่ค่าสำรองด้วย `orElse` หรือ fail อย่างชัดเจนด้วย `orElseThrow`",
      )},
      { code: `Optional<User> found = repo.findById(id);

String name = found.map(User::name).orElse("anonymous");
User u = found.orElseThrow(() -> new NotFoundException(id));
found.ifPresent(user -> log.info("found {}", user.name()));` },
      { p: L(
        "Read the three lines with two cases. If user 7 exists and is called Ada: `name` is `\"Ada\"`, `u` is the user, and the log line is printed. If user 7 does not exist: `map` does nothing and `orElse` gives `\"anonymous\"`, `orElseThrow` throws your `NotFoundException`, and `ifPresent` does nothing. No `if (x != null)` needed anywhere.",
        "อ่านสามบรรทัดนี้กับสองกรณี ถ้ามีผู้ใช้ 7 ชื่อ Ada: `name` เป็น `\"Ada\"`, `u` คือผู้ใช้คนนั้น และบรรทัด log ถูกพิมพ์ ถ้าไม่มีผู้ใช้ 7: `map` ไม่ทำอะไรและ `orElse` ให้ `\"anonymous\"`, `orElseThrow` throw `NotFoundException` ของเรา และ `ifPresent` ไม่ทำอะไร ไม่ต้องเขียน `if (x != null)` เลยสักที่",
      )},
      { tip: L(
        "`orElse(x)` always evaluates `x`, even when the value is present. If building the default is expensive (a database call), use `orElseGet(() -> loadDefault())`, which only runs when the Optional is empty.",
        "`orElse(x)` คำนวณ `x` เสมอ แม้มีค่าอยู่แล้ว ถ้าการสร้างค่าสำรองแพง (เช่นเรียก database) ให้ใช้ `orElseGet(() -> loadDefault())` ซึ่งทำงานเฉพาะเมื่อ Optional ว่าง",
      )},
      { warn: L(
        "Use `Optional` as a return type only. Don't use it for fields or parameters, and never return `null` from a method declared to return `Optional`.",
        "ใช้ `Optional` เป็น return type เท่านั้น อย่าใช้กับ field หรือ parameter และห้าม return `null` จาก method ที่ประกาศว่าคืน `Optional`",
      )},
      { summary: [
        L("`User::name` is shorthand for `u -> u.name()`.", "`User::name` เป็นรูปย่อของ `u -> u.name()`"),
        L("Stream = source → intermediate ops → one terminal op. Lazy and single-use.", "stream = ต้นทาง → operation ระหว่างทาง → operation ปลายทางหนึ่งตัว เป็นแบบ lazy และใช้ได้ครั้งเดียว"),
        L("`groupingBy`, `counting`, `joining`, `mapToInt().sum()` cover most needs.", "`groupingBy`, `counting`, `joining`, `mapToInt().sum()` ครอบคลุมงานส่วนใหญ่"),
        L("Unwrap Optional with `map`/`orElse`/`orElseThrow`, not `get()`.", "แกะ Optional ด้วย `map`/`orElse`/`orElseThrow` ไม่ใช่ `get()`"),
      ]},
    ],
  },
  {
    title: L("How Spring Boot works", "Spring Boot ทำงานอย่างไร"),
    section: CORE,
    blocks: [
      { p: L(
        "Spring Boot can feel like magic: you write a class with a few annotations and suddenly there's a web server, a database pool and JSON conversion. None of it is magic. This lesson walks through what happens from `main()` to the first HTTP response, so you can explain it in an interview and debug it when it goes wrong.",
        "Spring Boot อาจดูเหมือนเวทมนตร์: เขียน class ที่มี annotation ไม่กี่ตัวแล้วก็มี web server, connection pool ของ database และการแปลง JSON ขึ้นมาเอง แต่ไม่มีอะไรเป็นเวทมนตร์ บทนี้ไล่ดูว่าเกิดอะไรขึ้นตั้งแต่ `main()` ถึง HTTP response แรก เพื่อให้อธิบายได้ตอนสัมภาษณ์ และ debug ได้ตอนมันพัง",
      )},
      { h: L("Spring vs Spring Boot", "Spring กับ Spring Boot") },
      { p: L(
        "**Spring Framework** is the core: the container that creates beans, plus modules for web (Spring MVC), data, security and so on. Plain Spring needs a lot of setup. **Spring Boot** sits on top and adds three things: **starters** (one dependency that pulls in a tested set of libraries), **auto-configuration** (sensible beans created for you), and an **embedded server** so the app runs as a plain `java -jar`.",
        "**Spring Framework** คือแกนหลัก: container ที่สร้าง bean และ module สำหรับ web (Spring MVC), data, security ฯลฯ Spring เปล่าๆ ต้องตั้งค่าเยอะ **Spring Boot** อยู่ด้านบนและเพิ่ม 3 อย่าง: **starter** (dependency ตัวเดียวที่ดึงชุด library ที่ทดสอบแล้วมาให้), **auto-configuration** (สร้าง bean ที่เหมาะสมให้อัตโนมัติ) และ **embedded server** ทำให้รันแอปด้วย `java -jar` ธรรมดาได้",
      )},
      { p: L(
        "A comparison with Express helps. In Express **you** call things: you create `app`, register each route, plug in middleware in order, pick a database library and call `app.listen(3000)`. In Spring **the framework** calls you: you write classes and mark them with annotations, and Spring finds them, creates them, connects them and calls your methods when a request arrives. This 'the framework calls you' idea is called **inversion of control**, and it is the reason Spring code has so little setup code.",
        "การเทียบกับ Express ช่วยได้ ใน Express **เรา** เป็นคนเรียก: สร้าง `app` ลงทะเบียนแต่ละ route เสียบ middleware ตามลำดับ เลือก library ของ database แล้วเรียก `app.listen(3000)` ส่วนใน Spring **framework** เป็นคนเรียกเรา: เราเขียน class แล้วติด annotation จากนั้น Spring หา class เจอ สร้าง ต่อเข้าหากัน และเรียก method ของเราเมื่อมี request เข้ามา แนวคิด 'framework เรียกเรา' นี้เรียกว่า **inversion of control** และเป็นเหตุผลที่โค้ด Spring มีโค้ดตั้งค่าน้อยมาก",
      )},
      { code: `// Express: you wire everything by hand
const app = express();
app.use(express.json());                      // JSON body parser
app.get("/api/hello", (req, res) => res.json({ msg: "hi" }));
app.listen(3000);`, lang: "js", label: "Express" },
      { code: `// Spring Boot: you declare, Spring wires
@SpringBootApplication
public class App {
  public static void main(String[] args) { SpringApplication.run(App.class, args); }
}

@RestController
class HelloController {
  @GetMapping("/api/hello")
  Map<String, String> hello() { return Map.of("msg", "hi"); }   // Jackson turns this into JSON
}`, lang: "java", label: "Spring Boot" },
      { p: L(
        "Two words you will see everywhere: the **classpath** is the list of JAR files (libraries) your app was started with; Maven or Gradle builds it from your dependencies. A **bean** is any object that Spring creates and manages for you. Auto-configuration looks at the classpath to decide which beans to create.",
        "มีสองคำที่จะเห็นทุกที่: **classpath** คือรายการไฟล์ JAR (library) ที่แอปถูกเปิดขึ้นมาด้วย Maven หรือ Gradle สร้างมันจาก dependency ของเรา ส่วน **bean** คือ object ใดๆ ที่ Spring สร้างและดูแลให้ auto-configuration ดู classpath เพื่อตัดสินว่าจะสร้าง bean อะไรบ้าง",
      )},
      { h: L("Starters", "Starter") },
      { p: L(
        "Instead of choosing compatible versions of Tomcat, Jackson and Hibernate yourself, you add a starter. The Spring Boot parent manages versions, so you don't write version numbers for these.",
        "แทนที่จะเลือก version ของ Tomcat, Jackson และ Hibernate ที่เข้ากันได้เอง เราแค่เพิ่ม starter แล้ว Spring Boot parent จะจัดการ version ให้ จึงไม่ต้องเขียนเลข version ของพวกนี้",
      )},
      { list: [
        L("`spring-boot-starter-web`: Spring MVC, embedded Tomcat, Jackson for JSON.", "`spring-boot-starter-web`: Spring MVC, Tomcat ฝังในตัว, Jackson สำหรับ JSON"),
        L("`spring-boot-starter-data-jpa`: Hibernate, Spring Data, the HikariCP connection pool.", "`spring-boot-starter-data-jpa`: Hibernate, Spring Data, connection pool HikariCP"),
        L("`spring-boot-starter-validation`: Bean Validation (`@NotBlank`, `@Email`).", "`spring-boot-starter-validation`: Bean Validation (`@NotBlank`, `@Email`)"),
        L("`spring-boot-starter-security`: Spring Security.", "`spring-boot-starter-security`: Spring Security"),
        L("`spring-boot-starter-test`: JUnit 5, Mockito, AssertJ, MockMvc.", "`spring-boot-starter-test`: JUnit 5, Mockito, AssertJ, MockMvc"),
        L("`spring-boot-starter-actuator`: health checks and metrics endpoints.", "`spring-boot-starter-actuator`: endpoint สำหรับ health check และ metric"),
      ]},
      { h: L("What happens at startup", "เกิดอะไรขึ้นตอน startup") },
      { p: L(
        "`SpringApplication.run(App.class, args)` does roughly this, in order:",
        "`SpringApplication.run(App.class, args)` ทำงานประมาณนี้ตามลำดับ:",
      )},
      { list: [
        L("**1. Load configuration** from `application.yml`, environment variables and command-line arguments, and pick the active profile.", "**1. โหลด configuration** จาก `application.yml`, environment variable และ argument ของ command line แล้วเลือก profile ที่ใช้งาน"),
        L("**2. Create the ApplicationContext**, the container that will hold every bean.", "**2. สร้าง ApplicationContext** ซึ่งเป็น container ที่จะเก็บทุก bean"),
        L("**3. Component scan:** find every `@Component`, `@Service`, `@Repository`, `@Controller` and `@Configuration` class in your package and below.", "**3. Component scan:** หาทุก class ที่มี `@Component`, `@Service`, `@Repository`, `@Controller` และ `@Configuration` ใน package ของเราและข้างใต้"),
        L("**4. Auto-configuration:** look at what's on the classpath and what you've already defined, then add the missing beans (a `DataSource`, an `ObjectMapper`, a `DispatcherServlet`…).", "**4. Auto-configuration:** ดูว่ามีอะไรใน classpath และเรากำหนดอะไรไว้แล้ว แล้วเพิ่ม bean ที่ยังขาด (`DataSource`, `ObjectMapper`, `DispatcherServlet`…)"),
        L("**5. Create and wire beans** in dependency order, injecting each into the constructors that need it. Circular dependencies fail here.", "**5. สร้างและต่อ bean** ตามลำดับ dependency โดย inject เข้า constructor ที่ต้องการ dependency วนกันจะ fail ตรงนี้"),
        L("**6. Wrap beans in proxies** where needed (`@Transactional`, `@Async`, security), so extra behaviour runs around your methods.", "**6. ครอบ bean ด้วย proxy** ตามที่จำเป็น (`@Transactional`, `@Async`, security) เพื่อให้พฤติกรรมเพิ่มเติมทำงานรอบ method ของเรา"),
        L("**7. Start the embedded server** (Tomcat on port 8080 by default) and run any `CommandLineRunner` beans.", "**7. เปิด embedded server** (ค่าเริ่มต้นคือ Tomcat ที่ port 8080) แล้วรัน bean ที่เป็น `CommandLineRunner`"),
      ]},
      { p: L(
        "You can see these steps in the startup log. Learn to read it: most startup problems are explained in the last lines before the app stops. A healthy start looks roughly like this (shortened):",
        "เราเห็นขั้นตอนเหล่านี้ได้ใน log ตอน startup ควรฝึกอ่านมัน ปัญหาตอน startup ส่วนใหญ่ถูกอธิบายไว้ในบรรทัดท้ายๆ ก่อนแอปหยุด การ start ที่ปกติจะหน้าตาประมาณนี้ (ตัดให้สั้นลง):",
      )},
      { code: `Starting ShopApplication using Java 21 with PID 4120
No active profile set, falling back to 1 default profile: "default"     <- step 1
Tomcat initialized with port 8080 (http)
HikariPool-1 - Start completed.                                          <- DataSource bean created
Tomcat started on port 8080 (http) with context path '/'                 <- step 7
Started ShopApplication in 2.31 seconds`, lang: "text" },
      { p: L(
        "And a failed start usually ends with a block like this. Scroll past the long stack trace to it: the `Description` names the bean that could not be created and the reason, and `Action` suggests a fix.",
        "ส่วนการ start ที่ล้มเหลวมักจบด้วยบล็อกแบบนี้ ให้เลื่อนผ่าน stack trace ยาวๆ ลงมาหามัน ส่วน `Description` บอกชื่อ bean ที่สร้างไม่ได้และเหตุผล และ `Action` แนะนำวิธีแก้",
      )},
      { code: `***************************
APPLICATION FAILED TO START
***************************
Description:
Parameter 0 of constructor in com.shop.order.OrderService required a bean
of type 'com.shop.payment.PaymentClient' that could not be found.

Action:
Consider defining a bean of type 'com.shop.payment.PaymentClient' in your configuration.`, lang: "text" },
      { tip: L(
        "'required a bean ... that could not be found' almost always means one of three things: the class has no `@Component`/`@Service`, it is outside the main class's package so scanning never saw it, or it is an interface with no implementation.",
        "'required a bean ... that could not be found' เกือบทุกครั้งเกิดจากหนึ่งในสามอย่าง: class ไม่มี `@Component`/`@Service`, class อยู่นอก package ของ main class จึงไม่ถูก scan เจอ หรือเป็น interface ที่ไม่มี implementation",
      )},
      { h: L("How auto-configuration decides", "Auto-configuration ตัดสินใจอย่างไร") },
      { p: L(
        "Each auto-configuration class is guarded by **conditions**. For example, the DataSource config is roughly: 'if a JDBC driver is on the classpath, and the user hasn't defined their own `DataSource` bean, create a Hikari pool from `spring.datasource.*`'. That's why adding the PostgreSQL driver 'just works', and why defining your own bean of the same type quietly replaces Boot's.",
        "auto-configuration แต่ละ class มี **เงื่อนไข** คุมอยู่ เช่น config ของ DataSource ประมาณว่า 'ถ้ามี JDBC driver ใน classpath และผู้ใช้ยังไม่ได้สร้าง bean `DataSource` เอง ให้สร้าง Hikari pool จาก `spring.datasource.*`' นี่คือเหตุผลที่ใส่ driver ของ PostgreSQL แล้ว 'ใช้ได้เลย' และทำไมการสร้าง bean type เดียวกันเองจะแทนที่ของ Boot แบบเงียบๆ",
      )},
      { code: `// a simplified view of what Spring Boot ships
@AutoConfiguration
@ConditionalOnClass(DataSource.class)              // only if JDBC is on the classpath
public class DataSourceAutoConfiguration {
  @Bean
  @ConditionalOnMissingBean                         // only if you didn't define one
  DataSource dataSource(DataSourceProperties props) {
    return props.initializeDataSourceBuilder().build();
  }
}` },
      { tip: L(
        "Run with `--debug` (or set `debug=true`) to print the **conditions report**: which auto-configurations matched and why the others didn't. It's the fastest way to answer 'why isn't Spring creating my X?'.",
        "รันด้วย `--debug` (หรือตั้ง `debug=true`) เพื่อพิมพ์ **conditions report**: auto-configuration ไหน match และทำไมตัวอื่นไม่ match เป็นวิธีที่เร็วที่สุดในการตอบว่า 'ทำไม Spring ไม่สร้าง X ให้?'",
      )},
      { h: L("The life of a request", "ชีวิตของ request หนึ่งตัว") },
      { p: L(
        "When `GET /api/users/7` arrives, it passes through these layers, and the response goes back the same way:",
        "เมื่อ `GET /api/users/7` เข้ามา มันผ่านชั้นต่างๆ ตามนี้ และ response ก็ย้อนกลับทางเดิม:",
      )},
      { list: [
        L("**Tomcat** accepts the connection and hands the request to a worker thread.", "**Tomcat** รับ connection แล้วส่ง request ให้ worker thread"),
        L("**Filters** run first: Spring Security checks the login here, plus CORS and logging filters.", "**Filter** ทำงานก่อน: Spring Security ตรวจ login ที่นี่ รวมถึง filter ของ CORS และ logging"),
        L("The **DispatcherServlet** (Spring MVC's front controller) finds the controller method whose mapping matches.", "**DispatcherServlet** (front controller ของ Spring MVC) หา method ของ controller ที่ mapping ตรงกัน"),
        L("Arguments are resolved: path variables converted to `Long`, the JSON body parsed by Jackson, `@Valid` checked.", "แปลง argument: path variable แปลงเป็น `Long`, Jackson parse JSON body, ตรวจ `@Valid`"),
        L("**Controller → Service → Repository → database**, each layer calling the next.", "**Controller → Service → Repository → database** แต่ละชั้นเรียกชั้นถัดไป"),
        L("The return value is written as JSON by Jackson; exceptions go to your `@RestControllerAdvice`.", "ค่าที่คืนถูก Jackson เขียนเป็น JSON ส่วน exception ไปที่ `@RestControllerAdvice` ของเรา"),
      ]},
      { p: L(
        "Here is the same journey as raw HTTP. The client sends the text on the left; Spring's job is to turn it into a call to `get(7L)` and turn the returned `UserDto` back into the text on the right.",
        "นี่คือการเดินทางเดียวกันในรูปของ HTTP ดิบ client ส่งข้อความชุดแรก งานของ Spring คือแปลงมันเป็นการเรียก `get(7L)` และแปลง `UserDto` ที่ได้คืนกลับเป็นข้อความชุดที่สอง",
      )},
      { code: `GET /api/users/7 HTTP/1.1
Host: localhost:8080
Authorization: Bearer eyJhbGciOi...
Accept: application/json

HTTP/1.1 200 OK
Content-Type: application/json

{"id":7,"name":"Ada","email":"ada@example.com"}`, lang: "text" },
      { p: L(
        "In Express terms: filters are like `app.use(...)` middleware that runs before your route, the DispatcherServlet is like Express's router, and the controller method is like the route handler `(req, res) => ...`. The big difference is that your Spring method does not touch `req` and `res` directly. It receives typed arguments and returns a value, and Spring does the reading and writing.",
        "ถ้าเทียบกับ Express: filter เหมือน middleware ของ `app.use(...)` ที่ทำงานก่อน route, DispatcherServlet เหมือน router ของ Express และ method ของ controller เหมือน route handler `(req, res) => ...` ความต่างใหญ่คือ method ของ Spring ไม่ได้แตะ `req` และ `res` โดยตรง มันรับ argument ที่มี type และคืนค่า แล้ว Spring จัดการการอ่านและเขียนให้",
      )},
      { h: L("A typical project layout", "โครงสร้างโปรเจกต์ทั่วไป") },
      { code: `src/main/java/com/shop/
  ShopApplication.java        // @SpringBootApplication, in the root package
  user/
    UserController.java       // HTTP in/out only
    UserService.java          // business rules, @Transactional
    UserRepository.java       // JpaRepository
    User.java                 // @Entity
    UserDto.java              // record returned by the API
  config/
    SecurityConfig.java
src/main/resources/
  application.yml
  db/migration/V1__init.sql   // Flyway migrations
src/test/java/...`, lang: "text" },
      { tip: L(
        "Grouping by **feature** (`user/`, `order/`) scales better than grouping by layer (`controllers/`, `services/`): everything you change for one feature sits in one folder.",
        "การจัดกลุ่มตาม **feature** (`user/`, `order/`) ขยายได้ดีกว่าจัดตามชั้น (`controllers/`, `services/`) เพราะทุกอย่างที่ต้องแก้ของ feature หนึ่งอยู่ในโฟลเดอร์เดียว",
      )},
      { summary: [
        L("Spring = the bean container and modules; Boot = starters + auto-configuration + embedded server.", "Spring = container ของ bean และ module ต่างๆ ส่วน Boot = starter + auto-configuration + embedded server"),
        L("Startup: config → context → scan → auto-config → wire beans → proxies → server.", "startup: config → context → scan → auto-config → ต่อ bean → proxy → server"),
        L("Auto-config uses conditions like `@ConditionalOnMissingBean`; your own bean wins. `--debug` shows why.", "auto-config ใช้เงื่อนไขอย่าง `@ConditionalOnMissingBean` bean ของเราชนะเสมอ และ `--debug` บอกเหตุผล"),
        L("Request path: Tomcat → filters (security) → DispatcherServlet → controller → service → repository.", "เส้นทาง request: Tomcat → filter (security) → DispatcherServlet → controller → service → repository"),
      ]},
    ],
  },
  {
    title: L("Your first app, step by step", "แอปแรก ทีละขั้น"),
    section: CORE,
    blocks: [
      { p: L(
        "Reading about Spring is much easier once you have run something. This lesson creates a project, writes one endpoint, runs it, calls it with `curl`, and builds a JAR file. Every later lesson adds to a project like this one.",
        "การอ่านเรื่อง Spring จะง่ายขึ้นมากเมื่อได้รันอะไรสักอย่างแล้ว บทนี้สร้างโปรเจกต์ เขียน endpoint หนึ่งตัว รันมัน เรียกด้วย `curl` และ build เป็นไฟล์ JAR ทุกบทหลังจากนี้ต่อยอดจากโปรเจกต์แบบนี้",
      )},
      { h: L("1. What you need", "1. สิ่งที่ต้องมี") },
      { list: [
        L("**A JDK** (Java Development Kit), version 21 or newer. Check with `java -version`. 21 and 25 are LTS (long-term support) versions, which companies prefer.", "**JDK** (Java Development Kit) version 21 ขึ้นไป ตรวจด้วย `java -version` version 21 และ 25 เป็น LTS (รองรับระยะยาว) ซึ่งบริษัทนิยมใช้"),
        L("**An IDE.** IntelliJ IDEA (the Community edition is free) or VS Code with the Java extensions. The IDE shows errors as you type and can run the app with one click.", "**IDE** เช่น IntelliJ IDEA (รุ่น Community ฟรี) หรือ VS Code พร้อม extension ของ Java IDE แสดง error ระหว่างพิมพ์และรันแอปได้ด้วยคลิกเดียว"),
        L("You do **not** need to install Maven. The project comes with `mvnw` (the Maven Wrapper), a small script that downloads the right Maven version the first time.", "**ไม่** ต้องติดตั้ง Maven เพราะโปรเจกต์มี `mvnw` (Maven Wrapper) มาให้ เป็น script เล็กๆ ที่ดาวน์โหลด Maven version ที่ถูกต้องในครั้งแรก"),
      ]},
      { h: L("2. Generate the project", "2. สร้างโปรเจกต์") },
      { p: L(
        "Go to **start.spring.io** (Spring Initializr). Choose Maven, Java, the default (latest stable) Spring Boot version, Group `com.shop`, Artifact `shop`, Java 21, and add the dependency **Spring Web**. Click Generate, unzip, and open the folder in your IDE. You get this layout:",
        "เข้า **start.spring.io** (Spring Initializr) เลือก Maven, Java, Spring Boot version ที่ระบบเลือกไว้ (version เสถียรล่าสุด), Group `com.shop`, Artifact `shop`, Java 21 แล้วเพิ่ม dependency **Spring Web** กด Generate แตก zip แล้วเปิดโฟลเดอร์ใน IDE จะได้โครงสร้างแบบนี้:",
      )},
      { code: `shop/
  pom.xml                         // dependencies and build settings (like package.json)
  mvnw, mvnw.cmd                  // Maven Wrapper scripts (macOS/Linux, Windows)
  src/main/java/com/shop/
    ShopApplication.java          // the main class with @SpringBootApplication
  src/main/resources/
    application.properties        // configuration (port, database URL...)
    static/  templates/           // web files; unused for a JSON API
  src/test/java/com/shop/
    ShopApplicationTests.java     // one test that checks the app can start`, lang: "text" },
      { p: L(
        "If you know Node.js, here is a translation table: `pom.xml` is `package.json`, `./mvnw` is `npm`, `./mvnw spring-boot:run` is `npm run dev`, the `target/` folder is `dist/`, and the Maven local repository (`~/.m2`) is like `node_modules`, but shared by all projects on your machine.",
        "ถ้ารู้ Node.js นี่คือตารางเทียบ: `pom.xml` คือ `package.json`, `./mvnw` คือ `npm`, `./mvnw spring-boot:run` คือ `npm run dev`, โฟลเดอร์ `target/` คือ `dist/` และ Maven local repository (`~/.m2`) เหมือน `node_modules` แต่ใช้ร่วมกันทุกโปรเจกต์ในเครื่อง",
      )},
      { h: L("3. Read the pom.xml", "3. อ่าน pom.xml") },
      { p: L(
        "The important parts are short. The **parent** gives you tested version numbers for hundreds of libraries, which is why the starter has no `<version>`. The **plugin** knows how to run the app and how to package it as one runnable JAR.",
        "ส่วนที่สำคัญสั้นนิดเดียว **parent** ให้เลข version ที่ทดสอบแล้วของ library หลายร้อยตัว starter จึงไม่ต้องมี `<version>` ส่วน **plugin** รู้วิธีรันแอปและวิธีแพ็กเป็นไฟล์ JAR ไฟล์เดียวที่รันได้",
      )},
      { code: `<parent>
  <groupId>org.springframework.boot</groupId>
  <artifactId>spring-boot-starter-parent</artifactId>
  <version>3.5.7</version>              <!-- whatever start.spring.io chose -->
</parent>

<properties>
  <java.version>21</java.version>
</properties>

<dependencies>
  <dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-web</artifactId>    <!-- no version: the parent manages it -->
  </dependency>
  <dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-test</artifactId>
    <scope>test</scope>                                 <!-- only on the test classpath -->
  </dependency>
</dependencies>

<build>
  <plugins>
    <plugin>
      <groupId>org.springframework.boot</groupId>
      <artifactId>spring-boot-maven-plugin</artifactId>
    </plugin>
  </plugins>
</build>`, lang: "text" },
      { tip: L(
        "In Spring Boot 4 the web starter is also published as `spring-boot-starter-webmvc`. Don't worry about which name you see: let start.spring.io write the pom for your version, and only add dependencies through it or by copying from the official docs.",
        "ใน Spring Boot 4 starter ของ web มีอีกชื่อคือ `spring-boot-starter-webmvc` ไม่ต้องกังวลว่าจะเห็นชื่อไหน ให้ start.spring.io เขียน pom สำหรับ version ของเรา และเพิ่ม dependency ผ่านมันหรือ copy จากเอกสารทางการเท่านั้น",
      )},
      { h: L("4. Write an endpoint", "4. เขียน endpoint") },
      { p: L(
        "Create a new file next to `ShopApplication.java`. It must be in `com.shop` or a package below it, or component scanning won't find it.",
        "สร้างไฟล์ใหม่ข้างๆ `ShopApplication.java` ต้องอยู่ใน `com.shop` หรือ package ที่อยู่ข้างใต้ ไม่งั้น component scan จะหาไม่เจอ",
      )},
      { code: `package com.shop.hello;

import org.springframework.web.bind.annotation.*;

record Greeting(String message, int length) {}     // the JSON we send back

@RestController                                   // 1. Spring creates this class and routes requests to it
@RequestMapping("/api")                           // 2. every path in this class starts with /api
class HelloController {

  @GetMapping("/hello")                           // 3. handles GET /api/hello
  Greeting hello(@RequestParam(defaultValue = "world") String name) {   // 4. ?name=... or "world"
    String msg = "Hello, " + name + "!";
    return new Greeting(msg, msg.length());       // 5. Jackson turns the record into JSON
  }
}`, lang: "java" },
      { p: L(
        "Line by line: (1) `@RestController` makes this class a bean and says 'return values are the response body'. (2) `@RequestMapping(\"/api\")` sets the prefix. (3) `@GetMapping(\"/hello\")` connects `GET /api/hello` to this method. (4) `@RequestParam` reads `name` from the query string; if it is missing we use `\"world\"`. (5) We return a normal Java object. Spring sees that the client wants JSON and asks Jackson to write the record's fields as JSON keys.",
        "ทีละบรรทัด: (1) `@RestController` ทำให้ class นี้เป็น bean และบอกว่า 'ค่าที่คืนคือ body ของ response' (2) `@RequestMapping(\"/api\")` ตั้ง path นำหน้า (3) `@GetMapping(\"/hello\")` เชื่อม `GET /api/hello` เข้ากับ method นี้ (4) `@RequestParam` อ่าน `name` จาก query string ถ้าไม่มีจะใช้ `\"world\"` (5) เราคืน object Java ธรรมดา Spring เห็นว่า client ต้องการ JSON จึงให้ Jackson เขียน field ของ record เป็น key ของ JSON",
      )},
      { h: L("5. Run it and call it", "5. รันและเรียกใช้") },
      { code: `$ ./mvnw spring-boot:run
...
Tomcat started on port 8080 (http) with context path '/'
Started ShopApplication in 1.9 seconds

# in a second terminal
$ curl "http://localhost:8080/api/hello?name=Ada"
{"message":"Hello, Ada!","length":11}

$ curl -i http://localhost:8080/api/hello
HTTP/1.1 200
Content-Type: application/json
{"message":"Hello, world!","length":13}

$ curl -i http://localhost:8080/api/nope
HTTP/1.1 404
{"timestamp":"...","status":404,"error":"Not Found","path":"/api/nope"}`, lang: "bash" },
      { p: L(
        "Notice the last call. You didn't write anything for unknown paths, yet you got a JSON 404. That is Spring Boot's default error handling. Later you will replace it with your own format.",
        "สังเกตการเรียกครั้งสุดท้าย เราไม่ได้เขียนอะไรสำหรับ path ที่ไม่มี แต่ก็ได้ 404 เป็น JSON นี่คือการจัดการ error เริ่มต้นของ Spring Boot บทหลังๆ เราจะเปลี่ยนเป็นรูปแบบของเราเอง",
      )},
      { warn: L(
        "'Web server failed to start. Port 8080 was already in use.' means another program (often your app from earlier, still running) holds the port. Stop it, or set `server.port=8081` in `application.properties`.",
        "'Web server failed to start. Port 8080 was already in use.' แปลว่ามีโปรแกรมอื่น (บ่อยครั้งคือแอปของเราที่รันค้างไว้ก่อนหน้า) ใช้ port นั้นอยู่ ให้หยุดมัน หรือตั้ง `server.port=8081` ใน `application.properties`",
      )},
      { h: L("6. Build a JAR", "6. Build เป็น JAR") },
      { p: L(
        "For deployment you build one **fat JAR**: a single file that contains your code, every library and Tomcat itself. The server only needs a JDK to run it. This is also what goes into a Docker image.",
        "ตอน deploy เราจะ build เป็น **fat JAR** หนึ่งไฟล์ ซึ่งมีโค้ดของเรา library ทุกตัว และ Tomcat อยู่ข้างใน server แค่ต้องมี JDK ก็รันได้ และนี่คือสิ่งที่ใส่ลงใน Docker image ด้วย",
      )},
      { code: `$ ./mvnw clean package          # compiles, runs the tests, builds the JAR
$ ls target/*.jar
target/shop-0.0.1-SNAPSHOT.jar
$ java -jar target/shop-0.0.1-SNAPSHOT.jar --server.port=9090   # args override config`, lang: "bash" },
      { tip: L(
        "Add the **Spring Boot DevTools** dependency while learning. It restarts the app automatically when you recompile, like `nodemon` for Node.js. It is switched off automatically when you run the packaged JAR.",
        "เพิ่ม dependency **Spring Boot DevTools** ระหว่างเรียน มัน restart แอปให้อัตโนมัติเมื่อ compile ใหม่ เหมือน `nodemon` ของ Node.js และมันจะปิดตัวเองอัตโนมัติเมื่อรันจากไฟล์ JAR ที่แพ็กแล้ว",
      )},
      { summary: [
        L("Generate projects at start.spring.io; the Maven Wrapper `./mvnw` means no Maven install.", "สร้างโปรเจกต์ที่ start.spring.io และ Maven Wrapper `./mvnw` ทำให้ไม่ต้องติดตั้ง Maven"),
        L("The starter parent manages versions; the Boot plugin runs and packages the app.", "starter parent จัดการ version และ plugin ของ Boot ใช้รันและแพ็กแอป"),
        L("Put new classes in or below the main class's package.", "วาง class ใหม่ใน package ของ main class หรือข้างใต้"),
        L("`./mvnw spring-boot:run` for development; `./mvnw clean package` + `java -jar` for deployment.", "`./mvnw spring-boot:run` ตอนพัฒนา และ `./mvnw clean package` + `java -jar` ตอน deploy"),
      ]},
    ],
  },
  {
    title: L("Beans & dependency injection", "Bean และ dependency injection"),
    section: CORE,
    blocks: [
      { p: L(
        "The core idea of Spring is **inversion of control**. Your classes don't create the things they depend on (`new OrderRepository()`). Instead, Spring creates one instance of each component, called a **bean**, and passes them in where they're needed. This is **dependency injection**. It makes classes easier to test and swap, and it is the first thing interviewers ask about Spring.",
        "แนวคิดหลักของ Spring คือ **inversion of control** class ของเราไม่ได้สร้างสิ่งที่ตัวเองต้องใช้เอง (`new OrderRepository()`) แต่ Spring สร้าง instance ของแต่ละ component ไว้ ซึ่งเรียกว่า **bean** แล้วส่งเข้าไปในจุดที่ต้องการ นี่คือ **dependency injection** ทำให้ class ทดสอบและสลับได้ง่ายขึ้น และเป็นสิ่งแรกที่ผู้สัมภาษณ์ถามเกี่ยวกับ Spring",
      )},
      { h: L("Why not just call new?", "ทำไมไม่ใช้ new ไปเลย?") },
      { p: L(
        "Start with the problem DI solves. Below, `OrderService` builds its own dependencies. It works, but look at what it decides by itself: which database class, which payment company, and with which settings. To test `placeOrder`, you would need a real database and a real payment account, because there is no way to hand it a fake.",
        "เริ่มจากปัญหาที่ DI แก้ ข้างล่าง `OrderService` สร้าง dependency ของตัวเอง มันทำงานได้ แต่ดูสิ่งที่มันตัดสินเองทั้งหมด: ใช้ class database ตัวไหน ใช้บริษัทรับชำระเงินไหน และใช้ค่าตั้งค่าอะไร ถ้าจะเทสต์ `placeOrder` ต้องมี database จริงและบัญชีรับเงินจริง เพราะไม่มีทางส่งตัวปลอมเข้าไปได้",
      )},
      { code: `// Without DI: the class creates what it needs
public class OrderService {
  private final OrderRepository repo = new JdbcOrderRepository("jdbc:postgresql://prod-db/shop");
  private final PaymentClient payments = new StripeClient("sk_live_...");

  public void placeOrder(Order o) { payments.charge(o.total()); repo.save(o); }
}

// With DI: the class only says what it needs; someone else decides which ones
public class OrderService {
  private final OrderRepository repo;
  private final PaymentClient payments;
  public OrderService(OrderRepository repo, PaymentClient payments) {
    this.repo = repo;
    this.payments = payments;
  }
  public void placeOrder(Order o) { payments.charge(o.total()); repo.save(o); }
}

// In a unit test, "someone else" is you:
var service = new OrderService(new InMemoryOrderRepository(), new FakePaymentClient());`, lang: "java" },
      { p: L(
        "In the real app, \"someone else\" is Spring. The object that holds all the beans and builds them is called the **ApplicationContext** (also called the Spring **container** or **IoC container**). In Node.js terms, it is as if a framework read every file, created one instance of each service, and passed them into each other's constructors for you.",
        "ในแอปจริง \"คนอื่น\" คือ Spring object ที่เก็บ bean ทั้งหมดและสร้างพวกมันเรียกว่า **ApplicationContext** (หรือเรียกว่า **container** ของ Spring หรือ **IoC container**) ถ้าเทียบกับ Node.js ก็เหมือนมี framework อ่านทุกไฟล์ สร้าง instance ของแต่ละ service คนละหนึ่งตัว แล้วส่งเข้า constructor ของกันและกันให้",
      )},
      { h: L("Starting the application", "การเริ่มต้น application") },
      { p: L(
        "`@SpringBootApplication` on your main class turns on three things: it marks the class as configuration, enables **auto-configuration** (Spring Boot sets up a web server, a database connection and so on based on the libraries you include), and starts **component scanning** in this package and every package below it.",
        "`@SpringBootApplication` บน main class เปิดใช้ 3 อย่าง: ทำให้ class เป็น configuration, เปิด **auto-configuration** (Spring Boot ตั้งค่า web server, การเชื่อม database ฯลฯ ให้ตาม library ที่ใส่ไว้) และเริ่ม **component scan** ใน package นี้และทุก package ที่อยู่ข้างใต้",
      )},
      { code: `@SpringBootApplication
public class App {
  public static void main(String[] args) {
    SpringApplication.run(App.class, args);
  }
}` },
      { warn: L(
        "Component scanning only looks **below** the main class's package. A `@Service` in a sibling package is never found, and you get 'No qualifying bean' at startup. Keep the main class in the root package.",
        "component scan ค้นหาเฉพาะ package ที่อยู่ **ใต้** package ของ main class `@Service` ที่อยู่ใน package ข้างเคียงจะไม่ถูกพบ และจะได้ error 'No qualifying bean' ตอนเริ่ม ให้วาง main class ไว้ใน package ราก",
      )},
      { h: L("Declaring beans", "การประกาศ bean") },
      { p: L(
        "Annotate a class with `@Component`, or one of its more specific forms, and Spring will create it. The specific names document the role: `@Service` for business logic, `@Repository` for data access (it also converts database exceptions into Spring's), `@Controller` / `@RestController` for web endpoints.",
        "ใส่ `@Component` หรือแบบที่เฉพาะเจาะจงกว่าบน class แล้ว Spring จะสร้างมันให้ ชื่อเฉพาะบอกบทบาท: `@Service` สำหรับ business logic, `@Repository` สำหรับเข้าถึงข้อมูล (และแปลง exception ของ database เป็นของ Spring ด้วย), `@Controller` / `@RestController` สำหรับ web endpoint",
      )},
      { h: L("Constructor injection", "Constructor injection") },
      { p: L(
        "Ask for dependencies in the constructor. With only one constructor, Spring uses it automatically; no `@Autowired` is needed. This is better than putting `@Autowired` on fields: dependencies can be `final`, the class can't exist half-built, and a unit test can call `new OrderService(fakeRepo, fakePayments)` without starting Spring.",
        "ขอ dependency ผ่าน constructor ถ้ามี constructor เดียว Spring จะใช้มันอัตโนมัติ ไม่ต้องใส่ `@Autowired` วิธีนี้ดีกว่าการใส่ `@Autowired` บน field เพราะ dependency เป็น `final` ได้ class จะไม่ถูกสร้างแบบครึ่งๆ กลางๆ และ unit test เรียก `new OrderService(fakeRepo, fakePayments)` ได้โดยไม่ต้องเปิด Spring",
      )},
      { code: `@Service
public class OrderService {
  private final OrderRepository repo;
  private final PaymentClient payments;

  public OrderService(OrderRepository repo, PaymentClient payments) {
    this.repo = repo;
    this.payments = payments;
  }
}` },
      { p: L(
        "How does Spring decide the order? It looks at each constructor's parameter types and builds a dependency graph. For `OrderService(OrderRepository, PaymentClient)`, it must first create an `OrderRepository` bean and a `PaymentClient` bean, then call the constructor with them. If `PaymentClient` needs a `RestClient`, that is created even earlier. You never write this order yourself.",
        "Spring ตัดสินลำดับอย่างไร? มันดู type ของ parameter ใน constructor แต่ละตัวแล้วสร้างกราฟของ dependency สำหรับ `OrderService(OrderRepository, PaymentClient)` มันต้องสร้าง bean `OrderRepository` และ `PaymentClient` ก่อน แล้วค่อยเรียก constructor พร้อมส่งทั้งสองเข้าไป ถ้า `PaymentClient` ต้องใช้ `RestClient` ตัวนั้นก็จะถูกสร้างก่อนอีก เราไม่ต้องเขียนลำดับนี้เองเลย",
      )},
      { code: `RestClient            (created 1st: no dependencies)
   └─> PaymentClient  (created 2nd: needs RestClient)
OrderRepository       (created 1st: Spring Data builds it)
   └─> OrderService   (created last: needs OrderRepository + PaymentClient)
          └─> OrderController (needs OrderService)`, lang: "text" },
      { warn: L(
        "Field injection (`@Autowired private OrderRepository repo;`) still works, but avoid it. The field can't be `final`, the class can be created with `new` and then crash with `NullPointerException` because nothing filled the field, and a test needs Spring or reflection to set it. Constructor injection has none of these problems.",
        "field injection (`@Autowired private OrderRepository repo;`) ยังใช้ได้ แต่ควรเลี่ยง เพราะ field เป็น `final` ไม่ได้ class ถูกสร้างด้วย `new` ได้แล้วพังด้วย `NullPointerException` เพราะไม่มีใครใส่ค่าใน field และเทสต์ต้องใช้ Spring หรือ reflection ถึงจะใส่ค่าได้ constructor injection ไม่มีปัญหาพวกนี้เลย",
      )},
      { warn: L(
        "**Circular dependencies:** if `A` needs `B` in its constructor and `B` needs `A`, Spring cannot create either one first, and startup fails with 'The dependencies of some of the beans in the application context form a cycle'. Spring Boot forbids cycles by default. The fix is a design fix: move the shared logic into a third class `C` that both use.",
        "**dependency วนกัน:** ถ้า `A` ต้องใช้ `B` ใน constructor และ `B` ต้องใช้ `A` Spring จะสร้างตัวไหนก่อนก็ไม่ได้ และ startup ล้มเหลวด้วย 'The dependencies of some of the beans in the application context form a cycle' Spring Boot ห้ามการวนโดยค่าเริ่มต้น วิธีแก้คือแก้การออกแบบ: ย้าย logic ที่ใช้ร่วมกันไปไว้ใน class ที่สาม `C` ที่ทั้งคู่ใช้",
      )},
      { h: L("Injecting an interface", "การ inject interface") },
      { p: L(
        "Constructors usually ask for an **interface** (`PaymentClient`), not a concrete class (`StripeClient`). Spring looks for the one bean that implements it. This is what lets you swap Stripe for another provider, or for a fake in tests, without touching `OrderService`. If two beans implement the same interface, Spring stops and asks you to choose with `@Primary` or `@Qualifier` (next lesson).",
        "constructor มักขอ **interface** (`PaymentClient`) ไม่ใช่ class ตัวจริง (`StripeClient`) Spring จะหา bean ตัวเดียวที่ implement มัน นี่คือสิ่งที่ทำให้สลับ Stripe เป็นผู้ให้บริการอื่น หรือเป็นตัวปลอมในเทสต์ได้โดยไม่ต้องแตะ `OrderService` ถ้ามีสอง bean ที่ implement interface เดียวกัน Spring จะหยุดและขอให้เราเลือกด้วย `@Primary` หรือ `@Qualifier` (บทถัดไป)",
      )},
      { h: L("Beans from code with @Bean", "สร้าง bean จากโค้ดด้วย @Bean") },
      { p: L(
        "You can't add `@Component` to a class from a library. Instead, write a method in a `@Configuration` class that builds the object and annotate it with `@Bean`. Spring calls it once and injects the result wherever that type is needed.",
        "เราใส่ `@Component` ให้ class ของ library ไม่ได้ ให้เขียน method ใน class ที่มี `@Configuration` ซึ่งสร้าง object นั้น แล้วใส่ `@Bean` Spring จะเรียกมันครั้งเดียวแล้ว inject ผลลัพธ์ไปทุกที่ที่ต้องการ type นั้น",
      )},
      { code: `@Configuration
class HttpConfig {
  @Bean
  RestClient restClient() {
    return RestClient.create("https://api.example.com");
  }
}` },
      { h: L("Scope and configuration", "Scope และ configuration") },
      { p: L(
        "By default every bean is a **singleton**: one instance shared by every request on every thread. So a bean must not keep per-request data in its fields; two users would overwrite each other's data. Keep beans stateless and pass data through method parameters.",
        "โดยค่าเริ่มต้นทุก bean เป็น **singleton** มี instance เดียวที่ทุก request ทุก thread ใช้ร่วมกัน bean จึงห้ามเก็บข้อมูลของแต่ละ request ไว้ใน field ไม่งั้นผู้ใช้สองคนจะเขียนทับข้อมูลกัน ให้ bean ไม่มี state และส่งข้อมูลผ่าน parameter ของ method",
      )},
      { p: L(
        "Here is the bug in slow motion. Tomcat runs requests on many threads at once. Ada and Bo both call `checkout` at nearly the same moment, and both threads use the same `CartService` object:",
        "นี่คือบั๊กแบบภาพช้า Tomcat รัน request บนหลาย thread พร้อมกัน Ada และ Bo เรียก `checkout` เกือบพร้อมกัน และทั้งสอง thread ใช้ object `CartService` ตัวเดียวกัน:",
      )},
      { code: `@Service
public class CartService {
  private String currentUser;                 // BUG: shared by every request

  public Receipt checkout(String user) {
    this.currentUser = user;                  // thread A sets "ada"
                                              // thread B sets "bo"  (overwrites!)
    return charge(this.currentUser);          // thread A now charges "bo"
  }
}

// Fix: keep per-request data in local variables and parameters
public Receipt checkout(String user) {
  return charge(user);                        // each thread has its own 'user'
}`, lang: "java" },
      { p: L(
        "Settings live in `application.yml` (or `.properties`). Read single values with `@Value(\"${app.name}\")`, or bind a whole group onto a class with `@ConfigurationProperties`. **Profiles** (`dev`, `prod`) let you load different settings per environment.",
        "ค่าตั้งค่าอยู่ใน `application.yml` (หรือ `.properties`) อ่านค่าเดี่ยวด้วย `@Value(\"${app.name}\")` หรือผูกทั้งกลุ่มเข้ากับ class ด้วย `@ConfigurationProperties` ส่วน **profile** (`dev`, `prod`) ทำให้โหลดค่าต่างกันตาม environment ได้",
      )},
      { code: `spring:
  datasource:
    url: jdbc:postgresql://localhost:5432/shop
    username: app
  jpa:
    hibernate.ddl-auto: validate
  profiles:
    active: dev
server:
  port: 8080`, lang: "yaml" },
      { tip: L(
        "Configuration and profiles get their own lesson soon. For now, remember: anything that differs between your laptop and production (URLs, passwords, feature switches) belongs in configuration, not in code.",
        "configuration และ profile จะมีบทของตัวเองเร็วๆ นี้ ตอนนี้ให้จำไว้ว่า: อะไรก็ตามที่ต่างกันระหว่างเครื่องเรากับ production (URL, รหัสผ่าน, สวิตช์ feature) ต้องอยู่ใน configuration ไม่ใช่ในโค้ด",
      )},
      { summary: [
        L("Spring creates beans and injects them: inversion of control.", "Spring สร้าง bean แล้ว inject ให้ นี่คือ inversion of control"),
        L("`@SpringBootApplication` = configuration + auto-configuration + component scan below its package.", "`@SpringBootApplication` = configuration + auto-configuration + component scan ใต้ package ของมัน"),
        L("Prefer constructor injection with `final` fields; use `@Bean` for library classes.", "ใช้ constructor injection กับ field ที่เป็น `final` และใช้ `@Bean` กับ class ของ library"),
        L("Beans are singletons: keep them stateless.", "bean เป็น singleton จึงต้องไม่มี state"),
      ]},
    ],
  },
  {
    title: L("Configuration & profiles", "Configuration และ profile"),
    section: CORE,
    blocks: [
      { p: L(
        "The same JAR file should run on your laptop, on the test server and in production. What changes between them is **configuration**: the database URL, passwords, the port, log levels, feature switches. Spring Boot reads these from outside the code, so you change behaviour without recompiling. This lesson shows where settings come from, how to read them in code, and how **profiles** group settings per environment.",
        "ไฟล์ JAR ตัวเดียวกันควรรันได้ทั้งบนเครื่องเรา บน test server และบน production สิ่งที่ต่างกันคือ **configuration**: URL ของ database, รหัสผ่าน, port, ระดับ log, สวิตช์ feature Spring Boot อ่านค่าพวกนี้จากนอกโค้ด จึงเปลี่ยนพฤติกรรมได้โดยไม่ต้อง compile ใหม่ บทนี้แสดงว่าค่าตั้งค่ามาจากไหน อ่านในโค้ดอย่างไร และ **profile** จัดกลุ่มค่าตามแต่ละ environment อย่างไร",
      )},
      { h: L("properties or YAML", "properties หรือ YAML") },
      { p: L(
        "Both files mean exactly the same thing; pick one style per project. `.properties` writes the full key on each line. `.yml` nests keys by indentation, which is shorter when many keys share a prefix. Every key is a dotted path, such as `spring.datasource.url`.",
        "ทั้งสองไฟล์มีความหมายเหมือนกันทุกอย่าง เลือกแบบเดียวต่อโปรเจกต์ `.properties` เขียน key เต็มทุกบรรทัด ส่วน `.yml` ซ้อน key ด้วยการเยื้อง ซึ่งสั้นกว่าเมื่อหลาย key ขึ้นต้นเหมือนกัน ทุก key คือ path ที่คั่นด้วยจุด เช่น `spring.datasource.url`",
      )},
      { code: `# application.properties
server.port=8080
spring.datasource.url=jdbc:postgresql://localhost:5432/shop
shop.tax-rate=0.07
shop.free-shipping-over=1000`, lang: "properties" },
      { code: `# application.yml  (the same four settings)
server:
  port: 8080
spring:
  datasource:
    url: jdbc:postgresql://localhost:5432/shop
shop:
  tax-rate: 0.07
  free-shipping-over: 1000`, lang: "yaml" },
      { warn: L(
        "YAML is indentation-sensitive and uses spaces only, never tabs. A key indented one level too far silently becomes a child of the wrong parent, and Spring simply ignores it. If a setting 'does nothing', check the indentation first.",
        "YAML สนใจการเยื้องและใช้ได้แค่ช่องว่าง ห้ามใช้ tab key ที่เยื้องเกินไปหนึ่งระดับจะกลายเป็นลูกของ parent ที่ผิดแบบเงียบๆ และ Spring จะเมินมันไป ถ้าค่าตั้งค่า 'ไม่มีผลอะไร' ให้ตรวจการเยื้องก่อน",
      )},
      { h: L("Reading settings in code", "อ่านค่าตั้งค่าในโค้ด") },
      { p: L(
        "There are two ways. `@Value(\"${key:default}\")` injects one value, with an optional default after the colon. `@ConfigurationProperties` binds a whole group of keys onto a record, with real types. Prefer the second for anything with more than one or two keys: it is typed, it can be validated at startup, and your IDE can autocomplete it.",
        "มีสองวิธี `@Value(\"${key:default}\")` inject ค่าเดียว พร้อมค่าสำรองหลัง colon (ไม่ใส่ก็ได้) ส่วน `@ConfigurationProperties` ผูก key ทั้งกลุ่มเข้ากับ record ที่มี type จริง ให้ใช้แบบที่สองกับอะไรก็ตามที่มีมากกว่าหนึ่งสอง key เพราะมี type ตรวจสอบได้ตอน startup และ IDE ช่วย autocomplete ได้",
      )},
      { code: `@ConfigurationProperties(prefix = "shop")
@Validated                                   // check the values at startup (needs the validation starter)
public record ShopProperties(
    @DecimalMin("0") @DecimalMax("1") BigDecimal taxRate,      // from shop.tax-rate
    @Positive int freeShippingOver,                             // from shop.free-shipping-over
    @DefaultValue("THB") String currency                        // not in the file -> "THB"
) {}

@SpringBootApplication
@ConfigurationPropertiesScan                 // finds @ConfigurationProperties records
public class ShopApplication { /* main */ }

@Service
public class PriceService {
  private final ShopProperties props;
  public PriceService(ShopProperties props) { this.props = props; }   // injected like any bean

  public BigDecimal withTax(BigDecimal net) {
    return net.multiply(BigDecimal.ONE.add(props.taxRate()));       // 100 -> 107.00
  }
}`, lang: "java" },
      { p: L(
        "Notice the name change: the file says `tax-rate` (kebab-case) and the record says `taxRate` (camelCase). Spring's **relaxed binding** matches them. If someone sets `shop.tax-rate=2`, `@Validated` stops the app at startup with a clear message, instead of letting it charge 200% tax later.",
        "สังเกตการเปลี่ยนชื่อ: ในไฟล์เขียน `tax-rate` (kebab-case) แต่ใน record เขียน `taxRate` (camelCase) **relaxed binding** ของ Spring จับคู่ให้ ถ้ามีคนตั้ง `shop.tax-rate=2` `@Validated` จะหยุดแอปตั้งแต่ startup พร้อมข้อความชัดเจน แทนที่จะปล่อยให้คิดภาษี 200% ทีหลัง",
      )},
      { h: L("Where values come from, and who wins", "ค่ามาจากไหน และใครชนะ") },
      { p: L(
        "The same key can be set in several places. Spring Boot reads all of them and the **higher** source in this list wins (simplified):",
        "key เดียวกันอาจถูกตั้งในหลายที่ Spring Boot อ่านทุกที่ และแหล่งที่ **อยู่สูงกว่า** ในรายการนี้ชนะ (แบบย่อ):",
      )},
      { list: [
        L("**1. Command-line arguments:** `java -jar app.jar --server.port=9090`.", "**1. argument ของ command line:** `java -jar app.jar --server.port=9090`"),
        L("**2. Environment variables:** `SERVER_PORT=9090`. Uppercase, with `_` instead of `.` and no dashes: `shop.tax-rate` becomes `SHOP_TAXRATE`.", "**2. Environment variable:** `SERVER_PORT=9090` ตัวพิมพ์ใหญ่ ใช้ `_` แทน `.` และไม่มีขีด: `shop.tax-rate` กลายเป็น `SHOP_TAXRATE`"),
        L("**3. Profile files:** `application-prod.yml` when the `prod` profile is active.", "**3. ไฟล์ของ profile:** `application-prod.yml` เมื่อเปิด profile `prod`"),
        L("**4. The base file:** `application.yml` inside the JAR.", "**4. ไฟล์หลัก:** `application.yml` ข้างใน JAR"),
        L("**5. Defaults** in code: `@Value(\"${x:5}\")`, `@DefaultValue`.", "**5. ค่าเริ่มต้น** ในโค้ด: `@Value(\"${x:5}\")`, `@DefaultValue`"),
      ]},
      { p: L(
        "This order is the reason the common pattern works: commit safe defaults in `application.yml`, and let Docker or Kubernetes inject the real secrets as environment variables in production. In Express you would read `process.env.DB_PASSWORD` yourself; in Spring the `${DB_PASSWORD}` placeholder in the YAML does it.",
        "ลำดับนี้คือเหตุผลที่รูปแบบที่ใช้กันทั่วไปทำงานได้: commit ค่าเริ่มต้นที่ปลอดภัยไว้ใน `application.yml` แล้วให้ Docker หรือ Kubernetes ใส่ secret จริงเป็น environment variable บน production ใน Express เราอ่าน `process.env.DB_PASSWORD` เอง แต่ใน Spring placeholder `${DB_PASSWORD}` ใน YAML ทำให้",
      )},
      { warn: L(
        "Spring Boot does not read a `.env` file by itself, unlike Node projects that use `dotenv`. Set real environment variables (in your IDE run configuration, `docker compose`, or the shell), and never commit real passwords to `application.yml`.",
        "Spring Boot ไม่อ่านไฟล์ `.env` เอง ต่างจากโปรเจกต์ Node ที่ใช้ `dotenv` ให้ตั้ง environment variable จริง (ใน run configuration ของ IDE, `docker compose` หรือ shell) และห้าม commit รหัสผ่านจริงลงใน `application.yml`",
      )},
      { h: L("Profiles", "Profile") },
      { p: L(
        "A **profile** is a named set of settings, such as `dev`, `test` or `prod`. Spring always loads `application.yml`, then loads `application-<profile>.yml` for each active profile **on top**, so keys in the profile file replace the same keys in the base file. Keys that the profile file doesn't mention keep their base values.",
        "**profile** คือชุดค่าตั้งค่าที่มีชื่อ เช่น `dev`, `test` หรือ `prod` Spring โหลด `application.yml` เสมอ แล้วโหลด `application-<profile>.yml` ของทุก profile ที่เปิดอยู่ **ทับ** ลงไป key ในไฟล์ profile จึงแทนที่ key เดียวกันในไฟล์หลัก ส่วน key ที่ไฟล์ profile ไม่ได้พูดถึงจะใช้ค่าจากไฟล์หลัก",
      )},
      { code: `# application.yml (always loaded)
server:
  port: 8080
spring:
  jpa:
    show-sql: false
logging:
  level:
    com.shop: INFO

# application-dev.yml (loaded on top when 'dev' is active)
spring:
  jpa:
    show-sql: true
logging:
  level:
    com.shop: DEBUG`, lang: "yaml" },
      { p: L(
        "Work out the result. With no profile: port 8080, show-sql false, log level INFO. With `dev` active: port 8080 (not overridden), show-sql **true**, log level **DEBUG**. Activate a profile in any of these ways:",
        "ลองหาผลลัพธ์ ถ้าไม่มี profile: port 8080, show-sql false, log level INFO ถ้าเปิด `dev`: port 8080 (ไม่ได้ถูกทับ), show-sql **true**, log level **DEBUG** เปิด profile ได้หลายวิธี:",
      )},
      { code: `./mvnw spring-boot:run -Dspring-boot.run.profiles=dev     # during development
java -jar app.jar --spring.profiles.active=prod           # command-line argument
SPRING_PROFILES_ACTIVE=prod java -jar app.jar             # environment variable (common in Docker)`, lang: "bash" },
      { p: L(
        "Profiles can also switch beans on and off. `@Profile(\"dev\")` on a class means 'only create this bean when `dev` is active', and `@Profile(\"!prod\")` means 'in every profile except prod'. A typical use is a fake email sender for development that prints to the console instead of sending real mail.",
        "profile ยังเปิดปิด bean ได้ด้วย `@Profile(\"dev\")` บน class แปลว่า 'สร้าง bean นี้เฉพาะเมื่อเปิด `dev`' และ `@Profile(\"!prod\")` แปลว่า 'ทุก profile ยกเว้น prod' การใช้งานทั่วไปคือตัวส่งอีเมลปลอมตอนพัฒนาที่พิมพ์ออก console แทนการส่งเมลจริง",
      )},
      { code: `public interface Mailer { void send(String to, String text); }

@Component
@Profile("!prod")
class ConsoleMailer implements Mailer {
  public void send(String to, String text) { System.out.println("MAIL to " + to + ": " + text); }
}

@Component
@Profile("prod")
class SmtpMailer implements Mailer {
  public void send(String to, String text) { /* real SMTP call */ }
}
// Exactly one Mailer exists in each profile, so injecting Mailer always works.`, lang: "java" },
      { warn: L(
        "Don't put `spring.profiles.active` inside a profile file such as `application-dev.yml`; Spring Boot rejects it at startup. Set the active profile from outside (argument, environment variable, IDE run configuration).",
        "อย่าใส่ `spring.profiles.active` ในไฟล์ของ profile อย่าง `application-dev.yml` เพราะ Spring Boot จะปฏิเสธตอน startup ให้ตั้ง profile ที่ใช้จากข้างนอก (argument, environment variable, run configuration ของ IDE)",
      )},
      { tip: L(
        "Keep profiles few and named after environments (`dev`, `test`, `prod`). If you find yourself writing `if (profile == dev)` in code, use a configuration property such as `shop.mail.enabled=false` instead; it is easier to test and to change.",
        "ให้มี profile น้อยๆ และตั้งชื่อตาม environment (`dev`, `test`, `prod`) ถ้าเริ่มเขียน `if (profile == dev)` ในโค้ด ให้ใช้ property อย่าง `shop.mail.enabled=false` แทน เพราะเทสต์และเปลี่ยนได้ง่ายกว่า",
      )},
      { summary: [
        L("`.properties` and `.yml` are equivalent; keys are dotted paths.", "`.properties` และ `.yml` เทียบเท่ากัน key คือ path ที่คั่นด้วยจุด"),
        L("`@Value` for one value; `@ConfigurationProperties` records (with `@Validated`) for groups.", "`@Value` สำหรับค่าเดียว และ record ที่มี `@ConfigurationProperties` (พร้อม `@Validated`) สำหรับค่าทั้งกลุ่ม"),
        L("Command line > environment variables > profile file > base file > code defaults.", "command line > environment variable > ไฟล์ profile > ไฟล์หลัก > ค่าเริ่มต้นในโค้ด"),
        L("`application-<profile>.yml` overrides only the keys it mentions; activate with `SPRING_PROFILES_ACTIVE`.", "`application-<profile>.yml` ทับเฉพาะ key ที่มันระบุ เปิดด้วย `SPRING_PROFILES_ACTIVE`"),
      ]},
    ],
  },
  {
    title: L("The annotations you'll use every day", "Annotation ที่ใช้ทุกวัน"),
    section: CORE,
    blocks: [
      { p: L(
        "Spring code is mostly plain Java plus annotations. An annotation doesn't do anything by itself; it's a label that Spring reads at startup and reacts to. This lesson groups the common ones by job, says what each one makes Spring do, and ends with a single class that uses many of them together.",
        "โค้ด Spring ส่วนใหญ่คือ Java ธรรมดาบวก annotation annotation ไม่ได้ทำอะไรเอง มันเป็นป้ายที่ Spring อ่านตอน startup แล้วตอบสนอง บทนี้จัดกลุ่ม annotation ที่ใช้บ่อยตามหน้าที่ บอกว่าแต่ละตัวทำให้ Spring ทำอะไร และปิดท้ายด้วย class เดียวที่ใช้หลายตัวร่วมกัน",
      )},
      { h: L("Starting the app and creating beans", "เริ่มแอปและสร้าง bean") },
      { list: [
        L("`@SpringBootApplication`: put on the main class. Same as `@Configuration` + `@EnableAutoConfiguration` + `@ComponentScan`.", "`@SpringBootApplication`: ใส่บน main class เท่ากับ `@Configuration` + `@EnableAutoConfiguration` + `@ComponentScan`"),
        L("`@Component`: 'create one instance of this class and manage it'. The generic bean marker.", "`@Component`: 'สร้าง instance ของ class นี้หนึ่งตัวและดูแลมัน' เป็นป้าย bean แบบทั่วไป"),
        L("`@Service`: a `@Component` for business logic. Same behaviour, clearer meaning.", "`@Service`: `@Component` สำหรับ business logic ทำงานเหมือนกัน แต่ความหมายชัดกว่า"),
        L("`@Repository`: a `@Component` for data access; also translates database exceptions into Spring's `DataAccessException`.", "`@Repository`: `@Component` สำหรับเข้าถึงข้อมูล และแปลง exception ของ database เป็น `DataAccessException` ของ Spring"),
        L("`@Configuration` + `@Bean`: a class of factory methods; each `@Bean` method's return value becomes a bean.", "`@Configuration` + `@Bean`: class ที่มี method สร้าง object ค่าที่แต่ละ method `@Bean` คืนจะกลายเป็น bean"),
      ]},
      { p: L(
        "In the example below, at startup Spring scans the `com.shop` package, finds every class marked `@Component`, `@Service` or `@Repository`, creates one object of each, and wires them together through their constructors. The four markers create beans the same way; the name only tells readers (and some tools) what the class is for. `@Bean` is for classes you didn't write, like `RestClient`: you can't put `@Component` on library code, so you write a method that builds the object and Spring keeps what it returns.",
        "ในตัวอย่างข้างล่าง ตอน startup Spring จะ scan package `com.shop` หา class ทุกตัวที่ติด `@Component`, `@Service` หรือ `@Repository` แล้วสร้าง object ของแต่ละตัวหนึ่งตัวและต่อเข้าหากันผ่าน constructor ป้ายทั้งสี่สร้าง bean แบบเดียวกัน ชื่อแค่บอกคนอ่าน (และเครื่องมือบางตัว) ว่า class นี้มีไว้ทำอะไร ส่วน `@Bean` ใช้กับ class ที่เราไม่ได้เขียนเอง เช่น `RestClient` เพราะเราใส่ `@Component` ในโค้ดของ library ไม่ได้ จึงเขียน method ที่สร้าง object แล้วให้ Spring เก็บค่าที่ method คืนไว้",
      )},
      { code: `// @SpringBootApplication: the entry point; scans com.shop and everything below it
@SpringBootApplication
public class ShopApplication {
  public static void main(String[] args) { SpringApplication.run(ShopApplication.class, args); }
}

// @Component: a general helper Spring should create and manage
@Component
public class SlugMaker {
  public String slug(String s) { return s.toLowerCase().replaceAll("[^a-z0-9]+", "-"); }
}

// @Service: business logic
@Service
public class ProductService {
  private final ProductRepository repo;
  public ProductService(ProductRepository repo) { this.repo = repo; }
  public List<Product> all() { return repo.findAll(); }
}

// @Repository: data access (Spring Data interfaces don't even need it)
@Repository
public class LegacyProductDao {
  private final JdbcTemplate jdbc;
  public LegacyProductDao(JdbcTemplate jdbc) { this.jdbc = jdbc; }
  public int count() { return jdbc.queryForObject("select count(*) from product", Integer.class); }
}

// @Configuration + @Bean: create beans from classes you can't annotate (library code)
@Configuration
public class AppConfig {
  @Bean
  public RestClient githubClient() {
    return RestClient.builder().baseUrl("https://api.github.com").build();
  }
}`, label: "beans" },
      { h: L("Injection and choosing between beans", "การ inject และการเลือก bean") },
      { list: [
        L("`@Autowired`: inject here. Not needed on a single constructor; avoid it on fields.", "`@Autowired`: inject ตรงนี้ ไม่ต้องใส่ถ้ามี constructor เดียว และควรเลี่ยงการใช้กับ field"),
        L("`@Qualifier(\"stripe\")`: when two beans share a type, pick one by name.", "`@Qualifier(\"stripe\")`: เมื่อมี bean type เดียวกันสองตัว ให้เลือกตามชื่อ"),
        L("`@Primary`: the default choice when several beans share a type.", "`@Primary`: ตัวเลือกเริ่มต้นเมื่อมีหลาย bean type เดียวกัน"),
        L("`@Value(\"${app.key:default}\")`: inject one config value, with a fallback after the colon.", "`@Value(\"${app.key:default}\")`: inject ค่า config ค่าเดียว พร้อมค่าสำรองหลัง colon"),
        L("`@ConfigurationProperties(prefix = \"app\")`: bind a whole group of settings onto a class or record.", "`@ConfigurationProperties(prefix = \"app\")`: ผูกค่าตั้งค่าทั้งกลุ่มเข้ากับ class หรือ record"),
        L("`@Profile(\"dev\")`: create this bean only when that profile is active.", "`@Profile(\"dev\")`: สร้าง bean นี้เฉพาะเมื่อ profile นั้นถูกเปิด"),
        L("`@Scope(\"prototype\")`: a new instance every time it's injected, instead of one singleton.", "`@Scope(\"prototype\")`: สร้าง instance ใหม่ทุกครั้งที่ inject แทน singleton ตัวเดียว"),
      ]},
      { p: L(
        "Here three classes implement `PaymentGateway`, so when a constructor asks for a `PaymentGateway`, Spring has to decide which one to pass. Without a hint, startup fails with 'expected single matching bean but found 3'. `@Primary` sets the default, `@Qualifier` asks for a specific one by name, and `@Profile` keeps `FakeGateway` from existing at all outside dev. `@Value` and `@ConfigurationProperties` read settings from `application.yml`. Use `@Value` for one value and `@ConfigurationProperties` for a group, because it's typed and easy to test. Most beans are singletons; `Cart` is a prototype because every customer needs their own.",
        "ตรงนี้มีสาม class ที่ implement `PaymentGateway` เมื่อ constructor ขอ `PaymentGateway` Spring ต้องตัดสินว่าจะส่งตัวไหน ถ้าไม่มีคำใบ้ แอปจะ start ไม่ขึ้นพร้อม error 'expected single matching bean but found 3' `@Primary` กำหนดตัวเริ่มต้น `@Qualifier` ขอตัวที่ต้องการตามชื่อ และ `@Profile` ทำให้ `FakeGateway` ไม่ถูกสร้างเลยถ้าไม่ใช่ dev ส่วน `@Value` และ `@ConfigurationProperties` อ่านค่าตั้งค่าจาก `application.yml` ใช้ `@Value` กับค่าเดียว และ `@ConfigurationProperties` กับค่าทั้งกลุ่ม เพราะมี type และเทสต์ง่าย bean ส่วนใหญ่เป็น singleton แต่ `Cart` เป็น prototype เพราะลูกค้าแต่ละคนต้องมีตะกร้าของตัวเอง",
      )},
      { code: `public interface PaymentGateway { void charge(long cents); }

// @Primary: used whenever someone asks for a PaymentGateway without saying which
@Primary
@Component("stripe")
public class StripeGateway implements PaymentGateway { public void charge(long c) { /* ... */ } }

@Component("paypal")
public class PaypalGateway implements PaymentGateway { public void charge(long c) { /* ... */ } }

// @Profile: this fake gateway exists only when running with --spring.profiles.active=dev
@Profile("dev")
@Component("fake")
public class FakeGateway implements PaymentGateway { public void charge(long c) { System.out.println("fake " + c); } }

@Service
public class CheckoutService {
  private final PaymentGateway defaultGateway;   // gets Stripe (the @Primary one)
  private final PaymentGateway paypal;
  private final String currency;

  // @Autowired is optional on a single constructor; shown here for clarity
  @Autowired
  public CheckoutService(PaymentGateway defaultGateway,
                         @Qualifier("paypal") PaymentGateway paypal,      // pick by bean name
                         @Value("\${shop.currency:THB}") String currency) {  // THB if not set
    this.defaultGateway = defaultGateway;
    this.paypal = paypal;
    this.currency = currency;
  }
}

// @ConfigurationProperties: binds shop.tax-rate and shop.free-shipping-over from application.yml
// (enable with @ConfigurationPropertiesScan on the main class)
@ConfigurationProperties(prefix = "shop")
public record ShopProps(double taxRate, int freeShippingOver) {}

// @Scope("prototype"): every injection / getBean() gets a fresh Cart
@Component
@Scope("prototype")
public class Cart {
  private final List<String> items = new ArrayList<>();
  public void add(String sku) { items.add(sku); }
}`, label: "injection & config" },
      { warn: L(
        "Three `@Value` mistakes that compile fine but fail at runtime: writing `@Value(\"app.name\")` without `${}` (you get the literal text \"app.name\"), putting `@Value` on a `static` field (Spring never fills static fields, so it stays `null`), and a typo in the key with no default (startup fails with 'Could not resolve placeholder').",
        "ความผิดพลาดของ `@Value` สามแบบที่ compile ผ่านแต่พังตอนรัน: เขียน `@Value(\"app.name\")` โดยไม่มี `${}` (จะได้ข้อความ \"app.name\" ตรงๆ), ใส่ `@Value` บน field ที่เป็น `static` (Spring ไม่เคยใส่ค่าให้ static field จึงเป็น `null` ตลอด) และพิมพ์ key ผิดโดยไม่มีค่าสำรอง (startup ล้มเหลวด้วย 'Could not resolve placeholder')",
      )},
      { h: L("Web", "Web") },
      { list: [
        L("`@RestController`: `@Controller` + `@ResponseBody`; return values become JSON.", "`@RestController`: `@Controller` + `@ResponseBody` ค่าที่คืนกลายเป็น JSON"),
        L("`@RequestMapping(\"/api/x\")`: path prefix on the class (or any method + path).", "`@RequestMapping(\"/api/x\")`: path นำหน้าบน class (หรือ method + path ใดๆ)"),
        L("`@GetMapping` `@PostMapping` `@PutMapping` `@PatchMapping` `@DeleteMapping`: map one HTTP verb + path to a method.", "`@GetMapping` `@PostMapping` `@PutMapping` `@PatchMapping` `@DeleteMapping`: จับคู่ HTTP verb + path หนึ่งตัวกับ method"),
        L("`@PathVariable` `@RequestParam` `@RequestBody` `@RequestHeader`: where an argument comes from.", "`@PathVariable` `@RequestParam` `@RequestBody` `@RequestHeader`: argument มาจากไหน"),
        L("`@ResponseStatus(HttpStatus.CREATED)`: the status code to send when the method succeeds (or for an exception class).", "`@ResponseStatus(HttpStatus.CREATED)`: status code ที่จะส่งเมื่อ method สำเร็จ (หรือใช้กับ class ของ exception)"),
        L("`@RestControllerAdvice` + `@ExceptionHandler`: turn exceptions into error responses for every controller.", "`@RestControllerAdvice` + `@ExceptionHandler`: แปลง exception เป็น error response ให้ทุก controller"),
        L("`@CrossOrigin`: allow a browser app on another origin to call this endpoint (CORS).", "`@CrossOrigin`: อนุญาตให้แอปบน browser จาก origin อื่นเรียก endpoint นี้ได้ (CORS)"),
      ]},
      { warn: L(
        "`@Controller` (without `Rest`) is for server-rendered HTML pages: a returned `String` is treated as a **template name**. If you write a JSON API with `@Controller` and return `\"hello\"`, Spring looks for a template called `hello` and fails. For APIs, use `@RestController`.",
        "`@Controller` (ไม่มี `Rest`) ใช้กับหน้า HTML ที่ render ฝั่ง server ค่า `String` ที่คืนจะถูกมองเป็น **ชื่อ template** ถ้าเขียน JSON API ด้วย `@Controller` แล้วคืน `\"hello\"` Spring จะไปหา template ชื่อ `hello` แล้วล้มเหลว สำหรับ API ให้ใช้ `@RestController`",
      )},
      { p: L(
        "The controller below is a full CRUD API for products. Read each method as 'verb + path → method': `GET /api/products/42` runs `get(42)`. The argument annotations say where each value comes from: `@PathVariable` from the URL path (`/42`), `@RequestParam` from the query string (`?page=0`), `@RequestBody` from the JSON body, and `@RequestHeader` from a header. PUT replaces the whole object, while PATCH changes only the fields sent. If nothing else is set, a successful method returns 200; `@ResponseStatus` changes that to 201 for create and 204 for delete. Errors are handled in one place: throwing `ProductNotFound` sends 404, and the advice class turns validation failures into a 400 with one message per field.",
        "controller ข้างล่างคือ CRUD API ของสินค้าแบบครบ อ่านแต่ละ method เป็น 'verb + path → method' เช่น `GET /api/products/42` จะรัน `get(42)` annotation บน argument บอกว่าค่ามาจากไหน: `@PathVariable` จาก path ใน URL (`/42`), `@RequestParam` จาก query string (`?page=0`), `@RequestBody` จาก JSON body และ `@RequestHeader` จาก header PUT แทนที่ทั้ง object ส่วน PATCH แก้เฉพาะ field ที่ส่งมา ถ้าไม่ได้ตั้งอะไร method ที่สำเร็จจะคืน 200 ส่วน `@ResponseStatus` เปลี่ยนเป็น 201 ตอนสร้าง และ 204 ตอนลบ error จัดการที่เดียว: throw `ProductNotFound` จะส่ง 404 และ class advice แปลงการ validate ไม่ผ่านเป็น 400 พร้อมข้อความแยกตาม field",
      )},
      { code: `@RestController                                   // return values are written as JSON
@RequestMapping("/api/products")                  // every path below starts with this
@CrossOrigin(origins = "http://localhost:5173")   // let the Vite dev server call us
public class ProductController {
  private final ProductService service;
  public ProductController(ProductService service) { this.service = service; }

  // GET /api/products?page=0&size=20
  @GetMapping
  public List<Product> list(@RequestParam(defaultValue = "0") int page,
                            @RequestParam(defaultValue = "20") int size) {
    return service.page(page, size);
  }

  // GET /api/products/42
  @GetMapping("/{id}")
  public Product get(@PathVariable Long id) { return service.get(id); }

  // POST /api/products  with a JSON body  -> 201 Created
  @PostMapping
  @ResponseStatus(HttpStatus.CREATED)
  public Product create(@RequestBody NewProduct body,
                        @RequestHeader("X-Request-Id") String requestId) {
    return service.create(body);
  }

  @PutMapping("/{id}")     // replace the whole product
  public Product replace(@PathVariable Long id, @RequestBody NewProduct body) { return service.replace(id, body); }

  @PatchMapping("/{id}")   // change some fields
  public Product patch(@PathVariable Long id, @RequestBody Map<String, Object> changes) { return service.patch(id, changes); }

  @DeleteMapping("/{id}")
  @ResponseStatus(HttpStatus.NO_CONTENT)
  public void delete(@PathVariable Long id) { service.delete(id); }
}

// @ResponseStatus on an exception: throwing it sends 404
@ResponseStatus(HttpStatus.NOT_FOUND)
public class ProductNotFound extends RuntimeException {
  public ProductNotFound(Long id) { super("product " + id + " not found"); }
}

// @RestControllerAdvice + @ExceptionHandler: one place that shapes errors for all controllers
@RestControllerAdvice
public class ApiErrors {
  @ExceptionHandler(MethodArgumentNotValidException.class)
  @ResponseStatus(HttpStatus.BAD_REQUEST)
  public Map<String, String> invalid(MethodArgumentNotValidException e) {
    Map<String, String> errors = new HashMap<>();
    e.getBindingResult().getFieldErrors().forEach(f -> errors.put(f.getField(), f.getDefaultMessage()));
    return errors;
  }
}`, label: "web" },
      { h: L("Validation", "Validation") },
      { list: [
        L("`@Valid`: 'run the constraints on this argument'. Without it, nothing is checked.", "`@Valid`: 'ตรวจ constraint บน argument นี้' ถ้าไม่ใส่จะไม่มีอะไรถูกตรวจ"),
        L("`@NotNull` (not null) · `@NotBlank` (string with real text) · `@NotEmpty` (non-empty collection or string).", "`@NotNull` (ไม่เป็น null) · `@NotBlank` (string ที่มีข้อความจริง) · `@NotEmpty` (collection หรือ string ที่ไม่ว่าง)"),
        L("`@Size(min, max)` · `@Min` / `@Max` · `@Positive` · `@Email` · `@Pattern(regexp)` · `@Past` / `@Future`.", "`@Size(min, max)` · `@Min` / `@Max` · `@Positive` · `@Email` · `@Pattern(regexp)` · `@Past` / `@Future`"),
        L("`@Validated` on a class: validate `@RequestParam` / `@PathVariable` constraints and method parameters too.", "`@Validated` บน class: validate constraint ของ `@RequestParam` / `@PathVariable` และ parameter ของ method ด้วย"),
      ]},
      { p: L(
        "Validation takes two steps: put constraints on the fields (`@NotBlank`, `@Email`…), then tell Spring to check them with `@Valid` on the argument. People often forget the second step, and then nothing is checked. Note the difference between `@NotNull` (`\"\"` passes), `@NotEmpty` (`\"  \"` passes) and `@NotBlank` (needs at least one real character). A constraint placed straight on a parameter like `@PathVariable @Positive Long id` only runs if the class has `@Validated`.",
        "การ validate มีสองขั้น: ใส่ constraint บน field (`@NotBlank`, `@Email`…) แล้วบอก Spring ให้ตรวจด้วย `@Valid` บน argument คนมักลืมขั้นที่สอง แล้วจะไม่มีอะไรถูกตรวจเลย สังเกตความต่างของ `@NotNull` (`\"\"` ผ่าน), `@NotEmpty` (`\"  \"` ผ่าน) และ `@NotBlank` (ต้องมีตัวอักษรจริงอย่างน้อยหนึ่งตัว) constraint ที่ใส่ตรงบน parameter เช่น `@PathVariable @Positive Long id` จะทำงานก็ต่อเมื่อ class มี `@Validated`",
      )},
      { code: `// Constraints live on the request DTO
public record SignUp(
  @NotBlank String name,                                   // not null, not "", not "   "
  @NotNull @Email String email,
  @Size(min = 8, max = 64) String password,
  @Min(13) @Max(120) int age,
  @Pattern(regexp = "^0\\\\d{9}$") String phone,             // Thai mobile: 0 + 9 digits
  @Past LocalDate birthday,
  @Future LocalDate trialEndsOn,
  @NotEmpty List<String> interests,                         // at least one item
  @Positive Integer referralCode
) {}

@RestController
@RequestMapping("/api/users")
@Validated                                               // needed for the @Positive on the path variable
public class UserController {
  // @Valid: run the constraints on SignUp; failure -> MethodArgumentNotValidException -> 400
  @PostMapping
  public UserDto signUp(@Valid @RequestBody SignUp body) { /* ... */ }

  // @Validated on the class makes this check work; failure -> ConstraintViolationException
  @GetMapping("/{id}")
  public UserDto get(@PathVariable @Positive Long id) { /* ... */ }
}`, label: "validation" },
      { h: L("Data (JPA)", "Data (JPA)") },
      { list: [
        L("`@Entity` `@Table(name)`: this class is a table.", "`@Entity` `@Table(name)`: class นี้คือตาราง"),
        L("`@Id` `@GeneratedValue`: the primary key and how it's generated.", "`@Id` `@GeneratedValue`: primary key และวิธีสร้างค่า"),
        L("`@Column(nullable, unique, length)`: column details. `@Enumerated(EnumType.STRING)`: store enums as text, not numbers.", "`@Column(nullable, unique, length)`: รายละเอียดคอลัมน์ `@Enumerated(EnumType.STRING)`: เก็บ enum เป็นข้อความ ไม่ใช่ตัวเลข"),
        L("`@ManyToOne` `@OneToMany` `@OneToOne` `@ManyToMany` + `@JoinColumn`: relationships.", "`@ManyToOne` `@OneToMany` `@OneToOne` `@ManyToMany` + `@JoinColumn`: ความสัมพันธ์"),
        L("`@Query`: write JPQL (or `nativeQuery = true` for SQL) on a repository method.", "`@Query`: เขียน JPQL (หรือ `nativeQuery = true` สำหรับ SQL) บน method ของ repository"),
        L("`@Transactional`: run the method in one transaction; roll back on runtime exceptions.", "`@Transactional`: รัน method ใน transaction เดียว และ rollback เมื่อเกิด runtime exception"),
        L("`@CreatedDate` `@LastModifiedDate` (with `@EnableJpaAuditing`): fill timestamps automatically.", "`@CreatedDate` `@LastModifiedDate` (คู่กับ `@EnableJpaAuditing`): ใส่เวลาให้อัตโนมัติ"),
      ]},
      { p: L(
        "One `Order` class describes the table, its columns and its links to other tables, and Hibernate writes the SQL. Read the relationship annotations from this class's side: `@ManyToOne Customer` means many orders belong to one customer. `@JoinColumn` names the foreign-key column, and `mappedBy` on `@OneToMany` says that the other side owns that column. Use `LAZY` on `@ManyToOne` so loading an order doesn't also load its customer every time. `@Query` is for queries too complex for derived method names, and `@Transactional` on `place()` makes the stock reservation and the save succeed or fail together.",
        "class `Order` เดียวอธิบายตาราง คอลัมน์ และความเชื่อมโยงกับตารางอื่น แล้ว Hibernate เขียน SQL ให้ อ่าน annotation ความสัมพันธ์จากมุมของ class นี้: `@ManyToOne Customer` แปลว่าหลาย order เป็นของลูกค้าคนเดียว `@JoinColumn` ตั้งชื่อคอลัมน์ foreign key ส่วน `mappedBy` บน `@OneToMany` บอกว่าอีกฝั่งเป็นเจ้าของคอลัมน์นั้น ใช้ `LAZY` กับ `@ManyToOne` เพื่อไม่ให้โหลด customer ทุกครั้งที่โหลด order ส่วน `@Query` ใช้กับ query ที่ซับซ้อนเกินกว่าจะตั้งเป็นชื่อ method ได้ และ `@Transactional` บน `place()` ทำให้การจองสต็อกและการบันทึกสำเร็จหรือล้มเหลวไปพร้อมกัน",
      )},
      { code: `@Entity
@Table(name = "orders")                            // "order" is a reserved word in SQL
@EntityListeners(AuditingEntityListener.class)     // needed for @CreatedDate / @LastModifiedDate
public class Order {
  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)   // database auto-increment
  private Long id;

  @Column(nullable = false, unique = true, length = 20)
  private String code;

  @Enumerated(EnumType.STRING)                     // stores "PAID", not 1
  private Status status;

  @ManyToOne(fetch = FetchType.LAZY)               // many orders -> one customer
  @JoinColumn(name = "customer_id")                // the foreign-key column
  private Customer customer;

  @OneToMany(mappedBy = "order", cascade = CascadeType.ALL, orphanRemoval = true)
  private List<OrderLine> lines = new ArrayList<>();

  @OneToOne(cascade = CascadeType.ALL)
  @JoinColumn(name = "shipment_id")
  private Shipment shipment;

  @ManyToMany
  @JoinTable(name = "order_tags",
             joinColumns = @JoinColumn(name = "order_id"),
             inverseJoinColumns = @JoinColumn(name = "tag_id"))
  private Set<Tag> tags = new HashSet<>();

  @CreatedDate      private Instant createdAt;
  @LastModifiedDate private Instant updatedAt;
}

public interface OrderRepository extends JpaRepository<Order, Long> {
  // JPQL: talks about entities and fields, not tables
  @Query("select o from Order o where o.customer.id = :customerId and o.status = :status")
  List<Order> findFor(Long customerId, Status status);

  // native SQL when you need database-specific features
  @Query(value = "select * from orders where created_at > now() - interval '1 day'", nativeQuery = true)
  List<Order> lastDay();
}

@Service
public class OrderService {
  private final OrderRepository orders;
  private final StockService stock;
  public OrderService(OrderRepository orders, StockService stock) { this.orders = orders; this.stock = stock; }

  // both writes commit together, or neither does if a RuntimeException is thrown
  @Transactional
  public Order place(Order o) {
    stock.reserve(o.getLines());
    return orders.save(o);
  }
}

@Configuration
@EnableJpaAuditing   // turns on @CreatedDate / @LastModifiedDate
public class JpaConfig {}`, label: "JPA" },
      { h: L("Behaviour added by proxies", "พฤติกรรมที่เพิ่มผ่าน proxy") },
      { p: L(
        "These annotations work because Spring wraps your bean in a proxy that runs extra code before and after the method. They all share the same trap as `@Transactional`: calls from inside the same class skip the proxy.",
        "annotation กลุ่มนี้ทำงานได้เพราะ Spring ครอบ bean ด้วย proxy ที่รันโค้ดเพิ่มก่อนและหลัง method ทุกตัวมีกับดักเดียวกับ `@Transactional`: การเรียกจากภายใน class เดียวกันจะข้าม proxy",
      )},
      { list: [
        L("`@Async` (+ `@EnableAsync`): run the method on another thread; return `void` or `CompletableFuture`.", "`@Async` (+ `@EnableAsync`): รัน method บน thread อื่น โดยคืน `void` หรือ `CompletableFuture`"),
        L("`@Scheduled(cron = \"0 0 * * * *\")` (+ `@EnableScheduling`): run on a timer.", "`@Scheduled(cron = \"0 0 * * * *\")` (+ `@EnableScheduling`): รันตามเวลา"),
        L("`@Cacheable(\"users\")` (+ `@EnableCaching`): remember the result for the same arguments; `@CacheEvict` clears it.", "`@Cacheable(\"users\")` (+ `@EnableCaching`): จำผลลัพธ์สำหรับ argument เดิม และ `@CacheEvict` ล้างมัน"),
        L("`@PreAuthorize(\"hasRole('ADMIN')\")` (+ `@EnableMethodSecurity`): check permissions before the method runs.", "`@PreAuthorize(\"hasRole('ADMIN')\")` (+ `@EnableMethodSecurity`): ตรวจสิทธิ์ก่อน method ทำงาน"),
      ]},
      { p: L(
        "Each feature needs its `@Enable…` switch once, usually on a config class; otherwise the annotation is silently ignored. Then the method annotation does the work. With `@Async`, the caller gets control back right away. `@Scheduled` methods run on their own with no caller. `@Cacheable` skips the method body when the same argument comes again, and `@CacheEvict` clears the old value after an update. `@PreAuthorize` throws `AccessDeniedException` (403) before the method starts. The last class shows the trap: `nightly()` calls `build()` through `this`, not through Spring's proxy, so `@Async` never applies.",
        "แต่ละ feature ต้องเปิดสวิตช์ `@Enable…` ครั้งเดียว ปกติไว้บน class config ไม่งั้น annotation จะถูกเมินเงียบๆ จากนั้น annotation บน method จะทำงาน: กับ `@Async` ผู้เรียกได้การควบคุมคืนทันที method ที่มี `@Scheduled` รันเองโดยไม่มีใครเรียก `@Cacheable` ข้ามตัว method เมื่อ argument เดิมมาอีก และ `@CacheEvict` ล้างค่าเก่าหลัง update `@PreAuthorize` throw `AccessDeniedException` (403) ก่อน method เริ่ม class สุดท้ายแสดงกับดัก: `nightly()` เรียก `build()` ผ่าน `this` ไม่ใช่ผ่าน proxy ของ Spring จึงไม่เป็น async",
      )},
      { code: `@Configuration
@EnableAsync
@EnableScheduling
@EnableCaching
@EnableMethodSecurity
public class FeaturesConfig {}

@Service
public class MailService {
  // the caller returns immediately; the email is sent on a background thread
  @Async
  public CompletableFuture<Void> sendWelcome(String to) {
    // ... slow SMTP call ...
    return CompletableFuture.completedFuture(null);
  }
}

@Component
public class Cleanup {
  // every day at 03:00 (sec min hour day month weekday)
  @Scheduled(cron = "0 0 3 * * *")
  public void deleteExpiredSessions() { /* ... */ }

  // 30 s after the previous run finished
  @Scheduled(fixedDelay = 30_000)
  public void retryFailedWebhooks() { /* ... */ }
}

@Service
public class ProductCatalog {
  // first call hits the database; later calls with the same id come from the cache
  @Cacheable("products")
  public Product find(Long id) { /* slow query */ }

  // after an update, drop the stale cached copy
  @CacheEvict(value = "products", key = "#p.id")
  public Product update(Product p) { /* ... */ }
}

@Service
public class AdminService {
  @PreAuthorize("hasRole('ADMIN')")
  public void banUser(Long userId) { /* ... */ }

  // only the owner of the account (or an admin) may read it
  @PreAuthorize("#userId == authentication.principal.id or hasRole('ADMIN')")
  public Account account(Long userId) { /* ... */ }
}

// The trap: a call from inside the same class skips the proxy
@Service
public class ReportService {
  public void nightly() { build(); }    // NOT async: 'this.build()' skips the proxy
  @Async public void build() { /* ... */ }
}`, label: "proxies" },
      { h: L("Testing", "การทดสอบ") },
      { list: [
        L("`@SpringBootTest`: start the whole app. Slow; use for a few end-to-end tests.", "`@SpringBootTest`: เปิดทั้งแอป ช้า ใช้กับเทสต์ end-to-end ไม่กี่ตัว"),
        L("`@WebMvcTest(X.class)`: only the web layer for controller X, with `MockMvc`.", "`@WebMvcTest(X.class)`: เฉพาะชั้น web ของ controller X พร้อม `MockMvc`"),
        L("`@DataJpaTest`: only JPA and repositories, each test rolled back.", "`@DataJpaTest`: เฉพาะ JPA และ repository แต่ละเทสต์ rollback"),
        L("`@MockitoBean`: replace a bean in the test context with a Mockito mock.", "`@MockitoBean`: แทน bean ใน context ของเทสต์ด้วย mock ของ Mockito"),
      ]},
      { p: L(
        "Choose the smallest test that answers your question. `@WebMvcTest` starts only the web layer, so you check URLs, status codes and JSON shape while `@MockitoBean` replaces the service with a fake whose answers you script with `when(...)`. `@DataJpaTest` starts only JPA, to check that your queries and mappings really work against a database, and it rolls back after each test. `@SpringBootTest` starts everything, so keep it for a few smoke tests.",
        "เลือกเทสต์ที่เล็กที่สุดที่ตอบคำถามได้ `@WebMvcTest` เปิดแค่ชั้น web ให้ตรวจ URL, status code และรูปแบบ JSON โดยที่ `@MockitoBean` แทน service ด้วยตัวปลอมที่เรากำหนดคำตอบเองด้วย `when(...)` `@DataJpaTest` เปิดแค่ JPA เพื่อตรวจว่า query และ mapping ทำงานกับ database จริง และ rollback หลังทุกเทสต์ ส่วน `@SpringBootTest` เปิดทุกอย่าง จึงเก็บไว้ใช้กับ smoke test ไม่กี่ตัว",
      )},
      { code: `// Whole app on a random port, called over real HTTP
@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
class ShopApplicationTests {
  @Autowired TestRestTemplate http;      // field injection is fine in tests

  @Test
  void healthIsUp() {
    assertThat(http.getForObject("/actuator/health", String.class)).contains("UP");
  }
}

// Only ProductController + MVC; the service is a mock
@WebMvcTest(ProductController.class)
class ProductControllerTest {
  @Autowired MockMvc mvc;
  @MockitoBean ProductService service;

  @Test
  void returnsProduct() throws Exception {
    when(service.get(1L)).thenReturn(new Product(1L, "Mug"));
    mvc.perform(get("/api/products/1"))
       .andExpect(status().isOk())
       .andExpect(jsonPath("$.name").value("Mug"));
  }
}

// Only JPA, on an in-memory/test database, rolled back after each test
@DataJpaTest
class OrderRepositoryTest {
  @Autowired OrderRepository orders;

  @Test
  void savesAndFinds() {
    Order saved = orders.save(new Order("A-1"));
    assertThat(orders.findById(saved.getId())).isPresent();
  }
}`, label: "tests" },
      { h: L("All together", "ใช้ร่วมกัน") },
      { code: `@RestController
@RequestMapping("/api/orders")
@Validated
public class OrderController {
  private final OrderService service;
  public OrderController(OrderService service) { this.service = service; }   // no @Autowired needed

  @GetMapping("/{id}")
  public OrderDto get(@PathVariable @Positive Long id) {
    return service.find(id);
  }

  @PostMapping
  @ResponseStatus(HttpStatus.CREATED)
  @PreAuthorize("hasRole('USER')")
  public OrderDto create(@Valid @RequestBody CreateOrder body) {
    return service.create(body);
  }
}

@Service
public class OrderService {
  @Transactional
  public OrderDto create(CreateOrder body) { /* ... */ }

  @Cacheable("orders")
  @Transactional(readOnly = true)
  public OrderDto find(Long id) { /* ... */ }
}` },
      { tip: L(
        "In an interview, when asked about an annotation, answer three things: what it marks, what Spring does when it sees it, and one gotcha. For example: '`@Transactional` marks a method as one transaction; Spring wraps the bean in a proxy that begins and commits; self-calls skip the proxy.'",
        "ตอนสัมภาษณ์ ถ้าถูกถามเรื่อง annotation ให้ตอบ 3 อย่าง: มันติดป้ายอะไร Spring ทำอะไรเมื่อเห็นมัน และกับดักหนึ่งข้อ เช่น '`@Transactional` บอกว่า method เป็น transaction เดียว Spring ครอบ bean ด้วย proxy ที่เปิดและ commit ให้ และการเรียกตัวเองจะข้าม proxy'",
      )},
      { summary: [
        L("Beans: `@Component` / `@Service` / `@Repository` / `@Configuration` + `@Bean`.", "bean: `@Component` / `@Service` / `@Repository` / `@Configuration` + `@Bean`"),
        L("Choosing beans: `@Qualifier`, `@Primary`, `@Profile`; config: `@Value`, `@ConfigurationProperties`.", "เลือก bean: `@Qualifier`, `@Primary`, `@Profile` และ config: `@Value`, `@ConfigurationProperties`"),
        L("Web: `@RestController`, `@GetMapping`…, `@PathVariable` / `@RequestParam` / `@RequestBody`, `@Valid`.", "web: `@RestController`, `@GetMapping`…, `@PathVariable` / `@RequestParam` / `@RequestBody`, `@Valid`"),
        L("Proxy-based (`@Transactional`, `@Async`, `@Cacheable`, `@PreAuthorize`) don't apply to self-calls.", "แบบที่อาศัย proxy (`@Transactional`, `@Async`, `@Cacheable`, `@PreAuthorize`) ไม่มีผลกับการเรียกตัวเอง"),
      ]},
    ],
  },
  {
    title: L("REST controllers & validation", "REST controller และการ validate"),
    section: WEB,
    blocks: [
      { p: L(
        "Most Spring Boot services expose a REST API. A **controller** maps HTTP requests to Java methods, Spring converts JSON to objects and back for you, and Bean Validation rejects bad input before it reaches your code. This lesson builds a users controller and a global error handler.",
        "service ที่เขียนด้วย Spring Boot ส่วนใหญ่เปิด REST API **controller** จับคู่ HTTP request กับ method ของ Java, Spring แปลง JSON เป็น object และกลับให้อัตโนมัติ และ Bean Validation ปฏิเสธข้อมูลที่ผิดก่อนถึงโค้ดของเรา บทนี้สร้าง controller ของผู้ใช้และตัวจัดการ error แบบรวมศูนย์",
      )},
      { h: L("Mapping requests", "การจับคู่ request") },
      { p: L(
        "`@RestController` means every method's return value is written as the response body (as JSON). `@RequestMapping` on the class sets a common path prefix. Each method then declares its HTTP verb and the rest of the path.",
        "`@RestController` แปลว่าค่าที่ทุก method คืนจะถูกเขียนเป็น body ของ response (เป็น JSON) `@RequestMapping` บน class กำหนด path ที่ขึ้นต้นเหมือนกัน แล้วแต่ละ method ประกาศ HTTP verb และ path ส่วนที่เหลือ",
      )},
      { list: [
        L("`@PathVariable` reads part of the path: `/api/users/{id}`.", "`@PathVariable` อ่านส่วนหนึ่งของ path: `/api/users/{id}`"),
        L("`@RequestParam` reads the query string: `?q=ada&page=2`.", "`@RequestParam` อ่าน query string: `?q=ada&page=2`"),
        L("`@RequestBody` parses the JSON body into an object.", "`@RequestBody` parse JSON body ให้เป็น object"),
      ]},
      { code: `@RestController
@RequestMapping("/api/users")
public class UserController {
  private final UserService service;
  public UserController(UserService service) { this.service = service; }

  @GetMapping("/{id}")
  public UserDto get(@PathVariable Long id) {
    return service.find(id);
  }

  @GetMapping
  public List<UserDto> search(@RequestParam(defaultValue = "") String q,
                              @RequestParam(defaultValue = "0") int page) {
    return service.search(q, page);
  }
}` },
      { p: L(
        "Here is what Spring does with three different requests to this controller. Notice how it converts text from the URL into Java types for you, and how it rejects input it can't convert before your method runs.",
        "นี่คือสิ่งที่ Spring ทำกับ request สามแบบที่เข้ามาที่ controller นี้ สังเกตว่ามันแปลงข้อความจาก URL เป็น type ของ Java ให้ และปฏิเสธข้อมูลที่แปลงไม่ได้ก่อนที่ method ของเราจะทำงาน",
      )},
      { code: `GET /api/users/7
  -> get(7L)                       "7" converted to Long 7

GET /api/users?q=ada&page=2
  -> search("ada", 2)              "2" converted to int 2

GET /api/users
  -> search("", 0)                 both params missing: defaults used

GET /api/users/abc
  -> 400 Bad Request               "abc" is not a Long; get() never runs`, lang: "text" },
      { h: L("HTTP methods and status codes", "HTTP method และ status code") },
      { p: L(
        "A REST API uses the HTTP **method** to say what to do and the URL to say which thing. The **status code** in the response tells the client what happened, before it even reads the body. These are the ones you will use in almost every API:",
        "REST API ใช้ HTTP **method** บอกว่าจะทำอะไร และใช้ URL บอกว่ากับสิ่งไหน **status code** ใน response บอก client ว่าเกิดอะไรขึ้นตั้งแต่ก่อนอ่าน body ตัวที่ใช้ในเกือบทุก API มีดังนี้:",
      )},
      { list: [
        L("`GET /api/users` list, `GET /api/users/7` read one. Never change data in a GET.", "`GET /api/users` ดึงรายการ, `GET /api/users/7` อ่านหนึ่งตัว ห้ามแก้ข้อมูลใน GET"),
        L("`POST /api/users` create. `PUT /api/users/7` replace. `PATCH /api/users/7` change some fields. `DELETE /api/users/7` delete.", "`POST /api/users` สร้าง, `PUT /api/users/7` แทนที่, `PATCH /api/users/7` แก้บาง field, `DELETE /api/users/7` ลบ"),
        L("**2xx success:** `200 OK` (with a body), `201 Created` (after POST), `204 No Content` (success, no body).", "**2xx สำเร็จ:** `200 OK` (มี body), `201 Created` (หลัง POST), `204 No Content` (สำเร็จ ไม่มี body)"),
        L("**4xx the client did something wrong:** `400 Bad Request` (invalid input), `401 Unauthorized` (not logged in), `403 Forbidden` (logged in, not allowed), `404 Not Found`, `409 Conflict` (e.g. email already taken).", "**4xx client ทำผิด:** `400 Bad Request` (ข้อมูลไม่ถูกต้อง), `401 Unauthorized` (ยังไม่ login), `403 Forbidden` (login แล้วแต่ไม่มีสิทธิ์), `404 Not Found`, `409 Conflict` (เช่นอีเมลถูกใช้แล้ว)"),
        L("**5xx the server failed:** `500 Internal Server Error`. If clients see a 500 for bad input, your error handling is missing a case.", "**5xx server พัง:** `500 Internal Server Error` ถ้า client เห็น 500 เพราะส่งข้อมูลผิด แปลว่าการจัดการ error ของเรายังขาดบางกรณี"),
      ]},
      { h: L("Creating and deleting", "การสร้างและลบ") },
      { p: L(
        "For a POST, return `201 Created` with a `Location` header pointing at the new resource; `ResponseEntity` lets you set the status, headers and body. For a DELETE, `204 No Content` is the usual response.",
        "สำหรับ POST ให้ตอบ `201 Created` พร้อม header `Location` ที่ชี้ไปยัง resource ใหม่ `ResponseEntity` ใช้กำหนด status, header และ body ได้ ส่วน DELETE ปกติตอบ `204 No Content`",
      )},
      { code: `@PostMapping
public ResponseEntity<UserDto> create(@Valid @RequestBody CreateUser body) {
  UserDto created = service.create(body);
  return ResponseEntity
      .created(URI.create("/api/users/" + created.id()))
      .body(created);
}

@DeleteMapping("/{id}")
@ResponseStatus(HttpStatus.NO_CONTENT)
public void delete(@PathVariable Long id) {
  service.delete(id);
}` },
      { p: L(
        "Follow a create request from start to finish. The client sends JSON. Jackson reads each key and fills the record field with the same name. Validation runs. Your method runs and returns `ResponseEntity`, which becomes the status line, the headers and the body:",
        "ลองตาม request สร้างข้อมูลตั้งแต่ต้นจนจบ client ส่ง JSON มา Jackson อ่านแต่ละ key แล้วใส่ใน field ของ record ที่ชื่อตรงกัน validation ทำงาน method ของเราทำงานและคืน `ResponseEntity` ซึ่งกลายเป็นบรรทัด status, header และ body:",
      )},
      { code: `POST /api/users HTTP/1.1
Content-Type: application/json

{"name": "Ada", "email": "ada@example.com", "age": 36}

--> Jackson builds: new CreateUser("Ada", "ada@example.com", 36)
--> @Valid checks the constraints: all pass
--> service.create(...) saves the row and returns UserDto(42, "Ada", "ada@example.com")

HTTP/1.1 201 Created
Location: /api/users/42
Content-Type: application/json

{"id": 42, "name": "Ada", "email": "ada@example.com"}`, lang: "text" },
      { list: [
        L("**A JSON key that the record doesn't have** (e.g. `\"admin\": true`) is ignored by default in Spring Boot. That is good: a client can't set fields you didn't plan for.", "**key ใน JSON ที่ record ไม่มี** (เช่น `\"admin\": true`) จะถูกเมินโดยค่าเริ่มต้นใน Spring Boot ซึ่งดี เพราะ client ตั้งค่า field ที่เราไม่ได้วางแผนไว้ไม่ได้"),
        L("**A key that is missing** becomes `null` for objects (`String`, `Integer`) and `0`/`false` for primitives (`int`, `boolean`). That is why validation matters: `@NotNull` is how you say 'required'.", "**key ที่ไม่ได้ส่งมา** จะเป็น `null` สำหรับ object (`String`, `Integer`) และ `0`/`false` สำหรับ primitive (`int`, `boolean`) นี่คือเหตุผลที่ validation สำคัญ `@NotNull` คือวิธีบอกว่า 'จำเป็นต้องมี'"),
        L("**Broken JSON** (a missing quote) or a wrong type (`\"age\": \"old\"`) fails before validation with `HttpMessageNotReadableException`, which Spring turns into a 400.", "**JSON ที่เสีย** (ลืมเครื่องหมายคำพูด) หรือ type ผิด (`\"age\": \"old\"`) ล้มเหลวก่อน validation ด้วย `HttpMessageNotReadableException` ซึ่ง Spring แปลงเป็น 400"),
      ]},
      { tip: L(
        "`ResponseEntity` or `@ResponseStatus`? Use `@ResponseStatus` when the status is always the same (DELETE always 204). Use `ResponseEntity` when you need headers like `Location`, or when the status depends on what happened (200 if updated, 201 if created).",
        "ใช้ `ResponseEntity` หรือ `@ResponseStatus`? ใช้ `@ResponseStatus` เมื่อ status เหมือนเดิมเสมอ (DELETE เป็น 204 ทุกครั้ง) ใช้ `ResponseEntity` เมื่อต้องการ header อย่าง `Location` หรือเมื่อ status ขึ้นกับสิ่งที่เกิดขึ้น (200 ถ้าอัปเดต 201 ถ้าสร้างใหม่)",
      )},
      { h: L("Validating input", "การ validate input") },
      { p: L(
        "Put constraint annotations on the request type, and add `@Valid` next to `@RequestBody`. If validation fails, Spring throws `MethodArgumentNotValidException` and your method never runs. A record makes a good request DTO: it is short and immutable.",
        "ใส่ annotation ข้อจำกัดบน type ของ request แล้วใส่ `@Valid` ไว้ข้าง `@RequestBody` ถ้า validate ไม่ผ่าน Spring จะ throw `MethodArgumentNotValidException` และ method ของเราจะไม่ทำงานเลย record เหมาะกับการเป็น DTO ของ request เพราะสั้นและแก้ไขไม่ได้",
      )},
      { code: `public record CreateUser(
    @NotBlank String name,
    @Email String email,
    @Min(0) int age
) {}` },
      { p: L(
        "Validation needs the `spring-boot-starter-validation` dependency, which adds **Hibernate Validator** (the implementation of the Jakarta Bean Validation standard). The annotations live in the `jakarta.validation.constraints` package. Old tutorials say `javax.validation`; that was renamed in Spring Boot 3 and will not compile.",
        "validation ต้องมี dependency `spring-boot-starter-validation` ซึ่งเพิ่ม **Hibernate Validator** (implementation ของมาตรฐาน Jakarta Bean Validation) annotation อยู่ใน package `jakarta.validation.constraints` tutorial เก่าๆ เขียนว่า `javax.validation` ซึ่งถูกเปลี่ยนชื่อตั้งแต่ Spring Boot 3 และจะ compile ไม่ผ่าน",
      )},
      { p: L(
        "Here is a bad request and what happens. Hibernate Validator checks every field and collects **all** the problems, not just the first. Spring throws `MethodArgumentNotValidException`, `create` never runs, and the error handler below turns it into a 400:",
        "นี่คือ request ที่ผิดและสิ่งที่เกิดขึ้น Hibernate Validator ตรวจทุก field และรวบรวมปัญหา **ทั้งหมด** ไม่ใช่แค่ตัวแรก Spring throw `MethodArgumentNotValidException` method `create` ไม่ได้ทำงาน และตัวจัดการ error ข้างล่างแปลงมันเป็น 400:",
      )},
      { code: `POST /api/users
{"name": "  ", "email": "not-an-email", "age": -3}

HTTP/1.1 400 Bad Request
{
  "name": "must not be blank",
  "email": "must be a well-formed email address",
  "age": "must be greater than or equal to 0"
}`, lang: "text" },
      { p: L(
        "The messages above are the defaults. You can write your own with `message`: `@NotBlank(message = \"name is required\")`. Keep messages short and about the field, because a frontend may show them next to the input box.",
        "ข้อความข้างบนเป็นค่าเริ่มต้น เขียนเองได้ด้วย `message`: `@NotBlank(message = \"name is required\")` ให้ข้อความสั้นและพูดถึง field นั้น เพราะ frontend อาจแสดงมันข้างช่องกรอกข้อมูล",
      )},
      { warn: L(
        "Without `@Valid`, the annotations on the record do nothing. This is a common reason validation 'doesn't work'.",
        "ถ้าไม่ใส่ `@Valid` annotation บน record จะไม่มีผลอะไรเลย เป็นเหตุผลที่พบบ่อยว่าทำไม validation 'ไม่ทำงาน'",
      )},
      { warn: L(
        "`@Email` alone accepts `null`. Almost every constraint except the `@Not...` family treats `null` as valid, so a missing field passes `@Email`, `@Size` and `@Min`. Add `@NotNull` or `@NotBlank` when the field is required.",
        "`@Email` อย่างเดียวยอมรับ `null` constraint เกือบทุกตัวยกเว้นตระกูล `@Not...` ถือว่า `null` ผ่าน ดังนั้น field ที่ไม่ได้ส่งมาจะผ่าน `@Email`, `@Size` และ `@Min` ให้เพิ่ม `@NotNull` หรือ `@NotBlank` เมื่อ field นั้นจำเป็น",
      )},
      { h: L("Handling errors in one place", "จัดการ error ในที่เดียว") },
      { p: L(
        "Rather than catching exceptions in every controller, throw meaningful ones from services (`NotFoundException`) and translate them to HTTP responses in a single `@RestControllerAdvice` class. Controllers stay short, and every endpoint returns errors in the same format.",
        "แทนที่จะจับ exception ในทุก controller ให้ throw exception ที่มีความหมายจาก service (`NotFoundException`) แล้วแปลงเป็น HTTP response ใน class `@RestControllerAdvice` เดียว controller จะสั้น และทุก endpoint ตอบ error ในรูปแบบเดียวกัน",
      )},
      { code: `@RestControllerAdvice
public class ApiErrors {
  @ExceptionHandler(NotFoundException.class)
  @ResponseStatus(HttpStatus.NOT_FOUND)
  public Map<String, String> notFound(NotFoundException e) {
    return Map.of("error", e.getMessage());
  }

  @ExceptionHandler(MethodArgumentNotValidException.class)
  @ResponseStatus(HttpStatus.BAD_REQUEST)
  public Map<String, String> invalid(MethodArgumentNotValidException e) {
    Map<String, String> errors = new LinkedHashMap<>();
    e.getBindingResult().getFieldErrors()
        .forEach(f -> errors.put(f.getField(), f.getDefaultMessage()));
    return errors;                      // {"name": "must not be blank", ...}
  }
}` },
      { p: L(
        "The next lesson covers error handling fully, including the standard `ProblemDetail` format. The idea to keep from here: services throw, the advice class translates, controllers stay clean.",
        "บทถัดไปจะสอนการจัดการ error แบบเต็ม รวมถึงรูปแบบมาตรฐาน `ProblemDetail` แนวคิดที่ควรจำจากตรงนี้คือ: service เป็นคน throw, class advice เป็นคนแปลง และ controller สะอาด",
      )},
      { h: L("DTOs, not entities", "DTO ไม่ใช่ entity") },
      { p: L(
        "A **DTO** (Data Transfer Object) is a simple class, usually a record, shaped exactly like the JSON you want to send or receive. An **entity** is shaped like a database table. They look similar at first, so beginners return entities directly. Here is why that goes wrong:",
        "**DTO** (Data Transfer Object) คือ class ง่ายๆ ส่วนใหญ่เป็น record ที่มีรูปร่างตรงกับ JSON ที่ต้องการส่งหรือรับ ส่วน **entity** มีรูปร่างตามตารางใน database ตอนแรกดูคล้ายกัน มือใหม่จึงคืน entity ตรงๆ นี่คือเหตุผลที่มันพัง:",
      )},
      { code: `// The entity: shaped like the table
@Entity
class User {
  @Id Long id;
  String email;
  String passwordHash;                        // must never leave the server
  @OneToMany(mappedBy = "user") List<Order> orders;   // each Order has a 'user' field...
}

// Returning it directly:
@GetMapping("/{id}") User get(@PathVariable Long id) { ... }
// -> {"id":7,"email":"...","passwordHash":"$2a$10$...",       <- leaked!
//     "orders":[{"user":{"orders":[{"user":...                 <- infinite loop / error

// The DTO: shaped like the API
public record UserDto(Long id, String email) {
  static UserDto from(User u) { return new UserDto(u.getId(), u.getEmail()); }
}
@GetMapping("/{id}") UserDto get(@PathVariable Long id) { return UserDto.from(service.find(id)); }
// -> {"id":7,"email":"ada@example.com"}`, lang: "java" },
      { tip: L(
        "Use separate DTOs for input and output: `CreateUser` (what the client may send: no `id`, no `role`) and `UserDto` (what you send back: no password). Then a client can never set its own `id` or make itself an admin by adding a field to the JSON.",
        "ใช้ DTO แยกกันสำหรับขาเข้าและขาออก: `CreateUser` (สิ่งที่ client ส่งได้: ไม่มี `id` ไม่มี `role`) และ `UserDto` (สิ่งที่เราส่งกลับ: ไม่มีรหัสผ่าน) แล้ว client จะไม่มีทางตั้ง `id` เอง หรือทำตัวเองเป็น admin ด้วยการเพิ่ม field ใน JSON",
      )},
      { summary: [
        L("`@PathVariable` = path, `@RequestParam` = query, `@RequestBody` = JSON body.", "`@PathVariable` = path, `@RequestParam` = query, `@RequestBody` = JSON body"),
        L("POST → 201 with Location; DELETE → 204.", "POST → 201 พร้อม Location และ DELETE → 204"),
        L("Constraint annotations need `@Valid` to run.", "annotation ข้อจำกัดต้องมี `@Valid` ถึงจะทำงาน"),
        L("Map exceptions to responses in one `@RestControllerAdvice`; return DTOs, not entities.", "แปลง exception เป็น response ใน `@RestControllerAdvice` ที่เดียว และคืน DTO ไม่ใช่ entity"),
      ]},
    ],
  },
  {
    title: L("Error handling with @RestControllerAdvice", "จัดการ error ด้วย @RestControllerAdvice"),
    section: WEB,
    blocks: [
      { p: L(
        "Things go wrong in every API: the user asks for an order that doesn't exist, sends an invalid email, or tries to register an email that is already taken. A good API answers each of these with the right status code and a body in **one consistent format**, so the frontend can handle all errors with one piece of code. This lesson shows how Spring routes exceptions, and how to build one class that handles them all.",
        "ทุก API ต้องเจอเรื่องผิดพลาด: ผู้ใช้ขอ order ที่ไม่มีอยู่ ส่งอีเมลที่ไม่ถูกต้อง หรือสมัครด้วยอีเมลที่ถูกใช้แล้ว API ที่ดีตอบแต่ละกรณีด้วย status code ที่ถูกต้อง และ body ใน **รูปแบบเดียวกันเสมอ** เพื่อให้ frontend จัดการทุก error ได้ด้วยโค้ดชุดเดียว บทนี้แสดงว่า Spring ส่ง exception ไปที่ไหน และวิธีสร้าง class เดียวที่จัดการได้ทั้งหมด",
      )},
      { h: L("Why not try/catch in every controller?", "ทำไมไม่ try/catch ในทุก controller?") },
      { p: L(
        "You could catch exceptions in each method and build a response by hand. With 30 endpoints that is 30 copies of the same code, and sooner or later two of them return different JSON shapes. The Spring way is: **services throw** meaningful exceptions, **controllers ignore** them, and **one advice class translates** them into HTTP responses. In Express this is the error-handling middleware `app.use((err, req, res, next) => ...)` at the end of the chain.",
        "เราอาจจับ exception ในแต่ละ method แล้วสร้าง response เอง ถ้ามี 30 endpoint ก็คือโค้ดเดิม 30 ชุด และไม่ช้าก็เร็วจะมีสองตัวที่คืน JSON คนละรูปแบบ วิธีของ Spring คือ: **service throw** exception ที่มีความหมาย **controller ไม่สนใจ** มัน และ **class advice ตัวเดียวแปลง** มันเป็น HTTP response ใน Express สิ่งนี้คือ middleware จัดการ error `app.use((err, req, res, next) => ...)` ที่อยู่ท้ายสาย",
      )},
      { h: L("Where an exception goes", "exception ไปที่ไหน") },
      { p: L(
        "When an exception leaves a controller method, the DispatcherServlet looks for a handler in this order:",
        "เมื่อ exception หลุดออกจาก method ของ controller DispatcherServlet จะหาตัวจัดการตามลำดับนี้:",
      )},
      { list: [
        L("**1.** An `@ExceptionHandler` method inside the same controller class (rarely used).", "**1.** method `@ExceptionHandler` ใน class controller เดียวกัน (ไม่ค่อยใช้)"),
        L("**2.** An `@ExceptionHandler` method in a `@RestControllerAdvice` class. If several match, the one for the **most specific** exception type wins: a handler for `NotFoundException` beats one for `RuntimeException`.", "**2.** method `@ExceptionHandler` ใน class ที่มี `@RestControllerAdvice` ถ้ามีหลายตัวที่ตรง ตัวที่รับ exception **เจาะจงที่สุด** ชนะ: handler ของ `NotFoundException` ชนะ handler ของ `RuntimeException`"),
        L("**3.** A `@ResponseStatus` annotation on the exception class, or a `ResponseStatusException`.", "**3.** annotation `@ResponseStatus` บน class ของ exception หรือ `ResponseStatusException`"),
        L("**4.** Spring Boot's default error response. For any unknown exception that means **500**.", "**4.** error response เริ่มต้นของ Spring Boot สำหรับ exception ที่ไม่รู้จักหมายถึง **500**"),
      ]},
      { h: L("Step 1: exceptions that mean something", "ขั้นที่ 1: exception ที่มีความหมาย") },
      { p: L(
        "Create a few small exception classes named after **business** problems, not HTTP codes. Extend `RuntimeException` so you don't need `throws` everywhere. The service doesn't know about HTTP; it only says what went wrong.",
        "สร้าง class exception เล็กๆ ไม่กี่ตัวที่ตั้งชื่อตามปัญหา **ทางธุรกิจ** ไม่ใช่ตาม HTTP code ให้ extend `RuntimeException` จะได้ไม่ต้องเขียน `throws` ทุกที่ service ไม่รู้เรื่อง HTTP มันแค่บอกว่าเกิดอะไรผิด",
      )},
      { code: `public class NotFoundException extends RuntimeException {
  public NotFoundException(String what, Object id) { super(what + " " + id + " not found"); }
}

public class ConflictException extends RuntimeException {
  public ConflictException(String message) { super(message); }
}

@Service
public class UserService {
  private final UserRepository users;
  public UserService(UserRepository users) { this.users = users; }

  public User find(Long id) {
    return users.findById(id).orElseThrow(() -> new NotFoundException("user", id));
  }

  public User register(CreateUser req) {
    if (users.existsByEmail(req.email())) {
      throw new ConflictException("email already registered");
    }
    return users.save(new User(req.name(), req.email()));
  }
}`, lang: "java" },
      { h: L("Step 2: the ProblemDetail format", "ขั้นที่ 2: รูปแบบ ProblemDetail") },
      { p: L(
        "You could invent your own error JSON, but there is a standard: **Problem Details for HTTP APIs** (RFC 9457), sent with the content type `application/problem+json`. Spring 6 supports it with the `ProblemDetail` class. A response looks like this:",
        "เราจะออกแบบ JSON ของ error เองก็ได้ แต่มีมาตรฐานอยู่แล้วคือ **Problem Details for HTTP APIs** (RFC 9457) ส่งด้วย content type `application/problem+json` Spring 6 รองรับด้วย class `ProblemDetail` response หน้าตาแบบนี้:",
      )},
      { code: `HTTP/1.1 404 Not Found
Content-Type: application/problem+json

{
  "type": "about:blank",
  "title": "Not Found",
  "status": 404,
  "detail": "user 99 not found",
  "instance": "/api/users/99"
}`, lang: "text" },
      { list: [
        L("`status`: the same number as the HTTP status.", "`status`: เลขเดียวกับ HTTP status"),
        L("`title`: a short, general summary of this kind of problem.", "`title`: สรุปสั้นๆ แบบทั่วไปของปัญหาประเภทนี้"),
        L("`detail`: what went wrong in this specific case, readable by a human.", "`detail`: สิ่งที่ผิดในกรณีนี้โดยเฉพาะ อ่านเข้าใจได้"),
        L("`instance`: the path of the request that failed. You can also add your own fields, such as `errors`.", "`instance`: path ของ request ที่ล้มเหลว และเพิ่ม field ของเราเองได้ เช่น `errors`"),
      ]},
      { h: L("Step 3: one advice class", "ขั้นที่ 3: class advice ตัวเดียว") },
      { p: L(
        "The class below extends `ResponseEntityExceptionHandler`, a Spring base class that already turns Spring's own request errors (unreadable JSON, a missing parameter, a wrong HTTP method, failed `@Valid`) into `ProblemDetail` responses with the right 4xx status. We add handlers for our exceptions, extend the validation response with the list of field errors, and add a safety net for everything else.",
        "class ข้างล่าง extend `ResponseEntityExceptionHandler` ซึ่งเป็น class ฐานของ Spring ที่แปลง error ของ request ที่ Spring เจอเอง (JSON อ่านไม่ได้, parameter หาย, HTTP method ผิด, `@Valid` ไม่ผ่าน) เป็น response แบบ `ProblemDetail` พร้อม status 4xx ที่ถูกต้องให้อยู่แล้ว เราเพิ่ม handler ของ exception ของเรา ขยาย response ของ validation ให้มีรายการ error ของแต่ละ field และเพิ่มตาข่ายรองรับสำหรับทุกอย่างที่เหลือ",
      )},
      { code: `@RestControllerAdvice                                  // applies to every controller
public class ApiExceptionHandler extends ResponseEntityExceptionHandler {
  private static final Logger log = LoggerFactory.getLogger(ApiExceptionHandler.class);

  @ExceptionHandler(NotFoundException.class)
  ProblemDetail notFound(NotFoundException e) {
    return ProblemDetail.forStatusAndDetail(HttpStatus.NOT_FOUND, e.getMessage());
  }

  @ExceptionHandler(ConflictException.class)
  ProblemDetail conflict(ConflictException e) {
    return ProblemDetail.forStatusAndDetail(HttpStatus.CONFLICT, e.getMessage());
  }

  // @Valid failed: the base class already builds a 400 ProblemDetail; we add the field errors
  @Override
  protected ResponseEntity<Object> handleMethodArgumentNotValid(
      MethodArgumentNotValidException e, HttpHeaders headers,
      HttpStatusCode status, WebRequest request) {
    Map<String, String> errors = new LinkedHashMap<>();
    e.getBindingResult().getFieldErrors()
        .forEach(f -> errors.put(f.getField(), f.getDefaultMessage()));
    ProblemDetail pd = e.getBody();                    // status 400, detail "Invalid request content."
    pd.setProperty("errors", errors);                  // extra field in the JSON
    return handleExceptionInternal(e, pd, headers, status, request);
  }

  @ExceptionHandler(Exception.class)                   // the safety net: anything else
  ProblemDetail unexpected(Exception e) {
    log.error("unexpected error", e);                  // full stack trace in the server log
    return ProblemDetail.forStatusAndDetail(HttpStatus.INTERNAL_SERVER_ERROR,
        "something went wrong");                       // no internals in the response
  }
}`, lang: "java" },
      { code: `POST /api/users
{"name": "", "email": "x"}

HTTP/1.1 400 Bad Request
Content-Type: application/problem+json
{
  "type": "about:blank",
  "title": "Bad Request",
  "status": 400,
  "detail": "Invalid request content.",
  "instance": "/api/users",
  "errors": { "name": "must not be blank", "email": "must be a well-formed email address" }
}`, lang: "text" },
      { p: L(
        "When a handler returns a `ProblemDetail`, Spring uses its `status` as the HTTP status and fills in `instance` with the request path, so you don't need `@ResponseStatus` on these methods. Now trace `GET /api/users/99` when user 99 does not exist:",
        "เมื่อ handler คืน `ProblemDetail` Spring ใช้ `status` ของมันเป็น HTTP status และใส่ `instance` เป็น path ของ request ให้ จึงไม่ต้องใส่ `@ResponseStatus` บน method พวกนี้ ทีนี้ลองตาม `GET /api/users/99` เมื่อไม่มีผู้ใช้ 99:",
      )},
      { list: [
        L("The controller calls `service.find(99L)`.", "controller เรียก `service.find(99L)`"),
        L("`findById` returns an empty Optional, so `orElseThrow` throws `NotFoundException(\"user 99 not found\")`.", "`findById` คืน Optional ว่าง `orElseThrow` จึง throw `NotFoundException(\"user 99 not found\")`"),
        L("The exception passes up through the controller, which has no `try`.", "exception ผ่านขึ้นมาทาง controller ซึ่งไม่มี `try`"),
        L("Spring finds `notFound(...)` in the advice: its type matches exactly, so it beats the `Exception` handler.", "Spring เจอ `notFound(...)` ใน advice ซึ่ง type ตรงเป๊ะ จึงชนะ handler ของ `Exception`"),
        L("The returned `ProblemDetail` is written as the 404 JSON shown above.", "`ProblemDetail` ที่คืนถูกเขียนเป็น JSON 404 แบบที่แสดงข้างบน"),
      ]},
      { warn: L(
        "Never send exception messages or stack traces from unexpected errors to the client. A message like `could not execute statement; SQL [insert into users ...]` tells an attacker your table names. Log the details on the server and return a generic message, as the `Exception` handler above does.",
        "ห้ามส่งข้อความของ exception หรือ stack trace จาก error ที่ไม่คาดคิดไปให้ client ข้อความอย่าง `could not execute statement; SQL [insert into users ...]` บอกชื่อตารางให้ผู้โจมตีรู้ ให้ log รายละเอียดไว้ที่ server แล้วคืนข้อความทั่วไป แบบที่ handler ของ `Exception` ข้างบนทำ",
      )},
      { h: L("Quick one-offs and Spring's own exceptions", "กรณีเฉพาะหน้า และ exception ของ Spring เอง") },
      { p: L(
        "For a one-off case you can throw `ResponseStatusException` directly: `throw new ResponseStatusException(HttpStatus.FORBIDDEN, \"not your order\");`. It is fine for small apps, but it puts HTTP knowledge in the service, so prefer your own exceptions as the app grows.",
        "สำหรับกรณีเดี่ยวๆ throw `ResponseStatusException` ได้เลย: `throw new ResponseStatusException(HttpStatus.FORBIDDEN, \"not your order\");` ใช้ได้กับแอปเล็ก แต่มันทำให้ service รู้เรื่อง HTTP เมื่อแอปโตขึ้นจึงควรใช้ exception ของเราเอง",
      )},
      { p: L(
        "If you don't write any advice at all, setting `spring.mvc.problemdetails.enabled=true` makes Spring answer its own request errors in the `ProblemDetail` format too. Once you have your own advice class, extending `ResponseEntityExceptionHandler` as above is the simplest way to keep everything in one format.",
        "ถ้าไม่ได้เขียน advice เลย การตั้ง `spring.mvc.problemdetails.enabled=true` ทำให้ Spring ตอบ error ของ request ที่มันเจอเองในรูปแบบ `ProblemDetail` เหมือนกัน แต่เมื่อมี class advice ของเราเองแล้ว การ extend `ResponseEntityExceptionHandler` แบบข้างบนเป็นวิธีที่ง่ายที่สุดที่จะทำให้ทุกอย่างอยู่ในรูปแบบเดียว",
      )},
      { warn: L(
        "Because the class extends `ResponseEntityExceptionHandler`, do not also declare `@ExceptionHandler(MethodArgumentNotValidException.class)`. The base class already handles it, and the app fails at startup with 'Ambiguous @ExceptionHandler method'. Override `handleMethodArgumentNotValid(...)` instead, as shown.",
        "เพราะ class นี้ extend `ResponseEntityExceptionHandler` ห้ามประกาศ `@ExceptionHandler(MethodArgumentNotValidException.class)` ซ้ำ class ฐานจัดการมันอยู่แล้ว และแอปจะ start ไม่ขึ้นด้วย 'Ambiguous @ExceptionHandler method' ให้ override `handleMethodArgumentNotValid(...)` แทน แบบที่แสดงไว้",
      )},
      { warn: L(
        "A catch-all `@ExceptionHandler(Exception.class)` in a class that does **not** extend `ResponseEntityExceptionHandler` also catches Spring's own 4xx exceptions, such as unreadable JSON, and turns them into 500. If you write a catch-all, extend the base class (or add specific handlers for those exceptions).",
        "`@ExceptionHandler(Exception.class)` ที่รับทุกอย่าง ใน class ที่ **ไม่ได้** extend `ResponseEntityExceptionHandler` จะจับ exception 4xx ของ Spring เองไปด้วย เช่น JSON อ่านไม่ได้ แล้วเปลี่ยนเป็น 500 ถ้าเขียน handler รับทุกอย่าง ให้ extend class ฐาน (หรือเพิ่ม handler เฉพาะของ exception เหล่านั้น)",
      )},
      { tip: L(
        "`@RestControllerAdvice` = `@ControllerAdvice` + `@ResponseBody`, the same relationship as `@RestController` and `@Controller`. For a JSON API you want the `Rest` version.",
        "`@RestControllerAdvice` = `@ControllerAdvice` + `@ResponseBody` เป็นความสัมพันธ์แบบเดียวกับ `@RestController` และ `@Controller` สำหรับ JSON API ให้ใช้แบบที่มี `Rest`",
      )},
      { summary: [
        L("Services throw business exceptions (`NotFoundException`); controllers don't catch them.", "service throw exception ทางธุรกิจ (`NotFoundException`) และ controller ไม่ต้องจับ"),
        L("One `@RestControllerAdvice` maps each exception to a status; the most specific handler wins.", "`@RestControllerAdvice` ตัวเดียวจับคู่ exception แต่ละตัวกับ status และ handler ที่เจาะจงที่สุดชนะ"),
        L("Return `ProblemDetail` (RFC 9457) for a standard error body; add fields with `setProperty`.", "คืน `ProblemDetail` (RFC 9457) เป็น body ของ error มาตรฐาน และเพิ่ม field ด้วย `setProperty`"),
        L("Add a catch-all `Exception` handler that logs and returns a generic 500.", "เพิ่ม handler ของ `Exception` ที่รับทุกอย่าง ซึ่ง log ไว้และคืน 500 แบบข้อความทั่วไป"),
      ]},
    ],
  },
  {
    title: L("Connecting to a database", "การเชื่อมต่อ database"),
    section: DATA,
    blocks: [
      { p: L(
        "Before JPA can do anything, the app needs a working connection: a driver, a URL, credentials, a connection pool and a schema. Spring Boot sets most of this up from a few properties. This lesson goes from an empty project to a running PostgreSQL connection with versioned migrations.",
        "ก่อนที่ JPA จะทำอะไรได้ แอปต้องมี connection ที่ใช้งานได้: driver, URL, credential, connection pool และ schema Spring Boot ตั้งค่าส่วนใหญ่ให้จาก property ไม่กี่ตัว บทนี้ไปจากโปรเจกต์ว่างเปล่าจนถึง connection ของ PostgreSQL ที่ทำงานได้ พร้อม migration ที่มี version",
      )},
      { h: L("The layers between your code and the database", "ชั้นต่างๆ ระหว่างโค้ดของเรากับ database") },
      { p: L(
        "It helps to know the stack of pieces, from bottom to top, because error messages mention all of them:",
        "ควรรู้ลำดับชั้นของชิ้นส่วนต่างๆ จากล่างขึ้นบน เพราะข้อความ error พูดถึงทุกชั้น:",
      )},
      { list: [
        L("**JDBC** (Java Database Connectivity): the standard Java API for sending SQL and reading rows. Every database ships a JDBC **driver** that implements it.", "**JDBC** (Java Database Connectivity): API มาตรฐานของ Java สำหรับส่ง SQL และอ่านแถว ทุก database มี JDBC **driver** ที่ implement มัน"),
        L("**DataSource** + **HikariCP**: a pool of open JDBC connections that the layers above borrow and return.", "**DataSource** + **HikariCP**: pool ของ connection JDBC ที่เปิดค้างไว้ ให้ชั้นบนยืมแล้วคืน"),
        L("**JPA / Hibernate**: maps Java objects to rows and writes the SQL for you (next lesson). `JdbcClient` is the alternative when you want to write SQL yourself.", "**JPA / Hibernate**: จับคู่ object ของ Java กับแถว และเขียน SQL ให้ (บทถัดไป) ส่วน `JdbcClient` เป็นทางเลือกเมื่ออยากเขียน SQL เอง"),
        L("**Spring Data JPA**: generates repository classes on top of JPA.", "**Spring Data JPA**: สร้าง class repository ให้บน JPA"),
      ]},
      { p: L(
        "In Node.js terms: the JDBC driver is like the `pg` package, HikariCP is like `new Pool()` from `pg`, and Hibernate plays the role of an ORM such as Prisma or TypeORM.",
        "ถ้าเทียบกับ Node.js: JDBC driver เหมือน package `pg`, HikariCP เหมือน `new Pool()` ของ `pg` และ Hibernate ทำหน้าที่เหมือน ORM อย่าง Prisma หรือ TypeORM",
      )},
      { h: L("1. Add the dependencies", "1. เพิ่ม dependency") },
      { p: L(
        "You need the JPA starter and the **JDBC driver** for your database. The driver is what actually speaks the database's network protocol.",
        "ต้องมี JPA starter และ **JDBC driver** ของ database ที่ใช้ driver คือตัวที่คุย protocol เครือข่ายของ database จริงๆ",
      )},
      { code: `<!-- pom.xml -->
<dependency>
  <groupId>org.springframework.boot</groupId>
  <artifactId>spring-boot-starter-data-jpa</artifactId>
</dependency>
<dependency>
  <groupId>org.postgresql</groupId>
  <artifactId>postgresql</artifactId>
  <scope>runtime</scope>
</dependency>
<dependency>
  <groupId>org.flywaydb</groupId>
  <artifactId>flyway-database-postgresql</artifactId>
</dependency>`, lang: "text" },
      { h: L("2. Run a database locally", "2. รัน database บนเครื่อง") },
      { p: L(
        "The easiest way is Docker. Spring Boot 3.1+ can even start it for you: add `spring-boot-docker-compose` and a `compose.yaml`, and Boot runs `docker compose up` and fills in the connection details automatically.",
        "วิธีที่ง่ายที่สุดคือ Docker และ Spring Boot 3.1+ เปิดให้เราได้ด้วย: เพิ่ม `spring-boot-docker-compose` และไฟล์ `compose.yaml` แล้ว Boot จะรัน `docker compose up` และกรอกข้อมูล connection ให้อัตโนมัติ",
      )},
      { code: `# compose.yaml
services:
  db:
    image: postgres:17
    environment:
      POSTGRES_DB: shop
      POSTGRES_USER: app
      POSTGRES_PASSWORD: secret
    ports:
      - "5432:5432"`, lang: "yaml" },
      { h: L("3. Configure the connection", "3. ตั้งค่า connection") },
      { p: L(
        "The JDBC URL has the shape `jdbc:<db>://<host>:<port>/<database>`. Never commit real passwords: read them from environment variables with `${DB_PASSWORD}`. Spring Boot uses **HikariCP** as the connection pool: it keeps a few connections open and lends them to requests, because opening a new connection for every query is slow.",
        "JDBC URL มีรูปแบบ `jdbc:<db>://<host>:<port>/<database>` ห้าม commit รหัสผ่านจริง ให้อ่านจาก environment variable ด้วย `${DB_PASSWORD}` Spring Boot ใช้ **HikariCP** เป็น connection pool: มันเปิด connection ค้างไว้จำนวนหนึ่งแล้วให้ request ยืมใช้ เพราะการเปิด connection ใหม่ทุก query นั้นช้า",
      )},
      { code: `spring:
  datasource:
    url: jdbc:postgresql://localhost:5432/shop
    username: \${DB_USER:app}
    password: \${DB_PASSWORD}
    hikari:
      maximum-pool-size: 10        # more is not faster; the DB has limits too
  jpa:
    hibernate:
      ddl-auto: validate           # check entities match tables; never 'update' in prod
    open-in-view: false            # don't keep the DB session open during JSON rendering
    show-sql: true                 # handy in dev only`, lang: "yaml" },
      { p: L(
        "Why a pool? Opening a PostgreSQL connection means a TCP handshake, authentication and creating a server process: often several milliseconds or more. A simple query can take under a millisecond. Without a pool, most of every request would be spent connecting. With a pool of 10, the app opens 10 connections at startup; a request borrows one, runs its SQL, and gives it back. If all 10 are busy, the next request waits (up to `connection-timeout`, 30 seconds by default) and then fails.",
        "ทำไมต้องมี pool? การเปิด connection ของ PostgreSQL ต้องทำ TCP handshake ยืนยันตัวตน และสร้าง process ฝั่ง server มักใช้หลาย millisecond หรือมากกว่า ส่วน query ง่ายๆ อาจใช้ไม่ถึง millisecond ถ้าไม่มี pool เวลาส่วนใหญ่ของทุก request จะหมดไปกับการเชื่อมต่อ ถ้ามี pool ขนาด 10 แอปจะเปิด 10 connection ตอน startup request หนึ่งยืมไปหนึ่งตัว รัน SQL แล้วคืน ถ้าทั้ง 10 ตัวไม่ว่าง request ถัดไปจะรอ (นานสุด `connection-timeout` ค่าเริ่มต้น 30 วินาที) แล้วจึงล้มเหลว",
      )},
      { tip: L(
        "The `ddl-auto` values: `none` (do nothing), `validate` (check entities against tables, fail on mismatch), `update` (add missing tables and columns), `create` (drop and recreate at startup), `create-drop` (also drop at shutdown, the default for embedded test databases). With Flyway, use `validate` or `none`.",
        "ค่าของ `ddl-auto`: `none` (ไม่ทำอะไร), `validate` (ตรวจ entity กับตาราง ไม่ตรงก็ fail), `update` (เพิ่มตารางและคอลัมน์ที่ขาด), `create` (ลบแล้วสร้างใหม่ตอน startup), `create-drop` (ลบตอนปิดด้วย เป็นค่าเริ่มต้นของ database ฝังตัวสำหรับเทสต์) ถ้าใช้ Flyway ให้ใช้ `validate` หรือ `none`",
      )},
      { h: L("4. Manage the schema with migrations", "4. จัดการ schema ด้วย migration") },
      { p: L(
        "`ddl-auto: create` or `update` lets Hibernate change tables for you. It's fine for a toy project but dangerous in production: it can't rename columns, and it never deletes them. Instead, use **Flyway**: write numbered SQL files, and Flyway runs each new one exactly once at startup, recording what it ran in a `flyway_schema_history` table. Every environment ends up with the same schema.",
        "`ddl-auto: create` หรือ `update` ให้ Hibernate แก้ตารางให้เรา ใช้ได้กับโปรเจกต์เล่นๆ แต่อันตรายใน production: มันเปลี่ยนชื่อคอลัมน์ไม่ได้ และไม่เคยลบคอลัมน์ ให้ใช้ **Flyway** แทน: เขียนไฟล์ SQL ที่มีเลขลำดับ แล้ว Flyway รันไฟล์ใหม่แต่ละไฟล์ครั้งเดียวตอน startup และบันทึกว่ารันอะไรไปแล้วในตาราง `flyway_schema_history` ทุก environment จึงได้ schema เดียวกัน",
      )},
      { code: `-- src/main/resources/db/migration/V1__create_users.sql
CREATE TABLE users (
  id         BIGSERIAL PRIMARY KEY,
  email      TEXT NOT NULL UNIQUE,
  password   TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- V2__add_user_role.sql
ALTER TABLE users ADD COLUMN role TEXT NOT NULL DEFAULT 'USER';`, lang: "sql" },
      { p: L(
        "What happens at startup, step by step. The first time the app starts on an empty database, Flyway creates its history table, sees V1 and V2 are new, runs them in version order, and records each one. The next time, it compares the files with the history, finds nothing new, and does nothing. When a teammate adds `V3__...sql`, only V3 runs everywhere.",
        "สิ่งที่เกิดตอน startup ทีละขั้น ครั้งแรกที่แอป start บน database ว่าง Flyway สร้างตารางประวัติของมัน เห็นว่า V1 และ V2 ยังไม่เคยรัน จึงรันตามลำดับ version และบันทึกทีละตัว ครั้งต่อไปมันเทียบไฟล์กับประวัติ ไม่เจออะไรใหม่ จึงไม่ทำอะไร เมื่อเพื่อนในทีมเพิ่ม `V3__...sql` จะมีแค่ V3 ที่ถูกรันในทุกที่",
      )},
      { code: `-- log on first start
Migrating schema "public" to version "1 - create users"
Migrating schema "public" to version "2 - add user role"
Successfully applied 2 migrations to schema "public", now at version v2

-- SELECT version, description, success FROM flyway_schema_history;
 version | description      | success
---------+------------------+---------
 1       | create users     | t
 2       | add user role    | t`, lang: "text" },
      { warn: L(
        "The file name format is strict: capital `V`, a version number, **two** underscores, a description, `.sql`. `V1_create_users.sql` (one underscore) is silently ignored, and then `ddl-auto: validate` fails with 'missing table'.",
        "รูปแบบชื่อไฟล์เข้มงวด: `V` ตัวใหญ่ เลข version ขีดล่าง **สองตัว** คำอธิบาย และ `.sql` ไฟล์ `V1_create_users.sql` (ขีดล่างตัวเดียว) จะถูกเมินเงียบๆ แล้ว `ddl-auto: validate` จะล้มเหลวด้วย 'missing table'",
      )},
      { warn: L(
        "Never edit a migration that has already run anywhere. Flyway stores a checksum and refuses to start if an old file changed. Fix mistakes with a new `V3__...` file.",
        "ห้ามแก้ migration ที่เคยรันไปแล้วที่ไหนก็ตาม Flyway เก็บ checksum ไว้และจะไม่ยอม start ถ้าไฟล์เก่าเปลี่ยน ให้แก้ด้วยไฟล์ใหม่ `V3__...`",
      )},
      { h: L("5. Talk to it: JPA or plain SQL", "5. คุยกับมัน: JPA หรือ SQL ตรงๆ") },
      { p: L(
        "With the connection in place you can use Spring Data JPA (next lesson). For simple or performance-critical queries, **JdbcClient** (Spring 6.1+) runs plain SQL with named parameters and maps rows to records. It uses the same DataSource and the same `@Transactional`.",
        "เมื่อมี connection แล้วก็ใช้ Spring Data JPA ได้ (บทถัดไป) ส่วน query ง่ายๆ หรือที่ต้องการ performance **JdbcClient** (Spring 6.1+) รัน SQL ธรรมดาพร้อม named parameter และแปลงแถวเป็น record ให้ ใช้ DataSource เดียวกันและ `@Transactional` เดียวกัน",
      )},
      { code: `@Repository
public class UserQueries {
  private final JdbcClient jdbc;
  public UserQueries(JdbcClient jdbc) { this.jdbc = jdbc; }

  public Optional<UserRow> byEmail(String email) {
    return jdbc.sql("SELECT id, email, role FROM users WHERE email = :email")
               .param("email", email)          // bound safely: no SQL injection
               .query(UserRow.class)
               .optional();
  }
}

record UserRow(Long id, String email, String role) {}` },
      { p: L(
        "Calling `byEmail(\"ada@example.com\")` sends the SQL with a placeholder and the value separately, so the database never mixes your data into the SQL text. JdbcClient then maps each column to the record component with the same name (`id` → `id`, `role` → `role`) and `.optional()` wraps the single row, or returns `Optional.empty()` if there is none.",
        "การเรียก `byEmail(\"ada@example.com\")` ส่ง SQL ที่มี placeholder และส่งค่าแยกกัน database จึงไม่มีวันเอาข้อมูลของเราไปปนกับข้อความ SQL จากนั้น JdbcClient จับคู่แต่ละคอลัมน์กับ component ของ record ที่ชื่อเดียวกัน (`id` → `id`, `role` → `role`) และ `.optional()` ห่อแถวเดียวที่ได้ หรือคืน `Optional.empty()` ถ้าไม่มี",
      )},
      { warn: L(
        "Never build SQL by joining strings: `\"... WHERE email = '\" + email + \"'\"`. An email like `x' OR '1'='1` changes the meaning of the query and returns every user. This is **SQL injection**. Always use parameters (`:email`, `?`), which JdbcClient, JdbcTemplate and JPA all support.",
        "ห้ามสร้าง SQL ด้วยการต่อ string: `\"... WHERE email = '\" + email + \"'\"` อีเมลอย่าง `x' OR '1'='1` จะเปลี่ยนความหมายของ query และคืนผู้ใช้ทุกคน นี่คือ **SQL injection** ให้ใช้ parameter (`:email`, `?`) เสมอ ซึ่ง JdbcClient, JdbcTemplate และ JPA รองรับทั้งหมด",
      )},
      { h: L("When it doesn't connect", "เมื่อเชื่อมต่อไม่ได้") },
      { list: [
        L("**Connection refused:** the database isn't running, or the host/port is wrong (inside Docker, `localhost` means the container itself; use the service name).", "**Connection refused:** database ไม่ได้รัน หรือ host/port ผิด (ใน Docker `localhost` หมายถึง container ตัวเอง ให้ใช้ชื่อ service)"),
        L("**Password authentication failed:** wrong credentials, or the env variable wasn't set.", "**Password authentication failed:** credential ผิด หรือไม่ได้ตั้ง env variable"),
        L("**Failed to determine a suitable driver class:** the driver dependency is missing or the URL is empty.", "**Failed to determine a suitable driver class:** ไม่มี dependency ของ driver หรือ URL ว่าง"),
        L("**Schema validation: missing table:** a migration didn't run, or the entity's `@Table` name doesn't match.", "**Schema validation: missing table:** migration ไม่ได้รัน หรือชื่อ `@Table` ของ entity ไม่ตรง"),
      ]},
      { summary: [
        L("Starter + JDBC driver + `spring.datasource.*` = a pooled connection (HikariCP).", "starter + JDBC driver + `spring.datasource.*` = connection ที่มี pool (HikariCP)"),
        L("Secrets come from env variables: `${DB_PASSWORD}`.", "ข้อมูลลับมาจาก env variable: `${DB_PASSWORD}`"),
        L("Flyway migrations own the schema; `ddl-auto: validate` just checks it.", "migration ของ Flyway เป็นเจ้าของ schema ส่วน `ddl-auto: validate` แค่ตรวจ"),
        L("`JdbcClient` for plain SQL with bound parameters, JPA for entity work.", "ใช้ `JdbcClient` กับ SQL ธรรมดาที่ bind parameter และใช้ JPA กับงานที่เป็น entity"),
      ]},
    ],
  },
  {
    title: L("Spring Data JPA", "Spring Data JPA"),
    section: DATA,
    blocks: [
      { p: L(
        "Spring Data JPA lets you work with database rows as Java objects. You describe tables as **entities**, declare a **repository interface**, and Spring writes the implementation, including queries generated from method names. It saves a lot of code, but it also hides SQL, so you need to know where performance traps like **N+1** come from. This lesson covers entities, repositories, transactions and testing.",
        "Spring Data JPA ให้เราทำงานกับแถวใน database ในรูปของ object Java เราอธิบายตารางเป็น **entity** ประกาศ **repository interface** แล้ว Spring เขียน implementation ให้ รวมถึง query ที่สร้างจากชื่อ method ช่วยลดโค้ดได้มาก แต่ก็ซ่อน SQL ไว้ด้วย จึงต้องรู้ว่ากับดักด้าน performance อย่าง **N+1** มาจากไหน บทนี้สอน entity, repository, transaction และการทดสอบ",
      )},
      { h: L("Three names: JPA, Hibernate, Spring Data", "สามชื่อ: JPA, Hibernate, Spring Data") },
      { list: [
        L("**ORM** (Object-Relational Mapping): the general idea of mapping classes to tables, objects to rows and fields to columns.", "**ORM** (Object-Relational Mapping): แนวคิดทั่วไปของการจับคู่ class กับตาราง object กับแถว และ field กับคอลัมน์"),
        L("**JPA** (Jakarta Persistence API): the **standard** set of annotations and interfaces for ORM in Java (`@Entity`, `@Id`, `EntityManager`). It is only a specification.", "**JPA** (Jakarta Persistence API): ชุด annotation และ interface **มาตรฐาน** สำหรับ ORM ใน Java (`@Entity`, `@Id`, `EntityManager`) เป็นแค่ข้อกำหนด"),
        L("**Hibernate**: the library that actually implements JPA and generates the SQL. Spring Boot uses it by default.", "**Hibernate**: library ที่ implement JPA จริงและสร้าง SQL Spring Boot ใช้มันเป็นค่าเริ่มต้น"),
        L("**Spring Data JPA**: a layer on top that writes repository classes for you from interfaces.", "**Spring Data JPA**: ชั้นด้านบนที่เขียน class repository ให้จาก interface"),
      ]},
      { h: L("Entities", "Entity") },
      { p: L(
        "An `@Entity` class maps to a table and each field to a column. `@Id` marks the primary key; `IDENTITY` lets the database generate it. Relationships are annotations: `@ManyToOne` for 'many orders belong to one customer', `@OneToMany` for the reverse. JPA needs a no-argument constructor, which can be `protected`.",
        "class ที่มี `@Entity` จับคู่กับตาราง และแต่ละ field จับคู่กับคอลัมน์ `@Id` ระบุ primary key และ `IDENTITY` ให้ database สร้างค่าให้ ความสัมพันธ์เขียนเป็น annotation: `@ManyToOne` สำหรับ 'order หลายตัวเป็นของ customer คนเดียว' และ `@OneToMany` สำหรับทิศกลับ JPA ต้องการ constructor ที่ไม่มี argument ซึ่งเป็น `protected` ได้",
      )},
      { code: `@Entity
@Table(name = "orders")
public class Order {
  @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;

  @Column(nullable = false)
  private BigDecimal total;              // BigDecimal for money, never double

  @ManyToOne(fetch = FetchType.LAZY)
  @JoinColumn(name = "customer_id")
  private Customer customer;

  @OneToMany(mappedBy = "order", cascade = CascadeType.ALL, orphanRemoval = true)
  private List<OrderLine> lines = new ArrayList<>();

  protected Order() {}
}` },
      { p: L(
        "This entity matches the table below. Hibernate turns field names into column names (`customer` with `@JoinColumn(name = \"customer_id\")` becomes the `customer_id` column). Notice that `lines` has **no column** in `orders`: a one-to-many list is stored as a foreign key in the **other** table (`order_lines.order_id`). That is why `mappedBy = \"order\"` points at the `order` field in `OrderLine`, which owns that column.",
        "entity นี้ตรงกับตารางข้างล่าง Hibernate แปลงชื่อ field เป็นชื่อคอลัมน์ (`customer` ที่มี `@JoinColumn(name = \"customer_id\")` กลายเป็นคอลัมน์ `customer_id`) สังเกตว่า `lines` **ไม่มีคอลัมน์** ใน `orders` list แบบ one-to-many ถูกเก็บเป็น foreign key ในตาราง **อีกฝั่ง** (`order_lines.order_id`) นี่คือเหตุผลที่ `mappedBy = \"order\"` ชี้ไปที่ field `order` ใน `OrderLine` ซึ่งเป็นเจ้าของคอลัมน์นั้น",
      )},
      { code: `CREATE TABLE orders (
  id          BIGSERIAL PRIMARY KEY,
  total       NUMERIC(12, 2) NOT NULL,
  customer_id BIGINT REFERENCES customers(id)
);

CREATE TABLE order_lines (
  id       BIGSERIAL PRIMARY KEY,
  order_id BIGINT NOT NULL REFERENCES orders(id),   -- owned by OrderLine.order (@ManyToOne)
  sku      TEXT NOT NULL,
  qty      INT NOT NULL
);`, lang: "sql" },
      { tip: L(
        "Make `@ManyToOne` relations `LAZY` (the default is EAGER). Eager loading fetches related rows even when you don't need them.",
        "ตั้ง relation `@ManyToOne` เป็น `LAZY` (ค่าเริ่มต้นเป็น EAGER) เพราะการโหลดแบบ eager จะดึงแถวที่เกี่ยวข้องมาแม้ไม่ได้ใช้",
      )},
      { warn: L(
        "For a two-way relation, set **both** sides in Java. Only the owning side (`line.setOrder(order)`) is saved to the database; adding to `order.getLines()` alone writes nothing to `order_id`. Add a helper such as `void addLine(OrderLine l) { lines.add(l); l.setOrder(this); }` and always use it.",
        "สำหรับ relation สองทาง ให้ตั้งค่า **ทั้งสองฝั่ง** ใน Java เฉพาะฝั่งที่เป็นเจ้าของ (`line.setOrder(order)`) ที่ถูกบันทึกลง database การเพิ่มเข้า `order.getLines()` อย่างเดียวจะไม่เขียนอะไรลง `order_id` เลย ให้เขียน method ช่วยอย่าง `void addLine(OrderLine l) { lines.add(l); l.setOrder(this); }` และใช้มันเสมอ",
      )},
      { h: L("Repositories", "Repository") },
      { p: L(
        "Extend `JpaRepository<Entity, IdType>` and you get `save`, `findById`, `findAll`, `delete` and paging for free. Add methods whose **names describe the query**, and Spring parses the name into SQL: `findByCustomerEmailOrderByIdDesc` becomes a join on customer, a `WHERE email = ?` and an `ORDER BY id DESC`. For anything more complex, write JPQL in `@Query`.",
        "extend `JpaRepository<Entity, IdType>` แล้วจะได้ `save`, `findById`, `findAll`, `delete` และการแบ่งหน้ามาฟรี เพิ่ม method ที่ **ชื่ออธิบาย query** แล้ว Spring จะแปลงชื่อเป็น SQL ให้ เช่น `findByCustomerEmailOrderByIdDesc` กลายเป็นการ join กับ customer, `WHERE email = ?` และ `ORDER BY id DESC` ถ้าซับซ้อนกว่านั้นให้เขียน JPQL ใน `@Query`",
      )},
      { code: `public interface OrderRepository extends JpaRepository<Order, Long> {
  List<Order> findByCustomerEmailOrderByIdDesc(String email);
  Optional<Order> findFirstByStatus(Status status);

  @Query("select o from Order o join fetch o.lines where o.id = :id")
  Optional<Order> findWithLines(@Param("id") Long id);
}` },
      { p: L(
        "How does Spring read a method name? It cuts it into parts: a **subject** (`find...By`), then **property expressions** joined by `And`/`Or`, then optional `OrderBy`. Each property must be a real field path, and the parameters are used in order. Below are names and roughly the SQL that Hibernate runs (simplified):",
        "Spring อ่านชื่อ method อย่างไร? มันตัดชื่อเป็นส่วนๆ: **subject** (`find...By`) ตามด้วย **property expression** ที่เชื่อมด้วย `And`/`Or` แล้วอาจมี `OrderBy` แต่ละ property ต้องเป็น path ของ field จริง และ parameter ถูกใช้ตามลำดับ ข้างล่างคือชื่อ method และ SQL ที่ Hibernate รันโดยประมาณ (แบบย่อ):",
      )},
      { code: `findByCustomerEmailOrderByIdDesc(String email)
  select o.* from orders o join customers c on c.id = o.customer_id
  where c.email = ? order by o.id desc

findFirstByStatus(Status s)
  select * from orders where status = ? limit 1

countByStatus(Status s)                 -> long
  select count(*) from orders where status = ?

existsByCustomerEmail(String email)     -> boolean
  select ... where c.email = ? limit 1

findByTotalBetween(BigDecimal lo, BigDecimal hi)
  select * from orders where total between ? and ?

findByCustomerNameContainingIgnoreCase(String part)
  select ... where upper(c.name) like upper('%' || ? || '%')`, lang: "text" },
      { warn: L(
        "A typo in a derived method name is caught at **startup**, not at compile time: `findByEmial` fails with 'No property 'emial' found for type 'User''. That is good: read the message, fix the name. If a name gets longer than about three conditions, switch to `@Query`; long names are hard to read.",
        "ชื่อ derived method ที่พิมพ์ผิดจะถูกจับได้ตอน **startup** ไม่ใช่ตอน compile เช่น `findByEmial` จะล้มเหลวด้วย 'No property 'emial' found for type 'User'' ซึ่งดี ให้อ่านข้อความแล้วแก้ชื่อ ถ้าชื่อยาวเกินประมาณสามเงื่อนไข ให้เปลี่ยนไปใช้ `@Query` เพราะชื่อยาวๆ อ่านยาก",
      )},
      { tip: L(
        "`save` works for both insert and update: if the entity's `@Id` is `null`, Hibernate runs `INSERT`; otherwise it treats it as an existing row and runs `UPDATE` (after loading it if needed). `findById` returns `Optional<T>`; `getReferenceById` returns a lazy placeholder without a query, useful when you only need to set a foreign key.",
        "`save` ใช้ได้ทั้ง insert และ update: ถ้า `@Id` ของ entity เป็น `null` Hibernate จะรัน `INSERT` ถ้าไม่ใช่จะถือว่าเป็นแถวที่มีอยู่แล้วและรัน `UPDATE` (โหลดมาก่อนถ้าจำเป็น) `findById` คืน `Optional<T>` ส่วน `getReferenceById` คืนตัวแทนแบบ lazy โดยไม่ query เหมาะเมื่อแค่ต้องการตั้ง foreign key",
      )},
      { h: L("The N+1 problem", "ปัญหา N+1") },
      { p: L(
        "Load 50 orders, then loop and read `order.getLines()` on each one. With lazy loading, JPA runs **1** query for the orders plus **50** more, one per order, for the lines. That's N+1 queries. The fix is to load what you need in one query, using `join fetch` (as in `findWithLines` above) or `@EntityGraph`.",
        "โหลด order มา 50 ตัวแล้ววนอ่าน `order.getLines()` ทีละตัว เมื่อใช้ lazy loading, JPA จะรัน query **1** ครั้งสำหรับ order และอีก **50** ครั้ง ครั้งละ order สำหรับ lines รวมเป็น N+1 query วิธีแก้คือโหลดสิ่งที่ต้องการใน query เดียว ด้วย `join fetch` (แบบ `findWithLines` ข้างบน) หรือ `@EntityGraph`",
      )},
      { p: L(
        "The code looks innocent, which is why this bug is so common. Turn on `show-sql` and you see it immediately in the log:",
        "โค้ดดูไม่มีพิษภัย นี่คือเหตุผลที่บั๊กนี้พบบ่อย ลองเปิด `show-sql` แล้วจะเห็นมันใน log ทันที:",
      )},
      { code: `List<Order> orders = repo.findByStatus(Status.PAID);       // 1 query
for (Order o : orders) {
  int count = o.getLines().size();                          // 1 query PER order
}

// log:
// select ... from orders where status=?
// select ... from order_lines where order_id=?     (order 1)
// select ... from order_lines where order_id=?     (order 2)
// ... 48 more ...

// Fix A: JPQL join fetch
@Query("select distinct o from Order o join fetch o.lines where o.status = :status")
List<Order> findPaidWithLines(Status status);

// Fix B: @EntityGraph on a derived query (same idea, no JPQL)
@EntityGraph(attributePaths = "lines")
List<Order> findByStatus(Status status);

// log after the fix: one query
// select ... from orders o join order_lines l on l.order_id=o.id where o.status=?`, lang: "java" },
      { warn: L(
        "`LazyInitializationException: could not initialize proxy - no Session` means you touched a lazy relation **after** the transaction ended, for example while Jackson was writing an entity to JSON. Don't fix it by making everything EAGER. Load what you need inside a `@Transactional` service method (with `join fetch` or `@EntityGraph`) and return a DTO.",
        "`LazyInitializationException: could not initialize proxy - no Session` แปลว่าเราแตะ relation แบบ lazy **หลัง** transaction จบไปแล้ว เช่นตอน Jackson เขียน entity เป็น JSON อย่าแก้ด้วยการเปลี่ยนทุกอย่างเป็น EAGER ให้โหลดสิ่งที่ต้องใช้ภายใน method ของ service ที่มี `@Transactional` (ด้วย `join fetch` หรือ `@EntityGraph`) แล้วคืน DTO",
      )},
      { h: L("Transactions", "Transaction") },
      { p: L(
        "`@Transactional` on a service method wraps it in a database transaction: everything commits together if the method returns normally, and everything rolls back if it throws a `RuntimeException`. Inside a transaction, changes to loaded entities are saved automatically when it commits, so you often don't call `save` at all. `readOnly = true` lets the database and Hibernate skip some work for queries.",
        "`@Transactional` บน method ของ service ครอบมันด้วย transaction ของ database ถ้า method จบปกติทุกอย่าง commit พร้อมกัน ถ้า throw `RuntimeException` ทุกอย่าง rollback ภายใน transaction การแก้ entity ที่โหลดมาจะถูกบันทึกอัตโนมัติตอน commit จึงมักไม่ต้องเรียก `save` เลย ส่วน `readOnly = true` ให้ database และ Hibernate ข้ามงานบางอย่างได้สำหรับ query",
      )},
      { code: `@Service
public class CheckoutService {
  @Transactional
  public Order checkout(Long cartId) {
    // load, change entities, call other repositories...
    // all of it commits together, or none of it does
  }

  @Transactional(readOnly = true)
  public Page<Order> list(Pageable pageable) {
    return repo.findAll(pageable);
  }
}` },
      { warn: L(
        "`@Transactional` works through a **proxy** that Spring wraps around your bean. If one method in a class calls another `@Transactional` method in the **same class**, the call doesn't go through the proxy, so no transaction starts. Also, by default checked exceptions do **not** trigger a rollback.",
        "`@Transactional` ทำงานผ่าน **proxy** ที่ Spring ครอบ bean ของเราไว้ ถ้า method หนึ่งเรียก method `@Transactional` อีกตัวใน **class เดียวกัน** การเรียกนั้นไม่ผ่าน proxy จึงไม่มี transaction และโดยค่าเริ่มต้น checked exception **ไม่** ทำให้ rollback",
      )},
      { p: L(
        "Transactions get a full lesson of their own after pagination, and testing gets its own lesson after security. The short sections here are enough to read the code in this lesson.",
        "transaction มีบทของตัวเองแบบเต็มหลังบทการแบ่งหน้า และการทดสอบมีบทของตัวเองหลังบท security ส่วนย่อในบทนี้พอสำหรับอ่านโค้ดในบทนี้",
      )},
      { h: L("Testing slices", "การทดสอบแบบแยกชั้น") },
      { p: L(
        "Starting the whole application for every test is slow. Spring Boot offers **test slices** that load only one layer. `@WebMvcTest` loads only controllers and lets you send fake HTTP requests with `MockMvc`. `@DataJpaTest` loads only repositories against a test database. `@SpringBootTest` loads everything, for a few end-to-end tests.",
        "การเปิดทั้ง application ทุกครั้งที่เทสต์นั้นช้า Spring Boot มี **test slice** ที่โหลดแค่ชั้นเดียว `@WebMvcTest` โหลดแค่ controller และส่ง HTTP request จำลองด้วย `MockMvc` ได้ `@DataJpaTest` โหลดแค่ repository กับ database สำหรับเทสต์ ส่วน `@SpringBootTest` โหลดทุกอย่าง ใช้กับเทสต์ end-to-end ไม่กี่ตัว",
      )},
      { code: `@WebMvcTest(UserController.class)
class UserControllerTest {
  @Autowired MockMvc mvc;
  @MockitoBean UserService service;    // Spring Boot 3.4+ (formerly @MockBean)

  @Test
  void returns404() throws Exception {
    when(service.find(9L)).thenThrow(new NotFoundException(9L));
    mvc.perform(get("/api/users/9"))
       .andExpect(status().isNotFound());
  }
}` },
      { summary: [
        L("Entities map classes to tables; use `LAZY` relations and `BigDecimal` for money.", "entity จับคู่ class กับตาราง ใช้ relation แบบ `LAZY` และใช้ `BigDecimal` กับเงิน"),
        L("Repository method names become queries; use `@Query` for complex ones.", "ชื่อ method ของ repository กลายเป็น query ถ้าซับซ้อนให้ใช้ `@Query`"),
        L("Fix N+1 with `join fetch` or `@EntityGraph`.", "แก้ N+1 ด้วย `join fetch` หรือ `@EntityGraph`"),
        L("`@Transactional` rolls back on runtime exceptions and doesn't apply to calls within the same class.", "`@Transactional` rollback เมื่อเกิด runtime exception และไม่มีผลกับการเรียกภายใน class เดียวกัน"),
      ]},
    ],
  },
  {
    title: L("Pagination & sorting", "การแบ่งหน้าและการเรียงลำดับ"),
    section: DATA,
    blocks: [
      { p: L(
        "`findAll()` is fine with 50 rows. With 500,000 rows it loads them all into memory, converts them all to JSON, and sends megabytes to a phone that shows 20 at a time. **Pagination** means returning one page of results at a time, plus enough information for the client to ask for the next page. Spring Data makes this almost free. This lesson shows the request, the repository, the SQL, and the JSON you send back.",
        "`findAll()` ใช้ได้เมื่อมี 50 แถว แต่ถ้ามี 500,000 แถว มันจะโหลดทั้งหมดเข้า memory แปลงทั้งหมดเป็น JSON แล้วส่งหลาย megabyte ไปให้มือถือที่แสดงทีละ 20 รายการ **pagination** (การแบ่งหน้า) คือการคืนผลลัพธ์ทีละหน้า พร้อมข้อมูลพอที่ client จะขอหน้าถัดไปได้ Spring Data ทำให้แทบไม่ต้องเขียนอะไรเลย บทนี้แสดง request, repository, SQL และ JSON ที่ส่งกลับ",
      )},
      { h: L("The words", "คำศัพท์") },
      { list: [
        L("**page**: which page you want. In Spring Data it starts at **0**, not 1.", "**page**: หน้าที่ต้องการ ใน Spring Data เริ่มที่ **0** ไม่ใช่ 1"),
        L("**size**: how many items per page.", "**size**: จำนวนรายการต่อหน้า"),
        L("**sort**: which field(s) to order by, and the direction (`asc` or `desc`).", "**sort**: field ที่ใช้เรียง และทิศทาง (`asc` หรือ `desc`)"),
        L("**totalElements** / **totalPages**: how many items and pages exist in total. Spring Data computes them with an extra `count` query.", "**totalElements** / **totalPages**: จำนวนรายการและจำนวนหน้าทั้งหมด Spring Data คำนวณด้วย query `count` เพิ่มอีกหนึ่งครั้ง"),
      ]},
      { p: L(
        "A worked example: 45 products, size 20. Page 0 holds items 1–20, page 1 holds items 21–40, page 2 holds items 41–45 (only 5). `totalPages` is 3 (45 ÷ 20 rounded up). Asking for page 3 is not an error; you get an empty list.",
        "ตัวอย่าง: สินค้า 45 รายการ size 20 หน้า 0 มีรายการที่ 1–20 หน้า 1 มีรายการที่ 21–40 หน้า 2 มีรายการที่ 41–45 (แค่ 5 รายการ) `totalPages` เป็น 3 (45 ÷ 20 ปัดขึ้น) การขอหน้า 3 ไม่ใช่ error แต่จะได้ list ว่าง",
      )},
      { h: L("Repository: add a Pageable parameter", "Repository: เพิ่ม parameter Pageable") },
      { p: L(
        "`Pageable` is an object holding page, size and sort. Add it as the **last** parameter of any repository method, and return `Page<T>`. `JpaRepository` already has `findAll(Pageable)`. You create one yourself with `PageRequest.of(...)`.",
        "`Pageable` คือ object ที่เก็บ page, size และ sort ใส่มันเป็น parameter **ตัวสุดท้าย** ของ method ใน repository ใดก็ได้ แล้วคืน `Page<T>` ซึ่ง `JpaRepository` มี `findAll(Pageable)` อยู่แล้ว ถ้าจะสร้างเองให้ใช้ `PageRequest.of(...)`",
      )},
      { code: `public interface ProductRepository extends JpaRepository<Product, Long> {
  Page<Product> findByCategory(String category, Pageable pageable);
}

Pageable p = PageRequest.of(1, 20, Sort.by("price").descending());   // page 1 = items 21-40
Page<Product> result = repo.findByCategory("mugs", p);

result.getContent();        // List<Product> with up to 20 items
result.getNumber();         // 1
result.getTotalElements();  // 45
result.getTotalPages();     // 3
result.hasNext();           // true`, lang: "java" },
      { p: L(
        "Hibernate runs **two** queries for this: one for the page itself, and one `count` for the totals. The page query uses `LIMIT` and `OFFSET`, where offset = page × size = 1 × 20 = 20 (skip the first 20 rows):",
        "Hibernate รัน query **สองครั้ง** สำหรับเรื่องนี้: หนึ่งครั้งสำหรับตัวหน้า และอีกหนึ่ง `count` สำหรับยอดรวม query ของหน้าใช้ `LIMIT` และ `OFFSET` โดย offset = page × size = 1 × 20 = 20 (ข้าม 20 แถวแรก):",
      )},
      { code: `select * from product where category = 'mugs'
order by price desc
limit 20 offset 20;

select count(*) from product where category = 'mugs';`, lang: "sql" },
      { h: L("Controller: let Spring build the Pageable", "Controller: ให้ Spring สร้าง Pageable") },
      { p: L(
        "If a controller method has a `Pageable` parameter, Spring builds it from the query string for you: `?page=1&size=20&sort=price,desc`. You can repeat `sort` for several fields. `@PageableDefault` sets the values used when the client sends nothing.",
        "ถ้า method ของ controller มี parameter `Pageable` Spring จะสร้างมันจาก query string ให้: `?page=1&size=20&sort=price,desc` และใส่ `sort` ซ้ำได้หลาย field `@PageableDefault` กำหนดค่าที่ใช้เมื่อ client ไม่ส่งอะไรมา",
      )},
      { code: `// The JSON shape we control (don't serialize Page directly; see the warning below)
public record PageResponse<T>(List<T> items, int page, int size, long totalElements, int totalPages) {
  public static <T> PageResponse<T> from(Page<T> p) {
    return new PageResponse<>(p.getContent(), p.getNumber(), p.getSize(),
                              p.getTotalElements(), p.getTotalPages());
  }
}

@RestController
@RequestMapping("/api/products")
class ProductController {
  private final ProductRepository repo;
  ProductController(ProductRepository repo) { this.repo = repo; }

  // GET /api/products?category=mugs&page=1&size=20&sort=price,desc
  @GetMapping
  PageResponse<ProductDto> list(@RequestParam String category,
                                @PageableDefault(size = 20, sort = "id") Pageable pageable) {
    return PageResponse.from(repo.findByCategory(category, pageable).map(ProductDto::from));
  }
}`, lang: "java" },
      { code: `GET /api/products?category=mugs&page=2&size=20

{
  "items": [ {"id": 41, "name": "Blue mug", "price": 129.00}, ... 4 more ... ],
  "page": 2,
  "size": 20,
  "totalElements": 45,
  "totalPages": 3
}`, lang: "text" },
      { p: L(
        "`Page.map(ProductDto::from)` converts each entity on the page into a DTO and keeps the page information. The frontend shows 'Page 3 of 3' and disables the Next button because `page + 1 == totalPages`.",
        "`Page.map(ProductDto::from)` แปลงแต่ละ entity ในหน้าเป็น DTO และเก็บข้อมูลของหน้าไว้ frontend แสดง 'หน้า 3 จาก 3' และปิดปุ่ม Next เพราะ `page + 1 == totalPages`",
      )},
      { warn: L(
        "Returning `Page<T>` directly from a controller works, but recent Spring Data versions log a warning, because the JSON shape of the internal `PageImpl` class is not guaranteed to stay the same. Return your own record as above, or enable `@EnableSpringDataWebSupport(pageSerializationMode = VIA_DTO)` for a stable built-in shape.",
        "การคืน `Page<T>` ตรงๆ จาก controller ใช้ได้ แต่ Spring Data รุ่นใหม่ๆ จะ log คำเตือน เพราะรูปร่าง JSON ของ class ภายใน `PageImpl` ไม่รับประกันว่าจะคงเดิม ให้คืน record ของเราเองแบบข้างบน หรือเปิด `@EnableSpringDataWebSupport(pageSerializationMode = VIA_DTO)` เพื่อได้รูปร่างมาตรฐานที่คงที่",
      )},
      { warn: L(
        "Always sort by something unique (add `id` as the last sort key). If 30 products have the same price and you sort only by price, the database may return them in a different order on each query, so an item can appear on page 1 **and** page 2, while another never appears.",
        "ให้เรียงด้วยอะไรที่ไม่ซ้ำเสมอ (เพิ่ม `id` เป็น key สุดท้ายในการเรียง) ถ้ามีสินค้า 30 ชิ้นราคาเท่ากันและเรียงด้วยราคาอย่างเดียว database อาจคืนลำดับต่างกันในแต่ละ query สินค้าชิ้นหนึ่งจึงอาจโผล่ทั้งหน้า 1 **และ** หน้า 2 ขณะที่อีกชิ้นไม่โผล่เลย",
      )},
      { tip: L(
        "Limit how big a page can be: `spring.data.web.pageable.max-page-size=100`. Otherwise a client can send `?size=1000000` and you are back to loading everything.",
        "จำกัดขนาดสูงสุดของหน้า: `spring.data.web.pageable.max-page-size=100` ไม่งั้น client ส่ง `?size=1000000` มาได้ แล้วเราก็กลับไปโหลดทุกอย่างอีก",
      )},
      { h: L("Slice, and very deep pages", "Slice และหน้าที่ลึกมาก") },
      { p: L(
        "Two refinements. First, if the UI only has 'Load more' and never shows 'Page 3 of 50', return `Slice<T>` instead of `Page<T>`. A Slice knows only whether a next page exists, so Spring skips the `count` query, which can be slow on big tables. Second, `OFFSET 100000` still makes the database walk past 100,000 rows. For infinite scroll on big tables, use **keyset** (cursor) pagination: remember the last id you sent and ask for rows after it.",
        "มีการปรับปรุงสองอย่าง อย่างแรก ถ้า UI มีแค่ปุ่ม 'โหลดเพิ่ม' และไม่เคยแสดง 'หน้า 3 จาก 50' ให้คืน `Slice<T>` แทน `Page<T>` Slice รู้แค่ว่ามีหน้าถัดไปไหม Spring จึงข้าม query `count` ซึ่งอาจช้าในตารางใหญ่ อย่างที่สอง `OFFSET 100000` ยังทำให้ database ต้องเดินผ่าน 100,000 แถว สำหรับ infinite scroll บนตารางใหญ่ให้ใช้ pagination แบบ **keyset** (cursor): จำ id ตัวสุดท้ายที่ส่งไป แล้วขอแถวที่อยู่ถัดจากมัน",
      )},
      { code: `Slice<Product> findByCategory(String category, Pageable pageable);   // no count query

// keyset: "the next 20 after id 4180" -> uses the primary-key index, fast at any depth
List<Product> findTop20ByIdGreaterThanOrderByIdAsc(Long afterId);
// select * from product where id > 4180 order by id asc limit 20`, lang: "java" },
      { summary: [
        L("Add `Pageable` as the last repository parameter; return `Page<T>` (or `Slice<T>`).", "ใส่ `Pageable` เป็น parameter ตัวสุดท้ายของ repository และคืน `Page<T>` (หรือ `Slice<T>`)"),
        L("Pages start at 0; offset = page × size; `Page` adds a `count` query.", "หน้าเริ่มที่ 0, offset = page × size และ `Page` มี query `count` เพิ่ม"),
        L("Controllers get `?page=&size=&sort=field,desc` for free; set defaults and a max size.", "controller ได้ `?page=&size=&sort=field,desc` มาฟรี ให้ตั้งค่าเริ่มต้นและขนาดสูงสุด"),
        L("Return your own page record; sort by a unique key last; use keyset for very deep pages.", "คืน record ของหน้าที่เราออกแบบเอง เรียงด้วย key ที่ไม่ซ้ำเป็นตัวสุดท้าย และใช้ keyset กับหน้าที่ลึกมาก"),
      ]},
    ],
  },
  {
    title: L("Transactions in depth", "Transaction แบบเจาะลึก"),
    section: DATA,
    blocks: [
      { p: L(
        "A **transaction** is a group of database changes that must all happen, or none of them. The classic example is a bank transfer: take 500 baht from Ada and add 500 baht to Bo. If the app crashes between the two steps, money must not disappear. This lesson shows what a transaction looks like in SQL, what `@Transactional` does for you, and the rules that surprise people.",
        "**transaction** คือกลุ่มของการเปลี่ยนแปลงใน database ที่ต้องเกิดขึ้นทั้งหมด หรือไม่เกิดเลยสักอย่าง ตัวอย่างคลาสสิกคือการโอนเงิน: หัก 500 บาทจาก Ada แล้วเพิ่ม 500 บาทให้ Bo ถ้าแอป crash ระหว่างสองขั้นนี้ เงินต้องไม่หายไป บทนี้แสดงว่า transaction หน้าตาเป็นอย่างไรใน SQL, `@Transactional` ทำอะไรให้เรา และกฎที่มักทำให้คนแปลกใจ",
      )},
      { h: L("In plain SQL", "ใน SQL ธรรมดา") },
      { code: `BEGIN;
UPDATE account SET balance = balance - 500 WHERE id = 1;   -- Ada
UPDATE account SET balance = balance + 500 WHERE id = 2;   -- Bo
COMMIT;            -- both changes become permanent and visible to others

-- if anything fails before COMMIT:
ROLLBACK;          -- both changes are undone, as if nothing happened`, lang: "sql" },
      { p: L(
        "Databases promise four things about transactions, usually called **ACID**: **Atomic** (all or nothing), **Consistent** (constraints still hold afterwards), **Isolated** (other transactions don't see your half-finished work), **Durable** (after COMMIT, the data survives a crash).",
        "database สัญญาสี่อย่างเกี่ยวกับ transaction เรียกรวมว่า **ACID**: **Atomic** (ทั้งหมดหรือไม่มีเลย), **Consistent** (constraint ยังถูกต้องหลังจบ), **Isolated** (transaction อื่นไม่เห็นงานที่เราทำค้างไว้ครึ่งทาง), **Durable** (หลัง COMMIT ข้อมูลอยู่รอดแม้ระบบ crash)",
      )},
      { h: L("What @Transactional does", "@Transactional ทำอะไร") },
      { p: L(
        "You never write `BEGIN` or `COMMIT` in Spring. You put `@Transactional` on a service method. At startup Spring wraps the bean in a **proxy**: an object of a generated subclass that other beans receive instead of yours. The proxy's version of the method does roughly this:",
        "ใน Spring เราไม่ต้องเขียน `BEGIN` หรือ `COMMIT` เอง แค่ใส่ `@Transactional` บน method ของ service ตอน startup Spring จะครอบ bean ด้วย **proxy**: object ของ subclass ที่ถูกสร้างขึ้น ซึ่ง bean อื่นได้รับแทนตัวจริงของเรา method ใน proxy ทำงานประมาณนี้:",
      )},
      { code: `// What the proxy does around your method (simplified pseudo-code)
public void transfer(long from, long to, BigDecimal amount) {
  TransactionStatus tx = txManager.getTransaction(definition);   // BEGIN (borrows a connection)
  try {
    realService.transfer(from, to, amount);                       // your code
    txManager.commit(tx);                                          // COMMIT
  } catch (RuntimeException | Error e) {
    txManager.rollback(tx);                                        // ROLLBACK
    throw e;
  }
  // a checked exception: by default the transaction COMMITS, then the exception is rethrown
}`, lang: "java" },
      { code: `@Service
public class TransferService {
  private final AccountRepository accounts;
  public TransferService(AccountRepository accounts) { this.accounts = accounts; }

  @Transactional
  public void transfer(long fromId, long toId, BigDecimal amount) {
    Account from = accounts.findById(fromId).orElseThrow();
    Account to   = accounts.findById(toId).orElseThrow();

    from.withdraw(amount);       // throws InsufficientFundsException (a RuntimeException) if too low
    to.deposit(amount);
    // no save() calls: see "dirty checking" below
  }
}`, lang: "java" },
      { p: L(
        "Trace two calls. `transfer(1, 2, 500)` when Ada has 1,000: both accounts load, both balances change in memory, the method returns, the proxy commits, and Hibernate sends two `UPDATE`s. `transfer(1, 2, 5000)`: `withdraw` throws, the proxy rolls back, no `UPDATE` reaches the database, and the exception continues up to your error handler (which could return 409 or 422).",
        "ลองตามสองการเรียก `transfer(1, 2, 500)` เมื่อ Ada มี 1,000: โหลดทั้งสองบัญชี ยอดเงินทั้งสองเปลี่ยนใน memory method return, proxy commit และ Hibernate ส่ง `UPDATE` สองครั้ง ส่วน `transfer(1, 2, 5000)`: `withdraw` throw, proxy rollback, ไม่มี `UPDATE` ไปถึง database และ exception เดินทางต่อไปยังตัวจัดการ error ของเรา (ซึ่งอาจคืน 409 หรือ 422)",
      )},
      { h: L("Dirty checking: changes save themselves", "Dirty checking: การเปลี่ยนแปลงบันทึกตัวเอง") },
      { p: L(
        "Inside a transaction, every entity you load is tracked by the **persistence context** (Hibernate's memory of loaded entities). Hibernate remembers what each one looked like when it was loaded. At commit it compares, finds the changed ones (they are 'dirty'), and writes an `UPDATE` for each. That is why `transfer` above has no `save` call.",
        "ภายใน transaction ทุก entity ที่โหลดมาจะถูกติดตามโดย **persistence context** (หน่วยความจำของ Hibernate ที่จำ entity ที่โหลดไว้) Hibernate จำว่าแต่ละตัวหน้าตาเป็นอย่างไรตอนโหลด ตอน commit มันเทียบดู หาตัวที่เปลี่ยน (เรียกว่า 'dirty') แล้วเขียน `UPDATE` ให้แต่ละตัว นี่คือเหตุผลที่ `transfer` ข้างบนไม่มีการเรียก `save`",
      )},
      { code: `@Transactional
public void rename(Long id, String newName) {
  User u = users.findById(id).orElseThrow();   // select ... from users where id=?
  u.setName(newName);                          // only changes the Java object
}                                              // commit -> update users set name=? where id=?

public void renameNoTx(Long id, String newName) {   // no @Transactional
  User u = users.findById(id).orElseThrow();
  u.setName(newName);                          // nothing is saved! the entity is no longer tracked
}`, lang: "java" },
      { h: L("Rollback rules", "กฎของการ rollback") },
      { list: [
        L("`RuntimeException` (unchecked) or `Error` → **rollback**.", "`RuntimeException` (unchecked) หรือ `Error` → **rollback**"),
        L("Checked exception (`IOException`, your own `extends Exception`) → **commit**, then the exception is rethrown. This surprises almost everyone.", "checked exception (`IOException` หรือ class ของเราที่ `extends Exception`) → **commit** แล้วค่อย throw exception ต่อ เรื่องนี้ทำให้แทบทุกคนแปลกใจ"),
        L("Change it with `@Transactional(rollbackFor = Exception.class)`, or simply make your business exceptions extend `RuntimeException`.", "เปลี่ยนได้ด้วย `@Transactional(rollbackFor = Exception.class)` หรือให้ exception ทางธุรกิจของเรา extend `RuntimeException` ไปเลย"),
        L("If you **catch** the exception inside the method and don't rethrow it, the proxy never sees it, so it commits whatever was done.", "ถ้าเรา **จับ** exception ไว้ใน method และไม่ throw ต่อ proxy จะไม่เห็นมัน จึง commit สิ่งที่ทำไปแล้ว"),
      ]},
      { h: L("Propagation: transactions calling transactions", "Propagation: transaction เรียก transaction") },
      { p: L(
        "What if a `@Transactional` method calls another bean's `@Transactional` method? The **propagation** setting decides. The default, `REQUIRED`, means 'join the transaction that is already running, or start one if there is none', so both methods commit or roll back together. `REQUIRES_NEW` pauses the outer transaction and runs the inner method in its own, separate one.",
        "ถ้า method `@Transactional` เรียก method `@Transactional` ของ bean อื่นจะเกิดอะไรขึ้น? ค่า **propagation** เป็นตัวตัดสิน ค่าเริ่มต้น `REQUIRED` แปลว่า 'เข้าร่วม transaction ที่กำลังทำงานอยู่ หรือเริ่มใหม่ถ้ายังไม่มี' ทั้งสอง method จึง commit หรือ rollback ไปด้วยกัน ส่วน `REQUIRES_NEW` พัก transaction ข้างนอกไว้แล้วรัน method ข้างในใน transaction ของตัวเองแยกต่างหาก",
      )},
      { code: `@Service
public class AuditLog {
  // Separate transaction: the audit row is kept even if the caller rolls back
  @Transactional(propagation = Propagation.REQUIRES_NEW)
  public void record(String event) { repo.save(new AuditEntry(event)); }
}

@Service
public class OrderService {
  @Transactional                                  // REQUIRED (the default)
  public void cancel(Long orderId) {
    audit.record("cancel requested " + orderId);  // committed on its own, right away
    Order o = orders.findById(orderId).orElseThrow();
    o.cancel();                                   // throws if already shipped -> rollback
  }                                               // the order change rolls back, the audit row stays
}`, lang: "java" },
      { h: L("Two users, one row: @Version", "ผู้ใช้สองคน แถวเดียว: @Version") },
      { p: L(
        "Transactions don't stop every concurrency bug. Ada and Bo both open product 5 (stock 10) in an admin screen. Ada saves stock 8, then Bo saves stock 12 based on the old value 10. Ada's change is lost: a **lost update**. Add a `@Version` field and Hibernate adds `WHERE version = ?` to every update. Bo's update then matches 0 rows, and Hibernate throws `ObjectOptimisticLockingFailureException`, which you can map to `409 Conflict`. This is called **optimistic locking**.",
        "transaction ไม่ได้กันบั๊กของการทำงานพร้อมกันได้ทุกแบบ Ada และ Bo เปิดสินค้าหมายเลข 5 (สต็อก 10) ในหน้า admin พร้อมกัน Ada บันทึกสต็อกเป็น 8 แล้ว Bo บันทึกสต็อกเป็น 12 โดยอิงจากค่าเก่า 10 การเปลี่ยนแปลงของ Ada หายไป เรียกว่า **lost update** ให้เพิ่ม field `@Version` แล้ว Hibernate จะเติม `WHERE version = ?` ในทุก update การ update ของ Bo จะตรงกับ 0 แถว และ Hibernate จะ throw `ObjectOptimisticLockingFailureException` ซึ่งเราแปลงเป็น `409 Conflict` ได้ วิธีนี้เรียกว่า **optimistic locking**",
      )},
      { code: `@Entity
class Product {
  @Id @GeneratedValue Long id;
  int stock;
  @Version Long version;            // Hibernate manages this number
}

-- Ada saves (version was 3):
update product set stock=8,  version=4 where id=5 and version=3;   -- 1 row updated
-- Bo saves, also based on version 3:
update product set stock=12, version=4 where id=5 and version=3;   -- 0 rows -> exception`, lang: "text" },
      { h: L("Common mistakes", "ข้อผิดพลาดที่พบบ่อย") },
      { warn: L(
        "**Self-invocation:** `this.otherMethod()` inside the same class skips the proxy, so `@Transactional` on `otherMethod` is ignored. Move the method to another bean, or put `@Transactional` on the public method that is called from outside.",
        "**การเรียกตัวเอง:** `this.otherMethod()` ภายใน class เดียวกันข้าม proxy ดังนั้น `@Transactional` บน `otherMethod` จะถูกเมิน ให้ย้าย method ไปไว้ใน bean อื่น หรือใส่ `@Transactional` บน method public ที่ถูกเรียกจากข้างนอก",
      )},
      { warn: L(
        "**Private methods:** the proxy cannot override a `private` method, so `@Transactional` on it does nothing. Put it on public service methods.",
        "**method ที่เป็น private:** proxy override method ที่เป็น `private` ไม่ได้ `@Transactional` บนมันจึงไม่มีผล ให้ใส่บน method public ของ service",
      )},
      { warn: L(
        "**Slow work inside a transaction:** a transaction holds a database connection from the pool until it ends. If you call a slow external API (payment, email) inside it, that connection is blocked for seconds, and under load the pool runs out. Do remote calls before or after the transaction, not inside it.",
        "**งานช้าใน transaction:** transaction ถือ connection ของ database จาก pool ไว้จนกว่าจะจบ ถ้าเรียก API ภายนอกที่ช้า (ชำระเงิน อีเมล) ข้างใน connection นั้นจะถูกยึดไว้หลายวินาที และเมื่อมีโหลดมาก pool จะหมด ให้เรียกระบบภายนอกก่อนหรือหลัง transaction ไม่ใช่ข้างใน",
      )},
      { tip: L(
        "Put `@Transactional` on the **service** layer, where one method equals one business action. Controllers shouldn't have it, and repositories already have their own. Use `@Transactional(readOnly = true)` for methods that only read; it documents intent and lets Hibernate skip dirty checking.",
        "ใส่ `@Transactional` ที่ชั้น **service** ซึ่ง method หนึ่งเท่ากับการกระทำทางธุรกิจหนึ่งอย่าง controller ไม่ควรมี และ repository มีของตัวเองอยู่แล้ว ใช้ `@Transactional(readOnly = true)` กับ method ที่อ่านอย่างเดียว เพื่อบอกเจตนาและให้ Hibernate ข้าม dirty checking",
      )},
      { summary: [
        L("A transaction is all-or-nothing (ACID); `@Transactional` gives you BEGIN/COMMIT/ROLLBACK through a proxy.", "transaction คือทั้งหมดหรือไม่มีเลย (ACID) และ `@Transactional` ให้ BEGIN/COMMIT/ROLLBACK ผ่าน proxy"),
        L("Loaded entities are tracked; changes are written at commit without `save` (dirty checking).", "entity ที่โหลดมาถูกติดตาม การเปลี่ยนแปลงถูกเขียนตอน commit โดยไม่ต้อง `save` (dirty checking)"),
        L("Runtime exceptions roll back; checked exceptions commit unless `rollbackFor` says otherwise.", "runtime exception ทำให้ rollback ส่วน checked exception จะ commit เว้นแต่ตั้ง `rollbackFor`"),
        L("`REQUIRED` joins, `REQUIRES_NEW` runs separately; `@Version` prevents lost updates.", "`REQUIRED` เข้าร่วม `REQUIRES_NEW` แยกทำงาน และ `@Version` ป้องกัน lost update"),
        L("No self-calls, no private methods, no slow remote calls inside a transaction.", "ห้ามเรียกตัวเอง ห้ามใช้กับ method private และห้ามเรียกระบบภายนอกที่ช้าใน transaction"),
      ]},
    ],
  },
  {
    title: L("Authentication with Spring Security", "Authentication ด้วย Spring Security"),
    section: MORE,
    blocks: [
      { p: L(
        "**Authentication** asks 'who are you?' (logging in). **Authorization** asks 'are you allowed to do this?' (roles and permissions). Spring Security handles both with a chain of **filters** that runs before any controller. This lesson explains how that chain works, then builds a common setup for a REST API: hashed passwords, a login endpoint that returns a JWT, and role checks.",
        "**Authentication** ถามว่า 'คุณเป็นใคร?' (การ login) ส่วน **Authorization** ถามว่า 'คุณมีสิทธิ์ทำสิ่งนี้ไหม?' (role และ permission) Spring Security จัดการทั้งสองอย่างด้วย **filter** ที่ต่อกันเป็นสายและทำงานก่อน controller ทุกตัว บทนี้อธิบายว่าสายนั้นทำงานอย่างไร แล้วสร้างการตั้งค่าที่ใช้บ่อยสำหรับ REST API: เก็บรหัสผ่านแบบ hash, endpoint สำหรับ login ที่คืน JWT และการตรวจ role",
      )},
      { h: L("What happens when you add the starter", "เกิดอะไรขึ้นเมื่อเพิ่ม starter") },
      { p: L(
        "Adding `spring-boot-starter-security` locks **every** endpoint immediately. Boot creates a default user called `user` and prints a random password in the log. That's a safe default, not a real setup: you replace it by defining your own `SecurityFilterChain` bean.",
        "การเพิ่ม `spring-boot-starter-security` จะล็อก **ทุก** endpoint ทันที Boot สร้างผู้ใช้เริ่มต้นชื่อ `user` และพิมพ์รหัสผ่านสุ่มไว้ใน log เป็นค่าเริ่มต้นที่ปลอดภัย ไม่ใช่การตั้งค่าจริง ให้แทนที่ด้วยการสร้าง bean `SecurityFilterChain` เอง",
      )},
      { h: L("The flow of a secured request", "เส้นทางของ request ที่ถูกป้องกัน") },
      { list: [
        L("A filter reads the credentials (a session cookie, a Basic header, or a `Bearer` token).", "filter อ่าน credential (session cookie, Basic header หรือ token แบบ `Bearer`)"),
        L("It checks them, for example by loading the user through a `UserDetailsService` and comparing the password hash, or by verifying the JWT signature.", "ตรวจมัน เช่นโหลดผู้ใช้ผ่าน `UserDetailsService` แล้วเทียบ hash ของรหัสผ่าน หรือตรวจลายเซ็นของ JWT"),
        L("On success it stores an `Authentication` (the user and their roles) in the **SecurityContext** for this request.", "ถ้าสำเร็จจะเก็บ `Authentication` (ผู้ใช้และ role ของเขา) ไว้ใน **SecurityContext** ของ request นี้"),
        L("Authorization rules then decide: allowed → the controller runs; not logged in → `401`; logged in but not allowed → `403`.", "แล้วกฎ authorization ตัดสิน: อนุญาต → controller ทำงาน, ยังไม่ login → `401`, login แล้วแต่ไม่มีสิทธิ์ → `403`"),
      ]},
      { h: L("Storing passwords", "การเก็บรหัสผ่าน") },
      { p: L(
        "Never store passwords as plain text or with a fast hash like SHA-256. Use a slow, salted algorithm. `BCryptPasswordEncoder` does this: `encode` when the user registers, `matches` when they log in. The same password produces a different hash each time because of the random salt, so you can't compare hashes with `equals`.",
        "ห้ามเก็บรหัสผ่านเป็นข้อความธรรมดาหรือ hash ที่เร็วอย่าง SHA-256 ให้ใช้ algorithm ที่ช้าและมี salt `BCryptPasswordEncoder` ทำแบบนั้น: `encode` ตอนผู้ใช้สมัคร และ `matches` ตอน login รหัสผ่านเดิมให้ hash ต่างกันทุกครั้งเพราะ salt สุ่ม จึงเทียบ hash ด้วย `equals` ไม่ได้",
      )},
      { p: L(
        "Two words first. A **hash** is a one-way function: easy to compute from the password, practically impossible to reverse. A **salt** is a random value mixed in before hashing, so two users with the password `123456` get different hashes, and precomputed tables of common passwords are useless. 'Slow' matters because an attacker who steals the table must try billions of guesses; BCrypt makes each guess take many milliseconds instead of nanoseconds.",
        "ขอนิยามสองคำก่อน **hash** คือ function ทางเดียว: คำนวณจากรหัสผ่านได้ง่าย แต่ย้อนกลับแทบเป็นไปไม่ได้ **salt** คือค่าสุ่มที่ผสมเข้าไปก่อน hash ผู้ใช้สองคนที่ใช้รหัส `123456` จึงได้ hash ต่างกัน และตารางรหัสผ่านยอดนิยมที่คำนวณไว้ล่วงหน้าใช้ไม่ได้ 'ช้า' สำคัญเพราะผู้โจมตีที่ขโมยตารางไปต้องเดารหัสหลายพันล้านครั้ง BCrypt ทำให้การเดาแต่ละครั้งใช้เวลาหลาย millisecond แทนที่จะเป็น nanosecond",
      )},
      { code: `PasswordEncoder enc = new BCryptPasswordEncoder();

String h1 = enc.encode("secret123");
String h2 = enc.encode("secret123");
// h1 = $2a$10$N9qo8uLOickgx2ZMRZoMye...   ($2a = BCrypt, $10 = cost factor, then salt + hash)
// h2 = $2a$10$Xk3mP1e9aQvB7cR2dT0uLe...   (different: new random salt)

h1.equals(h2);                     // false  <- never compare hashes like this
enc.matches("secret123", h1);      // true   <- reads the salt from h1, hashes, compares
enc.matches("wrong", h1);          // false`, lang: "java" },
      { h: L("Configuring the filter chain", "ตั้งค่า filter chain") },
      { p: L(
        "For a stateless REST API that uses tokens: turn off CSRF (it protects cookie-based sessions, which we're not using), make sessions stateless, list which paths are public, and plug in JWT verification with the OAuth2 resource-server support.",
        "สำหรับ REST API แบบ stateless ที่ใช้ token: ปิด CSRF (มันป้องกัน session ที่ใช้ cookie ซึ่งเราไม่ได้ใช้), ตั้ง session เป็น stateless, ระบุว่า path ไหนเปิดสาธารณะ และเสียบการตรวจ JWT ด้วย OAuth2 resource-server",
      )},
      { code: `@Configuration
@EnableMethodSecurity                       // enables @PreAuthorize
public class SecurityConfig {

  @Bean
  SecurityFilterChain api(HttpSecurity http) throws Exception {
    return http
        .csrf(csrf -> csrf.disable())
        .sessionManagement(s -> s.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
        .authorizeHttpRequests(auth -> auth
            .requestMatchers("/api/auth/**", "/actuator/health").permitAll()
            .requestMatchers(HttpMethod.DELETE, "/api/**").hasRole("ADMIN")
            .anyRequest().authenticated())
        .oauth2ResourceServer(o -> o.jwt(Customizer.withDefaults()))   // verify Bearer JWTs
        .build();
  }

  @Bean
  PasswordEncoder passwordEncoder() {
    return new BCryptPasswordEncoder();
  }
}` },
      { warn: L(
        "Rules are checked **top to bottom, first match wins**. Put specific paths before `anyRequest()`; a broad rule placed first hides everything after it.",
        "กฎถูกตรวจ **จากบนลงล่าง ตัวแรกที่ตรงชนะ** ให้วาง path ที่เจาะจงไว้ก่อน `anyRequest()` ถ้าวางกฎกว้างๆ ไว้ก่อนจะบังทุกอย่างที่ตามมา",
      )},
      { h: L("A login endpoint that issues a JWT", "endpoint สำหรับ login ที่ออก JWT") },
      { p: L(
        "The login endpoint checks the email and password, then signs a **JWT**: a token containing claims such as the user id (`sub`), roles and an expiry, signed with a server secret so it can't be forged. The client sends it back as `Authorization: Bearer <token>` on every request, and the server verifies the signature without a database lookup.",
        "endpoint สำหรับ login ตรวจอีเมลและรหัสผ่าน แล้วเซ็น **JWT**: token ที่มี claim อย่าง id ของผู้ใช้ (`sub`), role และเวลาหมดอายุ เซ็นด้วย secret ของ server จึงปลอมไม่ได้ client ส่งมันกลับมาเป็น `Authorization: Bearer <token>` ในทุก request และ server ตรวจลายเซ็นได้โดยไม่ต้องค้น database",
      )},
      { p: L(
        "A JWT is three Base64URL-encoded parts joined by dots: `header.payload.signature`. Anyone can decode the first two parts and read them; only the signature is protected. So a JWT proves who issued it, but it does **not** hide its contents. Decoded, a token looks like this:",
        "JWT คือสามส่วนที่ encode แบบ Base64URL แล้วต่อกันด้วยจุด: `header.payload.signature` ใครก็ decode สองส่วนแรกแล้วอ่านได้ มีแค่ลายเซ็นที่ถูกป้องกัน JWT จึงพิสูจน์ได้ว่าใครเป็นผู้ออก แต่ **ไม่ได้** ซ่อนเนื้อหา เมื่อ decode แล้ว token หน้าตาแบบนี้:",
      )},
      { code: `header:    {"alg": "HS256"}
payload:   {"sub": "42", "scope": "USER", "exp": 1767225600}
signature: HMAC-SHA256(header + "." + payload, serverSecret)

-- change "USER" to "ADMIN" in the payload and the signature no longer matches -> 401`, lang: "text" },
      { warn: L(
        "Never put secrets or personal data (passwords, ID card numbers) in JWT claims. The payload is only encoded, not encrypted; anyone holding the token can read it at jwt.io.",
        "ห้ามใส่ข้อมูลลับหรือข้อมูลส่วนตัว (รหัสผ่าน เลขบัตรประชาชน) ใน claim ของ JWT payload แค่ถูก encode ไม่ได้ถูกเข้ารหัส ใครที่ถือ token ก็อ่านได้ที่ jwt.io",
      )},
      { code: `@RestController
@RequestMapping("/api/auth")
public class AuthController {
  private final UserRepository users;
  private final PasswordEncoder encoder;
  private final JwtEncoder jwt;
  // constructor omitted

  @PostMapping("/login")
  public Map<String, String> login(@Valid @RequestBody LoginRequest req) {
    User u = users.findByEmail(req.email())
        .filter(x -> encoder.matches(req.password(), x.getPassword()))
        .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED));

    var claims = JwtClaimsSet.builder()
        .subject(u.getId().toString())
        .claim("scope", u.getRole())               // becomes authority SCOPE_<role>
        .expiresAt(Instant.now().plus(Duration.ofHours(1)))
        .build();
    return Map.of("token", jwt.encode(JwtEncoderParameters.from(claims)).getTokenValue());
  }
}` },
      { tip: L(
        "Give the same error for 'no such email' and 'wrong password'. Different messages let attackers discover which emails have accounts.",
        "ให้ error เดียวกันทั้งกรณี 'ไม่มีอีเมลนี้' และ 'รหัสผ่านผิด' ถ้าข้อความต่างกัน ผู้โจมตีจะรู้ได้ว่าอีเมลไหนมีบัญชี",
      )},
      { h: L("Reading the current user and checking roles", "อ่านผู้ใช้ปัจจุบันและตรวจ role") },
      { code: `@GetMapping("/me")
public UserDto me(@AuthenticationPrincipal Jwt token) {
  return service.find(Long.valueOf(token.getSubject()));
}

@PreAuthorize("hasAuthority('SCOPE_ADMIN')")
@DeleteMapping("/{id}")
public void delete(@PathVariable Long id) { service.delete(id); }` },
      { p: L(
        "Put it together and watch the status codes. The same `DELETE` gives three different answers depending on who sends it:",
        "เอามารวมกันแล้วดู status code `DELETE` เดียวกันให้คำตอบต่างกันสามแบบ ขึ้นกับว่าใครเป็นคนส่ง:",
      )},
      { code: `$ curl -X POST localhost:8080/api/auth/login -H 'Content-Type: application/json' \\
       -d '{"email":"bo@example.com","password":"secret123"}'
{"token":"eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiI3Ii..."}

$ curl -i -X DELETE localhost:8080/api/users/9                       # no token
HTTP/1.1 401 Unauthorized          <- who are you?

$ curl -i -X DELETE localhost:8080/api/users/9 -H "Authorization: Bearer <Bo's token, scope USER>"
HTTP/1.1 403 Forbidden             <- I know you, but you may not do this

$ curl -i -X DELETE localhost:8080/api/users/9 -H "Authorization: Bearer <an admin's token>"
HTTP/1.1 204 No Content            <- allowed (once claims match the rules; see below)`, lang: "bash" },
      { tip: L(
        "When you get an unexpected 401 or 403 while developing, set `logging.level.org.springframework.security=DEBUG`. The log then shows each filter the request passed through and exactly which rule rejected it.",
        "เมื่อเจอ 401 หรือ 403 ที่ไม่คาดคิดระหว่างพัฒนา ให้ตั้ง `logging.level.org.springframework.security=DEBUG` log จะแสดงแต่ละ filter ที่ request ผ่าน และบอกชัดว่ากฎข้อไหนปฏิเสธมัน",
      )},
      { h: L("What the login example doesn't show yet", "สิ่งที่ตัวอย่าง login ยังไม่ได้แสดง") },
      { p: L(
        "The code above is a minimal login example. A system that works for real needs more:",
        "โค้ดข้างบนเป็นตัวอย่าง login แบบง่าย แต่ยังมีส่วนที่ต้องเตรียมเพิ่มเพื่อให้ระบบทำงานจริง เช่น:",
      )},
      { list: [
        L("A **`JwtEncoder` bean** and the **signing-key configuration**: `AuthController` injects a `JwtEncoder`, but Spring Boot doesn't create one for you.", "**`JwtEncoder` Bean** และ **การตั้งค่า Signing Key**: `AuthController` ฉีด `JwtEncoder` เข้ามา แต่ Spring Boot ไม่ได้สร้างให้เอง"),
        L("A **`JwtDecoder`** that verifies tokens with the **same key and algorithm** the encoder used.", "**`JwtDecoder`** ที่ตรวจ token ด้วย **key และ algorithm ที่สอดคล้องกัน** กับฝั่ง encoder"),
        L("Setting **`iss` and `aud`** when you issue a token, so the decoder can check that it came from the intended **issuer** and was meant for the intended **audience**.", "การกำหนด **`iss` และ `aud`** ตอนออก token เพื่อให้ decoder ตรวจ **issuer** และ **audience** ตามที่ตั้งใจ"),
        L("Handling **token expiration, rotation, revocation and password security**.", "การจัดการ **token expiration, rotation, revocation และ password security**"),
        L("Making the **JWT claims match the authorization rules** (e.g. a `scope` claim becomes `SCOPE_…`, but `hasRole` expects `ROLE_…`).", "การกำหนดให้ **JWT claims ตรงกับ authorization rules** (เช่น claim `scope` กลายเป็น `SCOPE_…` แต่ `hasRole` ต้องการ `ROLE_…`)"),
      ]},
      { h: L("Encoder, decoder, issuer and audience", "Encoder, decoder, issuer และ audience") },
      { code: `@Configuration
public class JwtConfig {
  static final String ISSUER = "https://api.example.com";
  static final String AUDIENCE = "my-api";

  // one shared HMAC key, at least 256 bits, loaded from config/env — never hard-coded
  @Bean
  SecretKey jwtKey(@Value("\${app.jwt.secret}") String base64Secret) {
    return new SecretKeySpec(Base64.getDecoder().decode(base64Secret), "HmacSHA256");
  }

  @Bean
  JwtEncoder jwtEncoder(SecretKey key) {
    return new NimbusJwtEncoder(new ImmutableSecret<>(key));
  }

  @Bean
  JwtDecoder jwtDecoder(SecretKey key) {
    NimbusJwtDecoder decoder = NimbusJwtDecoder.withSecretKey(key)
        .macAlgorithm(MacAlgorithm.HS256)        // same algorithm as the encoder
        .build();
    OAuth2TokenValidator<Jwt> issuer = JwtValidators.createDefaultWithIssuer(ISSUER); // also checks exp/nbf
    OAuth2TokenValidator<Jwt> audience = new JwtClaimValidator<List<String>>(
        JwtClaimNames.AUD, aud -> aud != null && aud.contains(AUDIENCE));
    decoder.setJwtValidator(new DelegatingOAuth2TokenValidator<>(issuer, audience));
    return decoder;
  }
}

// In AuthController.login: add iss, aud and iat, and say which algorithm to sign with
Instant now = Instant.now();
var claims = JwtClaimsSet.builder()
    .issuer(JwtConfig.ISSUER)
    .audience(List.of(JwtConfig.AUDIENCE))
    .subject(u.getId().toString())
    .issuedAt(now)
    .expiresAt(now.plus(Duration.ofMinutes(15)))   // short-lived access token
    .claim("roles", List.of(u.getRole()))          // e.g. ["ADMIN"]
    .build();
var header = JwsHeader.with(MacAlgorithm.HS256).build();
String token = jwt.encode(JwtEncoderParameters.from(header, claims)).getTokenValue();` },
      { warn: L(
        "With an HMAC key you **must** pass the `JwsHeader` with `HS256`. Without it the encoder tries the default RS256, finds no matching key and fails. For several services, prefer an RSA/EC key pair: only the auth service holds the private key, and the others verify with the public key (or a JWK Set URI).",
        "ถ้าใช้ HMAC key **ต้อง** ส่ง `JwsHeader` ที่เป็น `HS256` ไม่เช่นนั้น encoder จะลองใช้ RS256 ซึ่งเป็นค่าเริ่มต้น หา key ที่ตรงไม่เจอ แล้วล้มเหลว ถ้ามีหลาย service ควรใช้ key pair แบบ RSA/EC: เฉพาะ auth service ถือ private key ส่วน service อื่นตรวจด้วย public key (หรือ JWK Set URI)",
      )},
      { h: L("Making claims match the authorization rules", "ทำให้ claims ตรงกับ authorization rules") },
      { code: `// map the "roles" claim to ROLE_ADMIN, ROLE_USER… so hasRole("ADMIN") works
@Bean
JwtAuthenticationConverter jwtAuthenticationConverter() {
  var authorities = new JwtGrantedAuthoritiesConverter();
  authorities.setAuthoritiesClaimName("roles");
  authorities.setAuthorityPrefix("ROLE_");
  var converter = new JwtAuthenticationConverter();
  converter.setJwtGrantedAuthoritiesConverter(authorities);
  return converter;
}
// now .hasRole("ADMIN") and @PreAuthorize("hasRole('ADMIN')") both match` },
      { h: L("Expiration, rotation, revocation and passwords", "Expiration, rotation, revocation และรหัสผ่าน") },
      { list: [
        L("**Expiration:** keep access tokens short (5–15 min) and always set `exp`. The decoder rejects expired tokens automatically.", "**Expiration:** ให้ access token อายุสั้น (5–15 นาที) และใส่ `exp` เสมอ decoder จะปฏิเสธ token ที่หมดอายุให้เอง"),
        L("**Refresh-token rotation:** issue a long-lived refresh token stored server-side (hashed). Each time it is used, replace it with a new one; if an old one is reused, treat it as theft and revoke the whole family.", "**Refresh-token rotation:** ออก refresh token อายุยาวที่เก็บฝั่ง server (แบบ hash) ทุกครั้งที่ใช้ให้เปลี่ยนเป็นตัวใหม่ ถ้ามีการใช้ตัวเก่าซ้ำให้ถือว่าถูกขโมยและยกเลิกทั้งชุด"),
        L("**Revocation:** a JWT stays valid until `exp`. To log someone out early, delete their refresh token, and if needed keep a denylist of `jti` values or a per-user token version that the server checks.", "**Revocation:** JWT ใช้ได้จนถึง `exp` ถ้าจะ logout ก่อนกำหนด ให้ลบ refresh token และถ้าจำเป็นให้เก็บ denylist ของ `jti` หรือเลข token version ต่อผู้ใช้ให้ server ตรวจ"),
        L("**Key rotation:** add a `kid` header and publish old and new keys together for a while, so tokens signed with the old key keep working until they expire.", "**Key rotation:** ใส่ header `kid` และเปิดให้ใช้ key เก่ากับใหม่พร้อมกันระยะหนึ่ง เพื่อให้ token ที่เซ็นด้วย key เก่ายังใช้ได้จนหมดอายุ"),
        L("**Password security:** BCrypt (or Argon2), rate-limit or lock out repeated failed logins, enforce a minimum length, and serve everything over HTTPS.", "**Password security:** ใช้ BCrypt (หรือ Argon2) จำกัดจำนวนครั้งหรือล็อกเมื่อ login ผิดซ้ำๆ กำหนดความยาวขั้นต่ำ และใช้ HTTPS ทั้งหมด"),
      ]},
      { warn: L(
        "For a real app that needs full **OAuth2/OIDC**, writing your own login controller that issues JWTs is **not** the same as running a standards-compliant **OAuth2 Authorization Server**. That means authorization-code + PKCE flows, consent, client registration, discovery and JWKS endpoints, token introspection and revocation. Use **Spring Authorization Server** or an identity provider such as Keycloak, Auth0 or Cognito for that.",
        "สำหรับแอปจริงที่ต้องการ **OAuth2/OIDC** เต็มรูปแบบ การเขียน login controller เพื่อออก JWT เอง **ไม่ได้เท่ากับ** การสร้าง **OAuth2 Authorization Server** ที่รองรับมาตรฐานทั้งหมด เช่น authorization code + PKCE, consent, client registration, discovery และ JWKS endpoint, token introspection และ revocation ให้ใช้ **Spring Authorization Server** หรือ identity provider อย่าง Keycloak, Auth0 หรือ Cognito",
      )},
      { h: L("Sessions or JWT?", "Session หรือ JWT?") },
      { list: [
        L("**Session cookie:** the server stores who's logged in; logout is instant; needs CSRF protection. Great for a server-rendered site or a single backend.", "**Session cookie:** server เก็บว่าใคร login อยู่ logout มีผลทันที ต้องป้องกัน CSRF เหมาะกับเว็บที่ render ฝั่ง server หรือ backend ตัวเดียว"),
        L("**JWT:** stateless and easy to verify across many services; but you can't revoke one before it expires, so keep expiry short and use refresh tokens.", "**JWT:** stateless และตรวจได้ง่ายข้ามหลาย service แต่ยกเลิกก่อนหมดอายุไม่ได้ จึงควรให้อายุสั้นและใช้ refresh token"),
        L("**OAuth2 / OpenID Connect login** ('Sign in with Google'): use `spring-boot-starter-oauth2-client` or an identity provider such as Keycloak instead of writing login yourself.", "**OAuth2 / OpenID Connect login** ('Sign in with Google'): ใช้ `spring-boot-starter-oauth2-client` หรือ identity provider อย่าง Keycloak แทนการเขียน login เอง"),
      ]},
      { summary: [
        L("Authentication = who you are (401); authorization = what you may do (403).", "authentication = คุณเป็นใคร (401) ส่วน authorization = คุณทำอะไรได้ (403)"),
        L("Security is a filter chain before controllers; configure it with a `SecurityFilterChain` bean.", "security คือสายของ filter ก่อน controller ตั้งค่าด้วย bean `SecurityFilterChain`"),
        L("Hash passwords with BCrypt; compare with `matches`, never `equals`.", "hash รหัสผ่านด้วย BCrypt เทียบด้วย `matches` ห้ามใช้ `equals`"),
        L("Stateless API: disable CSRF, issue short-lived JWTs, check roles with rules or `@PreAuthorize`.", "API แบบ stateless: ปิด CSRF ออก JWT อายุสั้น และตรวจ role ด้วยกฎหรือ `@PreAuthorize`"),
      ]},
    ],
  },
  {
    title: L("Testing Spring Boot apps", "การทดสอบแอป Spring Boot"),
    section: MORE,
    blocks: [
      { p: L(
        "Tests let you change code without fear: if you break something, a test fails within seconds instead of a user finding it next week. Spring Boot gives you several kinds of test, from tiny and fast to complete and slow. This lesson writes one of each for the users feature, explains every line, and tells you which kind to choose.",
        "เทสต์ทำให้แก้โค้ดได้โดยไม่ต้องกลัว ถ้าทำอะไรพัง เทสต์จะ fail ภายในไม่กี่วินาที แทนที่ผู้ใช้จะเจอในสัปดาห์หน้า Spring Boot มีเทสต์หลายแบบ ตั้งแต่เล็กและเร็ว ไปจนถึงครบและช้า บทนี้เขียนเทสต์แต่ละแบบสำหรับ feature ผู้ใช้ อธิบายทุกบรรทัด และบอกว่าควรเลือกแบบไหน",
      )},
      { h: L("The tools", "เครื่องมือ") },
      { p: L(
        "`spring-boot-starter-test` already includes everything. If you know Jest from Node.js, the mapping is close:",
        "`spring-boot-starter-test` มีทุกอย่างให้แล้ว ถ้ารู้จัก Jest ของ Node.js จะเทียบได้ใกล้เคียง:",
      )},
      { list: [
        L("**JUnit 5** runs the tests. A test is a method with `@Test` (like `it(...)`); the class groups them (like `describe`).", "**JUnit 5** ใช้รันเทสต์ เทสต์คือ method ที่มี `@Test` (เหมือน `it(...)`) และ class ใช้จัดกลุ่ม (เหมือน `describe`)"),
        L("**AssertJ** checks results: `assertThat(x).isEqualTo(5)` (like `expect(x).toBe(5)`).", "**AssertJ** ใช้ตรวจผลลัพธ์: `assertThat(x).isEqualTo(5)` (เหมือน `expect(x).toBe(5)`)"),
        L("**Mockito** creates fake objects: `mock(...)`, `when(...).thenReturn(...)`, `verify(...)` (like `jest.fn()` and `mockReturnValue`).", "**Mockito** สร้าง object ปลอม: `mock(...)`, `when(...).thenReturn(...)`, `verify(...)` (เหมือน `jest.fn()` และ `mockReturnValue`)"),
        L("**MockMvc** sends fake HTTP requests to your controllers without opening a real port (like `supertest`).", "**MockMvc** ส่ง HTTP request ปลอมไปที่ controller โดยไม่ต้องเปิด port จริง (เหมือน `supertest`)"),
      ]},
      { h: L("Choosing the kind of test", "เลือกประเภทของเทสต์") },
      { list: [
        L("**Unit test** (no Spring at all): one class, its dependencies mocked. Milliseconds. Use for business rules in services. Write many.", "**Unit test** (ไม่มี Spring เลย): class เดียว dependency ถูก mock ใช้เวลาเป็น millisecond ใช้กับกฎทางธุรกิจใน service เขียนเยอะๆ"),
        L("**`@WebMvcTest`**: only the web layer for one controller. Checks URLs, status codes, JSON and validation. About a second.", "**`@WebMvcTest`**: เฉพาะชั้น web ของ controller หนึ่งตัว ตรวจ URL, status code, JSON และ validation ประมาณหนึ่งวินาที"),
        L("**`@DataJpaTest`**: only JPA and repositories against a database. Checks queries and mappings.", "**`@DataJpaTest`**: เฉพาะ JPA และ repository กับ database ตรวจ query และ mapping"),
        L("**`@SpringBootTest`**: the whole application. Checks that everything works together. Slowest; write a few.", "**`@SpringBootTest`**: ทั้งแอป ตรวจว่าทุกอย่างทำงานร่วมกันได้ ช้าที่สุด เขียนไม่กี่ตัว"),
      ]},
      { h: L("1. A unit test with Mockito", "1. Unit test ด้วย Mockito") },
      { p: L(
        "We test `UserService.register`: it must refuse an email that is already taken, and save the user otherwise. The repository is replaced by a mock, so no database is involved. Because we used constructor injection, Mockito can build the service like any normal object.",
        "เราจะเทสต์ `UserService.register` ซึ่งต้องปฏิเสธอีเมลที่ถูกใช้แล้ว และบันทึกผู้ใช้ในกรณีอื่น repository ถูกแทนด้วย mock จึงไม่มี database เกี่ยวข้อง เพราะเราใช้ constructor injection Mockito จึงสร้าง service ได้เหมือน object ธรรมดา",
      )},
      { code: `@ExtendWith(MockitoExtension.class)                 // 1. let Mockito fill @Mock/@InjectMocks
class UserServiceTest {

  @Mock UserRepository users;                        // 2. a fake repository: every method returns a default
  @InjectMocks UserService service;                  // 3. new UserService(users)

  @Test
  void rejectsDuplicateEmail() {
    // given
    when(users.existsByEmail("ada@example.com")).thenReturn(true);           // 4. script the fake

    // when / then
    assertThatThrownBy(() -> service.register(new CreateUser("Ada", "ada@example.com", 36)))
        .isInstanceOf(ConflictException.class)
        .hasMessage("email already registered");                            // 5. check the exception
    verify(users, never()).save(any());                                      // 6. nothing was saved
  }

  @Test
  void savesNewUser() {
    when(users.existsByEmail("bo@example.com")).thenReturn(false);
    when(users.save(any(User.class))).thenAnswer(inv -> inv.getArgument(0)); // return what was saved

    User saved = service.register(new CreateUser("Bo", "bo@example.com", 20));

    assertThat(saved.getEmail()).isEqualTo("bo@example.com");
    verify(users).save(any(User.class));                                     // save called exactly once
  }
}`, lang: "java" },
      { list: [
        L("**(1)** `MockitoExtension` processes the annotations before each test. No Spring context starts, which is why this is so fast.", "**(1)** `MockitoExtension` จัดการ annotation ก่อนแต่ละเทสต์ ไม่มี Spring context ถูกเปิด นี่คือเหตุผลที่เร็วมาก"),
        L("**(2)** A mock returns 'empty' answers by default: `false`, `0`, `null`, empty lists, until you tell it otherwise.", "**(2)** mock คืนคำตอบ 'ว่าง' โดยค่าเริ่มต้น: `false`, `0`, `null`, list ว่าง จนกว่าเราจะบอกเป็นอย่างอื่น"),
        L("**(3)** `@InjectMocks` calls the constructor and passes in the mocks.", "**(3)** `@InjectMocks` เรียก constructor แล้วส่ง mock เข้าไป"),
        L("**(4)** `when(...).thenReturn(...)` scripts one answer: 'if asked about this email, say true'.", "**(4)** `when(...).thenReturn(...)` กำหนดคำตอบหนึ่งข้อ: 'ถ้าถูกถามถึงอีเมลนี้ ให้ตอบ true'"),
        L("**(5)** `assertThatThrownBy` runs the lambda and checks that it threw the right exception with the right message.", "**(5)** `assertThatThrownBy` รัน lambda แล้วตรวจว่ามัน throw exception ที่ถูกต้องพร้อมข้อความที่ถูกต้อง"),
        L("**(6)** `verify` checks an interaction: `save` must never have been called with any argument.", "**(6)** `verify` ตรวจการโต้ตอบ: `save` ต้องไม่เคยถูกเรียกด้วย argument ใดๆ"),
      ]},
      { h: L("2. A controller test with @WebMvcTest", "2. เทสต์ controller ด้วย @WebMvcTest") },
      { p: L(
        "Now we check the HTTP side: the right URL, JSON in and out, status codes, and validation. `@WebMvcTest` starts only the MVC parts (controllers, advice, Jackson, validation), not services or repositories, so we replace the service with `@MockitoBean`.",
        "ต่อไปตรวจฝั่ง HTTP: URL ถูก, JSON เข้าและออก, status code และ validation `@WebMvcTest` เปิดแค่ส่วนของ MVC (controller, advice, Jackson, validation) ไม่เปิด service หรือ repository เราจึงแทน service ด้วย `@MockitoBean`",
      )},
      { code: `// static imports: MockMvcRequestBuilders.*, MockMvcResultMatchers.*, Mockito.*
@WebMvcTest(UserController.class)
class UserControllerTest {
  @Autowired MockMvc mvc;                    // field injection is fine in tests
  @MockitoBean UserService service;          // a Mockito mock registered as a bean

  @Test
  void createReturns201() throws Exception {
    when(service.create(any())).thenReturn(new UserDto(42L, "Ada", "ada@example.com"));

    mvc.perform(post("/api/users")
            .contentType(MediaType.APPLICATION_JSON)
            .content("""
                {"name": "Ada", "email": "ada@example.com", "age": 36}
                """))
       .andExpect(status().isCreated())                               // 201
       .andExpect(header().string("Location", "/api/users/42"))
       .andExpect(jsonPath("$.id").value(42))                         // $ = the JSON root
       .andExpect(jsonPath("$.email").value("ada@example.com"));
  }

  @Test
  void invalidBodyReturns400() throws Exception {
    mvc.perform(post("/api/users")
            .contentType(MediaType.APPLICATION_JSON)
            .content("""
                {"name": "", "email": "nope", "age": 36}
                """))
       .andExpect(status().isBadRequest());

    verifyNoInteractions(service);           // validation stopped it before the controller ran
  }
}`, lang: "java" },
      { p: L(
        "`perform` builds a request and runs it through the real DispatcherServlet, filters and validation, all in memory. `jsonPath(\"$.email\")` reads a value from the response body: `$` is the root object, `$.items[0].name` would be the first item's name. The second test proves two things at once: invalid input gives 400, and the service was never called.",
        "`perform` สร้าง request แล้วส่งผ่าน DispatcherServlet, filter และ validation ของจริง ทั้งหมดอยู่ใน memory `jsonPath(\"$.email\")` อ่านค่าจาก body ของ response: `$` คือ object ราก ส่วน `$.items[0].name` คือชื่อของรายการแรก เทสต์ที่สองพิสูจน์สองอย่างพร้อมกัน: ข้อมูลผิดได้ 400 และ service ไม่เคยถูกเรียก",
      )},
      { warn: L(
        "`@MockBean` is the old name. It was deprecated in Spring Boot 3.4 in favour of `@MockitoBean` (from Spring Framework) and removed in Spring Boot 4. Old tutorials still use it; write `@MockitoBean`.",
        "`@MockBean` เป็นชื่อเก่า ถูก deprecate ใน Spring Boot 3.4 เพื่อใช้ `@MockitoBean` (จาก Spring Framework) แทน และถูกลบออกใน Spring Boot 4 tutorial เก่าๆ ยังใช้อยู่ ให้เขียน `@MockitoBean`",
      )},
      { warn: L(
        "If your app has Spring Security, `@WebMvcTest` loads it too, so requests without a user get 401 in tests. Add `spring-security-test` and annotate the test with `@WithMockUser(roles = \"ADMIN\")`, or send a token with `.with(jwt())`.",
        "ถ้าแอปมี Spring Security `@WebMvcTest` จะโหลดมันด้วย request ที่ไม่มีผู้ใช้จึงได้ 401 ในเทสต์ ให้เพิ่ม `spring-security-test` แล้วใส่ `@WithMockUser(roles = \"ADMIN\")` บนเทสต์ หรือส่ง token ด้วย `.with(jwt())`",
      )},
      { h: L("3. A repository test with @DataJpaTest", "3. เทสต์ repository ด้วย @DataJpaTest") },
      { p: L(
        "Mocks can't tell you whether your query is correct; only a real database can. `@DataJpaTest` starts JPA, Flyway and your repositories, and wraps each test in a transaction that is **rolled back** at the end, so tests don't see each other's data. Using Testcontainers gives you the same PostgreSQL as production.",
        "mock บอกไม่ได้ว่า query ของเราถูกไหม มีแต่ database จริงที่บอกได้ `@DataJpaTest` เปิด JPA, Flyway และ repository ของเรา และครอบแต่ละเทสต์ด้วย transaction ที่ถูก **rollback** ตอนจบ เทสต์จึงไม่เห็นข้อมูลของกันและกัน การใช้ Testcontainers ทำให้ได้ PostgreSQL ตัวเดียวกับ production",
      )},
      { code: `@DataJpaTest
@AutoConfigureTestDatabase(replace = AutoConfigureTestDatabase.Replace.NONE)  // use the container, not H2
@Testcontainers
class UserRepositoryTest {
  @Container @ServiceConnection
  static PostgreSQLContainer<?> db = new PostgreSQLContainer<>("postgres:17");

  @Autowired UserRepository users;

  @Test
  void findsByEmailIgnoringCase() {
    users.save(new User("Ada", "ada@example.com"));

    assertThat(users.findByEmailIgnoreCase("ADA@example.com")).isPresent();
    assertThat(users.findByEmailIgnoreCase("bo@example.com")).isEmpty();
  }   // rolled back here: the table is empty again for the next test
}`, lang: "java" },
      { h: L("4. A full test with @SpringBootTest", "4. เทสต์เต็มรูปแบบด้วย @SpringBootTest") },
      { p: L(
        "Finally, a few tests that start everything (controllers, services, repositories, security, a real database) and walk through a real flow. `@AutoConfigureMockMvc` gives you `MockMvc` connected to the full application.",
        "สุดท้าย เทสต์ไม่กี่ตัวที่เปิดทุกอย่าง (controller, service, repository, security, database จริง) แล้วเดินผ่าน flow จริง `@AutoConfigureMockMvc` ให้ `MockMvc` ที่ต่อกับแอปเต็มรูปแบบ",
      )},
      { code: `@SpringBootTest
@AutoConfigureMockMvc
@Testcontainers
class SignUpFlowTest {
  @Container @ServiceConnection
  static PostgreSQLContainer<?> db = new PostgreSQLContainer<>("postgres:17");

  @Autowired MockMvc mvc;

  @Test
  void signUpThenDuplicateIsRejected() throws Exception {
    String body = """
        {"name": "Ada", "email": "ada@example.com", "age": 36}
        """;
    mvc.perform(post("/api/users").contentType(MediaType.APPLICATION_JSON).content(body))
       .andExpect(status().isCreated());
    mvc.perform(post("/api/users").contentType(MediaType.APPLICATION_JSON).content(body))
       .andExpect(status().isConflict())                              // 409 from our advice
       .andExpect(jsonPath("$.detail").value("email already registered"));
  }
}`, lang: "java" },
      { warn: L(
        "Unlike `@DataJpaTest`, `@SpringBootTest` does **not** roll back. Rows saved by one test are still there in the next, so tests start to depend on their order. Clean up in an `@AfterEach` method (`repo.deleteAll()`), or use unique data (random emails) in each test.",
        "ต่างจาก `@DataJpaTest` ตรงที่ `@SpringBootTest` **ไม่** rollback แถวที่เทสต์หนึ่งบันทึกไว้ยังอยู่ในเทสต์ถัดไป เทสต์จึงเริ่มขึ้นกับลำดับการรัน ให้ล้างข้อมูลใน method `@AfterEach` (`repo.deleteAll()`) หรือใช้ข้อมูลที่ไม่ซ้ำ (อีเมลสุ่ม) ในแต่ละเทสต์",
      )},
      { h: L("Running the tests", "รันเทสต์") },
      { code: `$ ./mvnw test
...
[INFO] Tests run: 2, Failures: 0, Errors: 0, Skipped: 0 -- in com.shop.user.UserServiceTest
[INFO] Tests run: 2, Failures: 0, Errors: 0, Skipped: 0 -- in com.shop.user.UserControllerTest
[ERROR] Tests run: 1, Failures: 1 -- in com.shop.user.SignUpFlowTest
[ERROR]   signUpThenDuplicateIsRejected  Status expected:<409> but was:<500>
...
$ ./mvnw test -Dtest=UserServiceTest        # run one test class`, lang: "bash" },
      { p: L(
        "Read a failure like the one above as a clue: 'expected 409 but was 500' means the `ConflictException` was thrown but no handler mapped it, so it fell through to the default 500. The test pointed straight at the missing `@ExceptionHandler`.",
        "ให้อ่านความล้มเหลวแบบข้างบนเป็นเบาะแส 'expected 409 but was 500' แปลว่า `ConflictException` ถูก throw แต่ไม่มี handler แปลงมัน จึงตกไปที่ 500 ค่าเริ่มต้น เทสต์ชี้ตรงไปที่ `@ExceptionHandler` ที่ขาดไป",
      )},
      { tip: L(
        "Spring caches the application context between test classes that have the same configuration. Every different combination of `@MockitoBean` fields creates a new context, which takes seconds. Keep test setups similar, and prefer plain unit tests for logic.",
        "Spring cache application context ไว้ใช้ซ้ำระหว่าง class เทสต์ที่มี configuration เหมือนกัน การรวม field `@MockitoBean` ที่ต่างกันแต่ละแบบจะสร้าง context ใหม่ ซึ่งใช้เวลาหลายวินาที ให้ตั้งค่าเทสต์ให้คล้ายกัน และใช้ unit test ธรรมดากับ logic",
      )},
      { summary: [
        L("JUnit 5 runs, AssertJ asserts, Mockito fakes, MockMvc sends fake HTTP requests.", "JUnit 5 ใช้รัน AssertJ ใช้ตรวจ Mockito ใช้ปลอม และ MockMvc ใช้ส่ง HTTP request ปลอม"),
        L("Many unit tests (`@Mock` + `@InjectMocks`), some slices (`@WebMvcTest`, `@DataJpaTest`), few `@SpringBootTest`.", "unit test เยอะๆ (`@Mock` + `@InjectMocks`), slice บ้าง (`@WebMvcTest`, `@DataJpaTest`) และ `@SpringBootTest` ไม่กี่ตัว"),
        L("Use `@MockitoBean` (not the removed `@MockBean`) to replace beans in a Spring test.", "ใช้ `@MockitoBean` (ไม่ใช่ `@MockBean` ที่ถูกลบแล้ว) เพื่อแทน bean ในเทสต์ของ Spring"),
        L("`@DataJpaTest` rolls back each test; `@SpringBootTest` does not, so clean up.", "`@DataJpaTest` rollback ทุกเทสต์ แต่ `@SpringBootTest` ไม่ทำ จึงต้องล้างข้อมูลเอง"),
      ]},
    ],
  },
  {
    title: L("Popular libraries & calling other APIs", "Library ยอดนิยม และการเรียก API อื่น"),
    section: MORE,
    blocks: [
      { p: L(
        "Real Spring Boot projects use the same handful of libraries again and again. Knowing what each one is for, and being able to name them, makes you look experienced in interviews and saves you from writing boilerplate. This lesson also covers calling another service's REST API, which almost every backend does.",
        "โปรเจกต์ Spring Boot จริงใช้ library ชุดเดิมซ้ำแล้วซ้ำอีก การรู้ว่าแต่ละตัวมีไว้ทำอะไรและเรียกชื่อได้ ทำให้ดูมีประสบการณ์ตอนสัมภาษณ์และไม่ต้องเขียนโค้ดซ้ำซาก บทนี้ยังสอนการเรียก REST API ของ service อื่น ซึ่ง backend เกือบทุกตัวต้องทำ",
      )},
      { h: L("Calling other APIs with RestClient", "เรียก API อื่นด้วย RestClient") },
      { p: L(
        "`RestClient` (Spring 6.1+) is the modern, fluent HTTP client and replaces the old `RestTemplate`. Build one as a bean with the base URL, then chain the request. Jackson converts the JSON response into your record. Use `WebClient` only if your app is reactive.",
        "`RestClient` (Spring 6.1+) คือ HTTP client สมัยใหม่แบบต่อ method เป็นสาย และมาแทน `RestTemplate` แบบเก่า สร้างเป็น bean พร้อม base URL แล้วต่อ request เป็นสาย Jackson จะแปลง JSON response เป็น record ให้ ใช้ `WebClient` เฉพาะเมื่อแอปเป็นแบบ reactive",
      )},
      { code: `@Bean
RestClient payments(RestClient.Builder builder, @Value("\${payments.url}") String url) {
  return builder.baseUrl(url).build();
}

// in a service
Charge charge = payments.post()
    .uri("/charges")
    .header("Idempotency-Key", orderId)
    .body(new ChargeRequest(orderId, amount))
    .retrieve()
    .onStatus(HttpStatusCode::is4xxClientError, (req, res) -> {
      throw new PaymentRejected(res.getStatusCode());
    })
    .body(Charge.class);` },
      { p: L(
        "Read the chain top to bottom, like the `fetch` call you would write in Node.js. `post()` picks the method, `uri` is added to the base URL, `header` and `body` fill the request (the record is turned into JSON). `retrieve()` sends it. `onStatus` says what to do for 4xx answers; without it, any 4xx or 5xx throws a `RestClientResponseException`. The last `body(Charge.class)` reads the response JSON into a `Charge` record. The actual HTTP exchange looks like this:",
        "อ่านสายนี้จากบนลงล่าง เหมือนการเรียก `fetch` ที่เราเขียนใน Node.js `post()` เลือก method, `uri` ถูกต่อท้าย base URL, `header` และ `body` เติม request (record ถูกแปลงเป็น JSON) `retrieve()` ส่งมันออกไป `onStatus` บอกว่าจะทำอะไรกับคำตอบ 4xx ถ้าไม่ใส่ 4xx หรือ 5xx ใดๆ จะ throw `RestClientResponseException` ส่วน `body(Charge.class)` ตัวสุดท้ายอ่าน JSON ของ response เป็น record `Charge` การแลกเปลี่ยน HTTP จริงเป็นแบบนี้:",
      )},
      { code: `POST https://payments.example.com/charges
Idempotency-Key: A-1001
Content-Type: application/json

{"orderId": "A-1001", "amount": 1290}

HTTP/1.1 201 Created
{"id": "ch_93f", "status": "succeeded", "amount": 1290}

--> new Charge("ch_93f", "succeeded", 1290)`, lang: "text" },
      { warn: L(
        "Always set connect and read **timeouts** on HTTP clients. Without them, one slow downstream service ties up your threads until the whole app stops responding.",
        "ตั้ง **timeout** ของการเชื่อมต่อและการอ่านให้ HTTP client เสมอ ถ้าไม่ตั้ง service ปลายทางที่ช้าตัวเดียวจะยึด thread ไว้จนทั้งแอปไม่ตอบสนอง",
      )},
      { code: `@Bean
RestClient payments(RestClient.Builder builder, @Value("\${payments.url}") String url) {
  var factory = new SimpleClientHttpRequestFactory();
  factory.setConnectTimeout(Duration.ofSeconds(2));   // give up if we can't connect in 2 s
  factory.setReadTimeout(Duration.ofSeconds(5));      // give up if no answer within 5 s
  return builder.baseUrl(url).requestFactory(factory).build();
}`, lang: "java" },
      { tip: L(
        "The `Idempotency-Key` header in the example matters. If the request times out, you don't know whether the charge happened. Sending the same key again lets the payment provider recognise the retry and not charge twice. Retry only operations that are safe to repeat.",
        "header `Idempotency-Key` ในตัวอย่างสำคัญ ถ้า request timeout เราไม่รู้ว่าการตัดเงินเกิดขึ้นแล้วหรือยัง การส่ง key เดิมซ้ำทำให้ผู้ให้บริการชำระเงินรู้ว่าเป็นการลองใหม่และไม่ตัดเงินสองครั้ง ให้ retry เฉพาะ operation ที่ทำซ้ำได้อย่างปลอดภัย",
      )},
      { h: L("Less boilerplate", "ลดโค้ดซ้ำซาก") },
      { list: [
        L("**Lombok:** annotations that generate code at compile time. `@Getter` / `@Setter`, `@RequiredArgsConstructor` (a constructor for all `final` fields: perfect for injection), `@Builder`, `@Slf4j` (a `log` field). Avoid `@Data` on JPA entities: its `equals`/`hashCode` touch lazy relations.", "**Lombok:** annotation ที่สร้างโค้ดให้ตอน compile `@Getter` / `@Setter`, `@RequiredArgsConstructor` (constructor สำหรับทุก field ที่เป็น `final` เหมาะกับการ inject), `@Builder`, `@Slf4j` (field ชื่อ `log`) เลี่ยง `@Data` บน JPA entity เพราะ `equals`/`hashCode` ของมันแตะ relation แบบ lazy"),
        L("**MapStruct:** generates entity ↔ DTO mapping code from an interface, so you don't hand-write `dto.setName(entity.getName())` for every field.", "**MapStruct:** สร้างโค้ดแปลง entity ↔ DTO จาก interface ไม่ต้องเขียน `dto.setName(entity.getName())` เองทุก field"),
      ]},
      { code: `@Service
@RequiredArgsConstructor          // Lombok writes the constructor
@Slf4j                            // Lombok adds: private static final Logger log
public class OrderService {
  private final OrderRepository repo;
  private final OrderMapper mapper;

  public OrderDto find(Long id) {
    log.info("loading order {}", id);
    return mapper.toDto(repo.findById(id).orElseThrow());
  }
}

@Mapper(componentModel = "spring")   // MapStruct generates the implementation
public interface OrderMapper {
  OrderDto toDto(Order order);
}` },
      { p: L(
        "Neither library is magic at runtime. Both run during **compilation** (they are annotation processors) and write normal Java code that you could have written yourself. For the class above, Lombok writes roughly this:",
        "ทั้งสอง library ไม่ใช่เวทมนตร์ตอน runtime ทั้งคู่ทำงานตอน **compile** (เป็น annotation processor) และเขียนโค้ด Java ธรรมดาที่เราเขียนเองก็ได้ สำหรับ class ข้างบน Lombok เขียนให้ประมาณนี้:",
      )},
      { code: `public class OrderService {
  private static final org.slf4j.Logger log = org.slf4j.LoggerFactory.getLogger(OrderService.class);
  private final OrderRepository repo;
  private final OrderMapper mapper;

  public OrderService(OrderRepository repo, OrderMapper mapper) {   // from @RequiredArgsConstructor
    this.repo = repo;
    this.mapper = mapper;
  }
  // ... your methods ...
}

// and MapStruct writes a class like:
@Component
public class OrderMapperImpl implements OrderMapper {
  public OrderDto toDto(Order order) {
    if (order == null) return null;
    return new OrderDto(order.getId(), order.getTotal());   // matched by property name
  }
}`, lang: "java" },
      { warn: L(
        "If Lombok or MapStruct 'does nothing' (the IDE says the constructor or `log` doesn't exist), annotation processing is not set up. Add them through start.spring.io, which configures the Maven compiler plugin for you, and turn on annotation processing in your IDE.",
        "ถ้า Lombok หรือ MapStruct 'ไม่ทำอะไร' (IDE บอกว่าไม่มี constructor หรือ `log`) แปลว่ายังไม่ได้ตั้งค่า annotation processing ให้เพิ่มพวกมันผ่าน start.spring.io ซึ่งตั้งค่า Maven compiler plugin ให้ และเปิด annotation processing ใน IDE",
      )},
      { h: L("Data", "Data") },
      { list: [
        L("**Flyway** or **Liquibase:** versioned database migrations.", "**Flyway** หรือ **Liquibase:** migration ของ database ที่มี version"),
        L("**HikariCP:** the default connection pool (already included).", "**HikariCP:** connection pool เริ่มต้น (มีมาให้แล้ว)"),
        L("**Spring Data Redis** + `@Cacheable`: caching and fast key-value storage.", "**Spring Data Redis** + `@Cacheable`: cache และที่เก็บ key-value ที่เร็ว"),
        L("**Spring Data MongoDB**, **Spring for Apache Kafka**, **Spring AMQP** (RabbitMQ): other stores and messaging.", "**Spring Data MongoDB**, **Spring for Apache Kafka**, **Spring AMQP** (RabbitMQ): ที่เก็บข้อมูลแบบอื่นและการส่ง message"),
      ]},
      { h: L("API and operations", "API และการดูแลระบบ") },
      { list: [
        L("**springdoc-openapi:** generates an OpenAPI spec and a Swagger UI at `/swagger-ui.html` from your controllers.", "**springdoc-openapi:** สร้าง OpenAPI spec และ Swagger UI ที่ `/swagger-ui.html` จาก controller ของเรา"),
        L("**Jackson:** JSON conversion (included with the web starter); `@JsonIgnore`, `@JsonProperty` tweak the output.", "**Jackson:** แปลง JSON (มากับ web starter) ใช้ `@JsonIgnore`, `@JsonProperty` ปรับผลลัพธ์"),
        L("**Actuator:** `/actuator/health`, metrics and info endpoints for monitoring and Kubernetes probes.", "**Actuator:** endpoint `/actuator/health`, metric และ info สำหรับ monitoring และ probe ของ Kubernetes"),
        L("**Micrometer:** metrics in Prometheus format; tracing with OpenTelemetry.", "**Micrometer:** metric ในรูปแบบ Prometheus และ tracing ด้วย OpenTelemetry"),
        L("**Resilience4j:** retries, circuit breakers and rate limiters around calls to other services.", "**Resilience4j:** retry, circuit breaker และ rate limiter รอบการเรียก service อื่น"),
      ]},
      { h: L("Testing", "การทดสอบ") },
      { list: [
        L("**JUnit 5**, **Mockito**, **AssertJ:** the standard trio (all in `spring-boot-starter-test`).", "**JUnit 5**, **Mockito**, **AssertJ:** สามตัวมาตรฐาน (อยู่ใน `spring-boot-starter-test` ทั้งหมด)"),
        L("**Testcontainers:** start a real PostgreSQL (or Kafka, Redis) in Docker for integration tests, instead of an in-memory H2 that behaves differently.", "**Testcontainers:** เปิด PostgreSQL (หรือ Kafka, Redis) ตัวจริงใน Docker สำหรับ integration test แทน H2 ในหน่วยความจำที่ทำงานต่างออกไป"),
        L("**WireMock:** fake an external HTTP API in tests.", "**WireMock:** จำลอง HTTP API ภายนอกในเทสต์"),
      ]},
      { code: `@SpringBootTest
@Testcontainers
class OrderFlowTest {
  @Container
  @ServiceConnection                  // Boot reads the container's URL and credentials
  static PostgreSQLContainer<?> db = new PostgreSQLContainer<>("postgres:17");

  @Autowired OrderService service;

  @Test
  void createsAnOrder() {
    assertThat(service.create(sampleOrder()).id()).isNotNull();
  }
}` },
      { summary: [
        L("`RestClient` for outgoing HTTP calls; always set timeouts.", "ใช้ `RestClient` เรียก HTTP ออกไปข้างนอก และตั้ง timeout เสมอ"),
        L("Lombok (`@RequiredArgsConstructor`, `@Slf4j`) and MapStruct remove boilerplate.", "Lombok (`@RequiredArgsConstructor`, `@Slf4j`) และ MapStruct ลดโค้ดซ้ำซาก"),
        L("Flyway, springdoc-openapi, Actuator and Resilience4j appear in most production services.", "Flyway, springdoc-openapi, Actuator และ Resilience4j อยู่ใน service production ส่วนใหญ่"),
        L("Test with JUnit 5 + Mockito + AssertJ, and Testcontainers for a real database.", "ทดสอบด้วย JUnit 5 + Mockito + AssertJ และ Testcontainers สำหรับ database จริง"),
      ]},
    ],
  },
];
