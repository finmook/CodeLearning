import { L, type Stack } from "./types";
import { lessons } from "./guides/golang";

export const golang: Stack = {
  id: "golang",
  name: "Go",
  group: "backend",
  lang: "go",
  tagline: L("Small language, built-in concurrency", "ภาษาเล็กๆ ที่มี concurrency ในตัว"),
  blurb: L(
    "Go favours explicitness: errors are values, interfaces are satisfied implicitly, and concurrency is built in with goroutines and channels. Learn the language first, then build a real JSON API with only the standard library: net/http routing, JSON, middleware, context and timeouts, database/sql, and tests with httptest.",
    "Go เน้นความชัดเจน: error เป็นค่าธรรมดา, interface ถูก implement โดยอัตโนมัติ และมี concurrency ในตัวผ่าน goroutine และ channel เรียนตัวภาษาก่อน แล้วสร้าง JSON API จริงด้วย standard library อย่างเดียว: routing ด้วย net/http, JSON, middleware, context และ timeout, database/sql และการ test ด้วย httptest",
  ),
  lessons,
  quiz: [
    { type: "mcq", q: L("Why must you write `s = append(s, x)`?", "ทำไมต้องเขียน `s = append(s, x)`?"),
      options: [L("Style only", "แค่ style"), L("append may return a new backing array", "append อาจคืน array ใหม่"), L("append is async", "append เป็น async"), L("It is a compile rule for maps", "เป็นกฎของ map")], answer: 1,
      explain: L("When capacity runs out, append allocates a new array and returns a slice pointing to it.", "เมื่อ capacity ไม่พอ append จะจอง array ใหม่และคืน slice ที่ชี้ไปที่นั่น") },
    { type: "fill", q: L("Check whether a map key exists.", "เช็กว่ามี key ใน map หรือไม่"), lang: "go", code: `v, ____ := m["k"]`, answer: ["ok"],
      explain: L("The comma-ok idiom: `ok` is false when the key is missing.", "idiom แบบ comma-ok: `ok` เป็น false เมื่อไม่มี key") },
    { type: "mcq", q: L("What does `len(\"héllo\")` return?", "`len(\"héllo\")` ได้ค่าเท่าไร?"),
      options: ["5", "6", "4", L("A compile error", "compile error")], answer: 1,
      explain: L("len counts bytes, and 'é' is 2 bytes in UTF-8. Use `utf8.RuneCountInString` to count characters.", "len นับ byte และ 'é' ใช้ 2 byte ใน UTF-8 ถ้าจะนับตัวอักษรให้ใช้ `utf8.RuneCountInString`") },
    { type: "mcq", q: L("How does a type implement an interface in Go?", "type implement interface ใน Go อย่างไร?"),
      options: [L("With the `implements` keyword", "ใช้คำว่า `implements`"), L("Through embedding only", "ผ่านการ embed เท่านั้น"), L("With an annotation", "ใช้ annotation"), L("Implicitly, by having the methods", "อัตโนมัติ เมื่อมี method ครบ")], answer: 3,
      explain: L("Structural typing: if the method set matches, it satisfies the interface.", "structural typing: ถ้ามี method ตรงกันก็ถือว่า implement แล้ว") },
    { type: "fill", q: L("Wrap an error so `errors.Is` still matches it.", "wrap error ให้ `errors.Is` ยังจับได้"), lang: "go", code: `fmt.Errorf("load: ____", err)`, answer: ["%w"],
      explain: L("`%w` keeps the error chain. `%v` flattens it into text.", "`%w` เก็บสายของ error ไว้ ส่วน `%v` แปลงเป็นข้อความธรรมดา") },
    { type: "mcq", q: L("What happens when you send on a closed channel?", "ส่งค่าเข้า channel ที่ปิดแล้วจะเกิดอะไร?"),
      options: [L("Nothing", "ไม่เกิดอะไร"), L("It blocks forever", "ค้างตลอดไป"), "panic", L("It returns false", "คืนค่า false")], answer: 2,
      explain: L("Only the sender should close a channel, and only once.", "ผู้ส่งเท่านั้นที่ควรปิด channel และปิดได้ครั้งเดียว") },
    { type: "mcq", q: L("A method that modifies the struct needs…", "method ที่แก้ค่าใน struct ต้องใช้…"),
      options: [L("A value receiver", "value receiver"), L("A pointer receiver `(u *User)`", "pointer receiver `(u *User)`"), L("A global variable", "ตัวแปร global"), L("Generics", "generic")], answer: 1,
      explain: L("A value receiver works on a copy.", "value receiver ทำงานกับสำเนา") },
    { type: "mcq", q: L("Which flag detects data races in tests?", "flag ไหนตรวจหา data race ตอนรัน test?"),
      options: ["`-v`", "`-cover`", "`-bench`", "`-race`"], answer: 3,
      explain: L("`go test -race` instruments memory accesses to find unsynchronised use.", "`go test -race` ติดตามการเข้าถึง memory เพื่อหาการใช้งานที่ไม่ได้ sync") },

    // Basics
    { type: "mcq", q: L("What does this print?", "โค้ดนี้พิมพ์อะไร?"), lang: "go",
      code: `for i := 0; i < 3; i++ {
    defer fmt.Print(i, " ")
}`,
      options: ["`0 1 2`", "`2 1 0`", "`3 3 3`", L("Nothing", "ไม่พิมพ์อะไร")], answer: 1,
      explain: L("Deferred calls run when the function returns, last-in first-out. Each `defer` captured the value of `i` at that moment, so you get 2, then 1, then 0.", "คำสั่งที่ defer ไว้ทำงานตอน function จบแบบเข้าหลังออกก่อน และแต่ละ `defer` จับค่า `i` ณ ตอนนั้นไว้ จึงได้ 2 แล้ว 1 แล้ว 0") },
    { type: "mcq", q: L("What does `fmt.Println(7/2, -7/2)` print in Go?", "`fmt.Println(7/2, -7/2)` ใน Go พิมพ์อะไร?"),
      options: ["`3.5 -3.5`", "`3 -4`", "`3 -3`", "`4 -4`"], answer: 2,
      explain: L("Dividing two ints is integer division that rounds toward zero, like Java. Python's `//` would give -4.", "การหาร int สองตัวเป็นการหารจำนวนเต็มที่ปัดเข้าหาศูนย์ เหมือน Java ส่วน `//` ของ Python จะได้ -4") },
    { type: "fill", q: L("Declare `name` and let Go infer its type (inside a function).", "ประกาศ `name` และให้ Go เดา type ให้ (ภายใน function)"), lang: "go",
      code: `name ____ "Ada"`, answer: [":="],
      explain: L("`:=` declares and infers in one step. It only works inside functions; use `var` at package level.", "`:=` ประกาศและเดา type ในขั้นตอนเดียว ใช้ได้เฉพาะใน function ส่วนระดับ package ใช้ `var`") },
    { type: "mcq", q: L("What's wrong with this function?", "function นี้ผิดตรงไหน?"), lang: "go",
      code: `func main() {
    count := 1
    fmt.Println("hi")
}`,
      options: [L("`count` is unused, which is a compile error", "`count` ไม่ได้ใช้ ซึ่งเป็น compile error"), L("Nothing, it prints hi", "ไม่ผิด พิมพ์ hi"), L("`:=` is not allowed in main", "ใช้ `:=` ใน main ไม่ได้"), L("It only produces a warning", "แค่ได้ warning")], answer: 0,
      explain: L("Go refuses to compile unused local variables and unused imports. Delete it or assign it to `_`.", "Go ไม่ยอม compile ตัวแปร local และ import ที่ไม่ได้ใช้ ให้ลบทิ้งหรือ assign ให้ `_`") },

    { type: "fill", q: L("Loop over 0, 1, 2 using the Go 1.22+ form.", "วนลูป 0, 1, 2 ด้วยรูปแบบของ Go 1.22+"), lang: "go",
      code: `for i := ____ 3 {
    fmt.Print(i, " ")
}`, answer: ["range"],
      explain: L("Since Go 1.22 you can range over an integer: `for i := range n` runs i = 0 .. n-1.", "ตั้งแต่ Go 1.22 range ผ่านจำนวนเต็มได้: `for i := range n` วน i = 0 .. n-1") },

    // Slices, maps, strings
    { type: "mcq", q: L("What does this print?", "โค้ดนี้พิมพ์อะไร?"), lang: "go",
      code: `a := []int{1, 2, 3}
b := a[:2]
b = append(b, 99)
fmt.Println(a)`,
      options: ["`[1 2 3]`", "`[1 2 99]`", "`[1 2 3 99]`", "`[1 2]`"], answer: 1,
      explain: L("`b` shares `a`'s array and has capacity 3, so `append` writes 99 into the slot that holds `a[2]`.", "`b` ใช้ array เดียวกับ `a` และมี capacity 3 `append` จึงเขียน 99 ลงช่องที่เป็น `a[2]`") },
    { type: "mcq", q: L("What does this print?", "โค้ดนี้พิมพ์อะไร?"), lang: "go",
      code: `var m map[string]int
fmt.Println(m["x"], len(m))`,
      options: ["`0 0`", L("panic", "panic"), "`nil 0`", L("A compile error", "compile error")], answer: 0,
      explain: L("Reading from a nil map is allowed and returns the zero value. Only **writing** to a nil map panics.", "การอ่านจาก nil map ทำได้และได้ zero value มีแค่การ **เขียน** ลง nil map ที่ panic") },
    { type: "fill", q: L("Count the characters (runes), not bytes, in `s`.", "นับจำนวนตัวอักษร (rune) ไม่ใช่ byte ใน `s`"), lang: "go",
      code: `n := utf8.____(s)`, answer: ["RuneCountInString"],
      explain: L("`len(s)` counts bytes. `utf8.RuneCountInString` counts Unicode code points, so `\"héllo\"` gives 5.", "`len(s)` นับ byte ส่วน `utf8.RuneCountInString` นับ Unicode code point `\"héllo\"` จึงได้ 5") },

    // Structs & interfaces
    { type: "mcq", q: L("What does this print?", "โค้ดนี้พิมพ์อะไร?"), lang: "go",
      code: `type Counter struct{ n int }
func (c Counter) IncV()  { c.n++ }
func (c *Counter) IncP() { c.n++ }

c := Counter{}
c.IncV()
c.IncP()
fmt.Println(c.n)`,
      options: ["`1`", "`0`", "`2`", L("A compile error", "compile error")], answer: 0,
      explain: L("`IncV` has a value receiver, so it increments a copy. Only `IncP` changes the original.", "`IncV` มี value receiver จึงเพิ่มค่าในสำเนา มีแค่ `IncP` ที่เปลี่ยนตัวจริง") },
    { type: "mcq", q: L("What does `fmt.Println(find() == nil)` print?", "`fmt.Println(find() == nil)` พิมพ์อะไร?"), lang: "go",
      code: `func find() Store {     // Store is an interface
    var p *MemStore       // nil pointer
    return p
}`,
      options: ["`false`", "`true`", L("panic", "panic"), L("A compile error", "compile error")], answer: 0,
      explain: L("The interface holds (type=*MemStore, value=nil). An interface is nil only when both parts are nil. Return a literal `nil` instead.", "interface เก็บ (type=*MemStore, value=nil) interface จะเป็น nil ก็ต่อเมื่อทั้งสองส่วนเป็น nil ให้ return `nil` ตรงๆ แทน") },
    { type: "fill", q: L("Complete the type switch.", "เติม type switch ให้ครบ"), lang: "go",
      code: `switch v := x.(____) {
case string: fmt.Println("string", v)
case int:    fmt.Println("int", v)
}`, answer: ["type"],
      explain: L("`x.(type)` is only valid inside a `switch`, and `v` takes the concrete type in each case.", "`x.(type)` ใช้ได้เฉพาะใน `switch` และ `v` จะมี type จริงในแต่ละ case") },

    // Errors & generics
    { type: "mcq", q: L("What does `fmt.Println(f())` print?", "`fmt.Println(f())` พิมพ์อะไร?"), lang: "go",
      code: `func f() (x int) {
    defer func() { x *= 2 }()
    return 3
}`,
      options: ["`3`", "`0`", "`6`", L("A compile error", "compile error")], answer: 2,
      explain: L("`return 3` sets the named result `x` to 3, then the deferred function runs and doubles it before the caller receives it.", "`return 3` ตั้งค่า named result `x` เป็น 3 แล้ว function ที่ defer ไว้ทำงานและคูณสองก่อนที่ผู้เรียกจะได้รับ") },
    { type: "fill", q: L("Check whether `err` is (or wraps) `ErrNotFound`.", "เช็กว่า `err` เป็น (หรือห่อ) `ErrNotFound` หรือไม่"), lang: "go",
      code: `if errors.____(err, ErrNotFound) {
    // respond 404
}`, answer: ["Is"],
      explain: L("`errors.Is` walks the whole wrap chain. `err == ErrNotFound` fails as soon as someone wraps the error with `%w`.", "`errors.Is` ไล่ดูทั้งสายของการห่อ ส่วน `err == ErrNotFound` จะไม่ตรงทันทีที่มีคนห่อ error ด้วย `%w`") },
    { type: "mcq", q: L("When do you use `errors.As` instead of `errors.Is`?", "เมื่อไรควรใช้ `errors.As` แทน `errors.Is`?"),
      options: [L("To compare with a sentinel value", "เพื่อเทียบกับค่า sentinel"), L("To convert an error to a string", "เพื่อแปลง error เป็น string"), L("To recover from a panic", "เพื่อกู้คืนจาก panic"), L("To find an error of a specific type and read its fields", "เพื่อหา error ที่เป็น type ที่ระบุแล้วอ่าน field ของมัน")], answer: 3,
      explain: L("`errors.As(err, &ve)` finds a `*ValidationError` anywhere in the chain and stores it in `ve`, so you can read `ve.Field`.", "`errors.As(err, &ve)` หา `*ValidationError` ที่อยู่ตรงไหนก็ได้ในสายแล้วเก็บไว้ใน `ve` จึงอ่าน `ve.Field` ได้") },
    { type: "mcq", q: L("Where does `recover()` actually stop a panic?", "`recover()` หยุด panic ได้จริงเมื่ออยู่ที่ไหน?"),
      options: [L("Only inside a deferred function", "เฉพาะใน function ที่ถูก defer"), L("Anywhere in the same function", "ที่ไหนก็ได้ใน function เดียวกัน"), L("Only in main", "เฉพาะใน main"), L("In a separate goroutine", "ใน goroutine อื่น")], answer: 0,
      explain: L("During a panic only deferred functions run, so that is the only place `recover` can catch it.", "ระหว่าง panic มีแค่ function ที่ defer ไว้ที่ได้ทำงาน จึงเป็นที่เดียวที่ `recover` จับได้") },

    // Concurrency
    { type: "mcq", q: L("What does this print?", "โค้ดนี้พิมพ์อะไร?"), lang: "go",
      code: `ch := make(chan int, 1)
ch <- 7
close(ch)
v, ok := <-ch
v2, ok2 := <-ch
fmt.Println(v, ok, v2, ok2)`,
      options: ["`7 true 7 true`", "`7 true 0 false`", "`7 false 0 false`", L("panic", "panic")], answer: 1,
      explain: L("A closed channel still delivers values left in its buffer. Once empty, it returns the zero value with `ok == false`.", "channel ที่ปิดแล้วยังส่งค่าที่ค้างใน buffer ได้ เมื่อว่างแล้วจะคืน zero value และ `ok == false`") },
    { type: "mcq", q: L("What happens when `main` runs this?", "เกิดอะไรขึ้นเมื่อ `main` รันโค้ดนี้?"), lang: "go",
      code: `ch := make(chan int)
ch <- 1
fmt.Println(<-ch)`,
      options: [L("Prints 1", "พิมพ์ 1"), L("Prints 0", "พิมพ์ 0"), L("fatal error: all goroutines are asleep - deadlock!", "fatal error: all goroutines are asleep - deadlock!"), L("A compile error", "compile error")], answer: 2,
      explain: L("An unbuffered send waits for a receiver. The only goroutine is stuck on the send, so it never reaches the receive.", "การส่งเข้า channel ไม่มี buffer ต้องรอผู้รับ goroutine เดียวที่มีค้างอยู่ที่การส่ง จึงไปไม่ถึงบรรทัดรับ") },
    { type: "fill", q: L("Mark this goroutine as finished in the WaitGroup.", "บอก WaitGroup ว่า goroutine นี้ทำเสร็จแล้ว"), lang: "go",
      code: `go func() {
    defer wg.____()
    work()
}()`, answer: ["Done"],
      explain: L("`Done` decrements the counter. Deferring it means it runs even if `work` returns early.", "`Done` ลดตัวนับลง การ defer ไว้ทำให้มันทำงานแม้ `work` จะ return ก่อน") },
    { type: "fill", q: L("Protect the shared counter so only one goroutine updates it at a time.", "ป้องกันตัวนับที่แชร์กันให้ goroutine อัปเดตได้ทีละตัว"), lang: "go",
      code: `mu.____()
counter++
mu.Unlock()`, answer: ["Lock"],
      explain: L("`counter++` is read, add, write. Without the lock, two goroutines can read the same value and one increment is lost.", "`counter++` คือ อ่าน บวก เขียน ถ้าไม่มี lock goroutine สองตัวอาจอ่านค่าเดียวกันแล้วการบวกหนึ่งครั้งหายไป") },

    // Modules & layout
    { type: "mcq", q: L("What is special about a folder named `internal`?", "โฟลเดอร์ชื่อ `internal` พิเศษอย่างไร?"),
      options: [L("Its tests run first", "test ในนั้นรันก่อน"), L("It is excluded from the build", "ถูกตัดออกจากการ build"), L("It holds generated code only", "เก็บได้แค่โค้ดที่ generate"), L("Only code in the same module can import its packages", "เฉพาะโค้ดใน module เดียวกันที่ import package ในนั้นได้")], answer: 3,
      explain: L("The Go tool enforces it: other modules can't import `internal/...`, so you can change it freely.", "เครื่องมือ Go บังคับกฎนี้: module อื่น import `internal/...` ไม่ได้ เราจึงแก้ไขได้อย่างอิสระ") },
    { type: "mcq", q: L("Which files should you commit to git?", "ควร commit ไฟล์ไหนเข้า git?"),
      options: [L("Only `go.mod`", "แค่ `go.mod`"), L("The module cache", "module cache"), L("`go.mod` and `go.sum`", "`go.mod` และ `go.sum`"), L("Neither; they are generated", "ไม่ต้องทั้งคู่ เพราะ generate ได้")], answer: 2,
      explain: L("`go.mod` lists dependencies and versions; `go.sum` holds checksums so every machine verifies the same code.", "`go.mod` ระบุ dependency และเวอร์ชัน ส่วน `go.sum` เก็บ checksum ให้ทุกเครื่องตรวจได้ว่าเป็นโค้ดชุดเดียวกัน") },

    // HTTP
    { type: "fill", q: L("Read the `{id}` part of the URL in a Go 1.22+ handler.", "อ่านส่วน `{id}` ของ URL ใน handler แบบ Go 1.22+"), lang: "go",
      code: `mux.HandleFunc("GET /tasks/{id}", func(w http.ResponseWriter, r *http.Request) {
    id := r.____("id")
})`, answer: ["PathValue"],
      explain: L("`r.PathValue(\"id\")` returns the wildcard as a string; convert it with `strconv.Atoi`.", "`r.PathValue(\"id\")` คืนค่า wildcard เป็น string แล้วแปลงด้วย `strconv.Atoi`") },
    { type: "mcq", q: L("Only `GET /tasks` and `POST /tasks` are registered. What does `PUT /tasks` get?", "ลงทะเบียนไว้แค่ `GET /tasks` และ `POST /tasks` แล้ว `PUT /tasks` จะได้อะไร?"),
      options: ["200", "404", "405 Method Not Allowed", "500"], answer: 2,
      explain: L("The path exists but not for that method, so ServeMux answers 405 with an `Allow: GET, HEAD, POST` header.", "path มีอยู่แต่ไม่รองรับ method นั้น ServeMux จึงตอบ 405 พร้อม header `Allow: GET, HEAD, POST`") },
    { type: "mcq", q: L("What's wrong with this handler?", "handler นี้ผิดตรงไหน?"), lang: "go",
      code: `id, err := strconv.Atoi(r.PathValue("id"))
if err != nil {
    http.Error(w, "bad id", http.StatusBadRequest)
}
writeJSON(w, http.StatusOK, store.Get(id))`,
      options: [L("Nothing", "ไม่ผิด"), L("`http.Error` must come last", "`http.Error` ต้องอยู่ท้ายสุด"), L("Missing `return` after `http.Error`, so a second response is written", "ไม่มี `return` หลัง `http.Error` จึงเขียน response ซ้ำ"), L("400 is the wrong code; use 500", "400 ผิด ต้องใช้ 500")], answer: 2,
      explain: L("Without `return` the handler continues, writes again, and Go logs `superfluous response.WriteHeader call`.", "ถ้าไม่มี `return` handler จะทำงานต่อและเขียนซ้ำ แล้ว Go จะ log `superfluous response.WriteHeader call`") },
    { type: "mcq", q: L("Why create an `http.Server{...}` instead of calling `http.ListenAndServe` in production?", "ทำไมใน production ควรสร้าง `http.Server{...}` แทนการเรียก `http.ListenAndServe`?"),
      options: [L("`ListenAndServe` has no timeouts, so slow clients can hold connections forever", "`ListenAndServe` ไม่มี timeout client ที่ช้าจึงถือ connection ค้างได้ตลอดไป"), L("It is faster", "เร็วกว่า"), L("It enables HTTPS automatically", "เปิด HTTPS ให้อัตโนมัติ"), L("ServeMux only works with it", "ServeMux ใช้ได้กับมันเท่านั้น")], answer: 0,
      explain: L("Setting `ReadHeaderTimeout`, `ReadTimeout`, `WriteTimeout` and `IdleTimeout` protects the server's resources.", "การตั้ง `ReadHeaderTimeout`, `ReadTimeout`, `WriteTimeout` และ `IdleTimeout` ช่วยปกป้องทรัพยากรของ server") },

    { type: "fill", q: L("Send status 201 after setting the header and before writing the body.", "ส่ง status 201 หลังตั้ง header และก่อนเขียน body"), lang: "go",
      code: `w.Header().Set("Content-Type", "application/json")
w.____(http.StatusCreated)
json.NewEncoder(w).Encode(task)`, answer: ["WriteHeader"],
      explain: L("Order matters: headers, then `WriteHeader`, then the body. If you skip it, the first write sends 200.", "ลำดับสำคัญ: header แล้ว `WriteHeader` แล้ว body ถ้าไม่เรียก การเขียนครั้งแรกจะส่ง 200") },

    // JSON
    { type: "mcq", q: L("What does `json.Marshal(Task{ID: 1, Secret: \"x\"})` produce?", "`json.Marshal(Task{ID: 1, Secret: \"x\"})` ได้ผลอะไร?"), lang: "go",
      code: `type Task struct {
    ID     int    \`json:"id"\`
    Note   string \`json:"note,omitempty"\`
    Secret string \`json:"-"\`
    owner  string
}`,
      options: ["`{\"id\":1,\"note\":\"\",\"Secret\":\"x\"}`", "`{\"id\":1}`", "`{\"id\":1,\"owner\":\"\"}`", "`{\"ID\":1,\"Note\":\"\"}`"], answer: 1,
      explain: L("`note` is empty with `omitempty`, `Secret` has `json:\"-\"`, and `owner` is unexported, so only `id` remains.", "`note` ว่างและมี `omitempty`, `Secret` มี `json:\"-\"` และ `owner` ไม่ได้ export จึงเหลือแค่ `id`") },
    { type: "fill", q: L("Make the decoder reject JSON with fields the struct doesn't have.", "ทำให้ decoder ปฏิเสธ JSON ที่มี field ที่ struct ไม่มี"), lang: "go",
      code: `dec := json.NewDecoder(r.Body)
dec.____()
err := dec.Decode(&in)`, answer: ["DisallowUnknownFields"],
      explain: L("By default unknown fields are silently ignored, so a typo like `titel` would go unnoticed.", "ปกติ field ที่ไม่รู้จักจะถูกเมินเงียบๆ คำที่สะกดผิดอย่าง `titel` จึงไม่มีใครสังเกต") },
    { type: "mcq", q: L("The body is valid JSON `{\"title\":\"\"}` but a title is required. Which status does the lesson's API return?", "body เป็น JSON ที่ถูกต้อง `{\"title\":\"\"}` แต่ title ห้ามว่าง API ในบทเรียนตอบ status อะไร?"),
      options: ["400", "404", "422", "201"], answer: 2,
      explain: L("400 is for malformed requests (bad JSON). Well-formed input that fails a rule is 422 Unprocessable Entity.", "400 ใช้กับ request ที่ผิดรูปแบบ (JSON เสีย) ส่วน input ที่รูปแบบถูกแต่ผิดกฎใช้ 422 Unprocessable Entity") },

    // Middleware & context
    { type: "mcq", q: L("Which signature is idiomatic Go HTTP middleware?", "signature ไหนคือ middleware HTTP แบบที่นิยมใน Go?"),
      options: ["`func(w http.ResponseWriter, r *http.Request)`", "`func(ctx context.Context) error`", "`func(req, res, next)`", "`func(next http.Handler) http.Handler`"], answer: 3,
      explain: L("Middleware takes the next handler and returns a new one that runs code before/after `next.ServeHTTP(w, r)`.", "middleware รับ handler ถัดไปแล้วคืน handler ใหม่ที่รันโค้ดก่อน/หลัง `next.ServeHTTP(w, r)`") },
    { type: "fill", q: L("Release the timer of this context when the handler returns.", "คืน timer ของ context นี้เมื่อ handler จบ"), lang: "go",
      code: `ctx, cancel := context.WithTimeout(r.Context(), 2*time.Second)
____ cancel()`, answer: ["defer"],
      explain: L("Always `defer cancel()`. Forgetting it leaks the context's resources until the timeout fires; `go vet` warns about it.", "ต้อง `defer cancel()` เสมอ ถ้าลืมทรัพยากรของ context จะค้างจนกว่าจะหมดเวลา และ `go vet` จะเตือน") },
    { type: "mcq", q: L("A query was given a context with a 500 ms timeout and took too long. What is `ctx.Err()`?", "query ได้ context ที่มี timeout 500 ms แล้วใช้เวลานานเกิน `ctx.Err()` คืออะไร?"),
      options: ["`nil`", "`context.Canceled`", "`context.DeadlineExceeded`", "`sql.ErrNoRows`"], answer: 2,
      explain: L("`DeadlineExceeded` means time ran out; `Canceled` means someone called `cancel` or the client disconnected.", "`DeadlineExceeded` แปลว่าหมดเวลา ส่วน `Canceled` แปลว่ามีคนเรียก `cancel` หรือ client ตัดการเชื่อมต่อ") },
    { type: "mcq", q: L("After `srv.Shutdown(ctx)`, `srv.ListenAndServe()` returns `http.ErrServerClosed`. What should you do?", "หลัง `srv.Shutdown(ctx)` แล้ว `srv.ListenAndServe()` คืน `http.ErrServerClosed` ควรทำอย่างไร?"),
      options: [L("`log.Fatal` it", "`log.Fatal` มัน"), L("Ignore it: it is the expected result of a graceful shutdown", "เมินมัน เพราะเป็นผลที่คาดไว้ของการปิดแบบนุ่มนวล"), L("Restart the server", "เริ่ม server ใหม่"), L("Retry Shutdown", "เรียก Shutdown ซ้ำ")], answer: 1,
      explain: L("Check `!errors.Is(err, http.ErrServerClosed)` and only treat other errors as real failures.", "เช็ก `!errors.Is(err, http.ErrServerClosed)` แล้วถือว่าเฉพาะ error อื่นเป็นความล้มเหลวจริง") },

    { type: "fill", q: L("Pass the request's context to the database query so it stops if the client disconnects.", "ส่ง context ของ request ให้ query database เพื่อให้หยุดเมื่อ client ตัดการเชื่อมต่อ"), lang: "go",
      code: `t, err := s.repo.Get(r.____(), id)`, answer: ["Context"],
      explain: L("`r.Context()` is cancelled automatically when the client goes away or the server shuts down.", "`r.Context()` ถูกยกเลิกอัตโนมัติเมื่อ client หายไปหรือ server กำลังปิด") },

    // database/sql
    { type: "mcq", q: L("Which query is safe from SQL injection (PostgreSQL)?", "query ไหนปลอดภัยจาก SQL injection (PostgreSQL)?"),
      options: [
        "`db.QueryContext(ctx, \"SELECT * FROM users WHERE email = '\" + email + \"'\")`",
        "`db.QueryContext(ctx, fmt.Sprintf(\"SELECT * FROM users WHERE email = '%s'\", email))`",
        "`db.QueryContext(ctx, \"SELECT * FROM users WHERE email = $1\", email)`",
        L("All three are the same", "ทั้งสามแบบเหมือนกัน"),
      ], answer: 2,
      explain: L("With a placeholder the driver sends the value separately from the SQL text, so it can never run as SQL. MySQL/SQLite use `?`.", "เมื่อใช้ placeholder driver จะส่งค่าแยกจากข้อความ SQL ค่าจึงไม่มีทางถูกรันเป็น SQL ส่วน MySQL/SQLite ใช้ `?`") },
    { type: "mcq", q: L("`QueryRowContext(...).Scan(...)` finds no matching row. What does `Scan` return?", "`QueryRowContext(...).Scan(...)` ไม่เจอ row ที่ตรง `Scan` คืนอะไร?"),
      options: ["`nil`", "`sql.ErrNoRows`", "`io.EOF`", L("It panics", "panic")], answer: 1,
      explain: L("Check `errors.Is(err, sql.ErrNoRows)` and translate it into your own not-found error so the handler can answer 404.", "เช็ก `errors.Is(err, sql.ErrNoRows)` แล้วแปลงเป็น error not-found ของเราเอง handler จึงตอบ 404 ได้") },
    { type: "fill", q: L("Return the connection to the pool when the function ends.", "คืน connection กลับ pool เมื่อ function จบ"), lang: "go",
      code: `rows, err := db.QueryContext(ctx, "SELECT id, title FROM tasks")
if err != nil {
    return nil, err
}
defer rows.____()`, answer: ["Close"],
      explain: L("Without `rows.Close()` every early return leaks a connection until the pool runs dry.", "ถ้าไม่มี `rows.Close()` การ return ก่อนทุกครั้งจะทำให้ connection รั่วจน pool หมด") },
    { type: "mcq", q: L("What does `sql.Open(\"pgx\", dsn)` do?", "`sql.Open(\"pgx\", dsn)` ทำอะไร?"),
      options: [L("Prepares a connection pool without connecting; use `PingContext` to check", "เตรียม connection pool โดยยังไม่เชื่อมต่อ ใช้ `PingContext` เพื่อตรวจ"), L("Opens one connection and fails if the database is down", "เปิด connection หนึ่งตัวและล้มเหลวถ้า database ล่ม"), L("Creates the database", "สร้าง database"), L("Runs migrations", "รัน migration")], answer: 0,
      explain: L("`*sql.DB` is a lazy, concurrency-safe pool. Create it once at startup and share it.", "`*sql.DB` คือ pool ที่เชื่อมต่อเมื่อจำเป็นและปลอดภัยกับหลาย goroutine สร้างครั้งเดียวตอนเริ่มแล้วใช้ร่วมกัน") },

    // Testing
    { type: "mcq", q: L("Which test will `go test` find and run?", "test ไหนที่ `go test` จะหาเจอและรัน?"),
      options: [L("`func testAdd(t *testing.T)` in `calc_test.go`", "`func testAdd(t *testing.T)` ใน `calc_test.go`"), L("`func TestAdd(t *testing.T)` in `calc_test.go`", "`func TestAdd(t *testing.T)` ใน `calc_test.go`"), L("`func TestAdd(t *testing.T)` in `calc.go`", "`func TestAdd(t *testing.T)` ใน `calc.go`"), L("`func TestAdd()` in `calc_test.go`", "`func TestAdd()` ใน `calc_test.go`")], answer: 1,
      explain: L("The file must end in `_test.go`, the name must start with `Test` (capital T), and it takes `*testing.T`.", "ไฟล์ต้องลงท้ายด้วย `_test.go` ชื่อต้องขึ้นต้นด้วย `Test` (T ใหญ่) และรับ `*testing.T`") },
    { type: "mcq", q: L("What does `httptest.NewRecorder()` give you?", "`httptest.NewRecorder()` ให้อะไร?"),
      options: [L("A real server on a random port", "server จริงบน port สุ่ม"), L("A mock database", "database ปลอม"), L("A log of all requests", "log ของทุก request"), L("A fake ResponseWriter that records status, headers and body", "ResponseWriter ปลอมที่บันทึก status, header และ body")], answer: 3,
      explain: L("Call `handler.ServeHTTP(rec, req)` then check `rec.Code` and `rec.Body`. `httptest.NewServer` is the one with a real port.", "เรียก `handler.ServeHTTP(rec, req)` แล้วตรวจ `rec.Code` และ `rec.Body` ส่วนตัวที่มี port จริงคือ `httptest.NewServer`") },
    { type: "mcq", q: L("How do `t.Errorf` and `t.Fatalf` differ?", "`t.Errorf` กับ `t.Fatalf` ต่างกันอย่างไร?"),
      options: [L("They are identical", "เหมือนกันทุกอย่าง"), L("`Errorf` marks failure and continues; `Fatalf` marks failure and stops the test", "`Errorf` ทำเครื่องหมายว่าล้มเหลวแล้วทำต่อ ส่วน `Fatalf` ทำเครื่องหมายแล้วหยุด test"), L("`Fatalf` stops every test in the package", "`Fatalf` หยุดทุก test ใน package"), L("`Errorf` only logs and never fails", "`Errorf` แค่ log ไม่ทำให้ล้มเหลว")], answer: 1,
      explain: L("Use `Fatalf` when the rest of the test can't run, for example the status is wrong so the body is meaningless.", "ใช้ `Fatalf` เมื่อส่วนที่เหลือของ test รันต่อไม่ได้ เช่น status ผิดจน body ไม่มีความหมาย") },
  ],
  cheat: [
    { title: L("Syntax", "Syntax"), rows: [
      ["x := 1 · var x int · const k = 2", L("Declare (short form inside functions)", "ประกาศตัวแปร (แบบสั้นใช้ใน function)")],
      ["func f(a, b int) (int, error)", L("Multiple return values", "คืนค่าหลายตัว")],
      ["for i, v := range xs {}", L("The only loop keyword", "loop มีคำเดียว")],
      ["defer f.Close()", L("Runs at function exit, LIFO", "รันตอน function จบ แบบ LIFO")],
      ["switch v := x.(type) {}", L("Type switch", "type switch")],
      ["Capitalised = exported", L("Package visibility", "การมองเห็นระดับ package")],
    ]},
    { title: L("Collections", "Collection"), rows: [
      ["s = append(s, x)", L("Always reassign", "ต้อง assign กลับเสมอ")],
      ["make([]int, n, cap)", L("Slice with length and capacity", "slice พร้อม len และ cap")],
      ["copy(dst, src) · slices.Clone(s)", L("Break shared backing arrays", "ตัดการใช้ array ร่วมกัน")],
      ["v, ok := m[k] · delete(m, k)", L("Map lookup / delete", "หา / ลบ ใน map")],
      ["sort.Slice(xs, func(i, j int) bool {…})", L("Custom sort", "sort แบบกำหนดเอง")],
      ["for _, r := range str", L("Iterate runes, not bytes", "วนทีละ rune ไม่ใช่ byte")],
    ]},
    { title: L("Errors & types", "Error และ type"), rows: [
      ["if err != nil { return fmt.Errorf(\"x: %w\", err) }", L("Check and wrap", "เช็กและ wrap")],
      ["errors.Is(err, ErrX) · errors.As(err, &t)", L("Match sentinel / extract type", "เทียบ sentinel / ดึง type")],
      ["type S interface{ M() }", L("Implicit interfaces", "interface แบบอัตโนมัติ")],
      ["func (s *T) M()", L("Pointer receiver mutates", "pointer receiver แก้ค่าได้")],
      ["func F[T any](x T) T", L("Generics", "generic")],
      ["type N interface{ ~int | ~float64 }", L("Type constraint", "type constraint")],
    ]},
    { title: L("Concurrency", "Concurrency"), rows: [
      ["go f()", L("Start a goroutine", "เริ่ม goroutine")],
      ["ch := make(chan T, n) · ch <- v · v := <-ch", L("Channels", "channel")],
      ["close(ch) · for v := range ch", L("Close (sender only) / drain", "ปิด (ผู้ส่งเท่านั้น) / อ่านจนหมด")],
      ["select { case …: case <-ctx.Done(): }", L("Multiplex and cancel", "รอหลาย channel และยกเลิก")],
      ["sync.WaitGroup · sync.Mutex · atomic", L("Wait, lock, lock-free counters", "รอ, lock, ตัวนับแบบไม่ใช้ lock")],
      ["go test -race ./...", L("Race detector", "ตัวตรวจ data race")],
    ]},
    { title: L("HTTP & JSON", "HTTP และ JSON"), rows: [
      ["mux.HandleFunc(\"GET /tasks/{id}\", h)", L("Method + path pattern (Go 1.22+)", "pattern แบบ method + path (Go 1.22+)")],
      ["r.PathValue(\"id\") · r.URL.Query().Get(\"q\")", L("Path wildcard / query parameter", "wildcard ใน path / query parameter")],
      ["w.Header().Set(…); w.WriteHeader(201); w.Write(b)", L("Headers, then status, then body", "header แล้ว status แล้ว body")],
      ["json.NewEncoder(w).Encode(v)", L("Write JSON response", "เขียน response เป็น JSON")],
      ["dec := json.NewDecoder(r.Body); dec.DisallowUnknownFields()", L("Strict JSON decoding", "decode JSON แบบเข้มงวด")],
      ["func mw(next http.Handler) http.Handler", L("Middleware shape", "รูปแบบ middleware")],
      ["&http.Server{ReadHeaderTimeout: 5 * time.Second}", L("Always set timeouts", "ตั้ง timeout เสมอ")],
      ["signal.NotifyContext(…) · srv.Shutdown(ctx)", L("Graceful shutdown", "ปิด server อย่างนุ่มนวล")],
    ]},
    { title: L("database/sql & testing", "database/sql และการ test"), rows: [
      ["import _ \"github.com/jackc/pgx/v5/stdlib\"", L("Register a driver", "ลงทะเบียน driver")],
      ["db.QueryRowContext(ctx, \"… WHERE id = $1\", id).Scan(&t.ID)", L("One row; `?` for MySQL/SQLite", "row เดียว (`?` สำหรับ MySQL/SQLite)")],
      ["errors.Is(err, sql.ErrNoRows)", L("Not found → 404", "ไม่เจอ → 404")],
      ["rows, _ := db.QueryContext(…); defer rows.Close(); rows.Err()", L("Many rows", "หลาย row")],
      ["tx, _ := db.BeginTx(ctx, nil); defer tx.Rollback(); tx.Commit()", L("Transaction", "transaction")],
      ["func TestX(t *testing.T) · t.Run(name, …)", L("Test / subtest", "test / subtest")],
      ["rec := httptest.NewRecorder(); h.ServeHTTP(rec, req)", L("Test a handler", "test handler")],
      ["go mod init · go mod tidy · go vet ./...", L("Module tooling", "เครื่องมือของ module")],
    ]},
  ],
};
