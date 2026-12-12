import { L, type Lesson } from "../types";

const BASICS = L("Foundations", "พื้นฐาน");
const TYPES = L("Data types in depth", "ชนิดข้อมูลแบบละเอียด");
const PATTERNS = L("Patterns for real apps", "รูปแบบสำหรับแอปจริง");
const PROD = L("Production and code", "ใช้งานจริงและเขียนโค้ด");

export const lessons: Lesson[] = [
  {
    section: BASICS,
    title: L("What Redis is and why it is fast", "Redis คืออะไร และทำไมถึงเร็ว"),
    blocks: [
      { p: L(
        "Redis is a database that keeps everything **in memory** (RAM), so reads and writes take well under a millisecond. Teams use it as a cache in front of a slower database, a session store, a rate limiter, a leaderboard and a lightweight message queue. Before we type any command, this lesson explains *why* keeping data in RAM matters, how Redis organises data, and the one design choice that explains most of its behaviour: it runs commands on a **single thread**.",
        "Redis คือ database ที่เก็บทุกอย่าง **ใน memory** (RAM) การอ่านและเขียนจึงใช้เวลาน้อยกว่าหนึ่งมิลลิวินาทีมาก ทีมต่างๆ ใช้มันเป็น cache หน้า database ที่ช้ากว่า ที่เก็บ session, ตัวจำกัด rate, leaderboard และคิวข้อความแบบเบาๆ ก่อนจะพิมพ์คำสั่งใดๆ บทนี้อธิบายก่อนว่า *ทำไม* การเก็บข้อมูลใน RAM ถึงสำคัญ Redis จัดข้อมูลอย่างไร และการออกแบบข้อหนึ่งที่อธิบายพฤติกรรมของมันได้เกือบทั้งหมด คือมันรันคำสั่งบน **thread เดียว**",
      )},
      { h: L("Why keep data in memory?", "ทำไมต้องเก็บข้อมูลใน memory?") },
      { p: L(
        "A normal database such as PostgreSQL stores data on disk. Disk is cheap and survives a power cut, but it is slow compared with RAM. A query also has to be parsed, planned and run through indexes. Redis skips almost all of that: the data is already in RAM, in a structure ready to answer the question. The rough numbers below show the difference.",
        "database ทั่วไปอย่าง PostgreSQL เก็บข้อมูลบนดิสก์ ดิสก์ราคาถูกและข้อมูลไม่หายเมื่อไฟดับ แต่ช้ากว่า RAM มาก query ยังต้องถูก parse, วางแผน และวิ่งผ่าน index อีก Redis ข้ามขั้นตอนเกือบทั้งหมดนั้นไป เพราะข้อมูลอยู่ใน RAM อยู่แล้ว ในรูปแบบที่พร้อมตอบคำถาม ตัวเลขคร่าวๆ ด้านล่างแสดงความต่าง",
      )},
      { code: `Reading one small value (rough numbers, including the network hop)

  app ──► Redis       (data in RAM)       about 0.1 – 1 ms
  app ──► PostgreSQL  (indexed query)     about 1 – 10 ms
  app ──► PostgreSQL  (heavy join/report) 100 ms or more

One web page may need 20 lookups:
  20 × 0.5 ms  =  10 ms   from Redis
  20 × 20 ms   = 400 ms   from a slow query`, lang: "text" },
      { p: L(
        "The price is that RAM is expensive and limited, and it is lost when the process stops unless Redis saves a copy to disk (we cover persistence later). So Redis is usually *not* your only database. It sits next to one and holds data that must be fast, or data that is fine to rebuild.",
        "ราคาที่ต้องจ่ายคือ RAM แพงและมีจำกัด และข้อมูลจะหายเมื่อ process หยุด ยกเว้นว่า Redis จะบันทึกสำเนาลงดิสก์ (เราจะเรียนเรื่อง persistence ทีหลัง) ดังนั้นปกติ Redis *ไม่ใช่* database ตัวเดียวของระบบ มันอยู่ข้างๆ database หลัก และเก็บข้อมูลที่ต้องเร็ว หรือข้อมูลที่สร้างใหม่ได้ถ้าหาย",
      )},
      { h: L("The data model: keys and typed values", "รูปแบบข้อมูล: key และค่าที่มีชนิด") },
      { p: L(
        "Redis is a **key-value store**. A **key** is a name (a string), and each key holds one **value**. Unlike a simple key-value store, the value has a **type**: a string, a hash, a list, a set, a sorted set, a stream and a few more. Each type has its own commands. There are no tables, no columns and no SQL. You decide the key name and the type for each piece of data.",
        "Redis เป็น **key-value store** **key** คือชื่อ (เป็น string) และแต่ละ key เก็บ **value** ได้หนึ่งค่า ต่างจาก key-value store ธรรมดาตรงที่ value มี **ชนิด (type)** ได้แก่ string, hash, list, set, sorted set, stream และอีกไม่กี่ชนิด แต่ละชนิดมีคำสั่งของตัวเอง ไม่มีตาราง ไม่มีคอลัมน์ และไม่มี SQL เราเป็นคนเลือกชื่อ key และชนิดให้ข้อมูลแต่ละชิ้นเอง",
      )},
      { code: `key                  type         value
───────────────────  ───────────  ──────────────────────────────
user:42:name         string       "Ada"
page:views           string       "1052"          (a number stored as text)
user:42              hash         { name: "Ada", plan: "pro" }
jobs                 list         [ "email:18", "email:17" ]
post:9:likes         set          { "7", "42" }
leaderboard          sorted set   { ada: 1600, bob: 1250 }`, lang: "text" },
      { h: L("The single-threaded model", "การทำงานแบบ single thread") },
      { p: L(
        "A **thread** is one line of work inside a program. Redis executes all commands on **one main thread**, one command at a time. Many clients can be connected, but their commands wait in line and run one after another. Newer versions use extra threads for network reading and writing, but the commands themselves still run one by one.",
        "**thread** คือสายงานหนึ่งสายภายในโปรแกรม Redis รันทุกคำสั่งบน **thread หลักตัวเดียว** ทีละคำสั่ง client หลายตัวเชื่อมต่อพร้อมกันได้ แต่คำสั่งของทุกตัวจะต่อคิวแล้วรันทีละคำสั่ง เวอร์ชันใหม่ๆ ใช้ thread เพิ่มสำหรับอ่านและเขียนข้อมูลทาง network แต่ตัวคำสั่งเองยังรันทีละคำสั่งเหมือนเดิม",
      )},
      { code: `client A ── INCR views ──┐
client B ── GET user ───┼──►  [ queue ]  ──►  one thread runs:
client C ── INCR views ─┘                      1. INCR views   (A)
                                               2. GET user     (B)
                                               3. INCR views   (C)`, lang: "text" },
      { p: L(
        "This has two big consequences. First, every single command is **atomic**: no other command can run in the middle of it, so you never need locks inside Redis. Second, **one slow command blocks everybody**. If one client runs a command that walks over ten million keys, every other client waits until it finishes. Remember both points; they come back in almost every lesson.",
        "ผลที่ตามมามีสองข้อใหญ่ ข้อแรก ทุกคำสั่งเป็น **atomic** คือไม่มีคำสั่งอื่นแทรกกลางคำสั่งได้ จึงไม่ต้องใช้ lock ภายใน Redis เลย ข้อสอง **คำสั่งช้าตัวเดียวทำให้ทุกคนรอ** ถ้า client หนึ่งรันคำสั่งที่ไล่ดู key สิบล้านตัว client อื่นทั้งหมดต้องรอจนกว่าจะเสร็จ จำสองข้อนี้ไว้ เพราะจะกลับมาเกือบทุกบท",
      )},
      { tip: L(
        "Why is one thread fast and not slow? Because each command is tiny (usually microseconds), and with one thread there is no time lost on locking or switching between threads. The CPU is rarely the limit; the network and memory usually are.",
        "ทำไม thread เดียวถึงเร็วแทนที่จะช้า? เพราะแต่ละคำสั่งเล็กมาก (ปกติใช้เวลาระดับไมโครวินาที) และเมื่อมี thread เดียวก็ไม่เสียเวลากับการ lock หรือสลับ thread ไปมา CPU แทบไม่เคยเป็นคอขวด ส่วนใหญ่คอขวดคือ network และ memory",
      )},
      { h: L("Trying it yourself", "ลองใช้เอง") },
      { p: L(
        "The easiest way to get a server is Docker. `redis-cli` is the command-line client that ships with Redis. You type a command, and it prints the server's reply.",
        "วิธีที่ง่ายที่สุดในการได้ server มาใช้คือ Docker ส่วน `redis-cli` คือโปรแกรม client แบบ command line ที่มากับ Redis พิมพ์คำสั่งเข้าไป แล้วมันจะพิมพ์คำตอบของ server ออกมา",
      )},
      { code: `# start a server, reachable only from this machine
docker run -d --name redis -p 127.0.0.1:6379:6379 redis:8

# open the command-line client inside the container
docker exec -it redis redis-cli`, lang: "bash" },
      { code: `127.0.0.1:6379> PING
PONG
127.0.0.1:6379> PING hello
"hello"`, lang: "text" },
      { p: L(
        "`PING` is the 'are you alive?' command; the server answers `PONG`. In the rest of this track, the prompt is shortened to `redis>`. The line after each command is the exact reply Redis prints, so you can compare it with your own screen.",
        "`PING` คือคำสั่ง 'ยังอยู่ไหม?' server ตอบกลับว่า `PONG` ในบทต่อๆ ไป เราจะย่อ prompt เหลือ `redis>` บรรทัดถัดจากแต่ละคำสั่งคือคำตอบที่ Redis พิมพ์ออกมาจริงๆ จึงเทียบกับหน้าจอของตัวเองได้",
      )},
      { h: L("How to read replies", "วิธีอ่านคำตอบ") },
      { list: [
        L("`OK`: a simple success, for example after `SET`.", "`OK`: สำเร็จแบบธรรมดา เช่นหลัง `SET`"),
        L("`\"Ada\"`: a string value. Numbers stored as strings also appear in quotes, like `\"1250\"`.", "`\"Ada\"`: ค่าแบบ string ตัวเลขที่เก็บเป็น string ก็แสดงในเครื่องหมายคำพูด เช่น `\"1250\"`"),
        L("`(integer) 3`: a whole number, such as a counter or 'how many were changed'.", "`(integer) 3`: จำนวนเต็ม เช่นค่าตัวนับ หรือ 'เปลี่ยนไปกี่ตัว'"),
        L("`(nil)`: 'nothing here', for example reading a key that does not exist.", "`(nil)`: 'ไม่มีอะไร' เช่นอ่าน key ที่ไม่มีอยู่"),
        L("`1) ... 2) ...`: a list (array) of replies.", "`1) ... 2) ...`: รายการ (array) ของคำตอบ"),
        L("`(error) ...`: the command failed; the text tells you why.", "`(error) ...`: คำสั่งล้มเหลว ข้อความบอกเหตุผล"),
      ]},
      { warn: L(
        "Command names are case-insensitive (`set` and `SET` are the same), but **key names are case-sensitive**: `User:1` and `user:1` are two different keys.",
        "ชื่อคำสั่งไม่สนตัวพิมพ์เล็กใหญ่ (`set` กับ `SET` เหมือนกัน) แต่ **ชื่อ key สนตัวพิมพ์เล็กใหญ่** `User:1` กับ `user:1` เป็นคนละ key กัน",
      )},
      { summary: [
        L("Redis keeps data in RAM, so it answers in well under a millisecond, but RAM is limited.", "Redis เก็บข้อมูลใน RAM จึงตอบได้เร็วกว่าหนึ่งมิลลิวินาทีมาก แต่ RAM มีจำกัด"),
        L("It is a key-value store where each value has a type with its own commands.", "เป็น key-value store ที่ value แต่ละตัวมีชนิด และแต่ละชนิดมีคำสั่งของตัวเอง"),
        L("One thread runs commands one at a time: every command is atomic, and a slow command blocks everyone.", "thread เดียวรันคำสั่งทีละตัว: ทุกคำสั่งเป็น atomic และคำสั่งช้าตัวเดียวทำให้ทุกคนรอ"),
        L("Replies: `OK`, quoted strings, `(integer)`, `(nil)`, arrays and `(error)`.", "รูปแบบคำตอบ: `OK`, string ในเครื่องหมายคำพูด, `(integer)`, `(nil)`, array และ `(error)`"),
      ]},
    ],
  },
  {
    section: BASICS,
    title: L("Keys, strings & counters", "Key, string และตัวนับ"),
    blocks: [
      { p: L(
        "The **string** is the simplest Redis type and the one you will use most. Despite the name, a Redis string is any sequence of bytes up to 512 MB: text, JSON, a number or even an image. This lesson shows the basic commands with their real replies, then explains why `INCR` is safer than reading, adding and writing back from your own code.",
        "**string** เป็นชนิดข้อมูลที่ง่ายที่สุดของ Redis และใช้บ่อยที่สุด แม้จะชื่อ string แต่จริงๆ คือข้อมูล byte อะไรก็ได้ขนาดไม่เกิน 512 MB ทั้งข้อความ, JSON, ตัวเลข หรือแม้แต่รูปภาพ บทนี้แสดงคำสั่งพื้นฐานพร้อมคำตอบจริง แล้วอธิบายว่าทำไม `INCR` ปลอดภัยกว่าการอ่านค่า บวก แล้วเขียนกลับจากโค้ดของเราเอง",
      )},
      { h: L("Naming keys", "การตั้งชื่อ key") },
      { p: L(
        "Every value lives under a key, and all keys share one flat namespace (there are no folders). By convention, keys are built from parts separated by colons, from general to specific: `user:42:profile`, `session:abc123`, `rate:login:10.0.0.1`. The colon has no special meaning to Redis. It is only a habit that keeps keys readable and lets you search by prefix.",
        "ทุกค่าเก็บอยู่ใต้ key และทุก key อยู่ใน namespace แบนๆ เดียวกัน (ไม่มี folder) ตามธรรมเนียม key สร้างจากหลายส่วนคั่นด้วย colon จากกว้างไปแคบ เช่น `user:42:profile`, `session:abc123`, `rate:login:10.0.0.1` ตัว colon ไม่มีความหมายพิเศษสำหรับ Redis เป็นแค่นิสัยที่ทำให้ key อ่านง่าย และค้นหาตาม prefix ได้",
      )},
      { h: L("SET and GET", "SET และ GET") },
      { p: L(
        "`SET key value` stores a value and replies `OK`. If the key already existed, the old value is replaced, whatever it was. `GET key` reads it back. When the key does not exist, `GET` replies `(nil)`, which your code receives as `null` or `None`. Put values with spaces in double quotes.",
        "`SET key value` เก็บค่าและตอบ `OK` ถ้า key มีอยู่แล้ว ค่าเก่าจะถูกแทนที่ไม่ว่าจะเป็นอะไร `GET key` อ่านค่ากลับมา ถ้า key ไม่มีอยู่ `GET` จะตอบ `(nil)` ซึ่งในโค้ดจะได้เป็น `null` หรือ `None` ถ้าค่ามีช่องว่างให้ใส่เครื่องหมายคำพูดคู่",
      )},
      { code: `redis> SET user:42:name "Ada"
OK
redis> GET user:42:name
"Ada"
redis> GET user:99:name           # no such key
(nil)
redis> EXISTS user:42:name        # 1 = exists, 0 = does not
(integer) 1
redis> TYPE user:42:name
string
redis> STRLEN user:42:name        # length in bytes
(integer) 3
redis> APPEND user:42:name " Lovelace"   # returns the new length
(integer) 12
redis> GET user:42:name
"Ada Lovelace"`, lang: "text" },
      { h: L("Deleting keys", "การลบ key") },
      { p: L(
        "`DEL` removes one or more keys and replies with **how many it actually removed**. Keys that did not exist are not counted. That number is useful: a reply of `(integer) 0` tells you there was nothing to delete.",
        "`DEL` ลบ key หนึ่งตัวหรือหลายตัว และตอบกลับว่า **ลบไปจริงกี่ตัว** key ที่ไม่มีอยู่จะไม่ถูกนับ ตัวเลขนี้มีประโยชน์ ถ้าได้ `(integer) 0` แปลว่าไม่มีอะไรให้ลบ",
      )},
      { code: `redis> MSET a 1 b 2 c 3
OK
redis> DEL b c missing            # b and c existed, missing did not
(integer) 2
redis> DEL b                      # already gone
(integer) 0`, lang: "text" },
      { h: L("SET options: NX, XX and GET", "ตัวเลือกของ SET: NX, XX และ GET") },
      { p: L(
        "`SET` takes options that change when it writes. `NX` means 'only if the key does **N**ot e**X**ist'. `XX` means 'only if it already exists'. When the condition fails, nothing is written and the reply is `(nil)` instead of `OK`. `GET` makes `SET` return the old value while writing the new one.",
        "`SET` รับตัวเลือกที่เปลี่ยนเงื่อนไขการเขียนได้ `NX` แปลว่า 'เฉพาะเมื่อ key **ยังไม่มี**' (Not eXist) `XX` แปลว่า 'เฉพาะเมื่อมีอยู่แล้ว' ถ้าเงื่อนไขไม่ผ่าน จะไม่มีอะไรถูกเขียน และคำตอบเป็น `(nil)` แทน `OK` ส่วน `GET` ทำให้ `SET` คืนค่าเก่ากลับมาพร้อมกับเขียนค่าใหม่",
      )},
      { code: `redis> SET lock:job w1 NX         # key is free → we write
OK
redis> SET lock:job w2 NX         # already exists → nothing written
(nil)
redis> SET lock:job w3 XX         # exists → overwrite allowed
OK
redis> SET nothing x XX           # does not exist → nothing written
(nil)
redis> SET user:42:name "Bob" GET # write Bob, return the old value
"Ada Lovelace"`, lang: "text" },
      { tip: L(
        "`SET key value NX` is how you say 'claim this name if nobody has it yet'. It is the building block of locks and of 'do this only once' logic. The older command `SETNX` does the same but cannot set an expiry at the same time, so prefer `SET ... NX`.",
        "`SET key value NX` คือวิธีบอกว่า 'จองชื่อนี้ถ้ายังไม่มีใครจอง' เป็นพื้นฐานของ lock และ logic แบบ 'ทำครั้งเดียวเท่านั้น' คำสั่งเก่า `SETNX` ทำได้เหมือนกันแต่ตั้งเวลาหมดอายุพร้อมกันไม่ได้ จึงควรใช้ `SET ... NX`",
      )},
      { h: L("Counters with INCR", "ตัวนับด้วย INCR") },
      { p: L(
        "If a string holds a whole number, `INCR` adds 1 and returns the new value. `INCRBY` adds any amount, and `DECR`/`DECRBY` subtract. If the key does not exist, Redis treats it as `0` first, so the first `INCR` returns `1`. No setup is needed.",
        "ถ้า string เก็บจำนวนเต็ม `INCR` จะบวก 1 แล้วคืนค่าใหม่ `INCRBY` บวกเท่าไรก็ได้ ส่วน `DECR`/`DECRBY` ใช้ลบ ถ้า key ยังไม่มี Redis จะถือว่าเป็น `0` ก่อน `INCR` ครั้งแรกจึงได้ `1` ไม่ต้องเตรียมอะไรล่วงหน้า",
      )},
      { code: `redis> INCR page:views             # key did not exist → starts at 0
(integer) 1
redis> INCR page:views
(integer) 2
redis> INCRBY page:views 10
(integer) 12
redis> DECR page:views
(integer) 11
redis> INCRBYFLOAT price 2.5        # decimals: reply is a string
"2.5"
redis> INCR user:42:name            # the value "Bob" is not a number
(error) ERR value is not an integer or out of range`, lang: "text" },
      { h: L("Why INCR beats GET + SET", "ทำไม INCR ดีกว่า GET + SET") },
      { p: L(
        "Imagine two web servers counting page views. Each one reads the counter, adds 1 in its own code and writes the result back. If they do it at nearly the same moment, both read the same old value and one update is lost. This is called a **race condition**: the result depends on timing.",
        "ลองนึกภาพ web server สองตัวนับจำนวนการเข้าชมหน้าเว็บ แต่ละตัวอ่านค่าตัวนับ บวก 1 ในโค้ดของตัวเอง แล้วเขียนผลกลับ ถ้าทำในเวลาใกล้ๆ กัน ทั้งคู่จะอ่านได้ค่าเก่าเดียวกัน และการอัปเดตหนึ่งครั้งจะหายไป แบบนี้เรียกว่า **race condition** คือผลลัพธ์ขึ้นอยู่กับจังหวะเวลา",
      )},
      { code: `GET + SET from app code (WRONG)          INCR (RIGHT)

server A: GET views → "10"               server A: INCR views → 11
server B: GET views → "10"               server B: INCR views → 12
server A: SET views 11
server B: SET views 11   ← lost one!     Redis runs the two INCRs one
                                         after the other: nothing lost`, lang: "text" },
      { p: L(
        "`INCR` does the read, the add and the write inside Redis as **one command**. Because one thread runs commands one at a time, two `INCR`s can never overlap. This is the simplest example of a rule you will see again: **move the logic into Redis** so it runs atomically.",
        "`INCR` ทำการอ่าน บวก และเขียน ภายใน Redis เป็น **คำสั่งเดียว** และเพราะ thread เดียวรันคำสั่งทีละตัว `INCR` สองครั้งจึงไม่มีทางซ้อนกัน นี่คือตัวอย่างง่ายที่สุดของกฎที่จะเห็นอีกหลายครั้ง: **ย้าย logic เข้าไปทำใน Redis** เพื่อให้มันทำงานแบบ atomic",
      )},
      { h: L("Many keys in one round trip", "หลาย key ในการไป-กลับครั้งเดียว") },
      { p: L(
        "Each command travels over the network to Redis and back. That trip is called a **round trip**, and it usually costs more time than the command itself. `MSET` and `MGET` read or write several keys in one trip. Missing keys come back as `(nil)` in their position.",
        "แต่ละคำสั่งต้องเดินทางผ่าน network ไปยัง Redis และกลับมา การเดินทางนี้เรียกว่า **round trip** และปกติใช้เวลามากกว่าตัวคำสั่งเสียอีก `MSET` และ `MGET` อ่านหรือเขียนหลาย key ในการเดินทางครั้งเดียว key ที่ไม่มีจะได้ `(nil)` ในตำแหน่งของมัน",
      )},
      { code: `redis> MSET a 1 b 2 c 3
OK
redis> MGET a b c missing
1) "1"
2) "2"
3) "3"
4) (nil)`, lang: "text" },
      { warn: L(
        "Every key has exactly one type. If `user:42` is a hash and you run `GET user:42`, Redis replies `(error) WRONGTYPE Operation against a key holding the wrong kind of value`. This usually means two parts of your code use the same key name for different things.",
        "key แต่ละตัวมีชนิดเดียวเท่านั้น ถ้า `user:42` เป็น hash แล้วเราสั่ง `GET user:42` Redis จะตอบ `(error) WRONGTYPE Operation against a key holding the wrong kind of value` ส่วนใหญ่แปลว่าโค้ดสองส่วนใช้ชื่อ key เดียวกันกับข้อมูลคนละอย่าง",
      )},
      { summary: [
        L("Name keys `type:id:field`; `SET` overwrites, `GET` returns `(nil)` when missing.", "ตั้งชื่อ key แบบ `type:id:field` `SET` เขียนทับ ส่วน `GET` คืน `(nil)` เมื่อไม่มี key"),
        L("`DEL` returns how many keys were really removed.", "`DEL` คืนจำนวน key ที่ถูกลบจริง"),
        L("`NX` = only if absent, `XX` = only if present; a failed condition replies `(nil)`.", "`NX` = เฉพาะเมื่อยังไม่มี, `XX` = เฉพาะเมื่อมีแล้ว ถ้าเงื่อนไขไม่ผ่านจะได้ `(nil)`"),
        L("`INCR` is atomic and starts from 0; never do GET, add, SET from app code.", "`INCR` เป็น atomic และเริ่มจาก 0 อย่าทำ GET, บวก, SET จากโค้ดแอป"),
        L("`MGET`/`MSET` save round trips.", "`MGET`/`MSET` ลดจำนวน round trip"),
      ]},
    ],
  },
  {
    section: BASICS,
    title: L("Expiry, TTL & key design", "การหมดอายุ, TTL และการออกแบบ key"),
    blocks: [
      { p: L(
        "Any key can be given a lifetime. When the time is up, Redis deletes the key by itself. This one feature is why Redis is such a good cache and session store: you never write cleanup jobs. This lesson explains the expiry commands and their replies, one trap that catches almost everyone, and how to design key names and find keys safely on a busy server.",
        "key ทุกตัวกำหนดอายุได้ เมื่อหมดเวลา Redis จะลบ key ให้เอง feature นี้ข้อเดียวคือเหตุผลที่ Redis เป็น cache และที่เก็บ session ที่ดีมาก เพราะไม่ต้องเขียนงานลบข้อมูลเลย บทนี้อธิบายคำสั่งเรื่องการหมดอายุพร้อมคำตอบ กับดักหนึ่งข้อที่เกือบทุกคนเคยพลาด และวิธีออกแบบชื่อ key กับการหา key อย่างปลอดภัยบน server ที่งานยุ่ง",
      )},
      { h: L("TTL: time to live", "TTL: อายุที่เหลือ") },
      { p: L(
        "**TTL** means 'time to live': how many seconds a key has left. Set it while writing with `EX` (seconds) or `PX` (milliseconds), or later with `EXPIRE`. `TTL` reads the time left. It has two special replies: `-1` means the key exists but never expires, and `-2` means the key does not exist.",
        "**TTL** ย่อจาก 'time to live' คือ key เหลืออายุอีกกี่วินาที ตั้งได้ตอนเขียนด้วย `EX` (วินาที) หรือ `PX` (มิลลิวินาที) หรือตั้งทีหลังด้วย `EXPIRE` คำสั่ง `TTL` ใช้ดูเวลาที่เหลือ มีคำตอบพิเศษสองค่า: `-1` แปลว่า key มีอยู่แต่ไม่มีวันหมดอายุ และ `-2` แปลว่า key ไม่มีอยู่",
      )},
      { code: `redis> SET session:abc "data" EX 3600    # live for 1 hour
OK
redis> TTL session:abc
(integer) 3600
redis> TTL session:abc                   # a minute later
(integer) 3540
redis> PTTL session:abc                  # the same, in milliseconds
(integer) 3539933
redis> TTL user:42:name                  # exists, no expiry
(integer) -1
redis> TTL nope                          # does not exist
(integer) -2
redis> EXPIRE user:42:name 60            # 1 = expiry set
(integer) 1
redis> EXPIRE nope 60                    # 0 = no such key
(integer) 0
redis> PERSIST user:42:name              # remove the expiry
(integer) 1
redis> TTL user:42:name
(integer) -1`, lang: "text" },
      { h: L("The trap: SET removes the TTL", "กับดัก: SET ลบ TTL ทิ้ง") },
      { p: L(
        "A plain `SET` on an existing key replaces the value **and clears its expiry**. The key becomes permanent. This is a classic bug: a session that should end after an hour lives forever because some code updated it with `SET` and no `EX`. Commands that modify a value in place, such as `INCR` or `APPEND`, keep the TTL.",
        "`SET` ธรรมดากับ key ที่มีอยู่แล้ว จะแทนค่า **และลบเวลาหมดอายุทิ้ง** key จะกลายเป็นถาวร นี่คือบั๊กคลาสสิก session ที่ควรหมดใน 1 ชั่วโมงกลับอยู่ตลอดไป เพราะโค้ดบางส่วนอัปเดตมันด้วย `SET` โดยไม่ใส่ `EX` ส่วนคำสั่งที่แก้ค่าในที่เดิม เช่น `INCR` หรือ `APPEND` จะเก็บ TTL ไว้เหมือนเดิม",
      )},
      { code: `redis> SET session:abc "data" EX 3600
OK
redis> SET session:abc "newdata"         # no EX → TTL is gone
OK
redis> TTL session:abc
(integer) -1                             # now it never expires!

redis> SET session:k "v" EX 100
OK
redis> SET session:k "v2" KEEPTTL        # replace value, keep the TTL
OK
redis> TTL session:k
(integer) 100

redis> SET p 1
OK
redis> EXPIRE p 100
(integer) 1
redis> INCR p                            # INCR keeps the TTL
(integer) 2
redis> TTL p
(integer) 100`, lang: "text" },
      { warn: L(
        "Whenever you overwrite a key that should expire, pass `EX` again or use `KEEPTTL`. Check with `TTL` in tests. A key showing `-1` that was meant to expire is a memory leak waiting to happen.",
        "ทุกครั้งที่เขียนทับ key ที่ควรหมดอายุ ให้ใส่ `EX` ใหม่ หรือใช้ `KEEPTTL` และตรวจด้วย `TTL` ในการทดสอบ key ที่ควรหมดอายุแต่แสดง `-1` คือ memory leak ที่รอเกิดขึ้น",
      )},
      { h: L("How Redis deletes expired keys", "Redis ลบ key ที่หมดอายุอย่างไร") },
      { p: L(
        "Redis does not set a timer for each key. It uses two methods together. **Lazy expiry:** when a client touches a key, Redis first checks whether it has expired and deletes it if so, so you never read an expired value. **Active expiry:** many times per second, Redis samples a few keys that have a TTL and deletes the expired ones, so keys nobody reads still get cleaned up. Because of this, memory is freed shortly after expiry, not at the exact millisecond.",
        "Redis ไม่ได้ตั้งตัวจับเวลาให้ key ทุกตัว มันใช้สองวิธีร่วมกัน **Lazy expiry:** เมื่อ client แตะ key ใด Redis จะเช็กก่อนว่าหมดอายุหรือยัง ถ้าหมดแล้วก็ลบทิ้ง เราจึงไม่มีทางอ่านได้ค่าที่หมดอายุ **Active expiry:** หลายครั้งต่อวินาที Redis สุ่มดู key ที่มี TTL จำนวนหนึ่งแล้วลบตัวที่หมดอายุ key ที่ไม่มีใครอ่านจึงถูกลบด้วย ผลคือ memory จะถูกคืนไม่นานหลังหมดอายุ ไม่ใช่ตรงมิลลิวินาทีนั้นพอดี",
      )},
      { h: L("Other useful expiry commands", "คำสั่งเรื่องหมดอายุอื่นๆ ที่มีประโยชน์") },
      { code: `redis> GETEX session:k EX 200      # read AND reset the TTL (sliding sessions)
"v2"
redis> TTL session:k
(integer) 200
redis> EXPIRE session:k 50 NX      # NX: only if the key has no TTL yet
(integer) 0
redis> SET report:today "..." EXAT 1798761600   # expire at a Unix timestamp
OK`, lang: "text" },
      { tip: L(
        "A **sliding session** stays alive as long as the user is active. Each request calls `GETEX session:<id> EX 1800`, which reads the session and pushes its expiry 30 minutes into the future. Idle users are logged out automatically.",
        "**sliding session** คือ session ที่ยังอยู่ตราบที่ผู้ใช้ยังใช้งาน ทุก request เรียก `GETEX session:<id> EX 1800` ซึ่งอ่าน session และเลื่อนเวลาหมดอายุไปอีก 30 นาที ผู้ใช้ที่ไม่ได้ใช้งานจะถูก logout อัตโนมัติ",
      )},
      { h: L("Designing key names", "การออกแบบชื่อ key") },
      { list: [
        L("**Use a consistent pattern:** `object:id:field`, for example `user:42:cart`. Everyone on the team should be able to guess a key's name.", "**ใช้รูปแบบเดียวกันทั้งระบบ:** `object:id:field` เช่น `user:42:cart` ทุกคนในทีมควรเดาชื่อ key ได้"),
        L("**Add a version when the format changes:** `user:v2:42`. Old keys simply expire instead of breaking new code.", "**ใส่ version เมื่อรูปแบบข้อมูลเปลี่ยน:** `user:v2:42` key เก่าจะหมดอายุไปเองแทนที่จะทำให้โค้ดใหม่พัง"),
        L("**Readable but not huge:** keys also use memory. `user:42` is better than `application_user_profile_number_42`.", "**อ่านง่ายแต่ไม่ยาวเกินไป:** key ก็ใช้ memory เหมือนกัน `user:42` ดีกว่า `application_user_profile_number_42`"),
        L("**Avoid giant values:** a single key holding hundreds of MB, or a list with millions of items, is called a **big key**. Reading or deleting it blocks the thread. Split it up.", "**หลีกเลี่ยงค่าขนาดยักษ์:** key ตัวเดียวที่เก็บหลายร้อย MB หรือ list ที่มีเป็นล้านรายการ เรียกว่า **big key** การอ่านหรือลบมันจะ block thread ให้แบ่งเป็นชิ้นเล็กๆ"),
        L("**Give caches a TTL:** almost every cache key should expire, so mistakes clean themselves up.", "**ให้ cache มี TTL เสมอ:** key ที่เป็น cache เกือบทุกตัวควรหมดอายุ ความผิดพลาดจะได้ถูกล้างไปเอง"),
      ]},
      { h: L("Finding keys safely: SCAN, not KEYS", "การหา key อย่างปลอดภัย: ใช้ SCAN ไม่ใช่ KEYS") },
      { p: L(
        "`KEYS pattern` returns every matching key in one go. To do that it walks over **every** key in the database, and because Redis has one thread, every other client freezes until it finishes. On a laptop with 10 keys you will not notice. On a production server with 50 million keys, it can freeze the site for seconds.",
        "`KEYS pattern` คืน key ที่ตรงทั้งหมดในครั้งเดียว ซึ่งต้องไล่ดู **ทุก** key ใน database และเพราะ Redis มี thread เดียว client อื่นทั้งหมดจะค้างจนกว่าจะเสร็จ บน laptop ที่มี 10 key จะไม่รู้สึกอะไร แต่บน server จริงที่มี 50 ล้าน key อาจทำให้เว็บค้างไปหลายวินาที",
      )},
      { p: L(
        "`SCAN` does the same job in small steps. You start with cursor `0`. Each call returns a **next cursor** and a small batch of keys. You call again with the new cursor until it returns `0`, which means 'finished'. Between calls, other clients get their turn.",
        "`SCAN` ทำงานเดียวกันแต่ทีละนิด เริ่มด้วย cursor `0` แต่ละครั้งจะคืน **cursor ถัดไป** และ key ชุดเล็กๆ แล้วเราเรียกซ้ำด้วย cursor ใหม่จนกว่ามันจะคืน `0` ซึ่งแปลว่า 'ครบแล้ว' ระหว่างแต่ละครั้ง client อื่นได้คิวทำงาน",
      )},
      { code: `redis> SCAN 0 MATCH user:* COUNT 100
1) "0"              # next cursor; "0" means the scan is complete
2) 1) "user:3"
   2) "user:2"
   3) "user:1"

# on a big database the first reply looks more like:
1) "4821"           # not 0 → call again with SCAN 4821 MATCH user:* COUNT 100
2) 1) "user:17"
   2) "user:903"`, lang: "text" },
      { warn: L(
        "`SCAN` can return the same key twice, and a batch can be empty while the cursor is not `0` yet. Keep going until the cursor is `0`, and make your code tolerate duplicates. `COUNT` is a hint about how much work to do per call, not an exact number of results.",
        "`SCAN` อาจคืน key เดิมซ้ำสองครั้ง และบางชุดอาจว่างเปล่าทั้งที่ cursor ยังไม่เป็น `0` ให้วนต่อจนกว่า cursor เป็น `0` และเขียนโค้ดให้รับมือกับค่าซ้ำได้ `COUNT` เป็นแค่คำแนะนำว่าแต่ละครั้งควรทำงานมากแค่ไหน ไม่ใช่จำนวนผลลัพธ์ที่แน่นอน",
      )},
      { tip: L(
        "To delete a big key without blocking, use `UNLINK` instead of `DEL`. It removes the name immediately and frees the memory in a background thread. The reply is the same as `DEL`: the number of keys removed.",
        "ถ้าจะลบ big key โดยไม่ block ให้ใช้ `UNLINK` แทน `DEL` มันลบชื่อออกทันที แล้วคืน memory ใน thread เบื้องหลัง คำตอบเหมือน `DEL` คือจำนวน key ที่ถูกลบ",
      )},
      { summary: [
        L("`EX`/`PX`/`EXPIRE` set a lifetime; `TTL` returns seconds left, `-1` = no expiry, `-2` = no key.", "`EX`/`PX`/`EXPIRE` ตั้งอายุ `TTL` คืนวินาทีที่เหลือ `-1` = ไม่หมดอายุ `-2` = ไม่มี key"),
        L("A plain `SET` clears the TTL; use `EX` again or `KEEPTTL`. `INCR` keeps it.", "`SET` ธรรมดาลบ TTL ทิ้ง ให้ใส่ `EX` ใหม่หรือใช้ `KEEPTTL` ส่วน `INCR` เก็บ TTL ไว้"),
        L("Expired keys are removed lazily on access and by background sampling.", "key ที่หมดอายุถูกลบเมื่อมีคนแตะ และโดยการสุ่มตรวจเบื้องหลัง"),
        L("Use a consistent `object:id:field` naming scheme and avoid big keys.", "ใช้รูปแบบชื่อ `object:id:field` ให้เหมือนกันทั้งระบบ และหลีกเลี่ยง big key"),
        L("Never `KEYS *` in production; loop `SCAN` until the cursor is `0`.", "ห้ามใช้ `KEYS *` บน production ให้วน `SCAN` จนกว่า cursor เป็น `0`"),
      ]},
    ],
  },
  {
    section: TYPES,
    title: L("Hashes: objects with fields", "Hash: object ที่มี field"),
    blocks: [
      { p: L(
        "Strings are only the beginning. Redis's real strength is its built-in **data structures**, each with fast commands designed for one kind of question. Picking the right type turns a slow, complicated feature into one or two commands. The next five lessons go through the types one by one. We start with the **hash**, the natural way to store an object such as a user or a product.",
        "string เป็นแค่จุดเริ่มต้น จุดแข็งจริงของ Redis คือ **data structure** ที่มีในตัว แต่ละตัวมีคำสั่งเร็วๆ ที่ออกแบบมาตอบคำถามแบบหนึ่ง การเลือกชนิดให้ถูกทำให้ feature ที่ช้าและซับซ้อนกลายเป็นแค่หนึ่งหรือสองคำสั่ง ห้าบทถัดไปจะไล่ดูทีละชนิด เริ่มจาก **hash** ซึ่งเป็นวิธีธรรมชาติในการเก็บ object อย่าง user หรือสินค้า",
      )},
      { h: L("What a hash is", "hash คืออะไร") },
      { p: L(
        "A hash stores **field-value pairs** under one key, like a small JSON object with one level. Field names and values are both strings. The whole hash is one key, so it can have one TTL and can be deleted with one `DEL`.",
        "hash เก็บ **คู่ field-value** ไว้ใต้ key เดียว เหมือน object JSON เล็กๆ ที่มีชั้นเดียว ทั้งชื่อ field และค่าเป็น string ทั้งหมด hash ทั้งก้อนคือ key ตัวเดียว จึงมี TTL ได้หนึ่งค่า และลบได้ด้วย `DEL` ครั้งเดียว",
      )},
      { code: `key: user:42  (type hash)
┌─────────┬────────┐
│ field   │ value  │
├─────────┼────────┤
│ name    │ "Ada"  │
│ plan    │ "pro"  │
│ logins  │ "2"    │
└─────────┴────────┘`, lang: "text" },
      { h: L("Writing and reading fields", "การเขียนและอ่าน field") },
      { p: L(
        "`HSET key field value [field value ...]` sets one or more fields. Its reply is the number of **new** fields created, not the number written. Updating an existing field counts as 0. `HGET` reads one field, `HMGET` reads several, and `HGETALL` returns every field and value as a flat list: field, value, field, value.",
        "`HSET key field value [field value ...]` ตั้งค่า field หนึ่งตัวหรือหลายตัว คำตอบคือจำนวน field **ใหม่** ที่ถูกสร้าง ไม่ใช่จำนวนที่เขียน การอัปเดต field ที่มีอยู่แล้วนับเป็น 0 `HGET` อ่าน field เดียว `HMGET` อ่านหลาย field และ `HGETALL` คืนทุก field และค่าเป็นรายการแบนๆ: field, ค่า, field, ค่า",
      )},
      { code: `redis> HSET user:42 name "Ada" plan "pro"   # two new fields
(integer) 2
redis> HSET user:42 plan "free"             # field existed → 0 new
(integer) 0
redis> HGET user:42 name
"Ada"
redis> HGET user:42 email                   # no such field
(nil)
redis> HMGET user:42 name email
1) "Ada"
2) (nil)
redis> HGETALL user:42
1) "name"
2) "Ada"
3) "plan"
4) "free"
redis> HGETALL nouser                       # missing key = empty hash
(empty array)`, lang: "text" },
      { h: L("Counters, checks and deletes", "ตัวนับ การเช็ก และการลบ") },
      { code: `redis> HINCRBY user:42 logins 1     # atomic counter inside the hash
(integer) 1
redis> HINCRBY user:42 logins 1
(integer) 2
redis> HEXISTS user:42 name           # 1 = field exists
(integer) 1
redis> HDEL user:42 plan              # number of fields removed
(integer) 1
redis> HLEN user:42                   # number of fields
(integer) 2
redis> HKEYS user:42
1) "name"
2) "logins"
redis> HVALS user:42
1) "Ada"
2) "2"`, lang: "text" },
      { p: L(
        "When the last field is deleted, the key itself disappears. This is true for all collection types in Redis: an empty hash, list, set or sorted set does not exist. You never need to 'create' a collection first.",
        "เมื่อลบ field ตัวสุดท้าย key เองก็หายไปด้วย กฎนี้ใช้กับทุกชนิดที่เป็น collection ใน Redis: hash, list, set หรือ sorted set ที่ว่างเปล่าจะไม่มีอยู่ เราจึงไม่ต้อง 'สร้าง' collection ก่อนใช้เลย",
      )},
      { h: L("Hash or JSON string?", "ใช้ hash หรือ JSON string?") },
      { p: L(
        "You could also store the whole user as one JSON string with `SET user:42 '{...}'`. Which is better depends on how you use it:",
        "เราอาจเก็บ user ทั้งก้อนเป็น JSON string ตัวเดียวด้วย `SET user:42 '{...}'` ก็ได้ แบบไหนดีกว่าขึ้นอยู่กับวิธีใช้งาน:",
      )},
      { code: `                         hash                       JSON string
update one field         HSET user:42 plan pro      read all → parse → change → write all
read one field           HGET user:42 name          read all → parse
counter inside           HINCRBY (atomic)           not atomic without Lua
nested objects/arrays    no (one level only)        yes
read the whole object    HGETALL                    GET (one value, simple)`, lang: "text" },
      { tip: L(
        "Rule of thumb: if you update or read single fields, or keep counters per object, use a hash. If you always read and write the whole object at once (a typical cache entry), a JSON string is simpler.",
        "หลักง่ายๆ: ถ้าอ่านหรือแก้ทีละ field หรือมีตัวนับใน object ให้ใช้ hash ถ้าอ่านและเขียนทั้ง object พร้อมกันเสมอ (แบบ cache ทั่วไป) JSON string จะง่ายกว่า",
      )},
      { h: L("Expiring single fields", "การหมดอายุราย field") },
      { p: L(
        "Normally a TTL applies to the whole key. Since Redis 7.4 you can also expire **individual fields** with `HEXPIRE`, and read their time left with `HTTL`. Each reply is a list with one number per field.",
        "ปกติ TTL ใช้กับทั้ง key แต่ตั้งแต่ Redis 7.4 เราตั้งอายุให้ **field แต่ละตัว** ได้ด้วย `HEXPIRE` และดูเวลาที่เหลือด้วย `HTTL` คำตอบเป็นรายการที่มีตัวเลขหนึ่งตัวต่อหนึ่ง field",
      )},
      { code: `redis> HEXPIRE user:42 60 FIELDS 1 logins
1) (integer) 1                      # 1 = expiry set on that field
redis> HTTL user:42 FIELDS 2 logins name
1) (integer) 60
2) (integer) -1                     # name has no expiry`, lang: "text" },
      { warn: L(
        "`HGETALL` on a hash with hundreds of thousands of fields returns all of them at once and blocks the thread. For large hashes, read only the fields you need with `HMGET`, or walk them with `HSCAN`, which works like `SCAN`.",
        "`HGETALL` กับ hash ที่มี field เป็นแสนๆ จะคืนทั้งหมดในครั้งเดียวและ block thread ถ้า hash ใหญ่ ให้อ่านเฉพาะ field ที่ต้องการด้วย `HMGET` หรือไล่ทีละชุดด้วย `HSCAN` ซึ่งทำงานแบบเดียวกับ `SCAN`",
      )},
      { summary: [
        L("A hash is one key holding field-value pairs, like a flat object.", "hash คือ key ตัวเดียวที่เก็บคู่ field-value เหมือน object ชั้นเดียว"),
        L("`HSET` replies with the number of new fields; updates count as 0.", "`HSET` ตอบจำนวน field ใหม่ การอัปเดตนับเป็น 0"),
        L("`HGET`, `HMGET`, `HGETALL`, `HINCRBY`, `HDEL`; an empty hash disappears.", "`HGET`, `HMGET`, `HGETALL`, `HINCRBY`, `HDEL` และ hash ว่างจะหายไปเอง"),
        L("Use a hash for per-field access and counters; JSON for whole-object caching.", "ใช้ hash เมื่ออ่าน/แก้ทีละ field หรือมีตัวนับ ใช้ JSON เมื่อ cache ทั้ง object"),
      ]},
    ],
  },
  {
    section: TYPES,
    title: L("Lists: queues and latest-N", "List: คิวและ N รายการล่าสุด"),
    blocks: [
      { p: L(
        "A **list** is an ordered sequence of strings. You can push and pop at both ends very quickly, which makes lists perfect for two jobs: 'keep the latest N things' (a news feed, recent searches) and 'a queue of work' (emails to send). This lesson explains left and right, indexes, blocking pops, and how to build a queue that does not lose jobs when a worker crashes.",
        "**list** คือลำดับของ string ที่มีลำดับ push และ pop ได้เร็วมากที่ทั้งสองปลาย list จึงเหมาะกับสองงาน: 'เก็บ N รายการล่าสุด' (news feed, คำค้นหาล่าสุด) และ 'คิวงาน' (อีเมลที่ต้องส่ง) บทนี้อธิบายซ้ายกับขวา, index, การ pop แบบรอ และวิธีสร้างคิวที่ไม่ทำงานหายเมื่อ worker crash",
      )},
      { h: L("Left and right", "ซ้ายและขวา") },
      { p: L(
        "A list has a **left** end (the head, index 0) and a **right** end (the tail). Commands starting with `L` work on the left and commands starting with `R` work on the right. `LPUSH` adds to the left, `RPUSH` to the right, and both reply with the new length. Adding or removing at either end is O(1): it takes the same time whether the list has 10 items or 10 million.",
        "list มีปลาย **ซ้าย** (head, index 0) และปลาย **ขวา** (tail) คำสั่งที่ขึ้นต้นด้วย `L` ทำงานด้านซ้าย คำสั่งที่ขึ้นต้นด้วย `R` ทำงานด้านขวา `LPUSH` เพิ่มทางซ้าย `RPUSH` เพิ่มทางขวา ทั้งคู่ตอบความยาวใหม่ การเพิ่มหรือลบที่ปลายใดปลายหนึ่งเป็น O(1) คือใช้เวลาเท่ากันไม่ว่า list จะมี 10 รายการหรือ 10 ล้านรายการ",
      )},
      { code: `LPUSH adds here                        RPUSH adds here
        ▼                                      ▼
   left ─► [ "post:3" , "post:2" , "post:1" ] ◄─ right
 index:        0           1           2
 negative:    -3          -2          -1`, lang: "text" },
      { code: `redis> LPUSH feed:42 post:1
(integer) 1
redis> LPUSH feed:42 post:2 post:3      # pushed one by one: post:2, then post:3
(integer) 3
redis> LRANGE feed:42 0 -1              # 0 to -1 = the whole list
1) "post:3"
2) "post:2"
3) "post:1"
redis> LINDEX feed:42 0                 # the item at index 0
"post:3"
redis> LLEN feed:42
(integer) 3`, lang: "text" },
      { p: L(
        "`LRANGE key start stop` returns items from index `start` to `stop`, **both included**. Negative indexes count from the right: `-1` is the last item. So `LRANGE key 0 9` is the first ten items and `LRANGE key 0 -1` is everything.",
        "`LRANGE key start stop` คืนรายการจาก index `start` ถึง `stop` **รวมทั้งสองตัว** index ติดลบนับจากขวา `-1` คือรายการสุดท้าย ดังนั้น `LRANGE key 0 9` คือสิบรายการแรก และ `LRANGE key 0 -1` คือทั้งหมด",
      )},
      { h: L("Latest N: push, then trim", "N รายการล่าสุด: push แล้ว trim") },
      { p: L(
        "To keep only the newest items, push to the left and then `LTRIM` the list to the range you want to keep. Everything outside the range is deleted. Doing this on every push keeps the list at a fixed size forever.",
        "ถ้าจะเก็บเฉพาะรายการใหม่สุด ให้ push ทางซ้าย แล้ว `LTRIM` list ให้เหลือเฉพาะช่วงที่ต้องการ ส่วนที่อยู่นอกช่วงจะถูกลบ ถ้าทำทุกครั้งที่ push list จะมีขนาดคงที่ตลอดไป",
      )},
      { code: `redis> LTRIM feed:42 0 1                # keep index 0..1 only
OK
redis> LRANGE feed:42 0 -1
1) "post:3"
2) "post:2"

# typical pattern for "last 100 searches":
LPUSH search:42 "redis lists"
LTRIM search:42 0 99`, lang: "text" },
      { h: L("Queues: push on one end, pop on the other", "คิว: push ปลายหนึ่ง pop อีกปลาย") },
      { p: L(
        "A **queue** is first in, first out (FIFO): the oldest job is handled first. With a list, the **producer** (the code that creates jobs) pushes on one end, and the **worker** (the code that does jobs) pops from the other end. If you push and pop on the same end, you get a **stack** (last in, first out) instead, which is usually a bug for a job queue.",
        "**คิว** คือเข้าก่อนออกก่อน (FIFO) งานที่เก่าที่สุดถูกทำก่อน ถ้าใช้ list **producer** (โค้ดที่สร้างงาน) จะ push ที่ปลายหนึ่ง และ **worker** (โค้ดที่ทำงาน) จะ pop จากอีกปลาย ถ้า push และ pop ที่ปลายเดียวกัน จะได้ **stack** (เข้าหลังออกก่อน) แทน ซึ่งสำหรับคิวงานมักเป็นบั๊ก",
      )},
      { code: `redis> RPUSH queue a b c           # a is oldest
(integer) 3
redis> LPOP queue                  # FIFO: take from the other end → a
"a"
redis> RPOP queue                  # same end as RPUSH → c (stack behaviour)
"c"
redis> RPOP empty                  # nothing to pop
(nil)`, lang: "text" },
      { h: L("Blocking pops: waiting without polling", "การ pop แบบรอ: รอโดยไม่ต้องถามซ้ำ") },
      { p: L(
        "A worker with nothing to do could call `RPOP` in a loop, but that wastes CPU and network (this is called **polling**). `BRPOP key timeout` is the **blocking** version: if the list is empty, the connection waits until an item arrives or the timeout (in seconds) passes. The reply is a pair: the key name and the item. On timeout the reply is `(nil)`. A timeout of `0` means wait forever.",
        "worker ที่ไม่มีงานทำอาจเรียก `RPOP` วนไปเรื่อยๆ ได้ แต่เปลือง CPU และ network (เรียกว่า **polling**) `BRPOP key timeout` เป็นเวอร์ชัน **รอ (blocking)** ถ้า list ว่าง connection จะรอจนกว่าจะมีรายการเข้ามา หรือจนกว่าจะหมดเวลา (หน่วยวินาที) คำตอบเป็นคู่: ชื่อ key และรายการ ถ้าหมดเวลาจะได้ `(nil)` ถ้า timeout เป็น `0` แปลว่ารอตลอดไป",
      )},
      { code: `redis> LPUSH jobs email:17          # producer
(integer) 1
redis> BRPOP jobs 5                 # worker: wait up to 5 s
1) "jobs"
2) "email:17"
redis> BRPOP jobs 1                 # empty for 1 s → timeout
(nil)`, lang: "text" },
      { h: L("A reliable queue with LMOVE", "คิวที่เชื่อถือได้ด้วย LMOVE") },
      { p: L(
        "There is a hidden problem with `BRPOP`. The moment the job is popped, it is gone from Redis. If the worker crashes before finishing, the job is lost. The fix is to move the job atomically into a second 'processing' list with `LMOVE` (or the blocking `BLMOVE`). The worker removes it from the processing list with `LREM` only after the work is done. A cleanup process can push stuck jobs back to the main queue.",
        "`BRPOP` มีปัญหาซ่อนอยู่ ทันทีที่งานถูก pop มันจะหายไปจาก Redis ถ้า worker crash ก่อนทำเสร็จ งานนั้นก็หาย วิธีแก้คือย้ายงานแบบ atomic ไปไว้ใน list ที่สอง 'กำลังทำ' ด้วย `LMOVE` (หรือ `BLMOVE` แบบรอ) worker จะลบงานออกจาก list กำลังทำด้วย `LREM` หลังทำงานเสร็จเท่านั้น process ทำความสะอาดสามารถ push งานที่ค้างกลับไปที่คิวหลักได้",
      )},
      { code: `jobs                 jobs:processing
[ email:18 ]  ──LMOVE──►  [ email:18 ]   worker works on it...
                                         done → LREM removes it
                                         crash → still here, can be retried`, lang: "text" },
      { code: `redis> LPUSH jobs email:18
(integer) 1
redis> LMOVE jobs jobs:processing RIGHT LEFT   # pop right of jobs, push left of processing
"email:18"
redis> LRANGE jobs:processing 0 -1
1) "email:18"
redis> LREM jobs:processing 1 email:18          # work finished: remove 1 copy
(integer) 1`, lang: "text" },
      { tip: L(
        "Lists make good simple queues. When you need several worker groups, acknowledgements, retries of stuck jobs and a history of messages, use a **stream** with consumer groups instead (covered in its own lesson).",
        "list เหมาะกับคิวแบบง่าย ถ้าต้องการ worker หลายกลุ่ม, การ ack, การ retry งานที่ค้าง และประวัติของข้อความ ให้ใช้ **stream** กับ consumer group แทน (มีบทของมันเอง)",
      )},
      { warn: L(
        "Lists are fast at the ends but slow in the middle. `LINDEX`, `LINSERT` and `LREM` on a long list walk through items one by one (O(n)). If you need 'is X in here?' use a set; if you need 'item number 500 000', a list is the wrong type.",
        "list เร็วที่ปลายแต่ช้าตรงกลาง `LINDEX`, `LINSERT` และ `LREM` กับ list ยาวๆ ต้องไล่ทีละรายการ (O(n)) ถ้าต้องการถามว่า 'X อยู่ในนี้ไหม?' ให้ใช้ set ถ้าต้องการ 'รายการที่ 500,000' list ไม่ใช่ชนิดที่เหมาะ",
      )},
      { summary: [
        L("`L...` commands work on the left (index 0), `R...` on the right; push/pop at the ends is O(1).", "คำสั่ง `L...` ทำงานด้านซ้าย (index 0) `R...` ด้านขวา push/pop ที่ปลายเป็น O(1)"),
        L("`LRANGE 0 -1` reads all; both indexes are inclusive.", "`LRANGE 0 -1` อ่านทั้งหมด และ index ทั้งสองตัวรวมอยู่ในผล"),
        L("Latest N = `LPUSH` + `LTRIM 0 N-1`.", "N รายการล่าสุด = `LPUSH` + `LTRIM 0 N-1`"),
        L("Queue = push one end, pop the other; `BRPOP` waits instead of polling.", "คิว = push ปลายหนึ่ง pop อีกปลาย และ `BRPOP` รอแทนการถามซ้ำ"),
        L("`LMOVE` into a processing list keeps jobs safe if a worker crashes.", "`LMOVE` ไปยัง list กำลังทำ ช่วยให้งานไม่หายเมื่อ worker crash"),
      ]},
    ],
  },
  {
    section: TYPES,
    title: L("Sets: unique members", "Set: สมาชิกที่ไม่ซ้ำ"),
    blocks: [
      { p: L(
        "A **set** is an unordered collection of unique strings. Adding the same member twice has no effect. Sets answer two kinds of questions very well: 'is X in the group?' and 'what do these groups have in common?'. Typical uses are tags, likes, the users online right now, and removing duplicates.",
        "**set** คือกลุ่มของ string ที่ไม่ซ้ำกันและไม่มีลำดับ การเพิ่มสมาชิกเดิมสองครั้งไม่มีผลอะไร set ตอบคำถามสองแบบได้ดีมาก: 'X อยู่ในกลุ่มไหม?' และ 'กลุ่มเหล่านี้มีอะไรร่วมกัน?' ตัวอย่างการใช้งานคือ tag, การกดไลก์, ผู้ใช้ที่ออนไลน์อยู่ตอนนี้ และการตัดรายการซ้ำ",
      )},
      { h: L("Adding and checking members", "การเพิ่มและเช็กสมาชิก") },
      { p: L(
        "`SADD` replies with how many members were **actually added**. A member that was already there counts as 0, which is a handy way to detect 'first time'. `SISMEMBER` replies `1` or `0`, and it is O(1): equally fast with ten members or ten million.",
        "`SADD` ตอบว่าเพิ่มสมาชิกไป **จริงๆ** กี่ตัว สมาชิกที่มีอยู่แล้วนับเป็น 0 จึงใช้ตรวจว่า 'เป็นครั้งแรกไหม' ได้สะดวก `SISMEMBER` ตอบ `1` หรือ `0` และเป็น O(1) คือเร็วเท่ากันไม่ว่าจะมีสมาชิกสิบตัวหรือสิบล้านตัว",
      )},
      { code: `redis> SADD post:9:likes 42 7         # user 42 and user 7 like post 9
(integer) 2
redis> SADD post:9:likes 42            # 42 is already in → nothing added
(integer) 0
redis> SADD post:9:likes 13
(integer) 1
redis> SISMEMBER post:9:likes 42       # does user 42 like it?
(integer) 1
redis> SISMEMBER post:9:likes 99
(integer) 0
redis> SMISMEMBER post:9:likes 42 99   # check several at once
1) (integer) 1
2) (integer) 0
redis> SCARD post:9:likes              # how many members (the like count)
(integer) 3
redis> SMEMBERS post:9:likes           # all members, in no particular order
1) "7"
2) "13"
3) "42"
redis> SREM post:9:likes 13            # unlike
(integer) 1`, lang: "text" },
      { tip: L(
        "Use the `SADD` reply to make an action happen only once. For example, award a badge only when `SADD badges:42 first-post` returns `1`. Because `SADD` is atomic, two requests at the same time cannot both get `1`.",
        "ใช้คำตอบของ `SADD` เพื่อให้การกระทำเกิดแค่ครั้งเดียว เช่น ให้ badge เฉพาะเมื่อ `SADD badges:42 first-post` คืน `1` เพราะ `SADD` เป็น atomic request สองตัวที่มาพร้อมกันจึงไม่มีทางได้ `1` ทั้งคู่",
      )},
      { h: L("Set operations: intersection, union, difference", "การดำเนินการของ set: ส่วนร่วม ส่วนรวม ผลต่าง") },
      { p: L(
        "Redis can combine sets on the server, so you don't have to download them and compare in your code. **Intersection** (`SINTER`) is members found in all sets. **Union** (`SUNION`) is members found in any set. **Difference** (`SDIFF`) is members of the first set that are not in the others.",
        "Redis รวม set บน server ได้ จึงไม่ต้องดาวน์โหลดมาเปรียบเทียบในโค้ดเอง **ส่วนร่วม (intersection)** (`SINTER`) คือสมาชิกที่อยู่ในทุก set **ส่วนรวม (union)** (`SUNION`) คือสมาชิกที่อยู่ใน set ใดก็ได้ **ผลต่าง (difference)** (`SDIFF`) คือสมาชิกของ set แรกที่ไม่อยู่ใน set อื่น",
      )},
      { code: `user:1:friends = { bob, carol, dave }
user:2:friends = {      carol, dave, erin }

            ┌───────────┬─────────────┬───────────┐
            │   bob     │ carol, dave │   erin    │
            └───────────┴─────────────┴───────────┘
             only user 1     both        only user 2
             = SDIFF         = SINTER`, lang: "text" },
      { code: `redis> SADD user:1:friends bob carol dave
(integer) 3
redis> SADD user:2:friends carol dave erin
(integer) 3
redis> SINTER user:1:friends user:2:friends    # mutual friends
1) "carol"
2) "dave"
redis> SUNION user:1:friends user:2:friends    # everyone (order may differ)
1) "erin"
2) "dave"
3) "carol"
4) "bob"
redis> SDIFF user:1:friends user:2:friends     # friends of 1 but not of 2
1) "bob"`, lang: "text" },
      { h: L("Random members", "สมาชิกแบบสุ่ม") },
      { code: `redis> SRANDMEMBER user:2:friends 2     # 2 random members, set unchanged
1) "carol"
2) "erin"
redis> SPOP user:1:friends              # remove and return a random member
"dave"`, lang: "text" },
      { p: L(
        "`SPOP` is useful for random draws, for example picking a raffle winner who must not win twice. Your results will be different because they are random.",
        "`SPOP` มีประโยชน์กับการสุ่ม เช่นจับรางวัลผู้โชคดีที่ห้ามได้ซ้ำ ผลลัพธ์ในเครื่องเราจะต่างออกไปเพราะเป็นการสุ่ม",
      )},
      { warn: L(
        "Sets have **no order**, so never rely on the order `SMEMBERS` returns. And like `KEYS`, `SMEMBERS` on a set with millions of members returns all of them at once. Use `SSCAN` to read a big set in batches, and `SCARD` if you only need the count.",
        "set **ไม่มีลำดับ** อย่าพึ่งลำดับที่ `SMEMBERS` คืนมา และเหมือนกับ `KEYS` คือ `SMEMBERS` กับ set ที่มีสมาชิกเป็นล้านจะคืนทั้งหมดในครั้งเดียว ใช้ `SSCAN` เพื่ออ่าน set ใหญ่ทีละชุด และใช้ `SCARD` ถ้าต้องการแค่จำนวน",
      )},
      { summary: [
        L("A set holds unique, unordered strings; `SADD` returns how many were new.", "set เก็บ string ที่ไม่ซ้ำและไม่มีลำดับ `SADD` คืนจำนวนที่เป็นสมาชิกใหม่"),
        L("`SISMEMBER` is O(1); `SCARD` counts members.", "`SISMEMBER` เป็น O(1) และ `SCARD` นับจำนวนสมาชิก"),
        L("`SINTER` / `SUNION` / `SDIFF` combine sets on the server.", "`SINTER` / `SUNION` / `SDIFF` รวม set บน server"),
        L("Use `SSCAN` instead of `SMEMBERS` for big sets.", "ใช้ `SSCAN` แทน `SMEMBERS` กับ set ใหญ่"),
      ]},
    ],
  },
  {
    section: TYPES,
    title: L("Sorted sets: leaderboards and time windows", "Sorted set: leaderboard และช่วงเวลา"),
    blocks: [
      { p: L(
        "A **sorted set** (often called a ZSET, which is why its commands start with `Z`) is like a set, but every member also has a number called its **score**. Redis keeps members ordered by score at all times. Adding or updating is O(log n), which stays fast even with millions of members. This one type powers leaderboards, 'top N' lists, time windows, rate limiters and delayed job schedulers.",
        "**sorted set** (มักเรียกว่า ZSET ซึ่งเป็นเหตุผลที่คำสั่งขึ้นต้นด้วย `Z`) เหมือน set แต่สมาชิกแต่ละตัวมีตัวเลขเรียกว่า **score** ด้วย Redis เรียงสมาชิกตาม score ไว้ตลอดเวลา การเพิ่มหรืออัปเดตเป็น O(log n) ซึ่งยังเร็วแม้มีสมาชิกเป็นล้าน ชนิดนี้ชนิดเดียวใช้สร้าง leaderboard, รายการ 'top N', ช่วงเวลา, ตัวจำกัด rate และตัวจัดตารางงานที่ตั้งเวลาไว้",
      )},
      { code: `key: leaderboard (sorted set)      kept ordered by score, low → high

  rank (ZRANK)   member   score    rank (ZREVRANK)
      0          carol      900          2
      1          bob       1250          1
      2          ada       1600          0     ← top player`, lang: "text" },
      { h: L("Adding and updating scores", "การเพิ่มและอัปเดต score") },
      { p: L(
        "`ZADD key score member [score member ...]` adds members. Like `SADD`, the reply counts only **new** members; changing the score of an existing member counts as 0. `ZINCRBY` adds to a score and returns the new score as a string. `ZSCORE` reads one score.",
        "`ZADD key score member [score member ...]` เพิ่มสมาชิก เหมือน `SADD` คือคำตอบนับเฉพาะสมาชิก **ใหม่** การเปลี่ยน score ของสมาชิกที่มีอยู่นับเป็น 0 `ZINCRBY` บวกเพิ่มให้ score แล้วคืน score ใหม่เป็น string ส่วน `ZSCORE` อ่าน score ของสมาชิกหนึ่งตัว",
      )},
      { code: `redis> ZADD leaderboard 1500 ada 1200 bob 900 carol
(integer) 3
redis> ZADD leaderboard 1600 ada        # ada exists → score updated, 0 new
(integer) 0
redis> ZINCRBY leaderboard 50 bob       # bob scored 50 points
"1250"
redis> ZSCORE leaderboard bob
"1250"
redis> ZSCORE leaderboard zed           # not a member
(nil)
redis> ZCARD leaderboard                # number of members
(integer) 3`, lang: "text" },
      { h: L("Reading by rank", "การอ่านตามอันดับ") },
      { p: L(
        "`ZRANGE key start stop` reads by position, lowest score first, with the same inclusive, negative-friendly indexes as lists. Add `REV` for highest first and `WITHSCORES` to get the scores too; the reply then alternates member, score. The older command `ZREVRANGE` does the same as `ZRANGE ... REV` and you will see it in many tutorials.",
        "`ZRANGE key start stop` อ่านตามตำแหน่ง เริ่มจาก score น้อยสุด ใช้ index แบบรวมปลายทั้งสองและใช้ค่าติดลบได้เหมือน list ใส่ `REV` เพื่อเริ่มจากมากสุด และใส่ `WITHSCORES` เพื่อได้ score ด้วย คำตอบจะสลับกันระหว่างสมาชิกกับ score คำสั่งเก่า `ZREVRANGE` ทำงานเหมือน `ZRANGE ... REV` และจะเห็นในบทเรียนหลายแห่ง",
      )},
      { code: `redis> ZRANGE leaderboard 0 1 REV WITHSCORES    # top 2
1) "ada"
2) "1600"
3) "bob"
4) "1250"
redis> ZREVRANGE leaderboard 0 9 WITHSCORES     # top 10, older syntax
1) "ada"
2) "1600"
3) "bob"
4) "1250"
5) "carol"
6) "900"
redis> ZRANK leaderboard ada                    # 0-based, lowest first
(integer) 2
redis> ZREVRANK leaderboard ada                 # 0-based, highest first
(integer) 0`, lang: "text" },
      { tip: L(
        "To show 'you are number 1', use `ZREVRANK` and **add 1**, because ranks start at 0. Members with the same score are ordered alphabetically by member name, so ties are always stable.",
        "ถ้าจะแสดงว่า 'คุณอยู่อันดับ 1' ให้ใช้ `ZREVRANK` แล้ว **บวก 1** เพราะอันดับเริ่มที่ 0 สมาชิกที่มี score เท่ากันจะเรียงตามชื่อตามตัวอักษร ลำดับของคนที่คะแนนเท่ากันจึงคงที่เสมอ",
      )},
      { h: L("Reading by score", "การอ่านตาม score") },
      { p: L(
        "`ZRANGE key min max BYSCORE` returns members whose score is between `min` and `max`. Use `-inf` and `+inf` for 'no limit'. `ZCOUNT` counts them without returning them. `ZREMRANGEBYSCORE` deletes them. These three commands are the heart of every time-window pattern.",
        "`ZRANGE key min max BYSCORE` คืนสมาชิกที่ score อยู่ระหว่าง `min` ถึง `max` ใช้ `-inf` และ `+inf` แทน 'ไม่จำกัด' `ZCOUNT` นับจำนวนโดยไม่คืนสมาชิก `ZREMRANGEBYSCORE` ลบสมาชิกในช่วงนั้น สามคำสั่งนี้คือหัวใจของรูปแบบช่วงเวลาทุกแบบ",
      )},
      { code: `redis> ZRANGE leaderboard 1000 1300 BYSCORE WITHSCORES
1) "bob"
2) "1250"
redis> ZCOUNT leaderboard 1000 +inf        # how many have 1000 or more
(integer) 2
redis> ZREM leaderboard carol
(integer) 1`, lang: "text" },
      { h: L("Conditional updates: NX, GT, CH", "การอัปเดตแบบมีเงื่อนไข: NX, GT, CH") },
      { p: L(
        "For a 'best score' leaderboard you only want to update when the new score is higher. `ZADD ... GT` does exactly that. `NX` only adds new members and never updates. `CH` changes the reply to count changed members as well as new ones, so you can tell whether anything happened.",
        "สำหรับ leaderboard แบบ 'คะแนนดีที่สุด' เราต้องการอัปเดตเฉพาะเมื่อคะแนนใหม่สูงกว่า `ZADD ... GT` ทำแบบนั้นพอดี `NX` เพิ่มเฉพาะสมาชิกใหม่และไม่อัปเดตเลย `CH` เปลี่ยนคำตอบให้นับสมาชิกที่เปลี่ยนด้วยนอกจากสมาชิกใหม่ จึงรู้ได้ว่ามีอะไรเกิดขึ้นไหม",
      )},
      { code: `redis> ZADD leaderboard NX 2000 ada        # ada exists → ignored
(integer) 0
redis> ZADD leaderboard GT 1000 ada        # 1000 < 1600 → ignored
(integer) 0
redis> ZADD leaderboard GT CH 1700 ada     # higher → updated, CH counts it
(integer) 1`, lang: "text" },
      { h: L("Time windows: the score is a timestamp", "ช่วงเวลา: ให้ score เป็น timestamp") },
      { p: L(
        "A **Unix timestamp** is the number of seconds (or milliseconds) since 1 January 1970. If you use it as the score, the sorted set becomes a timeline. 'Everything in the last 60 seconds' becomes a score range. Old entries are removed with `ZREMRANGEBYSCORE`. We will use this for a sliding-window rate limiter later.",
        "**Unix timestamp** คือจำนวนวินาที (หรือมิลลิวินาที) นับจากวันที่ 1 มกราคม 1970 ถ้าใช้เป็น score sorted set จะกลายเป็นเส้นเวลา 'ทุกอย่างใน 60 วินาทีล่าสุด' ก็คือช่วงของ score และลบรายการเก่าด้วย `ZREMRANGEBYSCORE` เราจะใช้วิธีนี้ทำตัวจำกัด rate แบบ sliding window ในบทหลัง",
      )},
      { code: `# a delayed-job scheduler: score = the time the job should run
ZADD scheduled 1798761600 "send-reminder:42"
ZADD scheduled 1798765200 "send-reminder:43"

# a worker, every second: which jobs are due now (now = 1798762000)?
ZRANGE scheduled -inf 1798762000 BYSCORE      # → "send-reminder:42"
ZREM scheduled "send-reminder:42"             # claim it (reply 1 = we got it)`, lang: "text" },
      { warn: L(
        "When several workers poll the same schedule, two may read the same due job. Only process a job if your `ZREM` returned `1`; a `0` means another worker already took it. `ZREM` is atomic, so exactly one worker wins.",
        "ถ้า worker หลายตัวดึงตารางเดียวกัน อาจมีสองตัวอ่านได้งานเดียวกัน ให้ทำงานนั้นเฉพาะเมื่อ `ZREM` ของเราคืน `1` ถ้าได้ `0` แปลว่า worker อื่นเอาไปแล้ว `ZREM` เป็น atomic จึงมี worker ชนะแค่ตัวเดียวพอดี",
      )},
      { summary: [
        L("A sorted set keeps unique members ordered by a numeric score; updates are O(log n).", "sorted set เก็บสมาชิกไม่ซ้ำเรียงตาม score ที่เป็นตัวเลข การอัปเดตเป็น O(log n)"),
        L("`ZADD` counts new members; `ZINCRBY` returns the new score.", "`ZADD` นับสมาชิกใหม่ `ZINCRBY` คืน score ใหม่"),
        L("`ZRANGE ... REV WITHSCORES` for top N; `ZREVRANK` + 1 for 'my position'.", "`ZRANGE ... REV WITHSCORES` สำหรับ top N และ `ZREVRANK` + 1 สำหรับ 'อันดับของฉัน'"),
        L("`BYSCORE`, `ZCOUNT`, `ZREMRANGEBYSCORE` work on score ranges; timestamps as scores give time windows.", "`BYSCORE`, `ZCOUNT`, `ZREMRANGEBYSCORE` ทำงานกับช่วง score และใช้ timestamp เป็น score จะได้ช่วงเวลา"),
      ]},
    ],
  },
  {
    section: TYPES,
    title: L("Streams, bitmaps & HyperLogLog", "Stream, bitmap และ HyperLogLog"),
    blocks: [
      { p: L(
        "Three more types solve specialised problems. A **stream** is an append-only log of events that stays stored. A **bitmap** stores one yes/no bit per user in very little memory. A **HyperLogLog** counts unique things approximately, using a fixed 12 KB no matter how many there are. This lesson introduces all three; consumer groups for streams get a full lesson later.",
        "มีอีกสามชนิดที่แก้ปัญหาเฉพาะทาง **stream** คือ log ของ event ที่เขียนต่อท้ายอย่างเดียวและถูกเก็บไว้ **bitmap** เก็บค่าใช่/ไม่ใช่ 1 bit ต่อผู้ใช้หนึ่งคนโดยใช้ memory น้อยมาก **HyperLogLog** นับจำนวนสิ่งที่ไม่ซ้ำแบบประมาณ โดยใช้ memory คงที่ 12 KB ไม่ว่าจะมีกี่ตัว บทนี้แนะนำทั้งสามชนิด ส่วน consumer group ของ stream จะมีบทเต็มในภายหลัง",
      )},
      { h: L("Streams: an append-only log", "Stream: log ที่เขียนต่อท้ายอย่างเดียว") },
      { p: L(
        "Each stream entry has an **ID** and a small set of field-value pairs, like a mini hash. `XADD` appends an entry and returns its ID. With `*`, Redis generates the ID for you in the form `<milliseconds>-<sequence>`, for example `1700000000000-0`. The time part makes IDs always increase, so the stream is ordered by time.",
        "รายการใน stream แต่ละตัวมี **ID** และคู่ field-value ชุดเล็กๆ เหมือน hash ขนาดจิ๋ว `XADD` เพิ่มรายการต่อท้ายและคืน ID ของมัน ถ้าใช้ `*` Redis จะสร้าง ID ให้ในรูปแบบ `<มิลลิวินาที>-<ลำดับ>` เช่น `1700000000000-0` ส่วนที่เป็นเวลาทำให้ ID เพิ่มขึ้นเสมอ stream จึงเรียงตามเวลา",
      )},
      { code: `redis> XADD orders * id 11 total 99          # * = generate the ID
"1797028626845-0"
redis> XLEN orders
(integer) 3
redis> XRANGE orders - +                     # - = smallest ID, + = largest
1) 1) "1700000000000-0"
   2) 1) "id"
      2) "9"
      3) "total"
      4) "450"
2) 1) "1700000000001-0"
   2) 1) "id"
      2) "10"
      3) "total"
      4) "120"
3) 1) "1797028626845-0"
   2) 1) "id"
      2) "11"
      3) "total"
      4) "99"`, lang: "text" },
      { p: L(
        "Read the nested reply from the outside in: it is a list of entries, and each entry is a pair of (ID, list of field-value). Unlike a list, reading a stream does **not** remove entries. Many readers can read the same stream, each remembering the last ID it saw.",
        "อ่านคำตอบที่ซ้อนกันจากนอกเข้าใน: มันคือรายการของ entry และแต่ละ entry คือคู่ของ (ID, รายการ field-value) ต่างจาก list ตรงที่การอ่าน stream **ไม่** ลบรายการออก ผู้อ่านหลายตัวอ่าน stream เดียวกันได้ โดยแต่ละตัวจำ ID สุดท้ายที่ตัวเองเห็นไว้",
      )},
      { code: `XREAD COUNT 10 STREAMS orders 0                 # everything after ID 0
XREAD BLOCK 5000 STREAMS orders $               # wait up to 5 s for NEW entries
XADD logs MAXLEN ~ 1000 * level info msg "hi"   # keep about the last 1000 entries`, lang: "text" },
      { warn: L(
        "A stream grows forever unless you trim it. Use `MAXLEN ~ N` on `XADD` (or `XTRIM`) to cap its size. The `~` means 'about N', which lets Redis trim efficiently in whole blocks.",
        "stream จะโตไปเรื่อยๆ ถ้าไม่ตัดทิ้ง ใช้ `MAXLEN ~ N` กับ `XADD` (หรือ `XTRIM`) เพื่อจำกัดขนาด `~` แปลว่า 'ประมาณ N' ซึ่งทำให้ Redis ตัดได้อย่างมีประสิทธิภาพทีละก้อน",
      )},
      { h: L("Bitmaps: one bit per user", "Bitmap: 1 bit ต่อผู้ใช้หนึ่งคน") },
      { p: L(
        "A bitmap is a string treated as a long row of bits (0 or 1). `SETBIT key offset 1` turns on the bit at position `offset` and replies with the **old** bit. If user IDs are numbers, the user ID can be the offset. One key per day then answers 'did user 42 log in today?' and 'how many users logged in today?'.",
        "bitmap คือ string ที่ถูกมองเป็นแถวยาวของ bit (0 หรือ 1) `SETBIT key offset 1` เปิด bit ที่ตำแหน่ง `offset` และตอบด้วย bit **เดิม** ถ้า ID ผู้ใช้เป็นตัวเลข ก็ใช้ ID เป็น offset ได้เลย key หนึ่งตัวต่อวันจะตอบได้ว่า 'วันนี้ user 42 login ไหม?' และ 'วันนี้มีผู้ใช้ login กี่คน?'",
      )},
      { code: `redis> SETBIT login:2026-12-12 42 1     # user 42 logged in (old bit was 0)
(integer) 0
redis> SETBIT login:2026-12-12 7 1
(integer) 0
redis> GETBIT login:2026-12-12 42
(integer) 1
redis> GETBIT login:2026-12-12 5        # user 5 did not
(integer) 0
redis> BITCOUNT login:2026-12-12        # daily active users
(integer) 2`, lang: "text" },
      { p: L(
        "The memory saving is large. One million users need one million bits, which is 1,000,000 / 8 = 125,000 bytes, about **122 KB** per day. A set of one million user IDs would take many megabytes.",
        "ประหยัด memory ได้มาก ผู้ใช้หนึ่งล้านคนใช้หนึ่งล้าน bit เท่ากับ 1,000,000 / 8 = 125,000 byte หรือประมาณ **122 KB** ต่อวัน ถ้าเป็น set ที่เก็บ ID หนึ่งล้านตัวจะใช้หลาย MB",
      )},
      { h: L("HyperLogLog: approximate unique counts", "HyperLogLog: นับจำนวนที่ไม่ซ้ำแบบประมาณ") },
      { p: L(
        "Sometimes you only need 'how many unique visitors today?', not the list of who they were. A **HyperLogLog** answers that with a standard error of about 0.81%, using at most 12 KB per key, even for billions of items. `PFADD` replies `1` if the estimate changed and `0` if not. `PFCOUNT` returns the estimate.",
        "บางครั้งเราต้องการแค่ 'วันนี้มีผู้เข้าชมไม่ซ้ำกี่คน?' ไม่ต้องรู้ว่าใครบ้าง **HyperLogLog** ตอบได้โดยมีความคลาดเคลื่อนมาตรฐานประมาณ 0.81% และใช้ไม่เกิน 12 KB ต่อ key แม้จะมีเป็นพันล้านรายการ `PFADD` ตอบ `1` ถ้าค่าประมาณเปลี่ยน และ `0` ถ้าไม่เปลี่ยน `PFCOUNT` คืนค่าประมาณ",
      )},
      { code: `redis> PFADD visitors:today ada bob carol
(integer) 1
redis> PFADD visitors:today ada          # seen before → estimate unchanged
(integer) 0
redis> PFCOUNT visitors:today
(integer) 3`, lang: "text" },
      { tip: L(
        "Choosing a counter for unique things: need the exact list of members → **set**. IDs are small integers and you need yes/no per ID → **bitmap**. Only need an approximate count of a huge number of items → **HyperLogLog**.",
        "การเลือกตัวนับสิ่งที่ไม่ซ้ำ: ต้องการรายชื่อสมาชิกแบบแน่นอน → **set** ID เป็นจำนวนเต็มเล็กๆ และต้องการใช่/ไม่ใช่ต่อ ID → **bitmap** ต้องการแค่จำนวนโดยประมาณของสิ่งที่มีปริมาณมหาศาล → **HyperLogLog**",
      )},
      { summary: [
        L("A stream is a stored, time-ordered log; `XADD` returns IDs like `ms-seq`; reading does not remove.", "stream คือ log ที่ถูกเก็บและเรียงตามเวลา `XADD` คืน ID แบบ `ms-seq` และการอ่านไม่ลบรายการ"),
        L("Trim streams with `MAXLEN ~ N`.", "ตัด stream ด้วย `MAXLEN ~ N`"),
        L("Bitmaps: `SETBIT`/`GETBIT`/`BITCOUNT`, about 122 KB per million users.", "bitmap: `SETBIT`/`GETBIT`/`BITCOUNT` ใช้ประมาณ 122 KB ต่อผู้ใช้ล้านคน"),
        L("HyperLogLog: `PFADD`/`PFCOUNT`, about 0.81% error in at most 12 KB.", "HyperLogLog: `PFADD`/`PFCOUNT` คลาดเคลื่อนประมาณ 0.81% ใช้ไม่เกิน 12 KB"),
      ]},
    ],
  },
  {
    section: PATTERNS,
    title: L("Caching patterns", "รูปแบบการทำ cache"),
    blocks: [
      { p: L(
        "The most common reason to add Redis is caching: keep a copy of expensive results (database queries, API calls, rendered pages) in memory so most requests never reach the slow system. Caching sounds simple, but it has well-known failure modes, and interviewers expect you to name them. This lesson covers the standard pattern step by step, how to keep the cache correct when data changes, and the problems to watch for.",
        "เหตุผลที่พบบ่อยที่สุดในการเพิ่ม Redis คือทำ cache: เก็บสำเนาของผลลัพธ์ที่คำนวณแพง (query database, เรียก API, หน้าเว็บที่ render แล้ว) ไว้ใน memory request ส่วนใหญ่จึงไม่ต้องไปถึงระบบที่ช้า การทำ cache ฟังดูง่าย แต่มีรูปแบบความล้มเหลวที่รู้จักกันดี และผู้สัมภาษณ์คาดหวังให้เราบอกชื่อได้ บทนี้สอนรูปแบบมาตรฐานทีละขั้น วิธีทำให้ cache ถูกต้องเมื่อข้อมูลเปลี่ยน และปัญหาที่ต้องระวัง",
      )},
      { h: L("Words you need", "คำศัพท์ที่ต้องรู้") },
      { list: [
        L("**Cache hit:** the value was in the cache; we skip the database.", "**Cache hit:** เจอค่าใน cache จึงข้าม database ไปได้"),
        L("**Cache miss:** the value was not in the cache; we must load it from the database.", "**Cache miss:** ไม่เจอค่าใน cache ต้องไปโหลดจาก database"),
        L("**Hit ratio:** hits divided by all reads. 95% means only 1 request in 20 reaches the database.", "**Hit ratio:** จำนวน hit หารด้วยการอ่านทั้งหมด 95% แปลว่ามีแค่ 1 ใน 20 request ที่ไปถึง database"),
        L("**Stale data:** a cached copy that is older than the real data in the database.", "**Stale data:** สำเนาใน cache ที่เก่ากว่าข้อมูลจริงใน database"),
        L("**Invalidation:** removing or replacing a cached value because the real data changed.", "**Invalidation:** การลบหรือแทนค่าใน cache เพราะข้อมูลจริงเปลี่ยน"),
      ]},
      { h: L("Cache-aside, step by step", "Cache-aside ทีละขั้น") },
      { p: L(
        "**Cache-aside** (also called lazy loading) is the default pattern. The application talks to both the cache and the database, and the cache is filled only when something is actually read.",
        "**Cache-aside** (หรือ lazy loading) คือรูปแบบมาตรฐาน แอปคุยกับทั้ง cache และ database และ cache จะถูกเติมเฉพาะเมื่อมีการอ่านจริงเท่านั้น",
      )},
      { code: `           1. GET user:42
   app ───────────────────────► Redis
    │   ◄── "{...}"  → HIT: return it, done
    │   ◄── (nil)    → MISS:
    │
    │      2. SELECT * FROM users WHERE id = 42
    ├─────────────────────────────► Database
    │   ◄── row
    │
    │      3. SET user:42 "{...}" EX 300
    └─────────────────────────────► Redis   (next reads will hit)`, lang: "text" },
      { code: `async function getUser(id: string) {
  const key = \`user:\${id}\`;
  const hit = await redis.get(key);                            // 1. try the cache
  if (hit !== null) return JSON.parse(hit);                    //    hit

  const user = await db.user.findUnique({ where: { id } });    // 2. miss → database
  await redis.set(key, JSON.stringify(user), { EX: 300 });     // 3. store for 5 minutes
  return user;
}`, lang: "ts" },
      { p: L(
        "Redis stores strings, so objects are turned into JSON text with `JSON.stringify` before storing, and back into objects with `JSON.parse` after reading. The TTL is a safety net: even if invalidation is forgotten somewhere, a stale value disappears by itself after at most 5 minutes.",
        "Redis เก็บ string จึงต้องแปลง object เป็นข้อความ JSON ด้วย `JSON.stringify` ก่อนเก็บ และแปลงกลับเป็น object ด้วย `JSON.parse` หลังอ่าน TTL เป็นตาข่ายรองรับ แม้จะลืมลบ cache ที่ไหนสักแห่ง ค่าที่เก่าแล้วก็จะหายไปเองภายในไม่เกิน 5 นาที",
      )},
      { h: L("Choosing a TTL", "การเลือก TTL") },
      { list: [
        L("**Short (seconds):** data that changes often and where staleness hurts, like stock levels or prices.", "**สั้น (หลักวินาที):** ข้อมูลที่เปลี่ยนบ่อยและข้อมูลเก่าสร้างปัญหา เช่นจำนวนสต็อกหรือราคา"),
        L("**Medium (minutes):** user profiles, product pages, search results.", "**กลาง (หลักนาที):** โปรไฟล์ผู้ใช้, หน้าสินค้า, ผลการค้นหา"),
        L("**Long (hours):** data that almost never changes, like a list of countries.", "**ยาว (หลักชั่วโมง):** ข้อมูลที่แทบไม่เปลี่ยน เช่นรายชื่อประเทศ"),
        L("Ask: 'how old may this data be before a user notices or is harmed?' That answer is your TTL.", "ถามตัวเองว่า 'ข้อมูลนี้เก่าได้นานแค่ไหนก่อนผู้ใช้จะสังเกตหรือได้รับผลเสีย?' คำตอบนั้นคือ TTL"),
      ]},
      { h: L("Invalidating on write", "การลบ cache เมื่อเขียน") },
      { p: L(
        "When the data changes, first update the database, then **delete** the cache key rather than trying to update it. The next read will miss and load fresh data. Patching the cached copy is risky: two concurrent writers can apply their changes to the cache in a different order than to the database, leaving the cache wrong until the TTL expires.",
        "เมื่อข้อมูลเปลี่ยน ให้อัปเดต database ก่อน แล้วจึง **ลบ** key ใน cache แทนที่จะพยายามแก้ค่า การอ่านครั้งถัดไปจะ miss แล้วโหลดข้อมูลใหม่ การแก้สำเนาใน cache นั้นเสี่ยง เพราะผู้เขียนสองคนที่ทำพร้อมกันอาจแก้ cache คนละลำดับกับ database ทำให้ cache ผิดจนกว่า TTL จะหมด",
      )},
      { code: `async function updateUser(id: string, data: Partial<User>) {
  await db.user.update({ where: { id }, data });   // 1. the database is the truth
  await redis.del(\`user:\${id}\`);                   // 2. invalidate; the next read refills it
}`, lang: "ts" },
      { code: `Why "delete" is safer than "update the cache":

writer A: DB plan = "pro"
writer B: DB plan = "free"          ← database ends with "free"
writer B: cache plan = "free"
writer A: cache plan = "pro"        ← cache ends with "pro"   WRONG for 5 min

With DEL, both writers just delete; the next read loads "free".`, lang: "text" },
      { warn: L(
        "Delete the cache **after** the database write succeeds, not before. If you delete first, another request can read the old row from the database in between and put the old value straight back into the cache.",
        "ลบ cache **หลัง** เขียน database สำเร็จ ไม่ใช่ก่อน ถ้าลบก่อน request อื่นอาจอ่านแถวเก่าจาก database ในช่วงนั้น แล้วใส่ค่าเก่ากลับเข้า cache ทันที",
      )},
      { h: L("Other write strategies", "กลยุทธ์การเขียนแบบอื่น") },
      { list: [
        L("**Write-through:** every write goes to the database and the cache together, so the cache is always warm. Writes get slower, and you may cache data nobody reads.", "**Write-through:** ทุกการเขียนไปที่ database และ cache พร้อมกัน cache จึงพร้อมใช้เสมอ แต่การเขียนช้าลง และอาจ cache ข้อมูลที่ไม่มีใครอ่าน"),
        L("**Write-behind (write-back):** write to the cache only, and a background job flushes to the database later in batches. Writes are very fast, but if Redis dies before flushing, the data is lost.", "**Write-behind (write-back):** เขียนลง cache อย่างเดียว แล้วงานเบื้องหลังค่อย flush ลง database เป็นชุดทีหลัง การเขียนเร็วมาก แต่ถ้า Redis ล่มก่อน flush ข้อมูลจะหาย"),
      ]},
      { h: L("Caching 'not found'", "การ cache ผลลัพธ์ 'ไม่พบ'") },
      { p: L(
        "If someone keeps requesting `user:999999` which does not exist, every request misses the cache and hits the database. This is called **cache penetration**, and attackers can use it on purpose. The fix is to cache the empty result too, with a short TTL, using a special marker value.",
        "ถ้ามีคนขอ `user:999999` ที่ไม่มีอยู่จริงซ้ำๆ ทุก request จะ miss cache และวิ่งเข้า database เรียกว่า **cache penetration** และผู้โจมตีอาจทำแบบนี้โดยตั้งใจ วิธีแก้คือ cache ผลลัพธ์ว่างไว้ด้วย พร้อม TTL สั้นๆ โดยใช้ค่าพิเศษเป็นเครื่องหมาย",
      )},
      { code: `const hit = await redis.get(key);
if (hit === "__none__") return null;                 // cached "not found"
if (hit !== null) return JSON.parse(hit);

const user = await db.user.findUnique({ where: { id } });
if (!user) {
  await redis.set(key, "__none__", { EX: 60 });      // remember the miss briefly
  return null;
}`, lang: "ts" },
      { h: L("Cache stampede", "Cache stampede") },
      { p: L(
        "A very popular key expires. In the next millisecond, thousands of requests miss at the same time and all query the database together, which can take it down. This is a **cache stampede** (also called a thundering herd). There are three common fixes, and they can be combined.",
        "key ที่ใช้บ่อยมากหมดอายุ ในมิลลิวินาทีถัดมา request นับพันตัว miss พร้อมกันและ query database พร้อมกัน จนอาจทำให้มันล่ม นี่คือ **cache stampede** (หรือ thundering herd) วิธีแก้ที่นิยมมีสามแบบ และใช้ร่วมกันได้",
      )},
      { code: `time ──────────────────────────────────────────►
        key expires
            │
 req 1 ─────┼─ miss ─► DB ┐
 req 2 ─────┼─ miss ─► DB ├─ 1000 identical queries at once
 ...        │             │
 req 1000 ──┼─ miss ─► DB ┘`, lang: "text" },
      { list: [
        L("**1. Rebuild lock:** only the request that wins `SET lock:<key> 1 NX EX 10` reloads from the database. The others wait briefly and try the cache again (or serve the old value).", "**1. Lock สำหรับสร้างค่าใหม่:** เฉพาะ request ที่ชนะ `SET lock:<key> 1 NX EX 10` เท่านั้นที่โหลดจาก database ตัวอื่นรอสักครู่แล้วลองอ่าน cache ใหม่ (หรือใช้ค่าเก่าไปก่อน)"),
        L("**2. TTL jitter:** add a small random number to each TTL, so keys written at the same time do not all expire at the same time.", "**2. สุ่ม TTL (jitter):** บวกตัวเลขสุ่มเล็กน้อยให้ TTL แต่ละตัว key ที่เขียนพร้อมกันจะได้ไม่หมดอายุพร้อมกันหมด"),
        L("**3. Early refresh:** refresh very hot keys in the background shortly before they expire, so they never actually go missing.", "**3. Refresh ล่วงหน้า:** refresh key ที่ใช้บ่อยมากในเบื้องหลังก่อนหมดอายุเล็กน้อย มันจึงไม่เคยหายไปจริงๆ"),
      ]},
      { code: `async function getHot(key: string, load: () => Promise<unknown>) {
  const hit = await redis.get(key);
  if (hit !== null) return JSON.parse(hit);

  // only one request rebuilds
  const gotLock = await redis.set(\`lock:\${key}\`, "1", { NX: true, EX: 10 });
  if (gotLock === "OK") {
    const value = await load();
    const ttl = 300 + Math.floor(Math.random() * 60);       // jitter: 300–359 s
    await redis.set(key, JSON.stringify(value), { EX: ttl });
    await redis.del(\`lock:\${key}\`);
    return value;
  }
  await new Promise((r) => setTimeout(r, 50));              // others: wait a bit, retry
  return getHot(key, load);
}`, lang: "ts" },
      { tip: L(
        "In production, give the retry loop a limit. If the lock holder crashes, the `EX 10` on the lock makes sure another request can take over after 10 seconds.",
        "บน production ให้จำกัดจำนวนครั้งของการ retry ด้วย ถ้าผู้ถือ lock crash `EX 10` บน lock จะทำให้ request อื่นรับช่วงต่อได้หลัง 10 วินาที",
      )},
      { summary: [
        L("Cache-aside: read the cache → on a miss, load from the database and `SET ... EX`.", "cache-aside: อ่าน cache → ถ้า miss ให้โหลดจาก database แล้ว `SET ... EX`"),
        L("Pick a TTL by how stale the data may be; always set one.", "เลือก TTL ตามว่าข้อมูลเก่าได้แค่ไหน และตั้งไว้เสมอ"),
        L("On writes: update the database, then `DEL` the key; don't patch the cache.", "ตอนเขียน: อัปเดต database แล้ว `DEL` key อย่าแก้ค่าใน cache"),
        L("Write-through keeps the cache warm; write-behind is fast but can lose data.", "write-through ทำให้ cache พร้อมเสมอ write-behind เร็วแต่ข้อมูลอาจหาย"),
        L("Cache 'not found' briefly; prevent stampedes with a rebuild lock, TTL jitter or early refresh.", "cache ผล 'ไม่พบ' ไว้สั้นๆ และป้องกัน stampede ด้วย lock สร้างค่าใหม่, สุ่ม TTL หรือ refresh ล่วงหน้า"),
      ]},
    ],
  },
  {
    section: PATTERNS,
    title: L("Memory limits & eviction", "ขีดจำกัด memory และ eviction"),
    blocks: [
      { p: L(
        "RAM is finite. Sooner or later a busy cache fills it. What Redis does at that moment is your choice, and the wrong choice either crashes your app with errors or silently deletes data you needed. This lesson explains `maxmemory`, the eviction policies, and how to tell **expired** keys from **evicted** ones.",
        "RAM มีจำกัด ไม่ช้าก็เร็ว cache ที่งานยุ่งจะใช้จนเต็ม สิ่งที่ Redis ทำในตอนนั้นเราเป็นคนเลือก และถ้าเลือกผิด แอปจะพังเพราะ error หรือข้อมูลที่ต้องใช้จะถูกลบไปเงียบๆ บทนี้อธิบาย `maxmemory`, นโยบาย eviction และวิธีแยก key ที่ **หมดอายุ (expired)** ออกจาก key ที่ **ถูกไล่ออก (evicted)**",
      )},
      { h: L("maxmemory", "maxmemory") },
      { p: L(
        "`maxmemory` is the most memory Redis may use for data. On 64-bit systems the default is `0`, which means **no limit**: Redis keeps growing until the operating system runs out of RAM and kills it. Always set a limit in production, below the machine's RAM, leaving room for the operating system and for persistence (which can temporarily need extra memory).",
        "`maxmemory` คือปริมาณ memory สูงสุดที่ Redis ใช้เก็บข้อมูลได้ บนระบบ 64-bit ค่าเริ่มต้นคือ `0` ซึ่งแปลว่า **ไม่จำกัด** Redis จะโตไปเรื่อยๆ จนระบบปฏิบัติการ RAM หมดแล้ว kill มันทิ้ง บน production ให้ตั้งขีดจำกัดไว้เสมอ ต่ำกว่า RAM ของเครื่อง โดยเหลือที่ให้ระบบปฏิบัติการและ persistence (ซึ่งบางครั้งต้องใช้ memory เพิ่มชั่วคราว)",
      )},
      { code: `redis> CONFIG GET maxmemory
1) "maxmemory"
2) "0"                                 # no limit (the default)
redis> CONFIG SET maxmemory 2gb
OK
redis> CONFIG GET maxmemory-policy
1) "maxmemory-policy"
2) "noeviction"                        # the default policy

# or in redis.conf:
maxmemory 2gb
maxmemory-policy allkeys-lru`, lang: "text" },
      { h: L("Eviction policies", "นโยบาย eviction") },
      { p: L(
        "**Eviction** means Redis deletes some keys by itself to make room for new writes. The policy decides **which keys are candidates** (all keys, or only keys with a TTL, called 'volatile') and **how to pick** among them. **LRU** (least recently used) removes keys that have not been read for the longest time. **LFU** (least frequently used) removes keys that are read the least often.",
        "**Eviction** คือการที่ Redis ลบ key บางตัวเองเพื่อหาที่ให้การเขียนใหม่ นโยบายเป็นตัวกำหนดว่า **key ไหนเป็นตัวเลือก** (ทุก key หรือเฉพาะ key ที่มี TTL ซึ่งเรียกว่า 'volatile') และ **เลือกอย่างไร** **LRU** (least recently used) ลบ key ที่ไม่ได้ถูกอ่านนานที่สุด **LFU** (least frequently used) ลบ key ที่ถูกอ่านน้อยครั้งที่สุด",
      )},
      { code: `policy            candidates           how it picks
────────────────  ───────────────────  ─────────────────────────
noeviction        none                 refuse writes with an OOM error
allkeys-lru       every key            least recently used
allkeys-lfu       every key            least frequently used
allkeys-random    every key            random
volatile-lru      keys with a TTL      least recently used
volatile-lfu      keys with a TTL      least frequently used
volatile-random   keys with a TTL      random
volatile-ttl      keys with a TTL      shortest time left first`, lang: "text" },
      { p: L(
        "With `noeviction`, once memory is full, every write fails with this error, while reads still work:",
        "ถ้าใช้ `noeviction` เมื่อ memory เต็ม การเขียนทุกครั้งจะล้มเหลวด้วย error นี้ ส่วนการอ่านยังทำได้:",
      )},
      { code: `redis> SET newkey v
(error) OOM command not allowed when used memory > 'maxmemory'.`, lang: "text" },
      { h: L("Which policy should I choose?", "ควรเลือกนโยบายไหน?") },
      { list: [
        L("**Pure cache** (everything can be rebuilt from the database): `allkeys-lru`, or `allkeys-lfu` if a small set of keys is very popular.", "**cache ล้วน** (ทุกอย่างสร้างใหม่จาก database ได้): `allkeys-lru` หรือ `allkeys-lfu` ถ้ามี key กลุ่มเล็กที่ถูกใช้บ่อยมาก"),
        L("**Cache plus important data** (sessions without TTL, queues): `volatile-lru`, and make sure every cache key has a TTL and important keys do not.", "**cache ปนกับข้อมูลสำคัญ** (session ที่ไม่มี TTL, คิว): `volatile-lru` และต้องแน่ใจว่า key ที่เป็น cache ทุกตัวมี TTL ส่วน key สำคัญไม่มี"),
        L("**Primary data that must never disappear** (queues, locks, counters you can't rebuild): `noeviction`, plus monitoring so you add memory before it fills.", "**ข้อมูลหลักที่ห้ามหาย** (คิว, lock, ตัวนับที่สร้างใหม่ไม่ได้): `noeviction` พร้อมระบบเฝ้าดู เพื่อเพิ่ม memory ก่อนเต็ม"),
      ]},
      { warn: L(
        "With a `volatile-*` policy, if **no** key has a TTL, there is nothing to evict, and Redis behaves like `noeviction` and starts returning OOM errors. A common surprise when someone forgets the `EX` on cache writes.",
        "ถ้าใช้นโยบาย `volatile-*` แล้ว **ไม่มี** key ไหนมี TTL เลย ก็ไม่มีอะไรให้ไล่ออก Redis จะทำตัวเหมือน `noeviction` และเริ่มตอบ OOM error เป็นเรื่องน่าตกใจที่เจอบ่อยเมื่อมีคนลืมใส่ `EX` ตอนเขียน cache",
      )},
      { h: L("Approximate LRU", "LRU แบบประมาณ") },
      { p: L(
        "Redis does not keep a perfect 'least recently used' ordering of all keys, because that would cost memory. Instead it samples a few keys (5 by default, `maxmemory-samples`) and evicts the best candidate among them. The result is very close to true LRU at a tiny cost. Your Redis version may list a few extra policies in the `CONFIG SET` error message; the eight above are the classic ones.",
        "Redis ไม่ได้เก็บลำดับ 'ใช้ล่าสุดน้อยที่สุด' ของทุก key แบบสมบูรณ์ เพราะจะเปลือง memory แต่จะสุ่มดู key จำนวนหนึ่ง (ค่าเริ่มต้น 5 ตัว ตั้งที่ `maxmemory-samples`) แล้วไล่ตัวที่เหมาะที่สุดในกลุ่มนั้นออก ผลลัพธ์ใกล้เคียง LRU จริงมากโดยแทบไม่มีต้นทุน Redis บางเวอร์ชันอาจมีนโยบายเพิ่มอีกเล็กน้อยในข้อความ error ของ `CONFIG SET` แต่แปดตัวข้างบนคือชุดคลาสสิก",
      )},
      { h: L("Expired vs evicted", "Expired กับ evicted") },
      { p: L(
        "Both remove keys, but for different reasons. **Expired** keys reached the end of the TTL you chose; that is normal. **Evicted** keys were removed early because memory was full; a rising count means your cache is too small. `INFO stats` shows both counters.",
        "ทั้งสองแบบลบ key เหมือนกัน แต่เหตุผลต่างกัน key ที่ **expired** หมดอายุตาม TTL ที่เราเลือก ซึ่งเป็นเรื่องปกติ key ที่ **evicted** ถูกลบก่อนเวลาเพราะ memory เต็ม ถ้าตัวเลขนี้เพิ่มขึ้นเรื่อยๆ แปลว่า cache เล็กเกินไป `INFO stats` แสดงตัวนับทั้งสองตัว",
      )},
      { code: `redis> INFO stats              # relevant lines only; your numbers will differ
expired_keys:1520
evicted_keys:12
keyspace_hits:98231
keyspace_misses:4120           # hit ratio = 98231 / (98231 + 4120) ≈ 96%

redis> INFO memory             # used_memory_human, maxmemory_human, ...
redis> MEMORY USAGE user:1     # bytes used by one key
(integer) 32`, lang: "text" },
      { summary: [
        L("Default `maxmemory` is 0 (no limit); always set one in production.", "ค่าเริ่มต้น `maxmemory` คือ 0 (ไม่จำกัด) บน production ต้องตั้งเสมอ"),
        L("`noeviction` (default) rejects writes with an OOM error when full.", "`noeviction` (ค่าเริ่มต้น) ปฏิเสธการเขียนด้วย OOM error เมื่อเต็ม"),
        L("Pure cache → `allkeys-lru`/`allkeys-lfu`; mixed data → `volatile-*` with TTLs on cache keys.", "cache ล้วน → `allkeys-lru`/`allkeys-lfu` ข้อมูลปนกัน → `volatile-*` พร้อม TTL บน key ที่เป็น cache"),
        L("Watch `evicted_keys` and the hit ratio in `INFO stats`.", "เฝ้าดู `evicted_keys` และ hit ratio ใน `INFO stats`"),
      ]},
    ],
  },
  {
    section: PATTERNS,
    title: L("Transactions: MULTI, EXEC, WATCH", "Transaction: MULTI, EXEC, WATCH"),
    blocks: [
      { p: L(
        "Each Redis command is atomic on its own. Trouble starts when you need **several** commands to act as one, like 'move 100 from Ada's balance to Bob's'. Between your commands, another client can sneak in. Redis transactions work quite differently from SQL transactions, and the differences are a favourite interview topic. This lesson goes through them carefully, with the real replies.",
        "แต่ละคำสั่งของ Redis เป็น atomic ในตัวมันเอง ปัญหาเริ่มเมื่อต้องการให้ **หลาย** คำสั่งทำงานเป็นหนึ่งเดียว เช่น 'ย้ายเงิน 100 จากยอดของ Ada ไปให้ Bob' ระหว่างคำสั่งของเรา client อื่นอาจแทรกเข้ามาได้ transaction ของ Redis ทำงานต่างจาก transaction ของ SQL ค่อนข้างมาก และความต่างนี้เป็นหัวข้อสัมภาษณ์ยอดนิยม บทนี้ไล่ดูอย่างละเอียดพร้อมคำตอบจริง",
      )},
      { h: L("MULTI queues, EXEC runs", "MULTI เข้าคิว, EXEC รัน") },
      { p: L(
        "`MULTI` starts a transaction. After it, each command you send is **not run yet**; Redis replies `QUEUED` and puts it in a queue. `EXEC` then runs the whole queue in order, with no command from any other client in between, and replies with a list holding each command's result. `DISCARD` throws the queue away instead.",
        "`MULTI` เริ่ม transaction หลังจากนั้นทุกคำสั่งที่ส่งไป **ยังไม่ถูกรัน** Redis จะตอบ `QUEUED` และเก็บไว้ในคิว จากนั้น `EXEC` จะรันคิวทั้งหมดตามลำดับ โดยไม่มีคำสั่งจาก client อื่นแทรกเลย และตอบเป็นรายการที่มีผลของแต่ละคำสั่ง ส่วน `DISCARD` คือทิ้งคิวทั้งหมดแทน",
      )},
      { code: `redis> SET stock:left 10
OK
redis> MULTI
OK
redis> INCR stock:sold
QUEUED                      # not run yet
redis> DECR stock:left
QUEUED
redis> EXEC                 # run both, back to back
1) (integer) 1
2) (integer) 9

redis> MULTI
OK
redis> SET a 1
QUEUED
redis> DISCARD              # cancel: nothing runs
OK`, lang: "text" },
      { p: L(
        "This gives **isolation**: no other client ever sees the state between `INCR` and `DECR`. It does **not** give you the other things a SQL transaction gives you, as the next two examples show.",
        "สิ่งนี้ให้ **isolation**: ไม่มี client อื่นเห็นสถานะระหว่าง `INCR` กับ `DECR` เลย แต่ **ไม่ได้** ให้สิ่งอื่นๆ ที่ transaction ของ SQL ให้ ดังสองตัวอย่างถัดไป",
      )},
      { h: L("No rollback", "ไม่มี rollback") },
      { p: L(
        "If a queued command fails while running (a **runtime error**, such as `INCR` on text), Redis reports the error for that command and **still runs the others**. Nothing is undone. Look at the `EXEC` reply: the first item is an error, the second is `OK`.",
        "ถ้าคำสั่งในคิวล้มเหลวตอนรัน (**runtime error** เช่น `INCR` กับข้อความ) Redis จะรายงาน error ของคำสั่งนั้น และ **ยังรันคำสั่งอื่นต่อ** ไม่มีอะไรถูกย้อนกลับ ดูคำตอบของ `EXEC`: รายการแรกเป็น error รายการที่สองเป็น `OK`",
      )},
      { code: `redis> SET name ada
OK
redis> MULTI
OK
redis> INCR name                 # will fail when run: "ada" is not a number
QUEUED
redis> SET other 1
QUEUED
redis> EXEC
1) (error) ERR value is not an integer or out of range
2) OK                            # this still happened!
redis> GET other
"1"`, lang: "text" },
      { p: L(
        "A different case: if a command is wrong **before** running (wrong number of arguments, unknown command), Redis notices while queuing, and `EXEC` refuses to run anything:",
        "อีกกรณีหนึ่ง: ถ้าคำสั่งผิด **ตั้งแต่ก่อนรัน** (จำนวน argument ผิด, ไม่รู้จักคำสั่ง) Redis จะรู้ตั้งแต่ตอนเข้าคิว และ `EXEC` จะไม่ยอมรันอะไรเลย:",
      )},
      { code: `redis> MULTI
OK
redis> INCR                      # missing the key name
(error) ERR wrong number of arguments for 'incr' command
redis> SET a 1
QUEUED
redis> EXEC
(error) EXECABORT Transaction discarded because of previous errors.
redis> GET a
(nil)                            # nothing ran`, lang: "text" },
      { warn: L(
        "Inside `MULTI` you cannot use a value you read to decide what to do next. A `GET` inside the transaction just replies `QUEUED`; its real value only arrives in the `EXEC` reply, when it is too late to change the plan. For 'read, decide, write' you need `WATCH` or a Lua script.",
        "ภายใน `MULTI` เราใช้ค่าที่อ่านมาตัดสินใจขั้นต่อไปไม่ได้ `GET` ภายใน transaction จะตอบแค่ `QUEUED` ค่าจริงมาพร้อมคำตอบของ `EXEC` ซึ่งสายเกินไปที่จะเปลี่ยนแผนแล้ว ถ้าต้องการ 'อ่าน ตัดสินใจ แล้วเขียน' ต้องใช้ `WATCH` หรือ Lua script",
      )},
      { h: L("WATCH: optimistic locking", "WATCH: optimistic locking") },
      { p: L(
        "**Optimistic locking** means: don't block anyone; just detect if someone changed the data while you were working, and retry if so. In Redis you `WATCH` a key, read it, decide in your code, then send `MULTI` ... `EXEC`. If any other client modified the watched key after your `WATCH`, `EXEC` runs nothing and replies `(nil)`. You then start again from `WATCH`.",
        "**Optimistic locking** แปลว่า: ไม่ block ใคร แค่ตรวจว่ามีคนแก้ข้อมูลระหว่างที่เราทำงานอยู่ไหม ถ้ามีก็ทำใหม่ ใน Redis เรา `WATCH` key อ่านค่า ตัดสินใจในโค้ด แล้วส่ง `MULTI` ... `EXEC` ถ้ามี client อื่นแก้ key ที่ watch ไว้หลัง `WATCH` ของเรา `EXEC` จะไม่รันอะไรเลยและตอบ `(nil)` จากนั้นเราก็เริ่มใหม่จาก `WATCH`",
      )},
      { code: `client A                                   client B
────────────────────────────────────────   ─────────────────────
WATCH balance:42           → OK
GET balance:42             → "400"
(app decides: 400 ≥ 100, ok to pay)
MULTI                      → OK
DECRBY balance:42 100      → QUEUED
                                           SET balance:42 50 → OK
EXEC                       → (nil)    ← cancelled: balance changed
(app retries from WATCH and now sees 50)`, lang: "text" },
      { p: L(
        "When nobody interferes, the same steps succeed and `EXEC` returns the results as usual. Here is a retry loop in Python with `redis-py`, where `WatchError` is raised when `EXEC` was cancelled:",
        "ถ้าไม่มีใครแทรก ขั้นตอนเดียวกันจะสำเร็จ และ `EXEC` คืนผลตามปกติ นี่คือ loop สำหรับ retry ใน Python ด้วย `redis-py` ซึ่งจะ raise `WatchError` เมื่อ `EXEC` ถูกยกเลิก:",
      )},
      { code: `import redis

r = redis.Redis(decode_responses=True)

def pay(user_id: int, amount: int) -> bool:
    key = f"balance:{user_id}"
    with r.pipeline() as pipe:
        while True:
            try:
                pipe.watch(key)                    # 1. WATCH
                balance = int(pipe.get(key) or 0)  # 2. read (runs immediately)
                if balance < amount:
                    pipe.unwatch()
                    return False                   #    not enough money
                pipe.multi()                       # 3. MULTI
                pipe.decrby(key, amount)
                pipe.execute()                     # 4. EXEC
                return True
            except redis.WatchError:
                continue                           # someone changed it → retry`, lang: "py" },
      { tip: L(
        "`WATCH` works well when conflicts are rare. If many clients fight over the same key, they keep cancelling each other and retrying. In that case a Lua script (next lesson) is simpler and faster, because it never needs a retry.",
        "`WATCH` ใช้ได้ดีเมื่อการชนกันเกิดไม่บ่อย ถ้า client จำนวนมากแย่ง key เดียวกัน พวกมันจะยกเลิกกันไปมาและ retry ไม่จบ กรณีนั้น Lua script (บทถัดไป) จะง่ายและเร็วกว่า เพราะไม่ต้อง retry เลย",
      )},
      { summary: [
        L("`MULTI` queues commands (`QUEUED`); `EXEC` runs them back to back and returns all results.", "`MULTI` เก็บคำสั่งเข้าคิว (`QUEUED`) `EXEC` รันต่อกันโดยไม่มีอะไรแทรกและคืนผลทั้งหมด"),
        L("Runtime errors do not roll back the other commands.", "runtime error ไม่ย้อนกลับคำสั่งอื่น"),
        L("Errors while queuing make `EXEC` abort with `EXECABORT`.", "error ตอนเข้าคิวทำให้ `EXEC` ยกเลิกด้วย `EXECABORT`"),
        L("`WATCH` + `MULTI`/`EXEC`: `EXEC` returns `(nil)` if a watched key changed; retry.", "`WATCH` + `MULTI`/`EXEC`: `EXEC` คืน `(nil)` ถ้า key ที่ watch ไว้เปลี่ยน แล้วให้ retry"),
      ]},
    ],
  },
  {
    section: PATTERNS,
    title: L("Lua scripts", "Lua script"),
    blocks: [
      { p: L(
        "A **Lua script** is a small program you send to Redis. Redis runs the whole script **atomically**: no other client's command can run until it finishes. Unlike `MULTI`, the script can read a value, use `if` on it, and then decide what to write. That makes Lua the standard tool for 'read, decide, write' logic such as safe lock release, rate limiting and stock reservation.",
        "**Lua script** คือโปรแกรมเล็กๆ ที่เราส่งไปให้ Redis Redis รันทั้ง script แบบ **atomic** ไม่มีคำสั่งของ client อื่นรันได้จนกว่าจะเสร็จ ต่างจาก `MULTI` ตรงที่ script อ่านค่า ใช้ `if` กับค่านั้น แล้วตัดสินใจว่าจะเขียนอะไรได้ Lua จึงเป็นเครื่องมือมาตรฐานสำหรับ logic แบบ 'อ่าน ตัดสินใจ เขียน' เช่นการปล่อย lock อย่างปลอดภัย, การจำกัด rate และการจองสต็อก",
      )},
      { h: L("EVAL: script, keys and arguments", "EVAL: script, key และ argument") },
      { p: L(
        "The command is `EVAL script numkeys key1 key2 ... arg1 arg2 ...`. The number `numkeys` tells Redis how many of the following words are **key names**. Inside the script they appear in the table `KEYS`, and the remaining words appear in `ARGV`. Lua tables start at index **1**, not 0. Inside the script, `redis.call(...)` runs a normal Redis command.",
        "รูปแบบคำสั่งคือ `EVAL script numkeys key1 key2 ... arg1 arg2 ...` ตัวเลข `numkeys` บอก Redis ว่าคำที่ตามมากี่คำเป็น **ชื่อ key** ภายใน script จะอยู่ใน table `KEYS` ส่วนคำที่เหลืออยู่ใน `ARGV` table ของ Lua เริ่มที่ index **1** ไม่ใช่ 0 ภายใน script ใช้ `redis.call(...)` เพื่อรันคำสั่ง Redis ปกติ",
      )},
      { code: `EVAL "return {KEYS[1], ARGV[1]}" 1 mykey hello
        └──── script ────────────┘ │  │     └─ ARGV[1]
                                   │  └─ KEYS[1]
                                   └─ numkeys = 1`, lang: "text" },
      { code: `redis> EVAL "return redis.call('INCR', KEYS[1])" 1 counter
(integer) 1
redis> EVAL "return {KEYS[1], ARGV[1]}" 1 mykey hello
1) "mykey"
2) "hello"`, lang: "text" },
      { warn: L(
        "Always pass key names through `KEYS`, never build them inside the script from strings. Redis Cluster uses the `KEYS` list to know which server must run the script. Hard-coded key names break in a cluster.",
        "ส่งชื่อ key ผ่าน `KEYS` เสมอ อย่าสร้างชื่อ key ภายใน script จาก string Redis Cluster ใช้รายการ `KEYS` เพื่อรู้ว่า server ไหนต้องรัน script ชื่อ key ที่เขียนตายตัวในโค้ดจะพังเมื่อใช้ cluster",
      )},
      { h: L("Example: reserve stock only if available", "ตัวอย่าง: จองสต็อกเฉพาะเมื่อยังมีของ") },
      { p: L(
        "Here is the problem from the transactions lesson, solved in one atomic step. The script reads the stock, returns `-1` if it is empty, and otherwise decrements it. `tonumber` converts the string from Redis to a Lua number, and `or \"0\"` handles a missing key, because `GET` on a missing key gives `false` inside Lua.",
        "นี่คือปัญหาจากบท transaction ที่แก้ได้ในขั้นตอนเดียวแบบ atomic script อ่านจำนวนสต็อก คืน `-1` ถ้าหมด ไม่งั้นก็ลดลงหนึ่ง `tonumber` แปลง string จาก Redis เป็นตัวเลขของ Lua และ `or \"0\"` จัดการกรณีไม่มี key เพราะ `GET` กับ key ที่ไม่มีจะได้ `false` ภายใน Lua",
      )},
      { code: `-- reserve.lua    KEYS[1] = stock key
local left = tonumber(redis.call("GET", KEYS[1]) or "0")
if left <= 0 then
  return -1                          -- sold out
end
return redis.call("DECR", KEYS[1])   -- new stock level`, lang: "text" },
      { code: `redis> SET stock:sku1 2
OK
redis> EVAL "<reserve.lua>" 1 stock:sku1
(integer) 1                          # reserved, 1 left
redis> EVAL "<reserve.lua>" 1 stock:sku1
(integer) 0                          # reserved, 0 left
redis> EVAL "<reserve.lua>" 1 stock:sku1
(integer) -1                         # sold out, stock unchanged`, lang: "text" },
      { h: L("Load once, call by SHA", "โหลดครั้งเดียว เรียกด้วย SHA") },
      { p: L(
        "Sending the full script text every time wastes bandwidth. `SCRIPT LOAD` stores the script and returns its **SHA1** hash (a fingerprint of the text). After that, `EVALSHA <sha> numkeys ...` runs it. Client libraries do this for you automatically: they try `EVALSHA` and fall back to `EVAL` if the server replies `NOSCRIPT` (for example after a restart).",
        "การส่งข้อความ script เต็มๆ ทุกครั้งเปลือง bandwidth `SCRIPT LOAD` เก็บ script ไว้และคืน hash แบบ **SHA1** (ลายนิ้วมือของข้อความ) หลังจากนั้นใช้ `EVALSHA <sha> numkeys ...` เพื่อรัน client library ทำให้อัตโนมัติ: ลอง `EVALSHA` ก่อน ถ้า server ตอบ `NOSCRIPT` (เช่นหลัง restart) ก็ถอยไปใช้ `EVAL`",
      )},
      { code: `redis> SCRIPT LOAD "return redis.call('GET', KEYS[1])"
"d1ad8397c172dc0a63e271f0c4c4250ca8d5d1fb"
redis> EVALSHA d1ad8397c172dc0a63e271f0c4c4250ca8d5d1fb 1 stock:sku1
"0"`, lang: "text" },
      { h: L("How Lua values come back", "ค่าจาก Lua กลับมาเป็นอะไร") },
      { p: L(
        "Lua and Redis have different types, so return values are converted. The surprising rule: a Lua number becomes a Redis **integer**, and the decimal part is cut off. Return decimals as strings.",
        "Lua กับ Redis มีชนิดข้อมูลต่างกัน ค่าที่ return จึงถูกแปลง กฎที่น่าแปลกใจคือ ตัวเลขของ Lua จะกลายเป็น **integer** ของ Redis และส่วนทศนิยมจะถูกตัดทิ้ง ถ้าต้องการทศนิยมให้ return เป็น string",
      )},
      { code: `redis> EVAL "return 3.7" 0
(integer) 3                  # decimal part dropped!
redis> EVAL "return '3.7'" 0
"3.7"                        # return decimals as strings
redis> EVAL "return true" 0
(integer) 1
redis> EVAL "return false" 0
(nil)
redis> EVAL "return nil" 0
(nil)`, lang: "text" },
      { warn: L(
        "A script blocks the whole server while it runs, exactly like a slow command. Keep scripts short: no loops over millions of items, no waiting. A long script makes every other client wait.",
        "script จะ block ทั้ง server ระหว่างที่รัน เหมือนกับคำสั่งที่ช้า ให้ script สั้นเข้าไว้: ไม่วนลูปกับข้อมูลเป็นล้าน ไม่รออะไร script ที่ยาวทำให้ client อื่นทุกตัวต้องรอ",
      )},
      { tip: L(
        "Redis 7 added **functions** (`FUNCTION LOAD`, `FCALL`), which are named Lua libraries stored on the server and kept across restarts. For a few small scripts, `EVAL`/`EVALSHA` through your client library is still the simplest choice.",
        "Redis 7 เพิ่ม **function** (`FUNCTION LOAD`, `FCALL`) ซึ่งเป็น library Lua ที่มีชื่อ เก็บไว้บน server และอยู่ข้ามการ restart ได้ ถ้ามีแค่ script เล็กๆ ไม่กี่ตัว การใช้ `EVAL`/`EVALSHA` ผ่าน client library ยังเป็นทางที่ง่ายที่สุด",
      )},
      { summary: [
        L("Lua scripts run atomically and can branch on values they read.", "Lua script รันแบบ atomic และใช้ if กับค่าที่อ่านได้"),
        L("`EVAL script numkeys keys... args...`; use `KEYS[1]`, `ARGV[1]` (1-based).", "`EVAL script numkeys keys... args...` ใช้ `KEYS[1]`, `ARGV[1]` (เริ่มที่ 1)"),
        L("Pass every key through `KEYS` so it works in Cluster.", "ส่งทุก key ผ่าน `KEYS` เพื่อให้ใช้กับ Cluster ได้"),
        L("`SCRIPT LOAD` + `EVALSHA` avoid resending; numbers come back as integers.", "`SCRIPT LOAD` + `EVALSHA` ไม่ต้องส่ง script ซ้ำ และตัวเลขกลับมาเป็น integer"),
        L("Keep scripts short; they block the server.", "ให้ script สั้น เพราะมัน block server"),
      ]},
    ],
  },
  {
    section: PATTERNS,
    title: L("Distributed locks", "Distributed lock"),
    blocks: [
      { p: L(
        "Your app runs on several servers. Some jobs must not run twice at the same time: charging a card, sending a daily report, rebuilding a cache entry. A **distributed lock** is a lock that all servers can see, and Redis is a popular place to keep it. The idea is simple, but the details are where bugs hide. This lesson builds the lock step by step and then explains its limits honestly.",
        "แอปของเรารันบนหลาย server งานบางอย่างห้ามทำซ้ำพร้อมกัน เช่น ตัดเงินจากบัตร, ส่งรายงานประจำวัน, สร้าง cache ใหม่ **distributed lock** คือ lock ที่ทุก server มองเห็นได้ และ Redis เป็นที่นิยมสำหรับเก็บมัน แนวคิดง่าย แต่บั๊กซ่อนอยู่ในรายละเอียด บทนี้สร้าง lock ทีละขั้น แล้วอธิบายข้อจำกัดของมันอย่างตรงไปตรงมา",
      )},
      { h: L("Step 1: acquire with SET NX PX", "ขั้นที่ 1: ขอ lock ด้วย SET NX PX") },
      { p: L(
        "To take the lock, set a key only if it does not exist (`NX`), with an expiry (`PX` in milliseconds). The reply tells you whether you won: `OK` means you hold the lock, `(nil)` means someone else does. The expiry matters: if the holder crashes, the lock frees itself instead of blocking everyone forever.",
        "การขอ lock คือ set key เฉพาะเมื่อยังไม่มี (`NX`) พร้อมเวลาหมดอายุ (`PX` เป็นมิลลิวินาที) คำตอบบอกว่าเราชนะไหม `OK` แปลว่าเราถือ lock อยู่ `(nil)` แปลว่าคนอื่นถืออยู่ เวลาหมดอายุสำคัญมาก ถ้าผู้ถือ crash lock จะปล่อยตัวเอง แทนที่จะ block ทุกคนตลอดไป",
      )},
      { code: `redis> SET lock:order:9 "tok-abc" NX PX 30000     # server 1
OK                                               # got it
redis> SET lock:order:9 "tok-xyz" NX PX 30000     # server 2
(nil)                                            # busy, try later`, lang: "text" },
      { warn: L(
        "Do not use `SETNX` followed by a separate `EXPIRE`. If the process crashes between the two commands, the lock has no expiry and stays forever. `SET ... NX PX` does both in one atomic command.",
        "อย่าใช้ `SETNX` แล้วตามด้วย `EXPIRE` แยกกัน ถ้า process crash ระหว่างสองคำสั่ง lock จะไม่มีเวลาหมดอายุและค้างอยู่ตลอดไป `SET ... NX PX` ทำทั้งสองอย่างในคำสั่ง atomic เดียว",
      )},
      { h: L("Step 2: why the value must be a random token", "ขั้นที่ 2: ทำไมค่าต้องเป็น token แบบสุ่ม") },
      { p: L(
        "To release the lock you might just `DEL` it. But consider this timeline, where server 1 is slower than the lock's lifetime:",
        "การปล่อย lock อาจทำแค่ `DEL` แต่ลองดูลำดับเหตุการณ์นี้ ที่ server 1 ทำงานช้ากว่าอายุของ lock:",
      )},
      { code: `t=0s    server 1: SET lock NX PX 30000 → OK       (holds lock)
t=0-35s server 1: busy... (slow query, GC pause)
t=30s   lock expires automatically
t=31s   server 2: SET lock NX PX 30000 → OK       (now server 2 holds it)
t=35s   server 1: DEL lock                         ← deletes SERVER 2's lock!
t=36s   server 3: SET lock NX PX 30000 → OK       (2 and 3 both "hold" it)`, lang: "text" },
      { p: L(
        "The fix: each holder stores a **random token** (a unique value, such as a UUID) as the lock's value, and only deletes the lock if the value is still its own token. The check and the delete must happen atomically, otherwise the lock could change hands between them. So we use a Lua script.",
        "วิธีแก้: ผู้ถือแต่ละคนเก็บ **token แบบสุ่ม** (ค่าที่ไม่ซ้ำใคร เช่น UUID) เป็นค่าของ lock และลบ lock เฉพาะเมื่อค่านั้นยังเป็น token ของตัวเอง การเช็กกับการลบต้องเกิดแบบ atomic ไม่งั้น lock อาจเปลี่ยนมือระหว่างสองขั้นตอนนั้นได้ จึงต้องใช้ Lua script",
      )},
      { h: L("Step 3: safe release with Lua", "ขั้นที่ 3: ปล่อย lock อย่างปลอดภัยด้วย Lua") },
      { code: `-- release.lua    KEYS[1] = lock key, ARGV[1] = my token
if redis.call("GET", KEYS[1]) == ARGV[1] then
  return redis.call("DEL", KEYS[1])   -- 1: released
end
return 0                              -- 0: not mine (expired or taken)`, lang: "text" },
      { code: `redis> SET lock:order:9 "tok-abc" NX PX 30000
OK
redis> EVAL "<release.lua>" 1 lock:order:9 wrong-token
(integer) 0                     # not our token → lock left alone
redis> EVAL "<release.lua>" 1 lock:order:9 tok-abc
(integer) 1                     # ours → deleted`, lang: "text" },
      { h: L("Step 4: extending a lock for long jobs", "ขั้นที่ 4: ต่ออายุ lock สำหรับงานที่ใช้เวลานาน") },
      { p: L(
        "If a job may take longer than the TTL, the holder can **extend** the lock while working, again only if it still owns it. The pattern is the same compare-then-act script, with `PEXPIRE` instead of `DEL`. Call it every few seconds from the worker.",
        "ถ้างานอาจใช้เวลานานกว่า TTL ผู้ถือสามารถ **ต่ออายุ** lock ระหว่างทำงานได้ โดยต้องยังเป็นเจ้าของอยู่เช่นกัน รูปแบบคือ script เช็กก่อนแล้วค่อยทำแบบเดิม แต่ใช้ `PEXPIRE` แทน `DEL` ให้ worker เรียกทุกๆ ไม่กี่วินาที",
      )},
      { code: `-- extend.lua   KEYS[1] = lock, ARGV[1] = token, ARGV[2] = new TTL in ms
if redis.call("GET", KEYS[1]) == ARGV[1] then
  return redis.call("PEXPIRE", KEYS[1], ARGV[2])   -- 1: extended
end
return 0`, lang: "text" },
      { h: L("The full lock in Node.js", "lock เต็มรูปแบบใน Node.js") },
      { code: `import { randomUUID } from "node:crypto";

const RELEASE = \`if redis.call("GET", KEYS[1]) == ARGV[1] then
  return redis.call("DEL", KEYS[1]) end return 0\`;

async function withLock(name: string, ttlMs: number, work: () => Promise<void>) {
  const key = \`lock:\${name}\`;
  const token = randomUUID();
  const ok = await redis.set(key, token, { NX: true, PX: ttlMs });
  if (ok !== "OK") return false;               // someone else holds it
  try {
    await work();
    return true;
  } finally {
    await redis.eval(RELEASE, { keys: [key], arguments: [token] });
  }
}`, lang: "ts" },
      { h: L("The limits of a Redis lock", "ข้อจำกัดของ lock บน Redis") },
      { list: [
        L("**Pauses:** if the holder freezes longer than the TTL (garbage collection, a slow network), the lock expires and a second holder starts. The first one does not know and continues. The token only stops it from deleting the new lock; it cannot stop it from doing the work.", "**การหยุดค้าง:** ถ้าผู้ถือค้างนานกว่า TTL (garbage collection, network ช้า) lock จะหมดอายุและผู้ถือคนที่สองเริ่มทำงาน คนแรกไม่รู้ตัวและทำต่อ token ช่วยแค่ไม่ให้มันลบ lock ใหม่ แต่หยุดมันไม่ให้ทำงานไม่ได้"),
        L("**Failover:** replication is asynchronous. If the primary crashes right after granting a lock, and a replica that never received it is promoted, a second client can take the 'same' lock.", "**Failover:** replication เป็นแบบ asynchronous ถ้า primary ล่มทันทีหลังให้ lock และ replica ที่ยังไม่ได้รับข้อมูลนั้นถูกเลื่อนขึ้นมาแทน client คนที่สองจะขอ lock 'เดียวกัน' ได้"),
        L("**Redlock**, an algorithm that takes the lock on a majority of several independent Redis servers, reduces the failover problem but does not solve the pause problem, and experts still debate how safe it is.", "**Redlock** คือ algorithm ที่ขอ lock จาก Redis อิสระหลายตัวให้ได้เสียงข้างมาก ช่วยลดปัญหา failover แต่ไม่แก้ปัญหาการหยุดค้าง และผู้เชี่ยวชาญยังถกเถียงกันว่าปลอดภัยแค่ไหน"),
      ]},
      { p: L(
        "The usual extra protection is a **fencing token**: a number that grows each time the lock is granted (for example from `INCR fence:order:9`). The holder sends this number with every write to the database, and the database rejects writes that carry a smaller number than the last one it saw. A paused old holder then cannot overwrite the new holder's work.",
        "การป้องกันเพิ่มที่นิยมคือ **fencing token**: ตัวเลขที่เพิ่มขึ้นทุกครั้งที่มีการให้ lock (เช่นจาก `INCR fence:order:9`) ผู้ถือส่งตัวเลขนี้ไปกับทุกการเขียนลง database และ database จะปฏิเสธการเขียนที่มีตัวเลขน้อยกว่าครั้งล่าสุดที่เคยเห็น ผู้ถือเก่าที่ค้างไปจึงเขียนทับงานของผู้ถือใหม่ไม่ได้",
      )},
      { tip: L(
        "Use a Redis lock for **efficiency**: to avoid doing the same work twice, where a rare double run is annoying but harmless. When a double run would be a real bug (charging money twice), also protect the data itself: a unique constraint in the database, an idempotency key, or a fencing token.",
        "ใช้ lock บน Redis เพื่อ **ประสิทธิภาพ** คือเลี่ยงการทำงานเดิมซ้ำ ในกรณีที่ถ้าบางครั้งเกิดซ้ำก็แค่น่ารำคาญแต่ไม่เสียหาย ถ้าการทำซ้ำเป็นบั๊กจริง (ตัดเงินสองครั้ง) ให้ปกป้องที่ตัวข้อมูลด้วย: unique constraint ใน database, idempotency key หรือ fencing token",
      )},
      { summary: [
        L("Acquire: `SET lock:x <token> NX PX <ms>`; `OK` = yours, `(nil)` = busy.", "ขอ lock: `SET lock:x <token> NX PX <ms>` ได้ `OK` = ของเรา `(nil)` = มีคนถืออยู่"),
        L("Never `SETNX` + `EXPIRE` as two commands.", "ห้ามใช้ `SETNX` + `EXPIRE` เป็นสองคำสั่ง"),
        L("Release and extend with Lua compare-then-act on your random token.", "ปล่อยและต่ออายุ lock ด้วย Lua ที่เช็ก token สุ่มของเราก่อนทำ"),
        L("Pauses and failover can still give two holders; use fencing tokens or database constraints for correctness.", "การค้างและ failover ยังทำให้มีผู้ถือสองคนได้ ถ้าต้องการความถูกต้องให้ใช้ fencing token หรือ constraint ใน database"),
      ]},
    ],
  },
  {
    section: PATTERNS,
    title: L("Rate limiting", "การจำกัด rate"),
    blocks: [
      { p: L(
        "A **rate limiter** decides whether a client may make another request, for example 'at most 5 login attempts per minute per IP address'. It protects you from brute-force password guessing, scrapers and runaway scripts. Redis is ideal because every server in your app shares the same counters, and its atomic commands mean the count is never wrong. This lesson builds two limiters and explains their trade-offs.",
        "**rate limiter** ตัดสินว่า client ส่ง request เพิ่มได้อีกไหม เช่น 'login ได้ไม่เกิน 5 ครั้งต่อนาทีต่อ IP' มันปกป้องเราจากการเดารหัสผ่านแบบ brute-force, scraper และ script ที่ทำงานผิดพลาดวนไม่หยุด Redis เหมาะมากเพราะทุก server ในแอปใช้ตัวนับชุดเดียวกัน และคำสั่ง atomic ทำให้นับไม่ผิด บทนี้สร้าง limiter สองแบบ และอธิบายข้อดีข้อเสียของแต่ละแบบ",
      )},
      { h: L("Fixed window: one counter per time block", "Fixed window: ตัวนับหนึ่งตัวต่อช่วงเวลา") },
      { p: L(
        "Split time into fixed blocks, say 60 seconds. For each client and block, keep a counter key such as `rate:login:<ip>:<block number>`. On each request, `INCR` the counter. If the reply is 1, this is the first request in the block, so also set an expiry. If the reply is above the limit, reject the request (HTTP status `429 Too Many Requests`).",
        "แบ่งเวลาเป็นช่วงคงที่ เช่นช่วงละ 60 วินาที แต่ละ client และแต่ละช่วงมี key ตัวนับ เช่น `rate:login:<ip>:<หมายเลขช่วง>` ทุก request ให้ `INCR` ตัวนับ ถ้าได้ 1 แปลว่าเป็น request แรกของช่วงนี้ จึงตั้งเวลาหมดอายุด้วย ถ้าค่าเกินขีดจำกัดให้ปฏิเสธ request (HTTP status `429 Too Many Requests`)",
      )},
      { code: `block number = floor(now_in_seconds / 60)
e.g. now = 1705200060  →  block 28420001

redis> INCR rate:login:1.2.3.4:28420001
(integer) 1                         # first request in this minute
redis> EXPIRE rate:login:1.2.3.4:28420001 60
(integer) 1
redis> INCR rate:login:1.2.3.4:28420001
(integer) 2
...
redis> INCR rate:login:1.2.3.4:28420001
(integer) 6                         # > 5 → reject with 429`, lang: "text" },
      { p: L(
        "`INCR` then `EXPIRE` are two commands. If the app crashes between them, the key never expires. Putting both in a Lua script makes it atomic. This script uses one key per client instead of one per block: the first `INCR` starts the window, and the key's expiry ends it.",
        "`INCR` แล้ว `EXPIRE` เป็นสองคำสั่ง ถ้าแอป crash ระหว่างนั้น key จะไม่มีวันหมดอายุ การใส่ทั้งคู่ไว้ใน Lua script ทำให้เป็น atomic script นี้ใช้ key เดียวต่อ client แทนที่จะเป็นหนึ่ง key ต่อช่วง: `INCR` ครั้งแรกเริ่มช่วงเวลา และการหมดอายุของ key เป็นตัวจบช่วง",
      )},
      { code: `-- fixed_window.lua   KEYS[1] = rate:user:42   ARGV[1] = limit   ARGV[2] = window seconds
local n = redis.call("INCR", KEYS[1])
if n == 1 then redis.call("EXPIRE", KEYS[1], ARGV[2]) end   -- first hit starts the window
if n > tonumber(ARGV[1]) then return 0 end                  -- 0 = reject
return 1                                                    -- 1 = allow`, lang: "text" },
      { code: `redis> EVAL "<fixed_window.lua>" 1 rate:u42 2 60
(integer) 1                 # request 1: allowed
redis> EVAL "<fixed_window.lua>" 1 rate:u42 2 60
(integer) 1                 # request 2: allowed
redis> EVAL "<fixed_window.lua>" 1 rate:u42 2 60
(integer) 0                 # request 3: over the limit of 2
redis> TTL rate:u42
(integer) 60`, lang: "text" },
      { h: L("The weakness: bursts at the boundary", "จุดอ่อน: การยิงรัวที่ขอบช่วงเวลา") },
      { p: L(
        "A fixed window resets all at once. A client can send the full limit at the very end of one window and the full limit again at the very start of the next. With a limit of 5 per minute, that is 10 requests in about 2 seconds.",
        "fixed window รีเซ็ตทีเดียวทั้งหมด client จึงส่งครบโควตาตอนท้ายสุดของช่วงหนึ่ง แล้วส่งครบโควตาอีกครั้งตอนต้นช่วงถัดไปได้ ถ้าขีดจำกัดคือ 5 ครั้งต่อนาที ก็จะได้ 10 request ในเวลาราว 2 วินาที",
      )},
      { code: `          window 1 (0–59 s)          window 2 (60–119 s)
──────────────────────────────┬──────────────────────────────
                       ▲▲▲▲▲  │  ▲▲▲▲▲
                      5 at 59 s  5 at 60 s   → 10 requests in ~2 s`, lang: "text" },
      { h: L("Sliding window with a sorted set", "Sliding window ด้วย sorted set") },
      { p: L(
        "A **sliding window** always looks at the last 60 seconds counted back from *now*, so there is no boundary to exploit. Store each request in a sorted set with its timestamp as the score. On each request: remove entries older than `now - window`, count what is left, and add the new request if there is room. Use a unique member for each request (a timestamp plus a random suffix), otherwise two requests in the same millisecond would count as one.",
        "**sliding window** ดู 60 วินาทีล่าสุดนับย้อนจาก *ตอนนี้* เสมอ จึงไม่มีขอบช่วงให้ใช้ช่องโหว่ เก็บแต่ละ request ไว้ใน sorted set โดยใช้ timestamp เป็น score ทุก request ให้: ลบรายการที่เก่ากว่า `now - window` นับที่เหลือ แล้วเพิ่ม request ใหม่ถ้ายังมีที่ว่าง ใช้ member ที่ไม่ซ้ำกันในแต่ละ request (timestamp ต่อด้วยค่าสุ่ม) ไม่งั้น request สองตัวในมิลลิวินาทีเดียวกันจะถูกนับเป็นตัวเดียว",
      )},
      { code: `now = 61200 ms, window = 60000 ms → keep scores > 1200

redis> ZADD rate:u42 1000 req-a 1500 req-b 61200 req-c
(integer) 3
redis> ZREMRANGEBYSCORE rate:u42 0 1200     # drop requests older than the window
(integer) 1                                 # req-a removed
redis> ZCARD rate:u42                       # requests in the last 60 s
(integer) 2`, lang: "text" },
      { code: `-- sliding_window.lua
-- KEYS[1] = rate key   ARGV[1] = now (ms)   ARGV[2] = window (ms)
-- ARGV[3] = limit      ARGV[4] = unique member for this request
local now    = tonumber(ARGV[1])
local window = tonumber(ARGV[2])
redis.call("ZREMRANGEBYSCORE", KEYS[1], 0, now - window)
if redis.call("ZCARD", KEYS[1]) >= tonumber(ARGV[3]) then
  return 0                                       -- reject
end
redis.call("ZADD", KEYS[1], now, ARGV[4])
redis.call("PEXPIRE", KEYS[1], window)           -- idle keys clean themselves up
return 1                                         -- allow`, lang: "text" },
      { tip: L(
        "Trade-off: the sliding window is exact but stores one entry per request, so it uses more memory for high limits (1 000 requests per minute = up to 1 000 members per client). The fixed window uses one small counter. For login protection the sliding window is worth it; for 'API calls per day' a fixed window is usually fine.",
        "ข้อแลกเปลี่ยน: sliding window แม่นยำแต่เก็บหนึ่งรายการต่อหนึ่ง request จึงใช้ memory มากขึ้นเมื่อขีดจำกัดสูง (1,000 request ต่อนาที = สมาชิกได้ถึง 1,000 ตัวต่อ client) ส่วน fixed window ใช้ตัวนับเล็กๆ ตัวเดียว สำหรับป้องกันการ login คุ้มที่จะใช้ sliding window แต่สำหรับ 'จำนวนการเรียก API ต่อวัน' fixed window มักพอแล้ว",
      )},
      { warn: L(
        "Do the check and the add in one atomic step (the Lua script). If you run `ZCARD` and `ZADD` as separate commands, two requests can both see 'room for one more' and both get in.",
        "ทำการเช็กกับการเพิ่มในขั้นตอนเดียวแบบ atomic (Lua script) ถ้ารัน `ZCARD` กับ `ZADD` เป็นคำสั่งแยกกัน request สองตัวอาจเห็นว่า 'ยังเหลือที่หนึ่งที่' ทั้งคู่ แล้วผ่านเข้ามาทั้งคู่",
      )},
      { summary: [
        L("Fixed window: `INCR` a per-window key, `EXPIRE` on the first hit, reject above the limit.", "fixed window: `INCR` key ของแต่ละช่วง `EXPIRE` ตอนครั้งแรก ปฏิเสธเมื่อเกินขีดจำกัด"),
        L("Fixed windows allow up to 2× bursts at the boundary.", "fixed window ยอมให้ยิงรัวได้ถึง 2 เท่าที่ขอบช่วง"),
        L("Sliding window: sorted set of timestamps + `ZREMRANGEBYSCORE` + `ZCARD` + `ZADD`.", "sliding window: sorted set ของ timestamp + `ZREMRANGEBYSCORE` + `ZCARD` + `ZADD`"),
        L("Wrap the check-and-update in Lua so concurrent requests can't both pass.", "ห่อการเช็กและอัปเดตไว้ใน Lua เพื่อไม่ให้ request ที่มาพร้อมกันผ่านทั้งคู่"),
      ]},
    ],
  },
  {
    section: PATTERNS,
    title: L("Pub/sub vs streams with consumer groups", "Pub/sub เทียบกับ stream และ consumer group"),
    blocks: [
      { p: L(
        "Services often need to tell each other 'something happened'. Redis offers two very different tools. **Pub/sub** delivers a message to whoever is listening right now and forgets it. **Streams with consumer groups** store messages, share them among workers and track which ones were processed. Choosing the wrong one either loses messages or adds complexity you didn't need.",
        "service ต่างๆ มักต้องบอกกันว่า 'มีบางอย่างเกิดขึ้น' Redis มีเครื่องมือสองแบบที่ต่างกันมาก **Pub/sub** ส่งข้อความให้ใครก็ตามที่ฟังอยู่ตอนนี้แล้วลืมไป **Stream กับ consumer group** เก็บข้อความ แบ่งให้ worker หลายตัว และติดตามว่าข้อความไหนถูกประมวลผลแล้ว ถ้าเลือกผิด ข้อความอาจหาย หรือได้ความซับซ้อนที่ไม่จำเป็น",
      )},
      { h: L("Pub/sub: fire and forget", "Pub/sub: ส่งแล้วจบ") },
      { p: L(
        "A client **subscribes** to a **channel** (just a name). Another client **publishes** a message to that channel. Redis pushes it to every client subscribed at that moment. `PUBLISH` replies with the **number of subscribers that received it**. Nothing is stored: a subscriber that is offline, or connects one second later, never sees the message.",
        "client หนึ่ง **subscribe** กับ **channel** (เป็นแค่ชื่อ) client อีกตัว **publish** ข้อความไปที่ channel นั้น Redis ส่งข้อความไปให้ทุก client ที่ subscribe อยู่ตอนนั้น `PUBLISH` ตอบด้วย **จำนวนผู้รับที่ได้รับข้อความ** ไม่มีอะไรถูกเก็บ ผู้รับที่ offline หรือเชื่อมต่อช้าไปหนึ่งวินาที จะไม่มีวันเห็นข้อความนั้น",
      )},
      { code: `# terminal 1 (subscriber)
redis> SUBSCRIBE chat:room1
1) "subscribe"
2) "chat:room1"
3) (integer) 1                # subscribed to 1 channel; now waiting...
1) "message"                  # ← arrives when terminal 2 publishes
2) "chat:room1"
3) "hi"

# terminal 2 (publisher)
redis> PUBLISH chat:room1 "hi"
(integer) 1                   # delivered to 1 subscriber
redis> PUBLISH chat:nobody "hi"
(integer) 0                   # no one listening → message is simply gone`, lang: "text" },
      { p: L(
        "`PSUBSCRIBE chat:*` subscribes to every channel that matches a pattern. Once a connection subscribes, it is in a special mode and is used only for receiving messages, so client libraries use a **separate connection** for subscribing.",
        "`PSUBSCRIBE chat:*` subscribe ทุก channel ที่ตรงกับ pattern เมื่อ connection หนึ่ง subscribe แล้ว จะเข้าสู่โหมดพิเศษที่ใช้รับข้อความอย่างเดียว client library จึงใช้ **connection แยก** สำหรับการ subscribe",
      )},
      { tip: L(
        "Pub/sub is great for live, disposable signals: 'user is typing', 'refresh your dashboard', 'drop your local cache for key X'. If losing a message only means a slightly stale screen, pub/sub is the simple choice.",
        "pub/sub เหมาะกับสัญญาณสดที่ทิ้งได้: 'ผู้ใช้กำลังพิมพ์', 'refresh dashboard', 'ลบ cache ในเครื่องของ key X' ถ้าข้อความหายแล้วผลแค่หน้าจอเก่าไปนิดหน่อย pub/sub คือทางเลือกที่ง่าย",
      )},
      { h: L("Streams with consumer groups", "Stream กับ consumer group") },
      { p: L(
        "For work that **must** happen (charge an order, send an email), messages must survive while workers are offline, each message should go to only one worker, and a crashed worker's messages must be retried. A **consumer group** on a stream provides exactly that. Words: a **consumer** is one worker (identified by a name like `w1`); a **group** is a team of consumers sharing the stream; a **pending** message has been delivered to a consumer but not yet acknowledged.",
        "สำหรับงานที่ **ต้อง** เกิดขึ้น (ตัดเงิน order, ส่งอีเมล) ข้อความต้องอยู่รอดระหว่างที่ worker offline แต่ละข้อความควรไปที่ worker แค่ตัวเดียว และข้อความของ worker ที่ crash ต้องถูกทำใหม่ **consumer group** บน stream ให้สิ่งเหล่านี้พอดี คำศัพท์: **consumer** คือ worker หนึ่งตัว (ระบุด้วยชื่อเช่น `w1`) **group** คือทีมของ consumer ที่แบ่ง stream กันทำ ข้อความ **pending** คือข้อความที่ส่งให้ consumer แล้วแต่ยังไม่ได้ ack",
      )},
      { code: `stream "orders":  [9] [10] [11] [12] ...
                         │
          group "billing" (remembers: last delivered ID)
             ├── w1 gets [9]   → works → XACK 9   ✓
             └── w2 gets [10]  → crashes ✗  → [10] stays PENDING
                                              → another worker claims it later`, lang: "text" },
      { h: L("Step by step", "ทีละขั้น") },
      { p: L(
        "1. Create the group. The last argument says where the group starts: `0` means from the beginning of the stream, `$` means only new messages from now on. `MKSTREAM` creates the stream if it does not exist yet. Creating a group that already exists returns a `BUSYGROUP` error, which startup code can safely ignore.",
        "1. สร้าง group argument ตัวสุดท้ายบอกว่า group เริ่มจากตรงไหน `0` แปลว่าตั้งแต่ต้น stream `$` แปลว่าเฉพาะข้อความใหม่นับจากนี้ `MKSTREAM` สร้าง stream ให้ถ้ายังไม่มี การสร้าง group ที่มีอยู่แล้วจะได้ error `BUSYGROUP` ซึ่งโค้ดตอนเริ่มระบบเพิกเฉยได้อย่างปลอดภัย",
      )},
      { code: `redis> XGROUP CREATE orders billing 0
OK
redis> XGROUP CREATE orders billing 0
(error) BUSYGROUP Consumer Group name already exists
redis> XGROUP CREATE events g1 $ MKSTREAM
OK`, lang: "text" },
      { p: L(
        "2. A worker reads with `XREADGROUP`. The special ID `>` means 'give me messages never delivered to anyone in this group'. Add `BLOCK 5000` to wait up to 5 seconds when there is nothing new. Once delivered, the message is pending for that consumer.",
        "2. worker อ่านด้วย `XREADGROUP` ID พิเศษ `>` แปลว่า 'ขอข้อความที่ยังไม่เคยส่งให้ใครใน group นี้' ใส่ `BLOCK 5000` เพื่อรอได้ถึง 5 วินาทีเมื่อไม่มีข้อความใหม่ เมื่อส่งแล้ว ข้อความจะอยู่ในสถานะ pending ของ consumer นั้น",
      )},
      { code: `redis> XREADGROUP GROUP billing w1 COUNT 1 STREAMS orders >
1) 1) "orders"
   2) 1) 1) "1700000000000-0"
         2) 1) "id"
            2) "9"
            3) "total"
            4) "450"
redis> XPENDING orders billing          # summary of pending messages
1) (integer) 1                          # 1 pending
2) "1700000000000-0"                    # smallest pending ID
3) "1700000000000-0"                    # largest pending ID
4) 1) 1) "w1"                           # per consumer: w1 has 1
      2) "1"`, lang: "text" },
      { p: L(
        "3. After finishing the work, the worker acknowledges with `XACK`. The reply is how many messages were acknowledged; acknowledging the same ID again returns `0`.",
        "3. หลังทำงานเสร็จ worker จะ ack ด้วย `XACK` คำตอบคือจำนวนข้อความที่ถูก ack การ ack ID เดิมซ้ำจะได้ `0`",
      )},
      { code: `redis> XACK orders billing 1700000000000-0
(integer) 1
redis> XACK orders billing 1700000000000-0
(integer) 0                              # already acknowledged`, lang: "text" },
      { p: L(
        "4. Recovery. When a worker restarts, it first reads its **own** pending messages by using ID `0` instead of `>`, and finishes them. If a worker died for good, another worker takes over its old pending messages with `XAUTOCLAIM`, giving a minimum idle time in milliseconds so it does not steal messages that are still being worked on.",
        "4. การกู้คืน เมื่อ worker restart ให้อ่านข้อความ pending **ของตัวเอง** ก่อน โดยใช้ ID `0` แทน `>` แล้วทำให้เสร็จ ถ้า worker ตายถาวร worker ตัวอื่นจะรับข้อความ pending เก่าของมันไปด้วย `XAUTOCLAIM` โดยระบุเวลา idle ขั้นต่ำเป็นมิลลิวินาที เพื่อไม่ไปแย่งข้อความที่ยังมีคนทำอยู่",
      )},
      { code: `redis> XREADGROUP GROUP billing w2 COUNT 10 STREAMS orders 0    # my pending ones
1) 1) "orders"
   2) 1) 1) "1700000000001-0"
         2) 1) "id"
            2) "10"
            3) "total"
            4) "120"

# w3 takes over messages idle for 60 s or more, starting from ID 0-0
redis> XAUTOCLAIM orders billing w3 60000 0-0 COUNT 10
1) "0-0"                     # cursor for the next call (0-0 = done)
2) 1) 1) "1700000000001-0"   # messages now owned by w3
      2) 1) "id"
         2) "10"
         3) "total"
         4) "120"
3) (empty array)             # IDs that no longer exist`, lang: "text" },
      { warn: L(
        "Consumer groups give **at-least-once** delivery: if a worker finishes the work but crashes before `XACK`, the message is delivered again. Make consumers **idempotent**, meaning that processing the same message twice has the same effect as once (for example, check 'order 9 already charged?' before charging).",
        "consumer group ให้การส่งแบบ **at-least-once** (อย่างน้อยหนึ่งครั้ง) ถ้า worker ทำงานเสร็จแต่ crash ก่อน `XACK` ข้อความจะถูกส่งซ้ำ ให้เขียน consumer แบบ **idempotent** คือประมวลผลข้อความเดิมสองครั้งแล้วได้ผลเหมือนครั้งเดียว (เช่น เช็กว่า 'order 9 ตัดเงินไปแล้วหรือยัง?' ก่อนตัดเงิน)",
      )},
      { h: L("Which one should I use?", "ควรใช้แบบไหน?") },
      { code: `                          pub/sub              list + BRPOP          stream + group
stored when nobody listens no                   yes                   yes
one message → many readers yes (all subscribers) no                    yes (one per group)
shared among workers      no                   yes                   yes
acknowledgement / retry   no                   manual (LMOVE)        yes (XACK, XAUTOCLAIM)
history / replay          no                   no                    yes (XRANGE)
good for                  live signals         simple job queue      events that must not be lost`, lang: "text" },
      { summary: [
        L("Pub/sub stores nothing; `PUBLISH` returns how many subscribers got it.", "pub/sub ไม่เก็บอะไรเลย `PUBLISH` คืนจำนวนผู้รับที่ได้ข้อความ"),
        L("Consumer groups: `XGROUP CREATE`, `XREADGROUP ... >`, `XACK`.", "consumer group: `XGROUP CREATE`, `XREADGROUP ... >`, `XACK`"),
        L("Unacked messages stay pending; reread with ID `0`, take over with `XAUTOCLAIM`.", "ข้อความที่ยังไม่ ack จะค้างเป็น pending อ่านซ้ำด้วย ID `0` และรับช่วงด้วย `XAUTOCLAIM`"),
        L("Delivery is at-least-once, so consumers must be idempotent.", "การส่งเป็นแบบ at-least-once consumer จึงต้องเป็น idempotent"),
      ]},
    ],
  },
  {
    section: PROD,
    title: L("Persistence: RDB and AOF", "Persistence: RDB และ AOF"),
    blocks: [
      { p: L(
        "Data lives in RAM, and RAM is wiped when the process stops or the machine reboots. **Persistence** means Redis also writes the data to disk so it can load it back after a restart. Redis offers two methods with different trade-offs between speed, file size and how much data you can lose. Knowing them lets you answer 'what happens to my data if Redis restarts?'.",
        "ข้อมูลอยู่ใน RAM และ RAM จะถูกล้างเมื่อ process หยุดหรือเครื่อง reboot **Persistence** คือการที่ Redis เขียนข้อมูลลงดิสก์ด้วย เพื่อโหลดกลับมาได้หลัง restart Redis มีสองวิธีที่มีข้อแลกเปลี่ยนต่างกันระหว่างความเร็ว ขนาดไฟล์ และปริมาณข้อมูลที่อาจหาย การรู้จักทั้งสองวิธีทำให้ตอบได้ว่า 'ข้อมูลจะเป็นอย่างไรถ้า Redis restart?'",
      )},
      { h: L("RDB: snapshots", "RDB: snapshot") },
      { p: L(
        "An **RDB** file is a **snapshot**: a compact copy of all data at one moment. You configure rules like `save 300 10` ('snapshot if at least 10 keys changed in 300 seconds'). To take the snapshot without stopping, Redis **forks**: the operating system makes a child process that shares the parent's memory. The child writes the file while the parent keeps serving clients.",
        "ไฟล์ **RDB** คือ **snapshot**: สำเนาขนาดกะทัดรัดของข้อมูลทั้งหมด ณ ช่วงเวลาหนึ่ง เราตั้งกฎได้ เช่น `save 300 10` ('ถ่าย snapshot ถ้ามี key เปลี่ยนอย่างน้อย 10 ตัวภายใน 300 วินาที') เพื่อถ่าย snapshot โดยไม่ต้องหยุดทำงาน Redis จะ **fork**: ระบบปฏิบัติการสร้าง process ลูกที่ใช้ memory ร่วมกับ process แม่ process ลูกเขียนไฟล์ ขณะที่ process แม่ยังให้บริการ client ต่อไป",
      )},
      { code: `t=0      t=5 min    t=10 min   t=12 min
 │ snap 1  │ snap 2    │ snap 3    ✗ crash
                                   └─ restart loads snap 3:
                                      writes from 10:00 to 12:00 are LOST`, lang: "text" },
      { list: [
        L("**Good:** small file, very fast restart, easy to back up (copy one file).", "**ข้อดี:** ไฟล์เล็ก restart เร็วมาก สำรองข้อมูลง่าย (copy ไฟล์เดียว)"),
        L("**Bad:** you can lose every write since the last snapshot, possibly minutes of data.", "**ข้อเสีย:** อาจเสียการเขียนทั้งหมดตั้งแต่ snapshot ล่าสุด ซึ่งอาจเป็นข้อมูลหลายนาที"),
      ]},
      { warn: L(
        "Forking uses **copy-on-write**: memory pages the parent changes during the snapshot must be copied. On a busy server this can need a lot of extra RAM. This is one reason to set `maxmemory` well below the machine's RAM.",
        "การ fork ใช้ **copy-on-write**: หน้า memory ที่ process แม่แก้ระหว่างถ่าย snapshot ต้องถูก copy บน server ที่งานยุ่งอาจต้องใช้ RAM เพิ่มมาก นี่เป็นเหตุผลหนึ่งที่ควรตั้ง `maxmemory` ให้ต่ำกว่า RAM ของเครื่องพอสมควร",
      )},
      { h: L("AOF: a log of every write", "AOF: log ของทุกการเขียน") },
      { p: L(
        "**AOF** (append-only file) records every write command at the end of a file. On restart, Redis replays the log to rebuild the data. How much you can lose depends on how often Redis forces the file onto the physical disk with `fsync`, set by `appendfsync`:",
        "**AOF** (append-only file) บันทึกทุกคำสั่งเขียนต่อท้ายไฟล์ ตอน restart Redis จะเล่น log ซ้ำเพื่อสร้างข้อมูลกลับมา ปริมาณที่อาจหายขึ้นอยู่กับว่า Redis บังคับเขียนไฟล์ลงดิสก์จริงด้วย `fsync` บ่อยแค่ไหน ซึ่งตั้งด้วย `appendfsync`:",
      )},
      { list: [
        L("`always`: fsync after every write. Safest, but much slower.", "`always`: fsync หลังทุกการเขียน ปลอดภัยที่สุดแต่ช้ากว่ามาก"),
        L("`everysec` (default): fsync once per second. You lose at most about 1 second of writes. The usual choice.", "`everysec` (ค่าเริ่มต้น): fsync วินาทีละครั้ง เสียการเขียนไม่เกินประมาณ 1 วินาที เป็นตัวเลือกปกติ"),
        L("`no`: let the operating system decide (often every ~30 s). Fastest, least safe.", "`no`: ให้ระบบปฏิบัติการตัดสินใจ (มักทุก ~30 วินาที) เร็วที่สุด ปลอดภัยน้อยที่สุด"),
      ]},
      { p: L(
        "The log keeps growing, so Redis periodically **rewrites** it in the background into the shortest set of commands that produces the current data. A thousand `INCR`s become one `SET`.",
        "log จะโตไปเรื่อยๆ Redis จึง **rewrite** มันเป็นระยะในเบื้องหลัง ให้เหลือชุดคำสั่งที่สั้นที่สุดที่สร้างข้อมูลปัจจุบันได้ `INCR` พันครั้งจะกลายเป็น `SET` ครั้งเดียว",
      )},
      { h: L("Configuration", "การตั้งค่า") },
      { code: `# redis.conf
save 3600 1 300 100 60 10000   # RDB rules: (seconds, changes) pairs
appendonly yes                 # turn on AOF
appendfsync everysec           # fsync once per second

# check at runtime
redis> CONFIG GET appendonly
1) "appendonly"
2) "no"
redis> BGSAVE                  # take an RDB snapshot now, in the background
Background saving started`, lang: "text" },
      { h: L("Which should I use?", "ควรใช้แบบไหน?") },
      { list: [
        L("**Pure cache:** often no persistence at all (`save \"\"`, `appendonly no`). After a restart the cache refills from the database.", "**cache ล้วน:** มักไม่ใช้ persistence เลย (`save \"\"`, `appendonly no`) หลัง restart cache จะเติมใหม่จาก database เอง"),
        L("**Data you care about** (queues, sessions, counters): AOF with `everysec`, plus RDB for backups. Modern Redis combines them: the AOF rewrite starts with an RDB snapshot, then appends new commands.", "**ข้อมูลที่สำคัญ** (คิว, session, ตัวนับ): AOF แบบ `everysec` ร่วมกับ RDB สำหรับสำรองข้อมูล Redis รุ่นใหม่รวมสองแบบเข้าด้วยกัน: ไฟล์ AOF ที่ rewrite แล้วจะขึ้นต้นด้วย snapshot แบบ RDB แล้วต่อด้วยคำสั่งใหม่"),
        L("**Data you cannot lose at all** (payments): keep it in a disk database. Even `appendfsync always` on one server does not survive the disk itself failing.", "**ข้อมูลที่ห้ามหายเลย** (การชำระเงิน): เก็บใน database บนดิสก์ แม้ใช้ `appendfsync always` บน server ตัวเดียวก็ไม่รอดถ้าดิสก์เองเสีย"),
      ]},
      { tip: L(
        "Persistence protects against restarts. **Replication** (next lesson) protects against a machine dying. **Backups** (copying RDB files to another place) protect against mistakes like `FLUSHALL`. You usually want all three for important data.",
        "persistence ป้องกันกรณี restart **replication** (บทถัดไป) ป้องกันกรณีเครื่องเสีย **backup** (copy ไฟล์ RDB ไปเก็บที่อื่น) ป้องกันความผิดพลาดอย่าง `FLUSHALL` สำหรับข้อมูลสำคัญ ปกติต้องมีทั้งสามอย่าง",
      )},
      { summary: [
        L("RDB = periodic snapshots via fork: small, fast restart, may lose minutes.", "RDB = snapshot เป็นระยะผ่าน fork: ไฟล์เล็ก restart เร็ว แต่อาจเสียข้อมูลหลายนาที"),
        L("AOF = log of every write; `everysec` loses at most about 1 second.", "AOF = log ของทุกการเขียน `everysec` เสียข้อมูลไม่เกินประมาณ 1 วินาที"),
        L("AOF is rewritten in the background to stay small.", "AOF ถูก rewrite ในเบื้องหลังเพื่อให้ไฟล์เล็ก"),
        L("Pure cache: often none; important data: AOF + RDB backups.", "cache ล้วน: มักไม่ใช้เลย ข้อมูลสำคัญ: AOF + backup แบบ RDB"),
      ]},
    ],
  },
  {
    section: PROD,
    title: L("Replication, Sentinel & Cluster", "Replication, Sentinel และ Cluster"),
    blocks: [
      { p: L(
        "One Redis server is a single point of failure, and it is limited by one machine's RAM and CPU. Redis has three layers to go beyond that. **Replication** copies data to other servers. **Sentinel** watches them and switches to a copy automatically when the main server dies. **Cluster** splits the data across several servers so you can store more and write more. This lesson explains each, with diagrams, and the rules Cluster puts on your keys.",
        "Redis ตัวเดียวคือจุดล่มจุดเดียวของระบบ และถูกจำกัดด้วย RAM และ CPU ของเครื่องเดียว Redis มีสามชั้นสำหรับก้าวข้ามข้อจำกัดนั้น **Replication** คัดลอกข้อมูลไปยัง server อื่น **Sentinel** เฝ้าดูและสลับไปใช้สำเนาอัตโนมัติเมื่อ server หลักล่ม **Cluster** แบ่งข้อมูลไปหลาย server เพื่อเก็บได้มากขึ้นและเขียนได้มากขึ้น บทนี้อธิบายแต่ละแบบพร้อมแผนภาพ และกฎที่ Cluster บังคับใช้กับ key ของเรา",
      )},
      { h: L("Replication: primary and replicas", "Replication: primary และ replica") },
      { p: L(
        "One server is the **primary**; it accepts writes. Other servers are **replicas**; they connect to the primary, receive a full copy, and then a continuous stream of every write. Replicas can serve reads, which spreads read load. A replica is started with `replicaof <primary-host> <port>` in its config. `ROLE` shows what a server is.",
        "server ตัวหนึ่งเป็น **primary** รับการเขียน server ตัวอื่นเป็น **replica** เชื่อมต่อไปที่ primary รับสำเนาเต็มชุด แล้วรับการเขียนทุกครั้งต่อเนื่องไปเรื่อยๆ replica ให้บริการการอ่านได้ ช่วยกระจายภาระการอ่าน replica เริ่มได้ด้วย `replicaof <primary-host> <port>` ใน config คำสั่ง `ROLE` แสดงว่า server นั้นทำหน้าที่อะไร",
      )},
      { code: `             writes
   app ───────────────► primary
    │                    │  │  async copy of every write
    │ reads              ▼  ▼
    └──────────────► replica 1   replica 2

redis> ROLE                      # on a standalone server
1) "master"
2) (integer) 0
3) (empty array)                 # no replicas connected`, lang: "text" },
      { warn: L(
        "Replication is **asynchronous**: the primary replies `OK` to the client before replicas have the write. So a replica may be a few milliseconds behind (a read right after a write may return the old value), and if the primary dies, the last few writes may never reach any replica. `WAIT numreplicas timeout` can make a client wait until some replicas confirm, but it reduces rather than removes the risk.",
        "replication เป็นแบบ **asynchronous**: primary ตอบ `OK` ให้ client ก่อนที่ replica จะได้รับการเขียนนั้น replica จึงอาจช้ากว่าไม่กี่มิลลิวินาที (อ่านทันทีหลังเขียนอาจได้ค่าเก่า) และถ้า primary ล่ม การเขียนช่วงสุดท้ายอาจไม่ถึง replica ตัวไหนเลย `WAIT numreplicas timeout` ทำให้ client รอจนกว่า replica จำนวนหนึ่งจะยืนยัน แต่เป็นการลดความเสี่ยง ไม่ใช่กำจัดมันไป",
      )},
      { h: L("Sentinel: automatic failover", "Sentinel: failover อัตโนมัติ") },
      { p: L(
        "Replicas alone do not help when the primary dies; someone has to promote a replica and tell the clients. **Sentinel** is a separate process (you run at least three, on different machines) that does this. Sentinels check the primary constantly. When enough of them (the **quorum**) agree it is down, they promote a replica to primary and point the other replicas at it. This is called **failover**.",
        "replica อย่างเดียวช่วยไม่ได้เมื่อ primary ล่ม ต้องมีคนเลื่อน replica ขึ้นมาและบอก client **Sentinel** คือ process แยกต่างหาก (รันอย่างน้อยสามตัวบนเครื่องต่างกัน) ที่ทำงานนี้ Sentinel ตรวจ primary ตลอดเวลา เมื่อ Sentinel จำนวนมากพอ (**quorum**) เห็นตรงกันว่ามันล่ม ก็จะเลื่อน replica ขึ้นเป็น primary และชี้ replica ตัวอื่นไปที่ตัวใหม่ เรียกว่า **failover**",
      )},
      { code: `sentinel A   sentinel B   sentinel C       "primary is down" (2 of 3 agree = quorum)
     │            │            │
     ▼            ▼            ▼
 primary ✗     replica 1 ──► promoted to primary
               replica 2 ──► now replicates from replica 1

clients ask the sentinels "who is the primary of mymaster?" and reconnect`, lang: "text" },
      { p: L(
        "Your app does not connect to a fixed primary address. It connects to the Sentinels and asks for the current primary of a named group (for example `mymaster`). Client libraries such as `ioredis` and `redis-py` support this directly.",
        "แอปของเราไม่เชื่อมต่อกับที่อยู่ primary แบบตายตัว แต่เชื่อมต่อกับ Sentinel และถามหา primary ปัจจุบันของกลุ่มที่มีชื่อ (เช่น `mymaster`) client library อย่าง `ioredis` และ `redis-py` รองรับเรื่องนี้โดยตรง",
      )},
      { h: L("Cluster: sharding across primaries", "Cluster: แบ่งข้อมูลไปหลาย primary") },
      { p: L(
        "Sentinel keeps one primary alive, but all data still has to fit on it. **Redis Cluster** splits the key space into **16,384 hash slots**. Each key belongs to exactly one slot: `slot = CRC16(key) mod 16384` (CRC16 is a fast checksum function). Each primary owns a range of slots, and each primary has its own replicas for failover. More primaries means more memory and more write capacity. Splitting data like this is called **sharding**.",
        "Sentinel ทำให้มี primary ที่ยังทำงานอยู่หนึ่งตัว แต่ข้อมูลทั้งหมดยังต้องใส่ลงในตัวเดียว **Redis Cluster** แบ่งพื้นที่ของ key เป็น **hash slot 16,384 ช่อง** key แต่ละตัวอยู่ใน slot เดียวพอดี: `slot = CRC16(key) mod 16384` (CRC16 คือฟังก์ชัน checksum ที่เร็ว) primary แต่ละตัวเป็นเจ้าของช่วงของ slot และแต่ละ primary มี replica ของตัวเองสำหรับ failover ยิ่งมี primary มาก ก็ยิ่งมี memory และความสามารถในการเขียนมากขึ้น การแบ่งข้อมูลแบบนี้เรียกว่า **sharding**",
      )},
      { code: `slots 0 ─────────── 5460 │ 5461 ────────── 10922 │ 10923 ────────── 16383
        primary A          │      primary B          │      primary C
        + replica A'       │      + replica B'       │      + replica C'

key "user:42"          → CRC16 mod 16384 = 15880  → primary C
key "user:42:cart"     →                   12984  → primary C
key "user:42:orders"   →                    3309  → primary A   (different server!)`, lang: "text" },
      { p: L(
        "If a client sends a command to the wrong primary, that server replies with a `MOVED` redirect naming the right one. Cluster-aware client libraries remember the slot map and send each command to the right server directly.",
        "ถ้า client ส่งคำสั่งไปผิด primary server นั้นจะตอบกลับด้วยการ redirect แบบ `MOVED` พร้อมบอกตัวที่ถูกต้อง client library ที่รองรับ cluster จะจำแผนที่ slot ไว้และส่งแต่ละคำสั่งไปยัง server ที่ถูกต้องโดยตรง",
      )},
      { h: L("Multi-key commands and hash tags", "คำสั่งหลาย key และ hash tag") },
      { p: L(
        "A command that touches several keys (`MGET`, `SINTER`, `MULTI`/`EXEC`, a Lua script with two keys) only works in Cluster if **all keys are in the same slot**, because one server must run it. Otherwise you get `(error) CROSSSLOT Keys in request don't hash to the same slot`. The solution is a **hash tag**: if a key contains `{...}`, only the text inside the braces is hashed. Keys with the same tag always land in the same slot.",
        "คำสั่งที่ใช้หลาย key (`MGET`, `SINTER`, `MULTI`/`EXEC`, Lua script ที่มีสอง key) ใช้ใน Cluster ได้เฉพาะเมื่อ **ทุก key อยู่ใน slot เดียวกัน** เพราะต้องมี server ตัวเดียวรันมัน ไม่งั้นจะได้ `(error) CROSSSLOT Keys in request don't hash to the same slot` วิธีแก้คือ **hash tag**: ถ้า key มี `{...}` จะมีแค่ข้อความในวงเล็บปีกกาที่ถูกนำไป hash key ที่มี tag เดียวกันจึงอยู่ใน slot เดียวกันเสมอ",
      )},
      { code: `user:42:cart        → hash "user:42:cart"    → slot 12984
user:42:orders      → hash "user:42:orders"  → slot 3309    ✗ different slots

{user:42}:cart      → hash "user:42"         → slot 15880
{user:42}:orders    → hash "user:42"         → slot 15880   ✓ same slot

# on a cluster you can check with:
CLUSTER KEYSLOT {user:42}:cart`, lang: "text" },
      { warn: L(
        "Do not put the same hash tag on huge numbers of keys, such as `{app}:...` everywhere. They would all go to one slot on one server, which defeats the purpose of the cluster. Tag by something with many values, like the user ID.",
        "อย่าใส่ hash tag เดียวกันให้ key จำนวนมหาศาล เช่น `{app}:...` ทุกที่ เพราะทั้งหมดจะไปอยู่ slot เดียวบน server ตัวเดียว ซึ่งทำให้ cluster ไม่มีประโยชน์ ให้ใช้ tag จากสิ่งที่มีหลายค่า เช่น ID ผู้ใช้",
      )},
      { tip: L(
        "Start simple. Most apps are fine with one primary plus a replica and Sentinel (or a managed service that does this for you). Move to Cluster when the data no longer fits in one machine's RAM or one primary cannot handle the writes. Cluster also supports only database 0, so avoid `SELECT` from the start.",
        "เริ่มจากง่ายๆ แอปส่วนใหญ่ใช้ primary หนึ่งตัวกับ replica และ Sentinel ก็พอ (หรือใช้ managed service ที่ทำให้) ค่อยย้ายไป Cluster เมื่อข้อมูลใส่ RAM เครื่องเดียวไม่พอ หรือ primary ตัวเดียวรับการเขียนไม่ไหว Cluster ยังรองรับแค่ database 0 จึงควรเลี่ยง `SELECT` ตั้งแต่แรก",
      )},
      { summary: [
        L("Replication: one primary for writes, replicas copy asynchronously and serve reads.", "replication: primary หนึ่งตัวรับการเขียน replica คัดลอกแบบ asynchronous และให้บริการการอ่าน"),
        L("Sentinel: a quorum detects primary failure and promotes a replica automatically.", "Sentinel: quorum ตรวจพบว่า primary ล่มและเลื่อน replica ขึ้นมาแทนอัตโนมัติ"),
        L("Cluster: 16,384 hash slots spread over several primaries; `MOVED` redirects.", "Cluster: hash slot 16,384 ช่องกระจายไปหลาย primary และมีการ redirect แบบ `MOVED`"),
        L("Multi-key commands need one slot; `{tag}` hash tags put related keys together.", "คำสั่งหลาย key ต้องอยู่ slot เดียว และ hash tag `{tag}` ทำให้ key ที่เกี่ยวข้องอยู่ด้วยกัน"),
      ]},
    ],
  },
  {
    section: PROD,
    title: L("Using Redis from code: Node.js and Python", "ใช้ Redis จากโค้ด: Node.js และ Python"),
    blocks: [
      { p: L(
        "So far we typed commands into `redis-cli`. In a real app, your code sends the same commands through a **client library**. The commands are identical; what you need to learn is how replies map to your language's values, how to manage connections, and how to send many commands quickly with **pipelining**. This lesson shows the official Node.js client `redis`, the popular `ioredis`, and Python's `redis-py`.",
        "ที่ผ่านมาเราพิมพ์คำสั่งใน `redis-cli` ในแอปจริง โค้ดของเราส่งคำสั่งเดียวกันผ่าน **client library** คำสั่งเหมือนเดิมทุกอย่าง สิ่งที่ต้องเรียนคือคำตอบแปลงเป็นค่าในภาษาของเราอย่างไร การจัดการ connection และการส่งคำสั่งจำนวนมากอย่างรวดเร็วด้วย **pipelining** บทนี้แสดง client ทางการของ Node.js ชื่อ `redis`, `ioredis` ที่ได้รับความนิยม และ `redis-py` ของ Python",
      )},
      { h: L("Node.js with the official redis client", "Node.js กับ client ทางการ redis") },
      { code: `npm install redis`, lang: "bash" },
      { code: `import { createClient } from "redis";

const redis = createClient({ url: process.env.REDIS_URL ?? "redis://localhost:6379" });
redis.on("error", (err) => console.error("Redis error", err));   // always listen for errors
await redis.connect();

await redis.set("user:42:name", "Ada");                  // "OK"
await redis.get("user:42:name");                         // "Ada"
await redis.get("nope");                                 // null   ← (nil) becomes null
await redis.set("session:abc", "data", { EX: 3600 });    // "OK"
await redis.set("lock:x", "tok", { NX: true, PX: 30000 }); // "OK", or null if taken
await redis.incr("page:views");                          // 1      ← (integer) becomes a number
await redis.hSet("user:42", { name: "Ada", plan: "pro" });
await redis.hGetAll("user:42");                          // { name: "Ada", plan: "pro" }
await redis.zAdd("lb", [{ score: 1500, value: "ada" }, { score: 1200, value: "bob" }]);
await redis.zRangeWithScores("lb", 0, 9, { REV: true });
// [ { value: "ada", score: 1500 }, { value: "bob", score: 1200 } ]

await redis.close();                                     // on shutdown`, lang: "js" },
      { p: L(
        "Notice the mapping: `(nil)` becomes `null`, `(integer)` becomes a JavaScript number, strings stay strings, and arrays become arrays or objects. Method names are the command names in camelCase (`hSet`, `zAdd`). Every call returns a Promise, so use `await`.",
        "สังเกตการแปลงค่า: `(nil)` กลายเป็น `null`, `(integer)` กลายเป็นตัวเลขของ JavaScript, string ยังเป็น string และ array กลายเป็น array หรือ object ชื่อ method คือชื่อคำสั่งแบบ camelCase (`hSet`, `zAdd`) ทุกการเรียกคืน Promise จึงต้องใช้ `await`",
      )},
      { warn: L(
        "Without an `error` listener, a lost connection can crash your Node.js process with an unhandled error. Always add `client.on(\"error\", ...)`.",
        "ถ้าไม่มี listener สำหรับ `error` การหลุดของ connection อาจทำให้ process ของ Node.js crash เพราะ error ที่ไม่มีใครจัดการ ให้ใส่ `client.on(\"error\", ...)` เสมอ",
      )},
      { h: L("Node.js with ioredis", "Node.js กับ ioredis") },
      { p: L(
        "`ioredis` is another widely used client. Its method names are lowercase command names, and options are passed as extra arguments in the same order you would type them in `redis-cli`.",
        "`ioredis` คือ client อีกตัวที่ใช้กันแพร่หลาย ชื่อ method เป็นชื่อคำสั่งตัวพิมพ์เล็ก และส่งตัวเลือกเป็น argument เพิ่มตามลำดับเดียวกับที่พิมพ์ใน `redis-cli`",
      )},
      { code: `import Redis from "ioredis";

const redis = new Redis("redis://localhost:6379");
await redis.set("k", "v", "EX", 60);                 // "OK"
await redis.set("lock:x", "tok", "PX", 30000, "NX"); // "OK" or null
await redis.get("k");                                // "v"`, lang: "js" },
      { h: L("Python with redis-py", "Python กับ redis-py") },
      { code: `pip install redis`, lang: "bash" },
      { code: `import json
import redis

# decode_responses=True → get str instead of bytes
r = redis.Redis(host="localhost", port=6379, decode_responses=True)

r.ping()                                   # True
r.set("user:42:name", "Ada", ex=300)       # True
r.get("user:42:name")                      # 'Ada'
r.get("missing")                           # None   ← (nil) becomes None
r.set("lock:x", "tok", nx=True, px=30000)  # True, or None if taken
r.incr("views")                            # 1
r.hset("user:42", mapping={"name": "Ada", "plan": "pro"})   # 2 (new fields)
r.hgetall("user:42")                       # {'name': 'Ada', 'plan': 'pro'}
r.zadd("lb", {"ada": 1500, "bob": 1200})   # 2
r.zrevrange("lb", 0, 9, withscores=True)   # [('ada', 1500.0), ('bob', 1200.0)]

r.set("user:42", json.dumps({"name": "Ada"}), ex=300)        # store objects as JSON
user = json.loads(r.get("user:42"))

for key in r.scan_iter(match="user:*", count=100):   # SCAN loop done for you
    print(key)`, lang: "py" },
      { tip: L(
        "Without `decode_responses=True`, redis-py returns `bytes` like `b'Ada'`, and comparisons such as `r.get(k) == \"Ada\"` are always false. Set it once when you create the client.",
        "ถ้าไม่ใส่ `decode_responses=True` redis-py จะคืนค่าเป็น `bytes` เช่น `b'Ada'` และการเปรียบเทียบอย่าง `r.get(k) == \"Ada\"` จะได้ false เสมอ ให้ตั้งค่านี้ครั้งเดียวตอนสร้าง client",
      )},
      { h: L("Connections and pooling", "Connection และ pooling") },
      { p: L(
        "Opening a TCP connection (and logging in) takes time. Do it **once** when your app starts, and share the client across all requests. Never create a new client inside a request handler: under load you would open thousands of connections and hit the server's `maxclients` limit. redis-py keeps a **connection pool** inside each `Redis` object: a set of open connections that are reused. The Node.js clients send all commands over one shared connection, which works well because Redis replies in order.",
        "การเปิด TCP connection (และ login) ใช้เวลา ให้ทำ **ครั้งเดียว** ตอนแอปเริ่ม แล้วแชร์ client ให้ทุก request ใช้ อย่าสร้าง client ใหม่ใน request handler เพราะเมื่อมีโหลดมาก จะเปิด connection เป็นพันและชนขีดจำกัด `maxclients` ของ server redis-py มี **connection pool** อยู่ในทุก object `Redis`: ชุดของ connection ที่เปิดไว้แล้วนำกลับมาใช้ซ้ำ ส่วน client ของ Node.js ส่งทุกคำสั่งผ่าน connection เดียวที่แชร์กัน ซึ่งใช้ได้ดีเพราะ Redis ตอบตามลำดับ",
      )},
      { code: `# Python: one pool for the whole process
pool = redis.ConnectionPool.from_url("redis://localhost:6379/0", decode_responses=True)
r = redis.Redis(connection_pool=pool)        # cheap; reuses pooled connections

// Node.js: create once in a module and import it everywhere
// redis.ts
export const redis = createClient({ url: process.env.REDIS_URL });
await redis.connect();`, lang: "text" },
      { h: L("Pipelining: fewer round trips", "Pipelining: ลดจำนวน round trip") },
      { p: L(
        "Each command normally waits for its reply before the next one is sent. If one round trip takes 0.5 ms, 1 000 commands take 500 ms, mostly waiting on the network. **Pipelining** sends many commands at once and then reads all the replies together. The commands are the same; only the waiting is removed.",
        "ปกติแต่ละคำสั่งต้องรอคำตอบก่อนส่งคำสั่งถัดไป ถ้า round trip ละ 0.5 ms คำสั่ง 1,000 ตัวจะใช้ 500 ms ซึ่งส่วนใหญ่เป็นการรอ network **Pipelining** ส่งคำสั่งจำนวนมากทีเดียวแล้วค่อยอ่านคำตอบทั้งหมดพร้อมกัน คำสั่งยังเหมือนเดิม แค่ตัดการรอออกไป",
      )},
      { code: `without pipelining                      with pipelining
app ─ SET k1 ─►  Redis                  app ─ SET k1, SET k2, SET k3 ─► Redis
app ◄─ OK ─────  Redis                  app ◄─ OK, OK, OK ──────────── Redis
app ─ SET k2 ─►  Redis
app ◄─ OK ─────  Redis                  1 round trip instead of 3
app ─ SET k3 ─►  Redis
app ◄─ OK ─────  Redis`, lang: "text" },
      { code: `# Python
pipe = r.pipeline(transaction=False)        # plain pipeline, no MULTI/EXEC
for i in range(1000):
    pipe.set(f"k:{i}", i)
results = pipe.execute()                    # [True, True, ...] one reply per command

pipe = r.pipeline()                         # default: wrapped in MULTI/EXEC
pipe.incr("c")
pipe.expire("c", 60)
pipe.execute()                              # [1, True]`, lang: "py" },
      { code: `// ioredis: explicit pipeline; each result is [error, value]
const results = await redis.pipeline().incr("c").incr("c").get("c").exec();
// [ [null, 1], [null, 2], [null, "2"] ]

// node-redis: commands started in the same tick are pipelined automatically
const [a, b, c] = await Promise.all([redis.incr("p"), redis.incr("p"), redis.get("p")]);
// 1, 2, "2"

// node-redis: MULTI/EXEC
await redis.multi().incr("a").expire("a", 60).exec();   // [1, 1]`, lang: "js" },
      { warn: L(
        "A pipeline is **not** a transaction. Other clients' commands can run between your pipelined commands. If you need them to run together with nothing in between, use `MULTI`/`EXEC` (redis-py's default `pipeline()` does this) or a Lua script.",
        "pipeline **ไม่ใช่** transaction คำสั่งของ client อื่นอาจรันแทรกระหว่างคำสั่งใน pipeline ของเราได้ ถ้าต้องการให้รันต่อกันโดยไม่มีอะไรแทรก ให้ใช้ `MULTI`/`EXEC` (`pipeline()` ค่าเริ่มต้นของ redis-py ทำแบบนี้) หรือ Lua script",
      )},
      { h: L("Scripts from code", "เรียก script จากโค้ด") },
      { code: `# Python: register once, call like a function (uses EVALSHA under the hood)
release = r.register_script("""
if redis.call("GET", KEYS[1]) == ARGV[1] then
  return redis.call("DEL", KEYS[1])
end
return 0
""")
release(keys=["lock:x"], args=["tok"])      # 1 or 0`, lang: "py" },
      { tip: L(
        "Set timeouts. If Redis is slow or unreachable, a request should fail fast (or skip the cache) instead of hanging. In redis-py use `socket_timeout` and `socket_connect_timeout`; in node-redis use `socket: { connectTimeout }`. A cache outage should make your app slower, not take it down.",
        "ตั้ง timeout ด้วย ถ้า Redis ช้าหรือติดต่อไม่ได้ request ควรล้มเหลวอย่างรวดเร็ว (หรือข้าม cache ไป) แทนที่จะค้าง ใน redis-py ใช้ `socket_timeout` และ `socket_connect_timeout` ใน node-redis ใช้ `socket: { connectTimeout }` cache ที่ล่มควรทำให้แอปช้าลง ไม่ใช่ทำให้แอปล่ม",
      )},
      { summary: [
        L("Same commands from code: `(nil)` → `null`/`None`, `(integer)` → number.", "ใช้คำสั่งเดิมจากโค้ด: `(nil)` → `null`/`None`, `(integer)` → ตัวเลข"),
        L("node-redis: `createClient`, `connect`, `on(\"error\")`, `{ EX, NX, PX }` options.", "node-redis: `createClient`, `connect`, `on(\"error\")` และตัวเลือก `{ EX, NX, PX }`"),
        L("redis-py: `decode_responses=True`, `ex=`, `nx=`, `scan_iter`.", "redis-py: `decode_responses=True`, `ex=`, `nx=`, `scan_iter`"),
        L("Create one client per process and reuse it; redis-py pools connections.", "สร้าง client หนึ่งตัวต่อ process แล้วใช้ซ้ำ redis-py มี connection pool"),
        L("Pipelining cuts round trips but is not atomic; use MULTI/EXEC or Lua for that.", "pipelining ลด round trip แต่ไม่ atomic ถ้าต้องการ atomic ให้ใช้ MULTI/EXEC หรือ Lua"),
      ]},
    ],
  },
  {
    section: PROD,
    title: L("Security", "ความปลอดภัย"),
    blocks: [
      { p: L(
        "Redis was designed to run inside a trusted private network. A server reachable from the internet without a password is found by automated scanners within minutes, and attackers can read all your data, delete it, or abuse configuration commands to take over the machine. This lesson covers the few rules that prevent almost all Redis incidents.",
        "Redis ถูกออกแบบให้รันภายใน network ส่วนตัวที่ไว้ใจได้ server ที่เข้าถึงได้จาก internet โดยไม่มีรหัสผ่าน จะถูก scanner อัตโนมัติเจอภายในไม่กี่นาที และผู้โจมตีสามารถอ่านข้อมูลทั้งหมด ลบทิ้ง หรือใช้คำสั่งตั้งค่าในทางที่ผิดเพื่อยึดเครื่องได้ บทนี้สอนกฎไม่กี่ข้อที่ป้องกันเหตุร้ายเกี่ยวกับ Redis ได้เกือบทั้งหมด",
      )},
      { h: L("Rule 1: never expose Redis to the internet", "กฎข้อ 1: ห้ามเปิด Redis สู่ internet") },
      { p: L(
        "Only your application servers should be able to reach Redis. Use `bind` to listen only on a private address, keep **protected mode** on (it refuses outside connections when no password is set), and block port 6379 in the firewall or cloud security group.",
        "ควรมีแค่ server ของแอปเราที่เข้าถึง Redis ได้ ใช้ `bind` ให้ฟังเฉพาะที่อยู่ส่วนตัว เปิด **protected mode** ไว้ (มันจะปฏิเสธการเชื่อมต่อจากภายนอกเมื่อไม่ได้ตั้งรหัสผ่าน) และบล็อก port 6379 ที่ firewall หรือ security group ของ cloud",
      )},
      { code: `# redis.conf
bind 127.0.0.1 10.0.1.5        # localhost and the private network address only
protected-mode yes
port 6379`, lang: "text" },
      { warn: L(
        "`docker run -p 6379:6379 redis` publishes the port on **every** network interface of the host, which may include a public IP. On a server, use `-p 127.0.0.1:6379:6379`, or put Redis on a private Docker network with no published port at all.",
        "`docker run -p 6379:6379 redis` เปิด port บน **ทุก** network interface ของเครื่อง ซึ่งอาจรวมถึง IP สาธารณะ บน server ให้ใช้ `-p 127.0.0.1:6379:6379` หรือให้ Redis อยู่ใน Docker network ส่วนตัวโดยไม่เปิด port ออกไปเลย",
      )},
      { h: L("Rule 2: require a password, better an ACL user", "กฎข้อ 2: บังคับใช้รหัสผ่าน หรือดีกว่านั้นคือ user แบบ ACL") },
      { p: L(
        "By default the `default` user has no password and can run everything. `requirepass` sets a password for it. Since Redis 6, **ACLs** (access control lists) let you create named users with their own password, the keys they may touch, and the commands they may run. Give each app its own user with only what it needs.",
        "โดยค่าเริ่มต้น user ชื่อ `default` ไม่มีรหัสผ่านและรันได้ทุกอย่าง `requirepass` ตั้งรหัสผ่านให้มัน ตั้งแต่ Redis 6 **ACL** (access control list) ให้เราสร้าง user ที่มีชื่อ มีรหัสผ่านของตัวเอง กำหนด key ที่แตะได้ และคำสั่งที่รันได้ ให้แต่ละแอปมี user ของตัวเองที่มีสิทธิ์เท่าที่จำเป็น",
      )},
      { code: `redis> ACL SETUSER app on >s3cret ~app:* +@read +@write -@dangerous
OK
#   on            the user is enabled
#   >s3cret       its password
#   ~app:*        may only touch keys starting with app:
#   +@read +@write  may run read and write commands
#   -@dangerous   but not admin commands like FLUSHALL, CONFIG, KEYS

redis> ACL LIST
1) "user app on sanitize-payload #1ec1c2...cba0 ~app:* resetchannels -@all +@read +@write -@dangerous"
2) "user default on nopass sanitize-payload ~* &* +@all"`, lang: "text" },
      { p: L(
        "Note that `ACL LIST` shows a hash of the password (`#1ec1...`), never the password itself. Now see what this user can and cannot do:",
        "สังเกตว่า `ACL LIST` แสดง hash ของรหัสผ่าน (`#1ec1...`) ไม่เคยแสดงรหัสผ่านจริง ลองดูว่า user นี้ทำอะไรได้และไม่ได้:",
      )},
      { code: `redis> AUTH app wrong
(error) WRONGPASS invalid username-password pair or user is disabled.
redis> AUTH app s3cret
OK
redis> SET app:x 1
OK
redis> SET other 1                 # key outside ~app:*
(error) NOPERM No permissions to access a key
redis> FLUSHALL                    # a dangerous command
(error) NOPERM User app has no permissions to run the 'flushall' command`, lang: "text" },
      { p: L(
        "In code, put the user and password in the connection URL, read from an environment variable, never hard-coded: `redis://app:s3cret@10.0.1.5:6379`. Use `rediss://` (two s) for a TLS connection.",
        "ในโค้ด ให้ใส่ user และรหัสผ่านไว้ใน URL ของการเชื่อมต่อ โดยอ่านจาก environment variable ห้ามเขียนตายตัวในโค้ด: `redis://app:s3cret@10.0.1.5:6379` และใช้ `rediss://` (มี s สองตัว) สำหรับการเชื่อมต่อแบบ TLS",
      )},
      { h: L("Rule 3: encrypt traffic that leaves the machine", "กฎข้อ 3: เข้ารหัสข้อมูลที่ออกจากเครื่อง") },
      { p: L(
        "Redis traffic is plain text by default, including the password in `AUTH`. If clients connect across networks you do not fully control (between data centres, or to a managed cloud Redis), enable **TLS**. Managed services usually require it.",
        "ข้อมูลของ Redis เป็นข้อความธรรมดาโดยค่าเริ่มต้น รวมถึงรหัสผ่านใน `AUTH` ด้วย ถ้า client เชื่อมต่อข้าม network ที่เราไม่ได้ควบคุมทั้งหมด (ระหว่าง data centre หรือไปยัง Redis บน cloud แบบ managed) ให้เปิด **TLS** managed service ส่วนใหญ่บังคับใช้อยู่แล้ว",
      )},
      { h: L("Checklist", "รายการตรวจสอบ") },
      { list: [
        L("Redis is not reachable from the internet (bind, firewall, no public port).", "Redis เข้าถึงจาก internet ไม่ได้ (bind, firewall, ไม่เปิด port สาธารณะ)"),
        L("The `default` user is disabled or has a strong password; apps use their own ACL users.", "user `default` ถูกปิดหรือมีรหัสผ่านที่แข็งแรง และแอปใช้ user ACL ของตัวเอง"),
        L("Dangerous commands (`FLUSHALL`, `CONFIG`, `KEYS`, `DEBUG`) are denied to app users with `-@dangerous`.", "คำสั่งอันตราย (`FLUSHALL`, `CONFIG`, `KEYS`, `DEBUG`) ถูกห้ามสำหรับ user ของแอปด้วย `-@dangerous`"),
        L("Passwords come from environment variables or a secret manager, not from code in git.", "รหัสผ่านมาจาก environment variable หรือ secret manager ไม่ใช่จากโค้ดใน git"),
        L("TLS is on for traffic between machines you don't fully control.", "เปิด TLS สำหรับข้อมูลที่วิ่งระหว่างเครื่องที่เราไม่ได้ควบคุมทั้งหมด"),
      ]},
      { tip: L(
        "A good one-line answer to 'why is Redis fast?': 'Data is in RAM, its data structures are efficient, and a single-threaded event loop means no locking overhead. The trade-offs are memory cost and weaker durability than a disk database.'",
        "คำตอบประโยคเดียวที่ดีสำหรับ 'ทำไม Redis เร็ว?': 'ข้อมูลอยู่ใน RAM, data structure มีประสิทธิภาพ และ event loop แบบ single thread ทำให้ไม่ต้องเสียเวลากับ lock แลกกับค่า memory และ durability ที่ด้อยกว่า database บนดิสก์'",
      )},
      { summary: [
        L("Never expose port 6379 publicly; bind to private addresses, keep protected mode on.", "ห้ามเปิด port 6379 สู่สาธารณะ ให้ bind กับที่อยู่ส่วนตัว และเปิด protected mode ไว้"),
        L("Use ACL users with a password, limited keys (`~prefix:*`) and `-@dangerous`.", "ใช้ user แบบ ACL ที่มีรหัสผ่าน จำกัด key (`~prefix:*`) และใส่ `-@dangerous`"),
        L("Wrong password → `WRONGPASS`; forbidden key or command → `NOPERM`.", "รหัสผ่านผิด → `WRONGPASS` key หรือคำสั่งที่ไม่ได้รับอนุญาต → `NOPERM`"),
        L("Keep secrets in environment variables; use TLS (`rediss://`) across networks.", "เก็บความลับไว้ใน environment variable และใช้ TLS (`rediss://`) เมื่อข้าม network"),
      ]},
    ],
  },
];
