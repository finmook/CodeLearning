import { L, type Lesson } from "../types";

export const lessons: Lesson[] = [
  {
    title: L("Why database migrations?", "ทำไมต้องมี database migration?"),
    blocks: [
      { p: L(
        "Your code changes every week, and the **database schema** (tables, columns, indexes) has to change with it: a new `priority` column, a new `tags` table, a longer `title`. Your laptop, your teammate's laptop, the test server and production all need the **same changes, in the same order**, and production must keep its data. Doing that by hand with `ALTER TABLE` in a terminal is how databases drift apart.",
        "โค้ดของเราเปลี่ยนทุกสัปดาห์ และ **schema ของ database** (ตาราง, column, index) ก็ต้องเปลี่ยนตาม: column `priority` ใหม่ ตาราง `tags` ใหม่ `title` ที่ยาวขึ้น เครื่องของเรา เครื่องของเพื่อนในทีม server ทดสอบ และ production ต้องได้ **การเปลี่ยนแปลงเดียวกัน ในลำดับเดียวกัน** และ production ต้องไม่เสียข้อมูล การทำด้วยมือด้วย `ALTER TABLE` ใน terminal คือสาเหตุที่ database แต่ละที่ค่อยๆ ไม่เหมือนกัน",
      )},
      { p: L(
        "A **migration** is a small script that changes the schema one step: an `upgrade()` that applies the change and a `downgrade()` that undoes it. **Alembic** is the migration tool for SQLAlchemy (the Python counterpart of Prisma Migrate or Flyway). Think of it as **git for your schema**: each migration is a commit, and each one points to the one before it.",
        "**migration** คือ script เล็กๆ ที่เปลี่ยน schema หนึ่งขั้น: มี `upgrade()` สำหรับเปลี่ยน และ `downgrade()` สำหรับย้อนกลับ **Alembic** คือเครื่องมือ migration สำหรับ SQLAlchemy (เทียบได้กับ Prisma Migrate หรือ Flyway) ให้คิดว่ามันคือ **git สำหรับ schema**: แต่ละ migration คือ commit และแต่ละอันชี้ไปที่อันก่อนหน้า",
      )},
      { code: `<base> ──► 77abf8a3e440 ──► 177549c34391 ──► (next one…)
          create users       add task
          and tasks          priority

each file says:  revision = "177549c34391"
                 down_revision = "77abf8a3e440"   ← "I come after this one"

the database remembers where it is, in a one-row table:
  alembic_version
  ───────────────
  177549c34391          ← "head" when it's the newest`, lang: "text" },
      { h: L("Why not create_all()?", "ทำไมไม่ใช้ create_all()?") },
      { p: L(
        "`Base.metadata.create_all()` only creates tables that **don't exist yet**. Add a column to a model and run it again: nothing happens, because the table already exists. It also can't rename, drop, change a type, or move data. Migrations can do all of that, they're reviewable in pull requests, and they can be rolled back.",
        "`Base.metadata.create_all()` สร้างแค่ตารางที่ **ยังไม่มี** ลองเพิ่ม column ใน model แล้วรันอีกครั้ง: ไม่มีอะไรเกิดขึ้น เพราะตารางมีอยู่แล้ว และมันเปลี่ยนชื่อ ลบ เปลี่ยน type หรือย้ายข้อมูลไม่ได้ migration ทำได้ทั้งหมดนั้น review ได้ใน pull request และย้อนกลับได้",
      )},
      { summary: [
        L("A migration = one schema step with `upgrade()` and `downgrade()`.", "migration = schema หนึ่งขั้น มี `upgrade()` และ `downgrade()`"),
        L("Migrations form a chain via `down_revision`; the DB stores its position in `alembic_version`.", "migration ต่อกันเป็นสายผ่าน `down_revision` และ DB เก็บตำแหน่งปัจจุบันไว้ใน `alembic_version`"),
        L("`create_all` can't change existing tables; use Alembic for every schema change.", "`create_all` แก้ตารางที่มีอยู่แล้วไม่ได้ ให้ใช้ Alembic กับทุกการเปลี่ยน schema"),
      ]},
    ],
  },
  {
    title: L("Setting up Alembic", "ตั้งค่า Alembic"),
    blocks: [
      { p: L(
        "This track uses the Tasks API models from the FastAPI track: `User` and `Task` in `app/models.py`, sharing one `Base` from `app/db.py`, with the URL in the `DATABASE_URL` environment variable.",
        "track นี้ใช้ model ของ Tasks API จาก track FastAPI: `User` และ `Task` ใน `app/models.py` ที่ใช้ `Base` ตัวเดียวกันจาก `app/db.py` และ URL อยู่ใน environment variable `DATABASE_URL`",
      )},
      { code: `pip install alembic
alembic init migrations`, lang: "bash" },
      { code: `alembic.ini                  settings (logging, where the scripts are)
migrations/
  env.py                     ← runs every time; connects Alembic to YOUR models and DB
  script.py.mako             template for new migration files
  versions/                  ← your migrations live here (commit them to git)`, lang: "text" },
      { h: L("Two edits in env.py", "แก้สองจุดใน env.py") },
      { p: L(
        "Out of the box Alembic knows neither your models nor your database. Find `target_metadata = None` in `migrations/env.py` and replace it:",
        "Alembic ที่เพิ่งติดตั้งยังไม่รู้จักทั้ง model และ database ของเรา หา `target_metadata = None` ใน `migrations/env.py` แล้วแทนที่ด้วย:",
      )},
      { code: `# migrations/env.py
from app.db import Base, DATABASE_URL
import app.models  # noqa: F401  ← importing the models registers their tables on Base.metadata

config.set_main_option("sqlalchemy.url", DATABASE_URL)   # 1. which database (from the env var)
target_metadata = Base.metadata                           # 2. what the schema SHOULD look like`, lang: "py" },
      { list: [
        L("**`target_metadata`** is the 'desired' schema, built from your models. Autogenerate compares it with the real database to work out what changed.", "**`target_metadata`** คือ schema 'ที่ต้องการ' ซึ่งสร้างจาก model ของเรา autogenerate เทียบมันกับ database จริงเพื่อหาว่าอะไรเปลี่ยนไป"),
        L("**`import app.models`** matters even though it looks unused: a model class only joins `Base.metadata` when its module is imported. Forget it and autogenerate thinks you have no tables, and generates a migration that **drops them all**.", "**`import app.models`** สำคัญแม้จะดูเหมือนไม่ได้ใช้: class ของ model จะเข้าไปอยู่ใน `Base.metadata` ก็ต่อเมื่อ module ของมันถูก import ถ้าลืม autogenerate จะคิดว่าไม่มีตารางเลย แล้วสร้าง migration ที่ **ลบทุกตาราง**"),
        L("**The URL from the environment**, not hard-coded in `alembic.ini`, so the same files work on every machine and no password is committed.", "**URL มาจาก environment** ไม่ได้เขียนตายตัวใน `alembic.ini` ไฟล์ชุดเดียวกันจึงใช้ได้ทุกเครื่อง และไม่มีรหัสผ่านถูก commit"),
      ]},
      { h: L("SQLite needs batch mode", "SQLite ต้องใช้ batch mode") },
      { p: L(
        "SQLite can't do most `ALTER TABLE` operations (drop a column, change a type). Alembic works around it with **batch mode**: it creates a new table, copies the data and swaps them. Turn it on only for SQLite, in `run_migrations_online()` of `env.py`:",
        "SQLite ทำ `ALTER TABLE` ส่วนใหญ่ไม่ได้ (ลบ column, เปลี่ยน type) Alembic แก้ด้วย **batch mode**: สร้างตารางใหม่ คัดลอกข้อมูล แล้วสลับกัน เปิดใช้เฉพาะ SQLite ใน `run_migrations_online()` ของ `env.py`:",
      )},
      { code: `context.configure(
    connection=connection, target_metadata=target_metadata,
    render_as_batch=connection.dialect.name == "sqlite",
)`, lang: "py" },
      { summary: [
        L("`alembic init migrations` creates `alembic.ini`, `env.py` and `versions/`.", "`alembic init migrations` สร้าง `alembic.ini`, `env.py` และ `versions/`"),
        L("In env.py: set `target_metadata = Base.metadata` and import all models.", "ใน env.py: ตั้ง `target_metadata = Base.metadata` และ import model ทั้งหมด"),
        L("Read the database URL from the environment.", "อ่าน URL ของ database จาก environment"),
        L("`render_as_batch` for SQLite.", "`render_as_batch` สำหรับ SQLite"),
      ]},
    ],
  },
  {
    title: L("Autogenerate, upgrade, downgrade", "Autogenerate, upgrade, downgrade"),
    blocks: [
      { p: L(
        "The everyday workflow has three steps: change your **models**, let Alembic **generate** a migration, then **read it and apply it**.",
        "งานประจำวันมีสามขั้น: แก้ **model** ให้ Alembic **สร้าง** migration แล้ว **อ่านและนำไปใช้**",
      )},
      { code: `alembic revision --autogenerate -m "create users and tasks"
# INFO  Detected added table 'users'
# INFO  Detected added table 'tasks'
# Generating migrations/versions/77abf8a3e440_create_users_and_tasks.py ... done`, lang: "bash" },
      { p: L(
        "Here is the real file it wrote. Notice how each line maps back to the model: `Mapped[str]` became `nullable=False`, `String(200)` became `length=200`, `server_default=func.now()` became `CURRENT_TIMESTAMP`:",
        "นี่คือไฟล์จริงที่มันเขียน สังเกตว่าแต่ละบรรทัดโยงกลับไปที่ model: `Mapped[str]` กลายเป็น `nullable=False`, `String(200)` กลายเป็น `length=200` และ `server_default=func.now()` กลายเป็น `CURRENT_TIMESTAMP`:",
      )},
      { code: `revision: str = '77abf8a3e440'
down_revision: Union[str, Sequence[str], None] = None      # first migration: nothing before it

def upgrade() -> None:
    op.create_table('users',
        sa.Column('id', sa.Integer(), nullable=False),
        sa.Column('email', sa.String(length=255), nullable=False),
        sa.PrimaryKeyConstraint('id'),
        sa.UniqueConstraint('email'),
    )
    op.create_table('tasks',
        sa.Column('id', sa.Integer(), nullable=False),
        sa.Column('title', sa.String(length=200), nullable=False),
        sa.Column('done', sa.Boolean(), nullable=False),
        sa.Column('owner_id', sa.Integer(), nullable=False),
        sa.Column('created_at', sa.DateTime(), server_default=sa.text('(CURRENT_TIMESTAMP)'), nullable=False),
        sa.ForeignKeyConstraint(['owner_id'], ['users.id']),
        sa.PrimaryKeyConstraint('id'),
    )

def downgrade() -> None:
    op.drop_table('tasks')          # reverse order: tasks points at users
    op.drop_table('users')`, lang: "py" },
      { h: L("Apply, inspect, undo", "นำไปใช้ ตรวจดู และย้อนกลับ") },
      { code: `alembic upgrade head        # run every migration not yet applied
# Running upgrade  -> 77abf8a3e440, create users and tasks

alembic current             # where is this database?      77abf8a3e440 (head)
alembic history             # the whole chain, newest first
alembic downgrade -1        # undo the last migration (runs its downgrade())
alembic upgrade +1          # apply just the next one
alembic check               # do the models match the migrations? (great in CI)
# No new upgrade operations detected.`, lang: "bash" },
      { warn: L(
        "**Autogenerate is a draft, not an answer. Always read the file before applying it.** It does not detect everything: a **renamed** column or table looks like 'drop the old one, add a new one' (which deletes the data), and some changes, such as certain type changes or server defaults, may not be detected depending on the database and settings.",
        "**autogenerate คือร่าง ไม่ใช่คำตอบสุดท้าย ต้องอ่านไฟล์ทุกครั้งก่อนนำไปใช้** มันตรวจไม่เจอทุกอย่าง: column หรือตารางที่ **เปลี่ยนชื่อ** จะดูเหมือน 'ลบอันเก่า เพิ่มอันใหม่' (ซึ่งลบข้อมูลทิ้ง) และการเปลี่ยนแปลงบางอย่าง เช่นการเปลี่ยน type บางแบบหรือ server default อาจตรวจไม่เจอ ขึ้นกับ database และการตั้งค่า",
      )},
      { tip: L(
        "Before trusting a new migration, test the round trip on a copy of the data: `upgrade head`, `downgrade -1`, `upgrade head`. If the downgrade is broken, you'll find out now instead of during an emergency rollback.",
        "ก่อนจะเชื่อใจ migration ใหม่ ให้ทดสอบไป-กลับกับสำเนาข้อมูล: `upgrade head`, `downgrade -1`, `upgrade head` ถ้า downgrade พัง จะได้รู้ตอนนี้ แทนที่จะรู้ตอนต้อง rollback ฉุกเฉิน",
      )},
      { summary: [
        L("Change models → `alembic revision --autogenerate -m \"...\"` → read the file → `alembic upgrade head`.", "แก้ model → `alembic revision --autogenerate -m \"...\"` → อ่านไฟล์ → `alembic upgrade head`"),
        L("`current`, `history`, `downgrade -1`, `upgrade +1`, `check`.", "`current`, `history`, `downgrade -1`, `upgrade +1`, `check`"),
        L("Autogenerate misses renames (drop + add!) and some type/default changes: always review.", "autogenerate พลาดการเปลี่ยนชื่อ (กลายเป็นลบ + เพิ่ม!) และการเปลี่ยน type/default บางแบบ: ต้อง review เสมอ"),
      ]},
    ],
  },
  {
    title: L("Real-world changes: data, renames, NOT NULL", "การเปลี่ยนแปลงในงานจริง: ข้อมูล, การเปลี่ยนชื่อ, NOT NULL"),
    blocks: [
      { p: L(
        "Creating tables on an empty database is easy. The hard part is changing a table that **already holds data**, because the migration has to work for every existing row. Three situations come up constantly.",
        "การสร้างตารางบน database ว่างเป็นเรื่องง่าย ส่วนที่ยากคือการแก้ตารางที่ **มีข้อมูลอยู่แล้ว** เพราะ migration ต้องใช้ได้กับทุกแถวที่มีอยู่ มีสามสถานการณ์ที่เจอบ่อยมาก",
      )},
      { h: L("1. Adding a required (NOT NULL) column", "1. เพิ่ม column ที่บังคับมีค่า (NOT NULL)") },
      { p: L(
        "You add `priority: Mapped[int]` to `Task`. The table already has rows. What value should their `priority` be? If the migration just says 'add a NOT NULL column', the database refuses: existing rows would contain NULL. The fix is a **server default**, a value the database fills in for existing and future rows:",
        "เราเพิ่ม `priority: Mapped[int]` ใน `Task` และตารางมีแถวอยู่แล้ว แถวเหล่านั้นควรมี `priority` เป็นค่าอะไร? ถ้า migration แค่สั่ง 'เพิ่ม column แบบ NOT NULL' database จะปฏิเสธ เพราะแถวที่มีอยู่จะมีค่า NULL วิธีแก้คือ **server default** ซึ่งเป็นค่าที่ database เติมให้ทั้งแถวเดิมและแถวในอนาคต:",
      )},
      { code: `# model
priority: Mapped[int] = mapped_column(default=0, server_default="0")
#                                     ↑ Python-side default    ↑ database-side default (needed for old rows)

# generated migration (SQLite, so inside batch mode)
def upgrade() -> None:
    with op.batch_alter_table('tasks', schema=None) as batch_op:
        batch_op.add_column(sa.Column('priority', sa.Integer(), server_default='0', nullable=False))

def downgrade() -> None:
    with op.batch_alter_table('tasks', schema=None) as batch_op:
        batch_op.drop_column('priority')

# after upgrade, the old row:   1 | old task | priority = 0   ✅`, lang: "py" },
      { p: L(
        "If the right value depends on each row (not one constant), do it in **three steps** in one migration: add the column as **nullable**, **fill it** with an `UPDATE`, then make it **NOT NULL**.",
        "ถ้าค่าที่ถูกต้องขึ้นกับแต่ละแถว (ไม่ใช่ค่าคงที่ค่าเดียว) ให้ทำ **สามขั้น** ใน migration เดียว: เพิ่ม column แบบ **ว่างได้ (nullable)** แล้ว **เติมค่า** ด้วย `UPDATE` แล้วค่อยเปลี่ยนเป็น **NOT NULL**",
      )},
      { h: L("2. Renaming a column", "2. เปลี่ยนชื่อ column") },
      { p: L(
        "Rename `title` to `name` in the model and autogenerate. This is what it really reports:",
        "เปลี่ยนชื่อ `title` เป็น `name` ใน model แล้ว autogenerate นี่คือสิ่งที่มันรายงานจริงๆ:",
      )},
      { code: `INFO  Detected added column 'tasks.name'
INFO  Detected removed column 'tasks.title'      ← every title would be DELETED`, lang: "text" },
      { p: L(
        "Alembic can't tell a rename from 'one column removed, another added'. Replace the generated body by hand with a real rename, which keeps the data:",
        "Alembic แยกไม่ออกระหว่างการเปลี่ยนชื่อกับ 'ลบ column หนึ่ง เพิ่มอีก column หนึ่ง' ให้แก้เนื้อหาที่สร้างมาด้วยมือเป็นการเปลี่ยนชื่อจริง ซึ่งเก็บข้อมูลไว้:",
      )},
      { code: `def upgrade() -> None:
    with op.batch_alter_table('tasks') as batch_op:
        batch_op.alter_column('title', new_column_name='name')

def downgrade() -> None:
    with op.batch_alter_table('tasks') as batch_op:
        batch_op.alter_column('name', new_column_name='title')`, lang: "py" },
      { h: L("3. Data migrations", "3. Data migration") },
      { p: L(
        "Sometimes the data itself must change: split `full_name` into two columns, or set `priority = 2` for tasks with 'urgent' in the title. Write it with `op.execute` in the migration. Don't import your app's models here: the migration must keep working years later, after the models have changed. Describe just the columns you need with a lightweight `sa.table`:",
        "บางครั้งตัวข้อมูลเองต้องเปลี่ยน: แยก `full_name` เป็นสอง column หรือตั้ง `priority = 2` ให้ task ที่มีคำว่า 'urgent' ใน title ให้เขียนด้วย `op.execute` ใน migration อย่า import model ของ app ในนี้ เพราะ migration ต้องยังใช้ได้อีกหลายปีต่อมา หลังจาก model เปลี่ยนไปแล้ว ให้อธิบายเฉพาะ column ที่ต้องใช้ด้วย `sa.table` แบบเบาๆ:",
      )},
      { code: `import sqlalchemy as sa
from alembic import op

tasks = sa.table("tasks",                     # a frozen snapshot of what this migration needs
    sa.column("title", sa.String),
    sa.column("priority", sa.Integer),
)

def upgrade() -> None:
    op.execute(
        tasks.update()
        .where(tasks.c.title.ilike("%urgent%"))
        .values(priority=2)
    )

def downgrade() -> None:
    op.execute(tasks.update().where(tasks.c.priority == 2).values(priority=0))`, lang: "py" },
      { warn: L(
        "A downgrade can't always restore data. Undoing a dropped column brings the column back **empty**. For destructive migrations, back up first, and accept that `downgrade` may be one-way in practice.",
        "downgrade ไม่สามารถคืนข้อมูลได้เสมอไป การย้อนการลบ column จะได้ column กลับมาแบบ **ว่างเปล่า** สำหรับ migration ที่ทำลายข้อมูล ให้ backup ก่อน และยอมรับว่าในทางปฏิบัติ `downgrade` อาจย้อนไม่ได้",
      )},
      { summary: [
        L("New NOT NULL column on a table with rows: give it a `server_default`, or add nullable → fill → NOT NULL.", "column NOT NULL ใหม่บนตารางที่มีข้อมูล: ใส่ `server_default` หรือ เพิ่มแบบ nullable → เติมค่า → NOT NULL"),
        L("Renames: replace drop+add with `alter_column(..., new_column_name=...)`.", "การเปลี่ยนชื่อ: แทนที่ ลบ+เพิ่ม ด้วย `alter_column(..., new_column_name=...)`"),
        L("Data migrations: `op.execute` with an `sa.table` snapshot, never the app models.", "data migration: ใช้ `op.execute` กับ `sa.table` ที่เป็น snapshot ห้ามใช้ model ของ app"),
        L("Destructive downgrades don't bring data back: back up first.", "downgrade ของ migration ที่ลบข้อมูลไม่คืนข้อมูลกลับมา: backup ก่อน"),
      ]},
    ],
  },
  {
    title: L("Teams and deployment", "ทำงานเป็นทีมและการ deploy"),
    blocks: [
      { h: L("Two branches, two heads", "สอง branch สอง head") },
      { p: L(
        "You add a `tags` table on your branch; your teammate adds a `due_date` column on theirs. Both migrations say `down_revision = '177549c34391'`. After both branches merge, the chain has **two heads**, and Alembic refuses to guess the order:",
        "เราเพิ่มตาราง `tags` ใน branch ของเรา เพื่อนเพิ่ม column `due_date` ใน branch ของเขา migration ทั้งสองบอกว่า `down_revision = '177549c34391'` หลังจาก merge ทั้งสอง branch สายของ migration จะมี **สอง head** และ Alembic ไม่ยอมเดาลำดับ:",
      )},
      { code: `            ┌──► aaa111 add tags table      (head)
177549c34391┤
            └──► bbb222 add due date        (head)

$ alembic upgrade head
FAILED: Multiple head revisions are present for given argument 'head'; please specify a specific
target revision, '<branchname>@head' to narrow to a specific head, or 'heads' for all heads`, lang: "text" },
      { p: L(
        "The fix is a **merge migration**: an empty migration whose `down_revision` lists both heads, joining the chain back into one line (like a merge commit in git):",
        "วิธีแก้คือ **merge migration**: migration ว่างที่ `down_revision` ระบุทั้งสอง head เพื่อรวมสายกลับเป็นเส้นเดียว (เหมือน merge commit ใน git):",
      )},
      { code: `$ alembic merge heads -m "merge tags and due date"
# down_revision = ('aaa111', 'bbb222')

$ alembic upgrade head
Running upgrade 177549c34391 -> bbb222, add due date
Running upgrade 177549c34391 -> aaa111, add tags table
Running upgrade aaa111, bbb222 -> ccc333, merge tags and due date`, lang: "bash" },
      { tip: L(
        "Two heads only become a real problem if both migrations touch the **same** table or column. In that case, check the merged result carefully and test on a copy of the data.",
        "สอง head จะเป็นปัญหาจริงก็ต่อเมื่อ migration ทั้งสองแก้ตารางหรือ column **เดียวกัน** ในกรณีนั้นให้ตรวจผลที่ merge แล้วอย่างละเอียด และทดสอบกับสำเนาข้อมูล",
      )},
      { h: L("Rules for a healthy history", "กฎสำหรับประวัติ migration ที่ดี") },
      { list: [
        L("**Never edit a migration that has run anywhere shared** (staging, production, a teammate's DB). Those databases won't run it again, so your edit never reaches them. Write a new migration instead.", "**ห้ามแก้ migration ที่เคยรันในที่ที่ใช้ร่วมกันแล้ว** (staging, production, DB ของเพื่อน) database เหล่านั้นจะไม่รันมันซ้ำ การแก้จึงไม่ไปถึง ให้เขียน migration ใหม่แทน"),
        L("**One logical change per migration**, with a clear `-m` message. Small migrations are easy to review and roll back.", "**หนึ่ง migration ต่อหนึ่งการเปลี่ยนแปลง** พร้อมข้อความ `-m` ที่ชัดเจน migration เล็กๆ review และย้อนกลับง่าย"),
        L("**Commit migrations with the model change** in the same pull request, so code and schema always match.", "**commit migration พร้อมกับการแก้ model** ใน pull request เดียวกัน code และ schema จะได้ตรงกันเสมอ"),
        L("**Run `alembic check` in CI**: it fails if someone changed a model but forgot to generate the migration.", "**รัน `alembic check` ใน CI**: มันจะ fail ถ้ามีคนแก้ model แต่ลืมสร้าง migration"),
      ]},
      { h: L("Running migrations on deploy", "รัน migration ตอน deploy") },
      { code: `deploy pipeline:
  1. build the new image
  2. alembic upgrade head          ← ONE job runs it, before the new app starts
  3. start / roll out the new app version

not: every app instance running "alembic upgrade head" at startup
     → 5 replicas race to apply the same migration`, lang: "text" },
      { h: L("Zero-downtime: expand, then contract", "ไม่มี downtime: ขยายก่อน แล้วค่อยหด") },
      { p: L(
        "During a rolling deploy, the **old** and **new** app versions run at the same time against the **same** database. So a migration must work with both. Renaming `title` to `name` in one step breaks the old version instantly. Split risky changes across releases:",
        "ระหว่าง rolling deploy app เวอร์ชัน **เก่า** และ **ใหม่** รันพร้อมกันบน database **ตัวเดียวกัน** migration จึงต้องใช้ได้กับทั้งสองเวอร์ชัน การเปลี่ยนชื่อ `title` เป็น `name` ในขั้นเดียวทำให้เวอร์ชันเก่าพังทันที ให้แยกการเปลี่ยนแปลงที่เสี่ยงออกเป็นหลายรอบ release:",
      )},
      { code: `release 1 (expand)    add column "name"; app writes BOTH title and name; backfill name from title
release 2             app reads and writes only "name"
release 3 (contract)  drop column "title"            ← only once nothing uses it`, lang: "text" },
      { h: L("Other useful commands", "คำสั่งอื่นที่มีประโยชน์") },
      { code: `alembic upgrade head --sql > upgrade.sql   # print the SQL instead of running it (for a DBA to review)
alembic stamp head                         # mark the DB as up to date WITHOUT running anything
                                           #   (e.g. adopting Alembic on an existing database)
alembic heads                              # list heads: more than one means you need a merge`, lang: "bash" },
      { summary: [
        L("Parallel branches → two heads → `alembic merge heads`.", "branch ที่ทำคู่ขนาน → สอง head → `alembic merge heads`"),
        L("Never edit applied migrations; commit migrations with model changes; `alembic check` in CI.", "ห้ามแก้ migration ที่รันไปแล้ว, commit migration พร้อมการแก้ model, และรัน `alembic check` ใน CI"),
        L("Run `upgrade head` once per deploy, before the new version starts.", "รัน `upgrade head` ครั้งเดียวต่อการ deploy ก่อนเวอร์ชันใหม่เริ่มทำงาน"),
        L("Zero downtime: expand (add, dual-write, backfill) → switch → contract (drop).", "ไม่มี downtime: ขยาย (เพิ่ม, เขียนสองที่, เติมข้อมูล) → สลับ → หด (ลบ)"),
      ]},
    ],
  },
];
