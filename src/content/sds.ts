import { L, type Lesson, type Stack } from "./types";
import { cloudLessons } from "./guides/sds-cloud";
import { containerLessons } from "./guides/sds-containers";
import { opsLessons } from "./guides/sds-ops";

const PART2 = L("Second half: SDN, cloud & edge", "ครึ่งหลัง: SDN, cloud และ edge");
const inPart2 = (lessons: Lesson[]): Lesson[] => lessons.map((l) => ({ ...l, section: PART2 }));

export const sds: Stack = {
  id: "sds",
  name: "Software-Defined Systems",
  group: "course",
  lang: "bash",
  tagline: L("Docker, Compose, Terraform, Ansible, Kubernetes, microservices, SDN & cloud", "Docker, Compose, Terraform, Ansible, Kubernetes, microservice, SDN และ cloud"),
  blurb: L(
    "Course 2110415, Software-Defined Systems. The first half follows the lectures from the intro to microservices: what software-defined systems and DevOps are, how containers work (namespaces, cgroups, union file system), Docker commands, storage and networking, writing Dockerfiles, Docker Compose, Infrastructure as Code with Terraform and Ansible, Kubernetes (pods, deployments, services, ingress), and microservices with API gateways and service discovery. The second half is the Software-Defined Network unit, summarised from the lecture and the hands-on lab: why SDN separates control from forwarding, OpenFlow flow tables, the three planes and their APIs, controllers (Ryu, ONOS), P4, SDN in real networks, and the Mininet + ONOS assignment with REST flow rules. Also covers the rest of the exam: virtualization vs containers, SDN benefits in the cloud, how to design a cloud system (with a full TCAS1 admission-system answer), the trade-offs between EBS, instance store, S3, DynamoDB and other services, and edge computing.",
    "วิชา 2110415 Software-Defined Systems ครึ่งแรกตามสไลด์ตั้งแต่บทนำถึง microservice: software-defined system และ DevOps คืออะไร container ทำงานอย่างไร (namespace, cgroup, union file system) คำสั่ง storage และ networking ของ Docker การเขียน Dockerfile, Docker Compose, Infrastructure as Code ด้วย Terraform และ Ansible, Kubernetes (pod, deployment, service, ingress) และ microservice กับ API gateway และ service discovery ครึ่งหลังคือหัวข้อ Software-Defined Network สรุปจากสไลด์บรรยายและ hands-on lab: ทำไม SDN แยกการควบคุมออกจากการส่งต่อ, flow table ของ OpenFlow, สาม plane และ API, controller (Ryu, ONOS), P4, SDN ในเครือข่ายจริง และ assignment Mininet + ONOS ที่ตั้ง flow rule ผ่าน REST และครอบคลุมส่วนอื่นของข้อสอบ: virtualization เทียบกับ container, ประโยชน์ของ SDN ใน cloud, วิธีออกแบบระบบบน cloud (พร้อมคำตอบเต็มของระบบรับสมัคร TCAS1), ข้อแลกเปลี่ยนระหว่าง EBS, instance store, S3, DynamoDB และ service อื่น และ edge computing",
  ),
  lessons: [
    ...containerLessons,
    ...opsLessons,
    ...inPart2([
    {
      title: L("What SDN is and why it exists", "SDN คืออะไร และมีไว้ทำไม"),
      blocks: [
        { p: L(
          "In a traditional network, every router and switch is its own small computer. Each one runs its own routing protocol (such as OSPF), builds its own forwarding table, and is configured box by box. Extra jobs such as firewalls and load balancers are separate hardware boxes called **middleboxes**. Changing how the network behaves means logging into many devices, often from different vendors with different commands.",
          "ในเครือข่ายแบบดั้งเดิม router และ switch แต่ละตัวเป็นคอมพิวเตอร์เล็กๆ ของตัวเอง แต่ละตัวรัน routing protocol (เช่น OSPF) สร้างตาราง forwarding เอง และต้องตั้งค่าทีละเครื่อง งานเสริมอย่าง firewall และ load balancer เป็นกล่อง hardware แยกที่เรียกว่า **middlebox** การเปลี่ยนพฤติกรรมของเครือข่ายจึงต้อง login เข้าหลายเครื่อง ซึ่งมักเป็นคนละยี่ห้อและใช้คำสั่งต่างกัน",
        )},
        { h: L("The key idea: decouple control from forwarding", "แนวคิดหลัก: แยกการควบคุมออกจากการส่งต่อ") },
        { p: L(
          "Every network device does two different jobs. The **control plane** decides *where* traffic should go (computing routes, deciding policies). The **data plane** actually *moves* packets, port to port, very fast. In a traditional network both jobs live inside every box, so control is **distributed**.",
          "อุปกรณ์เครือข่ายทุกตัวทำงานสองอย่างที่ต่างกัน **control plane** ตัดสินว่า traffic ควรไป *ที่ไหน* (คำนวณเส้นทาง, ตัดสิน policy) ส่วน **data plane** เป็นตัว *ย้าย* packet จริงจาก port ไป port อย่างรวดเร็ว ในเครือข่ายแบบดั้งเดิม งานทั้งสองอยู่ในทุกกล่อง การควบคุมจึงเป็นแบบ **กระจาย (distributed)**",
        )},
        { p: L(
          "**Software-Defined Networking** pulls the control plane out of the switches into a central piece of software, the **SDN controller**. Switches become simple forwarding devices that follow rules the controller installs. Network behaviour is now defined by software: to change it, you change a program or call an API, not reconfigure every box.",
          "**Software-Defined Networking** ดึง control plane ออกจาก switch ไปไว้ในซอฟต์แวร์ส่วนกลางที่เรียกว่า **SDN controller** switch กลายเป็นอุปกรณ์ส่งต่อแบบง่ายที่ทำตามกฎที่ controller ติดตั้งให้ พฤติกรรมของเครือข่ายจึงถูกกำหนดด้วยซอฟต์แวร์ ถ้าจะเปลี่ยนก็แก้โปรแกรมหรือเรียก API ไม่ต้องตั้งค่าทุกกล่องใหม่",
        )},
        { code: `Traditional network                     Software-Defined Network
┌─────────────┐  ┌─────────────┐          ┌────────────────────┐
│ control     │  │ control     │          │   SDN controller   │  ← one logical brain
│ + data      │──│ + data      │          └─────┬──────┬───────┘
│ + firewall  │  │             │                │      │   (OpenFlow)
└─────────────┘  └─────────────┘          ┌─────┴──┐ ┌─┴──────┐
  every box decides for itself            │ data   │ │ data   │  ← switches only forward
                                          └────────┘ └────────┘`, lang: "text" },
        { h: L("What you gain", "สิ่งที่ได้") },
        { list: [
          L("**A global view.** The controller sees the whole topology, so it can compute better paths and balance load across the network, which per-box protocols can't do well.", "**มองเห็นทั้งระบบ** controller เห็น topology ทั้งหมด จึงคำนวณเส้นทางที่ดีกว่าและกระจายโหลดทั้งเครือข่ายได้ ซึ่ง protocol ที่ทำงานแยกแต่ละกล่องทำได้ไม่ดี"),
          L("**Programmability.** Firewalls, load balancing and monitoring become **applications** on the controller instead of separate middleboxes.", "**เขียนโปรแกรมได้** firewall, load balancing และ monitoring กลายเป็น **application** บน controller แทนที่จะเป็น middlebox แยก"),
          L("**Fast change and adaptation.** Policies can change in seconds, centrally, and react to traffic or failures automatically.", "**เปลี่ยนและปรับตัวได้เร็ว** policy เปลี่ยนได้ในไม่กี่วินาทีจากศูนย์กลาง และตอบสนองต่อ traffic หรือความล้มเหลวได้อัตโนมัติ"),
          L("**Vendor independence.** Any switch that speaks the standard protocol (OpenFlow) can be controlled the same way.", "**ไม่ผูกกับผู้ผลิต** switch ใดก็ตามที่พูด protocol มาตรฐาน (OpenFlow) ควบคุมได้ด้วยวิธีเดียวกัน"),
        ]},
        { warn: L(
          "The trade-off: the controller is now critical. If it fails or is overloaded, the network can't adapt, and it's an attractive target for attackers. Real deployments run **several controller instances** that share state (ONOS's distributed core, Ryu with ZooKeeper for HA).",
          "ข้อแลกเปลี่ยน: controller กลายเป็นจุดสำคัญ ถ้าล่มหรือรับโหลดไม่ไหว เครือข่ายจะปรับตัวไม่ได้ และยังเป็นเป้าที่น่าสนใจของผู้โจมตี ระบบจริงจึงรัน **controller หลาย instance** ที่แชร์ state กัน (distributed core ของ ONOS, Ryu ร่วมกับ ZooKeeper เพื่อ HA)",
        )},
        { h: L("Middleboxes (from the intro lecture)", "Middlebox (จากสไลด์บทนำ)") },
        { p: L(
          "RFC 3234 defines a **middlebox** as 'any intermediary box performing functions apart from the normal, standard functions of an IP router on the data path between a source host and destination host'. They are everywhere: **NAT** (homes, cellular, institutions), **firewalls and IDS** (companies, ISPs), **load balancers** (data centers, service providers), **caches** (CDNs, ISPs) and application-specific boxes.",
          "RFC 3234 นิยาม **middlebox** ว่า 'กล่องตัวกลางใดๆ ที่ทำหน้าที่นอกเหนือจากหน้าที่มาตรฐานปกติของ IP router บนเส้นทางข้อมูลระหว่าง host ต้นทางและปลายทาง' มีอยู่ทุกที่: **NAT** (บ้าน, เครือข่ายมือถือ, องค์กร), **firewall และ IDS** (บริษัท, ISP), **load balancer** (data center, ผู้ให้บริการ), **cache** (CDN, ISP) และกล่องเฉพาะทางของแต่ละแอป",
        )},
        { list: [
          L("They started as **proprietary closed hardware**.", "เริ่มต้นเป็น **hardware ปิดของผู้ผลิตแต่ละราย**"),
          L("The trend is toward **white-box hardware with open APIs**, programmable local actions via **match + action**, and innovation in **software**.", "แนวโน้มคือ **white-box hardware ที่มี API เปิด** สั่งงานในเครื่องได้ด้วย **match + action** และสร้างนวัตกรรมด้วย **ซอฟต์แวร์**"),
          L("**SDN** gives (logically) centralized control and configuration management; **NFV (network functions virtualization)** runs network functions as software on white-box networking, compute and storage.", "**SDN** ให้การควบคุมและจัดการ configuration แบบรวมศูนย์ (เชิงตรรกะ) ส่วน **NFV (network functions virtualization)** รันหน้าที่ของเครือข่ายเป็นซอฟต์แวร์บน white-box networking, compute และ storage"),
        ]},
        { h: L("The IP hourglass and where the intelligence lives", "IP hourglass และความฉลาดอยู่ที่ไหน") },
        { p: L(
          "The Internet's **thin waist** is IP: many protocols above it (HTTP, SMTP, QUIC, TCP, UDP…) and below it (Ethernet, WiFi, fiber, radio…), but **one network-layer protocol that every connected device must implement**. RFC 1958's three cornerstone beliefs: **simple connectivity**, **IP as the narrow waist**, and **intelligence and complexity at the network edge** (end to end, not hidden in the network). At 'middle age' the waist grew 'love handles': NAT, firewalls, caches and NFV now do work inside the network.",
          "**thin waist** ของ Internet คือ IP: มี protocol มากมายด้านบน (HTTP, SMTP, QUIC, TCP, UDP…) และด้านล่าง (Ethernet, WiFi, fiber, radio…) แต่มี **protocol ชั้น network ตัวเดียวที่ทุกอุปกรณ์ที่เชื่อมต่อต้องรองรับ** หลักสามข้อของ RFC 1958: **การเชื่อมต่อที่เรียบง่าย**, **IP เป็นเอวคอด** และ **ความฉลาดและความซับซ้อนอยู่ที่ขอบเครือข่าย** (end to end ไม่ได้ซ่อนในเครือข่าย) เมื่อถึง 'วัยกลางคน' เอวก็มี 'ไขมันส่วนเกิน': NAT, firewall, cache และ NFV ทำงานอยู่ในเครือข่าย",
        )},
        { code: `20th-century phone network   intelligence in the network switches
Internet (pre-2005)          intelligence at the edge (end hosts)
Internet (post-2005)         programmable network devices + massive
                             application infrastructure at the edge`, lang: "text" },
        { h: L("Per-router control vs SDN, and the four SDN characteristics", "การควบคุมรายเครื่องเทียบกับ SDN และคุณลักษณะสี่ข้อของ SDN") },
        { p: L(
          "Traditionally, routing-algorithm components run **in every router** and interact in the control plane to compute forwarding tables. With SDN, a **remote controller computes and installs** the tables. Why logically centralized? Easier management (fewer router misconfigurations, more flexible traffic flows); table-based forwarding (the OpenFlow API) lets you 'program' routers, and computing tables centrally is easier than via a distributed algorithm in every router; and an **open, non-proprietary control plane** lets innovation flourish. The lecture's analogy is the **mainframe → PC** shift: from vertically integrated, closed, slow-moving systems to horizontal layers with open interfaces and rapid innovation.",
          "แบบดั้งเดิม ส่วนประกอบของ routing algorithm รัน **ในทุก router** แล้วคุยกันใน control plane เพื่อคำนวณ forwarding table ส่วน SDN ใช้ **remote controller คำนวณและติดตั้ง** table ให้ ทำไมต้องรวมศูนย์เชิงตรรกะ? จัดการง่ายกว่า (ตั้งค่า router ผิดน้อยลง ปรับ traffic ได้ยืดหยุ่นกว่า), forwarding แบบตาราง (OpenFlow API) ทำให้ 'เขียนโปรแกรม' router ได้ และคำนวณตารางจากศูนย์กลางง่ายกว่าใช้ algorithm แบบกระจายในทุก router และ **control plane แบบเปิดไม่ผูกผู้ผลิต** ทำให้เกิดนวัตกรรม สไลด์เปรียบกับการเปลี่ยนจาก **mainframe → PC**: จากระบบปิดแนวตั้งที่พัฒนาช้า สู่ชั้นแนวนอนที่มี interface เปิดและพัฒนาเร็ว",
        )},
        { list: [
          L("1. **Generalized flow-based forwarding** (e.g. OpenFlow).", "1. **Forwarding แบบ flow ทั่วไป** (เช่น OpenFlow)"),
          L("2. **Separation of control plane and data plane.**", "2. **แยก control plane ออกจาก data plane**"),
          L("3. **Control-plane functions external** to the data-plane switches.", "3. **หน้าที่ของ control plane อยู่นอก** switch ของ data plane"),
          L("4. **Programmable control applications** (routing, access control, load balancing…).", "4. **Control application ที่เขียนโปรแกรมได้** (routing, access control, load balancing…)"),
        ]},
        { p: L(
          "Selected challenges: hardening the control plane into a dependable, reliable, performance-scalable, secure distributed system; meeting mission-specific needs (real-time, ultra-reliable, ultra-secure); scaling beyond a single AS. SDN is critical in **5G** cellular networks.",
          "ความท้าทายที่ยกมา: ทำให้ control plane เป็นระบบกระจายที่ไว้ใจได้ เสถียร ขยายได้ และปลอดภัย; ตอบโจทย์งานเฉพาะ (real-time, เสถียรสูงมาก, ปลอดภัยสูงมาก); ขยายเกินหนึ่ง AS และ SDN สำคัญมากในเครือข่ายมือถือ **5G**",
        )},
        { tip: L(
          "Thailand context from the lecture: AWS, Google Cloud and Microsoft have all announced data-center regions in Thailand. Large cloud data centers are exactly where SDN is used most.",
          "บริบทของไทยจากสไลด์: AWS, Google Cloud และ Microsoft ต่างประกาศเปิด data center region ในไทย data center ขนาดใหญ่ของ cloud คือที่ที่ใช้ SDN มากที่สุด",
        )},
        { summary: [
          L("Control plane decides where traffic goes; data plane moves packets.", "control plane ตัดสินว่า traffic ไปไหน ส่วน data plane ย้าย packet"),
          L("SDN moves control into a central controller; switches only forward according to installed rules.", "SDN ย้ายการควบคุมไปไว้ที่ controller ส่วนกลาง switch แค่ส่งต่อตามกฎที่ติดตั้งให้"),
          L("Gains: global view, programmability, middleboxes become apps, vendor independence.", "ได้: มองเห็นทั้งระบบ, เขียนโปรแกรมได้, middlebox กลายเป็น app, ไม่ผูกกับผู้ผลิต"),
          L("Risk: the controller is a critical point, so it runs as a distributed cluster.", "ความเสี่ยง: controller เป็นจุดสำคัญ จึงรันเป็น cluster แบบกระจาย"),
          L("Middlebox = in-path box doing more than IP routing (NAT, firewall/IDS, LB, cache); IP = the thin waist.", "middlebox = กล่องบนเส้นทางที่ทำมากกว่า IP routing (NAT, firewall/IDS, LB, cache), IP = thin waist"),
          L("Four SDN traits: flow-based forwarding, control/data separation, control external to switches, programmable control apps.", "SDN สี่ข้อ: forwarding แบบ flow, แยก control/data, control อยู่นอก switch, control app เขียนโปรแกรมได้"),
        ]},
      ],
    },
    {
      title: L("OpenFlow and the flow table", "OpenFlow และ flow table"),
      blocks: [
        { p: L(
          "**OpenFlow** is the standard protocol the controller uses to talk to switches. It's how the controller installs rules, and how switches report statistics and send it packets they don't know how to handle. An OpenFlow switch has an **OpenFlow client** that talks to the controller, and one or more **flow tables** that decide what happens to every packet.",
          "**OpenFlow** คือ protocol มาตรฐานที่ controller ใช้คุยกับ switch เป็นทางที่ controller ติดตั้งกฎ และเป็นทางที่ switch รายงานสถิติและส่ง packet ที่ไม่รู้จะจัดการอย่างไรไปให้ controller switch ที่รองรับ OpenFlow มี **OpenFlow client** ที่คุยกับ controller และมี **flow table** หนึ่งตัวขึ้นไปที่ตัดสินว่าจะทำอะไรกับทุก packet",
        )},
        { h: L("A flow entry: rule, action, statistics", "Flow entry: rule, action, statistics") },
        { p: L(
          "Each row of a flow table is a **flow entry** with three parts. Read it as: '**if** a packet matches this rule, **then** do these actions, and count it'.",
          "แต่ละแถวใน flow table คือ **flow entry** ที่มีสามส่วน อ่านว่า '**ถ้า** packet ตรงกับ rule นี้ **ให้** ทำ action เหล่านี้ และนับไว้'",
        )},
        { list: [
          L("**Rule (match):** which packets this entry applies to, based on header fields.", "**Rule (match):** entry นี้ใช้กับ packet ไหน โดยดูจาก field ใน header"),
          L("**Action:** what to do with matching packets.", "**Action:** ทำอะไรกับ packet ที่ตรง"),
          L("**Statistics:** packet and byte counters, plus how long the entry has existed. The controller reads these for monitoring.", "**Statistics:** ตัวนับ packet และ byte รวมถึงระยะเวลาที่ entry นี้อยู่มา controller อ่านค่าเหล่านี้ไปใช้ monitor"),
        ]},
        { h: L("Match fields", "Field ที่ใช้ match") },
        { p: L(
          "A rule can match on fields from several layers at once. Any field can be a wildcard (`*`), meaning 'don't care'. A **mask** says which fields (or which bits, as in an IP subnet) are actually compared.",
          "rule match ได้หลาย field จากหลาย layer พร้อมกัน field ใดก็ตามเป็น wildcard (`*`) ได้ ซึ่งแปลว่า 'ไม่สนใจ' ส่วน **mask** บอกว่า field ไหน (หรือ bit ไหน เช่นใน IP subnet) ที่ถูกเปรียบเทียบจริง",
        )},
        { code: `Switch port │ VLAN ID │ VLAN pcp │ MAC src │ MAC dst │ Eth type
IP src │ IP dst │ IP ToS │ IP proto │ L4 sport │ L4 dport

physical      layer 2 (Ethernet)                 layer 3 (IP)          layer 4 (TCP/UDP)`, lang: "text" },
        { p: L(
          "Two more settings on each entry matter a lot. **Priority** decides which entry wins when a packet matches several; the highest priority wins. **Timeouts** remove entries automatically: an **idle timeout** removes the entry after no packets match it for that long, and a **hard timeout** removes it after a fixed time no matter what.",
          "แต่ละ entry ยังมีค่าตั้งอีกสองอย่างที่สำคัญมาก **priority** ตัดสินว่า entry ไหนชนะเมื่อ packet ตรงหลายตัว ตัวที่ priority สูงสุดชนะ ส่วน **timeout** ลบ entry ให้อัตโนมัติ **idle timeout** ลบเมื่อไม่มี packet ตรงเลยนานเท่าที่กำหนด และ **hard timeout** ลบเมื่อครบเวลาที่กำหนดไม่ว่าอย่างไร",
        )},
        { h: L("Actions", "Action") },
        { list: [
          L("**Forward** to zero or more ports. Zero ports means drop; several ports means multicast.", "**Forward** ไปยัง port ตั้งแต่ 0 port ขึ้นไป ถ้า 0 port คือ drop ถ้าหลาย port คือ multicast"),
          L("**Encapsulate and send to the controller** (a *packet-in*), so the controller can decide.", "**ห่อแล้วส่งไปที่ controller** (เรียกว่า *packet-in*) ให้ controller ตัดสินใจ"),
          L("**Send to the normal processing pipeline**, i.e. let the switch behave like a traditional switch.", "**ส่งเข้า pipeline ปกติ** คือให้ switch ทำงานแบบ switch ดั้งเดิม"),
          L("**Modify fields** such as rewriting a MAC/IP address or a VLAN tag (used for NAT and tagging).", "**แก้ field** เช่น เขียน MAC/IP address หรือ VLAN tag ใหม่ (ใช้ทำ NAT และติด tag)"),
          L("Plus any extensions a vendor or you add.", "รวมถึง extension อื่นที่ผู้ผลิตหรือเราเพิ่มเข้าไป"),
        ]},
        { h: L("Three classic examples", "ตัวอย่างคลาสสิกสามแบบ") },
        { p: L(
          "The same flow-table format can express very different network services, just by choosing which fields to match.",
          "flow table รูปแบบเดียวกันแสดงบริการเครือข่ายที่ต่างกันมากได้ เพียงแค่เลือก field ที่จะ match",
        )},
        { code: `IP routing (destination-based forwarding, like OSPF's result)
  * * * * * * IPdst=5.6.7.8 * * *          → output port6

VLAN multicast (layer 2)
  * * MACdst=00:1f.. * VLAN=vlan1 * * * * * → output port6, port7, port9

Firewall (block SSH)
  * * * * * * * * * TCPdport=22            → drop`, lang: "text" },
        { tip: L(
          "What happens when no entry matches (a **table miss**)? Commonly the switch sends the packet to the controller (packet-in). The controller decides, then installs a new entry so the following packets of that flow are handled directly by the switch. This is called **reactive** forwarding. Installing rules in advance is **proactive**.",
          "ถ้าไม่มี entry ไหนตรงเลย (**table miss**) จะเกิดอะไรขึ้น? ส่วนใหญ่ switch จะส่ง packet ไปที่ controller (packet-in) controller ตัดสินใจแล้วติดตั้ง entry ใหม่ packet ถัดๆ ไปของ flow นั้น switch จึงจัดการเองได้ทันที เรียกว่า forwarding แบบ **reactive** ส่วนการติดตั้งกฎไว้ล่วงหน้าเรียกว่า **proactive**",
        )},
        { summary: [
          L("OpenFlow is the controller ↔ switch protocol.", "OpenFlow คือ protocol ระหว่าง controller กับ switch"),
          L("Flow entry = rule (match) + action + statistics, with a priority and idle/hard timeouts.", "flow entry = rule (match) + action + statistics พร้อม priority และ idle/hard timeout"),
          L("Matches can use port, L2, L3 and L4 fields, with wildcards and masks.", "match ใช้ field ระดับ port, L2, L3 และ L4 ได้ โดยมี wildcard และ mask"),
          L("Actions: forward (0 ports = drop), send to controller, normal pipeline, modify fields.", "action: forward (0 port = drop), ส่งไป controller, pipeline ปกติ, แก้ field"),
        ]},
      ],
    },
    {
      title: L("Planes, APIs and controllers", "Plane, API และ controller"),
      blocks: [
        { p: L(
          "In practice, an SDN system is described as **three planes** stacked on top of each other, connected by **APIs**. Knowing which API sits where is a very common exam question.",
          "ในทางปฏิบัติ ระบบ SDN ถูกอธิบายเป็น **สาม plane** ที่ซ้อนกัน เชื่อมกันด้วย **API** การรู้ว่า API ไหนอยู่ตรงไหนเป็นคำถามสอบที่พบบ่อยมาก",
        )},
        { code: `┌───────────── Application layer (Management plane) ─────────────┐
│ monitoring · virtualization · mobility · security · traffic    │
│ control · load balancing                                       │
└────────────────────────────┬───────────────────────────────────┘
                 Northbound API (REST, JSON, Frenetic…)
┌────────────────────────────┴───────────────────────────────────┐
│ Control layer (Control plane): POX, Floodlight, Ryu,           │
│ OpenDaylight, ONOS        ◄── East-West API ──►  other         │
│                           (AMQP, Raft, ZooKeeper)  controllers │
└────────────────────────────┬───────────────────────────────────┘
                 Southbound API (OpenFlow, POF, PCEP, ForCES…)
┌────────────────────────────┴───────────────────────────────────┐
│ Infrastructure layer (Data plane): physical devices, virtual   │
│ devices (Open vSwitch), access points                          │
└────────────────────────────────────────────────────────────────┘`, lang: "text" },
        { h: L("The three APIs", "API ทั้งสามแบบ") },
        { list: [
          L("**Northbound API:** between applications and the controller. Apps tell the controller *what* they want, usually over **REST/JSON**. In the lab you use ONOS's northbound REST API to add flow rules.", "**Northbound API:** อยู่ระหว่าง application กับ controller app บอก controller ว่าต้องการ *อะไร* ส่วนใหญ่ผ่าน **REST/JSON** ใน lab เราใช้ northbound REST API ของ ONOS เพื่อเพิ่ม flow rule"),
          L("**Southbound API:** between the controller and the switches. The controller programs the data plane, most commonly with **OpenFlow**.", "**Southbound API:** อยู่ระหว่าง controller กับ switch controller โปรแกรม data plane ส่วนใหญ่ด้วย **OpenFlow**"),
          L("**East-West API:** between controller instances, so a cluster can share state, elect a leader and survive failures. Examples: AMQP, Raft, ZooKeeper.", "**East-West API:** อยู่ระหว่าง instance ของ controller ให้ cluster แชร์ state, เลือก leader และอยู่รอดเมื่อมีตัวล่มได้ ตัวอย่างเช่น AMQP, Raft, ZooKeeper"),
        ]},
        { tip: L(
          "Memory trick: draw it like a map. **North** = up towards applications, **south** = down towards switches, **east-west** = sideways between controllers.",
          "วิธีจำ: วาดเหมือนแผนที่ **เหนือ** = ขึ้นไปหา application, **ใต้** = ลงไปหา switch, **ตะวันออก-ตะวันตก** = ด้านข้างระหว่าง controller",
        )},
        { h: L("Ryu", "Ryu") },
        { p: L(
          "**Ryu** is a Python SDN framework. It supports OpenFlow 1.0 (with Nicira extensions), 1.2 and 1.3, plus OF-Config 1.1 and other protocols (NETCONF, VRRP, xFlow, SNMP, OVSDB). It ships with built-in apps and libraries such as an L2 switch, topology discovery/viewer, OF REST and a firewall (samples are in `ryu/app`). It integrates with Open vSwitch, uses ZooKeeper for high availability, and works with IDS and OpenStack Quantum (now Neutron). It's easy to start with, but in the lecture it was noted as having more bugs.",
          "**Ryu** คือ SDN framework ที่เขียนด้วย Python รองรับ OpenFlow 1.0 (พร้อม Nicira extension), 1.2 และ 1.3 รวมถึง OF-Config 1.1 และ protocol อื่น (NETCONF, VRRP, xFlow, SNMP, OVSDB) มี app และ library ในตัว เช่น L2 switch, topology discovery/viewer, OF REST และ firewall (ตัวอย่างอยู่ใน `ryu/app`) ใช้ร่วมกับ Open vSwitch ใช้ ZooKeeper ทำ high availability และทำงานร่วมกับ IDS และ OpenStack Quantum (ปัจจุบันคือ Neutron) เริ่มใช้ง่าย แต่ในคาบเรียนบอกว่ามีบั๊กค่อนข้างเยอะ",
        )},
        { h: L("ONOS", "ONOS") },
        { p: L(
          "**ONOS** (Open Network Operating System) is the controller used in this course's lab. Its design has three layers, with a strong focus on running as a **distributed** cluster for reliability and scale.",
          "**ONOS** (Open Network Operating System) คือ controller ที่ใช้ใน lab ของวิชานี้ การออกแบบมีสามชั้น และเน้นการรันเป็น cluster แบบ **กระจาย** เพื่อความเชื่อถือได้และการขยายตัว",
        )},
        { list: [
          L("**Northbound abstractions:** the REST API and the **Intent framework**. An *intent* is a high-level request, 'connect host A to host B', saying **what** you want rather than **how**. ONOS works out the paths and rules itself.", "**Northbound abstraction:** REST API และ **Intent framework** โดย *intent* คือคำขอระดับสูง เช่น 'เชื่อม host A กับ host B' ซึ่งบอกว่าต้องการ **อะไร** ไม่ใช่ **อย่างไร** แล้ว ONOS หาเส้นทางและกฎให้เอง"),
          L("**Distributed core:** keeps the network state: hosts, devices, links, paths, topology, flow rules and statistics, replicated across instances.", "**Distributed core:** เก็บสถานะของเครือข่าย ได้แก่ host, device, link, path, topology, flow rule และ statistics โดย replicate ข้ามหลาย instance"),
          L("**Southbound abstractions:** device, link, host, flow and packet services, implemented over protocols such as OpenFlow, NETCONF and OVSDB.", "**Southbound abstraction:** บริการด้าน device, link, host, flow และ packet ที่ทำงานบน protocol อย่าง OpenFlow, NETCONF และ OVSDB"),
          L("Control apps are **separate from the controller core**, so you can enable or disable them (e.g. *OpenFlow Provider Suite*, *Reactive Forwarding*).", "control app **แยกจากแกนของ controller** จึงเปิดหรือปิดได้ (เช่น *OpenFlow Provider Suite*, *Reactive Forwarding*)"),
        ]},
        { p: L(
          "Other controllers on the slide: **POX** (Python, mainly for teaching), **Floodlight** (Java) and **OpenDaylight** (Java, large and modular, Linux Foundation).",
          "controller อื่นในสไลด์: **POX** (Python ใช้สอนเป็นหลัก), **Floodlight** (Java) และ **OpenDaylight** (Java ใหญ่และแยก module ได้ อยู่ภายใต้ Linux Foundation)",
        )},
        { summary: [
          L("Three planes: management (apps), control (controller), data (switches).", "สาม plane: management (app), control (controller), data (switch)"),
          L("Northbound = apps ↔ controller (REST); southbound = controller ↔ switches (OpenFlow); east-west = controller ↔ controller.", "northbound = app ↔ controller (REST), southbound = controller ↔ switch (OpenFlow), east-west = controller ↔ controller"),
          L("Ryu: Python, many protocols, ZooKeeper HA. ONOS: intents, distributed core, pluggable apps.", "Ryu: Python, รองรับหลาย protocol, HA ด้วย ZooKeeper · ONOS: intent, distributed core, app ที่เสียบเพิ่มได้"),
          L("An intent says what, not how.", "intent บอกว่าต้องการอะไร ไม่ใช่ทำอย่างไร"),
        ]},
      ],
    },
    {
      title: L("P4: programming the data plane", "P4: การเขียนโปรแกรม data plane"),
      blocks: [
        { p: L(
          "OpenFlow lets the controller fill in flow tables, but the *kinds* of fields a switch can match are fixed by the OpenFlow version and the hardware. To support a brand-new protocol header, you'd need a new standard and new switches. **P4** goes one level deeper: it lets you program **how the switch itself parses and processes packets**.",
          "OpenFlow ให้ controller เติม flow table ได้ แต่ *ชนิด* ของ field ที่ switch match ได้ถูกกำหนดตายตัวโดยเวอร์ชันของ OpenFlow และ hardware ถ้าจะรองรับ header ของ protocol ใหม่เอี่ยม ต้องรอมาตรฐานใหม่และ switch ใหม่ **P4** ลงลึกกว่านั้นอีกขั้น คือให้เราเขียนโปรแกรม **วิธีที่ตัว switch parse และประมวลผล packet** ได้เอง",
        )},
        { p: L(
          "**P4** stands for *Programming Protocol-independent Packet Processors*. It's a domain-specific language for network devices (switches, NICs, routers, filters). It was introduced in a 2014 ACM SIGCOMM CCR paper and is now managed by the Linux Foundation. The lecture describes it as an area that is still actively developing.",
          "**P4** ย่อมาจาก *Programming Protocol-independent Packet Processors* เป็นภาษาเฉพาะทางสำหรับอุปกรณ์เครือข่าย (switch, NIC, router, filter) เปิดตัวในบทความ ACM SIGCOMM CCR ปี 2014 และปัจจุบันอยู่ภายใต้ Linux Foundation ในคาบเรียนบอกว่าเป็นด้านที่ยังพัฒนาอยู่อย่างต่อเนื่อง",
        )},
        { h: L("Three goals", "เป้าหมายสามข้อ") },
        { list: [
          L("**Reconfigurability:** the controller can change how a switch processes packets after it's deployed.", "**Reconfigurability:** controller เปลี่ยนวิธีที่ switch ประมวลผล packet ได้หลังติดตั้งไปแล้ว"),
          L("**Protocol independence:** the switch isn't tied to specific protocols; you define the headers and how to parse them.", "**Protocol independence:** switch ไม่ผูกกับ protocol ใด protocol หนึ่ง เรากำหนด header และวิธี parse เอง"),
          L("**Target independence:** the same P4 program can be compiled for different hardware (CPUs, FPGAs, switch ASICs such as Intel Tofino, NVIDIA/Mellanox, AMD/Xilinx).", "**Target independence:** โปรแกรม P4 เดียวกัน compile ไปใช้กับ hardware ต่างกันได้ (CPU, FPGA, ASIC ของ switch เช่น Intel Tofino, NVIDIA/Mellanox, AMD/Xilinx)"),
        ]},
        { h: L("What P4 code looks like", "หน้าตาของโค้ด P4") },
        { p: L(
          "You declare **tables** with a **key** to match and a list of possible **actions**, then `apply` them in a control block. This routing table matches the IPv4 destination address by **longest prefix match** (`lpm`), and either drops or routes the packet.",
          "เราประกาศ **table** พร้อม **key** ที่จะ match และรายการ **action** ที่เป็นไปได้ แล้ว `apply` ใน control block ตาราง routing นี้ match IPv4 destination address แบบ **longest prefix match** (`lpm`) แล้ว drop หรือ route packet",
        )},
        { code: `control ingress() {
    table routing {
        key = { hdr.ipv4.dstAddr : lpm; }
        actions = { drop; route; }
        size = 2048;
    }
    apply {
        routing.apply();
    }
}`, lang: "text" },
        { h: L("The workflow", "ขั้นตอนการทำงาน") },
        { code: `P4 program (classifier → L2 forwarding / L3 routing → ACL)
        │
     P4 compiler ──────────────► prog.p4info  (the "control plane contract")
        │                              │
target-specific backend         P4Runtime client (controller)
        │                              │  p4runtime.proto API
  target binary  ──► target ◄── P4Runtime server + target driver`, lang: "text" },
        { p: L(
          "The compiler produces two things: a binary for the specific hardware target, and a `p4info` file describing the tables and actions. The controller uses **P4Runtime** (the southbound API for P4) to fill those tables at run time, much like OpenFlow fills flow tables.",
          "compiler สร้างผลลัพธ์สองอย่าง: binary สำหรับ hardware เป้าหมาย และไฟล์ `p4info` ที่อธิบาย table และ action ต่างๆ แล้ว controller ใช้ **P4Runtime** (southbound API ของ P4) เติมข้อมูลลง table เหล่านั้นตอน runtime คล้ายกับที่ OpenFlow เติม flow table",
        )},
        { tip: L(
          "One-line comparison: **OpenFlow** = programming *the contents* of a fixed table pipeline. **P4** = programming *the pipeline itself*.",
          "เปรียบเทียบในประโยคเดียว: **OpenFlow** = เขียนโปรแกรม *เนื้อหา* ของ pipeline ตารางที่ตายตัว ส่วน **P4** = เขียนโปรแกรม *ตัว pipeline เอง*",
        )},
        { summary: [
          L("P4 is a domain-specific language for how data-plane devices process packets.", "P4 คือภาษาเฉพาะทางสำหรับกำหนดวิธีที่อุปกรณ์ data plane ประมวลผล packet"),
          L("Goals: reconfigurability, protocol independence, target independence.", "เป้าหมาย: reconfigurability, protocol independence, target independence"),
          L("SIGCOMM CCR 2014, now under the Linux Foundation.", "เปิดตัวใน SIGCOMM CCR 2014 ปัจจุบันอยู่ภายใต้ Linux Foundation"),
          L("Compiler → target binary + p4info; the controller programs tables via P4Runtime.", "compiler → binary ของ target + p4info แล้ว controller โปรแกรม table ผ่าน P4Runtime"),
        ]},
      ],
    },
    {
      title: L("SDN in the real world", "SDN ในโลกจริง"),
      blocks: [
        { p: L(
          "SDN isn't only a research idea. The largest networks in the world run on it, and research networks across continents use it as shared testbeds. This lesson summarises the examples from the lecture.",
          "SDN ไม่ได้เป็นแค่แนวคิดในงานวิจัย เครือข่ายที่ใหญ่ที่สุดในโลกใช้มันจริง และเครือข่ายวิจัยข้ามทวีปใช้มันเป็น testbed ร่วมกัน บทนี้สรุปตัวอย่างจากสไลด์",
        )},
        { h: L("Google", "Google") },
        { p: L(
          "Google runs several networks, and SDN is at the heart of them. The pieces fit together like this:",
          "Google มีหลายเครือข่าย และ SDN เป็นหัวใจของทั้งหมด แต่ละส่วนเชื่อมกันแบบนี้:",
        )},
        { list: [
          L("**B2:** the public-facing network that connects to ISPs to serve end users.", "**B2:** เครือข่ายที่หันหน้าสู่ภายนอก เชื่อมกับ ISP เพื่อให้บริการผู้ใช้"),
          L("**B4:** Google's **SDN WAN** connecting its data centers. A global traffic-engineering controller drastically increased link utilisation (links can run close to full, instead of being kept mostly idle for safety).", "**B4:** **SDN WAN** ของ Google ที่เชื่อม data center ต่างๆ เข้าด้วยกัน controller ทำ traffic engineering ระดับโลกช่วยเพิ่มการใช้งาน link ได้มาก (link ทำงานใกล้เต็มได้ แทนที่จะต้องเว้นว่างไว้เผื่อ)"),
          L("**Jupiter (Jupiter Rising):** the hardware design of Google's data-center networks.", "**Jupiter (Jupiter Rising):** การออกแบบ hardware ของเครือข่ายใน data center ของ Google"),
          L("**BwE (Bandwidth Enforcer):** allocates bandwidth between services; a big part of traffic engineering.", "**BwE (Bandwidth Enforcer):** จัดสรร bandwidth ระหว่างบริการ เป็นส่วนสำคัญของ traffic engineering"),
          L("**Espresso:** SDN infrastructure deployed at the **edge of B2**, where Google peers with other networks.", "**Espresso:** infrastructure แบบ SDN ที่ติดตั้งไว้ที่ **ขอบของ B2** ซึ่งเป็นจุดที่ Google เชื่อมกับเครือข่ายอื่น"),
          L("**Orion:** Google's second-generation **SDN control plane**. It configures, manages and controls Jupiter, campus and B4 networks in real time. Orion apps sit on a northbound interface above the Orion Core (a Network Information Base plus flow, topology and config managers), which talks OpenFlow through an OpenFlow Front End to OpenFlow Agents on the switches.", "**Orion:** **SDN control plane** รุ่นที่สองของ Google ทำหน้าที่ตั้งค่า จัดการ และควบคุมเครือข่าย Jupiter, campus และ B4 แบบ real time โดย Orion app อยู่บน northbound interface เหนือ Orion Core (Network Information Base พร้อม flow, topology และ config manager) ซึ่งคุย OpenFlow ผ่าน OpenFlow Front End ไปยัง OpenFlow Agent บน switch"),
        ]},
        { h: L("Research and education networks", "เครือข่ายเพื่อการวิจัยและการศึกษา") },
        { list: [
          L("**OF@TEIN+ (Korea):** a Korean-led project building an SDN playground across Asian research networks on TEIN, with SmartX boxes at partner sites. Thailand joins through **ThaiREN**, with **Chulalongkorn** as a site; others include Vietnam, Malaysia, the Philippines, Taiwan, India and Pakistan.", "**OF@TEIN+ (เกาหลี):** โครงการที่เกาหลีเป็นผู้นำ สร้าง SDN playground ข้ามเครือข่ายวิจัยในเอเชียบน TEIN โดยมี SmartX box ที่แต่ละ site ไทยเข้าร่วมผ่าน **ThaiREN** โดยมี **จุฬาฯ** เป็น site หนึ่ง ประเทศอื่นได้แก่ เวียดนาม มาเลเซีย ฟิลิปปินส์ ไต้หวัน อินเดีย และปากีสถาน"),
          L("**GENI (US):** the Global Environment for Networking Innovation, a nationwide testbed of racks (InstaGENI, ExoGENI, OpenGENI) at campuses and regional networks.", "**GENI (สหรัฐฯ):** Global Environment for Networking Innovation เป็น testbed ทั่วประเทศที่มี rack (InstaGENI, ExoGENI, OpenGENI) ตั้งอยู่ตามมหาวิทยาลัยและเครือข่ายภูมิภาค"),
          L("**PlanetLab (US, Princeton):** an older global **overlay network** of nodes at universities (Stanford, MIT, CMU, Berkeley, Tokyo, Cambridge…), managed centrally by PlanetLab Central.", "**PlanetLab (สหรัฐฯ, Princeton):** **overlay network** ระดับโลกรุ่นเก่า มี node ตามมหาวิทยาลัย (Stanford, MIT, CMU, Berkeley, Tokyo, Cambridge…) บริหารจากศูนย์กลางโดย PlanetLab Central"),
          L("**GÉANT (EU):** the pan-European research and education backbone, with links ranging from 1–9 Gbps up to multiples of 100 Gbps, using fibre, spectrum, regional networks and leased capacity.", "**GÉANT (EU):** backbone เพื่อการวิจัยและการศึกษาทั่วยุโรป มี link ตั้งแต่ 1–9 Gbps ไปจนถึงหลายเท่าของ 100 Gbps ใช้ทั้ง fibre, spectrum, เครือข่ายภูมิภาค และ capacity ที่เช่า"),
        ]},
        { h: L("Hardware", "Hardware") },
        { p: L(
          "Many commercial switches support OpenFlow, so a controller can manage them: older models such as HP ProCurve 5400zl/6600, NEC IP8800, Brocade MLX and Pronto 3290, and SDN-focused ones such as Centec V580/V350 (OF 1.3–1.4), NoviSwitch 2122/21100 (OF 1.3–1.5) and the small Northbound Networks Zodiac GX/FX. In software, **Open vSwitch** is the standard virtual OpenFlow switch, and it's what Mininet uses.",
          "switch เชิงพาณิชย์จำนวนมากรองรับ OpenFlow controller จึงจัดการได้ เช่น รุ่นเก่าอย่าง HP ProCurve 5400zl/6600, NEC IP8800, Brocade MLX และ Pronto 3290 และรุ่นที่เน้น SDN อย่าง Centec V580/V350 (OF 1.3–1.4), NoviSwitch 2122/21100 (OF 1.3–1.5) และ Northbound Networks Zodiac GX/FX ขนาดเล็ก ฝั่งซอฟต์แวร์ **Open vSwitch** คือ OpenFlow switch เสมือนมาตรฐาน และเป็นตัวที่ Mininet ใช้",
        )},
        { summary: [
          L("Google: B2 (ISP-facing), B4 (SDN WAN), Jupiter (DC hardware), BwE (bandwidth), Espresso (B2 edge), Orion (control plane).", "Google: B2 (ต่อกับ ISP), B4 (SDN WAN), Jupiter (hardware ใน DC), BwE (bandwidth), Espresso (ขอบ B2), Orion (control plane)"),
          L("Testbeds: OF@TEIN+ (Asia, includes Chula), GENI and PlanetLab (US), GÉANT (EU).", "testbed: OF@TEIN+ (เอเชีย มีจุฬาฯ), GENI และ PlanetLab (สหรัฐฯ), GÉANT (EU)"),
          L("Open vSwitch is the standard software OpenFlow switch.", "Open vSwitch คือ OpenFlow switch แบบซอฟต์แวร์มาตรฐาน"),
        ]},
      ],
    },
    {
      title: L("Hands-on: Mininet and ONOS", "Hands-on: Mininet และ ONOS"),
      blocks: [
        { p: L(
          "The lab emulates a whole SDN on one virtual machine. **Mininet** creates hosts, switches and links. **ONOS** runs on the same machine as the controller, connected through `localhost`. In a real company, the controller might instead run in the cloud (for example on Amazon EC2) and control the company's switches remotely. The rules you write are the same either way.",
          "lab นี้จำลอง SDN ทั้งระบบบน virtual machine เครื่องเดียว **Mininet** สร้าง host, switch และ link ส่วน **ONOS** รันบนเครื่องเดียวกันในฐานะ controller เชื่อมกันผ่าน `localhost` ในบริษัทจริง controller อาจรันอยู่บน cloud (เช่น Amazon EC2) แล้วควบคุม switch ของบริษัทจากระยะไกล กฎที่เราเขียนก็เหมือนกันทั้งสองแบบ",
        )},
        { h: L("What Mininet is", "Mininet คืออะไร") },
        { p: L(
          "Mininet is a virtual testbed for SDN that runs on any laptop. It runs **real** Linux code (the real kernel and network stack, real tools like `ping` and `iperf`), so designs move to real hardware with little change. It's built from three pieces:",
          "Mininet คือ testbed เสมือนสำหรับ SDN ที่รันบน laptop ทั่วไปได้ มันรันโค้ด Linux **จริง** (kernel และ network stack จริง, เครื่องมือจริงอย่าง `ping` และ `iperf`) งานออกแบบจึงย้ายไปใช้กับ hardware จริงได้โดยแก้เพียงเล็กน้อย ประกอบด้วยสามส่วน:",
        )},
        { list: [
          L("**Isolated hosts:** ordinary processes moved into their own **network namespace**, so each 'host' has its own interfaces, ports and routing table.", "**Isolated host:** process ธรรมดาที่ถูกย้ายเข้าไปอยู่ใน **network namespace** ของตัวเอง 'host' แต่ละตัวจึงมี interface, port และ routing table เป็นของตัวเอง"),
          L("**Emulated links:** virtual Ethernet pairs, with Linux **Traffic Control (`tc`)** shaping each link to a configured rate (e.g. `bw=10` means 10 Mbps).", "**Emulated link:** คู่ virtual Ethernet โดยใช้ Linux **Traffic Control (`tc`)** จำกัดความเร็วของแต่ละ link ตามที่กำหนด (เช่น `bw=10` คือ 10 Mbps)"),
          L("**Emulated switches:** a Linux bridge or, as in this lab, **Open vSwitch** speaking OpenFlow.", "**Emulated switch:** Linux bridge หรือ **Open vSwitch** ที่พูด OpenFlow ได้ ซึ่งใช้ใน lab นี้"),
        ]},
        { h: L("Section 1: Start ONOS", "Section 1: เริ่ม ONOS") },
        { code: `cd /opt
sudo tar xzf onos-2.0.0.tar.gz               # unpack ONOS
sudo /opt/onos-2.0.0/bin/onos-service start  # start the controller (Ctrl+C to stop)`, lang: "bash" },
        { h: L("Section 2: Open the dashboard", "Section 2: เปิด dashboard") },
        { p: L(
          "Inside the VM, open `http://localhost:8181/onos/ui/login.html`. From your own computer, replace `localhost` with the VM's **host-only adapter** IP (find it with `ifconfig`); the lab suggests using a browser outside the VM. The default login is **onos / rocks**. Enable the apps the lab needs, such as **OpenFlow Provider Suite** and **Reactive Forwarding**.",
          "ภายใน VM ให้เปิด `http://localhost:8181/onos/ui/login.html` ถ้าเปิดจากเครื่องของเราเอง ให้แทน `localhost` ด้วย IP ของ **host-only adapter** ของ VM (ดูด้วย `ifconfig`) ซึ่ง lab แนะนำให้ใช้ browser นอก VM login เริ่มต้นคือ **onos / rocks** แล้วเปิด app ที่ lab ต้องใช้ เช่น **OpenFlow Provider Suite** และ **Reactive Forwarding**",
        )},
        { h: L("Section 3: The COST239 topology", "Section 3: Topology COST239") },
        { p: L(
          "COST239 is a European optical WAN with 11 cities (switches S1–S11). The provided Python file has switches only; you add two hosts at locations whose shortest path is **2 hops** apart. Then start Mininet with Open vSwitch speaking OpenFlow 1.4, 10 Mbps links, and the remote (ONOS) controller.",
          "COST239 คือ optical WAN ของยุโรปที่มี 11 เมือง (switch S1–S11) ไฟล์ Python ที่ให้มามีแค่ switch เราต้องเพิ่ม host สองตัวในตำแหน่งที่เส้นทางสั้นที่สุดห่างกัน **2 hop** แล้วเริ่ม Mininet ด้วย Open vSwitch ที่พูด OpenFlow 1.4, link 10 Mbps และ controller ภายนอก (ONOS)",
        )},
        { code: `cd ~/Desktop/
wget http://klab.cp.eng.chula.ac.th/cost239_topo.py

# inside the topology class, one host per location:
#   h1 = self.addHost('h1')
#   self.addLink(h1, s1)        # then add h2 the same way

sudo mn --custom cost239_topo.py --topo mytopo \\
  --switch ovs,protocols=OpenFlow14 --link tc,bw=10 --controller remote

mininet> h1 ping -c 5 h2        # all pings should succeed
mininet> exit
sudo mn -c                      # clean up before starting again`, lang: "bash" },
        { code: `S1  Copenhagen : S2 S3 S4 S7
S2  London     : S1 S3 S5 S8
S3  Amsterdam  : S1 S2 S4 S5 S6
S4  Berlin     : S1 S3 S7 S8 S10
S5  Brussels   : S2 S3 S6 S8 S11
S6  Luxembourg : S3 S5 S7 S9
S7  Prague     : S1 S4 S6 S9 S10
S8  Paris      : S2 S4 S5 S9 S11
S9  Zurich     : S6 S7 S8 S10 S11
S10 Vienna     : S4 S7 S9 S11
S11 Milan      : S5 S8 S9 S10
(25 links; ONOS shows 50 because it counts each direction)`, lang: "text", label: "COST239 neighbours (from the lecture figure)" },
        { tip: L(
          "Host icons are hidden by default in the ONOS topology view. Generate some traffic (a ping), then press **h** or the host button. Device IDs look like `of:0000000000000001`. The number is the datapath ID in **hexadecimal**, so S10 is `…000a` and S11 is `…000b`.",
          "icon ของ host ถูกซ่อนไว้ตั้งแต่แรกใน topology view ของ ONOS ให้สร้าง traffic ก่อน (เช่น ping) แล้วกด **h** หรือปุ่ม host ส่วน Device ID มีหน้าตาแบบ `of:0000000000000001` ตัวเลขคือ datapath ID ในรูป **เลขฐานสิบหก** S10 จึงเป็น `…000a` และ S11 เป็น `…000b`",
        )},
        { h: L("Section 4: Generate traffic with iPerf", "Section 4: สร้าง traffic ด้วย iPerf") },
        { p: L(
          "Open a terminal for each host with `xterm h1 h2`. The receiver runs an iPerf **server** (`-s`) and the sender a **client** (`-c`) pointing at the receiver's IP; `-i 1` prints a report every second and `-u` switches to UDP. With 10 Mbps links you should see about 9.5 Mbits/sec. Turn on the dashboard's traffic monitoring to see the path light up.",
          "เปิด terminal ของแต่ละ host ด้วย `xterm h1 h2` ฝั่งรับรัน iPerf แบบ **server** (`-s`) ฝั่งส่งรันแบบ **client** (`-c`) โดยชี้ไปที่ IP ของฝั่งรับ `-i 1` รายงานผลทุกวินาที และ `-u` เปลี่ยนเป็น UDP เมื่อ link เป็น 10 Mbps ควรได้ประมาณ 9.5 Mbits/sec และเปิด traffic monitoring ใน dashboard เพื่อดูเส้นทางที่ traffic วิ่ง",
        )},
        { code: `mininet> xterm h1 h2

# TCP
h2# iperf -s -i 1                    # receiver
h1# iperf -c 10.0.0.2 -i 1           # sender

# UDP
h2# iperf -s -u -i 1
h1# iperf -c 10.0.0.2 -u -i 1

# ifconfig      → check a host's IP
# iperf --help  → more options`, lang: "bash" },
        { p: L(
          "While exploring, find the answers the next section needs: each switch's **device ID**, the existing **flow rules** on a switch (Flow View), how many **ports** each switch has, and which **port number** connects to which neighbour.",
          "ระหว่างสำรวจ ให้หาคำตอบที่ section ถัดไปต้องใช้: **device ID** ของแต่ละ switch, **flow rule** ที่มีอยู่บน switch (Flow View), จำนวน **port** ของแต่ละ switch และ **หมายเลข port** ไหนเชื่อมกับเพื่อนบ้านตัวไหน",
        )},
        { summary: [
          L("Mininet = namespaced hosts + tc-shaped links + Open vSwitch switches, running real Linux code.", "Mininet = host ที่แยก namespace + link ที่จำกัดความเร็วด้วย tc + switch ที่เป็น Open vSwitch และรันโค้ด Linux จริง"),
          L("ONOS UI on port 8181, login onos/rocks; enable OpenFlow Provider Suite and Reactive Forwarding.", "UI ของ ONOS อยู่ที่ port 8181 login onos/rocks และเปิด OpenFlow Provider Suite กับ Reactive Forwarding"),
          L("`sudo mn --custom … --controller remote`; clean up with `sudo mn -c`.", "`sudo mn --custom … --controller remote` และ cleanup ด้วย `sudo mn -c`"),
          L("iPerf: `-s` server, `-c IP` client, `-u` UDP, `-i 1` per-second reports.", "iPerf: `-s` server, `-c IP` client, `-u` UDP, `-i 1` รายงานทุกวินาที"),
        ]},
      ],
    },
    {
      title: L("Flow rules with the ONOS REST API", "Flow rule ด้วย REST API ของ ONOS"),
      blocks: [
        { p: L(
          "In Section 5 you stop letting ONOS decide and write rules yourself, using its **northbound REST API**. The API docs (a Swagger page) are at `http://localhost:8181/onos/v1/docs/`, where you can also run requests directly. This assignment only uses the **flows** API.",
          "ใน Section 5 เราเลิกปล่อยให้ ONOS ตัดสินใจเองแล้วเขียนกฎเอง โดยใช้ **northbound REST API** ของมัน เอกสาร API (หน้า Swagger) อยู่ที่ `http://localhost:8181/onos/v1/docs/` และรัน request จากหน้านั้นได้เลย assignment นี้ใช้แค่ API **flows**",
        )},
        { h: L("The three calls you need", "สามคำสั่งที่ต้องใช้") },
        { code: `POST   /onos/v1/flows/{deviceId}            add a flow rule
GET    /onos/v1/flows/{deviceId}            list the rules on a switch (shows each flow's id)
DELETE /onos/v1/flows/{deviceId}/{flowId}   remove one rule`, lang: "text" },
        { code: `# the same calls with curl (user onos, password rocks)
curl -u onos:rocks http://localhost:8181/onos/v1/flows/of:0000000000000001

curl -u onos:rocks -X POST -H "Content-Type: application/json" \\
  -d @rule.json http://localhost:8181/onos/v1/flows/of:0000000000000001

curl -u onos:rocks -X DELETE \\
  http://localhost:8181/onos/v1/flows/of:0000000000000001/<flowId>`, lang: "bash" },
        { h: L("Anatomy of a rule", "โครงสร้างของกฎ") },
        { p: L(
          "A rule has settings at the top, a **treatment** (the action) and a **selector** (the match). This one says: on switch 1, TCP packets arriving on port 1 are sent out of port 3. Because flows go both ways, you usually need a mirror rule too (in on port 3, out on port 1).",
          "กฎมีค่าตั้งอยู่ด้านบน มี **treatment** (action) และ **selector** (match) กฎนี้บอกว่า: ที่ switch 1, packet TCP ที่เข้ามาทาง port 1 ให้ส่งออกทาง port 3 เพราะ flow วิ่งได้ทั้งสองทาง ส่วนใหญ่จึงต้องมีกฎกลับทางด้วย (เข้า port 3 ออก port 1)",
        )},
        { code: `{
  "priority": 101,                       // higher wins; must beat ONOS's default rules
  "timeout": 0,
  "isPermanent": true,                   // stays until you delete it
  "deviceId": "of:0000000000000001",
  "treatment": {                         // ACTION
    "instructions": [ { "type": "OUTPUT", "port": "3" } ]
  },
  "selector": {                          // MATCH
    "criteria": [
      { "type": "IN_PORT",  "port": "1" },
      { "type": "ETH_TYPE", "ethType": "0x0800" },   // IPv4
      { "type": "IP_PROTO", "protocol": 6 }          // TCP
    ]
  }
}`, lang: "js" },
        { h: L("Building rules layer by layer", "สร้างกฎทีละ layer") },
        { p: L(
          "Matches must be built in order, because each layer's fields only make sense once the layer below is known. To match on IP fields you must first say the frame is IPv4 (`ETH_TYPE = 0x0800`). To match TCP/UDP ports you must also say which IP protocol it is (`IP_PROTO`).",
          "match ต้องสร้างตามลำดับ เพราะ field ของแต่ละ layer มีความหมายก็ต่อเมื่อรู้ layer ข้างล่างแล้ว ถ้าจะ match field ของ IP ต้องบอกก่อนว่า frame เป็น IPv4 (`ETH_TYPE = 0x0800`) ถ้าจะ match port ของ TCP/UDP ต้องบอกด้วยว่าเป็น IP protocol อะไร (`IP_PROTO`)",
        )},
        { code: `Layer 2: IN_PORT + your L2 rule                     → ARP control, MAC filter, VLAN tag
Layer 3: IN_PORT + ETH_TYPE=0x0800 + your L3 rule   → IP/subnet control, ICMP control, NAT, static routing
Layer 4: … + IP_PROTO=6/17 + your L4 rule           → TCP/UDP control, port filter, port forwarding

Handy values
  ETH_TYPE  0x0800 IPv4 · 0x0806 ARP · 0x86DD IPv6
  IP_PROTO  1 ICMP · 6 TCP · 17 UDP
  Ports     22 SSH · 23 Telnet · 21 FTP · 80 HTTP · 443 HTTPS`, lang: "text" },
        { p: L(
          "Common criteria types in ONOS: `IN_PORT`, `ETH_SRC`, `ETH_DST`, `ETH_TYPE`, `VLAN_VID`, `IPV4_SRC`, `IPV4_DST` (with a prefix such as `10.0.0.1/32`), `IP_PROTO`, `TCP_SRC`, `TCP_DST`, `UDP_SRC`, `UDP_DST`, `ICMPV4_TYPE`. To **drop**, give an empty `instructions` list. Normal forwarding uses `OUTPUT` to a port number.",
          "criteria ที่ใช้บ่อยใน ONOS: `IN_PORT`, `ETH_SRC`, `ETH_DST`, `ETH_TYPE`, `VLAN_VID`, `IPV4_SRC`, `IPV4_DST` (ใส่ prefix เช่น `10.0.0.1/32`), `IP_PROTO`, `TCP_SRC`, `TCP_DST`, `UDP_SRC`, `UDP_DST`, `ICMPV4_TYPE` ถ้าจะ **drop** ให้ใส่ `instructions` เป็น list ว่าง ส่วนการส่งต่อปกติใช้ `OUTPUT` ไปยังหมายเลข port",
        )},
        { h: L("What about layer-5 (application) rules?", "แล้วกฎระดับ layer 5 (application) ล่ะ?") },
        { p: L(
          "The lab asks how to create rules for SSH, Telnet, FTP, Zoom, OpenVPN or TeamViewer. OpenFlow only matches up to **layer 4**, so it can't look inside the payload. For apps that use well-known ports (SSH 22, Telnet 23, FTP 21), you approximate with a **port-based L4 rule**. Apps like Zoom, OpenVPN or TeamViewer use many or changing ports and encryption, so you'd need **deep packet inspection**: send the traffic to the controller or to an inspection app/middlebox that identifies it, then install L3/L4 rules for the IPs and ports it finds. P4 can also parse custom headers directly in the switch.",
          "lab ถามว่าจะสร้างกฎสำหรับ SSH, Telnet, FTP, Zoom, OpenVPN หรือ TeamViewer อย่างไร OpenFlow match ได้ถึงแค่ **layer 4** จึงมองเข้าไปใน payload ไม่ได้ app ที่ใช้ port มาตรฐาน (SSH 22, Telnet 23, FTP 21) ประมาณได้ด้วย **กฎ L4 ตาม port** ส่วน app อย่าง Zoom, OpenVPN หรือ TeamViewer ใช้หลาย port หรือ port ที่เปลี่ยนไปเรื่อยๆ และมีการเข้ารหัส จึงต้องใช้ **deep packet inspection**: ส่ง traffic ไปที่ controller หรือ app/middlebox ที่ตรวจและระบุว่าเป็น app อะไร แล้วติดตั้งกฎ L3/L4 สำหรับ IP และ port ที่เจอ นอกจากนี้ P4 ยัง parse header ที่กำหนดเองได้โดยตรงใน switch",
        )},
        { h: L("Workflows", "ขั้นตอนการทำงาน") },
        { list: [
          L("**Add:** design the rule → compose the JSON → `POST /flows/{deviceId}`.", "**เพิ่ม:** ออกแบบกฎ → เขียน JSON → `POST /flows/{deviceId}`"),
          L("**Verify:** find the device ID → `GET /flows/{deviceId}` (or check the Flow View page) → test with `ping`/`iperf`.", "**ตรวจสอบ:** หา device ID → `GET /flows/{deviceId}` (หรือดูหน้า Flow View) → ทดสอบด้วย `ping`/`iperf`"),
          L("**Delete:** find the device ID → find the flow ID in the GET response body → `DELETE /flows/{deviceId}/{flowId}`.", "**ลบ:** หา device ID → หา flow ID จาก response body ของ GET → `DELETE /flows/{deviceId}/{flowId}`"),
        ]},
        { warn: L(
          "Use a priority higher than the rules ONOS installs (Reactive Forwarding's rules are low, around 10; ONOS's own ARP/LLDP rules are 40000). Remember that your rule's ports are the **switch's** port numbers, not host numbers; check them in the dashboard first. Also remember ARP: if you block or reroute only IPv4, ping still needs ARP (`0x0806`) to work.",
          "ให้ใช้ priority สูงกว่ากฎที่ ONOS ติดตั้งเอง (กฎของ Reactive Forwarding ต่ำ ประมาณ 10 ส่วนกฎ ARP/LLDP ของ ONOS เองอยู่ที่ 40000) และจำไว้ว่า port ในกฎคือหมายเลข port ของ **switch** ไม่ใช่หมายเลขของ host ให้เช็กใน dashboard ก่อน และอย่าลืม ARP: ถ้า block หรือเปลี่ยนเส้นทางแค่ IPv4 การ ping ยังต้องใช้ ARP (`0x0806`) ด้วย",
        )},
        { summary: [
          L("Docs at `:8181/onos/v1/docs/`; use POST/GET/DELETE on `/flows/{deviceId}`.", "เอกสารอยู่ที่ `:8181/onos/v1/docs/` และใช้ POST/GET/DELETE บน `/flows/{deviceId}`"),
          L("A rule = priority + isPermanent + deviceId + treatment (action) + selector (match).", "กฎ = priority + isPermanent + deviceId + treatment (action) + selector (match)"),
          L("Build matches in order: IN_PORT → ETH_TYPE 0x0800 → IP_PROTO (1/6/17) → ports.", "สร้าง match ตามลำดับ: IN_PORT → ETH_TYPE 0x0800 → IP_PROTO (1/6/17) → port"),
          L("Empty instructions = drop. OpenFlow stops at L4, so L5 apps need port heuristics or DPI.", "instructions ว่าง = drop และ OpenFlow หยุดที่ L4 app ระดับ L5 จึงต้องเดาจาก port หรือใช้ DPI"),
        ]},
      ],
    },
    {
      title: L("Solving the three network problems", "แก้ปัญหาเครือข่ายสามแบบ"),
      blocks: [
        { p: L(
          "The final part of the assignment gives you three scenarios on the COST239 backbone: a **link failure**, **high demand for UDP traffic**, and a **DDoS attack**. You answer match+action questions for each on MCV, and implement **scenario 3 (DDoS) only** through the ONOS REST API, with screenshots of the Flow View for every related switch. The exact questions are on MCV; this lesson gives you the reasoning to answer any version of them.",
          "ส่วนสุดท้ายของ assignment ให้สามสถานการณ์บน backbone COST239: **link ล่ม**, **ความต้องการ UDP สูง** และ **การโจมตี DDoS** ต้องตอบคำถาม match+action ของแต่ละข้อบน MCV และ implement **เฉพาะ scenario 3 (DDoS)** ผ่าน REST API ของ ONOS พร้อม screenshot ของ Flow View ทุก switch ที่เกี่ยวข้อง คำถามจริงอยู่บน MCV บทนี้ให้วิธีคิดที่ใช้ตอบได้ทุกแบบ",
        )},
        { h: L("A method for every scenario", "วิธีคิดที่ใช้ได้ทุกสถานการณ์") },
        { list: [
          L("**1. Find the path.** Using the neighbour list, find the shortest path(s) between the two locations, and the alternatives if a link is excluded.", "**1. หาเส้นทาง** ใช้รายชื่อเพื่อนบ้าน หาเส้นทางที่สั้นที่สุดระหว่างสองตำแหน่ง และเส้นทางสำรองเมื่อตัด link ใด link หนึ่งออก"),
          L("**2. Find the ports.** On each switch along the path, note the **in port** (from the previous hop) and **out port** (to the next hop), from the dashboard or the numbered figure.", "**2. หา port** ในแต่ละ switch บนเส้นทาง จด **port ขาเข้า** (จาก hop ก่อนหน้า) และ **port ขาออก** (ไป hop ถัดไป) จาก dashboard หรือรูปที่มีหมายเลข port"),
          L("**3. Choose the match.** As narrow as the problem requires: in-port only, plus IPv4, plus protocol (UDP = 17), plus source/destination IP.", "**3. เลือก match** ให้แคบเท่าที่โจทย์ต้องการ: แค่ in-port, เพิ่ม IPv4, เพิ่ม protocol (UDP = 17), เพิ่ม IP ต้นทาง/ปลายทาง"),
          L("**4. Choose the action:** output to a port, or drop.", "**4. เลือก action:** output ไปยัง port หรือ drop"),
          L("**5. Remember both directions,** and every switch on the path, not just the first.", "**5. จำไว้ว่าต้องทำทั้งสองทิศทาง** และทุก switch บนเส้นทาง ไม่ใช่แค่ตัวแรก"),
        ]},
        { h: L("Scenario 1: Link failure", "Scenario 1: Link ล่ม") },
        { p: L(
          "A physical link has a problem (high latency or loss), so traffic must **avoid it** while still using a shortest path that doesn't break other shortest paths. Reroute: at the switch before the bad link, match the affected traffic (often just by in-port) and output to the port toward an **alternative shortest path**; add matching rules on each switch of the new path, and the reverse direction too. Example: London (S2) and Luxembourg (S6) are 2 hops apart via Amsterdam (S3) or Brussels (S5). If S3–S6 is bad, use S2→S5→S6, which is still 2 hops.",
          "link จริงเส้นหนึ่งมีปัญหา (latency สูงหรือ packet หาย) traffic จึงต้อง **เลี่ยง** link นั้น แต่ยังต้องใช้เส้นทางที่สั้นที่สุดที่ไม่ทำให้เส้นทางสั้นที่สุดอื่นเสีย วิธีคือเปลี่ยนเส้นทาง: ที่ switch ก่อนถึง link ที่เสีย ให้ match traffic ที่ได้รับผลกระทบ (ส่วนใหญ่แค่ in-port) แล้ว output ไปยัง port ที่ไปทาง **เส้นทางสั้นที่สุดเส้นอื่น** และเพิ่มกฎให้ทุก switch บนเส้นทางใหม่ รวมถึงทิศกลับด้วย ตัวอย่าง: London (S2) กับ Luxembourg (S6) ห่างกัน 2 hop ผ่าน Amsterdam (S3) หรือ Brussels (S5) ถ้า S3–S6 มีปัญหา ให้ใช้ S2→S5→S6 ซึ่งยังเป็น 2 hop",
        )},
        { h: L("Scenario 2: High demand for UDP", "Scenario 2: ความต้องการ UDP สูง") },
        { p: L(
          "This is **traffic engineering**: split traffic by type so UDP (streaming, VoIP) doesn't fight TCP on the same links. Match `ETH_TYPE=0x0800` + `IP_PROTO=17` and send it along a **different path** from TCP (or vice versa), using higher priority than the default forwarding rules. Matching on protocol, not just in-port, is the key difference from scenario 1.",
          "นี่คือ **traffic engineering**: แยก traffic ตามชนิด เพื่อไม่ให้ UDP (streaming, VoIP) แย่ง link เดียวกับ TCP ให้ match `ETH_TYPE=0x0800` + `IP_PROTO=17` แล้วส่งไปตาม **เส้นทางอื่น** ที่ต่างจาก TCP (หรือกลับกัน) โดยใช้ priority สูงกว่ากฎ forwarding เริ่มต้น การ match ด้วย protocol ไม่ใช่แค่ in-port คือความต่างสำคัญจาก scenario 1",
        )},
        { h: L("Scenario 3: DDoS attack (the one you implement)", "Scenario 3: การโจมตี DDoS (ข้อที่ต้อง implement)") },
        { p: L(
          "Attack traffic is flooding a victim. Mitigate by **dropping it as close to its source as possible**, at the ingress switch where the attacker's host connects, so it never uses backbone bandwidth. Match the attacker precisely (in-port and/or `IPV4_SRC`, optionally the protocol, e.g. ICMP or UDP flood) with an **empty instruction list** and a high priority. Don't block too broadly: legitimate hosts must still reach the victim. Then verify with `ping` that the attacker fails and normal hosts still succeed, and screenshot each related switch's Flow View.",
          "traffic โจมตีถาโถมใส่เป้าหมาย วิธีบรรเทาคือ **drop ให้ใกล้ต้นทางที่สุด** ที่ switch ขาเข้าที่ host ของผู้โจมตีเชื่อมอยู่ จะได้ไม่กิน bandwidth ของ backbone เลย ให้ match ผู้โจมตีให้แม่นยำ (in-port และ/หรือ `IPV4_SRC` อาจเพิ่ม protocol เช่น ICMP หรือ UDP flood) พร้อม **instruction ว่าง** และ priority สูง อย่า block กว้างเกินไป host ปกติยังต้องเข้าถึงเป้าหมายได้ จากนั้นตรวจด้วย `ping` ว่าผู้โจมตีส่งไม่ผ่านแต่ host ปกติยังผ่าน แล้ว screenshot Flow View ของทุก switch ที่เกี่ยวข้อง",
        )},
        { code: `{
  "priority": 50000,
  "timeout": 0,
  "isPermanent": true,
  "deviceId": "of:0000000000000005",
  "treatment": { "instructions": [] },               // empty = DROP
  "selector": {
    "criteria": [
      { "type": "ETH_TYPE", "ethType": "0x0800" },
      { "type": "IPV4_SRC", "ip": "10.0.0.5/32" }    // the attacker
    ]
  }
}`, lang: "js", label: "Example DDoS drop rule (adapt the switch and IP to your scenario)" },
        { tip: L(
          "The network address in the assignment is `10.0.0.0/8`, and Mininet gives hosts `10.0.0.1`, `10.0.0.2`… in the order you add them. Add exactly the hosts each scenario needs, at the switches it names, before writing rules.",
          "network address ใน assignment คือ `10.0.0.0/8` และ Mininet ให้ host เป็น `10.0.0.1`, `10.0.0.2`… ตามลำดับที่เพิ่ม ให้เพิ่ม host ให้ตรงกับที่แต่ละ scenario ต้องการ ที่ switch ที่โจทย์ระบุ ก่อนเริ่มเขียนกฎ",
        )},
        { summary: [
          L("Method: path → ports per switch → match → action → both directions, every switch.", "วิธีคิด: เส้นทาง → port ของแต่ละ switch → match → action → ทั้งสองทิศทาง ทุก switch"),
          L("Link failure: reroute around the link via another shortest path.", "link ล่ม: เปลี่ยนเส้นทางเลี่ยง link นั้นไปใช้เส้นทางสั้นที่สุดเส้นอื่น"),
          L("UDP demand: match IP_PROTO 17 and send it on a separate path.", "UDP สูง: match IP_PROTO 17 แล้วส่งไปเส้นทางแยก"),
          L("DDoS: drop the attacker's traffic at its ingress switch with empty instructions and high priority; verify with ping.", "DDoS: drop traffic ของผู้โจมตีที่ switch ขาเข้าด้วย instruction ว่างและ priority สูง แล้วตรวจด้วย ping"),
        ]},
      ],
    },
    ...cloudLessons,
    ]),
  ],
  quiz: [
    // First half: containers, DevOps & orchestration
    { type: "mcq", q: L("Which is NOT one of DevOps' four fundamental principles?", "ข้อไหน **ไม่ใช่** หลักพื้นฐานสี่ข้อของ DevOps?"),
      options: [L("Collaboration", "Collaboration"), L("Infrastructure as code", "Infrastructure as code"), L("Automation", "Automation"), L("Waterfall planning", "Waterfall planning")], answer: 3,
      explain: L("The four are collaboration, IaC, automation and monitoring.", "สี่ข้อคือ collaboration, IaC, automation และ monitoring") },
    { type: "mcq", q: L("Continuous delivery differs from continuous deployment because…", "continuous delivery ต่างจาก continuous deployment เพราะ…"),
      options: [L("Delivery has no automated tests", "delivery ไม่มี automated test"), L("Delivery needs a manual approval to release to production", "delivery ต้องมีคนอนุมัติก่อนขึ้น production"), L("Deployment never reaches production", "deployment ไม่ถึง production"), L("They are the same", "เหมือนกัน")], answer: 1,
      explain: L("Delivery automates up to staging; deployment goes all the way to production automatically.", "delivery ทำอัตโนมัติถึง staging ส่วน deployment ไปถึง production อัตโนมัติ") },
    { type: "mcq", q: L("Which Linux feature limits how much CPU and memory a container may use?", "ฟีเจอร์ไหนของ Linux จำกัด CPU และ memory ที่ container ใช้ได้?"),
      options: [L("Namespaces", "Namespace"), L("Control groups (cgroups)", "Control group (cgroup)"), L("Union file system", "Union file system"), L("chroot", "chroot")], answer: 1,
      explain: L("cgroups limit resources; namespaces isolate what a process can see.", "cgroup จำกัดทรัพยากร ส่วน namespace แยกสิ่งที่ process มองเห็น") },
    { type: "mcq", q: L("Which namespace gives a container its own hostname?", "namespace ไหนทำให้ container มี hostname ของตัวเอง?"),
      options: ["PID", "Mount", "UTS", "IPC"], answer: 2,
      explain: L("UTS = hostname and domain name. PID = process list, mount = file system view, IPC = shared memory etc.", "UTS = hostname และ domain name ส่วน PID = รายการ process, mount = มุมมอง file system, IPC = shared memory ฯลฯ") },
    { type: "mcq", q: L("A container edits a file that lives in a read-only image layer. What happens?", "container แก้ไฟล์ที่อยู่ใน layer ของ image แบบ read-only จะเกิดอะไรขึ้น?"),
      options: [L("The edit fails", "แก้ไม่ได้"), L("The image layer is changed for every container", "layer ของ image เปลี่ยนสำหรับทุก container"), L("The file is copied up to the container's writable layer, then changed", "ไฟล์ถูก copy ขึ้นไปที่ writable layer ของ container แล้วจึงแก้"), L("Docker builds a new image automatically", "Docker build image ใหม่ให้อัตโนมัติ")], answer: 2,
      explain: L("Copy-on-write: the original stays intact in the shared lower layer.", "copy-on-write: ต้นฉบับใน layer ล่างที่แชร์กันยังเหมือนเดิม") },
    { type: "mcq", q: L("`docker exec web bash` versus `docker run ubuntu bash`:", "`docker exec web bash` เทียบกับ `docker run ubuntu bash`:"),
      options: [L("Both create a new container", "ทั้งคู่สร้าง container ใหม่"), L("exec starts a new process inside the existing container; run creates a new container", "exec เริ่ม process ใหม่ใน container เดิม ส่วน run สร้าง container ใหม่"), L("exec restarts the container", "exec restart container"), L("run joins an existing container's namespaces", "run เข้าร่วม namespace ของ container ที่มีอยู่")], answer: 1,
      explain: L("exec joins the container's namespaces and cgroup; run makes new ones.", "exec เข้าร่วม namespace และ cgroup ของ container ส่วน run สร้างชุดใหม่") },
    { type: "mcq", q: L("Two containers are on the default bridge network. `curl nginx` from one to the other fails. Why?", "container สองตัวอยู่บน default bridge `curl nginx` จากตัวหนึ่งไปอีกตัวล้มเหลว เพราะอะไร?"),
      options: [L("nginx isn't published with -p", "nginx ไม่ได้ publish ด้วย -p"), L("The default bridge has no built-in DNS; use a user-defined network", "default bridge ไม่มี DNS ในตัว ต้องใช้ user-defined network"), L("Containers can never talk to each other", "container คุยกันไม่ได้เลย"), L("curl isn't allowed in containers", "ใช้ curl ใน container ไม่ได้")], answer: 1,
      explain: L("On the default bridge they can only use IPs; a user-defined bridge resolves container names.", "บน default bridge ใช้ได้แค่ IP ส่วน user-defined bridge หาชื่อ container ได้") },
    { type: "mcq", q: L("Which storage option does the lecture recommend for portability?", "ตัวเลือก storage ไหนที่สไลด์แนะนำเพราะพกพาได้ดีกว่า?"),
      options: [L("Bind mount", "Bind mount"), L("Volume", "Volume"), L("The container's writable layer", "writable layer ของ container"), L("tmpfs", "tmpfs")], answer: 1,
      explain: L("Volumes are managed by Docker and don't depend on host paths.", "volume ถูก Docker จัดการและไม่ขึ้นกับ path ของ host") },
    { type: "mcq", q: L("A Dockerfile has `ENTRYPOINT [\"/bin/echo\",\"hi\"]` and `CMD [\"there\"]`. What does `docker run demo bob` print?", "Dockerfile มี `ENTRYPOINT [\"/bin/echo\",\"hi\"]` และ `CMD [\"there\"]` คำสั่ง `docker run demo bob` พิมพ์อะไร?"),
      options: ["hi there", "hi bob", "hi there bob", "bob"], answer: 1,
      explain: L("Run arguments replace CMD and are appended to ENTRYPOINT: /bin/echo hi bob.", "argument ของ run แทนที่ CMD และต่อท้าย ENTRYPOINT: /bin/echo hi bob") },
    { type: "mcq", q: L("What does `EXPOSE 8080` in a Dockerfile do?", "`EXPOSE 8080` ใน Dockerfile ทำอะไร?"),
      options: [L("Publishes port 8080 on the host", "publish port 8080 บน host"), L("Documents that the app listens on 8080; you still need -p to publish", "บอกว่าแอปฟัง port 8080 ยังต้องใช้ -p เพื่อ publish"), L("Opens the firewall", "เปิด firewall"), L("Creates a network", "สร้าง network")], answer: 1,
      explain: L("Expose ≠ publish.", "expose ≠ publish") },
    { type: "mcq", q: L("Why use a multi-stage build?", "ใช้ multi-stage build เพื่ออะไร?"),
      options: [L("To run several containers at once", "เพื่อรันหลาย container พร้อมกัน"), L("To keep build tools out of the final image so it is small", "เพื่อไม่ให้เครื่องมือ build อยู่ใน image สุดท้าย image จึงเล็ก"), L("To build faster on many hosts", "เพื่อ build เร็วขึ้นบนหลายเครื่อง"), L("To encrypt layers", "เพื่อเข้ารหัส layer")], answer: 1,
      explain: L("Build with the SDK image, then COPY --from=build only the output into a small runtime image.", "build ด้วย image SDK แล้ว COPY --from=build เฉพาะผลลัพธ์ไปไว้ใน image runtime ขนาดเล็ก") },
    { type: "mcq", q: L("A Dockerfile does `COPY .env .` and later `RUN rm .env`. Is the secret gone?", "Dockerfile ทำ `COPY .env .` แล้วต่อมา `RUN rm .env` secret หายไปหรือยัง?"),
      options: [L("Yes, the file is deleted", "หายแล้ว ไฟล์ถูกลบ"), L("No, it is still in the earlier layer and readable by anyone who pulls the image", "ยังไม่หาย มันยังอยู่ใน layer ก่อนหน้าและใครที่ pull image ไปก็อ่านได้"), L("Only if the image is private", "หายเฉพาะเมื่อ image เป็น private"), L("Only on Docker Hub", "หายเฉพาะบน Docker Hub")], answer: 1,
      explain: L("Layers are immutable; pass secrets at run time (--env-file) or with build secrets.", "layer เปลี่ยนไม่ได้ ให้ส่ง secret ตอนรัน (--env-file) หรือใช้ build secret") },
    { type: "fill", q: L("Stop the Compose project and remove its containers and networks.", "หยุด project ของ Compose และลบ container กับ network"), lang: "bash",
      code: `docker compose ____`, answer: ["down"],
      explain: L("`down` removes containers and networks (add -v for volumes); `stop` keeps them.", "`down` ลบ container และ network (เพิ่ม -v เพื่อลบ volume) ส่วน `stop` เก็บไว้") },
    { type: "mcq", q: L("In Compose, `depends_on: [mongo]` guarantees that…", "ใน Compose `depends_on: [mongo]` รับประกันว่า…"),
      options: [L("MongoDB is ready to accept connections before web starts", "MongoDB พร้อมรับ connection ก่อน web เริ่ม"), L("The mongo container is started before web", "container mongo เริ่มก่อน web"), L("web and mongo share a volume", "web กับ mongo ใช้ volume ร่วมกัน"), L("web restarts when mongo restarts", "web restart เมื่อ mongo restart")], answer: 1,
      explain: L("Only start order; use a healthcheck with condition: service_healthy for readiness.", "แค่ลำดับการเริ่ม ถ้าต้องการรอความพร้อมให้ใช้ healthcheck กับ condition: service_healthy") },
    { type: "mcq", q: L("Why can't a service scaled to 3 replicas use `ports: [\"5000:5000\"]`?", "ทำไม service ที่ scale เป็น 3 replica ใช้ `ports: [\"5000:5000\"]` ไม่ได้?"),
      options: [L("Port 5000 is reserved", "port 5000 ถูกสงวนไว้"), L("All three would try to bind host port 5000", "ทั้งสามตัวจะพยายามจอง port 5000 ของ host"), L("Compose doesn't support ports", "Compose ไม่รองรับ port"), L("Replicas can't use networks", "replica ใช้ network ไม่ได้")], answer: 1,
      explain: L("Use just the container port (\"5000\") so each replica gets a random host port, or put a load balancer in front.", "ใช้แค่ port ของ container (\"5000\") ให้แต่ละ replica ได้ port ของ host แบบสุ่ม หรือวาง load balancer ไว้ข้างหน้า") },
    { type: "mcq", q: L("Which tool category is Terraform?", "Terraform อยู่ในเครื่องมือประเภทไหน?"),
      options: [L("Configuration management", "Configuration management"), L("Server templating", "Server templating"), L("Provisioning", "Provisioning"), L("Ad hoc scripts", "Ad hoc script")], answer: 2,
      explain: L("Terraform creates infrastructure; Ansible is configuration management; Docker/Packer are server templating.", "Terraform สร้างโครงสร้างพื้นฐาน, Ansible คือ configuration management, Docker/Packer คือ server templating") },
    { type: "mcq", q: L("Which Terraform command shows what will change without changing anything?", "คำสั่ง Terraform ไหนแสดงสิ่งที่จะเปลี่ยนโดยยังไม่เปลี่ยนจริง?"),
      options: ["terraform init", "terraform plan", "terraform apply", "terraform destroy"], answer: 1,
      explain: L("plan diffs the configuration against the state file.", "plan เทียบ configuration กับ state file") },
    { type: "mcq", q: L("What must be installed on an Ansible managed node?", "managed node ของ Ansible ต้องติดตั้งอะไร?"),
      options: [L("An Ansible agent", "agent ของ Ansible"), L("Only Python and SSH", "แค่ Python และ SSH"), L("Kubernetes", "Kubernetes"), L("Terraform", "Terraform")], answer: 1,
      explain: L("Ansible is agentless and push-based over SSH.", "Ansible เป็นแบบ agentless และ push ผ่าน SSH") },
    { type: "mcq", q: L("'replicas: 3' in a manifest, versus a script that runs three containers, is an example of…", "'replicas: 3' ใน manifest เทียบกับ script ที่รันสาม container เป็นตัวอย่างของ…"),
      options: [L("Declarative vs imperative configuration", "configuration แบบ declarative เทียบกับ imperative"), L("Push vs pull", "push เทียบกับ pull"), L("Stateful vs stateless", "stateful เทียบกับ stateless"), L("Ingress vs egress", "ingress เทียบกับ egress")], answer: 0,
      explain: L("Declarative states the desired result; K8s keeps reality matching it (self-healing).", "declarative บอกผลที่ต้องการ แล้ว K8s รักษาให้ของจริงตรงกัน (self-healing)") },
    { type: "mcq", q: L("Which control-plane component chooses the node for a new pod?", "component ไหนของ control plane เลือก node ให้ pod ใหม่?"),
      options: ["kubelet", "etcd", "kube-scheduler", "kube-proxy"], answer: 2,
      explain: L("The scheduler places pods; etcd stores state; kubelet runs pods on each node.", "scheduler วาง pod, etcd เก็บ state, kubelet รัน pod บนแต่ละ node") },
    { type: "mcq", q: L("A pod's readiness probe fails. What does Kubernetes do?", "readiness probe ของ pod fail Kubernetes ทำอะไร?"),
      options: [L("Restarts the container", "restart container"), L("Deletes the deployment", "ลบ deployment"), L("Stops sending it Service traffic, without restarting it", "หยุดส่ง traffic ของ Service ไปให้ โดยไม่ restart"), L("Moves it to another node", "ย้ายไป node อื่น")], answer: 2,
      explain: L("Readiness removes the endpoint; liveness failures restart the container.", "readiness เอา endpoint ออก ส่วน liveness fail จะ restart container") },
    { type: "mcq", q: L("Two containers in the same pod: how does the front end reach the back end on port 9000?", "container สองตัวใน pod เดียวกัน front end จะเรียก back end ที่ port 9000 อย่างไร?"),
      options: ["localhost:9000", "backend-pod-ip:80", "kube-proxy:9000", "etcd:9000"], answer: 0,
      explain: L("Containers in one pod share a network namespace (a Service name also works).", "container ใน pod เดียวกันใช้ network namespace ร่วมกัน (ใช้ชื่อ Service ก็ได้)") },
    { type: "mcq", q: L("Which Kubernetes object gives a stable IP and DNS name for a changing set of pods?", "object ไหนของ Kubernetes ให้ IP และชื่อ DNS ที่คงที่สำหรับกลุ่ม pod ที่เปลี่ยนไปเรื่อยๆ?"),
      options: ["Deployment", "Service", "ConfigMap", "DaemonSet"], answer: 1,
      explain: L("A Service selects pods by label and load-balances over them.", "Service เลือก pod ด้วย label และกระจายโหลดไปยัง pod เหล่านั้น") },
    { type: "mcq", q: L("You need a log collector pod on every node. Which object?", "ต้องการ pod เก็บ log บนทุก node ใช้ object ไหน?"),
      options: ["Job", "StatefulSet", "DaemonSet", "CronJob"], answer: 2,
      explain: L("DaemonSet runs one copy per node.", "DaemonSet รันหนึ่งตัวต่อ node") },
    { type: "fill", q: L("Undo the last rollout of deployment kuard.", "ย้อน rollout ล่าสุดของ deployment kuard"), lang: "bash",
      code: `kubectl rollout ____ deployment/kuard`, answer: ["undo"],
      explain: L("`rollout undo` goes back to the previous ReplicaSet.", "`rollout undo` กลับไปใช้ ReplicaSet ก่อนหน้า") },
    { type: "mcq", q: L("Which statement about containers and microservices is correct?", "ข้อไหนถูกต้องเกี่ยวกับ container และ microservice?"),
      options: [L("Putting an app in a container makes it a microservice", "เอาแอปใส่ container ก็เป็น microservice แล้ว"), L("Service boundaries come from ownership, data and independent change; containers make them easy to deploy", "ขอบเขตของ service มาจากความเป็นเจ้าของ ข้อมูล และการเปลี่ยนที่แยกกัน container แค่ทำให้ deploy ง่าย"), L("A microservice must be exactly one container", "microservice ต้องเป็น container เดียวพอดี"), L("Monoliths can't run in containers", "monolith รันใน container ไม่ได้")], answer: 1,
      explain: L("A monolith can run in one container; one microservice can use several.", "monolith รันใน container เดียวได้ และ microservice หนึ่งใช้หลาย container ได้") },
    { type: "mcq", q: L("Which is NOT a benefit of an API gateway?", "ข้อไหน **ไม่ใช่** ประโยชน์ของ API gateway?"),
      options: [L("Hides the internal structure", "ซ่อนโครงสร้างภายใน"), L("Load balancing and rate limiting", "กระจายโหลดและ rate limit"), L("Central authentication", "authentication ที่จุดเดียว"), L("Guarantees data consistency across service databases", "รับประกันความสอดคล้องของข้อมูลข้าม database ของแต่ละ service")], answer: 3,
      explain: L("Data consistency remains a microservice challenge; the gateway handles routing and cross-cutting concerns.", "ความสอดคล้องของข้อมูลยังเป็นความท้าทายของ microservice ส่วน gateway ดูแลการ route และเรื่องที่ทุก service ต้องมี") },
    { type: "mcq", q: L("The client asks a load balancer, which looks up the registry and forwards the request. This is…", "client ถาม load balancer ซึ่งไปค้น registry แล้วส่งต่อ request นี่คือ…"),
      options: [L("Client-side discovery", "Client-side discovery"), L("Server-side discovery", "Server-side discovery"), L("DNS round robin only", "DNS round robin อย่างเดียว"), L("Port forwarding", "Port forwarding")], answer: 1,
      explain: L("Server-side: the router does discovery (Consul + nginx, K8s Services). Client-side: the client queries the registry itself.", "server-side: router เป็นคนทำ discovery (Consul + nginx, Service ของ K8s) ส่วน client-side: client ถาม registry เอง") },
    { type: "mcq", q: L("In the lecture's layered view, which layer sits directly above Resources?", "ในภาพชั้นของสไลด์ ชั้นไหนอยู่เหนือ Resources โดยตรง?"),
      options: [L("Connectivity", "Connectivity"), L("Containers", "Containers"), L("Services", "Services"), L("Orchestration", "Orchestration")], answer: 1,
      explain: L("Connectivity → Resources → Containers → Services → Orchestration.", "Connectivity → Resources → Containers → Services → Orchestration") },
    { type: "mcq", q: L("In Compose, `expose: [\"9100\"]` means…", "ใน Compose `expose: [\"9100\"]` หมายถึง…"),
      options: [L("Port 9100 is published on the host", "port 9100 ถูก publish บน host"), L("Other services on the same network can reach 9100; the host can't", "service อื่นบน network เดียวกันเข้าถึง 9100 ได้ แต่ host เข้าไม่ได้"), L("The container is internal-only", "container เข้าจากภายนอกไม่ได้เลย"), L("A firewall rule is created", "มีการสร้างกฎ firewall")], answer: 1,
      explain: L("expose = internal access; ports = published on the host.", "expose = เข้าถึงภายใน, ports = publish บน host") },
    { type: "mcq", q: L("A Flask app in a container runs with the default `app.run()` and `-p 5000:5000`, but the browser gets no response. Most likely fix?", "แอป Flask ใน container รันด้วย `app.run()` ค่าเริ่มต้นพร้อม `-p 5000:5000` แต่ browser ไม่ได้คำตอบ ควรแก้อะไร?"),
      options: [L("Add EXPOSE 5000", "เพิ่ม EXPOSE 5000"), L("Listen on host=\"0.0.0.0\"", "ฟังที่ host=\"0.0.0.0\""), L("Use a volume", "ใช้ volume"), L("Run as root", "รันเป็น root")], answer: 1,
      explain: L("127.0.0.1 inside the container only accepts connections from inside it.", "127.0.0.1 ใน container รับ connection เฉพาะจากข้างในเท่านั้น") },
    { type: "mcq", q: L("Terraform's `count` and `for_each` differ in that…", "`count` กับ `for_each` ของ Terraform ต่างกันที่…"),
      options: [L("count takes an integer; for_each takes a map or set", "count รับจำนวนเต็ม, for_each รับ map หรือ set"), L("count is for data sources only", "count ใช้กับ data source เท่านั้น"), L("for_each destroys resources", "for_each ลบ resource"), L("They are identical", "เหมือนกัน")], answer: 0,
      explain: L("count = N copies; for_each = one per map/set item.", "count = N ชุด, for_each = หนึ่งชุดต่อสมาชิกของ map/set") },
    { type: "mcq", q: L("Which statement about kubeconfig contexts is true?", "ข้อไหนถูกเกี่ยวกับ context ใน kubeconfig?"),
      options: [L("One context can point to many clusters", "context หนึ่งชี้ไปได้หลาย cluster"), L("A context = cluster + user + default namespace; one cluster may appear in many contexts", "context = cluster + user + namespace เริ่มต้น และ cluster หนึ่งอยู่ในหลาย context ได้"), L("Contexts are stored in etcd", "context เก็บใน etcd"), L("A context is a kind of Pod", "context เป็น pod ประเภทหนึ่ง")], answer: 1,
      explain: L("Check `kubectl config get-contexts` before destructive commands.", "ตรวจ `kubectl config get-contexts` ก่อนรันคำสั่งที่ทำลายของ") },
    { type: "mcq", q: L("Which is a middlebox under RFC 3234?", "ข้อไหนเป็น middlebox ตาม RFC 3234?"),
      options: [L("A NAT box", "กล่อง NAT"), L("An Ethernet cable", "สาย Ethernet"), L("A laptop browsing the web", "laptop ที่เปิดเว็บ"), L("A DNS name", "ชื่อ DNS")], answer: 0,
      explain: L("An in-path box doing more than normal IP routing: NAT, firewall/IDS, load balancer, cache.", "กล่องบนเส้นทางที่ทำมากกว่า IP routing ปกติ: NAT, firewall/IDS, load balancer, cache") },
    { type: "mcq", q: L("Why is IP called the Internet's 'thin waist'?", "ทำไม IP ถึงถูกเรียกว่า 'thin waist' ของ Internet?"),
      options: [L("It has the smallest header", "header เล็กที่สุด"), L("It's the one network-layer protocol every device implements, with many protocols above and below", "เป็น protocol ชั้น network ตัวเดียวที่ทุกอุปกรณ์รองรับ โดยมี protocol มากมายอยู่ด้านบนและด้านล่าง"), L("It's only used in data centers", "ใช้แค่ใน data center"), L("It replaced TCP", "มาแทน TCP")], answer: 1,
      explain: L("The hourglass: HTTP/TCP/UDP above, Ethernet/WiFi/fiber below, IP in the middle.", "นาฬิกาทราย: HTTP/TCP/UDP ด้านบน, Ethernet/WiFi/fiber ด้านล่าง, IP ตรงกลาง") },
    // Second half: SDN, cloud & edge
    { type: "mcq", q: L("What does SDN separate?", "SDN แยกอะไรออกจากกัน?"),
      options: [L("Hardware from software licences", "hardware ออกจาก license ซอฟต์แวร์"), L("The control plane from the data plane", "control plane ออกจาก data plane"), L("TCP from UDP", "TCP ออกจาก UDP"), L("Hosts from switches", "host ออกจาก switch")], answer: 1,
      explain: L("Control moves into a central controller; switches only forward packets.", "การควบคุมย้ายไปอยู่ที่ controller ส่วนกลาง ส่วน switch แค่ส่งต่อ packet") },
    { type: "mcq", q: L("A flow entry consists of…", "flow entry ประกอบด้วย…"),
      options: [L("Rule, action, statistics", "rule, action, statistics"), L("Source, destination, TTL", "source, destination, TTL"), L("Header, payload, checksum", "header, payload, checksum"), L("Port, VLAN, MAC", "port, VLAN, MAC")], answer: 0,
      explain: L("Match rule, the action to take, and packet/byte counters.", "rule สำหรับ match, action ที่จะทำ และตัวนับ packet/byte") },
    { type: "mcq", q: L("Which API connects the controller to switches?", "API ไหนเชื่อม controller กับ switch?"),
      options: [L("Northbound", "Northbound"), L("Southbound", "Southbound"), L("East-West", "East-West"), L("Westbound", "Westbound")], answer: 1,
      explain: L("Southbound, e.g. OpenFlow. Northbound faces apps (REST); east-west links controllers.", "southbound เช่น OpenFlow ส่วน northbound หันไปหา app (REST) และ east-west เชื่อม controller ด้วยกัน") },
    { type: "mcq", q: L("A rule matches `TCP dport = 22` with action `drop`. What service is this?", "กฎ match `TCP dport = 22` และ action เป็น `drop` คือบริการอะไร?"),
      options: [L("IP routing", "IP routing"), L("VLAN multicast", "VLAN multicast"), L("Firewall blocking SSH", "firewall ที่ block SSH"), L("Load balancing", "load balancing")], answer: 2,
      explain: L("Port 22 is SSH; dropping it is a firewall rule.", "port 22 คือ SSH การ drop มันคือกฎ firewall") },
    { type: "mcq", q: L("What is an ONOS intent?", "intent ของ ONOS คืออะไร?"),
      options: [L("A low-level flow entry", "flow entry ระดับล่าง"), L("A high-level request saying what, not how", "คำขอระดับสูงที่บอกว่าต้องการอะไร ไม่ใช่ทำอย่างไร"), L("A switch driver", "driver ของ switch"), L("A P4 table", "table ของ P4")], answer: 1,
      explain: L("E.g. 'connect h1 to h2'; ONOS computes paths and installs rules.", "เช่น 'เชื่อม h1 กับ h2' แล้ว ONOS คำนวณเส้นทางและติดตั้งกฎให้") },
    { type: "mcq", q: L("Which is NOT one of P4's three goals?", "ข้อไหน **ไม่ใช่** เป้าหมายสามข้อของ P4?"),
      options: [L("Reconfigurability", "Reconfigurability"), L("Protocol independence", "Protocol independence"), L("Target independence", "Target independence"), L("Centralised routing", "Centralised routing")], answer: 3,
      explain: L("P4's goals: reconfigurability, protocol independence, target independence.", "เป้าหมายของ P4: reconfigurability, protocol independence, target independence") },
    { type: "mcq", q: L("Which Google system is the SDN WAN connecting its data centers?", "ระบบไหนของ Google คือ SDN WAN ที่เชื่อม data center?"),
      options: ["B2", "B4", "Espresso", "Jupiter"], answer: 1,
      explain: L("B4. B2 faces ISPs, Espresso is at B2's edge, Jupiter is DC hardware, Orion is the control plane.", "B4 ส่วน B2 ต่อกับ ISP, Espresso อยู่ที่ขอบ B2, Jupiter คือ hardware ใน DC และ Orion คือ control plane") },
    { type: "mcq", q: L("In Mininet, what isolates each host?", "ใน Mininet อะไรทำให้แต่ละ host แยกจากกัน?"),
      options: [L("A full virtual machine", "virtual machine ทั้งเครื่อง"), L("A network namespace", "network namespace"), L("A Docker image", "Docker image"), L("A VLAN", "VLAN")], answer: 1,
      explain: L("Each host is a process in its own network namespace, with its own interfaces and routes.", "แต่ละ host คือ process ใน network namespace ของตัวเอง มี interface และ route เป็นของตัวเอง") },
    { type: "fill", q: L("Start Mininet connected to an external controller.", "เริ่ม Mininet โดยเชื่อมกับ controller ภายนอก"), lang: "bash",
      code: `sudo mn --custom cost239_topo.py --topo mytopo --controller ____`, answer: ["remote"],
      explain: L("`--controller remote` connects to ONOS instead of Mininet's built-in controller.", "`--controller remote` เชื่อมกับ ONOS แทน controller ที่มากับ Mininet") },
    { type: "fill", q: L("Clean up Mininet after exiting.", "cleanup Mininet หลังออก"), lang: "bash",
      code: `sudo mn ____`, answer: ["-c"],
      explain: L("`sudo mn -c` removes leftover switches, links and processes.", "`sudo mn -c` ลบ switch, link และ process ที่ค้างอยู่") },
    { type: "mcq", q: L("To match on an IP protocol (e.g. TCP) in ONOS, which criterion must also be present?", "ถ้าจะ match IP protocol (เช่น TCP) ใน ONOS ต้องมี criterion ไหนด้วย?"),
      options: ["ETH_TYPE = 0x0800", "VLAN_VID", "ETH_DST", "IN_PORT = 1"], answer: 0,
      explain: L("Layer-3/4 fields only make sense once the frame is known to be IPv4.", "field ของ layer 3/4 มีความหมายก็ต่อเมื่อรู้ว่า frame เป็น IPv4") },
    { type: "mcq", q: L("What IP protocol number is UDP?", "UDP มี IP protocol number เท่าไร?"),
      options: ["1", "6", "17", "22"], answer: 2,
      explain: L("1 = ICMP, 6 = TCP, 17 = UDP. 22 is SSH's port, not a protocol number.", "1 = ICMP, 6 = TCP, 17 = UDP ส่วน 22 คือ port ของ SSH ไม่ใช่ protocol number") },
    { type: "mcq", q: L("Which REST call deletes one flow rule?", "REST call ไหนลบ flow rule หนึ่งตัว?"),
      options: ["POST /flows/{deviceId}", "GET /flows/{deviceId}", "DELETE /flows/{deviceId}/{flowId}", "PUT /flows"], answer: 2,
      explain: L("Find the flowId from the GET response, then DELETE it.", "หา flowId จาก response ของ GET แล้ว DELETE") },
    { type: "mcq", q: L("Best place to drop DDoS traffic?", "จุดที่ดีที่สุดในการ drop traffic DDoS?"),
      options: [L("At the victim's switch only", "ที่ switch ของเป้าหมายเท่านั้น"), L("At the attacker's ingress switch", "ที่ switch ขาเข้าของผู้โจมตี"), L("On every switch, all traffic", "ทุก switch ทุก traffic"), L("At the controller", "ที่ controller")], answer: 1,
      explain: L("Dropping near the source stops the flood from using backbone bandwidth.", "การ drop ใกล้ต้นทางทำให้ traffic ท่วมไม่กิน bandwidth ของ backbone") },
    { type: "mcq", q: L("Why can't OpenFlow directly match Zoom or TeamViewer traffic?", "ทำไม OpenFlow ถึง match traffic ของ Zoom หรือ TeamViewer โดยตรงไม่ได้?"),
      options: [L("They use IPv6 only", "ใช้แค่ IPv6"), L("OpenFlow matches only up to layer 4", "OpenFlow match ได้แค่ถึง layer 4"), L("They don't use IP", "ไม่ได้ใช้ IP"), L("ONOS blocks them", "ONOS block ไว้")], answer: 1,
      explain: L("Application identity is above L4; you need port heuristics or deep packet inspection.", "การระบุ application อยู่เหนือ L4 จึงต้องเดาจาก port หรือใช้ deep packet inspection") },
    { type: "mcq", q: L("An EC2 instance with data on its instance store is stopped and started. What happens to that data?", "หยุดแล้วเปิด EC2 ที่มีข้อมูลบน instance store ข้อมูลนั้นเป็นอย่างไร?"),
      options: [L("It's kept", "ยังอยู่"), L("It's lost", "หายไป"), L("It moves to EBS", "ย้ายไป EBS"), L("It moves to S3", "ย้ายไป S3")], answer: 1,
      explain: L("Instance store is ephemeral; use EBS or S3 for anything you must keep.", "instance store ไม่ถาวร ของที่ต้องเก็บให้ใช้ EBS หรือ S3") },
    { type: "mcq", q: L("Where should applicants' portfolio PDFs for an auto-scaled web app be stored?", "ควรเก็บ PDF portfolio ของผู้สมัครในเว็บแอปที่ auto scale ไว้ที่ไหน?"),
      options: [L("EBS on one instance", "EBS บน instance เดียว"), L("Instance store", "instance store"), L("S3, uploaded with pre-signed URLs", "S3 โดยอัปโหลดด้วย pre-signed URL"), L("Inside DynamoDB items", "ใน item ของ DynamoDB")], answer: 2,
      explain: L("S3 is durable across AZs, shared by every server and takes uploads directly from browsers.", "S3 คงทนข้าม AZ ทุก server ใช้ร่วมกันได้ และรับไฟล์จาก browser ได้ตรงๆ") },
    { type: "mcq", q: L("Which workload fits DynamoDB better than a relational database?", "งานไหนเหมาะกับ DynamoDB มากกว่า relational database?"),
      options: [L("Ad-hoc reports with joins", "รายงานแบบ ad-hoc ที่มี join"), L("Huge numbers of lookups by a known key", "การค้นด้วย key ที่รู้ล่วงหน้าจำนวนมหาศาล"), L("Multi-table transactions with complex constraints", "transaction หลายตารางที่มีเงื่อนไขซับซ้อน"), L("Exploring data with unknown queries", "สำรวจข้อมูลด้วย query ที่ยังไม่รู้")], answer: 1,
      explain: L("DynamoDB scales simple key access; relational DBs win for joins and flexible queries.", "DynamoDB ขยายการเข้าถึงด้วย key แบบง่าย ส่วน relational DB ชนะเรื่อง join และ query ที่ยืดหยุ่น") },
    { type: "mcq", q: L("Why can't containers fully replace VMs between untrusted cloud tenants?", "ทำไม container แทน VM ระหว่างผู้เช่า cloud ที่ไม่ไว้ใจกันได้ไม่หมด?"),
      options: [L("Containers are slower", "container ช้ากว่า"), L("All containers share the host kernel, so isolation is weaker", "container ทุกตัวใช้ kernel ของ host ร่วมกัน การแยกจึงอ่อนกว่า"), L("Containers can't use networking", "container ใช้เครือข่ายไม่ได้"), L("Containers need a GPU", "container ต้องใช้ GPU")], answer: 1,
      explain: L("A kernel exploit can escape containers; clouds keep VMs or microVMs (Firecracker) between tenants.", "ช่องโหว่ใน kernel หลุดออกจาก container ได้ cloud จึงยังคั่นผู้เช่าด้วย VM หรือ microVM (Firecracker)") },
    { type: "fill", q: L("Linux features that isolate (1) and limit resources of (2) containers.", "ฟีเจอร์ของ Linux ที่แยก (1) และจำกัดทรัพยากร (2) ของ container"), lang: "text", code: `(1) ____   (2) cgroups`, answer: ["namespaces", "namespace"],
      explain: L("Namespaces give each container its own view; cgroups cap CPU and memory.", "namespace ให้แต่ละ container มองระบบแยกกัน ส่วน cgroup จำกัด CPU และ memory") },
    { type: "mcq", q: L("Which SDN property lets each cloud tenant have its own private network with overlapping IPs?", "คุณสมบัติไหนของ SDN ที่ทำให้ผู้เช่า cloud แต่ละรายมีเครือข่ายส่วนตัวที่ IP ซ้อนกันได้?"),
      options: [L("Network virtualization with overlays (VPC)", "network virtualization ด้วย overlay (VPC)"), L("Distributed OSPF", "OSPF แบบกระจาย"), L("Bigger switches", "switch ที่ใหญ่ขึ้น"), L("Static routing", "static routing")], answer: 0,
      explain: L("The controller programs virtual switches to encapsulate each tenant's traffic (VXLAN/Geneve).", "controller โปรแกรม virtual switch ให้ห่อ traffic ของผู้เช่าแต่ละราย (VXLAN/Geneve)") },
    { type: "mcq", q: L("A factory has 200 cameras and needs millisecond reactions even if the internet fails. Where should inference run?", "โรงงานมีกล้อง 200 ตัวและต้องตอบสนองระดับมิลลิวินาทีแม้ internet ล่ม ควรรัน inference ที่ไหน?"),
      options: [L("Cloud region", "region ของ cloud"), L("At the edge, on-site", "ที่ edge ในพื้นที่"), L("On a CDN only", "บน CDN อย่างเดียว"), L("In the browser", "ใน browser")], answer: 1,
      explain: L("Latency, bandwidth and autonomy all point to the edge; send only events to the cloud.", "latency, bandwidth และการทำงานได้เอง ชี้ไปที่ edge ทั้งหมด แล้วส่งแค่ event ไป cloud") },
  ],
  cheat: [
    { title: L("Containers", "Container"), rows: [
      ["namespaces: PID · mount · net · user · UTS · IPC", L("Isolation: own view of each resource", "การแยก: มุมมองทรัพยากรของตัวเอง")],
      ["cgroups: cpu.max · cpu.weight · memory.max", L("Hard cap · share under contention · memory limit", "เพดาน · ส่วนแบ่งตอนแย่งกัน · จำกัด memory")],
      ["union FS + copy-on-write", L("Shared read-only layers + per-container writable layer", "layer read-only ที่แชร์ + writable layer ต่อ container")],
      ["image : container", L("= program : process", "= program : process")],
      ["registry/user/name:tag", L("Image name; official images have no user", "ชื่อ image ส่วน image ทางการไม่มี user")],
    ]},
    { title: L("Docker CLI", "Docker CLI"), rows: [
      ["docker run -d --rm --name n -p 8080:80 -v vol:/data -e K=V img", L("New container (background, auto-remove, port, volume, env)", "container ใหม่ (background, ลบเอง, port, volume, env)")],
      ["docker exec -it n bash", L("New process in a running container", "process ใหม่ใน container ที่รันอยู่")],
      ["docker stop / kill / start / rm", L("SIGTERM + 10 s · immediate · rerun same cmd · delete", "SIGTERM + 10 วิ · ทันที · รันคำสั่งเดิม · ลบ")],
      ["docker ps -a · images · logs -f · stats · top · inspect", L("Inspect and monitor", "ตรวจดูและ monitor")],
      ["docker diff · commit · image prune", L("Changes · new image from container · remove dangling", "การเปลี่ยน · image ใหม่จาก container · ลบ dangling")],
      ["docker network create net · connect net c", L("User-defined bridge with DNS by name", "user-defined bridge มี DNS ตามชื่อ")],
      ["-v /host/dir:/dir vs -v myvol:/dir", L("Bind mount vs volume (recommended)", "bind mount กับ volume (แนะนำ)")],
    ]},
    { title: L("Dockerfile & Compose", "Dockerfile และ Compose"), rows: [
      ["FROM · COPY · RUN · WORKDIR · ENV · USER", L("Base, files, build step, cwd, env var, run-as user", "base, ไฟล์, ขั้น build, cwd, env var, ผู้ใช้ที่รัน")],
      ["EXPOSE 8080", L("Documentation only; -p publishes", "เป็นแค่เอกสาร -p เป็นตัว publish")],
      ["ENTRYPOINT + CMD", L("Run args replace CMD, append to ENTRYPOINT", "argument ของ run แทนที่ CMD และต่อท้าย ENTRYPOINT")],
      ["FROM sdk AS build … COPY --from=build", L("Multi-stage: small final image", "multi-stage: image สุดท้ายเล็ก")],
      ["docker build -t app:1.0 .", L("Build from the current directory", "build จาก directory ปัจจุบัน")],
      ["docker compose up -d · down [-v] · ps · logs · exec", L("Start · remove (and volumes) · inspect", "เริ่ม · ลบ (และ volume) · ตรวจดู")],
      ["depends_on · deploy.replicas · resources.limits/reservations", L("Start order · replicas · max/guaranteed", "ลำดับเริ่ม · จำนวน replica · สูงสุด/รับประกัน")],
      ["networks: { backend: { internal: true } }", L("No external access", "เข้าจากภายนอกไม่ได้")],
    ]},
    { title: L("IaC", "IaC"), rows: [
      ["scripts · config mgmt · templating · orchestration · provisioning", L("Five tool categories", "เครื่องมือห้าประเภท")],
      ["terraform init → plan → apply → destroy", L("Terraform life cycle; state in terraform.tfstate", "วงจรของ Terraform, state อยู่ใน terraform.tfstate")],
      ["provider · resource · data · variable · output · locals", L("Terraform building blocks", "ส่วนประกอบของ Terraform")],
      ["count · for_each · depends_on · lifecycle", L("Meta-arguments", "meta-argument")],
      ["ansible all -m ansible.builtin.ping", L("Ad-hoc command over SSH", "คำสั่ง ad-hoc ผ่าน SSH")],
      ["ansible-playbook site.yaml", L("Run a playbook (idempotent tasks; loop, when, register)", "รัน playbook (task แบบ idempotent, loop, when, register)")],
    ]},
    { title: L("Kubernetes", "Kubernetes"), rows: [
      ["api-server · etcd · scheduler · controller-manager", L("Control plane", "control plane")],
      ["kubelet · kube-proxy · container runtime", L("Every worker node", "ทุก worker node")],
      ["kubectl apply -f x.yaml · get · describe · logs · delete", L("Declarative workflow", "workflow แบบ declarative")],
      ["kubectl scale deploy/x --replicas=5", L("Scale", "ขยาย")],
      ["kubectl set image deploy/x c=img:v2 · rollout status/undo", L("Rolling update and rollback", "rolling update และ rollback")],
      ["kubectl port-forward pod/x 8080:8080 · kubectl proxy", L("Reach a pod / the API from your machine", "เข้าถึง pod / API จากเครื่องตัวเอง")],
      ["ClusterIP · NodePort · LoadBalancer · Ingress", L("Internal · node port 30000–32767 · cloud LB · HTTP host/path", "ภายใน · port ของ node 30000–32767 · LB ของ cloud · HTTP host/path")],
      ["startup · readiness · liveness", L("Probes: started? · get traffic? · restart?", "probe: เริ่มเสร็จ? · รับ traffic? · restart?")],
      ["ConfigMap · Secret · StatefulSet · DaemonSet · Job · CronJob", L("Config and other workloads", "config และ workload แบบอื่น")],
    ]},
    { title: L("Microservices", "Microservice"), rows: [
      ["loosely coupled · fine-grained · REST/gRPC · one capability", L("Definition", "นิยาม")],
      ["isolation · light · scaling · fast boot · declarative", L("Why containers, not VMs (exam)", "ทำไม container ไม่ใช่ VM (ออกสอบ)")],
      ["API gateway (façade)", L("Single entry: routing, LB, rate limit, auth", "ทางเข้าเดียว: route, LB, rate limit, auth")],
      ["client-side / server-side discovery", L("Client asks registry / router asks registry", "client ถาม registry / router ถาม registry")],
    ]},
    { title: L("Files & chains", "ไฟล์และ chain"), rows: [
      ["Dockerfile → build → image → run → container", L("Docker chain", "chain ของ Docker")],
      ["compose.yml → docker compose up -d", L("Multi-container app on one host", "แอปหลาย container บนเครื่องเดียว")],
      ["manifest.yaml → kubectl apply → API server → scheduler → kubelet", L("Kubernetes chain; Deployment → Pods → Service → Ingress", "chain ของ Kubernetes, Deployment → Pod → Service → Ingress")],
      ["*.tf → init → plan → apply → terraform.tfstate", L("Terraform chain", "chain ของ Terraform")],
      ["inventory + playbook.yml → ansible-playbook → SSH", L("Ansible chain", "chain ของ Ansible")],
      ["api.conf · prometheus.yml · ansible.cfg", L("nginx gateway routes · scrape targets · Ansible config", "route ของ nginx gateway · เป้าหมาย scrape · config ของ Ansible")],
      ["Connectivity → Resources → Containers → Services → Orchestration", L("Foundational layers", "ชั้นพื้นฐาน")],
      ["middlebox (RFC 3234) · IP thin waist", L("In-path box beyond routing · one protocol all devices run", "กล่องบนเส้นทางที่ทำมากกว่า routing · protocol เดียวที่ทุกอุปกรณ์ใช้")],
    ]},
    { title: L("Concepts", "แนวคิด"), rows: [
      ["control plane / data plane", L("Decide where / actually forward", "ตัดสินเส้นทาง / ส่งต่อจริง")],
      ["SDN", L("Central controller + simple forwarding switches", "controller ส่วนกลาง + switch ที่แค่ส่งต่อ")],
      ["middlebox → app", L("Firewall/LB become controller applications", "firewall/LB กลายเป็น app บน controller")],
      ["reactive / proactive", L("Install rules on packet-in / in advance", "ติดตั้งกฎเมื่อมี packet-in / ติดตั้งไว้ล่วงหน้า")],
      ["table miss", L("No match → usually sent to controller", "ไม่มีกฎตรง → ส่วนใหญ่ส่งไป controller")],
    ]},
    { title: L("OpenFlow", "OpenFlow"), rows: [
      ["rule · action · stats", L("Flow entry parts", "ส่วนประกอบของ flow entry")],
      ["port, VLAN, MAC, EthType, IP src/dst/ToS/proto, L4 ports", L("Match fields (+ mask)", "field สำหรับ match (+ mask)")],
      ["priority · idle/hard timeout", L("Which rule wins · auto-removal", "กฎไหนชนะ · ลบอัตโนมัติ")],
      ["forward · to controller · normal · modify", L("Actions (0 ports = drop)", "action (0 port = drop)")],
    ]},
    { title: L("Architecture", "สถาปัตยกรรม"), rows: [
      ["management / control / data", L("Three planes", "สาม plane")],
      ["northbound (REST)", L("Apps ↔ controller", "app ↔ controller")],
      ["southbound (OpenFlow, POF, PCEP, ForCES)", L("Controller ↔ switches", "controller ↔ switch")],
      ["east-west (AMQP, Raft, ZooKeeper)", L("Controller ↔ controller", "controller ↔ controller")],
      ["POX · Floodlight · Ryu · OpenDaylight · ONOS", L("Controllers", "controller")],
      ["ONOS intent", L("What, not how", "บอกว่าอะไร ไม่ใช่อย่างไร")],
      ["P4 + P4Runtime", L("Program the pipeline itself", "เขียนโปรแกรมตัว pipeline เอง")],
    ]},
    { title: L("Lab commands", "คำสั่งใน lab"), rows: [
      ["sudo /opt/onos-2.0.0/bin/onos-service start", L("Start ONOS", "เริ่ม ONOS")],
      [":8181/onos/ui/login.html · onos/rocks", L("Dashboard + login", "dashboard + login")],
      ["sudo mn --custom f.py --topo mytopo --switch ovs,protocols=OpenFlow14 --link tc,bw=10 --controller remote", L("Start Mininet", "เริ่ม Mininet")],
      ["h1 ping -c 5 h2 · xterm h1 h2 · exit · sudo mn -c", L("Test, terminals, quit, clean up", "ทดสอบ, เปิด terminal, ออก, cleanup")],
      ["iperf -s [-u] -i 1 · iperf -c IP [-u] -i 1", L("Server / client (UDP with -u)", "server / client (UDP ใช้ -u)")],
    ]},
    { title: L("ONOS flows REST", "REST ของ ONOS flows"), rows: [
      [":8181/onos/v1/docs/", L("Swagger API docs", "เอกสาร API แบบ Swagger")],
      ["POST /flows/{deviceId}", L("Add a rule", "เพิ่มกฎ")],
      ["GET /flows/{deviceId}", L("List rules (find flowId)", "ดูกฎ (หา flowId)")],
      ["DELETE /flows/{deviceId}/{flowId}", L("Remove a rule", "ลบกฎ")],
      ["of:000000000000000a", L("Device ID of S10 (hex)", "device ID ของ S10 (ฐานสิบหก)")],
      ["ETH_TYPE 0x0800 IPv4 · 0x0806 ARP", L("Ether types", "ether type")],
      ["IP_PROTO 1 ICMP · 6 TCP · 17 UDP", L("Protocol numbers", "protocol number")],
      ["\"instructions\": []", L("Drop", "drop")],
    ]},
    { title: L("Cloud storage & databases", "Storage และ database บน cloud"), rows: [
      ["Instance store", L("Fastest local disk; lost on stop: cache/scratch only", "disk ในเครื่องที่เร็วที่สุด หายเมื่อหยุด ใช้กับ cache/ชั่วคราวเท่านั้น")],
      ["EBS", L("Persistent block disk; one AZ, one VM; snapshots", "block disk ถาวร AZ เดียว VM เดียว มี snapshot")],
      ["EFS", L("Shared NFS across VMs and AZs; pricier", "NFS แชร์ข้าม VM และ AZ แพงกว่า")],
      ["S3", L("Objects over HTTP; 11 nines; cheapest; uploads, backups, static web", "object ผ่าน HTTP, 11 nines, ถูกที่สุด, ไฟล์อัปโหลด backup เว็บ static")],
      ["RDS / Aurora", L("SQL, joins, ACID; Multi-AZ; vertical writes", "SQL, join, ACID, Multi-AZ, เขียนขยายแนวตั้ง")],
      ["DynamoDB", L("Key-value at any scale; design by access pattern; no joins", "key-value ทุกขนาด ออกแบบตามรูปแบบการเข้าถึง ไม่มี join")],
      ["ElastiCache", L("In-memory cache, sessions; not source of truth", "cache ใน memory, session ไม่ใช่แหล่งข้อมูลหลัก")],
    ]},
    { title: L("Compute & scaling", "Compute และการขยาย"), rows: [
      ["EC2 / Fargate / Lambda", L("Control ↔ no servers ↔ per-event, 15-min limit", "ควบคุมได้ ↔ ไม่ต้องดูแล server ↔ ต่อ event จำกัด 15 นาที")],
      ["ALB + Auto Scaling, 2+ AZs", L("Stateless app tier, highly available", "ชั้นแอปแบบ stateless พร้อมใช้งานสูง")],
      ["CloudFront (CDN) + WAF", L("Absorb read spikes and attacks", "รับพีกของการอ่านและการโจมตี")],
      ["SQS + workers", L("Absorb write spikes; idempotent consumers", "รับพีกของการเขียน ผู้บริโภคต้อง idempotent")],
      ["Scheduled scaling", L("Pre-scale before known spikes (deadline, results)", "ขยายล่วงหน้าก่อนพีกที่รู้ (ปิดรับ, ประกาศผล)")],
    ]},
    { title: L("Virtualization & edge", "Virtualization และ edge"), rows: [
      ["Type 1 / Type 2 hypervisor", L("Bare metal (cloud) / on a host OS (laptop)", "บน hardware ตรง (cloud) / บน host OS (laptop)")],
      ["VM vs container", L("Own kernel, strong isolation vs shared kernel, fast and dense", "kernel ของตัวเอง แยกเข้ม กับ kernel ร่วม เร็วและหนาแน่น")],
      ["namespaces + cgroups", L("Container isolation + resource limits", "การแยกของ container + จำกัดทรัพยากร")],
      ["Firecracker microVM", L("VM isolation at container speed (Lambda, Fargate)", "การแยกระดับ VM ที่ความเร็วแบบ container (Lambda, Fargate)")],
      ["Device → edge → fog/MEC → cloud", L("Place tasks by latency and data size", "วางงานตาม latency และขนาดข้อมูล")],
    ]},
  ],
};
