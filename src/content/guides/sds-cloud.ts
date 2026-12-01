import { L, type Lesson } from "../types";

/** Cloud, virtualization and edge lessons for the Software-Defined Systems course track. */
export const cloudLessons: Lesson[] = [
  {
    title: L("Exam map: what's on the test", "แผนที่ข้อสอบ: ออกอะไรบ้าง"),
    blocks: [
      { p: L(
        "This lesson maps the exam outline to the lessons in this track, so you know where to spend your time. Part 1 is mostly cloud design, with short theory questions. Part 2 follows the SDN lab closely and adds the problem from the last slide of the Edge Computing lecture.",
        "บทนี้จับคู่เค้าโครงข้อสอบกับบทเรียนในแทร็กนี้ เพื่อให้รู้ว่าควรใช้เวลากับอะไร Part 1 ส่วนใหญ่เป็นการออกแบบ cloud พร้อมคำถามทฤษฎีสั้นๆ ส่วน Part 2 ตามแล็บ SDN อย่างใกล้ชิด และเพิ่มโจทย์จากสไลด์หน้าสุดท้ายของ Edge Computing",
      )},
      { h: L("Part 1", "Part 1") },
      { list: [
        L("**Big question: design a cloud for the TCAS1 admission system.** Read *How to design a cloud system*, *Cloud building blocks and trade-offs*, then the worked answer in *Case study: TCAS1 admission system*.", "**ข้อใหญ่: ออกแบบ cloud สำหรับระบบรับนิสิต TCAS1** อ่าน *วิธีออกแบบระบบบน cloud*, *ส่วนประกอบของ cloud และข้อแลกเปลี่ยน* แล้วดูคำตอบตัวอย่างใน *กรณีศึกษา: ระบบรับสมัคร TCAS1*"),
        L("**Virtualization, and can containers replace it?** See *Virtualization and containers*.", "**Virtualization และใช้ container แทนได้ไหม?** ดู *Virtualization และ container*"),
        L("**SDN properties and their benefits in the cloud.** See *SDN in the cloud*, plus the first three SDN lessons of the second half.", "**คุณสมบัติของ SDN และประโยชน์ใน cloud** ดู *SDN ใน cloud* และสามบทแรกของ SDN ในครึ่งหลัง"),
      ]},
      { h: L("Part 2", "Part 2") },
      { list: [
        L("**The SDN lab, as theory.** Lessons *Hands-on: Mininet and ONOS*, *Flow rules with the ONOS REST API* and *Solving the three network problems*. Be able to write a flow rule JSON by hand and explain each field.", "**แล็บ SDN ในรูปทฤษฎี** บท *Hands-on: Mininet และ ONOS*, *Flow rule ด้วย REST API ของ ONOS* และ *แก้ปัญหาเครือข่ายสามแบบ* ต้องเขียน JSON ของ flow rule ด้วยมือได้และอธิบายทุก field"),
        L("**The Edge Computing problem.** See *Edge computing*, which gives the concepts and an answer method. Check it against the actual last slide of your lecture.", "**โจทย์ Edge Computing** ดู *Edge computing* ซึ่งให้แนวคิดและวิธีตอบ ให้เทียบกับสไลด์หน้าสุดท้ายของจริงในวิชาด้วย"),
      ]},
      { tip: L(
        "Design questions have no single right answer. Marks come from stating requirements and assumptions, naming each component, and **justifying each choice with a trade-off**. A clear diagram plus 'I chose X over Y because…' beats a long list of services.",
        "ข้อออกแบบไม่มีคำตอบเดียวที่ถูก คะแนนมาจากการระบุ requirement และสมมติฐาน การตั้งชื่อแต่ละ component และ **อธิบายเหตุผลของแต่ละตัวเลือกด้วยข้อแลกเปลี่ยน** แผนภาพที่ชัดเจนพร้อม 'เลือก X แทน Y เพราะ…' ดีกว่ารายชื่อ service ยาวๆ",
      )},
      { summary: [
        L("Part 1 = TCAS1 cloud design + virtualization/containers + SDN in cloud.", "Part 1 = ออกแบบ cloud ของ TCAS1 + virtualization/container + SDN ใน cloud"),
        L("Part 2 = the SDN lab as theory + the Edge Computing last-slide problem.", "Part 2 = แล็บ SDN ในรูปทฤษฎี + โจทย์หน้าสุดท้ายของ Edge Computing"),
        L("In design answers, every component needs a reason and a trade-off.", "ในคำตอบเชิงออกแบบ ทุก component ต้องมีเหตุผลและข้อแลกเปลี่ยน"),
      ]},
    ],
  },
  {
    title: L("Virtualization and containers", "Virtualization และ container"),
    blocks: [
      { p: L(
        "The cloud is built on **virtualization**: one physical server is split into many isolated machines that can be created, moved and deleted by software. This lesson explains how virtual machines work, how containers differ, and gives a structured answer to the classic exam question 'can containers replace virtualization?'.",
        "cloud สร้างอยู่บน **virtualization**: server จริงหนึ่งเครื่องถูกแบ่งเป็นเครื่องที่แยกจากกันหลายเครื่อง ซึ่งสร้าง ย้าย และลบได้ด้วยซอฟต์แวร์ บทนี้อธิบายว่า virtual machine ทำงานอย่างไร container ต่างกันอย่างไร และให้คำตอบที่มีโครงสร้างสำหรับคำถามคลาสสิก 'ใช้ container แทน virtualization ได้ไหม?'",
      )},
      { h: L("What virtualization does", "Virtualization ทำอะไร") },
      { p: L(
        "A **hypervisor** (virtual machine monitor) sits between the hardware and the operating systems. It gives each **virtual machine (VM)** its own virtual CPU, memory, disk and network card, and each VM runs a complete **guest OS** with its own kernel. The VMs can't see each other, even though they share the same physical machine.",
        "**hypervisor** (virtual machine monitor) อยู่ระหว่าง hardware กับระบบปฏิบัติการ มันให้ **virtual machine (VM)** แต่ละเครื่องมี CPU, memory, disk และการ์ดเครือข่ายเสมือนของตัวเอง และแต่ละ VM รัน **guest OS** ที่สมบูรณ์พร้อม kernel ของตัวเอง VM มองไม่เห็นกันแม้จะใช้เครื่องจริงเครื่องเดียวกัน",
      )},
      { list: [
        L("**Type 1 (bare-metal):** the hypervisor runs directly on the hardware. Used in data centers and clouds: VMware ESXi, Xen, KVM, Microsoft Hyper-V, AWS Nitro.", "**Type 1 (bare-metal):** hypervisor รันบน hardware โดยตรง ใช้ใน data center และ cloud: VMware ESXi, Xen, KVM, Microsoft Hyper-V, AWS Nitro"),
        L("**Type 2 (hosted):** the hypervisor is an app on a normal OS. Used on laptops: VirtualBox, VMware Workstation, Parallels.", "**Type 2 (hosted):** hypervisor เป็นแอปบน OS ปกติ ใช้บน laptop: VirtualBox, VMware Workstation, Parallels"),
      ]},
      { h: L("Techniques", "เทคนิค") },
      { list: [
        L("**Full virtualization:** the guest OS runs unmodified; the hypervisor traps and emulates privileged instructions (originally with binary translation).", "**Full virtualization:** guest OS รันได้โดยไม่ต้องแก้ hypervisor ดักและจำลองคำสั่งที่ต้องใช้สิทธิ์พิเศษ (เดิมใช้ binary translation)"),
        L("**Paravirtualization:** the guest OS is modified to call the hypervisor directly (hypercalls). Faster, but needs a changed kernel (early Xen).", "**Paravirtualization:** แก้ guest OS ให้เรียก hypervisor โดยตรง (hypercall) เร็วกว่า แต่ต้องใช้ kernel ที่แก้แล้ว (Xen ยุคแรก)"),
        L("**Hardware-assisted virtualization:** CPU features (Intel VT-x, AMD-V) let unmodified guests run at near-native speed. This is what modern clouds use, together with paravirtual drivers for disk and network (virtio).", "**Hardware-assisted virtualization:** ฟีเจอร์ของ CPU (Intel VT-x, AMD-V) ให้ guest ที่ไม่ได้แก้รันได้เร็วใกล้เคียงเครื่องจริง cloud สมัยใหม่ใช้แบบนี้ ร่วมกับ driver แบบ paravirtual สำหรับ disk และเครือข่าย (virtio)"),
      ]},
      { h: L("Why the cloud needs it", "ทำไม cloud ต้องใช้") },
      { list: [
        L("**Consolidation:** many workloads share one server, so utilisation goes up and cost goes down.", "**รวมงาน:** หลายงานใช้ server เดียวกัน utilisation สูงขึ้นและต้นทุนลดลง"),
        L("**Isolation:** tenants can't read each other's memory or disks; a crash in one VM doesn't affect others.", "**แยกจากกัน:** ผู้เช่าอ่าน memory หรือ disk ของกันไม่ได้ และ VM หนึ่งล่มก็ไม่กระทบตัวอื่น"),
        L("**Elasticity and self-service:** a VM is created by an API call in seconds to minutes.", "**ยืดหยุ่นและบริการตัวเอง:** สร้าง VM ได้ด้วยการเรียก API ในไม่กี่วินาทีถึงไม่กี่นาที"),
        L("**Mobility:** live migration moves a running VM to another host for maintenance; snapshots make backup easy.", "**เคลื่อนย้ายได้:** live migration ย้าย VM ที่กำลังรันไปเครื่องอื่นเพื่อซ่อมบำรุง และ snapshot ทำให้ backup ง่าย"),
      ]},
      { h: L("Containers", "Container") },
      { p: L(
        "A **container** virtualizes the operating system instead of the hardware. All containers on a host share **one kernel**. Each one gets an isolated view of the system through Linux **namespaces** (its own process list, network stack, filesystem mounts, hostname) and resource limits through **cgroups** (CPU, memory). A container image holds only the app and its libraries, not a whole OS.",
        "**container** จำลองระบบปฏิบัติการแทนการจำลอง hardware container ทั้งหมดบนเครื่องหนึ่ง **ใช้ kernel ร่วมกันตัวเดียว** แต่ละตัวมองเห็นระบบแยกกันผ่าน **namespace** ของ Linux (รายการ process, network stack, การ mount filesystem, hostname ของตัวเอง) และถูกจำกัดทรัพยากรผ่าน **cgroup** (CPU, memory) image ของ container มีแค่แอปและ library ไม่ใช่ OS ทั้งตัว",
      )},
      { code: `     Virtual machines                     Containers
┌────────┐ ┌────────┐ ┌────────┐     ┌──────┐ ┌──────┐ ┌──────┐
│ App A  │ │ App B  │ │ App C  │     │App A │ │App B │ │App C │
│ libs   │ │ libs   │ │ libs   │     │ libs │ │ libs │ │ libs │
│Guest OS│ │Guest OS│ │Guest OS│     └──────┘ └──────┘ └──────┘
└────────┘ └────────┘ └────────┘     ┌──────────────────────────┐
┌──────────────────────────────┐     │ Container runtime        │
│ Hypervisor                   │     │ Host OS (one shared kernel)│
└──────────────────────────────┘     └──────────────────────────┘
          Hardware                              Hardware`, lang: "text" },
      { h: L("VM versus container", "VM เทียบกับ container") },
      { code: `                 Virtual machine              Container
Isolates         hardware (own kernel)        processes (shared kernel)
Start time       tens of seconds–minutes      milliseconds–seconds
Size             GBs (full OS)                MBs (app + libs)
Density          tens per host                hundreds per host
Isolation        strong (hardware boundary)   weaker (kernel is shared)
Guest OS         any (Linux, Windows, BSD)    same kernel as the host
Overhead         higher                       near-native
Typical use      multi-tenant clouds,         microservices, CI,
                 legacy apps, other OSes      scale-out web apps`, lang: "text" },
      { h: L("Can containers replace virtualization?", "ใช้ container แทน virtualization ได้ไหม?") },
      { p: L(
        "A good answer is **'partly, and in practice they're used together'**. Structure it like this:",
        "คำตอบที่ดีคือ **'ได้บางส่วน และในทางปฏิบัติใช้ร่วมกัน'** เขียนตามโครงนี้:",
      )},
      { list: [
        L("**Yes, for packaging and running applications.** Containers start faster, use less memory, pack more workloads per server and give the same environment from laptop to production. For a stateless web tier that must scale quickly (like an admission site on deadline day), containers are the better unit.", "**ได้ สำหรับการแพ็กและรันแอป** container เริ่มเร็วกว่า ใช้ memory น้อยกว่า วางงานได้มากกว่าต่อ server และได้ environment เดียวกันตั้งแต่ laptop ถึง production สำหรับชั้น web แบบ stateless ที่ต้องขยายเร็ว (เช่นเว็บรับสมัครในวันปิดรับ) container เป็นหน่วยที่ดีกว่า"),
        L("**No, as the isolation boundary between untrusted tenants.** All containers share the host kernel, so one kernel bug can break out of every container. Public clouds keep a VM (or microVM) between customers.", "**ไม่ได้ ในฐานะขอบเขตแยกระหว่างผู้เช่าที่ไม่ไว้ใจกัน** container ทั้งหมดใช้ kernel ของ host ร่วมกัน บั๊กใน kernel ตัวเดียวทำให้หลุดออกจากทุก container ได้ cloud สาธารณะจึงยังมี VM (หรือ microVM) คั่นระหว่างลูกค้า"),
        L("**No, when you need a different OS or kernel:** Windows workloads on Linux hosts, custom kernel modules, or old applications that expect a full machine.", "**ไม่ได้ เมื่อต้องการ OS หรือ kernel ต่างกัน:** งาน Windows บน host ที่เป็น Linux, kernel module ที่ทำเอง หรือแอปเก่าที่คาดหวังเครื่องเต็มตัว"),
        L("**In practice:** containers run **on top of** VMs. Kubernetes nodes are VMs (EKS, GKE). AWS Fargate and Lambda run each customer's containers or functions inside **Firecracker microVMs**, which boot in about 125 ms and combine VM-level isolation with container-like speed. gVisor and Kata Containers are other middle grounds.", "**ในทางปฏิบัติ:** container รัน **บน** VM node ของ Kubernetes คือ VM (EKS, GKE) ส่วน AWS Fargate และ Lambda รัน container หรือ function ของลูกค้าแต่ละรายใน **Firecracker microVM** ที่ boot ได้ในประมาณ 125 ms รวมการแยกระดับ VM กับความเร็วแบบ container gVisor และ Kata Containers เป็นทางสายกลางแบบอื่น"),
      ]},
      { summary: [
        L("Hypervisor gives each VM virtual hardware and its own kernel; Type 1 runs on bare metal (clouds), Type 2 on a host OS.", "hypervisor ให้ VM แต่ละเครื่องมี hardware เสมือนและ kernel ของตัวเอง Type 1 รันบน hardware ตรง (cloud) ส่วน Type 2 รันบน host OS"),
        L("Containers share one kernel, isolated by namespaces and limited by cgroups: fast, small, dense.", "container ใช้ kernel ร่วมกัน แยกด้วย namespace และจำกัดด้วย cgroup: เร็ว เล็ก วางได้หนาแน่น"),
        L("Containers replace VMs for packaging apps, not for strong multi-tenant isolation or other OSes.", "container แทน VM ได้สำหรับการแพ็กแอป แต่ไม่ใช่สำหรับการแยกผู้เช่าอย่างเข้มงวดหรือ OS อื่น"),
        L("Reality: containers on VMs, or microVMs (Firecracker) for both.", "ความจริง: container บน VM หรือใช้ microVM (Firecracker) เพื่อได้ทั้งสองอย่าง"),
      ]},
    ],
  },
  {
    title: L("SDN in the cloud", "SDN ใน cloud"),
    blocks: [
      { p: L(
        "Cloud providers were among the first big users of SDN, because a cloud is a network that changes every second: tenants create and delete VMs, move them, and expect their own private network that no one else can see. This lesson lists the properties of SDN and connects each one to a concrete cloud benefit, which is the shape the exam answer should take.",
        "ผู้ให้บริการ cloud เป็นกลุ่มแรกๆ ที่ใช้ SDN ขนาดใหญ่ เพราะ cloud คือเครือข่ายที่เปลี่ยนทุกวินาที: ผู้เช่าสร้างและลบ VM ย้ายมัน และคาดหวังเครือข่ายส่วนตัวที่ไม่มีใครเห็น บทนี้ไล่คุณสมบัติของ SDN และเชื่อมแต่ละข้อเข้ากับประโยชน์ที่จับต้องได้ใน cloud ซึ่งเป็นรูปแบบที่คำตอบในข้อสอบควรเป็น",
      )},
      { h: L("Property → benefit in the cloud", "คุณสมบัติ → ประโยชน์ใน cloud") },
      { list: [
        L("**Separation of control and data planes** → switches stay simple and cheap (commodity / white-box hardware), and the control software can be upgraded without touching forwarding hardware. Lowers cost at data-center scale.", "**แยก control plane กับ data plane** → switch เรียบง่ายและถูก (hardware ทั่วไป / white-box) และอัปเกรดซอฟต์แวร์ควบคุมได้โดยไม่แตะ hardware ที่ส่งต่อ ลดต้นทุนในระดับ data center"),
        L("**Logically centralized control with a global view** → the controller knows every host, VM and link, so it can place traffic on the best paths, use links near 100% (Google B4 reached near-full utilisation on its WAN), and reroute quickly around failures.", "**ควบคุมจากศูนย์กลางเชิงตรรกะพร้อมมุมมองทั้งระบบ** → controller รู้จักทุก host, VM และ link จึงวาง traffic บนเส้นทางที่ดีที่สุด ใช้ link ได้ใกล้ 100% (Google B4 ใช้ WAN ได้เกือบเต็ม) และเปลี่ยนเส้นทางเลี่ยงจุดเสียได้เร็ว"),
        L("**Programmability through open APIs (northbound REST, OpenFlow/P4Runtime southbound)** → the cloud's orchestration (OpenStack Neutron, the AWS VPC control plane) can create networks, subnets, routes and firewall rules automatically when a tenant clicks 'create'. Self-service networking in seconds instead of tickets to network engineers.", "**เขียนโปรแกรมได้ผ่าน open API (northbound REST, southbound OpenFlow/P4Runtime)** → ระบบ orchestration ของ cloud (OpenStack Neutron, control plane ของ AWS VPC) สร้างเครือข่าย subnet route และกฎ firewall ได้อัตโนมัติเมื่อผู้เช่ากด 'create' ได้เครือข่ายแบบบริการตัวเองในไม่กี่วินาที แทนการเปิด ticket หาวิศวกรเครือข่าย"),
        L("**Network virtualization / abstraction** → each tenant gets a **virtual network** (VPC) with its own IP ranges, even overlapping other tenants', built as an **overlay** (VXLAN, Geneve) over the shared physical network. This is multi-tenancy for the network, the same way hypervisors give multi-tenancy for compute.", "**การจำลองเครือข่าย / abstraction** → ผู้เช่าแต่ละรายได้ **เครือข่ายเสมือน** (VPC) ที่มีช่วง IP ของตัวเอง แม้จะซ้อนกับของผู้เช่าอื่น สร้างเป็น **overlay** (VXLAN, Geneve) บนเครือข่ายจริงที่ใช้ร่วมกัน นี่คือ multi-tenancy ของเครือข่าย แบบเดียวกับที่ hypervisor ให้ multi-tenancy ของ compute"),
        L("**Fine-grained flow rules (match on L2–L4 fields)** → security groups and **micro-segmentation**: firewall rules per VM, enforced at the virtual switch next to it, that follow the VM when it migrates.", "**flow rule ที่ละเอียด (match field ระดับ L2–L4)** → security group และ **micro-segmentation**: กฎ firewall ต่อ VM บังคับใช้ที่ virtual switch ข้างๆ มัน และตาม VM ไปเมื่อย้ายเครื่อง"),
        L("**Dynamic, fast reconfiguration** → VM live migration and auto scaling: when a VM moves or a new one appears, the controller updates paths immediately, so connections keep working.", "**ปรับค่าได้แบบ dynamic และรวดเร็ว** → live migration ของ VM และ auto scaling: เมื่อ VM ย้ายหรือมีตัวใหม่เกิดขึ้น controller อัปเดตเส้นทางทันที connection จึงยังทำงานต่อ"),
        L("**Network functions as software (with NFV)** → load balancers, NAT, VPN gateways and firewalls become software services you rent by the hour (Elastic Load Balancing, NAT Gateway), instead of hardware boxes.", "**ฟังก์ชันเครือข่ายเป็นซอฟต์แวร์ (คู่กับ NFV)** → load balancer, NAT, VPN gateway และ firewall กลายเป็นบริการซอฟต์แวร์ที่เช่ารายชั่วโมง (Elastic Load Balancing, NAT Gateway) แทนกล่อง hardware"),
        L("**Centralized monitoring (flow counters)** → per-flow statistics give visibility for billing, anomaly and DDoS detection, then a drop rule can be pushed at the edge (as in the lab's DDoS problem).", "**monitoring จากศูนย์กลาง (ตัวนับของ flow)** → สถิติรายต่อ flow ให้การมองเห็นสำหรับการคิดเงิน ตรวจความผิดปกติและ DDoS แล้วส่งกฎ drop ไปที่ขอบเครือข่ายได้ (แบบโจทย์ DDoS ในแล็บ)"),
      ]},
      { h: L("Where it lives in a real cloud", "อยู่ตรงไหนใน cloud จริง") },
      { code: `Tenant clicks "create VPC / security group"
        │  (cloud API)
        ▼
Cloud network controller (logically centralized, replicated)
        │  pushes rules (OpenFlow / OVSDB / P4Runtime / vendor API)
        ▼
Virtual switch on every host (Open vSwitch, or a SmartNIC such as AWS Nitro)
        │  encapsulates tenant traffic (VXLAN/Geneve), enforces security groups
        ▼
Physical data-center fabric (leaf–spine; Google Jupiter, run by Orion)`, lang: "text" },
      { warn: L(
        "Don't forget the downsides in your answer: the controller must be highly available and scalable (it's replicated, as in ONOS), it's a high-value attack target, and the first packet of a reactive flow is slower. Clouds therefore install most rules **proactively**.",
        "อย่าลืมข้อเสียในคำตอบ: controller ต้องพร้อมใช้งานสูงและขยายได้ (ทำ replica แบบ ONOS) เป็นเป้าโจมตีที่มีค่ามาก และ packet แรกของ flow แบบ reactive ช้ากว่า cloud จึงติดตั้งกฎส่วนใหญ่แบบ **proactive**",
      )},
      { summary: [
        L("Answer as property → benefit pairs: separation, global view, open APIs, virtualization, fine-grained rules, fast reconfiguration, NFV, monitoring.", "ตอบเป็นคู่ คุณสมบัติ → ประโยชน์: การแยก, มุมมองทั้งระบบ, open API, virtualization, กฎละเอียด, ปรับเร็ว, NFV, monitoring"),
        L("Key cloud benefits: multi-tenant VPCs (overlays), self-service networking by API, security groups, high link utilisation, quick failover.", "ประโยชน์หลักใน cloud: VPC แบบ multi-tenant (overlay), เครือข่ายบริการตัวเองผ่าน API, security group, ใช้ link ได้สูง, failover เร็ว"),
        L("Mention the trade-offs: controller availability, security, reactive latency.", "กล่าวถึงข้อแลกเปลี่ยน: ความพร้อมใช้งานของ controller, security, latency ของแบบ reactive"),
      ]},
    ],
  },
  {
    title: L("How to design a cloud system", "วิธีออกแบบระบบบน cloud"),
    blocks: [
      { p: L(
        "A cloud design answer is a chain of decisions, each backed by a requirement. If you follow the same steps every time, you won't forget anything important, and the grader can follow your reasoning. This lesson gives the steps; the next two lessons give the building blocks and a full worked example.",
        "คำตอบเชิงออกแบบ cloud คือสายของการตัดสินใจ ที่แต่ละข้อมี requirement รองรับ ถ้าทำตามขั้นตอนเดิมทุกครั้งจะไม่ลืมเรื่องสำคัญ และผู้ตรวจตามเหตุผลของเราได้ บทนี้ให้ขั้นตอน ส่วนสองบทถัดไปให้ส่วนประกอบและตัวอย่างเต็ม",
      )},
      { h: L("Step 1: requirements", "ขั้นที่ 1: requirement") },
      { list: [
        L("**Functional:** what users can do. List the main use cases (register, upload, review, announce…).", "**Functional:** ผู้ใช้ทำอะไรได้ ระบุ use case หลัก (สมัคร, อัปโหลด, ตรวจ, ประกาศผล…)"),
        L("**Non-functional:** scalability (peak load), availability (uptime target, e.g. 99.9%), latency, durability (no lost files), security and privacy (Thailand's PDPA), auditability, and cost.", "**Non-functional:** การขยาย (โหลดสูงสุด), ความพร้อมใช้งาน (เป้า uptime เช่น 99.9%), latency, ความคงทนของข้อมูล (ไฟล์ไม่หาย), security และความเป็นส่วนตัว (PDPA ของไทย), การตรวจสอบย้อนหลัง และต้นทุน"),
        L("**Constraints:** budget, deadlines, data residency (must data stay in Thailand?), team skills.", "**ข้อจำกัด:** งบประมาณ, กำหนดเวลา, ที่ตั้งของข้อมูล (ต้องอยู่ในไทยไหม?), ทักษะของทีม"),
      ]},
      { h: L("Step 2: estimate the load", "ขั้นที่ 2: ประมาณโหลด") },
      { p: L(
        "Write down numbers, even rough ones, and state them as assumptions: number of users, peak requests per second, data size and growth. The **shape** of the load matters as much as its size: steady, daily cycles, or rare huge spikes (deadline day, result announcement). Spiky load is the strongest argument for the cloud: you pay for the peak only while it lasts.",
        "เขียนตัวเลขออกมา แม้จะคร่าวๆ และระบุว่าเป็นสมมติฐาน: จำนวนผู้ใช้, request ต่อวินาทีช่วงพีก, ขนาดข้อมูลและการเติบโต **รูปร่าง** ของโหลดสำคัญพอๆ กับขนาด: คงที่, เป็นรอบรายวัน หรือพุ่งสูงมากเป็นครั้งคราว (วันปิดรับ, วันประกาศผล) โหลดที่พุ่งเป็นช่วงคือเหตุผลที่หนักแน่นที่สุดในการใช้ cloud เพราะจ่ายค่าพีกแค่ช่วงที่เกิด",
      )},
      { h: L("Step 3: draw the architecture", "ขั้นที่ 3: วาดสถาปัตยกรรม") },
      { p: L(
        "Most web systems fit the same layered shape. Draw it, then fill each box with a concrete service.",
        "ระบบเว็บส่วนใหญ่มีรูปร่างเป็นชั้นแบบเดียวกัน วาดมันแล้วเติม service จริงลงในแต่ละกล่อง",
      )},
      { code: `Users ─► DNS ─► CDN + WAF ─► Load balancer ─► App tier (auto-scaled, multi-AZ)
                    │                                 │        │        │
             static files                         Database   Cache   Object storage
                                                      │
                                       Queue ─► Workers (async jobs: email, scans, reports)
                    Monitoring, logs, alerts · Identity & secrets · Backups`, lang: "text" },
      { h: L("Step 4: decide each layer, with a trade-off", "ขั้นที่ 4: ตัดสินใจแต่ละชั้นพร้อมข้อแลกเปลี่ยน") },
      { list: [
        L("**Compute:** VMs (EC2), containers (ECS/EKS/Fargate) or serverless (Lambda)? Trade control against operations work.", "**Compute:** VM (EC2), container (ECS/EKS/Fargate) หรือ serverless (Lambda)? แลกระหว่างการควบคุมกับภาระดูแล"),
        L("**Data:** relational (strong consistency, joins, transactions) or NoSQL (massive scale, simple access patterns)? Files go to object storage, not the database.", "**ข้อมูล:** relational (consistency เข้ม, join, transaction) หรือ NoSQL (ขยายมหาศาล, รูปแบบการเข้าถึงเรียบง่าย)? ไฟล์ไปไว้ที่ object storage ไม่ใช่ database"),
        L("**Scaling:** stateless app servers behind a load balancer, auto scaling on CPU or queue length; caches and CDNs absorb read spikes; queues absorb write spikes.", "**การขยาย:** app server แบบ stateless หลัง load balancer, auto scaling ตาม CPU หรือความยาวคิว, cache และ CDN รับพีกของการอ่าน, คิวรับพีกของการเขียน"),
        L("**Availability:** spread across at least two **Availability Zones** (separate data centers in one region); managed databases with a standby; health checks.", "**ความพร้อมใช้งาน:** กระจายอย่างน้อยสอง **Availability Zone** (data center แยกกันใน region เดียว), database แบบ managed ที่มี standby และ health check"),
        L("**Security:** private subnets for databases, least-privilege IAM roles, encryption at rest and in transit, WAF and rate limits, secrets in a secrets manager, audit logs.", "**Security:** subnet ส่วนตัวสำหรับ database, IAM role ที่ให้สิทธิ์น้อยที่สุด, เข้ารหัสทั้งขณะเก็บและขณะส่ง, WAF และ rate limit, เก็บ secret ใน secrets manager และ audit log"),
        L("**Cost:** pay-per-use for spiky parts, reserved or savings plans for the steady base, lifecycle rules to move old data to cheaper storage, scale to near zero off-season.", "**ต้นทุน:** จ่ายตามใช้กับส่วนที่พุ่งเป็นช่วง, reserved หรือ savings plan กับฐานที่คงที่, กฎ lifecycle ย้ายข้อมูลเก่าไปที่เก็บราคาถูก และลดขนาดเกือบเป็นศูนย์นอกฤดู"),
      ]},
      { h: L("Step 5: walk through failures and the peak", "ขั้นที่ 5: ไล่ดูความล้มเหลวและช่วงพีก") },
      { p: L(
        "Finish by testing your design in words: 'If one AZ goes down…', 'At 23:59 on deadline day…', 'If the payment provider is slow…'. Each answer should point to a component in your diagram. This is where most marks are won or lost.",
        "ปิดท้ายด้วยการทดสอบการออกแบบด้วยคำพูด: 'ถ้า AZ หนึ่งล่ม…', 'ตอน 23:59 ของวันปิดรับ…', 'ถ้าผู้ให้บริการชำระเงินช้า…' แต่ละคำตอบควรชี้ไปที่ component ในแผนภาพ ตรงนี้คือที่ที่ได้หรือเสียคะแนนมากที่สุด",
      )},
      { summary: [
        L("Requirements (functional, non-functional, constraints) → load estimate → diagram → per-layer choices → failure and peak walkthrough.", "requirement (functional, non-functional, ข้อจำกัด) → ประมาณโหลด → แผนภาพ → เลือกแต่ละชั้น → ไล่ดูความล้มเหลวและพีก"),
        L("State numbers as assumptions; the load's shape (spikes) drives the design.", "ระบุตัวเลขเป็นสมมติฐาน และรูปร่างของโหลด (พีก) เป็นตัวขับการออกแบบ"),
        L("Stateless app tier + managed DB + object storage + CDN + queue, across 2+ AZs, fits most systems.", "ชั้นแอปแบบ stateless + DB แบบ managed + object storage + CDN + คิว กระจาย 2+ AZ ใช้ได้กับระบบส่วนใหญ่"),
      ]},
    ],
  },
  {
    title: L("Cloud building blocks and trade-offs", "ส่วนประกอบของ cloud และข้อแลกเปลี่ยน"),
    blocks: [
      { p: L(
        "Design answers are graded on whether you picked the right tool **and** can say why not the others. This lesson compares the AWS services that come up most, grouped by job, with the trade-off for each. Azure and Google Cloud have direct equivalents, listed at the end.",
        "คำตอบเชิงออกแบบถูกให้คะแนนจากการเลือกเครื่องมือถูก **และ** บอกได้ว่าทำไมไม่ใช้ตัวอื่น บทนี้เปรียบเทียบ service ของ AWS ที่ออกบ่อยที่สุด จัดกลุ่มตามหน้าที่ พร้อมข้อแลกเปลี่ยนของแต่ละตัว ส่วน Azure และ Google Cloud มีตัวที่เทียบเท่ากันอยู่ท้ายบท",
      )},
      { h: L("Storage: block, file and object", "Storage: block, file และ object") },
      { list: [
        L("**Instance store:** disks physically attached to the host machine. Very fast (local NVMe), no extra cost, but **ephemeral**: data is lost when the instance stops, terminates or the host fails. Use for caches, scratch space, temporary buffers, or data that is replicated elsewhere. Never for the only copy of anything.", "**Instance store:** disk ที่ติดอยู่กับเครื่อง host จริง เร็วมาก (NVMe ในเครื่อง) ไม่มีค่าใช้จ่ายเพิ่ม แต่ **ไม่ถาวร**: ข้อมูลหายเมื่อ instance หยุด ถูกลบ หรือเครื่อง host เสีย ใช้กับ cache, พื้นที่ชั่วคราว, buffer ชั่วคราว หรือข้อมูลที่มีสำเนาที่อื่น ห้ามใช้เป็นสำเนาเดียวของอะไรก็ตาม"),
        L("**EBS (Elastic Block Store):** a network-attached virtual disk for one EC2 instance. **Persistent**: survives stops and reboots, can be snapshotted to S3, resized, and moved to another instance. Lives in **one Availability Zone** and is normally attached to one instance at a time. Use as a VM's boot disk or a self-managed database disk. Types: gp3 (general SSD), io2 (high IOPS, high durability), st1/sc1 (cheap HDD for throughput).", "**EBS (Elastic Block Store):** disk เสมือนที่ต่อผ่านเครือข่ายให้ EC2 หนึ่งเครื่อง **ถาวร**: อยู่รอดเมื่อหยุดและ reboot ทำ snapshot ไป S3 ได้ ขยายขนาดได้ และย้ายไป instance อื่นได้ อยู่ใน **Availability Zone เดียว** และปกติต่อกับ instance ทีละเครื่อง ใช้เป็น boot disk ของ VM หรือ disk ของ database ที่ดูแลเอง ประเภท: gp3 (SSD ทั่วไป), io2 (IOPS สูง ความคงทนสูง), st1/sc1 (HDD ราคาถูกสำหรับ throughput)"),
        L("**EFS (Elastic File System):** a shared NFS file system that many instances in many AZs can mount at once. Scales automatically; costs more per GB than EBS. Use when several servers need the same files with normal file paths.", "**EFS (Elastic File System):** file system NFS แบบแชร์ที่หลาย instance ในหลาย AZ mount พร้อมกันได้ ขยายอัตโนมัติ แพงกว่า EBS ต่อ GB ใช้เมื่อหลาย server ต้องใช้ไฟล์ชุดเดียวกันด้วย path ปกติ"),
        L("**S3 (Simple Storage Service):** object storage accessed over HTTP (put / get whole objects by key). Practically unlimited, designed for **11 nines (99.999999999%) durability** by storing copies across multiple AZs, cheap per GB, and readable directly by browsers via pre-signed URLs or a CDN. Not a disk: you can't edit part of a file in place or run a database on it. Use for uploads, documents, images, backups, static websites, data lakes. Storage classes trade price for access speed: Standard → Standard-IA → Glacier.", "**S3 (Simple Storage Service):** object storage ที่เข้าถึงผ่าน HTTP (put / get object ทั้งก้อนด้วย key) แทบไม่จำกัด ออกแบบให้มี **ความคงทน 11 nines (99.999999999%)** โดยเก็บสำเนาข้ามหลาย AZ ราคาถูกต่อ GB และ browser อ่านได้ตรงผ่าน pre-signed URL หรือ CDN ไม่ใช่ disk: แก้บางส่วนของไฟล์ในที่เดิมหรือรัน database บนมันไม่ได้ ใช้กับไฟล์อัปโหลด เอกสาร รูปภาพ backup เว็บ static และ data lake ส่วน storage class แลกราคากับความเร็วในการเข้าถึง: Standard → Standard-IA → Glacier"),
      ]},
      { code: `               Instance store   EBS               EFS              S3
Type           block (local)    block (network)   file (NFS)       object (HTTP)
Persistence    lost on stop     persistent        persistent       persistent
Scope          one host         one AZ, 1 VM      many VMs, AZs    regional, global access
Latency        lowest           low (ms)          low–medium       higher (tens of ms)
Durability     none             high (replicated  very high        11 nines
                                within the AZ)    (multi-AZ)       (multi-AZ)
Scaling        fixed by type    you resize        automatic        unlimited
Cost per GB    included         medium            high             lowest
Use for        cache, scratch   boot/DB disk      shared files     files, backups, static web`, lang: "text" },
      { h: L("Databases", "Database") },
      { list: [
        L("**RDS / Aurora (relational: PostgreSQL, MySQL):** SQL, joins, transactions and strong consistency. Managed backups, patches and a **Multi-AZ** standby for failover. Scale reads with read replicas; writes scale vertically (bigger instance), which has a ceiling. Use for structured data with relationships: applicants, applications, scores, payments.", "**RDS / Aurora (relational: PostgreSQL, MySQL):** SQL, join, transaction และ consistency แบบเข้ม AWS จัดการ backup, patch และ standby แบบ **Multi-AZ** สำหรับ failover ขยายการอ่านด้วย read replica ส่วนการเขียนขยายแนวตั้ง (instance ใหญ่ขึ้น) ซึ่งมีเพดาน ใช้กับข้อมูลที่มีโครงสร้างและความสัมพันธ์: ผู้สมัคร ใบสมัคร คะแนน การชำระเงิน"),
        L("**DynamoDB (NoSQL key-value / document):** single-digit-millisecond reads and writes at almost any scale, fully serverless (no instances), replicated across 3 AZs, on-demand pricing that follows traffic. But you must design tables around your **access patterns** (partition key, sort key): no joins, limited ad-hoc queries, eventually consistent reads by default (strong reads available). A badly chosen partition key creates a hot partition. Use for very high-traffic simple lookups: sessions, carts, result lookup by ID, counters.", "**DynamoDB (NoSQL key-value / document):** อ่านเขียนในระดับไม่กี่มิลลิวินาทีที่แทบทุกขนาด เป็น serverless เต็มตัว (ไม่มี instance) replicate ข้าม 3 AZ และคิดราคาแบบ on-demand ตาม traffic แต่ต้องออกแบบตารางตาม **รูปแบบการเข้าถึง** (partition key, sort key): ไม่มี join, query แบบ ad-hoc ได้จำกัด และการอ่านเป็น eventually consistent โดยค่าเริ่มต้น (มีแบบ strong ให้เลือก) ถ้าเลือก partition key ไม่ดีจะเกิด hot partition ใช้กับการค้นหาแบบง่ายที่ traffic สูงมาก: session, ตะกร้า, ค้นผลด้วย ID, ตัวนับ"),
        L("**ElastiCache (Redis / Valkey / Memcached):** in-memory, sub-millisecond. Not the source of truth. Use for caching hot reads, sessions, rate limits, queues and leaderboards.", "**ElastiCache (Redis / Valkey / Memcached):** อยู่ใน memory ต่ำกว่ามิลลิวินาที ไม่ใช่แหล่งข้อมูลหลัก ใช้ cache ข้อมูลที่อ่านบ่อย, session, rate limit, คิว และ leaderboard"),
        L("**Others:** OpenSearch (full-text search), Redshift / Athena (analytics over large data), DocumentDB (MongoDB-compatible).", "**อื่นๆ:** OpenSearch (ค้นหาข้อความ), Redshift / Athena (วิเคราะห์ข้อมูลขนาดใหญ่), DocumentDB (ใช้แทน MongoDB ได้)"),
      ]},
      { code: `                RDS / Aurora             DynamoDB                 ElastiCache
Model           tables, SQL              key-value / document     in-memory key-value
Consistency     strong, ACID             eventual (strong option) none guaranteed
Queries         any (joins, reports)     by key / index only      by key
Scale           vertical + read replicas horizontal, ~unlimited   cluster shards
Ops             pick instance size       serverless               pick node size
Cost model      per hour (+ storage)     per request or capacity  per node-hour
Best for        business data, reports   huge simple lookups      speed layer`, lang: "text" },
      { h: L("Compute", "Compute") },
      { list: [
        L("**EC2 (VMs):** full control of OS and software; you patch and scale them (with Auto Scaling Groups). Good for legacy apps or special needs. Pricing: on-demand, reserved / savings plans (cheaper for steady load), **spot** (up to ~90% cheaper but can be reclaimed: only for interruptible work).", "**EC2 (VM):** ควบคุม OS และซอฟต์แวร์ได้เต็มที่ แต่ต้อง patch และขยายเอง (ด้วย Auto Scaling Group) เหมาะกับแอปเก่าหรือความต้องการพิเศษ ราคา: on-demand, reserved / savings plan (ถูกกว่าสำหรับโหลดคงที่), **spot** (ถูกกว่าได้ถึงราว 90% แต่อาจถูกเรียกคืน: ใช้กับงานที่หยุดกลางคันได้เท่านั้น)"),
        L("**ECS / EKS with Fargate (containers):** package the app as a container; Fargate runs it without managing servers. Scales in tens of seconds. A good default for a web API.", "**ECS / EKS กับ Fargate (container):** แพ็กแอปเป็น container แล้ว Fargate รันให้โดยไม่ต้องดูแล server ขยายได้ในหลักสิบวินาที เป็นค่าเริ่มต้นที่ดีสำหรับ web API"),
        L("**Lambda (serverless functions):** runs code per event, scales to thousands of concurrent executions in seconds, pay per request, zero cost when idle. Limits: 15-minute max run, cold starts, concurrency quotas, and every connection to a relational DB needs pooling (RDS Proxy). Great for spiky, event-driven work: file processing, webhooks, scheduled jobs.", "**Lambda (serverless function):** รันโค้ดต่อ event ขยายเป็นหลายพัน execution พร้อมกันในไม่กี่วินาที จ่ายต่อ request และไม่เสียเงินเมื่อว่าง ข้อจำกัด: รันได้นานสุด 15 นาที, cold start, quota ของ concurrency และการต่อ DB แบบ relational ต้องทำ pooling (RDS Proxy) เหมาะกับงานที่พุ่งเป็นช่วงและขับด้วย event: ประมวลผลไฟล์, webhook, งานตามเวลา"),
      ]},
      { h: L("Networking and delivery", "เครือข่ายและการส่งมอบ") },
      { list: [
        L("**VPC:** your private virtual network (built on SDN): public subnets for load balancers, private subnets for apps and databases, security groups as per-instance firewalls.", "**VPC:** เครือข่ายเสมือนส่วนตัว (สร้างบน SDN): subnet สาธารณะสำหรับ load balancer, subnet ส่วนตัวสำหรับแอปและ database และ security group เป็น firewall ต่อ instance"),
        L("**ALB / NLB:** Application Load Balancer (HTTP, path routing, TLS) or Network Load Balancer (TCP/UDP, extreme throughput, static IPs). Both spread traffic across AZs and remove unhealthy targets.", "**ALB / NLB:** Application Load Balancer (HTTP, route ตาม path, TLS) หรือ Network Load Balancer (TCP/UDP, throughput สูงมาก, IP คงที่) ทั้งสองกระจาย traffic ข้าม AZ และตัดเครื่องที่ไม่ปกติออก"),
        L("**CloudFront (CDN):** caches content at edge locations near users; absorbs huge read spikes and DDoS. **Route 53:** DNS with health-check failover. **WAF / Shield:** blocks attacks and rate-limits.", "**CloudFront (CDN):** cache เนื้อหาที่ edge location ใกล้ผู้ใช้ รับพีกของการอ่านขนาดใหญ่และ DDoS ได้ **Route 53:** DNS ที่ failover ตาม health check **WAF / Shield:** บล็อกการโจมตีและจำกัดอัตรา"),
      ]},
      { h: L("Messaging and integration", "Messaging และการเชื่อมต่อ") },
      { list: [
        L("**SQS (queue):** decouples producers from consumers; work waits safely during spikes and workers process it at their own pace. At-least-once delivery, so consumers must be idempotent (FIFO queues for order and exactly-once processing).", "**SQS (คิว):** แยกผู้ผลิตออกจากผู้บริโภค งานรออย่างปลอดภัยในช่วงพีก และ worker ประมวลผลตามจังหวะของตัวเอง ส่งอย่างน้อยหนึ่งครั้ง ผู้บริโภคจึงต้อง idempotent (คิว FIFO สำหรับลำดับและการประมวลผลครั้งเดียว)"),
        L("**SNS (pub/sub):** one message fanned out to many subscribers (email, SMS, other queues). **EventBridge:** event routing between services. **Kinesis / MSK (Kafka):** high-volume ordered streams.", "**SNS (pub/sub):** message เดียวกระจายไปหลายผู้รับ (อีเมล, SMS, คิวอื่น) **EventBridge:** ส่ง event ระหว่าง service **Kinesis / MSK (Kafka):** stream ที่มีลำดับปริมาณสูง"),
        L("**SES:** sending email. **Cognito:** user sign-up/login with OAuth and MFA. **Secrets Manager / KMS:** secrets and encryption keys. **CloudWatch / X-Ray:** metrics, logs, alarms and tracing.", "**SES:** ส่งอีเมล **Cognito:** สมัครและ login ผู้ใช้ด้วย OAuth และ MFA **Secrets Manager / KMS:** secret และกุญแจเข้ารหัส **CloudWatch / X-Ray:** metric, log, alarm และ tracing"),
      ]},
      { h: L("Same idea, other clouds", "แนวคิดเดียวกัน cloud อื่น") },
      { code: `AWS               Azure                       Google Cloud
EC2               Virtual Machines            Compute Engine
EBS               Managed Disks               Persistent Disk
S3                Blob Storage                Cloud Storage
EFS               Azure Files                 Filestore
RDS / Aurora      Azure SQL / PostgreSQL      Cloud SQL / AlloyDB
DynamoDB          Cosmos DB                   Firestore / Bigtable
Lambda            Functions                   Cloud Run functions
ECS/EKS/Fargate   AKS / Container Apps        GKE / Cloud Run
SQS / SNS         Service Bus / Event Grid    Pub/Sub
CloudFront        Front Door / CDN            Cloud CDN`, lang: "text" },
      { summary: [
        L("Instance store = fastest but lost on stop; EBS = persistent disk for one VM in one AZ; EFS = shared files; S3 = durable, unlimited objects over HTTP.", "instance store = เร็วที่สุดแต่หายเมื่อหยุด, EBS = disk ถาวรของ VM เดียวใน AZ เดียว, EFS = ไฟล์แชร์, S3 = object คงทนไม่จำกัดผ่าน HTTP"),
        L("RDS/Aurora for relational, transactional data; DynamoDB for massive simple key lookups; ElastiCache as a speed layer.", "RDS/Aurora สำหรับข้อมูลเชิงสัมพันธ์ที่มี transaction, DynamoDB สำหรับค้นด้วย key แบบง่ายปริมาณมหาศาล และ ElastiCache เป็นชั้นความเร็ว"),
        L("EC2 = control, Fargate = containers without servers, Lambda = event-driven and pay-per-request with limits.", "EC2 = ควบคุมได้, Fargate = container โดยไม่ต้องดูแล server, Lambda = ขับด้วย event และจ่ายต่อ request แต่มีข้อจำกัด"),
        L("CDN and caches absorb read spikes; queues absorb write spikes.", "CDN และ cache รับพีกของการอ่าน ส่วนคิวรับพีกของการเขียน"),
      ]},
    ],
  },
  {
    title: L("Case study: TCAS1 admission system", "กรณีศึกษา: ระบบรับสมัคร TCAS1"),
    blocks: [
      { p: L(
        "This is a full worked answer to the exam's big question: design a cloud system for a university's TCAS round 1 (portfolio) admissions. It follows the method from *How to design a cloud system*. The numbers are **assumptions** for a large university; in the exam, say so explicitly and adjust to what the question gives you.",
        "นี่คือคำตอบเต็มสำหรับข้อใหญ่ของข้อสอบ: ออกแบบระบบ cloud สำหรับการรับสมัคร TCAS รอบ 1 (portfolio) ของมหาวิทยาลัย ทำตามวิธีจาก *วิธีออกแบบระบบบน cloud* ตัวเลขเป็น **สมมติฐาน** สำหรับมหาวิทยาลัยขนาดใหญ่ ในข้อสอบให้บอกอย่างชัดเจน และปรับตามข้อมูลที่โจทย์ให้",
      )},
      { h: L("1. Functional requirements", "1. Functional requirement") },
      { list: [
        L("**Applicants:** create an account and log in, fill in an application for one or more programmes, upload a portfolio (PDF, plus images or video links), pay the application fee, track status, see interview schedules and final results.", "**ผู้สมัคร:** สร้างบัญชีและ login, กรอกใบสมัครหนึ่งหรือหลายหลักสูตร, อัปโหลด portfolio (PDF พร้อมรูปหรือลิงก์วิดีโอ), ชำระค่าสมัคร, ติดตามสถานะ, ดูตารางสัมภาษณ์และผลสุดท้าย"),
        L("**Faculty committees:** see the applicants for their programme, open portfolios, score with a rubric, shortlist for interview, record interview results.", "**กรรมการคณะ:** ดูผู้สมัครของหลักสูตรตัวเอง เปิดดู portfolio ให้คะแนนตาม rubric คัดเลือกเข้าสัมภาษณ์ และบันทึกผลสัมภาษณ์"),
        L("**Admissions office:** configure programmes, quotas and deadlines; export the list of passed applicants to the central TCAS system for confirmation; reports and statistics.", "**ฝ่ายรับเข้า:** ตั้งค่าหลักสูตร โควตา และกำหนดเวลา ส่งออกรายชื่อผู้ผ่านไปยังระบบ TCAS กลางเพื่อยืนยันสิทธิ์ ทำรายงานและสถิติ"),
        L("**System:** email/SMS notifications, virus scanning of uploads, an audit log of who viewed or changed what.", "**ระบบ:** แจ้งเตือนทางอีเมล/SMS, สแกนไวรัสไฟล์ที่อัปโหลด และ audit log ว่าใครดูหรือแก้อะไร"),
      ]},
      { h: L("2. Non-functional requirements", "2. Non-functional requirement") },
      { list: [
        L("**Extreme, predictable spikes:** most submissions arrive in the last day or hours before the deadline, and almost everyone checks results within minutes of the announcement. Off-season, traffic is near zero.", "**พีกที่สูงมากแต่คาดการณ์ได้:** ใบสมัครส่วนใหญ่มาในวันหรือชั่วโมงสุดท้ายก่อนปิดรับ และเกือบทุกคนเช็กผลภายในไม่กี่นาทีหลังประกาศ นอกฤดูกาล traffic แทบเป็นศูนย์"),
        L("**Availability during the window:** downtime near a deadline is unfair to applicants and becomes news. Target ≥ 99.9%, multi-AZ.", "**ความพร้อมใช้งานในช่วงเปิดรับ:** ระบบล่มใกล้เวลาปิดรับไม่ยุติธรรมกับผู้สมัครและกลายเป็นข่าว เป้าหมาย ≥ 99.9% แบบ multi-AZ"),
        L("**Durability and integrity:** a submitted portfolio or application must never be lost; submission times must be trustworthy (deadline disputes).", "**ความคงทนและความถูกต้อง:** portfolio หรือใบสมัครที่ส่งแล้วต้องไม่หาย เวลาส่งต้องเชื่อถือได้ (กรณีโต้แย้งเรื่องเวลาปิดรับ)"),
        L("**Privacy and security:** national ID numbers, grades, photos and addresses of minors are personal data under **PDPA**. Encrypt, restrict access by role, log access, and keep data in Thailand if required.", "**ความเป็นส่วนตัวและ security:** เลขบัตรประชาชน ผลการเรียน รูป และที่อยู่ของผู้เยาว์เป็นข้อมูลส่วนบุคคลตาม **PDPA** ต้องเข้ารหัส จำกัดการเข้าถึงตาม role บันทึกการเข้าถึง และเก็บข้อมูลในไทยหากจำเป็น"),
        L("**Fairness:** first come doesn't matter (it's not a ticket sale), so the system may queue work but must accept every on-time submission.", "**ความยุติธรรม:** มาก่อนไม่ได้เปรียบ (ไม่ใช่การขายตั๋ว) ระบบจึงเข้าคิวงานได้ แต่ต้องรับทุกใบสมัครที่ส่งทันเวลา"),
        L("**Cost:** a university budget; pay mainly for the few busy weeks.", "**ต้นทุน:** งบของมหาวิทยาลัย จ่ายหลักๆ แค่ช่วงไม่กี่สัปดาห์ที่ยุ่ง"),
      ]},
      { h: L("3. Load estimate (assumptions)", "3. ประมาณโหลด (สมมติฐาน)") },
      { code: `Applicants                     50,000
Portfolio size                 ≤ 10 MB  →  ~500 GB per year (+ thumbnails)
Submissions on the last day    ~40%  = 20,000, most in the last 3 hours
  → ~2 submissions/s average, assume 10× bursts  = ~20 uploads/s
Concurrent users near deadline ~10,000
Result announcement            ~50,000 people in ~10 minutes
  → ~80 requests/s average, peaks of several thousand req/s in the first minute
Committee members              ~500, steady during the review weeks`, lang: "text" },
      { h: L("4. Architecture", "4. สถาปัตยกรรม") },
      { code: `Applicants / committee
   │
Route 53 (DNS) ─► CloudFront (CDN) + AWS WAF (rate limits, bot rules)
   │                 │
   │                 └─► S3: web app (static SPA) + pre-generated result files
   ▼
Application Load Balancer (2+ AZs)
   ▼
API on ECS Fargate (auto-scaled, stateless, 2+ AZs)  ◄── Cognito (login, MFA for staff)
   │            │                    │                     │
   │            │                    │ pre-signed URL      │ enqueue
   ▼            ▼                    ▼                     ▼
Aurora PostgreSQL   ElastiCache    S3 "portfolios" bucket   SQS ─► Lambda workers
(Multi-AZ, applicants, (sessions,   (private, KMS-encrypted,       (virus scan, thumbnails,
 applications, scores,  hot reads)   versioning, lifecycle →         emails via SES,
 payments, audit)                    Glacier after the cycle)        TCAS export)
   │
Payment gateway (webhook) ─► API          CloudWatch alarms + logs, Secrets Manager, Backups`, lang: "text" },
      { h: L("5. Key decisions and trade-offs", "5. การตัดสินใจหลักและข้อแลกเปลี่ยน") },
      { list: [
        L("**Portfolios in S3, uploaded directly with pre-signed URLs.** The API only signs a short-lived upload URL; the browser sends the file straight to S3. App servers never carry 10 MB files, so 20 uploads/s costs them almost nothing, and S3's 11-nines durability across AZs meets 'never lose a portfolio'. *Why not EBS?* An EBS volume belongs to one instance in one AZ: it can't be shared by an auto-scaled fleet and is a single-AZ risk. *Why not instance store?* Files would vanish when a container or instance is replaced. *Why not EFS?* It works, but costs several times more per GB and adds nothing we need.", "**เก็บ portfolio ใน S3 และอัปโหลดตรงด้วย pre-signed URL** API แค่เซ็น URL อัปโหลดอายุสั้น แล้ว browser ส่งไฟล์ตรงไป S3 app server ไม่ต้องแบกไฟล์ 10 MB เลย 20 upload/s จึงแทบไม่มีภาระ และความคงทน 11 nines ข้าม AZ ของ S3 ตอบโจทย์ 'portfolio ห้ามหาย' *ทำไมไม่ใช้ EBS?* EBS volume เป็นของ instance เดียวใน AZ เดียว ใช้ร่วมกันใน fleet ที่ auto scale ไม่ได้และเสี่ยงระดับ AZ เดียว *ทำไมไม่ใช้ instance store?* ไฟล์จะหายเมื่อ container หรือ instance ถูกแทนที่ *ทำไมไม่ใช้ EFS?* ใช้ได้ แต่แพงกว่าหลายเท่าต่อ GB และไม่ได้ให้อะไรที่เราต้องการเพิ่ม"),
        L("**Aurora PostgreSQL (Multi-AZ) as the main database.** The data is relational (applicant → applications → programme → scores → payment) and needs transactions (an application and its payment must stay consistent), quotas, and ad-hoc reports for the admissions office. The write load (~20/s) is small for one primary. *Why not DynamoDB for everything?* Committees need flexible filtering, joins and reports; DynamoDB would force us to predict every query and to build reporting elsewhere.", "**Aurora PostgreSQL (Multi-AZ) เป็น database หลัก** ข้อมูลเป็นเชิงสัมพันธ์ (ผู้สมัคร → ใบสมัคร → หลักสูตร → คะแนน → การชำระเงิน) และต้องใช้ transaction (ใบสมัครกับการชำระเงินต้องสอดคล้องกัน), โควตา และรายงานแบบ ad-hoc ของฝ่ายรับเข้า โหลดการเขียน (~20/s) น้อยสำหรับ primary ตัวเดียว *ทำไมไม่ใช้ DynamoDB ทั้งหมด?* กรรมการต้องกรองแบบยืดหยุ่น, join และทำรายงาน DynamoDB จะบังคับให้เราเดาทุก query ล่วงหน้าและต้องสร้างระบบรายงานแยก"),
        L("**Result day: serve results from the edge, not the database.** When results are final, a job writes one small JSON per applicant to S3, named by a hash of (citizen ID + a secret), and CloudFront serves it; or the API reads from DynamoDB keyed by applicant ID. Either way, thousands of requests per second never touch Aurora. *Trade-off:* results become a copy that must be regenerated if a correction is made.", "**วันประกาศผล: ให้ผลจาก edge ไม่ใช่จาก database** เมื่อผลเป็นที่สิ้นสุด job หนึ่งเขียน JSON เล็กๆ ต่อผู้สมัครหนึ่งคนลง S3 ตั้งชื่อด้วย hash ของ (เลขบัตรประชาชน + secret) แล้วให้ CloudFront ส่ง หรือให้ API อ่านจาก DynamoDB โดยใช้ ID ผู้สมัครเป็น key ไม่ว่าแบบไหน request หลายพันต่อวินาทีจะไม่แตะ Aurora เลย *ข้อแลกเปลี่ยน:* ผลกลายเป็นสำเนาที่ต้องสร้างใหม่ถ้ามีการแก้ไข"),
        L("**Stateless API on ECS Fargate with auto scaling.** Containers start in tens of seconds and scale on CPU and request count; sessions live in ElastiCache/Cognito tokens so any task can serve any user. **Scheduled scaling** raises the minimum capacity before the deadline and the announcement, because reactive scaling alone lags a sudden spike. *Alternative:* Lambda + API Gateway scales even faster and costs nothing off-season, but needs RDS Proxy for database connections and has cold starts; both are defensible.", "**API แบบ stateless บน ECS Fargate พร้อม auto scaling** container เริ่มในหลักสิบวินาทีและขยายตาม CPU และจำนวน request session อยู่ใน ElastiCache/token ของ Cognito จึงให้ task ไหนก็บริการผู้ใช้คนไหนก็ได้ ใช้ **scheduled scaling** เพิ่มขนาดขั้นต่ำก่อนปิดรับและก่อนประกาศผล เพราะการขยายตามโหลดอย่างเดียวตามพีกที่มาฉับพลันไม่ทัน *ทางเลือก:* Lambda + API Gateway ขยายได้เร็วกว่าและไม่เสียเงินนอกฤดู แต่ต้องใช้ RDS Proxy สำหรับ connection ของ database และมี cold start ทั้งสองแบบอธิบายได้"),
        L("**SQS + Lambda for slow work.** Virus scans, thumbnails, confirmation emails and the TCAS export are queued. At the deadline, the queue grows instead of the website slowing down; workers catch up within minutes. Workers must be idempotent because SQS may deliver twice.", "**SQS + Lambda สำหรับงานที่ช้า** การสแกนไวรัส ภาพย่อ อีเมลยืนยัน และการส่งออกไป TCAS เข้าคิวไว้ ตอนปิดรับคิวจะยาวขึ้นแทนที่เว็บจะช้าลง และ worker ไล่ทันภายในไม่กี่นาที worker ต้อง idempotent เพราะ SQS อาจส่งซ้ำ"),
        L("**Deadline fairness.** The submission time is set by the server when the application row is committed, not by the client. The deadline check is in the API (and in the S3 pre-signed URL expiry). Uploads that started before the deadline are accepted if the final 'submit' commit is on time.", "**ความยุติธรรมของเวลาปิดรับ** เวลาส่งถูกกำหนดโดย server ตอน commit แถวของใบสมัคร ไม่ใช่โดย client การตรวจเวลาปิดรับอยู่ใน API (และในเวลาหมดอายุของ pre-signed URL ของ S3) การอัปโหลดที่เริ่มก่อนปิดรับจะได้รับ ถ้าการ commit 'ส่ง' ครั้งสุดท้ายทันเวลา"),
        L("**Security and PDPA.** Databases and workers in private subnets; S3 buckets private with Block Public Access and KMS encryption; TLS everywhere; staff use MFA and see only their programme (role-based access in the API); every portfolio view is written to the audit log; WAF rate-limits login and blocks bots. Choose a **Thailand region** (AWS Asia Pacific (Thailand) region, or a Thai provider) if data must stay in the country.", "**Security และ PDPA** database และ worker อยู่ใน subnet ส่วนตัว bucket S3 เป็นส่วนตัวพร้อม Block Public Access และเข้ารหัสด้วย KMS ใช้ TLS ทุกที่ เจ้าหน้าที่ใช้ MFA และเห็นแค่หลักสูตรของตัวเอง (สิทธิ์ตาม role ใน API) ทุกการเปิดดู portfolio ถูกบันทึกใน audit log และ WAF จำกัดอัตราการ login และบล็อก bot เลือก **region ในไทย** (AWS Asia Pacific (Thailand) region หรือผู้ให้บริการไทย) ถ้าข้อมูลต้องอยู่ในประเทศ"),
        L("**Cost.** Off-season: scale the API to a minimum (or zero with Lambda), stop or downsize Aurora (or use Aurora Serverless v2), move last year's portfolios to S3 Glacier with a lifecycle rule, and delete them when the retention period ends (PDPA: keep only as long as needed).", "**ต้นทุน** นอกฤดู: ลด API เหลือขั้นต่ำ (หรือศูนย์ถ้าใช้ Lambda), หยุดหรือลดขนาด Aurora (หรือใช้ Aurora Serverless v2), ย้าย portfolio ของปีก่อนไป S3 Glacier ด้วยกฎ lifecycle และลบเมื่อพ้นระยะเก็บรักษา (PDPA: เก็บเท่าที่จำเป็น)"),
      ]},
      { h: L("6. Walk through the bad moments", "6. ไล่ดูช่วงเวลาที่เลวร้าย") },
      { list: [
        L("**23:00–23:59 on deadline day:** CloudFront serves the static app; uploads go straight to S3; the API only handles small JSON requests and was pre-scaled; slow work waits in SQS. If load still exceeds capacity, a **virtual waiting room** admits users gradually rather than letting everyone time out, and the deadline can be extended for affected users using the server logs.", "**23:00–23:59 ของวันปิดรับ:** CloudFront ส่งแอป static, การอัปโหลดไปตรงที่ S3, API รับแค่ request JSON เล็กๆ และขยายไว้ล่วงหน้าแล้ว, งานที่ช้ารอใน SQS ถ้าโหลดยังเกินกำลัง **ห้องรอเสมือน** จะปล่อยผู้ใช้เข้าทีละส่วนแทนที่จะให้ทุกคน timeout และขยายเวลาให้ผู้ได้รับผลกระทบได้โดยใช้ log ของ server"),
        L("**One Availability Zone fails:** the load balancer stops sending traffic there, Fargate replaces tasks in the other AZ, Aurora fails over to its standby in about a minute, and S3/SQS/DynamoDB are multi-AZ already.", "**Availability Zone หนึ่งล่ม:** load balancer หยุดส่ง traffic ไปที่นั่น Fargate สร้าง task ใหม่ใน AZ อื่น Aurora failover ไปที่ standby ในประมาณหนึ่งนาที และ S3/SQS/DynamoDB เป็น multi-AZ อยู่แล้ว"),
        L("**Payment provider is slow or down:** the application is saved with status 'awaiting payment'; the payment webhook updates it later; a scheduled job reconciles with the provider. Nobody loses their application because a payment page timed out.", "**ผู้ให้บริการชำระเงินช้าหรือล่ม:** ใบสมัครถูกบันทึกด้วยสถานะ 'รอชำระเงิน' แล้ว webhook ของการชำระเงินอัปเดตทีหลัง และ job ตามเวลากระทบยอดกับผู้ให้บริการ ไม่มีใครเสียใบสมัครเพราะหน้าชำระเงิน timeout"),
        L("**Result announcement at 10:00:** results were pre-generated and pushed to S3/CloudFront before 10:00, and switched on by a feature flag; the database sees almost no extra load.", "**ประกาศผลตอน 10:00:** สร้างผลไว้ล่วงหน้าและส่งขึ้น S3/CloudFront ก่อน 10:00 แล้วเปิดด้วย feature flag database แทบไม่มีโหลดเพิ่ม"),
        L("**Someone deletes files by mistake / ransomware:** S3 versioning and Object Lock keep previous versions; Aurora has point-in-time restore; backups are copied to another account.", "**มีคนลบไฟล์โดยไม่ตั้งใจ / ransomware:** versioning และ Object Lock ของ S3 เก็บเวอร์ชันก่อนหน้า Aurora กู้คืน ณ เวลาใดก็ได้ และ backup ถูก copy ไปอีก account"),
      ]},
      { h: L("Where SDN and virtualization show up", "SDN และ virtualization อยู่ตรงไหน") },
      { p: L(
        "Tie the design back to the course: the VPC, subnets and security groups are **SDN** (the cloud's controller programs virtual switches on every host); Fargate tasks run as containers inside **microVMs** on the cloud's hypervisor; the load balancer is a **software network function** (NFV). Mentioning this link is an easy way to show you understand the theory parts too.",
        "เชื่อมการออกแบบกลับไปที่วิชา: VPC, subnet และ security group คือ **SDN** (controller ของ cloud โปรแกรม virtual switch บนทุก host), task ของ Fargate รันเป็น container ใน **microVM** บน hypervisor ของ cloud และ load balancer คือ **ฟังก์ชันเครือข่ายแบบซอฟต์แวร์** (NFV) การพูดถึงความเชื่อมโยงนี้เป็นวิธีง่ายๆ ที่แสดงว่าเข้าใจส่วนทฤษฎีด้วย",
      )},
      { summary: [
        L("Requirements: spiky deadline/announcement load, never lose submissions, PDPA, low off-season cost.", "requirement: โหลดพุ่งในวันปิดรับ/ประกาศผล, ใบสมัครห้ามหาย, PDPA, ต้นทุนนอกฤดูต่ำ"),
        L("CloudFront + S3 for the app; pre-signed uploads to S3; stateless API on Fargate (pre-scaled); Aurora Multi-AZ; SQS + Lambda workers.", "CloudFront + S3 สำหรับแอป, อัปโหลดตรงไป S3 ด้วย pre-signed URL, API แบบ stateless บน Fargate (ขยายล่วงหน้า), Aurora Multi-AZ, worker ด้วย SQS + Lambda"),
        L("Results served from S3/CloudFront or DynamoDB, never straight from the main DB.", "ส่งผลจาก S3/CloudFront หรือ DynamoDB ไม่ใช่จาก DB หลักโดยตรง"),
        L("Justify against alternatives: EBS/instance store vs S3, DynamoDB vs Aurora, Lambda vs Fargate.", "อธิบายเทียบกับทางเลือก: EBS/instance store กับ S3, DynamoDB กับ Aurora, Lambda กับ Fargate"),
      ]},
    ],
  },
  {
    title: L("Edge computing", "Edge computing"),
    blocks: [
      { p: L(
        "**Edge computing** moves computation and storage from a distant cloud data center to locations close to where data is produced or used: a base station, a factory gateway, a CDN point of presence, or the device itself. The cloud is still there, but it stops being the only place where work happens. This lesson covers why, the layers involved, the trade-offs, and a method for answering edge design problems.",
        "**Edge computing** ย้ายการประมวลผลและการเก็บข้อมูลจาก data center ของ cloud ที่อยู่ไกลไปไว้ใกล้ที่ที่ข้อมูลถูกสร้างหรือใช้: สถานีฐาน, gateway ในโรงงาน, point of presence ของ CDN หรือตัวอุปกรณ์เอง cloud ยังอยู่ แต่ไม่ใช่ที่เดียวที่ทำงานอีกต่อไป บทนี้สอนว่าทำไม มีชั้นอะไรบ้าง ข้อแลกเปลี่ยน และวิธีตอบโจทย์ออกแบบ edge",
      )},
      { h: L("Why not just use the cloud?", "ทำไมไม่ใช้แค่ cloud?") },
      { list: [
        L("**Latency:** a round trip to a far region takes tens to hundreds of milliseconds. Self-driving cars, AR/VR, industrial control and cloud gaming need single-digit milliseconds.", "**Latency:** การเดินทางไปกลับ region ที่ไกลใช้หลักสิบถึงหลักร้อยมิลลิวินาที รถขับเคลื่อนอัตโนมัติ AR/VR การควบคุมในอุตสาหกรรม และ cloud gaming ต้องการหลักหน่วยมิลลิวินาที"),
        L("**Bandwidth and cost:** 1,000 HD cameras streaming 24/7 to the cloud is expensive and may not fit the uplink. Process video locally and send only events or summaries.", "**Bandwidth และต้นทุน:** กล้อง HD 1,000 ตัวที่ส่ง stream ไป cloud ตลอด 24 ชั่วโมงแพงมากและ uplink อาจรับไม่ไหว ให้ประมวลผลวิดีโอในพื้นที่และส่งแค่ event หรือสรุป"),
        L("**Privacy and data residency:** raw data (faces, medical readings) can stay on-site; only anonymised results leave.", "**ความเป็นส่วนตัวและที่ตั้งข้อมูล:** ข้อมูลดิบ (ใบหน้า, ค่าทางการแพทย์) อยู่ในพื้นที่ได้ ส่งออกไปแค่ผลที่ทำให้ไม่ระบุตัวตนแล้ว"),
        L("**Autonomy:** the site keeps working when the internet link fails.", "**ทำงานได้เอง:** พื้นที่ยังทำงานต่อได้เมื่อ internet ขาด"),
      ]},
      { h: L("The layers", "ชั้นต่างๆ") },
      { code: `Cloud (region)        global view, big storage, model training, analytics, dashboards
   ▲  seconds, aggregated data
Fog / regional edge   telco MEC at a 5G site, CDN PoP, campus server room
   ▲  ~1–10 ms
Edge gateway          on-site server or gateway: filtering, inference, local control
   ▲  < 1 ms – few ms
Devices               sensors, cameras, phones, cars, PLCs`, lang: "text" },
      { list: [
        L("**MEC (Multi-access Edge Computing):** compute inside the mobile operator's network, next to 5G base stations. Examples: AWS Wavelength, Azure operator zones.", "**MEC (Multi-access Edge Computing):** compute ในเครือข่ายของผู้ให้บริการมือถือ ข้างสถานีฐาน 5G ตัวอย่าง: AWS Wavelength, Azure operator zone"),
        L("**CDN edge functions:** run small pieces of code at CDN locations (CloudFront Functions, Lambda@Edge, Cloudflare Workers) for redirects, auth checks, personalisation.", "**Edge function ของ CDN:** รันโค้ดชิ้นเล็กที่ตำแหน่งของ CDN (CloudFront Functions, Lambda@Edge, Cloudflare Workers) สำหรับ redirect, ตรวจ auth, ปรับเนื้อหาตามผู้ใช้"),
        L("**On-premises edge:** the cloud's software running in your building: AWS Outposts / IoT Greengrass, Azure IoT Edge, K3s (lightweight Kubernetes).", "**Edge ในสถานที่:** ซอฟต์แวร์ของ cloud ที่รันในอาคารของเรา: AWS Outposts / IoT Greengrass, Azure IoT Edge, K3s (Kubernetes แบบเบา)"),
      ]},
      { h: L("Trade-offs", "ข้อแลกเปลี่ยน") },
      { code: `                  Cloud                       Edge
Latency           tens–hundreds of ms         ~1–10 ms
Compute/storage   effectively unlimited       limited, fixed per site
Operations        one place, managed          many sites to deploy, update, secure
Physical security data-center grade           boxes in shops, poles, factories
Data              global, consistent view     partial, synced later (eventual)
Cost model        pay per use                 hardware per site + management
Failure mode      region outage (rare)        site/link failures (common, local)`, lang: "text" },
      { h: L("How SDN and virtualization help the edge", "SDN และ virtualization ช่วย edge อย่างไร") },
      { list: [
        L("**Containers / lightweight VMs** let the same application be deployed to hundreds of small sites and updated remotely.", "**Container / VM แบบเบา** ทำให้แอปเดียวกันถูก deploy ไปยังหลายร้อยพื้นที่เล็กๆ และอัปเดตจากระยะไกลได้"),
        L("**SDN** steers each flow to the nearest edge node or to the cloud according to latency needs, and reroutes when a site fails; **NFV** runs network functions (firewall, 5G core functions) on edge servers.", "**SDN** ส่งแต่ละ flow ไปยัง edge node ที่ใกล้ที่สุดหรือไป cloud ตามความต้องการด้าน latency และเปลี่ยนเส้นทางเมื่อพื้นที่หนึ่งล่ม ส่วน **NFV** รันฟังก์ชันเครือข่าย (firewall, ฟังก์ชันของ 5G core) บน server ที่ edge"),
        L("**Orchestration** (Kubernetes / K3s, AWS IoT Greengrass) decides which workload runs at which layer.", "**Orchestration** (Kubernetes / K3s, AWS IoT Greengrass) ตัดสินว่างานไหนรันที่ชั้นไหน"),
      ]},
      { h: L("Method for an edge design problem", "วิธีตอบโจทย์ออกแบบ edge") },
      { list: [
        L("**1. List the data sources and their rates** (e.g. 200 cameras × 4 Mbps = 800 Mbps).", "**1. ระบุแหล่งข้อมูลและอัตรา** (เช่น กล้อง 200 ตัว × 4 Mbps = 800 Mbps)"),
        L("**2. Mark each task by its latency need and data size:** real-time control or inference → edge; aggregation across sites → regional; training, long-term storage, dashboards → cloud.", "**2. ติดป้ายแต่ละงานตามความต้องการ latency และขนาดข้อมูล:** ควบคุมหรือ inference แบบ real-time → edge, รวมข้อมูลข้ามพื้นที่ → regional, train model, เก็บระยะยาว, dashboard → cloud"),
        L("**3. Compute what crosses each link** after edge filtering (e.g. 800 Mbps of video → a few kbps of events), and show it fits the uplink.", "**3. คำนวณสิ่งที่ข้ามแต่ละ link** หลังการกรองที่ edge (เช่น วิดีโอ 800 Mbps → event ไม่กี่ kbps) และแสดงว่าอยู่ใน uplink ได้"),
        L("**4. Plan for disconnection:** buffer locally, act locally, sync when the link returns.", "**4. วางแผนรับมือการขาดการเชื่อมต่อ:** buffer ในพื้นที่ ตัดสินใจในพื้นที่ แล้ว sync เมื่อ link กลับมา"),
        L("**5. Cover management and security:** remote updates, device identity and certificates, encryption, physical tampering.", "**5. ครอบคลุมการจัดการและ security:** อัปเดตจากระยะไกล, ตัวตนและ certificate ของอุปกรณ์, การเข้ารหัส, การงัดแงะทางกายภาพ"),
      ]},
      { h: L("Example: smart traffic cameras across Bangkok", "ตัวอย่าง: กล้องจราจรอัจฉริยะทั่วกรุงเทพฯ") },
      { p: L(
        "Each junction has 4 cameras and a small edge box with a GPU. The box runs a vehicle-detection model on every frame and adjusts the traffic lights locally within milliseconds; it would keep working if the network failed. It sends only counts, speeds and incident snapshots (a few KB per second) to a regional MEC node, which coordinates neighbouring junctions (green waves). The cloud stores history, shows the city dashboard, and retrains the model weekly, then pushes the new model back to every box as a container update. Raw video stays at the junction for 24 hours, which also helps privacy.",
        "ทุกแยกมีกล้อง 4 ตัวและกล่อง edge เล็กๆ ที่มี GPU กล่องรัน model ตรวจจับรถทุกเฟรมและปรับไฟจราจรในพื้นที่ภายในไม่กี่มิลลิวินาที และยังทำงานต่อได้ถ้าเครือข่ายล่ม มันส่งแค่จำนวน ความเร็ว และภาพเหตุการณ์ (ไม่กี่ KB ต่อวินาที) ไปที่ MEC node ระดับภูมิภาค ซึ่งประสานแยกข้างเคียง (green wave) cloud เก็บประวัติ แสดง dashboard ของเมือง และ train model ใหม่ทุกสัปดาห์ แล้วส่ง model ใหม่กลับไปทุกกล่องเป็นการอัปเดต container วิดีโอดิบอยู่ที่แยกนั้น 24 ชั่วโมง ซึ่งช่วยเรื่องความเป็นส่วนตัวด้วย",
      )},
      { warn: L(
        "The exam's edge problem comes from the last slide of your Edge Computing lecture, which isn't included here. Use this method on that exact problem, and check terms and numbers against the slide.",
        "โจทย์ edge ในข้อสอบมาจากสไลด์หน้าสุดท้ายของวิชา Edge Computing ซึ่งไม่ได้รวมอยู่ที่นี่ ให้ใช้วิธีนี้กับโจทย์นั้นจริงๆ และตรวจคำศัพท์กับตัวเลขกับสไลด์",
      )},
      { summary: [
        L("Edge = compute near the data, for latency, bandwidth, privacy and autonomy.", "edge = ประมวลผลใกล้ข้อมูล เพื่อ latency, bandwidth, ความเป็นส่วนตัว และการทำงานได้เอง"),
        L("Layers: device → edge gateway → fog/MEC/CDN → cloud; place each task by latency need and data size.", "ชั้น: อุปกรณ์ → edge gateway → fog/MEC/CDN → cloud วางแต่ละงานตาม latency และขนาดข้อมูล"),
        L("Trade-offs: limited resources, many sites to manage and secure, eventually consistent data.", "ข้อแลกเปลี่ยน: ทรัพยากรจำกัด, หลายพื้นที่ที่ต้องดูแลและป้องกัน, ข้อมูลแบบ eventually consistent"),
        L("Containers + SDN/NFV + orchestration make the edge manageable.", "container + SDN/NFV + orchestration ทำให้ edge จัดการได้"),
      ]},
    ],
  },
];
