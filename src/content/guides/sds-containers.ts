import { L, type Lesson } from "../types";

export const PART1 = L("First half: containers, DevOps & orchestration", "ครึ่งแรก: container, DevOps และ orchestration");

/** First half of the Software-Defined Systems course: intro, containers, Dockerfile and Compose. */
export const containerLessons: Lesson[] = [
  {
    section: PART1,
    title: L("What software-defined systems are, and why DevOps needs them", "Software-defined system คืออะไร และทำไม DevOps ต้องใช้"),
    blocks: [
      { p: L(
        "A computer system is a stack: physical resources (CPU, storage) at the bottom, then operating systems, then networks, then distributed applications on top. A **software-defined system** puts a layer of software over each level, so the infrastructure can be created, changed and managed through programs and APIs instead of by hand.",
        "ระบบคอมพิวเตอร์เป็นชั้นซ้อนกัน: ทรัพยากรจริง (CPU, storage) อยู่ล่างสุด ถัดมาคือระบบปฏิบัติการ เครือข่าย แล้วแอปแบบกระจายอยู่บนสุด **software-defined system** วางซอฟต์แวร์คลุมแต่ละชั้น เพื่อให้สร้าง เปลี่ยน และจัดการโครงสร้างพื้นฐานผ่านโปรแกรมและ API แทนการทำด้วยมือ",
      )},
      { code: `layer                               made software-defined by
─────────────────────────────────   ─────────────────────────────────────
networked apps / distributed sys    Orchestration (Compose, Kubernetes)
networks                            Software-Defined Networks (SDN)
operating systems                   Software-Defined Servers:
                                      virtualization · clouds · containers
physical resources: compute, disk   Software-Defined Storage`, lang: "text" },
      { h: L("Definition and benefits", "นิยามและประโยชน์") },
      { list: [
        L("An approach to **provisioning, configuring, changing and managing** infrastructure and systems.", "แนวทางในการ **จัดหา ตั้งค่า เปลี่ยนแปลง และจัดการ** โครงสร้างพื้นฐานและระบบ"),
        L("Use software to define the infrastructure: **decouple hardware from software**, virtualize data-center resources and deliver them **as a service**.", "ใช้ซอฟต์แวร์นิยามโครงสร้างพื้นฐาน: **แยก hardware ออกจาก software** ทำ virtualization ทรัพยากรใน data center แล้วให้บริการแบบ **as a service**"),
        L("Borrow software-engineering practice: **automation**, consistent repeatable routines, and **versioning, testing and roll-back** of infrastructure just like code.", "ยืมแนวปฏิบัติจาก software engineering: **automation**, ขั้นตอนที่ทำซ้ำได้เหมือนเดิม และ **versioning, testing และ roll-back** ของโครงสร้างพื้นฐานเหมือนโค้ด"),
        L("Benefits: simpler to automate and optimise; flexibility, agility and scalability; interoperability; smarter software-based innovation on heterogeneous hardware.", "ประโยชน์: automate และ optimise ง่ายขึ้น ยืดหยุ่น คล่องตัว ขยายได้ ทำงานร่วมกันได้ และสร้างนวัตกรรมด้วยซอฟต์แวร์บน hardware ที่หลากหลาย"),
      ]},
      { tip: L(
        "Memory line: **SDS = infrastructure behaves like software**: define it in software, automate it, version it, test it, roll it back.",
        "จำง่ายๆ: **SDS = โครงสร้างพื้นฐานทำตัวเหมือนซอฟต์แวร์**: นิยามด้วยซอฟต์แวร์ automate มี version ทดสอบ และ roll back ได้",
      )},
      { h: L("The foundational layers", "ชั้นพื้นฐาน") },
      { p: L(
        "The lecture also draws a software-defined environment as five layers, each one abstracting and coordinating the layer below:",
        "สไลด์ยังวาด environment แบบ software-defined เป็นห้าชั้น แต่ละชั้นซ่อนรายละเอียดและประสานงานชั้นที่อยู่ล่างลงไป:",
      )},
      { code: `Orchestration   coordinates deployment, scaling and operation across the system
Services        application / service components built from containers
Containers      apps + dependencies packaged as isolated runnable units
Resources       physical or virtual compute infrastructure
Connectivity    network connectivity among the resources`, lang: "text" },
      { h: L("DevOps", "DevOps") },
      { p: L(
        "**DevOps** aims to shorten the cycle from development to operations while keeping quality high. The IEEE P2675 standard defines it as principles and practices that emphasise collaboration and communication between development, IT operations and the other stakeholders of a system's life cycle.",
        "**DevOps** มุ่งให้รอบจาก development ไปถึง operations สั้นลงโดยยังคุณภาพสูง มาตรฐาน IEEE P2675 นิยามว่าเป็นหลักการและแนวปฏิบัติที่เน้นการร่วมมือและสื่อสารระหว่างทีมพัฒนา ทีม IT operations และผู้มีส่วนได้เสียอื่นตลอดวงจรชีวิตของระบบ",
      )},
      { p: L("The four fundamental principles:", "หลักการพื้นฐานสี่ข้อ:") },
      { list: [
        L("**Collaboration** between all stakeholders.", "**Collaboration** ระหว่างผู้มีส่วนได้เสียทั้งหมด"),
        L("**Infrastructure as code (IaC):** assets are versioned, scripted and shared.", "**Infrastructure as code (IaC):** ทรัพยากรมี version เขียนเป็น script และแชร์ได้"),
        L("**Automation:** deployment, testing, provisioning, and any manual or error-prone process.", "**Automation:** deploy, test, provision และทุกขั้นตอนที่ทำด้วยมือหรือผิดพลาดง่าย"),
        L("**Monitoring:** any metric in development or operations that can guide priorities, direction and policy.", "**Monitoring:** metric ใดๆ ทั้งฝั่ง dev และ ops ที่ช่วยกำหนดลำดับความสำคัญ ทิศทาง และนโยบาย"),
      ]},
      { p: L(
        "In practice DevOps usually means **continuous integration** pipelines (build, test, approve, deploy), **infrastructure automation** (provisioning and managing resources) and **continuous monitoring**. Code moves through environments: **dev → test → staging → production**.",
        "ในทางปฏิบัติ DevOps มักหมายถึง pipeline แบบ **continuous integration** (build, test, approve, deploy), **infrastructure automation** (จัดหาและจัดการทรัพยากร) และ **continuous monitoring** โค้ดเดินผ่าน environment: **dev → test → staging → production**",
      )},
      { list: [
        L("**Continuous integration (CI):** developers commit often; every commit is built and tested automatically.", "**Continuous integration (CI):** developer commit บ่อย ทุก commit ถูก build และ test อัตโนมัติ"),
        L("**Continuous delivery:** every passing build is automatically delivered to a test/staging environment (for UAT); release to production is a one-click human decision.", "**Continuous delivery:** ทุก build ที่ผ่านถูกส่งไป environment test/staging อัตโนมัติ (เพื่อ UAT) ส่วนการขึ้น production เป็นการตัดสินใจของคนด้วยคลิกเดียว"),
        L("**Continuous deployment:** the pipeline goes all the way to production with no manual step.", "**Continuous deployment:** pipeline ไปถึง production เลยโดยไม่มีขั้นตอนทำมือ"),
      ]},
      { p: L(
        "Think of increasing automation scope: **CI < continuous delivery < continuous deployment**. The DevOps loop is plan → code → build → test → release → deploy → operate → monitor → feedback, and the lecture also stresses tackling deployment architecture **early** and automating **as early as possible**. Typical toolchain: Git/GitHub (version control), Docker/Docker Hub (images), Jenkins (CI/CD pipelines), Terraform and Ansible (IaC), Prometheus (monitoring), and Docker, Kubernetes, VMware or Linux underneath.",
        "มองเป็นขอบเขตของ automation ที่กว้างขึ้นเรื่อยๆ: **CI < continuous delivery < continuous deployment** วงจร DevOps คือ plan → code → build → test → release → deploy → operate → monitor → feedback และสไลด์ย้ำให้คิดเรื่องสถาปัตยกรรมการ deploy **ตั้งแต่เนิ่นๆ** และ automate **ให้เร็วที่สุด** เครื่องมือที่ใช้กันทั่วไป: Git/GitHub (version control), Docker/Docker Hub (image), Jenkins (pipeline CI/CD), Terraform และ Ansible (IaC), Prometheus (monitoring) และมี Docker, Kubernetes, VMware หรือ Linux อยู่ข้างใต้",
      )},
      { p: L(
        "Benefits listed in the lecture: fewer deployment errors, less time to deploy and to fix found errors, repeatable steps, a pipeline and app that are always available, more time for innovation, responsiveness to business needs, traceability, stability and quality, and continuous feedback.",
        "ประโยชน์ตามสไลด์: deploy ผิดน้อยลง ใช้เวลา deploy และแก้บั๊กน้อยลง ขั้นตอนทำซ้ำได้ pipeline และแอปพร้อมใช้ตลอด มีเวลาสร้างนวัตกรรมมากขึ้น ตอบสนองธุรกิจได้เร็ว ตรวจย้อนได้ เสถียรและมีคุณภาพ และได้ feedback ต่อเนื่อง",
      )},
      { h: L("DevOps, SRE and platform engineering", "DevOps, SRE และ platform engineering") },
      { list: [
        L("**DevOps:** shared delivery and operations practices, centred on the CI/CD pipeline.", "**DevOps:** แนวปฏิบัติด้านส่งมอบและดูแลระบบร่วมกัน ศูนย์กลางคือ pipeline CI/CD"),
        L("**SRE (Site Reliability Engineering):** reliability engineering with measurable service objectives (SLOs, error budgets).", "**SRE (Site Reliability Engineering):** วิศวกรรมความเสถียรที่มีเป้าหมายวัดได้ (SLO, error budget)"),
        L("**Platform engineering:** an internal platform that gives development teams supported self-service paths.", "**Platform engineering:** platform ภายในที่ให้ทีมพัฒนาบริการตัวเองได้ตามเส้นทางที่รองรับ"),
      ]},
      { h: L("Why software-defined servers: the cloud", "ทำไมต้องมี software-defined server: cloud") },
      { p: L(
        "If your app suddenly becomes huge you need a cluster, then a data center; if demand then drops, that hardware is wasted. Cloud computing turns IT **from a product into a service**: rent instead of buy, scale resources in minutes, request and release them through a simple API, and hand off part of the infrastructure management. An EC2 request is just an API call that describes a machine.",
        "ถ้าแอปโตเร็วมากก็ต้องมี cluster แล้วก็ data center แต่ถ้าความต้องการลดลง hardware ก็สูญเปล่า cloud computing เปลี่ยน IT **จากสินค้าเป็นบริการ**: เช่าแทนซื้อ ขยายทรัพยากรได้ในไม่กี่นาที ขอและคืนผ่าน API ง่ายๆ และโยนงานดูแลโครงสร้างพื้นฐานบางส่วนออกไป การขอ EC2 ก็แค่เรียก API ที่บรรยายเครื่องที่ต้องการ",
      )},
      { code: `Deconstructing an EC2 request
1. user requests a machine (image, size, access rules) through the API
2. cloud manager processes the request
3. cloud manager chooses a physical server
4. hypervisor creates the VM, copies the image, boots it with the parameters
5. hypervisor reports the instance is running
6. cloud manager starts monitoring and billing
7. user receives the instance details (ID, IP)`, lang: "text" },
      { p: L(
        "From the user's side: instead of buying hardware, connecting it to the network and managing hardware, network and app yourself, the infrastructure is **provided as a service** and you focus on building and managing the application. **Elasticity** fixes the mismatch between changing demand and fixed capacity.",
        "จากมุมผู้ใช้: แทนที่จะซื้อ hardware ต่อเข้าเครือข่าย แล้วดูแลทั้ง hardware เครือข่าย และแอปเอง โครงสร้างพื้นฐานถูก **ให้บริการแบบ service** เราจึงโฟกัสที่การสร้างและดูแลแอป **Elasticity** แก้ปัญหาความต้องการที่เปลี่ยนไปเรื่อยๆ ไม่ตรงกับ capacity ที่ตายตัว",
      )},
      { code: `               Virtualized         Container           Multi-tenant container
abstract HW    yes                 yes                 yes
portable       yes                 yes                 yes
self-contained yes                 yes                 yes
extra          isolated            less overhead       isolated from others,
                                                       resources shared in one org`, lang: "text" },
      { p: L(
        "**Multi-tenant virtualized container deployment** puts a container runtime inside each tenant's VM: VM-level isolation **between** tenants, container-level resource sharing **within** one organization.",
        "**Multi-tenant virtualized container deployment** วาง container runtime ไว้ใน VM ของผู้เช่าแต่ละราย: แยกกันระดับ VM **ระหว่าง** ผู้เช่า และแชร์ทรัพยากรระดับ container **ภายใน** องค์กรเดียวกัน",
      )},
      { h: L("Containerized app workflow", "Workflow ของแอปที่เป็น container") },
      { code: `Dockerfile ──build──▶ image ──run──▶ container

1. code the app                 5. run the containers / Compose app
2. write Dockerfile(s)          6. test the app or microservices
3. build images                 7. push changes, keep developing
4. define multi-container services (compose.yaml)`, lang: "text" },
      { h: L("Why deployment is hard", "ทำไมการ deploy ถึงยาก") },
      { list: [
        L("**Dependencies:** each component needs specific versions (v1.5 vs v1.6 of a library), and they conflict.", "**Dependency:** แต่ละส่วนต้องใช้ version เฉพาะ (library v1.5 กับ v1.6) และชนกัน"),
        L("**Multiple environments:** dev, test and production have different hosts, IPs and numbers of instances.", "**หลาย environment:** dev, test และ production มี host, IP และจำนวน instance ต่างกัน"),
        L("**Complicated steps:** long manual scripts (`adduser`, `setenv`, `chmod`, start A, wait, start B…). One typo can be a catastrophe.", "**ขั้นตอนซับซ้อน:** script ยาวที่ทำมือ (`adduser`, `setenv`, `chmod`, start A, รอ, start B…) พิมพ์ผิดตัวเดียวก็พังได้"),
        L("**Continuous change:** with microservices, many services are released independently all the time.", "**เปลี่ยนตลอดเวลา:** กับ microservice มีหลาย service ออก release แยกกันตลอด"),
      ]},
      { p: L(
        "The answer is **deployment orchestration**: describe every service, its version, ports, environment and networks in one file, and let a tool make reality match it.",
        "คำตอบคือ **deployment orchestration**: บรรยายทุก service, version, port, environment และ network ไว้ในไฟล์เดียว แล้วให้เครื่องมือทำให้ของจริงตรงตามนั้น",
      )},
      { code: `services:
  todo:
    image: "todo:release-2"        # back-end service, pinned version
    ports: ["8000:8000"]
    environment:
      REDIS_HOST: redis
    networks: [todo-net]
  webapp:
    image: "todo-webapp:release-1" # front-end service
    ports: ["3000:3000"]
  redis:
    image: "redis:7.0.12"          # database service
    networks: [todo-net]
networks:
  todo-net: {}`, lang: "yaml" },
      { p: L(
        "Benefits of deployment orchestration: simplifies complex deployments, reduces mistakes from dependencies and human error, makes deployment faster, makes automated and regression testing easy, and lets you **roll back** to a previous version.",
        "ประโยชน์ของ deployment orchestration: ทำให้ deploy ระบบซับซ้อนง่ายขึ้น ลดความผิดพลาดจาก dependency และคน deploy เร็วขึ้น ทำ automated test และ regression test ได้ง่าย และ **roll back** ไป version ก่อนได้",
      )},
      { warn: L(
        "In this file the back end reaches Redis as **`redis`**, the service name on the shared network, not `localhost`. Inside a container, `localhost` is the container itself.",
        "ในไฟล์นี้ back end เรียก Redis ด้วย **`redis`** ซึ่งเป็นชื่อ service บน network ที่ใช้ร่วมกัน ไม่ใช่ `localhost` เพราะใน container `localhost` คือตัว container เอง",
      )},
      { h: L("How the topics connect", "หัวข้อต่างๆ เชื่อมกันอย่างไร") },
      { code: `need                               software-defined answer
repeatable infrastructure          IaC + automation (Terraform, Ansible)
variable demand                    cloud provisioning, elastic resources
portable app environment           containers (Docker)
many dependent services            deployment orchestration (Compose, Kubernetes)
programmable network behaviour     SDN
fast, reliable delivery            DevOps + CI/CD on programmable infrastructure`, lang: "text" },
      { p: L(
        "One-sentence course story: software-defined systems turn compute, deployment and networking into **programmable resources**, so infrastructure can be automated, reproduced, scaled, monitored and changed with software-engineering practices.",
        "เรื่องของวิชาในประโยคเดียว: software-defined system เปลี่ยน compute, การ deploy และเครือข่ายให้เป็น **ทรัพยากรที่เขียนโปรแกรมได้** จึง automate ทำซ้ำ ขยาย monitor และเปลี่ยนโครงสร้างพื้นฐานได้ด้วยแนวปฏิบัติแบบ software engineering",
      )},
      { summary: [
        L("SDS = software over every layer: servers (VM, cloud, containers), networks (SDN), storage, plus orchestration on top.", "SDS = ซอฟต์แวร์คลุมทุกชั้น: server (VM, cloud, container), network (SDN), storage และ orchestration ด้านบน"),
        L("DevOps' four principles: collaboration, IaC, automation, monitoring.", "หลักสี่ข้อของ DevOps: collaboration, IaC, automation, monitoring"),
        L("CI → continuous delivery (manual prod release) → continuous deployment (automatic to prod).", "CI → continuous delivery (ขึ้น prod ด้วยมือ) → continuous deployment (ขึ้น prod อัตโนมัติ)"),
        L("Deployment is hard because of dependencies, environments, manual steps and constant change; orchestration fixes this.", "deploy ยากเพราะ dependency, environment, ขั้นตอนทำมือ และการเปลี่ยนตลอด orchestration แก้ปัญหานี้"),
      ]},
    ],
  },
  {
    section: PART1,
    title: L("How containers work: namespaces, cgroups and layers", "Container ทำงานอย่างไร: namespace, cgroup และ layer"),
    blocks: [
      { p: L(
        "A program depends on particular versions of libraries, a language runtime, the OS, files and the network. Developers want to build on a laptop, test elsewhere and deploy to production. **How do we build once and run anywhere?** Package the program with everything it needs into a stand-alone unit that runs on any machine: a **container**.",
        "โปรแกรมพึ่ง library, runtime ของภาษา, OS, ไฟล์ และเครือข่ายใน version ที่เฉพาะเจาะจง developer อยากเขียนบน laptop ทดสอบที่อื่น แล้ว deploy ขึ้น production **จะ build ครั้งเดียวแล้วรันได้ทุกที่ได้อย่างไร?** แพ็กโปรแกรมพร้อมทุกอย่างที่ต้องใช้เป็นหน่วยเดียวที่รันได้ทุกเครื่อง นั่นคือ **container**",
      )},
      { h: L("Two existing abstractions, neither enough", "สอง abstraction ที่มีอยู่แล้ว แต่ไม่พอ") },
      { code: `                 Virtual machine                    Process
pro              contains everything the program    uses only what it needs
                 needs; portable
con              too big (whole OS): costly to      shares the machine's resources,
                 create, transfer and start; any    so not isolated; not portable
                 library change = a new VM image`, lang: "text" },
      { p: L(
        "The process has the potential: it is already light. A container is **a process (or group of processes) with extra isolation and limits**, built from three features Linux already has: **namespaces** for isolation, **control groups** for resource control, and a **union file system** for storing images.",
        "process มีศักยภาพเพราะเบาอยู่แล้ว container คือ **process (หรือกลุ่ม process) ที่ถูกแยกและจำกัดเพิ่ม** สร้างจากสามฟีเจอร์ที่ Linux มีอยู่แล้ว: **namespace** สำหรับการแยก, **control group** สำหรับควบคุมทรัพยากร และ **union file system** สำหรับเก็บ image",
      )},
      { h: L("Isolation with namespaces", "การแยกด้วย namespace") },
      { p: L(
        "Processes are already isolated in memory (virtual address spaces), file descriptors and user privileges. They are **not** isolated in shared things like the file system, process list and network. A **namespace** gives a group of processes its own view of one kind of resource. Analogy from the lecture: every student has a school-wide ID, but inside a class they get a class number and only see classmates; the class roster is a namespace.",
        "process ถูกแยกกันอยู่แล้วเรื่อง memory (virtual address space), file descriptor และสิทธิ์ผู้ใช้ แต่ **ไม่ได้** แยกเรื่องของที่ใช้ร่วมกัน เช่น file system, รายการ process และเครือข่าย **namespace** ทำให้กลุ่ม process มองเห็นทรัพยากรประเภทหนึ่งเป็นของตัวเอง เปรียบเทียบในสไลด์: นักเรียนทุกคนมีเลขประจำตัวทั้งโรงเรียน แต่ในห้องจะได้เลขที่ของห้องและเห็นแค่เพื่อนร่วมห้อง รายชื่อห้องก็คือ namespace",
      )},
      { code: `namespace      each namespace has its own…                      try
PID            set of processes (same PID can repeat)           ps, top
Mount          view of mount points / file system               mount
Network        devices, IP addresses, routing table             ip addr
User           user & group database (same IDs can repeat)      cat /etc/passwd
UTS            hostname and domain name                         hostname
IPC            IPC resources, e.g. shared memory                ipcs`, lang: "text" },
      { p: L(
        "Demo from the slides: run `top` in an Ubuntu container and it has a small PID such as 1; on the host the **same process** shows up with a large PID. One process can belong to several PID namespaces, with a different number in each.",
        "ตัวอย่างในสไลด์: รัน `top` ใน container Ubuntu จะได้ PID เล็กๆ เช่น 1 แต่บน host **process ตัวเดียวกัน** จะมี PID ใหญ่ process หนึ่งอยู่ได้หลาย PID namespace และมีหมายเลขต่างกันในแต่ละอัน",
      )},
      { h: L("Resource control with cgroups", "ควบคุมทรัพยากรด้วย cgroup") },
      { p: L(
        "A **control group (cgroup)** groups processes and applies limits on CPU, memory and I/O, so no group takes more than its share. Analogy: each class gets a room with enough seats and a weekly time slot based on its credits. Docker writes the limits as files under `/sys/fs/cgroup/docker/<container-id>/` on the host (visible as `/sys/fs/cgroup/` inside the container).",
        "**control group (cgroup)** จับ process เป็นกลุ่มแล้วจำกัด CPU, memory และ I/O ไม่ให้กลุ่มไหนใช้เกินส่วน เปรียบเทียบ: แต่ละวิชาได้ห้องที่ที่นั่งพอและคาบเรียนต่อสัปดาห์ตามหน่วยกิต Docker เขียนค่าจำกัดเป็นไฟล์ใต้ `/sys/fs/cgroup/docker/<container-id>/` บน host (ข้างใน container เห็นเป็น `/sys/fs/cgroup/`)",
      )},
      { code: `docker run -d --name half --cpus=0.5 --memory=256m ubuntu sleep 1d
docker exec half cat /sys/fs/cgroup/cpu.max     # 50000 100000 → 0.5 CPU
docker exec half cat /sys/fs/cgroup/memory.max  # 268435456
docker stats                                    # real usage

# hard cap vs. relative share
#   cpu.max     = quota per period: "100000 100000" = 1 CPU, "50000 100000" = 0.5 CPU
#   cpu.weight  = share when CPUs are contended (--cpu-shares 1024 → weight 100)
docker run -d --cpuset-cpus=0 --cpu-shares=2048 --name a stress   # both pinned to CPU 0,
docker run -d --cpuset-cpus=0 --cpu-shares=1024 --name b stress   # a gets ~2/3, b ~1/3`, lang: "bash" },
      { tip: L(
        "`cpu.max` is a **ceiling** that applies even when the CPU is idle. `cpu.weight` (`--cpu-shares`) only matters **when containers compete** for the same CPU; that's why the demo pins both to CPU 0 with `--cpuset-cpus=0`.",
        "`cpu.max` คือ **เพดาน** ที่มีผลแม้ CPU ว่าง ส่วน `cpu.weight` (`--cpu-shares`) มีผล **เฉพาะตอนที่ container แย่ง** CPU ตัวเดียวกัน demo จึงตรึงทั้งคู่ไว้ที่ CPU 0 ด้วย `--cpuset-cpus=0`",
      )},
      { h: L("Images, containers and the union file system", "Image, container และ union file system") },
      { p: L(
        "An **image** is an executable package with everything needed to run an app: code, dependencies, config files, environment variables. A **container** is a runtime instance of an image. Image vs container is like **program vs process**.",
        "**image** คือแพ็กเกจที่รันได้ซึ่งมีทุกอย่างที่แอปต้องใช้: โค้ด dependency ไฟล์ config และ environment variable ส่วน **container** คือ instance ที่กำลังรันของ image ความต่างของ image กับ container เหมือน **program กับ process**",
      )},
      { p: L(
        "Storing images in a normal file system is wasteful: many images share the same libraries, and many containers run from the same image but must each see only their own files. A **union file system** (OverlayFS/overlay2, AUFS, Btrfs) stacks several directories as **layers** and shows them as one file system.",
        "เก็บ image ใน file system ปกติจะเปลือง: หลาย image ใช้ library เดียวกัน และหลาย container รันจาก image เดียวกันแต่ต้องเห็นแค่ไฟล์ของตัวเอง **union file system** (OverlayFS/overlay2, AUFS, Btrfs) ซ้อนหลาย directory เป็น **layer** แล้วแสดงเป็น file system เดียว",
      )},
      { code: `   container A            container B
┌──────────────────┐   ┌──────────────────┐
│ writable layer   │   │ writable layer   │   ← per container, copy-on-write
└──────────────────┘   └──────────────────┘
┌─────────────────────────────────────────┐
│ app code                                │   ← image layers:
│ dependencies (python, libs)             │     read-only, shared
│ base layer (ubuntu)                     │
└─────────────────────────────────────────┘`, lang: "text" },
      { list: [
        L("Image layers are **read-only, immutable and shared**; the bottom one is the **base image**.", "layer ของ image เป็น **read-only, เปลี่ยนไม่ได้ และแชร์กัน** ชั้นล่างสุดคือ **base image**"),
        L("Each container gets a thin **writable layer** on top.", "แต่ละ container ได้ **writable layer** บางๆ ด้านบน"),
        L("**Copy-on-write:** when a container modifies a file from a lower layer, the file is first copied up into the writable layer, then changed. The original stays intact for everyone else.", "**Copy-on-write:** เมื่อ container แก้ไฟล์จาก layer ล่าง ไฟล์จะถูก copy ขึ้นมาที่ writable layer ก่อนแล้วจึงแก้ ต้นฉบับยังอยู่เหมือนเดิมสำหรับคนอื่น"),
        L("`docker commit` freezes a container's writable layer into a new read-only layer, creating a new image.", "`docker commit` แช่แข็ง writable layer ของ container เป็น layer read-only ใหม่ ได้ image ใหม่"),
      ]},
      { h: L("Docker", "Docker") },
      { p: L(
        "**Docker** is the platform that made containers practical. It standardised messy server setups into a portable format (Dockerfile + image) and ended 'it works on my machine'. The stack: the Docker CLI talks to the **Docker daemon**, which uses **libcontainer** (now runc) on top of the kernel's cgroups, namespaces and union file system. Docker Desktop on Mac and Windows runs Linux containers inside a small Linux VM.",
        "**Docker** คือ platform ที่ทำให้ container ใช้งานได้จริง มันเปลี่ยนการตั้ง server ที่ยุ่งเหยิงให้เป็นรูปแบบที่พกพาได้ (Dockerfile + image) และยุติปัญหา 'บนเครื่องผมรันได้' โครงสร้าง: Docker CLI คุยกับ **Docker daemon** ซึ่งใช้ **libcontainer** (ปัจจุบันคือ runc) บน cgroup, namespace และ union file system ของ kernel Docker Desktop บน Mac และ Windows รัน Linux container ใน Linux VM เล็กๆ",
      )},
      { code: `                Virtual machine                    Container
abstraction of  physical hardware                  OS resources
contains        full OS + app + libraries          app + libraries + settings
managed by      hypervisor                         container runtime (Docker Engine)
kernel          its own                            shared with host, runs as
                                                   isolated processes in user space
size / boot     GBs, slow                          MBs, fast`, lang: "text" },
      { p: L(
        "Images are shared through **registries**, storage and delivery systems for named images. Docker Hub is the public one. Full name: `registry/username/image_name:tag`. Official images have just a name (`nginx`), others are `user/name`. So `docker pull hello-world` is short for `docker pull docker.io/library/hello-world:latest`. The Docker CLI sends each command to the daemon through the **Docker REST API**. When you `docker run` an image that isn't on the machine, Docker checks locally, pulls it from the registry, creates the container, then starts its command.",
        "image ถูกแชร์ผ่าน **registry** ซึ่งเป็นระบบเก็บและส่ง image ที่มีชื่อ Docker Hub คือ registry สาธารณะ ชื่อเต็มคือ `registry/username/image_name:tag` image ทางการมีแค่ชื่อ (`nginx`) ส่วนอื่นเป็น `user/name` ดังนั้น `docker pull hello-world` คือตัวย่อของ `docker pull docker.io/library/hello-world:latest` Docker CLI ส่งทุกคำสั่งไปที่ daemon ผ่าน **Docker REST API** และเมื่อ `docker run` image ที่ยังไม่มีในเครื่อง Docker จะเช็กในเครื่องก่อน แล้ว pull จาก registry สร้าง container แล้วจึงเริ่มคำสั่งของมัน",
      )},
      { summary: [
        L("VM = portable but heavy; process = light but not isolated or portable; container = isolated, limited process.", "VM = พกพาได้แต่หนัก, process = เบาแต่ไม่แยกและพกพาไม่ได้, container = process ที่ถูกแยกและจำกัด"),
        L("Namespaces (PID, mount, network, user, UTS, IPC) isolate; cgroups limit CPU, memory, I/O.", "namespace (PID, mount, network, user, UTS, IPC) ใช้แยก ส่วน cgroup จำกัด CPU, memory, I/O"),
        L("cpu.max = hard cap; cpu.weight = share under contention.", "cpu.max = เพดานแข็ง, cpu.weight = ส่วนแบ่งตอนแย่งกัน"),
        L("Image = read-only shared layers; container = image + writable copy-on-write layer. Image : container = program : process.", "image = layer read-only ที่แชร์กัน, container = image + writable layer แบบ copy-on-write, image : container = program : process"),
      ]},
    ],
  },
  {
    section: PART1,
    title: L("Docker in practice: commands, storage and networking", "ใช้ Docker จริง: คำสั่ง, storage และ networking"),
    blocks: [
      { h: L("Running containers", "รัน container") },
      { code: `docker run [OPTIONS] IMAGE [COMMAND] [ARGS]
  --name NAME        give the container a name (else a random one)
  -d / --detach      run in the background
  -it                interactive with a terminal
  --rm               remove the container when it stops
  -p HOST:CONTAINER  publish (map) a port
  -v SRC:DEST        mount persistent storage
  -e KEY=VALUE       set an environment variable

docker run ubuntu /bin/echo 'Hello world'   # COMMAND overrides the image default
docker run -it ubuntu bash                  # a shell inside a new container
docker run -d --name web -p 4000:80 nginx   # background web server on localhost:4000`, lang: "bash" },
      { p: L(
        "`-i` keeps STDIN open and `-t` allocates a pseudo-terminal; together, `-it` gives you an interactive shell. Read `-p 4000:80` as **host 4000 → container 80**: the browser on the host uses `localhost:4000` while nginx still listens on port 80 inside.",
        "`-i` เปิด STDIN ค้างไว้ และ `-t` จัดสรร pseudo-terminal ใช้ร่วมกันเป็น `-it` จะได้ shell แบบโต้ตอบ อ่าน `-p 4000:80` ว่า **host 4000 → container 80**: browser บน host ใช้ `localhost:4000` ส่วน nginx ข้างในยังฟัง port 80",
      )},
      { p: L(
        "`docker run` = **new container** = new namespaces and a new cgroup. `docker exec` = **a new process inside an existing container**, joining its namespaces and cgroup. Use `docker exec -it web bash` to get a shell in a running container.",
        "`docker run` = **container ใหม่** = namespace ใหม่และ cgroup ใหม่ ส่วน `docker exec` = **process ใหม่ใน container ที่มีอยู่** เข้าร่วม namespace และ cgroup เดิม ใช้ `docker exec -it web bash` เพื่อเปิด shell ใน container ที่กำลังรัน",
      )},
      { h: L("Life cycle", "วงจรชีวิต") },
      { code: `           create         start              stop / kill
  image ─────────▶ created ─────▶ running ─────────────▶ exited
                                  │  ▲    ◀───────────── │
                           pause  ▼  │ unpause   start   │ rm
                                 paused                  ▼
                                                      removed`, lang: "text" },
      { list: [
        L("`docker stop` sends SIGTERM and waits a **10-second grace period**, then kills. `docker kill` terminates **immediately**.", "`docker stop` ส่ง SIGTERM แล้วรอ **10 วินาที** ก่อน kill ส่วน `docker kill` หยุด **ทันที**"),
        L("A stopped container keeps its code and data (its writable layer). `docker start` reruns the **same command** it was created with.", "container ที่หยุดแล้วยังเก็บโค้ดและข้อมูล (writable layer) ไว้ `docker start` จะรัน **คำสั่งเดิม** ที่ใช้ตอนสร้าง"),
        L("`docker rm` deletes the container and its writable layer. You must remove all containers from an image before `docker image rm`.", "`docker rm` ลบ container และ writable layer ต้องลบ container ทุกตัวที่มาจาก image ก่อนจะ `docker image rm` ได้"),
        L("`docker diff` lists changes in the writable layer (A added, C changed, D deleted); `docker commit` turns them into a new image.", "`docker diff` แสดงการเปลี่ยนใน writable layer (A เพิ่ม, C เปลี่ยน, D ลบ) และ `docker commit` แปลงเป็น image ใหม่"),
        L("A **dangling image** (`<none>:<none>`) is one that lost its name because a newer image took the same name:tag. Clean up with `docker image prune` and `docker container prune`.", "**dangling image** (`<none>:<none>`) คือ image ที่เสียชื่อไปเพราะ image ใหม่ใช้ name:tag เดียวกัน เก็บกวาดด้วย `docker image prune` และ `docker container prune`"),
      ]},
      { code: `docker ps -a                 # all containers (docker container ls --all)
docker images                # docker image ls
docker logs -f web           # follow logs
docker top web               # processes in the container
docker stats                 # live CPU / memory usage
docker inspect web           # low-level JSON: IP, mounts, networks…

# share images: a local registry, or Docker Hub
docker run -d -p 5000:5000 --name registry registry
docker tag hello localhost:5000/my-image && docker push localhost:5000/my-image
docker tag hello USERNAME/hello      # tag with your Docker Hub namespace
docker login
docker push USERNAME/hello
docker pull USERNAME/hello`, lang: "bash" },
      { h: L("Persistent storage", "Storage ถาวร") },
      { p: L(
        "A container is basically a process: files written inside it disappear with the container. To keep data, store it outside the container. Docker gives two ways:",
        "container ก็คือ process ไฟล์ที่เขียนข้างในหายไปพร้อม container ถ้าจะเก็บข้อมูลต้องเก็บไว้นอก container Docker มีสองวิธี:",
      )},
      { code: `# 1. Bind mount: a host directory you choose
docker run -v /home/user/data:/data ubuntu
# 2. Volume: storage created and managed by Docker (/var/lib/docker/volumes/)
docker volume create myvol
docker run -v myvol:/data ubuntu`, lang: "bash" },
      { list: [
        L("**Bind mount:** depends on the host's directory layout; handy for development (edit code on the host, see it in the container).", "**Bind mount:** ขึ้นกับโครงสร้าง directory ของ host สะดวกตอนพัฒนา (แก้โค้ดบน host แล้วเห็นใน container)"),
        L("**Volume:** managed by Docker, independent of host paths, **more portable: the recommended option**.", "**Volume:** Docker จัดการเอง ไม่ขึ้นกับ path ของ host **พกพาได้ดีกว่า จึงเป็นตัวเลือกที่แนะนำ**"),
      ]},
      { h: L("Networking", "Networking") },
      { p: L(
        "Each container gets its own IP (e.g. 172.17.0.2) and is isolated by default. To reach it from outside, **publish** a port: `-p 4000:80` maps host port 4000 to container port 80. Many containers listen on the same port (80, 3306), so each must map to a different host port. `-p 80` alone lets Docker pick a random host port.",
        "แต่ละ container มี IP ของตัวเอง (เช่น 172.17.0.2) และถูกแยกโดยค่าเริ่มต้น ถ้าจะเข้าจากข้างนอกต้อง **publish** port: `-p 4000:80` จับคู่ port 4000 ของ host กับ port 80 ของ container หลาย container ฟัง port เดียวกัน (80, 3306) จึงต้อง map ไป port ของ host คนละตัว `-p 80` อย่างเดียวให้ Docker สุ่ม port ของ host ให้",
      )},
      { code: `host browser ──▶ localhost:4000 ──(port mapping)──▶ nginx 172.17.0.2:80
other container ─────────────────────────────────▶ nginx 172.17.0.2:80`, lang: "text" },
      { p: L(
        "Containers on the **default bridge** network can reach each other only **by IP**: there is no DNS, so `curl nginx` fails. A **user-defined bridge** network has **built-in DNS**, so containers resolve each other by name or alias. Containers on different bridge networks can't talk directly. Bridge networks only connect containers on the same Docker host.",
        "container บน **default bridge** คุยกันได้แค่ **ด้วย IP** เพราะไม่มี DNS `curl nginx` จึงล้มเหลว ส่วน **user-defined bridge** มี **DNS ในตัว** container จึงหากันด้วยชื่อหรือ alias ได้ container ที่อยู่คนละ bridge network คุยกันตรงๆ ไม่ได้ และ bridge network เชื่อมได้แค่ container บน Docker host เดียวกัน",
      )},
      { code: `docker network create mynet
docker network connect mynet nginx          # attach an existing container
docker run -it --network mynet ubuntu_tools # new container joins mynet only
  $ curl nginx                              # works: name resolved by Docker DNS
docker network disconnect mynet nginx

# two networks: only the frontend is reachable from outside
docker network create frontend-network
docker network create backend-network
docker run -d --name db  --network backend-network postgres
docker run -d --name api --network backend-network my-api
docker network connect frontend-network api      # api is on both
docker run -d --name web --network frontend-network -p 80:80 my-web`, lang: "bash" },
      { h: L("Example: resource monitoring", "ตัวอย่าง: monitor ทรัพยากร") },
      { p: L(
        "Three containers on one user-defined network: **Node Exporter** (port 9100) exposes host metrics, **Prometheus** (9090) scrapes them every 15 s, **Grafana** (3000) draws dashboards and keeps its database in a volume.",
        "container สามตัวบน user-defined network เดียวกัน: **Node Exporter** (port 9100) ส่ง metric ของเครื่อง, **Prometheus** (9090) ดึงมาทุก 15 วินาที, **Grafana** (3000) วาด dashboard และเก็บ database ไว้ใน volume",
      )},
      { code: `# prometheus.yml
global:
  scrape_interval: 15s
scrape_configs:
  - job_name: node
    static_configs:
      - targets: ['node-exporter:9100']   # a container name, thanks to mynet's DNS`, lang: "yaml" },
      { code: `docker network create mynet
docker volume create grafana-vol
docker run --rm -d -p 9100:9100 --network mynet --name node-exporter prom/node-exporter
docker run --rm -d -p 9090:9090 --network mynet --name prometheus \\
  -v $PWD/prometheus.yml:/etc/prometheus/prometheus.yml prom/prometheus:v3.0.1
docker run --rm -d -p 3000:3000 --network mynet --name grafana \\
  -v grafana-vol:/var/lib/grafana grafana/grafana:11.4.0`, lang: "bash" },
      { p: L(
        "Then open `localhost:3000` (admin/admin), add Prometheus as a data source at **`http://prometheus:9090`** (a container name, not localhost), create a dashboard, pick a metric, run the query, apply, set the refresh rate and save. Grafana needs the volume because its dashboard database lives in `/var/lib/grafana` and must survive the container being removed.",
        "จากนั้นเปิด `localhost:3000` (admin/admin) เพิ่ม Prometheus เป็น data source ที่ **`http://prometheus:9090`** (ชื่อ container ไม่ใช่ localhost) สร้าง dashboard เลือก metric รัน query กด apply ตั้ง refresh rate แล้วบันทึก Grafana ต้องใช้ volume เพราะ database ของ dashboard อยู่ใน `/var/lib/grafana` และต้องอยู่รอดแม้ container ถูกลบ",
      )},
      { summary: [
        L("run = new container; exec = new process in an existing one.", "run = container ใหม่, exec = process ใหม่ใน container เดิม"),
        L("stop = SIGTERM + 10 s grace; kill = immediate; start reruns the original command.", "stop = SIGTERM + รอ 10 วินาที, kill = ทันที, start รันคำสั่งเดิมซ้ำ"),
        L("Bind mount = host path; volume = Docker-managed, recommended.", "bind mount = path ของ host, volume = Docker จัดการ แนะนำ"),
        L("-p host:container publishes; default bridge has no DNS, user-defined bridge does.", "-p host:container ใช้ publish, default bridge ไม่มี DNS แต่ user-defined bridge มี"),
      ]},
    ],
  },
  {
    section: PART1,
    title: L("Writing Dockerfiles", "การเขียน Dockerfile"),
    blocks: [
      { p: L(
        "A **Dockerfile** is a text file telling the Docker engine how to build an image: which base to start from, which commands to run, which files to add, which environment variables to set, and what to run when a container starts. `docker build -t my-app:1.0 .` builds it; the `.` is the build context, the directory where Docker looks for the Dockerfile and files to copy.",
        "**Dockerfile** คือไฟล์ข้อความที่บอก Docker engine ว่าจะ build image อย่างไร: เริ่มจาก base ไหน รันคำสั่งอะไร เพิ่มไฟล์อะไร ตั้ง environment variable อะไร และรันอะไรเมื่อ container เริ่ม `docker build -t my-app:1.0 .` ใช้ build โดย `.` คือ build context หรือ directory ที่ Docker ใช้หา Dockerfile และไฟล์ที่จะ copy",
      )},
      { code: `FROM <image>            start a build stage from a base image (ubuntu:24.04, python:3.13-slim)
COPY <host> <image>     copy files from the build context into the image
RUN <command>           run a command at build time → a new layer
WORKDIR <dir>           set the working directory for later instructions
ENV <name>=<value>      environment variable, kept in running containers
EXPOSE <port>           document the port the app listens on (≠ publish!)
VOLUME <path>           mark a path as external storage (anonymous volume if none given)
USER <name>             run later instructions and the container as this user
LABEL key="value"       attach metadata to the image (maintainer, version…)
ENTRYPOINT ["cmd",…]    the fixed command a container runs
CMD ["arg",…]           default command, or default args for ENTRYPOINT`, lang: "text" },
      { warn: L(
        "**EXPOSE does not publish.** It is only metadata. The port is reachable from the host only when you run with `-p`.",
        "**EXPOSE ไม่ได้ publish** มันเป็นแค่ metadata port จะเข้าจาก host ได้ก็ต่อเมื่อรันด้วย `-p`",
      )},
      { h: L("ENTRYPOINT and CMD", "ENTRYPOINT และ CMD") },
      { code: `Dockerfile                                     docker run demo …    runs
CMD ["echo","CMD"]                             (nothing)            echo CMD
CMD ["echo","CMD"]                             ls                   ls            ← args replace CMD
ENTRYPOINT ["/bin/echo","EP"]                  (nothing)            /bin/echo EP
ENTRYPOINT ["/bin/echo","EP"]                  hello                /bin/echo EP hello  ← appended
ENTRYPOINT ["/bin/echo","EP"] + CMD ["dflt"]   (nothing)            /bin/echo EP dflt
ENTRYPOINT ["/bin/echo","EP"] + CMD ["dflt"]   hello                /bin/echo EP hello  ← CMD replaced`, lang: "text" },
      { p: L(
        "Rule: arguments to `docker run` **replace CMD** and are **appended to ENTRYPOINT**. Use ENTRYPOINT for a single-purpose image where the main command shouldn't be overridden; to change it anyway, use `docker run --entrypoint`.",
        "กฎ: argument ของ `docker run` จะ **แทนที่ CMD** และ **ต่อท้าย ENTRYPOINT** ใช้ ENTRYPOINT กับ image ที่มีจุดประสงค์เดียวซึ่งไม่ควรเปลี่ยนคำสั่งหลัก ถ้าจำเป็นต้องเปลี่ยนจริงให้ใช้ `docker run --entrypoint`",
      )},
      { h: L("Layers and optimisation", "Layer และการ optimise") },
      { p: L(
        "Each instruction adds a layer, or only metadata (0 B in `docker image history`). Combine related `RUN` steps and clean caches in the **same** RUN, otherwise the deleted files still exist in an earlier layer.",
        "ทุก instruction เพิ่ม layer หรือเพิ่มแค่ metadata (0 B ใน `docker image history`) ให้รวม `RUN` ที่เกี่ยวกันและล้าง cache ใน RUN **เดียวกัน** ไม่อย่างนั้นไฟล์ที่ลบยังอยู่ใน layer ก่อนหน้า",
      )},
      { code: `FROM ubuntu
# one RUN = one layer; clean the apt cache in the same layer
RUN apt-get update && \\
    apt-get install -y iputils-ping net-tools iproute2 curl && \\
    apt-get clean && \\
    rm -rf /var/lib/apt/lists/*
CMD ["bash"]`, lang: "dockerfile" },
      { code: `# a Flask web app
FROM python:3.13-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt   # cached unless requirements change
COPY . .
EXPOSE 5000
ENTRYPOINT ["python", "./index.py"]`, lang: "dockerfile" },
      { warn: L(
        "A web server inside a container must listen on **`0.0.0.0`**, not `127.0.0.1`. Flask's default `localhost` only accepts connections from inside the container, so the published port would get nothing. The lecture's app uses `app.run(host=\"0.0.0.0\", port=5000)` and runs with `docker run -d -p 5000:5000 hello_web`.",
        "web server ใน container ต้องฟังที่ **`0.0.0.0`** ไม่ใช่ `127.0.0.1` ค่าเริ่มต้น `localhost` ของ Flask รับ connection เฉพาะจากใน container port ที่ publish ไว้จึงไม่ได้อะไรเลย แอปในสไลด์ใช้ `app.run(host=\"0.0.0.0\", port=5000)` และรันด้วย `docker run -d -p 5000:5000 hello_web`",
      )},
      { tip: L(
        "Copy `requirements.txt` and install **before** copying the rest of the code. Docker reuses cached layers until something changes, so editing app code won't re-run `pip install`.",
        "copy `requirements.txt` แล้ว install **ก่อน** copy โค้ดที่เหลือ Docker ใช้ layer ใน cache ซ้ำจนกว่าจะมีอะไรเปลี่ยน การแก้โค้ดแอปจึงไม่ต้องรัน `pip install` ใหม่",
      )},
      { h: L("Multi-stage builds", "Multi-stage build") },
      { p: L(
        "Build tools (compilers, SDKs) are needed at build time but not at run time. A **multi-stage build** builds in one stage with a full SDK image, then copies only the output into a small runtime image. Each stage starts with `FROM` and can copy files from earlier stages.",
        "เครื่องมือ build (compiler, SDK) จำเป็นตอน build แต่ไม่จำเป็นตอนรัน **multi-stage build** build ใน stage หนึ่งด้วย image SDK เต็ม แล้ว copy แค่ผลลัพธ์ไปใส่ image runtime ขนาดเล็ก แต่ละ stage เริ่มด้วย `FROM` และ copy ไฟล์จาก stage ก่อนหน้าได้",
      )},
      { code: `FROM golang:1.23 AS build          # stage 1: ~800 MB SDK
WORKDIR /src
COPY main.go .
RUN go build -o /bin/hello ./main.go

FROM scratch                       # stage 2: empty image
COPY --from=build /bin/hello /bin/hello
USER 65534:65534                   # "nobody": scratch has no useradd, so use a numeric UID
CMD ["/bin/hello"]                # final image is just the binary, a few MB`, lang: "dockerfile" },
      { h: L("Security", "ความปลอดภัย") },
      { list: [
        L("**Run as a non-root user.** Containers run as root by default, and container root is UID 0 to the host kernel. If an attacker escapes the container, they may get root on the host. Add `RUN useradd -m appuser` and `USER appuser`.", "**รันด้วยผู้ใช้ที่ไม่ใช่ root** container รันเป็น root โดยค่าเริ่มต้น และ root ใน container คือ UID 0 สำหรับ kernel ของ host ถ้าผู้โจมตีหลุดออกจาก container ได้ ก็อาจได้ root บน host ให้เพิ่ม `RUN useradd -m appuser` และ `USER appuser`"),
        L("**Keep secrets out of image layers.** Layers are immutable: a secret added in one layer stays in history even if a later layer deletes it, and anyone who pulls the image can read it (`docker history`, `docker image inspect`). Never `COPY .env` or `ENV API_KEY=…`; pass secrets at run time (`docker run --env-file .env`) or at build time with `RUN --mount=type=secret` and `docker build --secret id=db_pass,env=DB_PASS`. Also list `.env` in **`.dockerignore`** so it never enters the build context.", "**อย่าเก็บ secret ใน layer ของ image** layer เปลี่ยนไม่ได้: secret ที่ใส่ใน layer หนึ่งยังอยู่ใน history แม้ layer ถัดไปจะลบ และใครที่ pull image ไปก็อ่านได้ (`docker history`, `docker image inspect`) อย่า `COPY .env` หรือ `ENV API_KEY=…` ให้ส่ง secret ตอนรัน (`docker run --env-file .env`) หรือตอน build ด้วย `RUN --mount=type=secret` และ `docker build --secret id=db_pass,env=DB_PASS` และใส่ `.env` ไว้ใน **`.dockerignore`** เพื่อไม่ให้เข้าไปอยู่ใน build context เลย"),
      ]},
      { code: `FROM python:3.13-slim
WORKDIR /app
COPY . .
RUN pip install -r requirements.txt && \\
    useradd -m appuser
USER appuser
CMD ["python", "app.py"]`, lang: "dockerfile" },
      { summary: [
        L("FROM, COPY, RUN, WORKDIR, ENV, EXPOSE, VOLUME, USER, ENTRYPOINT, CMD.", "FROM, COPY, RUN, WORKDIR, ENV, EXPOSE, VOLUME, USER, ENTRYPOINT, CMD"),
        L("run args replace CMD, are appended to ENTRYPOINT; EXPOSE ≠ publish.", "argument ของ run แทนที่ CMD และต่อท้าย ENTRYPOINT, EXPOSE ≠ publish"),
        L("Fewer, combined RUN layers; install deps before copying code; multi-stage for small images.", "รวม RUN ให้ layer น้อย, install dependency ก่อน copy โค้ด, ใช้ multi-stage ให้ image เล็ก"),
        L("Security: USER non-root; secrets at run/build time, never in layers.", "ความปลอดภัย: USER ที่ไม่ใช่ root, ส่ง secret ตอนรันหรือ build ห้ามอยู่ใน layer"),
      ]},
    ],
  },
  {
    section: PART1,
    title: L("Docker Compose: multi-container apps", "Docker Compose: แอปหลาย container"),
    blocks: [
      { p: L(
        "Managing one container with `docker run` and `docker stop` is easy. An app made of several interconnected containers, each managed separately, is error-prone. **Docker Compose** defines and runs a multi-container app as **one unit**, from a YAML file called `compose.yaml` / `compose.yml`.",
        "จัดการ container เดียวด้วย `docker run` และ `docker stop` ง่าย แต่แอปที่ประกอบด้วยหลาย container ที่เชื่อมกันและต้องจัดการแยกทีละตัวนั้นผิดพลาดง่าย **Docker Compose** นิยามและรันแอปหลาย container เป็น **หน่วยเดียว** จากไฟล์ YAML ชื่อ `compose.yaml` / `compose.yml`",
      )},
      { list: [
        L("A **project** is a group of related **services** (containers), networks and volumes managed together. Its name defaults to the directory name (override with `-p`, `COMPOSE_PROJECT_NAME` or a top-level `name:`). Each project gets its own resources, even from the same compose file, and services talk only within their project by default.", "**project** คือกลุ่มของ **service** (container), network และ volume ที่เกี่ยวกันและจัดการร่วมกัน ชื่อตั้งตามชื่อ directory โดยค่าเริ่มต้น (เปลี่ยนได้ด้วย `-p`, `COMPOSE_PROJECT_NAME` หรือ `name:` ระดับบนสุด) แต่ละ project ได้ทรัพยากรของตัวเองแม้ใช้ compose file เดียวกัน และ service คุยกันได้แค่ใน project เดียวกันโดยค่าเริ่มต้น"),
        L("A **service** defines its image (or build), command, networks, ports, CPU/memory limits and number of replicas.", "**service** กำหนด image (หรือ build), คำสั่ง, network, port, ขีดจำกัด CPU/memory และจำนวน replica"),
        L("Top-level elements: `name`, `services`, `networks`, `volumes`, plus optional `configs` and `secrets`.", "element ระดับบนสุด: `name`, `services`, `networks`, `volumes` และ `configs`, `secrets` ที่ไม่บังคับ"),
      ]},
      { p: L(
        "YAML format rules: names of services, networks and volumes are always **keys** (object format). Lists of similar items use **array** format (`ports`, `volumes`). `environment` and `labels` accept both `- KEY=value` and `KEY: value`, but don't mix them in one section.",
        "กฎรูปแบบ YAML: ชื่อ service, network และ volume เป็น **key** เสมอ (แบบ object) รายการของที่เป็นชนิดเดียวกันใช้แบบ **array** (`ports`, `volumes`) ส่วน `environment` และ `labels` ใช้ได้ทั้ง `- KEY=value` และ `KEY: value` แต่ห้ามผสมในส่วนเดียวกัน",
      )},
      { h: L("The monitoring stack as one file", "ระบบ monitor ในไฟล์เดียว") },
      { code: `services:
  node-exporter:
    image: prom/node-exporter:v1.12.0
    container_name: node-exporter
    expose: ["9100"]                  # reachable by other services, not published
    networks: [monitoring]
  prometheus:
    image: prom/prometheus:v3.0.1
    ports: ["9090:9090"]
    volumes:
      - ./prometheus.yml:/etc/prometheus/prometheus.yml
    networks: [monitoring]
  grafana:
    image: grafana/grafana:11.4.0
    ports: ["3000:3000"]
    volumes:
      - grafana-vol:/var/lib/grafana
    networks: [monitoring]

networks:
  monitoring:
    driver: bridge                    # user-defined bridge → DNS by service name
volumes:
  grafana-vol:
    external: true                    # already exists; Compose won't create or delete it`, lang: "yaml" },
      { code: `expose: ["9100"]      reachable by services on the same network; NOT on the host
ports: ["3000:3000"]  published on the host (host:container)

bind mount    ./prometheus.yml:/etc/prometheus/prometheus.yml   a specific host file
named volume  grafana-vol:/var/lib/grafana                      Docker-managed data
              (external: true → must already exist; otherwise Compose creates it
               on first use and reuses it later)`, lang: "text" },
      { h: L("Commands", "คำสั่ง") },
      { code: `docker compose up -d              # create & start everything in the background
docker compose up --build -d      # rebuild images first
docker compose ps / top / logs    # services, processes, logs
docker compose ls                 # list projects
docker compose exec web bash      # run a command in a service container
docker compose stop / start       # pause the project without removing it
docker compose down               # stop and REMOVE containers + networks
docker compose down -v            # … and the project's (non-external) volumes
docker compose up --scale web=3 -d

# pick the project: cd into its folder, or -p <name>, or -f <path/compose.yml>`, lang: "bash" },
      { p: L(
        "`docker compose up` is **idempotent**: running it again compares the file with what's running. If everything matches, nothing happens; if something differs, only the affected elements are recreated or removed. That's the declarative idea: you describe the desired state, the tool converges to it.",
        "`docker compose up` เป็น **idempotent**: รันซ้ำจะเทียบไฟล์กับของที่กำลังรัน ถ้าตรงกันหมดก็ไม่ทำอะไร ถ้าต่างก็สร้างใหม่หรือลบเฉพาะส่วนที่เกี่ยว นี่คือแนวคิด declarative: บรรยายสถานะที่ต้องการ แล้วเครื่องมือทำให้ไปถึงสถานะนั้น",
      )},
      { h: L("Example: a visit counter with replicas", "ตัวอย่าง: ตัวนับผู้เข้าชมพร้อม replica") },
      { code: `services:
  web:
    build: ./web                      # build from ./web/Dockerfile
    ports: ["5000"]                   # container port only: replicas get random host ports
    environment:
      - MONGO_URL=mongodb://mongo:27017/mydb
    restart: always
    depends_on: [mongo]               # start mongo first
    deploy:
      replicas: 3
      resources:
        limits:       { cpus: '0.5',  memory: 512M }   # maximum
        reservations: { cpus: '0.25', memory: 256M }   # guaranteed minimum
  mongo:
    image: mongo
    volumes: [mongo-data:/data/db]
volumes:
  mongo-data:`, lang: "yaml" },
      { list: [
        L("All replicas share one MongoDB, so the count keeps rising whichever replica you hit.", "ทุก replica ใช้ MongoDB ตัวเดียวกัน ตัวนับจึงเพิ่มขึ้นเรื่อยๆ ไม่ว่าจะเข้า replica ไหน"),
        L("A replicated service can't publish a fixed host port (`5000:5000` would clash) or set `container_name` (names must be unique).", "service ที่มีหลาย replica ใช้ port ของ host แบบตายตัวไม่ได้ (`5000:5000` จะชนกัน) และตั้ง `container_name` ไม่ได้ (ชื่อต้องไม่ซ้ำ)"),
        L("Scaling 3 → 1 removes replicas; 1 → 5 adds new ones with new numbers (web-4, web-5…).", "ลด 3 → 1 จะลบ replica ออก ส่วน 1 → 5 จะเพิ่มตัวใหม่ที่มีหมายเลขใหม่ (web-4, web-5…)"),
      ]},
      { warn: L(
        "`depends_on` only controls **start order**: web starts after mongo's container starts, not after MongoDB is ready to accept connections. For readiness, add a `healthcheck` to mongo and use `depends_on: { mongo: { condition: service_healthy } }`, or make the app retry.",
        "`depends_on` คุมแค่ **ลำดับการเริ่ม**: web เริ่มหลัง container ของ mongo เริ่ม ไม่ใช่หลัง MongoDB พร้อมรับ connection ถ้าต้องการรอให้พร้อม ให้เพิ่ม `healthcheck` ให้ mongo แล้วใช้ `depends_on: { mongo: { condition: service_healthy } }` หรือให้แอป retry เอง",
      )},
      { h: L("Network segmentation", "การแบ่ง network") },
      { code: `networks:
  frontend: { driver: bridge }           # public-facing
  backend:  { driver: bridge, internal: true }   # no external access
services:
  nginx:                                  # load balancer
    image: nginx
    ports: ["80:80"]
    networks: [frontend]
  web:                                    # app server: on both
    image: my-app
    networks: [frontend, backend]
  db:
    image: postgres:16
    networks: [backend]                   # reachable only from backend, no ports`, lang: "yaml" },
      { h: L("Next problem: many hosts", "ปัญหาถัดไป: หลายเครื่อง") },
      { p: L(
        "Compose runs on **one host**. Put Node Exporter on a Raspberry Pi and Prometheus/Grafana on a laptop, and the two user-defined networks don't know each other; you have to point Prometheus at the Pi's IP by hand. Managing many containers across many hosts needs a **container orchestrator**.",
        "Compose รันบน **เครื่องเดียว** ถ้าวาง Node Exporter บน Raspberry Pi และวาง Prometheus/Grafana บน laptop สอง user-defined network จะไม่รู้จักกัน ต้องตั้ง Prometheus ให้ชี้ไปที่ IP ของ Pi เอง การจัดการ container จำนวนมากบนหลายเครื่องต้องใช้ **container orchestrator**",
      )},
      { code: `              Docker Compose                     Kubernetes
scope         local dev, small deployments       large production clusters
setup         one YAML file, compose up          control plane, kubelet, network plugins
learning      low, good for prototyping          steep: Pods, Services, Deployments, Ingress…
scale         one host, a few containers         thousands of containers on many hosts
networking    single-host networks, DNS by name  cluster-wide networking, DNS, load balancing
storage       simple volumes                     persistent volumes, advanced storage
resilience    no multi-node scheduler/failover   self-healing, restarts, rolling updates,
                                                 autoscaling
typical use   dev/test, teaching, small apps     production microservices, HA apps`, lang: "text" },
      { tip: L(
        "One-minute mental model: a **Dockerfile** builds ONE image; **Compose** runs MULTIPLE services together on ONE host; **Kubernetes** manages containers across MULTIPLE hosts.",
        "ภาพรวมในหนึ่งนาที: **Dockerfile** build image เดียว, **Compose** รันหลาย service ด้วยกันบนเครื่องเดียว, **Kubernetes** จัดการ container ข้ามหลายเครื่อง",
      )},
      { summary: [
        L("Compose = project of services + networks + volumes in compose.yml, managed as one unit.", "Compose = project ของ service + network + volume ใน compose.yml จัดการเป็นหน่วยเดียว"),
        L("up -d / down (removes containers and networks; volumes only with -v); up is idempotent.", "up -d / down (ลบ container และ network, volume ลบเฉพาะเมื่อใส่ -v), up เป็น idempotent"),
        L("Replicas: no fixed host port, no container_name; deploy.resources limits vs reservations.", "replica: ห้ามใช้ host port ตายตัวและ container_name, deploy.resources มี limits กับ reservations"),
        L("depends_on = start order, not readiness; internal: true = no external access.", "depends_on = ลำดับการเริ่ม ไม่ใช่ความพร้อม, internal: true = เข้าจากภายนอกไม่ได้"),
        L("One host → Compose; many hosts → Kubernetes.", "เครื่องเดียว → Compose, หลายเครื่อง → Kubernetes"),
      ]},
    ],
  },
];
