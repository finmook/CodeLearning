import { L, type Stack } from "./types";
import { lessons } from "./guides/fastapi";

export const fastapi: Stack = {
  id: "fastapi",
  name: "FastAPI",
  group: "backend",
  lang: "py",
  tagline: L("Typed, validated HTTP APIs in Python", "HTTP API ใน Python ที่มี type และตรวจสอบข้อมูลให้"),
  blurb: L(
    "FastAPI turns type-hinted Python functions into validated HTTP endpoints with automatic API docs. Build a real Tasks API step by step: path and query parameters, Pydantic request and response models, status codes and errors, dependency injection for the database session and the current user, SQLAlchemy 2.x models and CRUD, project structure, settings and async, and tests with TestClient and dependency overrides.",
    "FastAPI แปลงฟังก์ชัน Python ที่มี type hint ให้เป็น HTTP endpoint ที่ตรวจสอบข้อมูลให้ พร้อม API docs อัตโนมัติ สร้าง Tasks API จริงทีละขั้น: path และ query parameter, Pydantic model สำหรับ request และ response, status code และ error, dependency injection สำหรับ database session และผู้ใช้ปัจจุบัน, model และ CRUD ด้วย SQLAlchemy 2.x, โครงสร้างโปรเจกต์ การตั้งค่าและ async และการทดสอบด้วย TestClient และ dependency override",
  ),
  lessons,
  quiz: [
    { type: "mcq", q: L("What does `GET /tasks/abc` return for `def read_task(task_id: int)`?", "`GET /tasks/abc` ได้อะไรกลับมา เมื่อ handler คือ `def read_task(task_id: int)`?"),
      options: ["400", "200", "404", "422"], answer: 3,
      explain: L("\"abc\" can't be converted to int, so FastAPI rejects it with 422 before your function runs.", "\"abc\" แปลงเป็น int ไม่ได้ FastAPI จึงปฏิเสธด้วย 422 ก่อนที่ฟังก์ชันจะรัน") },
    { type: "mcq", q: L("In `def list_tasks(done: bool | None = None)` on route `/tasks`, `done` is a…", "ใน `def list_tasks(done: bool | None = None)` บน route `/tasks` ตัว `done` คือ…"),
      options: [L("Optional query parameter", "query parameter ที่ไม่บังคับ"), L("Path parameter", "path parameter"), L("Request body", "request body"), L("Header", "header")], answer: 0,
      explain: L("It's not in the path and it's a simple type, so it's read from `?done=...`; the default makes it optional.", "มันไม่อยู่ใน path และเป็น type ธรรมดา จึงอ่านจาก `?done=...` และการมีค่า default ทำให้ไม่บังคับ") },
    { type: "fill", q: L("Limit `limit` to between 1 and 100.", "จำกัด `limit` ให้อยู่ระหว่าง 1 ถึง 100"), lang: "py",
      code: `limit: Annotated[int, Query(ge=1, ____=100)] = 20`, answer: ["le"],
      explain: L("`ge` = greater or equal, `le` = less or equal.", "`ge` = มากกว่าหรือเท่ากับ, `le` = น้อยกว่าหรือเท่ากับ") },
    { type: "mcq", q: L("Why does `response_model=TaskRead` help security?", "ทำไม `response_model=TaskRead` ช่วยเรื่องความปลอดภัย?"),
      options: [L("It encrypts the response", "เข้ารหัส response"), L("It checks the user is logged in", "ตรวจว่าผู้ใช้ login แล้ว"), L("It rate-limits", "จำกัดจำนวน request"), L("Fields not in TaskRead, like a password hash, are never sent", "field ที่ไม่อยู่ใน TaskRead เช่น password hash จะไม่ถูกส่งออกไป")], answer: 3,
      explain: L("The return value is converted to the response model, which drops every other field.", "ค่าที่ return ถูกแปลงเป็น response model ซึ่งตัด field อื่นทิ้งทั้งหมด") },
    { type: "fill", q: L("In a PATCH, get only the fields the client actually sent.", "ใน PATCH ดึงเฉพาะ field ที่ client ส่งมาจริง"), lang: "py",
      code: `body.model_dump(____=True)`, answer: ["exclude_unset"],
      explain: L("Without it, unsent fields appear as None and would overwrite existing values.", "ถ้าไม่ใส่ field ที่ไม่ได้ส่งมาจะเป็น None และจะเขียนทับค่าเดิม") },
    { type: "mcq", q: L("Status code for a successful DELETE with no body?", "status code ของ DELETE ที่สำเร็จและไม่มี body?"),
      options: ["204", "404", "200", "201"], answer: 0,
      explain: L("204 No Content.", "204 No Content") },
    { type: "mcq", q: L("In `get_db`, what runs the code after `yield`?", "ใน `get_db` โค้ดหลัง `yield` รันเมื่อไร?"),
      options: [L("Never", "ไม่เคยรัน"), L("Before the endpoint", "ก่อน endpoint"), L("Only on errors", "เฉพาะตอนมี error"), L("After the response, even if the endpoint raised", "หลังส่ง response แม้ endpoint จะ raise error")], answer: 3,
      explain: L("A yield dependency is setup + teardown; the teardown (closing the session) always runs.", "dependency แบบ yield คือการเตรียม + เก็บกวาด และการเก็บกวาด (ปิด session) รันเสมอ") },
    { type: "mcq", q: L("Bob requests Mook's task 42. Best response?", "Bob ขอดู task 42 ของ Mook ควรตอบอะไรดีที่สุด?"),
      options: ["403", "200", "500", "404"], answer: 3,
      explain: L("404 doesn't reveal that task 42 exists.", "404 ไม่เปิดเผยว่า task 42 มีอยู่จริง") },
    { type: "mcq", q: L("You call `requests.get(...)` (blocking) inside `async def`. What happens under load?", "เรียก `requests.get(...)` (blocking) ภายใน `async def` จะเกิดอะไรเมื่อมีโหลด?"),
      options: [L("The event loop blocks and all requests freeze while it waits", "event loop ถูก block และทุก request ค้างระหว่างรอ"), L("Nothing, FastAPI handles it", "ไม่มีอะไร FastAPI จัดการให้"), L("A 422 is returned", "ได้ 422"), L("It runs in a thread pool", "รันใน thread pool")], answer: 0,
      explain: L("Use plain `def` for blocking code (thread pool), or an async client with `await`.", "ใช้ `def` ธรรมดากับโค้ด blocking (รันใน thread pool) หรือใช้ async client พร้อม `await`") },
    { type: "fill", q: L("Swap the real database for a test one.", "สลับ database จริงเป็น database สำหรับ test"), lang: "py",
      code: `app.____[get_db] = override_get_db`, answer: ["dependency_overrides"],
      explain: L("Every endpoint that depends on get_db now gets the test session.", "ทุก endpoint ที่ใช้ get_db จะได้ session ของ test แทน") },
    { type: "mcq", q: L("What does `@app.get(\"/health\")` do?", "`@app.get(\"/health\")` ทำอะไร?"),
      options: [L("Calls the function once at startup", "เรียกฟังก์ชันครั้งเดียวตอนเริ่มโปรแกรม"), L("Registers the function below as the handler for GET /health", "ลงทะเบียนฟังก์ชันด้านล่างให้เป็นตัวจัดการ GET /health"), L("Creates a /health page in the docs only", "สร้างหน้า /health ใน docs เท่านั้น"), L("Sends a GET request to /health", "ส่ง GET request ไปที่ /health")], answer: 1,
      explain: L("It's a decorator: when a GET request arrives at /health, FastAPI calls that function and sends its return value as JSON.", "มันคือ decorator: เมื่อมี GET request มาที่ /health FastAPI จะเรียกฟังก์ชันนั้นแล้วส่งค่าที่ return เป็น JSON") },
    { type: "mcq", q: L("Which command runs the app in production (no auto-reload)?", "คำสั่งไหนรัน app บน production (ไม่ reload อัตโนมัติ)?"),
      options: ["fastapi run", "python main.py --prod", "fastapi dev main.py", "uvicorn --reload"], answer: 0,
      explain: L("`fastapi dev` is for development and reloads on save. Both start uvicorn, the server that listens on the port.", "`fastapi dev` ใช้ตอนพัฒนาและ reload เมื่อบันทึกไฟล์ ทั้งสองคำสั่งเริ่ม uvicorn ซึ่งเป็น server ที่รอรับ request บน port") },
    { type: "fill", q: L("Where are the interactive API docs (Swagger UI) served?", "API docs แบบกดลองได้ (Swagger UI) อยู่ที่ path ไหน?"), lang: "text",
      code: `http://127.0.0.1:8000/____`, answer: ["docs", "/docs"],
      explain: L("FastAPI builds `/docs` from your routes, parameters and response models, with a 'Try it out' button.", "FastAPI สร้าง `/docs` จาก route, parameter และ response model ของเรา พร้อมปุ่ม 'Try it out'") },
    { type: "mcq", q: L("What does `GET /tasks` return?", "`GET /tasks` คืนอะไร?"), lang: "py",
      code: `@app.get("/tasks")
def list_tasks(
    done: bool | None = None,
    limit: Annotated[int, Query(ge=1, le=100)] = 20,
    offset: int = 0,
):
    return {"done": done, "limit": limit, "offset": offset}`,
      options: [L("422, because done is missing", "422 เพราะไม่มี done"), `{"done": false, "limit": 20, "offset": 0}`, `{"done": null, "limit": 1, "offset": 0}`, `{"done": null, "limit": 20, "offset": 0}`], answer: 3,
      explain: L("No query string, so every parameter takes its default: `None` becomes `null` in JSON, limit 20, offset 0.", "ไม่มี query string ทุก parameter จึงใช้ค่า default: `None` กลายเป็น `null` ใน JSON, limit 20, offset 0") },
    { type: "mcq", q: L("Same route. What is `done` for `GET /tasks?done=yes`?", "route เดิม `done` มีค่าอะไรสำหรับ `GET /tasks?done=yes`?"),
      options: [`None`, `True`, `"yes"`, L("422 error", "error 422")], answer: 1,
      explain: L("The hint `bool` makes FastAPI convert the text. \"true\", \"1\" and \"yes\" all become `True`.", "hint `bool` ทำให้ FastAPI แปลงข้อความ \"true\", \"1\" และ \"yes\" กลายเป็น `True` ทั้งหมด") },
    { type: "mcq", q: L("Same route. Which request gets a 422?", "route เดิม request ไหนได้ 422?"),
      options: ["GET /tasks?offset=50", "GET /tasks?limit=1", "GET /tasks?limit=0", "GET /tasks?limit=100"], answer: 2,
      explain: L("`ge=1` means limit must be at least 1, so 0 fails. 100 is allowed because `le` means less than or equal.", "`ge=1` หมายถึง limit ต้องอย่างน้อย 1 ค่า 0 จึงไม่ผ่าน ส่วน 100 ผ่านเพราะ `le` คือน้อยกว่าหรือเท่ากับ") },
    { type: "mcq", q: L("In a 422 response, `\"loc\": [\"query\", \"limit\"]` tells you…", "ใน response 422 `\"loc\": [\"query\", \"limit\"]` บอกอะไร?"),
      options: [L("The server's file location", "ตำแหน่งไฟล์บน server"), L("Where the bad input was: the query parameter `limit`", "input ที่ผิดอยู่ตรงไหน: query parameter `limit`"), L("The line of code that crashed", "บรรทัดของโค้ดที่ crash"), L("The user's locale", "ภาษาของผู้ใช้")], answer: 1,
      explain: L("`loc` points to the input that failed, `msg` says why, and `input` shows what was sent.", "`loc` ชี้ไปที่ input ที่ไม่ผ่าน `msg` บอกเหตุผล และ `input` แสดงค่าที่ส่งมา") },
    { type: "mcq", q: L("How does FastAPI know `body` comes from the JSON request body?", "FastAPI รู้ได้อย่างไรว่า `body` มาจาก JSON ใน request body?"), lang: "py",
      code: `@app.post("/tasks")
def create_task(body: TaskCreate): ...`,
      options: [L("Because its type is a Pydantic model", "เพราะ type ของมันเป็น Pydantic model"), L("Because the argument is named `body`", "เพราะ argument ชื่อ `body`"), L("Because the method is POST", "เพราะ method เป็น POST"), L("It's a query parameter", "มันเป็น query parameter")], answer: 0,
      explain: L("A Pydantic-typed argument is read from the body and validated. Simple types like `int` not in the path would be query parameters.", "argument ที่มี type เป็น Pydantic ถูกอ่านจาก body และตรวจสอบ ส่วน type ธรรมดาอย่าง `int` ที่ไม่อยู่ใน path จะเป็น query parameter") },
    { type: "mcq", q: L("With `title: str = Field(min_length=1, max_length=200)`, which POST body is accepted?", "เมื่อ `title: str = Field(min_length=1, max_length=200)` body ของ POST แบบไหนผ่าน?"),
      options: [`{"title": ""}`, `{"title": "Write lesson"}`, L("A title of 201 characters", "title ยาว 201 ตัวอักษร"), `{}`], answer: 1,
      explain: L("`{}` fails with 'Field required', \"\" is shorter than 1, and 201 characters is over 200. All three get 422.", "`{}` ไม่ผ่านด้วย 'Field required' \"\" สั้นกว่า 1 และ 201 ตัวอักษรเกิน 200 ทั้งสามได้ 422") },
    { type: "mcq", q: L("Why use separate `TaskCreate`, `TaskUpdate` and `TaskRead` models?", "ทำไมต้องแยก model `TaskCreate`, `TaskUpdate` และ `TaskRead`?"),
      options: [L("Create, update and response have different shapes: the client never sets `id`, and update fields are optional", "การสร้าง การแก้ไข และ response มีรูปร่างต่างกัน: client ไม่เคยตั้ง `id` และ field ในการแก้ไขไม่บังคับ"), L("FastAPI requires it", "FastAPI บังคับ"), L("It makes the API faster", "ทำให้ API เร็วขึ้น"), L("Pydantic allows only 3 fields per model", "Pydantic ให้มีได้แค่ 3 field ต่อ model")], answer: 0,
      explain: L("One model for everything would either let clients send `id` or force them to send every field in a PATCH.", "ถ้าใช้ model เดียว จะทำให้ client ส่ง `id` มาได้ หรือบังคับให้ส่งทุก field ใน PATCH") },
    { type: "fill", q: L("Let `TaskRead` be built from a SQLAlchemy object (attributes, not a dict).", "ทำให้ `TaskRead` สร้างจาก object ของ SQLAlchemy ได้ (อ่านจาก attribute ไม่ใช่ dict)"), lang: "py",
      code: `class TaskRead(BaseModel):
    model_config = ConfigDict(____=True)
    id: int
    title: str`, answer: ["from_attributes"],
      explain: L("`from_attributes=True` lets Pydantic read `task.id`, `task.title` from a database object returned by the endpoint.", "`from_attributes=True` ทำให้ Pydantic อ่าน `task.id`, `task.title` จาก object ของ database ที่ endpoint คืนมาได้") },
    { type: "mcq", q: L("What does the client receive?", "client ได้รับอะไร?"), lang: "py",
      code: `class TaskRead(BaseModel):
    id: int
    title: str

@app.post("/tasks", response_model=TaskRead, status_code=201)
def create(body: TaskCreate):
    return {"id": 1, "title": body.title, "owner_id": 7, "password_hash": "x"}

# POST /tasks  {"title": "Write"}`,
      options: [`201 {"id": 1, "title": "Write", "owner_id": 7, "password_hash": "x"}`, L("500, extra fields are an error", "500 เพราะ field เกินเป็น error"), `201 {"id": 1, "title": "Write"}`, `200 {"id": 1, "title": "Write"}`], answer: 2,
      explain: L("The response model drops fields it doesn't declare, and `status_code=201` sets the success code.", "response model ตัด field ที่ไม่ได้ประกาศทิ้ง และ `status_code=201` ตั้ง code ของกรณีสำเร็จ") },
    { type: "mcq", q: L("The client sends `{\"title\": null}` to PATCH. What is `body.model_dump(exclude_unset=True)`?", "client ส่ง `{\"title\": null}` มาที่ PATCH `body.model_dump(exclude_unset=True)` คืออะไร?"), lang: "py",
      code: `class TaskUpdate(BaseModel):
    title: str | None = Field(default=None, min_length=1, max_length=200)
    done: bool | None = None`,
      options: [`{}`, `{"done": None}`, `{"title": None, "done": None}`, `{"title": None}`], answer: 3,
      explain: L("'Sent as null' counts as set, so title is included; done was not sent, so it is left out. This is how 'not sent' differs from 'sent as null'.", "'ส่งมาเป็น null' นับว่าตั้งค่าแล้ว title จึงอยู่ในผล ส่วน done ไม่ได้ส่งมาจึงไม่มี นี่คือความต่างระหว่าง 'ไม่ได้ส่ง' กับ 'ส่งเป็น null'") },
    { type: "mcq", q: L("Signing up with an email that is already registered. Which status code?", "สมัครด้วย email ที่ลงทะเบียนไปแล้ว ควรใช้ status code ไหน?"),
      options: ["409", "404", "400", "500"], answer: 0,
      explain: L("409 Conflict: the request clashes with existing data. 500 is only ever a bug.", "409 Conflict: request ขัดกับข้อมูลที่มีอยู่ ส่วน 500 คือบั๊กเท่านั้น") },
    { type: "mcq", q: L("No X-User-Email header (not logged in) vs logged in but not allowed. Which pair of codes?", "ไม่มี header X-User-Email (ไม่ได้ login) กับ login แล้วแต่ไม่มีสิทธิ์ ใช้ code คู่ไหน?"),
      options: ["422 / 403", "400 / 404", "401 / 403", "403 / 401"], answer: 2,
      explain: L("401 means credentials are missing or wrong; 403 means you're known but not allowed.", "401 หมายถึงไม่มีหรือข้อมูลยืนยันตัวตนผิด 403 หมายถึงรู้ว่าเป็นใครแต่ไม่มีสิทธิ์") },
    { type: "fill", q: L("Make a successful POST return 201 instead of 200.", "ทำให้ POST ที่สำเร็จคืน 201 แทน 200"), lang: "py",
      code: `@app.post("/tasks", response_model=TaskRead, ____=status.HTTP_201_CREATED)`, answer: ["status_code"],
      explain: L("The success code goes on the decorator. Error codes come from raising HTTPException.", "code ของกรณีสำเร็จใส่บน decorator ส่วน code ของ error มาจากการ raise HTTPException") },
    { type: "mcq", q: L("What does `GET /items/9` return?", "`GET /items/9` คืนอะไร?"), lang: "py",
      code: `@app.get("/items/{item_id}")
def item(item_id: int):
    if item_id != 1:
        raise HTTPException(status.HTTP_404_NOT_FOUND, f"Item {item_id} not found")
    return {"id": item_id}`,
      options: [`404 {"detail": "Item 9 not found"}`, `404 {"error": "Item 9 not found"}`, `200 {"id": 9}`, `500 {"detail": "HTTPException"}`], answer: 0,
      explain: L("Raising HTTPException stops the function and FastAPI sends that status with the message under `detail`.", "การ raise HTTPException หยุดฟังก์ชัน แล้ว FastAPI ส่ง status นั้นพร้อมข้อความใน `detail`") },
    { type: "mcq", q: L("In what order do the lines run for one request to `/d`?", "สำหรับ request หนึ่งครั้งไปที่ `/d` บรรทัดต่างๆ รันตามลำดับไหน?"), lang: "py",
      code: `def dep():
    print("before")
    yield "x"
    print("after")

@app.get("/d")
def d(x: Annotated[str, Depends(dep)]):
    print("endpoint")
    return {"x": x}`,
      options: [L("before, after, endpoint", "before, after, endpoint"), L("before, endpoint (after never runs)", "before, endpoint (after ไม่รันเลย)"), L("endpoint, before, after", "endpoint, before, after"), L("before, endpoint, after", "before, endpoint, after")], answer: 3,
      explain: L("Code before `yield` is setup, the endpoint gets the yielded value, and code after `yield` is teardown after the response.", "โค้ดก่อน `yield` คือการเตรียม endpoint ได้ค่าที่ yield มา และโค้ดหลัง `yield` คือการเก็บกวาดหลังส่ง response") },
    { type: "mcq", q: L("For `GET /tasks/7`, `get_own_task` and `current_user` both depend on `get_db`. How many sessions are opened?", "สำหรับ `GET /tasks/7` ทั้ง `get_own_task` และ `current_user` ใช้ `get_db` จะเปิด session กี่อัน?"),
      options: ["0", "1", "2", "3"], answer: 1,
      explain: L("Each dependency runs once per request, so one session is shared by everyone in that request.", "dependency แต่ละตัวรันครั้งเดียวต่อ request จึงมี session เดียวที่ทุกส่วนใน request นั้นใช้ร่วมกัน") },
    { type: "fill", q: L("Make a reusable alias that injects the current user.", "สร้าง alias ที่ใช้ซ้ำได้สำหรับ inject ผู้ใช้ปัจจุบัน"), lang: "py",
      code: `CurrentUser = Annotated[User, ____(current_user)]`, answer: ["Depends"],
      explain: L("`Depends(fn)` makes FastAPI call `fn` and pass in the result. The alias keeps endpoint signatures short.", "`Depends(fn)` ทำให้ FastAPI เรียก `fn` แล้วส่งผลเข้ามา alias ทำให้ signature ของ endpoint สั้น") },
    { type: "mcq", q: L("`Mapped[str | None]` vs `Mapped[str]`. What's the difference in the table?", "`Mapped[str | None]` กับ `Mapped[str]` ต่างกันอย่างไรในตาราง?"),
      options: [L("No difference", "ไม่ต่างกัน"), L("`str | None` makes the column nullable; `str` is NOT NULL", "`str | None` ทำให้ column เป็นค่าว่างได้ ส่วน `str` เป็น NOT NULL"), L("`str | None` creates a relationship", "`str | None` สร้าง relationship"), L("`str` is a TEXT column, `str | None` is VARCHAR", "`str` เป็น column TEXT ส่วน `str | None` เป็น VARCHAR")], answer: 1,
      explain: L("The type hint decides nullability. `relationship` is separate and creates no column at all.", "type hint เป็นตัวกำหนดว่าว่างได้หรือไม่ ส่วน `relationship` เป็นอีกเรื่องและไม่ได้สร้าง column เลย") },
    { type: "mcq", q: L("What's wrong with this create endpoint? The task never appears in the database.", "endpoint สร้าง task นี้ผิดตรงไหน? task ไม่เคยปรากฏใน database"), lang: "py",
      code: `def create_task(body: TaskCreate, db: DB, user: CurrentUser):
    task = Task(title=body.title, owner_id=user.id)
    db.add(task)
    return task`,
      options: [L("It never calls `db.commit()`, so the INSERT is not saved", "ไม่ได้เรียก `db.commit()` INSERT จึงไม่ถูกบันทึก"), L("The status code is missing", "ไม่มี status code"), L("`db.add` should be `db.insert`", "`db.add` ควรเป็น `db.insert`"), L("`owner_id` can't be set", "ตั้ง `owner_id` ไม่ได้")], answer: 0,
      explain: L("`db.add` only stages the INSERT. Changes are saved at `db.commit()`, then `db.refresh(task)` loads the generated id and created_at.", "`db.add` แค่เตรียม INSERT ไว้ การเปลี่ยนแปลงถูกบันทึกเมื่อ `db.commit()` แล้ว `db.refresh(task)` โหลด id และ created_at ที่ database สร้างให้") },
    { type: "mcq", q: L("Which call gets one Task by primary key, or None?", "คำสั่งไหนดึง Task หนึ่งอันด้วย primary key หรือได้ None?"),
      options: [`select(Task).where(Task.id == 7)`, `db.scalars(select(Task)).all()`, `db.add(Task, 7)`, `db.get(Task, 7)`], answer: 3,
      explain: L("`db.get` looks up by primary key. `select(...)` alone only builds a query; nothing runs until `db.scalar`/`db.scalars`.", "`db.get` ค้นด้วย primary key ส่วน `select(...)` อย่างเดียวแค่สร้าง query ยังไม่รันจนกว่าจะเรียก `db.scalar`/`db.scalars`") },
    { type: "mcq", q: L("A router has `prefix=\"/users\"`. Which URL does `@router.get(\"/{uid}\")` serve?", "router มี `prefix=\"/users\"` `@router.get(\"/{uid}\")` ให้บริการ URL ไหน?"),
      options: ["/users/{uid}", "/router/{uid}", "/{uid}", "/users/users/{uid}"], answer: 0,
      explain: L("The prefix is added in front of every route in the router, once it's plugged in with `app.include_router(router)`.", "prefix ถูกเติมหน้าทุก route ใน router เมื่อเสียบเข้ากับ app ด้วย `app.include_router(router)`") },
    { type: "mcq", q: L("`Settings` has `database_url: str` with no default, and DATABASE_URL is not set. When does it fail?", "`Settings` มี `database_url: str` ที่ไม่มีค่า default และไม่ได้ตั้ง DATABASE_URL จะพังเมื่อไร?"),
      options: [L("Never; it becomes an empty string", "ไม่พัง กลายเป็น string ว่าง"), L("At the first database query", "ตอน query database ครั้งแรก"), L("At `settings = Settings()`, when the app starts", "ที่ `settings = Settings()` ตอน app เริ่มทำงาน"), L("Only in production", "เฉพาะบน production")], answer: 2,
      explain: L("pydantic-settings validates at creation, so a missing setting fails at startup instead of halfway through a request.", "pydantic-settings ตรวจสอบตอนสร้าง object การตั้งค่าที่ขาดจึงพังตั้งแต่เริ่มโปรแกรม แทนที่จะพังกลาง request") },
    { type: "mcq", q: L("Where do you put code that must run once before the first request and once after the last?", "โค้ดที่ต้องรันครั้งเดียวก่อน request แรก และครั้งเดียวหลัง request สุดท้าย ควรอยู่ที่ไหน?"),
      options: [L("In every endpoint", "ในทุก endpoint"), L("In a `response_model`", "ใน `response_model`"), L("In `get_db`", "ใน `get_db`"), L("In a `lifespan` function passed to `FastAPI(lifespan=...)`", "ในฟังก์ชัน `lifespan` ที่ส่งให้ `FastAPI(lifespan=...)`")], answer: 3,
      explain: L("Code before `yield` in lifespan runs at startup, code after runs at shutdown (e.g. `engine.dispose()`). `get_db` runs per request.", "โค้ดก่อน `yield` ใน lifespan รันตอนเริ่ม โค้ดหลังรันตอนปิด (เช่น `engine.dispose()`) ส่วน `get_db` รันทุก request") },
    { type: "fill", q: L("Your endpoint uses the normal sync SQLAlchemy session. How should you declare it?", "endpoint ใช้ session ของ SQLAlchemy แบบ sync ธรรมดา ควรประกาศอย่างไร?"), lang: "py",
      code: `@router.get("")
____ list_tasks(db: DB, user: CurrentUser): ...`, answer: ["def"],
      explain: L("Plain `def` runs in a thread pool, so blocking calls are fine. `async def` would block the event loop.", "`def` ธรรมดารันใน thread pool การเรียกแบบ blocking จึงไม่มีปัญหา ส่วน `async def` จะ block event loop") },
    { type: "mcq", q: L("Why use `StaticPool` with `sqlite://` in the tests?", "ทำไมต้องใช้ `StaticPool` กับ `sqlite://` ใน test?"),
      options: [L("It speeds up HTTP", "ทำให้ HTTP เร็วขึ้น"), L("It saves the database to disk", "บันทึก database ลง disk"), L("So every connection shares the same in-memory database", "เพื่อให้ทุก connection ใช้ database ใน memory ตัวเดียวกัน"), L("It makes SQLite behave like Postgres", "ทำให้ SQLite ทำตัวเหมือน Postgres")], answer: 2,
      explain: L("Each new connection to `sqlite://` would otherwise get its own empty database. StaticPool reuses one connection, so the tables created in the fixture are visible to the endpoints.", "ถ้าไม่ใช้ แต่ละ connection ใหม่ไปที่ `sqlite://` จะได้ database ว่างของตัวเอง StaticPool ใช้ connection เดียวซ้ำ ตารางที่สร้างใน fixture จึงมองเห็นได้จาก endpoint") },
    { type: "mcq", q: L("Which tests does the lesson say matter most, because their bugs become security incidents?", "test แบบไหนที่บทเรียนบอกว่าสำคัญที่สุด เพราะบั๊กของมันกลายเป็นเหตุการณ์ด้านความปลอดภัย?"),
      options: [L("Permission checks: other users' data gives 404, no login gives 401", "การตรวจสิทธิ์: ข้อมูลของผู้ใช้อื่นได้ 404 และไม่ login ได้ 401"), L("Response time", "เวลาตอบกลับ"), L("The /health endpoint", "endpoint /health"), L("Docs page rendering", "การแสดงหน้า docs")], answer: 0,
      explain: L("Happy paths and 422s matter too, but a missed ownership check leaks other people's data.", "กรณีปกติและ 422 ก็สำคัญ แต่ถ้าพลาดการตรวจความเป็นเจ้าของ ข้อมูลของคนอื่นจะรั่ว") },
  ],
  cheat: [
    { title: L("Routes & parameters", "Route และ parameter"), rows: [
      ["fastapi dev main.py · fastapi run", L("Dev (reload) / production server", "server ตอนพัฒนา (reload) / production")],
      ["@app.get(\"/tasks/{task_id}\") def f(task_id: int)", L("Path parameter", "path parameter")],
      ["def f(done: bool | None = None)", L("Optional query parameter", "query parameter ที่ไม่บังคับ")],
      ["Annotated[int, Query(ge=1, le=100)] = 20", L("Query with validation", "query พร้อมการตรวจสอบ")],
      ["Annotated[str | None, Header()] = None", L("Read a header (x_user_email → X-User-Email)", "อ่าน header (x_user_email → X-User-Email)")],
      ["/docs", L("Interactive API docs", "API docs ที่กดลองได้")],
    ]},
    { title: L("Pydantic", "Pydantic"), rows: [
      ["class TaskCreate(BaseModel): title: str = Field(min_length=1)", L("Request body schema", "schema ของ request body")],
      ["model_config = ConfigDict(from_attributes=True)", L("Build from ORM objects", "สร้างจาก object ของ ORM")],
      ["response_model=TaskRead", L("Shape and filter the output", "กำหนดรูปร่างและกรอง output")],
      ["body.model_dump(exclude_unset=True)", L("Only fields sent (PATCH)", "เฉพาะ field ที่ส่งมา (PATCH)")],
    ]},
    { title: L("Status & errors", "Status และ error"), rows: [
      ["status_code=status.HTTP_201_CREATED", L("Create", "สร้าง")],
      ["status_code=status.HTTP_204_NO_CONTENT", L("Delete, no body", "ลบ ไม่มี body")],
      ["raise HTTPException(404, \"Task 7 not found\")", L("Stop with an error", "หยุดพร้อม error")],
      ["401 · 403 · 404 · 409 · 422", L("Auth · forbidden · missing · conflict · validation", "สิทธิ์ · ห้าม · ไม่มี · ชนกัน · ข้อมูลไม่ผ่าน")],
    ]},
    { title: L("Dependencies & database", "Dependency และ database"), rows: [
      ["def get_db(): with SessionLocal() as db: yield db", L("Session per request", "session ต่อ request")],
      ["DB = Annotated[Session, Depends(get_db)]", L("Reusable alias", "alias ที่ใช้ซ้ำได้")],
      ["Mapped[int] = mapped_column(primary_key=True)", L("SQLAlchemy 2.x column", "column ของ SQLAlchemy 2.x")],
      ["db.scalars(select(Task).where(...)).all()", L("Query a list", "query เป็น list")],
      ["db.get(Task, id) · db.add · db.commit · db.refresh", L("By id / insert / save / reload", "ค้นด้วย id / เพิ่ม / บันทึก / โหลดใหม่")],
      ["APIRouter(prefix=\"/tasks\") + app.include_router", L("Split routes into modules", "แยก route เป็นหลายไฟล์")],
    ]},
    { title: L("Testing", "การทดสอบ"), rows: [
      ["client = TestClient(app)", L("In-memory requests", "request ใน memory")],
      ["app.dependency_overrides[get_db] = fake", L("Swap dependencies", "สลับ dependency")],
      ["create_engine(\"sqlite://\", poolclass=StaticPool, ...)", L("Shared in-memory test DB", "DB ทดสอบใน memory ที่ใช้ร่วมกัน")],
    ]},
  ],
};
