import { L, type Stack } from "./types";

export const golang: Stack = {
  id: "golang",
  name: "Go",
  group: "language",
  lang: "go",
  tagline: L("Small language, built-in concurrency", "ภาษาเล็กๆ ที่มี concurrency ในตัว"),
  blurb: L(
    "Go favours explicitness: errors are values, interfaces are satisfied implicitly, and concurrency is built in with goroutines and channels. These are the parts backend interviews dig into.",
    "Go เน้นความชัดเจน: error เป็นค่าธรรมดา, interface ถูก implement โดยอัตโนมัติ และมี concurrency ในตัวผ่าน goroutine และ channel บทนี้รวมส่วนที่สัมภาษณ์สาย backend ชอบถามลึก",
  ),
  lessons: [
    {
      title: L("Basics: variables, types & functions", "พื้นฐาน: ตัวแปร, type และ function"),
      blocks: [
        { code: `package main

import "fmt"

func main() {
    var count int = 3
    name := "Ada"              // short declaration, type inferred (inside functions only)
    const pi = 3.14
    var zero int               // zero values: 0, "", false, nil

    q, r := divmod(7, 2)
    fmt.Printf("%s %d %d %d\\n", name, count, q, r)
}

func divmod(a, b int) (int, int) {   // multiple return values
    return a / b, a % b
}` },
        { list: [
          L("Exported names start with a **capital letter** (`User`, `Save`). Lowercase names are private to the package.", "ชื่อที่ export ได้ขึ้นต้นด้วย **ตัวพิมพ์ใหญ่** (`User`, `Save`) ส่วนตัวพิมพ์เล็กใช้ได้เฉพาะใน package"),
          L("`for` is the only loop: `for i := 0; i < n; i++`, `for cond {}`, `for {}`, and `for i, v := range xs`.", "`for` คือ loop เดียวที่มี: `for i := 0; i < n; i++`, `for cond {}`, `for {}` และ `for i, v := range xs`"),
          L("`defer f()` runs when the surrounding function returns, in LIFO order. It is used to close files and unlock mutexes.", "`defer f()` รันตอน function จบ เรียงแบบ LIFO ใช้ปิดไฟล์และ unlock mutex"),
          L("Unused variables and imports are **compile errors**.", "ตัวแปรและ import ที่ไม่ได้ใช้เป็น **compile error**"),
        ]},
      ],
    },
    {
      title: L("Slices, maps & strings", "Slice, map และ string"),
      blocks: [
        { code: `nums := []int{3, 1, 2}
nums = append(nums, 4)          // ALWAYS reassign: append may allocate a new array
sub := nums[1:3]                // shares memory with nums!
grid := make([][]int, rows)
for i := range grid { grid[i] = make([]int, cols) }
sort.Ints(nums)
sort.Slice(people, func(i, j int) bool { return people[i].Age < people[j].Age })

seen := map[string]int{}
seen["go"]++
if v, ok := seen["rust"]; ok { fmt.Println(v) }   // the "comma ok" idiom
delete(seen, "go")
for k, v := range seen { _ = k; _ = v }           // map iteration order is random

s := "héllo"
len(s)                          // bytes, not characters!
for i, r := range s { _ = i; _ = r }   // r is a rune (Unicode code point)
var sb strings.Builder
sb.WriteString("a")` },
        { warn: L(
          "A slice is a view of (pointer, len, cap) over an array. A sub-slice shares the backing array, so writing to `sub` changes `nums`. Use `copy` or `slices.Clone` when you need independence.",
          "slice คือมุมมอง (pointer, len, cap) บน array การตัด sub-slice จะใช้ array เดียวกัน การเขียนลง `sub` จึงเปลี่ยน `nums` ด้วย ถ้าต้องการแยกกันให้ใช้ `copy` หรือ `slices.Clone`",
        )},
      ],
    },
    {
      title: L("Structs, methods & interfaces", "Struct, method และ interface"),
      blocks: [
        { code: `type User struct {
    ID    int    \`json:"id"\`
    Name  string \`json:"name"\`
}

func (u User) Greeting() string { return "hi " + u.Name }   // value receiver: a copy
func (u *User) Rename(n string) { u.Name = n }               // pointer receiver: mutates

type Store interface {
    Save(u User) error
}

type MemStore struct{ users map[int]User }

func (m *MemStore) Save(u User) error {    // *MemStore satisfies Store implicitly
    m.users[u.ID] = u
    return nil
}

var _ Store = (*MemStore)(nil)             // compile-time check` },
        { list: [
          L("Interfaces are satisfied **implicitly**: there is no `implements` keyword. Keep them small and define them where they are used.", "interface ถูก implement **อัตโนมัติ** ไม่มีคำว่า `implements` ให้ทำ interface เล็กๆ และประกาศไว้ฝั่งที่ใช้งาน"),
          L("Embedding (`type Admin struct { User }`) promotes fields and methods. It is composition, not inheritance.", "การ embed (`type Admin struct { User }`) ทำให้ field และ method ถูกยกขึ้นมาใช้ได้ เป็น composition ไม่ใช่ inheritance"),
          L("Type switch: `switch v := x.(type) { case string: … }`. Type assertion: `s, ok := x.(string)`.", "type switch: `switch v := x.(type) { case string: … }` · type assertion: `s, ok := x.(string)`"),
        ]},
        { warn: L(
          "A nil pointer stored in an interface is **not** a nil interface: `var p *MemStore; var s Store = p; s != nil` is true. Return a literal `nil` for 'no value'.",
          "pointer ที่เป็น nil ซึ่งเก็บอยู่ใน interface **ไม่ใช่** interface ที่เป็น nil: `var p *MemStore; var s Store = p; s != nil` เป็นจริง ถ้าจะสื่อว่าไม่มีค่าให้ return `nil` ตรงๆ",
        )},
      ],
    },
    {
      title: L("Errors & generics", "Error และ generic"),
      blocks: [
        { code: `var ErrNotFound = errors.New("not found")

func Find(id int) (User, error) {
    u, ok := db[id]
    if !ok {
        return User{}, fmt.Errorf("find user %d: %w", id, ErrNotFound)   // wrap with %w
    }
    return u, nil
}

u, err := Find(9)
if errors.Is(err, ErrNotFound) { /* 404 */ }   // matches through the wrapping
var ve *ValidationError
if errors.As(err, &ve) { /* use ve.Field */ }` },
        { p: L(
          "Errors are values: check them immediately and add context as they bubble up. `panic` is for truly unrecoverable bugs; `recover` only works inside a deferred function.",
          "error เป็นค่าธรรมดา ให้เช็กทันทีและเพิ่ม context ตอนส่งต่อขึ้นไป `panic` ใช้กับ bug ที่กู้ไม่ได้จริงๆ และ `recover` ใช้ได้เฉพาะใน function ที่ถูก defer",
        )},
        { code: `func Map[T, U any](xs []T, f func(T) U) []U {
    out := make([]U, 0, len(xs))
    for _, x := range xs { out = append(out, f(x)) }
    return out
}

type Number interface{ ~int | ~int64 | ~float64 }
func Sum[T Number](xs []T) (total T) {
    for _, x := range xs { total += x }
    return
}` },
      ],
    },
    {
      title: L("Goroutines, channels & sync", "Goroutine, channel และ sync"),
      blocks: [
        { code: `func worker(id int, jobs <-chan int, results chan<- int, wg *sync.WaitGroup) {
    defer wg.Done()
    for j := range jobs {           // ends when jobs is closed
        results <- j * 2
    }
}

func main() {
    jobs := make(chan int, 100)     // buffered
    results := make(chan int, 100)
    var wg sync.WaitGroup
    for w := 1; w <= 3; w++ {
        wg.Add(1)
        go worker(w, jobs, results, &wg)
    }
    for i := 1; i <= 9; i++ { jobs <- i }
    close(jobs)                     // only the SENDER closes
    wg.Wait()
    close(results)
}` },
        { code: `select {                                  // wait on several channels
case msg := <-inbox:
    handle(msg)
case <-ctx.Done():                        // cancellation or deadline
    return ctx.Err()
case <-time.After(2 * time.Second):
    return errors.New("timeout")
}

var mu sync.Mutex
mu.Lock(); counter++; mu.Unlock()          // or atomic.AddInt64(&counter, 1)` },
        { list: [
          L("Unbuffered channels synchronise the sender and receiver. Sending on a closed channel **panics**; receiving from one returns the zero value with `ok == false`.", "channel แบบไม่มี buffer จะทำให้ผู้ส่งกับผู้รับรอกัน การส่งเข้า channel ที่ปิดแล้วจะ **panic** ส่วนการรับจะได้ zero value และ `ok == false`"),
          L("Pass `context.Context` as the first parameter of anything that does I/O, so callers can cancel it.", "ส่ง `context.Context` เป็น parameter ตัวแรกของทุก function ที่ทำ I/O เพื่อให้ผู้เรียกยกเลิกได้"),
          L("Run tests with `go test -race` to catch data races.", "รัน test ด้วย `go test -race` เพื่อจับ data race"),
        ]},
        { tip: L(
          "'Don't communicate by sharing memory; share memory by communicating.' Use channels to hand off ownership, and a mutex for simple shared state.",
          "'อย่าสื่อสารด้วยการแชร์ memory แต่ให้แชร์ memory ด้วยการสื่อสาร' ใช้ channel เพื่อส่งต่อความเป็นเจ้าของข้อมูล และใช้ mutex กับ state ที่แชร์แบบง่ายๆ",
        )},
      ],
    },
  ],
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
      options: [L("With the `implements` keyword", "ใช้คำว่า `implements`"), L("Implicitly, by having the methods", "อัตโนมัติ เมื่อมี method ครบ"), L("Through embedding only", "ผ่านการ embed เท่านั้น"), L("With an annotation", "ใช้ annotation")], answer: 1,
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
      options: ["`-v`", "`-race`", "`-cover`", "`-bench`"], answer: 1,
      explain: L("`go test -race` instruments memory accesses to find unsynchronised use.", "`go test -race` ติดตามการเข้าถึง memory เพื่อหาการใช้งานที่ไม่ได้ sync") },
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
  ],
};
