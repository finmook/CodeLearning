import { L, type Stack } from "./types";

export const docker: Stack = {
  id: "docker",
  name: "Docker",
  group: "devops",
  lang: "dockerfile",
  tagline: L("Ship the whole environment", "ส่งไปทั้ง environment"),
  blurb: L(
    "An image is a frozen filesystem plus a start command. A container is a running instance of it. Learn to write small, cache-friendly Dockerfiles and wire services together with Compose.",
    "image คือ filesystem ที่ถูกแช่แข็งไว้พร้อมคำสั่งเริ่มต้น ส่วน container คือ image ที่กำลังรันอยู่ บทนี้สอนเขียน Dockerfile ให้เล็กและใช้ cache ได้ดี และต่อ service หลายตัวด้วย Compose",
  ),
  lessons: [
    {
      title: L("Images, containers & layers", "Image, container และ layer"),
      blocks: [
        { list: [
          L("**Image**: a read-only template built from a Dockerfile, made of stacked layers.", "**Image**: template แบบอ่านอย่างเดียว สร้างจาก Dockerfile ประกอบด้วย layer ซ้อนกัน"),
          L("**Container**: a running image with its own writable layer, process, network and filesystem.", "**Container**: image ที่รันอยู่ มี layer ที่เขียนได้, process, network และ filesystem เป็นของตัวเอง"),
          L("**Registry**: where images are stored and shared, such as Docker Hub, GHCR or ECR.", "**Registry**: ที่เก็บและแชร์ image เช่น Docker Hub, GHCR, ECR"),
          L("Containers share the host kernel, which is why they start in milliseconds while virtual machines take much longer.", "container ใช้ kernel ร่วมกับเครื่อง host จึงเปิดได้ในระดับมิลลิวินาที ขณะที่ VM ใช้เวลานานกว่ามาก"),
        ]},
        { code: `docker run -d --name web -p 8080:80 nginx:1.27   # -p host:container
docker ps                     # running containers (-a for all)
docker logs -f web            # follow the logs
docker exec -it web sh        # open a shell inside the container
docker stop web && docker rm web
docker images                 # local images
docker pull postgres:17`, lang: "bash" },
      ],
    },
    {
      title: L("Writing a Dockerfile", "เขียน Dockerfile"),
      blocks: [
        { p: L(
          "Each instruction creates a layer, and Docker reuses cached layers until something changes. Copy the files that change **least often first**: dependency manifests, then install, then source code.",
          "ทุกคำสั่งสร้าง layer และ Docker จะใช้ layer ที่ cache ไว้ซ้ำจนกว่าจะมีอะไรเปลี่ยน ให้ copy ไฟล์ที่ **เปลี่ยนน้อยที่สุดก่อน** คือไฟล์ dependency แล้ว install แล้วค่อย copy source code",
        )},
        { code: `FROM node:22-alpine
WORKDIR /app

# 1. dependencies: this layer is cached until package*.json changes
COPY package*.json ./
RUN npm ci

# 2. source code changes often, so it comes later
COPY . .
RUN npm run build

ENV NODE_ENV=production
EXPOSE 3000
USER node
CMD ["node", "dist/server.js"]` },
        { list: [
          L("`CMD` is the default command and can be overridden by `docker run image other-cmd`. `ENTRYPOINT` is the fixed executable.", "`CMD` คือคำสั่งเริ่มต้นที่ override ได้ด้วย `docker run image other-cmd` ส่วน `ENTRYPOINT` คือโปรแกรมหลักที่ตายตัว"),
          L("`ARG` exists only during the build. `ENV` persists into the running container.", "`ARG` มีเฉพาะตอน build ส่วน `ENV` ติดไปถึงตอน container รัน"),
          L("Use the exec form `[\"node\", \"x.js\"]` so the process receives SIGTERM and shuts down cleanly.", "ใช้รูปแบบ exec `[\"node\", \"x.js\"]` เพื่อให้ process ได้รับ SIGTERM และปิดตัวได้อย่างเรียบร้อย"),
          L("Add a `.dockerignore` file listing `node_modules`, `.git` and `.env`.", "เพิ่มไฟล์ `.dockerignore` ใส่ `node_modules`, `.git`, `.env`"),
        ]},
      ],
    },
    {
      title: L("Multi-stage builds", "Multi-stage build"),
      blocks: [
        { p: L(
          "Build with the full toolchain, then copy only the output into a small runtime image. Images often drop from about 1 GB to about 100 MB.",
          "build ด้วยเครื่องมือครบชุด แล้ว copy เฉพาะผลลัพธ์ไปใส่ image ขนาดเล็กสำหรับรัน ขนาด image มักลดจากราว 1 GB เหลือราว 100 MB",
        )},
        { code: `# ---- build stage ----
FROM maven:3.9-eclipse-temurin-21 AS build
WORKDIR /src
COPY pom.xml .
RUN mvn -q dependency:go-offline
COPY src ./src
RUN mvn -q package -DskipTests

# ---- runtime stage ----
FROM eclipse-temurin:21-jre-alpine
WORKDIR /app
COPY --from=build /src/target/*.jar app.jar
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]` },
        { code: `docker build -t shop-api:1.0 .
docker build --target build -t shop-api:debug .   # stop at one stage
docker tag shop-api:1.0 ghcr.io/me/shop-api:1.0
docker push ghcr.io/me/shop-api:1.0`, lang: "bash" },
      ],
    },
    {
      title: L("Volumes & networks", "Volume และ network"),
      blocks: [
        { p: L(
          "A container's filesystem disappears when you remove the container. Put data that must survive in a **volume**. Containers on the same user-defined **network** can reach each other by name.",
          "filesystem ของ container จะหายเมื่อลบ container ข้อมูลที่ต้องเก็บไว้ให้ใส่ใน **volume** และ container ที่อยู่ใน **network** เดียวกัน (ที่เราสร้างเอง) จะเรียกหากันด้วยชื่อได้",
        )},
        { code: `docker volume create pgdata
docker run -d --name db -v pgdata:/var/lib/postgresql/data \\
  -e POSTGRES_PASSWORD=secret postgres:17          # named volume

docker run -v "$PWD":/app node:22 ls /app          # bind mount (dev)

docker network create shop
docker run -d --network shop --name db postgres:17
docker run -d --network shop -e DB_HOST=db my-api  # "db" resolves via DNS`, lang: "bash" },
      ],
    },
    {
      title: L("Docker Compose", "Docker Compose"),
      blocks: [
        { code: `# compose.yaml
services:
  api:
    build: .
    ports: ["3000:3000"]
    environment:
      DATABASE_URL: postgres://app:secret@db:5432/shop
    depends_on:
      db:
        condition: service_healthy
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
        { code: `docker compose up -d --build   # start everything
docker compose logs -f api
docker compose exec db psql -U app shop
docker compose down            # add -v to also delete volumes`, lang: "bash" },
        { tip: L(
          "Inside Compose, services talk to each other by service name (`db:5432`), never `localhost`. Inside a container, `localhost` means that container itself.",
          "ใน Compose service เรียกหากันด้วยชื่อ service (`db:5432`) ไม่ใช่ `localhost` เพราะ `localhost` ในตัว container หมายถึงตัว container นั้นเอง",
        )},
      ],
    },
  ],
  quiz: [
    { type: "mcq", q: L("What is the difference between an image and a container?", "image กับ container ต่างกันอย่างไร?"),
      options: [L("Same thing", "เป็นสิ่งเดียวกัน"), L("An image is a template; a container is a running instance of it", "image คือ template ส่วน container คือ image ที่กำลังรัน"), L("A container is built from a Compose file", "container สร้างจากไฟล์ Compose"), L("An image is a virtual machine", "image คือ VM")], answer: 1,
      explain: L("You can run many containers from one image.", "image เดียวรันเป็น container ได้หลายตัว") },
    { type: "mcq", q: L("Why copy `package.json` and run `npm ci` before `COPY . .`?", "ทำไมต้อง copy `package.json` และ `npm ci` ก่อน `COPY . .`?"),
      options: [L("It is required syntax", "เป็น syntax ที่บังคับ"), L("So the dependency layer stays cached when only source code changes", "เพื่อให้ layer ของ dependency ยัง cache อยู่เมื่อแก้แค่ source code"), L("Security", "ความปลอดภัย"), L("Smaller final image", "image สุดท้ายเล็กลง")], answer: 1,
      explain: L("Any change in a layer invalidates every layer after it.", "เมื่อ layer หนึ่งเปลี่ยน layer หลังจากนั้นทั้งหมดต้อง build ใหม่") },
    { type: "fill", q: L("Map host port 8080 to container port 80.", "map port 8080 ของ host ไปที่ port 80 ของ container"), lang: "bash", code: `docker run -p ____ nginx`, answer: ["8080:80"],
      explain: L("The order is `host:container`.", "ลำดับคือ `host:container`") },
    { type: "fill", q: L("Copy the jar from an earlier stage named `build`.", "copy jar จาก stage ก่อนหน้าที่ชื่อ `build`"), code: `COPY ____ /src/target/app.jar .`, answer: ["--from=build"],
      explain: L("`--from=<stage>` copies files from another build stage.", "`--from=<stage>` copy ไฟล์จาก stage อื่น") },
    { type: "mcq", q: L("Which instruction's value is only available at build time?", "คำสั่งไหนมีค่าเฉพาะตอน build?"),
      options: ["`ENV`", "`ARG`", "`CMD`", "`EXPOSE`"], answer: 1,
      explain: L("`ARG` is a build-time variable. Copy it into `ENV` if the container needs it at runtime.", "`ARG` เป็นตัวแปรตอน build ถ้า container ต้องใช้ตอนรัน ให้ส่งต่อไปที่ `ENV`") },
    { type: "mcq", q: L("In Compose, the API should connect to Postgres at…", "ใน Compose, API ควรเชื่อมต่อ Postgres ที่…"),
      options: ["`localhost:5432`", "`db:5432` (the service name)", "`127.0.0.1:5432`", "`host.docker.internal` always"], answer: 1,
      explain: L("Compose puts services on a shared network where names resolve through DNS.", "Compose ใส่ service ไว้ใน network เดียวกันที่เรียกชื่อกันผ่าน DNS ได้") },
    { type: "mcq", q: L("Where should Postgres data live so it survives `docker rm`?", "ข้อมูล Postgres ควรเก็บไว้ที่ไหนเพื่อไม่ให้หายเมื่อ `docker rm`?"),
      options: [L("The container's writable layer", "layer ที่เขียนได้ของ container"), L("A named volume", "named volume"), L("The image", "ใน image"), L("An environment variable", "environment variable")], answer: 1,
      explain: L("Volumes are managed outside the container lifecycle.", "volume ถูกจัดการแยกจากวงจรชีวิตของ container") },
    { type: "mcq", q: L("Why prefer `CMD [\"node\", \"app.js\"]` over `CMD node app.js`?", "ทำไมควรใช้ `CMD [\"node\", \"app.js\"]` มากกว่า `CMD node app.js`?"),
      options: [L("It is shorter", "สั้นกว่า"), L("The exec form makes node PID 1, so it receives SIGTERM", "รูปแบบ exec ทำให้ node เป็น PID 1 จึงได้รับ SIGTERM"), L("Shell form is invalid", "shell form ใช้ไม่ได้"), L("It caches better", "cache ได้ดีกว่า")], answer: 1,
      explain: L("Shell form wraps the process in `/bin/sh -c`, which may not forward signals.", "shell form ห่อ process ด้วย `/bin/sh -c` ซึ่งอาจไม่ส่ง signal ต่อ") },
  ],
  cheat: [
    { title: L("Containers", "Container"), rows: [
      ["docker run -d -p 8080:80 --name web IMAGE", L("Run detached, publish a port", "รันเบื้องหลัง เปิด port")],
      ["docker run --rm -it IMAGE sh", L("Throwaway interactive shell", "shell ชั่วคราวแบบโต้ตอบ")],
      ["docker ps -a · docker logs -f NAME", L("List / follow logs", "ดูรายการ / ตาม log")],
      ["docker exec -it NAME sh", L("Shell into a running container", "เข้า shell ของ container ที่รันอยู่")],
      ["docker stop NAME · docker rm NAME", L("Stop / remove", "หยุด / ลบ")],
      ["docker system prune -a", L("Clean everything unused", "ลบทุกอย่างที่ไม่ได้ใช้")],
    ]},
    { title: L("Images", "Image"), rows: [
      ["docker build -t name:tag .", L("Build from the Dockerfile here", "build จาก Dockerfile ในโฟลเดอร์นี้")],
      ["docker tag SRC registry/name:tag", L("Retag for a registry", "ตั้ง tag ใหม่สำหรับ registry")],
      ["docker push / pull", L("Upload / download", "อัปโหลด / ดาวน์โหลด")],
      ["docker history IMAGE", L("Inspect layers and their sizes", "ดู layer และขนาด")],
      ["docker image inspect IMAGE", L("Metadata", "ข้อมูลของ image")],
    ]},
    { title: L("Dockerfile", "Dockerfile"), rows: [
      ["FROM image:tag AS build", L("Base image / named stage", "base image / ตั้งชื่อ stage")],
      ["WORKDIR /app", L("cd, creating the directory if needed", "cd (สร้าง folder ให้ถ้ายังไม่มี)")],
      ["COPY src dest · COPY --from=build a b", L("Copy files / from a stage", "copy ไฟล์ / จาก stage")],
      ["RUN cmd", L("Run at build time (new layer)", "รันตอน build (สร้าง layer ใหม่)")],
      ["ENV K=v · ARG K", L("Runtime env / build arg", "env ตอนรัน / arg ตอน build")],
      ["EXPOSE 3000 · USER node", L("Document the port / drop root", "บอก port / เลิกใช้ root")],
      ["CMD [\"node\",\"a.js\"] · ENTRYPOINT [..]", L("Default command / fixed executable", "คำสั่งเริ่มต้น / โปรแกรมหลัก")],
      ["HEALTHCHECK CMD curl -f localhost:3000", L("Container health", "ตรวจสุขภาพ container")],
    ]},
    { title: L("Storage, network, Compose", "Storage, network, Compose"), rows: [
      ["-v name:/path  ·  -v $PWD:/app", L("Named volume / bind mount", "named volume / bind mount")],
      ["docker network create n · --network n", L("User network with DNS by name", "network ที่เรียกกันด้วยชื่อได้")],
      ["docker compose up -d --build", L("Start the stack", "เริ่มทั้ง stack")],
      ["docker compose down -v", L("Stop and delete volumes", "หยุดและลบ volume")],
      ["docker compose exec SERVICE sh", L("Shell into a service", "เข้า shell ของ service")],
      ["depends_on: { db: { condition: service_healthy } }", L("Wait until a dependency is healthy", "รอให้ dependency พร้อมก่อน")],
    ]},
  ],
};
