import { L, type Lesson } from "../types";

const HANDS = L("Hands-on and in depth", "ลงมือทำและเจาะลึก");

export const moreLessons: Lesson[] = [
  {
    section: HANDS,
    title: L("Project: a database and its web UI", "โปรเจกต์: database กับหน้าเว็บของมัน"),
    blocks: [
      { p: L(
        "Time to connect the pieces. You will run **MongoDB** and **Mongo Express**, a small web page for browsing it. It uses a Secret, a ConfigMap, a StatefulSet, a Deployment and two Services, which is the same shape as most real apps: a private database and a web app in front of it.",
        "ถึงเวลาต่อชิ้นส่วนเข้าด้วยกัน เราจะรัน **MongoDB** กับ **Mongo Express** ซึ่งเป็นหน้าเว็บเล็กๆ สำหรับดูข้อมูล ใช้ทั้ง Secret, ConfigMap, StatefulSet, Deployment และ Service สองตัว ซึ่งเป็นโครงเดียวกับ app จริงส่วนใหญ่: database ที่อยู่ภายใน และ web app อยู่ข้างหน้า",
      )},
      { code: `browser
   │  port-forward (or an Ingress)
   ▼
Service mongo-express:80 ──▶ pod mongo-express:8081
                                 │  mongodb://user:pass@mongodb:27017
                                 ▼
                       Service mongodb:27017 ──▶ pod mongodb-0 ──▶ PVC (disk)

Secret mongo-secret   username + password   used by BOTH pods
ConfigMap mongo-config   database host      used by mongo-express`, lang: "text" },
      { h: L("1. Namespace and Secret first", "1. Namespace และ Secret ก่อน") },
      { p: L(
        "Order matters a little: a pod that refers to a missing Secret waits in `CreateContainerConfigError` until it exists. Create the Secret from the command line so the password never ends up in git.",
        "ลำดับมีผลอยู่บ้าง: pod ที่อ้างถึง Secret ที่ยังไม่มีจะค้างที่ `CreateContainerConfigError` จนกว่าจะสร้าง ให้สร้าง Secret จาก command line เพื่อไม่ให้รหัสผ่านหลุดเข้า git",
      )},
      { code: `kubectl create namespace mongo-demo
kubectl config set-context --current --namespace=mongo-demo

kubectl create secret generic mongo-secret \\
  --from-literal=username=admin \\
  --from-literal=password=change-me     # letters, digits and - only: it goes in a URL`, lang: "bash" },
      { h: L("2. The database", "2. Database") },
      { code: `# mongo.yaml
apiVersion: v1
kind: Service
metadata:
  name: mongodb                  # this becomes the host name
spec:
  selector: { app: mongodb }
  ports:
    - port: 27017
      targetPort: 27017
---
apiVersion: apps/v1
kind: StatefulSet
metadata:
  name: mongodb
spec:
  serviceName: mongodb
  replicas: 1
  selector:
    matchLabels: { app: mongodb }
  template:
    metadata:
      labels: { app: mongodb }
    spec:
      containers:
        - name: mongodb
          image: mongo:8
          ports: [{ containerPort: 27017 }]
          env:
            - name: MONGO_INITDB_ROOT_USERNAME
              valueFrom: { secretKeyRef: { name: mongo-secret, key: username } }
            - name: MONGO_INITDB_ROOT_PASSWORD
              valueFrom: { secretKeyRef: { name: mongo-secret, key: password } }
          volumeMounts:
            - { name: data, mountPath: /data/db }
  volumeClaimTemplates:
    - metadata: { name: data }
      spec:
        accessModes: [ReadWriteOnce]
        resources: { requests: { storage: 1Gi } }`, lang: "yaml" },
      { h: L("3. The web UI", "3. หน้าเว็บ") },
      { code: `# express.yaml
apiVersion: v1
kind: ConfigMap
metadata:
  name: mongo-config
data:
  host: mongodb                  # the Service name from mongo.yaml
---
apiVersion: apps/v1
kind: Deployment
metadata:
  name: mongo-express
spec:
  replicas: 1
  selector:
    matchLabels: { app: mongo-express }
  template:
    metadata:
      labels: { app: mongo-express }
    spec:
      containers:
        - name: mongo-express
          image: mongo-express:1
          ports: [{ containerPort: 8081 }]
          env:
            - name: DB_USER
              valueFrom: { secretKeyRef: { name: mongo-secret, key: username } }
            - name: DB_PASS
              valueFrom: { secretKeyRef: { name: mongo-secret, key: password } }
            - name: DB_HOST
              valueFrom: { configMapKeyRef: { name: mongo-config, key: host } }
            - name: ME_CONFIG_MONGODB_URL          # built from the three above
              value: mongodb://$(DB_USER):$(DB_PASS)@$(DB_HOST):27017/
            - name: ME_CONFIG_BASICAUTH_USERNAME   # login for the web page
              valueFrom: { secretKeyRef: { name: mongo-secret, key: username } }
            - name: ME_CONFIG_BASICAUTH_PASSWORD
              valueFrom: { secretKeyRef: { name: mongo-secret, key: password } }
---
apiVersion: v1
kind: Service
metadata:
  name: mongo-express
spec:
  selector: { app: mongo-express }
  ports:
    - port: 80
      targetPort: 8081`, lang: "yaml" },
      { p: L(
        "`$(DB_USER)` is Kubernetes syntax, not shell: it inserts another variable from the same `env` list. The variable must be defined **above** the line that uses it, otherwise the text stays as it is.",
        "`$(DB_USER)` เป็น syntax ของ Kubernetes ไม่ใช่ shell: มันแทรกค่าของตัวแปรอื่นใน `env` เดียวกัน ตัวแปรนั้นต้องประกาศไว้ **ก่อน** บรรทัดที่ใช้ ไม่งั้นข้อความจะค้างอยู่ตามเดิม",
      )},
      { h: L("4. Apply, check, open", "4. Apply ตรวจ แล้วเปิดดู") },
      { code: `kubectl apply -f mongo.yaml -f express.yaml
kubectl rollout status statefulset/mongodb
kubectl rollout status deployment/mongo-express
kubectl get pods,svc,pvc

kubectl port-forward svc/mongo-express 8080:80
# open http://localhost:8080 and log in with the Secret's username and password`, lang: "bash" },
      { h: L("5. Prove that the data survives", "5. พิสูจน์ว่าข้อมูลยังอยู่") },
      { code: `# create a database in the web page, then:
kubectl delete pod mongodb-0
kubectl get pods -w        # a new mongodb-0 appears and mounts the same PVC
# reload the page: your database is still there

kubectl delete namespace mongo-demo     # clean up everything, including the PVC`, lang: "bash" },
      { warn: L(
        "`MONGO_INITDB_ROOT_*` is only read when the data folder is **empty**. If you change the Secret later, the database keeps the old password and Mongo Express fails to log in. Change the password inside MongoDB, or delete the PVC if the data doesn't matter.",
        "`MONGO_INITDB_ROOT_*` ถูกอ่านเฉพาะตอนที่โฟลเดอร์ข้อมูล **ว่าง** ถ้าแก้ Secret ทีหลัง database ยังใช้รหัสเดิมและ Mongo Express จะ login ไม่ได้ ให้เปลี่ยนรหัสใน MongoDB เอง หรือลบ PVC ถ้าไม่ต้องการข้อมูล",
      )},
      { list: [
        L("Web UI can't connect? `kubectl logs deploy/mongo-express`, then check that `host` equals the Service name.", "หน้าเว็บต่อไม่ได้? `kubectl logs deploy/mongo-express` แล้วตรวจว่า `host` ตรงกับชื่อ Service"),
        L("Pod stuck? `kubectl describe pod NAME` shows a missing Secret or an unbound PVC under Events.", "pod ค้าง? `kubectl describe pod NAME` จะบอกใน Events ว่าขาด Secret หรือ PVC ยังไม่ผูก"),
        L("Service has no endpoints? Compare its selector with the pod labels.", "Service ไม่มี endpoint? เทียบ selector กับ label ของ pod"),
      ]},
      { summary: [
        L("The database gets an internal Service; only the web app is opened to users.", "database มีแค่ Service ภายใน เปิดให้ผู้ใช้เข้าเฉพาะ web app"),
        L("One Secret can feed several pods in the same namespace.", "Secret หนึ่งตัวป้อนให้หลาย pod ใน namespace เดียวกันได้"),
        L("The Service name is the host name in the connection string.", "ชื่อ Service คือชื่อ host ใน connection string"),
        L("`$(VAR)` builds one env value from earlier ones.", "`$(VAR)` ประกอบค่า env จากตัวที่ประกาศก่อนหน้า"),
      ]},
    ],
  },
  {
    section: HANDS,
    title: L("Namespaces in practice", "ใช้ namespace จริง"),
    blocks: [
      { p: L(
        "You already know how to create a namespace. The harder questions are **when** to use one, and **what still works across the border** between two.",
        "เรารู้วิธีสร้าง namespace แล้ว คำถามที่ยากกว่าคือ **เมื่อไร** ควรใช้ และ **อะไรยังใช้ข้ามเขต** ระหว่างสอง namespace ได้",
      )},
      { h: L("What a new cluster already has", "cluster ใหม่มีอะไรอยู่แล้ว") },
      { code: `default           your objects, if you don't choose a namespace
kube-system       Kubernetes' own parts (DNS, proxy...): don't touch
kube-public       readable by everyone, holds basic cluster info
kube-node-lease   heartbeats that show each node is alive`, lang: "text" },
      { h: L("Four good reasons to create one", "สี่เหตุผลที่ควรสร้าง") },
      { list: [
        L("**Group by purpose:** `database`, `monitoring` and `shop` instead of 80 objects in `default`.", "**จัดกลุ่มตามหน้าที่:** `database`, `monitoring` และ `shop` แทนที่จะมี 80 object ใน `default`"),
        L("**Separate teams:** two teams can both deploy something called `api` without overwriting each other.", "**แยกทีม:** สองทีม deploy ของชื่อ `api` ได้โดยไม่ทับกัน"),
        L("**Share a cluster:** `staging` and `dev` side by side, using common tools such as one Ingress controller.", "**ใช้ cluster ร่วมกัน:** `staging` กับ `dev` อยู่ข้างกัน ใช้เครื่องมือร่วม เช่น Ingress controller ตัวเดียว"),
        L("**Limit access and resources:** RBAC says who may change it, a ResourceQuota says how much it may use.", "**จำกัดสิทธิ์และทรัพยากร:** RBAC กำหนดว่าใครแก้ได้ ResourceQuota กำหนดว่าใช้ได้เท่าไร"),
      ]},
      { p: L(
        "For a small project with one or two people, `default` or a single namespace is fine.",
        "ถ้าเป็นโปรเจกต์เล็กที่มีคนเดียวหรือสองคน ใช้ `default` หรือ namespace เดียวก็พอ",
      )},
      { h: L("What crosses the border", "อะไรข้ามเขตได้") },
      { code: `object               usable from another namespace?
Service              yes, by its longer name:  mongodb.database
ConfigMap, Secret    NO: a pod only reads those in its own namespace → make a copy
PVC                  NO
Ingress backend      NO: the Service must be in the Ingress' namespace

not in any namespace (shared by the whole cluster):
Node, PersistentVolume, StorageClass, IngressClass, ClusterRole, Namespace itself`, lang: "text" },
      { code: `# app in namespace "shop" using a database in namespace "database"
apiVersion: v1
kind: ConfigMap
metadata:
  name: api-config
  namespace: shop
data:
  DB_HOST: mongodb.database      # <service>.<namespace>`, lang: "yaml" },
      { code: `kubectl api-resources --namespaced=true      # lives in a namespace
kubectl api-resources --namespaced=false     # cluster-wide

kubectl get all -n shop                      # careful: "all" skips Secrets, ConfigMaps, Ingress, PVCs
kubectl config set-context --current --namespace=shop
kubens shop                                  # same thing, shorter (from the kubectx tool)`, lang: "bash" },
      { h: L("Limit what a namespace can use", "จำกัดว่า namespace ใช้ได้เท่าไร") },
      { code: `apiVersion: v1
kind: ResourceQuota
metadata:
  name: team-limit
  namespace: shop
spec:
  hard:
    requests.cpu: "4"
    requests.memory: 8Gi
    limits.memory: 16Gi
    pods: "30"`, lang: "yaml" },
      { warn: L(
        "With this quota active, a pod that doesn't set those requests and limits is **rejected**. A Deployment then shows 0 pods and no obvious error; look at `kubectl describe rs`. Add a LimitRange to supply default values.",
        "เมื่อมี quota นี้ pod ที่ไม่ได้ตั้ง request และ limit เหล่านั้นจะถูก **ปฏิเสธ** Deployment จะมี 0 pod โดยไม่มี error ชัดๆ ให้ดู `kubectl describe rs` และเพิ่ม LimitRange เพื่อใส่ค่าเริ่มต้นให้",
      )},
      { warn: L(
        "`kubectl delete namespace shop` deletes **everything** in it, including PVCs and often the data behind them. There is no undo.",
        "`kubectl delete namespace shop` ลบ **ทุกอย่าง** ข้างใน รวมถึง PVC และมักรวมข้อมูลด้วย กู้คืนไม่ได้",
      )},
      { summary: [
        L("Use namespaces to group, separate teams, share a cluster and set limits.", "ใช้ namespace เพื่อจัดกลุ่ม แยกทีม ใช้ cluster ร่วมกัน และตั้งขีดจำกัด"),
        L("Services are reachable across namespaces; Secrets and ConfigMaps are not.", "Service เรียกข้าม namespace ได้ แต่ Secret กับ ConfigMap ไม่ได้"),
        L("Nodes, PVs and StorageClasses belong to the whole cluster.", "Node, PV และ StorageClass เป็นของทั้ง cluster"),
        L("Deleting a namespace deletes its contents.", "ลบ namespace คือลบทุกอย่างข้างใน"),
      ]},
    ],
  },
  {
    section: HANDS,
    title: L("Services in depth: multi-port and headless", "เจาะลึก Service: หลาย port และ headless"),
    blocks: [
      { h: L("More than one port", "มากกว่าหนึ่ง port") },
      { p: L(
        "A pod often has a second container, such as an exporter that publishes metrics for Prometheus. One Service can expose both ports. With more than one port, **each must have a name**.",
        "pod มักมี container ที่สอง เช่น exporter ที่ส่ง metric ให้ Prometheus Service เดียวเปิดได้ทั้งสอง port เมื่อมีมากกว่าหนึ่ง port **ทุก port ต้องมีชื่อ**",
      )},
      { code: `apiVersion: v1
kind: Service
metadata:
  name: mongodb
spec:
  selector: { app: mongodb }
  ports:
    - name: mongo              # required when there are several
      port: 27017
      targetPort: 27017
    - name: metrics
      port: 9216
      targetPort: 9216         # the exporter container in the same pod`, lang: "yaml" },
      { h: L("Headless: talk to one exact pod", "Headless: คุยกับ pod ตัวที่ระบุ") },
      { p: L(
        "A normal Service hides its pods and picks one for you. That is right for a stateless API, where any copy will do. It is wrong for a database cluster, where writes must go to the **primary** and replicas must find **each other**. `clusterIP: None` makes the Service headless: no virtual IP, no load balancing, and DNS returns the pod addresses themselves.",
        "Service ปกติซ่อน pod ไว้และเลือกให้เราหนึ่งตัว เหมาะกับ API แบบไม่มี state ที่ตัวไหนก็ได้ แต่ไม่เหมาะกับ database cluster ที่การเขียนต้องไปที่ **primary** และ replica ต้องหา **กันและกัน** เจอ `clusterIP: None` ทำให้ Service เป็น headless: ไม่มี IP เสมือน ไม่มีการกระจายโหลด และ DNS คืนที่อยู่ของ pod เอง",
      )},
      { code: `normal Service      lookup db           → 10.96.14.7               (one virtual IP)
headless Service    lookup db           → 10.244.1.5, 10.244.2.9, 10.244.3.4
with a StatefulSet  lookup db-0.db      → 10.244.1.5               (always that pod)`, lang: "text" },
      { p: L(
        "It is common to have **both** for one database: a headless Service for the members to find each other, and a normal one for clients.",
        "database หนึ่งตัวมักมี **ทั้งสองแบบ**: headless ให้สมาชิกหากันเจอ และแบบปกติให้ client ใช้",
      )},
      { code: `apiVersion: v1
kind: Service
metadata: { name: db }               # headless: db-0.db, db-1.db, ...
spec:
  clusterIP: None
  selector: { app: db }
  ports: [{ port: 5432 }]
---
apiVersion: v1
kind: Service
metadata: { name: db-read }          # normal: spreads reads over all members
spec:
  selector: { app: db }
  ports: [{ port: 5432 }]`, lang: "yaml" },
      { h: L("Which type should I use?", "ควรใช้ชนิดไหน?") },
      { code: `who calls it?                               use
another pod, any copy is fine               ClusterIP
another pod, needs one exact member         headless + StatefulSet
users, over HTTP                            ClusterIP + Ingress / Gateway
users, not HTTP (game server, MQTT)         LoadBalancer
you, for a quick test                       kubectl port-forward`, lang: "text" },
      { warn: L(
        "NodePort is fine for practice but a poor choice for users: it opens a high port on every node, clients must know a node's IP, and that node can disappear.",
        "NodePort ใช้ฝึกได้แต่ไม่เหมาะกับผู้ใช้จริง: มันเปิด port เลขสูงบนทุก node ผู้ใช้ต้องรู้ IP ของ node และ node นั้นอาจหายไปได้",
      )},
      { summary: [
        L("Several ports on one Service: each needs a `name`.", "หลาย port ใน Service เดียว: ทุก port ต้องมี `name`"),
        L("Headless returns pod IPs, with no load balancing by the Service.", "headless คืน IP ของ pod โดย Service ไม่กระจายโหลด"),
        L("Headless + StatefulSet gives each pod its own name, like `db-0.db`.", "headless + StatefulSet ทำให้แต่ละ pod มีชื่อเอง เช่น `db-0.db`"),
        L("For users: Ingress for HTTP, LoadBalancer for everything else.", "สำหรับผู้ใช้: HTTP ใช้ Ingress นอกนั้นใช้ LoadBalancer"),
      ]},
    ],
  },
  {
    section: HANDS,
    title: L("Ingress in practice: hosts, TLS, fallback", "ใช้ Ingress จริง: host, TLS และ fallback"),
    blocks: [
      { p: L(
        "The first Ingress lesson routed by path. Here you add the other things a real site needs: **subdomains**, a **certificate** you create yourself, a **fallback** page, and a way to test it all on your laptop.",
        "บทเรียน Ingress แรกแยกเส้นทางด้วย path บทนี้เพิ่มสิ่งที่เว็บจริงต้องมี: **subdomain**, **certificate** ที่สร้างเอง, หน้า **fallback** และวิธีทดสอบทั้งหมดบนเครื่องเรา",
      )},
      { h: L("Path or subdomain?", "path หรือ subdomain?") },
      { code: `by path        shop.example.com/api       one host, one certificate; app must handle the /api prefix
by subdomain   api.shop.example.com       each app thinks it is at /; one rule and DNS name per app`, lang: "text" },
      { code: `apiVersion: networking.k8s.io/v1
kind: Ingress
metadata:
  name: demo
spec:
  ingressClassName: traefik            # must match "kubectl get ingressclass"
  defaultBackend:                      # nothing matched → send it here
    service: { name: fallback, port: { number: 80 } }
  tls:
    - hosts: [mongo.localhost]
      secretName: demo-tls
  rules:
    - host: mongo.localhost            # subdomain 1
      http:
        paths:
          - path: /
            pathType: Prefix
            backend: { service: { name: mongo-express, port: { number: 80 } } }
    - host: shop.localhost             # subdomain 2
      http:
        paths:
          - path: /
            pathType: Prefix
            backend: { service: { name: web, port: { number: 80 } } }`, lang: "yaml" },
      { h: L("The default backend", "Default backend") },
      { p: L(
        "A request whose host or path matches no rule goes to `defaultBackend`. Point it at a small app that shows a friendly 'not found' page. Without one, visitors see the controller's plain 404.",
        "request ที่ host หรือ path ไม่ตรงกับกฎไหนเลยจะไปที่ `defaultBackend` ให้ชี้ไปที่ app เล็กๆ ที่แสดงหน้า 'ไม่พบ' ที่อ่านง่าย ถ้าไม่ตั้ง ผู้ใช้จะเห็น 404 เปล่าๆ ของ controller",
      )},
      { h: L("A certificate for practice", "certificate สำหรับฝึก") },
      { code: `# self-signed: fine for practice, browsers will warn
openssl req -x509 -newkey rsa:2048 -nodes -days 30 \\
  -keyout tls.key -out tls.crt \\
  -subj "/CN=mongo.localhost" -addext "subjectAltName=DNS:mongo.localhost"

kubectl create secret tls demo-tls --cert=tls.crt --key=tls.key`, lang: "bash" },
      { list: [
        L("The Secret must be in the **same namespace** as the Ingress.", "Secret ต้องอยู่ใน **namespace เดียวกัน** กับ Ingress"),
        L("Its keys must be called `tls.crt` and `tls.key`; `create secret tls` does that for you.", "key ข้างในต้องชื่อ `tls.crt` และ `tls.key` ซึ่ง `create secret tls` ตั้งให้แล้ว"),
        L("The host under `tls` must match the host under `rules` and the name in the certificate.", "host ใต้ `tls` ต้องตรงกับ host ใต้ `rules` และชื่อใน certificate"),
        L("In production, let cert-manager create and renew certificates.", "ใน production ให้ cert-manager สร้างและต่ออายุ certificate"),
      ]},
      { h: L("Testing on a laptop", "ทดสอบบนเครื่องเรา") },
      { code: `# minikube: install a controller as an add-on (its class is "nginx")
minikube addons enable ingress
kubectl get ingressclass
minikube tunnel                      # keep running in another terminal (Mac/Windows with Docker)

# pretend DNS exists by choosing the host yourself
curl -H "Host: shop.localhost" http://127.0.0.1/
curl -k --resolve mongo.localhost:443:127.0.0.1 https://mongo.localhost/
curl -H "Host: unknown.localhost" http://127.0.0.1/     # → fallback

kubectl describe ingress demo        # rules, backends and events`, lang: "bash" },
      { p: L(
        "For a browser test with a normal name, add a line such as `127.0.0.1 shop.example.com` to `/etc/hosts`.",
        "ถ้าจะทดสอบในเบราว์เซอร์ด้วยชื่อปกติ ให้เพิ่มบรรทัดอย่าง `127.0.0.1 shop.example.com` ใน `/etc/hosts`",
      )},
      { warn: L(
        "The minikube add-on uses ingress-nginx, which is retired. It is still handy for learning, but choose a maintained controller such as Traefik for a real cluster. On your own servers (bare metal) you also need something to give the controller a public address, for example MetalLB or an external proxy.",
        "add-on ของ minikube ใช้ ingress-nginx ซึ่งเลิกพัฒนาแล้ว ยังใช้เรียนได้ แต่ cluster จริงควรเลือก controller ที่ยังดูแลอยู่ เช่น Traefik ถ้าใช้ server ของตัวเอง (bare metal) ต้องมีตัวให้ที่อยู่สาธารณะกับ controller ด้วย เช่น MetalLB หรือ proxy ภายนอก",
      )},
      { summary: [
        L("One Ingress can hold many `host` rules, one per subdomain.", "Ingress หนึ่งตัวมีกฎ `host` ได้หลายอัน หนึ่งอันต่อ subdomain"),
        L("`defaultBackend` catches requests that match no rule.", "`defaultBackend` รับ request ที่ไม่ตรงกับกฎไหนเลย"),
        L("TLS Secret: same namespace, keys `tls.crt` and `tls.key`.", "TLS Secret: namespace เดียวกัน key ชื่อ `tls.crt` และ `tls.key`"),
        L("Test before DNS with `curl -H \"Host: ...\"` or `--resolve`.", "ทดสอบก่อนมี DNS ด้วย `curl -H \"Host: ...\"` หรือ `--resolve`"),
      ]},
    ],
  },
  {
    section: HANDS,
    title: L("Scaling a database: primary and replicas", "Scale database: primary และ replica"),
    blocks: [
      { p: L(
        "Scaling an API is easy: run more identical copies. Do that to a database and two pods accept different writes, so their data drifts apart. This lesson explains what a database cluster does instead, and which part Kubernetes handles.",
        "scale API นั้นง่าย: รันสำเนาเหมือนกันเพิ่ม แต่ถ้าทำแบบนั้นกับ database สอง pod จะรับการเขียนคนละอย่าง ข้อมูลจึงไม่ตรงกัน บทนี้อธิบายว่า database cluster ทำอย่างไรแทน และ Kubernetes ช่วยส่วนไหน",
      )},
      { h: L("One writer, many readers", "เขียนหนึ่ง อ่านหลาย") },
      { code: `                 writes
app ───────────────────────▶ db-0  PRIMARY   ──▶ data-db-0 (own disk)
 │                             │ copies every change
 │                    ┌────────┴────────┐
 │  reads             ▼                 ▼
 └──────────────▶  db-1 replica      db-2 replica
                   data-db-1         data-db-2`, lang: "text" },
      { list: [
        L("Only the **primary** accepts writes. **Replicas** copy its changes and answer reads.", "มีแค่ **primary** ที่รับการเขียน **replica** คัดลอกการเปลี่ยนแปลงและตอบการอ่าน"),
        L("Every member has its **own disk** with a full copy of the data. They don't share one volume.", "สมาชิกทุกตัวมี **disk ของตัวเอง** ที่เก็บข้อมูลครบชุด ไม่ได้ใช้ volume ร่วมกัน"),
        L("A new replica first **clones** the existing data, then follows new changes.", "replica ใหม่ **clone** ข้อมูลที่มีอยู่ก่อน แล้วค่อยตามการเปลี่ยนแปลงใหม่"),
        L("Copying takes a moment, so a replica can be slightly behind (**replication lag**). Read your own fresh write from the primary.", "การคัดลอกใช้เวลาเล็กน้อย replica จึงอาจตามหลังนิดหน่อย (**replication lag**) ถ้าเพิ่งเขียนแล้วต้องอ่านทันที ให้อ่านจาก primary"),
      ]},
      { h: L("Why the StatefulSet rules exist", "ทำไม StatefulSet ถึงมีกฎแบบนั้น") },
      { code: `rule                          the reason
fixed names db-0, db-1        replicas must know who the primary is
own DNS name (db-0.db)        a pod's IP changes on restart, its name doesn't
own PVC, reattached           a restarted member continues with its own data
starts in order 0, 1, 2       db-1 needs a running db-0 to clone from
stops in order 2, 1, 0        the primary goes last
PVCs kept when scaling down   scaling to 1 by mistake doesn't lose data`, lang: "text" },
      { code: `kubectl scale statefulset db --replicas=2     # removes db-2 first
kubectl get pvc                               # data-db-2 is still there (and still costs money)
kubectl scale statefulset db --replicas=3     # db-2 returns and reuses it`, lang: "bash" },
      { h: L("Sending writes to the primary", "ส่งการเขียนไปที่ primary") },
      { p: L(
        "Kubernetes labels every StatefulSet pod with its own name, so a Service can select exactly one.",
        "Kubernetes ติด label ชื่อของตัวเองให้ทุก pod ใน StatefulSet Service จึงเลือกแค่ตัวเดียวได้",
      )},
      { code: `apiVersion: v1
kind: Service
metadata:
  name: db-write
spec:
  selector:
    statefulset.kubernetes.io/pod-name: db-0
  ports: [{ port: 5432 }]`, lang: "yaml" },
      { warn: L(
        "This always points at `db-0`. If `db-0` is down, nothing promotes a replica: that is **failover**, and Kubernetes doesn't do it for you. Setting `replicas: 3` doesn't start replication either. Without extra setup you get three separate, empty databases.",
        "แบบนี้ชี้ไปที่ `db-0` เสมอ ถ้า `db-0` ล่ม ไม่มีอะไรเลื่อน replica ขึ้นแทน: นั่นคือ **failover** ซึ่ง Kubernetes ไม่ทำให้ และการตั้ง `replicas: 3` ก็ไม่ได้เริ่ม replication ถ้าไม่ตั้งค่าเพิ่มจะได้ database ว่างๆ สามตัวที่แยกกัน",
      )},
      { code: `Kubernetes gives you              you (or an operator) must do
stable names and DNS              set up replication
one disk per member               choose and promote the primary (failover)
ordered start and stop            back up, and TEST the restore
restart of crashed pods           upgrade versions safely`, lang: "text" },
      { tip: L(
        "Practical order of choice: a managed database, then an operator (CloudNativePG for Postgres, for example), and only then a hand-written StatefulSet. A single-replica StatefulSet is perfectly good for learning and development.",
        "ลำดับที่ควรเลือกในงานจริง: managed database ก่อน แล้วค่อย operator (เช่น CloudNativePG สำหรับ Postgres) สุดท้ายจึงเขียน StatefulSet เอง ส่วน StatefulSet ที่มี replica เดียวเหมาะมากกับการเรียนและพัฒนา",
      )},
      { summary: [
        L("One primary takes writes; replicas copy it and serve reads.", "primary หนึ่งตัวรับการเขียน replica คัดลอกและตอบการอ่าน"),
        L("Each member has its own full copy on its own PVC.", "สมาชิกแต่ละตัวมีข้อมูลครบชุดบน PVC ของตัวเอง"),
        L("Scaling down keeps the PVCs by default.", "การ scale ลงจะเก็บ PVC ไว้โดยค่าเริ่มต้น"),
        L("A StatefulSet gives identity and disks, not replication or failover.", "StatefulSet ให้ตัวตนกับ disk ไม่ได้ให้ replication หรือ failover"),
      ]},
    ],
  },
];
