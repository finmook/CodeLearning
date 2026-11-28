import { L, type Stack } from "./types";

export const springboot: Stack = {
  id: "springboot",
  name: "Spring Boot",
  group: "backend",
  lang: "java",
  tagline: L("Java services, wired by annotations", "service ภาษา Java ที่ต่อกันด้วย annotation"),
  blurb: L(
    "Starts with the Java you need for coding rounds, then covers how Spring wires beans together, how to build REST endpoints and how JPA talks to the database.",
    "เริ่มจาก Java ที่ต้องใช้ในรอบเขียนโค้ด แล้วต่อด้วยวิธีที่ Spring ต่อ bean เข้าด้วยกัน การสร้าง REST endpoint และการที่ JPA คุยกับ database",
  ),
  lessons: [
    {
      title: L("Java essentials for interviews", "Java ที่จำเป็นสำหรับสัมภาษณ์"),
      blocks: [
        { code: `int n = 5; long big = 1L << 40; double d = 3.14;
boolean ok = true; char c = 'a';
String s = "hello";
var list = new ArrayList<Integer>();       // local type inference (Java 10+)

int[] arr = new int[n];
int[][] grid = new int[3][4];
Arrays.sort(arr);
Arrays.fill(arr, -1);

List<Integer> xs = new ArrayList<>(List.of(3, 1, 2));
xs.add(4); xs.get(0); xs.size(); Collections.sort(xs);

Map<String, Integer> count = new HashMap<>();
count.put("a", count.getOrDefault("a", 0) + 1);
count.merge("b", 1, Integer::sum);         // the same, shorter
Set<Integer> seen = new HashSet<>();

Deque<Integer> stack = new ArrayDeque<>(); stack.push(1); stack.pop();
Queue<Integer> q = new ArrayDeque<>(); q.offer(1); q.poll();
PriorityQueue<Integer> maxHeap = new PriorityQueue<>(Comparator.reverseOrder());` },
        { warn: L(
          "Compare Strings and boxed `Integer` objects with `.equals()`. `==` compares references, and `Integer` caches only -128..127, so `==` can look right in tests and fail later.",
          "เทียบ String และ `Integer` (แบบ object) ด้วย `.equals()` เพราะ `==` เทียบ reference และ `Integer` cache แค่ค่า -128..127 ทำให้ `==` ดูเหมือนถูกตอนทดสอบแต่พังทีหลัง",
        )},
        { code: `StringBuilder sb = new StringBuilder();
for (char ch : s.toCharArray()) sb.append(Character.toUpperCase(ch));
sb.reverse().toString();
s.charAt(0); s.substring(1, 3); s.length();   // arrays use .length, Strings use .length()

record Point(int x, int y) {}                 // immutable data class (Java 16+)` },
      ],
    },
    {
      title: L("Lambdas, streams & Optional", "Lambda, stream และ Optional"),
      blocks: [
        { code: `List<String> names = users.stream()
    .filter(u -> u.age() >= 18)
    .sorted(Comparator.comparing(User::name))
    .map(User::name)
    .toList();                                  // Java 16+

Map<String, List<User>> byCity = users.stream()
    .collect(Collectors.groupingBy(User::city));

int total = orders.stream().mapToInt(Order::amount).sum();
boolean anyAdmin = users.stream().anyMatch(User::isAdmin);` },
        { code: `Optional<User> found = repo.findById(id);
String name = found.map(User::name).orElse("anonymous");
User u = found.orElseThrow(() -> new NotFoundException(id));` },
        { tip: L(
          "Streams are lazy: nothing runs until a terminal operation such as `toList`, `collect`, `count` or `forEach`.",
          "stream เป็นแบบ lazy จะไม่ทำงานจนกว่าจะมี terminal operation เช่น `toList`, `collect`, `count`, `forEach`",
        )},
      ],
    },
    {
      title: L("Beans & dependency injection", "Bean และ dependency injection"),
      blocks: [
        { p: L(
          "Spring creates and manages objects called **beans**, and hands each class the beans it depends on. Prefer **constructor injection**: dependencies can be `final`, and tests can pass in fakes without Spring.",
          "Spring สร้างและดูแล object ที่เรียกว่า **bean** แล้วส่ง bean ที่แต่ละ class ต้องใช้ให้ ควรใช้ **constructor injection** เพราะทำให้ dependency เป็น `final` ได้ และตอนเขียนเทสต์ส่งของปลอมเข้าไปได้โดยไม่ต้องใช้ Spring",
        )},
        { code: `@SpringBootApplication            // = @Configuration + @EnableAutoConfiguration + @ComponentScan
public class App {
  public static void main(String[] args) { SpringApplication.run(App.class, args); }
}

@Service
public class OrderService {
  private final OrderRepository repo;
  private final PaymentClient payments;

  // with a single constructor, @Autowired is optional
  public OrderService(OrderRepository repo, PaymentClient payments) {
    this.repo = repo;
    this.payments = payments;
  }
}

@Configuration
class HttpConfig {
  @Bean RestClient restClient() { return RestClient.create("https://api.example.com"); }
}` },
        { list: [
          L("`@Component` is a generic bean. `@Service`, `@Repository` and `@Controller` are specialised versions; `@Repository` also translates database exceptions.", "`@Component` คือ bean ทั่วไป ส่วน `@Service`, `@Repository`, `@Controller` เป็นแบบเฉพาะทาง และ `@Repository` ยังแปลง exception ของ database ให้ด้วย"),
          L("The default scope is **singleton**: one instance per application, so do not keep request state in fields.", "scope เริ่มต้นคือ **singleton** มี instance เดียวทั้ง app จึงห้ามเก็บ state ของ request ไว้ใน field"),
          L("`@Value(\"${app.name}\")` or `@ConfigurationProperties` read values from `application.yml`.", "`@Value(\"${app.name}\")` หรือ `@ConfigurationProperties` ใช้อ่านค่าจาก `application.yml`"),
        ]},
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
      ],
    },
    {
      title: L("REST controllers & validation", "REST controller และการ validate"),
      blocks: [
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

  @PostMapping
  public ResponseEntity<UserDto> create(@Valid @RequestBody CreateUser body) {
    UserDto created = service.create(body);
    return ResponseEntity.created(URI.create("/api/users/" + created.id())).body(created);
  }

  @DeleteMapping("/{id}")
  @ResponseStatus(HttpStatus.NO_CONTENT)
  public void delete(@PathVariable Long id) { service.delete(id); }
}

public record CreateUser(@NotBlank String name, @Email String email, @Min(0) int age) {}` },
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
      ],
    },
    {
      title: L("Spring Data JPA", "Spring Data JPA"),
      blocks: [
        { code: `@Entity
@Table(name = "orders")
public class Order {
  @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;

  @Column(nullable = false)
  private BigDecimal total;

  @ManyToOne(fetch = FetchType.LAZY)
  @JoinColumn(name = "customer_id")
  private Customer customer;

  @OneToMany(mappedBy = "order", cascade = CascadeType.ALL, orphanRemoval = true)
  private List<OrderLine> lines = new ArrayList<>();

  protected Order() {}       // JPA needs a no-arg constructor
}

public interface OrderRepository extends JpaRepository<Order, Long> {
  List<Order> findByCustomerEmailOrderByIdDesc(String email);   // derived query
  Optional<Order> findFirstByStatus(Status status);

  @Query("select o from Order o join fetch o.lines where o.id = :id")
  Optional<Order> findWithLines(@Param("id") Long id);           // avoids N+1
}` },
        { code: `@Service
public class CheckoutService {
  @Transactional                         // commits on success, rolls back on RuntimeException
  public Order checkout(Long cartId) { ... }

  @Transactional(readOnly = true)
  public Page<Order> list(Pageable pageable) { return repo.findAll(pageable); }
}` },
        { warn: L(
          "`@Transactional` works through a proxy. Calling an annotated method from **another method in the same class** skips the proxy, so no transaction is started.",
          "`@Transactional` ทำงานผ่าน proxy การเรียก method ที่มี annotation จาก **method อื่นใน class เดียวกัน** จะไม่ผ่าน proxy จึงไม่มี transaction เกิดขึ้น",
        )},
        { h: L("Testing", "การทดสอบ") },
        { code: `@WebMvcTest(UserController.class)   // web layer only
class UserControllerTest {
  @Autowired MockMvc mvc;
  @MockitoBean UserService service;  // Spring Boot 3.4+ (was @MockBean)

  @Test void returns404() throws Exception {
    when(service.find(9L)).thenThrow(new NotFoundException(9L));
    mvc.perform(get("/api/users/9")).andExpect(status().isNotFound());
  }
}
// @SpringBootTest  -> full context  |  @DataJpaTest -> repositories only` },
      ],
    },
  ],
  quiz: [
    { type: "mcq", q: L("How should you compare two Java Strings for equal text?", "ควรเปรียบเทียบข้อความใน String ของ Java อย่างไร?"),
      options: ["`a == b`", "`a.equals(b)`", "`a === b`", "`a.compareTo(b) == 1`"], answer: 1,
      explain: L("`==` compares object references.", "`==` เปรียบเทียบ reference ของ object") },
    { type: "fill", q: L("Increment a counter in a HashMap.", "เพิ่มค่าตัวนับใน HashMap"), lang: "java", code: `map.put(k, map.____(k, 0) + 1);`, answer: ["getOrDefault"],
      explain: L("`getOrDefault` avoids a NullPointerException on missing keys. `merge(k, 1, Integer::sum)` also works.", "`getOrDefault` ป้องกัน NullPointerException เมื่อไม่มี key หรือใช้ `merge(k, 1, Integer::sum)` ก็ได้") },
    { type: "mcq", q: L("Which injection style is recommended?", "การ inject แบบไหนที่แนะนำ?"),
      options: [L("Field `@Autowired`", "`@Autowired` ที่ field"), L("Constructor injection", "inject ผ่าน constructor"), L("Setter injection everywhere", "setter injection ทุกที่"), L("Static fields", "static field")], answer: 1,
      explain: L("Constructor injection makes dependencies explicit, `final` and easy to test.", "ทำให้ dependency ชัดเจน เป็น `final` ได้ และทดสอบง่าย") },
    { type: "mcq", q: L("What is the default bean scope?", "scope เริ่มต้นของ bean คืออะไร?"),
      options: ["prototype", "request", "singleton", "session"], answer: 2,
      explain: L("One shared instance per application context.", "มี instance เดียวใช้ร่วมกันต่อ application context") },
    { type: "fill", q: L("Bind `/users/{id}` to a method parameter.", "ผูก `/users/{id}` เข้ากับ parameter"), lang: "java", code: `public User get(@____ Long id)`, answer: ["PathVariable"],
      explain: L("`@PathVariable` reads URI template variables. `@RequestParam` reads the query string.", "`@PathVariable` อ่านตัวแปรใน URI ส่วน `@RequestParam` อ่าน query string") },
    { type: "mcq", q: L("What triggers validation of a `@RequestBody`?", "อะไรทำให้ `@RequestBody` ถูก validate?"),
      options: ["`@Valid`", "`@Validated` on the entity", "`@NotNull` alone", "`@Check`"], answer: 0,
      explain: L("Constraints such as `@NotBlank` only run when the parameter is marked `@Valid`.", "constraint อย่าง `@NotBlank` จะทำงานเมื่อ parameter มี `@Valid` เท่านั้น") },
    { type: "mcq", q: L("Method `a()` calls `this.b()`, and `b()` is `@Transactional`. What happens?", "method `a()` เรียก `this.b()` ซึ่งมี `@Transactional` เกิดอะไรขึ้น?"),
      options: [L("A new transaction starts", "เริ่ม transaction ใหม่"), L("No transaction: the call bypasses the proxy", "ไม่มี transaction เพราะการเรียกไม่ผ่าน proxy"), L("Compile error", "compile error"), L("Deadlock", "deadlock")], answer: 1,
      explain: L("Self-invocation skips Spring's AOP proxy.", "การเรียก method ในตัวเองข้าม AOP proxy ของ Spring") },
    { type: "mcq", q: L("What does `findByEmailAndActiveTrue(String email)` in a JpaRepository do?", "`findByEmailAndActiveTrue(String email)` ใน JpaRepository ทำอะไร?"),
      options: [L("Nothing until you implement it", "ไม่ทำอะไรจนกว่าจะเขียน implementation"), L("Spring derives the query from the method name", "Spring สร้าง query จากชื่อ method ให้"), L("Throws at startup", "throw ตอน startup"), L("Needs @Query", "ต้องมี @Query")], answer: 1,
      explain: L("Derived queries are parsed from the method name.", "derived query ถูกแปลงมาจากชื่อ method") },
    { type: "mcq", q: L("Loading 100 orders, then touching each `order.getLines()` lazily, causes…", "โหลด order 100 ตัวแล้วเรียก `order.getLines()` แบบ lazy ทีละตัว ทำให้เกิด…"),
      options: [L("1 query", "1 query"), L("The N+1 query problem", "ปัญหา N+1 query"), L("A compile error", "compile error"), L("Nothing", "ไม่มีอะไร")], answer: 1,
      explain: L("Fix it with `join fetch`, `@EntityGraph` or batch fetching.", "แก้ด้วย `join fetch`, `@EntityGraph` หรือ batch fetching") },
  ],
  cheat: [
    { title: L("Java collections", "Java collection"), rows: [
      ["List<T> l = new ArrayList<>(); l.add(x); l.get(i)", L("Dynamic array", "dynamic array")],
      ["Map<K,V> m = new HashMap<>(); m.getOrDefault(k, 0)", L("Hash map", "hash map")],
      ["m.computeIfAbsent(k, x -> new ArrayList<>()).add(v)", L("Group by key", "จัดกลุ่มตาม key")],
      ["Deque<T> st = new ArrayDeque<>(); push / pop / peek", L("Stack", "stack")],
      ["Queue<T> q = new ArrayDeque<>(); offer / poll", L("Queue", "queue")],
      ["new PriorityQueue<>((a, b) -> b - a)", L("Max-heap", "max-heap")],
      ["Arrays.sort(a); Arrays.asList(..); List.of(..)", L("Utilities", "utility")],
    ]},
    { title: L("Java syntax", "Java syntax"), rows: [
      ["record P(int x, int y) {}", L("Immutable data class", "data class ที่แก้ไขไม่ได้")],
      ["for (int x : arr) {}", L("Enhanced for", "for-each")],
      ["switch (x) { case 1 -> a(); default -> b(); }", L("Arrow switch", "switch แบบลูกศร")],
      ["a.equals(b), Objects.equals(a, b)", L("Value equality", "เทียบค่า")],
      ["new StringBuilder().append(c).reverse()", L("Build strings", "ต่อ string")],
      ["Integer.MAX_VALUE, Math.max(a, b)", L("Limits and maths", "ค่าสูงสุด และคณิตศาสตร์")],
    ]},
    { title: L("Spring core", "Spring core"), rows: [
      ["@SpringBootApplication", L("Entry point with auto-config and component scan", "จุดเริ่มต้น + auto-config + scan")],
      ["@Component @Service @Repository @Controller", L("Stereotype beans", "bean แต่ละประเภท")],
      ["@Configuration + @Bean", L("Declare beans manually", "ประกาศ bean เอง")],
      ["constructor(final Dep dep)", L("Constructor injection", "inject ผ่าน constructor")],
      ["@Value(\"${key:default}\")", L("Read a config value", "อ่านค่า config")],
      ["@Profile(\"dev\")  spring.profiles.active", L("Per-environment beans", "bean ตาม environment")],
    ]},
    { title: L("Web layer", "Web layer"), rows: [
      ["@RestController @RequestMapping(\"/api\")", L("JSON controller", "controller ที่ตอบ JSON")],
      ["@GetMapping @PostMapping @PutMapping @DeleteMapping", L("HTTP verbs", "HTTP method")],
      ["@PathVariable @RequestParam @RequestBody", L("Inputs", "ข้อมูลที่รับเข้า")],
      ["ResponseEntity.status(201).body(x)", L("Custom response", "กำหนด response เอง")],
      ["@Valid + @NotBlank @Email @Size @Min", L("Bean validation", "validate ข้อมูล")],
      ["@RestControllerAdvice + @ExceptionHandler", L("Global error mapping", "จัดการ error รวมศูนย์")],
    ]},
    { title: L("Data JPA", "Data JPA"), rows: [
      ["@Entity @Id @GeneratedValue", L("Entity basics", "พื้นฐานของ entity")],
      ["@ManyToOne(fetch = LAZY) @JoinColumn", L("Many-to-one (owns the FK)", "many-to-one (เก็บ FK)")],
      ["@OneToMany(mappedBy = \"order\")", L("Inverse side", "ฝั่งตรงข้าม")],
      ["interface R extends JpaRepository<E, Long>", L("CRUD for free", "ได้ CRUD มาฟรี")],
      ["findByNameContainingIgnoreCase(String n)", L("Derived query", "derived query")],
      ["@Query(\"select ... join fetch ...\")", L("JPQL; fixes N+1", "JPQL แก้ N+1")],
      ["@Transactional(readOnly = true)", L("Transaction boundary", "ขอบเขตของ transaction")],
    ]},
  ],
};
