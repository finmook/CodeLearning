import { L, type Lesson } from "../types";

const FOUND = L("Foundations", "พื้นฐาน");
const APPS = L("Running apps", "การรัน app");
const CONFIG = L("Configuration & health", "Config และสุขภาพของ app");
const OPS = L("State, scaling & operations", "State, การ scale และการดูแลระบบ");

export const lessons: Lesson[] = [
  {
    section: FOUND,
    title: L("Why orchestration?", "ทำไมต้องมี orchestration?"),
    blocks: [
      { p: L(
        "Docker runs containers on **one** machine. That's enough on your laptop. Now imagine your shop app is popular. You need 10 copies of the API spread over 5 servers so one dead server doesn't take the site down. At 2 a.m. a server's disk fails. Who notices? Who starts the lost containers somewhere else? Who updates the load balancer? When you deploy version 1.5, who replaces 10 containers one by one so users never see an error?",
        "Docker รัน container บนเครื่อง **เดียว** ซึ่งพอสำหรับ laptop ของเรา ทีนี้ลองนึกว่า app ร้านค้าของเราดังขึ้นมา เราต้องมี API 10 สำเนากระจายอยู่บน server 5 เครื่อง เพื่อให้ server ตายไปหนึ่งเครื่องแล้วเว็บไม่ล่ม ตีสอง disk ของ server เครื่องหนึ่งเสีย ใครจะรู้? ใครจะเปิด container ที่หายไปบนเครื่องอื่น? ใครจะอัปเดต load balancer? ตอน deploy เวอร์ชัน 1.5 ใครจะเปลี่ยน container 10 ตัวทีละตัวเพื่อไม่ให้ผู้ใช้เห็น error เลย?",
      )},
      { p: L(
        "Doing all of that by hand, or with home-made scripts, is slow and error-prone. A **container orchestrator** does it automatically. **Kubernetes** (often written **K8s**: K, 8 letters, s) is the most widely used one. It started at Google and is now an open-source project used by almost every cloud provider.",
        "การทำทั้งหมดนี้ด้วยมือหรือด้วย script ที่เขียนเองช้าและพลาดง่าย **container orchestrator** ทำเรื่องเหล่านี้ให้อัตโนมัติ **Kubernetes** (มักเขียนว่า **K8s** คือ K ตามด้วยตัวอักษร 8 ตัวแล้วจบด้วย s) คือตัวที่ใช้กันมากที่สุด มันเริ่มที่ Google และตอนนี้เป็นโปรเจกต์ open source ที่ cloud provider แทบทุกเจ้าใช้",
      )},
      { h: L("What an orchestrator does for you", "orchestrator ทำอะไรให้เราบ้าง") },
      { list: [
        L("**Scheduling:** decides which server (node) each container runs on, based on free CPU and memory.", "**Scheduling:** ตัดสินว่า container แต่ละตัวจะรันบน server (node) ไหน โดยดูจาก CPU และ memory ที่เหลือ"),
        L("**Self-healing:** restarts crashed containers and replaces ones lost with a dead node.", "**Self-healing:** restart container ที่ crash และสร้างตัวใหม่แทนตัวที่หายไปพร้อมกับ node ที่ตาย"),
        L("**Service discovery and load balancing:** gives a group of containers one stable name and spreads traffic across them.", "**Service discovery และ load balancing:** ให้กลุ่มของ container มีชื่อเดียวที่คงที่ และกระจาย traffic ไปยังทุกตัว"),
        L("**Rolling updates and rollbacks:** replaces old versions with new ones gradually, and can go back.", "**Rolling update และ rollback:** เปลี่ยนเวอร์ชันเก่าเป็นเวอร์ชันใหม่ทีละน้อย และย้อนกลับได้"),
        L("**Scaling:** adds or removes copies when load changes.", "**Scaling:** เพิ่มหรือลดจำนวนสำเนาเมื่อโหลดเปลี่ยน"),
        L("**Config and secrets:** injects settings into containers without rebuilding images.", "**Config และ secret:** ส่งค่าตั้งค่าเข้าไปใน container โดยไม่ต้อง build image ใหม่"),
      ]},
      { h: L("Declarative, not imperative", "Declarative ไม่ใช่ imperative") },
      { p: L(
        "This is the most important idea in the whole track. With Docker you give **imperative** commands: \"run this container\", \"stop that one\". With Kubernetes you write a **declarative** description of what you want to exist: \"there should be 3 copies of `shop-api:1.4` running\". You save it as a YAML file and hand it to the cluster. You never say *how* to get there.",
        "นี่คือแนวคิดที่สำคัญที่สุดของทั้งหัวข้อนี้ ใน Docker เราให้คำสั่งแบบ **imperative** เช่น \"รัน container นี้\", \"หยุดตัวนั้น\" แต่ใน Kubernetes เราเขียนคำอธิบายแบบ **declarative** ว่าต้องการให้มีอะไรอยู่ เช่น \"ต้องมี `shop-api:1.4` รันอยู่ 3 สำเนา\" เราเก็บไว้เป็นไฟล์ YAML แล้วส่งให้ cluster โดยไม่เคยบอกเลยว่าต้องไปถึงตรงนั้น *อย่างไร*",
      )},
      { p: L(
        "A good comparison is a thermostat. You don't turn the heater on and off yourself. You set the **desired** temperature to 25 °C. The thermostat keeps measuring the **actual** temperature and switches the heater on or off to close the gap. Kubernetes works the same way with containers.",
        "ตัวอย่างเปรียบเทียบที่ดีคือเครื่องควบคุมอุณหภูมิ เราไม่ได้เปิดปิดเครื่องทำความร้อนเอง เราตั้งอุณหภูมิ **ที่ต้องการ** ไว้ที่ 25 °C แล้วเครื่องจะวัดอุณหภูมิ **จริง** อยู่ตลอด และเปิดหรือปิดเครื่องทำความร้อนเพื่อปิดช่องว่าง Kubernetes ทำงานแบบเดียวกันกับ container",
      )},
      { h: L("The reconciliation loop", "Reconciliation loop") },
      { p: L(
        "Inside Kubernetes, small programs called **controllers** run a never-ending loop: observe the actual state, compare it with the desired state, and take one step to reduce the difference. Then repeat. This loop is called **reconciliation**.",
        "ภายใน Kubernetes มีโปรแกรมเล็กๆ ที่เรียกว่า **controller** ทำงานเป็น loop ไม่รู้จบ: ดูสถานะจริง เทียบกับสถานะที่ต้องการ แล้วทำหนึ่งขั้นเพื่อลดความต่าง จากนั้นทำซ้ำ loop นี้เรียกว่า **reconciliation** (การปรับให้ตรงกัน)",
      )},
      { code: `          ┌──────────────────────────────────────────┐
          ▼                                          │
   observe actual state  ──▶  compare with desired  ──▶  act on the difference
   "2 pods running"           "want 3"                  "create 1 pod"`, lang: "text" },
      { p: L(
        "Follow one example. You declared 3 replicas. A node crashes and takes one pod with it. The controller sees 2 running pods, compares with 3, and creates a new pod. The scheduler puts it on a healthy node. Nobody had to wake up. The same loop handles deploys: change the image to 1.5, and the controller sees that the pods don't match the new desired state, so it replaces them.",
        "ลองไล่ตัวอย่างหนึ่ง เราประกาศว่าต้องการ 3 replica แล้ว node หนึ่ง crash พา pod ไปด้วยหนึ่งตัว controller เห็นว่ามี pod รันอยู่ 2 ตัว เทียบกับ 3 แล้วสร้าง pod ใหม่ scheduler วางมันลงบน node ที่ยังดีอยู่ ไม่มีใครต้องตื่นขึ้นมา loop เดียวกันนี้จัดการการ deploy ด้วย เปลี่ยน image เป็น 1.5 แล้ว controller จะเห็นว่า pod ไม่ตรงกับสถานะใหม่ที่ต้องการ จึงแทนที่มัน",
      )},
      { h: L("When you don't need Kubernetes", "เมื่อไหร่ที่ไม่จำเป็นต้องใช้ Kubernetes") },
      { p: L(
        "Kubernetes is powerful but complex. A small project on one server is often fine with Docker Compose, or with a managed platform such as Cloud Run, Fly.io or Render. Kubernetes pays off when you have many services, several servers, a team that needs a common way to deploy, or strict uptime requirements.",
        "Kubernetes ทรงพลังแต่ซับซ้อน โปรเจกต์เล็กๆ บน server เครื่องเดียวมักใช้ Docker Compose ก็พอ หรือใช้ platform สำเร็จรูปอย่าง Cloud Run, Fly.io หรือ Render Kubernetes คุ้มค่าเมื่อมีหลาย service, หลาย server, ทีมที่ต้องการวิธี deploy แบบเดียวกัน หรือมีข้อกำหนดเรื่อง uptime ที่เข้มงวด",
      )},
      { tip: L(
        "In interviews, \"Kubernetes is declarative and controllers reconcile actual state towards desired state\" is the one sentence that shows you understand it. Everything else (self-healing, rolling updates, scaling) follows from that loop.",
        "ในการสัมภาษณ์ ประโยค \"Kubernetes เป็นแบบ declarative และ controller คอยปรับสถานะจริงให้ตรงกับสถานะที่ต้องการ\" คือประโยคเดียวที่แสดงว่าเราเข้าใจมัน ทุกอย่างที่เหลือ (self-healing, rolling update, scaling) เป็นผลมาจาก loop นั้น",
      )},
      { summary: [
        L("Orchestrators schedule, heal, load-balance, update and scale containers across many machines.", "orchestrator จัดวาง, ซ่อม, กระจาย traffic, อัปเดต และ scale container บนหลายเครื่อง"),
        L("Kubernetes is declarative: you describe the desired state in YAML.", "Kubernetes เป็นแบบ declarative: เราอธิบายสถานะที่ต้องการเป็น YAML"),
        L("Controllers run a reconciliation loop: observe, compare, act, repeat.", "controller ทำงานเป็น reconciliation loop: ดู เทียบ แก้ แล้วทำซ้ำ"),
        L("For small single-server projects, Compose or a managed platform may be enough.", "โปรเจกต์เล็กบน server เดียว ใช้ Compose หรือ platform สำเร็จรูปก็อาจพอ"),
      ]},
    ],
  },
  {
    section: FOUND,
    title: L("Cluster architecture", "สถาปัตยกรรมของ cluster"),
    blocks: [
      { p: L(
        "A Kubernetes **cluster** is a group of machines working together. Knowing which component does what helps enormously when debugging: \"the pod is Pending\" is a scheduler question, \"the image won't pull\" is a kubelet question. This lesson names each part and then follows one `kubectl apply` all the way to a running container.",
        "**cluster** ของ Kubernetes คือกลุ่มของเครื่องที่ทำงานร่วมกัน การรู้ว่าแต่ละส่วนทำอะไรช่วยได้มากตอน debug เช่น \"pod ค้างที่ Pending\" เป็นเรื่องของ scheduler ส่วน \"ดึง image ไม่ได้\" เป็นเรื่องของ kubelet บทนี้บอกชื่อแต่ละส่วน แล้วตามคำสั่ง `kubectl apply` หนึ่งครั้งไปจนถึง container ที่รันอยู่",
      )},
      { h: L("Two halves: control plane and nodes", "สองส่วน: control plane และ node") },
      { code: `┌──────────────────────── control plane (the brain) ────────────────────────┐
│                                                                           │
│  kube-apiserver ◀──▶ etcd            kube-scheduler     controller-manager │
│  (front door, the     (database of    (picks a node     (reconciliation    │
│   only one that        desired and     for new pods)      loops)           │
│   talks to etcd)       actual state)                                       │
└───────────────▲───────────────────────────────────────────────────────────┘
                │  everything talks to the API server
   ┌────────────┴─────────────┬──────────────────────────┐
┌──┴───────────────┐   ┌──────┴───────────┐   ┌──────────┴───────┐
│ node 1 (worker)  │   │ node 2 (worker)  │   │ node 3 (worker)  │
│ kubelet          │   │ kubelet          │   │ kubelet          │
│ kube-proxy       │   │ kube-proxy       │   │ kube-proxy       │
│ container runtime│   │ container runtime│   │ container runtime│
│ [pod] [pod]      │   │ [pod]            │   │ [pod] [pod] [pod]│
└──────────────────┘   └──────────────────┘   └──────────────────┘`, lang: "text" },
      { h: L("Control plane components", "ส่วนประกอบของ control plane") },
      { list: [
        L("**kube-apiserver:** the front door. `kubectl`, controllers, kubelets and your CI all talk to it over HTTPS. It checks who you are, validates objects and stores them.", "**kube-apiserver:** ประตูหน้า `kubectl`, controller, kubelet และ CI ของเราล้วนคุยกับมันผ่าน HTTPS มันตรวจสอบว่าเราเป็นใคร ตรวจความถูกต้องของ object แล้วเก็บไว้"),
        L("**etcd:** a key-value database holding the whole cluster state. Only the API server talks to it directly. Lose etcd without a backup and you lose the cluster's memory.", "**etcd:** database แบบ key-value ที่เก็บสถานะทั้งหมดของ cluster มีแค่ API server ที่คุยกับมันโดยตรง ถ้า etcd หายไปโดยไม่มี backup ก็เท่ากับ cluster สูญเสียความจำ"),
        L("**kube-scheduler:** watches for new pods with no node assigned and picks the best node, based on resource requests, constraints and spreading.", "**kube-scheduler:** เฝ้าดู pod ใหม่ที่ยังไม่มี node แล้วเลือก node ที่เหมาะที่สุด โดยดูจาก resource request, ข้อจำกัด และการกระจาย"),
        L("**kube-controller-manager:** runs the built-in controllers (Deployment, ReplicaSet, Job, Node and more). Each one runs a reconciliation loop.", "**kube-controller-manager:** รัน controller ที่มีมาในตัว (Deployment, ReplicaSet, Job, Node และอื่นๆ) แต่ละตัวทำงานเป็น reconciliation loop"),
      ]},
      { h: L("Node components", "ส่วนประกอบของ node") },
      { list: [
        L("**kubelet:** an agent on every node. It asks the API server \"which pods are assigned to me?\", tells the container runtime to start them, runs their health probes and reports status back.", "**kubelet:** agent บนทุก node มันถาม API server ว่า \"pod ไหนถูกมอบหมายให้ฉัน?\" สั่ง container runtime ให้เปิด pod เหล่านั้น รัน health probe และรายงานสถานะกลับไป"),
        L("**Container runtime:** the software that actually runs containers, usually **containerd** or CRI-O. Images built with Docker run fine on it, because they follow the same OCI image standard.", "**Container runtime:** ซอฟต์แวร์ที่รัน container จริงๆ ส่วนใหญ่คือ **containerd** หรือ CRI-O image ที่ build ด้วย Docker รันบนมันได้ปกติ เพราะใช้มาตรฐาน image แบบ OCI เดียวกัน"),
        L("**kube-proxy:** programs the node's network rules so traffic sent to a Service reaches one of its pods.", "**kube-proxy:** ตั้งกฎ network ของ node เพื่อให้ traffic ที่ส่งไปหา Service ไปถึง pod ตัวใดตัวหนึ่งของมัน"),
      ]},
      { h: L("Following one kubectl apply", "ตามคำสั่ง kubectl apply หนึ่งครั้ง") },
      { p: L(
        "Here is what happens, step by step, when you apply a Deployment with 3 replicas. Notice that no component orders another one around. Each one **watches** the API server for objects it cares about and reacts.",
        "นี่คือสิ่งที่เกิดขึ้นทีละขั้น เมื่อเรา apply Deployment ที่มี 3 replica สังเกตว่าไม่มีส่วนไหนสั่งงานส่วนอื่นโดยตรง แต่ละส่วน **เฝ้าดู** object ที่ตัวเองสนใจใน API server แล้วตอบสนอง",
      )},
      { code: `1. kubectl apply -f deploy.yaml  ──▶ API server validates it, stores the Deployment in etcd
2. Deployment controller sees a new Deployment  ──▶ creates a ReplicaSet
3. ReplicaSet controller sees "want 3, have 0"   ──▶ creates 3 Pod objects (no node yet)
4. Scheduler sees 3 unscheduled pods             ──▶ assigns each to a node
5. kubelet on each node sees a pod assigned to it ──▶ pulls the image, starts the container
6. kubelet runs probes and reports "Running / Ready" back to the API server`, lang: "text" },
      { tip: L(
        "This chain tells you where to look when something is stuck. Pod has no node (`Pending`)? Step 4, the scheduler: look at events. Pod has a node but the image won't pull? Step 5, the kubelet. Running but not Ready? Step 6, the probes.",
        "สายโซ่นี้บอกว่าต้องไปดูที่ไหนเมื่อมีอะไรติดขัด pod ยังไม่มี node (`Pending`)? ขั้นที่ 4 คือ scheduler ให้ดู event pod มี node แล้วแต่ดึง image ไม่ได้? ขั้นที่ 5 คือ kubelet รันอยู่แต่ไม่ Ready? ขั้นที่ 6 คือ probe",
      )},
      { h: L("Managed clusters", "Cluster แบบ managed") },
      { p: L(
        "Running the control plane yourself is hard work (backups of etcd, upgrades, certificates). Most teams use a **managed** service such as Amazon EKS, Google GKE or Azure AKS. The cloud provider runs the control plane; you only manage your workloads and, often, the worker nodes. For learning, run a small local cluster (next lesson).",
        "การดูแล control plane เองเป็นงานหนัก (backup ของ etcd, การอัปเกรด, certificate) ทีมส่วนใหญ่จึงใช้บริการแบบ **managed** อย่าง Amazon EKS, Google GKE หรือ Azure AKS cloud provider ดูแล control plane ให้ เราดูแลแค่ workload ของเรา และบ่อยครั้งก็ worker node ด้วย สำหรับการเรียน ให้รัน cluster เล็กๆ ในเครื่อง (บทถัดไป)",
      )},
      { summary: [
        L("Control plane: API server (front door), etcd (state), scheduler (placement), controllers (loops).", "control plane: API server (ประตูหน้า), etcd (สถานะ), scheduler (เลือกที่วาง), controller (loop)"),
        L("Each node: kubelet (runs pods), container runtime (containerd), kube-proxy (Service networking).", "แต่ละ node: kubelet (รัน pod), container runtime (containerd), kube-proxy (network ของ Service)"),
        L("Components watch the API server and react; nobody calls anybody directly.", "ทุกส่วนเฝ้าดู API server แล้วตอบสนอง ไม่มีใครเรียกใครโดยตรง"),
        L("Pending → scheduler; image errors → kubelet; not Ready → probes.", "Pending → scheduler, ปัญหา image → kubelet, ไม่ Ready → probe"),
      ]},
    ],
  },
  {
    section: FOUND,
    title: L("kubectl and YAML manifests", "kubectl และ manifest แบบ YAML"),
    blocks: [
      { p: L(
        "You talk to a cluster with **`kubectl`** (pronounced \"cube control\" or \"cube cuddle\"), and you describe objects in YAML files called **manifests**. Before learning specific objects, let's set up a practice cluster, learn the shape that every manifest shares, and learn the handful of commands you will type a hundred times a day.",
        "เราคุยกับ cluster ด้วย **`kubectl`** (อ่านว่า \"คิวบ์คอนโทรล\" หรือ \"คิวบ์คัดเดิล\") และอธิบาย object ในไฟล์ YAML ที่เรียกว่า **manifest** ก่อนเรียน object แต่ละชนิด มาตั้ง cluster สำหรับฝึก เรียนรูปแบบที่ manifest ทุกไฟล์มีร่วมกัน และคำสั่งไม่กี่คำสั่งที่จะได้พิมพ์วันละเป็นร้อยครั้ง",
      )},
      { h: L("A local practice cluster", "cluster ในเครื่องสำหรับฝึก") },
      { list: [
        L("**Docker Desktop** or **OrbStack:** tick \"Enable Kubernetes\" in settings. Easiest if you already use them.", "**Docker Desktop** หรือ **OrbStack:** ติ๊ก \"Enable Kubernetes\" ในหน้า settings ง่ายที่สุดถ้าใช้อยู่แล้ว"),
        L("**kind** (Kubernetes in Docker): `kind create cluster` runs a whole cluster inside Docker containers. Great for CI.", "**kind** (Kubernetes in Docker): `kind create cluster` รัน cluster ทั้งตัวใน container ของ Docker เหมาะกับ CI"),
        L("**minikube:** `minikube start`, with handy add-ons such as `minikube addons enable ingress`.", "**minikube:** `minikube start` มี add-on ที่สะดวก เช่น `minikube addons enable ingress`"),
      ]},
      { code: `$ kubectl get nodes
NAME       STATUS   ROLES           AGE   VERSION
orbstack   Ready    control-plane   2d    v1.33.1

$ kubectl config get-contexts          # which clusters can I talk to?
CURRENT   NAME         CLUSTER      AUTHINFO
*         orbstack     orbstack     orbstack
          staging      staging      ci-user
$ kubectl config use-context staging   # switch clusters`, lang: "bash" },
      { warn: L(
        "`kubectl` acts on whatever **context** is current. Many production accidents start with someone running a delete while pointed at production instead of their local cluster. Check with `kubectl config current-context` before anything destructive, and consider showing the context in your shell prompt.",
        "`kubectl` ทำงานกับ **context** ที่เลือกอยู่ในขณะนั้น อุบัติเหตุใน production หลายครั้งเริ่มจากการที่ใครสักคนสั่งลบขณะที่ชี้ไปที่ production แทนที่จะเป็น cluster ในเครื่อง ให้ตรวจด้วย `kubectl config current-context` ก่อนทำอะไรที่ทำลายข้อมูล และควรแสดง context ไว้ใน prompt ของ shell",
      )},
      { h: L("The shape of every manifest", "รูปแบบของ manifest ทุกไฟล์") },
      { p: L(
        "Every Kubernetes object, whatever its kind, has the same four top-level fields. Learn these once and every manifest becomes easier to read.",
        "object ทุกตัวของ Kubernetes ไม่ว่าจะเป็นชนิดไหน มี field ระดับบนสุดสี่ตัวเหมือนกัน เรียนครั้งเดียวแล้วจะอ่าน manifest ทุกไฟล์ได้ง่ายขึ้น",
      )},
      { code: `apiVersion: v1          # which API group/version defines this kind
kind: Pod               # what type of object
metadata:               # identity: name, namespace, labels, annotations
  name: hello
  labels:
    app: hello
spec:                   # the DESIRED state (you write this)
  containers:
    - name: hello
      image: nginx:1.27
# status:               # the ACTUAL state (Kubernetes writes this; never put it in your file)`, lang: "yaml" },
      { list: [
        L("**apiVersion:** `v1` for core objects (Pod, Service, ConfigMap, Secret), `apps/v1` for Deployment/StatefulSet/DaemonSet, `batch/v1` for Job/CronJob, `networking.k8s.io/v1` for Ingress, `autoscaling/v2` for HPA.", "**apiVersion:** `v1` สำหรับ object หลัก (Pod, Service, ConfigMap, Secret), `apps/v1` สำหรับ Deployment/StatefulSet/DaemonSet, `batch/v1` สำหรับ Job/CronJob, `networking.k8s.io/v1` สำหรับ Ingress และ `autoscaling/v2` สำหรับ HPA"),
        L("**kind:** the object type. Case matters: `Deployment`, not `deployment`.", "**kind:** ชนิดของ object ตัวพิมพ์เล็กใหญ่มีผล: `Deployment` ไม่ใช่ `deployment`"),
        L("**metadata:** `name` must be unique per kind in a namespace. `labels` are tags used to find objects.", "**metadata:** `name` ต้องไม่ซ้ำกันภายในชนิดเดียวกันใน namespace เดียวกัน ส่วน `labels` คือ tag ที่ใช้หา object"),
        L("**spec** vs **status:** `spec` is your wish, `status` is reality. Controllers work to make `status` match `spec`.", "**spec** กับ **status:** `spec` คือสิ่งที่เราต้องการ `status` คือความจริง controller ทำงานเพื่อให้ `status` ตรงกับ `spec`"),
      ]},
      { tip: L(
        "Forgot a field name? `kubectl explain` prints the built-in documentation for any field, straight from your cluster's version. Try `kubectl explain deployment.spec.strategy` or `kubectl explain pod.spec.containers.resources`.",
        "ลืมชื่อ field? `kubectl explain` แสดงเอกสารในตัวของ field ใดก็ได้ ตรงตามเวอร์ชันของ cluster เรา ลอง `kubectl explain deployment.spec.strategy` หรือ `kubectl explain pod.spec.containers.resources`",
      )},
      { h: L("YAML gotchas", "จุดที่ต้องระวังใน YAML") },
      { list: [
        L("Indentation is structure. Use **spaces, never tabs**. A list item under `containers:` must be indented consistently.", "การย่อหน้าคือโครงสร้าง ใช้ **ช่องว่าง ห้ามใช้ tab** รายการใต้ `containers:` ต้องย่อหน้าให้สม่ำเสมอ"),
        L("`-` starts a list item. `containers` is a list, even with one container.", "`-` เริ่มรายการใน list `containers` เป็น list แม้จะมี container ตัวเดียว"),
        L("`---` separates several objects in one file.", "`---` คั่นหลาย object ในไฟล์เดียว"),
        L("Quote values that look like numbers or booleans when they must be strings: `\"8080\"`, `\"true\"`, `\"1.10\"`. Environment variable values must be strings.", "ใส่เครื่องหมายคำพูดให้ค่าที่ดูเหมือนตัวเลขหรือ boolean ถ้าต้องเป็น string เช่น `\"8080\"`, `\"true\"`, `\"1.10\"` ค่าของ environment variable ต้องเป็น string"),
      ]},
      { h: L("The core commands", "คำสั่งหลัก") },
      { code: `kubectl apply -f hello.yaml           # create or update (declarative, safe to repeat)
kubectl apply -f k8s/                 # every file in a folder
kubectl get pods                      # list (also: deploy, svc, ing, cm, secret, all)
kubectl get pod hello -o yaml         # full object, including status
kubectl get pods -o wide              # extra columns: node, pod IP
kubectl get pods -w                   # watch for changes live
kubectl describe pod hello            # human-readable details + recent events
kubectl delete -f hello.yaml          # delete what the file describes
kubectl diff -f hello.yaml            # what would change if I applied this?
kubectl apply -f hello.yaml --dry-run=server   # validate against the cluster, change nothing`, lang: "bash" },
      { p: L(
        "`apply` compares your file with what is in the cluster and changes only the difference. If nothing changed, it prints `unchanged`. That's why the same files can be applied again and again from CI, which is the normal way to deploy.",
        "`apply` เทียบไฟล์ของเรากับสิ่งที่อยู่ใน cluster แล้วเปลี่ยนเฉพาะส่วนที่ต่าง ถ้าไม่มีอะไรเปลี่ยน มันจะแสดง `unchanged` นี่คือเหตุผลที่ apply ไฟล์ชุดเดิมซ้ำได้เรื่อยๆ จาก CI ซึ่งเป็นวิธี deploy ตามปกติ",
      )},
      { code: `$ kubectl apply -f hello.yaml
pod/hello created
$ kubectl apply -f hello.yaml
pod/hello unchanged`, lang: "bash" },
      { tip: L(
        "Save typing with short names: `po` (pods), `deploy`, `rs`, `svc`, `ing`, `cm`, `ns`, `pvc`, `hpa`. Many people also add `alias k=kubectl`.",
        "พิมพ์น้อยลงด้วยชื่อย่อ: `po` (pods), `deploy`, `rs`, `svc`, `ing`, `cm`, `ns`, `pvc`, `hpa` หลายคนยังตั้ง `alias k=kubectl` ด้วย",
      )},
      { summary: [
        L("Practice locally with Docker Desktop/OrbStack, kind or minikube; always check the current context.", "ฝึกในเครื่องด้วย Docker Desktop/OrbStack, kind หรือ minikube และตรวจ context ปัจจุบันเสมอ"),
        L("Every manifest: apiVersion, kind, metadata, spec (status is written by Kubernetes).", "manifest ทุกไฟล์มี apiVersion, kind, metadata, spec (ส่วน status Kubernetes เป็นคนเขียน)"),
        L("`apply -f` is idempotent; `get`, `describe`, `delete`, `diff`, `explain` are daily tools.", "`apply -f` รันซ้ำได้ผลเหมือนเดิม ส่วน `get`, `describe`, `delete`, `diff`, `explain` คือเครื่องมือประจำวัน"),
        L("YAML: spaces not tabs, `-` for list items, `---` between objects, quote numeric strings.", "YAML: ใช้ช่องว่างไม่ใช่ tab, `-` สำหรับรายการ, `---` คั่น object และใส่เครื่องหมายคำพูดให้ string ที่เป็นตัวเลข"),
      ]},
    ],
  },
  {
    section: FOUND,
    title: L("Pods", "Pod"),
    blocks: [
      { p: L(
        "A **Pod** is the smallest thing Kubernetes runs. Kubernetes never runs a bare container; it always wraps containers in a pod. Usually a pod has exactly one container. You will rarely create pods directly (Deployments do it for you), but every other workload is built on pods, so you need to know how they behave.",
        "**Pod** คือสิ่งที่เล็กที่สุดที่ Kubernetes รัน Kubernetes ไม่เคยรัน container เปล่าๆ แต่ห่อ container ไว้ใน pod เสมอ ส่วนใหญ่ pod มี container ตัวเดียวพอดี เราแทบไม่ต้องสร้าง pod เอง (Deployment ทำให้) แต่ workload อื่นทุกชนิดสร้างอยู่บน pod จึงต้องรู้ว่ามันทำงานอย่างไร",
      )},
      { h: L("What a pod gives its containers", "pod ให้อะไรกับ container ข้างใน") },
      { list: [
        L("**One IP address**, shared by all containers in the pod. They talk to each other on `localhost`.", "**IP address เดียว** ที่ทุก container ใน pod ใช้ร่วมกัน คุยกันเองผ่าน `localhost`"),
        L("**Shared volumes**, so containers in the pod can exchange files.", "**Volume ที่ใช้ร่วมกัน** container ใน pod จึงแลกเปลี่ยนไฟล์กันได้"),
        L("**One node**: all containers in a pod are always scheduled together on the same machine.", "**Node เดียว**: container ทุกตัวใน pod ถูกวางบนเครื่องเดียวกันพร้อมกันเสมอ"),
      ]},
      { h: L("Your first pod", "pod ตัวแรก") },
      { code: `# pod.yaml
apiVersion: v1
kind: Pod
metadata:
  name: hello
  labels:
    app: hello
spec:
  containers:
    - name: web
      image: nginx:1.27
      ports:
        - containerPort: 80`, lang: "yaml" },
      { code: `$ kubectl apply -f pod.yaml
pod/hello created

$ kubectl get pods
NAME    READY   STATUS              RESTARTS   AGE
hello   0/1     ContainerCreating   0          3s

$ kubectl get pods
NAME    READY   STATUS    RESTARTS   AGE
hello   1/1     Running   0          12s

$ kubectl port-forward pod/hello 8080:80    # then open http://localhost:8080
Forwarding from 127.0.0.1:8080 -> 80`, lang: "bash" },
      { p: L(
        "Read the columns: `READY 1/1` means one of one containers passes its readiness check. `STATUS` is a summary of the pod's state. `RESTARTS` counts how many times a container was restarted; a growing number is a warning sign.",
        "อ่านคอลัมน์: `READY 1/1` แปลว่า container หนึ่งในหนึ่งตัวผ่านการตรวจ readiness `STATUS` สรุปสถานะของ pod ส่วน `RESTARTS` นับว่า container ถูก restart ไปกี่ครั้ง ตัวเลขที่เพิ่มขึ้นเรื่อยๆ คือสัญญาณเตือน",
      )},
      { h: L("Pod phases and restarts", "Phase ของ pod และการ restart") },
      { code: `Pending ──▶ Running ──▶ Succeeded   (all containers exited 0, e.g. a Job)
               │
               └──────▶ Failed      (a container exited non-zero and won't be restarted)`, lang: "text" },
      { list: [
        L("**Pending:** accepted, but not running yet: waiting for a node, or pulling the image.", "**Pending:** ถูกรับแล้วแต่ยังไม่รัน กำลังรอ node หรือกำลังดึง image"),
        L("**Running:** bound to a node and at least one container is running.", "**Running:** ผูกกับ node แล้วและมี container อย่างน้อยหนึ่งตัวกำลังรัน"),
        L("**Succeeded / Failed:** all containers have stopped, with or without errors.", "**Succeeded / Failed:** container ทุกตัวหยุดแล้ว ไม่ว่าจะมี error หรือไม่"),
      ]},
      { p: L(
        "`restartPolicy` (on the pod spec) decides what the kubelet does when a container exits: `Always` (the default, used by Deployments), `OnFailure` or `Never` (used by Jobs). Restarts happen **in place** on the same node, with a growing delay between attempts: 10 s, 20 s, 40 s, up to 5 minutes. While waiting, the status shows `CrashLoopBackOff`.",
        "`restartPolicy` (ใน spec ของ pod) กำหนดว่า kubelet ทำอะไรเมื่อ container จบ: `Always` (ค่าเริ่มต้น ใช้กับ Deployment), `OnFailure` หรือ `Never` (ใช้กับ Job) การ restart เกิด **ที่เดิม** บน node เดิม โดยรอนานขึ้นเรื่อยๆ ระหว่างแต่ละครั้ง: 10 วินาที, 20 วินาที, 40 วินาที ไปจนถึง 5 นาที ระหว่างรอ สถานะจะแสดงเป็น `CrashLoopBackOff`",
      )},
      { h: L("Pods are disposable", "pod ใช้แล้วทิ้ง") },
      { p: L(
        "A pod is never moved or repaired. If its node dies, the pod is gone. If you delete it, it's gone. A **bare pod** (one you created yourself) is not recreated by anything. That's why real apps use a controller such as a Deployment, which notices the missing pod and creates a **new** one, with a new name and a new IP.",
        "pod ไม่เคยถูกย้ายหรือซ่อม ถ้า node ของมันตาย pod ก็หายไป ถ้าเราลบมัน มันก็หายไป **bare pod** (pod ที่เราสร้างเอง) จะไม่มีใครสร้างขึ้นมาใหม่ให้ นี่คือเหตุผลที่ app จริงใช้ controller อย่าง Deployment ซึ่งจะเห็นว่า pod หายไปแล้วสร้างตัว **ใหม่** ขึ้นมา ด้วยชื่อใหม่และ IP ใหม่",
      )},
      { code: `$ kubectl delete pod hello
pod "hello" deleted
$ kubectl get pods
No resources found in default namespace.     # nothing brought it back`, lang: "bash" },
      { h: L("Multi-container pods: sidecars and init containers", "pod ที่มีหลาย container: sidecar และ init container") },
      { p: L(
        "Put several containers in one pod only when they are tightly coupled and must share a network or files. Two common patterns:",
        "ใส่หลาย container ใน pod เดียวเฉพาะเมื่อมันผูกกันแน่นและต้องใช้ network หรือไฟล์ร่วมกัน มีสองรูปแบบที่พบบ่อย",
      )},
      { list: [
        L("**Init containers** run to completion, one after another, **before** the main containers start. Use them for setup, such as waiting for a dependency or running a migration.", "**Init container** รันจนเสร็จทีละตัว **ก่อน** ที่ container หลักจะเริ่ม ใช้สำหรับเตรียมการ เช่น รอ dependency หรือรัน migration"),
        L("**Sidecars** run alongside the main container for its whole life, such as a log shipper or a proxy. Since Kubernetes 1.29, you declare a sidecar as an init container with `restartPolicy: Always`, so it starts first and keeps running.", "**Sidecar** รันคู่กับ container หลักตลอดอายุ เช่น ตัวส่ง log หรือ proxy ตั้งแต่ Kubernetes 1.29 เราประกาศ sidecar เป็น init container ที่มี `restartPolicy: Always` มันจึงเริ่มก่อนและทำงานต่อไปเรื่อยๆ"),
      ]},
      { code: `spec:
  initContainers:
    - name: wait-for-db
      image: busybox:1.36
      command: ["sh", "-c", "until nc -z db 5432; do echo waiting; sleep 2; done"]
  containers:
    - name: api
      image: ghcr.io/me/shop-api:1.4.2`, lang: "yaml" },
      { warn: L(
        "Don't put your API and your database in the same pod. They would always scale together (3 API copies = 3 databases) and restart together. Each independently scalable component gets its own Deployment or StatefulSet.",
        "อย่าใส่ API กับ database ไว้ใน pod เดียวกัน เพราะมันจะ scale ไปด้วยกันเสมอ (API 3 สำเนา = database 3 ตัว) และ restart ไปพร้อมกัน ส่วนประกอบแต่ละตัวที่ scale แยกกันได้ควรมี Deployment หรือ StatefulSet ของตัวเอง",
      )},
      { summary: [
        L("A pod wraps one (sometimes more) containers sharing an IP, volumes and a node.", "pod ห่อ container หนึ่งตัว (บางครั้งมากกว่า) ที่ใช้ IP, volume และ node ร่วมกัน"),
        L("Phases: Pending → Running → Succeeded/Failed; restarts back off up to 5 minutes (CrashLoopBackOff).", "phase: Pending → Running → Succeeded/Failed และการ restart รอนานขึ้นถึง 5 นาที (CrashLoopBackOff)"),
        L("Pods are disposable; bare pods are not recreated, so use a Deployment.", "pod ใช้แล้วทิ้ง bare pod จะไม่ถูกสร้างใหม่ จึงต้องใช้ Deployment"),
        L("Init containers run before; sidecars run alongside; keep separate components in separate pods.", "init container รันก่อน, sidecar รันคู่กัน และแยกส่วนประกอบที่ต่างกันไว้คนละ pod"),
      ]},
    ],
  },
  {
    section: FOUND,
    title: L("Labels, selectors & namespaces", "Label, selector และ namespace"),
    blocks: [
      { p: L(
        "In Kubernetes, objects almost never point at each other by name or IP. Instead they use **labels** and **selectors**. This is what lets pods come and go freely. **Namespaces** then split one cluster into separate areas for teams or environments. Both ideas appear in every later lesson.",
        "ใน Kubernetes object แทบไม่เคยชี้หากันด้วยชื่อหรือ IP แต่ใช้ **label** และ **selector** แทน นี่คือสิ่งที่ทำให้ pod เกิดและหายไปได้อย่างอิสระ ส่วน **namespace** แบ่ง cluster เดียวออกเป็นพื้นที่แยกสำหรับทีมหรือ environment ทั้งสองแนวคิดจะโผล่ในทุกบทต่อจากนี้",
      )},
      { h: L("Labels", "Label") },
      { p: L(
        "A **label** is a key-value tag in `metadata.labels`, such as `app: api` or `env: prod`. Labels don't do anything by themselves. They are there so other objects and people can **find** a group of objects.",
        "**label** คือ tag แบบ key-value ใน `metadata.labels` เช่น `app: api` หรือ `env: prod` label ไม่ได้ทำอะไรด้วยตัวเอง มันมีไว้ให้ object อื่นและคน **หา** กลุ่มของ object ได้",
      )},
      { code: `metadata:
  name: api-7d9f8c6b5-2xkqz
  labels:
    app: api
    tier: backend
    version: "1.4.2"`, lang: "yaml" },
      { h: L("Selectors", "Selector") },
      { p: L(
        "A **selector** is a query on labels: \"all pods where `app` = `api`\". A Service uses a selector to decide which pods get its traffic. A Deployment uses one to decide which pods it owns. Whenever a pod with matching labels appears, it is included automatically; when it disappears, it is dropped.",
        "**selector** คือการค้นหาด้วย label เช่น \"pod ทุกตัวที่ `app` = `api`\" Service ใช้ selector ตัดสินว่า pod ไหนได้รับ traffic ส่วน Deployment ใช้ตัดสินว่า pod ไหนเป็นของมัน เมื่อ pod ที่มี label ตรงกันโผล่มา มันถูกรวมเข้าไปอัตโนมัติ และเมื่อหายไปก็ถูกเอาออก",
      )},
      { code: `   Service "api"                 pods
   selector: app=api  ─────────▶ [app=api, v=1.4]  ✔
                      ─────────▶ [app=api, v=1.4]  ✔
                         ✗       [app=web]          (not selected)`, lang: "text" },
      { code: `kubectl get pods -l app=api                 # equality
kubectl get pods -l 'env in (staging,prod)'  # set-based
kubectl get pods -l app=api,tier=backend    # AND
kubectl get pods --show-labels
kubectl label pod hello env=dev             # add a label to a live object`, lang: "bash" },
      { warn: L(
        "A typo in a label is a silent bug. If the Service says `app: api` and the pods say `app: API` or `name: api`, nothing errors. The Service just has no pods behind it, and requests fail. Always compare the selector and the pod labels when traffic doesn't arrive.",
        "การพิมพ์ label ผิดเป็นบั๊กที่เงียบ ถ้า Service ระบุ `app: api` แต่ pod ระบุ `app: API` หรือ `name: api` จะไม่มี error อะไรเลย Service แค่ไม่มี pod อยู่ข้างหลัง และ request ก็ล้มเหลว ให้เทียบ selector กับ label ของ pod เสมอเมื่อ traffic ไปไม่ถึง",
      )},
      { h: L("Annotations", "Annotation") },
      { p: L(
        "**Annotations** are also key-value pairs in metadata, but they are **not** used for selecting. They hold extra information for tools and people: the git commit, a contact, or settings for an Ingress controller.",
        "**annotation** ก็เป็นคู่ key-value ใน metadata เหมือนกัน แต่ **ไม่ได้** ใช้สำหรับการเลือก มันเก็บข้อมูลเพิ่มเติมสำหรับเครื่องมือและคน เช่น git commit, ผู้ติดต่อ หรือค่าตั้งค่าสำหรับ Ingress controller",
      )},
      { h: L("Namespaces", "Namespace") },
      { p: L(
        "A **namespace** is a named area inside a cluster, like a folder. Names only have to be unique within a namespace, so `team-a` and `team-b` can each have a Deployment called `api`. Namespaces are also where you attach access rules (RBAC) and resource quotas. A fresh cluster has `default` (where your objects go if you don't say otherwise), `kube-system` (Kubernetes' own components) and a few others.",
        "**namespace** คือพื้นที่ที่มีชื่ออยู่ภายใน cluster คล้าย folder ชื่อของ object ต้องไม่ซ้ำแค่ภายใน namespace เดียวกัน `team-a` และ `team-b` จึงมี Deployment ชื่อ `api` ได้ทั้งคู่ namespace ยังเป็นที่ที่เราผูกกฎการเข้าถึง (RBAC) และโควตาของ resource ไว้ด้วย cluster ใหม่มี `default` (object ของเราจะไปอยู่ที่นี่ถ้าไม่ได้ระบุ), `kube-system` (ส่วนประกอบของ Kubernetes เอง) และอีกสองสามตัว",
      )},
      { code: `$ kubectl create namespace shop
$ kubectl apply -f api.yaml -n shop
$ kubectl get pods -n shop
$ kubectl get pods -A                         # all namespaces
$ kubectl config set-context --current --namespace=shop   # make shop the default for this context`, lang: "bash" },
      { code: `apiVersion: v1
kind: Namespace
metadata:
  name: shop
---
apiVersion: v1
kind: ConfigMap
metadata:
  name: api-config
  namespace: shop        # or pass -n shop on the command line
data:
  LOG_LEVEL: info`, lang: "yaml" },
      { tip: L(
        "Namespaces are **not** a security wall by themselves. By default, pods in one namespace can still reach Services in another over the network. Use NetworkPolicies to restrict traffic, and RBAC to restrict who can change what.",
        "namespace ไม่ได้เป็น **กำแพงความปลอดภัย** ด้วยตัวเอง โดยค่าเริ่มต้น pod ใน namespace หนึ่งยังเข้าถึง Service ใน namespace อื่นผ่าน network ได้ ให้ใช้ NetworkPolicy จำกัด traffic และใช้ RBAC จำกัดว่าใครแก้อะไรได้",
      )},
      { summary: [
        L("Labels are key-value tags; selectors query them; that's how objects find each other.", "label คือ tag แบบ key-value, selector ใช้ค้นหา และนี่คือวิธีที่ object หากันเจอ"),
        L("A selector/label mismatch fails silently: a Service with no pods.", "selector กับ label ไม่ตรงกันจะล้มเหลวแบบเงียบๆ: Service ที่ไม่มี pod"),
        L("Annotations hold extra info and are never used for selection.", "annotation เก็บข้อมูลเพิ่มเติมและไม่เคยถูกใช้ในการเลือก"),
        L("Namespaces group objects; use `-n`, `-A`; they aren't a network wall without NetworkPolicy.", "namespace จัดกลุ่ม object ใช้ `-n`, `-A` และไม่ได้กั้น network ถ้าไม่มี NetworkPolicy"),
      ]},
    ],
  },
  {
    section: APPS,
    title: L("Deployments & ReplicaSets", "Deployment และ ReplicaSet"),
    blocks: [
      { p: L(
        "A **Deployment** is how you run a stateless app, such as an API or a web frontend. You describe one pod and say how many copies you want. The Deployment keeps that many running, replaces any that die, and rolls out new versions gradually. This lesson writes one, shows the three layers it creates, and proves the self-healing with real output.",
        "**Deployment** คือวิธีรัน app ที่ไม่มี state เช่น API หรือ web frontend เราอธิบาย pod หนึ่งตัวแล้วบอกว่าต้องการกี่สำเนา Deployment จะรักษาจำนวนนั้นไว้ สร้างตัวใหม่แทนตัวที่ตาย และปล่อยเวอร์ชันใหม่ทีละน้อย บทนี้เขียน Deployment หนึ่งตัว แสดงสามชั้นที่มันสร้างขึ้น และพิสูจน์ self-healing ด้วยผลลัพธ์จริง",
      )},
      { h: L("Stateless means replaceable", "ไม่มี state แปลว่าแทนที่ได้") },
      { p: L(
        "**Stateless** means a pod keeps nothing important in its own memory or disk. Any request can go to any copy, and any copy can be deleted at any time. User data lives in a database, sessions in Redis or in a token. That's what makes it safe for Kubernetes to kill and replace pods freely.",
        "**Stateless** (ไม่มี state) แปลว่า pod ไม่ได้เก็บอะไรสำคัญไว้ใน memory หรือ disk ของตัวเอง request ไหนไปที่สำเนาไหนก็ได้ และสำเนาไหนจะถูกลบเมื่อไหร่ก็ได้ ข้อมูลผู้ใช้อยู่ใน database ส่วน session อยู่ใน Redis หรือใน token นี่คือสิ่งที่ทำให้ Kubernetes ฆ่าและสร้าง pod ใหม่ได้อย่างปลอดภัย",
      )},
      { h: L("The manifest", "manifest") },
      { code: `apiVersion: apps/v1
kind: Deployment
metadata:
  name: api
  labels:
    app: api
spec:
  replicas: 3                    # how many pods
  selector:
    matchLabels:
      app: api                   # which pods this Deployment owns
  template:                      # the pod blueprint
    metadata:
      labels:
        app: api                 # MUST match the selector above
    spec:
      containers:
        - name: api
          image: ghcr.io/me/shop-api:1.4.2
          ports:
            - containerPort: 8080`, lang: "yaml" },
      { list: [
        L("`replicas`: the desired number of pods.", "`replicas`: จำนวน pod ที่ต้องการ"),
        L("`selector.matchLabels`: the label query the Deployment uses to count its pods. It can't be changed after creation.", "`selector.matchLabels`: การค้นหาด้วย label ที่ Deployment ใช้นับ pod ของตัวเอง แก้ไขไม่ได้หลังสร้างแล้ว"),
        L("`template`: a full pod spec (without `apiVersion`/`kind`). Every pod is created from it.", "`template`: spec ของ pod แบบเต็ม (ไม่มี `apiVersion`/`kind`) pod ทุกตัวสร้างจากมัน"),
        L("The template's labels **must** match the selector, or the API server rejects the Deployment with `selector does not match template labels`.", "label ใน template **ต้อง** ตรงกับ selector ไม่งั้น API server จะปฏิเสธ Deployment ด้วยข้อความ `selector does not match template labels`"),
      ]},
      { h: L("Three layers: Deployment → ReplicaSet → Pods", "สามชั้น: Deployment → ReplicaSet → Pod") },
      { p: L(
        "A Deployment doesn't create pods directly. It creates a **ReplicaSet**, whose only job is \"keep exactly N pods matching this template\". The Deployment's job is managing ReplicaSets over time: when you change the template, it creates a new ReplicaSet and shifts pods from the old one to the new one. That's how rolling updates and rollbacks work (next lesson).",
        "Deployment ไม่ได้สร้าง pod โดยตรง มันสร้าง **ReplicaSet** ซึ่งมีหน้าที่เดียวคือ \"รักษาให้มี pod ที่ตรงกับ template นี้ N ตัวพอดี\" หน้าที่ของ Deployment คือจัดการ ReplicaSet ตามเวลา เมื่อเราเปลี่ยน template มันจะสร้าง ReplicaSet ใหม่แล้วย้าย pod จากตัวเก่าไปตัวใหม่ นี่คือวิธีที่ rolling update และ rollback ทำงาน (บทถัดไป)",
      )},
      { code: `Deployment  api
   └── ReplicaSet  api-7d9f8c6b5      (template hash 7d9f8c6b5, replicas 3)
          ├── Pod  api-7d9f8c6b5-2xkqz
          ├── Pod  api-7d9f8c6b5-8mfpl
          └── Pod  api-7d9f8c6b5-q4t7n`, lang: "text" },
      { code: `$ kubectl apply -f deploy.yaml
deployment.apps/api created

$ kubectl get deploy,rs,pods -l app=api
NAME                  READY   UP-TO-DATE   AVAILABLE   AGE
deployment.apps/api   3/3     3            3           40s

NAME                             DESIRED   CURRENT   READY   AGE
replicaset.apps/api-7d9f8c6b5    3         3         3       40s

NAME                       READY   STATUS    RESTARTS   AGE
pod/api-7d9f8c6b5-2xkqz    1/1     Running   0          40s
pod/api-7d9f8c6b5-8mfpl    1/1     Running   0          40s
pod/api-7d9f8c6b5-q4t7n    1/1     Running   0          40s`, lang: "bash" },
      { p: L(
        "Pod names are built from the parts: Deployment name, a hash of the pod template, then a random suffix. `UP-TO-DATE` counts pods running the newest template; `AVAILABLE` counts pods that are ready to serve.",
        "ชื่อ pod สร้างจากส่วนต่างๆ: ชื่อ Deployment, hash ของ template ของ pod แล้วตามด้วยตัวอักษรสุ่ม `UP-TO-DATE` นับ pod ที่รัน template ล่าสุด ส่วน `AVAILABLE` นับ pod ที่พร้อมให้บริการ",
      )},
      { h: L("Watch it heal itself", "ดูมันซ่อมตัวเอง") },
      { p: L(
        "Delete a pod on purpose, and watch in a second terminal with `kubectl get pods -w`. The ReplicaSet notices it has 2 instead of 3 and creates a replacement within a second or two.",
        "ลองลบ pod ตัวหนึ่งโดยตั้งใจ แล้วเฝ้าดูใน terminal อีกหน้าต่างด้วย `kubectl get pods -w` ReplicaSet จะเห็นว่ามี 2 ตัวแทน 3 แล้วสร้างตัวใหม่แทนภายในหนึ่งหรือสองวินาที",
      )},
      { code: `$ kubectl delete pod api-7d9f8c6b5-2xkqz
pod "api-7d9f8c6b5-2xkqz" deleted

$ kubectl get pods -l app=api
NAME                   READY   STATUS    RESTARTS   AGE
api-7d9f8c6b5-8mfpl    1/1     Running   0          5m
api-7d9f8c6b5-q4t7n    1/1     Running   0          5m
api-7d9f8c6b5-zr9wd    1/1     Running   0          4s     # new name, new IP`, lang: "bash" },
      { h: L("Scaling by hand", "การ scale ด้วยมือ") },
      { code: `kubectl scale deploy/api --replicas=5     # quick, but now the cluster differs from your YAML
# better: edit replicas: 5 in deploy.yaml, then
kubectl apply -f deploy.yaml`, lang: "bash" },
      { warn: L(
        "Never edit or scale a ReplicaSet directly. The Deployment owns it and will undo your change. Always change the Deployment. Likewise, deleting pods to \"fix\" something only makes the ReplicaSet create identical new ones; if the bug is in the image or config, they'll fail the same way.",
        "อย่าแก้หรือ scale ReplicaSet โดยตรง Deployment เป็นเจ้าของมันและจะเปลี่ยนกลับ ให้เปลี่ยนที่ Deployment เสมอ ในทำนองเดียวกัน การลบ pod เพื่อ \"แก้\" ปัญหาแค่ทำให้ ReplicaSet สร้างตัวใหม่ที่เหมือนเดิมขึ้นมา ถ้าบั๊กอยู่ใน image หรือ config มันจะล้มเหลวแบบเดิม",
      )},
      { tip: L(
        "Generate a starting manifest instead of typing it: `kubectl create deployment api --image=nginx:1.27 --replicas=3 --dry-run=client -o yaml > deploy.yaml`. Then edit the file and keep it in git.",
        "สร้าง manifest เริ่มต้นแทนการพิมพ์เอง: `kubectl create deployment api --image=nginx:1.27 --replicas=3 --dry-run=client -o yaml > deploy.yaml` แล้วแก้ไฟล์และเก็บไว้ใน git",
      )},
      { summary: [
        L("Deployment = replicas + selector + pod template; template labels must match the selector.", "Deployment = replicas + selector + template ของ pod และ label ใน template ต้องตรงกับ selector"),
        L("Deployment manages ReplicaSets; a ReplicaSet keeps N identical pods.", "Deployment จัดการ ReplicaSet และ ReplicaSet รักษา pod ที่เหมือนกัน N ตัว"),
        L("Deleted or crashed pods are replaced with new names and IPs.", "pod ที่ถูกลบหรือ crash ถูกแทนด้วยตัวใหม่ที่มีชื่อและ IP ใหม่"),
        L("Change the Deployment (ideally in YAML + apply), never its ReplicaSet.", "เปลี่ยนที่ Deployment (ควรแก้ YAML แล้ว apply) ห้ามแก้ ReplicaSet ของมัน"),
      ]},
    ],
  },
  {
    section: APPS,
    title: L("Rolling updates & rollbacks", "Rolling update และ rollback"),
    blocks: [
      { p: L(
        "Deploying a new version used to mean downtime: stop the old app, start the new one, hope it works. A Deployment instead replaces pods **a few at a time**, only removing old ones once new ones are ready. If the new version is broken, the rollout stalls instead of taking the site down, and one command takes you back.",
        "การ deploy เวอร์ชันใหม่เคยหมายถึง downtime: หยุด app เก่า เปิดตัวใหม่ แล้วหวังว่าจะใช้ได้ Deployment จะแทนที่ pod **ทีละไม่กี่ตัว** แทน และลบตัวเก่าก็ต่อเมื่อตัวใหม่พร้อมแล้ว ถ้าเวอร์ชันใหม่พัง rollout จะหยุดค้างแทนที่จะทำให้เว็บล่ม และคำสั่งเดียวก็พาเรากลับไปได้",
      )},
      { h: L("What triggers a rollout", "อะไรทำให้เกิด rollout") },
      { p: L(
        "A rollout starts when anything inside `spec.template` changes: the image tag, an environment variable, resources. Changing `replicas` does **not** start a rollout; it just scales the current ReplicaSet.",
        "rollout เริ่มเมื่อมีอะไรก็ตามใน `spec.template` เปลี่ยน เช่น tag ของ image, environment variable, resource การเปลี่ยน `replicas` **ไม่ได้** ทำให้เกิด rollout มันแค่ scale ReplicaSet ปัจจุบัน",
      )},
      { h: L("maxSurge and maxUnavailable", "maxSurge และ maxUnavailable") },
      { code: `spec:
  replicas: 3
  strategy:
    type: RollingUpdate          # the default; the other type is Recreate
    rollingUpdate:
      maxSurge: 1                # at most 1 pod ABOVE replicas during the rollout
      maxUnavailable: 0          # never go BELOW replicas ready pods
  minReadySeconds: 5             # a new pod must stay ready 5 s before it counts`, lang: "yaml" },
      { p: L(
        "With 3 replicas, `maxSurge: 1` and `maxUnavailable: 0`, Kubernetes may run up to 4 pods but must always have 3 ready. Follow it step by step:",
        "เมื่อมี 3 replica, `maxSurge: 1` และ `maxUnavailable: 0` Kubernetes รัน pod ได้สูงสุด 4 ตัว แต่ต้องมีตัวที่พร้อม 3 ตัวเสมอ ลองไล่ทีละขั้น",
      )},
      { code: `step  old (v1.4.2)   new (v1.4.3)   ready total
0     ●●●                            3
1     ●●●            ○               3   start 1 new pod (surge to 4)
2     ●●●            ●               4   new pod passes readiness
3     ●●             ●               3   remove 1 old pod
4     ●●             ●○              3   start another new pod
...   repeat until
n                    ●●●             3   old ReplicaSet scaled to 0

● ready   ○ starting (not ready yet)`, lang: "text" },
      { p: L(
        "Readiness is the gate. A new pod only counts once its **readiness probe** passes (lesson 11). Without a readiness probe, Kubernetes treats a pod as ready as soon as the container starts, even if the app needs 20 seconds to boot, and users get errors during every deploy.",
        "readiness คือประตู pod ใหม่จะนับก็ต่อเมื่อ **readiness probe** ผ่านแล้ว (บทที่ 11) ถ้าไม่มี readiness probe Kubernetes ถือว่า pod พร้อมทันทีที่ container เริ่ม แม้ app ต้องใช้เวลา 20 วินาทีในการเริ่ม ผู้ใช้จึงเจอ error ทุกครั้งที่ deploy",
      )},
      { p: L(
        "The other strategy, `Recreate`, deletes all old pods first and then creates new ones. It causes downtime but guarantees two versions never run at the same time, which some database migrations need.",
        "อีก strategy คือ `Recreate` ลบ pod เก่าทั้งหมดก่อนแล้วค่อยสร้างตัวใหม่ ทำให้เกิด downtime แต่รับประกันว่าสองเวอร์ชันจะไม่รันพร้อมกัน ซึ่ง migration ของ database บางแบบต้องการ",
      )},
      { h: L("Doing a rollout", "การทำ rollout") },
      { code: `# change image: ghcr.io/me/shop-api:1.4.3 in deploy.yaml, then
$ kubectl apply -f deploy.yaml
deployment.apps/api configured

$ kubectl rollout status deploy/api
Waiting for deployment "api" rollout to finish: 1 out of 3 new replicas have been updated...
Waiting for deployment "api" rollout to finish: 2 out of 3 new replicas have been updated...
Waiting for deployment "api" rollout to finish: 1 old replicas are pending termination...
deployment "api" successfully rolled out

$ kubectl get rs -l app=api
NAME             DESIRED   CURRENT   READY   AGE
api-7d9f8c6b5    0         0         0       2d     # old one kept (empty) for rollbacks
api-5c6d7f9a8    3         3         3       40s    # new one`, lang: "bash" },
      { tip: L(
        "In CI, run `kubectl rollout status deploy/api --timeout=5m` after applying. It exits non-zero if the rollout doesn't finish, so the pipeline fails visibly instead of reporting success for a broken deploy.",
        "ใน CI ให้รัน `kubectl rollout status deploy/api --timeout=5m` หลัง apply มันจะจบด้วย code ที่ไม่ใช่ 0 ถ้า rollout ไม่เสร็จ pipeline จึงล้มเหลวให้เห็น แทนที่จะรายงานว่าสำเร็จทั้งที่ deploy พัง",
      )},
      { h: L("When the new version is broken", "เมื่อเวอร์ชันใหม่พัง") },
      { p: L(
        "Suppose 1.4.3 crashes on start. The first new pod goes into `CrashLoopBackOff` and never becomes ready. Because `maxUnavailable: 0`, the old pods are **not** removed. Users keep being served by 1.4.2. The rollout is simply stuck.",
        "สมมติว่า 1.4.3 crash ตอนเริ่ม pod ใหม่ตัวแรกเข้าสู่ `CrashLoopBackOff` และไม่เคยพร้อม เพราะ `maxUnavailable: 0` pod เก่าจึง **ไม่** ถูกลบ ผู้ใช้ยังได้รับบริการจาก 1.4.2 ต่อไป rollout แค่ค้างอยู่",
      )},
      { code: `$ kubectl get pods -l app=api
NAME                   READY   STATUS             RESTARTS      AGE
api-7d9f8c6b5-8mfpl    1/1     Running            0             2d
api-7d9f8c6b5-q4t7n    1/1     Running            0             2d
api-7d9f8c6b5-zr9wd    1/1     Running            0             2d
api-5c6d7f9a8-k2j4h    0/1     CrashLoopBackOff   4 (30s ago)   2m`, lang: "bash" },
      { h: L("Rolling back", "การ rollback") },
      { code: `$ kubectl rollout history deploy/api
deployment.apps/api
REVISION  CHANGE-CAUSE
1         <none>
2         <none>

$ kubectl rollout undo deploy/api                  # back to the previous revision
deployment.apps/api rolled back
$ kubectl rollout undo deploy/api --to-revision=1  # or a specific one

$ kubectl rollout restart deploy/api   # re-create all pods with the same spec (e.g. to reload config)
$ kubectl rollout pause deploy/api     # batch several edits, then
$ kubectl rollout resume deploy/api`, lang: "bash" },
      { p: L(
        "`undo` scales the old ReplicaSet back up and the new one down, using the same rolling process. By default Kubernetes keeps 10 old ReplicaSets (`revisionHistoryLimit`). To fill the `CHANGE-CAUSE` column, set the annotation `kubernetes.io/change-cause` in the Deployment's metadata.",
        "`undo` scale ReplicaSet เก่ากลับขึ้นมาและ scale ตัวใหม่ลง ด้วยกระบวนการ rolling แบบเดิม โดยค่าเริ่มต้น Kubernetes เก็บ ReplicaSet เก่าไว้ 10 ตัว (`revisionHistoryLimit`) ถ้าต้องการให้คอลัมน์ `CHANGE-CAUSE` มีข้อมูล ให้ตั้ง annotation `kubernetes.io/change-cause` ใน metadata ของ Deployment",
      )},
      { warn: L(
        "After `rollout undo`, your cluster no longer matches the YAML in git (git still says 1.4.3). The next `kubectl apply` from CI will roll the broken version out again. Fix git too: revert the commit or set the tag back.",
        "หลัง `rollout undo` cluster ของเราจะไม่ตรงกับ YAML ใน git อีกต่อไป (git ยังบอกว่า 1.4.3) การ `kubectl apply` ครั้งถัดไปจาก CI จะปล่อยเวอร์ชันที่พังออกไปอีก ต้องแก้ใน git ด้วย: revert commit หรือเปลี่ยน tag กลับ",
      )},
      { warn: L(
        "Use a new, unique tag for every release (`1.4.3`, or the git SHA). If you push a new image under the same tag, the Deployment template doesn't change, so no rollout happens, and different nodes may run different code under the same name.",
        "ใช้ tag ใหม่ที่ไม่ซ้ำสำหรับทุก release (`1.4.3` หรือ git SHA) ถ้า push image ใหม่ด้วย tag เดิม template ของ Deployment จะไม่เปลี่ยน จึงไม่เกิด rollout และ node ต่างๆ อาจรันโค้ดคนละชุดภายใต้ชื่อเดียวกัน",
      )},
      { summary: [
        L("Changing `spec.template` starts a rollout; changing `replicas` doesn't.", "การเปลี่ยน `spec.template` เริ่ม rollout แต่การเปลี่ยน `replicas` ไม่ได้เริ่ม"),
        L("`maxSurge: 1, maxUnavailable: 0` = zero downtime; readiness probes gate each step.", "`maxSurge: 1, maxUnavailable: 0` = ไม่มี downtime และ readiness probe เป็นประตูของแต่ละขั้น"),
        L("A broken version stalls the rollout; old pods keep serving.", "เวอร์ชันที่พังทำให้ rollout ค้าง และ pod เก่ายังให้บริการต่อ"),
        L("`rollout status / history / undo / restart`; then fix git; use unique tags.", "`rollout status / history / undo / restart` แล้วแก้ git ด้วย และใช้ tag ที่ไม่ซ้ำ"),
      ]},
    ],
  },
  {
    section: APPS,
    title: L("Services", "Service"),
    blocks: [
      { p: L(
        "Pods get new IPs every time they are replaced, and there are several of them. So how does the frontend find the API? Hard-coding pod IPs would break after the next deploy. A **Service** gives a group of pods one stable name and virtual IP, and load-balances across whichever pods are ready right now.",
        "pod ได้ IP ใหม่ทุกครั้งที่ถูกแทนที่ และมีอยู่หลายตัว แล้ว frontend จะหา API เจอได้อย่างไร? การเขียน IP ของ pod ตายตัวจะพังหลัง deploy ครั้งถัดไป **Service** ให้กลุ่มของ pod มีชื่อและ virtual IP เดียวที่คงที่ และกระจาย traffic ไปยัง pod ที่พร้อมอยู่ในขณะนั้น",
      )},
      { h: L("A ClusterIP Service", "Service แบบ ClusterIP") },
      { code: `apiVersion: v1
kind: Service
metadata:
  name: api
spec:
  type: ClusterIP              # the default
  selector:
    app: api                   # send traffic to pods with this label
  ports:
    - name: http
      port: 80                 # the port clients use: http://api:80
      targetPort: 8080         # the port the container listens on`, lang: "yaml" },
      { code: `client pod ──▶ api:80  (Service, virtual IP 10.96.14.7)
                      │  kube-proxy picks one ready pod
          ┌───────────┼───────────┐
          ▼           ▼           ▼
   10.244.1.5:8080 10.244.2.9:8080 10.244.3.4:8080   (pods with app=api)`, lang: "text" },
      { p: L(
        "Note the two ports. `port` is what callers use on the Service. `targetPort` is where the container actually listens. They often differ: callers say port 80, the Node app listens on 8080. `targetPort` can also be a **named** container port, such as `http`.",
        "สังเกตสอง port `port` คือ port ที่ผู้เรียกใช้กับ Service ส่วน `targetPort` คือ port ที่ container ฟังอยู่จริง สองค่านี้มักต่างกัน เช่น ผู้เรียกใช้ port 80 แต่ app Node ฟังที่ 8080 `targetPort` ยังเป็น **ชื่อ** ของ port ใน container ได้ด้วย เช่น `http`",
      )},
      { h: L("DNS names", "ชื่อ DNS") },
      { p: L(
        "The cluster DNS (CoreDNS) gives every Service a name. From a pod in the same namespace, just use `api`. From another namespace, use `api.shop` or the full name `api.shop.svc.cluster.local`.",
        "DNS ของ cluster (CoreDNS) ตั้งชื่อให้ทุก Service จาก pod ใน namespace เดียวกัน ใช้แค่ `api` ได้เลย จาก namespace อื่นให้ใช้ `api.shop` หรือชื่อเต็ม `api.shop.svc.cluster.local`",
      )},
      { code: `$ kubectl run tmp --rm -it --image=busybox:1.36 --restart=Never -- sh
/ # wget -qO- http://api/health
{"status":"ok"}
/ # nslookup api
Name:      api.default.svc.cluster.local
Address:   10.96.14.7`, lang: "bash" },
      { h: L("Endpoints: which pods are behind it?", "Endpoint: มี pod ไหนอยู่ข้างหลังบ้าง?") },
      { p: L(
        "Kubernetes keeps a list of the IPs of **ready** pods matching the selector, stored in **EndpointSlice** objects. This list is the first thing to check when a Service \"doesn't work\". If it's empty, either no pod matches the selector or none are ready.",
        "Kubernetes เก็บรายการ IP ของ pod ที่ **พร้อม** และตรงกับ selector ไว้ใน object ชื่อ **EndpointSlice** รายการนี้คือสิ่งแรกที่ต้องตรวจเมื่อ Service \"ไม่ทำงาน\" ถ้ามันว่าง แปลว่าไม่มี pod ไหนตรงกับ selector หรือไม่มีตัวไหนพร้อมเลย",
      )},
      { code: `$ kubectl get svc api
NAME   TYPE        CLUSTER-IP   EXTERNAL-IP   PORT(S)   AGE
api    ClusterIP   10.96.14.7   <none>        80/TCP    5m

$ kubectl get endpointslices -l kubernetes.io/service-name=api
NAME        ADDRESSTYPE   PORTS   ENDPOINTS                          AGE
api-x7k2p   IPv4          8080    10.244.1.5,10.244.2.9,10.244.3.4   5m

$ kubectl describe svc api | grep -i endpoints
Endpoints:         10.244.1.5:8080,10.244.2.9:8080,10.244.3.4:8080`, lang: "bash" },
      { h: L("Service types", "ชนิดของ Service") },
      { list: [
        L("**ClusterIP** (default): a virtual IP reachable only inside the cluster. For internal APIs, databases, caches.", "**ClusterIP** (ค่าเริ่มต้น): virtual IP ที่เข้าถึงได้เฉพาะภายใน cluster สำหรับ API ภายใน, database, cache"),
        L("**NodePort:** also opens one port (30000–32767) on **every** node; `<any-node-IP>:<nodePort>` reaches the Service. Simple, but clumsy for production.", "**NodePort:** เปิด port หนึ่งตัว (30000–32767) บน **ทุก** node เพิ่มด้วย `<IP-ของ-node-ไหนก็ได้>:<nodePort>` จะไปถึง Service ใช้ง่ายแต่ไม่สะดวกสำหรับ production"),
        L("**LoadBalancer:** asks the cloud provider for an external load balancer with a public IP that forwards to the Service. Easy, but each one costs money.", "**LoadBalancer:** ขอ load balancer ภายนอกที่มี IP สาธารณะจาก cloud provider ให้ส่งต่อมาที่ Service ใช้ง่ายแต่มีค่าใช้จ่ายต่อตัว"),
        L("**Headless** (`clusterIP: None`): no virtual IP; DNS returns the pod IPs directly. Used with StatefulSets (lesson 13).", "**Headless** (`clusterIP: None`): ไม่มี virtual IP และ DNS คืน IP ของ pod โดยตรง ใช้คู่กับ StatefulSet (บทที่ 13)"),
      ]},
      { code: `LoadBalancer ⊃ NodePort ⊃ ClusterIP   (each type builds on the one before)

$ kubectl get svc
NAME      TYPE           CLUSTER-IP     EXTERNAL-IP     PORT(S)        AGE
api       ClusterIP      10.96.14.7     <none>          80/TCP         5m
web-np    NodePort       10.96.80.21    <none>          80:31234/TCP   2m
web-lb    LoadBalancer   10.96.55.3     203.0.113.10    80:30987/TCP   1m`, lang: "bash" },
      { tip: L(
        "On a laptop cluster, a LoadBalancer's `EXTERNAL-IP` may stay `<pending>` forever because there is no cloud. Use `kubectl port-forward svc/api 8080:80` to test from your machine instead.",
        "บน cluster ในเครื่อง `EXTERNAL-IP` ของ LoadBalancer อาจค้างที่ `<pending>` ตลอดไปเพราะไม่มี cloud ให้ใช้ `kubectl port-forward svc/api 8080:80` เพื่อทดสอบจากเครื่องเราแทน",
      )},
      { warn: L(
        "Two common mistakes: `targetPort` doesn't match the port the app listens on (connections are refused), and the selector doesn't match the pod labels (the endpoints list is empty). Check both before anything else.",
        "ข้อผิดพลาดที่พบบ่อยสองข้อ: `targetPort` ไม่ตรงกับ port ที่ app ฟัง (connection ถูกปฏิเสธ) และ selector ไม่ตรงกับ label ของ pod (รายการ endpoint ว่าง) ให้ตรวจทั้งสองข้อก่อนอย่างอื่น",
      )},
      { summary: [
        L("A Service = stable name + virtual IP + load balancing over ready pods selected by label.", "Service = ชื่อที่คงที่ + virtual IP + กระจาย traffic ไปยัง pod ที่พร้อมซึ่งถูกเลือกด้วย label"),
        L("`port` = Service port; `targetPort` = container port.", "`port` = port ของ Service, `targetPort` = port ของ container"),
        L("DNS: `api` (same namespace), `api.<ns>`, `api.<ns>.svc.cluster.local`.", "DNS: `api` (namespace เดียวกัน), `api.<ns>`, `api.<ns>.svc.cluster.local`"),
        L("ClusterIP internal · NodePort on every node · LoadBalancer public IP · empty endpoints = selector or readiness problem.", "ClusterIP ภายใน · NodePort บนทุก node · LoadBalancer IP สาธารณะ · endpoint ว่าง = ปัญหา selector หรือ readiness"),
      ]},
    ],
  },
  {
    section: APPS,
    title: L("Ingress", "Ingress"),
    blocks: [
      { p: L(
        "Your shop has a web frontend, an API and an admin panel. Giving each one a LoadBalancer Service means three public IPs and three bills, and no shared place for HTTPS certificates. An **Ingress** lets **one** entry point route HTTP traffic to many Services by host name and URL path.",
        "ร้านค้าของเรามี web frontend, API และหน้า admin การให้แต่ละตัวมี Service แบบ LoadBalancer หมายถึง IP สาธารณะสามตัว ค่าใช้จ่ายสามก้อน และไม่มีที่กลางสำหรับ certificate ของ HTTPS **Ingress** ทำให้ทางเข้า **เดียว** route HTTP ไปยังหลาย Service ตามชื่อ host และ path ของ URL",
      )},
      { h: L("Ingress resource vs Ingress controller", "Ingress resource กับ Ingress controller") },
      { p: L(
        "This is the part that confuses everyone. An **Ingress** object is only a set of routing **rules**. On its own, it does nothing. An **Ingress controller** is a reverse proxy (Traefik, HAProxy, a cloud provider's load balancer, and others) running in the cluster. It watches Ingress objects and configures itself to follow their rules. If no controller is installed, your Ingress is silently ignored.",
        "นี่คือจุดที่ทำให้ทุกคนงง object **Ingress** เป็นแค่ชุด **กฎ** การ route ตัวมันเองไม่ได้ทำอะไร **Ingress controller** คือ reverse proxy (Traefik, HAProxy, load balancer ของ cloud provider และอื่นๆ) ที่รันใน cluster มันเฝ้าดู object Ingress แล้วตั้งค่าตัวเองให้ทำตามกฎ ถ้าไม่ได้ติดตั้ง controller ไว้ Ingress ของเราจะถูกเพิกเฉยแบบเงียบๆ",
      )},
      { code: `internet
   │  https://shop.example.com/api/orders
   ▼
LoadBalancer Service ──▶ Ingress controller pods (reads Ingress rules)
                              │  host shop.example.com, path /api  → Service api:80
                              │  host shop.example.com, path /     → Service web:80
                              ▼
                         Service api ──▶ api pods`, lang: "text" },
      { h: L("An Ingress with two paths and TLS", "Ingress ที่มีสอง path และ TLS") },
      { code: `apiVersion: networking.k8s.io/v1
kind: Ingress
metadata:
  name: shop
spec:
  ingressClassName: traefik          # which controller should handle this
  tls:
    - hosts: [shop.example.com]
      secretName: shop-tls           # a Secret of type kubernetes.io/tls
  rules:
    - host: shop.example.com
      http:
        paths:
          - path: /api
            pathType: Prefix
            backend:
              service:
                name: api
                port:
                  number: 80
          - path: /
            pathType: Prefix
            backend:
              service:
                name: web
                port:
                  number: 80`, lang: "yaml" },
      { list: [
        L("`ingressClassName` picks the controller. `kubectl get ingressclass` lists the ones installed.", "`ingressClassName` เลือก controller `kubectl get ingressclass` แสดงตัวที่ติดตั้งไว้"),
        L("`pathType` is required. `Prefix` matches by path segments: `/api` matches `/api` and `/api/orders`, but not `/apiv2`. `Exact` matches only that exact path.", "`pathType` ต้องใส่เสมอ `Prefix` จับคู่ตามส่วนของ path: `/api` ตรงกับ `/api` และ `/api/orders` แต่ไม่ตรงกับ `/apiv2` ส่วน `Exact` ตรงกับ path นั้นเป๊ะๆ เท่านั้น"),
        L("When several paths match, the longest one wins, so `/api` beats `/`.", "เมื่อหลาย path ตรงกัน path ที่ยาวที่สุดชนะ `/api` จึงชนะ `/`"),
        L("The backend Service must be in the **same namespace** as the Ingress.", "Service ปลายทางต้องอยู่ใน **namespace เดียวกัน** กับ Ingress"),
        L("`tls` terminates HTTPS at the controller using a certificate stored in a Secret. Tools like cert-manager create and renew these from Let's Encrypt automatically.", "`tls` จัดการ HTTPS ที่ controller โดยใช้ certificate ที่เก็บใน Secret เครื่องมืออย่าง cert-manager สร้างและต่ออายุให้อัตโนมัติจาก Let's Encrypt"),
      ]},
      { code: `$ kubectl get ingress
NAME   CLASS     HOSTS              ADDRESS        PORTS     AGE
shop   traefik   shop.example.com   203.0.113.10   80, 443   3m

$ curl -H "Host: shop.example.com" http://203.0.113.10/api/health   # test before DNS exists
{"status":"ok"}`, lang: "bash" },
      { warn: L(
        "If `ADDRESS` stays empty, no controller has picked up the Ingress: check that a controller is installed and that `ingressClassName` matches an existing IngressClass. If you get 404 from the controller, the host or path doesn't match any rule. If you get 502/503, the rule matched but the backend Service has no ready endpoints.",
        "ถ้า `ADDRESS` ว่างอยู่ แปลว่ายังไม่มี controller ไหนรับ Ingress นี้ไป ให้ตรวจว่าติดตั้ง controller แล้ว และ `ingressClassName` ตรงกับ IngressClass ที่มีอยู่ ถ้าได้ 404 จาก controller แปลว่า host หรือ path ไม่ตรงกับกฎข้อไหนเลย ถ้าได้ 502/503 แปลว่ากฎตรงแล้วแต่ Service ปลายทางไม่มี endpoint ที่พร้อม",
      )},
      { tip: L(
        "The popular ingress-nginx controller was retired by the Kubernetes project in 2026, so new clusters should pick a maintained controller. The **Gateway API** (`Gateway` and `HTTPRoute` objects) is the newer, more expressive successor to Ingress, with built-in support for things like traffic splitting. Ingress is still widely used and worth knowing first.",
        "controller ยอดนิยมอย่าง ingress-nginx ถูกโปรเจกต์ Kubernetes เลิกพัฒนาในปี 2026 cluster ใหม่จึงควรเลือก controller ที่ยังมีการดูแล **Gateway API** (object `Gateway` และ `HTTPRoute`) คือตัวที่มาแทน Ingress ซึ่งใหม่กว่าและบอกความต้องการได้ละเอียดกว่า รองรับการแบ่ง traffic ในตัว Ingress ยังถูกใช้อย่างกว้างขวางและควรรู้จักก่อน",
      )},
      { summary: [
        L("Ingress routes HTTP by host and path to Services through one entry point.", "Ingress route HTTP ตาม host และ path ไปยัง Service ผ่านทางเข้าเดียว"),
        L("The Ingress object is rules only; an Ingress controller enforces them.", "object Ingress เป็นแค่กฎ และ Ingress controller เป็นตัวบังคับใช้"),
        L("`networking.k8s.io/v1`: `ingressClassName`, `pathType` (Prefix/Exact), backend `service.name` + `port.number`.", "`networking.k8s.io/v1`: `ingressClassName`, `pathType` (Prefix/Exact), backend `service.name` + `port.number`"),
        L("Empty ADDRESS = no controller; 404 = no rule matched; 502/503 = no ready backends.", "ADDRESS ว่าง = ไม่มี controller, 404 = ไม่มีกฎที่ตรง, 502/503 = ไม่มี backend ที่พร้อม"),
      ]},
    ],
  },
  {
    section: CONFIG,
    title: L("ConfigMaps & Secrets", "ConfigMap และ Secret"),
    blocks: [
      { p: L(
        "The same image should run in dev, staging and production. Only the configuration changes. Kubernetes stores configuration in two kinds of objects, outside the image: **ConfigMaps** for ordinary settings and **Secrets** for sensitive values. Pods read them as environment variables or as files.",
        "image ตัวเดียวกันควรรันได้ทั้ง dev, staging และ production เปลี่ยนแค่ config Kubernetes เก็บ config ไว้นอก image ใน object สองชนิด คือ **ConfigMap** สำหรับค่าตั้งค่าทั่วไป และ **Secret** สำหรับค่าที่อ่อนไหว pod อ่านค่าเหล่านี้เป็น environment variable หรือเป็นไฟล์",
      )},
      { h: L("Creating them", "การสร้าง") },
      { code: `apiVersion: v1
kind: ConfigMap
metadata:
  name: api-config
data:
  LOG_LEVEL: info
  FEATURE_NEW_CHECKOUT: "true"     # values are always strings: quote them
  app.properties: |                # a whole file as one key
    cache.ttl=60
    page.size=20
---
apiVersion: v1
kind: Secret
metadata:
  name: api-secrets
type: Opaque
stringData:                        # plain text here; stored base64-encoded
  DATABASE_URL: postgres://app:s3cret@db:5432/shop
  JWT_SECRET: change-me`, lang: "yaml" },
      { code: `# or from the command line (handy, and keeps secrets out of files)
kubectl create configmap api-config --from-literal=LOG_LEVEL=info --from-file=app.properties
kubectl create secret generic api-secrets \\
  --from-literal=DATABASE_URL='postgres://app:s3cret@db:5432/shop' \\
  --from-literal=JWT_SECRET='change-me'`, lang: "bash" },
      { h: L("Using them as environment variables", "ใช้เป็น environment variable") },
      { code: `spec:
  containers:
    - name: api
      image: ghcr.io/me/shop-api:1.4.2
      envFrom:                           # every key becomes a variable
        - configMapRef:
            name: api-config
        - secretRef:
            name: api-secrets
      env:                               # or pick single keys
        - name: LOG_LEVEL
          valueFrom:
            configMapKeyRef:
              name: api-config
              key: LOG_LEVEL
        - name: POD_NAME                 # facts about the pod itself
          valueFrom:
            fieldRef:
              fieldPath: metadata.name`, lang: "yaml" },
      { h: L("Using them as files", "ใช้เป็นไฟล์") },
      { p: L(
        "Mount a ConfigMap or Secret as a volume, and each key becomes a file in that folder. This suits software that reads config files, and certificates.",
        "mount ConfigMap หรือ Secret เป็น volume แล้วแต่ละ key จะกลายเป็นไฟล์ใน folder นั้น เหมาะกับซอฟต์แวร์ที่อ่านไฟล์ config และกับ certificate",
      )},
      { code: `spec:
  containers:
    - name: api
      volumeMounts:
        - name: config
          mountPath: /etc/shop          # → /etc/shop/app.properties, /etc/shop/LOG_LEVEL ...
          readOnly: true
  volumes:
    - name: config
      configMap:
        name: api-config`, lang: "yaml" },
      { h: L("Updating config", "การอัปเดต config") },
      { p: L(
        "Environment variables are read once, when the process starts. Editing a ConfigMap does **not** change variables in running pods. Mounted files are updated after a short delay (up to about a minute), but only if your app re-reads them. The reliable way to apply new config is to restart the pods:",
        "environment variable ถูกอ่านครั้งเดียวตอน process เริ่ม การแก้ ConfigMap **ไม่ได้** เปลี่ยน variable ใน pod ที่รันอยู่ ส่วนไฟล์ที่ mount จะถูกอัปเดตหลังจากหน่วงไปสักพัก (ประมาณไม่เกินหนึ่งนาที) แต่ก็ต่อเมื่อ app อ่านไฟล์ใหม่เอง วิธีที่เชื่อถือได้ในการใช้ config ใหม่คือ restart pod",
      )},
      { code: `kubectl apply -f config.yaml
kubectl rollout restart deploy/api     # rolling restart, no downtime`, lang: "bash" },
      { h: L("Secrets are not encrypted by default", "Secret ไม่ได้ถูก encrypt โดยค่าเริ่มต้น") },
      { code: `$ kubectl get secret api-secrets -o jsonpath='{.data.JWT_SECRET}'
Y2hhbmdlLW1l
$ echo Y2hhbmdlLW1l | base64 -d
change-me`, lang: "bash" },
      { warn: L(
        "Secret values are only **base64-encoded**, which anyone can decode, as shown above. They are not encrypted. Protect them: restrict who can read Secrets with RBAC, enable encryption at rest for etcd, and keep real values out of git. Teams often use Sealed Secrets, SOPS, or the External Secrets Operator to sync from Vault or a cloud secret manager.",
        "ค่าใน Secret แค่ **เข้ารหัส base64** ซึ่งใครก็ถอดได้ ดังที่แสดงข้างบน มันไม่ได้ถูก encrypt ให้ป้องกันโดย: จำกัดว่าใครอ่าน Secret ได้ด้วย RBAC, เปิด encryption at rest ให้ etcd และไม่เก็บค่าจริงไว้ใน git ทีมต่างๆ มักใช้ Sealed Secrets, SOPS หรือ External Secrets Operator เพื่อ sync มาจาก Vault หรือ secret manager ของ cloud",
      )},
      { tip: L(
        "If a pod references a ConfigMap or Secret that doesn't exist, it won't start. `kubectl get pods` shows `CreateContainerConfigError`, and `describe` says which one is missing. A missing **key** in an existing ConfigMap gives the same error.",
        "ถ้า pod อ้างถึง ConfigMap หรือ Secret ที่ไม่มีอยู่ มันจะไม่เริ่ม `kubectl get pods` แสดง `CreateContainerConfigError` และ `describe` บอกว่าตัวไหนหายไป **key** ที่หายไปใน ConfigMap ที่มีอยู่ก็ทำให้เกิด error เดียวกัน",
      )},
      { summary: [
        L("ConfigMap = settings, Secret = credentials; both are key-value objects outside the image.", "ConfigMap = ค่าตั้งค่า, Secret = ข้อมูลลับ ทั้งสองเป็น object แบบ key-value ที่อยู่นอก image"),
        L("Inject with `envFrom` / `env.valueFrom`, or mount as files.", "ส่งเข้าไปด้วย `envFrom` / `env.valueFrom` หรือ mount เป็นไฟล์"),
        L("Env vars don't update in running pods: `kubectl rollout restart`.", "env var ไม่อัปเดตใน pod ที่รันอยู่ ให้ใช้ `kubectl rollout restart`"),
        L("Secrets are base64, not encrypted: RBAC, encryption at rest, no real values in git.", "Secret เป็น base64 ไม่ได้ encrypt: ใช้ RBAC, encryption at rest และไม่เก็บค่าจริงใน git"),
      ]},
    ],
  },
  {
    section: CONFIG,
    title: L("Probes: liveness, readiness, startup", "Probe: liveness, readiness, startup"),
    blocks: [
      { p: L(
        "By default, Kubernetes only knows whether your container's process is running. It can't tell that the app is still loading, stuck in a deadlock, or unable to serve. **Probes** are health checks you define so Kubernetes can make better decisions. There are three, and each one answers a different question and causes a different action.",
        "โดยค่าเริ่มต้น Kubernetes รู้แค่ว่า process ของ container ยังรันอยู่หรือไม่ มันไม่รู้ว่า app ยังโหลดไม่เสร็จ ติด deadlock หรือให้บริการไม่ได้ **probe** คือการตรวจสุขภาพที่เรากำหนดเพื่อให้ Kubernetes ตัดสินใจได้ดีขึ้น มีอยู่สามแบบ แต่ละแบบตอบคำถามต่างกันและทำให้เกิดการกระทำต่างกัน",
      )},
      { h: L("The three probes", "probe สามแบบ") },
      { code: `probe       question                          on failure
──────────  ────────────────────────────────  ─────────────────────────────────────
startup     "Has the app finished starting?"  keep waiting; after failureThreshold → restart
            (liveness/readiness wait for it)
readiness   "Can it take traffic right now?"  remove the pod from Service endpoints
                                              (NO restart), add back when it passes
liveness    "Is it stuck / broken?"           RESTART the container`, lang: "text" },
      { h: L("A full example", "ตัวอย่างแบบเต็ม") },
      { code: `containers:
  - name: api
    image: ghcr.io/me/shop-api:1.4.2
    ports:
      - name: http
        containerPort: 8080
    startupProbe:
      httpGet: { path: /health/live, port: http }
      periodSeconds: 5
      failureThreshold: 24         # allow up to 24 × 5 s = 2 minutes to start
    readinessProbe:
      httpGet: { path: /health/ready, port: http }
      periodSeconds: 5
      failureThreshold: 2          # out of rotation after ~10 s of failures
    livenessProbe:
      httpGet: { path: /health/live, port: http }
      periodSeconds: 10
      timeoutSeconds: 2
      failureThreshold: 3          # restart after ~30 s of failures`, lang: "yaml" },
      { list: [
        L("**Check types:** `httpGet` (any 200–399 status passes), `tcpSocket` (the port accepts a connection), `exec` (a command exits 0), and `grpc`.", "**ชนิดของการตรวจ:** `httpGet` (status 200–399 ถือว่าผ่าน), `tcpSocket` (port รับ connection ได้), `exec` (คำสั่งจบด้วย 0) และ `grpc`"),
        L("**Timing fields:** `initialDelaySeconds` (wait before the first check), `periodSeconds` (how often), `timeoutSeconds` (how long one check may take), `failureThreshold` (failures in a row before acting), `successThreshold`.", "**field เรื่องเวลา:** `initialDelaySeconds` (รอก่อนตรวจครั้งแรก), `periodSeconds` (ตรวจบ่อยแค่ไหน), `timeoutSeconds` (การตรวจหนึ่งครั้งใช้เวลาได้นานเท่าไร), `failureThreshold` (ล้มเหลวติดกันกี่ครั้งก่อนลงมือ), `successThreshold`"),
      ]},
      { h: L("What each probe should check", "แต่ละ probe ควรตรวจอะไร") },
      { list: [
        L("**Liveness:** only \"is this process alive and responsive?\". Return 200 from a simple handler. Don't check the database or other services.", "**Liveness:** แค่ \"process นี้ยังมีชีวิตและตอบสนองอยู่ไหม?\" คืน 200 จาก handler ง่ายๆ อย่าตรวจ database หรือ service อื่น"),
        L("**Readiness:** \"can I do useful work now?\". It may check that caches are warm and the database connection pool works.", "**Readiness:** \"ตอนนี้ทำงานที่มีประโยชน์ได้ไหม?\" อาจตรวจว่า cache พร้อมแล้ว และ connection pool ของ database ใช้ได้"),
        L("**Startup:** use it for slow-starting apps (JVM apps, big caches) instead of a long `initialDelaySeconds` on liveness.", "**Startup:** ใช้กับ app ที่เริ่มช้า (app บน JVM, cache ขนาดใหญ่) แทนการตั้ง `initialDelaySeconds` ยาวๆ ให้ liveness"),
      ]},
      { warn: L(
        "Never make the liveness probe depend on the database. If the database has a 30-second hiccup, every pod fails liveness and restarts at the same time. Now you have a full outage plus a thundering herd of reconnects when the database comes back. Database trouble should fail **readiness**, not liveness.",
        "ห้ามให้ liveness probe ขึ้นกับ database ถ้า database สะดุดไป 30 วินาที ทุก pod จะไม่ผ่าน liveness และ restart พร้อมกัน ตอนนี้ระบบจะล่มทั้งหมด และเมื่อ database กลับมาก็มีการเชื่อมต่อใหม่พร้อมกันจำนวนมหาศาล ปัญหาของ database ควรทำให้ **readiness** ไม่ผ่าน ไม่ใช่ liveness",
      )},
      { h: L("What a failing probe looks like", "probe ที่ไม่ผ่านมีหน้าตาอย่างไร") },
      { code: `$ kubectl get pods
NAME                  READY   STATUS    RESTARTS      AGE
api-5c6d7f9a8-k2j4h   0/1     Running   0             1m     # readiness failing: no traffic
api-5c6d7f9a8-p8m3x   1/1     Running   3 (40s ago)   10m    # liveness killed it 3 times

$ kubectl describe pod api-5c6d7f9a8-p8m3x
Events:
  Type     Reason     Age   From     Message
  ----     ------     ----  ----     -------
  Warning  Unhealthy  45s   kubelet  Liveness probe failed: Get "http://10.244.1.7:8080/health/live": context deadline exceeded
  Normal   Killing    45s   kubelet  Container api failed liveness probe, will be restarted`, lang: "bash" },
      { tip: L(
        "Readiness is also how graceful shutdown works smoothly. When a pod is being deleted, Kubernetes removes it from endpoints and sends SIGTERM. Handle SIGTERM by finishing in-flight requests before exiting; you have `terminationGracePeriodSeconds` (30 s by default) before SIGKILL.",
        "readiness ยังเป็นสิ่งที่ทำให้การปิดตัวอย่างเรียบร้อยราบรื่นด้วย เมื่อ pod กำลังถูกลบ Kubernetes จะเอามันออกจาก endpoint และส่ง SIGTERM ให้จัดการ SIGTERM โดยทำ request ที่ค้างอยู่ให้เสร็จก่อนจบ เรามีเวลา `terminationGracePeriodSeconds` (ค่าเริ่มต้น 30 วินาที) ก่อนจะโดน SIGKILL",
      )},
      { summary: [
        L("Startup: wait for slow boot. Readiness fail: no traffic, no restart. Liveness fail: restart.", "Startup: รอการเริ่มที่ช้า, Readiness ไม่ผ่าน: ไม่ได้ traffic แต่ไม่ restart, Liveness ไม่ผ่าน: restart"),
        L("Probe types: httpGet, tcpSocket, exec, grpc; tune period, timeout, failureThreshold.", "ชนิดของ probe: httpGet, tcpSocket, exec, grpc และปรับ period, timeout, failureThreshold"),
        L("Keep liveness shallow; put dependency checks in readiness.", "ให้ liveness ตรวจแค่ตื้นๆ และใส่การตรวจ dependency ไว้ใน readiness"),
        L("`READY 0/1` = readiness failing; growing RESTARTS + Unhealthy events = liveness failing.", "`READY 0/1` = readiness ไม่ผ่าน, RESTARTS เพิ่มขึ้น + event Unhealthy = liveness ไม่ผ่าน"),
      ]},
    ],
  },
  {
    section: CONFIG,
    title: L("Resource requests & limits", "Resource request และ limit"),
    blocks: [
      { p: L(
        "Many pods share each node's CPU and memory. Without rules, the scheduler can't know whether a pod fits on a node, and one greedy pod can starve its neighbours. **Requests** and **limits** are those rules. Getting them right prevents the two most confusing production problems: pods stuck in `Pending` and pods killed with `OOMKilled`.",
        "pod จำนวนมากใช้ CPU และ memory ของแต่ละ node ร่วมกัน ถ้าไม่มีกฎ scheduler ก็ไม่รู้ว่า pod จะลงใน node ได้ไหม และ pod ที่ตะกละตัวเดียวอาจแย่งทรัพยากรจนเพื่อนบ้านไม่พอใช้ **request** และ **limit** คือกฎเหล่านั้น การตั้งให้ถูกช่วยป้องกันสองปัญหาที่น่าสับสนที่สุดใน production คือ pod ค้างที่ `Pending` และ pod ถูก kill ด้วย `OOMKilled`",
      )},
      { h: L("Units", "หน่วย") },
      { list: [
        L("**CPU** is measured in cores. `1` = one full core, `500m` = half a core (m = millicores, 1/1000), `100m` = one tenth.", "**CPU** วัดเป็น core `1` = หนึ่ง core เต็ม, `500m` = ครึ่ง core (m = millicore คือ 1/1000), `100m` = หนึ่งในสิบ"),
        L("**Memory** is in bytes with suffixes. `256Mi` = 256 mebibytes (×1024×1024), `1Gi` = 1 gibibyte. `256M` (×1000×1000) is slightly smaller; prefer `Mi`/`Gi`.", "**Memory** เป็น byte พร้อมคำต่อท้าย `256Mi` = 256 mebibyte (×1024×1024), `1Gi` = 1 gibibyte ส่วน `256M` (×1000×1000) เล็กกว่าเล็กน้อย ควรใช้ `Mi`/`Gi`"),
      ]},
      { code: `containers:
  - name: api
    resources:
      requests:
        cpu: 250m          # guaranteed share; used for scheduling
        memory: 256Mi
      limits:
        memory: 512Mi      # hard ceiling: exceed it and the container is killed
        # cpu limit often omitted on purpose (see below)`, lang: "yaml" },
      { h: L("Requests: for scheduling", "Request: ใช้ในการจัดวาง") },
      { p: L(
        "A **request** is the amount the container is guaranteed. The scheduler adds up the requests of the pods already on each node and only places a new pod where its requests still fit. Actual usage doesn't matter for this decision; requests do. If no node has room, the pod stays `Pending`.",
        "**request** คือปริมาณที่ container ได้รับแน่นอน scheduler รวม request ของ pod ที่อยู่บนแต่ละ node แล้ว และวาง pod ใหม่เฉพาะบน node ที่ยังมีที่พอสำหรับ request ของมัน การใช้งานจริงไม่มีผลกับการตัดสินใจนี้ request ต่างหากที่มีผล ถ้าไม่มี node ไหนมีที่ว่าง pod จะค้างที่ `Pending`",
      )},
      { code: `node-1  allocatable memory 4Gi
  ├── pod a  requests 1Gi
  ├── pod b  requests 2Gi
  └── free   1Gi    → a new pod requesting 1.5Gi does NOT fit here

$ kubectl describe pod api-xyz
Events:
  Warning  FailedScheduling  default-scheduler  0/3 nodes are available: 3 Insufficient memory.`, lang: "text" },
      { h: L("Limits: the ceiling", "Limit: เพดาน") },
      { list: [
        L("**CPU over the limit:** the container is **throttled** (slowed down). It keeps running but responds slowly.", "**CPU เกิน limit:** container ถูก **throttle** (ทำให้ช้าลง) มันยังรันต่อแต่ตอบสนองช้า"),
        L("**Memory over the limit:** the kernel **kills** the container. You see `OOMKilled` and exit code 137, then a restart.", "**Memory เกิน limit:** kernel **kill** container เราจะเห็น `OOMKilled` และ exit code 137 แล้วตามด้วยการ restart"),
      ]},
      { code: `$ kubectl describe pod api-5c6d7f9a8-p8m3x
    Last State:     Terminated
      Reason:       OOMKilled
      Exit Code:    137
    Restart Count:  5`, lang: "bash" },
      { tip: L(
        "A common modern practice: always set CPU and memory **requests**; set a memory **limit** (often equal to or a bit above the request); and leave the CPU limit unset so pods can use idle CPU instead of being throttled. Measure real usage with `kubectl top pods` (needs metrics-server) and adjust.",
        "แนวปฏิบัติที่นิยมในปัจจุบัน: ตั้ง **request** ของ CPU และ memory เสมอ ตั้ง **limit** ของ memory (มักเท่ากับหรือสูงกว่า request เล็กน้อย) และไม่ตั้ง limit ของ CPU เพื่อให้ pod ใช้ CPU ที่ว่างอยู่ได้แทนที่จะถูก throttle วัดการใช้งานจริงด้วย `kubectl top pods` (ต้องมี metrics-server) แล้วปรับ",
      )},
      { h: L("Quality of Service classes", "Quality of Service class") },
      { p: L(
        "From requests and limits, Kubernetes gives each pod a **QoS class**. When a node runs out of memory, it evicts pods in this order: BestEffort first, then Burstable, Guaranteed last.",
        "จาก request และ limit Kubernetes ให้ **QoS class** กับแต่ละ pod เมื่อ node memory หมด มันจะไล่ pod ออกตามลำดับนี้: BestEffort ก่อน, ตามด้วย Burstable, Guaranteed เป็นลำดับสุดท้าย",
      )},
      { list: [
        L("**Guaranteed:** every container has requests = limits for both CPU and memory.", "**Guaranteed:** ทุก container มี request = limit ทั้ง CPU และ memory"),
        L("**Burstable:** at least one request or limit set, but not Guaranteed. Most pods.", "**Burstable:** ตั้ง request หรือ limit อย่างน้อยหนึ่งค่า แต่ไม่ถึงขั้น Guaranteed pod ส่วนใหญ่อยู่ในกลุ่มนี้"),
        L("**BestEffort:** nothing set. First to be evicted. Avoid it.", "**BestEffort:** ไม่ได้ตั้งอะไรเลย ถูกไล่ออกเป็นตัวแรก ควรหลีกเลี่ยง"),
      ]},
      { warn: L(
        "Language runtimes need to know the limit. Old JVMs or Node with a large `--max-old-space-size` may try to use more heap than the container's memory limit and get OOMKilled. Modern JVMs read container limits automatically; for Node, set the heap size below the limit.",
        "runtime ของภาษาต้องรู้ limit JVM รุ่นเก่า หรือ Node ที่ตั้ง `--max-old-space-size` ไว้สูง อาจพยายามใช้ heap มากกว่า memory limit ของ container แล้วถูก OOMKilled JVM รุ่นใหม่อ่าน limit ของ container ได้เอง ส่วน Node ให้ตั้งขนาด heap ให้ต่ำกว่า limit",
      )},
      { tip: L(
        "Namespaces can enforce defaults and caps: a **LimitRange** sets default requests/limits for containers that don't specify them, and a **ResourceQuota** caps the total a namespace may request.",
        "namespace บังคับค่าเริ่มต้นและเพดานได้: **LimitRange** ตั้ง request/limit เริ่มต้นให้ container ที่ไม่ได้ระบุ และ **ResourceQuota** จำกัดปริมาณรวมที่ namespace หนึ่งขอได้",
      )},
      { summary: [
        L("CPU in cores/millicores (`250m`); memory in `Mi`/`Gi`.", "CPU เป็น core/millicore (`250m`) และ memory เป็น `Mi`/`Gi`"),
        L("Requests drive scheduling; no room anywhere = `Pending` with `Insufficient memory/cpu`.", "request ใช้ในการจัดวาง ถ้าไม่มีที่ว่างเลย = `Pending` พร้อม `Insufficient memory/cpu`"),
        L("Over CPU limit = throttled; over memory limit = OOMKilled (137).", "เกิน limit ของ CPU = ถูก throttle, เกิน limit ของ memory = OOMKilled (137)"),
        L("QoS: Guaranteed > Burstable > BestEffort (evicted first). Always set requests.", "QoS: Guaranteed > Burstable > BestEffort (ถูกไล่ออกก่อน) และตั้ง request เสมอ"),
      ]},
    ],
  },
  {
    section: OPS,
    title: L("Storage: volumes, PVCs & StatefulSets", "Storage: volume, PVC และ StatefulSet"),
    blocks: [
      { p: L(
        "A container's filesystem is wiped when the container restarts, and a pod can be rescheduled to another node at any time. That's fine for stateless APIs, but a database needs its files to survive both. This lesson goes from simple pod volumes to persistent storage, then to **StatefulSets**, the workload type made for databases.",
        "filesystem ของ container ถูกล้างเมื่อ container restart และ pod อาจถูกย้ายไป node อื่นเมื่อไหร่ก็ได้ ซึ่งไม่เป็นไรสำหรับ API ที่ไม่มี state แต่ database ต้องการให้ไฟล์ของมันรอดจากทั้งสองกรณี บทนี้เริ่มจาก volume ธรรมดาของ pod ไปสู่ storage แบบถาวร แล้วต่อด้วย **StatefulSet** ซึ่งเป็น workload ที่ออกแบบมาสำหรับ database",
      )},
      { h: L("Pod volumes: emptyDir", "Volume ของ pod: emptyDir") },
      { p: L(
        "An `emptyDir` volume is created empty when the pod starts and deleted when the pod is removed. It survives container restarts, and containers in the same pod can share it. Use it for scratch space and caches, never for data you must keep.",
        "volume แบบ `emptyDir` ถูกสร้างขึ้นแบบว่างเปล่าเมื่อ pod เริ่ม และถูกลบเมื่อ pod ถูกลบ มันรอดจากการ restart ของ container และ container ใน pod เดียวกันใช้ร่วมกันได้ ใช้เป็นพื้นที่ชั่วคราวและ cache ห้ามใช้กับข้อมูลที่ต้องเก็บไว้",
      )},
      { h: L("Persistent storage: PV, PVC and StorageClass", "Storage แบบถาวร: PV, PVC และ StorageClass") },
      { p: L(
        "Kubernetes separates **asking** for storage from **providing** it, like a restaurant order and the kitchen:",
        "Kubernetes แยกการ **ขอ** storage ออกจากการ **จัดหา** storage เหมือนการสั่งอาหารในร้านกับห้องครัว",
      )},
      { list: [
        L("**PersistentVolumeClaim (PVC):** your order. \"I need 10Gi of disk, mountable by one node.\" Lives in your namespace.", "**PersistentVolumeClaim (PVC):** รายการที่เราสั่ง \"ต้องการ disk 10Gi ที่ mount ได้จาก node เดียว\" อยู่ใน namespace ของเรา"),
        L("**PersistentVolume (PV):** an actual piece of storage (a cloud disk, an NFS share). Cluster-wide.", "**PersistentVolume (PV):** storage ชิ้นจริง (disk บน cloud, NFS share) อยู่ในระดับทั้ง cluster"),
        L("**StorageClass:** the kitchen. It describes a type of storage (\"fast SSD\") and **dynamically creates** a PV when a PVC asks for it.", "**StorageClass:** ห้องครัว มันอธิบายชนิดของ storage (\"SSD ความเร็วสูง\") และ **สร้าง PV ให้อัตโนมัติ** เมื่อมี PVC มาขอ"),
      ]},
      { code: `pod ──uses──▶ PVC "data" (10Gi, RWO) ──bound to──▶ PV pvc-3f9a… ──is──▶ cloud disk
                      │
                      └── storageClassName: standard  → provisioner creates the PV on demand`, lang: "text" },
      { code: `apiVersion: v1
kind: PersistentVolumeClaim
metadata:
  name: uploads
spec:
  accessModes: [ReadWriteOnce]   # RWO: mounted read-write by one node at a time
  storageClassName: standard     # omit to use the cluster's default class
  resources:
    requests:
      storage: 10Gi
---
# in a pod template:
#   volumes:
#     - name: uploads
#       persistentVolumeClaim: { claimName: uploads }
#   containers[].volumeMounts:
#     - { name: uploads, mountPath: /app/uploads }`, lang: "yaml" },
      { code: `$ kubectl get pvc
NAME      STATUS   VOLUME          CAPACITY   ACCESS MODES   STORAGECLASS   AGE
uploads   Bound    pvc-3f9a1c...   10Gi       RWO            standard       20s`, lang: "bash" },
      { list: [
        L("**Access modes:** `ReadWriteOnce` (one node; most block disks), `ReadOnlyMany`, `ReadWriteMany` (many nodes; needs shared storage like NFS or a cloud file service), `ReadWriteOncePod` (one pod).", "**Access mode:** `ReadWriteOnce` (node เดียว เป็น disk แบบ block ส่วนใหญ่), `ReadOnlyMany`, `ReadWriteMany` (หลาย node ต้องใช้ storage ที่แชร์ได้อย่าง NFS หรือบริการไฟล์ของ cloud), `ReadWriteOncePod` (pod เดียว)"),
        L("**Reclaim policy:** with dynamic provisioning it is usually `Delete`: deleting the PVC deletes the disk and its data. Use `Retain` for anything precious.", "**Reclaim policy:** เมื่อสร้างแบบอัตโนมัติ ค่ามักเป็น `Delete`: ลบ PVC แล้ว disk และข้อมูลจะถูกลบด้วย ใช้ `Retain` กับอะไรก็ตามที่มีค่า"),
      ]},
      { warn: L(
        "A PVC stuck in `Pending` keeps its pods `Pending` too. Common causes: no default StorageClass, a misspelled `storageClassName`, or `ReadWriteMany` requested from storage that only supports `ReadWriteOnce`. `kubectl describe pvc` shows the reason.",
        "PVC ที่ค้างที่ `Pending` ทำให้ pod ของมันค้างที่ `Pending` ด้วย สาเหตุที่พบบ่อย: ไม่มี StorageClass เริ่มต้น, พิมพ์ `storageClassName` ผิด หรือขอ `ReadWriteMany` จาก storage ที่รองรับแค่ `ReadWriteOnce` `kubectl describe pvc` จะบอกเหตุผล",
      )},
      { h: L("Why not a Deployment for a database?", "ทำไมไม่ใช้ Deployment กับ database?") },
      { p: L(
        "A Deployment's pods are interchangeable: random names, created in any order, and if they share one RWO PVC only one can mount it. Databases need the opposite: each replica has a **stable identity** (\"I'm the primary, `db-0`\"), its **own** disk that follows it, and orderly startup. A **StatefulSet** provides exactly that.",
        "pod ของ Deployment สลับกันได้: ชื่อสุ่ม สร้างตามลำดับไหนก็ได้ และถ้าใช้ PVC แบบ RWO ร่วมกันก็มีแค่ตัวเดียวที่ mount ได้ database ต้องการสิ่งตรงข้าม: แต่ละ replica มี **ตัวตนที่คงที่** (\"ฉันคือ primary ชื่อ `db-0`\"), มี disk **ของตัวเอง** ที่ตามมันไป และเริ่มตามลำดับ **StatefulSet** ให้สิ่งเหล่านี้พอดี",
      )},
      { code: `apiVersion: v1
kind: Service
metadata:
  name: db
spec:
  clusterIP: None              # headless: DNS gives each pod its own name
  selector: { app: db }
  ports: [{ port: 5432 }]
---
apiVersion: apps/v1
kind: StatefulSet
metadata:
  name: db
spec:
  serviceName: db              # the headless Service above
  replicas: 3
  selector:
    matchLabels: { app: db }
  template:
    metadata:
      labels: { app: db }
    spec:
      containers:
        - name: postgres
          image: postgres:17
          envFrom: [{ secretRef: { name: db-secrets } }]
          volumeMounts:
            - name: data
              mountPath: /var/lib/postgresql/data
  volumeClaimTemplates:        # one PVC PER POD: data-db-0, data-db-1, data-db-2
    - metadata:
        name: data
      spec:
        accessModes: [ReadWriteOnce]
        resources:
          requests:
            storage: 20Gi`, lang: "yaml" },
      { list: [
        L("**Stable names:** pods are `db-0`, `db-1`, `db-2`, always. A recreated `db-1` is still `db-1`.", "**ชื่อที่คงที่:** pod ชื่อ `db-0`, `db-1`, `db-2` เสมอ `db-1` ที่ถูกสร้างใหม่ก็ยังชื่อ `db-1`"),
        L("**Stable DNS:** through the headless Service, each pod has its own name: `db-0.db.<namespace>.svc.cluster.local`.", "**DNS ที่คงที่:** ผ่าน headless Service แต่ละ pod มีชื่อของตัวเอง: `db-0.db.<namespace>.svc.cluster.local`"),
        L("**Own storage:** `volumeClaimTemplates` creates one PVC per pod, and a recreated pod reattaches to **its** PVC.", "**storage ของตัวเอง:** `volumeClaimTemplates` สร้าง PVC หนึ่งตัวต่อ pod และ pod ที่ถูกสร้างใหม่จะต่อกลับไปที่ PVC **ของมัน**"),
        L("**Order:** pods start one by one (0, 1, 2) and stop in reverse.", "**ลำดับ:** pod เริ่มทีละตัว (0, 1, 2) และหยุดในลำดับย้อนกลับ"),
      ]},
      { tip: L(
        "A StatefulSet gives identity and storage, but it doesn't make Postgres replicate. That's database-specific work. In practice, many teams use a managed database (RDS, Cloud SQL) or a Kubernetes **operator** (such as CloudNativePG) that handles replication, failover and backups.",
        "StatefulSet ให้ตัวตนและ storage แต่ไม่ได้ทำให้ Postgres replicate ข้อมูลได้เอง นั่นเป็นงานเฉพาะของ database แต่ละตัว ในทางปฏิบัติ หลายทีมใช้ database แบบ managed (RDS, Cloud SQL) หรือ **operator** ของ Kubernetes (เช่น CloudNativePG) ที่จัดการ replication, failover และ backup ให้",
      )},
      { summary: [
        L("emptyDir lives as long as the pod; PVCs persist beyond pods.", "emptyDir อยู่ได้เท่ากับอายุของ pod ส่วน PVC อยู่ได้นานกว่า pod"),
        L("PVC = request, PV = actual storage, StorageClass = creates PVs on demand.", "PVC = คำขอ, PV = storage จริง, StorageClass = สร้าง PV ให้เมื่อมีคำขอ"),
        L("RWO = one node; RWX needs shared storage; reclaim `Delete` removes data with the PVC.", "RWO = node เดียว, RWX ต้องใช้ storage ที่แชร์ได้ และ reclaim แบบ `Delete` ลบข้อมูลไปพร้อม PVC"),
        L("StatefulSet: stable names, per-pod PVCs, ordered start; pair with a headless Service.", "StatefulSet: ชื่อที่คงที่, PVC ต่อ pod, เริ่มตามลำดับ และใช้คู่กับ headless Service"),
      ]},
    ],
  },
  {
    section: OPS,
    title: L("Autoscaling with the HPA", "Autoscaling ด้วย HPA"),
    blocks: [
      { p: L(
        "Traffic is not constant. Your shop might be quiet at 4 a.m. and busy during a 12.12 sale. Running 20 pods all the time wastes money; running 2 during the sale means timeouts. The **HorizontalPodAutoscaler (HPA)** watches a metric and changes a Deployment's `replicas` for you.",
        "traffic ไม่ได้คงที่ ร้านของเราอาจเงียบตอนตีสี่แต่ยุ่งมากช่วงลดราคา 12.12 การรัน pod 20 ตัวตลอดเวลาเปลืองเงิน แต่การรันแค่ 2 ตัวช่วงลดราคาหมายถึง timeout **HorizontalPodAutoscaler (HPA)** เฝ้าดู metric แล้วเปลี่ยน `replicas` ของ Deployment ให้เรา",
      )},
      { p: L(
        "\"Horizontal\" means adding more pods. \"Vertical\" would mean giving each pod more CPU and memory (that's the separate Vertical Pod Autoscaler). Adding **nodes** when pods no longer fit is a third tool, the Cluster Autoscaler or Karpenter.",
        "\"Horizontal\" (แนวนอน) หมายถึงเพิ่มจำนวน pod ส่วน \"Vertical\" (แนวตั้ง) หมายถึงให้ CPU และ memory กับแต่ละ pod มากขึ้น (นั่นคือ Vertical Pod Autoscaler ซึ่งเป็นอีกตัวหนึ่ง) การเพิ่ม **node** เมื่อ pod ไม่มีที่ลงแล้วเป็นเครื่องมือตัวที่สาม คือ Cluster Autoscaler หรือ Karpenter",
      )},
      { h: L("The manifest", "manifest") },
      { code: `apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata:
  name: api
spec:
  scaleTargetRef:
    apiVersion: apps/v1
    kind: Deployment
    name: api
  minReplicas: 2
  maxReplicas: 10
  metrics:
    - type: Resource
      resource:
        name: cpu
        target:
          type: Utilization
          averageUtilization: 70       # aim for 70% of the CPU REQUEST, on average`, lang: "yaml" },
      { h: L("How it calculates", "มันคำนวณอย่างไร") },
      { p: L(
        "About every 15 seconds, the HPA reads current usage from the **metrics-server** and applies one formula: desired = ceil(current replicas × current value / target value). Utilization is a percentage of the pod's **CPU request**, which is why the HPA can't work on pods without requests.",
        "ประมาณทุก 15 วินาที HPA อ่านการใช้งานปัจจุบันจาก **metrics-server** แล้วใช้สูตรเดียว: จำนวนที่ต้องการ = ปัดขึ้น(replica ปัจจุบัน × ค่าปัจจุบัน / ค่าเป้าหมาย) utilization คือเปอร์เซ็นต์เทียบกับ **CPU request** ของ pod นี่คือเหตุผลที่ HPA ใช้กับ pod ที่ไม่มี request ไม่ได้",
      )},
      { code: `requests.cpu = 250m per pod, target 70%
3 pods each using ~350m  → utilization = 350 / 250 = 140%
desired = ceil(3 × 140 / 70) = ceil(6.0) = 6 pods

later, 6 pods each using ~100m → 40%
desired = ceil(6 × 40 / 70) = ceil(3.43) = 4 pods   (scale-down waits ~5 min to avoid flapping)`, lang: "text" },
      { code: `$ kubectl get hpa
NAME   REFERENCE        TARGETS        MINPODS   MAXPODS   REPLICAS   AGE
api    Deployment/api   cpu: 140%/70%  2         10        3          10m

$ kubectl get hpa
NAME   REFERENCE        TARGETS        MINPODS   MAXPODS   REPLICAS   AGE
api    Deployment/api   cpu: 68%/70%   2         10        6          12m`, lang: "bash" },
      { warn: L(
        "If `TARGETS` shows `<unknown>/70%`, the HPA can't read metrics. Either metrics-server isn't installed (`kubectl top pods` fails too), or the pods have no CPU request. Also remove `replicas` from the Deployment YAML once an HPA manages it; otherwise every `kubectl apply` resets the count and fights the HPA.",
        "ถ้า `TARGETS` แสดง `<unknown>/70%` แปลว่า HPA อ่าน metric ไม่ได้ อาจเพราะไม่ได้ติดตั้ง metrics-server (`kubectl top pods` ก็จะล้มเหลวด้วย) หรือ pod ไม่มี CPU request และเมื่อ HPA เข้ามาจัดการแล้ว ให้ลบ `replicas` ออกจาก YAML ของ Deployment ไม่งั้นทุกครั้งที่ `kubectl apply` จะรีเซ็ตจำนวนและสู้กับ HPA",
      )},
      { h: L("Beyond CPU", "นอกเหนือจาก CPU") },
      { p: L(
        "You can list several metrics (the HPA picks the highest result), including memory, and with extra adapters, custom metrics such as requests per second or queue length. **KEDA** is a popular add-on that scales on events like Kafka lag or queue depth, and can even scale to zero. The `behavior` field tunes how fast it scales up and down.",
        "เราระบุได้หลาย metric (HPA เลือกผลที่สูงที่สุด) รวมถึง memory และเมื่อติดตั้ง adapter เพิ่ม ก็ใช้ custom metric อย่างจำนวน request ต่อวินาทีหรือความยาวของคิวได้ **KEDA** คือ add-on ยอดนิยมที่ scale ตาม event เช่น lag ของ Kafka หรือความลึกของคิว และ scale ลงไปถึงศูนย์ได้ด้วย ส่วน field `behavior` ใช้ปรับความเร็วในการ scale ขึ้นและลง",
      )},
      { tip: L(
        "Test autoscaling before your real traffic does. Run a load generator (`hey`, `k6`) against the Service and watch `kubectl get hpa -w` and `kubectl get pods -w` side by side.",
        "ทดสอบ autoscaling ก่อนที่ traffic จริงจะมาทดสอบให้ ใช้ตัวสร้างโหลด (`hey`, `k6`) ยิงไปที่ Service แล้วเฝ้าดู `kubectl get hpa -w` และ `kubectl get pods -w` คู่กัน",
      )},
      { summary: [
        L("HPA (`autoscaling/v2`) changes replicas between min and max to hit a metric target.", "HPA (`autoscaling/v2`) เปลี่ยนจำนวน replica ระหว่าง min กับ max ให้ได้ตาม metric เป้าหมาย"),
        L("desired = ceil(replicas × current / target); CPU utilization is relative to requests.", "จำนวนที่ต้องการ = ปัดขึ้น(replicas × ค่าปัจจุบัน / เป้าหมาย) และ utilization ของ CPU เทียบกับ request"),
        L("Needs metrics-server and requests; `<unknown>` means one is missing.", "ต้องมี metrics-server และ request ถ้าขึ้น `<unknown>` แปลว่าขาดอย่างใดอย่างหนึ่ง"),
        L("Remove `replicas` from YAML when an HPA owns scaling; KEDA for event-driven scaling.", "ลบ `replicas` ออกจาก YAML เมื่อ HPA เป็นคนดูแลการ scale และใช้ KEDA สำหรับการ scale ตาม event"),
      ]},
    ],
  },
  {
    section: OPS,
    title: L("Jobs, CronJobs & DaemonSets", "Job, CronJob และ DaemonSet"),
    blocks: [
      { p: L(
        "Deployments are for programs that should run forever. Some work should run **once and finish**: a database migration, a data import, a report. Some should run **on a schedule**: a nightly backup. And some should run **on every node**: a log collector. Kubernetes has a workload type for each.",
        "Deployment ใช้กับโปรแกรมที่ควรรันตลอดไป แต่งานบางอย่างควรรัน **ครั้งเดียวแล้วจบ** เช่น migration ของ database, การนำเข้าข้อมูล, รายงาน บางอย่างควรรัน **ตามตารางเวลา** เช่น backup ทุกคืน และบางอย่างควรรัน **บนทุก node** เช่น ตัวเก็บ log Kubernetes มี workload สำหรับแต่ละแบบ",
      )},
      { h: L("Jobs: run to completion", "Job: รันจนเสร็จ") },
      { p: L(
        "A **Job** creates pods and retries them until the requested number succeed (exit code 0). If you used a Deployment for a migration, the pod would finish, be restarted, run the migration again, and loop forever.",
        "**Job** สร้าง pod และลองใหม่จนกว่าจะมีจำนวนที่สำเร็จ (exit code 0) ตามที่ขอ ถ้าใช้ Deployment กับ migration, pod จะทำงานเสร็จ ถูก restart รัน migration อีกรอบ และวนไปไม่จบ",
      )},
      { code: `apiVersion: batch/v1
kind: Job
metadata:
  name: migrate-1-4-3
spec:
  backoffLimit: 3                  # retry up to 3 times, then mark the Job failed
  activeDeadlineSeconds: 600       # give up after 10 minutes in total
  ttlSecondsAfterFinished: 3600    # auto-delete the Job 1 hour after it finishes
  template:
    spec:
      restartPolicy: Never         # Jobs need Never or OnFailure (not Always)
      containers:
        - name: migrate
          image: ghcr.io/me/shop-api:1.4.3
          command: ["npm", "run", "migrate"]
          envFrom: [{ secretRef: { name: api-secrets } }]`, lang: "yaml" },
      { code: `$ kubectl apply -f migrate-job.yaml
job.batch/migrate-1-4-3 created
$ kubectl get jobs
NAME            STATUS     COMPLETIONS   DURATION   AGE
migrate-1-4-3   Complete   1/1           14s        30s
$ kubectl logs job/migrate-1-4-3
Running 2 migrations... done`, lang: "bash" },
      { p: L(
        "A Job's pod template can't be changed after creation, so give each run a new name (for example with the version), or delete the old Job first. `completions` and `parallelism` let one Job run many pods, for batch processing.",
        "template ของ pod ใน Job แก้ไขไม่ได้หลังสร้างแล้ว จึงต้องตั้งชื่อใหม่ให้ทุกครั้งที่รัน (เช่น ใส่เวอร์ชันไว้ในชื่อ) หรือลบ Job เก่าก่อน ส่วน `completions` และ `parallelism` ทำให้ Job เดียวรันหลาย pod ได้ สำหรับงานประมวลผลแบบ batch",
      )},
      { h: L("CronJobs: on a schedule", "CronJob: ตามตารางเวลา") },
      { code: `apiVersion: batch/v1
kind: CronJob
metadata:
  name: nightly-report
spec:
  schedule: "0 2 * * *"            # 02:00 every day
  timeZone: "Asia/Bangkok"         # otherwise the controller's time zone (usually UTC)
  concurrencyPolicy: Forbid        # skip a run if the previous one is still going
  successfulJobsHistoryLimit: 3
  failedJobsHistoryLimit: 3
  jobTemplate:
    spec:
      backoffLimit: 2
      template:
        spec:
          restartPolicy: OnFailure
          containers:
            - name: report
              image: ghcr.io/me/shop-reports:2.0.1
              args: ["--date", "yesterday"]`, lang: "yaml" },
      { code: `┌───────── minute (0-59)
│ ┌─────── hour (0-23)
│ │ ┌───── day of month (1-31)
│ │ │ ┌─── month (1-12)
│ │ │ │ ┌─ day of week (0-6, Sunday = 0)
0 2 * * *        every day at 02:00
*/15 * * * *     every 15 minutes
0 9 * * 1        Mondays at 09:00`, lang: "text" },
      { code: `kubectl get cronjobs
kubectl create job --from=cronjob/nightly-report report-manual   # run it now, to test`, lang: "bash" },
      { warn: L(
        "A CronJob may occasionally start a job twice or skip one (for example during a control plane outage). Write the task so running it twice is harmless (idempotent), such as \"generate the report for date X, overwriting any existing one\".",
        "CronJob อาจเริ่ม job ซ้ำสองครั้งหรือข้ามไปบ้างเป็นครั้งคราว (เช่นช่วงที่ control plane ล่ม) ให้เขียนงานให้รันซ้ำสองครั้งแล้วไม่เป็นไร (idempotent) เช่น \"สร้างรายงานของวันที่ X และเขียนทับถ้ามีอยู่แล้ว\"",
      )},
      { h: L("DaemonSets: one pod per node", "DaemonSet: pod หนึ่งตัวต่อ node") },
      { p: L(
        "A **DaemonSet** runs exactly one copy of a pod on every node (or every node matching a selector). When a node joins the cluster, it gets the pod automatically. Use it for node-level agents: log collectors (Fluent Bit), monitoring (node-exporter), network plugins. You don't set `replicas`; the number of nodes decides.",
        "**DaemonSet** รัน pod หนึ่งสำเนาพอดีบนทุก node (หรือทุก node ที่ตรงกับ selector) เมื่อมี node ใหม่เข้ามาใน cluster มันจะได้ pod นี้อัตโนมัติ ใช้กับ agent ระดับ node เช่น ตัวเก็บ log (Fluent Bit), monitoring (node-exporter), plugin ของ network เราไม่ต้องตั้ง `replicas` จำนวน node เป็นตัวกำหนด",
      )},
      { code: `Workload       runs                         typical use
Deployment     N interchangeable pods       APIs, web frontends
StatefulSet    N pods, stable names + disks databases, Kafka
DaemonSet      1 pod per node               log/metrics agents
Job            pods until success           migrations, batch tasks
CronJob        a Job on a schedule          backups, reports`, lang: "text" },
      { summary: [
        L("Job = run to completion with retries (`backoffLimit`); `restartPolicy` Never/OnFailure.", "Job = รันจนเสร็จพร้อมการลองใหม่ (`backoffLimit`) และ `restartPolicy` เป็น Never/OnFailure"),
        L("CronJob = Job on a cron schedule; set `timeZone`, `concurrencyPolicy`; make tasks idempotent.", "CronJob = Job ตามตาราง cron ให้ตั้ง `timeZone`, `concurrencyPolicy` และทำให้งาน idempotent"),
        L("`kubectl create job --from=cronjob/x` triggers a run by hand.", "`kubectl create job --from=cronjob/x` สั่งรันด้วยมือ"),
        L("DaemonSet = one pod per node for node agents.", "DaemonSet = pod หนึ่งตัวต่อ node สำหรับ agent ประจำ node"),
      ]},
    ],
  },
  {
    section: OPS,
    title: L("Debugging a cluster", "การ debug cluster"),
    blocks: [
      { p: L(
        "Sooner or later a pod won't start, or starts and doesn't work. \"A pod is in CrashLoopBackOff, what do you do?\" is also one of the most common interview questions. This lesson gives you a fixed method, then walks through each common failure with the exact output you'll see and how to fix it.",
        "ไม่ช้าก็เร็ว pod จะไม่ยอมเริ่ม หรือเริ่มแล้วแต่ไม่ทำงาน \"pod อยู่ในสถานะ CrashLoopBackOff จะทำอย่างไร?\" ยังเป็นหนึ่งในคำถามสัมภาษณ์ที่พบบ่อยที่สุด บทนี้ให้วิธีที่ตายตัว แล้วไล่ดูแต่ละปัญหาที่พบบ่อยพร้อมผลลัพธ์ที่จะเห็นจริงและวิธีแก้",
      )},
      { h: L("The method", "วิธีการ") },
      { code: `1. kubectl get pods                      what is the STATUS? how many RESTARTS?
2. kubectl describe pod <pod>            read Events at the bottom; Last State; exit code
3. kubectl logs <pod> [--previous]       what did the app print? (--previous = the crashed run)
4. kubectl get events --sort-by=.lastTimestamp   cluster-wide recent events
5. kubectl exec / port-forward / debug   test from inside`, lang: "text" },
      { h: L("Pending", "Pending") },
      { p: L(
        "The pod exists but has no node, or the node hasn't started it yet. `describe` events tell you which.",
        "pod มีอยู่แล้วแต่ยังไม่มี node หรือ node ยังไม่ได้เริ่มมัน event ใน `describe` จะบอกว่าเป็นกรณีไหน",
      )},
      { code: `Events:
  Warning  FailedScheduling  default-scheduler  0/3 nodes are available: 3 Insufficient cpu.
  Warning  FailedScheduling  default-scheduler  0/3 nodes are available: pod has unbound immediate PersistentVolumeClaims.`, lang: "text" },
      { list: [
        L("`Insufficient cpu/memory`: requests are too large for any node. Lower them or add nodes.", "`Insufficient cpu/memory`: request ใหญ่เกินกว่า node ไหนจะรับได้ ให้ลดลงหรือเพิ่ม node"),
        L("`unbound ... PersistentVolumeClaims`: the PVC is Pending. `kubectl describe pvc`.", "`unbound ... PersistentVolumeClaims`: PVC ค้างที่ Pending ให้ `kubectl describe pvc`"),
        L("`untolerated taint` / `didn't match node affinity`: scheduling rules exclude every node.", "`untolerated taint` / `didn't match node affinity`: กฎการจัดวางตัดทุก node ออกไป"),
      ]},
      { h: L("ImagePullBackOff / ErrImagePull", "ImagePullBackOff / ErrImagePull") },
      { code: `$ kubectl get pods
NAME                  READY   STATUS             RESTARTS   AGE
api-5c6d7f9a8-k2j4h   0/1     ImagePullBackOff   0          2m

$ kubectl describe pod api-5c6d7f9a8-k2j4h
Events:
  Normal   Pulling  kubelet  Pulling image "ghcr.io/me/shop-api:1.4.33"
  Warning  Failed   kubelet  Failed to pull image "ghcr.io/me/shop-api:1.4.33": ... not found
  Warning  Failed   kubelet  Error: ErrImagePull
  Normal   BackOff  kubelet  Back-off pulling image "ghcr.io/me/shop-api:1.4.33"`, lang: "bash" },
      { list: [
        L("`not found`: a typo in the name or tag, or the image was never pushed. Here `1.4.33` should be `1.4.3`.", "`not found`: พิมพ์ชื่อหรือ tag ผิด หรือไม่เคย push image ขึ้นไป กรณีนี้ `1.4.33` ควรเป็น `1.4.3`"),
        L("`unauthorized` / `denied`: a private registry. Create a docker-registry Secret and reference it in `imagePullSecrets`.", "`unauthorized` / `denied`: เป็น registry ส่วนตัว ให้สร้าง Secret แบบ docker-registry แล้วอ้างถึงใน `imagePullSecrets`"),
        L("`no match for platform`: an arm64-only image on amd64 nodes. Build for the right platform.", "`no match for platform`: image มีแค่ arm64 แต่ node เป็น amd64 ให้ build ให้ตรง platform"),
      ]},
      { code: `kubectl create secret docker-registry ghcr-cred \\
  --docker-server=ghcr.io --docker-username=me --docker-password=<token>
# pod spec:
#   imagePullSecrets:
#     - name: ghcr-cred`, lang: "bash" },
      { h: L("CrashLoopBackOff", "CrashLoopBackOff") },
      { p: L(
        "The image pulled and the container started, but it keeps **exiting**. Kubernetes restarts it with growing delays (10 s, 20 s, 40 s ... up to 5 min). CrashLoopBackOff is not the cause; it's a symptom. The cause is in the logs of the run that crashed.",
        "ดึง image ได้และ container เริ่มแล้ว แต่มัน **จบการทำงาน** ซ้ำๆ Kubernetes restart มันโดยรอนานขึ้นเรื่อยๆ (10 วินาที, 20 วินาที, 40 วินาที ... ถึง 5 นาที) CrashLoopBackOff ไม่ใช่สาเหตุ มันคืออาการ สาเหตุอยู่ใน log ของรอบที่ crash",
      )},
      { code: `$ kubectl get pods
NAME                  READY   STATUS             RESTARTS      AGE
api-5c6d7f9a8-k2j4h   0/1     CrashLoopBackOff   5 (90s ago)   4m

$ kubectl logs api-5c6d7f9a8-k2j4h --previous
Error: Missing required environment variable: DATABASE_URL
    at Object.<anonymous> (/app/dist/config.js:6:13)

$ kubectl describe pod api-5c6d7f9a8-k2j4h
    Last State:     Terminated
      Reason:       Error
      Exit Code:    1`, lang: "bash" },
      { list: [
        L("Exit code `1` + an error in logs: app bug or missing config (env var, Secret key, wrong DB host).", "exit code `1` + error ใน log: บั๊กของ app หรือ config ขาด (env var, key ใน Secret, host ของ DB ผิด)"),
        L("Exit code `137` + `OOMKilled`: over the memory limit (lesson 12).", "exit code `137` + `OOMKilled`: ใช้ memory เกิน limit (บทที่ 12)"),
        L("Exit code `0` repeatedly: the main process finishes immediately, such as a wrong `command`, or a task that should be a Job.", "exit code `0` ซ้ำๆ: process หลักจบทันที เช่น `command` ผิด หรือเป็นงานที่ควรเป็น Job"),
        L("Logs look fine but `Unhealthy` events say liveness failed: the probe is too strict or starts too early. Add a startup probe.", "log ดูปกติแต่ event `Unhealthy` บอกว่า liveness ไม่ผ่าน: probe เข้มเกินไปหรือเริ่มเร็วเกินไป ให้เพิ่ม startup probe"),
      ]},
      { warn: L(
        "Without `--previous`, `kubectl logs` shows the **current** container, which may have just restarted and printed nothing yet. For crash loops, `--previous` is the one you want.",
        "ถ้าไม่ใส่ `--previous` คำสั่ง `kubectl logs` จะแสดง container **ปัจจุบัน** ซึ่งอาจเพิ่ง restart และยังไม่ได้แสดงอะไรเลย สำหรับ crash loop ต้องใช้ `--previous`",
      )},
      { h: L("Other statuses", "สถานะอื่นๆ") },
      { list: [
        L("**CreateContainerConfigError:** a referenced ConfigMap/Secret (or key) doesn't exist.", "**CreateContainerConfigError:** ConfigMap/Secret (หรือ key) ที่อ้างถึงไม่มีอยู่"),
        L("**Running but READY 0/1:** the readiness probe is failing. Check the probe path/port and `describe` events.", "**Running แต่ READY 0/1:** readiness probe ไม่ผ่าน ตรวจ path/port ของ probe และ event ใน `describe`"),
        L("**Evicted:** the node ran low on memory or disk and removed the pod. Check requests and node pressure.", "**Evicted:** node memory หรือ disk ใกล้หมดแล้วเอา pod ออก ตรวจ request และแรงกดดันของ node"),
        L("**Terminating forever:** usually a finalizer or an unreachable node. Look at `metadata.finalizers`.", "**Terminating ไม่จบ:** ส่วนใหญ่เป็นเพราะ finalizer หรือ node ที่ติดต่อไม่ได้ ให้ดู `metadata.finalizers`"),
      ]},
      { h: L("\"The pod is fine but I can't reach it\"", "\"pod ปกติแต่เข้าถึงไม่ได้\"") },
      { p: L(
        "Work outward from the pod, one hop at a time, until the step that fails:",
        "ไล่ออกมาจาก pod ทีละช่วง จนเจอขั้นที่ล้มเหลว",
      )},
      { code: `kubectl port-forward pod/api-xyz 8080:8080      # 1. does the pod itself answer?
kubectl get endpointslices -l kubernetes.io/service-name=api   # 2. does the Service have endpoints?
kubectl port-forward svc/api 8080:80            # 3. does the Service work?
kubectl run tmp --rm -it --image=busybox:1.36 --restart=Never -- wget -qO- http://api/health   # 4. DNS from inside
kubectl describe ingress shop                   # 5. rules, backend, address`, lang: "bash" },
      { h: L("Debugging images without a shell", "debug image ที่ไม่มี shell") },
      { p: L(
        "Distroless images have no `sh`, so `kubectl exec` can't open a shell. `kubectl debug` adds a temporary **ephemeral container** with your tools to the running pod, sharing its process namespace:",
        "image แบบ distroless ไม่มี `sh` `kubectl exec` จึงเปิด shell ไม่ได้ `kubectl debug` เพิ่ม **ephemeral container** ชั่วคราวที่มีเครื่องมือของเราเข้าไปใน pod ที่กำลังรัน โดยใช้ process namespace ร่วมกัน",
      )},
      { code: `kubectl debug -it api-xyz --image=busybox:1.36 --target=api`, lang: "bash" },
      { tip: L(
        "In interviews, say the method out loud: \"`get pods` to see the status, `describe` for events and the exit code, `logs --previous` for the crash message, then fix the cause, usually config, image tag, resources or probes.\" Naming what you look for at each step matters more than memorising flags.",
        "ในการสัมภาษณ์ ให้พูดวิธีการออกมา: \"`get pods` เพื่อดูสถานะ, `describe` เพื่อดู event และ exit code, `logs --previous` เพื่อดูข้อความตอน crash แล้วแก้ที่สาเหตุ ซึ่งมักเป็น config, tag ของ image, resource หรือ probe\" การบอกว่าแต่ละขั้นมองหาอะไรสำคัญกว่าการท่องจำ flag",
      )},
      { summary: [
        L("Method: get → describe (events, exit code) → logs --previous → events → exec/port-forward/debug.", "วิธีการ: get → describe (event, exit code) → logs --previous → events → exec/port-forward/debug"),
        L("Pending = scheduling (resources, PVC, taints); ImagePullBackOff = name/tag/auth.", "Pending = การจัดวาง (resource, PVC, taint), ImagePullBackOff = ชื่อ/tag/สิทธิ์"),
        L("CrashLoopBackOff = the app exits; read `logs --previous` and the exit code.", "CrashLoopBackOff = app จบการทำงาน ให้อ่าน `logs --previous` และ exit code"),
        L("Unreachable: test pod → endpoints → Service → DNS → Ingress, one hop at a time.", "เข้าถึงไม่ได้: ทดสอบ pod → endpoint → Service → DNS → Ingress ทีละช่วง"),
      ]},
    ],
  },
  {
    section: OPS,
    title: L("Helm basics", "พื้นฐาน Helm"),
    blocks: [
      { p: L(
        "A real app needs a Deployment, Service, Ingress, ConfigMap, HPA and more, and each environment needs slightly different values: 2 replicas in staging, 10 in production; a different host name; a different image tag. Copying the YAML per environment quickly drifts out of sync. **Helm** is the package manager for Kubernetes: it turns YAML into reusable **templates** with **values**.",
        "app จริงต้องมี Deployment, Service, Ingress, ConfigMap, HPA และอื่นๆ และแต่ละ environment ต้องการค่าที่ต่างกันเล็กน้อย เช่น 2 replica ใน staging แต่ 10 ใน production, ชื่อ host ต่างกัน, tag ของ image ต่างกัน การ copy YAML แยกต่อ environment จะไม่ตรงกันในไม่ช้า **Helm** คือ package manager ของ Kubernetes มันเปลี่ยน YAML ให้เป็น **template** ที่ใช้ซ้ำได้พร้อม **value**",
      )},
      { h: L("Three words", "สามคำ") },
      { list: [
        L("**Chart:** a package of templated manifests plus default values. Like an npm package.", "**Chart:** แพ็กเกจของ manifest ที่เป็น template พร้อมค่าเริ่มต้น เหมือนแพ็กเกจของ npm"),
        L("**Values:** the settings you plug in (`values.yaml`, `-f values-prod.yaml`, `--set key=value`).", "**Values:** ค่าตั้งค่าที่เราใส่เข้าไป (`values.yaml`, `-f values-prod.yaml`, `--set key=value`)"),
        L("**Release:** one installed instance of a chart in a cluster, with a name and a revision history.", "**Release:** chart หนึ่งตัวที่ติดตั้งไว้ใน cluster มีชื่อและประวัติ revision"),
      ]},
      { h: L("Installing someone else's chart", "ติดตั้ง chart ของคนอื่น") },
      { p: L(
        "Most infrastructure software ships as a Helm chart. Here we install the Traefik Ingress controller into its own namespace.",
        "ซอฟต์แวร์ด้าน infrastructure ส่วนใหญ่มาในรูปของ Helm chart ตัวอย่างนี้ติดตั้ง Ingress controller ชื่อ Traefik ลงใน namespace ของมันเอง",
      )},
      { code: `helm repo add traefik https://traefik.github.io/charts
helm repo update
helm show values traefik/traefik | less          # see what you can configure
helm install traefik traefik/traefik -n traefik --create-namespace
helm list -A
NAME      NAMESPACE   REVISION   STATUS     CHART            APP VERSION
traefik   traefik     1          deployed   traefik-x.y.z    v3.x`, lang: "bash" },
      { h: L("Your own chart", "chart ของเราเอง") },
      { code: `$ helm create shop-api
shop-api/
├── Chart.yaml            # name, chart version, appVersion
├── values.yaml           # default values
└── templates/
    ├── deployment.yaml   # manifests with {{ }} placeholders
    ├── service.yaml
    ├── ingress.yaml
    ├── hpa.yaml
    └── _helpers.tpl      # reusable snippets (names, labels)`, lang: "bash" },
      { code: `# values.yaml
replicaCount: 2
image:
  repository: ghcr.io/me/shop-api
  tag: "1.4.2"
resources:
  requests: { cpu: 250m, memory: 256Mi }

# templates/deployment.yaml (excerpt)
spec:
  replicas: {{ .Values.replicaCount }}
  template:
    spec:
      containers:
        - name: api
          image: "{{ .Values.image.repository }}:{{ .Values.image.tag }}"
          resources:
            {{- toYaml .Values.resources | nindent 12 }}`, lang: "yaml" },
      { p: L(
        "`{{ .Values.replicaCount }}` is replaced with the value from `values.yaml` (or an override). Helm uses Go templates, so you also get conditionals (`{{- if .Values.ingress.enabled }}`) and loops. `{{-` trims whitespace before the tag.",
        "`{{ .Values.replicaCount }}` ถูกแทนด้วยค่าจาก `values.yaml` (หรือค่าที่เขียนทับ) Helm ใช้ Go template จึงมีเงื่อนไข (`{{- if .Values.ingress.enabled }}`) และ loop ด้วย ส่วน `{{-` ตัดช่องว่างก่อน tag ออก",
      )},
      { h: L("Per-environment values and upgrades", "ค่าต่อ environment และการอัปเกรด") },
      { code: `# values-prod.yaml
replicaCount: 10

helm template shop-api ./shop-api -f values-prod.yaml      # render YAML locally, apply nothing
helm upgrade --install shop-api ./shop-api \\
  -n shop -f values-prod.yaml --set image.tag=1.4.3         # install or upgrade
helm history shop-api -n shop
REVISION  STATUS      CHART           DESCRIPTION
1         superseded  shop-api-0.1.0  Install complete
2         deployed    shop-api-0.1.0  Upgrade complete
helm rollback shop-api 1 -n shop                            # back to revision 1
helm uninstall shop-api -n shop`, lang: "bash" },
      { p: L(
        "Values are merged in order: chart defaults, then each `-f` file, then `--set` (last wins). `helm upgrade --install` is the usual CI command: it installs the first time and upgrades after that.",
        "ค่าถูกรวมตามลำดับ: ค่าเริ่มต้นของ chart, ตามด้วยไฟล์ `-f` แต่ละไฟล์, แล้วตามด้วย `--set` (ตัวสุดท้ายชนะ) `helm upgrade --install` คือคำสั่งที่ใช้ใน CI ตามปกติ ครั้งแรกจะติดตั้ง และครั้งต่อไปจะอัปเกรด",
      )},
      { warn: L(
        "Templating errors produce invalid YAML, usually wrong indentation. Run `helm template` and `helm lint` before deploying, and read the rendered output. Also, don't edit resources managed by Helm with `kubectl edit`; the next `helm upgrade` overwrites your change.",
        "ความผิดพลาดใน template ทำให้ได้ YAML ที่ไม่ถูกต้อง ส่วนใหญ่เป็นเรื่องการย่อหน้า ให้รัน `helm template` และ `helm lint` ก่อน deploy และอ่านผลลัพธ์ที่ render ออกมา และอย่าแก้ resource ที่ Helm จัดการด้วย `kubectl edit` เพราะ `helm upgrade` ครั้งถัดไปจะเขียนทับ",
      )},
      { tip: L(
        "**Kustomize** (built into `kubectl apply -k`) is a template-free alternative: a base folder of plain YAML plus small per-environment patches. Many teams use Helm for third-party software and Kustomize or Helm for their own apps, deployed by GitOps tools like Argo CD or Flux that sync the cluster from git.",
        "**Kustomize** (มีอยู่ใน `kubectl apply -k`) เป็นทางเลือกที่ไม่ใช้ template: มี folder พื้นฐานที่เป็น YAML ธรรมดา และ patch เล็กๆ ต่อ environment หลายทีมใช้ Helm กับซอฟต์แวร์ของคนอื่น และใช้ Kustomize หรือ Helm กับ app ของตัวเอง แล้ว deploy ด้วยเครื่องมือ GitOps อย่าง Argo CD หรือ Flux ที่ sync cluster จาก git",
      )},
      { summary: [
        L("Chart = templated manifests + default values; release = an installed chart.", "Chart = manifest ที่เป็น template + ค่าเริ่มต้น, release = chart ที่ติดตั้งแล้ว"),
        L("`{{ .Values.x }}` placeholders; override with `-f file` and `--set` (last wins).", "placeholder `{{ .Values.x }}` และเขียนทับด้วย `-f file` และ `--set` (ตัวสุดท้ายชนะ)"),
        L("`helm upgrade --install`, `history`, `rollback`, `uninstall`; `template`/`lint` to check.", "`helm upgrade --install`, `history`, `rollback`, `uninstall` และใช้ `template`/`lint` เพื่อตรวจ"),
        L("Kustomize is the template-free alternative; GitOps tools apply either from git.", "Kustomize เป็นทางเลือกที่ไม่ใช้ template และเครื่องมือ GitOps ใช้ได้ทั้งสองแบบจาก git"),
      ]},
    ],
  },
];
