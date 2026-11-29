import { L, type Lesson } from "../types";

export const lessons: Lesson[] = [
  {
    title: L("Basics: variables, types & functions", "พื้นฐาน: ตัวแปร, type และ function"),
    blocks: [
      { p: L(
        "Go was designed at Google to be small and boring in a good way: one way to loop, one formatting style (`gofmt`), fast compiles, and a single static binary you can copy to a server. Companies pick it for backend services and infrastructure tools (Docker and Kubernetes are written in Go). This lesson covers the building blocks you'll see in every Go file.",
        "Go ถูกออกแบบที่ Google ให้เล็กและเรียบง่ายแบบน่าเบื่อในทางที่ดี มี loop แบบเดียว รูปแบบการจัดโค้ดแบบเดียว (`gofmt`) compile เร็ว และได้ binary ไฟล์เดียวที่ copy ไปวางบน server ได้เลย บริษัทเลือกใช้กับ backend service และเครื่องมือ infrastructure (Docker และ Kubernetes เขียนด้วย Go) บทนี้สอนชิ้นส่วนพื้นฐานที่เจอในไฟล์ Go ทุกไฟล์",
      )},
      { h: L("A complete program", "โปรแกรมที่สมบูรณ์") },
      { p: L(
        "Every Go file starts with a `package` line. An executable program lives in `package main` and starts at `func main()`. Imports come from the standard library (`fmt`, `strings`, `sort`) or from modules listed in `go.mod`.",
        "ไฟล์ Go ทุกไฟล์เริ่มด้วยบรรทัด `package` โปรแกรมที่รันได้อยู่ใน `package main` และเริ่มทำงานที่ `func main()` ส่วน import มาจาก standard library (`fmt`, `strings`, `sort`) หรือจาก module ที่ระบุใน `go.mod`",
      )},
      { code: `package main

import "fmt"

func main() {
    fmt.Println("hello")
}` },
      { h: L("Declaring variables", "การประกาศตัวแปร") },
      { p: L(
        "There are two ways to declare a variable. `var` works everywhere and lets you state the type. `:=` is the short form: it declares and infers the type in one step, but only works inside functions. Most code inside functions uses `:=`.",
        "การประกาศตัวแปรมี 2 แบบ `var` ใช้ได้ทุกที่และระบุ type ได้ ส่วน `:=` เป็นแบบย่อ ประกาศและ infer type ในขั้นตอนเดียว แต่ใช้ได้เฉพาะใน function โค้ดใน function ส่วนใหญ่จึงใช้ `:=`",
      )},
      { code: `var count int = 3
name := "Ada"          // type inferred as string
const pi = 3.14
var zero int           // never assigned: it holds the zero value 0` },
      { p: L(
        "Go has no 'uninitialised' variables. Every type has a **zero value**: `0` for numbers, `\"\"` for strings, `false` for booleans and `nil` for pointers, slices, maps, channels and interfaces. Well-designed Go types are useful at their zero value, for example `var sb strings.Builder` or `var mu sync.Mutex` work without any setup.",
        "Go ไม่มีตัวแปรที่ 'ยังไม่ได้กำหนดค่า' ทุก type มี **zero value**: `0` สำหรับตัวเลข, `\"\"` สำหรับ string, `false` สำหรับ boolean และ `nil` สำหรับ pointer, slice, map, channel และ interface type ที่ออกแบบดีใน Go ใช้งานได้ตั้งแต่ zero value เช่น `var sb strings.Builder` หรือ `var mu sync.Mutex` ใช้ได้เลยโดยไม่ต้องตั้งค่า",
      )},
      { h: L("Functions return several values", "function คืนค่าได้หลายค่า") },
      { p: L(
        "A Go function can return more than one value. This is how Go reports errors: the last return value is an `error`, as you'll see in a later lesson. When parameters share a type, you can write it once (`a, b int`).",
        "function ใน Go คืนค่าได้มากกว่าหนึ่งค่า นี่คือวิธีที่ Go รายงาน error: ค่าสุดท้ายที่คืนเป็น `error` ซึ่งจะเห็นในบทถัดๆ ไป ถ้า parameter มี type เดียวกัน เขียน type ครั้งเดียวได้ (`a, b int`)",
      )},
      { code: `func divmod(a, b int) (int, int) {
    return a / b, a % b
}

q, r := divmod(7, 2)          // 3 1
_, r = divmod(9, 4)           // _ ignores a value you don't need
fmt.Printf("%d %d\\n", q, r)` },
      { h: L("Loops and defer", "Loop และ defer") },
      { p: L(
        "`for` is Go's only loop keyword, but it covers every case: the classic three-part loop, a while-style loop, an infinite loop, and `range` over a slice, map, string or channel.",
        "`for` เป็นคำสั่ง loop เดียวของ Go แต่ครอบคลุมทุกกรณี ทั้ง loop สามส่วนแบบคลาสสิก loop แบบ while, loop ไม่รู้จบ และ `range` ผ่าน slice, map, string หรือ channel",
      )},
      { code: `for i := 0; i < 3; i++ { }          // classic
for n > 0 { n /= 2 }                 // while
for { break }                        // forever (until break)
for i, v := range []string{"a", "b"} {
    fmt.Println(i, v)
}` },
      { p: L(
        "`defer` schedules a call to run when the surrounding function returns, whether it returns normally or with an error. Put cleanup right next to the code that needs it.",
        "`defer` นัดให้คำสั่งทำงานตอนที่ function รอบนอกจบ ไม่ว่าจะจบปกติหรือจบด้วย error ทำให้เขียนโค้ด cleanup ไว้ติดกับโค้ดที่ต้องการมันได้",
      )},
      { code: `f, err := os.Open("data.txt")
if err != nil { return err }
defer f.Close()          // runs when this function returns
// ... read from f ...` },
      { h: L("Rules the compiler enforces", "กฎที่ compiler บังคับ") },
      { list: [
        L("Names starting with a **capital letter** (`User`, `Save`) are exported from the package. Lowercase names are private. There are no `public`/`private` keywords.", "ชื่อที่ขึ้นต้นด้วย **ตัวพิมพ์ใหญ่** (`User`, `Save`) ถูก export ออกจาก package ส่วนตัวพิมพ์เล็กเป็น private ไม่มีคำว่า `public`/`private`"),
        L("An unused variable or import is a **compile error**, not a warning. Use `_` to discard values on purpose.", "ตัวแปรหรือ import ที่ไม่ได้ใช้เป็น **compile error** ไม่ใช่แค่ warning ใช้ `_` เมื่อตั้งใจทิ้งค่า"),
        L("Deferred calls run in last-in, first-out order.", "คำสั่งที่ defer ไว้ทำงานแบบเข้าหลังออกก่อน (LIFO)"),
      ]},
      { summary: [
        L("`:=` declares and infers inside functions; `var` works everywhere.", "`:=` ประกาศและ infer ใน function ส่วน `var` ใช้ได้ทุกที่"),
        L("Every type has a zero value; there is no uninitialised state.", "ทุก type มี zero value ไม่มีสถานะที่ยังไม่กำหนดค่า"),
        L("Functions return multiple values; `for` is the only loop; `defer` handles cleanup.", "function คืนได้หลายค่า `for` เป็น loop เดียว `defer` ใช้ทำ cleanup"),
        L("Capital letter = exported. Unused variables don't compile.", "ตัวพิมพ์ใหญ่ = export ตัวแปรที่ไม่ใช้ compile ไม่ผ่าน"),
      ]},
    ],
  },
  {
    title: L("Slices, maps & strings", "Slice, map และ string"),
    blocks: [
      { p: L(
        "Slices and maps are the two collections you'll use in nearly every Go program. They look simple, but each has one behaviour that surprises people: slices can share memory, and maps iterate in random order. Strings have their own surprise around Unicode. This lesson explains all three.",
        "slice และ map คือ collection สองตัวที่ใช้แทบทุกโปรแกรม Go ดูเหมือนง่าย แต่แต่ละตัวมีพฤติกรรมหนึ่งที่ทำให้คนงง: slice แชร์ memory กันได้ และ map วนลำดับแบบสุ่ม ส่วน string ก็มีเรื่องน่าแปลกใจเกี่ยวกับ Unicode บทนี้อธิบายทั้งสามเรื่อง",
      )},
      { h: L("What a slice really is", "slice จริงๆ คืออะไร") },
      { p: L(
        "An array in Go has a fixed length that is part of its type. You'll rarely use arrays directly. A **slice** is a small header with three parts: a pointer into an underlying array, a length (`len`) and a capacity (`cap`). `append` adds to the end. If there is spare capacity it writes in place; if not, it allocates a bigger array and copies everything over.",
        "array ใน Go มีความยาวคงที่ซึ่งเป็นส่วนหนึ่งของ type แทบไม่ได้ใช้ array ตรงๆ **slice** คือ header เล็กๆ ที่มี 3 ส่วน: pointer ชี้ไปที่ array ข้างใต้, ความยาว (`len`) และความจุ (`cap`) `append` เพิ่มข้อมูลที่ท้าย ถ้ายังมีความจุเหลือจะเขียนลงที่เดิม ถ้าไม่เหลือจะจอง array ใหม่ที่ใหญ่กว่าแล้ว copy ทุกอย่างไป",
      )},
      { code: `nums := []int{3, 1, 2}
nums = append(nums, 4)       // ALWAYS assign the result back
len(nums), cap(nums)

buf := make([]int, 0, 100)   // length 0, room for 100 without reallocating` },
      { warn: L(
        "Because `append` may return a slice pointing at a **new** array, you must always write `s = append(s, x)`. Calling `append(s, x)` without assigning the result is a bug the compiler rejects.",
        "เพราะ `append` อาจคืน slice ที่ชี้ไปยัง array **ใหม่** จึงต้องเขียน `s = append(s, x)` เสมอ การเรียก `append(s, x)` โดยไม่ assign ผลลัพธ์เป็นบั๊กที่ compiler ไม่ยอม",
      )},
      { h: L("Sub-slices share memory", "sub-slice ใช้ memory ร่วมกัน") },
      { p: L(
        "Slicing (`nums[1:3]`) does not copy. The new slice points into the **same** array, so writing through one changes the other. This is efficient, but it surprises people. Copy explicitly when you need an independent slice.",
        "การ slice (`nums[1:3]`) ไม่ได้ copy slice ใหม่ชี้ไปที่ array **เดียวกัน** การเขียนผ่านตัวหนึ่งจึงเปลี่ยนอีกตัวด้วย วิธีนี้มีประสิทธิภาพแต่ทำให้คนงง ถ้าต้องการ slice ที่แยกขาดกันให้ copy เอง",
      )},
      { code: `sub := nums[1:3]
sub[0] = 99            // nums[1] is now 99 too

own := slices.Clone(nums[1:3])   // Go 1.21+, independent copy` },
      { p: L(
        "A 2D grid is a slice of slices, and each row has to be created separately.",
        "grid 2 มิติคือ slice ของ slice และต้องสร้างแต่ละแถวแยกกัน",
      )},
      { code: `grid := make([][]int, rows)
for i := range grid {
    grid[i] = make([]int, cols)
}` },
      { h: L("Sorting", "การ sort") },
      { code: `sort.Ints(nums)                          // ascending, in place
slices.Sort(nums)                        // Go 1.21+, works for any ordered type
sort.Slice(people, func(i, j int) bool {
    return people[i].Age < people[j].Age // "should i come before j?"
})` },
      { h: L("Maps", "Map") },
      { p: L(
        "A map is a hash table. Reading a missing key does **not** fail; it returns the zero value. To tell 'missing' apart from 'present with value 0', use the **comma-ok** idiom, which returns a second boolean.",
        "map คือ hash table การอ่าน key ที่ไม่มี **ไม่** error แต่คืน zero value ถ้าจะแยก 'ไม่มี' กับ 'มีและค่าเป็น 0' ให้ใช้รูปแบบ **comma-ok** ที่คืน boolean เพิ่มมาอีกตัว",
      )},
      { code: `seen := map[string]int{}       // or make(map[string]int)
seen["go"]++                    // missing key starts at 0, so this works
v, ok := seen["rust"]           // v = 0, ok = false
if ok { fmt.Println(v) }
delete(seen, "go")

for k, v := range seen {        // order is RANDOM every run
    fmt.Println(k, v)
}` },
      { warn: L(
        "Writing to a `nil` map panics: `var m map[string]int; m[\"a\"] = 1` crashes. Always create maps with `make` or a literal `{}`. Maps are also not safe for concurrent writes; guard them with a mutex.",
        "การเขียนลง map ที่เป็น `nil` จะ panic: `var m map[string]int; m[\"a\"] = 1` crash ให้สร้าง map ด้วย `make` หรือ `{}` เสมอ และ map ไม่ปลอดภัยถ้าเขียนพร้อมกันหลาย goroutine ต้องป้องกันด้วย mutex",
      )},
      { h: L("Strings, bytes and runes", "String, byte และ rune") },
      { p: L(
        "A Go string is a read-only sequence of **bytes**, usually UTF-8. `len(s)` counts bytes, so a Thai or accented character counts as more than one. Ranging over a string decodes it into **runes** (Unicode code points), which is what you want for character-level work.",
        "string ใน Go คือลำดับของ **byte** ที่อ่านได้อย่างเดียว ปกติเป็น UTF-8 `len(s)` นับ byte ตัวอักษรไทยหรือตัวที่มีวรรณยุกต์จึงนับเป็นมากกว่าหนึ่ง การ range ผ่าน string จะถอดเป็น **rune** (Unicode code point) ซึ่งเป็นสิ่งที่ต้องการเมื่อทำงานระดับตัวอักษร",
      )},
      { code: `s := "héllo"
len(s)                    // 6 bytes, not 5 characters
for i, r := range s {     // r is a rune; i is the byte offset
    fmt.Println(i, string(r))
}
[]rune(s)                 // convert when you need index access by character

var sb strings.Builder    // efficient string building
sb.WriteString("a")
sb.WriteByte('b')
sb.String()               // "ab"` },
      { summary: [
        L("A slice is (pointer, len, cap). Always write `s = append(s, x)`.", "slice คือ (pointer, len, cap) เขียน `s = append(s, x)` เสมอ"),
        L("Sub-slices share the backing array; use `slices.Clone` or `copy` for independence.", "sub-slice ใช้ array ร่วมกัน ใช้ `slices.Clone` หรือ `copy` ถ้าต้องการแยกกัน"),
        L("Maps return zero for missing keys; use `v, ok := m[k]`. Iteration order is random; nil maps panic on write.", "map คืน zero เมื่อไม่มี key ใช้ `v, ok := m[k]` ลำดับการวนสุ่ม และ map ที่เป็น nil จะ panic เมื่อเขียน"),
        L("`len` counts bytes; `range` over a string gives runes.", "`len` นับ byte ส่วน `range` ผ่าน string ได้ rune"),
      ]},
    ],
  },
  {
    title: L("Structs, methods & interfaces", "Struct, method และ interface"),
    blocks: [
      { p: L(
        "Go has no classes and no inheritance. Instead it has **structs** for data, **methods** attached to types, and **interfaces** that describe behaviour. Together they give you most of what object-oriented languages offer, with less ceremony. The way Go interfaces work is a favourite interview topic.",
        "Go ไม่มี class และไม่มี inheritance แต่มี **struct** สำหรับข้อมูล, **method** ที่ผูกกับ type และ **interface** ที่อธิบายพฤติกรรม รวมกันแล้วให้ความสามารถส่วนใหญ่ที่ภาษา OOP มี โดยเขียนน้อยกว่า และวิธีที่ interface ของ Go ทำงานเป็นหัวข้อที่ชอบถามตอนสัมภาษณ์",
      )},
      { h: L("Structs and tags", "Struct และ tag") },
      { p: L(
        "A struct groups named fields. The text in backticks after a field is a **tag**: metadata that libraries read. `json:\"id\"` tells `encoding/json` to use `id` as the JSON key. Only exported (capitalised) fields are encoded.",
        "struct รวม field ที่มีชื่อไว้ด้วยกัน ข้อความใน backtick หลัง field คือ **tag** เป็นข้อมูลเสริมที่ library อ่าน `json:\"id\"` บอก `encoding/json` ให้ใช้ `id` เป็น key ใน JSON และเฉพาะ field ที่ export (ขึ้นต้นตัวใหญ่) เท่านั้นที่ถูก encode",
      )},
      { code: `type User struct {
    ID   int    \`json:"id"\`
    Name string \`json:"name"\`
}

u := User{ID: 1, Name: "Ada"}
p := &User{ID: 2}           // a pointer to a new User` },
      { h: L("Methods: value vs pointer receivers", "Method: value receiver vs pointer receiver") },
      { p: L(
        "A method is a function with a **receiver** written before its name. With a value receiver (`u User`), the method gets a **copy**, so changes don't stick. With a pointer receiver (`u *User`), it gets the address and can modify the original. Use pointer receivers when the method changes the struct or the struct is large, and keep the choice consistent for a type.",
        "method คือ function ที่มี **receiver** เขียนไว้หน้าชื่อ ถ้าเป็น value receiver (`u User`) method จะได้ **สำเนา** การแก้ไขจึงไม่ติด ถ้าเป็น pointer receiver (`u *User`) จะได้ address และแก้ตัวจริงได้ ใช้ pointer receiver เมื่อ method เปลี่ยนค่าใน struct หรือ struct ใหญ่ และเลือกแบบเดียวกันทั้ง type",
      )},
      { code: `func (u User) Greeting() string { return "hi " + u.Name }   // reads a copy
func (u *User) Rename(n string)   { u.Name = n }              // changes the original

u.Rename("Grace")   // Go takes &u for you automatically` },
      { h: L("Interfaces are implicit", "Interface ถูก implement อัตโนมัติ") },
      { p: L(
        "An interface lists method signatures. Any type that has those methods **automatically** satisfies the interface; there is no `implements` keyword. This means you can define an interface in the package that **uses** it, describing only what that code needs, and existing types fit without being changed.",
        "interface ระบุ signature ของ method type ไหนก็ตามที่มี method ครบจะ implement interface นั้น **อัตโนมัติ** ไม่มีคำว่า `implements` ทำให้เราประกาศ interface ไว้ใน package ที่ **ใช้งาน** มัน โดยระบุแค่สิ่งที่โค้ดนั้นต้องการ และ type ที่มีอยู่แล้วก็ใช้ได้เลยโดยไม่ต้องแก้",
      )},
      { code: `type Store interface {
    Save(u User) error
}

type MemStore struct{ users map[int]User }

func (m *MemStore) Save(u User) error {   // now *MemStore is a Store
    m.users[u.ID] = u
    return nil
}

var _ Store = (*MemStore)(nil)   // compile-time check that it really satisfies Store` },
      { tip: L(
        "Keep interfaces small: one or two methods. The standard library's `io.Reader` has just `Read`. Go's saying is 'accept interfaces, return structs'.",
        "ทำ interface ให้เล็ก มีแค่ 1-2 method `io.Reader` ใน standard library มีแค่ `Read` คำพูดของ Go คือ 'รับเป็น interface คืนเป็น struct'",
      )},
      { h: L("Embedding instead of inheritance", "Embedding แทน inheritance") },
      { p: L(
        "Putting a type inside a struct without a field name **embeds** it. The embedded type's fields and methods are promoted, so you can call them directly on the outer struct. It looks like inheritance but is composition: the outer type contains an inner one.",
        "การใส่ type ลงใน struct โดยไม่ตั้งชื่อ field เรียกว่า **embed** field และ method ของ type ที่ embed จะถูกยกขึ้นมา เรียกจาก struct ด้านนอกได้โดยตรง ดูเหมือน inheritance แต่จริงๆ เป็น composition คือ type ด้านนอกมี type ด้านในอยู่ข้างใน",
      )},
      { code: `type Admin struct {
    User           // embedded
    Level int
}
a := Admin{User: User{Name: "Ada"}, Level: 1}
a.Greeting()   // promoted from User` },
      { h: L("Working with interface values", "การใช้ค่าที่เป็น interface") },
      { code: `var x any = "hello"           // any = interface{}

s, ok := x.(string)           // type assertion: ok is false if it isn't a string

switch v := x.(type) {        // type switch
case string: fmt.Println("string", v)
case int:    fmt.Println("int", v)
}` },
      { warn: L(
        "An interface holding a nil pointer is **not** nil. `var p *MemStore; var s Store = p; s != nil` is true, because the interface still stores the type. Return a literal `nil` when you mean 'nothing'. This is a classic Go interview question.",
        "interface ที่เก็บ pointer ที่เป็น nil **ไม่ได้** เป็น nil `var p *MemStore; var s Store = p; s != nil` เป็นจริง เพราะ interface ยังเก็บ type ไว้ ถ้าหมายถึง 'ไม่มีอะไร' ให้ return `nil` ตรงๆ เป็นคำถามสัมภาษณ์ Go คลาสสิก",
      )},
      { summary: [
        L("Structs hold data; tags like `json:\"id\"` guide encoders.", "struct เก็บข้อมูล tag อย่าง `json:\"id\"` บอก encoder ว่าทำอย่างไร"),
        L("Pointer receivers modify the original; value receivers get a copy.", "pointer receiver แก้ตัวจริง ส่วน value receiver ได้สำเนา"),
        L("Interfaces are satisfied implicitly. Keep them small and define them where used.", "interface ถูก implement อัตโนมัติ ทำให้เล็กและประกาศไว้ฝั่งที่ใช้"),
        L("Embedding is composition. An interface holding a nil pointer is not nil.", "embedding คือ composition และ interface ที่เก็บ nil pointer ไม่ได้เป็น nil"),
      ]},
    ],
  },
  {
    title: L("Errors & generics", "Error และ generic"),
    blocks: [
      { p: L(
        "Go has no exceptions. An error is an ordinary value that a function returns, and the caller checks it right away. This makes code a little longer but makes every failure point visible. This lesson covers how to create, wrap and inspect errors, then introduces generics, added in Go 1.18.",
        "Go ไม่มี exception error เป็นค่าธรรมดาที่ function คืนมา และผู้เรียกเช็กทันที โค้ดจึงยาวขึ้นนิดหน่อย แต่เห็นทุกจุดที่อาจล้มเหลวชัดเจน บทนี้สอนการสร้าง ห่อ และตรวจ error แล้วแนะนำ generic ที่เพิ่มเข้ามาใน Go 1.18",
      )},
      { h: L("Returning and checking errors", "การคืนและตรวจ error") },
      { p: L(
        "By convention, `error` is the last return value. `nil` means success. The caller checks `if err != nil` immediately and either handles it or returns it upward.",
        "ตามธรรมเนียม `error` เป็นค่าสุดท้ายที่คืน `nil` หมายถึงสำเร็จ ผู้เรียกเช็ก `if err != nil` ทันที แล้วจัดการเองหรือส่งต่อขึ้นไป",
      )},
      { code: `var ErrNotFound = errors.New("not found")    // a sentinel error

func Find(id int) (User, error) {
    u, ok := db[id]
    if !ok {
        return User{}, fmt.Errorf("find user %d: %w", id, ErrNotFound)
    }
    return u, nil
}` },
      { h: L("Wrapping with %w", "การห่อ error ด้วย %w") },
      { p: L(
        "As an error travels up, each layer can add context with `fmt.Errorf(\"...: %w\", err)`. The final message reads like a trail: `handle request: find user 9: not found`. The `%w` verb keeps the original error inside, so callers can still recognise it.",
        "เมื่อ error ถูกส่งขึ้นไป แต่ละชั้นเพิ่ม context ได้ด้วย `fmt.Errorf(\"...: %w\", err)` ข้อความสุดท้ายจะอ่านเหมือนเส้นทาง: `handle request: find user 9: not found` ส่วน `%w` เก็บ error ตัวเดิมไว้ข้างใน ผู้เรียกจึงยังจำได้ว่าเป็น error อะไร",
      )},
      { p: L(
        "To check an error, don't compare with `==`, because wrapping hides the original. `errors.Is` looks through every layer for a specific value. `errors.As` looks for a specific **type** and gives you access to its fields.",
        "การเช็ก error อย่าเทียบด้วย `==` เพราะการห่อจะซ่อนตัวเดิมไว้ `errors.Is` หาค่าที่ระบุผ่านทุกชั้น ส่วน `errors.As` หา error ที่เป็น **type** ที่ระบุ และให้เข้าถึง field ของมันได้",
      )},
      { code: `u, err := Find(9)
if errors.Is(err, ErrNotFound) {
    // respond 404
}

var ve *ValidationError
if errors.As(err, &ve) {
    fmt.Println("bad field:", ve.Field)
}` },
      { h: L("panic and recover", "panic และ recover") },
      { p: L(
        "`panic` stops normal execution and unwinds the stack. Use it only for bugs that should never happen, like an impossible state. `recover` catches a panic, but only inside a deferred function. Web servers use it to stop one bad request from crashing the whole process.",
        "`panic` หยุดการทำงานปกติและไล่ย้อน stack ใช้กับบั๊กที่ไม่ควรเกิดขึ้นเท่านั้น เช่นสถานะที่เป็นไปไม่ได้ ส่วน `recover` จับ panic ได้ แต่ต้องอยู่ใน function ที่ถูก defer เท่านั้น web server ใช้มันกันไม่ให้ request เดียวที่พังทำให้ทั้ง process ล่ม",
      )},
      { code: `defer func() {
    if r := recover(); r != nil {
        log.Println("recovered:", r)
    }
}()` },
      { h: L("Generics", "Generic") },
      { p: L(
        "Before Go 1.18 you had to write the same helper for every type, or use `any` and lose type safety. **Type parameters** go in square brackets. `any` means no constraint. A constraint can also be an interface listing allowed types; `~int` means 'int or any type whose underlying type is int'.",
        "ก่อน Go 1.18 ต้องเขียน helper ซ้ำทุก type หรือใช้ `any` แล้วเสียความปลอดภัยของ type **type parameter** อยู่ในวงเล็บเหลี่ยม `any` คือไม่มีข้อจำกัด และข้อจำกัดเป็น interface ที่ระบุ type ที่อนุญาตก็ได้ `~int` แปลว่า 'int หรือ type ใดๆ ที่ข้างใต้เป็น int'",
      )},
      { code: `func Map[T, U any](xs []T, f func(T) U) []U {
    out := make([]U, 0, len(xs))
    for _, x := range xs {
        out = append(out, f(x))
    }
    return out
}
Map([]int{1, 2}, func(n int) string { return fmt.Sprint(n) })   // []string

type Number interface{ ~int | ~int64 | ~float64 }

func Sum[T Number](xs []T) (total T) {
    for _, x := range xs { total += x }
    return
}` },
      { summary: [
        L("Errors are values, returned last and checked immediately.", "error เป็นค่าธรรมดา คืนเป็นตัวสุดท้ายและเช็กทันที"),
        L("Wrap with `%w` to add context; check with `errors.Is` (value) and `errors.As` (type).", "ห่อด้วย `%w` เพื่อเพิ่ม context เช็กด้วย `errors.Is` (ค่า) และ `errors.As` (type)"),
        L("`panic` is for impossible states; `recover` only works in a deferred function.", "`panic` ใช้กับสถานะที่เป็นไปไม่ได้ `recover` ใช้ได้ใน function ที่ defer เท่านั้น"),
        L("Generics use `[T any]` or a constraint interface like `~int | ~float64`.", "generic ใช้ `[T any]` หรือ interface ที่เป็นข้อจำกัดเช่น `~int | ~float64`"),
      ]},
    ],
  },
  {
    title: L("Goroutines, channels & sync", "Goroutine, channel และ sync"),
    blocks: [
      { p: L(
        "Concurrency is the main reason teams choose Go. A **goroutine** is a function running concurrently, managed by the Go runtime rather than the OS. It starts with a few kilobytes of stack, so a program can run hundreds of thousands of them. **Channels** let goroutines pass values to each other safely. This lesson builds a worker pool step by step, then covers `select`, `context` and mutexes.",
        "concurrency คือเหตุผลหลักที่ทีมเลือก Go **goroutine** คือ function ที่ทำงานพร้อมกัน โดย runtime ของ Go เป็นผู้จัดการแทน OS เริ่มต้นใช้ stack แค่ไม่กี่ KB โปรแกรมหนึ่งจึงรันได้เป็นแสนตัว ส่วน **channel** ให้ goroutine ส่งค่าหากันได้อย่างปลอดภัย บทนี้สร้าง worker pool ทีละขั้น แล้วต่อด้วย `select`, `context` และ mutex",
      )},
      { h: L("Starting goroutines and waiting for them", "การเริ่ม goroutine และการรอให้เสร็จ") },
      { p: L(
        "Put `go` before a function call to run it in a new goroutine. `main` does **not** wait for goroutines, so when it returns the program exits. A `sync.WaitGroup` counts running goroutines: `Add(1)` before starting each one, `Done()` when it finishes, and `Wait()` blocks until the count reaches zero.",
        "ใส่ `go` หน้าคำสั่งเรียก function เพื่อรันใน goroutine ใหม่ `main` **ไม่ได้** รอ goroutine เมื่อ main จบโปรแกรมก็จบ `sync.WaitGroup` นับ goroutine ที่ทำงานอยู่ `Add(1)` ก่อนเริ่มแต่ละตัว `Done()` เมื่อเสร็จ และ `Wait()` รอจนกว่าจะนับถึงศูนย์",
      )},
      { h: L("Channels", "Channel") },
      { p: L(
        "A channel is a typed pipe. `ch <- v` sends and `v := <-ch` receives. An **unbuffered** channel (`make(chan int)`) makes the sender wait until a receiver takes the value, so the two goroutines meet. A **buffered** channel (`make(chan int, 100)`) lets the sender continue until the buffer is full. In a function signature, `<-chan` means receive-only and `chan<-` means send-only.",
        "channel คือท่อที่มี type `ch <- v` ส่ง และ `v := <-ch` รับ channel แบบ **ไม่มี buffer** (`make(chan int)`) ทำให้ผู้ส่งรอจนกว่าผู้รับจะรับค่า สอง goroutine จึงมาเจอกัน ส่วนแบบ **มี buffer** (`make(chan int, 100)`) ให้ผู้ส่งทำต่อได้จนกว่า buffer จะเต็ม ใน signature ของ function `<-chan` แปลว่ารับอย่างเดียว และ `chan<-` แปลว่าส่งอย่างเดียว",
      )},
      { h: L("A worker pool", "Worker pool") },
      { p: L(
        "Here three workers read jobs from one channel and write results to another. `range jobs` keeps receiving until the channel is **closed** and empty. The sender closes `jobs` when there is no more work; then each worker's loop ends, it calls `Done()`, and `Wait()` returns.",
        "ในตัวอย่างนี้ worker 3 ตัวอ่านงานจาก channel หนึ่งแล้วเขียนผลลงอีก channel `range jobs` รับค่าไปเรื่อยๆ จนกว่า channel จะถูก **ปิด** และว่าง ผู้ส่งปิด `jobs` เมื่อไม่มีงานแล้ว loop ของ worker แต่ละตัวจะจบ เรียก `Done()` แล้ว `Wait()` ก็คืนค่า",
      )},
      { code: `func worker(id int, jobs <-chan int, results chan<- int, wg *sync.WaitGroup) {
    defer wg.Done()
    for j := range jobs {        // stops when jobs is closed
        results <- j * 2
    }
}

func main() {
    jobs := make(chan int, 100)
    results := make(chan int, 100)
    var wg sync.WaitGroup

    for w := 1; w <= 3; w++ {
        wg.Add(1)
        go worker(w, jobs, results, &wg)
    }
    for i := 1; i <= 9; i++ {
        jobs <- i
    }
    close(jobs)        // only the SENDER closes a channel

    wg.Wait()
    close(results)
    for r := range results {
        fmt.Println(r)
    }
}` },
      { warn: L(
        "Sending on a closed channel **panics**. Receiving from a closed channel returns the zero value immediately, with `ok == false` in `v, ok := <-ch`. That is why only the sender should close, and only once.",
        "การส่งเข้า channel ที่ปิดแล้วจะ **panic** ส่วนการรับจาก channel ที่ปิดแล้วจะได้ zero value ทันที และ `ok == false` ใน `v, ok := <-ch` จึงควรให้ผู้ส่งเป็นคนปิด และปิดครั้งเดียว",
      )},
      { h: L("select, timeouts and cancellation", "select, timeout และการยกเลิก") },
      { p: L(
        "`select` waits on several channel operations and runs whichever is ready first. Combined with `context.Context`, it is how Go code handles timeouts and cancellation. By convention, any function that does I/O takes `ctx context.Context` as its first parameter, so callers can cancel it.",
        "`select` รอหลาย channel พร้อมกันแล้วทำตัวที่พร้อมก่อน ใช้คู่กับ `context.Context` เป็นวิธีที่โค้ด Go จัดการ timeout และการยกเลิก ตามธรรมเนียม function ที่ทำ I/O จะรับ `ctx context.Context` เป็น parameter ตัวแรก เพื่อให้ผู้เรียกยกเลิกได้",
      )},
      { code: `ctx, cancel := context.WithTimeout(context.Background(), 2*time.Second)
defer cancel()

select {
case msg := <-inbox:
    handle(msg)
case <-ctx.Done():          // timed out or cancelled
    return ctx.Err()
}` },
      { h: L("Mutexes and data races", "Mutex และ data race") },
      { p: L(
        "When several goroutines update the same variable, use a `sync.Mutex` (or `sync/atomic` for simple counters). Without one you get a **data race**: random wrong results that only appear sometimes. Go has a built-in race detector; run your tests with `go test -race`.",
        "เมื่อหลาย goroutine อัปเดตตัวแปรเดียวกัน ให้ใช้ `sync.Mutex` (หรือ `sync/atomic` สำหรับตัวนับง่ายๆ) ถ้าไม่ใช้จะเกิด **data race** ได้ผลผิดแบบสุ่มที่เกิดแค่บางครั้ง Go มีตัวตรวจ race ในตัว ให้รัน test ด้วย `go test -race`",
      )},
      { code: `var (
    mu      sync.Mutex
    counter int
)

mu.Lock()
counter++
mu.Unlock()

atomic.AddInt64(&hits, 1)   // lock-free for a single number` },
      { tip: L(
        "Go's motto: 'Don't communicate by sharing memory; share memory by communicating.' Use channels when you hand data from one goroutine to another, and a mutex when several goroutines need to read or update one shared value.",
        "คติของ Go: 'อย่าสื่อสารด้วยการแชร์ memory แต่ให้แชร์ memory ด้วยการสื่อสาร' ใช้ channel เมื่อส่งข้อมูลจาก goroutine หนึ่งไปอีกตัว และใช้ mutex เมื่อหลาย goroutine ต้องอ่านหรืออัปเดตค่าเดียวกัน",
      )},
      { summary: [
        L("`go f()` starts a goroutine; `main` doesn't wait, so use a WaitGroup.", "`go f()` เริ่ม goroutine และ `main` ไม่รอ จึงต้องใช้ WaitGroup"),
        L("Unbuffered channels synchronise; buffered ones queue. Only the sender closes.", "channel ไม่มี buffer ทำให้รอกัน แบบมี buffer เข้าคิวได้ และผู้ส่งเท่านั้นที่ปิด"),
        L("`select` + `context` handle timeouts and cancellation.", "`select` + `context` จัดการ timeout และการยกเลิก"),
        L("Guard shared state with a mutex and test with `-race`.", "ป้องกัน state ที่แชร์ด้วย mutex และ test ด้วย `-race`"),
      ]},
    ],
  },
];
