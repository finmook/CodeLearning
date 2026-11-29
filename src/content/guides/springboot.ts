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
];
