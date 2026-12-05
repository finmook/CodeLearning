import { L, type Lesson } from "../types";

export const lessons: Lesson[] = [
  {
    title: L("Java essentials for interviews", "Java ที่จำเป็นสำหรับสัมภาษณ์"),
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
    title: L("Beans & dependency injection", "Bean และ dependency injection"),
    blocks: [
      { p: L(
        "The core idea of Spring is **inversion of control**. Your classes don't create the things they depend on (`new OrderRepository()`). Instead, Spring creates one instance of each component, called a **bean**, and passes them in where they're needed. This is **dependency injection**. It makes classes easier to test and swap, and it is the first thing interviewers ask about Spring.",
        "แนวคิดหลักของ Spring คือ **inversion of control** class ของเราไม่ได้สร้างสิ่งที่ตัวเองต้องใช้เอง (`new OrderRepository()`) แต่ Spring สร้าง instance ของแต่ละ component ไว้ ซึ่งเรียกว่า **bean** แล้วส่งเข้าไปในจุดที่ต้องการ นี่คือ **dependency injection** ทำให้ class ทดสอบและสลับได้ง่ายขึ้น และเป็นสิ่งแรกที่ผู้สัมภาษณ์ถามเกี่ยวกับ Spring",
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
      { summary: [
        L("Spring creates beans and injects them: inversion of control.", "Spring สร้าง bean แล้ว inject ให้ นี่คือ inversion of control"),
        L("`@SpringBootApplication` = configuration + auto-configuration + component scan below its package.", "`@SpringBootApplication` = configuration + auto-configuration + component scan ใต้ package ของมัน"),
        L("Prefer constructor injection with `final` fields; use `@Bean` for library classes.", "ใช้ constructor injection กับ field ที่เป็น `final` และใช้ `@Bean` กับ class ของ library"),
        L("Beans are singletons: keep them stateless.", "bean เป็น singleton จึงต้องไม่มี state"),
      ]},
    ],
  },
  {
    title: L("The annotations you'll use every day", "Annotation ที่ใช้ทุกวัน"),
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
      { warn: L(
        "Without `@Valid`, the annotations on the record do nothing. This is a common reason validation 'doesn't work'.",
        "ถ้าไม่ใส่ `@Valid` annotation บน record จะไม่มีผลอะไรเลย เป็นเหตุผลที่พบบ่อยว่าทำไม validation 'ไม่ทำงาน'",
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
    return Map.of("error", "validation failed");
  }
}` },
      { tip: L(
        "Return DTOs (records shaped for the API), not JPA entities. Entities expose internal fields and can trigger lazy-loading errors or infinite JSON loops through bidirectional relations.",
        "ให้คืน DTO (record ที่ออกแบบมาสำหรับ API) ไม่ใช่ JPA entity เพราะ entity เปิดเผย field ภายใน และอาจเกิด error จาก lazy loading หรือ JSON วนไม่รู้จบจาก relation สองทิศทาง",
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
    title: L("Connecting to a database", "การเชื่อมต่อ database"),
    blocks: [
      { p: L(
        "Before JPA can do anything, the app needs a working connection: a driver, a URL, credentials, a connection pool and a schema. Spring Boot sets most of this up from a few properties. This lesson goes from an empty project to a running PostgreSQL connection with versioned migrations.",
        "ก่อนที่ JPA จะทำอะไรได้ แอปต้องมี connection ที่ใช้งานได้: driver, URL, credential, connection pool และ schema Spring Boot ตั้งค่าส่วนใหญ่ให้จาก property ไม่กี่ตัว บทนี้ไปจากโปรเจกต์ว่างเปล่าจนถึง connection ของ PostgreSQL ที่ทำงานได้ พร้อม migration ที่มี version",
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
    blocks: [
      { p: L(
        "Spring Data JPA lets you work with database rows as Java objects. You describe tables as **entities**, declare a **repository interface**, and Spring writes the implementation, including queries generated from method names. It saves a lot of code, but it also hides SQL, so you need to know where performance traps like **N+1** come from. This lesson covers entities, repositories, transactions and testing.",
        "Spring Data JPA ให้เราทำงานกับแถวใน database ในรูปของ object Java เราอธิบายตารางเป็น **entity** ประกาศ **repository interface** แล้ว Spring เขียน implementation ให้ รวมถึง query ที่สร้างจากชื่อ method ช่วยลดโค้ดได้มาก แต่ก็ซ่อน SQL ไว้ด้วย จึงต้องรู้ว่ากับดักด้าน performance อย่าง **N+1** มาจากไหน บทนี้สอน entity, repository, transaction และการทดสอบ",
      )},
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
      { tip: L(
        "Make `@ManyToOne` relations `LAZY` (the default is EAGER). Eager loading fetches related rows even when you don't need them.",
        "ตั้ง relation `@ManyToOne` เป็น `LAZY` (ค่าเริ่มต้นเป็น EAGER) เพราะการโหลดแบบ eager จะดึงแถวที่เกี่ยวข้องมาแม้ไม่ได้ใช้",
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
      { h: L("The N+1 problem", "ปัญหา N+1") },
      { p: L(
        "Load 50 orders, then loop and read `order.getLines()` on each one. With lazy loading, JPA runs **1** query for the orders plus **50** more, one per order, for the lines. That's N+1 queries. The fix is to load what you need in one query, using `join fetch` (as in `findWithLines` above) or `@EntityGraph`.",
        "โหลด order มา 50 ตัวแล้ววนอ่าน `order.getLines()` ทีละตัว เมื่อใช้ lazy loading, JPA จะรัน query **1** ครั้งสำหรับ order และอีก **50** ครั้ง ครั้งละ order สำหรับ lines รวมเป็น N+1 query วิธีแก้คือโหลดสิ่งที่ต้องการใน query เดียว ด้วย `join fetch` (แบบ `findWithLines` ข้างบน) หรือ `@EntityGraph`",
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
    title: L("Authentication with Spring Security", "Authentication ด้วย Spring Security"),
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
    title: L("Popular libraries & calling other APIs", "Library ยอดนิยม และการเรียก API อื่น"),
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
      { warn: L(
        "Always set connect and read **timeouts** on HTTP clients. Without them, one slow downstream service ties up your threads until the whole app stops responding.",
        "ตั้ง **timeout** ของการเชื่อมต่อและการอ่านให้ HTTP client เสมอ ถ้าไม่ตั้ง service ปลายทางที่ช้าตัวเดียวจะยึด thread ไว้จนทั้งแอปไม่ตอบสนอง",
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
