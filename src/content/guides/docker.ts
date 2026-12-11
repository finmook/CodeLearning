import { L, type Lesson } from "../types";

const BASICS = L("Docker basics", "พื้นฐาน Docker");
const BUILD = L("Building images", "การสร้าง image");
const DATA = L("Data, networks & config", "ข้อมูล, network และ config");
const STACK = L("Multi-container apps & debugging", "app หลาย container และการ debug");

export const lessons: Lesson[] = [
  {
    section: BASICS,
    title: L("Why containers?", "ทำไมต้องใช้ container?"),
    blocks: [
      { p: L(
        "Before learning any command, it helps to understand the problem Docker solves. Imagine you wrote a Node.js API on your laptop. It works. You send it to a friend, and it crashes on their machine. They have Node 18, you have Node 22. They are on Windows, you are on macOS. Their Postgres is version 14, yours is 17. This is the famous \"it works on my machine\" problem.",
        "ก่อนเรียนคำสั่งใดๆ ควรเข้าใจก่อนว่า Docker แก้ปัญหาอะไร สมมติว่าเราเขียน API ด้วย Node.js บน laptop ของเรา มันทำงานได้ พอส่งให้เพื่อน มัน crash บนเครื่องเพื่อน เพื่อนใช้ Node 18 แต่เราใช้ Node 22 เพื่อนใช้ Windows เราใช้ macOS Postgres ของเพื่อนเป็นเวอร์ชัน 14 ของเราเป็น 17 นี่คือปัญหาที่มีชื่อเสียงว่า \"เครื่องผมรันได้นะ\"",
      )},
      { p: L(
        "The same problem happens between your laptop, the CI server that runs tests, and the production server. Each one is a slightly different environment. Small differences (a library version, an OS package, an environment variable) cause bugs that are very hard to find.",
        "ปัญหาเดียวกันเกิดระหว่าง laptop ของเรา, server ของ CI ที่รันเทสต์ และ server ของ production แต่ละที่เป็น environment ที่ต่างกันนิดหน่อย ความต่างเล็กๆ (เวอร์ชันของ library, package ของ OS, environment variable) ทำให้เกิดบั๊กที่หายากมาก",
      )},
      { h: L("The idea: ship the environment, not only the code", "แนวคิด: ส่งไปทั้ง environment ไม่ใช่แค่โค้ด") },
      { p: L(
        "Docker's answer is to package your app **together with everything it needs to run**: the exact Node version, the OS libraries, your `node_modules`, your code and the start command. That package is called an **image**. Any machine that has Docker can run the image, and it behaves the same everywhere, because it brings its own environment with it.",
        "คำตอบของ Docker คือแพ็ก app **รวมกับทุกอย่างที่ต้องใช้รัน** ได้แก่ Node เวอร์ชันที่แน่นอน, library ของ OS, `node_modules`, โค้ดของเรา และคำสั่งเริ่มต้น แพ็กเกจนั้นเรียกว่า **image** เครื่องไหนก็ได้ที่มี Docker รัน image นี้ได้ และทำงานเหมือนกันทุกที่ เพราะมันพก environment ของตัวเองมาด้วย",
      )},
      { p: L(
        "A good comparison is a shipping container. Before standard shipping containers, every port had to handle boxes, barrels and sacks differently. After the standard box, ships, trains and trucks only need to know how to move one shape. Docker does the same for software: servers only need to know how to run a container, not how to install your particular app.",
        "ตัวอย่างเปรียบเทียบที่ดีคือตู้คอนเทนเนอร์ขนส่งสินค้า ก่อนมีตู้มาตรฐาน ท่าเรือแต่ละแห่งต้องจัดการกล่อง ถัง และกระสอบแตกต่างกันไป พอมีตู้มาตรฐาน เรือ รถไฟ และรถบรรทุกแค่ต้องรู้วิธีขนของรูปทรงเดียว Docker ทำแบบเดียวกันกับซอฟต์แวร์ server แค่ต้องรู้วิธีรัน container ไม่ต้องรู้วิธีติดตั้ง app ของเราโดยเฉพาะ",
      )},
      { h: L("Containers vs virtual machines", "Container vs virtual machine") },
      { p: L(
        "You may know **virtual machines** (VMs) from VirtualBox or VMware. A VM pretends to be a whole computer. It emulates hardware and boots a complete guest operating system with its own kernel. That works, but each VM uses gigabytes of disk and memory and takes tens of seconds to start.",
        "เราอาจรู้จัก **virtual machine** (VM) จาก VirtualBox หรือ VMware อยู่แล้ว VM แกล้งทำเป็นคอมพิวเตอร์ทั้งเครื่อง มันจำลอง hardware และ boot ระบบปฏิบัติการทั้งตัวพร้อม kernel ของตัวเอง วิธีนี้ใช้ได้ แต่ VM แต่ละตัวใช้ disk และ memory หลาย GB และใช้เวลาเปิดหลายสิบวินาที",
      )},
      { p: L(
        "A **container** is much lighter. It is just a normal process on the host machine, but the Linux **kernel** (the core of the OS that talks to hardware) gives it an isolated view of the system. Two kernel features do this. **Namespaces** give the process its own private view of files, process IDs and network. **cgroups** (control groups) limit how much CPU and memory it can use. There is no second OS kernel, so a container starts in milliseconds and adds very little overhead.",
        "**container** เบากว่ามาก มันเป็นแค่ process ธรรมดาบนเครื่อง host แต่ **kernel** ของ Linux (แกนกลางของ OS ที่คุยกับ hardware) ทำให้ process นั้นมองเห็นระบบแบบแยกส่วน ความสามารถของ kernel สองอย่างทำเรื่องนี้ **namespace** ทำให้ process มีมุมมองไฟล์, process ID และ network เป็นของตัวเอง ส่วน **cgroup** (control group) จำกัดว่าใช้ CPU และ memory ได้เท่าไร ไม่มี kernel ตัวที่สอง container จึงเปิดได้ในระดับมิลลิวินาทีและแทบไม่เพิ่มภาระให้เครื่อง",
      )},
      { code: `        Virtual machines                         Containers
+-----------+-----------+            +-----------+-----------+
|   App A   |   App B   |            |   App A   |   App B   |
|   libs    |   libs    |            |   libs    |   libs    |
| Guest OS  | Guest OS  |  <- heavy  +-----------+-----------+
+-----------+-----------+            |      Docker Engine     |
|       Hypervisor      |            +-----------------------+
+-----------------------+            |  Host OS (one kernel)  |
|        Host OS        |            +-----------------------+
+-----------------------+            |        Hardware        |
|        Hardware       |            +-----------------------+
+-----------------------+`, lang: "text" },
      { p: L(
        "The trade-off: all containers on a machine share **one kernel**. That makes isolation weaker than a VM. A kernel bug could let one container affect another. In practice, cloud providers often run containers inside VMs to get both benefits.",
        "ข้อแลกเปลี่ยนคือทุก container บนเครื่องเดียวกันใช้ **kernel ตัวเดียวกัน** ทำให้แยกจากกันได้น้อยกว่า VM ถ้า kernel มีบั๊ก container หนึ่งอาจกระทบอีกตัวได้ ในทางปฏิบัติ cloud provider มักรัน container อยู่ใน VM อีกที เพื่อให้ได้ข้อดีทั้งสองแบบ",
      )},
      { h: L("What about Docker on Mac and Windows?", "แล้ว Docker บน Mac และ Windows ล่ะ?") },
      { p: L(
        "Containers need a Linux kernel. macOS and Windows don't have one, so Docker Desktop (or OrbStack, Colima, Rancher Desktop) quietly runs a small Linux VM and runs your containers inside it. You don't see the VM, but it explains why file access through bind mounts can be slower on a Mac than on Linux.",
        "container ต้องใช้ kernel ของ Linux แต่ macOS และ Windows ไม่มี Docker Desktop (หรือ OrbStack, Colima, Rancher Desktop) จึงแอบรัน VM Linux ตัวเล็กๆ แล้วรัน container ข้างในนั้น เรามองไม่เห็น VM นี้ แต่มันอธิบายว่าทำไมการอ่านไฟล์ผ่าน bind mount บน Mac ถึงช้ากว่าบน Linux",
      )},
      { h: L("The parts of Docker", "ส่วนประกอบของ Docker") },
      { list: [
        L("**Docker Engine (daemon, `dockerd`):** a background service that builds images and runs containers.", "**Docker Engine (daemon, `dockerd`):** service ที่รันอยู่เบื้องหลัง ทำหน้าที่ build image และรัน container"),
        L("**Docker CLI (`docker`):** the command you type. It sends requests to the daemon.", "**Docker CLI (`docker`):** คำสั่งที่เราพิมพ์ มันส่งคำขอไปให้ daemon"),
        L("**Registry:** a server that stores images, such as Docker Hub or GitHub Container Registry (`ghcr.io`).", "**Registry:** server ที่เก็บ image เช่น Docker Hub หรือ GitHub Container Registry (`ghcr.io`)"),
      ]},
      { code: `you ── docker build / run ──▶ Docker daemon ──▶ containers
                                    │
                                    └── pull / push ──▶ registry (Docker Hub, ghcr.io)`, lang: "text" },
      { p: L(
        "Check that everything is installed by asking for the versions. If the `Server` section shows an error, the daemon isn't running, so start Docker Desktop first.",
        "ตรวจว่าติดตั้งครบโดยดูเวอร์ชัน ถ้าส่วน `Server` ขึ้น error แปลว่า daemon ไม่ได้รันอยู่ ให้เปิด Docker Desktop ก่อน",
      )},
      { code: `$ docker version
Client:
 Version:  29.4.0
 ...
Server:
 Engine:
  Version:  29.4.0
 ...

$ docker run --rm hello-world     # downloads a tiny test image and runs it
Hello from Docker!
This message shows that your installation appears to be working correctly.`, lang: "bash" },
      { tip: L(
        "If you see `Cannot connect to the Docker daemon at unix:///var/run/docker.sock`, the CLI works but the daemon is not running. Open Docker Desktop (or start your Docker service) and try again.",
        "ถ้าเห็น `Cannot connect to the Docker daemon at unix:///var/run/docker.sock` แปลว่า CLI ใช้ได้แต่ daemon ไม่ได้รัน ให้เปิด Docker Desktop (หรือเริ่ม service ของ Docker) แล้วลองใหม่",
      )},
      { summary: [
        L("Docker packages an app with its whole environment, so it runs the same everywhere.", "Docker แพ็ก app รวมกับ environment ทั้งหมด จึงรันเหมือนกันทุกที่"),
        L("A container is an isolated process that shares the host's Linux kernel (namespaces + cgroups).", "container คือ process ที่ถูกแยกออกมาและใช้ Linux kernel ร่วมกับ host (namespace + cgroup)"),
        L("Containers are light and fast; VMs isolate more strongly but are heavy.", "container เบาและเร็ว ส่วน VM แยกจากกันได้ดีกว่าแต่หนัก"),
        L("CLI talks to the daemon; the daemon pulls images from registries and runs containers.", "CLI คุยกับ daemon ส่วน daemon ดึง image จาก registry และรัน container"),
      ]},
    ],
  },
  {
    section: BASICS,
    title: L("Images, containers & registries", "Image, container และ registry"),
    blocks: [
      { p: L(
        "Three words appear in every Docker conversation: image, container and registry. Beginners often mix up the first two. This lesson defines each one carefully, explains how images are named, and shows the life cycle of a container.",
        "มีสามคำที่โผล่มาในทุกบทสนทนาเรื่อง Docker คือ image, container และ registry มือใหม่มักสับสนสองคำแรก บทนี้นิยามแต่ละคำอย่างละเอียด อธิบายวิธีตั้งชื่อ image และแสดงวงจรชีวิตของ container",
      )},
      { h: L("Image: a read-only template", "Image: template แบบอ่านอย่างเดียว") },
      { p: L(
        "An **image** is a read-only package. Inside it is a filesystem snapshot (an OS base like Alpine or Debian, a runtime like Node, your libraries and code) plus some settings, such as which command to run and which user to run it as. An image never changes after it is built. To change it, you build a new image.",
        "**image** คือแพ็กเกจแบบอ่านอย่างเดียว ข้างในมี snapshot ของ filesystem (OS พื้นฐานอย่าง Alpine หรือ Debian, runtime อย่าง Node, library และโค้ดของเรา) พร้อมค่าตั้งค่าบางอย่าง เช่น คำสั่งที่จะรันและ user ที่ใช้รัน image ไม่เปลี่ยนเลยหลังจาก build เสร็จ ถ้าอยากเปลี่ยน ต้อง build image ใหม่",
      )},
      { h: L("Container: a running instance", "Container: ตัวที่กำลังรัน") },
      { p: L(
        "A **container** is what you get when you run an image. If you know object-oriented programming, the image is the **class** and the container is an **object** created from it. You can create many containers from one image. Each container gets its own process, its own network address and a thin **writable layer** on top of the image, where any files it writes go. The image underneath stays untouched.",
        "**container** คือสิ่งที่ได้เมื่อรัน image ถ้ารู้จัก OOP, image คือ **class** และ container คือ **object** ที่สร้างจาก class นั้น เราสร้าง container หลายตัวจาก image เดียวได้ container แต่ละตัวมี process, network address และ **layer ที่เขียนได้** บางๆ ของตัวเองวางอยู่บน image ไฟล์ที่ container เขียนจะไปอยู่ใน layer นี้ ส่วน image ข้างล่างไม่ถูกแตะเลย",
      )},
      { code: `             image  node-api:1.0   (read-only)
           ┌──────────────┼──────────────┐
           ▼              ▼              ▼
     container api-1  container api-2  container api-3
     + writable layer + writable layer + writable layer
     (own process,    (own process,    (own process,
      own IP)          own IP)          own IP)`, lang: "text" },
      { warn: L(
        "The writable layer is deleted together with the container. If a database writes its files there and you run `docker rm`, the data is gone. Lesson 9 shows how volumes fix this.",
        "layer ที่เขียนได้จะถูกลบไปพร้อมกับ container ถ้า database เขียนไฟล์ไว้ตรงนั้นแล้วเราสั่ง `docker rm` ข้อมูลก็หายหมด บทที่ 9 จะแสดงว่า volume แก้ปัญหานี้อย่างไร",
      )},
      { h: L("Registry: where images live", "Registry: ที่อยู่ของ image") },
      { p: L(
        "A **registry** is a server that stores images, like GitHub for code. **Docker Hub** is the default public registry. Companies also use GitHub Container Registry (`ghcr.io`), AWS ECR, Google Artifact Registry and others. You `push` an image to a registry from your laptop or CI, and servers `pull` it from there.",
        "**registry** คือ server ที่เก็บ image เหมือน GitHub ที่เก็บโค้ด **Docker Hub** คือ registry สาธารณะที่เป็นค่าเริ่มต้น บริษัทต่างๆ ยังใช้ GitHub Container Registry (`ghcr.io`), AWS ECR, Google Artifact Registry และอื่นๆ เรา `push` image ขึ้น registry จาก laptop หรือ CI แล้ว server ก็ `pull` ลงมาจากที่นั่น",
      )},
      { h: L("How images are named", "การตั้งชื่อ image") },
      { p: L(
        "A full image name has up to four parts. When you leave parts out, Docker fills in defaults. That is why `nginx` and `docker.io/library/nginx:latest` mean the same image.",
        "ชื่อ image แบบเต็มมีได้สูงสุดสี่ส่วน ถ้าไม่ใส่บางส่วน Docker จะเติมค่าเริ่มต้นให้ นี่คือเหตุผลที่ `nginx` กับ `docker.io/library/nginx:latest` หมายถึง image เดียวกัน",
      )},
      { code: `ghcr.io / my-team / shop-api : 1.4.2
└──┬──┘   └──┬──┘   └───┬──┘   └─┬─┘
registry   namespace  repository  tag

nginx           = docker.io/library/nginx:latest
postgres:17     = docker.io/library/postgres:17
nginx@sha256:4c0f...   = one exact image, by its content digest`, lang: "text" },
      { list: [
        L("**Registry:** the server. Default is `docker.io` (Docker Hub).", "**Registry:** server ที่เก็บ ค่าเริ่มต้นคือ `docker.io` (Docker Hub)"),
        L("**Repository:** the name of the image, often with an owner prefix like `my-team/`. Official Docker Hub images live under `library/`.", "**Repository:** ชื่อของ image มักมีชื่อเจ้าของนำหน้า เช่น `my-team/` image ทางการบน Docker Hub อยู่ใต้ `library/`"),
        L("**Tag:** a label for a version, such as `1.4.2` or `22-alpine`. Default is `latest`. A tag can be moved to point at a different image later.", "**Tag:** ป้ายบอกเวอร์ชัน เช่น `1.4.2` หรือ `22-alpine` ค่าเริ่มต้นคือ `latest` tag ย้ายไปชี้ image อื่นทีหลังได้"),
        L("**Digest:** `@sha256:...`, a hash of the image content. It never changes, so it identifies one exact image.", "**Digest:** `@sha256:...` คือ hash ของเนื้อหา image ไม่มีวันเปลี่ยน จึงระบุ image ได้ตัวเดียวแบบแน่นอน"),
      ]},
      { warn: L(
        "`latest` does not mean \"newest stable\". It is only the default tag name. If you write `FROM node` or `image: postgres`, a rebuild next month can silently pull a different major version and break your app. Always pin a version tag such as `node:22-alpine` or `postgres:17`.",
        "`latest` ไม่ได้แปลว่า \"เวอร์ชันเสถียรล่าสุด\" มันเป็นแค่ชื่อ tag เริ่มต้น ถ้าเขียน `FROM node` หรือ `image: postgres` การ build ใหม่เดือนหน้าอาจดึง major version อื่นมาเงียบๆ และทำให้ app พัง ให้ระบุ tag ของเวอร์ชันเสมอ เช่น `node:22-alpine` หรือ `postgres:17`",
      )},
      { h: L("Layers in one paragraph", "Layer แบบสั้นๆ") },
      { p: L(
        "An image is not one big file. It is a stack of **layers**, where each layer records the files added or changed by one build step. Layers are identified by their content hash, so they can be shared. If ten of your images start from `node:22-alpine`, that base is downloaded and stored only once. Lesson 5 explains how layers make builds fast.",
        "image ไม่ได้เป็นไฟล์ใหญ่ไฟล์เดียว แต่เป็น **layer** หลายชั้นซ้อนกัน แต่ละ layer บันทึกไฟล์ที่ถูกเพิ่มหรือแก้ในขั้นตอน build หนึ่งขั้น layer ถูกระบุด้วย hash ของเนื้อหา จึงใช้ร่วมกันได้ ถ้า image สิบตัวของเราเริ่มจาก `node:22-alpine` ส่วน base นั้นจะถูกดาวน์โหลดและเก็บแค่ครั้งเดียว บทที่ 5 อธิบายว่า layer ทำให้ build เร็วได้อย่างไร",
      )},
      { h: L("The life cycle of a container", "วงจรชีวิตของ container") },
      { p: L(
        "A container moves through a few states. `docker run` is really two steps in one: `create` (prepare the container) and `start` (run its process). When the main process exits, the container becomes **exited**. It still exists, with its writable layer and logs, until you remove it.",
        "container เปลี่ยนผ่านไม่กี่สถานะ `docker run` จริงๆ คือสองขั้นในคำสั่งเดียว คือ `create` (เตรียม container) และ `start` (รัน process) เมื่อ process หลักจบการทำงาน container จะอยู่ในสถานะ **exited** มันยังอยู่พร้อม layer ที่เขียนได้และ log จนกว่าเราจะลบ",
      )},
      { code: `docker create        docker start           process exits / docker stop
   ───────▶ created ──────────▶ running ─────────────────────────▶ exited
                                   ▲                                  │
                                   └────────── docker start ──────────┘
                                                                      │
                                                       docker rm      ▼
                                                                   (gone)`, lang: "text" },
      { p: L(
        "The key rule: **a container lives as long as its main process**. If your app's main process finishes or crashes, the container stops. That is why a container running `echo hello` exits immediately, while one running a web server keeps running.",
        "กฎสำคัญคือ **container มีชีวิตอยู่ตราบเท่าที่ process หลักยังทำงาน** ถ้า process หลักของ app ทำงานเสร็จหรือ crash, container ก็หยุด นี่คือเหตุผลที่ container ที่รัน `echo hello` จบทันที ส่วนตัวที่รัน web server ยังทำงานต่อไปเรื่อยๆ",
      )},
      { summary: [
        L("Image = read-only template (class); container = running instance with a writable layer (object).", "image = template แบบอ่านอย่างเดียว (class), container = ตัวที่รันอยู่พร้อม layer ที่เขียนได้ (object)"),
        L("Registry stores images; you push and pull them.", "registry เก็บ image และเรา push กับ pull จากที่นั่น"),
        L("Name = registry/repository:tag; a digest pins one exact image.", "ชื่อ = registry/repository:tag และ digest ระบุ image ได้ตัวเดียวแบบแน่นอน"),
        L("Pin tags; `latest` is only a default name.", "ระบุ tag ให้ชัด เพราะ `latest` เป็นแค่ชื่อเริ่มต้น"),
        L("A container stops when its main process exits.", "container หยุดเมื่อ process หลักจบการทำงาน"),
      ]},
    ],
  },
  {
    section: BASICS,
    title: L("Running and managing containers", "การรันและจัดการ container"),
    blocks: [
      { p: L(
        "Now let's run real containers and see what each command prints. We will start nginx (a web server), check it, read its logs, open a shell inside it, stop it and remove it. Type these along with the lesson; seeing the output yourself makes it stick.",
        "ทีนี้มารัน container จริงและดูว่าแต่ละคำสั่งแสดงผลอะไร เราจะเปิด nginx (web server) ตรวจดู อ่าน log เปิด shell ข้างใน หยุด และลบมัน ให้พิมพ์ตามไปพร้อมกับบทเรียน การเห็นผลลัพธ์ด้วยตาตัวเองช่วยให้จำได้",
      )},
      { h: L("Step 1: run a container", "ขั้นที่ 1: รัน container") },
      { code: `$ docker run -d --name web -p 8080:80 nginx:1.27
Unable to find image 'nginx:1.27' locally
1.27: Pulling from library/nginx
a2318d6c47ec: Pull complete
...
Status: Downloaded newer image for nginx:1.27
3f9c2a71b0e45d8c...        # the new container's full ID`, lang: "bash" },
      { p: L(
        "Docker didn't have the image, so it pulled it from Docker Hub layer by layer, then created and started a container. Here is what each flag means:",
        "Docker ยังไม่มี image จึงดึงจาก Docker Hub ทีละ layer แล้วสร้างและเริ่ม container ความหมายของแต่ละ flag มีดังนี้",
      )},
      { list: [
        L("`-d` (detached): run in the background and give the terminal back. Without it, the logs stream into your terminal and Ctrl+C stops the container.", "`-d` (detached): รันเบื้องหลังแล้วคืน terminal ให้เรา ถ้าไม่ใส่ log จะไหลออกมาที่ terminal และกด Ctrl+C จะหยุด container"),
        L("`--name web`: a name you can use in later commands. Without it, Docker invents one like `quirky_turing`.", "`--name web`: ชื่อที่ใช้ในคำสั่งต่อๆ ไป ถ้าไม่ใส่ Docker จะตั้งชื่อแปลกๆ ให้ เช่น `quirky_turing`"),
        L("`-p 8080:80`: publish a port as **host:container**. Requests to port 8080 on your laptop go to port 80 inside the container.", "`-p 8080:80`: เปิด port ในรูปแบบ **host:container** คำขอที่มาที่ port 8080 บน laptop จะถูกส่งไป port 80 ใน container"),
        L("`nginx:1.27`: the image. Everything after the image name would be the command to run instead of the default.", "`nginx:1.27`: image ที่ใช้ อะไรที่เขียนต่อจากชื่อ image จะเป็นคำสั่งที่รันแทนคำสั่งเริ่มต้น"),
      ]},
      { h: L("Step 2: check that it is running", "ขั้นที่ 2: ตรวจว่ากำลังรัน") },
      { code: `$ docker ps
CONTAINER ID   IMAGE        COMMAND                  CREATED         STATUS         PORTS                  NAMES
3f9c2a71b0e4   nginx:1.27   "/docker-entrypoint.…"   5 seconds ago   Up 4 seconds   0.0.0.0:8080->80/tcp   web

$ curl -s localhost:8080 | head -4
<!DOCTYPE html>
<html>
<head>
<title>Welcome to nginx!</title>`, lang: "bash" },
      { p: L(
        "Read the `PORTS` column carefully: `0.0.0.0:8080->80/tcp` means \"port 8080 on every network interface of the host forwards to port 80 in the container\". `STATUS` says `Up`, so the main process is running. `docker ps` shows only running containers; `docker ps -a` also shows stopped ones.",
        "อ่านคอลัมน์ `PORTS` ให้ดี `0.0.0.0:8080->80/tcp` แปลว่า \"port 8080 บนทุก network interface ของ host ส่งต่อไปที่ port 80 ใน container\" `STATUS` เป็น `Up` แปลว่า process หลักกำลังรัน `docker ps` แสดงเฉพาะ container ที่รันอยู่ ส่วน `docker ps -a` แสดงตัวที่หยุดแล้วด้วย",
      )},
      { h: L("Step 3: read the logs", "ขั้นที่ 3: อ่าน log") },
      { p: L(
        "A container's **logs** are whatever its main process writes to standard output (stdout) and standard error (stderr). That's why apps in containers should log to the console, not to files.",
        "**log** ของ container คือทุกอย่างที่ process หลักเขียนออก standard output (stdout) และ standard error (stderr) นี่คือเหตุผลที่ app ใน container ควร log ออก console ไม่ใช่เขียนลงไฟล์",
      )},
      { code: `$ docker logs web
... 172.17.0.1 - - [11/Dec/2026:10:02:11 +0000] "GET / HTTP/1.1" 200 615 "-" "curl/8.7.1"

$ docker logs -f --tail 20 web     # -f follows new lines (Ctrl+C to stop following)`, lang: "bash" },
      { h: L("Step 4: run a command inside it", "ขั้นที่ 4: รันคำสั่งข้างใน") },
      { p: L(
        "`docker exec` runs an extra process inside a running container. With `-it` (interactive + a terminal) and `sh`, you get a shell, as if you had logged in to the container. This is the main way to look around when something is wrong.",
        "`docker exec` รัน process เพิ่มอีกตัวภายใน container ที่กำลังรัน เมื่อใส่ `-it` (interactive + terminal) และ `sh` จะได้ shell เหมือน login เข้าไปใน container นี่คือวิธีหลักในการสำรวจข้างในเมื่อมีปัญหา",
      )},
      { code: `$ docker exec -it web sh
# ls /usr/share/nginx/html
50x.html  index.html
# exit

$ docker exec web nginx -v         # run one command without a shell
nginx version: nginx/1.27.5`, lang: "bash" },
      { h: L("Step 5: stop and remove", "ขั้นที่ 5: หยุดและลบ") },
      { p: L(
        "`docker stop` sends the **SIGTERM** signal to the main process, which politely asks it to shut down. If the process is still running after 10 seconds, Docker sends **SIGKILL**, which ends it immediately. A stopped container still exists; `docker rm` deletes it.",
        "`docker stop` ส่งสัญญาณ **SIGTERM** ไปที่ process หลัก เป็นการขอให้ปิดตัวอย่างสุภาพ ถ้าผ่านไป 10 วินาทีแล้ว process ยังรันอยู่ Docker จะส่ง **SIGKILL** ซึ่งปิดมันทันที container ที่หยุดแล้วยังอยู่ ต้องใช้ `docker rm` เพื่อลบ",
      )},
      { code: `$ docker stop web
web
$ docker ps -a
CONTAINER ID   IMAGE        COMMAND                  CREATED         STATUS                     PORTS   NAMES
3f9c2a71b0e4   nginx:1.27   "/docker-entrypoint.…"   3 minutes ago   Exited (0) 2 seconds ago           web
$ docker rm web
web`, lang: "bash" },
      { h: L("Reading exit codes", "การอ่าน exit code") },
      { p: L(
        "The number in `Exited (0)` is the process's **exit code**. It is often the first clue when a container dies.",
        "ตัวเลขใน `Exited (0)` คือ **exit code** ของ process มักเป็นเบาะแสแรกเมื่อ container ตาย",
      )},
      { list: [
        L("`0`: finished normally.", "`0`: จบการทำงานตามปกติ"),
        L("`1` (or another small number): the app exited with an error. Read the logs.", "`1` (หรือเลขเล็กอื่นๆ): app จบพร้อม error ให้อ่าน log"),
        L("`137`: killed by SIGKILL (128 + 9). Either it ignored SIGTERM for 10 seconds, or it ran out of memory.", "`137`: ถูกฆ่าด้วย SIGKILL (128 + 9) อาจเพราะมันไม่สนใจ SIGTERM เป็นเวลา 10 วินาที หรือ memory หมด"),
        L("`143`: stopped by SIGTERM (128 + 15) and didn't catch it. Normal after `docker stop` for many apps.", "`143`: ถูกหยุดด้วย SIGTERM (128 + 15) โดยไม่ได้จัดการสัญญาณ เป็นเรื่องปกติหลัง `docker stop` ของหลาย app"),
      ]},
      { h: L("Useful shortcuts", "ทางลัดที่มีประโยชน์") },
      { code: `docker run --rm -it node:22-alpine sh     # throwaway shell; --rm deletes the container on exit
docker run --rm node:22-alpine node -e "console.log(1 + 1)"   # run one command, then clean up
docker run -d --restart unless-stopped --name web nginx:1.27   # restart after crashes and reboots
docker rm -f web                          # stop and remove in one step
docker container prune                    # delete all stopped containers
docker images                             # list local images
docker rmi nginx:1.27                     # delete an image`, lang: "bash" },
      { p: L(
        "**Restart policies** tell Docker what to do when the container's process exits. `no` (the default) does nothing. `on-failure` restarts only after a non-zero exit code. `always` and `unless-stopped` restart it every time, and also when Docker itself restarts; the difference is that `unless-stopped` stays stopped if you stopped it by hand.",
        "**restart policy** บอก Docker ว่าต้องทำอะไรเมื่อ process ของ container จบ `no` (ค่าเริ่มต้น) ไม่ทำอะไร `on-failure` restart เฉพาะเมื่อ exit code ไม่ใช่ 0 ส่วน `always` และ `unless-stopped` restart ทุกครั้ง รวมถึงตอน Docker เองเริ่มใหม่ด้วย ความต่างคือ `unless-stopped` จะไม่กลับมาถ้าเราสั่งหยุดเอง",
      )},
      { warn: L(
        "A common beginner mistake is `docker run ubuntu` and wondering why it exits right away. Ubuntu's default command is `bash`, and without `-it` there is no terminal for it to read from, so it ends at once and the container exits. Use `docker run -it ubuntu bash` to get an interactive shell.",
        "ข้อผิดพลาดที่มือใหม่เจอบ่อยคือสั่ง `docker run ubuntu` แล้วสงสัยว่าทำไมมันจบทันที คำสั่งเริ่มต้นของ Ubuntu คือ `bash` และถ้าไม่ใส่ `-it` ก็ไม่มี terminal ให้อ่านคำสั่ง มันจึงจบทันทีและ container ก็หยุดตาม ให้ใช้ `docker run -it ubuntu bash` เพื่อได้ shell แบบโต้ตอบ",
      )},
      { tip: L(
        "Containers and images pile up and eat disk space. `docker system df` shows how much space Docker uses, and `docker system prune` removes stopped containers, unused networks and dangling images. Add `-a` to also remove every image not used by a container.",
        "container และ image จะสะสมจนกิน disk `docker system df` แสดงว่า Docker ใช้พื้นที่ไปเท่าไร และ `docker system prune` ลบ container ที่หยุดแล้ว, network ที่ไม่ได้ใช้ และ image ที่ไม่มีชื่อ ใส่ `-a` เพื่อลบ image ทุกตัวที่ไม่มี container ใช้ด้วย",
      )},
      { summary: [
        L("`docker run -d --name N -p host:container IMAGE` starts a container in the background.", "`docker run -d --name N -p host:container IMAGE` เริ่ม container แบบเบื้องหลัง"),
        L("`ps` lists, `logs` reads stdout/stderr, `exec -it … sh` opens a shell.", "`ps` แสดงรายการ, `logs` อ่าน stdout/stderr, `exec -it … sh` เปิด shell"),
        L("`stop` sends SIGTERM, then SIGKILL after 10 s; `rm` deletes; `--rm` auto-deletes.", "`stop` ส่ง SIGTERM แล้ว SIGKILL หลัง 10 วินาที, `rm` ลบ, `--rm` ลบให้อัตโนมัติ"),
        L("Exit codes: 0 ok, 1 app error, 137 SIGKILL/OOM, 143 SIGTERM.", "exit code: 0 ปกติ, 1 app error, 137 SIGKILL/OOM, 143 SIGTERM"),
      ]},
    ],
  },
  {
    section: BUILD,
    title: L("Writing a Dockerfile", "เขียน Dockerfile"),
    blocks: [
      { p: L(
        "So far we only ran images that other people built. To package your own app, you write a **Dockerfile**: a text file with build instructions that Docker runs from top to bottom. Think of it as a recipe. `docker build` follows the recipe and produces an image. This lesson explains every instruction you need, one at a time.",
        "จนถึงตอนนี้เรารันแค่ image ที่คนอื่น build ไว้ ถ้าจะแพ็ก app ของตัวเอง ต้องเขียน **Dockerfile** ซึ่งเป็นไฟล์ข้อความที่มีคำสั่ง build ให้ Docker รันจากบนลงล่าง ให้คิดว่ามันคือสูตรอาหาร `docker build` ทำตามสูตรแล้วได้ image ออกมา บทนี้อธิบายทุกคำสั่งที่ต้องใช้ทีละคำสั่ง",
      )},
      { h: L("The app we will package", "app ที่เราจะแพ็ก") },
      { p: L(
        "Our example is a small Node API with this folder layout. The same ideas apply to Python, Java or Go; only the base image and the install command change.",
        "ตัวอย่างของเราคือ API ขนาดเล็กที่เขียนด้วย Node มีโครงสร้าง folder แบบนี้ แนวคิดเดียวกันใช้กับ Python, Java หรือ Go ได้ เปลี่ยนแค่ base image และคำสั่งติดตั้ง",
      )},
      { code: `shop-api/
├── Dockerfile
├── .dockerignore
├── package.json
├── package-lock.json
└── src/
    └── server.js        # listens on port 3000`, lang: "text" },
      { h: L("The Dockerfile", "Dockerfile") },
      { code: `FROM node:22-alpine
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --omit=dev
COPY src ./src
ENV NODE_ENV=production
EXPOSE 3000
USER node
CMD ["node", "src/server.js"]`, lang: "dockerfile" },
      { h: L("Line by line", "ทีละบรรทัด") },
      { list: [
        L("`FROM node:22-alpine` picks the **base image** to start from. Every Dockerfile begins with `FROM`. `node:22-alpine` is Node 22 on Alpine Linux, a very small distribution (about 5 MB for the OS part).", "`FROM node:22-alpine` เลือก **base image** ที่จะเริ่มต้น Dockerfile ทุกไฟล์เริ่มด้วย `FROM` และ `node:22-alpine` คือ Node 22 บน Alpine Linux ซึ่งเป็น distribution ที่เล็กมาก (ส่วน OS ประมาณ 5 MB)"),
        L("`WORKDIR /app` sets the working directory, like `cd /app`, and creates it if it doesn't exist. Every relative path after this is relative to `/app`.", "`WORKDIR /app` ตั้ง working directory เหมือน `cd /app` และสร้าง folder ให้ถ้ายังไม่มี path แบบ relative ทุกตัวหลังจากนี้จะเริ่มที่ `/app`"),
        L("`COPY package.json package-lock.json ./` copies two files from your project into `/app` in the image. The source side is relative to the **build context** (the folder you build from).", "`COPY package.json package-lock.json ./` copy สองไฟล์จากโปรเจกต์ของเราไปไว้ที่ `/app` ใน image ฝั่งต้นทางนับจาก **build context** (folder ที่เราสั่ง build)"),
        L("`RUN npm ci --omit=dev` runs a command **at build time** and saves the result in the image. `npm ci` installs exactly what the lock file says; `--omit=dev` skips dev dependencies.", "`RUN npm ci --omit=dev` รันคำสั่ง **ตอน build** แล้วเก็บผลลัพธ์ไว้ใน image `npm ci` ติดตั้งตรงตามที่ lock file ระบุ และ `--omit=dev` ข้าม dev dependency"),
        L("`COPY src ./src` copies the source code. It comes after the install on purpose (next lesson explains why).", "`COPY src ./src` copy source code มันอยู่หลังการติดตั้งโดยตั้งใจ (บทถัดไปจะอธิบายเหตุผล)"),
        L("`ENV NODE_ENV=production` sets an environment variable that exists in the image and in every container started from it.", "`ENV NODE_ENV=production` ตั้ง environment variable ที่อยู่ใน image และใน container ทุกตัวที่เริ่มจาก image นี้"),
        L("`EXPOSE 3000` **documents** that the app listens on port 3000. It does not open or publish anything; you still need `-p` when you run it.", "`EXPOSE 3000` **บันทึกไว้** ว่า app ฟังที่ port 3000 มันไม่ได้เปิดหรือ publish อะไรเลย ตอนรันยังต้องใส่ `-p` อยู่ดี"),
        L("`USER node` switches to the non-root `node` user (it already exists in the official Node images). Everything after this, including the app, runs as that user.", "`USER node` เปลี่ยนไปใช้ user `node` ที่ไม่ใช่ root (มีอยู่แล้วใน image ทางการของ Node) ทุกอย่างหลังจากนี้รวมถึง app จะรันด้วย user นี้"),
        L("`CMD [\"node\", \"src/server.js\"]` is the default command when a container starts. It does **not** run during the build.", "`CMD [\"node\", \"src/server.js\"]` คือคำสั่งเริ่มต้นตอน container เริ่ม มัน **ไม่ได้** รันตอน build"),
      ]},
      { warn: L(
        "The most important difference to understand: `RUN` happens **once, while building** the image. `CMD` happens **every time a container starts**. Putting `RUN node server.js` in a Dockerfile would try to start your server during the build and hang forever.",
        "ความต่างที่สำคัญที่สุด: `RUN` เกิด **ครั้งเดียวตอน build** image ส่วน `CMD` เกิด **ทุกครั้งที่ container เริ่ม** ถ้าเขียน `RUN node server.js` ใน Dockerfile มันจะพยายามเปิด server ตอน build และค้างไปตลอด",
      )},
      { h: L("Build the image", "Build image") },
      { p: L(
        "Run `docker build` in the project folder. `-t shop-api:1.0` tags the result with a name and version. The final `.` is the **build context**: the folder whose files are sent to Docker and can be used by `COPY`.",
        "รัน `docker build` ใน folder ของโปรเจกต์ `-t shop-api:1.0` ตั้งชื่อและเวอร์ชันให้ผลลัพธ์ ส่วน `.` ตัวสุดท้ายคือ **build context** คือ folder ที่ไฟล์ข้างในถูกส่งให้ Docker และ `COPY` ใช้ได้",
      )},
      { code: `$ docker build -t shop-api:1.0 .
[+] Building 14.2s (10/10) FINISHED
 => [internal] load build definition from Dockerfile               0.0s
 => [internal] load metadata for docker.io/library/node:22-alpine  1.1s
 => [internal] load .dockerignore                                  0.0s
 => [1/5] FROM docker.io/library/node:22-alpine@sha256:...         4.8s
 => [internal] load build context                                  0.1s
 => [2/5] WORKDIR /app                                             0.2s
 => [3/5] COPY package.json package-lock.json ./                   0.1s
 => [4/5] RUN npm ci --omit=dev                                    7.4s
 => [5/5] COPY src ./src                                           0.1s
 => exporting to image                                             0.4s
 => => naming to docker.io/library/shop-api:1.0                    0.0s`, lang: "bash" },
      { p: L(
        "Each numbered step `[n/5]` is one instruction that changes the filesystem. `ENV`, `EXPOSE`, `USER` and `CMD` only change settings, so they don't appear as numbered steps. Now run it like any other image:",
        "แต่ละขั้นที่มีหมายเลข `[n/5]` คือคำสั่งหนึ่งที่เปลี่ยน filesystem ส่วน `ENV`, `EXPOSE`, `USER` และ `CMD` เปลี่ยนแค่ค่าตั้งค่า จึงไม่โผล่เป็นขั้นที่มีหมายเลข ทีนี้รันได้เหมือน image ทั่วไป",
      )},
      { code: `$ docker run -d --name api -p 3000:3000 shop-api:1.0
$ curl localhost:3000/health
{"status":"ok"}`, lang: "bash" },
      { h: L("COPY vs ADD", "COPY กับ ADD") },
      { p: L(
        "You may see `ADD` in older Dockerfiles. It works like `COPY` but also extracts local `.tar` archives and can download URLs. That extra magic surprises people, so the official advice is: use `COPY` unless you specifically need what `ADD` does.",
        "อาจเห็น `ADD` ใน Dockerfile รุ่นเก่า มันทำงานเหมือน `COPY` แต่ยังแตกไฟล์ `.tar` ในเครื่องและดาวน์โหลดจาก URL ได้ด้วย ความสามารถพิเศษนี้ทำให้คนงงบ่อย คำแนะนำอย่างเป็นทางการจึงเป็น: ใช้ `COPY` เว้นแต่ต้องการสิ่งที่ `ADD` ทำโดยเฉพาะ",
      )},
      { h: L("Combining RUN commands", "การรวมคำสั่ง RUN") },
      { p: L(
        "Each `RUN` creates a new layer. Files deleted in a later layer still exist in the earlier one and still take space in the image. So when you install OS packages, do the install and the cleanup in **one** `RUN`, joined with `&&`:",
        "`RUN` แต่ละครั้งสร้าง layer ใหม่ ไฟล์ที่ถูกลบใน layer หลังยังอยู่ใน layer ก่อนหน้าและยังกินพื้นที่ใน image ดังนั้นเวลาติดตั้ง package ของ OS ให้ติดตั้งและล้างขยะใน `RUN` **เดียวกัน** โดยเชื่อมด้วย `&&`",
      )},
      { code: `# Debian/Ubuntu based image
RUN apt-get update \\
 && apt-get install -y --no-install-recommends curl \\
 && rm -rf /var/lib/apt/lists/*

# Alpine based image
RUN apk add --no-cache curl`, lang: "dockerfile" },
      { tip: L(
        "Comments in a Dockerfile must start at the beginning of a line with `#`. Writing `RUN npm ci # install` passes `# install` to the shell, which happens to work for `RUN`, but after `COPY` or `FROM` it can cause errors. Keep comments on their own lines.",
        "comment ใน Dockerfile ต้องขึ้นต้นบรรทัดด้วย `#` ถ้าเขียน `RUN npm ci # install` ข้อความ `# install` จะถูกส่งไปให้ shell ซึ่งบังเอิญใช้ได้กับ `RUN` แต่ถ้าอยู่หลัง `COPY` หรือ `FROM` อาจเกิด error ได้ ให้เขียน comment ไว้บรรทัดของมันเอง",
      )},
      { summary: [
        L("A Dockerfile is a recipe run top to bottom; `docker build -t name:tag .` turns it into an image.", "Dockerfile คือสูตรที่รันจากบนลงล่าง และ `docker build -t name:tag .` เปลี่ยนมันเป็น image"),
        L("FROM base · WORKDIR dir · COPY files · RUN at build time · CMD at start time.", "FROM base · WORKDIR folder · COPY ไฟล์ · RUN ตอน build · CMD ตอนเริ่ม container"),
        L("EXPOSE only documents a port; `-p` publishes it.", "EXPOSE แค่บันทึก port ส่วน `-p` คือการเปิดจริง"),
        L("Prefer COPY over ADD; install and clean up in one RUN.", "ใช้ COPY แทน ADD และติดตั้งกับล้างขยะใน RUN เดียวกัน"),
      ]},
    ],
  },
  {
    section: BUILD,
    title: L("Layers, the build cache & .dockerignore", "Layer, build cache และ .dockerignore"),
    blocks: [
      { p: L(
        "If every build reinstalled all dependencies, each small code change would cost minutes. Docker avoids this with the **build cache**. Understanding how the cache decides what to reuse is the single most useful skill for writing Dockerfiles. This lesson shows it with real build output.",
        "ถ้าทุกการ build ต้องติดตั้ง dependency ใหม่ทั้งหมด การแก้โค้ดเล็กๆ แต่ละครั้งจะเสียเวลาหลายนาที Docker หลีกเลี่ยงเรื่องนี้ด้วย **build cache** การเข้าใจว่า cache ตัดสินใจใช้ของเดิมอย่างไรคือทักษะที่มีประโยชน์ที่สุดในการเขียน Dockerfile บทนี้แสดงให้เห็นด้วยผลลัพธ์ของการ build จริง",
      )},
      { h: L("Each instruction makes a layer", "แต่ละคำสั่งสร้าง layer") },
      { p: L(
        "Every `FROM`, `COPY`, `ADD` and `RUN` produces a **layer**: a set of file changes stacked on top of the previous layers. `docker history` shows them, newest first. Notice that the `npm ci` layer holds the installed packages, and the metadata instructions have size `0B`.",
        "ทุกคำสั่ง `FROM`, `COPY`, `ADD` และ `RUN` สร้าง **layer** คือชุดของการเปลี่ยนแปลงไฟล์ที่ซ้อนอยู่บน layer ก่อนหน้า `docker history` แสดง layer โดยเรียงจากใหม่ไปเก่า สังเกตว่า layer ของ `npm ci` เก็บ package ที่ติดตั้ง และคำสั่งที่เป็นแค่ metadata มีขนาด `0B`",
      )},
      { code: `$ docker history shop-api:1.0
IMAGE          CREATED         CREATED BY                                   SIZE
14dd7a483dd9   1 minute ago    CMD ["node" "src/server.js"]                 0B
<missing>      1 minute ago    USER node                                    0B
<missing>      1 minute ago    EXPOSE [3000/tcp]                            0B
<missing>      1 minute ago    ENV NODE_ENV=production                      0B
<missing>      1 minute ago    COPY src ./src # buildkit                    12.3kB
<missing>      1 minute ago    RUN /bin/sh -c npm ci --omit=dev # buildkit  21.4MB
<missing>      1 minute ago    COPY package.json package-lock.json ./       8.19kB
<missing>      1 minute ago    WORKDIR /app                                 0B
<missing>      3 weeks ago     ... (layers of node:22-alpine)               ...`, lang: "bash" },
      { h: L("How the cache decides", "cache ตัดสินใจอย่างไร") },
      { p: L(
        "When you build again, Docker walks down the Dockerfile and asks for each instruction: \"is this exactly the same as last time?\" For `RUN`, it compares the command text. For `COPY`, it compares a checksum of the **contents** of the copied files. If it matches, Docker reuses the old layer and prints `CACHED`. The moment one instruction is different, that layer **and every layer after it** must be rebuilt, because later layers sit on top of it.",
        "เมื่อ build อีกครั้ง Docker ไล่ลงมาตาม Dockerfile แล้วถามทุกคำสั่งว่า \"เหมือนครั้งที่แล้วทุกอย่างไหม?\" สำหรับ `RUN` จะเทียบข้อความของคำสั่ง สำหรับ `COPY` จะเทียบ checksum ของ **เนื้อหา** ไฟล์ที่ copy ถ้าตรงกัน Docker ใช้ layer เดิมและแสดง `CACHED` ทันทีที่เจอคำสั่งที่ต่างไป layer นั้น **และทุก layer ที่อยู่หลังจากนั้น** ต้อง build ใหม่ เพราะ layer หลังๆ วางซ้อนอยู่บนมัน",
      )},
      { code: `instruction                       changed?   result
FROM node:22-alpine               no         CACHED
WORKDIR /app                      no         CACHED
COPY package*.json ./             no         CACHED
RUN npm ci                        no         CACHED      <- the slow step is skipped
COPY src ./src                    YES        rebuilt     <- first change
(every step below)                -          rebuilt     <- forced, even if unchanged`, lang: "text" },
      { p: L(
        "Here is real output after editing only `server.js`. The install step says `CACHED`, and the build takes under a second:",
        "นี่คือผลลัพธ์จริงหลังจากแก้แค่ `server.js` ขั้นติดตั้งขึ้นว่า `CACHED` และการ build ใช้เวลาไม่ถึงวินาที",
      )},
      { code: `$ docker build --progress=plain -t shop-api:1.1 .
#6 [2/5] WORKDIR /app
#6 CACHED

#7 [3/5] COPY package.json package-lock.json ./
#7 CACHED

#8 [4/5] RUN npm ci --omit=dev
#8 CACHED

#9 [5/5] COPY src ./src
#9 DONE 0.3s`, lang: "bash" },
      { h: L("Order from least to most often changed", "เรียงจากเปลี่ยนน้อยที่สุดไปบ่อยที่สุด") },
      { p: L(
        "So the rule is: put things that **rarely change** near the top, and things that **change often** near the bottom. Your dependency list changes maybe once a week. Your source code changes every few minutes. That's why we copy `package.json` alone, install, and only then copy the code.",
        "กฎจึงเป็น: วางสิ่งที่ **แทบไม่เปลี่ยน** ไว้ข้างบน และสิ่งที่ **เปลี่ยนบ่อย** ไว้ข้างล่าง รายการ dependency อาจเปลี่ยนสัปดาห์ละครั้ง แต่ source code เปลี่ยนทุกไม่กี่นาที นี่คือเหตุผลที่เรา copy `package.json` เดี่ยวๆ ติดตั้ง แล้วค่อย copy โค้ด",
      )},
      { code: `# BAD: any code change reinstalls every package
FROM node:22-alpine
WORKDIR /app
COPY . .
RUN npm ci
CMD ["node", "src/server.js"]

# GOOD: dependencies are cached until package*.json changes
FROM node:22-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
CMD ["node", "src/server.js"]`, lang: "dockerfile" },
      { p: L(
        "The same pattern exists in every language: copy `requirements.txt` then `pip install` (Python), copy `pom.xml` then `mvn dependency:go-offline` (Java), copy `go.mod` and `go.sum` then `go mod download` (Go).",
        "รูปแบบเดียวกันมีในทุกภาษา: copy `requirements.txt` แล้ว `pip install` (Python), copy `pom.xml` แล้ว `mvn dependency:go-offline` (Java), copy `go.mod` กับ `go.sum` แล้ว `go mod download` (Go)",
      )},
      { warn: L(
        "The cache compares the **text** of a `RUN` command, not what it downloads. `RUN apt-get update` stays cached for months and never fetches new package lists. That's another reason to combine `apt-get update` and `apt-get install` in the same `RUN`. To force a fresh build, use `docker build --no-cache`.",
        "cache เทียบ **ข้อความ** ของคำสั่ง `RUN` ไม่ได้ดูว่ามันดาวน์โหลดอะไร `RUN apt-get update` จะถูก cache ไว้เป็นเดือนและไม่เคยดึงรายการ package ใหม่เลย นี่คืออีกเหตุผลที่ต้องรวม `apt-get update` กับ `apt-get install` ไว้ใน `RUN` เดียวกัน ถ้าต้องการ build ใหม่ทั้งหมด ใช้ `docker build --no-cache`",
      )},
      { h: L("The build context", "Build context") },
      { p: L(
        "When you run `docker build .`, the CLI first sends the **build context** (the `.` folder) to the Docker daemon. If that folder contains a 500 MB `node_modules`, a `.git` history and some log files, all of it is sent on every build. Worse, `COPY . .` copies it all into your image: your local `node_modules` (built for macOS, not Linux) and possibly your `.env` file with real passwords.",
        "เมื่อรัน `docker build .` CLI จะส่ง **build context** (folder `.`) ไปให้ Docker daemon ก่อน ถ้า folder นั้นมี `node_modules` ขนาด 500 MB, ประวัติ `.git` และไฟล์ log ทั้งหมดจะถูกส่งทุกครั้งที่ build ที่แย่กว่าคือ `COPY . .` จะ copy ทั้งหมดเข้าไปใน image ทั้ง `node_modules` ในเครื่องเรา (ที่ build มาสำหรับ macOS ไม่ใช่ Linux) และอาจรวมถึงไฟล์ `.env` ที่มีรหัสผ่านจริง",
      )},
      { h: L(".dockerignore", ".dockerignore") },
      { p: L(
        "A `.dockerignore` file next to the Dockerfile lists paths to leave out of the build context. It uses patterns like `.gitignore`. Excluded files are never sent and can never be copied.",
        "ไฟล์ `.dockerignore` ที่อยู่ข้าง Dockerfile ระบุ path ที่ไม่ต้องใส่ใน build context ใช้รูปแบบเหมือน `.gitignore` ไฟล์ที่ถูกตัดออกจะไม่ถูกส่งไปและไม่มีทางถูก copy",
      )},
      { code: `# .dockerignore
node_modules
npm-debug.log
.git
.gitignore
dist
coverage
.env
.env.*
Dockerfile
compose.yaml
*.md`, lang: "text" },
      { p: L(
        "A side benefit: files listed here don't affect the cache. Without it, editing `README.md` would change the checksum of `COPY . .` and force a rebuild of that step.",
        "ประโยชน์เพิ่มเติม: ไฟล์ที่อยู่ในรายการนี้ไม่มีผลต่อ cache ถ้าไม่มี `.dockerignore` การแก้ `README.md` จะทำให้ checksum ของ `COPY . .` เปลี่ยน และต้อง build ขั้นนั้นใหม่",
      )},
      { tip: L(
        "Look at the line `transferring context: 2.1kB` near the start of the build output (shown with `--progress=plain`). If it says hundreds of MB, your `.dockerignore` is missing something.",
        "ดูบรรทัด `transferring context: 2.1kB` ช่วงต้นของผลลัพธ์การ build (แสดงเมื่อใช้ `--progress=plain`) ถ้ามันขึ้นหลายร้อย MB แปลว่า `.dockerignore` ยังขาดบางอย่าง",
      )},
      { h: L("BuildKit cache mounts (bonus)", "BuildKit cache mount (เสริม)") },
      { p: L(
        "Modern Docker uses **BuildKit** as its builder. It can keep a package manager's download cache between builds, even when the install layer must be rebuilt. The cache folder is not stored in the image, so it doesn't make the image bigger.",
        "Docker รุ่นใหม่ใช้ **BuildKit** เป็นตัว build มันเก็บ cache การดาวน์โหลดของ package manager ไว้ระหว่างการ build ได้ แม้ layer ติดตั้งจะต้อง build ใหม่ก็ตาม folder ของ cache ไม่ถูกเก็บใน image จึงไม่ทำให้ image ใหญ่ขึ้น",
      )},
      { code: `RUN --mount=type=cache,target=/root/.npm npm ci`, lang: "dockerfile" },
      { summary: [
        L("FROM/COPY/ADD/RUN each create a layer; `docker history` shows them.", "FROM/COPY/ADD/RUN แต่ละคำสั่งสร้าง layer และ `docker history` แสดงให้ดู"),
        L("Once one instruction changes, it and every later layer rebuild.", "เมื่อคำสั่งหนึ่งเปลี่ยน คำสั่งนั้นและทุก layer หลังจากนั้นต้อง build ใหม่"),
        L("Copy the dependency manifest, install, then copy source code.", "copy ไฟล์รายการ dependency, ติดตั้ง แล้วค่อย copy source code"),
        L("`.dockerignore` keeps node_modules, .git and .env out: faster builds, no leaked secrets.", "`.dockerignore` กัน node_modules, .git และ .env ออก ทำให้ build เร็วและความลับไม่หลุด"),
      ]},
    ],
  },
  {
    section: BUILD,
    title: L("CMD, ENTRYPOINT, ARG, ENV & signals", "CMD, ENTRYPOINT, ARG, ENV และ signal"),
    blocks: [
      { p: L(
        "Four instructions confuse almost everyone at first: `CMD` vs `ENTRYPOINT`, and `ARG` vs `ENV`. They look similar but act at different times. This lesson also explains why the exact form of `CMD` decides whether your app can shut down cleanly.",
        "มีสี่คำสั่งที่ทำให้แทบทุกคนงงในตอนแรก คือ `CMD` กับ `ENTRYPOINT` และ `ARG` กับ `ENV` มันดูคล้ายกันแต่ทำงานคนละเวลา บทนี้ยังอธิบายด้วยว่าทำไมรูปแบบการเขียน `CMD` ถึงเป็นตัวตัดสินว่า app จะปิดตัวได้อย่างเรียบร้อยหรือไม่",
      )},
      { h: L("CMD: the default command", "CMD: คำสั่งเริ่มต้น") },
      { p: L(
        "`CMD` is what runs when a container starts **if you don't say otherwise**. Anything you type after the image name in `docker run` replaces it completely.",
        "`CMD` คือสิ่งที่รันเมื่อ container เริ่ม **ถ้าเราไม่ได้สั่งอย่างอื่น** อะไรก็ตามที่พิมพ์ต่อจากชื่อ image ใน `docker run` จะมาแทนที่มันทั้งหมด",
      )},
      { code: `# Dockerfile: CMD ["node", "src/server.js"]

docker run shop-api:1.0                 # runs: node src/server.js
docker run shop-api:1.0 node -v         # runs: node -v   (CMD replaced)
docker run -it shop-api:1.0 sh          # runs: sh        (handy for poking around)`, lang: "bash" },
      { h: L("ENTRYPOINT: the fixed program", "ENTRYPOINT: โปรแกรมที่ตายตัว") },
      { p: L(
        "`ENTRYPOINT` is the program that **always** runs. Arguments from `docker run` are **appended** to it instead of replacing it. When you use both, `CMD` becomes the default arguments for the `ENTRYPOINT`. This makes an image behave like a command-line tool.",
        "`ENTRYPOINT` คือโปรแกรมที่ **รันเสมอ** argument จาก `docker run` จะถูก **ต่อท้าย** แทนที่จะมาแทนที่ ถ้าใช้ทั้งสองอย่าง `CMD` จะกลายเป็น argument เริ่มต้นของ `ENTRYPOINT` ทำให้ image ทำตัวเหมือนเครื่องมือ command line",
      )},
      { code: `# Dockerfile
ENTRYPOINT ["curl", "-s"]
CMD ["https://example.com"]

docker run my-curl                        # runs: curl -s https://example.com
docker run my-curl https://api.github.com # runs: curl -s https://api.github.com
docker run --entrypoint sh -it my-curl    # override the entrypoint itself`, lang: "bash" },
      { list: [
        L("Use only `CMD` for most apps. It's simple and easy to override for debugging.", "app ส่วนใหญ่ใช้แค่ `CMD` ก็พอ มันเรียบง่ายและ override ได้ง่ายเวลา debug"),
        L("Use `ENTRYPOINT` + `CMD` when the image wraps one tool, or when you need a startup script that runs before the main command.", "ใช้ `ENTRYPOINT` + `CMD` เมื่อ image ห่อเครื่องมือตัวเดียว หรือเมื่อต้องมี script เริ่มต้นที่รันก่อนคำสั่งหลัก"),
      ]},
      { h: L("Exec form vs shell form", "รูปแบบ exec กับรูปแบบ shell") },
      { p: L(
        "Both `CMD` and `ENTRYPOINT` can be written two ways. The **exec form** is a JSON array: `CMD [\"node\", \"server.js\"]`. Docker starts `node` directly, so `node` becomes **PID 1**, the first process in the container. The **shell form** is plain text: `CMD node server.js`. Docker actually runs `/bin/sh -c \"node server.js\"`, so the shell is PID 1 and `node` is its child.",
        "ทั้ง `CMD` และ `ENTRYPOINT` เขียนได้สองแบบ **รูปแบบ exec** เป็น JSON array: `CMD [\"node\", \"server.js\"]` Docker เริ่ม `node` โดยตรง `node` จึงเป็น **PID 1** คือ process ตัวแรกใน container ส่วน **รูปแบบ shell** เป็นข้อความธรรมดา: `CMD node server.js` ซึ่ง Docker จะรัน `/bin/sh -c \"node server.js\"` จริงๆ shell จึงเป็น PID 1 และ `node` เป็นลูกของมัน",
      )},
      { code: `exec form   CMD ["node", "server.js"]        shell form   CMD node server.js

  PID 1: node  ◀── SIGTERM                     PID 1: /bin/sh -c ...  ◀── SIGTERM
                   (app can shut down)                  └─ node          (often never hears it)`, lang: "text" },
      { p: L(
        "Why it matters: `docker stop` and Kubernetes send **SIGTERM** to PID 1 to ask for a graceful shutdown (finish current requests, close database connections). A shell usually does not pass the signal on to its child. Your app never hears it, keeps running, and is killed with SIGKILL after the timeout. Requests in progress are cut off.",
        "ทำไมถึงสำคัญ: `docker stop` และ Kubernetes ส่ง **SIGTERM** ไปที่ PID 1 เพื่อขอให้ปิดอย่างเรียบร้อย (ทำ request ที่ค้างอยู่ให้เสร็จ ปิด connection ของ database) แต่ shell ส่วนใหญ่ไม่ส่งสัญญาณต่อให้ลูก app จึงไม่ได้ยิน ทำงานต่อไป และถูก kill ด้วย SIGKILL เมื่อหมดเวลา request ที่ทำอยู่ก็ถูกตัดกลางคัน",
      )},
      { warn: L(
        "Even with the exec form, PID 1 is special in Linux: signals with no handler are ignored for it. A plain Node script that never calls `process.on(\"SIGTERM\", …)` will ignore `docker stop`, wait 10 seconds, and exit with code 137. Either handle SIGTERM in your code, or run with `docker run --init`, which adds a tiny init process as PID 1 that forwards signals properly.",
        "แม้จะใช้รูปแบบ exec แต่ PID 1 ใน Linux มีความพิเศษ คือสัญญาณที่ไม่มีตัวจัดการจะถูกเพิกเฉย script Node ธรรมดาที่ไม่เคยเรียก `process.on(\"SIGTERM\", …)` จะไม่สนใจ `docker stop` รอ 10 วินาที แล้วจบด้วย code 137 ให้จัดการ SIGTERM ในโค้ด หรือรันด้วย `docker run --init` ซึ่งเพิ่ม init process ตัวเล็กเป็น PID 1 ที่ส่งต่อสัญญาณได้ถูกต้อง",
      )},
      { code: `// server.js: shut down gracefully
const server = app.listen(3000);
process.on("SIGTERM", () => {
  console.log("SIGTERM received, closing server");
  server.close(() => process.exit(0));   // stop accepting, finish open requests
});`, lang: "js" },
      { h: L("ARG vs ENV", "ARG กับ ENV") },
      { p: L(
        "Both define variables, but they live at different times:",
        "ทั้งสองอย่างกำหนดตัวแปร แต่มีอายุคนละช่วงเวลา",
      )},
      { list: [
        L("**`ARG`** exists only **while building**. You set it with `docker build --build-arg NAME=value`. It is gone when the container runs.", "**`ARG`** มีอยู่เฉพาะ **ตอน build** ตั้งค่าด้วย `docker build --build-arg NAME=value` และหายไปเมื่อ container รัน"),
        L("**`ENV`** is stored **in the image**. It is visible during later build steps and in every running container. You can override it at run time with `docker run -e NAME=value`.", "**`ENV`** ถูกเก็บ **ไว้ใน image** มองเห็นได้ในขั้น build ถัดๆ ไป และใน container ทุกตัวที่รัน เราเขียนทับตอนรันได้ด้วย `docker run -e NAME=value`"),
      ]},
      { code: `ARG NODE_VERSION=22
FROM node:\${NODE_VERSION}-alpine      # an ARG before FROM can choose the base image

ARG APP_VERSION=dev                    # build-time only
ENV APP_VERSION=\${APP_VERSION}         # copy it into ENV so the app can read it at runtime
ENV PORT=3000`, lang: "dockerfile" },
      { code: `docker build --build-arg APP_VERSION=1.4.2 -t shop-api:1.4.2 .
docker run -e PORT=8080 -p 8080:8080 shop-api:1.4.2`, lang: "bash" },
      { warn: L(
        "Never pass passwords or tokens through `ARG` or `ENV` in a Dockerfile. Their values are recorded in the image metadata, and anyone who can pull the image can read them with `docker history` or `docker inspect`. Pass secrets at run time (`-e`, `--env-file`, Docker or Kubernetes secrets). For secrets needed during the build, use BuildKit secret mounts: `RUN --mount=type=secret,id=npmrc ...`.",
        "ห้ามส่งรหัสผ่านหรือ token ผ่าน `ARG` หรือ `ENV` ใน Dockerfile ค่าพวกนี้ถูกบันทึกใน metadata ของ image และใครก็ตามที่ pull image ได้ก็อ่านได้ด้วย `docker history` หรือ `docker inspect` ให้ส่งความลับตอนรัน (`-e`, `--env-file`, secret ของ Docker หรือ Kubernetes) ถ้าต้องใช้ความลับตอน build ให้ใช้ secret mount ของ BuildKit: `RUN --mount=type=secret,id=npmrc ...`",
      )},
      { summary: [
        L("CMD = default command, replaced by `docker run IMAGE cmd`.", "CMD = คำสั่งเริ่มต้น ถูกแทนด้วย `docker run IMAGE cmd`"),
        L("ENTRYPOINT = fixed program; run arguments are appended; CMD gives default args.", "ENTRYPOINT = โปรแกรมตายตัว argument ตอนรันถูกต่อท้าย และ CMD ให้ argument เริ่มต้น"),
        L("Use the exec form `[\"…\"]` so your app is PID 1 and receives SIGTERM; handle it or use `--init`.", "ใช้รูปแบบ exec `[\"…\"]` เพื่อให้ app เป็น PID 1 และได้รับ SIGTERM แล้วจัดการมันหรือใช้ `--init`"),
        L("ARG = build time only; ENV = in the image and at runtime. No secrets in either.", "ARG = ตอน build เท่านั้น, ENV = อยู่ใน image และตอนรัน และห้ามใส่ความลับในทั้งสองอย่าง"),
      ]},
    ],
  },
  {
    section: BUILD,
    title: L("Multi-stage builds", "Multi-stage build"),
    blocks: [
      { p: L(
        "To **build** an app you often need heavy tools: a compiler, a package manager, dev dependencies such as TypeScript or test frameworks. To **run** it, you only need the build output and a runtime. If you ship the build tools to production, the image becomes huge (often over 1 GB), slow to pull, and full of software that attackers could use. A **multi-stage build** keeps the tools out of the final image.",
        "การ **build** app มักต้องใช้เครื่องมือหนักๆ เช่น compiler, package manager, dev dependency อย่าง TypeScript หรือ framework สำหรับเทสต์ แต่การ **รัน** ต้องการแค่ผลลัพธ์ของการ build กับ runtime ถ้าส่งเครื่องมือ build ไปที่ production image จะใหญ่มาก (มักเกิน 1 GB) pull ช้า และเต็มไปด้วยซอฟต์แวร์ที่ผู้โจมตีอาจใช้ประโยชน์ได้ **multi-stage build** กันเครื่องมือพวกนี้ออกจาก image สุดท้าย",
      )},
      { h: L("How it works", "ทำงานอย่างไร") },
      { p: L(
        "A Dockerfile can contain several `FROM` lines. Each `FROM` starts a new, empty **stage**, and `AS name` gives it a name. Later stages can copy files out of earlier ones with `COPY --from=name`. Only the **last** stage becomes the image you tag and ship. Everything else is thrown away (but kept in the build cache for next time).",
        "Dockerfile มีบรรทัด `FROM` หลายบรรทัดได้ แต่ละ `FROM` เริ่ม **stage** ใหม่ที่ว่างเปล่า และ `AS name` ตั้งชื่อให้มัน stage หลังๆ copy ไฟล์ออกมาจาก stage ก่อนหน้าได้ด้วย `COPY --from=name` มีแค่ stage **สุดท้าย** ที่กลายเป็น image ที่เราตั้ง tag และส่งออกไป ที่เหลือถูกทิ้ง (แต่ยังเก็บใน build cache สำหรับครั้งหน้า)",
      )},
      { code: `stage "build"  (node:22, dev deps, TypeScript, ~1.1 GB)
   │  npm ci  →  npm run build  →  /app/dist
   │
   │  COPY --from=build /app/dist ./dist      (only the output crosses over)
   ▼
stage "runtime" (node:22-alpine, prod deps, ~150 MB)  ──▶  final image`, lang: "text" },
      { h: L("Example 1: a TypeScript Node API", "ตัวอย่างที่ 1: API ที่เขียนด้วย TypeScript บน Node") },
      { code: `# ---- stage 1: build ----
FROM node:22-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci                          # includes dev deps (typescript)
COPY . .
RUN npm run build                   # compiles src/ to dist/

# ---- stage 2: runtime ----
FROM node:22-alpine AS runtime
WORKDIR /app
ENV NODE_ENV=production
COPY package*.json ./
RUN npm ci --omit=dev               # production deps only
COPY --from=build /app/dist ./dist  # only the compiled output
USER node
EXPOSE 3000
CMD ["node", "dist/server.js"]`, lang: "dockerfile" },
      { p: L(
        "Step by step: stage `build` installs everything and compiles TypeScript into `dist/`. Stage `runtime` starts fresh from the same small base, installs only production dependencies, and copies just `dist/` from the build stage. TypeScript, test tools and the source `.ts` files never reach the final image.",
        "ทีละขั้น: stage `build` ติดตั้งทุกอย่างและ compile TypeScript ไปเป็น `dist/` จากนั้น stage `runtime` เริ่มใหม่จาก base ตัวเล็กตัวเดิม ติดตั้งแค่ production dependency แล้ว copy แค่ `dist/` มาจาก stage build ตัว TypeScript, เครื่องมือเทสต์ และไฟล์ `.ts` ไม่ได้ไปถึง image สุดท้ายเลย",
      )},
      { h: L("Example 2: a Java Spring Boot app", "ตัวอย่างที่ 2: app Java Spring Boot") },
      { code: `FROM maven:3.9-eclipse-temurin-21 AS build
WORKDIR /src
COPY pom.xml .
RUN mvn -q dependency:go-offline      # cached unless pom.xml changes
COPY src ./src
RUN mvn -q package -DskipTests

FROM eclipse-temurin:21-jre-alpine
WORKDIR /app
COPY --from=build /src/target/*.jar app.jar
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]`, lang: "dockerfile" },
      { p: L(
        "The final image has a JRE (Java runtime, without the compiler) and one JAR. Maven, the JDK, the source and the downloaded Maven plugins all stay in the discarded build stage.",
        "image สุดท้ายมี JRE (Java runtime ที่ไม่มี compiler) กับ JAR หนึ่งไฟล์ ส่วน Maven, JDK, source และ plugin ของ Maven ที่ดาวน์โหลดมาอยู่ใน stage build ที่ถูกทิ้งไปทั้งหมด",
      )},
      { h: L("Example 3: Go and a static binary", "ตัวอย่างที่ 3: Go กับ binary แบบ static") },
      { p: L(
        "Go can compile to one self-contained binary. The final stage can then be `scratch` (a completely empty image) or `distroless` (a minimal image with no shell and no package manager). The result is often under 20 MB.",
        "Go compile ออกมาเป็น binary ไฟล์เดียวที่ไม่ต้องพึ่งอะไรได้ stage สุดท้ายจึงใช้ `scratch` (image ที่ว่างเปล่าทั้งหมด) หรือ `distroless` (image ขนาดเล็กที่สุดที่ไม่มี shell และไม่มี package manager) ได้ ผลลัพธ์มักเล็กกว่า 20 MB",
      )},
      { code: `FROM golang:1.23 AS build
WORKDIR /src
COPY go.mod go.sum ./
RUN go mod download
COPY . .
RUN CGO_ENABLED=0 go build -o /out/api ./cmd/api

FROM gcr.io/distroless/static-debian12:nonroot
COPY --from=build /out/api /api
ENTRYPOINT ["/api"]`, lang: "dockerfile" },
      { h: L("Example 4: a frontend served by nginx", "ตัวอย่างที่ 4: frontend ที่เสิร์ฟด้วย nginx") },
      { code: `FROM node:22-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build                      # creates static files in /app/dist

FROM nginx:1.27-alpine
COPY --from=build /app/dist /usr/share/nginx/html`, lang: "dockerfile" },
      { h: L("Comparing the result", "เปรียบเทียบผลลัพธ์") },
      { code: `$ docker images shop-api
REPOSITORY   TAG            SIZE
shop-api     single-stage   1.12GB     # node:22 + dev deps + source
shop-api     multi-stage    158MB      # node:22-alpine + prod deps + dist/`, lang: "bash" },
      { h: L("Build a specific stage", "build เฉพาะ stage ที่ต้องการ") },
      { p: L(
        "`--target` stops the build at a named stage. This is useful for running tests in CI with all the dev tools, or for debugging what the build stage produced.",
        "`--target` หยุดการ build ที่ stage ที่ระบุชื่อ มีประโยชน์สำหรับรันเทสต์ใน CI ที่ต้องใช้เครื่องมือ dev ทั้งหมด หรือ debug ว่า stage build สร้างอะไรออกมา",
      )},
      { code: `docker build --target build -t shop-api:build .
docker run --rm shop-api:build npm test
docker build -t shop-api:1.0 .                    # full build, final stage
docker tag shop-api:1.0 ghcr.io/me/shop-api:1.0    # name it for a registry
docker push ghcr.io/me/shop-api:1.0`, lang: "bash" },
      { warn: L(
        "A common mistake: `COPY --from=build /app/dist ./dist` fails with \"not found\" because the build stage wrote its output to a different folder, such as `/app/build`. Check the path by running `docker build --target build -t tmp .` then `docker run --rm tmp ls /app`.",
        "ข้อผิดพลาดที่พบบ่อย: `COPY --from=build /app/dist ./dist` ล้มเหลวด้วย \"not found\" เพราะ stage build เขียนผลลัพธ์ไว้ที่ folder อื่น เช่น `/app/build` ให้ตรวจ path โดยรัน `docker build --target build -t tmp .` แล้วตามด้วย `docker run --rm tmp ls /app`",
      )},
      { summary: [
        L("Several `FROM`s = several stages; only the last stage ships.", "หลาย `FROM` = หลาย stage และมีแค่ stage สุดท้ายที่ถูกส่งออกไป"),
        L("`COPY --from=<stage>` brings only the build output across.", "`COPY --from=<stage>` นำมาแค่ผลลัพธ์ของการ build"),
        L("Build with full tools; run with a slim runtime, distroless or scratch.", "build ด้วยเครื่องมือครบชุด แล้วรันด้วย runtime ขนาดเล็ก, distroless หรือ scratch"),
        L("`--target` builds an intermediate stage, for tests or debugging.", "`--target` build stage ระหว่างทาง สำหรับเทสต์หรือ debug"),
      ]},
    ],
  },
  {
    section: BUILD,
    title: L("Small and secure images", "Image ที่เล็กและปลอดภัย"),
    blocks: [
      { p: L(
        "An image that works is not automatically a good production image. Smaller images pull faster, start faster on new servers and contain fewer programs with known vulnerabilities. Secure images make it harder for an attacker who finds a bug in your app to do further damage. This lesson is a checklist you can apply to any Dockerfile.",
        "image ที่ทำงานได้ไม่ได้แปลว่าเป็น image ที่ดีสำหรับ production เสมอไป image ที่เล็กกว่า pull ได้เร็วกว่า เริ่มบน server ใหม่ได้เร็วกว่า และมีโปรแกรมที่มีช่องโหว่ที่รู้กันน้อยกว่า image ที่ปลอดภัยทำให้ผู้โจมตีที่เจอบั๊กใน app ของเราสร้างความเสียหายต่อได้ยากขึ้น บทนี้เป็น checklist ที่ใช้กับ Dockerfile ไหนก็ได้",
      )},
      { h: L("1. Choose a small base image", "1. เลือก base image ที่เล็ก") },
      { list: [
        L("**Full** (`node:22`, `python:3.13`): Debian with many tools. Around 1 GB. Easy to debug, but large.", "**Full** (`node:22`, `python:3.13`): Debian พร้อมเครื่องมือมากมาย ประมาณ 1 GB debug ง่ายแต่ใหญ่"),
        L("**Slim** (`node:22-slim`, `python:3.13-slim`): Debian with only the essentials. A good default.", "**Slim** (`node:22-slim`, `python:3.13-slim`): Debian ที่มีแค่สิ่งจำเป็น เป็นตัวเลือกเริ่มต้นที่ดี"),
        L("**Alpine** (`node:22-alpine`): very small. It uses the musl C library instead of glibc, so a few native libraries behave differently or need extra packages.", "**Alpine** (`node:22-alpine`): เล็กมาก ใช้ C library ชื่อ musl แทน glibc จึงมี native library บางตัวที่ทำงานต่างไปหรือต้องติดตั้ง package เพิ่ม"),
        L("**Distroless / scratch:** only your app and its runtime, no shell at all. Smallest and safest, but you can't `exec sh` into it.", "**Distroless / scratch:** มีแค่ app กับ runtime ไม่มี shell เลย เล็กและปลอดภัยที่สุด แต่ `exec sh` เข้าไปไม่ได้"),
      ]},
      { h: L("2. Pin versions", "2. ระบุเวอร์ชันให้ชัด") },
      { p: L(
        "Pin the base image to at least a major version (`node:22-alpine`), and lock your app's dependencies with a lock file (`package-lock.json`, `poetry.lock`). For fully reproducible builds, pin the base image by digest. Tools like Dependabot or Renovate can update the digest for you.",
        "ระบุ base image อย่างน้อยถึง major version (`node:22-alpine`) และล็อก dependency ของ app ด้วย lock file (`package-lock.json`, `poetry.lock`) ถ้าต้องการ build ที่ได้ผลเหมือนเดิมทุกครั้ง ให้ระบุ base image ด้วย digest เครื่องมืออย่าง Dependabot หรือ Renovate ช่วยอัปเดต digest ให้ได้",
      )},
      { code: `FROM node:22-alpine@sha256:<digest-from-docker-hub>`, lang: "dockerfile" },
      { h: L("3. Don't run as root", "3. อย่ารันด้วย root") },
      { p: L(
        "By default, processes in a container run as **root** (user ID 0). If an attacker exploits your app, they are root inside the container, which makes escaping to the host or tampering with files much easier. Switch to a normal user with `USER`. Official Node images include a `node` user; for other bases, create one.",
        "โดยค่าเริ่มต้น process ใน container รันด้วย **root** (user ID 0) ถ้าผู้โจมตีเจาะ app ได้ เขาจะเป็น root ใน container ทำให้หนีออกไปที่ host หรือแก้ไฟล์ต่างๆ ได้ง่ายขึ้นมาก ให้เปลี่ยนไปใช้ user ธรรมดาด้วย `USER` image ทางการของ Node มี user `node` อยู่แล้ว ส่วน base อื่นให้สร้างเอง",
      )},
      { code: `# Debian/Ubuntu based
RUN groupadd --system app && useradd --system --gid app app
# Alpine based
RUN addgroup -S app && adduser -S -G app app

COPY --chown=app:app . /app      # files owned by the app user
USER app`, lang: "dockerfile" },
      { warn: L(
        "After `USER node`, the process can't write to folders owned by root. If your app writes uploads or cache files to `/app/tmp`, create that folder and `chown` it **before** switching user, or the app crashes with `EACCES: permission denied`.",
        "หลัง `USER node` process จะเขียนลง folder ที่ root เป็นเจ้าของไม่ได้ ถ้า app เขียนไฟล์ที่อัปโหลดหรือไฟล์ cache ไปที่ `/app/tmp` ให้สร้าง folder นั้นและ `chown` **ก่อน** เปลี่ยน user ไม่งั้น app จะ crash ด้วย `EACCES: permission denied`",
      )},
      { h: L("4. Keep secrets out of the image", "4. อย่าให้ความลับอยู่ใน image") },
      { p: L(
        "Every layer is kept forever in the image. If you `COPY .env` and then `RUN rm .env`, the file is still inside the earlier layer, and anyone can extract it. Use `.dockerignore` to exclude secret files, and pass secrets at run time as environment variables or mounted files.",
        "ทุก layer ถูกเก็บไว้ใน image ตลอดไป ถ้า `COPY .env` แล้วตามด้วย `RUN rm .env` ไฟล์นั้นยังอยู่ใน layer ก่อนหน้า และใครก็ดึงออกมาได้ ให้ใช้ `.dockerignore` ตัดไฟล์ความลับออก และส่งความลับตอนรันเป็น environment variable หรือไฟล์ที่ mount เข้าไป",
      )},
      { h: L("5. Add a HEALTHCHECK", "5. เพิ่ม HEALTHCHECK") },
      { p: L(
        "A running process is not always a working app. It could be stuck in a deadlock or unable to reach its database. A `HEALTHCHECK` tells Docker how to test the app. Docker runs the command periodically and marks the container `healthy` or `unhealthy`, which you can see in `docker ps`. Compose uses this for `depends_on` conditions. (Kubernetes ignores `HEALTHCHECK` and uses its own probes instead.)",
        "process ที่รันอยู่ไม่ได้แปลว่า app ทำงานได้เสมอ มันอาจติด deadlock หรือเชื่อมต่อ database ไม่ได้ `HEALTHCHECK` บอก Docker ว่าจะทดสอบ app อย่างไร Docker จะรันคำสั่งนั้นเป็นระยะแล้วตั้งสถานะ container เป็น `healthy` หรือ `unhealthy` ซึ่งดูได้ใน `docker ps` Compose ใช้ค่านี้กับเงื่อนไข `depends_on` (Kubernetes ไม่สนใจ `HEALTHCHECK` และใช้ probe ของตัวเองแทน)",
      )},
      { code: `HEALTHCHECK --interval=10s --timeout=3s --start-period=20s --retries=3 \\
  CMD wget -qO- http://localhost:3000/health || exit 1`, lang: "dockerfile" },
      { code: `$ docker ps
CONTAINER ID   IMAGE          STATUS                    NAMES
a1b2c3d4e5f6   shop-api:1.0   Up 2 minutes (healthy)    api`, lang: "bash" },
      { tip: L(
        "The check runs **inside** the container, so the tool must exist in the image. Alpine images have `wget` but not `curl`. Distroless images have neither; there you can write a tiny health-check mode into your own binary.",
        "การตรวจรัน **ข้างใน** container เครื่องมือที่ใช้จึงต้องมีอยู่ใน image image ของ Alpine มี `wget` แต่ไม่มี `curl` ส่วน distroless ไม่มีทั้งสองอย่าง กรณีนั้นให้เขียนโหมดตรวจสุขภาพเล็กๆ ไว้ใน binary ของเราเอง",
      )},
      { h: L("6. Scan for vulnerabilities", "6. สแกนหาช่องโหว่") },
      { p: L(
        "Scanners compare the packages in your image against databases of known vulnerabilities (CVEs). Popular ones are Trivy, Grype and Docker Scout. Run one in CI so you notice when a base image needs updating.",
        "ตัวสแกนเทียบ package ใน image ของเรากับฐานข้อมูลช่องโหว่ที่รู้กัน (CVE) ตัวที่นิยมคือ Trivy, Grype และ Docker Scout ให้รันใน CI เพื่อจะได้รู้เมื่อ base image ต้องอัปเดต",
      )},
      { code: `trivy image shop-api:1.0`, lang: "bash" },
      { h: L("The checklist applied", "ใช้ checklist ครบทุกข้อ") },
      { code: `FROM node:22-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:22-alpine
WORKDIR /app
ENV NODE_ENV=production
COPY package*.json ./
RUN npm ci --omit=dev && npm cache clean --force
COPY --from=build --chown=node:node /app/dist ./dist
USER node
EXPOSE 3000
HEALTHCHECK --interval=10s --timeout=3s CMD wget -qO- http://localhost:3000/health || exit 1
CMD ["node", "dist/server.js"]`, lang: "dockerfile" },
      { summary: [
        L("Prefer slim, alpine or distroless bases over full images.", "เลือก base แบบ slim, alpine หรือ distroless แทน image แบบเต็ม"),
        L("Pin base image versions (or digests) and lock dependencies.", "ระบุเวอร์ชัน (หรือ digest) ของ base image และล็อก dependency"),
        L("Run as a non-root `USER`; fix folder ownership first.", "รันด้วย `USER` ที่ไม่ใช่ root และจัดการเจ้าของ folder ก่อน"),
        L("Secrets never go into layers; HEALTHCHECK reports real health; scan in CI.", "ความลับต้องไม่อยู่ใน layer, HEALTHCHECK บอกสุขภาพจริง และสแกนใน CI"),
      ]},
    ],
  },
  {
    section: DATA,
    title: L("Volumes & bind mounts", "Volume และ bind mount"),
    blocks: [
      { p: L(
        "Containers are meant to be **disposable**. You delete and recreate them when you deploy a new version, change a setting or recover from a crash. That's great for apps, but a problem for data. Where do your database files go so they survive? This lesson explains the three ways to store data outside a container's writable layer.",
        "container ถูกออกแบบให้ **ใช้แล้วทิ้ง** เราลบและสร้างใหม่ตอน deploy เวอร์ชันใหม่ เปลี่ยนค่าตั้งค่า หรือกู้คืนจากการ crash ซึ่งดีสำหรับ app แต่เป็นปัญหากับข้อมูล ไฟล์ database ต้องไปอยู่ที่ไหนถึงจะไม่หาย? บทนี้อธิบายสามวิธีในการเก็บข้อมูลไว้นอก layer ที่เขียนได้ของ container",
      )},
      { h: L("See the problem first", "ดูปัญหาก่อน") },
      { code: `$ docker run -d --name db -e POSTGRES_PASSWORD=secret postgres:17
$ docker exec -it db psql -U postgres -c "CREATE TABLE notes (t text);"
CREATE TABLE
$ docker rm -f db                        # delete the container
$ docker run -d --name db -e POSTGRES_PASSWORD=secret postgres:17
$ docker exec -it db psql -U postgres -c "SELECT * FROM notes;"
ERROR:  relation "notes" does not exist   # the table is gone`, lang: "bash" },
      { p: L(
        "The table lived in the first container's writable layer, which was deleted with it. We need storage whose life is **separate** from the container's life.",
        "ตารางอยู่ใน layer ที่เขียนได้ของ container ตัวแรก ซึ่งถูกลบไปพร้อมกัน เราต้องการที่เก็บข้อมูลที่มีอายุ **แยก** จากอายุของ container",
      )},
      { h: L("Three kinds of mounts", "mount สามแบบ") },
      { code: `            host machine                         container
┌───────────────────────────────┐        ┌──────────────────────────┐
│ Docker-managed area           │        │                          │
│   volume "pgdata"  ───────────┼───────▶│ /var/lib/postgresql/data │  named volume
│                               │        │                          │
│ ~/projects/shop-api  ─────────┼───────▶│ /app                     │  bind mount
│                               │        │                          │
│ (memory only)  ───────────────┼───────▶│ /tmp/cache               │  tmpfs
└───────────────────────────────┘        └──────────────────────────┘`, lang: "text" },
      { list: [
        L("**Named volume:** storage created and managed by Docker. You refer to it by name. Best for database data and anything the app owns.", "**Named volume:** ที่เก็บข้อมูลที่ Docker สร้างและจัดการให้ อ้างถึงด้วยชื่อ เหมาะที่สุดกับข้อมูลของ database และอะไรก็ตามที่ app เป็นเจ้าของ"),
        L("**Bind mount:** a specific folder or file from your machine, mapped into the container. Both sides see the same files live. Best for development.", "**Bind mount:** folder หรือไฟล์ที่ระบุจากเครื่องของเรา ถูกจับคู่เข้าไปใน container ทั้งสองฝั่งเห็นไฟล์เดียวกันแบบสดๆ เหมาะกับการพัฒนา"),
        L("**tmpfs:** stored in memory only, gone when the container stops. For scratch files that must never touch disk.", "**tmpfs:** เก็บใน memory เท่านั้น หายไปเมื่อ container หยุด ใช้กับไฟล์ชั่วคราวที่ต้องไม่ลง disk"),
      ]},
      { h: L("Named volumes", "Named volume") },
      { code: `$ docker volume create pgdata
$ docker run -d --name db \\
    -e POSTGRES_PASSWORD=secret \\
    -v pgdata:/var/lib/postgresql/data \\
    postgres:17
# ... create a table, then:
$ docker rm -f db
$ docker run -d --name db -e POSTGRES_PASSWORD=secret \\
    -v pgdata:/var/lib/postgresql/data postgres:17
# the table is still there

$ docker volume ls
DRIVER    VOLUME NAME
local     pgdata
$ docker volume inspect pgdata      # shows where Docker keeps it on the host`, lang: "bash" },
      { p: L(
        "The syntax `-v pgdata:/var/lib/postgresql/data` reads as **volume-name:path-in-container**. If the volume doesn't exist yet, Docker creates it. A new, empty volume is first filled with whatever the image already has at that path, which is handy for some images.",
        "รูปแบบ `-v pgdata:/var/lib/postgresql/data` อ่านว่า **ชื่อ-volume:path-ใน-container** ถ้ายังไม่มี volume นั้น Docker จะสร้างให้ volume ใหม่ที่ว่างอยู่จะถูกเติมด้วยไฟล์ที่ image มีอยู่แล้วที่ path นั้นก่อน ซึ่งสะดวกสำหรับบาง image",
      )},
      { tip: L(
        "How do you know which path to mount? Read the image's page on Docker Hub. Postgres stores data in `/var/lib/postgresql/data`, MySQL in `/var/lib/mysql`, Redis in `/data`, MongoDB in `/data/db`.",
        "จะรู้ได้อย่างไรว่าต้อง mount path ไหน? ให้อ่านหน้าของ image บน Docker Hub Postgres เก็บข้อมูลที่ `/var/lib/postgresql/data`, MySQL ที่ `/var/lib/mysql`, Redis ที่ `/data` และ MongoDB ที่ `/data/db`",
      )},
      { h: L("Bind mounts for development", "Bind mount สำหรับการพัฒนา") },
      { p: L(
        "With a bind mount, the left side is a **path** on your machine instead of a volume name. Docker tells them apart by the slash: `pgdata:/x` is a volume, `./src:/x` or `$PWD:/x` is a bind mount. Edit a file in your editor, and the container sees the change instantly. Combined with a file watcher like `nodemon` or `node --watch`, you get hot reload inside a container.",
        "สำหรับ bind mount ฝั่งซ้ายเป็น **path** บนเครื่องเราแทนชื่อ volume Docker แยกความต่างด้วยเครื่องหมาย slash: `pgdata:/x` เป็น volume ส่วน `./src:/x` หรือ `$PWD:/x` เป็น bind mount แก้ไฟล์ใน editor แล้ว container เห็นการเปลี่ยนแปลงทันที ถ้าใช้คู่กับตัวเฝ้าไฟล์อย่าง `nodemon` หรือ `node --watch` จะได้ hot reload ภายใน container",
      )},
      { code: `docker run --rm -it -p 3000:3000 \\
  -v "$PWD":/app \\
  -w /app \\
  node:22-alpine node --watch src/server.js

# read-only bind mount for a config file
docker run -d -v "$PWD/nginx.conf":/etc/nginx/nginx.conf:ro -p 8080:80 nginx:1.27`, lang: "bash" },
      { p: L(
        "`-w /app` sets the working directory. `:ro` at the end makes the mount **read-only** inside the container, a good habit for config files.",
        "`-w /app` ตั้ง working directory ส่วน `:ro` ต่อท้ายทำให้ mount เป็น **อ่านอย่างเดียว** ใน container เป็นนิสัยที่ดีสำหรับไฟล์ config",
      )},
      { warn: L(
        "A bind mount **hides** whatever the image had at that path. If your image ran `npm ci` into `/app/node_modules` and you bind-mount your project over `/app`, the container now sees your laptop's `node_modules` (or none). Native modules built for macOS then crash on Linux. A common fix is an extra anonymous volume for that folder: `-v /app/node_modules`.",
        "bind mount จะ **บัง** สิ่งที่ image มีอยู่ที่ path นั้น ถ้า image รัน `npm ci` ไว้ที่ `/app/node_modules` แล้วเรา bind mount โปรเจกต์ทับ `/app` ตอนนี้ container จะเห็น `node_modules` ของ laptop เรา (หรือไม่มีเลย) native module ที่ build มาสำหรับ macOS จะ crash บน Linux วิธีแก้ที่นิยมคือเพิ่ม volume ไม่มีชื่อสำหรับ folder นั้น: `-v /app/node_modules`",
      )},
      { h: L("The --mount syntax", "รูปแบบ --mount") },
      { p: L(
        "`-v` is short but packs everything into one string. `--mount` is longer and more explicit. Both do the same thing.",
        "`-v` สั้นแต่อัดทุกอย่างไว้ใน string เดียว ส่วน `--mount` ยาวกว่าแต่ชัดเจนกว่า ทั้งสองทำงานเหมือนกัน",
      )},
      { code: `--mount type=volume,source=pgdata,target=/var/lib/postgresql/data
--mount type=bind,source="$PWD",target=/app,readonly
--mount type=tmpfs,target=/tmp/cache`, lang: "bash" },
      { h: L("Backing up a volume", "การสำรองข้อมูล volume") },
      { p: L(
        "A volume is just files, so you can back it up with a throwaway container that mounts the volume and a host folder, then runs `tar`.",
        "volume เป็นแค่ไฟล์ จึงสำรองได้ด้วย container ชั่วคราวที่ mount ทั้ง volume และ folder บน host แล้วรัน `tar`",
      )},
      { code: `docker run --rm -v pgdata:/data -v "$PWD":/backup alpine:3.20 \\
  tar czf /backup/pgdata.tgz -C /data .`, lang: "bash" },
      { tip: L(
        "For databases, a logical dump (`pg_dump`, `mysqldump`) is safer than copying files while the database is running.",
        "สำหรับ database การ dump เชิงตรรกะ (`pg_dump`, `mysqldump`) ปลอดภัยกว่าการ copy ไฟล์ระหว่างที่ database กำลังรัน",
      )},
      { summary: [
        L("A container's writable layer dies with the container.", "layer ที่เขียนได้ของ container ตายไปพร้อมกับ container"),
        L("Named volume `name:/path` for data; bind mount `./dir:/path` for dev; tmpfs for memory-only.", "named volume `name:/path` สำหรับข้อมูล, bind mount `./dir:/path` สำหรับ dev, tmpfs สำหรับเก็บใน memory อย่างเดียว"),
        L("Bind mounts hide the image's files at that path; use `:ro` for config.", "bind mount บังไฟล์ของ image ที่ path นั้น และใช้ `:ro` กับไฟล์ config"),
        L("`docker volume ls / inspect / rm` manage volumes.", "`docker volume ls / inspect / rm` ใช้จัดการ volume"),
      ]},
    ],
  },
  {
    section: DATA,
    title: L("Networking & port publishing", "Network และการเปิด port"),
    blocks: [
      { p: L(
        "Networking causes more Docker confusion than anything else. \"My API can't reach the database\" and \"I can't open the app in my browser\" are the two classic questions. Both have simple answers once you know how containers see the network. This lesson builds that picture step by step.",
        "เรื่อง network ทำให้งงกับ Docker มากกว่าเรื่องอื่น \"API ของผมเชื่อม database ไม่ได้\" และ \"เปิด app ใน browser ไม่ได้\" คือสองคำถามคลาสสิก ทั้งคู่มีคำตอบง่ายๆ เมื่อรู้ว่า container มองเห็น network อย่างไร บทนี้สร้างภาพนั้นทีละขั้น",
      )},
      { h: L("Every container has its own network", "container ทุกตัวมี network ของตัวเอง") },
      { p: L(
        "Thanks to network namespaces, each container has its own network interfaces, its own IP address and its own `localhost`. Inside a container, `localhost` (127.0.0.1) means **that container only**. It is not your laptop, and it is not any other container.",
        "ด้วย network namespace container แต่ละตัวมี network interface, IP address และ `localhost` เป็นของตัวเอง ภายใน container `localhost` (127.0.0.1) หมายถึง **container ตัวนั้นเท่านั้น** ไม่ใช่ laptop ของเรา และไม่ใช่ container ตัวอื่น",
      )},
      { code: `             your laptop (host)
   browser ── localhost:8080 ──┐
                               │ -p 8080:3000 (port publishing)
   ┌───────────── Docker network "shop" ──────────────┐
   │  ┌───────────────┐            ┌───────────────┐  │
   │  │ api           │ ── db:5432 ▶│ db            │  │
   │  │ 172.18.0.3    │            │ 172.18.0.2    │  │
   │  │ listens :3000 │            │ listens :5432 │  │
   │  └───────────────┘            └───────────────┘  │
   └──────────────────────────────────────────────────┘`, lang: "text" },
      { h: L("Port publishing: from the host into a container", "การเปิด port: จาก host เข้าไปใน container") },
      { p: L(
        "By default, nothing outside Docker can reach a container's ports. `-p HOST:CONTAINER` creates a forwarding rule on the host. You can publish many ports, choose a different host port, or bind to one host interface only.",
        "โดยค่าเริ่มต้น สิ่งที่อยู่นอก Docker เข้าถึง port ของ container ไม่ได้ `-p HOST:CONTAINER` สร้างกฎส่งต่อบน host เราเปิดได้หลาย port เลือก port ของ host ให้ต่างออกไป หรือ bind เฉพาะ interface เดียวของ host ก็ได้",
      )},
      { code: `docker run -p 8080:80 nginx:1.27              # host 8080 -> container 80
docker run -p 127.0.0.1:5432:5432 postgres:17   # only reachable from this machine
docker run -p 3000 shop-api:1.0                 # random free host port
docker port <container>                         # see the mapping
3000/tcp -> 0.0.0.0:55012`, lang: "bash" },
      { warn: L(
        "`-p 5432:5432` publishes on **all** interfaces (`0.0.0.0`), so on a server with a public IP, your database is open to the internet. Docker's rules also bypass some host firewalls such as `ufw`. For databases, publish only to `127.0.0.1`, or don't publish at all and let other containers reach it over a Docker network.",
        "`-p 5432:5432` เปิดบน **ทุก** interface (`0.0.0.0`) ถ้าอยู่บน server ที่มี IP สาธารณะ database ของเราก็เปิดให้ทั้งอินเทอร์เน็ต กฎของ Docker ยังข้าม firewall บางตัวของ host เช่น `ufw` ด้วย สำหรับ database ให้เปิดแค่ `127.0.0.1` หรือไม่เปิดเลย แล้วให้ container อื่นเข้าถึงผ่าน Docker network",
      )},
      { h: L("Listen on 0.0.0.0 inside the container", "ฟังที่ 0.0.0.0 ภายใน container") },
      { p: L(
        "A classic bug: the port is published, but the browser shows \"connection reset\". The cause is the app listening on `127.0.0.1` inside the container. Traffic forwarded from the host arrives on the container's network interface, not on its loopback, so the app never sees it. Make servers listen on `0.0.0.0` (all interfaces).",
        "บั๊กคลาสสิก: เปิด port แล้วแต่ browser ขึ้น \"connection reset\" สาเหตุคือ app ฟังที่ `127.0.0.1` ภายใน container traffic ที่ส่งต่อมาจาก host มาถึงที่ network interface ของ container ไม่ใช่ loopback app จึงไม่เห็นมัน ให้ server ฟังที่ `0.0.0.0` (ทุก interface)",
      )},
      { code: `app.listen(3000, "0.0.0.0")                  # Node / Express
uvicorn main:app --host 0.0.0.0 --port 8000  # Python / FastAPI
npm run dev -- --host 0.0.0.0                # Vite dev server`, lang: "bash" },
      { h: L("Container to container: user-defined networks", "container คุยกับ container: network ที่สร้างเอง") },
      { p: L(
        "Containers on the default `bridge` network can only reach each other by IP, and IPs change every time a container is recreated. Create your own network instead. Docker runs an embedded **DNS server** on user-defined networks, so containers find each other **by name**.",
        "container ใน network `bridge` ที่เป็นค่าเริ่มต้นเรียกกันได้ด้วย IP เท่านั้น และ IP เปลี่ยนทุกครั้งที่สร้าง container ใหม่ ให้สร้าง network ของเราเองแทน Docker รัน **DNS server** ไว้ใน network ที่สร้างเอง container จึงหากันเจอ **ด้วยชื่อ**",
      )},
      { code: `$ docker network create shop
$ docker run -d --name db --network shop -e POSTGRES_PASSWORD=secret postgres:17
$ docker run -d --name api --network shop -p 3000:3000 \\
    -e DATABASE_URL=postgres://postgres:secret@db:5432/postgres shop-api:1.0

$ docker run --rm --network shop alpine:3.20 nslookup db
Name:   db
Address: 172.18.0.2`, lang: "bash" },
      { p: L(
        "Notice two things. The API connects to host `db` on port **5432**, the container's own port, not a published one. And we didn't publish the database's port at all, because only the API needs to reach it. Published ports are only for traffic from **outside** Docker.",
        "สังเกตสองอย่าง API เชื่อมไปที่ host `db` port **5432** ซึ่งเป็น port ของ container เอง ไม่ใช่ port ที่เปิดออกมา และเราไม่ได้เปิด port ของ database เลย เพราะมีแค่ API ที่ต้องเข้าถึง port ที่เปิดออกมาใช้กับ traffic จาก **นอก** Docker เท่านั้น",
      )},
      { h: L("Reaching your laptop from a container", "เข้าถึง laptop จาก container") },
      { p: L(
        "Sometimes the database runs on your laptop, not in Docker. Inside a container, `localhost` won't reach it. On Docker Desktop and OrbStack, the special name `host.docker.internal` points at the host. On Linux, add `--add-host=host.docker.internal:host-gateway` to get the same name.",
        "บางครั้ง database รันอยู่บน laptop ไม่ได้อยู่ใน Docker ภายใน container `localhost` จะไปไม่ถึง บน Docker Desktop และ OrbStack มีชื่อพิเศษ `host.docker.internal` ที่ชี้ไปที่ host บน Linux ให้เพิ่ม `--add-host=host.docker.internal:host-gateway` เพื่อให้ใช้ชื่อเดียวกันได้",
      )},
      { h: L("Network drivers in brief", "network driver แบบสั้นๆ") },
      { list: [
        L("**bridge** (default): a private network on one host. User-defined bridges add DNS by name.", "**bridge** (ค่าเริ่มต้น): network ส่วนตัวบน host เดียว bridge ที่สร้างเองมี DNS ให้เรียกด้วยชื่อ"),
        L("**host:** the container shares the host's network directly, no isolation and no `-p` needed. Linux only in practice.", "**host:** container ใช้ network ของ host โดยตรง ไม่มีการแยก และไม่ต้องใช้ `-p` ในทางปฏิบัติใช้ได้บน Linux"),
        L("**none:** no network at all.", "**none:** ไม่มี network เลย"),
      ]},
      { summary: [
        L("`localhost` inside a container is that container only.", "`localhost` ภายใน container คือ container ตัวนั้นเท่านั้น"),
        L("`-p host:container` lets outside traffic in; apps must listen on 0.0.0.0.", "`-p host:container` ให้ traffic จากข้างนอกเข้ามาได้ และ app ต้องฟังที่ 0.0.0.0"),
        L("On a user-defined network, containers reach each other by name on the container port.", "ใน network ที่สร้างเอง container เรียกกันด้วยชื่อและใช้ port ของ container"),
        L("Don't publish database ports publicly; `host.docker.internal` reaches the host.", "อย่าเปิด port ของ database สู่สาธารณะ และ `host.docker.internal` ใช้เข้าถึง host"),
      ]},
    ],
  },
  {
    section: DATA,
    title: L("Environment variables & configuration", "Environment variable และการตั้งค่า"),
    blocks: [
      { p: L(
        "You should build an image **once** and run the same image in development, staging and production. Only the configuration changes: the database URL, the log level, API keys. If config were baked into the image, you would need a different image per environment, and the image you tested would not be the one you deployed. This lesson shows how to inject config at run time.",
        "เราควร build image **ครั้งเดียว** แล้วรัน image เดียวกันทั้งใน development, staging และ production เปลี่ยนแค่ค่าตั้งค่า เช่น URL ของ database, ระดับ log, API key ถ้าใส่ config ไว้ใน image ก็ต้องมี image คนละตัวต่อ environment และ image ที่เราเทสต์จะไม่ใช่ตัวที่ deploy จริง บทนี้แสดงวิธีส่ง config เข้าไปตอนรัน",
      )},
      { h: L("Environment variables", "Environment variable") },
      { p: L(
        "The most common way is **environment variables**, as recommended by the \"Twelve-Factor App\" guidelines. Your code reads them (`process.env.DATABASE_URL` in Node, `os.environ[\"DATABASE_URL\"]` in Python), and Docker sets them when the container starts.",
        "วิธีที่นิยมที่สุดคือ **environment variable** ตามคำแนะนำของแนวทาง \"Twelve-Factor App\" โค้ดของเราอ่านค่า (`process.env.DATABASE_URL` ใน Node, `os.environ[\"DATABASE_URL\"]` ใน Python) และ Docker ตั้งค่าให้ตอน container เริ่ม",
      )},
      { code: `docker run -e LOG_LEVEL=debug -e PORT=3000 shop-api:1.0
docker run -e LOG_LEVEL shop-api:1.0          # copies LOG_LEVEL from your current shell
docker run --env-file .env.prod shop-api:1.0  # read many variables from a file

$ cat .env.prod
DATABASE_URL=postgres://app:s3cret@db:5432/shop
LOG_LEVEL=info`, lang: "bash" },
      { p: L(
        "Where do values come from, and which one wins? Values from `docker run` override the `ENV` defaults in the Dockerfile. Check the final environment of a running container with `docker exec api env`.",
        "ค่ามาจากไหนและตัวไหนชนะ? ค่าจาก `docker run` เขียนทับค่าเริ่มต้นจาก `ENV` ใน Dockerfile ตรวจ environment สุดท้ายของ container ที่รันอยู่ได้ด้วย `docker exec api env`",
      )},
      { code: `Dockerfile  ENV LOG_LEVEL=info     (default baked in the image)
   ▼ overridden by
docker run  --env-file / -e LOG_LEVEL=debug
   ▼ result
process.env.LOG_LEVEL === "debug"`, lang: "text" },
      { h: L("Fail fast on missing config", "ล้มเหลวทันทีถ้า config ขาด") },
      { p: L(
        "If a required variable is missing, crash at startup with a clear message. It's far easier to debug \"DATABASE_URL is not set\" in the logs than a strange error ten minutes later.",
        "ถ้า variable ที่จำเป็นขาดไป ให้ crash ตั้งแต่ตอนเริ่มพร้อมข้อความที่ชัดเจน การเห็น \"DATABASE_URL is not set\" ใน log debug ง่ายกว่า error แปลกๆ ที่โผล่มาสิบนาทีให้หลังมาก",
      )},
      { code: `// config.js
const required = ["DATABASE_URL", "JWT_SECRET"];
for (const key of required) {
  if (!process.env[key]) {
    console.error(\`Missing required environment variable: \${key}\`);
    process.exit(1);
  }
}`, lang: "js" },
      { h: L("Config files", "ไฟล์ config") },
      { p: L(
        "Some software expects a config file instead, such as `nginx.conf`. Mount the file read-only with a bind mount (or a Docker/Kubernetes config object) rather than building a new image for each environment.",
        "ซอฟต์แวร์บางตัวต้องการไฟล์ config แทน เช่น `nginx.conf` ให้ mount ไฟล์แบบอ่านอย่างเดียวด้วย bind mount (หรือ object สำหรับ config ของ Docker/Kubernetes) แทนการ build image ใหม่ต่อ environment",
      )},
      { h: L("Secrets", "ความลับ") },
      { p: L(
        "Passwords and API keys are config too, but more sensitive. Environment variables are fine for development, but be aware that they appear in `docker inspect` output and are inherited by child processes. In production, orchestrators can mount secrets as files (for example at `/run/secrets/db_password`), and many official images accept a `_FILE` variant like `POSTGRES_PASSWORD_FILE` to read them.",
        "รหัสผ่านและ API key ก็เป็น config เหมือนกัน แต่อ่อนไหวกว่า environment variable ใช้ได้ตอน development แต่ต้องรู้ว่ามันโผล่ในผลลัพธ์ของ `docker inspect` และ process ลูกก็ได้รับต่อไปด้วย ใน production ตัว orchestrator mount ความลับเป็นไฟล์ได้ (เช่นที่ `/run/secrets/db_password`) และ image ทางการหลายตัวรับตัวแปรแบบ `_FILE` เช่น `POSTGRES_PASSWORD_FILE` เพื่ออ่านจากไฟล์",
      )},
      { warn: L(
        "Never commit `.env` files with real secrets to git, and list them in `.dockerignore` so `COPY . .` can't put them into an image. Commit a `.env.example` with placeholder values instead, so teammates know which variables exist.",
        "ห้าม commit ไฟล์ `.env` ที่มีความลับจริงลง git และใส่มันใน `.dockerignore` เพื่อไม่ให้ `COPY . .` ใส่เข้าไปใน image ได้ ให้ commit ไฟล์ `.env.example` ที่มีค่าตัวอย่างแทน เพื่อนในทีมจะได้รู้ว่ามี variable อะไรบ้าง",
      )},
      { summary: [
        L("Build once; inject config at run time so every environment runs the same image.", "build ครั้งเดียว แล้วส่ง config ตอนรัน เพื่อให้ทุก environment รัน image เดียวกัน"),
        L("`-e K=v`, `-e K` (from shell) and `--env-file` set variables; they override `ENV`.", "`-e K=v`, `-e K` (จาก shell) และ `--env-file` ตั้งค่า variable และเขียนทับ `ENV`"),
        L("Validate required variables at startup and exit with a clear message.", "ตรวจ variable ที่จำเป็นตอนเริ่ม แล้วจบการทำงานพร้อมข้อความที่ชัดเจน"),
        L("Keep `.env` out of git and images; prefer secret files in production.", "กัน `.env` ออกจาก git และ image และใช้ไฟล์ความลับใน production"),
      ]},
    ],
  },
  {
    section: STACK,
    title: L("Docker Compose basics", "พื้นฐาน Docker Compose"),
    blocks: [
      { p: L(
        "A real app is usually several containers: an API, a database, maybe Redis and a background worker. Starting them by hand means long `docker run` commands with networks, volumes, ports and variables, typed in the right order. It's easy to get wrong and hard to share. **Docker Compose** describes the whole setup in one YAML file, and one command starts everything.",
        "app จริงมักประกอบด้วยหลาย container: API, database อาจมี Redis และ worker ที่ทำงานเบื้องหลัง การเปิดเองทีละตัวหมายถึงการพิมพ์คำสั่ง `docker run` ยาวๆ ที่มี network, volume, port และ variable ตามลำดับที่ถูกต้อง ผิดได้ง่ายและแชร์ให้คนอื่นยาก **Docker Compose** อธิบายทั้งระบบในไฟล์ YAML ไฟล์เดียว และคำสั่งเดียวก็เปิดทุกอย่าง",
      )},
      { h: L("From docker run to compose.yaml", "จาก docker run ไปเป็น compose.yaml") },
      { p: L(
        "Compare the two. Each `docker run` flag has a matching key in the YAML. The file is the same information, written down once and saved in git.",
        "ลองเปรียบเทียบดู flag ของ `docker run` แต่ละตัวมี key ที่ตรงกันใน YAML ไฟล์นี้คือข้อมูลชุดเดียวกัน แต่เขียนไว้ครั้งเดียวและเก็บใน git",
      )},
      { code: `# by hand
docker network create shop
docker volume create pgdata
docker run -d --name db --network shop \\
  -e POSTGRES_PASSWORD=secret -v pgdata:/var/lib/postgresql/data postgres:17
docker build -t shop-api .
docker run -d --name api --network shop -p 3000:3000 \\
  -e DATABASE_URL=postgres://postgres:secret@db:5432/postgres shop-api`, lang: "bash" },
      { code: `# compose.yaml  (same thing)
services:
  api:
    build: .                     # docker build . for this service
    ports:
      - "3000:3000"              # -p
    environment:                 # -e
      DATABASE_URL: postgres://postgres:secret@db:5432/postgres
    depends_on:
      - db
  db:
    image: postgres:17           # use an existing image
    environment:
      POSTGRES_PASSWORD: secret
    volumes:
      - pgdata:/var/lib/postgresql/data   # -v

volumes:
  pgdata:                        # declare the named volume`, lang: "yaml" },
      { h: L("The key ideas", "แนวคิดหลัก") },
      { list: [
        L("**Service:** each entry under `services:` describes one kind of container. Its name (`api`, `db`) is also its **host name** on the network.", "**Service:** แต่ละรายการใต้ `services:` อธิบาย container หนึ่งประเภท ชื่อของมัน (`api`, `db`) ก็เป็น **ชื่อ host** ใน network ด้วย"),
        L("**Project:** the whole file. Its name defaults to the folder name, and Compose prefixes resources with it: container `shop-api-db-1`, network `shop-api_default`.", "**Project:** ทั้งไฟล์ ชื่อของมันเป็นชื่อ folder โดยค่าเริ่มต้น และ Compose ใส่ชื่อนี้นำหน้า resource เช่น container `shop-api-db-1` และ network `shop-api_default`"),
        L("**Default network:** Compose creates one network per project and attaches every service, so `db` resolves automatically. No `docker network create` needed.", "**Network เริ่มต้น:** Compose สร้าง network หนึ่งตัวต่อ project และต่อทุก service เข้าไป `db` จึงหาเจอโดยอัตโนมัติ ไม่ต้อง `docker network create`"),
        L("**`build` vs `image`:** `build: .` builds from a Dockerfile in that folder; `image:` pulls an existing image. You can use both to name the built image.", "**`build` กับ `image`:** `build: .` build จาก Dockerfile ใน folder นั้น ส่วน `image:` ดึง image ที่มีอยู่แล้ว ใช้ทั้งสองอย่างพร้อมกันเพื่อตั้งชื่อ image ที่ build ได้"),
      ]},
      { tip: L(
        "The file is named `compose.yaml` (older projects use `docker-compose.yml`; both work). The old top-level `version:` key is obsolete and can be removed. Also note the command is `docker compose` with a space (Compose v2, a Docker plugin). The old `docker-compose` with a hyphen is the retired v1.",
        "ไฟล์ชื่อ `compose.yaml` (โปรเจกต์เก่าใช้ `docker-compose.yml` ซึ่งก็ใช้ได้) key `version:` ระดับบนสุดแบบเก่าเลิกใช้แล้วและลบทิ้งได้ คำสั่งคือ `docker compose` ที่มีช่องว่าง (Compose v2 ซึ่งเป็น plugin ของ Docker) ส่วน `docker-compose` ที่มีขีดคือ v1 ที่เลิกใช้แล้ว",
      )},
      { h: L("Running the stack", "การรันทั้ง stack") },
      { code: `$ docker compose up -d --build
[+] Building 12.3s (10/10) FINISHED
[+] Running 4/4
 ✔ Network shop-api_default     Created
 ✔ Volume "shop-api_pgdata"     Created
 ✔ Container shop-api-db-1      Started
 ✔ Container shop-api-api-1     Started

$ docker compose ps
NAME             IMAGE          SERVICE   STATUS          PORTS
shop-api-api-1   shop-api-api   api       Up 5 seconds    0.0.0.0:3000->3000/tcp
shop-api-db-1    postgres:17    db        Up 6 seconds    5432/tcp`, lang: "bash" },
      { p: L(
        "Look at the `PORTS` column for `db`: `5432/tcp` without an arrow means the port is open on the Compose network but **not** published to your laptop. Only `api` can reach it, which is exactly what we want.",
        "ดูคอลัมน์ `PORTS` ของ `db`: `5432/tcp` ที่ไม่มีลูกศรแปลว่า port เปิดใน network ของ Compose แต่ **ไม่ได้** เปิดออกมาที่ laptop ของเรา มีแค่ `api` ที่เข้าถึงได้ ซึ่งตรงกับที่เราต้องการ",
      )},
      { h: L("Everyday commands", "คำสั่งที่ใช้ทุกวัน") },
      { code: `docker compose up -d              # create/start everything in the background
docker compose up -d --build      # rebuild images first (after code or Dockerfile changes)
docker compose ps                 # status of this project's containers
docker compose logs -f api        # follow one service's logs
docker compose exec db psql -U postgres   # run a command in a running service
docker compose run --rm api npm test      # one-off container for a task
docker compose restart api
docker compose stop               # stop, but keep containers
docker compose down               # stop and remove containers + network (volumes stay)
docker compose down -v            # ...and delete named volumes too (data is gone!)
docker compose config             # print the final merged config (great for debugging YAML)`, lang: "bash" },
      { warn: L(
        "`docker compose up -d` without `--build` reuses the image built last time. If you changed code and nothing seems different, you probably forgot `--build`. Conversely, `down -v` deletes your database volume. Use it only when you really want a fresh, empty database.",
        "`docker compose up -d` ที่ไม่มี `--build` จะใช้ image ที่ build ไว้ครั้งก่อน ถ้าแก้โค้ดแล้วไม่เห็นอะไรเปลี่ยน แปลว่าน่าจะลืม `--build` ในทางกลับกัน `down -v` ลบ volume ของ database ด้วย ให้ใช้เฉพาะเมื่อต้องการ database ใหม่ที่ว่างเปล่าจริงๆ",
      )},
      { h: L("Variables and the .env file", "ตัวแปรและไฟล์ .env") },
      { p: L(
        "Compose automatically reads a file called `.env` in the project folder and substitutes `${NAME}` in `compose.yaml`. You can give a default with `${NAME:-default}`. This keeps passwords out of the YAML that you commit.",
        "Compose อ่านไฟล์ชื่อ `.env` ใน folder ของ project ให้อัตโนมัติ และแทนค่า `${NAME}` ใน `compose.yaml` ตั้งค่าเริ่มต้นได้ด้วย `${NAME:-default}` วิธีนี้ทำให้รหัสผ่านไม่อยู่ใน YAML ที่เรา commit",
      )},
      { code: `# .env   (in .gitignore)
DB_PASSWORD=s3cret
API_PORT=3000

# compose.yaml
services:
  api:
    ports: ["\${API_PORT:-3000}:3000"]
    env_file: .env.api           # load the container's variables from a file
  db:
    image: postgres:17
    environment:
      POSTGRES_PASSWORD: \${DB_PASSWORD}`, lang: "yaml" },
      { summary: [
        L("`compose.yaml` = the `docker run` flags for every service, written once.", "`compose.yaml` = flag ของ `docker run` สำหรับทุก service ที่เขียนไว้ครั้งเดียว"),
        L("Services share a project network and reach each other by service name.", "service ใช้ network ของ project ร่วมกันและเรียกหากันด้วยชื่อ service"),
        L("`up -d --build`, `ps`, `logs -f`, `exec`, `down` (keeps volumes), `down -v` (deletes them).", "`up -d --build`, `ps`, `logs -f`, `exec`, `down` (เก็บ volume), `down -v` (ลบ volume)"),
        L("Use `docker compose` (v2); `version:` is obsolete; `.env` fills `${VAR}`.", "ใช้ `docker compose` (v2), `version:` เลิกใช้แล้ว และ `.env` เติมค่าให้ `${VAR}`"),
      ]},
    ],
  },
  {
    section: STACK,
    title: L("Compose in practice: API + Postgres + Redis", "Compose ในงานจริง: API + Postgres + Redis"),
    blocks: [
      { p: L(
        "Let's build a realistic local stack: a Node API, a Postgres database, Redis for caching, and a background worker that uses the same code. Along the way we'll solve the problems everyone hits: the API starting before the database is ready, running migrations, and hot reload during development.",
        "มาสร้าง stack ในเครื่องแบบที่ใช้จริงกัน: API ที่เขียนด้วย Node, database Postgres, Redis สำหรับ cache และ worker เบื้องหลังที่ใช้โค้ดชุดเดียวกัน ระหว่างทางเราจะแก้ปัญหาที่ทุกคนเจอ: API เริ่มก่อน database พร้อม, การรัน migration และ hot reload ตอนพัฒนา",
      )},
      { h: L("The full file", "ไฟล์ทั้งหมด") },
      { code: `# compose.yaml
services:
  api:
    build: .
    image: shop-api:dev
    ports: ["3000:3000"]
    environment:
      DATABASE_URL: postgres://app:\${DB_PASSWORD}@db:5432/shop
      REDIS_URL: redis://cache:6379
    depends_on:
      db:
        condition: service_healthy
      cache:
        condition: service_started
      migrate:
        condition: service_completed_successfully
    restart: unless-stopped

  worker:
    image: shop-api:dev              # reuse the image built for api
    command: ["node", "dist/worker.js"]
    environment:
      DATABASE_URL: postgres://app:\${DB_PASSWORD}@db:5432/shop
      REDIS_URL: redis://cache:6379
    depends_on:
      api:
        condition: service_started

  migrate:
    image: shop-api:dev
    command: ["npm", "run", "migrate"]
    environment:
      DATABASE_URL: postgres://app:\${DB_PASSWORD}@db:5432/shop
    depends_on:
      db:
        condition: service_healthy

  db:
    image: postgres:17
    environment:
      POSTGRES_USER: app
      POSTGRES_PASSWORD: \${DB_PASSWORD}
      POSTGRES_DB: shop
    volumes:
      - pgdata:/var/lib/postgresql/data
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U app -d shop"]
      interval: 5s
      timeout: 3s
      retries: 10

  cache:
    image: redis:7-alpine
    volumes:
      - redisdata:/data

volumes:
  pgdata:
  redisdata:`, lang: "yaml" },
      { h: L("Why depends_on alone isn't enough", "ทำไม depends_on อย่างเดียวไม่พอ") },
      { p: L(
        "Plain `depends_on: [db]` only controls **start order**. Compose starts the `db` container, then immediately starts `api`. But Postgres needs a few seconds to initialise before it accepts connections. Your API tries to connect, gets `ECONNREFUSED`, and crashes.",
        "`depends_on: [db]` แบบธรรมดาควบคุมแค่ **ลำดับการเริ่ม** Compose เริ่ม container `db` แล้วเริ่ม `api` ทันที แต่ Postgres ต้องใช้เวลาสองสามวินาทีในการเตรียมตัวก่อนรับ connection API ของเราพยายามเชื่อมต่อ ได้ `ECONNREFUSED` แล้ว crash",
      )},
      { code: `time ─────────────────────────────────────────────▶
db   : [container started]──initialising──[ready to accept connections]
api  :   [started]─connect─✗ ECONNREFUSED → crash        (plain depends_on)
api  :                                      [started]─connect─✓   (service_healthy)`, lang: "text" },
      { p: L(
        "The fix is a `healthcheck` on the database plus `condition: service_healthy`. Compose runs `pg_isready` every 5 seconds and only starts `api` once it passes. The three conditions are:",
        "วิธีแก้คือใส่ `healthcheck` ให้ database และใช้ `condition: service_healthy` Compose จะรัน `pg_isready` ทุก 5 วินาที และเริ่ม `api` เมื่อการตรวจผ่านแล้วเท่านั้น เงื่อนไขมีสามแบบ",
      )},
      { list: [
        L("`service_started`: just wait for the container to start (the default).", "`service_started`: รอแค่ให้ container เริ่ม (ค่าเริ่มต้น)"),
        L("`service_healthy`: wait until its healthcheck reports healthy.", "`service_healthy`: รอจน healthcheck บอกว่า healthy"),
        L("`service_completed_successfully`: wait until a one-off service, like `migrate`, exits with code 0.", "`service_completed_successfully`: รอจน service ที่รันครั้งเดียวอย่าง `migrate` จบด้วย code 0"),
      ]},
      { tip: L(
        "Even with healthchecks, write your app to **retry** connections for a while at startup. In production (and in Kubernetes) there is no Compose to order things for you, and databases restart.",
        "แม้จะมี healthcheck แล้ว ก็ควรเขียน app ให้ **ลองเชื่อมต่อซ้ำ** ช่วงหนึ่งตอนเริ่ม ใน production (และใน Kubernetes) ไม่มี Compose คอยจัดลำดับให้ และ database ก็ restart ได้",
      )},
      { h: L("Walking through `up`", "ไล่ดูสิ่งที่เกิดขึ้นตอน `up`") },
      { code: `$ docker compose up -d --build
 ✔ Network shop_default         Created
 ✔ Volume "shop_pgdata"         Created
 ✔ Volume "shop_redisdata"      Created
 ✔ Container shop-db-1          Healthy     <- waited for pg_isready
 ✔ Container shop-cache-1       Started
 ✔ Container shop-migrate-1     Exited      <- ran migrations, exit 0
 ✔ Container shop-api-1         Started
 ✔ Container shop-worker-1      Started`, lang: "bash" },
      { h: L("Development overrides and hot reload", "การ override สำหรับ dev และ hot reload") },
      { p: L(
        "Compose automatically merges `compose.override.yaml` on top of `compose.yaml` if it exists. Teams use this to keep production-like settings in the main file and add developer conveniences in the override: a bind mount of the source code, a watch command, and the database port published to `127.0.0.1` so you can open it with a GUI client.",
        "Compose รวม `compose.override.yaml` ทับลงบน `compose.yaml` ให้อัตโนมัติถ้ามีไฟล์นี้ ทีมต่างๆ ใช้วิธีนี้เก็บค่าที่ใกล้เคียง production ไว้ในไฟล์หลัก และเพิ่มความสะดวกสำหรับนักพัฒนาในไฟล์ override เช่น bind mount ของ source code, คำสั่ง watch และเปิด port ของ database ที่ `127.0.0.1` เพื่อเปิดด้วยโปรแกรม GUI ได้",
      )},
      { code: `# compose.override.yaml  (dev only)
services:
  api:
    command: ["npm", "run", "dev"]        # e.g. node --watch or nodemon
    volumes:
      - ./src:/app/src                    # live code
  db:
    ports:
      - "127.0.0.1:5432:5432"             # connect from your laptop's DB client`, lang: "yaml" },
      { h: L("Profiles: optional services", "Profile: service ที่เลือกเปิดได้") },
      { p: L(
        "Some services are only needed sometimes, such as an admin UI. Give them a `profiles` list and they start only when that profile is enabled.",
        "บาง service ต้องใช้แค่บางครั้ง เช่น UI สำหรับผู้ดูแล ให้ใส่รายการ `profiles` แล้วมันจะเริ่มเฉพาะเมื่อเปิด profile นั้น",
      )},
      { code: `services:
  adminer:
    image: adminer:4
    ports: ["8081:8080"]
    profiles: ["tools"]

# docker compose --profile tools up -d`, lang: "yaml" },
      { warn: L(
        "Compose is great for local development and simple single-server deployments. It doesn't spread containers across several machines or replace failed servers. That's what orchestrators such as Kubernetes do, which is the next track.",
        "Compose ยอดเยี่ยมสำหรับการพัฒนาในเครื่องและการ deploy บน server เดียวแบบง่ายๆ แต่มันไม่กระจาย container ไปหลายเครื่อง และไม่แทนที่ server ที่ล่ม นั่นคืองานของ orchestrator อย่าง Kubernetes ซึ่งเป็นหัวข้อถัดไป",
      )},
      { summary: [
        L("Plain `depends_on` = start order only; add a healthcheck + `service_healthy` to wait for readiness.", "`depends_on` แบบธรรมดา = แค่ลำดับการเริ่ม ต้องเพิ่ม healthcheck + `service_healthy` เพื่อรอให้พร้อม"),
        L("Run migrations as a one-off service with `service_completed_successfully`.", "รัน migration เป็น service ที่รันครั้งเดียวด้วย `service_completed_successfully`"),
        L("Several services can share one image with different `command`s.", "หลาย service ใช้ image เดียวกันได้โดยใช้ `command` ต่างกัน"),
        L("`compose.override.yaml` adds dev-only settings; `profiles` make services optional.", "`compose.override.yaml` เพิ่มค่าเฉพาะตอน dev และ `profiles` ทำให้ service เลือกเปิดได้"),
      ]},
    ],
  },
  {
    section: STACK,
    title: L("Debugging containers", "การ debug container"),
    blocks: [
      { p: L(
        "Something is wrong: the container exits immediately, or it runs but the app doesn't answer. Guessing wastes time. This lesson gives you a fixed order of checks, the commands for each, and the most common problems with their fixes.",
        "มีบางอย่างผิดปกติ: container จบทันที หรือรันอยู่แต่ app ไม่ตอบ การเดาเสียเวลา บทนี้ให้ลำดับการตรวจที่ตายตัว คำสั่งสำหรับแต่ละขั้น และปัญหาที่พบบ่อยที่สุดพร้อมวิธีแก้",
      )},
      { h: L("The debugging order", "ลำดับการ debug") },
      { code: `1. docker ps -a                 Is it running? What is the exit code?
2. docker logs <name>           What did the app print before it died?
3. docker inspect <name>        How is it configured? (env, mounts, ports, state)
4. docker exec -it <name> sh    Look around inside (files, env, network)
5. docker stats / docker events Resource usage and what Docker did`, lang: "text" },
      { h: L("1. Status and exit code", "1. สถานะและ exit code") },
      { code: `$ docker ps -a --filter name=api
CONTAINER ID   IMAGE          STATUS                       NAMES
8e1f2a3b4c5d   shop-api:1.0   Exited (1) 3 seconds ago     api`, lang: "bash" },
      { p: L(
        "Exited with code `1`: the app itself failed. If it were `137`, it was killed (memory or a stop timeout). If the status says `Restarting (1)`, a restart policy is restarting it in a loop.",
        "จบด้วย code `1`: ตัว app ล้มเหลวเอง ถ้าเป็น `137` แปลว่าถูก kill (memory หรือหมดเวลาตอนหยุด) ถ้าสถานะเป็น `Restarting (1)` แปลว่า restart policy กำลัง restart มันวนไปเรื่อยๆ",
      )},
      { h: L("2. Logs", "2. Log") },
      { code: `$ docker logs api
Error: Cannot find module '/app/dist/server.js'
    at Module._resolveFilename (node:internal/modules/cjs/loader:1225:15)
...

$ docker logs --tail 50 -f --timestamps api   # last 50 lines, keep following, show times`, lang: "bash" },
      { p: L(
        "Logs work on stopped containers too, as long as the container wasn't removed. Here the message points straight at the cause: the `CMD` path is wrong, or the build step didn't produce `dist/`.",
        "log ใช้ได้กับ container ที่หยุดแล้วด้วย ตราบใดที่ยังไม่ถูกลบ กรณีนี้ข้อความชี้ไปที่สาเหตุตรงๆ: path ใน `CMD` ผิด หรือขั้น build ไม่ได้สร้าง `dist/`",
      )},
      { h: L("3. Inspect", "3. Inspect") },
      { p: L(
        "`docker inspect` prints the full configuration and state as JSON. It is long, so use `--format` (`-f`) with a Go template to pick out one field.",
        "`docker inspect` แสดงการตั้งค่าและสถานะทั้งหมดเป็น JSON มันยาวมาก จึงใช้ `--format` (`-f`) กับ Go template เพื่อเลือกเฉพาะ field ที่ต้องการ",
      )},
      { code: `docker inspect -f '{{.State.Status}} exit={{.State.ExitCode}} oom={{.State.OOMKilled}}' api
exited exit=137 oom=true

docker inspect -f '{{json .Config.Env}}' api        # environment variables
docker inspect -f '{{json .Mounts}}' api            # volumes and bind mounts
docker inspect -f '{{json .NetworkSettings.Ports}}' api`, lang: "bash" },
      { h: L("4. Look inside", "4. ดูข้างใน") },
      { code: `$ docker exec -it api sh
/app $ ls dist                   # did the build output arrive?
/app $ env | grep DATABASE       # is the variable set?
/app $ wget -qO- localhost:3000/health    # does the app answer from inside?
/app $ nslookup db               # can it resolve the database name?`, lang: "bash" },
      { p: L(
        "If the container exits too fast to `exec` into, start a new one from the same image with a shell instead of the normal command: `docker run --rm -it --entrypoint sh shop-api:1.0`. Now you can look at the files and run the start command by hand to see the error.",
        "ถ้า container จบเร็วเกินกว่าจะ `exec` เข้าไปทัน ให้เริ่มตัวใหม่จาก image เดิมด้วย shell แทนคำสั่งปกติ: `docker run --rm -it --entrypoint sh shop-api:1.0` แล้วดูไฟล์และรันคำสั่งเริ่มต้นด้วยมือเพื่อดู error",
      )},
      { h: L("5. Resources and events", "5. Resource และ event") },
      { code: `$ docker stats --no-stream
NAME   CPU %   MEM USAGE / LIMIT   MEM %
api    0.4%    187MiB / 256MiB     73%
db     0.1%    45MiB / 7.6GiB      0.6%

$ docker events --since 10m --filter container=api
... container oom api
... container die api (exitCode=137)`, lang: "bash" },
      { h: L("Common problems and fixes", "ปัญหาที่พบบ่อยและวิธีแก้") },
      { list: [
        L("**Exits immediately with code 0:** the main process finished. A container needs a long-running foreground process; don't start your server in the background with `&` or a daemon mode.", "**จบทันทีด้วย code 0:** process หลักทำงานเสร็จแล้ว container ต้องมี process ที่ทำงานยาวอยู่เบื้องหน้า อย่าเปิด server ไว้เบื้องหลังด้วย `&` หรือโหมด daemon"),
        L("**`exec format error`:** the image was built for another CPU architecture, such as arm64 on an Apple Silicon Mac, run on an amd64 server. Build with `docker build --platform linux/amd64`.", "**`exec format error`:** image ถูก build สำหรับสถาปัตยกรรม CPU อื่น เช่น arm64 บน Mac ที่ใช้ Apple Silicon แล้วไปรันบน server ที่เป็น amd64 ให้ build ด้วย `docker build --platform linux/amd64`"),
        L("**`port is already allocated`:** another container or program uses that host port. Find it with `docker ps` or `lsof -i :8080`, or pick another host port.", "**`port is already allocated`:** container หรือโปรแกรมอื่นใช้ port นั้นของ host อยู่ หาด้วย `docker ps` หรือ `lsof -i :8080` หรือเลือก port ของ host ตัวอื่น"),
        L("**Browser gets \"connection reset\":** the app listens on 127.0.0.1 inside the container. Listen on 0.0.0.0.", "**browser ขึ้น \"connection reset\":** app ฟังที่ 127.0.0.1 ใน container ให้ฟังที่ 0.0.0.0"),
        L("**`ECONNREFUSED 127.0.0.1:5432`:** the app uses `localhost` to reach another container. Use the service name (`db`).", "**`ECONNREFUSED 127.0.0.1:5432`:** app ใช้ `localhost` เพื่อเชื่อม container อื่น ให้ใช้ชื่อ service (`db`)"),
        L("**`EACCES: permission denied`:** the non-root user can't write to a folder. `chown` it in the Dockerfile before `USER`, or check volume permissions.", "**`EACCES: permission denied`:** user ที่ไม่ใช่ root เขียนลง folder ไม่ได้ ให้ `chown` ใน Dockerfile ก่อน `USER` หรือตรวจสิทธิ์ของ volume"),
        L("**Code changes don't show up:** you didn't rebuild. Run `docker compose up -d --build`.", "**แก้โค้ดแล้วไม่เห็นผล:** ยังไม่ได้ build ใหม่ ให้รัน `docker compose up -d --build`"),
        L("**Exit 137 with `OOMKilled: true`:** the process used more memory than its limit. Raise the limit (`--memory`) or reduce usage.", "**exit 137 และ `OOMKilled: true`:** process ใช้ memory เกิน limit ให้เพิ่ม limit (`--memory`) หรือลดการใช้"),
      ]},
      { tip: L(
        "Distroless and scratch images have no shell, so `exec sh` fails. Attach a temporary debug container that shares the target's process and network namespaces instead, for example `docker run --rm -it --pid=container:api --network=container:api busybox:1.36 sh`.",
        "image แบบ distroless และ scratch ไม่มี shell `exec sh` จึงล้มเหลว ให้ต่อ container สำหรับ debug ชั่วคราวที่ใช้ process namespace และ network namespace ร่วมกับตัวเป้าหมายแทน เช่น `docker run --rm -it --pid=container:api --network=container:api busybox:1.36 sh`",
      )},
      { summary: [
        L("Order: `ps -a` (exit code) → `logs` → `inspect` → `exec` → `stats`/`events`.", "ลำดับ: `ps -a` (exit code) → `logs` → `inspect` → `exec` → `stats`/`events`"),
        L("If it exits too fast, `docker run -it --entrypoint sh IMAGE` and run the command by hand.", "ถ้าจบเร็วเกินไป ใช้ `docker run -it --entrypoint sh IMAGE` แล้วรันคำสั่งด้วยมือ"),
        L("`inspect -f` pulls out env, mounts, ports and OOM state.", "`inspect -f` ดึง env, mount, port และสถานะ OOM ออกมา"),
        L("Most bugs are localhost vs service name, 127.0.0.1 vs 0.0.0.0, permissions, or a missing rebuild.", "บั๊กส่วนใหญ่คือ localhost กับชื่อ service, 127.0.0.1 กับ 0.0.0.0, สิทธิ์ไฟล์ หรือลืม build ใหม่"),
      ]},
    ],
  },
];
