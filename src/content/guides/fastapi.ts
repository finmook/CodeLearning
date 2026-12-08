import { L, type Lesson } from "../types";

const BASICS = L("Basics", "พื้นฐาน");
const APP = L("Building a real API", "สร้าง API จริง");

export const lessons: Lesson[] = [
  {
    section: BASICS,
    title: L("Your first FastAPI app", "FastAPI app แรก"),
    blocks: [
      { p: L(
        "**FastAPI** is a Python web framework for building HTTP APIs. Its big idea: you write normal Python functions with **type hints** (`task_id: int`, `body: TaskCreate`), and FastAPI uses those hints to read the request, **validate** it, convert types, and generate interactive **API docs**, all automatically. If you know Express (Node) or Spring Boot, a FastAPI route is the same idea as `app.get(...)` or `@GetMapping`.",
        "**FastAPI** คือ web framework ของ Python สำหรับสร้าง HTTP API ไอเดียหลักคือ: เราเขียนฟังก์ชัน Python ธรรมดาที่มี **type hint** (`task_id: int`, `body: TaskCreate`) แล้ว FastAPI ใช้ hint เหล่านั้นอ่าน request, **ตรวจสอบ (validate)**, แปลง type และสร้าง **API docs** แบบกดลองได้ ทั้งหมดอัตโนมัติ ถ้ารู้จัก Express (Node) หรือ Spring Boot แล้ว route ของ FastAPI ก็เป็นไอเดียเดียวกับ `app.get(...)` หรือ `@GetMapping`",
      )},
      { code: `python -m venv .venv && source .venv/bin/activate
pip install "fastapi[standard]"      # FastAPI + uvicorn server + the fastapi CLI`, lang: "bash" },
      { code: `# main.py
from fastapi import FastAPI

app = FastAPI(title="Tasks API")

@app.get("/health")              # when a GET request arrives at /health…
def health():                    # …FastAPI calls this function
    return {"status": "ok"}      # a dict is sent back as JSON`, lang: "py" },
      { code: `fastapi dev main.py        # development: auto-reloads when you save
# → Serving at http://127.0.0.1:8000
#   API docs at http://127.0.0.1:8000/docs

curl http://127.0.0.1:8000/health
# {"status":"ok"}`, lang: "bash" },
      { h: L("What happened, step by step", "เกิดอะไรขึ้น ทีละขั้น") },
      { list: [
        L("`app = FastAPI()` creates the application object. Everything is registered on it.", "`app = FastAPI()` สร้าง object ของ application ทุกอย่างถูกลงทะเบียนไว้บนมัน"),
        L("`@app.get(\"/health\")` is a **decorator**: it registers the function below as the handler for `GET /health`.", "`@app.get(\"/health\")` คือ **decorator**: ลงทะเบียนฟังก์ชันด้านล่างให้เป็นตัวจัดการ `GET /health`"),
        L("The return value (dict, list, Pydantic model…) is converted to JSON with status `200` by default.", "ค่าที่ return (dict, list, Pydantic model…) ถูกแปลงเป็น JSON และส่ง status `200` เป็นค่าเริ่มต้น"),
        L("`fastapi dev` starts **uvicorn**, the server that actually listens on the port. In production you use `fastapi run` (no auto-reload).", "`fastapi dev` เริ่ม **uvicorn** ซึ่งเป็น server ที่รอรับ request บน port จริงๆ บน production ใช้ `fastapi run` (ไม่ reload อัตโนมัติ)"),
      ]},
      { tip: L(
        "Open `/docs` in the browser. FastAPI builds this page (Swagger UI) from your code: every route, its parameters and its response shape, with a 'Try it out' button. You'll use it constantly while learning.",
        "เปิด `/docs` ใน browser FastAPI สร้างหน้านี้ (Swagger UI) จากโค้ดของเรา: ทุก route, parameter และรูปร่างของ response พร้อมปุ่ม 'Try it out' จะได้ใช้บ่อยมากระหว่างเรียน",
      )},
      { summary: [
        L("FastAPI turns type-hinted Python functions into validated HTTP endpoints.", "FastAPI แปลงฟังก์ชัน Python ที่มี type hint ให้เป็น HTTP endpoint ที่ตรวจสอบข้อมูลให้"),
        L("`@app.get/post/patch/delete(path)` registers a handler; returning a dict sends JSON.", "`@app.get/post/patch/delete(path)` ลงทะเบียนตัวจัดการ และการ return dict คือส่ง JSON"),
        L("`fastapi dev main.py` for development, `fastapi run` for production; docs at `/docs`.", "`fastapi dev main.py` ตอนพัฒนา `fastapi run` บน production และ docs อยู่ที่ `/docs`"),
      ]},
    ],
  },
  {
    section: BASICS,
    title: L("Path and query parameters", "Path parameter และ query parameter"),
    blocks: [
      { p: L(
        "Data can arrive in the URL in two places. A **path parameter** is part of the path itself and identifies *which* thing: `/tasks/42`. A **query parameter** comes after `?` and *filters or adjusts*: `/tasks?done=true&limit=10`. In FastAPI the rule is simple: a function argument whose name appears in the path `{...}` is a path parameter; any other simple argument is a query parameter.",
        "ข้อมูลมาใน URL ได้สองที่ **path parameter** เป็นส่วนหนึ่งของ path และบอกว่าเป็น *อันไหน*: `/tasks/42` ส่วน **query parameter** อยู่หลัง `?` ใช้ *กรองหรือปรับ*: `/tasks?done=true&limit=10` ใน FastAPI กฎง่ายมาก: argument ของฟังก์ชันที่ชื่อตรงกับ `{...}` ใน path คือ path parameter ส่วน argument ธรรมดาอื่นๆ คือ query parameter",
      )},
      { code: `from typing import Annotated
from fastapi import Query

@app.get("/tasks/{task_id}")
def read_task(task_id: int):                 # name matches {task_id} → path parameter
    return {"id": task_id}

@app.get("/tasks")
def list_tasks(
    done: bool | None = None,                                  # optional: ?done=true
    limit: Annotated[int, Query(ge=1, le=100)] = 20,           # 1 ≤ limit ≤ 100, default 20
    offset: int = 0,
):
    return {"done": done, "limit": limit, "offset": offset}`, lang: "py" },
      { h: L("Type hints do the conversion and validation", "Type hint ทำการแปลงและตรวจสอบให้") },
      { p: L(
        "Everything in a URL is text. Because you wrote `task_id: int`, FastAPI converts `\"42\"` to the number `42` for you, and if it can't, it rejects the request before your function even runs:",
        "ทุกอย่างใน URL เป็นข้อความ เพราะเราเขียน `task_id: int` FastAPI จึงแปลง `\"42\"` เป็นตัวเลข `42` ให้ และถ้าแปลงไม่ได้ มันจะปฏิเสธ request ก่อนที่ฟังก์ชันของเราจะได้รันด้วยซ้ำ:",
      )},
      { code: `GET /tasks/42               → task_id = 42 (an int, not "42")      200 {"id": 42}
GET /tasks/abc              → can't convert "abc" to int            422 Unprocessable Content
GET /tasks?done=true        → done = True  ("true", "1", "yes" all work)
GET /tasks                  → done = None, limit = 20, offset = 0   (the defaults)
GET /tasks?limit=500        → 500 > le=100                          422`, lang: "text" },
      { p: L(
        "A **422** response explains exactly what was wrong, which is very helpful for whoever calls your API:",
        "response **422** อธิบายชัดเจนว่าผิดตรงไหน ซึ่งช่วยคนที่เรียก API ของเราได้มาก:",
      )},
      { code: `{"detail": [{
   "type": "less_than_equal",
   "loc": ["query", "limit"],        ← where: the query parameter "limit"
   "msg": "Input should be less than or equal to 100",
   "input": "500"
}]}`, lang: "text" },
      { tip: L(
        "`Annotated[int, Query(ge=1, le=100)]` reads as 'an int, plus extra rules for FastAPI'. The type is still `int`; `Query(...)` just attaches the constraints (`ge` = greater or equal, `le` = less or equal). You'll see the same `Annotated[type, extra]` pattern for headers and dependencies.",
        "`Annotated[int, Query(ge=1, le=100)]` อ่านว่า 'เป็น int พร้อมกฎเพิ่มเติมสำหรับ FastAPI' type ยังเป็น `int` อยู่ `Query(...)` แค่แนบเงื่อนไขเพิ่ม (`ge` = มากกว่าหรือเท่ากับ, `le` = น้อยกว่าหรือเท่ากับ) จะเห็นรูปแบบ `Annotated[type, extra]` แบบเดียวกันกับ header และ dependency",
      )},
      { summary: [
        L("Name in `{...}` → path parameter; other simple args → query parameters.", "ชื่อที่อยู่ใน `{...}` → path parameter ส่วน argument ธรรมดาอื่น → query parameter"),
        L("Type hints convert text to `int`/`bool`/…; a default makes it optional.", "type hint แปลงข้อความเป็น `int`/`bool`/… และการมีค่า default ทำให้ไม่บังคับ"),
        L("Bad input → automatic 422 with details, before your code runs.", "input ผิด → 422 อัตโนมัติพร้อมรายละเอียด ก่อนโค้ดของเราจะรัน"),
        L("`Annotated[int, Query(ge=..., le=...)]` adds validation rules.", "`Annotated[int, Query(ge=..., le=...)]` เพิ่มกฎการตรวจสอบ"),
      ]},
    ],
  },
  {
    section: BASICS,
    title: L("Request bodies and Pydantic models", "Request body และ Pydantic model"),
    blocks: [
      { p: L(
        "For `POST` and `PATCH` the data comes as **JSON in the body**. You describe its shape with a **Pydantic model**: a class with typed fields. When a function argument's type is a Pydantic model, FastAPI reads the body, validates it against the model and gives you a ready-made object.",
        "สำหรับ `POST` และ `PATCH` ข้อมูลมาเป็น **JSON ใน body** เราอธิบายรูปร่างของมันด้วย **Pydantic model**: class ที่มี field พร้อม type เมื่อ argument ของฟังก์ชันมี type เป็น Pydantic model FastAPI จะอ่าน body ตรวจสอบตาม model แล้วให้ object ที่พร้อมใช้กับเรา",
      )},
      { code: `from pydantic import BaseModel, Field

class TaskCreate(BaseModel):
    title: str = Field(min_length=1, max_length=200)

@app.post("/tasks")
def create_task(body: TaskCreate):     # Pydantic type → read from the JSON body
    return {"you_sent": body.title}

# POST /tasks  {"title": "Write lesson"}  → 200 {"you_sent": "Write lesson"}
# POST /tasks  {"title": ""}              → 422 "String should have at least 1 character"
# POST /tasks  {}                         → 422 "Field required"`, lang: "py" },
      { h: L("Three schemas for one resource", "สาม schema สำหรับ resource เดียว") },
      { p: L(
        "A common beginner mistake is using one model for everything. What the client **sends to create**, what it **sends to update**, and what the server **sends back** are different shapes. The client must not choose the `id`, and every field is optional in an update:",
        "ข้อผิดพลาดที่มือใหม่ทำบ่อยคือใช้ model เดียวกับทุกอย่าง สิ่งที่ client **ส่งมาเพื่อสร้าง** สิ่งที่ **ส่งมาเพื่อแก้ไข** และสิ่งที่ server **ส่งกลับ** มีรูปร่างต่างกัน client ต้องไม่ได้เป็นคนเลือก `id` และทุก field ในการแก้ไขไม่บังคับ:",
      )},
      { code: `from datetime import datetime
from pydantic import BaseModel, ConfigDict, Field

class TaskCreate(BaseModel):          # client → server, POST
    title: str = Field(min_length=1, max_length=200)

class TaskUpdate(BaseModel):          # client → server, PATCH: everything optional
    title: str | None = Field(default=None, min_length=1, max_length=200)
    done: bool | None = None

class TaskRead(BaseModel):            # server → client
    model_config = ConfigDict(from_attributes=True)   # can be built from a database object
    id: int
    title: str
    done: bool
    created_at: datetime`, lang: "py" },
      { h: L("response_model: control what goes out", "response_model: ควบคุมสิ่งที่ส่งออกไป") },
      { p: L(
        "`response_model=TaskRead` tells FastAPI to convert whatever you return into `TaskRead`. Fields that aren't in `TaskRead` are **dropped**. That is a safety feature: if your database object has `password_hash`, returning it through a response model without that field means it can never leak.",
        "`response_model=TaskRead` บอก FastAPI ให้แปลงสิ่งที่เรา return เป็น `TaskRead` field ที่ไม่อยู่ใน `TaskRead` จะถูก **ตัดทิ้ง** นี่คือฟีเจอร์ด้านความปลอดภัย: ถ้า object จาก database มี `password_hash` การ return ผ่าน response model ที่ไม่มี field นั้น หมายความว่ามันไม่มีทางหลุดออกไปได้",
      )},
      { code: `@app.get("/tasks/{task_id}", response_model=TaskRead)
def read_task(task_id: int):
    task = ...            # a database object with id, title, done, created_at, owner_id, ...
    return task           # FastAPI → TaskRead(id, title, done, created_at) → JSON; owner_id is not sent`, lang: "py" },
      { h: L("Partial updates with exclude_unset", "การแก้ไขบางส่วนด้วย exclude_unset") },
      { p: L(
        "In a `PATCH`, 'not sent' and 'sent as null' are different. `model_dump(exclude_unset=True)` returns **only the fields the client actually sent**, so you update just those:",
        "ใน `PATCH` 'ไม่ได้ส่งมา' กับ 'ส่งมาเป็น null' ต่างกัน `model_dump(exclude_unset=True)` คืน **เฉพาะ field ที่ client ส่งมาจริง** เราจึงแก้แค่ field เหล่านั้น:",
      )},
      { code: `body = TaskUpdate.model_validate({"done": True})   # client sent only "done"

body.model_dump()                    # {"title": None, "done": True}   ← would wipe the title!
body.model_dump(exclude_unset=True)  # {"done": True}                  ← only what was sent ✅

for field, value in body.model_dump(exclude_unset=True).items():
    setattr(task, field, value)      # task.done = True; title untouched`, lang: "py" },
      { summary: [
        L("A Pydantic-typed argument = JSON body, validated automatically.", "argument ที่มี type เป็น Pydantic = JSON body ที่ถูกตรวจสอบอัตโนมัติ"),
        L("Separate Create / Update / Read schemas; the client never sets `id`.", "แยก schema สำหรับ Create / Update / Read และ client ไม่เคยเป็นคนตั้ง `id`"),
        L("`response_model` filters the output: extra fields (like password hashes) never leave.", "`response_model` กรอง output: field ที่เกิน (เช่น password hash) ไม่หลุดออกไป"),
        L("PATCH: `model_dump(exclude_unset=True)` to update only the sent fields.", "PATCH: ใช้ `model_dump(exclude_unset=True)` เพื่อแก้เฉพาะ field ที่ส่งมา"),
      ]},
    ],
  },
  {
    section: BASICS,
    title: L("Status codes and errors", "Status code และ error"),
    blocks: [
      { p: L(
        "The HTTP **status code** tells the client what happened before it even reads the body. A well-behaved API uses them consistently. These are the ones a CRUD API needs:",
        "**status code** ของ HTTP บอก client ว่าเกิดอะไรขึ้นก่อนที่มันจะอ่าน body ด้วยซ้ำ API ที่ดีใช้มันอย่างสม่ำเสมอ นี่คือตัวที่ CRUD API ต้องใช้:",
      )},
      { code: `200 OK                  GET / PATCH succeeded, body has the result
201 Created             POST created something, body has the new object
204 No Content          DELETE succeeded, no body
400 Bad Request         request makes no sense for a business reason
401 Unauthorized        not logged in / credentials missing or wrong
403 Forbidden           logged in, but not allowed to do this
404 Not Found           that thing doesn't exist (or you may not know it exists)
409 Conflict            e.g. email already registered
422 Unprocessable       failed validation (FastAPI sends this for you)
500 Internal Error      your code crashed: a bug, never sent on purpose`, lang: "text" },
      { code: `from fastapi import HTTPException, status

@app.post("/tasks", response_model=TaskRead, status_code=status.HTTP_201_CREATED)
def create_task(body: TaskCreate): ...

@app.delete("/tasks/{task_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_task(task_id: int):
    task = find_task(task_id)
    if task is None:
        raise HTTPException(status.HTTP_404_NOT_FOUND, f"Task {task_id} not found")
    ...                                  # return nothing → empty 204

# GET /tasks/999 → 404 {"detail": "Task 999 not found"}`, lang: "py" },
      { p: L(
        "`raise HTTPException(...)` stops the function immediately and sends that status with `{\"detail\": ...}`. You can raise it from anywhere, including from deep inside a helper or a dependency (next lesson); FastAPI catches it and turns it into the response.",
        "`raise HTTPException(...)` หยุดฟังก์ชันทันทีแล้วส่ง status นั้นพร้อม `{\"detail\": ...}` เรา raise ได้จากทุกที่ รวมถึงจากในฟังก์ชันช่วยหรือ dependency ลึกๆ (บทถัดไป) FastAPI จะจับมันแล้วแปลงเป็น response",
      )},
      { tip: L(
        "When a user asks for **someone else's** task, return **404**, not 403. A 403 confirms that task 42 exists, which already leaks information.",
        "เมื่อผู้ใช้ขอ task ของ **คนอื่น** ให้ตอบ **404** ไม่ใช่ 403 เพราะ 403 เป็นการยืนยันว่า task 42 มีอยู่จริง ซึ่งก็เป็นการเปิดเผยข้อมูลแล้ว",
      )},
      { summary: [
        L("201 for create, 204 for delete, 404 missing, 401/403 auth, 409 conflict, 422 validation.", "201 สร้าง, 204 ลบ, 404 ไม่มี, 401/403 สิทธิ์, 409 ชนกัน, 422 ข้อมูลไม่ผ่าน"),
        L("Set the success code with `status_code=` on the decorator.", "ตั้ง code ของกรณีสำเร็จด้วย `status_code=` บน decorator"),
        L("`raise HTTPException(code, detail)` from anywhere to stop with an error.", "`raise HTTPException(code, detail)` จากที่ไหนก็ได้เพื่อหยุดพร้อม error"),
      ]},
    ],
  },
  {
    section: APP,
    title: L("Dependency injection with Depends", "Dependency injection ด้วย Depends"),
    blocks: [
      { p: L(
        "Many endpoints need the same things: a database session, the current user, the task being edited. Instead of repeating that code, you write it once as a **dependency**, a normal function, and declare it with `Depends`. Before calling your endpoint, FastAPI calls the dependency and passes in the result. Spring Boot does the same with `@Autowired`; in FastAPI it's per request and explicit.",
        "หลาย endpoint ต้องใช้สิ่งเดียวกัน: database session, ผู้ใช้ปัจจุบัน, task ที่กำลังแก้ แทนที่จะเขียนโค้ดซ้ำ เราเขียนครั้งเดียวเป็น **dependency** ซึ่งเป็นฟังก์ชันธรรมดา แล้วประกาศด้วย `Depends` ก่อนเรียก endpoint ของเรา FastAPI จะเรียก dependency แล้วส่งผลลัพธ์เข้ามาให้ Spring Boot ทำแบบเดียวกันด้วย `@Autowired` ส่วนใน FastAPI จะทำต่อ request และเขียนให้เห็นชัดเจน",
      )},
      { h: L("A database session with yield", "database session ด้วย yield") },
      { code: `from typing import Annotated
from fastapi import Depends
from sqlalchemy.orm import Session

def get_db():
    with SessionLocal() as db:     # 1. open a session
        yield db                   # 2. hand it to the endpoint (it runs now)
                                   # 3. after the response: the with-block closes the session

DB = Annotated[Session, Depends(get_db)]   # a reusable alias

@app.get("/tasks")
def list_tasks(db: DB): ...                 # FastAPI calls get_db() and passes db in`, lang: "py" },
      { p: L(
        "The `yield` is what makes this a 'setup and teardown' dependency: code before `yield` runs before your endpoint, code after it (here, closing the session) runs after the response, even if the endpoint raised an error.",
        "`yield` คือสิ่งที่ทำให้มันเป็น dependency แบบ 'เตรียมแล้วเก็บกวาด' โค้ดก่อน `yield` รันก่อน endpoint โค้ดหลังจากนั้น (ในที่นี้คือปิด session) รันหลังส่ง response แล้ว แม้ endpoint จะ raise error",
      )},
      { h: L("Dependencies can use dependencies", "Dependency ใช้ dependency อื่นได้") },
      { code: `from fastapi import Header, HTTPException, status
from sqlalchemy import select

def current_user(db: DB, x_user_email: Annotated[str | None, Header()] = None) -> User:
    if x_user_email is None:
        raise HTTPException(status.HTTP_401_UNAUTHORIZED, "Missing X-User-Email header")
    user = db.scalar(select(User).where(User.email == x_user_email))
    if user is None:
        raise HTTPException(status.HTTP_401_UNAUTHORIZED, "Unknown user")
    return user

CurrentUser = Annotated[User, Depends(current_user)]

def get_own_task(task_id: int, db: DB, user: CurrentUser) -> Task:
    task = db.get(Task, task_id)
    if task is None or task.owner_id != user.id:          # missing OR not yours → 404
        raise HTTPException(status.HTTP_404_NOT_FOUND, f"Task {task_id} not found")
    return task

OwnTask = Annotated[Task, Depends(get_own_task)]

@app.get("/tasks/{task_id}", response_model=TaskRead)
def read_task(task: OwnTask):          # the endpoint is one line: all checks already happened
    return task`, lang: "py" },
      { h: L("What FastAPI does for GET /tasks/7", "FastAPI ทำอะไรบ้างกับ GET /tasks/7") },
      { code: `read_task needs OwnTask → get_own_task needs task_id, DB, CurrentUser
                                     current_user needs DB and the X-User-Email header

1. get_db()             opens ONE session (shared by everyone in this request)
2. current_user(db, "mook@example.com")   → User(id=1)       or 401 and stop
3. get_own_task(7, db, user)              → Task(id=7)       or 404 and stop
4. read_task(task)                        → returns the task
5. response_model=TaskRead turns it into JSON
6. get_db() resumes after yield → session closed`, lang: "text" },
      { warn: L(
        "The `X-User-Email` header here is a stand-in to keep the lessons short: anyone can send any email. Real APIs verify a signed token (e.g. a JWT in `Authorization: Bearer ...`, as in the Spring Boot track) inside `current_user`. The nice part: only `current_user` changes; every endpoint stays the same.",
        "header `X-User-Email` ในบทนี้เป็นตัวแทนเพื่อให้บทเรียนสั้น ใครก็ส่ง email อะไรมาก็ได้ API จริงต้องตรวจ token ที่ลงลายเซ็นแล้ว (เช่น JWT ใน `Authorization: Bearer ...` แบบใน track Spring Boot) ภายใน `current_user` ข้อดีคือ: เปลี่ยนแค่ `current_user` ส่วน endpoint ทั้งหมดเหมือนเดิม",
      )},
      { summary: [
        L("A dependency is a function; `Depends(fn)` makes FastAPI call it and inject the result.", "dependency คือฟังก์ชัน `Depends(fn)` ทำให้ FastAPI เรียกมันแล้วส่งผลเข้ามา"),
        L("`yield` dependencies run setup before and teardown after the request.", "dependency แบบ `yield` เตรียมก่อนและเก็บกวาดหลัง request"),
        L("Dependencies chain; each runs once per request and can stop it with HTTPException.", "dependency ต่อกันเป็นทอดได้ แต่ละตัวรันครั้งเดียวต่อ request และหยุด request ได้ด้วย HTTPException"),
        L("`Annotated[Type, Depends(fn)]` aliases (DB, CurrentUser) keep endpoints short.", "alias แบบ `Annotated[Type, Depends(fn)]` (DB, CurrentUser) ทำให้ endpoint สั้น"),
      ]},
    ],
  },
  {
    section: APP,
    title: L("A database with SQLAlchemy", "เชื่อม database ด้วย SQLAlchemy"),
    blocks: [
      { p: L(
        "FastAPI doesn't include a database layer; the usual partner is **SQLAlchemy 2.x**, Python's main ORM. You describe tables as Python classes, and it turns your Python into SQL. Three pieces set it up: an **engine** (the connection to the database), a **session** (one unit of work: you add and change objects, then `commit`), and a **Base** class your models inherit from.",
        "FastAPI ไม่มีชั้น database ในตัว คู่หูที่ใช้กันทั่วไปคือ **SQLAlchemy 2.x** ซึ่งเป็น ORM หลักของ Python เราอธิบายตารางเป็น class ของ Python แล้วมันแปลง Python ของเราเป็น SQL การตั้งค่ามีสามชิ้น: **engine** (การเชื่อมต่อกับ database), **session** (หน่วยของงานหนึ่งครั้ง: เพิ่มและแก้ object แล้ว `commit`) และ class **Base** ที่ model ของเรา inherit",
      )},
      { code: `# app/db.py
import os
from sqlalchemy import create_engine
from sqlalchemy.orm import DeclarativeBase, sessionmaker

DATABASE_URL = os.environ.get("DATABASE_URL", "sqlite:///./app.db")
# Postgres: "postgresql+psycopg://user:pass@localhost:5432/tasks"

engine = create_engine(DATABASE_URL)
SessionLocal = sessionmaker(bind=engine, autoflush=False, expire_on_commit=False)

class Base(DeclarativeBase):
    pass`, lang: "py" },
      { h: L("Models", "Model") },
      { code: `# app/models.py
from datetime import datetime
from sqlalchemy import String, ForeignKey, func
from sqlalchemy.orm import Mapped, mapped_column, relationship
from .db import Base

class User(Base):
    __tablename__ = "users"
    id: Mapped[int] = mapped_column(primary_key=True)
    email: Mapped[str] = mapped_column(String(255), unique=True)
    tasks: Mapped[list["Task"]] = relationship(back_populates="owner")

class Task(Base):
    __tablename__ = "tasks"
    id: Mapped[int] = mapped_column(primary_key=True)
    title: Mapped[str] = mapped_column(String(200))           # Mapped[str] → NOT NULL
    done: Mapped[bool] = mapped_column(default=False)
    owner_id: Mapped[int] = mapped_column(ForeignKey("users.id"))
    created_at: Mapped[datetime] = mapped_column(server_default=func.now())
    owner: Mapped["User"] = relationship(back_populates="tasks")`, lang: "py" },
      { p: L(
        "Read `Mapped[str]` as 'this column holds a str and is required (NOT NULL)'. `Mapped[str | None]` would make it nullable. `relationship` doesn't create a column; it lets you write `task.owner` and `user.tasks` in Python.",
        "อ่าน `Mapped[str]` ว่า 'column นี้เก็บ str และต้องมีค่า (NOT NULL)' ถ้าเป็น `Mapped[str | None]` จะเป็นค่าว่างได้ ส่วน `relationship` ไม่ได้สร้าง column มันทำให้เขียน `task.owner` และ `user.tasks` ใน Python ได้",
      )},
      { h: L("CRUD endpoints", "Endpoint แบบ CRUD") },
      { code: `from sqlalchemy import select

@router.get("", response_model=list[TaskRead])
def list_tasks(db: DB, user: CurrentUser, done: bool | None = None,
               limit: Annotated[int, Query(ge=1, le=100)] = 20, offset: int = 0):
    stmt = select(Task).where(Task.owner_id == user.id)       # SELECT * FROM tasks WHERE owner_id = ?
    if done is not None:
        stmt = stmt.where(Task.done == done)                  # … AND done = ?
    return db.scalars(stmt.order_by(Task.id).limit(limit).offset(offset)).all()

@router.post("", response_model=TaskRead, status_code=status.HTTP_201_CREATED)
def create_task(body: TaskCreate, db: DB, user: CurrentUser):
    task = Task(title=body.title, owner_id=user.id)
    db.add(task)          # stage an INSERT
    db.commit()           # run it; the database assigns id and created_at
    db.refresh(task)      # reload those generated values into the object
    return task

@router.patch("/{task_id}", response_model=TaskRead)
def update_task(body: TaskUpdate, task: OwnTask, db: DB):
    for field, value in body.model_dump(exclude_unset=True).items():
        setattr(task, field, value)
    db.commit()
    db.refresh(task)
    return task

@router.delete("/{task_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_task(task: OwnTask, db: DB):
    db.delete(task)
    db.commit()`, lang: "py" },
      { list: [
        L("`select(Task).where(...)` builds a query; nothing runs until `db.scalars(...)` or `db.scalar(...)`.", "`select(Task).where(...)` สร้าง query ยังไม่มีอะไรรันจนกว่าจะเรียก `db.scalars(...)` หรือ `db.scalar(...)`"),
        L("`db.scalars(stmt).all()` → list of objects; `db.scalar(stmt)` → one object or `None`; `db.get(Task, 7)` → by primary key.", "`db.scalars(stmt).all()` → list ของ object; `db.scalar(stmt)` → object เดียวหรือ `None`; `db.get(Task, 7)` → ค้นจาก primary key"),
        L("Changes are only saved at `db.commit()`. If something fails before that, nothing is written.", "การเปลี่ยนแปลงถูกบันทึกเมื่อ `db.commit()` เท่านั้น ถ้ามีอะไรพังก่อนหน้านั้น จะไม่มีอะไรถูกเขียน"),
      ]},
      { warn: L(
        "Tutorials often call `Base.metadata.create_all(engine)` at startup. It only creates **missing** tables; it never changes an existing one, so the first time you add a column to a table that already has data, it does nothing. Use **Alembic** migrations instead (see the Alembic track).",
        "tutorial มักเรียก `Base.metadata.create_all(engine)` ตอนเริ่มโปรแกรม มันสร้างแค่ตารางที่ **ยังไม่มี** และไม่เคยแก้ตารางที่มีอยู่แล้ว ครั้งแรกที่เราเพิ่ม column ในตารางที่มีข้อมูลอยู่ มันจึงไม่ทำอะไรเลย ให้ใช้ migration ของ **Alembic** แทน (ดู track Alembic)",
      )},
      { summary: [
        L("engine = connection, session = unit of work (`add` → `commit`), Base = parent of models.", "engine = การเชื่อมต่อ, session = หน่วยของงาน (`add` → `commit`), Base = แม่ของ model"),
        L("`Mapped[T]` + `mapped_column(...)` define columns; `T | None` makes them nullable.", "`Mapped[T]` + `mapped_column(...)` นิยาม column และ `T | None` ทำให้เป็นค่าว่างได้"),
        L("`select(...).where(...)` + `db.scalars/scalar/get` to read; `commit` + `refresh` after writes.", "อ่านด้วย `select(...).where(...)` + `db.scalars/scalar/get` และหลังเขียนให้ `commit` + `refresh`"),
        L("Create and change tables with Alembic, not `create_all`.", "สร้างและแก้ตารางด้วย Alembic ไม่ใช่ `create_all`"),
      ]},
    ],
  },
  {
    section: APP,
    title: L("Project structure, settings and async", "โครงสร้างโปรเจกต์, การตั้งค่า และ async"),
    blocks: [
      { p: L(
        "One `main.py` gets messy fast. The usual layout splits by job, and each resource gets its own **`APIRouter`**, a mini-app that you plug into the main app:",
        "`main.py` ไฟล์เดียวจะรกเร็วมาก โครงสร้างที่ใช้กันทั่วไปแบ่งตามหน้าที่ และแต่ละ resource มี **`APIRouter`** ของตัวเอง ซึ่งเป็นแอปย่อยที่เสียบเข้ากับแอปหลัก:",
      )},
      { code: `app/
  main.py          create the FastAPI app, include routers
  config.py        settings from environment variables
  db.py            engine, SessionLocal, Base, get_db
  models.py        SQLAlchemy tables
  schemas.py       Pydantic request/response models
  routers/
    tasks.py       APIRouter(prefix="/tasks")
    users.py
migrations/        Alembic
tests/`, lang: "text" },
      { code: `# app/routers/tasks.py
from fastapi import APIRouter
router = APIRouter(prefix="/tasks", tags=["tasks"])

@router.get("")                 # → GET /tasks
def list_tasks(...): ...

@router.get("/{task_id}")       # → GET /tasks/{task_id}
def read_task(...): ...

# app/main.py
from fastapi import FastAPI
from .routers import tasks, users

app = FastAPI(title="Tasks API")
app.include_router(tasks.router)
app.include_router(users.router)`, lang: "py" },
      { h: L("Settings from the environment", "การตั้งค่าจาก environment") },
      { p: L(
        "Never hard-code passwords or URLs. `pydantic-settings` reads environment variables (and a `.env` file in development) into a typed, validated object, so a missing setting fails at startup instead of halfway through a request:",
        "อย่าเขียนรหัสผ่านหรือ URL ตายตัวในโค้ด `pydantic-settings` อ่าน environment variable (และไฟล์ `.env` ตอนพัฒนา) มาเป็น object ที่มี type และถูกตรวจสอบ การตั้งค่าที่ขาดไปจึงพังตั้งแต่ตอนเริ่มโปรแกรม แทนที่จะพังกลาง request",
      )},
      { code: `# app/config.py            pip install pydantic-settings
from pydantic_settings import BaseSettings, SettingsConfigDict

class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env")
    database_url: str                   # required: reads DATABASE_URL
    debug: bool = False                 # optional: reads DEBUG, default False

settings = Settings()                   # fails right here if DATABASE_URL is missing`, lang: "py" },
      { h: L("Startup and shutdown: lifespan", "ตอนเริ่มและตอนปิด: lifespan") },
      { code: `from contextlib import asynccontextmanager

@asynccontextmanager
async def lifespan(app: FastAPI):
    print("starting: warm caches, open clients…")    # before the first request
    yield
    engine.dispose()                                  # after the last request
    print("stopped")

app = FastAPI(lifespan=lifespan)`, lang: "py" },
      { h: L("def or async def?", "def หรือ async def?") },
      { p: L(
        "FastAPI accepts both. The rule is about **blocking** calls (ones that make the program wait, like a normal database driver, `requests.get`, `time.sleep`):",
        "FastAPI รับได้ทั้งสองแบบ กฎอยู่ที่การเรียกแบบ **blocking** (การเรียกที่ทำให้โปรแกรมต้องรอ เช่น database driver ธรรมดา, `requests.get`, `time.sleep`):",
      )},
      { list: [
        L("**Plain `def`:** FastAPI runs it in a thread pool, so blocking code is fine. This is the safe default, and what the sync SQLAlchemy code in this track uses.", "**`def` ธรรมดา:** FastAPI รันมันใน thread pool โค้ดแบบ blocking จึงไม่มีปัญหา นี่คือค่าเริ่มต้นที่ปลอดภัย และเป็นแบบที่โค้ด SQLAlchemy แบบ sync ใน track นี้ใช้"),
        L("**`async def`:** runs on the event loop. Only use it when everything inside is `await`-able (an async HTTP client like `httpx.AsyncClient`, SQLAlchemy's `AsyncSession`).", "**`async def`:** รันบน event loop ใช้เฉพาะเมื่อทุกอย่างข้างในเป็นแบบ `await` ได้ (async HTTP client อย่าง `httpx.AsyncClient`, `AsyncSession` ของ SQLAlchemy)"),
      ]},
      { warn: L(
        "The classic bug: a blocking call inside `async def`. While it waits, the **whole server** waits, and every other request freezes. If you're not sure, use plain `def`.",
        "บั๊กคลาสสิก: เรียกแบบ blocking ภายใน `async def` ระหว่างที่มันรอ **server ทั้งตัว** ก็รอด้วย และทุก request อื่นค้างหมด ถ้าไม่แน่ใจให้ใช้ `def` ธรรมดา",
      )},
      { summary: [
        L("Split by job (models, schemas, routers); one `APIRouter(prefix=...)` per resource.", "แบ่งตามหน้าที่ (models, schemas, routers) และหนึ่ง `APIRouter(prefix=...)` ต่อหนึ่ง resource"),
        L("`pydantic-settings` for typed config from env vars / `.env`.", "`pydantic-settings` สำหรับการตั้งค่าที่มี type จาก env var / `.env`"),
        L("`lifespan` for startup/shutdown work.", "`lifespan` สำหรับงานตอนเริ่มและตอนปิด"),
        L("Blocking code → `def`; fully awaitable code → `async def`. Never block inside `async def`.", "โค้ด blocking → `def` โค้ดที่ await ได้ทั้งหมด → `async def` และห้าม block ใน `async def`"),
      ]},
    ],
  },
  {
    section: APP,
    title: L("Testing your API", "ทดสอบ API"),
    blocks: [
      { p: L(
        "FastAPI's `TestClient` sends requests to your app **in memory**, without starting a server, so tests are fast. The trick that makes database tests clean is **`app.dependency_overrides`**: you swap `get_db` for a version that uses a throwaway in-memory database, and every endpoint uses it without changing a line of app code.",
        "`TestClient` ของ FastAPI ส่ง request ไปที่ app ของเรา **ใน memory** โดยไม่ต้องเปิด server test จึงเร็ว เคล็ดลับที่ทำให้ test ที่ใช้ database สะอาดคือ **`app.dependency_overrides`**: เราสลับ `get_db` เป็นเวอร์ชันที่ใช้ database ชั่วคราวใน memory แล้วทุก endpoint ก็ใช้มันโดยไม่ต้องแก้โค้ดของ app สักบรรทัด",
      )},
      { code: `# tests/test_tasks.py           pip install pytest
import pytest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from sqlalchemy.pool import StaticPool
from app.main import app
from app.db import Base, get_db
from app.models import User

# one in-memory SQLite database shared by every connection in the test
engine = create_engine("sqlite://", connect_args={"check_same_thread": False}, poolclass=StaticPool)
TestingSession = sessionmaker(bind=engine, expire_on_commit=False)

@pytest.fixture
def client():
    Base.metadata.create_all(engine)                     # fresh tables (fine in tests)
    with TestingSession() as db:
        db.add_all([User(email="mook@example.com"), User(email="bob@example.com")])
        db.commit()

    def override_get_db():
        with TestingSession() as db:
            yield db
    app.dependency_overrides[get_db] = override_get_db  # swap the real DB out

    yield TestClient(app)                                # the test runs here

    app.dependency_overrides.clear()                     # clean up after each test
    Base.metadata.drop_all(engine)

MOOK = {"X-User-Email": "mook@example.com"}

def test_create_and_list(client):
    r = client.post("/tasks", json={"title": "Write lesson"}, headers=MOOK)
    assert r.status_code == 201
    assert r.json()["done"] is False
    r = client.get("/tasks", headers=MOOK)
    assert [t["title"] for t in r.json()] == ["Write lesson"]

def test_empty_title_is_422(client):
    assert client.post("/tasks", json={"title": ""}, headers=MOOK).status_code == 422

def test_other_users_task_is_404(client):
    tid = client.post("/tasks", json={"title": "Mine"}, headers=MOOK).json()["id"]
    r = client.get(f"/tasks/{tid}", headers={"X-User-Email": "bob@example.com"})
    assert r.status_code == 404

def test_needs_login(client):
    assert client.get("/tasks").status_code == 401`, lang: "py" },
      { code: `pytest -q
# .....
# 5 passed in 1.7s`, lang: "bash" },
      { h: L("What to test", "ควรทดสอบอะไร") },
      { list: [
        L("**The happy path** for each endpoint: right status code and response shape.", "**กรณีปกติ** ของแต่ละ endpoint: status code และรูปร่างของ response ถูกต้อง"),
        L("**Validation:** bad input gives 422, not 500.", "**การตรวจสอบ:** input ผิดต้องได้ 422 ไม่ใช่ 500"),
        L("**Permissions:** another user's data gives 404; no login gives 401. These are the bugs that become security incidents.", "**สิทธิ์:** ข้อมูลของผู้ใช้อื่นต้องได้ 404 และไม่ login ต้องได้ 401 นี่คือบั๊กที่กลายเป็นเหตุการณ์ด้านความปลอดภัย"),
        L("**Edge cases:** empty lists, the last page, PATCH that sends only one field.", "**กรณีขอบ:** list ว่าง หน้าสุดท้าย PATCH ที่ส่งมาแค่ field เดียว"),
      ]},
      { tip: L(
        "SQLite in tests is fast, but it isn't Postgres. Before production, also run the suite against a real Postgres (for example in Docker in CI) so database-specific behaviour is covered.",
        "SQLite ใน test เร็วก็จริง แต่มันไม่ใช่ Postgres ก่อนขึ้น production ให้รันชุด test กับ Postgres จริงด้วย (เช่นใน Docker บน CI) เพื่อให้ครอบคลุมพฤติกรรมเฉพาะของ database",
      )},
      { summary: [
        L("`TestClient(app)` calls your API in memory: `client.get/post/patch/delete`.", "`TestClient(app)` เรียก API ของเราใน memory: `client.get/post/patch/delete`"),
        L("`app.dependency_overrides[get_db] = ...` swaps in a test database.", "`app.dependency_overrides[get_db] = ...` สลับไปใช้ database สำหรับ test"),
        L("In-memory SQLite + `StaticPool` + a pytest fixture = a fresh DB per test.", "SQLite ใน memory + `StaticPool` + pytest fixture = DB ใหม่ทุก test"),
        L("Test happy paths, 422s, and above all permission checks.", "ทดสอบกรณีปกติ, 422 และที่สำคัญที่สุดคือการตรวจสิทธิ์"),
      ]},
    ],
  },
];
