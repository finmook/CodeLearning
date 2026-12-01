import { L, type Lesson } from "../types";

const DE = L("Data Engineering", "Data Engineering");

/** Data Engineering section: pipelines, extraction, ingestion (Kafka), storage (NoSQL), Spark. */
export const deLessons: Lesson[] = [
  {
    section: DE,
    title: L("Data engineering, pipelines and data platforms", "Data engineering, pipeline และ data platform"),
    blocks: [
      { p: L(
        "**Data engineering** builds the systems that collect data and make it usable, for analytics or for ML. Its skill groups: database management, big data technologies, data warehouses and ETL, cloud, pipeline and workflow management, and **data governance** (quality, security, who may use what).",
        "**Data engineering** สร้างระบบที่เก็บข้อมูลและทำให้ข้อมูลพร้อมใช้ ทั้งสำหรับการวิเคราะห์และ ML กลุ่มทักษะ: การจัดการฐานข้อมูล, เทคโนโลยี big data, data warehouse และ ETL, cloud, การจัดการ pipeline และ workflow และ **data governance** (คุณภาพ ความปลอดภัย ใครใช้อะไรได้)",
      )},
      { h: L("Big data: the 3 Vs", "Big data: 3V") },
      { list: [
        L("**Volume:** how much. If each patient generates about 80 MB of records a year, a hospital with 1 million patients adds about 80 TB a year.", "**Volume:** ปริมาณ ถ้าผู้ป่วยแต่ละคนสร้างข้อมูลประมาณ 80 MB ต่อปี โรงพยาบาลที่มีผู้ป่วย 1 ล้านคนจะเพิ่มข้อมูลประมาณ 80 TB ต่อปี"),
        L("**Velocity:** how fast it arrives, e.g. vital signs streaming from bedside monitors every second.", "**Velocity:** ความเร็วที่ข้อมูลเข้ามา เช่น สัญญาณชีพที่ไหลมาจากเครื่องวัดข้างเตียงทุกวินาที"),
        L("**Variety:** structured (lab results in tables) and unstructured (CT scans, ultrasound images, doctors' notes) together.", "**Variety:** ข้อมูลมีโครงสร้าง (ผลแล็บในตาราง) และไม่มีโครงสร้าง (ภาพ CT, อัลตราซาวด์, บันทึกของแพทย์) ปนกัน"),
      ]},
      { h: L("The data lifecycle", "วงจรชีวิตของข้อมูล") },
      { code: `Generation      → Ingestion           → Storage              → Analysis
various sources   data collection       relational vs NoSQL    manipulation, EDA
real-time, batch  data transport        CAP theorem            ML, dashboards
(lesson 13)       (Kafka, lesson 14)    (lesson 15)            (Spark, lesson 16)

A data PIPELINE is the workflow of steps that moves data along this chain.
For AI: collection → labelling → data store → feature store → training → model;
then the model is served behind an API endpoint for inference.`, lang: "text" },
      { h: L("Architecture patterns", "รูปแบบสถาปัตยกรรม") },
      { list: [
        L("**Lambda architecture:** two paths over an append-only, immutable log of timestamped events. The **batch layer** recomputes accurate views over all history; the **speed layer** processes new events in real time for fresh but approximate views; the **serving layer** merges both for queries. Downside: two code paths to build and keep consistent.", "**Lambda architecture:** สองเส้นทางบน log ของ event ที่มี timestamp ซึ่งเขียนต่อท้ายอย่างเดียวและไม่เปลี่ยนแปลง **batch layer** คำนวณมุมมองที่แม่นยำใหม่จากประวัติทั้งหมด **speed layer** ประมวลผล event ใหม่แบบ real time ได้ผลสดแต่ประมาณ **serving layer** รวมทั้งสองไว้ให้ query ข้อเสีย: ต้องสร้างและดูแลโค้ดสองเส้นทางให้ตรงกัน"),
        L("**Data warehouse:** cleaned, structured, schema-on-write data for BI and reporting (ETL: extract, transform, then load).", "**Data warehouse:** ข้อมูลที่สะอาด มีโครงสร้าง กำหนด schema ตอนเขียน สำหรับ BI และรายงาน (ETL: extract, transform แล้วจึง load)"),
        L("**Data lake:** cheap storage for all raw data in any format (logs, images, Word files, email), schema-on-read; flexible, but risks becoming a 'data swamp' without governance.", "**Data lake:** ที่เก็บราคาถูกสำหรับข้อมูลดิบทุกรูปแบบ (log, ภาพ, ไฟล์ Word, email) กำหนด schema ตอนอ่าน ยืดหยุ่นแต่เสี่ยงกลายเป็น 'data swamp' ถ้าไม่มี governance"),
        L("**Data lakehouse:** a lake with warehouse features on top (transactions, schema, quality tiers such as bronze → silver → gold), serving BI and data science from one copy. Simpler than Lambda: one pipeline handles batch and streaming.", "**Data lakehouse:** lake ที่มีความสามารถของ warehouse อยู่ด้านบน (transaction, schema, ชั้นคุณภาพเช่น bronze → silver → gold) ให้บริการทั้ง BI และ data science จากสำเนาเดียว ง่ายกว่า Lambda: pipeline เดียวรองรับทั้ง batch และ streaming"),
        L("**Cloud serverless:** managed services for each stage (ingest, store, process, serve) so the team runs no servers.", "**Cloud serverless:** ใช้ managed service ในแต่ละขั้น (ingest, store, process, serve) ทีมไม่ต้องดูแล server เอง"),
      ]},
      { summary: [
        L("Data engineering makes data usable; big data = volume, velocity, variety.", "data engineering ทำให้ข้อมูลพร้อมใช้, big data = volume, velocity, variety"),
        L("Lifecycle: generation → ingestion → storage → analysis; a pipeline automates it.", "วงจร: generation → ingestion → storage → analysis และ pipeline ทำให้เป็นอัตโนมัติ"),
        L("Lambda = batch + speed + serving layers over an immutable log.", "Lambda = batch + speed + serving layer บน log ที่ไม่เปลี่ยนแปลง"),
        L("Warehouse (structured, BI) vs lake (raw, any format) vs lakehouse (both, one copy).", "warehouse (มีโครงสร้าง, BI) กับ lake (ดิบ, ทุกรูปแบบ) กับ lakehouse (ได้ทั้งสอง, สำเนาเดียว)"),
      ]},
    ],
  },
  {
    section: DE,
    title: L("Data extraction and web scraping", "Data extraction และ web scraping"),
    blocks: [
      { p: L(
        "**Data extraction** gets data out of a source for processing or storage elsewhere. Much useful data sits on the web in semi-structured form: prices, weather, air quality, sports, news. MIT's Billion Prices Project scraped prices from online retailers every day and tracked inflation in close to real time, matching official CPI figures (and exposing an official index that didn't).",
        "**Data extraction** คือการดึงข้อมูลออกจากแหล่งเพื่อนำไปประมวลผลหรือจัดเก็บที่อื่น ข้อมูลที่มีประโยชน์จำนวนมากอยู่บนเว็บในรูปกึ่งมีโครงสร้าง: ราคาสินค้า สภาพอากาศ คุณภาพอากาศ กีฬา ข่าว โครงการ Billion Prices Project ของ MIT scrape ราคาจากร้านออนไลน์ทุกวันและติดตามเงินเฟ้อได้เกือบ real time ตรงกับตัวเลข CPI ทางการ (และเปิดโปงดัชนีทางการที่ไม่ตรง)",
      )},
      { code: `1. Access   read a file · HTTP request · call a REST API (requests)
            · call a third-party API with its library · drive a browser (Selenium)
2. Parse    HTML with BeautifulSoup · text with regular expressions
            · .docx with python-docx · PDF · JSON · (or an LLM: simple but costly)
3. Load     into a database · a data file · a pandas DataFrame`, lang: "text" },
      { h: L("How pages are rendered decides how you scrape", "วิธี render หน้าเว็บกำหนดวิธี scrape") },
      { list: [
        L("**Server-side rendering (SSR):** the server builds full HTML for each request. The data is in the HTML → `requests` + BeautifulSoup works.", "**Server-side rendering (SSR):** server สร้าง HTML เต็มทุกครั้งที่มี request ข้อมูลอยู่ใน HTML → ใช้ `requests` + BeautifulSoup ได้"),
        L("**Static site generation (SSG):** pages are pre-built HTML files. Same as SSR for scraping.", "**Static site generation (SSG):** หน้าเว็บเป็นไฟล์ HTML ที่สร้างไว้ล่วงหน้า scrape ได้เหมือน SSR"),
        L("**Client-side rendering (CSR, SPA, AJAX):** the HTML is an empty shell; JavaScript fetches JSON from an API and fills the page. Parsing the HTML finds nothing → open the browser's Network tab, find that API, and call it directly.", "**Client-side rendering (CSR, SPA, AJAX):** HTML เป็นแค่โครงเปล่า JavaScript ไปดึง JSON จาก API แล้วเติมหน้า การ parse HTML จะไม่เจออะไร → เปิดแท็บ Network ของ browser หา API นั้นแล้วเรียกตรงๆ"),
        L("**Hydration:** server-rendered HTML that JavaScript then makes interactive (attaching event handlers such as button clicks).", "**Hydration:** HTML ที่ render จาก server แล้ว JavaScript มาทำให้โต้ตอบได้ (ผูก event handler เช่น การคลิกปุ่ม)"),
      ]},
      { code: `import requests
from bs4 import BeautifulSoup

html = requests.get("https://en.wikipedia.org/wiki/Bangkok", timeout=10).text
soup = BeautifulSoup(html, "html.parser")

soup.find("h1").text                          # first <h1>
soup.find_all("a", class_="external")         # all <a class="external">
# CSS selectors: tag, .class, #id, [attr], and hierarchy
for a in soup.select("ol.references li a.external"):
    print(a.get_text(strip=True), a["href"])

# CSR page: call the JSON API the page itself uses
data = requests.get("https://example.com/api/prices?symbol=PTT").json()`, lang: "py" },
      { h: L("Selenium for complicated pages", "Selenium สำหรับหน้าที่ซับซ้อน") },
      { p: L(
        "**Selenium** drives a real browser through a driver: open a URL, wait for JavaScript, find elements, type, click, follow multi-page sessions (logins, forms), then read the rendered HTML. It handles anything a person can do in a browser, at the cost of being slow and heavy.",
        "**Selenium** ควบคุม browser จริงผ่าน driver: เปิด URL, รอ JavaScript, หา element, พิมพ์, คลิก, ทำตาม session หลายหน้า (login, ฟอร์ม) แล้วอ่าน HTML ที่ render แล้ว ทำได้ทุกอย่างที่คนทำใน browser ได้ แลกกับความช้าและหนัก",
      )},
      { code: `from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.common.keys import Keys

driver = webdriver.Chrome()
driver.get("https://www.google.com")
box = driver.find_element(By.NAME, "q")
box.send_keys("ประเทศไทย", Keys.ENTER)
links = driver.find_elements(By.CSS_SELECTOR, "#search a")
driver.quit()

                Pros                Cons                  Good for
BeautifulSoup   fast                no JavaScript         SSR, SSG pages
direct API      fast, clean JSON    must find the API     CSR pages
Selenium        handles everything  slow, heavy           interactive sites, logins`, lang: "py" },
      { warn: L(
        "Scrape politely and legally: check the site's terms and robots.txt, rate-limit your requests, and don't collect personal data you aren't allowed to keep.",
        "scrape อย่างสุภาพและถูกกฎหมาย: ตรวจข้อกำหนดของเว็บและ robots.txt, จำกัดอัตรา request และอย่าเก็บข้อมูลส่วนบุคคลที่ไม่มีสิทธิ์เก็บ",
      )},
      { summary: [
        L("Extraction = access → parse → load.", "extraction = access → parse → load"),
        L("SSR/SSG: requests + BeautifulSoup with CSS selectors.", "SSR/SSG: requests + BeautifulSoup ร่วมกับ CSS selector"),
        L("CSR/AJAX: call the page's JSON API directly.", "CSR/AJAX: เรียก JSON API ที่หน้าเว็บใช้โดยตรง"),
        L("Selenium drives a real browser for interactive pages.", "Selenium ควบคุม browser จริงสำหรับหน้าที่ต้องโต้ตอบ"),
      ]},
    ],
  },
  {
    section: DE,
    title: L("Data ingestion with Apache Kafka", "Data ingestion ด้วย Apache Kafka"),
    blocks: [
      { p: L(
        "A site with a million active users runs many web servers behind a load balancer, and each server writes its own error logs, usage logs and real-time events. **Data ingestion** gathers all of that reliably into the places that use it. Requirements: complex flows (many sources, many destinations), processing in flight (cleaning, transforming), **reliable** delivery (resend on failure), and **scalability** (add resources when the message rate grows).",
        "เว็บที่มีผู้ใช้ active หนึ่งล้านคนรัน web server หลายเครื่องหลัง load balancer และแต่ละเครื่องเขียน error log, usage log และ event แบบ real time ของตัวเอง **data ingestion** รวบรวมทั้งหมดอย่างน่าเชื่อถือไปยังที่ที่ใช้งาน ความต้องการ: flow ที่ซับซ้อน (หลายแหล่ง หลายปลายทาง), ประมวลผลระหว่างทาง (ทำความสะอาด แปลง), ส่ง **ถึงแน่นอน** (ส่งซ้ำเมื่อล้มเหลว) และ **ขยายได้** (เพิ่มทรัพยากรเมื่ออัตราข้อความเพิ่ม)",
      )},
      { list: [
        L("**Serialisation:** an in-memory object is packed (marshalled) into a stream of bytes for the network or a file, and unpacked on the other side: JSON, Avro, Protobuf.", "**Serialisation:** object ใน memory ถูกแพ็ก (marshal) เป็นสายของ byte เพื่อส่งผ่านเครือข่ายหรือเขียนไฟล์ แล้วแกะออกอีกฝั่ง: JSON, Avro, Protobuf"),
        L("**Synchronous / direct** transfer couples sender and receiver (both must be up). **Asynchronous / indirect** transfer goes through a **broker** that stores messages, so producers and consumers are decoupled in time.", "การส่งแบบ **synchronous / direct** ผูกผู้ส่งกับผู้รับไว้ (ต้องออนไลน์ทั้งคู่) แบบ **asynchronous / indirect** ผ่าน **broker** ที่เก็บข้อความไว้ ผู้ผลิตกับผู้บริโภคจึงไม่ต้องทำงานพร้อมกัน"),
      ]},
      { h: L("Kafka concepts", "แนวคิดของ Kafka") },
      { code: `producer ──► topic "sensor" ──► consumer(s)          publish / subscribe

topic        a named stream of records; many producers, many consumers
record       key, value, timestamp (and offset once stored)
offset       position of a record in a partition; each consumer tracks its own
             and commits it periodically, so it resumes where it left off
partition    a topic is split into partitions spread across brokers
             order is guaranteed only WITHIN a partition
             records with the same key go to the same partition
consumer     consumers in one group split the partitions: each partition is read
group        by exactly ONE consumer of the group → parallelism
             (consumers beyond the number of partitions sit idle)
             missed heartbeats (session timeout) → partitions rebalanced
replication  each partition has a leader and followers on other brokers;
             if the leader's broker dies, a follower takes over
cluster      metadata managed by ZooKeeper (old) or KRaft (built into Kafka, newer)`, lang: "text" },
      { code: `from kafka import KafkaProducer, KafkaConsumer
import json

producer = KafkaProducer(bootstrap_servers="localhost:9092",
                         value_serializer=lambda v: json.dumps(v).encode())
producer.send("sensor", {"id": "sensor-A", "timestamp": 1735689600, "value": 33})
producer.flush()

consumer = KafkaConsumer("sensor", bootstrap_servers="localhost:9092",
                         group_id="file-writer", auto_offset_reset="earliest",
                         value_deserializer=lambda b: json.loads(b))
for msg in consumer:                 # blocks, polling for new records
    print(msg.topic, msg.partition, msg.offset, msg.value)`, lang: "py" },
      { h: L("Avro: compact, schema-based messages", "Avro: ข้อความแบบมี schema และกะทัดรัด") },
      { p: L(
        "**Avro** is a row-based serialisation format. The schema is written in JSON (primitive types such as null, boolean, int, long, float, double, bytes, string; complex types record, enum, array, map, union, fixed), and data is stored in a compact binary form. An Avro file stores the schema in its header and rows in compressed blocks separated by sync markers, so big files can be split for parallel processing. Producer and consumer share the schema, which documents the data and catches mismatches.",
        "**Avro** เป็นรูปแบบ serialisation แบบเรียงตามแถว schema เขียนเป็น JSON (ชนิดพื้นฐานเช่น null, boolean, int, long, float, double, bytes, string และชนิดซับซ้อน record, enum, array, map, union, fixed) และเก็บข้อมูลเป็น binary ที่กะทัดรัด ไฟล์ Avro เก็บ schema ไว้ใน header และเก็บแถวเป็น block ที่บีบอัดและคั่นด้วย sync marker ไฟล์ใหญ่จึงแบ่งไปประมวลผลขนานได้ producer และ consumer ใช้ schema เดียวกัน ซึ่งเป็นเอกสารของข้อมูลและจับข้อมูลที่ไม่ตรงได้",
      )},
      { code: `{ "type": "record", "name": "Reading",
  "fields": [ {"name": "key", "type": "string"},
              {"name": "value", "type": "string"},
              {"name": "timestamp", "type": "long"} ] }`, lang: "text" },
      { list: [
        L("**Use cases:** log aggregation from many servers, log shipping, event-driven microservice pipelines, click-stream analytics (Pinterest), in-game purchases and ads, Netflix's Timestone priority queue (Kafka + Redis) for media-processing workflows.", "**กรณีใช้งาน:** รวม log จากหลาย server, ส่ง log, pipeline ของ microservice แบบ event-driven, วิเคราะห์ click-stream (Pinterest), การซื้อและโฆษณาในเกม, Timestone ของ Netflix (Kafka + Redis) ที่เป็น priority queue สำหรับ workflow ประมวลผลสื่อ"),
      ]},
      { summary: [
        L("Ingestion: many sources → many destinations, reliably and scalably.", "ingestion: หลายแหล่ง → หลายปลายทาง อย่างน่าเชื่อถือและขยายได้"),
        L("Kafka: topics, partitions, offsets; order only within a partition.", "Kafka: topic, partition, offset และรักษาลำดับแค่ภายใน partition"),
        L("Consumer group: one consumer per partition; replication with leader/followers.", "consumer group: หนึ่ง consumer ต่อ partition, replication แบบ leader/follower"),
        L("Avro: JSON schema + compact binary rows in compressed blocks.", "Avro: schema แบบ JSON + แถว binary กะทัดรัดใน block ที่บีบอัด"),
      ]},
    ],
  },
  {
    section: DE,
    title: L("Data storage: relational, NoSQL and CAP", "การจัดเก็บข้อมูล: relational, NoSQL และ CAP"),
    blocks: [
      { p: L(
        "A **relational database** splits data into tables and joins them with set-like operations. The model is **normalised** to remove duplication, which keeps data consistent and is great for transactions. But hierarchical data gets scattered: a recipe (a dish, its category, and a list of ingredients with quantities and units) becomes rows in four tables, and splitting those joined tables across many machines is hard.",
        "**relational database** แบ่งข้อมูลเป็นตารางและ join ด้วยการดำเนินการแบบเซต model ถูก **normalise** เพื่อลดความซ้ำซ้อน ทำให้ข้อมูลสอดคล้องกันและเหมาะกับ transaction แต่ข้อมูลแบบลำดับชั้นจะกระจัดกระจาย: สูตรอาหาร (จาน, หมวดหมู่ และรายการวัตถุดิบพร้อมปริมาณและหน่วย) กลายเป็นแถวในสี่ตาราง และการแบ่งตารางที่ต้อง join กันไปไว้หลายเครื่องทำได้ยาก",
      )},
      { code: `Relational (normalised)                 Document (MongoDB): one self-contained record
Category(id, name)                      { _id: ObjectId("…"),
Dish(id, name, category_id)               name: "Pad Thai", cuisine: "Thai",
Ingredient(id, item)                      category: "Noodle", rating: 4.7,
DishIngredient(dish_id, ingr_id,          ingredients: [
               quantity, unit)              { item: "rice noodle", quantity: 125, unit: "g" },
                                            { item: "shrimp", quantity: 150, unit: "g" },
                                            { item: "palm sugar", quantity: 3, unit: "tbsp" } ] }
database → table → row                  database → collection → document`, lang: "text" },
      { h: L("CAP theorem", "CAP theorem") },
      { p: L(
        "Eric Brewer: a distributed data store can't guarantee all three of **Consistency** (every read gets the most recent write, or an error), **Availability** (every request gets a non-error response, possibly stale) and **Partition tolerance** (keeps working when the network between servers breaks). Networks *do* partition, so the real choice is what to give up **while** a partition lasts.",
        "Eric Brewer: ที่เก็บข้อมูลแบบกระจายรับประกันได้ไม่ครบทั้งสามอย่าง **Consistency** (ทุกการอ่านได้ค่าที่เขียนล่าสุด หรือได้ error), **Availability** (ทุก request ได้คำตอบที่ไม่ใช่ error แม้อาจเป็นค่าเก่า) และ **Partition tolerance** (ทำงานต่อได้เมื่อเครือข่ายระหว่าง server ขาด) เครือข่าย *เกิด* partition ได้จริง ทางเลือกที่แท้จริงคือจะยอมเสียอะไร **ระหว่าง** ที่เกิด partition",
      )},
      { code: `Two replicas hold x = 0. The link between them breaks. A client writes x = 1 to
replica 1; another client reads x from replica 2.

CP store  replica 2 refuses (error / timeout) rather than return a stale value
          → consistent, not available        e.g. banking balances, HBase, MongoDB (default)
AP store  replica 2 answers x = 0 (stale), syncs later ("eventual consistency")
          → available, not consistent        e.g. shopping carts, Cassandra, DynamoDB
CA        only possible if the network never partitions (a single site)`, lang: "text" },
      { h: L("Kinds of NoSQL", "ประเภทของ NoSQL") },
      { list: [
        L("NoSQL = non-relational, distributed, **horizontally scalable**, usually with weaker consistency.", "NoSQL = ไม่ใช่ relational, กระจาย, **ขยายแนวนอนได้** และมักมี consistency ที่หลวมกว่า"),
        L("**Document:** MongoDB, Couchbase, Firebase, DynamoDB, Cosmos DB. JSON-like documents; nesting replaces joins.", "**Document:** MongoDB, Couchbase, Firebase, DynamoDB, Cosmos DB เอกสารแบบ JSON ใช้การซ้อนแทน join"),
        L("**Wide-column:** Cassandra, HBase. Rows keyed by a partition key, with flexible columns; built for huge write volumes.", "**Wide-column:** Cassandra, HBase แถวที่ระบุด้วย partition key มีคอลัมน์ยืดหยุ่น สร้างมาเพื่อการเขียนปริมาณมหาศาล"),
        L("**Key-value:** Redis, Memcached, DynamoDB. Fastest lookups by key; caches and sessions.", "**Key-value:** Redis, Memcached, DynamoDB ค้นด้วย key ได้เร็วที่สุด ใช้เป็น cache และ session"),
        L("**Graph:** Neo4j, TigerGraph, ArangoDB. Nodes and relationships; social networks, recommendations, GraphRAG.", "**Graph:** Neo4j, TigerGraph, ArangoDB node และความสัมพันธ์ ใช้กับเครือข่ายสังคม ระบบแนะนำ GraphRAG"),
      ]},
      { p: L(
        "**How NoSQL scales:** split the data into chunks called **shards** using a **shard key**, spread shards across servers, keep synchronisation between them to a minimum, and give up some relational features (joins, multi-row transactions) to make that possible. Choose the shard key so that common queries hit one shard and load spreads evenly.",
        "**NoSQL ขยายอย่างไร:** แบ่งข้อมูลเป็นก้อนที่เรียกว่า **shard** ด้วย **shard key** กระจาย shard ไปหลาย server ให้มีการ sync ระหว่างกันน้อยที่สุด และยอมเสียความสามารถบางอย่างของ relational (join, transaction หลายแถว) เพื่อให้เป็นไปได้ ควรเลือก shard key ให้ query ที่ใช้บ่อยไปที่ shard เดียว และโหลดกระจายเท่าๆ กัน",
      )},
      { summary: [
        L("Relational = normalised tables + joins; hard to spread across machines.", "relational = ตารางที่ normalise + join กระจายไปหลายเครื่องยาก"),
        L("CAP: during a partition choose C (refuse) or A (answer, maybe stale).", "CAP: ระหว่าง partition เลือก C (ปฏิเสธ) หรือ A (ตอบ แม้อาจเก่า)"),
        L("NoSQL types: document, wide-column, key-value, graph.", "ประเภท NoSQL: document, wide-column, key-value, graph"),
        L("Scale out by sharding on a shard key.", "ขยายแนวนอนด้วยการ shard ตาม shard key"),
      ]},
    ],
  },
  {
    section: DE,
    title: L("Big data processing with Apache Spark", "การประมวลผล big data ด้วย Apache Spark"),
    blocks: [
      { p: L(
        "The 3 Vs constrain the processing architecture. Reading from one disk is slow (a spinning hard disk manages about 130 MB/s; an SSD a few GB/s), so a single machine can take hours just to *read* a large data set. Options: **scale up** (a bigger machine), **scale out** (a cluster of many ordinary machines working in parallel), **scale deep** (accelerators such as GPUs). Big data relies on scale-out: divide the task into sub-tasks and run them at the same time.",
        "3V เป็นข้อจำกัดของสถาปัตยกรรมการประมวลผล การอ่านจาก disk เดียวช้า (hard disk แบบจานหมุนได้ประมาณ 130 MB/s ส่วน SSD ได้ไม่กี่ GB/s) เครื่องเดียวจึงอาจใช้เวลาหลายชั่วโมงแค่ *อ่าน* ข้อมูลขนาดใหญ่ ทางเลือก: **scale up** (เครื่องใหญ่ขึ้น), **scale out** (cluster ของเครื่องธรรมดาหลายเครื่องทำงานขนานกัน), **scale deep** (ตัวเร่งเช่น GPU) big data พึ่ง scale-out: แบ่งงานเป็นงานย่อยแล้วทำพร้อมกัน",
      )},
      { h: L("Hadoop and MapReduce", "Hadoop และ MapReduce") },
      { code: `Hadoop (open source, inspired by Google's search infrastructure)
  HDFS       distributed file system across many cheap disks
  YARN       cluster resource manager
  MapReduce  1. data is already spread across machines
             2. MAP:    every node processes its own part
             3. REDUCE: gather and combine the partial results

Limits: disk-oriented (every step writes to disk) → good for batch jobs,
poor for real-time or repeated interactive queries, which is how data
scientists actually work (explore, try, repeat).`, lang: "text" },
      { h: L("Spark: in-memory processing", "Spark: ประมวลผลใน memory") },
      { list: [
        L("Spark keeps data **in memory** as long as possible; memory is far faster than disk, and many data sets fit in a cluster's RAM. It extends MapReduce to interactive queries, streaming, SQL and ML.", "Spark เก็บข้อมูล **ใน memory** ให้นานที่สุด memory เร็วกว่า disk มาก และข้อมูลจำนวนมากใส่ใน RAM ของ cluster ได้ มันขยาย MapReduce ไปสู่ query แบบโต้ตอบ, streaming, SQL และ ML"),
        L("A Spark program has a **driver** (your code, via a `SparkSession`) and **workers** (executors on cluster nodes, or local threads).", "โปรแกรม Spark มี **driver** (โค้ดของเรา ผ่าน `SparkSession`) และ **worker** (executor บน node ของ cluster หรือ thread ในเครื่อง)"),
        L("**RDD** (resilient distributed dataset): an immutable collection split across workers. **Transformations** (map, filter, flatMap, reduceByKey) build a new RDD; **actions** (count, collect, take, saveAsTextFile) compute a result.", "**RDD** (resilient distributed dataset): collection ที่เปลี่ยนแปลงไม่ได้และแบ่งอยู่ตาม worker **transformation** (map, filter, flatMap, reduceByKey) สร้าง RDD ใหม่ ส่วน **action** (count, collect, take, saveAsTextFile) คำนวณผลลัพธ์"),
        L("**Lazy execution:** transformations only record a plan; nothing runs until an action. Spark then optimises the whole plan (e.g. filter early so later steps touch less data), like a database query planner.", "**Lazy execution:** transformation แค่บันทึกแผนไว้ ไม่มีอะไรรันจนกว่าจะเจอ action แล้ว Spark จึงปรับแผนทั้งหมดให้ดีที่สุด (เช่น filter ก่อน ขั้นถัดไปจะได้แตะข้อมูลน้อยลง) คล้ายตัววางแผน query ของฐานข้อมูล"),
        L("**Lineage:** each RDD remembers how it was derived, so a lost partition is recomputed instead of restored from a backup: that's the 'resilient'.", "**Lineage:** RDD แต่ละตัวจำว่าสร้างมาอย่างไร partition ที่หายจึงคำนวณใหม่ได้แทนการกู้จาก backup นั่นคือความหมายของ 'resilient'"),
      ]},
      { code: `from pyspark.sql import SparkSession
spark = SparkSession.builder.appName("wordcount").getOrCreate()
sc = spark.sparkContext

lines  = sc.textFile("star-wars.txt")
words  = lines.flatMap(lambda line: line.split())     # flatMap: one line → many words
pairs  = words.map(lambda w: (w.lower(), 1))          # PairRDD of (key, value)
counts = pairs.reduceByKey(lambda a, b: a + b)        # sum per key
counts.takeOrdered(10, key=lambda kv: -kv[1])         # ACTION: only now does it run

# map vs flatMap on ["0,4", "32,67,81"] split by ","
#   map     → [["0","4"], ["32","67","81"]]   (one output per input)
#   flatMap → ["0","4","32","67","81"]        (flattened)`, lang: "py" },
      { h: L("DataFrames, Spark SQL and Spark ML", "DataFrame, Spark SQL และ Spark ML") },
      { code: `df = spark.read.csv("avocado.csv", header=True, inferSchema=True)
df.select("Date", "AveragePrice", "region").filter(df.AveragePrice > 2).show(5)

from pyspark.sql import functions as F
df.groupBy("region").agg(F.avg("AveragePrice").alias("avg_price")) \\
  .orderBy(F.desc("avg_price")).show()

df.createOrReplaceTempView("avocado")
spark.sql("SELECT year, AVG(AveragePrice) FROM avocado GROUP BY year").show()

import pyspark.pandas as ps            # pandas API on Spark, for familiar EDA
pdf = df.pandas_api(); pdf["AveragePrice"].describe()

# Spark ML pipeline: transformers (change DataFrames) + an estimator (fit → model)
from pyspark.ml import Pipeline
from pyspark.ml.feature import SQLTransformer, VectorAssembler, StandardScaler
from pyspark.ml.regression import LinearRegression
sqlt = SQLTransformer(statement="SELECT *, LOG(Small_Bags + 1) AS log_small, MONTH(Date) AS month FROM __THIS__")
asm  = VectorAssembler(inputCols=["log_small", "month"], outputCol="features_raw")
scl  = StandardScaler(inputCol="features_raw", outputCol="features")
lr   = LinearRegression(featuresCol="features", labelCol="AveragePrice")
train, test = df.randomSplit([0.8, 0.2], seed=42)
model = Pipeline(stages=[sqlt, asm, scl, lr]).fit(train)
model.transform(test).select("AveragePrice", "prediction").show(5)`, lang: "py" },
      { tip: L(
        "Watch a job in the Spark web UI: the cluster master on port 8080, and the running application (stages, tasks, storage) on port 4040.",
        "ดูงานที่รันอยู่ใน Spark web UI: cluster master ที่ port 8080 และ application ที่กำลังรัน (stage, task, storage) ที่ port 4040",
      )},
      { summary: [
        L("Disk bandwidth limits one machine; scale out with parallelism on a cluster.", "bandwidth ของ disk จำกัดเครื่องเดียว จึงต้อง scale out ด้วยการทำงานขนานบน cluster"),
        L("Hadoop: HDFS + YARN + MapReduce; disk-based, batch only.", "Hadoop: HDFS + YARN + MapReduce อิง disk ทำได้แค่ batch"),
        L("Spark: in-memory; RDD transformations are lazy, actions run them; lineage gives fault tolerance.", "Spark: ใน memory, transformation ของ RDD เป็นแบบ lazy, action สั่งให้รัน, lineage ทำให้ทนความล้มเหลว"),
        L("DataFrame + Spark SQL + pandas API for EDA; Spark ML pipelines of transformers and estimators.", "DataFrame + Spark SQL + pandas API สำหรับ EDA, Spark ML pipeline ประกอบด้วย transformer และ estimator"),
      ]},
    ],
  },
];
