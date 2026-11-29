import { L, type Lesson } from "../types";

export const lessons: Lesson[] = [
  {
    title: L("The mental model", "ภาพรวมในหัว"),
    blocks: [
      { p: L(
        "Docker runs containers on one machine. In production you have many machines and many containers, and you need someone to decide where each container runs, restart it when it crashes, spread traffic across copies, and roll out new versions without downtime. **Kubernetes** (K8s) is that someone: a system for running containers across a cluster of machines. Before writing any YAML, you need the right mental model, and that's what this lesson gives you.",
        "Docker รัน container บนเครื่องเดียว แต่ใน production มีหลายเครื่องและหลาย container ต้องมีใครสักคนตัดสินว่า container แต่ละตัวรันที่ไหน restart เมื่อ crash กระจาย traffic ไปยังหลายสำเนา และปล่อยเวอร์ชันใหม่โดยไม่มี downtime **Kubernetes** (K8s) ทำหน้าที่นั้น เป็นระบบสำหรับรัน container บน cluster ของหลายเครื่อง ก่อนเขียน YAML ต้องมีภาพในหัวที่ถูกต้อง ซึ่งบทนี้จะให้",
      )},
      { h: L("Declarative, not imperative", "Declarative ไม่ใช่ imperative") },
      { p: L(
        "You never tell Kubernetes 'start three containers'. You tell it **what you want to exist**, 'there should be three replicas of this app', and it works continuously to make reality match. Controllers run a loop: observe the current state, compare it with the desired state, and act on the difference. If a node dies and takes a pod with it, the controller sees two replicas instead of three and starts another. That loop is the key to everything else in Kubernetes.",
        "เราไม่เคยสั่ง Kubernetes ว่า 'เปิด container 3 ตัว' แต่บอกว่า **ต้องการให้มีอะไรอยู่** เช่น 'app นี้ต้องมี 3 replica' แล้วมันจะทำงานตลอดเวลาให้ความจริงตรงกับที่ต้องการ controller ทำงานเป็น loop: ดูสถานะปัจจุบัน เทียบกับสถานะที่ต้องการ แล้วแก้ส่วนที่ต่าง ถ้า node ตายพร้อม pod ตัวหนึ่ง controller จะเห็นว่ามี 2 replica แทน 3 แล้วเปิดตัวใหม่ loop นี้คือกุญแจของทุกอย่างใน Kubernetes",
      )},
      { h: L("The cluster", "Cluster") },
      { p: L(
        "A cluster has two parts. The **control plane** is the brain: the **API server** (everything, including `kubectl`, talks to it), **etcd** (the database storing the desired state), the **scheduler** (picks a node for each new pod) and **controllers** (the reconciliation loops). The **nodes** are the machines that actually run your containers; each runs a `kubelet` agent that starts and watches pods.",
        "cluster มีสองส่วน **control plane** คือสมอง ประกอบด้วย **API server** (ทุกอย่างรวมถึง `kubectl` คุยกับมัน), **etcd** (database ที่เก็บสถานะที่ต้องการ), **scheduler** (เลือก node ให้ pod ใหม่) และ **controller** (loop ที่คอยปรับให้ตรง) ส่วน **node** คือเครื่องที่รัน container จริง แต่ละเครื่องรัน agent `kubelet` ที่เปิดและเฝ้าดู pod",
      )},
      { h: L("The objects you'll use", "object ที่จะได้ใช้") },
      { list: [
        L("**Pod:** the smallest unit Kubernetes runs. Usually one container, sometimes a few that must share an IP and files. Pods are **disposable**: they get replaced, not repaired, and each new pod gets a new IP.", "**Pod:** หน่วยที่เล็กที่สุดที่ Kubernetes รัน ส่วนใหญ่มี container ตัวเดียว บางครั้งมีหลายตัวที่ต้องใช้ IP และไฟล์ร่วมกัน pod **ใช้แล้วทิ้ง**: ถูกแทนที่ ไม่ได้ถูกซ่อม และ pod ใหม่ทุกตัวได้ IP ใหม่"),
        L("**Deployment:** 'keep N identical pods of this image running'. It handles replacement and rolling updates. You almost never create pods directly.", "**Deployment:** 'รักษาให้ pod ที่เหมือนกัน N ตัวของ image นี้ทำงานอยู่' จัดการการแทนที่และ rolling update แทบไม่ต้องสร้าง pod เองเลย"),
        L("**Service:** a stable name and IP in front of a changing set of pods, with load balancing.", "**Service:** ชื่อและ IP ที่คงที่อยู่หน้ากลุ่ม pod ที่เปลี่ยนไปเรื่อยๆ พร้อมกระจาย traffic"),
        L("**Ingress:** HTTP routing from the outside world to Services, by host name and path.", "**Ingress:** route HTTP จากโลกภายนอกเข้ามาที่ Service ตามชื่อ host และ path"),
        L("**ConfigMap / Secret:** configuration and credentials injected into pods as environment variables or files.", "**ConfigMap / Secret:** config และข้อมูลลับที่ส่งเข้าไปใน pod เป็น environment variable หรือไฟล์"),
      ]},
      { h: L("Labels connect everything", "Label เชื่อมทุกอย่างเข้าด้วยกัน") },
      { p: L(
        "Objects find each other through **labels** (key-value tags like `app: api`) and **selectors** (queries on those labels). A Deployment's pods get `app: api`; a Service selects `app: api` and sends traffic to whichever pods currently have that label. Nothing is wired by name or IP, which is why pods can come and go freely.",
        "object หากันผ่าน **label** (tag แบบ key-value เช่น `app: api`) และ **selector** (การค้นหาด้วย label นั้น) pod ของ Deployment ได้ label `app: api` ส่วน Service เลือก `app: api` แล้วส่ง traffic ไปยัง pod ใดก็ตามที่มี label นั้นในตอนนั้น ไม่มีอะไรผูกกันด้วยชื่อหรือ IP pod จึงเกิดและหายไปได้อย่างอิสระ",
      )},
      { summary: [
        L("Kubernetes is declarative: controllers keep reconciling actual state towards desired state.", "Kubernetes เป็นแบบ declarative: controller คอยปรับสถานะจริงให้ตรงกับสถานะที่ต้องการ"),
        L("Control plane (API server, etcd, scheduler, controllers) + nodes (kubelet).", "control plane (API server, etcd, scheduler, controller) + node (kubelet)"),
        L("Pods are disposable; Deployments manage them; Services give them a stable address.", "pod ใช้แล้วทิ้ง Deployment จัดการมัน และ Service ให้ address ที่คงที่"),
        L("Labels and selectors link objects together.", "label และ selector เชื่อม object เข้าด้วยกัน"),
      ]},
    ],
  },
  {
    title: L("Deployments", "Deployment"),
    blocks: [
      { p: L(
        "A Deployment is how you run a stateless app, such as an API or a web frontend, on Kubernetes. You describe the pod you want and how many copies, and the Deployment keeps that many running, replaces crashed ones, and rolls out new versions gradually. This lesson walks through a production-style Deployment section by section.",
        "Deployment คือวิธีรัน app ที่ไม่มี state เช่น API หรือ web frontend บน Kubernetes เราอธิบาย pod ที่ต้องการและจำนวนสำเนา แล้ว Deployment จะรักษาจำนวนนั้นไว้ แทนที่ตัวที่ crash และปล่อยเวอร์ชันใหม่ทีละน้อย บทนี้อธิบาย Deployment แบบที่ใช้ใน production ทีละส่วน",
      )},
      { h: L("The full manifest", "manifest ทั้งหมด") },
      { code: `apiVersion: apps/v1
kind: Deployment
metadata:
  name: api
spec:
  replicas: 3
  selector:
    matchLabels: { app: api }          # which pods this Deployment owns
  strategy:
    rollingUpdate: { maxSurge: 1, maxUnavailable: 0 }
  template:                            # the pod to create
    metadata:
      labels: { app: api }             # must match the selector above
    spec:
      containers:
        - name: api
          image: ghcr.io/me/shop-api:1.4.2
          ports: [{ containerPort: 8080 }]
          resources:
            requests: { cpu: 100m, memory: 256Mi }
            limits:   { memory: 512Mi }
          readinessProbe:
            httpGet: { path: /health/ready, port: 8080 }
          livenessProbe:
            httpGet: { path: /health/live, port: 8080 }
            initialDelaySeconds: 10`, lang: "yaml" },
      { h: L("Selector and template", "Selector และ template") },
      { p: L(
        "`template` is the blueprint for each pod. `selector.matchLabels` tells the Deployment which pods it owns. The two **must match**: the template's labels must satisfy the selector, or Kubernetes rejects the manifest.",
        "`template` คือแบบพิมพ์เขียวของแต่ละ pod ส่วน `selector.matchLabels` บอก Deployment ว่า pod ไหนเป็นของมัน ทั้งสอง **ต้องตรงกัน**: label ใน template ต้องตรงกับ selector ไม่งั้น Kubernetes จะไม่รับ manifest",
      )},
      { h: L("Rolling updates", "Rolling update") },
      { p: L(
        "When you change the image tag, the Deployment replaces pods gradually instead of all at once. `maxSurge: 1` allows one extra pod during the rollout; `maxUnavailable: 0` means never drop below the desired count. Together they give zero-downtime deploys: start a new pod, wait until it is ready, remove an old one, and repeat.",
        "เมื่อเปลี่ยน tag ของ image, Deployment จะแทนที่ pod ทีละน้อยแทนที่จะเปลี่ยนทีเดียวทั้งหมด `maxSurge: 1` ให้มี pod เกินได้หนึ่งตัวระหว่าง rollout และ `maxUnavailable: 0` แปลว่าห้ามต่ำกว่าจำนวนที่ต้องการ รวมกันแล้วได้การ deploy แบบไม่มี downtime: เปิด pod ใหม่ รอจนพร้อม ลบตัวเก่า แล้วทำซ้ำ",
      )},
      { h: L("Resources: requests and limits", "Resource: request และ limit") },
      { p: L(
        "**Requests** are what the container is guaranteed; the scheduler uses them to choose a node with enough room. **Limits** are the ceiling. Going over the CPU limit just slows the container down (throttling). Going over the memory limit **kills** it (`OOMKilled`). `100m` means 0.1 of a CPU core and `256Mi` means 256 mebibytes.",
        "**request** คือสิ่งที่ container ได้รับแน่นอน scheduler ใช้มันเลือก node ที่มีที่ว่างพอ **limit** คือเพดาน ถ้าใช้ CPU เกิน limit container แค่ช้าลง (throttling) แต่ถ้าใช้ memory เกิน limit จะถูก **kill** (`OOMKilled`) `100m` คือ 0.1 core ของ CPU และ `256Mi` คือ 256 mebibyte",
      )},
      { tip: L(
        "Always set requests. Without them, the scheduler packs pods blindly onto nodes, and one noisy app can starve the others.",
        "ตั้ง request ไว้เสมอ ถ้าไม่ตั้ง scheduler จะยัด pod ลง node แบบไม่รู้อะไร และ app ตัวเดียวที่กินทรัพยากรมากอาจแย่งจนตัวอื่นไม่พอใช้",
      )},
      { h: L("Readiness and liveness probes", "Readiness probe และ liveness probe") },
      { p: L(
        "Kubernetes can't know whether your app is healthy unless you tell it how to check. A **readiness probe** answers 'can this pod handle traffic right now?'. While it fails, the pod is removed from the Service, which matters during startup and rollouts. A **liveness probe** answers 'is this pod stuck?'. If it fails, Kubernetes **restarts** the container.",
        "Kubernetes ไม่รู้ว่า app ของเราทำงานปกติหรือไม่ จนกว่าเราจะบอกวิธีตรวจ **readiness probe** ตอบคำถาม 'pod นี้รับ traffic ได้ตอนนี้ไหม?' ระหว่างที่ไม่ผ่าน pod จะถูกเอาออกจาก Service ซึ่งสำคัญตอนเริ่มทำงานและตอน rollout ส่วน **liveness probe** ตอบคำถาม 'pod นี้ค้างอยู่หรือเปล่า?' ถ้าไม่ผ่าน Kubernetes จะ **restart** container",
      )},
      { warn: L(
        "Don't make the liveness probe check the database. If the database blips, every pod fails liveness and restarts at once, turning a small outage into a big one. Liveness should only check that the process itself is responsive.",
        "อย่าให้ liveness probe ตรวจ database ถ้า database สะดุดชั่วครู่ ทุก pod จะไม่ผ่าน liveness และ restart พร้อมกัน ปัญหาเล็กๆ จะกลายเป็นปัญหาใหญ่ liveness ควรตรวจแค่ว่า process ยังตอบสนองอยู่",
      )},
      { summary: [
        L("A Deployment = desired replicas + a pod template; the selector must match the template labels.", "Deployment = จำนวน replica ที่ต้องการ + template ของ pod และ selector ต้องตรงกับ label ใน template"),
        L("`maxSurge: 1, maxUnavailable: 0` gives zero-downtime rollouts.", "`maxSurge: 1, maxUnavailable: 0` ให้การ rollout แบบไม่มี downtime"),
        L("Requests drive scheduling; going over the memory limit = OOMKilled.", "request ใช้ในการจัดวาง pod และการใช้ memory เกิน limit = OOMKilled"),
        L("Readiness fail = no traffic; liveness fail = restart. Keep liveness shallow.", "readiness ไม่ผ่าน = ไม่ได้รับ traffic, liveness ไม่ผ่าน = restart และให้ liveness ตรวจแค่ระดับตื้น"),
      ]},
    ],
  },
  {
    title: L("Services & Ingress", "Service และ Ingress"),
    blocks: [
      { p: L(
        "Pods come and go, and every new pod has a new IP, so nothing should ever connect to a pod's IP directly. A **Service** gives a group of pods one stable name and address. An **Ingress** then exposes Services to the internet with HTTP routing. This lesson explains both and the different Service types.",
        "pod เกิดและหายไปเรื่อยๆ และ pod ใหม่ทุกตัวมี IP ใหม่ จึงไม่ควรมีอะไรเชื่อมต่อ IP ของ pod ตรงๆ **Service** ให้กลุ่มของ pod มีชื่อและ address เดียวที่คงที่ จากนั้น **Ingress** เปิด Service ให้เข้าถึงจากอินเทอร์เน็ตด้วย HTTP routing บทนี้อธิบายทั้งสองอย่างและ Service แบบต่างๆ",
      )},
      { h: L("A Service", "Service") },
      { p: L(
        "The Service **selects** pods by label and load-balances across whichever ones are currently ready. Note the two ports: `port` is what clients connect to on the Service, and `targetPort` is the port the container listens on.",
        "Service **เลือก** pod ด้วย label และกระจาย traffic ไปยัง pod ที่พร้อมในตอนนั้น ให้สังเกตสอง port: `port` คือ port ที่ client เชื่อมต่อกับ Service ส่วน `targetPort` คือ port ที่ container ฟังอยู่",
      )},
      { code: `apiVersion: v1
kind: Service
metadata:
  name: api
spec:
  type: ClusterIP
  selector: { app: api }       # send traffic to pods labelled app: api
  ports:
    - port: 80                 # clients call api:80
      targetPort: 8080         # forwarded to the container's 8080`, lang: "yaml" },
      { p: L(
        "Kubernetes adds a DNS name for every Service. From a pod in the same **namespace**, call `http://api`. From another namespace, use `http://api.<namespace>.svc.cluster.local`, or just `api.<namespace>`.",
        "Kubernetes สร้างชื่อ DNS ให้ทุก Service จาก pod ใน **namespace** เดียวกัน เรียก `http://api` ได้เลย ถ้าอยู่ต่าง namespace ให้ใช้ `http://api.<namespace>.svc.cluster.local` หรือแค่ `api.<namespace>`",
      )},
      { h: L("Service types", "ชนิดของ Service") },
      { list: [
        L("**ClusterIP** (the default): reachable only inside the cluster. Use it for internal APIs and databases.", "**ClusterIP** (ค่าเริ่มต้น): เข้าถึงได้เฉพาะภายใน cluster ใช้กับ API ภายในและ database"),
        L("**NodePort:** opens the same port (30000–32767) on every node. It's simple but awkward; mostly used for testing.", "**NodePort:** เปิด port เดียวกัน (30000–32767) บนทุก node ใช้ง่ายแต่ไม่สะดวก ส่วนใหญ่ใช้ทดสอบ"),
        L("**LoadBalancer:** asks your cloud provider to create an external load balancer with a public IP. It's easy, but each one costs money.", "**LoadBalancer:** ขอให้ cloud provider สร้าง load balancer ภายนอกที่มี IP สาธารณะ ใช้ง่ายแต่มีค่าใช้จ่ายต่อตัว"),
      ]},
      { h: L("Ingress: one entry point for HTTP", "Ingress: ทางเข้าเดียวสำหรับ HTTP") },
      { p: L(
        "Giving every Service its own LoadBalancer gets expensive. An **Ingress** lets one load balancer route HTTP traffic to many Services by host name and path: `shop.example.com/api` goes to `api`, `/` goes to `web`. It can also terminate TLS (HTTPS). An Ingress is only a set of rules; an **Ingress controller** such as ingress-nginx or Traefik, installed in the cluster, is what actually enforces them.",
        "การให้ทุก Service มี LoadBalancer ของตัวเองจะแพง **Ingress** ให้ load balancer ตัวเดียว route HTTP ไปยังหลาย Service ตามชื่อ host และ path เช่น `shop.example.com/api` ไปที่ `api` และ `/` ไปที่ `web` ทั้งยังจัดการ TLS (HTTPS) ได้ Ingress เป็นแค่ชุดกฎ ตัวที่บังคับใช้กฎจริงคือ **Ingress controller** เช่น ingress-nginx หรือ Traefik ที่ติดตั้งใน cluster",
      )},
      { code: `apiVersion: networking.k8s.io/v1
kind: Ingress
metadata:
  name: web
spec:
  ingressClassName: nginx
  rules:
    - host: shop.example.com
      http:
        paths:
          - path: /api
            pathType: Prefix
            backend:
              service: { name: api, port: { number: 80 } }`, lang: "yaml" },
      { tip: L(
        "The **Gateway API** is the newer, more flexible successor to Ingress, with better support for traffic splitting and cross-team setups. Mention it if asked what's next.",
        "**Gateway API** คือตัวที่มาแทน Ingress ซึ่งใหม่กว่าและยืดหยุ่นกว่า รองรับการแบ่ง traffic และการตั้งค่าข้ามทีมได้ดีกว่า ให้พูดถึงมันถ้าถูกถามว่าอะไรคือก้าวต่อไป",
      )},
      { summary: [
        L("Never connect to pod IPs; use a Service, which selects pods by label.", "ห้ามเชื่อมต่อ IP ของ pod ให้ใช้ Service ซึ่งเลือก pod ด้วย label"),
        L("`port` = Service port, `targetPort` = container port; DNS name = Service name.", "`port` = port ของ Service, `targetPort` = port ของ container และชื่อ DNS = ชื่อ Service"),
        L("ClusterIP internal · NodePort for testing · LoadBalancer for a public IP.", "ClusterIP ใช้ภายใน · NodePort ใช้ทดสอบ · LoadBalancer ได้ IP สาธารณะ"),
        L("Ingress routes HTTP by host and path, and needs a controller.", "Ingress route HTTP ตาม host และ path และต้องมี controller"),
      ]},
    ],
  },
  {
    title: L("Config, secrets & scaling", "Config, secret และการ scale"),
    blocks: [
      { p: L(
        "The same image should run in dev, staging and production; only its **configuration** changes. Kubernetes keeps configuration outside the image in ConfigMaps and Secrets. This lesson covers both, then automatic scaling, and the other workload types you'll meet besides Deployments.",
        "image ตัวเดียวกันควรรันได้ทั้ง dev, staging และ production เปลี่ยนแค่ **configuration** Kubernetes เก็บ config ไว้นอก image ใน ConfigMap และ Secret บทนี้สอนทั้งสองอย่าง แล้วต่อด้วยการ scale อัตโนมัติ และ workload ชนิดอื่นนอกจาก Deployment ที่จะได้เจอ",
      )},
      { h: L("ConfigMaps and Secrets", "ConfigMap และ Secret") },
      { p: L(
        "A **ConfigMap** holds ordinary settings such as log level or feature flags. A **Secret** holds sensitive values such as passwords and API keys. Both are key-value objects, and a pod can load all of their keys as environment variables with `envFrom`, or mount them as files.",
        "**ConfigMap** เก็บค่าตั้งค่าทั่วไป เช่น ระดับ log หรือ feature flag ส่วน **Secret** เก็บค่าที่อ่อนไหว เช่น รหัสผ่านและ API key ทั้งสองเป็น object แบบ key-value และ pod โหลดทุก key เป็น environment variable ได้ด้วย `envFrom` หรือ mount เป็นไฟล์ก็ได้",
      )},
      { code: `apiVersion: v1
kind: ConfigMap
metadata: { name: api-config }
data:
  LOG_LEVEL: info
---
apiVersion: v1
kind: Secret
metadata: { name: api-secrets }
type: Opaque
stringData:
  DATABASE_URL: postgres://app:secret@db:5432/shop
---
# inside the container spec of the Deployment:
envFrom:
  - configMapRef: { name: api-config }
  - secretRef: { name: api-secrets }`, lang: "yaml" },
      { warn: L(
        "By default, Secrets are only **base64-encoded**, which anyone can decode. They are not encrypted. Protect them with RBAC (who can read Secrets), enable encryption at rest in etcd, or sync them from an external manager such as Vault or a cloud secret store. Never commit real Secret YAML to git.",
        "โดยค่าเริ่มต้น Secret แค่ **เข้ารหัส base64** ซึ่งใครก็ถอดได้ ไม่ได้ encrypt ให้ป้องกันด้วย RBAC (กำหนดว่าใครอ่าน Secret ได้) เปิด encryption at rest ใน etcd หรือ sync มาจาก manager ภายนอกอย่าง Vault หรือ secret store ของ cloud และห้าม commit YAML ของ Secret จริงลง git",
      )},
      { tip: L(
        "Environment variables are read only when the process starts, so changing a ConfigMap doesn't affect running pods. Restart them with `kubectl rollout restart deploy/api`.",
        "environment variable ถูกอ่านแค่ตอน process เริ่มทำงาน การแก้ ConfigMap จึงไม่มีผลกับ pod ที่รันอยู่ ให้ restart ด้วย `kubectl rollout restart deploy/api`",
      )},
      { h: L("Horizontal Pod Autoscaler", "Horizontal Pod Autoscaler") },
      { p: L(
        "A **HorizontalPodAutoscaler** (HPA) watches a metric and adjusts a Deployment's replica count. Here it aims for 70% average CPU across pods, adding pods under load and removing them when quiet, always between 2 and 10. CPU utilisation is measured **relative to the requests**, which is another reason requests must be set.",
        "**HorizontalPodAutoscaler** (HPA) เฝ้าดู metric แล้วปรับจำนวน replica ของ Deployment ตัวอย่างนี้ตั้งเป้าให้ CPU เฉลี่ยของทุก pod อยู่ที่ 70% เพิ่ม pod เมื่อโหลดสูงและลดเมื่อเงียบ โดยอยู่ระหว่าง 2 ถึง 10 ตัวเสมอ การใช้ CPU วัด **เทียบกับ request** นี่จึงเป็นอีกเหตุผลที่ต้องตั้ง request",
      )},
      { code: `apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata: { name: api }
spec:
  scaleTargetRef: { apiVersion: apps/v1, kind: Deployment, name: api }
  minReplicas: 2
  maxReplicas: 10
  metrics:
    - type: Resource
      resource: { name: cpu, target: { type: Utilization, averageUtilization: 70 } }`, lang: "yaml" },
      { h: L("Other workload types", "Workload ชนิดอื่น") },
      { list: [
        L("**StatefulSet:** for databases and other stateful apps. Pods get stable names (`db-0`, `db-1`), start in order, and each keeps its own persistent volume across restarts.", "**StatefulSet:** สำหรับ database และ app ที่มี state pod ได้ชื่อที่คงที่ (`db-0`, `db-1`) เริ่มตามลำดับ และแต่ละตัวมี persistent volume ของตัวเองที่คงอยู่แม้ restart"),
        L("**DaemonSet:** exactly one pod on every node, for node-level agents such as log collectors and monitoring.", "**DaemonSet:** pod หนึ่งตัวพอดีบนทุก node สำหรับ agent ระดับ node เช่น ตัวเก็บ log และ monitoring"),
        L("**Job / CronJob:** run a task to completion (a migration, a report), once or on a schedule.", "**Job / CronJob:** รันงานจนเสร็จ (migration, รายงาน) ครั้งเดียวหรือตามตารางเวลา"),
      ]},
      { summary: [
        L("ConfigMap = settings, Secret = credentials; load them with `envFrom`.", "ConfigMap = ค่าตั้งค่า, Secret = ข้อมูลลับ และโหลดด้วย `envFrom`"),
        L("Secrets are base64, not encrypted: use RBAC, encryption at rest or an external store.", "Secret เป็น base64 ไม่ได้ encrypt ให้ใช้ RBAC, encryption at rest หรือ store ภายนอก"),
        L("HPA scales replicas on metrics relative to requests.", "HPA ปรับจำนวน replica ตาม metric ที่เทียบกับ request"),
        L("StatefulSet for databases, DaemonSet per node, Job/CronJob for tasks.", "StatefulSet สำหรับ database, DaemonSet ต่อ node, Job/CronJob สำหรับงานที่จบได้"),
      ]},
    ],
  },
  {
    title: L("kubectl & debugging", "kubectl และการ debug"),
    blocks: [
      { p: L(
        "`kubectl` is the command-line tool for talking to the cluster's API server. Most of your day-to-day work is applying manifests, checking what's running and figuring out why something isn't. This lesson covers the essential commands, then a step-by-step way to debug a broken pod. Interviewers often ask 'a pod is in CrashLoopBackOff: what do you do?'",
        "`kubectl` คือเครื่องมือ command line สำหรับคุยกับ API server ของ cluster งานส่วนใหญ่ในแต่ละวันคือ apply manifest ดูว่าอะไรกำลังรัน และหาว่าทำไมบางอย่างไม่ทำงาน บทนี้สอนคำสั่งที่จำเป็น แล้วต่อด้วยวิธี debug pod ที่พังทีละขั้น ผู้สัมภาษณ์มักถามว่า 'pod อยู่ในสถานะ CrashLoopBackOff จะทำอย่างไร?'",
      )},
      { h: L("Applying and inspecting", "การ apply และการตรวจดู") },
      { p: L(
        "`kubectl apply -f` sends your YAML to the cluster. It creates objects that don't exist and updates ones that do, so it is safe to run repeatedly. That's the declarative workflow. `get` lists objects; `describe` shows one in detail, including its recent **events**, which explain most problems.",
        "`kubectl apply -f` ส่ง YAML ไปที่ cluster สร้าง object ที่ยังไม่มีและอัปเดตตัวที่มีอยู่แล้ว จึงรันซ้ำได้อย่างปลอดภัย นี่คือวิธีทำงานแบบ declarative ส่วน `get` แสดงรายการ object และ `describe` แสดงรายละเอียดของ object หนึ่งตัว รวมถึง **event** ล่าสุด ซึ่งอธิบายปัญหาได้เกือบทั้งหมด",
      )},
      { code: `kubectl apply -f k8s/                 # create or update everything in the folder
kubectl get pods -o wide               # also: deploy, svc, ing, all
kubectl describe pod api-7d9f...       # details + events at the bottom
kubectl -n payments get pods           # in another namespace
kubectl config use-context staging     # switch clusters`, lang: "bash" },
      { h: L("Looking inside", "การดูข้างใน") },
      { code: `kubectl logs -f deploy/api             # follow logs from a pod in the Deployment
kubectl logs api-7d9f... --previous    # logs from the crashed container before the restart
kubectl exec -it api-7d9f... -- sh     # open a shell in the container
kubectl port-forward svc/api 8080:80   # reach the Service from localhost:8080`, lang: "bash" },
      { h: L("Rollouts", "Rollout") },
      { p: L(
        "Updating the image triggers a rolling update. `rollout status` watches it finish, and `rollout undo` returns to the previous version if the new one misbehaves. In real projects you'd change the tag in your YAML (or in Helm or CI) rather than using `set image`, so git stays the source of truth.",
        "การอัปเดต image ทำให้เกิด rolling update `rollout status` เฝ้าดูจนเสร็จ และ `rollout undo` ย้อนกลับไปเวอร์ชันก่อนหน้าถ้าเวอร์ชันใหม่มีปัญหา ในโปรเจกต์จริงเราจะเปลี่ยน tag ใน YAML (หรือใน Helm หรือ CI) แทนการใช้ `set image` เพื่อให้ git เป็นแหล่งความจริงเสมอ",
      )},
      { code: `kubectl set image deploy/api api=ghcr.io/me/shop-api:1.4.3
kubectl rollout status deploy/api
kubectl rollout undo deploy/api
kubectl scale deploy/api --replicas=5`, lang: "bash" },
      { h: L("Debugging a broken pod", "การ debug pod ที่พัง") },
      { p: L(
        "Start with `kubectl get pods` and look at the STATUS column. Each common status points to a different cause.",
        "เริ่มจาก `kubectl get pods` แล้วดูคอลัมน์ STATUS แต่ละสถานะที่พบบ่อยชี้ไปที่สาเหตุคนละแบบ",
      )},
      { list: [
        L("**Pending:** the scheduler can't place the pod. Usually there aren't enough CPU or memory requests left on any node, a node taint blocks it, or a volume isn't bound. `describe pod` events will say which.", "**Pending:** scheduler หาที่วาง pod ไม่ได้ ส่วนใหญ่เพราะไม่มี node ไหนเหลือ CPU หรือ memory ตาม request พอ, taint ของ node กันไว้ หรือ volume ยังไม่ bind event ใน `describe pod` จะบอกว่าเป็นเพราะอะไร"),
        L("**ImagePullBackOff / ErrImagePull:** the node can't download the image. Check the image name and tag for typos, and whether a private registry needs an `imagePullSecret`.", "**ImagePullBackOff / ErrImagePull:** node ดาวน์โหลด image ไม่ได้ ตรวจชื่อและ tag ว่าพิมพ์ผิดไหม และ registry ส่วนตัวต้องใช้ `imagePullSecret` หรือเปล่า"),
        L("**CrashLoopBackOff:** the container starts, exits, and Kubernetes keeps restarting it with growing delays. Read `logs --previous` for the error; common causes are a missing env var or Secret, a wrong command, failed DB connections, or a liveness probe that's too strict.", "**CrashLoopBackOff:** container เริ่มแล้วปิดตัว และ Kubernetes restart ซ้ำโดยรอนานขึ้นเรื่อยๆ ให้อ่าน `logs --previous` เพื่อดู error สาเหตุที่พบบ่อยคือ env var หรือ Secret ขาด, คำสั่งผิด, เชื่อม DB ไม่ได้ หรือ liveness probe เข้มเกินไป"),
        L("**OOMKilled** (in `describe` under Last State): the container exceeded its memory limit. Raise the limit or fix the memory usage.", "**OOMKilled** (ใน `describe` ส่วน Last State): container ใช้ memory เกิน limit ให้เพิ่ม limit หรือแก้การใช้ memory"),
        L("**Running but not receiving traffic:** the readiness probe is failing, or the Service selector doesn't match the pod labels. Check with `kubectl get endpoints api`.", "**Running แต่ไม่ได้รับ traffic:** readiness probe ไม่ผ่าน หรือ selector ของ Service ไม่ตรงกับ label ของ pod ตรวจด้วย `kubectl get endpoints api`"),
      ]},
      { tip: L(
        "A good interview answer follows the same order: get → describe (events) → logs (`--previous`) → exec or port-forward to test from inside. Say each step out loud and what you'd look for.",
        "คำตอบสัมภาษณ์ที่ดีทำตามลำดับเดียวกัน: get → describe (event) → logs (`--previous`) → exec หรือ port-forward เพื่อทดสอบจากข้างใน พูดแต่ละขั้นออกมาพร้อมบอกว่าจะมองหาอะไร",
      )},
      { summary: [
        L("`apply -f` is idempotent; `describe` events explain most problems.", "`apply -f` รันซ้ำได้ผลเหมือนเดิม และ event ใน `describe` อธิบายปัญหาได้เกือบทั้งหมด"),
        L("`logs --previous` shows why a container crashed.", "`logs --previous` แสดงว่าทำไม container ถึง crash"),
        L("`rollout status` / `rollout undo` for safe deploys.", "`rollout status` / `rollout undo` สำหรับการ deploy ที่ปลอดภัย"),
        L("Pending = scheduling · ImagePullBackOff = image · CrashLoopBackOff = app exits · OOMKilled = memory.", "Pending = จัดวาง pod ไม่ได้ · ImagePullBackOff = ปัญหา image · CrashLoopBackOff = app ปิดตัว · OOMKilled = memory"),
      ]},
    ],
  },
];
