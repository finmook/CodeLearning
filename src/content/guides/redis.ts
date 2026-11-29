import { L, type Lesson } from "../types";

export const lessons: Lesson[] = [
  {
    title: L("Keys, strings & expiry", "Key, string และการหมดอายุ"),
    blocks: [
      { p: L(
        "Redis is a database that keeps everything **in memory**, so reads and writes take well under a millisecond. Teams use it as a cache in front of a slower database, a session store, a rate limiter, a leaderboard and a lightweight message queue. Unlike a SQL database, you don't design tables. You choose a **key** and a **data type** for each piece of data. This lesson starts with the simplest type, the string, and with expiry, which is what makes Redis such a good cache.",
        "Redis คือ database ที่เก็บทุกอย่าง **ใน memory** การอ่านและเขียนจึงใช้เวลาน้อยกว่าหนึ่งมิลลิวินาทีมาก ทีมต่างๆ ใช้มันเป็น cache หน้า database ที่ช้ากว่า ที่เก็บ session, ตัวจำกัด rate, leaderboard และคิวข้อความแบบเบาๆ ต่างจาก SQL database ตรงที่ไม่ต้องออกแบบตาราง แต่เลือก **key** และ **ชนิดข้อมูล** ให้ข้อมูลแต่ละชิ้น บทนี้เริ่มจากชนิดที่ง่ายที่สุดคือ string และการหมดอายุ ซึ่งเป็นสิ่งที่ทำให้ Redis เป็น cache ที่ดีมาก",
      )},
      { h: L("Naming keys", "การตั้งชื่อ key") },
      { p: L(
        "Every value lives under a key, and all keys share one flat namespace. By convention, keys are built from parts separated by colons, from general to specific: `user:42:profile`, `session:abc123`, `rate:login:10.0.0.1`. That keeps them readable and lets you scan by prefix.",
        "ทุกค่าเก็บอยู่ใต้ key และทุก key อยู่ใน namespace แบนๆ เดียวกัน ตามธรรมเนียม key สร้างจากหลายส่วนคั่นด้วย colon จากกว้างไปแคบ เช่น `user:42:profile`, `session:abc123`, `rate:login:10.0.0.1` ทำให้อ่านง่ายและ scan ตาม prefix ได้",
      )},
      { h: L("Strings and counters", "String และตัวนับ") },
      { p: L(
        "A Redis 'string' is any blob up to 512 MB: text, JSON or a number. `SET` and `GET` are the basics. If the value is a number, `INCR` adds to it **atomically**. Redis runs commands one at a time on a single main thread, so two clients calling `INCR` at the same moment can never lose an update. That makes counters trivial.",
        "'string' ใน Redis คือข้อมูลอะไรก็ได้ขนาดไม่เกิน 512 MB ทั้งข้อความ, JSON หรือตัวเลข `SET` และ `GET` เป็นพื้นฐาน ถ้าค่าเป็นตัวเลข `INCR` จะเพิ่มค่าแบบ **atomic** Redis รันคำสั่งทีละคำสั่งบน thread หลักเดียว client สองตัวที่เรียก `INCR` พร้อมกันจึงไม่มีทางทำค่าหาย ตัวนับจึงง่ายมาก",
      )},
      { code: `SET user:42:name "Ada"
GET user:42:name            # "Ada"
MGET a b c                  # several keys in one round trip

INCR page:views             # 1, 2, 3 ... atomic
INCRBY cart:42:total 150
DEL user:42:name` },
      { h: L("Expiry", "การหมดอายุ") },
      { p: L(
        "Any key can have a **TTL** (time to live). When it runs out, Redis deletes the key by itself. This is perfect for caches and sessions: you never have to write cleanup jobs. Set it in the same command with `EX` (seconds) or `PX` (milliseconds), or afterwards with `EXPIRE`.",
        "key ทุกตัวมี **TTL** (time to live) ได้ เมื่อหมดเวลา Redis จะลบ key ให้เอง เหมาะกับ cache และ session มาก ไม่ต้องเขียนงานลบข้อมูลเลย ตั้งค่าในคำสั่งเดียวกันได้ด้วย `EX` (วินาที) หรือ `PX` (มิลลิวินาที) หรือตั้งทีหลังด้วย `EXPIRE`",
      )},
      { code: `SET session:abc "data" EX 3600     # gone in 1 hour
EXPIRE user:42:name 60
TTL session:abc                    # seconds left; -1 = no expiry, -2 = key missing
PERSIST session:abc                # remove the expiry` },
      { h: L("Set-if-absent: the simplest lock", "ตั้งค่าเมื่อยังไม่มี: lock แบบง่ายที่สุด") },
      { p: L(
        "`NX` means 'only set if the key does **not** exist'. Only one client can win, so it works as a lock: whoever sets `lock:job` first owns it, and the TTL ensures the lock is freed even if that client crashes.",
        "`NX` แปลว่า 'ตั้งค่าเฉพาะเมื่อ key **ยังไม่มี**' มี client ชนะได้แค่ตัวเดียว จึงใช้เป็น lock ได้ ใครตั้ง `lock:job` ได้ก่อนเป็นเจ้าของ และ TTL ทำให้ lock ถูกปล่อยแม้ client นั้นจะ crash",
      )},
      { code: `SET lock:job "worker-1" NX PX 30000    # OK if we got it, nil if someone else has it` },
      { h: L("Finding keys safely", "การหา key อย่างปลอดภัย") },
      { warn: L(
        "`KEYS user:*` looks at **every** key and blocks the single thread while it does. On a production server with millions of keys, every other client freezes. Use `SCAN`, which returns a small batch plus a cursor to continue from.",
        "`KEYS user:*` ไล่ดู **ทุก** key และ block thread เดียวระหว่างนั้น บน server จริงที่มี key เป็นล้าน client อื่นจะค้างหมด ให้ใช้ `SCAN` ซึ่งคืนผลทีละชุดเล็กๆ พร้อม cursor สำหรับทำต่อ",
      )},
      { code: `SCAN 0 MATCH user:* COUNT 100     # returns [next_cursor, [keys...]]
SCAN 4821 MATCH user:* COUNT 100  # continue until the cursor is 0 again` },
      { summary: [
        L("Name keys `type:id:field`. Every command is atomic.", "ตั้งชื่อ key แบบ `type:id:field` และทุกคำสั่งเป็น atomic"),
        L("`INCR` gives race-free counters; `EX`/`EXPIRE` give automatic cleanup.", "`INCR` ให้ตัวนับที่ไม่มี race ส่วน `EX`/`EXPIRE` ลบข้อมูลให้อัตโนมัติ"),
        L("`SET key value NX PX ms` is a basic lock.", "`SET key value NX PX ms` คือ lock พื้นฐาน"),
        L("Never `KEYS *` in production; use `SCAN`.", "ห้ามใช้ `KEYS *` บน production ให้ใช้ `SCAN`"),
      ]},
    ],
  },
  {
    title: L("Hashes, lists, sets & sorted sets", "Hash, list, set และ sorted set"),
    blocks: [
      { p: L(
        "Strings are only the beginning. Redis's real strength is its built-in **data structures**, each with fast commands designed for one kind of question. Picking the right type is what turns a slow, complicated feature into one or two commands. This lesson walks through the four types you'll use most, with a typical use for each.",
        "string เป็นแค่จุดเริ่มต้น จุดแข็งจริงของ Redis คือ **data structure** ที่มีในตัว แต่ละตัวมีคำสั่งเร็วๆ ที่ออกแบบมาตอบคำถามแบบหนึ่ง การเลือกชนิดให้ถูกทำให้ feature ที่ช้าและซับซ้อนกลายเป็นแค่หนึ่งหรือสองคำสั่ง บทนี้พาดูชนิดข้อมูล 4 ตัวที่ใช้บ่อยที่สุด พร้อมตัวอย่างการใช้งานของแต่ละตัว",
      )},
      { h: L("Hash: an object with fields", "Hash: object ที่มี field") },
      { p: L(
        "A hash stores field-value pairs under one key, like a small JSON object. Unlike storing the whole object as one JSON string, you can read or update a **single field** without rewriting everything.",
        "hash เก็บคู่ field-value ไว้ใต้ key เดียว เหมือน object JSON เล็กๆ ต่างจากการเก็บทั้ง object เป็น JSON string ก้อนเดียว ตรงที่อ่านหรือแก้ **field เดียว** ได้โดยไม่ต้องเขียนทั้งก้อนใหม่",
      )},
      { code: `HSET user:42 name "Ada" plan "pro"
HGET user:42 name           # "Ada"
HGETALL user:42             # every field and value
HINCRBY user:42 logins 1    # atomic counter inside the hash` },
      { h: L("List: ordered, push and pop at both ends", "List: มีลำดับ, push และ pop ได้ทั้งสองฝั่ง") },
      { p: L(
        "A list is a linked list of strings. Adding or removing at either end is O(1). Use it for 'the latest N items' (push, then trim) or as a simple job queue. `BRPOP` **blocks** until an item arrives, so a worker can wait for jobs without polling.",
        "list คือ linked list ของ string การเพิ่มหรือลบที่ปลายใดปลายหนึ่งเป็น O(1) ใช้กับ 'N รายการล่าสุด' (push แล้ว trim) หรือเป็นคิวงานแบบง่าย `BRPOP` **รอ** จนกว่าจะมีรายการเข้ามา worker จึงรองานได้โดยไม่ต้องถามซ้ำๆ",
      )},
      { code: `LPUSH feed:42 "post:9"      # add to the front
LRANGE feed:42 0 9          # the latest 10
LTRIM feed:42 0 99          # keep only 100

LPUSH jobs "email:17"       # producer
BRPOP jobs 5                # worker: wait up to 5 s for a job` },
      { h: L("Set: unique members", "Set: สมาชิกไม่ซ้ำ") },
      { p: L(
        "A set holds unique strings with no order. Membership checks are O(1), and Redis can intersect or union sets on the server, which answers questions like 'mutual friends' in one command.",
        "set เก็บ string ที่ไม่ซ้ำกันและไม่มีลำดับ การเช็กว่าเป็นสมาชิกหรือไม่เป็น O(1) และ Redis หาส่วนร่วมหรือรวม set ได้บน server ตอบคำถามอย่าง 'เพื่อนที่มีร่วมกัน' ได้ในคำสั่งเดียว",
      )},
      { code: `SADD post:9:likes 42 7
SISMEMBER post:9:likes 42             # 1 = yes
SCARD post:9:likes                    # how many
SINTER user:1:friends user:2:friends  # mutual friends` },
      { h: L("Sorted set: members ranked by score", "Sorted set: สมาชิกที่เรียงตามคะแนน") },
      { p: L(
        "A sorted set is like a set, but every member has a numeric **score**, and Redis keeps members ordered by it. Adding and updating are O(log n), and reading a range by rank or score is fast. That makes leaderboards trivial. If the score is a timestamp, you also get time windows, used for rate limiting and scheduled jobs.",
        "sorted set เหมือน set แต่ทุกสมาชิกมี **score** เป็นตัวเลข และ Redis เรียงสมาชิกตาม score ไว้เสมอ การเพิ่มและอัปเดตเป็น O(log n) การอ่านช่วงตามอันดับหรือตาม score ก็เร็ว leaderboard จึงง่ายมาก และถ้า score เป็น timestamp ก็จะได้ช่วงเวลา ใช้ทำ rate limit และงานที่ตั้งเวลาไว้",
      )},
      { code: `ZADD leaderboard 1500 "ada" 1200 "bob"
ZINCRBY leaderboard 50 "bob"            # bob now 1250
ZREVRANGE leaderboard 0 9 WITHSCORES    # top 10, highest first
ZRANK leaderboard "ada"                 # position (0-based, lowest first)` },
      { h: L("How to choose", "วิธีเลือก") },
      { tip: L(
        "Pick the type by the question you'll ask. 'Get or update parts of an object' → hash. 'The latest N' or 'a queue' → list. 'Is X a member?' or 'what do these share?' → set. 'Ranked' or 'by time' → sorted set.",
        "เลือกชนิดตามคำถามที่จะใช้ 'ดึงหรือแก้บางส่วนของ object' → hash · 'N รายการล่าสุด' หรือ 'คิว' → list · 'X เป็นสมาชิกไหม?' หรือ 'มีอะไรร่วมกัน?' → set · 'จัดอันดับ' หรือ 'เรียงตามเวลา' → sorted set",
      )},
      { summary: [
        L("Hash = object with updatable fields.", "hash = object ที่แก้ทีละ field ได้"),
        L("List = O(1) at both ends; `LTRIM` for latest-N, `BRPOP` for queues.", "list = O(1) ทั้งสองฝั่ง ใช้ `LTRIM` กับ N ล่าสุด และ `BRPOP` กับคิว"),
        L("Set = unique membership plus server-side intersections.", "set = สมาชิกไม่ซ้ำ และหาส่วนร่วมบน server ได้"),
        L("Sorted set = ranked by score; use it for leaderboards and time windows.", "sorted set = เรียงตาม score ใช้กับ leaderboard และช่วงเวลา"),
      ]},
    ],
  },
  {
    title: L("Caching patterns", "รูปแบบการทำ cache"),
    blocks: [
      { p: L(
        "The most common reason to add Redis is caching: keep a copy of expensive results (database queries, API calls) in memory so most requests never reach the slow system. Caching sounds simple, but it has well-known failure modes, and interviewers expect you to name them. This lesson covers the standard pattern, the alternatives, and the problems to watch for.",
        "เหตุผลที่พบบ่อยที่สุดในการเพิ่ม Redis คือทำ cache: เก็บสำเนาของผลลัพธ์ที่คำนวณแพง (query database, เรียก API) ไว้ใน memory request ส่วนใหญ่จึงไม่ต้องไปถึงระบบที่ช้า การทำ cache ฟังดูง่าย แต่มีรูปแบบความล้มเหลวที่รู้จักกันดี และผู้สัมภาษณ์คาดหวังให้เราบอกชื่อได้ บทนี้สอนรูปแบบมาตรฐาน ทางเลือกอื่น และปัญหาที่ต้องระวัง",
      )},
      { h: L("Cache-aside", "Cache-aside") },
      { p: L(
        "**Cache-aside** (also called lazy loading) is the default. When reading, check the cache first. On a **hit**, return it. On a **miss**, load from the database, store the result in the cache with a TTL, and return it. The TTL is a safety net: even if something goes wrong, stale data disappears by itself eventually.",
        "**Cache-aside** (หรือ lazy loading) คือรูปแบบมาตรฐาน ตอนอ่านให้เช็ก cache ก่อน ถ้า **เจอ (hit)** ก็คืนค่านั้น ถ้า **ไม่เจอ (miss)** ให้โหลดจาก database เก็บผลลัพธ์ลง cache พร้อม TTL แล้วคืนค่า TTL เป็นตาข่ายรองรับ แม้จะมีอะไรผิดพลาด ข้อมูลเก่าก็จะหายไปเองในที่สุด",
      )},
      { code: `async function getUser(id: string) {
  const key = \`user:\${id}\`;
  const hit = await redis.get(key);
  if (hit) return JSON.parse(hit);                             // cache hit

  const user = await db.user.findUnique({ where: { id } });   // cache miss
  await redis.set(key, JSON.stringify(user), { EX: 300 });     // keep for 5 minutes
  return user;
}`, lang: "ts" },
      { h: L("Invalidating on write", "การลบ cache เมื่อเขียน") },
      { p: L(
        "When the data changes, **delete** the cache key rather than trying to update it. The next read will miss and load fresh data. Patching the cached copy is risky: two concurrent writers can apply their changes in a different order to the cache than to the database, leaving the cache wrong until the TTL expires.",
        "เมื่อข้อมูลเปลี่ยน ให้ **ลบ** key ใน cache แทนที่จะพยายามแก้ค่า การอ่านครั้งถัดไปจะ miss แล้วโหลดข้อมูลใหม่ การแก้สำเนาใน cache นั้นเสี่ยง เพราะผู้เขียนสองคนที่ทำพร้อมกันอาจแก้ cache คนละลำดับกับ database ทำให้ cache ผิดจนกว่า TTL จะหมด",
      )},
      { code: `async function updateUser(id: string, data: Partial<User>) {
  await db.user.update({ where: { id }, data });
  await redis.del(\`user:\${id}\`);        // invalidate; the next read refills it
}`, lang: "ts" },
      { h: L("Other write strategies", "กลยุทธ์การเขียนแบบอื่น") },
      { list: [
        L("**Write-through:** write to the cache and the database together, so the cache is always warm. Writes get slower, and you cache data nobody may read.", "**Write-through:** เขียนทั้ง cache และ database พร้อมกัน cache จึงพร้อมใช้เสมอ แต่การเขียนช้าลง และอาจ cache ข้อมูลที่ไม่มีใครอ่าน"),
        L("**Write-behind:** write to the cache, then flush to the database later in batches. Writes are very fast, but if Redis dies before flushing, the data is lost.", "**Write-behind:** เขียนลง cache แล้วค่อย flush ลง database เป็นชุดทีหลัง การเขียนเร็วมาก แต่ถ้า Redis ล่มก่อน flush ข้อมูลจะหาย"),
      ]},
      { h: L("Cache stampede", "Cache stampede") },
      { p: L(
        "A very popular key expires. In the next millisecond, thousands of requests miss at the same time and all hit the database together, which can take it down. This is a **cache stampede** (also called a thundering herd). Common fixes: let only one request rebuild the value (take a short `SET NX` lock; the others wait briefly or serve stale data); add random **jitter** to TTLs so keys don't expire together; or refresh hot keys shortly before they expire.",
        "key ที่ใช้บ่อยมากหมดอายุ ในมิลลิวินาทีถัดมา request นับพันตัว miss พร้อมกันและวิ่งเข้า database พร้อมกัน จนอาจทำให้มันล่ม นี่คือ **cache stampede** (หรือ thundering herd) วิธีแก้ที่นิยม: ให้แค่ request เดียวสร้างค่าใหม่ (ใช้ lock `SET NX` สั้นๆ ตัวอื่นรอสักครู่หรือใช้ข้อมูลเก่าไปก่อน) สุ่ม **jitter** ให้ TTL เพื่อไม่ให้ key หมดอายุพร้อมกัน หรือ refresh key ที่ใช้บ่อยก่อนหมดอายุเล็กน้อย",
      )},
      { h: L("When memory fills up", "เมื่อ memory เต็ม") },
      { p: L(
        "Redis has a memory limit (`maxmemory`). What happens at the limit is set by `maxmemory-policy`. For a pure cache, use `allkeys-lru`, which evicts the least recently used keys. If Redis also holds data that must never be evicted, use `volatile-lru`, which only evicts keys that have a TTL. The default, `noeviction`, rejects writes once memory is full.",
        "Redis มีขีดจำกัด memory (`maxmemory`) สิ่งที่เกิดเมื่อถึงขีดจำกัดกำหนดด้วย `maxmemory-policy` ถ้าใช้เป็น cache ล้วนให้ใช้ `allkeys-lru` ซึ่งลบ key ที่ไม่ได้ใช้นานที่สุด ถ้า Redis เก็บข้อมูลที่ห้ามถูกลบด้วย ให้ใช้ `volatile-lru` ซึ่งลบเฉพาะ key ที่มี TTL ส่วนค่าเริ่มต้น `noeviction` จะปฏิเสธการเขียนเมื่อ memory เต็ม",
      )},
      { summary: [
        L("Cache-aside: read the cache → on a miss, load and set with a TTL.", "cache-aside: อ่าน cache → ถ้า miss ให้โหลดแล้ว set พร้อม TTL"),
        L("On writes, delete the key; don't patch it.", "ตอนเขียน ให้ลบ key อย่าแก้ค่า"),
        L("Write-through keeps the cache warm; write-behind is fast but can lose data.", "write-through ทำให้ cache พร้อมเสมอ write-behind เร็วแต่ข้อมูลอาจหาย"),
        L("Prevent stampedes with a rebuild lock, TTL jitter or early refresh; use `allkeys-lru` for a pure cache.", "ป้องกัน stampede ด้วย lock สำหรับสร้างค่าใหม่, สุ่ม TTL หรือ refresh ล่วงหน้า และใช้ `allkeys-lru` กับ cache ล้วน"),
      ]},
    ],
  },
  {
    title: L("Atomicity: transactions, Lua & locks", "Atomicity: transaction, Lua และ lock"),
    blocks: [
      { p: L(
        "Each Redis command is atomic on its own. Trouble starts when you need **several** commands to act as one, like 'read the stock, then decrement it if it's above zero'. Between your read and your write, another client can sneak in. This lesson covers three tools for that: `MULTI/EXEC` transactions, `WATCH` for optimistic locking, and Lua scripts. Then it shows how to build a correct distributed lock.",
        "แต่ละคำสั่งของ Redis เป็น atomic ในตัวมันเอง ปัญหาเริ่มเมื่อต้องการให้ **หลาย** คำสั่งทำงานเป็นหนึ่งเดียว เช่น 'อ่านสต็อก แล้วลดลงถ้ายังมากกว่าศูนย์' ระหว่างที่อ่านกับเขียน client อื่นอาจแทรกเข้ามาได้ บทนี้สอนเครื่องมือ 3 อย่าง: transaction แบบ `MULTI/EXEC`, `WATCH` สำหรับ optimistic locking และ Lua script แล้วจึงแสดงวิธีสร้าง distributed lock ที่ถูกต้อง",
      )},
      { h: L("MULTI / EXEC", "MULTI / EXEC") },
      { p: L(
        "`MULTI` starts queuing commands, and `EXEC` runs them all in order with nothing from other clients in between. That guarantees **isolation**: nobody sees a half-done state.",
        "`MULTI` เริ่มเก็บคำสั่งเข้าคิว และ `EXEC` รันทั้งหมดตามลำดับ โดยไม่มีคำสั่งจาก client อื่นแทรก จึงรับประกัน **isolation**: ไม่มีใครเห็นสถานะที่ทำไปครึ่งๆ กลางๆ",
      )},
      { code: `MULTI
INCR stock:sold
DECR stock:left
EXEC                # both run back to back`, lang: "bash" },
      { warn: L(
        "Redis transactions **don't roll back**. If one command fails at runtime (say, `INCR` on a non-number), the others still run. Also, you can't use a value read inside `MULTI` to decide what to do next, because the commands only run at `EXEC`.",
        "transaction ของ Redis **ไม่มี rollback** ถ้าคำสั่งหนึ่งล้มเหลวตอน runtime (เช่น `INCR` กับค่าที่ไม่ใช่ตัวเลข) คำสั่งอื่นยังรันต่อ และเราใช้ค่าที่อ่านภายใน `MULTI` มาตัดสินใจขั้นต่อไปไม่ได้ เพราะคำสั่งทั้งหมดจะรันตอน `EXEC` เท่านั้น",
      )},
      { h: L("WATCH: optimistic locking", "WATCH: optimistic locking") },
      { p: L(
        "`WATCH` a key, read it, then start `MULTI`. If any other client changed the watched key before your `EXEC`, the transaction is cancelled (`EXEC` returns nil), and you retry. This is the same optimistic idea as a version column in SQL.",
        "`WATCH` key ไว้ อ่านค่า แล้วเริ่ม `MULTI` ถ้ามี client อื่นแก้ key ที่ watch ไว้ก่อน `EXEC` ของเรา transaction จะถูกยกเลิก (`EXEC` คืน nil) แล้วเราก็ retry เป็นแนวคิด optimistic แบบเดียวกับคอลัมน์ version ใน SQL",
      )},
      { code: `WATCH balance:42
GET balance:42          # read, and check it in your code
MULTI
DECRBY balance:42 100
EXEC                    # nil if balance:42 changed since WATCH → retry`, lang: "bash" },
      { h: L("Lua scripts", "Lua script") },
      { p: L(
        "For real read-modify-write logic, send a **Lua script**. Redis runs the whole script atomically, so no other command can run in the middle, and the script can use `if` statements on the values it reads. Here is a fixed-window rate limiter: allow 10 requests per 60 seconds.",
        "สำหรับ logic แบบอ่าน-แก้-เขียนจริงๆ ให้ส่ง **Lua script** Redis รันทั้ง script แบบ atomic ไม่มีคำสั่งอื่นแทรกกลางทางได้ และ script ใช้ `if` กับค่าที่อ่านมาได้ ตัวอย่างนี้คือตัวจำกัด rate แบบ fixed window: ให้ได้ 10 request ต่อ 60 วินาที",
      )},
      { code: `-- EVAL <script> 1 rate:user:42 10 60
local n = redis.call("INCR", KEYS[1])
if n == 1 then redis.call("EXPIRE", KEYS[1], ARGV[2]) end   -- first hit starts the window
if n > tonumber(ARGV[1]) then return 0 end                  -- over the limit
return 1`, lang: "text" },
      { h: L("A correct distributed lock", "Distributed lock ที่ถูกต้อง") },
      { p: L(
        "When several servers must not do the same job at once, use a Redis lock. Two details make it safe. First, acquire with `NX` **and** a TTL, so a crashed holder doesn't block everyone forever. Second, store a **random token** as the value and only delete the lock if the token is still yours. Otherwise you might delete a lock that expired and was taken by someone else. The check and the delete must happen together, so use a Lua script.",
        "เมื่อหลาย server ห้ามทำงานเดียวกันพร้อมกัน ให้ใช้ lock ใน Redis มีสองรายละเอียดที่ทำให้ปลอดภัย อย่างแรก ขอ lock ด้วย `NX` **และ** TTL เพื่อไม่ให้ผู้ถือที่ crash ไปแล้ว block ทุกคนตลอดไป อย่างที่สอง เก็บ **token แบบสุ่ม** เป็นค่า และลบ lock เฉพาะเมื่อ token ยังเป็นของเรา ไม่งั้นอาจลบ lock ที่หมดอายุไปแล้วและคนอื่นถือต่ออยู่ การเช็กกับการลบต้องเกิดพร้อมกัน จึงต้องใช้ Lua script",
      )},
      { code: `SET lock:order:9 <random-token> NX PX 30000      # acquire
# ... do the work ...
# release, only if we still own it:
if redis.call("GET", KEYS[1]) == ARGV[1] then
  return redis.call("DEL", KEYS[1])
end
return 0`, lang: "text" },
      { summary: [
        L("MULTI/EXEC runs commands back to back but has no rollback.", "MULTI/EXEC รันคำสั่งต่อกันโดยไม่มีอะไรแทรก แต่ไม่มี rollback"),
        L("WATCH cancels EXEC if a watched key changed: optimistic locking.", "WATCH ยกเลิก EXEC ถ้า key ที่ watch ไว้เปลี่ยน: optimistic locking"),
        L("Lua scripts are fully atomic and can branch on values.", "Lua script เป็น atomic ทั้งหมดและใช้ if กับค่าได้"),
        L("Lock = `SET NX PX` + random token + Lua compare-and-delete.", "lock = `SET NX PX` + token แบบสุ่ม + Lua ที่เช็กแล้วลบ"),
      ]},
    ],
  },
  {
    title: L("Pub/sub, streams, persistence & scaling", "Pub/sub, stream, persistence และการ scale"),
    blocks: [
      { p: L(
        "The last lesson covers using Redis for messaging between services, how Redis avoids losing your data even though it lives in memory, and how to scale beyond one server. These are the 'how does it work in production?' questions interviewers ask after the basics.",
        "บทสุดท้ายสอนการใช้ Redis ส่งข้อความระหว่าง service วิธีที่ Redis ไม่ทำข้อมูลหายแม้จะเก็บใน memory และการ scale ให้เกินหนึ่ง server นี่คือคำถาม 'ใช้งานจริงทำงานอย่างไร?' ที่ผู้สัมภาษณ์ถามต่อจากพื้นฐาน",
      )},
      { h: L("Pub/sub: fire and forget", "Pub/sub: ส่งแล้วจบ") },
      { p: L(
        "With pub/sub, publishers send messages to a **channel**, and every client subscribed at that moment receives them. Nothing is stored: if a subscriber is offline, it misses the message. That's fine for live updates like 'someone is typing' or cache-invalidation signals, but not for work that must happen.",
        "ใน pub/sub ผู้ส่งส่งข้อความไปที่ **channel** และทุก client ที่ subscribe อยู่ตอนนั้นจะได้รับ ไม่มีการเก็บข้อมูล ถ้าผู้รับ offline ก็จะพลาดข้อความ เหมาะกับการอัปเดตสดอย่าง 'มีคนกำลังพิมพ์' หรือสัญญาณให้ลบ cache แต่ไม่เหมาะกับงานที่ต้องทำให้สำเร็จ",
      )},
      { code: `SUBSCRIBE chat:room1           # client A waits for messages
PUBLISH chat:room1 "hi"        # client B: delivered to everyone subscribed right now` },
      { h: L("Streams: a durable log", "Stream: log ที่ไม่หาย") },
      { p: L(
        "A **stream** is an append-only log where every entry gets an ID and stays stored. **Consumer groups** let several workers share the work: each entry goes to one worker in the group, and the worker must **acknowledge** it with `XACK`. Unacknowledged entries can be claimed by another worker if the first one dies. Use streams for job and event queues where messages must not be lost.",
        "**stream** คือ log ที่เขียนต่อท้ายอย่างเดียว ทุกรายการมี ID และถูกเก็บไว้ **consumer group** ให้ worker หลายตัวแบ่งงานกัน แต่ละรายการไปที่ worker หนึ่งตัวในกลุ่ม และ worker ต้อง **ack** ด้วย `XACK` รายการที่ยังไม่ ack ให้ worker ตัวอื่นรับไปทำได้ถ้าตัวแรกตาย ใช้ stream กับคิวงานหรือ event ที่ห้ามทำข้อความหาย",
      )},
      { code: `XADD orders * id 9 total 450                      # append; * = auto ID
XGROUP CREATE orders billing $ MKSTREAM           # a consumer group called billing
XREADGROUP GROUP billing w1 COUNT 10 STREAMS orders >   # worker w1 takes new entries
XACK orders billing 1700000000000-0               # done with that entry` },
      { h: L("Persistence: RDB and AOF", "Persistence: RDB และ AOF") },
      { p: L(
        "Data lives in RAM, but Redis can save it to disk so a restart doesn't lose everything. **RDB** takes point-in-time snapshots every few minutes: compact files and fast restarts, but you can lose the writes since the last snapshot. **AOF** (append-only file) logs every write; with `appendfsync everysec` you lose at most about one second. Many deployments enable both.",
        "ข้อมูลอยู่ใน RAM แต่ Redis บันทึกลงดิสก์ได้ การ restart จึงไม่ทำทุกอย่างหาย **RDB** ถ่าย snapshot ทุกไม่กี่นาที ไฟล์เล็กและ restart เร็ว แต่อาจเสียการเขียนตั้งแต่ snapshot ล่าสุด **AOF** (append-only file) บันทึกทุกการเขียน ถ้าตั้ง `appendfsync everysec` จะเสียข้อมูลไม่เกินประมาณหนึ่งวินาที หลายระบบเปิดใช้ทั้งสองแบบ",
      )},
      { h: L("Scaling and high availability", "การ scale และ high availability") },
      { list: [
        L("**Replication:** one primary takes writes; replicas copy it and can serve reads. Replication is asynchronous, so a replica may be slightly behind.", "**Replication:** primary หนึ่งตัวรับการเขียน replica คัดลอกจากมันและให้บริการการอ่านได้ replication เป็นแบบ asynchronous replica จึงอาจตามหลังเล็กน้อย"),
        L("**Sentinel:** watches the primary and promotes a replica automatically if the primary fails.", "**Sentinel:** เฝ้าดู primary และเลื่อน replica ขึ้นมาแทนอัตโนมัติถ้า primary ล่ม"),
        L("**Cluster:** splits keys across several primaries using 16,384 hash slots, so data and writes scale out. Commands that touch several keys need them in the same slot; force that with a **hash tag**, e.g. `{user:42}:cart` and `{user:42}:orders`.", "**Cluster:** แบ่ง key ไปหลาย primary ด้วย hash slot 16,384 ช่อง ข้อมูลและการเขียนจึงขยายได้ คำสั่งที่ใช้หลาย key ต้องให้ key อยู่ slot เดียวกัน บังคับได้ด้วย **hash tag** เช่น `{user:42}:cart` และ `{user:42}:orders`"),
      ]},
      { tip: L(
        "A good one-line answer to 'why is Redis fast?': 'Data is in RAM, its data structures are efficient, and a single-threaded event loop means no locking overhead. The trade-offs are memory cost and weaker durability than a disk database.'",
        "คำตอบประโยคเดียวที่ดีสำหรับ 'ทำไม Redis เร็ว?': 'ข้อมูลอยู่ใน RAM, data structure มีประสิทธิภาพ และ event loop แบบ single thread ทำให้ไม่ต้องเสียเวลากับ lock แลกกับค่า memory และ durability ที่ด้อยกว่า database บนดิสก์'",
      )},
      { summary: [
        L("Pub/sub has no storage: offline subscribers miss messages.", "pub/sub ไม่เก็บข้อมูล ผู้รับที่ offline จะพลาดข้อความ"),
        L("Streams + consumer groups + XACK = a durable work queue.", "stream + consumer group + XACK = คิวงานที่ไม่หาย"),
        L("RDB = snapshots; AOF = write log (about 1 s of loss with everysec).", "RDB = snapshot, AOF = log การเขียน (เสียประมาณ 1 วินาทีเมื่อใช้ everysec)"),
        L("Replicas for reads, Sentinel for failover, Cluster for sharding; hash tags keep keys together.", "replica สำหรับการอ่าน, Sentinel สำหรับ failover, Cluster สำหรับ sharding และ hash tag ทำให้ key อยู่ด้วยกัน"),
      ]},
    ],
  },
];
