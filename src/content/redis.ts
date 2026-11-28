import { L, type Stack } from "./types";

export const redis: Stack = {
  id: "redis",
  name: "Redis",
  group: "backend",
  lang: "bash",
  tagline: L("In-memory data structures, very fast", "data structure ใน memory ที่เร็วมาก"),
  blurb: L(
    "Redis keeps data in memory and gives you strings, hashes, lists, sets, sorted sets and streams, each with O(1) or O(log n) commands. Learn the types, caching patterns, expiry, locks, pub/sub and persistence.",
    "Redis เก็บข้อมูลใน memory และมี string, hash, list, set, sorted set และ stream ให้ใช้ โดยแต่ละคำสั่งเป็น O(1) หรือ O(log n) บทนี้สอนชนิดข้อมูล รูปแบบการทำ cache การหมดอายุ lock, pub/sub และ persistence",
  ),
  lessons: [
    {
      title: L("Keys, strings & expiry", "Key, string และการหมดอายุ"),
      blocks: [
        { p: L(
          "Every value lives under a key. Name keys with colons for structure, e.g. `user:42:profile`. Redis executes commands on one main thread, so **each command is atomic**.",
          "ทุกค่าเก็บอยู่ใต้ key ตั้งชื่อ key ด้วยเครื่องหมาย `:` เพื่อจัดโครงสร้าง เช่น `user:42:profile` Redis รันคำสั่งบน thread หลักเดียว **ทุกคำสั่งจึงเป็น atomic**",
        )},
        { code: `SET user:42:name "Ada"
GET user:42:name
SET session:abc "data" EX 3600      # expires in 1 hour
SET lock:job "me" NX PX 30000       # only if Not eXists, 30 s → a simple lock
INCR page:views                     # atomic counter
INCRBY cart:42:total 150
TTL session:abc                     # seconds left (-1 = no expiry, -2 = missing)
EXPIRE user:42:name 60
DEL user:42:name
MGET a b c                          # several keys in one round trip
SCAN 0 MATCH user:* COUNT 100       # iterate safely; never use KEYS * in production` },
        { warn: L(
          "`KEYS *` is O(n) and blocks the single thread for every other client. Use `SCAN`, which returns a cursor.",
          "`KEYS *` เป็น O(n) และ block thread เดียวที่มี ทำให้ client อื่นค้าง ให้ใช้ `SCAN` ที่คืน cursor แทน",
        )},
      ],
    },
    {
      title: L("Hashes, lists, sets & sorted sets", "Hash, list, set และ sorted set"),
      blocks: [
        { code: `# Hash: an object with fields
HSET user:42 name "Ada" plan "pro"
HGET user:42 name
HGETALL user:42
HINCRBY user:42 logins 1

# List: push/pop at both ends → queues and recent items
LPUSH feed:42 "post:9"
LRANGE feed:42 0 9                  # latest 10
LTRIM feed:42 0 99                  # keep only 100
BRPOP jobs 5                        # blocking pop, waits up to 5 s

# Set: unique members
SADD post:9:likes 42 7
SISMEMBER post:9:likes 42
SINTER user:1:friends user:2:friends   # mutual friends

# Sorted set: members ordered by score → leaderboards, rate limits, schedules
ZADD leaderboard 1500 "ada" 1200 "bob"
ZINCRBY leaderboard 50 "bob"
ZREVRANGE leaderboard 0 9 WITHSCORES   # top 10
ZRANK leaderboard "ada"` },
        { tip: L(
          "Pick the type by the question you will ask: 'get the whole object' → hash · 'latest N' → list · 'is X a member / intersections' → set · 'ranked or by time' → sorted set.",
          "เลือกชนิดข้อมูลตามคำถามที่จะใช้: 'ดึงทั้ง object' → hash · 'N รายการล่าสุด' → list · 'X เป็นสมาชิกไหม / หาส่วนร่วม' → set · 'จัดอันดับหรือเรียงตามเวลา' → sorted set",
        )},
      ],
    },
    {
      title: L("Caching patterns", "รูปแบบการทำ cache"),
      blocks: [
        { code: `async function getUser(id: string) {
  const key = \`user:\${id}\`;
  const hit = await redis.get(key);
  if (hit) return JSON.parse(hit);                 // cache hit

  const user = await db.user.findUnique({ where: { id } });   // cache miss
  await redis.set(key, JSON.stringify(user), { EX: 300 });     // cache-aside with a TTL
  return user;
}

async function updateUser(id: string, data: Partial<User>) {
  await db.user.update({ where: { id }, data });
  await redis.del(\`user:\${id}\`);                  // invalidate, don't try to patch the cache
}`, lang: "ts" },
        { list: [
          L("**Cache-aside** (lazy loading): the app reads the cache and falls back to the database. This is the most common pattern.", "**Cache-aside** (lazy loading): app อ่าน cache ก่อน ถ้าไม่เจอค่อยไป database เป็นรูปแบบที่ใช้บ่อยที่สุด"),
          L("**Write-through**: write to the cache and the database together. **Write-behind**: write to the cache and flush to the database later (faster, but you can lose data).", "**Write-through**: เขียน cache และ database พร้อมกัน · **Write-behind**: เขียน cache แล้วค่อยเขียนลง database ทีหลัง (เร็วกว่าแต่ข้อมูลอาจหาย)"),
          L("**Cache stampede**: a hot key expires and thousands of requests hit the database at once. Fix it with a lock (`SET NX`) so one request refreshes, with jittered TTLs, or with early refresh.", "**Cache stampede**: key ที่ใช้บ่อยหมดอายุ แล้ว request นับพันวิ่งเข้า database พร้อมกัน แก้ด้วย lock (`SET NX`) ให้ request เดียวเป็นคน refresh, สุ่ม TTL ให้ต่างกัน หรือ refresh ล่วงหน้า"),
          L("**Eviction** when memory is full is set by `maxmemory-policy`, e.g. `allkeys-lru` for a pure cache or `volatile-lru` (only keys with a TTL).", "**Eviction** เมื่อ memory เต็มกำหนดด้วย `maxmemory-policy` เช่น `allkeys-lru` สำหรับใช้เป็น cache ล้วน หรือ `volatile-lru` (เฉพาะ key ที่มี TTL)"),
        ]},
      ],
    },
    {
      title: L("Atomicity: transactions, Lua & locks", "Atomicity: transaction, Lua และ lock"),
      blocks: [
        { code: `MULTI                     # queue commands
INCR stock:sold
DECR stock:left
EXEC                      # run all of them in order, with no other command in between

WATCH balance:42          # optimistic lock: EXEC fails if the key changed
MULTI
DECRBY balance:42 100
EXEC`, lang: "bash" },
        { code: `-- Lua script: read-modify-write as ONE atomic step
-- EVAL script 1 rate:42 10 60
local n = redis.call("INCR", KEYS[1])
if n == 1 then redis.call("EXPIRE", KEYS[1], ARGV[2]) end
if n > tonumber(ARGV[1]) then return 0 end   -- over the limit
return 1`, lang: "text" },
        { warn: L(
          "MULTI/EXEC does **not roll back**: if one command fails at runtime, the others still run. For conditional logic use WATCH or a Lua script.",
          "MULTI/EXEC **ไม่มี rollback** ถ้าคำสั่งหนึ่งล้มเหลวตอน runtime คำสั่งอื่นยังรันต่อ ถ้าต้องมีเงื่อนไขให้ใช้ WATCH หรือ Lua script",
        )},
        { h: L("Distributed lock", "Distributed lock") },
        { code: `SET lock:order:9 <random-token> NX PX 30000     # acquire with a timeout
# ... do the work ...
# release ONLY if you still own it (use a Lua script so check + delete is atomic):
if redis.call("GET", KEYS[1]) == ARGV[1] then return redis.call("DEL", KEYS[1]) end`, lang: "text" },
      ],
    },
    {
      title: L("Pub/sub, streams, persistence & scaling", "Pub/sub, stream, persistence และการ scale"),
      blocks: [
        { code: `PUBLISH chat:room1 "hi"          # fire-and-forget: offline subscribers miss it
SUBSCRIBE chat:room1

XADD orders * id 9 total 450      # stream: an append-only log with IDs
XGROUP CREATE orders billing $ MKSTREAM
XREADGROUP GROUP billing w1 COUNT 10 STREAMS orders >
XACK orders billing 1700000000000-0   # acknowledge once processed` },
        { list: [
          L("**Pub/sub** has no storage: good for live notifications. **Streams** persist messages, support consumer groups and need acks: good for job and event queues.", "**Pub/sub** ไม่เก็บข้อมูล เหมาะกับการแจ้งเตือนสด · **Stream** เก็บ message ไว้ มี consumer group และต้อง ack เหมาะกับคิวงานหรือ event"),
          L("**Persistence**: **RDB** takes point-in-time snapshots (compact, can lose recent writes). **AOF** logs every write (`appendfsync everysec` loses at most about 1 s). Many deployments use both.", "**Persistence**: **RDB** ถ่าย snapshot เป็นช่วงๆ (เล็ก แต่อาจเสียข้อมูลล่าสุด) · **AOF** บันทึกทุกการเขียน (`appendfsync everysec` เสียไม่เกินราว 1 วินาที) หลายระบบใช้ทั้งสองแบบ"),
          L("**Replication**: one primary and read replicas. **Sentinel** handles automatic failover. **Cluster** shards keys over 16,384 hash slots; multi-key commands need keys in the same slot (`{user:42}:cart` hash tags).", "**Replication**: primary หนึ่งตัวกับ read replica · **Sentinel** ทำ failover อัตโนมัติ · **Cluster** แบ่ง key ลง 16,384 hash slot คำสั่งที่ใช้หลาย key ต้องอยู่ slot เดียวกัน (ใช้ hash tag เช่น `{user:42}:cart`)"),
        ]},
        { tip: L(
          "Interview one-liner: 'Redis is fast because data is in RAM, its data structures are efficient, and its single-threaded event loop avoids locking. The trade-offs are memory cost and durability.'",
          "ประโยคเดียวตอนสัมภาษณ์: 'Redis เร็วเพราะข้อมูลอยู่ใน RAM, data structure มีประสิทธิภาพ และ event loop แบบ single thread ไม่ต้องใช้ lock แลกกับค่า memory และเรื่อง durability'",
        )},
      ],
    },
  ],
  quiz: [
    { type: "mcq", q: L("Why should you avoid `KEYS *` in production?", "ทำไมไม่ควรใช้ `KEYS *` บน production?"),
      options: [L("It is deprecated", "เลิกใช้แล้ว"), L("It is O(n) and blocks the single thread", "เป็น O(n) และ block thread เดียวที่มี"), L("It deletes keys", "ลบ key"), L("It only works in Cluster mode", "ใช้ได้เฉพาะ Cluster")], answer: 1,
      explain: L("Use `SCAN` with a cursor instead.", "ให้ใช้ `SCAN` ที่มี cursor แทน") },
    { type: "fill", q: L("Set a key only if it does not already exist, expiring in 30 s.", "ตั้งค่า key เฉพาะเมื่อยังไม่มี และหมดอายุใน 30 วินาที"), lang: "bash", code: `SET lock:job me ____ EX 30`, answer: ["NX"],
      explain: L("`NX` = only if not exists. It is the basis of a simple lock.", "`NX` = เฉพาะเมื่อยังไม่มี เป็นพื้นฐานของ lock แบบง่าย") },
    { type: "mcq", q: L("Best data type for a game leaderboard?", "ชนิดข้อมูลที่เหมาะกับ leaderboard ของเกมที่สุด?"),
      options: ["List", "Set", "Sorted set", "String"], answer: 2,
      explain: L("A sorted set orders members by score: ZINCRBY, ZREVRANGE.", "sorted set เรียงสมาชิกตาม score: ZINCRBY, ZREVRANGE") },
    { type: "mcq", q: L("What happens if one command in MULTI/EXEC fails at runtime?", "ถ้าคำสั่งหนึ่งใน MULTI/EXEC ล้มเหลวตอน runtime เกิดอะไรขึ้น?"),
      options: [L("Everything rolls back", "rollback ทั้งหมด"), L("The other commands still run; there is no rollback", "คำสั่งอื่นยังทำงานต่อ ไม่มี rollback"), L("Redis restarts", "Redis restart"), L("EXEC retries", "EXEC retry")], answer: 1,
      explain: L("Use WATCH or a Lua script when you need conditional atomicity.", "ถ้าต้องการ atomicity แบบมีเงื่อนไขให้ใช้ WATCH หรือ Lua script") },
    { type: "mcq", q: L("You need messages to survive while a consumer is offline. Use…", "ต้องการให้ message ไม่หายระหว่างที่ consumer offline ควรใช้…"),
      options: ["PUBLISH/SUBSCRIBE", L("Streams with consumer groups", "Stream + consumer group"), "SET with EX", "INCR"], answer: 1,
      explain: L("Pub/sub is fire-and-forget. Streams persist messages and track acks.", "pub/sub ส่งแล้วจบ ส่วน stream เก็บ message และติดตามการ ack") },
    { type: "mcq", q: L("A hot cache key expires and the database is overwhelmed. What is this called?", "key ใน cache ที่ใช้บ่อยหมดอายุแล้ว database รับไม่ไหว เรียกว่าอะไร?"),
      options: ["Cache stampede", "Cache warming", "Write-behind", "Eviction"], answer: 0,
      explain: L("Mitigate with a refresh lock, jittered TTLs or early recomputation.", "บรรเทาด้วย lock สำหรับ refresh, สุ่ม TTL หรือคำนวณใหม่ล่วงหน้า") },
    { type: "mcq", q: L("Which persistence mode loses at most about 1 second of writes?", "persistence แบบไหนเสียข้อมูลไม่เกินราว 1 วินาที?"),
      options: [L("RDB snapshots every 5 minutes", "RDB snapshot ทุก 5 นาที"), "AOF with appendfsync everysec", L("No persistence", "ไม่มี persistence"), "Pub/sub"], answer: 1,
      explain: L("AOF logs every write and fsyncs once per second.", "AOF บันทึกทุกการเขียนและ fsync ทุกวินาที") },
    { type: "mcq", q: L("After updating a user in the database, the safest cache action is…", "หลังอัปเดต user ใน database การจัดการ cache ที่ปลอดภัยที่สุดคือ…"),
      options: [L("Patch the cached JSON", "แก้ JSON ใน cache"), L("Delete the cache key", "ลบ key ใน cache"), L("Do nothing", "ไม่ต้องทำอะไร"), "FLUSHALL"], answer: 1,
      explain: L("Invalidation avoids races between concurrent writers. The next read repopulates the key.", "การลบ key กันปัญหาแย่งกันเขียน และ read ครั้งถัดไปจะเติมค่าใหม่ให้เอง") },
  ],
  cheat: [
    { title: L("Strings & keys", "String และ key"), rows: [
      ["SET k v EX 60 · GET k", L("Set with a TTL / read", "ตั้งค่าพร้อม TTL / อ่าน")],
      ["SET k v NX PX 30000", L("Set if absent (lock)", "ตั้งค่าเมื่อยังไม่มี (lock)")],
      ["INCR k · INCRBY k 5", L("Atomic counters", "ตัวนับแบบ atomic")],
      ["TTL k · EXPIRE k 60 · PERSIST k", L("Inspect, set or remove expiry", "ดู / ตั้ง / ลบ การหมดอายุ")],
      ["SCAN 0 MATCH p:* COUNT 100", L("Iterate keys safely", "ไล่ key อย่างปลอดภัย")],
      ["MGET / MSET", L("Batch, fewer round trips", "ทำหลาย key พร้อมกัน ลด round trip")],
    ]},
    { title: L("Data types", "ชนิดข้อมูล"), rows: [
      ["HSET h f v · HGETALL h · HINCRBY", L("Hash: object fields", "hash: field ของ object")],
      ["LPUSH · RPOP · LRANGE 0 9 · LTRIM · BRPOP", L("List: queues, latest N", "list: คิว, N รายการล่าสุด")],
      ["SADD · SISMEMBER · SINTER · SCARD", L("Set: unique members", "set: สมาชิกไม่ซ้ำ")],
      ["ZADD · ZINCRBY · ZREVRANGE · ZRANK", L("Sorted set: rankings, time windows", "sorted set: อันดับ, ช่วงเวลา")],
      ["XADD · XREADGROUP · XACK", L("Stream: durable event log", "stream: event log ที่ไม่หาย")],
      ["PFADD · PFCOUNT", L("HyperLogLog: approximate unique counts", "HyperLogLog: นับจำนวนที่ไม่ซ้ำแบบประมาณ")],
    ]},
    { title: L("Patterns", "รูปแบบการใช้งาน"), rows: [
      ["cache-aside + TTL + DEL on write", L("Default caching", "การทำ cache แบบพื้นฐาน")],
      ["INCR + EXPIRE (or Lua)", L("Fixed-window rate limit", "rate limit แบบ fixed window")],
      ["ZADD now + ZREMRANGEBYSCORE", L("Sliding-window rate limit", "rate limit แบบ sliding window")],
      ["SET NX PX + token + Lua release", L("Distributed lock", "distributed lock")],
      ["session:<id> with EX", L("Session store", "ที่เก็บ session")],
      ["maxmemory-policy allkeys-lru", L("Eviction for a pure cache", "eviction เมื่อใช้เป็น cache ล้วน")],
    ]},
    { title: L("Operations", "การดูแลระบบ"), rows: [
      ["MULTI … EXEC · WATCH", L("Queued transaction / optimistic lock", "transaction แบบเข้าคิว / optimistic lock")],
      ["RDB vs AOF", L("Snapshots vs write log", "snapshot vs log การเขียน")],
      ["replica · Sentinel · Cluster", L("Read scaling · failover · sharding", "scale การอ่าน · failover · sharding")],
      ["{tag} in key names", L("Keep keys in the same cluster slot", "ให้ key อยู่ slot เดียวกันใน cluster")],
      ["INFO memory · SLOWLOG GET", L("Diagnose memory and slow commands", "ตรวจ memory และคำสั่งที่ช้า")],
    ]},
  ],
};
