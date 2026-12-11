import { L, type Lesson } from "../types";

const LANG = L("The language", "ตัวภาษา");
const BACKEND = L("Building backends", "สร้าง backend");

export const lessons: Lesson[] = [
  {
    section: LANG,
    title: L("Basics: variables, types & functions", "พื้นฐาน: ตัวแปร, type และ function"),
    blocks: [
      { p: L(
        "Go was designed at Google to be small and boring in a good way: one way to loop, one formatting style (`gofmt`), fast compiles, and a single static binary you can copy to a server. Companies pick it for backend services and infrastructure tools (Docker and Kubernetes are written in Go). This lesson covers the building blocks you'll see in every Go file.",
        "Go ถูกออกแบบที่ Google ให้เล็กและเรียบง่ายแบบน่าเบื่อในทางที่ดี มี loop แบบเดียว รูปแบบการจัดโค้ดแบบเดียว (`gofmt`) compile เร็ว และได้ binary ไฟล์เดียวที่ copy ไปวางบน server ได้เลย บริษัทเลือกใช้กับ backend service และเครื่องมือ infrastructure (Docker และ Kubernetes เขียนด้วย Go) บทนี้สอนชิ้นส่วนพื้นฐานที่เจอในไฟล์ Go ทุกไฟล์",
      )},
      { h: L("Go compared with languages you know", "Go เทียบกับภาษาที่รู้จักแล้ว") },
      { p: L(
        "It helps to place Go next to Java, JavaScript and Python before you write any code. Each comparison below explains one design choice you will meet again and again.",
        "ก่อนเขียนโค้ด ลองวาง Go ไว้ข้างๆ Java, JavaScript และ Python ก่อน แต่ละข้อด้านล่างอธิบายการออกแบบหนึ่งอย่างที่จะเจอซ้ำไปเรื่อยๆ",
      )},
      { list: [
        L("**Like Java, Go is statically typed and compiled.** The compiler checks types before the program runs, so many bugs are caught early. Unlike Java, there is no JVM: `go build` produces a native program that runs directly on the machine.", "**เหมือน Java ตรงที่ Go มี type แบบ static และต้อง compile** compiler ตรวจ type ก่อนโปรแกรมรัน บั๊กหลายตัวจึงถูกจับได้เร็ว แต่ต่างจาก Java ตรงที่ไม่มี JVM: `go build` สร้างโปรแกรม native ที่รันบนเครื่องได้ตรงๆ"),
        L("**Like Python, Go code is short.** The compiler infers types with `:=`, so you rarely write a type twice. There are no classes, no `public static void`, and no getters and setters by habit.", "**เหมือน Python ตรงที่โค้ด Go สั้น** compiler เดา type ให้ด้วย `:=` จึงแทบไม่ต้องเขียน type ซ้ำ ไม่มี class ไม่มี `public static void` และไม่ต้องเขียน getter/setter ตามความเคยชิน"),
        L("**Unlike Node.js, Go runs code on many CPU cores at once.** Node.js runs your JavaScript on one thread with an event loop. Go has **goroutines**, lightweight threads that the runtime spreads across all cores. A Go web server handles each request in its own goroutine, and you write normal blocking code.", "**ต่างจาก Node.js ตรงที่ Go รันโค้ดบนหลาย CPU core พร้อมกัน** Node.js รัน JavaScript บน thread เดียวผ่าน event loop ส่วน Go มี **goroutine** ซึ่งเป็น thread น้ำหนักเบาที่ runtime กระจายไปทุก core web server ของ Go รับแต่ละ request ใน goroutine ของมันเอง และเราเขียนโค้ดแบบ blocking ธรรมดาได้"),
        L("**Unlike all three, Go has no exceptions.** Errors are ordinary return values that you check with `if err != nil`. A later lesson explains why.", "**ต่างจากทั้งสามภาษาตรงที่ Go ไม่มี exception** error เป็นค่าที่ return มาธรรมดา แล้วเราเช็กด้วย `if err != nil` บทถัดๆ ไปจะอธิบายว่าทำไม"),
      ]},
      { h: L("Running Go code", "การรันโค้ด Go") },
      { p: L(
        "The `go` command does everything: it runs, builds, tests and formats code. `go run` compiles to a temporary file and runs it, which is handy while learning. `go build` writes a real executable that you can copy to a server. `gofmt` (or `go fmt`) rewrites your file in the one official style, so Go teams never argue about tabs or brace position.",
        "คำสั่ง `go` ทำได้ทุกอย่าง ทั้งรัน build test และจัดรูปแบบโค้ด `go run` compile ไปเป็นไฟล์ชั่วคราวแล้วรันเลย สะดวกตอนเรียน ส่วน `go build` สร้าง executable จริงที่ copy ไปวางบน server ได้ และ `gofmt` (หรือ `go fmt`) เขียนไฟล์ใหม่ให้อยู่ในรูปแบบทางการแบบเดียว ทีม Go จึงไม่ต้องเถียงกันเรื่อง tab หรือตำแหน่งวงเล็บปีกกา",
      )},
      { code: `$ go version
go version go1.27.4 darwin/arm64   # any 1.22 or newer works for this track
$ go run main.go        # compile + run, nothing saved
hello
$ go build -o hello .   # make an executable called hello
$ ./hello
hello
$ go fmt ./...          # format every file in this module`, lang: "bash" },
      { h: L("A complete program", "โปรแกรมที่สมบูรณ์") },
      { p: L(
        "Every Go file starts with a `package` line. An executable program lives in `package main` and starts at `func main()`. Imports come from the standard library (`fmt`, `strings`, `sort`) or from modules listed in `go.mod`.",
        "ไฟล์ Go ทุกไฟล์เริ่มด้วยบรรทัด `package` โปรแกรมที่รันได้อยู่ใน `package main` และเริ่มทำงานที่ `func main()` ส่วน import มาจาก standard library (`fmt`, `strings`, `sort`) หรือจาก module ที่ระบุใน `go.mod`",
      )},
      { code: `package main          // 1. this file belongs to the "main" package

import "fmt"          // 2. fmt = formatted input/output from the standard library

func main() {         // 3. the program starts here
    fmt.Println("hello")
}
// Output:
// hello`, lang: "go" },
      { p: L(
        "Read it line by line. (1) `package main` tells Go this is a program, not a library. (2) `import \"fmt\"` makes the `fmt` package available; you then call its functions as `fmt.Something`. (3) `func main()` takes no arguments and returns nothing. When `main` returns, the program exits. In Java the same thing needs a class and `public static void main(String[] args)`.",
        "อ่านทีละบรรทัด (1) `package main` บอก Go ว่านี่คือโปรแกรม ไม่ใช่ library (2) `import \"fmt\"` ทำให้ใช้ package `fmt` ได้ แล้วเรียก function ของมันว่า `fmt.อะไรสักอย่าง` (3) `func main()` ไม่รับ argument และไม่คืนค่า เมื่อ `main` จบโปรแกรมก็จบ ใน Java เรื่องเดียวกันนี้ต้องมี class และ `public static void main(String[] args)`",
      )},
      { h: L("Declaring variables", "การประกาศตัวแปร") },
      { p: L(
        "There are two ways to declare a variable. `var` works everywhere and lets you state the type. `:=` is the short form: it declares and infers the type in one step, but only works inside functions. Most code inside functions uses `:=`.",
        "การประกาศตัวแปรมี 2 แบบ `var` ใช้ได้ทุกที่และระบุ type ได้ ส่วน `:=` เป็นแบบย่อ ประกาศและ infer type ในขั้นตอนเดียว แต่ใช้ได้เฉพาะใน function โค้ดใน function ส่วนใหญ่จึงใช้ `:=`",
      )},
      { p: L(
        "Notice the type comes **after** the name: `var count int`, not `int count` as in Java. Go's designers chose this because it reads left to right: 'variable count, of type int'.",
        "สังเกตว่า type อยู่ **หลัง** ชื่อ: `var count int` ไม่ใช่ `int count` แบบ Java ผู้ออกแบบ Go เลือกแบบนี้เพราะอ่านจากซ้ายไปขวาได้เลยว่า 'ตัวแปร count เป็น type int'",
      )},
      { code: `var count int = 3
name := "Ada"          // type inferred as string
const pi = 3.14
var zero int           // never assigned: it holds the zero value 0
var empty string       // ""
var flag bool          // false

fmt.Println(count, name, pi, zero, flag)
fmt.Printf("%q\\n", empty)
// Output:
// 3 Ada 3.14 0 false
// ""`, lang: "go" },
      { p: L(
        "Go has no 'uninitialised' variables. Every type has a **zero value**: `0` for numbers, `\"\"` for strings, `false` for booleans and `nil` for pointers, slices, maps, channels and interfaces. Well-designed Go types are useful at their zero value, for example `var sb strings.Builder` or `var mu sync.Mutex` work without any setup.",
        "Go ไม่มีตัวแปรที่ 'ยังไม่ได้กำหนดค่า' ทุก type มี **zero value**: `0` สำหรับตัวเลข, `\"\"` สำหรับ string, `false` สำหรับ boolean และ `nil` สำหรับ pointer, slice, map, channel และ interface type ที่ออกแบบดีใน Go ใช้งานได้ตั้งแต่ zero value เช่น `var sb strings.Builder` หรือ `var mu sync.Mutex` ใช้ได้เลยโดยไม่ต้องตั้งค่า",
      )},
      { p: L(
        "Compare: in JavaScript an unassigned `let x;` is `undefined`, and in Java a local variable you never assign won't compile. Go picks a third option: it always fills in a safe default. `nil` is Go's word for 'no value', like `null` in Java or `None` in Python, but it only exists for pointer-like types.",
        "เทียบกัน: ใน JavaScript `let x;` ที่ไม่ได้กำหนดค่าเป็น `undefined` ส่วนใน Java ตัวแปร local ที่ไม่เคยกำหนดค่าจะ compile ไม่ผ่าน Go เลือกทางที่สาม คือเติมค่า default ที่ปลอดภัยให้เสมอ `nil` คือคำของ Go ที่แปลว่า 'ไม่มีค่า' คล้าย `null` ใน Java หรือ `None` ใน Python แต่มีเฉพาะกับ type ที่เหมือน pointer เท่านั้น",
      )},
      { warn: L(
        "`:=` needs at least one **new** name on the left. Writing `x := 2` twice in the same block is a compile error (`no new variables on left side of :=`). Use plain `=` to change a variable that already exists.",
        "`:=` ต้องมีชื่อ **ใหม่** อย่างน้อยหนึ่งตัวทางซ้าย การเขียน `x := 2` ซ้ำสองครั้งใน block เดียวกันจะ compile ไม่ผ่าน (`no new variables on left side of :=`) ถ้าจะเปลี่ยนค่าตัวแปรที่มีอยู่แล้วให้ใช้ `=` ธรรมดา",
      )},
      { h: L("Basic types and conversions", "type พื้นฐานและการแปลง type") },
      { p: L(
        "The types you will use most are `int` (a whole number, 64-bit on modern machines), `float64` (a decimal number), `string`, `bool`, `byte` (one byte of data) and `rune` (one Unicode character). Go **never converts types for you**. Adding an `int` to a `float64` is a compile error. You must convert explicitly with `float64(x)`. JavaScript would silently convert, and Java would widen `int` to `double` automatically; Go refuses so that every conversion is visible.",
        "type ที่ใช้บ่อยที่สุดคือ `int` (จำนวนเต็ม บนเครื่องสมัยนี้เป็น 64 bit), `float64` (ทศนิยม), `string`, `bool`, `byte` (ข้อมูลหนึ่ง byte) และ `rune` (ตัวอักษร Unicode หนึ่งตัว) Go **ไม่แปลง type ให้เองเลย** การบวก `int` กับ `float64` compile ไม่ผ่าน ต้องแปลงเองด้วย `float64(x)` JavaScript จะแปลงให้เงียบๆ และ Java จะขยาย `int` เป็น `double` ให้อัตโนมัติ แต่ Go ไม่ยอม เพื่อให้เห็นการแปลงทุกจุด",
      )},
      { p: L(
        "Converting between numbers and text uses the `strconv` package. `strconv.Atoi` ('ASCII to integer') parses text and returns **two** values: the number and an error, because the text might not be a number. `strconv.Itoa` goes the other way.",
        "การแปลงระหว่างตัวเลขกับข้อความใช้ package `strconv` `strconv.Atoi` (ย่อจาก 'ASCII to integer') แปลงข้อความเป็นตัวเลขและคืน **สอง** ค่า คือตัวเลขกับ error เพราะข้อความอาจไม่ใช่ตัวเลข ส่วน `strconv.Itoa` แปลงกลับ",
      )},
      { code: `x := 10
f := float64(x) / 4          // convert first, then divide
fmt.Println(f)               // 2.5

s := strconv.Itoa(x) + "!"   // int -> string
fmt.Println(s)               // 10!

n, err := strconv.Atoi("4x2")
fmt.Println(n, err)
// Output:
// 0 strconv.Atoi: parsing "4x2": invalid syntax`, lang: "go" },
      { warn: L(
        "`string(65)` does **not** give `\"65\"`. It treats 65 as a character code and gives `\"A\"`, and `go vet` warns about it. Use `strconv.Itoa(65)` or `fmt.Sprint(65)` to get the text `\"65\"`.",
        "`string(65)` **ไม่ได้** ให้ `\"65\"` มันมอง 65 เป็นรหัสตัวอักษรแล้วให้ `\"A\"` และ `go vet` จะเตือน ถ้าต้องการข้อความ `\"65\"` ให้ใช้ `strconv.Itoa(65)` หรือ `fmt.Sprint(65)`",
      )},
      { h: L("Printing with fmt", "การพิมพ์ด้วย fmt") },
      { p: L(
        "`fmt.Println` prints its arguments separated by spaces, then a newline. `fmt.Printf` takes a **format string** with verbs that start with `%`, like `printf` in C or `String.format` in Java. `fmt.Sprintf` does the same but returns the string instead of printing it. These verbs are worth learning now because you'll use them for logging and debugging:",
        "`fmt.Println` พิมพ์ argument คั่นด้วยช่องว่างแล้วขึ้นบรรทัดใหม่ `fmt.Printf` รับ **format string** ที่มี verb ขึ้นต้นด้วย `%` เหมือน `printf` ใน C หรือ `String.format` ใน Java ส่วน `fmt.Sprintf` ทำแบบเดียวกันแต่คืนเป็น string แทนการพิมพ์ verb เหล่านี้ควรจำตั้งแต่ตอนนี้เพราะจะใช้ตอน log และ debug:",
      )},
      { code: `count, name, pi, flag := 3, "Ada", 3.14, false
fmt.Printf("%d %s %.2f %v %T\\n", count, name, pi, flag, pi)
// Output:
// 3 Ada 3.14 false float64

// %d  integer          %s  string        %q  quoted string
// %.2f  2 decimals     %v  any value     %+v struct with field names
// %T  the type         %%  a literal percent sign`, lang: "go" },
      { h: L("Functions return several values", "function คืนค่าได้หลายค่า") },
      { p: L(
        "A Go function can return more than one value. This is how Go reports errors: the last return value is an `error`, as you'll see in a later lesson. When parameters share a type, you can write it once (`a, b int`).",
        "function ใน Go คืนค่าได้มากกว่าหนึ่งค่า นี่คือวิธีที่ Go รายงาน error: ค่าสุดท้ายที่คืนเป็น `error` ซึ่งจะเห็นในบทถัดๆ ไป ถ้า parameter มี type เดียวกัน เขียน type ครั้งเดียวได้ (`a, b int`)",
      )},
      { code: `func divmod(a, b int) (int, int) {
    return a / b, a % b
}

q, r := divmod(7, 2)          // q = 3, r = 1
fmt.Println(q, r)             // 3 1
_, r = divmod(9, 4)           // _ ignores a value you don't need
fmt.Println(r)                // 1`, lang: "go" },
      { p: L(
        "Follow the call `divmod(7, 2)`. Inside, `a` is 7 and `b` is 2. `7 / 2` with two ints is **integer division**, so the result is 3, not 3.5. `7 % 2` is the remainder, 1. The function returns both, and `q, r :=` catches them in order. In Python you'd return a tuple; in Java you'd need a small class or an array. In Go, multiple returns are built in.",
        "ไล่การเรียก `divmod(7, 2)` ข้างใน `a` คือ 7 และ `b` คือ 2 `7 / 2` ที่เป็น int ทั้งคู่คือ **การหารจำนวนเต็ม** ผลจึงเป็น 3 ไม่ใช่ 3.5 ส่วน `7 % 2` คือเศษ ได้ 1 function คืนทั้งสองค่า และ `q, r :=` รับไว้ตามลำดับ ใน Python จะคืนเป็น tuple ใน Java ต้องสร้าง class เล็กๆ หรือ array แต่ใน Go การคืนหลายค่ามีในตัวภาษาเลย",
      )},
      { warn: L(
        "Integer division rounds **toward zero**: `-7 / 2` is `-3` in Go (same as Java), but `-7 // 2` is `-4` in Python. If you need decimals, convert first: `7.0 / 2` or `float64(a) / float64(b)` gives `3.5`.",
        "การหารจำนวนเต็มปัด **เข้าหาศูนย์**: `-7 / 2` ได้ `-3` ใน Go (เหมือน Java) แต่ `-7 // 2` ได้ `-4` ใน Python ถ้าต้องการทศนิยมให้แปลงก่อน: `7.0 / 2` หรือ `float64(a) / float64(b)` ได้ `3.5`",
      )},
      { h: L("if and switch", "if และ switch") },
      { p: L(
        "`if` has no parentheses around the condition, and the braces are always required, even for one line. A useful Go feature is the **init statement**: you can run a short statement before the condition, separated by `;`. Variables declared there only exist inside the `if` and its `else`. This is used constantly with errors.",
        "`if` ไม่มีวงเล็บรอบเงื่อนไข และต้องมีวงเล็บปีกกาเสมอแม้มีบรรทัดเดียว feature ที่มีประโยชน์ของ Go คือ **init statement**: รันคำสั่งสั้นๆ ก่อนเงื่อนไขได้ โดยคั่นด้วย `;` ตัวแปรที่ประกาศตรงนั้นมีอยู่แค่ใน `if` และ `else` ของมัน ใช้กับ error ตลอดเวลา",
      )},
      { code: `if v, err := strconv.Atoi("42"); err == nil {
    fmt.Println("parsed", v+1)      // parsed 43
}
// v and err don't exist out here`, lang: "go" },
      { p: L(
        "`switch` in Go does **not** fall through to the next case, so you never write `break` (the opposite of Java and JavaScript). A `switch` with no value after it works like a clean chain of `if / else if`.",
        "`switch` ใน Go **ไม่** ไหลต่อไป case ถัดไป จึงไม่ต้องเขียน `break` (ตรงข้ามกับ Java และ JavaScript) และ `switch` ที่ไม่มีค่าตามหลังทำงานเหมือน `if / else if` ที่เรียงต่อกันอย่างเป็นระเบียบ",
      )},
      { code: `func grade(score int) string {
    switch {
    case score >= 80:
        return "A"
    case score >= 70:
        return "B"
    default:
        return "F"
    }
}

fmt.Println(grade(85), grade(72), grade(10))   // A B F`, lang: "go" },
      { h: L("Loops and defer", "Loop และ defer") },
      { p: L(
        "`for` is Go's only loop keyword, but it covers every case: the classic three-part loop, a while-style loop, an infinite loop, and `range` over a slice, map, string or channel. Since Go 1.22 you can also range over a number.",
        "`for` เป็นคำสั่ง loop เดียวของ Go แต่ครอบคลุมทุกกรณี ทั้ง loop สามส่วนแบบคลาสสิก loop แบบ while, loop ไม่รู้จบ และ `range` ผ่าน slice, map, string หรือ channel ตั้งแต่ Go 1.22 ยัง range ผ่านตัวเลขได้ด้วย",
      )},
      { code: `for i := 0; i < 3; i++ {             // classic: prints 0 1 2
    fmt.Print(i, " ")
}

n := 20
for n > 1 {                          // "while": 20 -> 10 -> 5 -> 2 -> 1
    n /= 2
}
fmt.Println(n)                       // 1

for { break }                        // forever (until break)

for i, v := range []string{"a", "b"} {
    fmt.Println(i, v)                // 0 a, then 1 b
}

for i := range 3 {                   // Go 1.22+: 0 1 2
    fmt.Print(i, " ")
}`, lang: "go" },
      { p: L(
        "`defer` schedules a call to run when the surrounding function returns, whether it returns normally or with an error. Put cleanup right next to the code that needs it. It plays the role of `finally` in Java or a `with` block in Python.",
        "`defer` นัดให้คำสั่งทำงานตอนที่ function รอบนอกจบ ไม่ว่าจะจบปกติหรือจบด้วย error ทำให้เขียนโค้ด cleanup ไว้ติดกับโค้ดที่ต้องการมันได้ ทำหน้าที่เหมือน `finally` ใน Java หรือ block `with` ใน Python",
      )},
      { code: `f, err := os.Open("data.txt")
if err != nil { return err }
defer f.Close()          // runs when this function returns
// ... read from f ...`, lang: "go" },
      { p: L(
        "When there are several `defer` calls, they run in **reverse** order, like plates taken off a stack. Here is the order step by step:",
        "ถ้ามี `defer` หลายตัว จะทำงาน **กลับลำดับ** เหมือนหยิบจานออกจากกอง ลำดับเป็นแบบนี้:",
      )},
      { code: `func cleanup() {
    defer fmt.Println("deferred 1")   // pushed first, runs last
    defer fmt.Println("deferred 2")   // pushed second, runs first
    fmt.Println("body")
}
// Output:
// body
// deferred 2
// deferred 1`, lang: "go" },
      { h: L("Rules the compiler enforces", "กฎที่ compiler บังคับ") },
      { list: [
        L("Names starting with a **capital letter** (`User`, `Save`) are exported from the package. Lowercase names are private. There are no `public`/`private` keywords.", "ชื่อที่ขึ้นต้นด้วย **ตัวพิมพ์ใหญ่** (`User`, `Save`) ถูก export ออกจาก package ส่วนตัวพิมพ์เล็กเป็น private ไม่มีคำว่า `public`/`private`"),
        L("An unused variable or import is a **compile error**, not a warning. Use `_` to discard values on purpose.", "ตัวแปรหรือ import ที่ไม่ได้ใช้เป็น **compile error** ไม่ใช่แค่ warning ใช้ `_` เมื่อตั้งใจทิ้งค่า"),
        L("Deferred calls run in last-in, first-out order.", "คำสั่งที่ defer ไว้ทำงานแบบเข้าหลังออกก่อน (LIFO)"),
        L("The opening brace `{` must be on the same line as `func`, `if` or `for`. Go inserts semicolons at line ends, so a brace on the next line breaks the code.", "วงเล็บปีกกาเปิด `{` ต้องอยู่บรรทัดเดียวกับ `func`, `if` หรือ `for` เพราะ Go ใส่ semicolon ให้ท้ายบรรทัดเอง ถ้าย้ายวงเล็บลงบรรทัดใหม่โค้ดจะพัง"),
      ]},
      { tip: L(
        "Set your editor to run `gofmt` (or `goimports`, which also adds and removes imports) on save. Then the unused-import error mostly disappears, and your code always looks like everyone else's.",
        "ตั้ง editor ให้รัน `gofmt` (หรือ `goimports` ซึ่งเพิ่มและลบ import ให้ด้วย) ทุกครั้งที่ save แล้ว error เรื่อง import ที่ไม่ได้ใช้จะแทบหายไป และโค้ดเราจะหน้าตาเหมือนของคนอื่นเสมอ",
      )},
      { summary: [
        L("`:=` declares and infers inside functions; `var` works everywhere.", "`:=` ประกาศและ infer ใน function ส่วน `var` ใช้ได้ทุกที่"),
        L("Every type has a zero value; there is no uninitialised state.", "ทุก type มี zero value ไม่มีสถานะที่ยังไม่กำหนดค่า"),
        L("No automatic type conversion: write `float64(x)`; parse text with `strconv`.", "ไม่มีการแปลง type อัตโนมัติ: เขียน `float64(x)` และแปลงข้อความด้วย `strconv`"),
        L("Functions return multiple values; `for` is the only loop; `switch` doesn't fall through; `defer` handles cleanup.", "function คืนได้หลายค่า `for` เป็น loop เดียว `switch` ไม่ไหลต่อ `defer` ใช้ทำ cleanup"),
        L("Capital letter = exported. Unused variables don't compile.", "ตัวพิมพ์ใหญ่ = export ตัวแปรที่ไม่ใช้ compile ไม่ผ่าน"),
      ]},
    ],
  },
  {
    section: LANG,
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
      { p: L(
        "Define the two words carefully. **Length** is how many items you can use right now. **Capacity** is how many items fit in the underlying array before Go must allocate a new one. A slice works like Java's `ArrayList`, a JavaScript array or a Python list, but Go lets you see and control the capacity.",
        "นิยามสองคำนี้ให้ชัด **length** คือจำนวนข้อมูลที่ใช้ได้ตอนนี้ **capacity** คือจำนวนข้อมูลที่ array ข้างใต้รับได้ก่อนที่ Go ต้องจองอันใหม่ slice ทำงานคล้าย `ArrayList` ของ Java, array ของ JavaScript หรือ list ของ Python แต่ Go ให้เราเห็นและควบคุม capacity ได้",
      )},
      { code: `nums := []int{3, 1, 2}
fmt.Println(len(nums), cap(nums))        // 3 3   (full)

nums = append(nums, 4)                   // ALWAYS assign the result back
fmt.Println(nums, len(nums), cap(nums))  // [3 1 2 4] 4 6  (new, bigger array)

buf := make([]int, 0, 100)   // length 0, room for 100 without reallocating
fmt.Println(len(buf), cap(buf))          // 0 100

a := make([]int, 3)          // length 3, filled with zero values
fmt.Println(a)                           // [0 0 0]`, lang: "go" },
      { p: L(
        "Step by step: `nums` starts with length 3 and capacity 3, so it is full. `append` has no room, so it allocates a bigger array (here capacity 6; the exact growth rule is a runtime detail), copies 3, 1, 2 into it, writes 4, and returns a slice that points to the **new** array. If you didn't assign the result back, `nums` would still point at the old, full array.",
        "ทีละขั้น: `nums` เริ่มด้วย length 3 และ capacity 3 จึงเต็มแล้ว `append` ไม่มีที่ว่าง เลยจอง array ที่ใหญ่กว่า (ตรงนี้ได้ capacity 6 ส่วนกฎการขยายที่แน่นอนเป็นรายละเอียดของ runtime) copy 3, 1, 2 ไปใส่ เขียน 4 แล้วคืน slice ที่ชี้ไปยัง array **ใหม่** ถ้าไม่ assign ผลลัพธ์กลับ `nums` จะยังชี้ไปที่ array เก่าที่เต็มอยู่",
      )},
      { warn: L(
        "Because `append` may return a slice pointing at a **new** array, you must always write `s = append(s, x)`. Calling `append(s, x)` without assigning the result is a bug the compiler rejects.",
        "เพราะ `append` อาจคืน slice ที่ชี้ไปยัง array **ใหม่** จึงต้องเขียน `s = append(s, x)` เสมอ การเรียก `append(s, x)` โดยไม่ assign ผลลัพธ์เป็นบั๊กที่ compiler ไม่ยอม",
      )},
      { tip: L(
        "If you know roughly how many items you'll add, create the slice with `make([]T, 0, n)`. Then `append` never needs to reallocate and copy, which is faster for big loops.",
        "ถ้ารู้คร่าวๆ ว่าจะเพิ่มกี่ตัว ให้สร้าง slice ด้วย `make([]T, 0, n)` แล้ว `append` จะไม่ต้องจองใหม่และ copy เลย เร็วกว่าเมื่อ loop ใหญ่ๆ",
      )},
      { h: L("Sub-slices share memory", "sub-slice ใช้ memory ร่วมกัน") },
      { p: L(
        "Slicing (`nums[1:3]`) does not copy. The new slice points into the **same** array, so writing through one changes the other. This is efficient, but it surprises people. Copy explicitly when you need an independent slice.",
        "การ slice (`nums[1:3]`) ไม่ได้ copy slice ใหม่ชี้ไปที่ array **เดียวกัน** การเขียนผ่านตัวหนึ่งจึงเปลี่ยนอีกตัวด้วย วิธีนี้มีประสิทธิภาพแต่ทำให้คนงง ถ้าต้องการ slice ที่แยกขาดกันให้ copy เอง",
      )},
      { code: `nums := []int{3, 1, 2, 4}
sub := nums[1:3]       // items at index 1 and 2 (3 is excluded)
fmt.Println(sub)       // [1 2]
sub[0] = 99            // writes into the shared array
fmt.Println(nums)      // [3 99 2 4]   nums changed too!

own := slices.Clone(nums[1:3])   // Go 1.21+, independent copy
own[0] = -1
fmt.Println(nums, own)           // [3 99 2 4] [-1 2]`, lang: "go" },
      { p: L(
        "The same sharing causes a harder bug with `append`. Below, `base` has spare capacity, so both `append` calls write into the **same** slot of the same array. The second one overwrites the first:",
        "การแชร์แบบเดียวกันทำให้เกิดบั๊กที่ยากกว่านี้กับ `append` ด้านล่าง `base` มี capacity เหลือ `append` ทั้งสองครั้งจึงเขียนลงช่อง **เดียวกัน** ของ array เดียวกัน ครั้งที่สองจึงเขียนทับครั้งแรก:",
      )},
      { code: `base := make([]int, 3, 10)
x := append(base, 1)
y := append(base, 2)
fmt.Println(x[3], y[3])   // 2 2   (x[3] was overwritten)`, lang: "go" },
      { p: L(
        "A **nil slice** (`var s []int`) has length 0 and works with `len`, `range` and `append`, so you rarely need to check for nil. A 2D grid is a slice of slices, and each row has to be created separately.",
        "**nil slice** (`var s []int`) มี length 0 และใช้กับ `len`, `range` และ `append` ได้ จึงแทบไม่ต้องเช็ก nil ส่วน grid 2 มิติคือ slice ของ slice และต้องสร้างแต่ละแถวแยกกัน",
      )},
      { code: `var s []int
fmt.Println(s == nil, len(s))   // true 0
s = append(s, 5)                 // [5]

grid := make([][]int, 2)
for i := range grid {
    grid[i] = make([]int, 3)
}
grid[0][1] = 7
fmt.Println(grid)                // [[0 7 0] [0 0 0]]`, lang: "go" },
      { h: L("Sorting and the slices package", "การ sort และ package slices") },
      { code: `ns := []int{5, 2, 8, 1}
sort.Ints(ns)                            // ascending, in place
fmt.Println(ns)                          // [1 2 5 8]
slices.Sort(ns)                          // Go 1.21+, works for any ordered type

people := []Person{{"Ann", 31}, {"Bob", 25}, {"Cid", 31}}
sort.Slice(people, func(i, j int) bool {
    return people[i].Age < people[j].Age // "should i come before j?"
})
fmt.Println(people)                      // [{Bob 25} {Ann 31} {Cid 31}]

fmt.Println(slices.Contains(ns, 8), slices.Index(ns, 8), slices.Max(ns))
// true 3 8`, lang: "go" },
      { p: L(
        "`sort.Slice` takes a **less function**: Go calls it with two indexes and you answer 'should item i come before item j?'. It is like a Java `Comparator` or the function you pass to JavaScript's `arr.sort`, but it returns a bool instead of a negative/zero/positive number.",
        "`sort.Slice` รับ **less function**: Go เรียกมันพร้อม index สองตัว และเราตอบว่า 'ตัวที่ i ควรมาก่อนตัวที่ j ไหม' คล้าย `Comparator` ของ Java หรือ function ที่ส่งให้ `arr.sort` ใน JavaScript แต่คืนค่าเป็น bool แทนตัวเลขลบ/ศูนย์/บวก",
      )},
      { warn: L(
        "`sort.Slice` is not stable: items that compare equal (Ann and Cid, both 31) may swap places between runs. Use `sort.SliceStable` or `slices.SortStableFunc` when the original order of equal items matters.",
        "`sort.Slice` ไม่ stable: ตัวที่เท่ากัน (Ann กับ Cid อายุ 31 ทั้งคู่) อาจสลับที่กันได้ในแต่ละครั้ง ใช้ `sort.SliceStable` หรือ `slices.SortStableFunc` เมื่อลำดับเดิมของตัวที่เท่ากันสำคัญ",
      )},
      { h: L("Maps", "Map") },
      { p: L(
        "A map is a hash table, like `HashMap` in Java, an object or `Map` in JavaScript, or a `dict` in Python. Reading a missing key does **not** fail; it returns the zero value. To tell 'missing' apart from 'present with value 0', use the **comma-ok** idiom, which returns a second boolean.",
        "map คือ hash table เหมือน `HashMap` ใน Java, object หรือ `Map` ใน JavaScript หรือ `dict` ใน Python การอ่าน key ที่ไม่มี **ไม่** error แต่คืน zero value ถ้าจะแยก 'ไม่มี' กับ 'มีและค่าเป็น 0' ให้ใช้รูปแบบ **comma-ok** ที่คืน boolean เพิ่มมาอีกตัว",
      )},
      { code: `seen := map[string]int{}       // or make(map[string]int)
seen["go"]++                    // missing key starts at 0, so this works
seen["go"]++
v, ok := seen["rust"]           // v = 0, ok = false
fmt.Println(seen["go"], v, ok)  // 2 0 false
delete(seen, "go")
fmt.Println(len(seen))          // 0

for k, v := range seen {        // order is RANDOM every run
    fmt.Println(k, v)
}`, lang: "go" },
      { p: L(
        "A small worked example: count words and print them in a fixed order. Because map order is random, we collect the keys into a slice and sort it first.",
        "ตัวอย่างเล็กๆ: นับคำแล้วพิมพ์ตามลำดับที่แน่นอน เพราะลำดับของ map สุ่ม เราจึงเก็บ key ไว้ใน slice แล้ว sort ก่อน",
      )},
      { code: `words := strings.Fields("the cat the dog the end")   // split on spaces
counts := make(map[string]int)
for _, w := range words {
    counts[w]++
}

keys := make([]string, 0, len(counts))
for k := range counts {
    keys = append(keys, k)
}
sort.Strings(keys)
for _, k := range keys {
    fmt.Println(k, counts[k])
}
// Output:
// cat 1
// dog 1
// end 1
// the 3`, lang: "go" },
      { warn: L(
        "Writing to a `nil` map panics: `var m map[string]int; m[\"a\"] = 1` crashes. Always create maps with `make` or a literal `{}`. Maps are also not safe for concurrent writes; guard them with a mutex.",
        "การเขียนลง map ที่เป็น `nil` จะ panic: `var m map[string]int; m[\"a\"] = 1` crash ให้สร้าง map ด้วย `make` หรือ `{}` เสมอ และ map ไม่ปลอดภัยถ้าเขียนพร้อมกันหลาย goroutine ต้องป้องกันด้วย mutex",
      )},
      { h: L("Strings, bytes and runes", "String, byte และ rune") },
      { p: L(
        "A Go string is a read-only sequence of **bytes**, usually UTF-8. `len(s)` counts bytes, so a Thai or accented character counts as more than one. Ranging over a string decodes it into **runes** (Unicode code points), which is what you want for character-level work.",
        "string ใน Go คือลำดับของ **byte** ที่อ่านได้อย่างเดียว ปกติเป็น UTF-8 `len(s)` นับ byte ตัวอักษรไทยหรือตัวที่มีวรรณยุกต์จึงนับเป็นมากกว่าหนึ่ง การ range ผ่าน string จะถอดเป็น **rune** (Unicode code point) ซึ่งเป็นสิ่งที่ต้องการเมื่อทำงานระดับตัวอักษร",
      )},
      { p: L(
        "**UTF-8** is the encoding that stores English letters in 1 byte, `é` in 2 bytes and each Thai character in 3 bytes. Java and JavaScript strings count UTF-16 units instead, and Python counts characters, so `len` in Go gives a different answer for the same text.",
        "**UTF-8** คือการเข้ารหัสที่เก็บตัวอักษรอังกฤษใน 1 byte, `é` ใน 2 byte และตัวอักษรไทยแต่ละตัวใน 3 byte ส่วน string ของ Java และ JavaScript นับเป็นหน่วย UTF-16 และ Python นับเป็นตัวอักษร `len` ของ Go จึงได้คำตอบต่างจากภาษาอื่นสำหรับข้อความเดียวกัน",
      )},
      { code: `s := "héllo"
fmt.Println(len(s), utf8.RuneCountInString(s))   // 6 5
for i, r := range s {     // r is a rune; i is the byte offset
    fmt.Println(i, string(r))
}
// 0 h
// 1 é
// 3 l      <- jumped from 1 to 3 because é takes 2 bytes
// 4 l
// 5 o

fmt.Println(len("สวัสดี"))   // 18 (6 characters x 3 bytes)
rs := []rune(s)               // convert when you need index access by character
fmt.Println(string(rs[1]))    // é

var sb strings.Builder        // efficient string building
sb.WriteString("a")
sb.WriteByte('b')
fmt.Println(sb.String())      // ab`, lang: "go" },
      { warn: L(
        "Indexing a string, `s[1]`, gives a **byte**, not a character. For `\"héllo\"` it gives `195`, the first half of `é`. Use `range` or `[]rune(s)` when you work with characters.",
        "การ index string เช่น `s[1]` ได้ **byte** ไม่ใช่ตัวอักษร สำหรับ `\"héllo\"` จะได้ `195` ซึ่งเป็นครึ่งแรกของ `é` ถ้าทำงานกับตัวอักษรให้ใช้ `range` หรือ `[]rune(s)`",
      )},
      { p: L(
        "The `strings` package has the helpers you know from other languages:",
        "package `strings` มี helper ที่คุ้นเคยจากภาษาอื่น:",
      )},
      { code: `strings.Split("a,b,c", ",")          // [a b c]
strings.Join([]string{"x", "y"}, "-")  // x-y
strings.ToUpper("go")                  // GO
strings.Contains("golang", "lang")     // true
strings.HasPrefix("golang", "go")      // true
strings.TrimSpace("  hi  ")            // hi
strings.Repeat("ab", 3)                // ababab
strings.Fields(" a  b ")               // [a b]  (split on any whitespace)`, lang: "go" },
      { summary: [
        L("A slice is (pointer, len, cap). Always write `s = append(s, x)`.", "slice คือ (pointer, len, cap) เขียน `s = append(s, x)` เสมอ"),
        L("Sub-slices share the backing array; use `slices.Clone` or `copy` for independence.", "sub-slice ใช้ array ร่วมกัน ใช้ `slices.Clone` หรือ `copy` ถ้าต้องการแยกกัน"),
        L("Maps return zero for missing keys; use `v, ok := m[k]`. Iteration order is random; nil maps panic on write.", "map คืน zero เมื่อไม่มี key ใช้ `v, ok := m[k]` ลำดับการวนสุ่ม และ map ที่เป็น nil จะ panic เมื่อเขียน"),
        L("`len` counts bytes; `range` over a string gives runes; `s[i]` is a byte.", "`len` นับ byte ส่วน `range` ผ่าน string ได้ rune และ `s[i]` คือ byte"),
      ]},
    ],
  },
  {
    section: LANG,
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
    ID       int    \`json:"id"\`
    Name     string \`json:"name"\`
    password string                 // lowercase: private, never encoded
}

u := User{ID: 1, Name: "Ada", password: "x"}
p := &User{ID: 2}           // a pointer to a new User; Name is ""
p.Name = "Lin"              // no -> needed, Go follows the pointer for you

b, _ := json.Marshal(u)
fmt.Println(string(b))      // {"id":1,"name":"Ada"}`, lang: "go" },
      { p: L(
        "Go has no constructors. The convention is a plain function named `NewThing` that returns a ready-to-use value, for example `func NewStore() *Store`. Fields you leave out of a struct literal get their zero values.",
        "Go ไม่มี constructor ธรรมเนียมคือเขียน function ธรรมดาชื่อ `NewThing` ที่คืนค่าที่พร้อมใช้ เช่น `func NewStore() *Store` field ที่ไม่ได้ใส่ใน struct literal จะได้ zero value",
      )},
      { h: L("Pointers in one paragraph", "Pointer ในย่อหน้าเดียว") },
      { p: L(
        "A **pointer** holds the memory address of a value. `&u` means 'the address of u', and `*User` is the type 'pointer to a User'. Go passes everything **by value**: calling `f(u)` gives `f` a copy of the whole struct. Passing `&u` gives `f` the address, so it can change the original. Java passes object references automatically; Go makes you choose. Unlike C, there is no pointer arithmetic, and the garbage collector frees memory for you.",
        "**pointer** เก็บ address ใน memory ของค่า `&u` แปลว่า 'address ของ u' และ `*User` คือ type 'pointer ไปยัง User' Go ส่งทุกอย่าง **by value**: การเรียก `f(u)` ทำให้ `f` ได้สำเนาของ struct ทั้งก้อน ถ้าส่ง `&u` ไป `f` จะได้ address และแก้ตัวจริงได้ Java ส่ง reference ของ object ให้อัตโนมัติ แต่ Go ให้เราเลือกเอง และต่างจาก C ตรงที่ไม่มีการคำนวณ pointer และ garbage collector คืน memory ให้เอง",
      )},
      { h: L("Methods: value vs pointer receivers", "Method: value receiver vs pointer receiver") },
      { p: L(
        "A method is a function with a **receiver** written before its name. With a value receiver (`u User`), the method gets a **copy**, so changes don't stick. With a pointer receiver (`u *User`), it gets the address and can modify the original. Use pointer receivers when the method changes the struct or the struct is large, and keep the choice consistent for a type.",
        "method คือ function ที่มี **receiver** เขียนไว้หน้าชื่อ ถ้าเป็น value receiver (`u User`) method จะได้ **สำเนา** การแก้ไขจึงไม่ติด ถ้าเป็น pointer receiver (`u *User`) จะได้ address และแก้ตัวจริงได้ ใช้ pointer receiver เมื่อ method เปลี่ยนค่าใน struct หรือ struct ใหญ่ และเลือกแบบเดียวกันทั้ง type",
      )},
      { code: `func (u User) Greeting() string     { return "hi " + u.Name }   // reads a copy
func (u User) RenameCopy(n string)  { u.Name = n }              // changes the copy only
func (u *User) Rename(n string)     { u.Name = n }              // changes the original

u := User{ID: 1, Name: "Ada"}
u.RenameCopy("Bob")
fmt.Println(u.Name)   // Ada    (the copy was changed, then thrown away)
u.Rename("Grace")     // Go takes &u for you automatically
fmt.Println(u.Name)   // Grace`, lang: "go" },
      { p: L(
        "The receiver plays the role of `this` in Java and JavaScript or `self` in Python, but you name it yourself, usually with one or two letters.",
        "receiver ทำหน้าที่เหมือน `this` ใน Java และ JavaScript หรือ `self` ใน Python แต่เราตั้งชื่อเอง ปกติใช้ตัวอักษรหนึ่งหรือสองตัว",
      )},
      { h: L("Interfaces are implicit", "Interface ถูก implement อัตโนมัติ") },
      { p: L(
        "An interface lists method signatures. Any type that has those methods **automatically** satisfies the interface; there is no `implements` keyword. This means you can define an interface in the package that **uses** it, describing only what that code needs, and existing types fit without being changed.",
        "interface ระบุ signature ของ method type ไหนก็ตามที่มี method ครบจะ implement interface นั้น **อัตโนมัติ** ไม่มีคำว่า `implements` ทำให้เราประกาศ interface ไว้ใน package ที่ **ใช้งาน** มัน โดยระบุแค่สิ่งที่โค้ดนั้นต้องการ และ type ที่มีอยู่แล้วก็ใช้ได้เลยโดยไม่ต้องแก้",
      )},
      { p: L(
        "A worked example. `total` accepts any `Shape`. `Rect` and `Circle` never mention `Shape`, yet both can be passed in because each has an `Area() float64` method. This is sometimes called 'duck typing checked at compile time': like Python's duck typing, but the compiler verifies it.",
        "ตัวอย่าง `total` รับ `Shape` อะไรก็ได้ `Rect` และ `Circle` ไม่เคยพูดถึง `Shape` เลย แต่ส่งเข้าไปได้ทั้งคู่เพราะมี method `Area() float64` บางคนเรียกว่า 'duck typing ที่ตรวจตอน compile' คล้าย duck typing ของ Python แต่ compiler ตรวจให้",
      )},
      { code: `type Shape interface {
    Area() float64
}
type Rect struct{ W, H float64 }
type Circle struct{ R float64 }

func (r Rect) Area() float64   { return r.W * r.H }
func (c Circle) Area() float64 { return math.Pi * c.R * c.R }

func total(shapes []Shape) float64 {
    sum := 0.0
    for _, s := range shapes {
        sum += s.Area()       // calls Rect.Area or Circle.Area
    }
    return sum
}

fmt.Printf("%.2f\\n", total([]Shape{Rect{2, 3}, Circle{1}}))   // 9.14  (6 + 3.14)`, lang: "go" },
      { p: L(
        "In backend code, the most common use is a storage interface. Handlers depend on `Store`, so tests can pass an in-memory version and production can pass a database version.",
        "ในโค้ด backend การใช้ที่พบบ่อยที่สุดคือ interface สำหรับที่เก็บข้อมูล handler พึ่ง `Store` ตอน test จึงส่งเวอร์ชันที่เก็บใน memory เข้าไปได้ และตอน production ส่งเวอร์ชันที่ใช้ database",
      )},
      { code: `type Store interface {
    Save(u User) error
}

type MemStore struct{ users map[int]User }

func (m *MemStore) Save(u User) error {   // now *MemStore is a Store
    m.users[u.ID] = u
    return nil
}

var _ Store = (*MemStore)(nil)   // compile-time check that it really satisfies Store`, lang: "go" },
      { tip: L(
        "Keep interfaces small: one or two methods. The standard library's `io.Reader` has just `Read`. Go's saying is 'accept interfaces, return structs'.",
        "ทำ interface ให้เล็ก มีแค่ 1-2 method `io.Reader` ใน standard library มีแค่ `Read` คำพูดของ Go คือ 'รับเป็น interface คืนเป็น struct'",
      )},
      { p: L(
        "One interface you'll meet early is `fmt.Stringer`: any type with a `String() string` method is printed using that method, like `toString()` in Java or `__str__` in Python.",
        "interface หนึ่งที่จะเจอเร็วๆ คือ `fmt.Stringer`: type ไหนมี method `String() string` จะถูกพิมพ์ผ่าน method นั้น เหมือน `toString()` ใน Java หรือ `__str__` ใน Python",
      )},
      { code: `func (u User) String() string { return fmt.Sprintf("User#%d(%s)", u.ID, u.Name) }

fmt.Println(User{ID: 1, Name: "Grace"})   // User#1(Grace)`, lang: "go" },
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
fmt.Println(a.Greeting(), a.Name, a.User.Name)   // hi Ada Ada Ada`, lang: "go" },
      { warn: L(
        "An `Admin` is **not** a `User`. You can't pass an `Admin` to a function that takes a `User`; pass `a.User` instead. If you need 'anything that greets', define an interface.",
        "`Admin` **ไม่ใช่** `User` ส่ง `Admin` ให้ function ที่รับ `User` ไม่ได้ ต้องส่ง `a.User` แทน ถ้าต้องการ 'อะไรก็ได้ที่ทักทายได้' ให้ประกาศ interface",
      )},
      { h: L("Working with interface values", "การใช้ค่าที่เป็น interface") },
      { p: L(
        "`any` (another name for `interface{}`) can hold a value of any type, like `Object` in Java. To get the concrete value back you use a **type assertion** `x.(string)` or a **type switch**. Always use the two-value form of an assertion; the one-value form panics if the type is wrong.",
        "`any` (อีกชื่อของ `interface{}`) เก็บค่า type อะไรก็ได้ เหมือน `Object` ใน Java ถ้าจะดึงค่าจริงกลับมาใช้ **type assertion** `x.(string)` หรือ **type switch** ให้ใช้ assertion แบบคืนสองค่าเสมอ เพราะแบบค่าเดียวจะ panic ถ้า type ไม่ตรง",
      )},
      { code: `var x any = "hello"           // any = interface{}

s, ok := x.(string)           // "hello" true
n, ok := x.(int)              // 0 false  (no panic thanks to ok)

for _, v := range []any{"go", 42, 3.5} {
    switch t := v.(type) {    // type switch
    case string:
        fmt.Println("string", t)
    case int:
        fmt.Println("int", t)
    default:
        fmt.Printf("other %T\\n", t)
    }
}
// string go
// int 42
// other float64`, lang: "go" },
      { warn: L(
        "An interface holding a nil pointer is **not** nil. `var p *MemStore; var s Store = p; s != nil` is true, because the interface still stores the type. Return a literal `nil` when you mean 'nothing'. This is a classic Go interview question.",
        "interface ที่เก็บ pointer ที่เป็น nil **ไม่ได้** เป็น nil `var p *MemStore; var s Store = p; s != nil` เป็นจริง เพราะ interface ยังเก็บ type ไว้ ถ้าหมายถึง 'ไม่มีอะไร' ให้ return `nil` ตรงๆ เป็นคำถามสัมภาษณ์ Go คลาสสิก",
      )},
      { code: `func find() Store {
    var p *MemStore     // nil pointer
    return p            // wrapped in a Store: (type=*MemStore, value=nil)
}

fmt.Println(find() == nil)   // false  <- surprise`, lang: "go" },
      { summary: [
        L("Structs hold data; tags like `json:\"id\"` guide encoders. Use `NewX` functions instead of constructors.", "struct เก็บข้อมูล tag อย่าง `json:\"id\"` บอก encoder ว่าทำอย่างไร ใช้ function `NewX` แทน constructor"),
        L("Go passes by value; pointer receivers modify the original, value receivers get a copy.", "Go ส่งค่าแบบ by value: pointer receiver แก้ตัวจริง ส่วน value receiver ได้สำเนา"),
        L("Interfaces are satisfied implicitly. Keep them small and define them where used.", "interface ถูก implement อัตโนมัติ ทำให้เล็กและประกาศไว้ฝั่งที่ใช้"),
        L("Embedding is composition. An interface holding a nil pointer is not nil.", "embedding คือ composition และ interface ที่เก็บ nil pointer ไม่ได้เป็น nil"),
      ]},
    ],
  },
  {
    section: LANG,
    title: L("Errors & generics", "Error และ generic"),
    blocks: [
      { p: L(
        "Go has no exceptions. An error is an ordinary value that a function returns, and the caller checks it right away. This makes code a little longer but makes every failure point visible. This lesson covers how to create, wrap and inspect errors, then introduces generics, added in Go 1.18.",
        "Go ไม่มี exception error เป็นค่าธรรมดาที่ function คืนมา และผู้เรียกเช็กทันที โค้ดจึงยาวขึ้นนิดหน่อย แต่เห็นทุกจุดที่อาจล้มเหลวชัดเจน บทนี้สอนการสร้าง ห่อ และตรวจ error แล้วแนะนำ generic ที่เพิ่มเข้ามาใน Go 1.18",
      )},
      { h: L("Why no exceptions?", "ทำไมไม่มี exception") },
      { p: L(
        "In Java, Python or JavaScript, any line can throw, and the exception jumps up the stack to some `catch` you can't see from where you are. When you read a function you can't tell which lines might fail. Go's designers wanted failures to be visible in the code, so a function that can fail says so in its signature: `func Find(id int) (User, error)`. The caller must decide what to do on the very next line.",
        "ใน Java, Python หรือ JavaScript บรรทัดไหนก็ throw ได้ และ exception จะกระโดดขึ้น stack ไปหา `catch` สักที่ที่มองไม่เห็นจากจุดที่เราอยู่ เวลาอ่าน function จึงบอกไม่ได้ว่าบรรทัดไหนอาจล้มเหลว ผู้ออกแบบ Go อยากให้เห็นจุดล้มเหลวในโค้ด function ที่อาจล้มเหลวจึงบอกไว้ใน signature: `func Find(id int) (User, error)` และผู้เรียกต้องตัดสินใจในบรรทัดถัดไปทันที",
      )},
      { h: L("Returning and checking errors", "การคืนและตรวจ error") },
      { p: L(
        "By convention, `error` is the last return value. `nil` means success. The caller checks `if err != nil` immediately and either handles it or returns it upward. `error` itself is just an interface with one method, `Error() string`.",
        "ตามธรรมเนียม `error` เป็นค่าสุดท้ายที่คืน `nil` หมายถึงสำเร็จ ผู้เรียกเช็ก `if err != nil` ทันที แล้วจัดการเองหรือส่งต่อขึ้นไป ตัว `error` เองเป็นแค่ interface ที่มี method เดียวคือ `Error() string`",
      )},
      { code: `var ErrNotFound = errors.New("not found")    // a sentinel error

func Find(id int) (User, error) {
    u, ok := db[id]
    if !ok {
        return User{}, fmt.Errorf("find user %d: %w", id, ErrNotFound)
    }
    return u, nil
}

func Handle(id int) error {
    _, err := Find(id)
    if err != nil {
        return fmt.Errorf("handle request: %w", err)
    }
    return nil
}

fmt.Println(Handle(9))
// Output:
// handle request: find user 9: not found`, lang: "go" },
      { p: L(
        "A **sentinel error** is a package-level error value, like `ErrNotFound`, that callers can compare against. When a function fails, it returns the **zero value** for the other results (`User{}`) together with the error. Callers must not use those other results when `err != nil`.",
        "**sentinel error** คือค่า error ระดับ package เช่น `ErrNotFound` ที่ผู้เรียกเอาไปเทียบได้ เมื่อ function ล้มเหลว จะคืน **zero value** สำหรับผลลัพธ์อื่น (`User{}`) พร้อมกับ error ผู้เรียกต้องไม่ใช้ผลลัพธ์อื่นเหล่านั้นเมื่อ `err != nil`",
      )},
      { h: L("Wrapping with %w", "การห่อ error ด้วย %w") },
      { p: L(
        "As an error travels up, each layer can add context with `fmt.Errorf(\"...: %w\", err)`. The final message reads like a trail: `handle request: find user 9: not found`. The `%w` verb keeps the original error inside, so callers can still recognise it.",
        "เมื่อ error ถูกส่งขึ้นไป แต่ละชั้นเพิ่ม context ได้ด้วย `fmt.Errorf(\"...: %w\", err)` ข้อความสุดท้ายจะอ่านเหมือนเส้นทาง: `handle request: find user 9: not found` ส่วน `%w` เก็บ error ตัวเดิมไว้ข้างใน ผู้เรียกจึงยังจำได้ว่าเป็น error อะไร",
      )},
      { p: L(
        "To check an error, don't compare with `==`, because wrapping hides the original. `errors.Is` looks through every layer for a specific value. `errors.As` looks for a specific **type** and gives you access to its fields.",
        "การเช็ก error อย่าเทียบด้วย `==` เพราะการห่อจะซ่อนตัวเดิมไว้ `errors.Is` หาค่าที่ระบุผ่านทุกชั้น ส่วน `errors.As` หา error ที่เป็น **type** ที่ระบุ และให้เข้าถึง field ของมันได้",
      )},
      { code: `err := Handle(9)
fmt.Println(errors.Is(err, ErrNotFound), err == ErrNotFound)   // true false

errV := fmt.Errorf("find: %v", ErrNotFound)    // %v instead of %w
fmt.Println(errors.Is(errV, ErrNotFound))      // false: the chain was lost`, lang: "go" },
      { h: L("Custom error types", "error type ที่สร้างเอง") },
      { p: L(
        "When the caller needs more than 'what kind of error', make a struct that implements `Error() string`. `errors.As` then finds it anywhere in the chain and fills your variable.",
        "เมื่อผู้เรียกต้องการข้อมูลมากกว่า 'error ชนิดไหน' ให้สร้าง struct ที่ implement `Error() string` แล้ว `errors.As` จะหามันเจอไม่ว่าจะอยู่ตรงไหนในสาย และใส่ค่าลงในตัวแปรของเรา",
      )},
      { code: `type ValidationError struct {
    Field string
    Msg   string
}

func (e *ValidationError) Error() string { return e.Field + ": " + e.Msg }

func validate(name string) error {
    if name == "" {
        return &ValidationError{Field: "name", Msg: "required"}
    }
    return nil
}

err := fmt.Errorf("create user: %w", validate(""))
var ve *ValidationError
if errors.As(err, &ve) {
    fmt.Println("bad field:", ve.Field)   // bad field: name
}`, lang: "go" },
      { h: L("Error-handling habits", "นิสัยการจัดการ error") },
      { list: [
        L("**Return early.** Check the error and return right away, so the happy path stays at the left edge with no deep nesting.", "**return ให้เร็ว** เช็ก error แล้ว return ทันที เส้นทางปกติจะอยู่ชิดซ้ายและไม่ซ้อนกันลึก"),
        L("**Add context once per layer** with `%w`, using lowercase messages without a final period, so the joined trail reads well.", "**เพิ่ม context ชั้นละครั้ง** ด้วย `%w` ใช้ข้อความตัวพิมพ์เล็กและไม่มีจุดท้าย เพื่อให้สายข้อความที่ต่อกันอ่านง่าย"),
        L("**Handle or return, not both.** Logging an error and also returning it makes the same failure appear many times in the logs. Log it once, at the top (for example in the HTTP handler).", "**จัดการหรือ return อย่างใดอย่างหนึ่ง** การ log error แล้ว return ด้วยทำให้ความผิดพลาดเดียวโผล่ใน log หลายครั้ง ให้ log ครั้งเดียวที่ชั้นบนสุด (เช่นใน HTTP handler)"),
        L("**`errors.Join`** combines several errors into one, for example when validating many fields.", "**`errors.Join`** รวมหลาย error เป็นตัวเดียว เช่นตอนตรวจหลาย field"),
      ]},
      { warn: L(
        "Never ignore an error with `_` just to make code compile, such as `data, _ := os.ReadFile(path)`. If the read fails, `data` is empty and the real problem is hidden until much later.",
        "อย่าทิ้ง error ด้วย `_` แค่เพื่อให้ compile ผ่าน เช่น `data, _ := os.ReadFile(path)` ถ้าอ่านไม่สำเร็จ `data` จะว่าง และปัญหาจริงจะถูกซ่อนไว้จนเจอทีหลังมาก",
      )},
      { h: L("panic and recover", "panic และ recover") },
      { p: L(
        "`panic` stops normal execution and unwinds the stack. Use it only for bugs that should never happen, like an impossible state. `recover` catches a panic, but only inside a deferred function. Web servers use it to stop one bad request from crashing the whole process.",
        "`panic` หยุดการทำงานปกติและไล่ย้อน stack ใช้กับบั๊กที่ไม่ควรเกิดขึ้นเท่านั้น เช่นสถานะที่เป็นไปไม่ได้ ส่วน `recover` จับ panic ได้ แต่ต้องอยู่ใน function ที่ถูก defer เท่านั้น web server ใช้มันกันไม่ให้ request เดียวที่พังทำให้ทั้ง process ล่ม",
      )},
      { code: `func safeDivide(a, b int) (result int, err error) {
    defer func() {
        if r := recover(); r != nil {
            err = fmt.Errorf("recovered: %v", r)   // set the named result
        }
    }()
    return a / b, nil
}

fmt.Println(safeDivide(10, 2))   // 5 <nil>
fmt.Println(safeDivide(10, 0))   // 0 recovered: runtime error: integer divide by zero`, lang: "go" },
      { p: L(
        "Step by step for `safeDivide(10, 0)`: `a / b` panics. Go starts unwinding and runs the deferred function. `recover()` returns the panic value, so we set the **named result** `err`. Because `err` is named in the signature, the deferred function can change what the caller receives.",
        "ไล่ทีละขั้นสำหรับ `safeDivide(10, 0)`: `a / b` panic Go เริ่มย้อน stack และรัน function ที่ defer ไว้ `recover()` คืนค่าของ panic เราจึงกำหนด **named result** `err` เพราะ `err` มีชื่อใน signature function ที่ defer จึงเปลี่ยนค่าที่ผู้เรียกได้รับได้",
      )},
      { h: L("Generics", "Generic") },
      { p: L(
        "Before Go 1.18 you had to write the same helper for every type, or use `any` and lose type safety. **Type parameters** go in square brackets. `any` means no constraint. A constraint can also be an interface listing allowed types; `~int` means 'int or any type whose underlying type is int'.",
        "ก่อน Go 1.18 ต้องเขียน helper ซ้ำทุก type หรือใช้ `any` แล้วเสียความปลอดภัยของ type **type parameter** อยู่ในวงเล็บเหลี่ยม `any` คือไม่มีข้อจำกัด และข้อจำกัดเป็น interface ที่ระบุ type ที่อนุญาตก็ได้ `~int` แปลว่า 'int หรือ type ใดๆ ที่ข้างใต้เป็น int'",
      )},
      { p: L(
        "This is the same idea as `List<T>` in Java or `Array<T>` in TypeScript, written `[T any]` instead of `<T>`. You usually don't write the type argument when calling: Go infers it from the arguments.",
        "เป็นไอเดียเดียวกับ `List<T>` ใน Java หรือ `Array<T>` ใน TypeScript แต่เขียนเป็น `[T any]` แทน `<T>` ตอนเรียกปกติไม่ต้องเขียน type argument เพราะ Go เดาจาก argument ให้",
      )},
      { code: `func Map[T, U any](xs []T, f func(T) U) []U {
    out := make([]U, 0, len(xs))
    for _, x := range xs {
        out = append(out, f(x))
    }
    return out
}
strs := Map([]int{1, 2, 3}, func(n int) string { return strconv.Itoa(n * 10) })
fmt.Printf("%q\\n", strs)   // ["10" "20" "30"]

type Number interface{ ~int | ~int64 | ~float64 }

func Sum[T Number](xs []T) (total T) {
    for _, x := range xs { total += x }
    return
}

type Celsius float64     // underlying type float64, so ~float64 accepts it
fmt.Println(Sum([]int{1, 2, 3}), Sum([]float64{1.5, 2.5}), Sum([]Celsius{20, 21.5}))
// 6 4 41.5`, lang: "go" },
      { p: L(
        "Generic types work too. Here is a stack that holds any type. `var zero T` gives the zero value of whatever `T` is, which we return when the stack is empty.",
        "type แบบ generic ก็ทำได้ นี่คือ stack ที่เก็บ type อะไรก็ได้ `var zero T` ให้ zero value ของ `T` ไม่ว่าจะเป็น type อะไร เราคืนค่านี้เมื่อ stack ว่าง",
      )},
      { code: `type Stack[T any] struct{ items []T }

func (s *Stack[T]) Push(v T) { s.items = append(s.items, v) }
func (s *Stack[T]) Pop() (T, bool) {
    var zero T
    if len(s.items) == 0 {
        return zero, false
    }
    v := s.items[len(s.items)-1]
    s.items = s.items[:len(s.items)-1]
    return v, true
}

var st Stack[string]
st.Push("a")
st.Push("b")
fmt.Println(st.Pop())   // b true`, lang: "go" },
      { tip: L(
        "Reach for generics when you write the same code for several types, such as collection helpers. For behaviour (\"anything that can Save\"), an ordinary interface is still simpler.",
        "ใช้ generic เมื่อเขียนโค้ดเดียวกันซ้ำให้หลาย type เช่น helper ของ collection ส่วนเรื่องพฤติกรรม (\"อะไรก็ได้ที่ Save ได้\") interface ธรรมดายังง่ายกว่า",
      )},
      { summary: [
        L("Errors are values, returned last and checked immediately.", "error เป็นค่าธรรมดา คืนเป็นตัวสุดท้ายและเช็กทันที"),
        L("Wrap with `%w` to add context; check with `errors.Is` (value) and `errors.As` (type).", "ห่อด้วย `%w` เพื่อเพิ่ม context เช็กด้วย `errors.Is` (ค่า) และ `errors.As` (type)"),
        L("Return early, handle or return (not both), never discard errors with `_`.", "return ให้เร็ว จัดการหรือ return (ไม่ทำทั้งสองอย่าง) และอย่าทิ้ง error ด้วย `_`"),
        L("`panic` is for impossible states; `recover` only works in a deferred function.", "`panic` ใช้กับสถานะที่เป็นไปไม่ได้ `recover` ใช้ได้ใน function ที่ defer เท่านั้น"),
        L("Generics use `[T any]` or a constraint interface like `~int | ~float64`.", "generic ใช้ `[T any]` หรือ interface ที่เป็นข้อจำกัดเช่น `~int | ~float64`"),
      ]},
    ],
  },
  {
    section: LANG,
    title: L("Goroutines, channels & sync", "Goroutine, channel และ sync"),
    blocks: [
      { p: L(
        "Concurrency is the main reason teams choose Go. A **goroutine** is a function running concurrently, managed by the Go runtime rather than the OS. It starts with a few kilobytes of stack, so a program can run hundreds of thousands of them. **Channels** let goroutines pass values to each other safely. This lesson builds a worker pool step by step, then covers `select`, `context` and mutexes.",
        "concurrency คือเหตุผลหลักที่ทีมเลือก Go **goroutine** คือ function ที่ทำงานพร้อมกัน โดย runtime ของ Go เป็นผู้จัดการแทน OS เริ่มต้นใช้ stack แค่ไม่กี่ KB โปรแกรมหนึ่งจึงรันได้เป็นแสนตัว ส่วน **channel** ให้ goroutine ส่งค่าหากันได้อย่างปลอดภัย บทนี้สร้าง worker pool ทีละขั้น แล้วต่อด้วย `select`, `context` และ mutex",
      )},
      { h: L("Concurrency vs parallelism", "Concurrency กับ parallelism") },
      { p: L(
        "**Concurrency** means several tasks are in progress at the same time, possibly taking turns. **Parallelism** means they literally run at the same instant on different CPU cores. Node.js gives you concurrency on one thread: while one request waits for the database, another runs. Go gives you both: the runtime spreads goroutines across all cores. A Java thread costs about 1 MB of memory; a goroutine starts at a few KB, which is why one Go server can keep 100,000 goroutines alive.",
        "**concurrency** คือมีหลายงานที่กำลังดำเนินอยู่ในช่วงเวลาเดียวกัน อาจผลัดกันทำ **parallelism** คือรันพร้อมกันจริงๆ ในเวลาเดียวกันบน CPU core คนละตัว Node.js ให้ concurrency บน thread เดียว: ระหว่างที่ request หนึ่งรอ database อีก request ก็ทำงานไป ส่วน Go ให้ทั้งสองอย่าง runtime กระจาย goroutine ไปทุก core thread ของ Java ใช้ memory ราว 1 MB แต่ goroutine เริ่มที่ไม่กี่ KB server Go ตัวเดียวจึงมี goroutine ได้ถึงแสนตัว",
      )},
      { h: L("Starting goroutines and waiting for them", "การเริ่ม goroutine และการรอให้เสร็จ") },
      { p: L(
        "Put `go` before a function call to run it in a new goroutine. `main` does **not** wait for goroutines, so when it returns the program exits. A `sync.WaitGroup` counts running goroutines: `Add(1)` before starting each one, `Done()` when it finishes, and `Wait()` blocks until the count reaches zero.",
        "ใส่ `go` หน้าคำสั่งเรียก function เพื่อรันใน goroutine ใหม่ `main` **ไม่ได้** รอ goroutine เมื่อ main จบโปรแกรมก็จบ `sync.WaitGroup` นับ goroutine ที่ทำงานอยู่ `Add(1)` ก่อนเริ่มแต่ละตัว `Done()` เมื่อเสร็จ และ `Wait()` รอจนกว่าจะนับถึงศูนย์",
      )},
      { code: `var wg sync.WaitGroup
for i := 1; i <= 3; i++ {
    wg.Add(1)
    go func() {
        defer wg.Done()
        fmt.Println("worker", i)   // order is not fixed
    }()
}
wg.Wait()                          // block until all three called Done

// Go 1.25+: wg.Go does Add(1), go and Done for you
wg.Go(func() { fmt.Println("wg.Go works") })
wg.Wait()`, lang: "go" },
      { tip: L(
        "Since Go 1.22, each loop iteration gets its own copy of `i`, so the closure above sees 1, 2 and 3. In older Go, all goroutines shared one `i` and often printed `4 4 4`. You may still see `i := i` lines in older code; they were the fix.",
        "ตั้งแต่ Go 1.22 แต่ละรอบของ loop ได้ `i` เป็นของตัวเอง closure ด้านบนจึงเห็น 1, 2 และ 3 ใน Go รุ่นเก่า goroutine ทุกตัวใช้ `i` ร่วมกันและมักพิมพ์ `4 4 4` อาจยังเห็นบรรทัด `i := i` ในโค้ดเก่า นั่นคือวิธีแก้ในสมัยนั้น",
      )},
      { h: L("Channels", "Channel") },
      { p: L(
        "A channel is a typed pipe. `ch <- v` sends and `v := <-ch` receives. An **unbuffered** channel (`make(chan int)`) makes the sender wait until a receiver takes the value, so the two goroutines meet. A **buffered** channel (`make(chan int, 100)`) lets the sender continue until the buffer is full. In a function signature, `<-chan` means receive-only and `chan<-` means send-only.",
        "channel คือท่อที่มี type `ch <- v` ส่ง และ `v := <-ch` รับ channel แบบ **ไม่มี buffer** (`make(chan int)`) ทำให้ผู้ส่งรอจนกว่าผู้รับจะรับค่า สอง goroutine จึงมาเจอกัน ส่วนแบบ **มี buffer** (`make(chan int, 100)`) ให้ผู้ส่งทำต่อได้จนกว่า buffer จะเต็ม ใน signature ของ function `<-chan` แปลว่ารับอย่างเดียว และ `chan<-` แปลว่าส่งอย่างเดียว",
      )},
      { code: `ch := make(chan string)          // unbuffered
go func() { ch <- "ping" }()     // waits until main receives
fmt.Println(<-ch)                // ping

bc := make(chan int, 2)          // buffered, room for 2
bc <- 1
bc <- 2                          // doesn't block: buffer has room
fmt.Println(len(bc), cap(bc))    // 2 2
close(bc)
for v := range bc {              // drains 1, 2 then stops (closed + empty)
    fmt.Println(v)
}
v, ok := <-bc
fmt.Println(v, ok)               // 0 false`, lang: "go" },
      { warn: L(
        "If every goroutine is blocked waiting on a channel, Go stops the program with `fatal error: all goroutines are asleep - deadlock!`. The simplest way to cause it is sending on an unbuffered channel in `main` with nobody receiving: `ch := make(chan int); ch <- 1`.",
        "ถ้า goroutine ทุกตัวค้างรอ channel อยู่ Go จะหยุดโปรแกรมด้วย `fatal error: all goroutines are asleep - deadlock!` วิธีง่ายที่สุดที่ทำให้เกิดคือส่งเข้า channel ไม่มี buffer ใน `main` โดยไม่มีใครรับ: `ch := make(chan int); ch <- 1`",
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
    var all []int
    for r := range results {
        all = append(all, r)
    }
    sort.Ints(all)     // workers finish in any order, so sort to compare
    fmt.Println(all)   // [2 4 6 8 10 12 14 16 18]
}`, lang: "go" },
      { p: L(
        "Why pass `&wg` and not `wg`? A `WaitGroup` must not be copied. Passing it by value would give each worker its own counter, and `Wait()` in `main` would never see the `Done()` calls.",
        "ทำไมส่ง `&wg` ไม่ใช่ `wg`? `WaitGroup` ห้าม copy ถ้าส่งแบบ by value worker แต่ละตัวจะได้ตัวนับของตัวเอง และ `Wait()` ใน `main` จะไม่เห็นการเรียก `Done()` เลย",
      )},
      { warn: L(
        "Sending on a closed channel **panics**. Receiving from a closed channel returns the zero value immediately, with `ok == false` in `v, ok := <-ch`. That is why only the sender should close, and only once.",
        "การส่งเข้า channel ที่ปิดแล้วจะ **panic** ส่วนการรับจาก channel ที่ปิดแล้วจะได้ zero value ทันที และ `ok == false` ใน `v, ok := <-ch` จึงควรให้ผู้ส่งเป็นคนปิด และปิดครั้งเดียว",
      )},
      { h: L("select, timeouts and cancellation", "select, timeout และการยกเลิก") },
      { p: L(
        "`select` waits on several channel operations and runs whichever is ready first. Combined with `context.Context`, it is how Go code handles timeouts and cancellation. By convention, any function that does I/O takes `ctx context.Context` as its first parameter, so callers can cancel it.",
        "`select` รอหลาย channel พร้อมกันแล้วทำตัวที่พร้อมก่อน ใช้คู่กับ `context.Context` เป็นวิธีที่โค้ด Go จัดการ timeout และการยกเลิก ตามธรรมเนียม function ที่ทำ I/O จะรับ `ctx context.Context` เป็น parameter ตัวแรก เพื่อให้ผู้เรียกยกเลิกได้",
      )},
      { code: `func slow(ctx context.Context) error {
    select {
    case <-time.After(500 * time.Millisecond):   // the "work" finishes
        return nil
    case <-ctx.Done():                           // timed out or cancelled
        return ctx.Err()
    }
}

ctx, cancel := context.WithTimeout(context.Background(), 100*time.Millisecond)
defer cancel()
fmt.Println(slow(ctx))   // context deadline exceeded (100ms came first)`, lang: "go" },
      { p: L(
        "A **context** is a value you pass down through function calls that carries a deadline and a 'cancelled' signal. `ctx.Done()` returns a channel that closes when the context ends. The backend lessons use the same idea for HTTP requests and database queries.",
        "**context** คือค่าที่ส่งต่อลงไปตามการเรียก function ซึ่งพก deadline และสัญญาณ 'ถูกยกเลิก' ไปด้วย `ctx.Done()` คืน channel ที่จะถูกปิดเมื่อ context จบ บทสาย backend ใช้ไอเดียเดียวกันนี้กับ HTTP request และ query database",
      )},
      { h: L("Mutexes and data races", "Mutex และ data race") },
      { p: L(
        "When several goroutines update the same variable, use a `sync.Mutex` (or `sync/atomic` for simple counters). Without one you get a **data race**: random wrong results that only appear sometimes. Go has a built-in race detector; run your tests with `go test -race`.",
        "เมื่อหลาย goroutine อัปเดตตัวแปรเดียวกัน ให้ใช้ `sync.Mutex` (หรือ `sync/atomic` สำหรับตัวนับง่ายๆ) ถ้าไม่ใช้จะเกิด **data race** ได้ผลผิดแบบสุ่มที่เกิดแค่บางครั้ง Go มีตัวตรวจ race ในตัว ให้รัน test ด้วย `go test -race`",
      )},
      { p: L(
        "Why does `counter++` go wrong? It is really three steps: read the value, add one, write it back. Two goroutines can both read 41, both add one, and both write 42, so one increment is lost. Here is a real run of 1000 goroutines without a lock:",
        "ทำไม `counter++` ถึงผิด? จริงๆ มันมี 3 ขั้น: อ่านค่า บวกหนึ่ง เขียนกลับ goroutine สองตัวอาจอ่านได้ 41 ทั้งคู่ บวกหนึ่งทั้งคู่ แล้วเขียน 42 ทั้งคู่ การบวกหนึ่งครั้งจึงหายไป นี่คือผลการรันจริงของ goroutine 1000 ตัวที่ไม่มี lock:",
      )},
      { code: `counter := 0
var wg sync.WaitGroup
for i := 0; i < 1000; i++ {
    wg.Add(1)
    go func() {
        defer wg.Done()
        counter++            // RACE: unsynchronised read-modify-write
    }()
}
wg.Wait()
fmt.Println(counter)         // 964, then 929, then 968... never reliably 1000

// $ go run -race main.go
// WARNING: DATA RACE`, lang: "go" },
      { p: L(
        "The fix: only one goroutine at a time may hold the lock. Everything between `Lock()` and `Unlock()` is called the **critical section**.",
        "วิธีแก้: ให้ goroutine ถือ lock ได้ทีละตัวเท่านั้น ทุกอย่างระหว่าง `Lock()` กับ `Unlock()` เรียกว่า **critical section**",
      )},
      { code: `var mu sync.Mutex
var hits atomic.Int64      // from sync/atomic

go func() {
    mu.Lock()
    counter++              // safe: one goroutine at a time
    mu.Unlock()
    hits.Add(1)            // lock-free for a single number
}()
// with 1000 goroutines both print 1000 every time`, lang: "go" },
      { tip: L(
        "Go's motto: 'Don't communicate by sharing memory; share memory by communicating.' Use channels when you hand data from one goroutine to another, and a mutex when several goroutines need to read or update one shared value.",
        "คติของ Go: 'อย่าสื่อสารด้วยการแชร์ memory แต่ให้แชร์ memory ด้วยการสื่อสาร' ใช้ channel เมื่อส่งข้อมูลจาก goroutine หนึ่งไปอีกตัว และใช้ mutex เมื่อหลาย goroutine ต้องอ่านหรืออัปเดตค่าเดียวกัน",
      )},
      { warn: L(
        "A goroutine that waits forever on a channel nobody will send to is a **goroutine leak**: it never ends and its memory is never freed. In servers, give long-running goroutines a `ctx` and return when `ctx.Done()` closes.",
        "goroutine ที่รอ channel ที่ไม่มีใครจะส่งมาตลอดไปเรียกว่า **goroutine leak**: มันไม่มีวันจบและ memory ไม่ถูกคืน ใน server ให้ส่ง `ctx` ให้ goroutine ที่ทำงานนาน และ return เมื่อ `ctx.Done()` ถูกปิด",
      )},
      { summary: [
        L("`go f()` starts a goroutine; `main` doesn't wait, so use a WaitGroup (pass it by pointer).", "`go f()` เริ่ม goroutine และ `main` ไม่รอ จึงต้องใช้ WaitGroup (ส่งเป็น pointer)"),
        L("Unbuffered channels synchronise; buffered ones queue. Only the sender closes.", "channel ไม่มี buffer ทำให้รอกัน แบบมี buffer เข้าคิวได้ และผู้ส่งเท่านั้นที่ปิด"),
        L("`select` + `context` handle timeouts and cancellation.", "`select` + `context` จัดการ timeout และการยกเลิก"),
        L("Guard shared state with a mutex or atomic, and test with `-race`.", "ป้องกัน state ที่แชร์ด้วย mutex หรือ atomic และ test ด้วย `-race`"),
      ]},
    ],
  },
  {
    section: BACKEND,
    title: L("Modules, packages & project layout", "Module, package และโครงสร้างโปรเจกต์"),
    blocks: [
      { p: L(
        "Before building a web server, you need to know how a real Go project is organised on disk. Go has two levels: a **package** is one folder of `.go` files, and a **module** is a whole project of packages with a `go.mod` file at the top. This lesson creates a module, splits code into packages, and shows the folder layout most Go backends use.",
        "ก่อนสร้าง web server ต้องรู้ก่อนว่าโปรเจกต์ Go จริงๆ จัดไฟล์อย่างไร Go มีสองระดับ: **package** คือโฟลเดอร์หนึ่งที่มีไฟล์ `.go` และ **module** คือโปรเจกต์ทั้งก้อนที่รวมหลาย package และมีไฟล์ `go.mod` อยู่บนสุด บทนี้สร้าง module แบ่งโค้ดเป็น package และแสดงโครงสร้างโฟลเดอร์ที่ backend Go ส่วนใหญ่ใช้",
      )},
      { h: L("Creating a module", "การสร้าง module") },
      { p: L(
        "`go mod init` creates `go.mod`. The argument is the **module path**, the name other code uses to import your packages. By convention it looks like a repository URL, even if you never publish it. `go.mod` plays the role of `package.json` in Node.js, `pom.xml` in Maven or `requirements.txt` / `pyproject.toml` in Python.",
        "`go mod init` สร้างไฟล์ `go.mod` argument ที่ใส่คือ **module path** ซึ่งเป็นชื่อที่โค้ดอื่นใช้ import package ของเรา ตามธรรมเนียมจะหน้าตาเหมือน URL ของ repository แม้จะไม่เคย publish ก็ตาม `go.mod` ทำหน้าที่เหมือน `package.json` ใน Node.js, `pom.xml` ใน Maven หรือ `requirements.txt` / `pyproject.toml` ใน Python",
      )},
      { code: `$ mkdir tasks && cd tasks
$ go mod init github.com/mook/tasks
go: creating new go.mod: module github.com/mook/tasks
$ cat go.mod
module github.com/mook/tasks

go 1.27.4`, lang: "bash" },
      { p: L(
        "To add a third-party library, run `go get` with its path. Go downloads it, records the version in `go.mod`, and writes checksums to `go.sum`. `go mod tidy` adds anything your code imports but `go.mod` lacks, and removes what you no longer use.",
        "ถ้าจะเพิ่ม library ภายนอก ให้รัน `go get` ตามด้วย path ของมัน Go จะดาวน์โหลด บันทึกเวอร์ชันลง `go.mod` และเขียน checksum ลง `go.sum` ส่วน `go mod tidy` เพิ่มสิ่งที่โค้ด import แต่ยังไม่มีใน `go.mod` และลบสิ่งที่ไม่ได้ใช้แล้วออก",
      )},
      { code: `$ go get github.com/jackc/pgx/v5        # add a Postgres driver
$ go mod tidy                             # sync go.mod with your imports`, lang: "bash" },
      { tip: L(
        "Commit both `go.mod` and `go.sum` to git. `go.sum` lets every machine verify it downloaded exactly the same code. There is no `node_modules` folder to commit or ignore: downloads live in a shared cache.",
        "commit ทั้ง `go.mod` และ `go.sum` เข้า git `go.sum` ทำให้ทุกเครื่องตรวจได้ว่าดาวน์โหลดโค้ดชุดเดียวกันจริงๆ ไม่มีโฟลเดอร์ `node_modules` ที่ต้อง commit หรือ ignore เพราะไฟล์ที่ดาวน์โหลดอยู่ใน cache ที่ใช้ร่วมกัน",
      )},
      { h: L("Packages are folders", "package คือโฟลเดอร์") },
      { p: L(
        "Every `.go` file in one folder must declare the same `package` name, and they all see each other's names, even lowercase ones. You import a package by its module path plus folder path. From outside, only **capitalised** names are visible. There are no per-file imports of single functions as in JavaScript; you always write `pkg.Name`.",
        "ไฟล์ `.go` ทุกไฟล์ในโฟลเดอร์เดียวกันต้องประกาศชื่อ `package` เดียวกัน และมองเห็นชื่อของกันและกันได้หมด แม้แต่ตัวพิมพ์เล็ก เรา import package ด้วย module path ต่อด้วย path ของโฟลเดอร์ จากภายนอกจะเห็นเฉพาะชื่อที่ขึ้นต้น **ตัวพิมพ์ใหญ่** และไม่มีการ import function เดี่ยวๆ แบบ JavaScript ต้องเขียน `pkg.Name` เสมอ",
      )},
      { code: `tasks/
├── go.mod                      module github.com/mook/tasks
├── cmd/
│   └── api/
│       └── main.go             package main  (the program)
└── internal/
    └── calc/
        ├── calc.go             package calc
        ├── errors.go           package calc  (same folder, same package)
        └── calc_test.go        package calc  (tests live next to code)`, lang: "text" },
      { code: `// internal/calc/calc.go
package calc

// Add returns the sum of a and b.   <- exported: starts with a capital
func Add(a, b int) int { return a + b }

// cmd/api/main.go
package main

import (
    "fmt"

    "github.com/mook/tasks/internal/calc"   // module path + folder
)

func main() {
    fmt.Println(calc.Add(2, 3))
}

// $ go run ./cmd/api
// 5`, lang: "go" },
      { h: L("The internal folder and a common layout", "โฟลเดอร์ internal และโครงสร้างที่นิยม") },
      { p: L(
        "A folder named `internal` is special: packages under it can only be imported by code inside the same module. Other projects can't depend on them, so you are free to change them. A common backend layout is:",
        "โฟลเดอร์ชื่อ `internal` เป็นโฟลเดอร์พิเศษ package ที่อยู่ข้างในถูก import ได้เฉพาะโค้ดใน module เดียวกัน โปรเจกต์อื่นพึ่งมันไม่ได้ เราจึงแก้ไขได้อย่างอิสระ โครงสร้าง backend ที่นิยมคือ:",
      )},
      { list: [
        L("`cmd/api/main.go`: a small `main` that reads config, opens the database, wires things together and starts the server. One folder per program (`cmd/worker`, `cmd/migrate`).", "`cmd/api/main.go`: `main` ขนาดเล็กที่อ่าน config เปิด database ต่อชิ้นส่วนเข้าด้วยกัน แล้วเริ่ม server หนึ่งโฟลเดอร์ต่อหนึ่งโปรแกรม (`cmd/worker`, `cmd/migrate`)"),
        L("`internal/tasks/`: the domain code for one feature: types, HTTP handlers, and a storage interface.", "`internal/tasks/`: โค้ดของ feature หนึ่ง: type, HTTP handler และ interface สำหรับที่เก็บข้อมูล"),
        L("`internal/postgres/` (or `store/`): the database implementation of that interface.", "`internal/postgres/` (หรือ `store/`): ส่วนที่ implement interface นั้นด้วย database"),
        L("`migrations/`: SQL files that create and change tables.", "`migrations/`: ไฟล์ SQL ที่สร้างและแก้ตาราง"),
      ]},
      { tip: L(
        "Start small. A beginner project can be one `main.go` plus a few files in `package main`. Split into packages when a file grows too big or when two parts clearly have different jobs. Go culture dislikes deep folder trees copied from Java.",
        "เริ่มจากเล็กๆ โปรเจกต์มือใหม่มี `main.go` ไฟล์เดียวกับอีกไม่กี่ไฟล์ใน `package main` ก็พอ ค่อยแยก package เมื่อไฟล์ใหญ่เกินไป หรือเมื่อสองส่วนมีหน้าที่ต่างกันชัดเจน วัฒนธรรม Go ไม่ชอบโฟลเดอร์ซ้อนลึกๆ ที่ลอกมาจาก Java",
      )},
      { warn: L(
        "Go forbids **import cycles**: if package `a` imports `b`, then `b` can't import `a`. When this happens, move the shared types into a third package, or define a small interface in the package that needs it.",
        "Go ห้าม **import วนกัน**: ถ้า package `a` import `b` แล้ว `b` จะ import `a` ไม่ได้ เมื่อเจอแบบนี้ให้ย้าย type ที่ใช้ร่วมกันไปไว้ใน package ที่สาม หรือประกาศ interface เล็กๆ ไว้ใน package ที่ต้องใช้",
      )},
      { h: L("Everyday commands", "คำสั่งที่ใช้ทุกวัน") },
      { code: `go run ./cmd/api        # build and run one program
go build ./...          # compile every package (./... = this folder and all below)
go test ./...           # run every test
go vet ./...            # find suspicious code, e.g. wrong Printf verbs
go fmt ./...            # format everything
go mod tidy             # clean up go.mod / go.sum`, lang: "bash" },
      { summary: [
        L("A module is a project with `go.mod`; a package is one folder.", "module คือโปรเจกต์ที่มี `go.mod` ส่วน package คือโฟลเดอร์หนึ่ง"),
        L("Import by module path + folder; only capitalised names are visible outside.", "import ด้วย module path + โฟลเดอร์ และภายนอกเห็นเฉพาะชื่อที่ขึ้นต้นตัวพิมพ์ใหญ่"),
        L("Commit `go.mod` and `go.sum`; use `go get` and `go mod tidy`.", "commit `go.mod` และ `go.sum` ใช้ `go get` และ `go mod tidy`"),
        L("`cmd/<program>/main.go` for entry points, `internal/` for private packages. No import cycles.", "`cmd/<program>/main.go` สำหรับจุดเริ่มโปรแกรม `internal/` สำหรับ package ภายใน และห้าม import วนกัน"),
      ]},
    ],
  },
  {
    section: BACKEND,
    title: L("HTTP servers & routing", "HTTP server และ routing"),
    blocks: [
      { p: L(
        "In Node.js you usually install Express, and in Java you add Spring Boot. In Go, the standard library package `net/http` is already a production-quality web server, and since Go 1.22 its router understands HTTP methods and path parameters. Many Go teams build APIs with nothing else. This lesson explains handlers, routing patterns, reading requests and writing responses.",
        "ใน Node.js ปกติต้องติดตั้ง Express และใน Java ต้องเพิ่ม Spring Boot แต่ใน Go package `net/http` ใน standard library เป็น web server คุณภาพระดับ production อยู่แล้ว และตั้งแต่ Go 1.22 router ของมันเข้าใจ HTTP method และ path parameter ทีม Go หลายทีมสร้าง API โดยไม่ใช้อะไรเพิ่มเลย บทนี้อธิบาย handler, รูปแบบ routing การอ่าน request และการเขียน response",
      )},
      { h: L("Handlers: the one idea behind net/http", "Handler: ไอเดียเดียวเบื้องหลัง net/http") },
      { p: L(
        "A **handler** is anything that can answer an HTTP request. In code it is an interface with one method: `ServeHTTP(w http.ResponseWriter, r *http.Request)`. `r` describes the incoming request (method, URL, headers, body). `w` is where you write the response (status, headers, body). Most of the time you write a plain function with that signature and Go wraps it as a handler for you.",
        "**handler** คืออะไรก็ได้ที่ตอบ HTTP request ได้ ในโค้ดมันคือ interface ที่มี method เดียว: `ServeHTTP(w http.ResponseWriter, r *http.Request)` `r` อธิบาย request ที่เข้ามา (method, URL, header, body) ส่วน `w` คือที่ที่เราเขียน response (status, header, body) ส่วนใหญ่เราเขียน function ธรรมดาที่มี signature นี้ แล้ว Go ห่อให้เป็น handler",
      )},
      { code: `package main

import (
    "fmt"
    "log"
    "net/http"
)

func hello(w http.ResponseWriter, r *http.Request) {
    name := r.PathValue("name")          // the {name} part of the URL
    fmt.Fprintf(w, "hello %s\\n", name)   // write to the response body
}

func main() {
    mux := http.NewServeMux()            // the router
    mux.HandleFunc("GET /hello/{name}", hello)
    log.Println("listening on :8080")
    log.Fatal(http.ListenAndServe(":8080", mux))
}`, lang: "go" },
      { code: `$ go run .
2026/12/11 22:17:09 listening on :8080

# in another terminal
$ curl localhost:8080/hello/mook
hello mook`, lang: "bash" },
      { p: L(
        "Compare with Express: `app.get(\"/hello/:name\", (req, res) => res.send(...))`. The Go version writes the method inside the pattern string, uses `{name}` instead of `:name`, and reads it with `r.PathValue(\"name\")` instead of `req.params.name`. `fmt.Fprintf(w, ...)` works because `w` is an `io.Writer`, the same interface files use.",
        "เทียบกับ Express: `app.get(\"/hello/:name\", (req, res) => res.send(...))` เวอร์ชัน Go เขียน method ไว้ใน string ของ pattern ใช้ `{name}` แทน `:name` และอ่านด้วย `r.PathValue(\"name\")` แทน `req.params.name` ส่วน `fmt.Fprintf(w, ...)` ใช้ได้เพราะ `w` เป็น `io.Writer` ซึ่งเป็น interface เดียวกับที่ไฟล์ใช้",
      )},
      { h: L("Routing patterns (Go 1.22+)", "รูปแบบ routing (Go 1.22+)") },
      { p: L(
        "A pattern is `[METHOD ][HOST]/PATH`. Here are the rules you'll use:",
        "pattern มีรูปแบบ `[METHOD ][HOST]/PATH` กฎที่จะได้ใช้มีดังนี้:",
      )},
      { list: [
        L("`\"GET /tasks\"` matches only GET (and HEAD) for exactly `/tasks`. Without a method, `\"/tasks\"` matches every method.", "`\"GET /tasks\"` ตรงเฉพาะ GET (และ HEAD) ที่ path `/tasks` พอดี ถ้าไม่ใส่ method `\"/tasks\"` จะตรงกับทุก method"),
        L("`{id}` matches one path segment: `/tasks/{id}` matches `/tasks/7` but not `/tasks/7/notes`. Read it with `r.PathValue(\"id\")`, which is always a string.", "`{id}` ตรงกับ path หนึ่งท่อน: `/tasks/{id}` ตรงกับ `/tasks/7` แต่ไม่ตรงกับ `/tasks/7/notes` อ่านด้วย `r.PathValue(\"id\")` ซึ่งเป็น string เสมอ"),
        L("`{path...}` at the end matches the rest of the path, slashes included.", "`{path...}` ไว้ท้ายสุดจะตรงกับ path ที่เหลือทั้งหมดรวมเครื่องหมาย `/`"),
        L("A pattern ending in `/` matches everything below it: `\"/\"` alone is a catch-all. Use `\"/{$}\"` to match only the root.", "pattern ที่ลงท้ายด้วย `/` ตรงกับทุกอย่างที่อยู่ใต้มัน: `\"/\"` อย่างเดียวคือรับทุกอย่าง ใช้ `\"/{$}\"` ถ้าจะให้ตรงเฉพาะหน้า root"),
        L("When two patterns match, the **more specific** one wins, so `/tasks/new` beats `/tasks/{id}` regardless of the order you register them.", "ถ้ามีสอง pattern ที่ตรง ตัวที่ **เฉพาะเจาะจงกว่า** ชนะ `/tasks/new` จึงชนะ `/tasks/{id}` ไม่ว่าจะลงทะเบียนลำดับไหน"),
      ]},
      { code: `mux.HandleFunc("GET /tasks", listTasks)
mux.HandleFunc("POST /tasks", createTask)
mux.HandleFunc("GET /tasks/{id}", getTask)
mux.HandleFunc("PATCH /tasks/{id}", updateTask)
mux.HandleFunc("DELETE /tasks/{id}", deleteTask)
mux.HandleFunc("GET /files/{path...}", serveFile)

// A path exists but the method doesn't -> Go answers 405 for you:
// $ curl -i -X PUT localhost:8080/tasks
// HTTP/1.1 405 Method Not Allowed
// Allow: GET, HEAD, POST`, lang: "go" },
      { warn: L(
        "Method patterns need Go 1.22 or newer **and** a `go 1.22` (or higher) line in `go.mod`. With an older `go` line, `\"GET /tasks\"` is treated as a literal path containing a space and never matches. Check `go.mod` first if every route returns 404.",
        "pattern ที่มี method ต้องใช้ Go 1.22 ขึ้นไป **และ** บรรทัด `go 1.22` (หรือสูงกว่า) ใน `go.mod` ถ้าบรรทัด `go` เก่ากว่า `\"GET /tasks\"` จะถูกมองเป็น path ตรงตัวที่มีช่องว่าง และไม่มีวันตรง ถ้าทุก route ได้ 404 ให้เช็ก `go.mod` ก่อน",
      )},
      { h: L("Reading the request", "การอ่าน request") },
      { code: `func search(w http.ResponseWriter, r *http.Request) {
    r.Method                       // "GET"
    r.URL.Path                     // "/search"
    q := r.URL.Query().Get("q")    // ?q=go  -> "go"; missing -> ""
    page := r.URL.Query().Get("page")
    token := r.Header.Get("Authorization")
    // r.Body is an io.ReadCloser with the request body (next lesson: JSON)
    _ = page; _ = token
    fmt.Fprintf(w, "searching for %q\\n", q)
}`, lang: "go" },
      { p: L(
        "Path values and query values are always strings. Convert them yourself with `strconv.Atoi`, and answer `400 Bad Request` when the conversion fails. Missing query parameters come back as `\"\"`, not an error.",
        "ค่าจาก path และ query เป็น string เสมอ ต้องแปลงเองด้วย `strconv.Atoi` และตอบ `400 Bad Request` เมื่อแปลงไม่สำเร็จ query parameter ที่ไม่มีจะได้ `\"\"` ไม่ใช่ error",
      )},
      { h: L("Writing the response", "การเขียน response") },
      { p: L(
        "The order of calls on `w` matters, because HTTP sends the status line and headers before the body: (1) set headers with `w.Header().Set`, (2) send the status with `w.WriteHeader(code)`, (3) write the body with `w.Write` or `fmt.Fprint`. If you never call `WriteHeader`, the first `Write` sends `200 OK` automatically. `http.Error(w, msg, code)` is a shortcut for a plain-text error.",
        "ลำดับการเรียกบน `w` สำคัญ เพราะ HTTP ส่งบรรทัด status และ header ก่อน body: (1) ตั้ง header ด้วย `w.Header().Set` (2) ส่ง status ด้วย `w.WriteHeader(code)` (3) เขียน body ด้วย `w.Write` หรือ `fmt.Fprint` ถ้าไม่เคยเรียก `WriteHeader` การ `Write` ครั้งแรกจะส่ง `200 OK` ให้อัตโนมัติ ส่วน `http.Error(w, msg, code)` เป็นทางลัดสำหรับ error แบบข้อความธรรมดา",
      )},
      { code: `func getTask(w http.ResponseWriter, r *http.Request) {
    id, err := strconv.Atoi(r.PathValue("id"))
    if err != nil {
        http.Error(w, "id must be a number", http.StatusBadRequest)
        return                     // IMPORTANT: stop here
    }
    w.Header().Set("Content-Type", "text/plain")   // 1. headers
    w.WriteHeader(http.StatusOK)                   // 2. status
    fmt.Fprintf(w, "task %d\\n", id)                // 3. body
}`, lang: "go" },
      { warn: L(
        "Forgetting `return` after writing an error is a classic bug: the handler keeps running and writes a second response body. Go logs `http: superfluous response.WriteHeader call`. Also, headers set **after** `WriteHeader` or the first `Write` are silently ignored.",
        "ลืม `return` หลังเขียน error เป็นบั๊กคลาสสิก handler จะทำงานต่อและเขียน body ซ้ำอีกรอบ Go จะ log ว่า `http: superfluous response.WriteHeader call` และ header ที่ตั้ง **หลัง** `WriteHeader` หรือ `Write` ครั้งแรกจะถูกเมินเฉยๆ",
      )},
      { h: L("Every request runs in its own goroutine", "ทุก request ทำงานใน goroutine ของตัวเอง") },
      { p: L(
        "`net/http` starts a new goroutine for every incoming connection. That is how one Go server uses all CPU cores without any extra code. It also means two requests can run your handler **at the same time**. Any shared variable, such as an in-memory map of tasks, must be protected with a mutex (see the next lesson's `Store`).",
        "`net/http` เริ่ม goroutine ใหม่ทุกครั้งที่มี connection เข้ามา นี่คือวิธีที่ server Go ตัวเดียวใช้ CPU ทุก core โดยไม่ต้องเขียนอะไรเพิ่ม แต่ก็แปลว่าสอง request อาจรัน handler ของเรา **พร้อมกัน** ตัวแปรที่แชร์กัน เช่น map ของ task ที่เก็บใน memory ต้องป้องกันด้วย mutex (ดู `Store` ในบทถัดไป)",
      )},
      { h: L("Use http.Server with timeouts", "ใช้ http.Server พร้อม timeout") },
      { p: L(
        "`http.ListenAndServe` is fine for learning, but it has **no timeouts**. A slow or malicious client can hold a connection open forever and use up your server's resources. In real services, create an `http.Server` and set its timeouts:",
        "`http.ListenAndServe` ใช้ตอนเรียนได้ แต่มัน **ไม่มี timeout** client ที่ช้าหรือตั้งใจโจมตีสามารถถือ connection ค้างไว้ตลอดไปและกินทรัพยากรของ server ได้ ใน service จริงให้สร้าง `http.Server` และตั้ง timeout:",
      )},
      { code: `srv := &http.Server{
    Addr:              ":8080",
    Handler:           mux,
    ReadHeaderTimeout: 5 * time.Second,   // time to send the headers
    ReadTimeout:       10 * time.Second,  // time to send the whole request
    WriteTimeout:      10 * time.Second,  // time for us to write the response
    IdleTimeout:       60 * time.Second,  // keep-alive connections
}
log.Fatal(srv.ListenAndServe())`, lang: "go" },
      { summary: [
        L("A handler is `func(w http.ResponseWriter, r *http.Request)`; `http.NewServeMux` routes requests to handlers.", "handler คือ `func(w http.ResponseWriter, r *http.Request)` และ `http.NewServeMux` ส่ง request ไปยัง handler"),
        L("Go 1.22+ patterns: `\"GET /tasks/{id}\"` and `r.PathValue(\"id\")`; wrong method gets 405 automatically.", "pattern แบบ Go 1.22+: `\"GET /tasks/{id}\"` และ `r.PathValue(\"id\")` ถ้า method ผิดจะได้ 405 อัตโนมัติ"),
        L("Write headers, then status, then body; always `return` after an error response.", "เขียน header แล้ว status แล้ว body และ `return` ทุกครั้งหลังตอบ error"),
        L("Each request has its own goroutine, so protect shared state. Use `http.Server` with timeouts in production.", "แต่ละ request มี goroutine ของตัวเอง จึงต้องป้องกัน state ที่แชร์ และใช้ `http.Server` ที่ตั้ง timeout ใน production"),
      ]},
    ],
  },
  {
    section: BACKEND,
    title: L("JSON APIs: a Tasks API step by step", "JSON API: สร้าง Tasks API ทีละขั้น"),
    blocks: [
      { p: L(
        "Most backends speak JSON. Go's `encoding/json` package converts between structs and JSON using the struct tags you saw earlier. In this lesson we first learn the encoding rules on small examples, then build a complete in-memory Tasks API with list, get and create endpoints, proper status codes and JSON error messages.",
        "backend ส่วนใหญ่สื่อสารด้วย JSON package `encoding/json` ของ Go แปลงระหว่าง struct กับ JSON โดยใช้ struct tag ที่เห็นมาก่อน บทนี้เริ่มจากเรียนกฎการแปลงด้วยตัวอย่างเล็กๆ แล้วสร้าง Tasks API ที่เก็บข้อมูลใน memory ให้ครบ มี endpoint list, get และ create พร้อม status code ที่ถูกต้องและข้อความ error เป็น JSON",
      )},
      { h: L("Marshal: Go value to JSON", "Marshal: แปลงค่า Go เป็น JSON") },
      { p: L(
        "**Marshal** means 'turn a Go value into JSON bytes'; **Unmarshal** is the reverse. They are the Go equivalents of `JSON.stringify` and `JSON.parse` in JavaScript, or `json.dumps` and `json.loads` in Python. The struct tags control the details:",
        "**Marshal** แปลว่า 'แปลงค่า Go เป็น byte ของ JSON' ส่วน **Unmarshal** คือแปลงกลับ เทียบเท่ากับ `JSON.stringify` และ `JSON.parse` ใน JavaScript หรือ `json.dumps` และ `json.loads` ใน Python struct tag เป็นตัวกำหนดรายละเอียด:",
      )},
      { code: `type Task struct {
    ID       int        \`json:"id"\`
    Title    string     \`json:"title"\`
    Done     bool       \`json:"done"\`
    Note     string     \`json:"note,omitempty"\`   // left out when ""
    Secret   string     \`json:"-"\`               // never in JSON
    internal int                                  // lowercase: ignored
    Due      *time.Time \`json:"due"\`             // nil pointer -> null
}

t := Task{ID: 1, Title: "learn Go", Secret: "s3cr3t", internal: 7}
b, err := json.Marshal(t)
fmt.Println(string(b), err)
// {"id":1,"title":"learn Go","done":false,"due":null} <nil>`, lang: "go" },
      { p: L(
        "Read the output field by field. `done` appears as `false` because it has no `omitempty`. `note` is missing because it is empty and has `omitempty`. `Secret` is gone because of `json:\"-\"`. `internal` is gone because it is lowercase. `due` is `null` because the pointer is nil. Use a pointer when you need to tell 'not set' (`null`) apart from a zero value.",
        "อ่านผลทีละ field `done` แสดงเป็น `false` เพราะไม่มี `omitempty` `note` หายไปเพราะว่างและมี `omitempty` `Secret` หายไปเพราะ `json:\"-\"` `internal` หายไปเพราะเป็นตัวพิมพ์เล็ก และ `due` เป็น `null` เพราะ pointer เป็น nil ใช้ pointer เมื่อต้องแยก 'ไม่ได้ตั้งค่า' (`null`) ออกจาก zero value",
      )},
      { h: L("Unmarshal: JSON to Go value", "Unmarshal: แปลง JSON เป็นค่า Go") },
      { code: `var in Task
err := json.Unmarshal([]byte(\`{"id":5,"title":"read","extra":true}\`), &in)
fmt.Printf("%+v %v\\n", in, err)
// {ID:5 Title:read Done:false Note: Secret: internal:0 Due:<nil>} <nil>

err = json.Unmarshal([]byte(\`{"id":"5"}\`), &in)
fmt.Println(err)
// json: cannot unmarshal string into Go struct field Task.id of type int`, lang: "go" },
      { p: L(
        "Two things to notice. First, you pass `&in`, a pointer, so `Unmarshal` can fill your variable. Second, the unknown field `extra` was **silently ignored**, and missing fields kept their zero values. A wrong type (`\"5\"` for an int) is an error.",
        "สังเกตสองเรื่อง หนึ่ง เราส่ง `&in` ซึ่งเป็น pointer เพื่อให้ `Unmarshal` เติมค่าลงตัวแปรได้ สอง field ที่ไม่รู้จักอย่าง `extra` ถูก **เมินเงียบๆ** และ field ที่ไม่มีก็ได้ zero value ส่วน type ผิด (`\"5\"` สำหรับ int) เป็น error",
      )},
      { warn: L(
        "When you decode into `any` or `map[string]any`, every JSON number becomes a `float64`, not an `int`. Decode into a struct whenever you know the shape of the data.",
        "เมื่อ decode ลง `any` หรือ `map[string]any` ตัวเลข JSON ทุกตัวจะกลายเป็น `float64` ไม่ใช่ `int` ถ้ารู้รูปร่างของข้อมูลให้ decode ลง struct เสมอ",
      )},
      { h: L("Step 1: a thread-safe store", "ขั้นที่ 1: ที่เก็บข้อมูลที่ปลอดภัยกับหลาย goroutine") },
      { p: L(
        "Now the API. Handlers run in many goroutines at once, so the store protects its map with a mutex. Every method locks, and `defer s.mu.Unlock()` guarantees the unlock happens even on an early return.",
        "มาสร้าง API กัน handler ทำงานในหลาย goroutine พร้อมกัน store จึงป้องกัน map ด้วย mutex ทุก method lock และ `defer s.mu.Unlock()` รับประกันว่าจะ unlock แม้จะ return ก่อน",
      )},
      { code: `type Task struct {
    ID    int    \`json:"id"\`
    Title string \`json:"title"\`
    Done  bool   \`json:"done"\`
}

var ErrNotFound = errors.New("task not found")

type Store struct {
    mu     sync.Mutex
    nextID int
    tasks  map[int]Task
}

func NewStore() *Store { return &Store{nextID: 1, tasks: map[int]Task{}} }

func (s *Store) Create(title string) Task {
    s.mu.Lock()
    defer s.mu.Unlock()
    t := Task{ID: s.nextID, Title: title}
    s.tasks[t.ID] = t
    s.nextID++
    return t
}

func (s *Store) Get(id int) (Task, error) {
    s.mu.Lock()
    defer s.mu.Unlock()
    t, ok := s.tasks[id]
    if !ok {
        return Task{}, ErrNotFound
    }
    return t, nil
}

func (s *Store) List() []Task {
    s.mu.Lock()
    defer s.mu.Unlock()
    out := make([]Task, 0, len(s.tasks))     // non-nil: encodes as [] not null
    for id := 1; id < s.nextID; id++ {       // walk IDs so the order is stable
        if t, ok := s.tasks[id]; ok {
            out = append(out, t)
        }
    }
    return out
}`, lang: "go" },
      { tip: L(
        "A nil slice encodes as `null`, while an empty slice `[]Task{}` encodes as `[]`. Front-end code usually expects `[]`, so that is why `List` uses `make(..., 0, ...)`.",
        "nil slice ถูก encode เป็น `null` ส่วน slice ว่าง `[]Task{}` ถูก encode เป็น `[]` โค้ดฝั่ง front-end มักคาดหวัง `[]` นี่คือเหตุผลที่ `List` ใช้ `make(..., 0, ...)`",
      )},
      { h: L("Step 2: JSON helpers", "ขั้นที่ 2: helper สำหรับ JSON") },
      { p: L(
        "Every handler will send JSON, so we write two small helpers. `json.NewEncoder(w).Encode(v)` writes JSON straight into the response (plus a newline), without building a byte slice first.",
        "ทุก handler จะส่ง JSON เราจึงเขียน helper เล็กๆ สองตัว `json.NewEncoder(w).Encode(v)` เขียน JSON ลง response โดยตรง (ตามด้วยขึ้นบรรทัดใหม่) โดยไม่ต้องสร้าง byte slice ก่อน",
      )},
      { code: `func writeJSON(w http.ResponseWriter, status int, v any) {
    w.Header().Set("Content-Type", "application/json")   // 1. header
    w.WriteHeader(status)                                // 2. status
    json.NewEncoder(w).Encode(v)                         // 3. body
}

func writeError(w http.ResponseWriter, status int, msg string) {
    writeJSON(w, status, map[string]string{"error": msg})
}`, lang: "go" },
      { h: L("Step 3: handlers", "ขั้นที่ 3: handler") },
      { p: L(
        "Handlers are methods on a `Server` struct that holds the dependencies, here the store. This avoids global variables and makes testing easy, because a test can build a `Server` with a fresh store.",
        "handler เป็น method บน struct `Server` ที่เก็บสิ่งที่ต้องพึ่ง ในที่นี้คือ store วิธีนี้เลี่ยงตัวแปร global และทำให้ test ง่าย เพราะ test สร้าง `Server` พร้อม store ใหม่ได้",
      )},
      { code: `type Server struct{ store *Store }

func (s *Server) listTasks(w http.ResponseWriter, r *http.Request) {
    writeJSON(w, http.StatusOK, s.store.List())
}

func (s *Server) getTask(w http.ResponseWriter, r *http.Request) {
    id, err := strconv.Atoi(r.PathValue("id"))
    if err != nil {
        writeError(w, http.StatusBadRequest, "id must be a number")
        return
    }
    t, err := s.store.Get(id)
    if errors.Is(err, ErrNotFound) {
        writeError(w, http.StatusNotFound, err.Error())
        return
    }
    writeJSON(w, http.StatusOK, t)
}

type CreateTaskInput struct {
    Title string \`json:"title"\`
}

func (s *Server) createTask(w http.ResponseWriter, r *http.Request) {
    r.Body = http.MaxBytesReader(w, r.Body, 1<<20)   // refuse bodies over 1 MB
    dec := json.NewDecoder(r.Body)
    dec.DisallowUnknownFields()                       // typos become errors
    var in CreateTaskInput
    if err := dec.Decode(&in); err != nil {
        writeError(w, http.StatusBadRequest, "invalid JSON: "+err.Error())
        return
    }
    if in.Title == "" {
        writeError(w, http.StatusUnprocessableEntity, "title is required")
        return
    }
    t := s.store.Create(in.Title)
    writeJSON(w, http.StatusCreated, t)
}

func (s *Server) routes() http.Handler {
    mux := http.NewServeMux()
    mux.HandleFunc("GET /tasks", s.listTasks)
    mux.HandleFunc("GET /tasks/{id}", s.getTask)
    mux.HandleFunc("POST /tasks", s.createTask)
    return mux
}`, lang: "go" },
      { p: L(
        "Walk through `createTask`. (1) `MaxBytesReader` limits the body size so nobody can send a 5 GB request. (2) We decode into a separate **input struct**, not `Task`, so a client can't choose its own `id` or `done`. (3) `DisallowUnknownFields` turns `{\"titel\": ...}` into an error instead of silently ignoring it. (4) Decoding errors mean bad JSON, so `400`. (5) Valid JSON that breaks a rule (empty title) is `422`. (6) Success is `201 Created` with the new task.",
        "ไล่ `createTask` (1) `MaxBytesReader` จำกัดขนาด body เพื่อไม่ให้ใครส่ง request 5 GB มาได้ (2) เรา decode ลง **input struct** แยก ไม่ใช่ `Task` client จึงเลือก `id` หรือ `done` เองไม่ได้ (3) `DisallowUnknownFields` ทำให้ `{\"titel\": ...}` เป็น error แทนที่จะถูกเมิน (4) decode ไม่ผ่านแปลว่า JSON ผิด จึงตอบ `400` (5) JSON ถูกแต่ผิดกฎ (title ว่าง) ตอบ `422` (6) สำเร็จตอบ `201 Created` พร้อม task ใหม่",
      )},
      { h: L("Step 4: try it with curl", "ขั้นที่ 4: ลองด้วย curl") },
      { code: `$ curl -i localhost:8080/tasks
HTTP/1.1 200 OK
Content-Type: application/json

[]

$ curl -i -X POST localhost:8080/tasks -d '{"title":"learn Go"}'
HTTP/1.1 201 Created
Content-Type: application/json

{"id":1,"title":"learn Go","done":false}

$ curl localhost:8080/tasks/1
{"id":1,"title":"learn Go","done":false}
$ curl localhost:8080/tasks/9
{"error":"task not found"}
$ curl localhost:8080/tasks/abc
{"error":"id must be a number"}
$ curl -X POST localhost:8080/tasks -d '{"title":""}'
{"error":"title is required"}
$ curl -X POST localhost:8080/tasks -d '{"titel":"x"}'
{"error":"invalid JSON: json: unknown field \\"titel\\""}`, lang: "bash" },
      { h: L("Which status code?", "ใช้ status code ไหน") },
      { list: [
        L("`200 OK`: a successful read or update that returns data.", "`200 OK`: อ่านหรืออัปเดตสำเร็จและคืนข้อมูล"),
        L("`201 Created`: a POST created something; return the new resource.", "`201 Created`: POST สร้างของใหม่สำเร็จ ให้คืนของที่สร้าง"),
        L("`204 No Content`: success with no body, typical for DELETE.", "`204 No Content`: สำเร็จแต่ไม่มี body ใช้กับ DELETE บ่อย"),
        L("`400 Bad Request`: the request is malformed (bad JSON, non-numeric id).", "`400 Bad Request`: request ผิดรูปแบบ (JSON เสีย, id ไม่ใช่ตัวเลข)"),
        L("`404 Not Found`: the resource doesn't exist. `422 Unprocessable Entity`: well-formed but fails validation.", "`404 Not Found`: ไม่มีของที่ขอ `422 Unprocessable Entity`: รูปแบบถูกแต่ไม่ผ่านการตรวจ"),
        L("`500 Internal Server Error`: our bug or a failed dependency. Log the details; send the client a generic message.", "`500 Internal Server Error`: บั๊กของเราหรือระบบที่พึ่งพาล้มเหลว log รายละเอียดไว้ แต่ส่งข้อความทั่วไปให้ client"),
      ]},
      { warn: L(
        "Never send raw internal errors (SQL messages, file paths) to clients in a 500 response. They help attackers and confuse users. Log `err` on the server and reply with something like `{\"error\":\"internal error\"}`.",
        "อย่าส่ง error ภายในแบบดิบ (ข้อความ SQL, path ของไฟล์) ให้ client ใน response 500 มันช่วยผู้โจมตีและทำให้ผู้ใช้งง ให้ log `err` ไว้ที่ server แล้วตอบประมาณ `{\"error\":\"internal error\"}`",
      )},
      { summary: [
        L("Struct tags control JSON: `json:\"name\"`, `omitempty`, `-`; lowercase fields are ignored; nil pointers become null.", "struct tag ควบคุม JSON: `json:\"name\"`, `omitempty`, `-` field ตัวพิมพ์เล็กถูกเมิน และ nil pointer กลายเป็น null"),
        L("Decode request bodies with `json.NewDecoder`, `DisallowUnknownFields` and `MaxBytesReader`, into a separate input struct.", "decode body ด้วย `json.NewDecoder`, `DisallowUnknownFields` และ `MaxBytesReader` ลงใน input struct แยก"),
        L("Use `writeJSON` / `writeError` helpers and correct status codes (400 vs 404 vs 422).", "ใช้ helper `writeJSON` / `writeError` และ status code ที่ถูกต้อง (400 vs 404 vs 422)"),
        L("Keep handlers as methods on a `Server` struct holding a mutex-protected store.", "เขียน handler เป็น method บน struct `Server` ที่ถือ store ซึ่งป้องกันด้วย mutex"),
      ]},
    ],
  },
  {
    section: BACKEND,
    title: L("Middleware, context & graceful shutdown", "Middleware, context และการปิด server อย่างนุ่มนวล"),
    blocks: [
      { p: L(
        "Some work applies to every request: logging, recovering from panics, checking an API key, adding a request ID. Instead of repeating it in every handler, you wrap the handlers in **middleware**. This lesson writes middleware, then uses `context` to put time limits on slow work, and finishes with shutting down a server without cutting off requests in progress.",
        "งานบางอย่างต้องทำกับทุก request: log, กู้คืนจาก panic, ตรวจ API key, ใส่ request ID แทนที่จะเขียนซ้ำในทุก handler เราห่อ handler ด้วย **middleware** บทนี้เขียน middleware แล้วใช้ `context` จำกัดเวลางานที่ช้า และจบด้วยการปิด server โดยไม่ตัด request ที่กำลังทำอยู่",
      )},
      { h: L("What middleware is", "middleware คืออะไร") },
      { p: L(
        "In Go, middleware is a function that takes a handler and returns a new handler: `func(next http.Handler) http.Handler`. The new handler does something before and/or after calling `next.ServeHTTP(w, r)`. It is the same idea as `app.use((req, res, next) => ...)` in Express or a servlet filter in Spring, but written with plain functions.",
        "ใน Go middleware คือ function ที่รับ handler แล้วคืน handler ใหม่: `func(next http.Handler) http.Handler` handler ใหม่ทำอะไรบางอย่างก่อนและ/หรือหลังเรียก `next.ServeHTTP(w, r)` เป็นไอเดียเดียวกับ `app.use((req, res, next) => ...)` ใน Express หรือ servlet filter ใน Spring แต่เขียนด้วย function ธรรมดา",
      )},
      { code: `func logging(next http.Handler) http.Handler {
    return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
        start := time.Now()               // before
        next.ServeHTTP(w, r)              // run the real handler
        log.Printf("%s %s %s", r.Method, r.URL.Path, time.Since(start))  // after
    })
}

func recoverer(next http.Handler) http.Handler {
    return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
        defer func() {
            if rec := recover(); rec != nil {
                log.Printf("panic: %v", rec)
                writeError(w, http.StatusInternalServerError, "internal error")
            }
        }()
        next.ServeHTTP(w, r)
    })
}

// wrap the whole router: recoverer runs first (outermost)
handler := recoverer(logging(mux))`, lang: "go" },
      { p: L(
        "`http.HandlerFunc(...)` converts an ordinary function into an `http.Handler`. Wrapping is like Russian dolls: `recoverer(logging(mux))` means a request enters `recoverer`, then `logging`, then the router. Here is the server log after a few requests, including one handler that panics:",
        "`http.HandlerFunc(...)` แปลง function ธรรมดาให้เป็น `http.Handler` การห่อเหมือนตุ๊กตาแม่ลูกดก `recoverer(logging(mux))` แปลว่า request เข้า `recoverer` ก่อน แล้ว `logging` แล้วถึง router นี่คือ log ของ server หลังมีไม่กี่ request รวมถึง handler หนึ่งที่ panic:",
      )},
      { code: `2026/12/11 22:17:10 GET /tasks 146.959µs
2026/12/11 22:17:10 POST /tasks 256.625µs
2026/12/11 22:17:10 GET /tasks/9 18.041µs
2026/12/11 22:17:10 panic: boom
# the client got {"error":"internal error"} and the server kept running.
# no "GET /panic" line: the panic skipped the code after next.ServeHTTP in logging.`, lang: "text" },
      { p: L(
        "Middleware can also **stop** a request. An auth check that fails writes `401` and returns without calling `next`, so the handler never runs. You can wrap a single route instead of the whole router:",
        "middleware ยัง **หยุด** request ได้ด้วย การตรวจสิทธิ์ที่ไม่ผ่านจะเขียน `401` แล้ว return โดยไม่เรียก `next` handler จึงไม่ได้ทำงาน และห่อแค่ route เดียวแทนการห่อทั้ง router ก็ได้",
      )},
      { code: `func requireAPIKey(next http.Handler) http.Handler {
    return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
        if r.Header.Get("X-API-Key") != "secret" {
            http.Error(w, "unauthorized", http.StatusUnauthorized)
            return                        // next is never called
        }
        next.ServeHTTP(w, r)
    })
}

mux.Handle("GET /admin", requireAPIKey(http.HandlerFunc(adminPage)))

// $ curl localhost:8081/admin
// unauthorized
// $ curl -H "X-API-Key: secret" localhost:8081/admin
// welcome admin`, lang: "go" },
      { tip: L(
        "In a real app, load secrets such as API keys from environment variables (`os.Getenv(\"API_KEY\")`), never from source code.",
        "ในแอปจริงให้โหลดความลับอย่าง API key จาก environment variable (`os.Getenv(\"API_KEY\")`) ไม่ใช่เขียนไว้ในโค้ด",
      )},
      { h: L("The request context", "context ของ request") },
      { p: L(
        "Every request carries a `context.Context`, available as `r.Context()`. Go **cancels** it automatically when the client disconnects or the server shuts down. If you pass this context to slow operations, such as database queries or calls to other services, they stop as soon as nobody is waiting for the answer. That saves database time and memory.",
        "ทุก request พก `context.Context` มาด้วย เรียกได้ด้วย `r.Context()` Go **ยกเลิก** มันให้อัตโนมัติเมื่อ client ตัดการเชื่อมต่อหรือ server กำลังปิด ถ้าส่ง context นี้ให้งานที่ช้า เช่น query database หรือเรียก service อื่น งานเหล่านั้นจะหยุดทันทีที่ไม่มีใครรอคำตอบแล้ว ช่วยประหยัดเวลา database และ memory",
      )},
      { p: L(
        "You can also add your own deadline. `context.WithTimeout(r.Context(), 500*time.Millisecond)` makes a child context that ends after 500 ms **or** when the parent ends, whichever comes first. Always `defer cancel()` to release its timer.",
        "เรายังเพิ่ม deadline เองได้ `context.WithTimeout(r.Context(), 500*time.Millisecond)` สร้าง context ลูกที่จบหลัง 500 ms **หรือ** เมื่อ context แม่จบ แล้วแต่อะไรมาก่อน ต้อง `defer cancel()` เสมอเพื่อคืน timer ของมัน",
      )},
      { code: `func slowReport(ctx context.Context) (string, error) {
    select {
    case <-time.After(2 * time.Second):      // pretend this is a heavy query
        return "report ready", nil
    case <-ctx.Done():
        return "", ctx.Err()
    }
}

func reportHandler(w http.ResponseWriter, r *http.Request) {
    ctx, cancel := context.WithTimeout(r.Context(), 500*time.Millisecond)
    defer cancel()

    out, err := slowReport(ctx)
    if errors.Is(err, context.DeadlineExceeded) {
        http.Error(w, "report took too long", http.StatusGatewayTimeout)
        return
    }
    if err != nil {          // context.Canceled: the client went away
        return
    }
    fmt.Fprintln(w, out)
}

// $ curl -i localhost:8081/report
// HTTP/1.1 504 Gateway Timeout
// report took too long`, lang: "go" },
      { p: L(
        "`ctx.Err()` tells you **why** the context ended: `context.DeadlineExceeded` (time ran out) or `context.Canceled` (someone called `cancel`, for example because the client disconnected).",
        "`ctx.Err()` บอกว่า context จบเพราะ **อะไร**: `context.DeadlineExceeded` (หมดเวลา) หรือ `context.Canceled` (มีคนเรียก `cancel` เช่นเพราะ client ตัดการเชื่อมต่อ)",
      )},
      { h: L("Context values", "ค่าใน context") },
      { p: L(
        "A context can also carry request-scoped values, such as a request ID or the logged-in user, from middleware down to handlers. Use an **unexported key type** so no other package can accidentally use the same key.",
        "context ยังพกค่าที่ผูกกับ request ได้ เช่น request ID หรือผู้ใช้ที่ login อยู่ ส่งจาก middleware ลงไปถึง handler ให้ใช้ **key type ที่ไม่ export** เพื่อไม่ให้ package อื่นใช้ key ซ้ำโดยบังเอิญ",
      )},
      { code: `type ctxKey int

const requestIDKey ctxKey = 0

func requestID(next http.Handler) http.Handler {
    return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
        id := newID()
        ctx := context.WithValue(r.Context(), requestIDKey, id)
        w.Header().Set("X-Request-ID", id)
        next.ServeHTTP(w, r.WithContext(ctx))   // pass the new context on
    })
}

// in a handler:
id, _ := r.Context().Value(requestIDKey).(string)`, lang: "go" },
      { warn: L(
        "Don't use context values to pass ordinary function arguments like a database handle or a user ID that a function needs. Those belong in parameters or struct fields, where the compiler can check them. Context values are for data that crosses API boundaries, such as trace IDs.",
        "อย่าใช้ค่าใน context ส่ง argument ธรรมดาอย่าง database handle หรือ user ID ที่ function ต้องใช้ สิ่งเหล่านั้นควรอยู่ใน parameter หรือ field ของ struct ที่ compiler ตรวจได้ ค่าใน context มีไว้สำหรับข้อมูลที่ข้ามขอบเขต API เช่น trace ID",
      )},
      { h: L("Graceful shutdown", "การปิด server อย่างนุ่มนวล") },
      { p: L(
        "When you deploy a new version, the old process gets a signal (`SIGTERM` from Docker or Kubernetes, `SIGINT` from Ctrl+C). If it exits immediately, requests in progress fail. **Graceful shutdown** means: stop accepting new connections, let current requests finish (up to a limit), then exit. `srv.Shutdown(ctx)` does exactly that.",
        "เมื่อ deploy เวอร์ชันใหม่ process เก่าจะได้รับ signal (`SIGTERM` จาก Docker หรือ Kubernetes, `SIGINT` จาก Ctrl+C) ถ้ามันจบทันที request ที่กำลังทำอยู่จะล้มเหลว **graceful shutdown** แปลว่า หยุดรับ connection ใหม่ ปล่อยให้ request ปัจจุบันทำจนเสร็จ (มีเวลาจำกัด) แล้วค่อยจบ `srv.Shutdown(ctx)` ทำแบบนั้นพอดี",
      )},
      { code: `func main() {
    srv := &http.Server{Addr: ":8081", Handler: requestID(mux), ReadHeaderTimeout: 5 * time.Second}

    // ctx is cancelled when we receive Ctrl+C or SIGTERM
    ctx, stop := signal.NotifyContext(context.Background(), os.Interrupt, syscall.SIGTERM)
    defer stop()

    go func() {                                   // serve in the background
        log.Println("listening on :8081")
        if err := srv.ListenAndServe(); err != nil && !errors.Is(err, http.ErrServerClosed) {
            log.Fatal(err)
        }
    }()

    <-ctx.Done()                                  // wait for the signal
    log.Println("shutting down")
    shutdownCtx, cancel := context.WithTimeout(context.Background(), 10*time.Second)
    defer cancel()
    if err := srv.Shutdown(shutdownCtx); err != nil {   // wait up to 10s
        log.Println("shutdown error:", err)
    }
    log.Println("bye")
}

// 2026/12/11 22:18:22 listening on :8081
// ^C
// 2026/12/11 22:18:24 shutting down
// 2026/12/11 22:18:24 bye`, lang: "go" },
      { p: L(
        "Step by step: `ListenAndServe` blocks, so it runs in its own goroutine. `main` waits on `<-ctx.Done()`. On Ctrl+C the context is cancelled, `main` wakes up and calls `Shutdown`. `ListenAndServe` then returns `http.ErrServerClosed`, which is expected and not a real error, so we ignore it.",
        "ทีละขั้น: `ListenAndServe` block จึงรันใน goroutine ของตัวเอง `main` รอที่ `<-ctx.Done()` เมื่อกด Ctrl+C context ถูกยกเลิก `main` ตื่นขึ้นและเรียก `Shutdown` จากนั้น `ListenAndServe` คืน `http.ErrServerClosed` ซึ่งเป็นสิ่งที่คาดไว้ ไม่ใช่ error จริง เราจึงเมินมัน",
      )},
      { summary: [
        L("Middleware is `func(http.Handler) http.Handler`; call `next.ServeHTTP` to continue or return early to stop.", "middleware คือ `func(http.Handler) http.Handler` เรียก `next.ServeHTTP` เพื่อไปต่อ หรือ return ก่อนเพื่อหยุด"),
        L("Add logging, panic recovery and auth once, around the router.", "ใส่ logging, การกู้คืน panic และการตรวจสิทธิ์ครั้งเดียวรอบ router"),
        L("Pass `r.Context()` to slow work; add limits with `context.WithTimeout` and always `defer cancel()`.", "ส่ง `r.Context()` ให้งานที่ช้า จำกัดเวลาด้วย `context.WithTimeout` และ `defer cancel()` เสมอ"),
        L("Use `signal.NotifyContext` + `srv.Shutdown` for graceful shutdown; `http.ErrServerClosed` is expected.", "ใช้ `signal.NotifyContext` + `srv.Shutdown` เพื่อปิดอย่างนุ่มนวล และ `http.ErrServerClosed` เป็นสิ่งที่คาดไว้"),
      ]},
    ],
  },
  {
    section: BACKEND,
    title: L("Databases with database/sql", "ฐานข้อมูลด้วย database/sql"),
    blocks: [
      { p: L(
        "The in-memory store loses everything when the server restarts. Real services keep data in a database. Go's standard `database/sql` package is a common interface for SQL databases, and a separate **driver** package talks to a specific database. It is the same design as JDBC in Java. This lesson replaces the map with SQL: opening a connection pool, running queries safely with placeholders, reading rows, mapping 'no rows' to 404, and transactions.",
        "store ที่เก็บใน memory จะหายหมดเมื่อ server restart service จริงเก็บข้อมูลใน database package มาตรฐาน `database/sql` ของ Go เป็น interface กลางสำหรับ database แบบ SQL และมี package **driver** แยกต่างหากที่คุยกับ database แต่ละตัว เป็นการออกแบบเดียวกับ JDBC ใน Java บทนี้เปลี่ยน map เป็น SQL: เปิด connection pool, รัน query อย่างปลอดภัยด้วย placeholder, อ่าน row, แปลง 'ไม่มี row' เป็น 404 และ transaction",
      )},
      { h: L("Opening the database", "การเปิด database") },
      { p: L(
        "You import the driver with a blank identifier `_`. That runs the driver's `init` function, which registers it with `database/sql` under a name. You then use only `database/sql` functions. Common drivers: `github.com/jackc/pgx/v5/stdlib` (PostgreSQL, name `\"pgx\"`), `github.com/go-sql-driver/mysql` (`\"mysql\"`) and `modernc.org/sqlite` (`\"sqlite\"`).",
        "เรา import driver ด้วยตัวระบุว่าง `_` ซึ่งจะรัน function `init` ของ driver เพื่อลงทะเบียนตัวเองกับ `database/sql` ภายใต้ชื่อหนึ่ง จากนั้นเราใช้แค่ function ของ `database/sql` driver ที่นิยม: `github.com/jackc/pgx/v5/stdlib` (PostgreSQL ชื่อ `\"pgx\"`), `github.com/go-sql-driver/mysql` (`\"mysql\"`) และ `modernc.org/sqlite` (`\"sqlite\"`)",
      )},
      { code: `import (
    "context"
    "database/sql"
    "log"
    "time"

    _ "github.com/jackc/pgx/v5/stdlib"   // registers the "pgx" driver
)

func main() {
    db, err := sql.Open("pgx", os.Getenv("DATABASE_URL"))
    if err != nil {
        log.Fatal(err)          // only fails on a bad driver name or DSN format
    }
    defer db.Close()

    db.SetMaxOpenConns(25)                    // pool size limits
    db.SetMaxIdleConns(25)
    db.SetConnMaxLifetime(30 * time.Minute)

    ctx, cancel := context.WithTimeout(context.Background(), 5*time.Second)
    defer cancel()
    if err := db.PingContext(ctx); err != nil {   // now we really connect
        log.Fatal("cannot reach database: ", err)
    }
}`, lang: "go" },
      { p: L(
        "Two facts surprise beginners. First, `sql.Open` does **not** connect; it only prepares. `PingContext` is what checks the database is reachable. Second, `*sql.DB` is not one connection but a **pool** of connections that is safe to use from many goroutines. Create it once at startup and share it; never open one per request.",
        "มีสองเรื่องที่มือใหม่แปลกใจ หนึ่ง `sql.Open` **ไม่ได้** เชื่อมต่อ มันแค่เตรียมไว้ `PingContext` ต่างหากที่ตรวจว่าเข้าถึง database ได้ สอง `*sql.DB` ไม่ใช่ connection เดียว แต่เป็น **pool** ของ connection ที่ใช้จากหลาย goroutine ได้อย่างปลอดภัย สร้างครั้งเดียวตอนเริ่มโปรแกรมแล้วใช้ร่วมกัน อย่าเปิดใหม่ทุก request",
      )},
      { h: L("Placeholders, not string building", "ใช้ placeholder ไม่ใช่การต่อ string") },
      { p: L(
        "Never put user input into SQL with `fmt.Sprintf` or `+`. That allows **SQL injection**: input like `x'); DROP TABLE tasks; --` becomes part of your SQL. Instead write a **placeholder** and pass the value separately. The driver sends the value apart from the SQL text, so it can never be run as code. PostgreSQL uses `$1, $2, ...`; MySQL and SQLite use `?`.",
        "อย่าใส่ข้อมูลจากผู้ใช้ลงใน SQL ด้วย `fmt.Sprintf` หรือ `+` เด็ดขาด เพราะจะเกิด **SQL injection**: input อย่าง `x'); DROP TABLE tasks; --` จะกลายเป็นส่วนหนึ่งของ SQL ให้เขียน **placeholder** แล้วส่งค่าแยกไป driver ส่งค่าแยกจากข้อความ SQL ค่านั้นจึงไม่มีทางถูกรันเป็นโค้ด PostgreSQL ใช้ `$1, $2, ...` ส่วน MySQL และ SQLite ใช้ `?`",
      )},
      { code: `// WRONG: injection
q := fmt.Sprintf("SELECT id FROM users WHERE email = '%s'", email)

// RIGHT: placeholder (PostgreSQL)
row := db.QueryRowContext(ctx, "SELECT id FROM users WHERE email = $1", email)

// RIGHT: placeholder (MySQL / SQLite)
row = db.QueryRowContext(ctx, "SELECT id FROM users WHERE email = ?", email)`, lang: "go" },
      { h: L("A repository for tasks", "repository สำหรับ task") },
      { p: L(
        "We put all SQL for tasks in one type, often called a **repository**. The examples below use SQLite with `?` placeholders, because we ran them for real; for PostgreSQL, change `?` to `$1`. Every method takes `ctx` first and uses the `...Context` variants, so a cancelled request also cancels its query.",
        "เรารวม SQL ทั้งหมดของ task ไว้ใน type เดียว มักเรียกว่า **repository** ตัวอย่างด้านล่างใช้ SQLite กับ placeholder `?` เพราะเรารันมันจริง ถ้าใช้ PostgreSQL ให้เปลี่ยน `?` เป็น `$1` ทุก method รับ `ctx` เป็นตัวแรกและใช้แบบ `...Context` request ที่ถูกยกเลิกจึงยกเลิก query ของมันด้วย",
      )},
      { h: L("One row: QueryRowContext", "row เดียว: QueryRowContext") },
      { code: `type TaskRepo struct{ db *sql.DB }

func (r *TaskRepo) Get(ctx context.Context, id int64) (Task, error) {
    var t Task
    err := r.db.QueryRowContext(ctx,
        "SELECT id, title, done FROM tasks WHERE id = ?", id,
    ).Scan(&t.ID, &t.Title, &t.Done)        // copy columns into fields, in order
    if errors.Is(err, sql.ErrNoRows) {
        return Task{}, ErrNotFound           // translate to OUR error
    }
    if err != nil {
        return Task{}, fmt.Errorf("get task %d: %w", id, err)
    }
    return t, nil
}

t, err := repo.Get(ctx, 2)
fmt.Printf("%+v %v\\n", t, err)    // {ID:2 Title:write tests Done:false} <nil>
_, err = repo.Get(ctx, 42)
fmt.Println(err)                   // task not found`, lang: "go" },
      { p: L(
        "`Scan` takes **pointers** to your variables, one per selected column, in the same order. When no row matches, `Scan` returns `sql.ErrNoRows`. The repository turns that into `ErrNotFound`, so the HTTP handler can answer 404 with `errors.Is(err, ErrNotFound)` and never needs to know about SQL.",
        "`Scan` รับ **pointer** ไปยังตัวแปรของเรา หนึ่งตัวต่อหนึ่ง column ที่ select ตามลำดับเดียวกัน ถ้าไม่มี row ที่ตรง `Scan` จะคืน `sql.ErrNoRows` repository แปลงเป็น `ErrNotFound` handler ของ HTTP จึงตอบ 404 ได้ด้วย `errors.Is(err, ErrNotFound)` โดยไม่ต้องรู้เรื่อง SQL เลย",
      )},
      { h: L("Many rows: QueryContext and rows.Close", "หลาย row: QueryContext และ rows.Close") },
      { code: `func (r *TaskRepo) List(ctx context.Context) ([]Task, error) {
    rows, err := r.db.QueryContext(ctx, "SELECT id, title, done FROM tasks ORDER BY id")
    if err != nil {
        return nil, fmt.Errorf("list tasks: %w", err)
    }
    defer rows.Close()                 // 1. ALWAYS close: returns the connection to the pool

    var tasks []Task
    for rows.Next() {                  // 2. move to the next row; false at the end
        var t Task
        if err := rows.Scan(&t.ID, &t.Title, &t.Done); err != nil {
            return nil, err
        }
        tasks = append(tasks, t)
    }
    if err := rows.Err(); err != nil { // 3. did the loop stop because of an error?
        return nil, err
    }
    return tasks, nil
}

// [{ID:1 Title:learn Go Done:true} {ID:2 Title:write tests Done:false}]`, lang: "go" },
      { warn: L(
        "Forgetting `defer rows.Close()` leaks a connection every time the function returns early. After enough requests the pool is empty and every query hangs. Also check `rows.Err()` after the loop: `rows.Next()` returns false both at the end **and** when a network error happens.",
        "ลืม `defer rows.Close()` ทำให้ connection รั่วทุกครั้งที่ function return ก่อน หลังจาก request มากพอ pool จะหมดและทุก query จะค้าง และต้องเช็ก `rows.Err()` หลัง loop ด้วย เพราะ `rows.Next()` คืน false ทั้งตอนหมดข้อมูล **และ** ตอนเกิด error ทางเครือข่าย",
      )},
      { h: L("Writes: ExecContext", "การเขียน: ExecContext") },
      { p: L(
        "For `INSERT`, `UPDATE` and `DELETE` with no rows to read, use `ExecContext`. It returns a `sql.Result`. `RowsAffected()` tells you how many rows changed, which is how you detect 'update of a missing id' and answer 404.",
        "สำหรับ `INSERT`, `UPDATE` และ `DELETE` ที่ไม่มี row ให้อ่าน ใช้ `ExecContext` มันคืน `sql.Result` และ `RowsAffected()` บอกว่ามีกี่ row ที่เปลี่ยน ใช้ตรวจ 'อัปเดต id ที่ไม่มีอยู่' แล้วตอบ 404",
      )},
      { code: `func (r *TaskRepo) MarkDone(ctx context.Context, id int64) error {
    res, err := r.db.ExecContext(ctx, "UPDATE tasks SET done = 1 WHERE id = ?", id)
    if err != nil {
        return err
    }
    n, err := res.RowsAffected()
    if err != nil {
        return err
    }
    if n == 0 {
        return ErrNotFound
    }
    return nil
}

fmt.Println(repo.MarkDone(ctx, 1))    // <nil>
fmt.Println(repo.MarkDone(ctx, 99))   // task not found`, lang: "go" },
      { tip: L(
        "To get the new id after an insert: MySQL and SQLite support `res.LastInsertId()`. PostgreSQL does not; use `INSERT ... RETURNING id` with `QueryRowContext(...).Scan(&id)` instead.",
        "ถ้าต้องการ id ใหม่หลัง insert: MySQL และ SQLite ใช้ `res.LastInsertId()` ได้ แต่ PostgreSQL ไม่รองรับ ให้ใช้ `INSERT ... RETURNING id` กับ `QueryRowContext(...).Scan(&id)` แทน",
      )},
      { h: L("Transactions", "Transaction") },
      { p: L(
        "A **transaction** groups several statements so they all succeed or all fail together. The safe pattern is: begin, `defer tx.Rollback()`, run statements on `tx` (not `db`), then `tx.Commit()`. If anything returns early, the deferred rollback undoes the work. After a successful commit, `Rollback` does nothing.",
        "**transaction** รวมหลายคำสั่งให้สำเร็จทั้งหมดหรือล้มเหลวทั้งหมดพร้อมกัน รูปแบบที่ปลอดภัยคือ: begin, `defer tx.Rollback()` รันคำสั่งบน `tx` (ไม่ใช่ `db`) แล้ว `tx.Commit()` ถ้ามีอะไร return ก่อน rollback ที่ defer ไว้จะยกเลิกงานทั้งหมด และหลัง commit สำเร็จแล้ว `Rollback` จะไม่ทำอะไร",
      )},
      { code: `func (r *TaskRepo) CreateTwo(ctx context.Context) error {
    tx, err := r.db.BeginTx(ctx, nil)
    if err != nil {
        return err
    }
    defer tx.Rollback()                       // safety net

    if _, err := tx.ExecContext(ctx, "INSERT INTO tasks (title) VALUES (?)", "a"); err != nil {
        return err
    }
    if _, err := tx.ExecContext(ctx, "INSERT INTO nope (x) VALUES (1)"); err != nil {
        return err                            // fails -> deferred Rollback undoes "a"
    }
    return tx.Commit()
}

fmt.Println(repo.CreateTwo(ctx))   // SQL logic error: no such table: nope (1)
// the task count is unchanged: "a" was rolled back`, lang: "go" },
      { h: L("NULL values", "ค่า NULL") },
      { p: L(
        "Scanning SQL `NULL` into a plain `string` is an error, because a Go string can't be 'nothing'. For nullable columns, scan into `sql.NullString` (it has `.Valid` and `.String`) or into a pointer `*string`, which becomes nil.",
        "การ scan ค่า `NULL` ของ SQL ลง `string` ธรรมดาจะ error เพราะ string ของ Go เป็น 'ไม่มีอะไร' ไม่ได้ สำหรับ column ที่เป็น NULL ได้ ให้ scan ลง `sql.NullString` (มี `.Valid` และ `.String`) หรือลง pointer `*string` ซึ่งจะเป็น nil",
      )},
      { h: L("Plugging it into the handler", "ต่อเข้ากับ handler") },
      { code: `type Server struct{ repo *TaskRepo }

func (s *Server) getTask(w http.ResponseWriter, r *http.Request) {
    id, err := strconv.ParseInt(r.PathValue("id"), 10, 64)
    if err != nil {
        writeError(w, http.StatusBadRequest, "id must be a number")
        return
    }
    t, err := s.repo.Get(r.Context(), id)      // request context -> query
    switch {
    case errors.Is(err, ErrNotFound):
        writeError(w, http.StatusNotFound, "task not found")
    case err != nil:
        log.Printf("get task: %v", err)        // log the details once
        writeError(w, http.StatusInternalServerError, "internal error")
    default:
        writeJSON(w, http.StatusOK, t)
    }
}`, lang: "go" },
      { summary: [
        L("Import a driver with `_`; `sql.Open` doesn't connect, `PingContext` does. `*sql.DB` is a shared pool.", "import driver ด้วย `_` `sql.Open` ไม่ได้เชื่อมต่อ `PingContext` ต่างหากที่เชื่อม และ `*sql.DB` คือ pool ที่ใช้ร่วมกัน"),
        L("Always use placeholders (`$1` Postgres, `?` MySQL/SQLite); never `Sprintf` user input into SQL.", "ใช้ placeholder เสมอ (`$1` Postgres, `?` MySQL/SQLite) อย่า `Sprintf` ข้อมูลผู้ใช้ลงใน SQL"),
        L("`QueryRowContext` + `Scan`; map `sql.ErrNoRows` to your own not-found error.", "`QueryRowContext` + `Scan` และแปลง `sql.ErrNoRows` เป็น error not-found ของเราเอง"),
        L("`QueryContext`: `defer rows.Close()`, loop `rows.Next()`, then check `rows.Err()`.", "`QueryContext`: `defer rows.Close()` วน `rows.Next()` แล้วเช็ก `rows.Err()`"),
        L("Transactions: `BeginTx`, `defer tx.Rollback()`, `Commit`.", "transaction: `BeginTx`, `defer tx.Rollback()`, `Commit`"),
      ]},
    ],
  },
  {
    section: BACKEND,
    title: L("Testing with testing & httptest", "การทดสอบด้วย testing และ httptest"),
    blocks: [
      { p: L(
        "Go has testing built in: no JUnit, Jest or pytest to install. A test is a normal Go function in a file ending with `_test.go`, and `go test` finds and runs it. The `net/http/httptest` package lets you test HTTP handlers without opening a real port. This lesson covers plain tests, table-driven tests, handler tests and useful flags.",
        "Go มีระบบ test ในตัว ไม่ต้องติดตั้ง JUnit, Jest หรือ pytest test คือ function Go ธรรมดาในไฟล์ที่ลงท้ายด้วย `_test.go` และ `go test` จะหาและรันให้ ส่วน package `net/http/httptest` ให้เรา test HTTP handler ได้โดยไม่ต้องเปิด port จริง บทนี้สอน test ธรรมดา, test แบบตาราง, test handler และ flag ที่มีประโยชน์",
      )},
      { h: L("Your first test", "test แรก") },
      { p: L(
        "The rules: the file name ends in `_test.go`, the function name starts with `Test`, and it takes `t *testing.T`. There are no `assert` functions in the standard library. You compare with `if` and report with `t.Errorf` (mark as failed, keep going) or `t.Fatalf` (mark as failed, stop this test now).",
        "กฎคือ: ชื่อไฟล์ลงท้ายด้วย `_test.go` ชื่อ function ขึ้นต้นด้วย `Test` และรับ `t *testing.T` standard library ไม่มี function `assert` เราเปรียบเทียบด้วย `if` และรายงานด้วย `t.Errorf` (ทำเครื่องหมายว่าล้มเหลวแล้วทำต่อ) หรือ `t.Fatalf` (ทำเครื่องหมายว่าล้มเหลวแล้วหยุด test นี้ทันที)",
      )},
      { code: `// internal/calc/calc_test.go
package calc

import "testing"

func TestAdd(t *testing.T) {
    got := Add(2, 3)
    if got != 5 {
        t.Errorf("Add(2, 3) = %d, want %d", got, 5)
    }
}`, lang: "go" },
      { p: L(
        "The message format `got X, want Y` is a Go convention, so a failure explains itself. Here is what a failure looks like (we changed `want` to 6 on purpose):",
        "รูปแบบข้อความ `got X, want Y` เป็นธรรมเนียมของ Go เมื่อ test ล้มเหลวจะอธิบายตัวเองได้ นี่คือหน้าตาเมื่อล้มเหลว (เราตั้งใจเปลี่ยน `want` เป็น 6):",
      )},
      { code: `$ go test ./...
--- FAIL: TestAdd (0.00s)
    calc_test.go:11: Add(2, 3) = 5, want 6
FAIL
FAIL	github.com/mook/tasks/internal/calc	0.236s`, lang: "bash" },
      { h: L("Table-driven tests", "test แบบตาราง") },
      { p: L(
        "Instead of copying a test for every input, Go developers list the cases in a slice of structs and loop over them. `t.Run` gives each case its own name, so you see exactly which one failed and can run just that one.",
        "แทนที่จะ copy test ทุกครั้งที่มี input ใหม่ นักพัฒนา Go เขียนกรณีทดสอบเป็น slice ของ struct แล้ววนลูป `t.Run` ตั้งชื่อให้แต่ละกรณี จึงเห็นชัดว่ากรณีไหนล้มเหลวและรันเฉพาะกรณีนั้นได้",
      )},
      { code: `func TestDiv(t *testing.T) {
    tests := []struct {
        name    string
        a, b    int
        want    int
        wantErr error
    }{
        {"simple", 10, 2, 5, nil},
        {"truncates", 7, 2, 3, nil},
        {"by zero", 1, 0, 0, ErrDivZero},
    }
    for _, tc := range tests {
        t.Run(tc.name, func(t *testing.T) {
            got, err := Div(tc.a, tc.b)
            if !errors.Is(err, tc.wantErr) {
                t.Fatalf("err = %v, want %v", err, tc.wantErr)
            }
            if got != tc.want {
                t.Errorf("Div(%d, %d) = %d, want %d", tc.a, tc.b, got, tc.want)
            }
        })
    }
}`, lang: "go" },
      { code: `$ go test -v -run TestDiv ./internal/calc
=== RUN   TestDiv
=== RUN   TestDiv/simple
=== RUN   TestDiv/truncates
=== RUN   TestDiv/by_zero
--- PASS: TestDiv (0.00s)
    --- PASS: TestDiv/simple (0.00s)
    --- PASS: TestDiv/truncates (0.00s)
    --- PASS: TestDiv/by_zero (0.00s)
PASS
ok  	github.com/mook/tasks/internal/calc	0.192s`, lang: "bash" },
      { p: L(
        "`errors.Is(nil, nil)` is true, so the same check works for the success cases (`wantErr: nil`) and the error case. Adding a new case is one line.",
        "`errors.Is(nil, nil)` เป็นจริง การเช็กแบบเดียวกันจึงใช้ได้ทั้งกรณีสำเร็จ (`wantErr: nil`) และกรณี error การเพิ่มกรณีใหม่ใช้แค่บรรทัดเดียว",
      )},
      { h: L("Testing handlers with httptest", "test handler ด้วย httptest") },
      { p: L(
        "`httptest.NewRequest` builds a fake `*http.Request`, and `httptest.NewRecorder` is a fake `ResponseWriter` that records the status, headers and body. You call the handler directly, then inspect the recorder. No network, no port, and it runs in microseconds. This tests the whole router, including path patterns and middleware.",
        "`httptest.NewRequest` สร้าง `*http.Request` ปลอม และ `httptest.NewRecorder` คือ `ResponseWriter` ปลอมที่บันทึก status, header และ body เราเรียก handler ตรงๆ แล้วตรวจ recorder ไม่ใช้เครือข่าย ไม่ใช้ port และรันในระดับไมโครวินาที วิธีนี้ test ทั้ง router รวมถึง path pattern และ middleware",
      )},
      { code: `func TestCreateTask(t *testing.T) {
    srv := &Server{store: NewStore()}          // fresh, isolated state
    h := srv.routes()

    req := httptest.NewRequest("POST", "/tasks", strings.NewReader(\`{"title":"write tests"}\`))
    rec := httptest.NewRecorder()
    h.ServeHTTP(rec, req)

    if rec.Code != http.StatusCreated {
        t.Fatalf("status = %d, want 201", rec.Code)
    }
    want := \`{"id":1,"title":"write tests","done":false}\` + "\\n"   // Encode adds \\n
    if got := rec.Body.String(); got != want {
        t.Errorf("body = %q, want %q", got, want)
    }
}

func TestGetTask(t *testing.T) {
    srv := &Server{store: NewStore()}
    srv.store.Create("first")
    h := srv.routes()

    tests := []struct {
        name string
        path string
        want int
    }{
        {"found", "/tasks/1", http.StatusOK},
        {"missing", "/tasks/99", http.StatusNotFound},
        {"not a number", "/tasks/abc", http.StatusBadRequest},
    }
    for _, tc := range tests {
        t.Run(tc.name, func(t *testing.T) {
            rec := httptest.NewRecorder()
            h.ServeHTTP(rec, httptest.NewRequest("GET", tc.path, nil))
            if rec.Code != tc.want {
                t.Errorf("GET %s = %d, want %d", tc.path, rec.Code, tc.want)
            }
        })
    }
}`, lang: "go" },
      { p: L(
        "When you need a real HTTP round trip, for example to test a client that calls another service, `httptest.NewServer` starts a server on a random local port and gives you its URL. Remember to `Close` it.",
        "เมื่อต้องการให้ HTTP ไปกลับจริงๆ เช่น test client ที่เรียก service อื่น `httptest.NewServer` เริ่ม server บน port ในเครื่องแบบสุ่มแล้วให้ URL มา อย่าลืม `Close` มัน",
      )},
      { code: `func TestWithRealServer(t *testing.T) {
    ts := httptest.NewServer((&Server{store: NewStore()}).routes())
    defer ts.Close()

    res, err := http.Get(ts.URL + "/tasks")
    if err != nil {
        t.Fatal(err)
    }
    defer res.Body.Close()
    if res.StatusCode != 200 {
        t.Fatalf("got %d", res.StatusCode)
    }
}`, lang: "go" },
      { tip: L(
        "Interfaces make testing easy. If your handlers depend on a small `TaskStore` interface instead of `*TaskRepo`, tests can pass an in-memory fake and run without a database. Keep a few separate tests that hit a real database to check your SQL.",
        "interface ทำให้ test ง่าย ถ้า handler พึ่ง interface เล็กๆ อย่าง `TaskStore` แทน `*TaskRepo` test จะส่งของปลอมที่เก็บใน memory เข้าไปและรันได้โดยไม่ต้องมี database แล้วเก็บ test แยกอีกไม่กี่ตัวที่ใช้ database จริงเพื่อตรวจ SQL",
      )},
      { warn: L(
        "Don't share one store or server between tests. Tests in the same package may run in any order, and leftover data from one test makes another fail randomly. Build fresh state inside each test, as above.",
        "อย่าใช้ store หรือ server ตัวเดียวร่วมกันระหว่าง test test ใน package เดียวกันอาจรันลำดับไหนก็ได้ และข้อมูลที่ค้างจาก test หนึ่งจะทำให้อีก test ล้มเหลวแบบสุ่ม ให้สร้าง state ใหม่ในแต่ละ test แบบด้านบน",
      )},
      { h: L("Useful flags and helpers", "flag และ helper ที่มีประโยชน์") },
      { code: `go test ./...                 # all packages
go test -v ./...              # verbose: show every test name
go test -run TestGetTask ./...   # only tests whose name matches
go test -race ./...           # detect data races (use it in CI)
go test -cover ./...          # coverage: 75.0% of statements
go test -bench . ./...        # run benchmarks`, lang: "bash" },
      { list: [
        L("`t.Helper()` at the start of a helper function makes failures point at the caller's line, not the helper's.", "`t.Helper()` ที่ต้น helper function ทำให้ข้อความล้มเหลวชี้ไปที่บรรทัดของผู้เรียก ไม่ใช่บรรทัดใน helper"),
        L("`t.Cleanup(func() { ... })` registers cleanup that runs when the test ends, like closing a test database.", "`t.Cleanup(func() { ... })` ลงทะเบียนงานเก็บกวาดที่จะรันเมื่อ test จบ เช่นปิด database สำหรับ test"),
        L("A benchmark is `func BenchmarkX(b *testing.B)` with a `for b.Loop() { ... }` body (Go 1.24+; older code uses `for i := 0; i < b.N; i++`).", "benchmark คือ `func BenchmarkX(b *testing.B)` ที่ข้างในเป็น `for b.Loop() { ... }` (Go 1.24+ โค้ดเก่าใช้ `for i := 0; i < b.N; i++`)"),
      ]},
      { summary: [
        L("Tests live in `_test.go` files as `func TestX(t *testing.T)`; report with `t.Errorf` / `t.Fatalf` and `got, want` messages.", "test อยู่ในไฟล์ `_test.go` เป็น `func TestX(t *testing.T)` รายงานด้วย `t.Errorf` / `t.Fatalf` และข้อความแบบ `got, want`"),
        L("Table-driven tests + `t.Run` give each case a name.", "test แบบตาราง + `t.Run` ตั้งชื่อให้แต่ละกรณี"),
        L("`httptest.NewRecorder` + `NewRequest` test handlers without a network; `NewServer` gives a real URL.", "`httptest.NewRecorder` + `NewRequest` test handler โดยไม่ใช้เครือข่าย และ `NewServer` ให้ URL จริง"),
        L("Build fresh state per test; run `go test -race -cover ./...`.", "สร้าง state ใหม่ทุก test และรัน `go test -race -cover ./...`"),
      ]},
    ],
  },
];
