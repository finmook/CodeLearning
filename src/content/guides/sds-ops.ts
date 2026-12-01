import { L, type Lesson } from "../types";
import { PART1 } from "./sds-containers";

/** First half of the Software-Defined Systems course: IaC, Kubernetes and microservices. */
export const opsLessons: Lesson[] = [
  {
    section: PART1,
    title: L("Infrastructure as Code: Terraform and Ansible", "Infrastructure as Code: Terraform และ Ansible"),
    blocks: [
      { p: L(
        "**Infrastructure** is the set of resources (hardware, software, networks, services) that work together to run applications. **Infrastructure as Code (IaC)** describes the desired infrastructure state in machine-readable files, so you can manage it with software-development methods: **version control, roll-back, automated testing and documentation**. It changes how a team deploys, monitors and responds to problems.",
        "**Infrastructure** คือชุดทรัพยากร (hardware, software, network, service) ที่ทำงานร่วมกันเพื่อรันแอป **Infrastructure as Code (IaC)** บรรยายสถานะโครงสร้างพื้นฐานที่ต้องการไว้ในไฟล์ที่เครื่องอ่านได้ จึงจัดการด้วยวิธีแบบพัฒนาซอฟต์แวร์ได้: **version control, roll-back, automated testing และเอกสาร** มันเปลี่ยนวิธีที่ทีม deploy, monitor และรับมือปัญหา",
      )},
      { h: L("Five categories of IaC tools", "เครื่องมือ IaC ห้าประเภท") },
      { code: `category                  what it does                                     examples
ad hoc scripts            admin's install / config scripts                 bash, python
configuration management  change a running system: install software,       Ansible, Chef, Puppet
                          edit files, start services
server templating         build an image of a server                       Docker, Vagrant, Packer
orchestration             run many containers/VMs/pods as one unit         Compose, Swarm, K8s
provisioning              create the servers and resources themselves      Terraform, CloudFormation,
                                                                           Pulumi`, lang: "text" },
      { p: L(
        "They combine: **Terraform provisions** the infrastructure (VMs, networks, load balancer), then **Ansible configures** what runs on it.",
        "ใช้ร่วมกันได้: **Terraform จัดหา** โครงสร้างพื้นฐาน (VM, network, load balancer) แล้ว **Ansible ตั้งค่า** สิ่งที่รันอยู่บนนั้น",
      )},
      { h: L("Terraform", "Terraform") },
      { p: L(
        "You write `.tf` files in HCL (HashiCorp Configuration Language). **Providers** are plugins that talk to a platform's API (Docker, AWS, GCP…); you can use several at once. Each provider offers **resources** (objects Terraform creates and manages) and **data sources** (read-only information about things it doesn't manage). Terraform works out the dependency order from references between resources; `depends_on` covers cases it can't infer.",
        "เขียนไฟล์ `.tf` ด้วย HCL (HashiCorp Configuration Language) **provider** คือ plugin ที่คุยกับ API ของ platform (Docker, AWS, GCP…) ใช้หลายตัวพร้อมกันได้ แต่ละ provider มี **resource** (object ที่ Terraform สร้างและจัดการ) และ **data source** (ข้อมูลแบบอ่านอย่างเดียวของสิ่งที่มันไม่ได้จัดการ) Terraform หาลำดับ dependency เองจากการอ้างอิงระหว่าง resource และใช้ `depends_on` กับกรณีที่มันหาเองไม่ได้",
      )},
      { code: `terraform {
  required_providers {
    docker = { source = "kreuzwerker/docker", version = "~> 3.0" }
  }
}
provider "docker" {}

# <BLOCK TYPE> "<TYPE LABEL>" "<LOCAL NAME>" { argument = expression }
resource "docker_image" "nginx" {
  name         = "nginx:latest"
  keep_locally = false
}

resource "docker_container" "nginx" {
  image = docker_image.nginx.image_id   # reference → Terraform builds the image first
  name  = "tutorial"
  ports {
    internal = 80
    external = 8000
  }
}`, lang: "text", label: "main.tf" },
      { code: `terraform init      # download provider plugins, set up the working directory
terraform plan      # diff desired (.tf) vs current (state) → show what will change
terraform apply     # make the changes; record them in terraform.tfstate
terraform destroy   # delete everything this configuration manages`, lang: "bash" },
      { p: L(
        "Terraform remembers what it created in the **state file** (`terraform.tfstate`). `plan` compares the configuration with that state, so running `apply` twice with no changes does nothing: it is declarative and idempotent.",
        "Terraform จำสิ่งที่สร้างไว้ใน **state file** (`terraform.tfstate`) `plan` เทียบ configuration กับ state นั้น การรัน `apply` สองครั้งโดยไม่มีการเปลี่ยนจึงไม่ทำอะไร มันเป็นแบบ declarative และ idempotent",
      )},
      { h: L("Variables, data sources, outputs", "Variable, data source, output") },
      { code: `variable "component_name" {            # input: the module's configurable interface
  type    = string
  default = "nomad-server"
}

data "aws_ami" "latest_ubuntu" {        # read-only lookup, not managed
  most_recent = true
  owners      = ["099720109477"]        # Canonical
  filter {
    name   = "name"
    values = ["ubuntu/images/hvm-ssd/ubuntu-*-amd64-server-*"]
  }
}

resource "aws_instance" "web" {
  ami           = data.aws_ami.latest_ubuntu.id
  instance_type = "t3.micro"
  tags = { Name = "\${var.component_name}-web-server" }
}

output "instance_public_ip" {           # expose a value to users or other modules
  value = aws_instance.web.public_ip
}`, lang: "text" },
      { list: [
        L("**Locals** name expressions used inside a module.", "**local** ตั้งชื่อให้ expression ที่ใช้ภายใน module"),
        L("**Meta-arguments** work on any resource: `depends_on` (dependency Terraform can't infer), `count` (N copies from an integer), `for_each` (one per item of a map or set), `provider` (non-default provider config), `lifecycle` (customise create/replace/destroy). Provisioner blocks are a last resort.", "**meta-argument** ใช้ได้กับทุก resource: `depends_on` (dependency ที่ Terraform หาเองไม่ได้), `count` (N ชุดจากจำนวนเต็ม), `for_each` (หนึ่งชุดต่อสมาชิกของ map หรือ set), `provider` (config ของ provider ที่ไม่ใช่ค่าเริ่มต้น), `lifecycle` (ปรับการสร้าง/แทนที่/ลบ) ส่วน provisioner block ให้ใช้เป็นทางสุดท้าย"),
        L("**OpenTofu:** in August 2023 HashiCorp moved Terraform from MPL 2.0 to the Business Source License 1.1; OpenTofu is the open-source fork with compatible configuration and the same init/plan/apply workflow.", "**OpenTofu:** สิงหาคม 2023 HashiCorp เปลี่ยน license ของ Terraform จาก MPL 2.0 เป็น Business Source License 1.1 OpenTofu คือ fork แบบ open source ที่ใช้ configuration เข้ากันได้และ workflow init/plan/apply เหมือนกัน"),
      ]},
      { h: L("Ansible", "Ansible") },
      { p: L(
        "**Ansible** is an **agentless** automation and configuration-management tool. You describe the state servers should be in (packages installed, config files with the right permissions, services started) and Ansible enforces it. A **control node** connects to **managed nodes** over **SSH**; managed nodes need only Python and SSH, nothing else installed. It is **push-based and master-less**, written in easy YAML, and shares modules, roles and playbooks through **Ansible Galaxy**.",
        "**Ansible** คือเครื่องมือ automation และ configuration management แบบ **agentless** เราบรรยายสถานะที่ server ควรเป็น (ติดตั้ง package, ไฟล์ config ที่สิทธิ์ถูกต้อง, service เปิดอยู่) แล้ว Ansible ทำให้เป็นอย่างนั้น **control node** เชื่อมไปยัง **managed node** ผ่าน **SSH** โดย managed node ต้องมีแค่ Python และ SSH ไม่ต้องติดตั้งอะไรเพิ่ม มันเป็นแบบ **push-based และไม่มี master** เขียนด้วย YAML ที่อ่านง่าย และแชร์ module, role, playbook ผ่าน **Ansible Galaxy**",
      )},
      { code: `# inventory: which hosts, in which groups
all:
  hosts:
    pacific:  { ansible_host: 35.240.143.206 }
    arctic:   { ansible_host: 35.240.143.207 }
    atlantic: { ansible_host: 35.240.143.208 }
webservers:
  hosts:
    pacific:
    atlantic:`, lang: "yaml" },
      { code: `# ad-hoc: ansible <pattern> -m <module> -a "<args>"
ansible all -m ansible.builtin.ping
ansible webservers -m ansible.builtin.apt -a "name=nginx state=latest" --become
ansible-playbook nginx_install.yaml`, lang: "bash" },
      { code: `- hosts: webservers
  become: yes                       # sudo
  tasks:
    - name: ensure nginx is at the latest version
      ansible.builtin.apt: { name: nginx, state: latest }
    - name: copy the site config
      ansible.builtin.copy: { src: static_site.cfg, dest: /etc/nginx/sites-available/default }
    - name: start nginx
      ansible.builtin.service: { name: nginx, state: started }

    - name: install several packages (loop over a list)
      ansible.builtin.apt: { name: "{{ item }}", state: present }
      loop: [curl, git, tmux]

    - name: shared folder only for active users (loop + when)
      ansible.builtin.file: { path: "/home/{{ item.name }}/shared", state: directory }
      loop:
        - { name: clara, active: true }
        - { name: david, active: false }
      when: item.active`, lang: "yaml", label: "nginx_install.yaml" },
      { list: [
        L("**Idempotency:** running the same playbook again gives the same result; tasks whose state already holds report `ok`, not `changed`.", "**Idempotency:** รัน playbook เดิมซ้ำได้ผลเหมือนเดิม task ที่สถานะเป็นตามต้องการอยู่แล้วจะรายงาน `ok` ไม่ใช่ `changed`"),
        L("`register` saves a task's result in a variable for later tasks.", "`register` เก็บผลของ task ไว้ในตัวแปรให้ task ถัดไปใช้"),
        L("`ansible-core` is the engine; collections package modules, roles and playbooks under a namespace. Use fully qualified names such as `ansible.builtin.copy` or `kubernetes.core.k8s` to avoid name clashes, and pin collection versions in `requirements.yml`.", "`ansible-core` คือ engine ส่วน collection รวม module, role และ playbook ไว้ใต้ namespace ให้ใช้ชื่อเต็ม เช่น `ansible.builtin.copy` หรือ `kubernetes.core.k8s` เพื่อไม่ให้ชื่อชนกัน และตรึง version ของ collection ใน `requirements.yml`"),
        L("Why Ansible on top of Kubernetes? Real deployments also reconfigure firewalls and routers, restart hosts and run tests from other machines, which `kubectl` alone doesn't cover.", "ทำไมต้องใช้ Ansible เพิ่มจาก Kubernetes? การ deploy จริงยังต้องตั้ง firewall และ router ใหม่ restart เครื่อง และรัน test จากเครื่องอื่น ซึ่ง `kubectl` อย่างเดียวไม่ครอบคลุม"),
      ]},
      { h: L("Terraform vs Ansible", "Terraform เทียบกับ Ansible") },
      { code: `Terraform                                   Ansible
provisions infrastructure (instances,       configures and manages servers
networks, storage)                          after they exist
reproducible infra across dev/test/prod     ongoing tasks: patching, restarts
multi-cloud environments                    agentless config + ad-hoc orchestration
keeps state, declarative                    push-based over SSH, mostly stateless

together: Terraform creates instances → passes their IPs/secrets →
          Ansible playbooks configure them`, lang: "text" },
      { tip: L(
        "**GitOps** takes IaC one step further: the Git repository is the single source of truth. Changes are made by pull request, and an automated agent applies whatever is merged, so the live system always matches the repo.",
        "**GitOps** ต่อยอด IaC ไปอีกขั้น: repository ใน Git คือแหล่งความจริงเดียว การเปลี่ยนทำผ่าน pull request และมี agent อัตโนมัติ apply สิ่งที่ merge แล้ว ระบบจริงจึงตรงกับ repo เสมอ",
      )},
      { summary: [
        L("IaC = desired infrastructure state in files → versioned, reviewed, tested, rolled back.", "IaC = สถานะโครงสร้างพื้นฐานที่ต้องการอยู่ในไฟล์ → มี version, review, test และ roll back ได้"),
        L("Tool types: ad hoc scripts, configuration management, server templating, orchestration, provisioning.", "ประเภทเครื่องมือ: ad hoc script, configuration management, server templating, orchestration, provisioning"),
        L("Terraform: providers → resources / data sources; init → plan → apply → destroy; state file.", "Terraform: provider → resource / data source, init → plan → apply → destroy, state file"),
        L("Ansible: agentless, push over SSH, inventory + playbooks of idempotent module tasks.", "Ansible: agentless, push ผ่าน SSH, inventory + playbook ที่เป็น task ของ module แบบ idempotent"),
      ]},
    ],
  },
  {
    section: PART1,
    title: L("Kubernetes: architecture, pods and kubectl", "Kubernetes: สถาปัตยกรรม, pod และ kubectl"),
    blocks: [
      { p: L(
        "Containers package and run code anywhere, and microservices multiply the number of containers spread over many machines. **Container orchestration** platforms (Kubernetes, Docker Swarm, Apache Mesos) make it easier to deploy, manage and scale containerized apps in large clusters.",
        "container แพ็กและรันโค้ดได้ทุกที่ และ microservice ทำให้จำนวน container ที่กระจายบนหลายเครื่องเพิ่มขึ้นมาก platform สำหรับ **container orchestration** (Kubernetes, Docker Swarm, Apache Mesos) ทำให้ deploy, จัดการ และขยายแอปที่เป็น container ใน cluster ขนาดใหญ่ได้ง่ายขึ้น",
      )},
      { p: L("Why orchestration becomes necessary:", "ทำไม orchestration ถึงจำเป็น:") },
      { list: [
        L("Containers must be **scheduled** across many machines.", "ต้อง **จัดวาง** container บนหลายเครื่อง"),
        L("Failed instances must be **detected and replaced**.", "instance ที่ล่มต้องถูก **ตรวจพบและแทนที่**"),
        L("Traffic must find **healthy instances** even as their locations change.", "traffic ต้องหา **instance ที่ปกติ** ได้แม้ตำแหน่งจะเปลี่ยน"),
        L("Updates, rollback, scaling, configuration and access need **consistent control**. Kubernetes turns these into **API-driven control loops**.", "การอัปเดต rollback ขยาย ตั้งค่า และการเข้าถึงต้อง **ควบคุมอย่างสม่ำเสมอ** Kubernetes เปลี่ยนสิ่งเหล่านี้เป็น **control loop ที่ขับด้วย API**"),
      ]},
      { h: L("Kubernetes (K8s)", "Kubernetes (K8s)") },
      { p: L(
        "Kubernetes (Greek for 'helmsman') is a production-grade open-source container orchestrator started by Google, now a CNCF project. It runs locally (Docker Desktop, minikube, kind, k3d, k3s, microk8s), on private infrastructure, or as a managed cloud service (GKE, AKS, EKS).",
        "Kubernetes (ภาษากรีกแปลว่า 'คนถือหางเสือ') คือ container orchestrator แบบ open source ระดับ production ที่เริ่มโดย Google ปัจจุบันเป็นโครงการของ CNCF รันได้บนเครื่องตัวเอง (Docker Desktop, minikube, kind, k3d, k3s, microk8s) บนโครงสร้างพื้นฐานส่วนตัว หรือเป็นบริการ cloud ที่มีคนดูแลให้ (GKE, AKS, EKS)",
      )},
      { list: [
        L("**Declarative configuration:** YAML/JSON manifests describe the **desired state**; K8s' job is to make the actual state match. Imperative = 'run A, run B, run C'; declarative = 'replicas = 3'. Keeping manifests in source control is Infrastructure as Code (GitOps-ready).", "**Declarative configuration:** manifest YAML/JSON บรรยาย **สถานะที่ต้องการ** หน้าที่ของ K8s คือทำให้สถานะจริงตรงกัน imperative = 'รัน A, รัน B, รัน C' ส่วน declarative = 'replicas = 3' การเก็บ manifest ใน source control ก็คือ Infrastructure as Code (พร้อมสำหรับ GitOps)"),
        L("**Self-healing:** 'I want 3 healthy redis instances' → K8s keeps 3 running; when one dies, it starts a replacement.", "**Self-healing:** 'อยากได้ redis ที่ปกติ 3 ตัว' → K8s รักษาให้มี 3 ตัวเสมอ ถ้าตัวหนึ่งตาย มันจะสร้างตัวใหม่แทน"),
        L("**Immutable infrastructure:** you don't modify a running resource; a change produces a new image/object. This gives versioning and makes rollback, scaling and self-healing easy.", "**Immutable infrastructure:** ไม่แก้ resource ที่กำลังรัน การเปลี่ยนจะได้ image/object ใหม่ ทำให้มี version และ rollback, scale และ self-heal ได้ง่าย"),
        L("**Decoupled and scalable:** built-in service discovery, native load balancing, dynamic scaling, seamless upgrade and rollback.", "**แยกส่วนและขยายได้:** มี service discovery ในตัว load balancing ในตัว ขยายได้แบบ dynamic อัปเกรดและ rollback ได้ไม่สะดุด"),
      ]},
      { h: L("Cluster architecture", "สถาปัตยกรรมของ cluster") },
      { code: `┌──────────────────── control plane (master) ────────────────────┐
│ kube-apiserver        front door: every request goes through it  │
│ etcd                  key-value store holding all cluster state  │
│ kube-scheduler        picks a node for each new pod              │
│ kube-controller-mgr   control loops: replicas, nodes, endpoints  │
│ cloud-controller-mgr  talks to the cloud (load balancers, disks) │
└──────────────────────────────────────────────────────────────────┘
        ▲ kubectl                         │
        │                                 ▼
┌──── worker node ────┐   ┌──── worker node ────┐
│ kubelet             │   │ kubelet             │  ← talks to the control plane,
│ kube-proxy          │   │ kube-proxy          │    runs the node's pods
│ container runtime   │   │ container runtime   │  ← containerd / Docker
│ [pod] [pod] [pod]   │   │ [pod] [pod]         │
└─────────────────────┘   └─────────────────────┘`, lang: "text" },
      { list: [
        L("**Pod:** the smallest unit of work and the basic **scheduling unit**. One or more containers that are always placed on the same node and share resources (one network namespace, so they talk via `localhost`, and volumes).", "**Pod:** หน่วยงานที่เล็กที่สุดและเป็น **หน่วยของการจัดวาง** ประกอบด้วย container หนึ่งตัวขึ้นไปที่อยู่บน node เดียวกันเสมอและใช้ทรัพยากรร่วมกัน (network namespace เดียวกัน คุยกันผ่าน `localhost` และใช้ volume ร่วมกัน)"),
        L("**Node:** a virtual or physical worker machine. Each runs at least the **kubelet** (communication with the control plane) and a **container runtime**.", "**Node:** เครื่อง worker แบบ virtual หรือ physical แต่ละ node รันอย่างน้อย **kubelet** (สื่อสารกับ control plane) และ **container runtime**"),
        L("**Control plane** (master): manages the cluster and coordinates scheduling, maintaining desired state, scaling and rolling out updates.", "**Control plane** (master): จัดการ cluster และประสานการจัดวาง รักษาสถานะที่ต้องการ ขยาย และปล่อยอัปเดต"),
      ]},
      { h: L("kubectl", "kubectl") },
      { p: L(
        "`kubectl` is the CLI. It reads cluster, user and context from a **kubeconfig** (`$HOME/.kube/config`, the `KUBECONFIG` variable, or `--kubeconfig`) and sends requests to the API server, which authenticates, authorizes and validates them. A **context** = cluster + user + default namespace; check it before anything destructive.",
        "`kubectl` คือ CLI มันอ่าน cluster, user และ context จาก **kubeconfig** (`$HOME/.kube/config`, ตัวแปร `KUBECONFIG` หรือ `--kubeconfig`) แล้วส่ง request ไปที่ API server ซึ่งตรวจตัวตน ตรวจสิทธิ์ และตรวจความถูกต้อง **context** = cluster + user + namespace เริ่มต้น ตรวจให้ดีก่อนรันคำสั่งที่ทำลายของ",
      )},
      { code: `# discover        get, api-resources, explain
# understand      describe, events, logs
# change          apply, delete, scale, rollout
# debug           exec, port-forward, auth can-i
kubectl cluster-info
kubectl get nodes -o wide
kubectl config get-contexts && kubectl config use-context docker-desktop

kubectl run kuard --image=gcr.io/kuar-demo/kuard-amd64:blue   # imperative
kubectl get pods --watch
kubectl port-forward kuard 8080:8080                          # → http://localhost:8080
kubectl logs kuard
kubectl exec -it kuard -- ash
kubectl cp ./config.txt kuard:/config.txt
kubectl delete pod kuard`, lang: "bash" },
      { code: `apiVersion: v1
kind: Pod
metadata:
  name: kuard
  labels: { app: kuard, env: dev }
spec:
  containers:
    - name: kuard
      image: gcr.io/kuar-demo/kuard-amd64:blue
      ports:
        - { containerPort: 8080, name: http, protocol: TCP }
      resources:
        requests: { cpu: 500m, memory: 128Mi }   # guides the scheduler's placement
        limits:   { cpu: "1",  memory: 256Mi }   # hard maximum
      readinessProbe:
        httpGet: { path: /ready, port: 8080 }
      livenessProbe:
        httpGet: { path: /healthy, port: 8080 }
        initialDelaySeconds: 5`, lang: "yaml", label: "kuard-pod.yaml" },
      { code: `kubectl apply -f kuard-pod.yaml      # declarative: create or update to match the file
kubectl describe pod kuard
kubectl delete -f kuard-pod.yaml`, lang: "bash" },
      { h: L("Probes", "Probe") },
      { code: `startupProbe    has a slow-starting app finished initialising?  (other probes wait)
readinessProbe  should this pod receive Service traffic now?     fail → removed from
                                                                  endpoints, NOT restarted
livenessProbe   is the container stuck?                           fail → container restarted`, lang: "text" },
      { warn: L(
        "A badly configured liveness probe (too strict, or checking a dependency like the database) can **amplify an outage**: when the DB is slow, every pod fails liveness and restarts at once.",
        "liveness probe ที่ตั้งไม่ดี (เข้มเกินไป หรือไปเช็ก dependency อย่าง database) **ทำให้ระบบล่มหนักขึ้น** ได้: เมื่อ DB ช้า ทุก pod จะ fail liveness และ restart พร้อมกัน",
      )},
      { h: L("Labels and annotations", "Label และ annotation") },
      { p: L(
        "**Labels** are key/value tags on objects (`app=kuard`, `ver=2`, `env=prod`) used to **select** groups: `kubectl get pods --selector app=kuard,ver=2`. Deployments and Services find their pods through label selectors. **Annotations** are also key/value, but are notes for tools and admins, not for selecting.",
        "**Label** คือแท็ก key/value บน object (`app=kuard`, `ver=2`, `env=prod`) ใช้ **เลือก** กลุ่ม: `kubectl get pods --selector app=kuard,ver=2` Deployment และ Service หา pod ของตัวเองผ่าน label selector ส่วน **annotation** ก็เป็น key/value เช่นกัน แต่เป็นบันทึกสำหรับเครื่องมือและผู้ดูแล ไม่ได้ใช้เลือก",
      )},
      { summary: [
        L("Orchestration = scheduling, replacing failures, routing to healthy instances, consistent updates and scaling.", "orchestration = จัดวาง, แทนตัวที่ล่ม, ส่ง traffic ไปตัวที่ปกติ, อัปเดตและขยายอย่างสม่ำเสมอ"),
        L("Declarative desired state + control loops → self-healing; immutable infrastructure → easy rollback.", "สถานะที่ต้องการแบบ declarative + control loop → self-healing, immutable infrastructure → rollback ง่าย"),
        L("Control plane: api-server, etcd, scheduler, controller-manager. Node: kubelet, kube-proxy, runtime.", "control plane: api-server, etcd, scheduler, controller-manager. node: kubelet, kube-proxy, runtime"),
        L("Pod = smallest scheduling unit; containers in it share network (localhost) and volumes.", "pod = หน่วยจัดวางที่เล็กที่สุด container ข้างในใช้ network (localhost) และ volume ร่วมกัน"),
        L("Readiness fail → no traffic; liveness fail → restart; requests guide scheduling, limits cap usage.", "readiness fail → ไม่รับ traffic, liveness fail → restart, requests ใช้ช่วยจัดวาง, limits เป็นเพดาน"),
      ]},
    ],
  },
  {
    section: PART1,
    title: L("Kubernetes: deployments, services and ingress", "Kubernetes: deployment, service และ ingress"),
    blocks: [
      { h: L("Deployment", "Deployment") },
      { p: L(
        "A bare pod is simple but limited: if it dies, nothing recreates it. A **Deployment** describes the desired state of an application (image, replicas) and manages a ReplicaSet that keeps that many pods running. It enables **scaling**, **rolling updates** and **rollback**, and is easy to expose as a service. The `selector` must match the labels in the pod `template`.",
        "pod เดี่ยวๆ ใช้ง่ายแต่มีข้อจำกัด: ถ้าตายก็ไม่มีใครสร้างใหม่ **Deployment** บรรยายสถานะที่ต้องการของแอป (image, จำนวน replica) และจัดการ ReplicaSet ที่รักษาจำนวน pod ให้ครบ มันทำให้ **scale**, **rolling update** และ **rollback** ได้ และ expose เป็น service ได้ง่าย `selector` ต้องตรงกับ label ใน `template` ของ pod",
      )},
      { code: `apiVersion: apps/v1
kind: Deployment
metadata: { name: kuard }
spec:
  replicas: 3
  selector:
    matchLabels: { app: kuard }        # must match ↓
  template:
    metadata:
      labels: { app: kuard }           # ↑
    spec:
      containers:
        - name: kuard
          image: gcr.io/kuar-demo/kuard-amd64:blue
          ports: [{ containerPort: 8080 }]`, lang: "yaml", label: "deploy.yaml" },
      { code: `kubectl apply -f deploy.yaml
kubectl delete pod <one-of-the-pods>        # self-healing: a new pod appears
kubectl scale deployment kuard --replicas=5

# rolling update: new pods start, old ones stop, a few at a time
kubectl set image deployment/kuard kuard=gcr.io/kuar-demo/kuard-amd64:green
kubectl rollout status deployment/kuard
kubectl rollout history deployment/kuard
kubectl rollout undo deployment/kuard       # back to blue`, lang: "bash" },
      { h: L("Network model", "โมเดลเครือข่าย") },
      { list: [
        L("Every pod gets its own **cluster-wide IP**, internal only.", "ทุก pod ได้ **IP ที่ใช้ได้ทั้ง cluster** ของตัวเอง ใช้ได้แค่ภายใน"),
        L("Containers in **one pod** share a network namespace and use **localhost**.", "container ใน **pod เดียวกัน** ใช้ network namespace ร่วมกันและคุยผ่าน **localhost**"),
        L("Pods talk to each other directly across nodes, unless a **NetworkPolicy** restricts it.", "pod คุยกันได้ตรงๆ ข้าม node เว้นแต่ **NetworkPolicy** จะจำกัด"),
        L("Pod IPs change whenever pods are replaced, so clients use a **Service** for a stable address.", "IP ของ pod เปลี่ยนทุกครั้งที่ pod ถูกแทนที่ client จึงใช้ **Service** เป็นที่อยู่ที่คงที่"),
      ]},
      { h: L("Service", "Service") },
      { p: L(
        "A **Service** is an abstraction for a logical set of pods (chosen by a **label selector**) and a policy to reach them. It provides a durable **cluster IP and DNS name** and load-balances across the matching pods. Pods with the same label from different deployments can sit behind one service.",
        "**Service** คือ abstraction ของกลุ่ม pod เชิงตรรกะ (เลือกด้วย **label selector**) พร้อมวิธีเข้าถึง มันให้ **cluster IP และชื่อ DNS** ที่คงที่ และกระจายโหลดไปยัง pod ที่ตรงเงื่อนไข pod ที่มี label เดียวกันจากคนละ deployment ก็อยู่หลัง service เดียวกันได้",
      )},
      { code: `apiVersion: v1
kind: Service
metadata: { name: kuard }
spec:
  type: ClusterIP              # ClusterIP (default, internal) · NodePort · LoadBalancer
  selector: { app: kuard }
  ports:
    - port: 8080               # the service's port
      targetPort: 8080         # the container's port

# shortcut: kubectl expose deployment kuard --port=8080`, lang: "yaml" },
      { code: `type          reachable from
ClusterIP     inside the cluster only (default); DNS name kuard / kuard.default.svc
NodePort      every node's IP on a fixed port (30000–32767)
LoadBalancer  an external load balancer from the cloud provider`, lang: "text" },
      { code: `Same pod                                    Different pods
┌──────── Pod A ────────┐                   ┌─ Pod A ─┐            ┌─ Pod B ─┐
│ front :8000  back :9000│                   │front    │            │back     │
└────────────────────────┘                   │ :8000   │            │ :9000   │
front → back: localhost:9000                 └─────────┘            └─────────┘
          or  svc_a:9000                     front → back: svc_b:9000 (only way)
back → front: localhost:8000                 back → front: svc_a:8000`, lang: "text" },
      { h: L("Reaching pods from outside", "เข้าถึง pod จากภายนอก") },
      { list: [
        L("**Debug one pod:** `kubectl port-forward pod/kuard 8080:8080`.", "**debug pod เดียว:** `kubectl port-forward pod/kuard 8080:8080`"),
        L("**Through the API server:** `kubectl proxy --port=8001`, then `curl localhost:8001/api/v1/namespaces/default/services/kuard:8080/proxy/`. Authenticated and authorized by the API server.", "**ผ่าน API server:** `kubectl proxy --port=8001` แล้ว `curl localhost:8001/api/v1/namespaces/default/services/kuard:8080/proxy/` โดย API server ตรวจตัวตนและสิทธิ์ให้"),
        L("**Stable transport exposure:** a NodePort or LoadBalancer service.", "**เปิดถาวรระดับ transport:** service แบบ NodePort หรือ LoadBalancer"),
        L("**HTTP routing by host or path:** **Ingress** (or the newer Gateway API).", "**route HTTP ตาม host หรือ path:** **Ingress** (หรือ Gateway API ที่ใหม่กว่า)"),
      ]},
      { p: L(
        "**Ingress** exposes HTTP and HTTPS routes from outside the cluster to services inside, with load balancing and flexible routing. It needs an **ingress controller** (e.g. nginx), usually installed with **Helm**, the Kubernetes package manager (like pip or maven; packages are **charts**, found on artifacthub.io).",
        "**Ingress** เปิดเส้นทาง HTTP และ HTTPS จากนอก cluster ไปยัง service ข้างใน พร้อม load balancing และการ route ที่ยืดหยุ่น ต้องมี **ingress controller** (เช่น nginx) ซึ่งมักติดตั้งด้วย **Helm** ตัวจัดการ package ของ Kubernetes (คล้าย pip หรือ maven แพ็กเกจเรียกว่า **chart** หาได้ที่ artifacthub.io)",
      )},
      { code: `helm repo add nginx-stable https://helm.nginx.com/stable
helm repo update
helm install nginx-ingress nginx-stable/nginx-ingress --set rbac.create=true`, lang: "bash" },
      { code: `apiVersion: networking.k8s.io/v1
kind: Ingress
metadata: { name: kuard-ingress }
spec:
  ingressClassName: nginx
  rules:
    - host: localhost            # your real hostname for internet access
      http:
        paths:
          - path: /
            pathType: Prefix
            backend:
              service: { name: kuard, port: { number: 8080 } }`, lang: "yaml" },
      { list: [
        L("**Simple fanout:** one host, different paths to different services (`/foo` → service1, `/bar` → service2).", "**Simple fanout:** host เดียว path ต่างกันไปคนละ service (`/foo` → service1, `/bar` → service2)"),
        L("**Name-based virtual hosting:** different host names on one IP to different services (`foo.example.com`, `bar.example.com`).", "**Name-based virtual hosting:** ชื่อ host ต่างกันบน IP เดียวไปคนละ service (`foo.example.com`, `bar.example.com`)"),
      ]},
      { h: L("Configuration and other workload types", "การตั้งค่าและ workload ประเภทอื่น") },
      { list: [
        L("**ConfigMap** (general config) and **Secret** (sensitive data) inject configuration into pods as environment variables, command-line arguments or mounted files. Limit: 1 MB each.", "**ConfigMap** (config ทั่วไป) และ **Secret** (ข้อมูลอ่อนไหว) ส่ง configuration เข้า pod เป็น environment variable, argument ของคำสั่ง หรือไฟล์ที่ mount จำกัดขนาด 1 MB ต่ออัน"),
        L("**StatefulSet:** for stateful apps; stable, unique hostname and network identity, ordered deployment, persistent storage per pod (databases). A Deployment is for stateless apps.", "**StatefulSet:** สำหรับแอปที่มี state มีชื่อ host และตัวตนเครือข่ายที่คงที่และไม่ซ้ำ deploy ตามลำดับ และมี storage ถาวรต่อ pod (database) ส่วน Deployment ใช้กับแอปที่ไม่มี state"),
        L("**DaemonSet:** one copy of a pod on every (or selected) node: log collectors, monitoring agents.", "**DaemonSet:** pod หนึ่งตัวบนทุก node (หรือ node ที่เลือก): ตัวเก็บ log, agent สำหรับ monitor"),
        L("**Job:** runs pods until a set number complete successfully (finite task). **CronJob:** a Job on a schedule, like Linux cron.", "**Job:** รัน pod จนสำเร็จครบตามจำนวนที่กำหนด (งานที่จบได้) **CronJob:** Job ตามตารางเวลาเหมือน cron ของ Linux"),
      ]},
      { summary: [
        L("Deployment → ReplicaSet → pods; scale, rolling update (set image), rollout undo.", "Deployment → ReplicaSet → pod, scale, rolling update (set image), rollout undo"),
        L("Pod IPs are ephemeral; a Service gives a stable IP + DNS name over pods chosen by labels.", "IP ของ pod ไม่ถาวร Service ให้ IP + ชื่อ DNS ที่คงที่ ครอบ pod ที่เลือกด้วย label"),
        L("ClusterIP (internal) · NodePort (30000–32767) · LoadBalancer (cloud LB) · Ingress (HTTP host/path routing, needs a controller, via Helm).", "ClusterIP (ภายใน) · NodePort (30000–32767) · LoadBalancer (LB ของ cloud) · Ingress (route HTTP ตาม host/path ต้องมี controller ติดตั้งผ่าน Helm)"),
        L("ConfigMap/Secret for config; StatefulSet, DaemonSet, Job, CronJob for other workloads.", "ConfigMap/Secret สำหรับ config, StatefulSet, DaemonSet, Job, CronJob สำหรับ workload แบบอื่น"),
      ]},
    ],
  },
  {
    section: PART1,
    title: L("Microservices on containers", "Microservice บน container"),
    blocks: [
      { h: L("From monolith to microservices", "จาก monolith สู่ microservice") },
      { p: L(
        "The lecture's example, **SlowQueue**, is a restaurant-queue app: a browser, one web application (membership, queue and restaurant modules in one process, deployed as a WAR on Tomcat) and MySQL. That **monolith** is often the **right starting point**: efficient on one or a few machines with low latency and high throughput, fast to build, test and deploy as one unit, and great for a small app and team.",
        "ตัวอย่างในสไลด์คือ **SlowQueue** แอปจองคิวร้านอาหาร: browser, เว็บแอปตัวเดียว (module สมาชิก คิว และร้านอาหารอยู่ใน process เดียว deploy เป็น WAR บน Tomcat) และ MySQL **monolith** แบบนี้มักเป็น **จุดเริ่มต้นที่ถูกต้อง**: ทำงานได้ดีบนเครื่องเดียวหรือไม่กี่เครื่อง latency ต่ำ throughput สูง build, test และ deploy เป็นหน่วยเดียวได้เร็ว เหมาะกับแอปและทีมขนาดเล็ก",
      )},
      { p: L(
        "Then SlowQueue succeeds and grows: web UI, mobile UI, queue, backend and ads teams all work on one codebase. Limits appear:",
        "แล้ว SlowQueue ก็ประสบความสำเร็จและโตขึ้น: ทีม web UI, mobile UI, คิว, backend และโฆษณา ทำงานบน codebase เดียว ข้อจำกัดจึงโผล่:",
      )},
      { list: [
        L("Huge codebase, **tightly coupled**: one small change means testing and releasing the whole system.", "codebase ใหญ่และ **ผูกกันแน่น**: แก้นิดเดียวต้อง test และ release ทั้งระบบ"),
        L("Testing and deployment become painful; things break easily.", "test และ deploy ทรมาน ของพังง่าย"),
        L("Parts need **very different scaling or release rates**.", "แต่ละส่วนต้องการ **การขยายหรือความถี่ในการ release ต่างกันมาก**"),
        L("The **technology stack becomes obsolete**: one team wants Node.js for scalability, another Python for an ML pipeline, but it's too big to rewrite.", "**technology stack ล้าสมัย**: ทีมหนึ่งอยากใช้ Node.js เพื่อขยาย อีกทีมอยากใช้ Python ทำ ML pipeline แต่ระบบใหญ่เกินจะเขียนใหม่"),
        L("Business moves fast and needs both **stability and agility**: deliver software rapidly, frequently and reliably.", "ธุรกิจเปลี่ยนเร็ว ต้องการทั้ง **ความเสถียรและความคล่องตัว**: ส่งซอฟต์แวร์ได้เร็ว บ่อย และเชื่อถือได้"),
      ]},
      { p: L(
        "**Microservice architecture** is a service-oriented style that arranges an application as a collection of **loosely coupled** services. Services are **fine-grained**, use **lightweight protocols** (REST, gRPC), are **platform independent** (any language or OS) and each focuses on **one business capability**. Each team owns its service, repository and automated deployment pipeline and works independently most of the time.",
        "**Microservice architecture** คือรูปแบบเชิง service ที่จัดแอปเป็นกลุ่ม service ที่ **ผูกกันหลวมๆ** service มีขนาด **เล็กละเอียด** ใช้ **protocol ที่เบา** (REST, gRPC) **ไม่ผูกกับ platform** (ภาษาหรือ OS ไหนก็ได้) และแต่ละตัวเน้น **ความสามารถทางธุรกิจหนึ่งอย่าง** แต่ละทีมเป็นเจ้าของ service, repository และ pipeline deploy อัตโนมัติของตัวเอง และทำงานแยกกันได้เกือบตลอด",
      )},
      { code: `Pros                                       Cons
independent ownership, deploy and scaling  network failures between services
small, agile teams                         data consistency across services
pick the best tech stack per service       observability: hard to trace cascading failures
simpler DevOps: automated tests, CD        complex design, testing and deployment

→ choose microservices when the organisational gain exceeds the distributed-system cost`, lang: "text" },
      { p: L(
        "Core concepts: **service decomposition** with clear contracts, **inter-service communication** (REST + JSON or gRPC), **data per service** (each service owns its database), and **service discovery**.",
        "แนวคิดหลัก: **แยก service** ด้วย contract ที่ชัด, **การสื่อสารระหว่าง service** (REST + JSON หรือ gRPC), **ข้อมูลแยกต่อ service** (แต่ละ service เป็นเจ้าของ database ของตัวเอง) และ **service discovery**",
      )},
      { h: L("Microservices and containers", "Microservice กับ container") },
      { p: L(
        "Microservices decouple software into services; containers hide the differences between what runs inside them; orchestration wires many service containers together. But **containers don't create microservices**: a monolith can run in one container, and one microservice can use several containers. Service boundaries come from ownership, data and independent change; containers just make those boundaries easy to package and deploy.",
        "microservice แยกซอฟต์แวร์เป็น service, container ซ่อนความต่างของสิ่งที่รันข้างใน และ orchestration เชื่อม container ของหลาย service เข้าด้วยกัน แต่ **container ไม่ได้ทำให้เกิด microservice**: monolith ก็รันใน container เดียวได้ และ microservice หนึ่งก็ใช้หลาย container ได้ ขอบเขตของ service มาจากความเป็นเจ้าของ ข้อมูล และการเปลี่ยนแปลงที่แยกกัน container แค่ทำให้แพ็กและ deploy ตามขอบเขตนั้นได้ง่าย",
      )},
      { h: L("Exam: why containers (not VMs) for microservices?", "ข้อสอบ: ทำไมใช้ container (ไม่ใช่ VM) กับ microservice?") },
      { p: L(
        "Your lecture notes mark this one as an exam answer. Give the five points:",
        "ในสไลด์มีโน้ตว่าข้อนี้ออกสอบ ตอบห้าข้อนี้:",
      )},
      { list: [
        L("**Strong enough isolation:** each service gets its own namespaces and cgroup limits, so one service's libraries and crashes don't affect another.", "**แยกกันได้เพียงพอ:** แต่ละ service มี namespace และขีดจำกัด cgroup ของตัวเอง library และการล่มของ service หนึ่งจึงไม่กระทบตัวอื่น"),
        L("**Lightweight, much lower overhead:** no guest OS per service, so many more services fit on one host.", "**เบา overhead ต่ำกว่ามาก:** ไม่ต้องมี guest OS ต่อ service จึงวาง service ได้มากกว่าบนเครื่องเดียว"),
        L("**Easy scaling:** add or remove replicas of just the busy service.", "**ขยายง่าย:** เพิ่มหรือลด replica เฉพาะ service ที่งานเยอะ"),
        L("**Much faster boot:** seconds instead of minutes, so scaling and recovery are quick (a 2018 IEEE CLOUD study measured this in big-data workloads).", "**boot เร็วกว่ามาก:** หลักวินาทีแทนหลักนาที การขยายและกู้คืนจึงเร็ว (งานวิจัย IEEE CLOUD 2018 วัดเรื่องนี้กับงาน big data)"),
        L("**Declarative, software-defined operations:** Dockerfile, compose file and K8s manifests describe each service and its version, so deployments are repeatable and can be rolled back.", "**ดูแลแบบ declarative และ software-defined:** Dockerfile, compose file และ manifest ของ K8s บรรยายแต่ละ service และ version จึง deploy ซ้ำได้และ roll back ได้"),
      ]},
      { h: L("Worked example: the Todo app", "ตัวอย่าง: แอป Todo") },
      { p: L(
        "The lecture grows a Todo app step by step. First a single Python (FastAPI) **todo service** on port 8000. Then a JavaScript (Node.js) **webapp** on port 3000 that calls it, showing that microservices can **mix platforms**. Then todo is upgraded to release-2, which stores data in **Redis**, while the webapp stays on release-1.2: that's **encapsulation**, as long as the interface stays the same.",
        "สไลด์ค่อยๆ ขยายแอป Todo ทีละขั้น เริ่มจาก **todo service** ภาษา Python (FastAPI) ตัวเดียวบน port 8000 แล้วเพิ่ม **webapp** ภาษา JavaScript (Node.js) บน port 3000 ที่เรียกมัน แสดงว่า microservice **ผสม platform** ได้ จากนั้นอัปเกรด todo เป็น release-2 ที่เก็บข้อมูลใน **Redis** โดย webapp ยังอยู่ที่ release-1.2 นี่คือ **encapsulation** ตราบใดที่ interface ยังเหมือนเดิม",
      )},
      { p: L(
        "Problem: how does todo reach Redis? Put them on a user-defined network; then todo uses `redis:6379` by name, and Redis needs no published port at all. Compose does this by default: all services join the project's network, use **service names** (not IPs) and **container ports**; publish a host port only for traffic coming from outside.",
        "ปัญหา: todo จะเข้าถึง Redis ได้อย่างไร? ให้อยู่บน user-defined network เดียวกัน todo ก็ใช้ `redis:6379` ด้วยชื่อได้ และ Redis ไม่ต้อง publish port เลย Compose ทำแบบนี้ให้อยู่แล้ว: ทุก service เข้า network ของ project ใช้ **ชื่อ service** (ไม่ใช่ IP) และ **port ของ container** และ publish port ของ host เฉพาะ traffic ที่มาจากภายนอก",
      )},
      { code: `docker network create todo-net
docker run -d --rm --name redis --network todo-net redis
docker run -d --rm --name todo  --network todo-net -e REDIS_HOST=redis -p 8000:8000 todo:release-2
docker run -d --rm --name webapp --network todo-net -p 3000:3000 todo-webapp:release-1`, lang: "bash" },
      { p: L(
        "Benefits of containers here: simpler deployment across environments, **programmable connectivity**, **service version management** (run todo release-1.3 while testing 2.1), and **version-controlled infrastructure** (roll the compose file back from release-2 to release-1).",
        "ประโยชน์ของ container ในกรณีนี้: deploy ข้ามหลาย environment ได้ง่าย, **เชื่อมต่อแบบเขียนโปรแกรมได้**, **จัดการ version ของ service** (รัน todo release-1.3 ระหว่างทดสอบ 2.1) และ **โครงสร้างพื้นฐานมี version control** (ย้อน compose file จาก release-2 กลับไป release-1)",
      )},
      { h: L("API gateway", "API gateway") },
      { p: L(
        "In a large system (a Grab/Uber-like app with mobile and web UIs, Twilio, SendGrid and Stripe), one screen may need data from many services. Letting clients call each service directly couples them to the internal structure. The fix is the **façade pattern**: an **API gateway** is the single entry point that routes each request to the right service.",
        "ในระบบใหญ่ (แอปแบบ Grab/Uber ที่มี UI บนมือถือและเว็บ และใช้ Twilio, SendGrid, Stripe) หน้าจอเดียวอาจต้องใช้ข้อมูลจากหลาย service การให้ client เรียกแต่ละ service ตรงๆ ทำให้ client ผูกกับโครงสร้างภายใน ทางแก้คือ **façade pattern**: **API gateway** เป็นทางเข้าเดียวที่ส่งแต่ละ request ไปยัง service ที่ถูกต้อง",
      )},
      { list: [
        L("**Encapsulates** the internal structure of the application.", "**ซ่อน** โครงสร้างภายในของแอป"),
        L("**Load balancing** across replicas of a service (scalability).", "**กระจายโหลด** ไปยัง replica ของ service (ขยายได้)"),
        L("**Performance management:** connection pooling and rate limiting, making excess requests wait instead of overloading a service.", "**จัดการประสิทธิภาพ:** connection pool และ rate limit ให้ request ส่วนเกินรอแทนที่จะทำ service ล่ม"),
        L("**Failure handling, service discovery and security** (authentication, authorization) in one place.", "**จัดการความล้มเหลว, service discovery และความปลอดภัย** (authentication, authorization) ในจุดเดียว"),
      ]},
      { code: `server {
    listen 8000;
    server_name localhost;
    location /todo/ {
        proxy_pass http://todo:8000/;          # service name on todo-net
    }
    location /notification/ {
        proxy_pass http://notification:9000/;
    }
}`, lang: "text", label: "api.conf (nginx as a simple API gateway)" },
      { h: L("Service discovery", "Service discovery") },
      { p: L(
        "In the cloud, instances come and go and their addresses change, so endpoints are hard to find. A **service registry** keeps the current list of instances.",
        "บน cloud instance เกิดและหายตลอดและที่อยู่ก็เปลี่ยน จึงหา endpoint ยาก **service registry** เก็บรายการ instance ปัจจุบันไว้",
      )},
      { list: [
        L("**Client-side discovery:** the client queries the registry itself, picks an instance and load-balances (e.g. Netflix Eureka + Ribbon). Fewer hops, but every client needs discovery logic.", "**Client-side discovery:** client ถาม registry เอง เลือก instance และกระจายโหลดเอง (เช่น Netflix Eureka + Ribbon) hop น้อยกว่า แต่ทุก client ต้องมี logic สำหรับ discovery"),
        L("**Server-side discovery:** the client calls a router / load balancer, which queries the registry and forwards the request (e.g. Consul + consul-template + nginx, AWS ELB, Kubernetes Services). Clients stay simple.", "**Server-side discovery:** client เรียก router / load balancer ซึ่งถาม registry แล้วส่งต่อ request (เช่น Consul + consul-template + nginx, AWS ELB, Service ของ Kubernetes) client จึงเรียบง่าย"),
      ]},
      { p: L(
        "Components of a microservice architecture: **API gateway**, **service registry and discovery**, a **communication mechanism** (synchronous REST vs asynchronous messaging such as Kafka), **observability**, **security** (authentication, authorization, encryption), and **deployment and orchestration**.",
        "ส่วนประกอบของ microservice architecture: **API gateway**, **service registry และ discovery**, **กลไกการสื่อสาร** (REST แบบ synchronous เทียบกับ messaging แบบ asynchronous เช่น Kafka), **observability**, **ความปลอดภัย** (authentication, authorization, encryption) และ **deployment และ orchestration**",
      )},
      { summary: [
        L("Start with a monolith; split when coupling, scaling and release rates diverge.", "เริ่มด้วย monolith แล้วแยกเมื่อการผูกกัน การขยาย และความถี่ release เริ่มต่างกัน"),
        L("Microservices: loosely coupled, fine-grained, lightweight protocols, platform independent, one business capability each.", "microservice: ผูกกันหลวม ขนาดเล็ก protocol เบา ไม่ผูก platform หนึ่งความสามารถทางธุรกิจต่อ service"),
        L("Why containers not VMs: isolation, lightweight, easy scaling, fast boot, declarative ops.", "ทำไม container ไม่ใช่ VM: แยกกันได้, เบา, ขยายง่าย, boot เร็ว, ดูแลแบบ declarative"),
        L("API gateway = façade: routing, load balancing, rate limiting, auth. Discovery: client-side vs server-side.", "API gateway = façade: route, กระจายโหลด, rate limit, auth. discovery: client-side กับ server-side"),
      ]},
    ],
  },
];
