import { L, type Lesson } from "../types";

export const lessons: Lesson[] = [
  {
    title: L("Images, containers & layers", "Image, container และ layer"),
    blocks: [
      { p: L(
        "\"It works on my machine\" happens because every machine has a different OS, runtime version and set of libraries. Docker solves this by packaging your app **together with everything it needs to run** into one unit that behaves the same everywhere: your laptop, CI and production. This lesson explains the three words you'll hear constantly (image, container, registry) and the commands for running containers.",
        "\"เครื่องผมรันได้นะ\" เกิดขึ้นเพราะแต่ละเครื่องมี OS, เวอร์ชันของ runtime และชุด library ไม่เหมือนกัน Docker แก้ปัญหานี้โดยแพ็ก app **รวมกับทุกอย่างที่ต้องใช้รัน** เป็นหน่วยเดียวที่ทำงานเหมือนกันทุกที่ ทั้งบน laptop, CI และ production บทนี้อธิบายสามคำที่จะได้ยินตลอด (image, container, registry) และคำสั่งสำหรับรัน container",
      )},
      { h: L("Image, container, registry", "Image, container, registry") },
      { p: L(
        "An **image** is a read-only package: a filesystem snapshot (your code, its runtime, its libraries) plus settings such as which command to run. A **container** is a running instance of an image, like an object created from a class. You can start many containers from one image, and each gets its own writable layer, process, network address and filesystem. A **registry** (Docker Hub, GitHub Container Registry, AWS ECR) stores images so other machines can download them.",
        "**image** คือแพ็กเกจแบบอ่านอย่างเดียว เป็น snapshot ของ filesystem (โค้ด, runtime, library) พร้อมค่าตั้งค่าอย่างคำสั่งที่จะรัน **container** คือ image ที่กำลังรันอยู่ เหมือน object ที่สร้างจาก class เราเปิด container หลายตัวจาก image เดียวได้ และแต่ละตัวมี layer ที่เขียนได้, process, network address และ filesystem เป็นของตัวเอง ส่วน **registry** (Docker Hub, GitHub Container Registry, AWS ECR) เก็บ image ไว้ให้เครื่องอื่นดาวน์โหลด",
      )},
      { h: L("Layers", "Layer") },
      { p: L(
        "An image is built from **layers** stacked on top of each other, one per build instruction. Layers are cached and shared: if ten images use the same `node:22-alpine` base, it is downloaded and stored once. When you change only your code, only the top layers are rebuilt and pushed. The next lesson shows how to order a Dockerfile to make the most of this.",
        "image สร้างจาก **layer** ที่ซ้อนกัน หนึ่ง layer ต่อหนึ่งคำสั่ง build layer ถูก cache และใช้ร่วมกัน ถ้า image สิบตัวใช้ base `node:22-alpine` ตัวเดียวกัน จะดาวน์โหลดและเก็บแค่ครั้งเดียว เมื่อเปลี่ยนแค่โค้ด ก็ build และ push ใหม่แค่ layer บนๆ บทถัดไปแสดงวิธีเรียงลำดับ Dockerfile ให้ได้ประโยชน์จากเรื่องนี้มากที่สุด",
      )},
      { h: L("Containers vs virtual machines", "Container vs virtual machine") },
      { p: L(
        "A virtual machine emulates hardware and boots a whole guest operating system, which takes gigabytes and tens of seconds. A container is just an isolated process that **shares the host's Linux kernel**, using kernel features (namespaces and cgroups) to get its own view of files, network and CPU/memory limits. So containers start in milliseconds and are small. The trade-off is weaker isolation than a VM, because all containers share one kernel.",
        "virtual machine จำลอง hardware และ boot ระบบปฏิบัติการทั้งตัว ใช้พื้นที่หลาย GB และเวลาหลายสิบวินาที ส่วน container เป็นแค่ process ที่ถูกแยกออกมาซึ่ง **ใช้ Linux kernel ร่วมกับเครื่อง host** โดยใช้ความสามารถของ kernel (namespace และ cgroup) เพื่อให้มีมุมมองไฟล์, network และขีดจำกัด CPU/memory เป็นของตัวเอง container จึงเปิดได้ในระดับมิลลิวินาทีและมีขนาดเล็ก ข้อแลกเปลี่ยนคือแยกจากกันได้น้อยกว่า VM เพราะทุก container ใช้ kernel ตัวเดียวกัน",
      )},
      { h: L("Running containers", "การรัน container") },
      { p: L(
        "`docker run` downloads the image if needed and starts a container. `-d` runs it in the background, `--name` gives it a name you can use in other commands, and `-p 8080:80` publishes a port in the form **host:container**, so visiting `localhost:8080` reaches port 80 inside the container.",
        "`docker run` ดาวน์โหลด image ถ้ายังไม่มี แล้วเริ่ม container `-d` รันเบื้องหลัง `--name` ตั้งชื่อให้ใช้ในคำสั่งอื่นได้ และ `-p 8080:80` เปิด port ในรูปแบบ **host:container** การเข้า `localhost:8080` จึงไปถึง port 80 ใน container",
      )},
      { code: `docker run -d --name web -p 8080:80 nginx:1.27
docker ps                  # running containers (add -a to include stopped ones)
docker logs -f web         # follow its output
docker exec -it web sh     # open a shell inside it
docker stop web            # send SIGTERM, then SIGKILL after 10 s
docker rm web              # delete the stopped container

docker images              # images on this machine
docker pull postgres:17`, lang: "bash" },
      { tip: L(
        "Always pin a tag like `nginx:1.27`. `latest` is just a default name, not a promise of 'newest stable', and it changes under you, so a rebuild next month may behave differently.",
        "ระบุ tag ให้ชัดเสมอ เช่น `nginx:1.27` เพราะ `latest` เป็นแค่ชื่อเริ่มต้น ไม่ได้รับประกันว่าเป็น 'เวอร์ชันเสถียรล่าสุด' และมันเปลี่ยนไปเรื่อยๆ การ build ใหม่เดือนหน้าอาจทำงานต่างไปจากเดิม",
      )},
      { summary: [
        L("Image = read-only package; container = a running instance; registry = image storage.", "image = แพ็กเกจแบบอ่านอย่างเดียว, container = ตัวที่กำลังรัน, registry = ที่เก็บ image"),
        L("Images are cached layers; changing code rebuilds only the top layers.", "image คือ layer ที่ถูก cache การแก้โค้ดจะ build ใหม่แค่ layer บนๆ"),
        L("Containers share the host kernel, so they are fast and small, with less isolation than VMs.", "container ใช้ kernel ร่วมกับ host จึงเร็วและเล็ก แต่แยกจากกันได้น้อยกว่า VM"),
        L("`-p host:container`; pin image tags.", "`-p host:container` และระบุ tag ของ image ให้ชัด"),
      ]},
    ],
  },
  {
    title: L("Writing a Dockerfile", "เขียน Dockerfile"),
    blocks: [
      { p: L(
        "A **Dockerfile** is the recipe for building an image: a list of instructions run from top to bottom. A good Dockerfile builds quickly (thanks to caching), produces a small image, and runs safely. This lesson walks through one for a Node app, line by line.",
        "**Dockerfile** คือสูตรสำหรับสร้าง image เป็นรายการคำสั่งที่รันจากบนลงล่าง Dockerfile ที่ดี build เร็ว (เพราะใช้ cache) ได้ image ขนาดเล็ก และรันได้อย่างปลอดภัย บทนี้อธิบาย Dockerfile ของ app Node ทีละบรรทัด",
      )},
      { h: L("A complete example", "ตัวอย่างที่สมบูรณ์") },
      { code: `FROM node:22-alpine          # start from a small official base image
WORKDIR /app                 # all following paths are relative to /app

COPY package*.json ./        # 1. only the dependency list
RUN npm ci                   # 2. install (cached until package*.json changes)

COPY . .                     # 3. the source code, which changes often
RUN npm run build

ENV NODE_ENV=production
EXPOSE 3000                  # documents the port; doesn't publish it
USER node                    # don't run as root
CMD ["node", "dist/server.js"]` },
      { h: L("Order instructions for the cache", "เรียงคำสั่งให้ได้ประโยชน์จาก cache") },
      { p: L(
        "Docker caches the result of each instruction. When it rebuilds, it reuses cached layers until it reaches an instruction whose input changed; from there on, **everything** is rebuilt. So put the things that change **least often** first. Copying only `package.json` before `npm ci` means that editing your code doesn't reinstall dependencies, and rebuilds take seconds instead of minutes.",
        "Docker cache ผลลัพธ์ของแต่ละคำสั่ง ตอน build ใหม่จะใช้ layer ที่ cache ไว้จนกว่าจะเจอคำสั่งที่ input เปลี่ยน จากจุดนั้นไป **ทุกอย่าง** จะถูก build ใหม่ จึงต้องวางสิ่งที่เปลี่ยน **น้อยที่สุด** ไว้ก่อน การ copy แค่ `package.json` ก่อน `npm ci` ทำให้การแก้โค้ดไม่ต้องติดตั้ง dependency ใหม่ การ build ใหม่จึงใช้เวลาเป็นวินาทีแทนที่จะเป็นนาที",
      )},
      { warn: L(
        "If you write `COPY . .` before `RUN npm ci`, every code change invalidates the install layer and reinstalls all dependencies. That's the most common reason for slow Docker builds.",
        "ถ้าเขียน `COPY . .` ก่อน `RUN npm ci` ทุกการแก้โค้ดจะทำให้ layer ของการติดตั้งใช้ไม่ได้ และต้องติดตั้ง dependency ใหม่ทั้งหมด นี่คือสาเหตุที่พบบ่อยที่สุดที่ทำให้ Docker build ช้า",
      )},
      { h: L(".dockerignore", ".dockerignore") },
      { p: L(
        "`COPY . .` sends your whole folder to Docker. A `.dockerignore` file works like `.gitignore`: list `node_modules`, `.git`, build output and `.env` files. That keeps builds fast and keeps secrets out of the image.",
        "`COPY . .` ส่งทั้ง folder ไปให้ Docker ไฟล์ `.dockerignore` ทำงานเหมือน `.gitignore` ให้ใส่ `node_modules`, `.git`, ผลลัพธ์ของการ build และไฟล์ `.env` ทำให้ build เร็วและความลับไม่หลุดเข้าไปใน image",
      )},
      { code: `node_modules
.git
dist
.env*`, lang: "text" },
      { h: L("CMD vs ENTRYPOINT, ARG vs ENV", "CMD vs ENTRYPOINT, ARG vs ENV") },
      { list: [
        L("`CMD` is the **default** command. Anything you add after the image name in `docker run image …` replaces it.", "`CMD` คือคำสั่ง **เริ่มต้น** อะไรก็ตามที่เขียนต่อจากชื่อ image ใน `docker run image …` จะมาแทนมัน"),
        L("`ENTRYPOINT` is the **fixed** program. Arguments from `docker run` are appended to it. A common pairing is `ENTRYPOINT [\"java\", \"-jar\", \"app.jar\"]` with `CMD` holding default flags.", "`ENTRYPOINT` คือโปรแกรมที่ **ตายตัว** argument จาก `docker run` จะถูกต่อท้าย นิยมใช้คู่กันเป็น `ENTRYPOINT [\"java\", \"-jar\", \"app.jar\"]` และให้ `CMD` เก็บ flag เริ่มต้น"),
        L("`ARG` is a variable available only **while building**. `ENV` is set inside the image and visible to the running container.", "`ARG` คือตัวแปรที่ใช้ได้เฉพาะ **ตอน build** ส่วน `ENV` ถูกตั้งไว้ใน image และ container ที่รันอยู่มองเห็น"),
      ]},
      { h: L("Use the exec form", "ใช้รูปแบบ exec") },
      { p: L(
        "Write `CMD [\"node\", \"server.js\"]` (JSON array), not `CMD node server.js`. The second form runs your app inside `/bin/sh`, which doesn't forward signals. When Docker or Kubernetes asks the container to stop with SIGTERM, your app never hears it, can't shut down gracefully, and gets killed after a timeout.",
        "เขียน `CMD [\"node\", \"server.js\"]` (JSON array) ไม่ใช่ `CMD node server.js` แบบที่สองรัน app ภายใน `/bin/sh` ซึ่งไม่ส่งต่อ signal เมื่อ Docker หรือ Kubernetes สั่งให้ container หยุดด้วย SIGTERM, app จะไม่ได้รับสัญญาณ ปิดตัวอย่างเรียบร้อยไม่ได้ และถูก kill หลังหมดเวลา",
      )},
      { tip: L(
        "Add `USER node` (or another non-root user). If someone exploits your app, they get a normal user's permissions instead of root inside the container.",
        "เพิ่ม `USER node` (หรือ user อื่นที่ไม่ใช่ root) ถ้ามีคนเจาะ app ได้ เขาจะได้แค่สิทธิ์ของ user ธรรมดา แทนสิทธิ์ root ใน container",
      )},
      { summary: [
        L("Copy dependency manifests and install before copying source, so the cache works.", "copy ไฟล์ dependency และติดตั้งก่อน copy source เพื่อให้ cache ทำงาน"),
        L("Use `.dockerignore` to exclude node_modules, .git and secrets.", "ใช้ `.dockerignore` ตัด node_modules, .git และความลับออก"),
        L("CMD = overridable default; ENTRYPOINT = fixed program. ARG = build-time; ENV = runtime.", "CMD = ค่าเริ่มต้นที่ override ได้, ENTRYPOINT = โปรแกรมตายตัว, ARG = ตอน build, ENV = ตอนรัน"),
        L("Exec form `[\"…\"]` so signals reach your app; run as a non-root user.", "ใช้รูปแบบ exec `[\"…\"]` เพื่อให้ signal ถึง app และรันด้วย user ที่ไม่ใช่ root"),
      ]},
    ],
  },
  {
    title: L("Multi-stage builds", "Multi-stage build"),
    blocks: [
      { p: L(
        "To **build** an app you need compilers, package managers and dev dependencies. To **run** it, you only need the output and a runtime. Shipping the build tools to production makes the image huge (often over 1 GB) and adds security vulnerabilities you don't need. A **multi-stage build** fixes this: build in one stage, then copy only the result into a clean, small final image.",
        "การ **build** app ต้องใช้ compiler, package manager และ dev dependency แต่การ **รัน** ต้องการแค่ผลลัพธ์กับ runtime การส่งเครื่องมือ build ไปที่ production ทำให้ image ใหญ่มาก (มักเกิน 1 GB) และเพิ่มช่องโหว่ด้านความปลอดภัยที่ไม่จำเป็น **multi-stage build** แก้ปัญหานี้: build ใน stage หนึ่ง แล้ว copy แค่ผลลัพธ์ไปใส่ image สุดท้ายที่สะอาดและเล็ก",
      )},
      { h: L("How it works", "ทำงานอย่างไร") },
      { p: L(
        "A Dockerfile can have several `FROM` lines. Each starts a new **stage**, and you can name it with `AS`. `COPY --from=build` copies files out of an earlier stage. Only the **last** stage becomes the final image; everything in earlier stages is thrown away.",
        "Dockerfile มีหลายบรรทัด `FROM` ได้ แต่ละบรรทัดเริ่ม **stage** ใหม่ และตั้งชื่อด้วย `AS` ได้ `COPY --from=build` copy ไฟล์ออกมาจาก stage ก่อนหน้า มีแค่ stage **สุดท้าย** ที่กลายเป็น image จริง ทุกอย่างใน stage ก่อนหน้าถูกทิ้งไป",
      )},
      { code: `# ---- stage 1: build with the full JDK and Maven ----
FROM maven:3.9-eclipse-temurin-21 AS build
WORKDIR /src
COPY pom.xml .
RUN mvn -q dependency:go-offline      # cached unless pom.xml changes
COPY src ./src
RUN mvn -q package -DskipTests

# ---- stage 2: run with only a small JRE ----
FROM eclipse-temurin:21-jre-alpine
WORKDIR /app
COPY --from=build /src/target/*.jar app.jar
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]` },
      { p: L(
        "The final image contains a JRE and one JAR, with no Maven, no JDK, no source and no downloaded build plugins. The same idea works for Node (build with dev dependencies, run with only production ones), Go (compile, then copy a single static binary into `scratch` or `distroless`) and frontends (build, then serve the static files with nginx).",
        "image สุดท้ายมีแค่ JRE กับ JAR หนึ่งไฟล์ ไม่มี Maven, ไม่มี JDK, ไม่มี source และไม่มี plugin สำหรับ build แนวคิดเดียวกันใช้กับ Node (build ด้วย dev dependency แล้วรันด้วยแค่ production dependency), Go (compile แล้ว copy binary ไฟล์เดียวไปใส่ `scratch` หรือ `distroless`) และ frontend (build แล้วใช้ nginx เสิร์ฟไฟล์ static) ได้",
      )},
      { h: L("Build, tag and push", "Build, tag และ push") },
      { p: L(
        "`-t` gives the image a name and tag. To push to a registry, the name must include the registry address. `--target` stops at a named stage, which is handy for debugging the build stage or running tests in CI.",
        "`-t` ตั้งชื่อและ tag ให้ image ถ้าจะ push ขึ้น registry ชื่อต้องมี address ของ registry ด้วย ส่วน `--target` หยุดที่ stage ที่ระบุชื่อไว้ มีประโยชน์ตอน debug stage ที่ใช้ build หรือรันเทสต์ใน CI",
      )},
      { code: `docker build -t shop-api:1.0 .
docker build --target build -t shop-api:debug .
docker tag shop-api:1.0 ghcr.io/me/shop-api:1.0
docker push ghcr.io/me/shop-api:1.0`, lang: "bash" },
      { summary: [
        L("Several `FROM`s = several stages; only the last one ships.", "หลาย `FROM` = หลาย stage และมีแค่ stage สุดท้ายที่ถูกใช้จริง"),
        L("`COPY --from=<stage>` brings only the build output across.", "`COPY --from=<stage>` นำมาแค่ผลลัพธ์ของการ build"),
        L("Smaller images pull faster and have fewer vulnerabilities.", "image ที่เล็กกว่าดึงได้เร็วกว่าและมีช่องโหว่น้อยกว่า"),
      ]},
    ],
  },
  {
    title: L("Volumes & networks", "Volume และ network"),
    blocks: [
      { p: L(
        "Containers are meant to be disposable: you delete and recreate them all the time. That raises two questions. Where does data go so it survives, for example your database files? And how do containers talk to each other? **Volumes** answer the first and **networks** the second.",
        "container ถูกออกแบบให้ใช้แล้วทิ้ง เราลบและสร้างใหม่อยู่ตลอด จึงมีสองคำถาม: ข้อมูลไปอยู่ที่ไหนถึงจะไม่หาย เช่นไฟล์ของ database? และ container คุยกันอย่างไร? **volume** ตอบคำถามแรก และ **network** ตอบคำถามที่สอง",
      )},
      { h: L("Volumes: data that outlives the container", "Volume: ข้อมูลที่อยู่นานกว่า container") },
      { p: L(
        "Anything a container writes to its own filesystem is lost when the container is removed. A **named volume** is storage managed by Docker that you mount at a path inside the container. Remove the container, start a new one with the same volume, and the data is still there. Always use one for databases.",
        "อะไรก็ตามที่ container เขียนลง filesystem ของตัวเองจะหายเมื่อลบ container **named volume** คือที่เก็บข้อมูลที่ Docker จัดการให้ ซึ่งเรา mount ไว้ที่ path หนึ่งใน container ลบ container ทิ้งแล้วสร้างตัวใหม่ด้วย volume เดิม ข้อมูลก็ยังอยู่ ให้ใช้กับ database เสมอ",
      )},
      { code: `docker volume create pgdata
docker run -d --name db \\
  -v pgdata:/var/lib/postgresql/data \\
  -e POSTGRES_PASSWORD=secret \\
  postgres:17`, lang: "bash" },
      { p: L(
        "A **bind mount** maps a folder from your machine into the container instead. Edits on your laptop appear inside the container immediately, which is great for development with hot reload. Don't use bind mounts in production; you'd depend on the host's folder layout.",
        "**bind mount** จับคู่ folder จากเครื่องของเราเข้าไปใน container แทน การแก้ไฟล์บน laptop จะเห็นใน container ทันที เหมาะกับการพัฒนาที่มี hot reload อย่าใช้ bind mount บน production เพราะจะต้องพึ่งโครงสร้าง folder ของเครื่อง host",
      )},
      { code: `docker run -v "$PWD":/app -w /app node:22 npm run dev`, lang: "bash" },
      { h: L("Networks: containers talking by name", "Network: container คุยกันด้วยชื่อ") },
      { p: L(
        "Create a **user-defined network** and attach containers to it. Docker runs a small DNS server on that network, so each container can reach the others **by name**: your API connects to the host `db`, and Docker resolves it to the database container's current IP. You don't hard-code IPs, which change every time a container restarts.",
        "สร้าง **network ของเราเอง** แล้วต่อ container เข้าไป Docker รัน DNS server เล็กๆ ใน network นั้น container แต่ละตัวจึงเรียกตัวอื่นได้ **ด้วยชื่อ** API ของเราเชื่อมต่อ host `db` แล้ว Docker แปลงเป็น IP ปัจจุบันของ container database ให้ ไม่ต้องเขียน IP ตายตัว ซึ่งเปลี่ยนทุกครั้งที่ container restart",
      )},
      { code: `docker network create shop
docker run -d --network shop --name db postgres:17
docker run -d --network shop -e DB_HOST=db my-api    # "db" resolves to the database`, lang: "bash" },
      { warn: L(
        "Inside a container, `localhost` means **that container**, not your laptop and not another container. An API container connecting to `localhost:5432` will not find a database running in a different container. Use the container or service name.",
        "ภายใน container, `localhost` หมายถึง **container นั้นเอง** ไม่ใช่ laptop ของเราและไม่ใช่ container อื่น container ของ API ที่เชื่อมต่อ `localhost:5432` จะหา database ที่รันอยู่ใน container อื่นไม่เจอ ให้ใช้ชื่อ container หรือชื่อ service",
      )},
      { summary: [
        L("Container filesystems are temporary; named volumes persist data.", "filesystem ของ container เป็นของชั่วคราว ส่วน named volume เก็บข้อมูลไว้ถาวร"),
        L("Bind mounts are for development; named volumes for databases.", "bind mount ใช้ตอนพัฒนา ส่วน named volume ใช้กับ database"),
        L("On a user-defined network, containers reach each other by name.", "ใน network ที่สร้างเอง container เรียกหากันด้วยชื่อ"),
        L("`localhost` inside a container is the container itself.", "`localhost` ภายใน container คือตัว container เอง"),
      ]},
    ],
  },
  {
    title: L("Docker Compose", "Docker Compose"),
    blocks: [
      { p: L(
        "A real app is usually several containers: an API, a database, maybe Redis and a worker. Starting them by hand with long `docker run` commands is error-prone. **Docker Compose** describes the whole setup in one YAML file, so `docker compose up` starts everything with the right ports, environment variables, volumes and a shared network. It is the standard way to run a project locally.",
        "app จริงมักประกอบด้วยหลาย container: API, database อาจมี Redis และ worker การเปิดทีละตัวด้วยคำสั่ง `docker run` ยาวๆ ผิดพลาดได้ง่าย **Docker Compose** อธิบายทั้งระบบในไฟล์ YAML ไฟล์เดียว `docker compose up` จึงเปิดทุกอย่างพร้อม port, environment variable, volume และ network ที่ใช้ร่วมกันอย่างถูกต้อง เป็นวิธีมาตรฐานในการรันโปรเจกต์บนเครื่องตัวเอง",
      )},
      { h: L("A compose file", "ไฟล์ compose") },
      { p: L(
        "Each entry under `services` becomes one container. A service either `build`s from a Dockerfile or uses an existing `image`. Compose automatically creates a network for the project, so services reach each other by **service name**; note that `DATABASE_URL` points at host `db`.",
        "แต่ละรายการใต้ `services` กลายเป็นหนึ่ง container service จะ `build` จาก Dockerfile หรือใช้ `image` ที่มีอยู่ก็ได้ Compose สร้าง network ให้โปรเจกต์อัตโนมัติ service จึงเรียกหากันด้วย **ชื่อ service** ให้สังเกตว่า `DATABASE_URL` ชี้ไปที่ host `db`",
      )},
      { code: `# compose.yaml
services:
  api:
    build: .
    ports: ["3000:3000"]
    environment:
      DATABASE_URL: postgres://app:secret@db:5432/shop
    depends_on:
      db:
        condition: service_healthy     # wait until the DB is actually ready
  db:
    image: postgres:17
    environment:
      POSTGRES_USER: app
      POSTGRES_PASSWORD: secret
      POSTGRES_DB: shop
    volumes: [pgdata:/var/lib/postgresql/data]
    healthcheck:
      test: ["CMD", "pg_isready", "-U", "app"]
      interval: 5s
volumes:
  pgdata:`, lang: "yaml" },
      { h: L("Waiting for dependencies", "การรอ dependency") },
      { p: L(
        "`depends_on` alone only controls **start order**: it starts `db` first, but doesn't wait for Postgres to accept connections, so your API may crash on boot. Adding a `healthcheck` to the database and `condition: service_healthy` makes Compose wait until the check passes.",
        "`depends_on` อย่างเดียวควบคุมแค่ **ลำดับการเริ่ม** มันเริ่ม `db` ก่อน แต่ไม่ได้รอให้ Postgres พร้อมรับ connection API จึงอาจ crash ตอนเริ่ม การเพิ่ม `healthcheck` ให้ database และ `condition: service_healthy` ทำให้ Compose รอจนกว่าการตรวจจะผ่าน",
      )},
      { h: L("Everyday commands", "คำสั่งที่ใช้ทุกวัน") },
      { code: `docker compose up -d --build      # build if needed, start everything in the background
docker compose ps
docker compose logs -f api        # follow one service
docker compose exec db psql -U app shop
docker compose down               # stop and remove containers (data in volumes stays)
docker compose down -v            # ...and delete the volumes too`, lang: "bash" },
      { tip: L(
        "Keep real secrets out of `compose.yaml`. Put them in a `.env` file next to it (which Compose reads automatically) and reference them as `${DB_PASSWORD}`. Add `.env` to `.gitignore`.",
        "อย่าเก็บความลับจริงไว้ใน `compose.yaml` ให้ใส่ในไฟล์ `.env` ข้างๆ กัน (Compose อ่านให้อัตโนมัติ) แล้วอ้างถึงด้วย `${DB_PASSWORD}` และเพิ่ม `.env` ใน `.gitignore`",
      )},
      { summary: [
        L("One YAML file describes every service; `docker compose up` starts them all.", "ไฟล์ YAML เดียวอธิบายทุก service และ `docker compose up` เปิดทั้งหมด"),
        L("Services reach each other by service name on the project network.", "service เรียกหากันด้วยชื่อ service ใน network ของโปรเจกต์"),
        L("`depends_on` + `healthcheck` + `service_healthy` waits for readiness.", "`depends_on` + `healthcheck` + `service_healthy` รอจนกว่าจะพร้อมจริง"),
        L("`down` keeps volumes; `down -v` deletes them.", "`down` เก็บ volume ไว้ ส่วน `down -v` ลบทิ้ง"),
      ]},
    ],
  },
];
