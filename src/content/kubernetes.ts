import { L, type Stack } from "./types";

export const kubernetes: Stack = {
  id: "kubernetes",
  name: "Kubernetes",
  group: "devops",
  lang: "yaml",
  tagline: L("Run containers at scale", "รัน container ในระดับใหญ่"),
  blurb: L(
    "You declare the state you want in YAML, and controllers keep changing the cluster until it matches. These are the objects and kubectl commands that come up in backend and DevOps interviews.",
    "เราประกาศสถานะที่ต้องการเป็น YAML แล้ว controller จะปรับ cluster จนตรงกับที่ประกาศ บทนี้รวม object และคำสั่ง kubectl ที่ถูกถามในสัมภาษณ์สาย backend และ DevOps",
  ),
  lessons: [
    {
      title: L("The mental model", "ภาพรวมในหัว"),
      blocks: [
        { list: [
          L("**Cluster** = a **control plane** (API server, scheduler, controllers, etcd) plus **nodes**, the machines that run workloads.", "**Cluster** = **control plane** (API server, scheduler, controller, etcd) + **node** ซึ่งเป็นเครื่องที่รันงานจริง"),
          L("**Pod**: the smallest unit. One or more containers that share an IP and volumes. Pods are disposable.", "**Pod**: หน่วยที่เล็กที่สุด มี container ตั้งแต่ 1 ตัวขึ้นไปที่ใช้ IP และ volume ร่วมกัน pod ถูกสร้างใหม่แทนได้ตลอด"),
          L("**Deployment**: keeps N identical pods running and handles rolling updates.", "**Deployment**: รักษาให้มี pod เหมือนกัน N ตัวรันอยู่ และจัดการ rolling update"),
          L("**Service**: a stable name and IP that load-balances across matching pods.", "**Service**: ชื่อและ IP ที่คงที่ กระจาย traffic ไปยัง pod ที่ตรงเงื่อนไข"),
          L("**Ingress**: HTTP routing from outside the cluster to Services.", "**Ingress**: route HTTP จากภายนอก cluster เข้ามาที่ Service"),
          L("**ConfigMap / Secret**: configuration and credentials injected into pods.", "**ConfigMap / Secret**: config และข้อมูลลับที่ส่งเข้าไปใน pod"),
        ]},
        { tip: L(
          "Kubernetes is **declarative**: you say 'three replicas', not 'start three containers'. If a pod dies, the controller notices the difference and replaces it.",
          "Kubernetes เป็นแบบ **declarative** เราบอกว่า 'ต้องการ 3 replica' ไม่ได้สั่ง 'ให้เปิด container 3 ตัว' ถ้า pod ตาย controller จะเห็นว่าสถานะไม่ตรงและสร้างตัวใหม่แทน",
        )},
      ],
    },
    {
      title: L("Deployments", "Deployment"),
      blocks: [
        { code: `apiVersion: apps/v1
kind: Deployment
metadata:
  name: api
  labels: { app: api }
spec:
  replicas: 3
  selector:
    matchLabels: { app: api }        # must match the template labels
  strategy:
    rollingUpdate: { maxSurge: 1, maxUnavailable: 0 }
  template:
    metadata:
      labels: { app: api }
    spec:
      containers:
        - name: api
          image: ghcr.io/me/shop-api:1.4.2
          ports: [{ containerPort: 8080 }]
          resources:
            requests: { cpu: 100m, memory: 256Mi }   # used for scheduling
            limits:   { memory: 512Mi }              # OOMKilled above this
          readinessProbe:                            # receives traffic only when ready
            httpGet: { path: /health/ready, port: 8080 }
          livenessProbe:                             # restarted if this fails
            httpGet: { path: /health/live, port: 8080 }
            initialDelaySeconds: 10`, lang: "yaml" },
        { list: [
          L("**Readiness** failing removes the pod from the Service. **Liveness** failing restarts the container.", "**Readiness** ไม่ผ่าน = เอา pod ออกจาก Service ส่วน **liveness** ไม่ผ่าน = restart container"),
          L("`100m` is 0.1 CPU core. `256Mi` is 256 mebibytes.", "`100m` = 0.1 core ของ CPU และ `256Mi` = 256 mebibyte"),
        ]},
      ],
    },
    {
      title: L("Services & Ingress", "Service และ Ingress"),
      blocks: [
        { code: `apiVersion: v1
kind: Service
metadata:
  name: api
spec:
  type: ClusterIP            # internal only (the default)
  selector: { app: api }     # routes to pods with this label
  ports:
    - port: 80               # the Service port
      targetPort: 8080       # the container port
---
apiVersion: networking.k8s.io/v1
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
        { list: [
          L("`ClusterIP`: reachable inside the cluster as `api.<namespace>.svc.cluster.local`, or simply `api` from the same namespace.", "`ClusterIP`: เข้าถึงภายใน cluster ด้วย `api.<namespace>.svc.cluster.local` หรือ `api` ถ้าอยู่ namespace เดียวกัน"),
          L("`NodePort`: opens a port on every node. `LoadBalancer`: asks the cloud provider for an external load balancer.", "`NodePort`: เปิด port บนทุก node ส่วน `LoadBalancer`: ขอ load balancer ภายนอกจาก cloud provider"),
          L("An Ingress needs an Ingress controller, such as ingress-nginx or Traefik, installed in the cluster. The Gateway API is the newer alternative.", "Ingress ต้องมี Ingress controller (เช่น ingress-nginx, Traefik) ติดตั้งใน cluster ส่วน Gateway API เป็นทางเลือกที่ใหม่กว่า"),
        ]},
      ],
    },
    {
      title: L("Config, secrets & scaling", "Config, secret และการ scale"),
      blocks: [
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
# in the container spec:
envFrom:
  - configMapRef: { name: api-config }
  - secretRef: { name: api-secrets }`, lang: "yaml" },
        { warn: L(
          "Secrets are only **base64-encoded** by default, not encrypted. Restrict access with RBAC, enable encryption at rest, or use an external secret manager.",
          "Secret โดยค่าเริ่มต้นแค่ **เข้ารหัส base64** ไม่ได้ encrypt ต้องจำกัดสิทธิ์ด้วย RBAC เปิด encryption at rest หรือใช้ secret manager ภายนอก",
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
        { p: L(
          "Stateful workloads such as databases use a **StatefulSet**, which gives pods stable names and their own persistent volumes. A **DaemonSet** runs one pod per node, for example a log agent. **Jobs** and **CronJobs** run tasks to completion.",
          "งานที่มี state เช่น database ใช้ **StatefulSet** ซึ่งให้ชื่อ pod ที่คงที่และ volume ของตัวเอง **DaemonSet** รัน pod หนึ่งตัวต่อ node (เช่น agent เก็บ log) ส่วน **Job/CronJob** รันงานจนเสร็จแล้วจบ",
        )},
      ],
    },
    {
      title: L("kubectl & debugging", "kubectl และการ debug"),
      blocks: [
        { code: `kubectl apply -f k8s/                 # create or update from files
kubectl get pods -o wide               # also: deploy, svc, ing, all
kubectl describe pod api-7d9f...       # events explain most problems
kubectl logs -f deploy/api             # add --previous after a crash
kubectl exec -it api-7d9f... -- sh
kubectl port-forward svc/api 8080:80   # reach a service from your laptop

kubectl set image deploy/api api=ghcr.io/me/shop-api:1.4.3
kubectl rollout status deploy/api
kubectl rollout undo deploy/api        # roll back
kubectl scale deploy/api --replicas=5

kubectl config use-context staging
kubectl -n payments get pods           # namespace`, lang: "bash" },
        { h: L("Common pod states", "สถานะของ pod ที่เจอบ่อย") },
        { list: [
          L("`Pending`: no node can fit it (resources, taints, an unbound volume). Run `describe` and read the events.", "`Pending`: ไม่มี node ที่รับได้ (resource ไม่พอ, taint, volume ยังไม่ bind) ให้ `describe` แล้วอ่าน events"),
          L("`ImagePullBackOff`: wrong image name or tag, or missing registry credentials.", "`ImagePullBackOff`: ชื่อหรือ tag ของ image ผิด หรือไม่มีสิทธิ์เข้า registry"),
          L("`CrashLoopBackOff`: the app starts and exits. Check `logs --previous`, missing env vars and the liveness probe.", "`CrashLoopBackOff`: app เปิดแล้วปิดตัวเอง ให้ดู `logs --previous`, env ที่ขาด และ liveness probe"),
          L("`OOMKilled`: the container went over its memory limit.", "`OOMKilled`: container ใช้ memory เกิน limit"),
        ]},
      ],
    },
  ],
  quiz: [
    { type: "mcq", q: L("What is the smallest deployable unit in Kubernetes?", "หน่วยที่เล็กที่สุดที่ deploy ได้ใน Kubernetes คืออะไร?"),
      options: ["Container", "Pod", "Node", "Deployment"], answer: 1,
      explain: L("Kubernetes schedules pods, and each pod wraps one or more containers.", "Kubernetes จัดตาราง pod โดย pod ห่อ container ไว้ตั้งแต่ 1 ตัวขึ้นไป") },
    { type: "mcq", q: L("A pod is running but should not receive traffic until its cache warms up. Use…", "pod รันแล้วแต่ยังไม่ควรรับ traffic จนกว่า cache จะพร้อม ควรใช้…"),
      options: ["livenessProbe", "readinessProbe", "startupProbe only", "HPA"], answer: 1,
      explain: L("A failing readiness probe keeps the pod out of the Service endpoints without restarting it.", "readiness ที่ไม่ผ่านจะกัน pod ออกจาก endpoint ของ Service โดยไม่ restart") },
    { type: "fill", q: L("Roll a Deployment back to the previous version.", "ย้อน Deployment กลับไปเวอร์ชันก่อน"), lang: "bash", code: `kubectl rollout ____ deploy/api`, answer: ["undo"],
      explain: L("`rollout undo` reverts to the previous ReplicaSet.", "`rollout undo` ย้อนกลับไปใช้ ReplicaSet ก่อนหน้า") },
    { type: "mcq", q: L("Which Service type is reachable only inside the cluster?", "Service ประเภทไหนเข้าถึงได้เฉพาะภายใน cluster?"),
      options: ["NodePort", "LoadBalancer", "ClusterIP", "ExternalName"], answer: 2,
      explain: L("ClusterIP is the default and is internal only.", "ClusterIP เป็นค่าเริ่มต้นและใช้ได้ภายในเท่านั้น") },
    { type: "mcq", q: L("A pod shows `CrashLoopBackOff`. What is the best first command?", "pod ขึ้น `CrashLoopBackOff` คำสั่งแรกที่ดีที่สุดคือ?"),
      options: ["`kubectl delete node`", "`kubectl logs <pod> --previous`", "`kubectl scale --replicas=0`", "`docker restart`"], answer: 1,
      explain: L("`--previous` shows the logs of the container that crashed.", "`--previous` แสดง log ของ container ตัวที่ crash ไป") },
    { type: "mcq", q: L("Are Kubernetes Secrets encrypted by default?", "Secret ของ Kubernetes ถูก encrypt โดยค่าเริ่มต้นหรือไม่?"),
      options: [L("Yes, AES-256", "ใช่ AES-256"), L("No, they are only base64-encoded unless you enable encryption at rest", "ไม่ แค่เข้ารหัส base64 ถ้าไม่เปิด encryption at rest"), L("Only in the cloud", "เฉพาะบน cloud"), L("Only in namespaces", "เฉพาะใน namespace")], answer: 1,
      explain: L("base64 is an encoding, not encryption.", "base64 เป็นการ encode ไม่ใช่การ encrypt") },
    { type: "fill", q: L("A Service must find pods labelled `app: api`.", "Service ต้องหา pod ที่มี label `app: api`"), lang: "yaml", code: `spec:
  ____: { app: api }`, answer: ["selector"],
      explain: L("The Service selector matches pod labels.", "selector ของ Service ใช้จับคู่กับ label ของ pod") },
    { type: "mcq", q: L("Which object runs exactly one pod on every node?", "object ไหนรัน pod หนึ่งตัวบนทุก node?"),
      options: ["Deployment", "StatefulSet", "DaemonSet", "Job"], answer: 2,
      explain: L("DaemonSets are used for node agents such as log shippers and monitoring.", "DaemonSet ใช้กับ agent ประจำ node เช่นตัวส่ง log และ monitoring") },
  ],
  cheat: [
    { title: L("Objects", "Object"), rows: [
      ["Pod", L("One or more containers sharing a network and volumes", "container 1+ ตัวที่ใช้ network/volume ร่วมกัน")],
      ["Deployment → ReplicaSet → Pods", L("Stateless apps, rolling updates", "app ที่ไม่มี state, rolling update")],
      ["StatefulSet", L("Stable identity and storage (databases)", "ชื่อและ storage คงที่ (database)")],
      ["DaemonSet · Job · CronJob", L("Per node / run once / scheduled", "ต่อ node / รันครั้งเดียว / ตามเวลา")],
      ["Service (ClusterIP · NodePort · LoadBalancer)", L("Stable endpoint for pods", "endpoint ที่คงที่สำหรับ pod")],
      ["Ingress / Gateway", L("HTTP routing from outside", "route HTTP จากภายนอก")],
      ["ConfigMap · Secret", L("Configuration / credentials", "config / ข้อมูลลับ")],
      ["PersistentVolumeClaim", L("Request storage", "ขอพื้นที่เก็บข้อมูล")],
      ["HorizontalPodAutoscaler", L("Scale on CPU or other metrics", "scale ตาม CPU หรือ metric อื่น")],
    ]},
    { title: L("kubectl: inspect", "kubectl: ตรวจดู"), rows: [
      ["kubectl get pods -A -o wide", L("All namespaces, with node and IP", "ทุก namespace พร้อม node/IP")],
      ["kubectl describe pod NAME", L("Events and status details", "events และรายละเอียดสถานะ")],
      ["kubectl logs -f POD [-c ctr] [--previous]", L("Logs", "log")],
      ["kubectl exec -it POD -- sh", L("Shell into a pod", "เข้า shell ใน pod")],
      ["kubectl port-forward svc/x 8080:80", L("Local tunnel", "เปิดทางเข้าจากเครื่องเรา")],
      ["kubectl top pods", L("CPU/memory usage (needs metrics-server)", "การใช้ CPU/memory (ต้องมี metrics-server)")],
    ]},
    { title: L("kubectl: change", "kubectl: แก้ไข"), rows: [
      ["kubectl apply -f file.yaml", L("Declarative create or update", "สร้าง/อัปเดตแบบ declarative")],
      ["kubectl delete -f file.yaml", L("Remove", "ลบ")],
      ["kubectl set image deploy/x c=img:tag", L("Trigger a rollout", "สั่ง rollout")],
      ["kubectl rollout status | history | undo deploy/x", L("Manage rollouts", "จัดการ rollout")],
      ["kubectl scale deploy/x --replicas=5", L("Manual scale", "scale เอง")],
      ["kubectl create secret generic s --from-literal=K=v", L("Quick secret", "สร้าง secret แบบเร็ว")],
    ]},
    { title: L("Troubleshooting", "แก้ปัญหา"), rows: [
      ["Pending", L("Not scheduled: resources, taints or PVC", "ยังไม่ถูกจัดลง node: resource / taint / PVC")],
      ["ImagePullBackOff", L("Bad image name or tag, or registry auth", "ชื่อ/tag ผิด หรือสิทธิ์ registry")],
      ["CrashLoopBackOff", L("App exits: check logs --previous and env", "app ปิดตัวเอง: ดู logs --previous และ env")],
      ["OOMKilled", L("Over the memory limit", "ใช้ memory เกิน limit")],
      ["Service has no endpoints", L("Selector does not match pod labels, or pods not ready", "selector ไม่ตรงกับ label หรือ pod ยังไม่ ready")],
    ]},
  ],
};
