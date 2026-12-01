import { L, type Lesson } from "../types";

/** Computer Networks: network layer, link layer, wireless and putting it together. */
export const lowerLessons: Lesson[] = [
  {
    title: L("Network layer: routers and IPv4", "Network layer: router และ IPv4"),
    blocks: [
      { p: L(
        "The network layer has two jobs. **Forwarding** (data plane) is local and fast: move a packet from a router's input port to the right output port, in nanoseconds, by looking up a **forwarding table**. **Routing** (control plane) is network-wide and slower: decide the paths and fill in those tables, either with distributed routing protocols in every router or with a central SDN controller.",
        "network layer มีสองงาน **forwarding** (data plane) ทำในเครื่องและเร็ว: ย้าย packet จาก input port ของ router ไปยัง output port ที่ถูกต้องในระดับ nanosecond ด้วยการค้น **forwarding table** ส่วน **routing** (control plane) ทำทั้งเครือข่ายและช้ากว่า: ตัดสินเส้นทางแล้วเติมตารางเหล่านั้น ทั้งแบบ routing protocol กระจายในทุก router หรือแบบ SDN controller ส่วนกลาง",
      )},
      { h: L("Service model: best effort", "Service model: best effort") },
      { p: L(
        "A network layer *could* promise things: guaranteed delivery, a delay bound, in-order delivery, a minimum bandwidth, steady spacing between packets. The Internet promises **none of them**: it is **best effort**. Other architectures did offer guarantees (ATM constant bit rate, IntServ), and DiffServ offers *possible* priority, but best effort won because it is simple, plenty of bandwidth hides most problems, CDNs and replicated services bring content close, and TCP congestion control adapts to whatever the network gives.",
        "network layer *อาจ* สัญญาได้หลายอย่าง: ส่งถึงแน่นอน, จำกัด delay, เรียงลำดับ, bandwidth ขั้นต่ำ, ระยะห่างระหว่าง packet คงที่ แต่ Internet ไม่สัญญา **อะไรเลย** คือแบบ **best effort** สถาปัตยกรรมอื่นเคยให้การรับประกัน (ATM constant bit rate, IntServ) และ DiffServ ให้ priority ได้ *บางส่วน* แต่ best effort ชนะเพราะเรียบง่าย, bandwidth ที่มากพอบังปัญหาส่วนใหญ่, CDN และ service ที่ทำสำเนาไว้นำเนื้อหามาใกล้ผู้ใช้ และ TCP congestion control ปรับตัวตามที่เครือข่ายให้ได้",
      )},
      { h: L("Inside a router", "ภายใน router") },
      { list: [
        L("**Input ports** terminate the link, then look up the destination and queue the packet if the fabric is busy.", "**Input port** รับจาก link แล้วค้นปลายทาง และเข้า queue ถ้า fabric ยังไม่ว่าง"),
        L("**Switching fabric** moves packets from inputs to outputs: through memory, a shared bus, or an interconnection network (crossbar).", "**Switching fabric** ย้าย packet จาก input ไป output: ผ่าน memory, bus ที่ใช้ร่วมกัน หรือ interconnection network (crossbar)"),
        L("**Output ports** queue packets when they arrive faster than the link can send. Full buffer → **drop**. A **scheduler** picks what goes next: FIFO, priority, round robin or weighted fair queueing.", "**Output port** เก็บ packet เข้า queue เมื่อมาเร็วกว่าที่ link ส่งได้ ถ้า buffer เต็ม → **drop** ส่วน **scheduler** เลือกว่าตัวไหนไปก่อน: FIFO, priority, round robin หรือ weighted fair queueing"),
        L("**Head-of-line (HOL) blocking:** at an input queue, the packet at the front waits for a busy output, and blocks packets behind it whose outputs are free.", "**Head-of-line (HOL) blocking:** ใน input queue packet หัวแถวรอ output ที่ไม่ว่าง และขวาง packet ข้างหลังที่ output ว่างอยู่"),
      ]},
      { h: L("Where queues form (exam favourite)", "queue เกิดที่ไหน (ออกสอบบ่อย)") },
      { code: `Input queueing: the fabric is slower than all inputs combined.
  Input 1 queue: [ red→out A ] [ green→out B ]
  Input 2 queue: [ red→out A ]
  Both reds want output A in the same round; only one can go.
  Input 1's green is stuck behind its red, even though output B is idle
  → HOL blocking. Losses happen when the input buffer overflows.

Output queueing: packets arrive (through the fabric) faster than the output
link rate. Even with a fast fabric, N inputs sending to one output pile up.
  → queueing delay and loss at the output buffer.`, lang: "text" },
      { h: L("How much buffer, and what to drop", "buffer ควรมีเท่าไร และจะทิ้งอะไร") },
      { list: [
        L("**Old rule of thumb:** buffer ≈ RTT × link capacity C (250 ms × 10 Gbps = 2.5 Gbit). **With N long-lived flows:** RTT·C/√N is enough.", "**กฎเดิม:** buffer ≈ RTT × ความจุ link C (250 ms × 10 Gbps = 2.5 Gbit) **ถ้ามี N flow ระยะยาว:** RTT·C/√N ก็พอ"),
        L("**Too much buffering hurts** (\"bufferbloat\", common in home routers): queues stay full, RTT grows, real-time apps suffer and TCP reacts slowly. The goal is to keep the bottleneck busy but no fuller.", "**buffer มากเกินไปก็ไม่ดี** (\"bufferbloat\" เจอบ่อยใน router บ้าน): queue เต็มตลอด RTT ยาวขึ้น app แบบ real-time แย่ลง และ TCP ตอบสนองช้า เป้าหมายคือให้ bottleneck ทำงานเต็มแต่ไม่ล้น"),
        L("**Buffer management:** *tail drop* discards the arriving packet when full; *priority drop* removes lower-priority packets first; *marking* (ECN, RED) flags or drops early, before the buffer is full, to signal congestion.", "**การจัดการ buffer:** *tail drop* ทิ้ง packet ที่เพิ่งมาเมื่อเต็ม, *priority drop* ทิ้งตัวที่ priority ต่ำก่อน, *marking* (ECN, RED) มาร์กหรือทิ้งตั้งแต่ก่อนเต็ม เพื่อส่งสัญญาณ congestion"),
      ]},
      { h: L("Packet scheduling", "Packet scheduling") },
      { list: [
        L("**FCFS / FIFO:** send in arrival order.", "**FCFS / FIFO:** ส่งตามลำดับที่มาถึง"),
        L("**Priority:** classify into classes by header fields; always send from the highest non-empty class (FCFS within a class). Low classes can starve.", "**Priority:** แบ่ง class ตาม field ใน header แล้วส่งจาก class สูงสุดที่มีของเสมอ (ภายใน class ใช้ FCFS) class ต่ำอาจไม่ได้ส่งเลย"),
        L("**Round robin:** cycle through the classes, one packet from each in turn.", "**Round robin:** วนไปทีละ class ส่ง class ละหนึ่ง packet"),
        L("**Weighted fair queueing (WFQ):** generalised round robin; class i is guaranteed at least w_i / Σw_j of the link rate.", "**Weighted fair queueing (WFQ):** round robin แบบทั่วไป class i ได้รับประกันอย่างน้อย w_i / Σw_j ของอัตรา link"),
      ]},
      { tip: L(
        "**Network neutrality** is where these mechanisms meet policy: scheduling and buffer management *could* favour some traffic, and different countries set different legal rules about whether ISPs may do so (for example, no blocking, throttling or paid prioritisation of lawful content).",
        "**Network neutrality** คือจุดที่กลไกเหล่านี้มาเจอกับนโยบาย: scheduling และการจัดการ buffer *สามารถ* ให้สิทธิ์ traffic บางแบบได้ และแต่ละประเทศมีกฎหมายต่างกันว่า ISP ทำแบบนั้นได้หรือไม่ (เช่น ห้าม block, ห้ามลดความเร็ว, ห้ามรับเงินเพื่อให้ priority กับเนื้อหาที่ถูกกฎหมาย)",
      )},
      { h: L("Longest prefix match", "Longest prefix match") },
      { code: `Forwarding table              Destination          → link
200.23.16.0/21   → 0          200.23.20.1          → 0   (only the /21 at .16)
200.23.24.0/24   → 1          200.23.24.170        → 1   (/24 beats /21)
200.23.24.0/21   → 2          200.23.25.5          → 2
default          → 3          8.8.8.8              → 3

When several entries match, the one with the LONGEST prefix wins.
Hardware does this in one clock cycle with TCAM.`, lang: "text" },
      { h: L("The IPv4 datagram", "IPv4 datagram") },
      { list: [
        L("**20-byte header** (without options) with version, header length, type of service, total length.", "**header 20 byte** (ไม่รวม option) มี version, header length, type of service, total length"),
        L("**TTL** (time to live): decremented at each router; at 0 the packet is dropped and an ICMP *time exceeded* is sent back. Stops loops.", "**TTL** (time to live): ลดลงทีละหนึ่งที่ทุก router ถ้าเป็น 0 จะ drop และส่ง ICMP *time exceeded* กลับ กันการวนลูป"),
        L("**Protocol** field says which transport gets the payload: 1 ICMP, 6 TCP, 17 UDP.", "field **Protocol** บอกว่า payload ส่งให้ transport ไหน: 1 ICMP, 6 TCP, 17 UDP"),
        L("**Header checksum**, recomputed at every hop because TTL changes.", "**header checksum** คำนวณใหม่ทุก hop เพราะ TTL เปลี่ยน"),
        L("**Identifier, flags, fragment offset** for fragmentation.", "**identifier, flags, fragment offset** สำหรับ fragmentation"),
      ]},
      { code: `Fragmentation: 4000-byte datagram (20 header + 3980 data), MTU = 1500
Each fragment carries at most 1480 data bytes (a multiple of 8).

fragment  total length  data   offset (= bytes / 8)  MF flag
   1         1500       1480        0                  1
   2         1500       1480      185                  1
   3         1040       1020      370                  0

Only the destination host reassembles.`, lang: "text" },
      { h: L("Addressing, CIDR and subnets", "Addressing, CIDR และ subnet") },
      { p: L(
        "An IP address belongs to an **interface**, not a host, so a router with three links has three addresses. A **subnet** is a group of interfaces that can reach each other without going through a router. **CIDR** writes the network part as a prefix length: a.b.c.d/x, where the first x bits are the subnet and the rest identify the host.",
        "IP address เป็นของ **interface** ไม่ใช่ของ host router ที่มีสาม link จึงมีสาม address **subnet** คือกลุ่ม interface ที่ถึงกันได้โดยไม่ผ่าน router ส่วน **CIDR** เขียนส่วน network เป็นความยาว prefix: a.b.c.d/x โดย x bit แรกเป็น subnet ที่เหลือระบุ host",
      )},
      { code: `Split 192.168.10.0/24 into 4 equal subnets → borrow 2 bits → /26
Block size = 2^(32−26) = 64 addresses, 64 − 2 = 62 usable hosts

subnet  network          first host      last host       broadcast
  A     192.168.10.0/26   .1              .62             .63
  B     192.168.10.64/26  .65             .126            .127
  C     192.168.10.128/26 .129            .190            .191
  D     192.168.10.192/26 .193            .254            .255

Usable hosts in /x = 2^(32−x) − 2
  /24 → 254   /26 → 62   /27 → 30   /28 → 14   /30 → 2 (point-to-point links)

Which subnet holds 192.168.10.100/26?  100 is in 64–127 → network .64`, lang: "text" },
      { tip: L(
        "Quick trick for the network address: take the octet where the mask isn't 255 or 0, and round it down to a multiple of the block size. /26 → mask 255.255.255.192 → block 256 − 192 = 64.",
        "เทคนิคหา network address เร็วๆ: ดู octet ที่ mask ไม่ใช่ 255 หรือ 0 แล้วปัดลงเป็นพหุคูณของ block size เช่น /26 → mask 255.255.255.192 → block 256 − 192 = 64",
      )},
      { p: L(
        "CIDR also enables **route aggregation**: an ISP that owns 200.23.16.0/20 can advertise that one prefix for all eight /23 customer blocks inside it, which keeps Internet routing tables small. If a customer moves to another ISP, that ISP advertises the more specific /23, and longest prefix match sends the traffic the right way.",
        "CIDR ยังทำให้ทำ **route aggregation** ได้: ISP ที่เป็นเจ้าของ 200.23.16.0/20 ประกาศ prefix เดียวแทน block /23 ทั้งแปดของลูกค้าข้างในได้ ทำให้ routing table ของ Internet เล็ก ถ้าลูกค้าย้ายไป ISP อื่น ISP นั้นประกาศ /23 ที่เจาะจงกว่า และ longest prefix match จะส่ง traffic ไปทางที่ถูก",
      )},
      { summary: [
        L("Forwarding = local, per packet; routing = network-wide paths.", "forwarding = ในเครื่องต่อ packet ส่วน routing = เส้นทางทั้งเครือข่าย"),
        L("Internet = best effort: no guarantees on delivery, timing, order or bandwidth.", "Internet = best effort: ไม่รับประกันการส่งถึง เวลา ลำดับ หรือ bandwidth"),
        L("Router = input ports + fabric + output queues + scheduler; HOL blocking at inputs.", "router = input port + fabric + output queue + scheduler และมี HOL blocking ที่ input"),
        L("Buffer ≈ RTT·C/√N; drop: tail, priority, or early marking (RED/ECN). Scheduling: FIFO, priority, RR, WFQ.", "buffer ≈ RTT·C/√N, การทิ้ง: tail, priority หรือมาร์กล่วงหน้า (RED/ECN), scheduling: FIFO, priority, RR, WFQ"),
        L("Longest prefix match picks the most specific route.", "longest prefix match เลือก route ที่เจาะจงที่สุด"),
        L("TTL stops loops; protocol 1/6/17; fragment offset counts 8-byte units.", "TTL กันลูป, protocol 1/6/17, fragment offset นับหน่วยละ 8 byte"),
        L("/x has 2^(32−x) − 2 usable hosts; block size = 256 − mask octet.", "/x มี host ใช้ได้ 2^(32−x) − 2 ตัว, block size = 256 − octet ของ mask"),
      ]},
    ],
  },
  {
    title: L("DHCP, NAT, IPv6 and ICMP", "DHCP, NAT, IPv6 และ ICMP"),
    blocks: [
      { h: L("DHCP: getting an address", "DHCP: การได้ address") },
      { code: `Client (0.0.0.0:68)                       DHCP server (:67)
  DISCOVER   to 255.255.255.255   ───────►      "is there a DHCP server?"
             ◄───────  OFFER                    "you can have 192.168.1.23"
  REQUEST    broadcast            ───────►      "I'll take it"
             ◄───────  ACK                      lease time, mask, gateway, DNS

DORA = Discover, Offer, Request, Ack   (UDP ports 67 server, 68 client)`, lang: "text" },
      { p: L(
        "Besides the address, DHCP gives the **subnet mask**, the **default gateway** (first-hop router) and the **DNS server**. Addresses are **leased** and renewed, so a pool can be shared by devices that come and go.",
        "นอกจาก address แล้ว DHCP ยังให้ **subnet mask**, **default gateway** (router ตัวแรก) และ **DNS server** address ถูก **ให้เช่า** และต่ออายุได้ pool จึงใช้ร่วมกันได้ระหว่างอุปกรณ์ที่เข้าออก",
      )},
      { h: L("NAT", "NAT") },
      { code: `LAN 10.0.0.0/24                 NAT router                Internet
10.0.0.1:3345 → 128.119.40.186:80
                     rewrite source → 138.76.29.7:5001
                     NAT table:  WAN 138.76.29.7:5001  ↔  LAN 10.0.0.1:3345
reply to 138.76.29.7:5001  ← rewrite destination back → 10.0.0.1:3345`, lang: "text" },
      { list: [
        L("A whole home or office shares **one public IP**. Private ranges: 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16.", "ทั้งบ้านหรือออฟฟิศใช้ **public IP เดียว** ร่วมกัน ช่วง private: 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16"),
        L("The 16-bit port field allows about 60,000 simultaneous connections per public address.", "field port ขนาด 16 bit รองรับ connection พร้อมกันประมาณ 60,000 ตัวต่อ public address"),
        L("Criticisms: routers should only go up to layer 3 but NAT rewrites ports; it breaks the end-to-end principle; servers behind NAT can't be reached without port forwarding or NAT traversal. IPv6 is the real fix for address shortage.", "ข้อวิจารณ์: router ควรทำถึงแค่ layer 3 แต่ NAT แก้ port, ทำลายหลัก end-to-end, server หลัง NAT เข้าถึงไม่ได้ถ้าไม่ทำ port forwarding หรือ NAT traversal วิธีแก้การขาด address ที่แท้จริงคือ IPv6"),
      ]},
      { h: L("IPv6", "IPv6") },
      { list: [
        L("**128-bit** addresses, written in hex: 2001:db8::1 (:: replaces one run of zero groups).", "address **128 bit** เขียนเป็นเลขฐานสิบหก เช่น 2001:db8::1 (:: แทนกลุ่มศูนย์ที่ติดกันได้หนึ่งช่วง)"),
        L("**Fixed 40-byte header**, so routers parse it fast. Adds a **flow label**.", "**header คงที่ 40 byte** router จึงอ่านได้เร็ว และเพิ่ม **flow label**"),
        L("Removed: **no header checksum** (link and transport already check), **no fragmentation at routers** (too big → ICMPv6 *packet too big*, the source fragments), options moved to extension headers.", "สิ่งที่ตัดออก: **ไม่มี header checksum** (link และ transport ตรวจอยู่แล้ว), **router ไม่ fragment** (ใหญ่เกิน → ICMPv6 *packet too big* แล้วต้นทาง fragment เอง), option ย้ายไปเป็น extension header"),
        L("**Transition by tunnelling:** an IPv6 datagram rides as the payload of an IPv4 datagram across IPv4-only routers.", "**ช่วงเปลี่ยนผ่านใช้ tunnelling:** IPv6 datagram ถูกใส่เป็น payload ของ IPv4 datagram เพื่อข้าม router ที่รองรับแค่ IPv4"),
      ]},
      { h: L("ICMP, ping and traceroute", "ICMP, ping และ traceroute") },
      { p: L(
        "**ICMP** is how hosts and routers report network-level problems and answer pings. It sits just above IP and is carried inside IP datagrams (protocol 1). An ICMP error message has a **type**, a **code**, and the IP header plus first 8 bytes of the datagram that caused it, so the sender can tell which packet failed.",
        "**ICMP** คือช่องทางที่ host และ router ใช้รายงานปัญหาระดับ network และตอบ ping อยู่เหนือ IP เล็กน้อยและถูกส่งอยู่ใน IP datagram (protocol 1) ข้อความ error ของ ICMP มี **type**, **code** และ IP header กับ 8 byte แรกของ datagram ที่ทำให้เกิด error ผู้ส่งจึงรู้ว่า packet ไหนมีปัญหา",
      )},
      { code: `type/code  meaning
  0/0      echo reply                     ← ping answer
  8/0      echo request                   ← ping
  3/0      destination network unreachable
  3/1      destination host unreachable
  3/2      destination protocol unreachable
  3/3      destination port unreachable   ← traceroute's last reply
  11/0     TTL expired                    ← traceroute's per-hop reply
  12/0     bad IP header

traceroute
  1. send a set of 3 UDP probes with TTL = 1, then 3 with TTL = 2, …
     (to an unlikely port number)
  2. the n-th router decrements TTL to 0, drops the probe and returns
     ICMP 11/0, usually with its name and address → record the RTT
  3. probes finally reach the destination host; no app is on that port,
     so it returns ICMP 3/3 "port unreachable" → stop`, lang: "text" },
      { tip: L(
        "Why 3 probes per TTL? You get three RTT samples for each hop, and because each probe is routed separately, different routers can occasionally appear at the same hop.",
        "ทำไมส่ง 3 probe ต่อ TTL? จะได้ RTT สามค่าต่อ hop และเพราะแต่ละ probe ถูก route แยกกัน บางครั้ง router ต่างตัวจึงโผล่ที่ hop เดียวกันได้",
      )},
      { summary: [
        L("DHCP DORA over UDP 67/68 gives IP, mask, gateway, DNS.", "DHCP DORA บน UDP 67/68 ให้ IP, mask, gateway, DNS"),
        L("NAT maps (public IP, port) ↔ (private IP, port) in a table.", "NAT จับคู่ (public IP, port) ↔ (private IP, port) ในตาราง"),
        L("IPv6: 128 bits, 40-byte header, no checksum, no router fragmentation.", "IPv6: 128 bit, header 40 byte, ไม่มี checksum, router ไม่ fragment"),
        L("Traceroute = increasing TTL + ICMP time exceeded.", "traceroute = เพิ่ม TTL ทีละหนึ่ง + ICMP time exceeded"),
      ]},
    ],
  },
  {
    title: L("Generalized forwarding, middleboxes and Internet architecture", "Generalized forwarding, middlebox และสถาปัตยกรรม Internet"),
    blocks: [
      { p: L(
        "A normal router forwards on **destination IP only**. **Generalized forwarding** widens this to **match + action**: match any combination of link-, network- and transport-layer header fields, then act. Each switch holds a **flow table** computed and installed by a remote controller. OpenFlow is the standard way to express it.",
        "router ปกติ forward ตาม **IP ปลายทางเท่านั้น** ส่วน **generalized forwarding** ขยายเป็น **match + action**: match field ใดก็ได้ใน header ของ link, network และ transport layer แล้วทำ action แต่ละ switch มี **flow table** ที่ controller ระยะไกลคำนวณและติดตั้งให้ OpenFlow เป็นวิธีมาตรฐานในการเขียน",
      )},
      { code: `Flow table entry = match | action | statistics (packet and byte counters)

Match fields
  link:       ingress port, src MAC, dst MAC, EtherType, VLAN ID, VLAN priority
  network:    src IP, dst IP, IP protocol, ToS
  transport:  src port, dst port

Actions
  forward to port(s) · drop · modify header fields · send to the controller

Examples (* = wildcard)
  dst IP = 51.6.0.8                 → forward(port 6)     IP router
  dst TCP port = 22                 → drop                firewall: block SSH
  src IP = 128.119.1.1              → drop                block one host
  dst MAC = 22:A7:23:11:E1:02       → forward(port 3)     layer-2 switch`, lang: "text" },
      { p: L(
        "One abstraction covers every box: a **router** matches the longest destination prefix and forwards; a **switch** matches the destination MAC and forwards or floods; a **firewall** matches IPs and ports and permits or denies; a **NAT** matches IP and port and rewrites them. Because the controller writes the tables of *all* switches, it can create **network-wide** behaviour, for example sending traffic from hosts 10.3.*.* to 10.2.*.* through a chosen chain of switches, which destination-based routing can't express.",
        "abstraction เดียวครอบคลุมทุกกล่อง: **router** match prefix ปลายทางที่ยาวที่สุดแล้ว forward, **switch** match MAC ปลายทางแล้ว forward หรือ flood, **firewall** match IP และ port แล้วอนุญาตหรือปฏิเสธ, **NAT** match IP และ port แล้วเขียนทับ เพราะ controller เขียนตารางของ switch *ทุกตัว* จึงสร้างพฤติกรรม **ทั้งเครือข่าย** ได้ เช่น ส่ง traffic จาก host 10.3.*.* ไปยัง 10.2.*.* ผ่านลำดับ switch ที่เลือกไว้ ซึ่ง routing ตามปลายทางทำไม่ได้",
      )},
      { tip: L(
        "This is the data-plane half of SDN. The **Software-Defined Systems (SDN)** track goes deeper into flow tables, ONOS and P4, which generalises match + action even further by letting you program the parser and pipeline.",
        "นี่คือครึ่งฝั่ง data plane ของ SDN track **Software-Defined Systems (SDN)** ลงลึกเรื่อง flow table, ONOS และ P4 ซึ่งขยาย match + action ไปอีกขั้นด้วยการให้เขียนโปรแกรม parser และ pipeline เองได้",
      )},
      { h: L("Middleboxes", "Middlebox") },
      { p: L(
        "A **middlebox** is anything on the path between source and destination that does more than standard IP routing: **NAT** (homes, cellular, campuses), **firewalls and IDS** (companies, ISPs), **load balancers** (data centres, service providers), **caches and CDNs**, and application-specific boxes. They began as closed, proprietary hardware; the trend is toward **network function virtualisation (NFV)**: the same functions running as software on ordinary servers, managed with SDN.",
        "**middlebox** คืออะไรก็ตามบนเส้นทางระหว่างต้นทางกับปลายทางที่ทำมากกว่า IP routing มาตรฐาน: **NAT** (บ้าน, มือถือ, มหาวิทยาลัย), **firewall และ IDS** (บริษัท, ISP), **load balancer** (data center, ผู้ให้บริการ), **cache และ CDN** และกล่องเฉพาะ application เดิมเป็น hardware ปิดของผู้ผลิต แนวโน้มคือ **network function virtualisation (NFV)**: ฟังก์ชันเดียวกันรันเป็นซอฟต์แวร์บน server ธรรมดาและจัดการด้วย SDN",
      )},
      { h: L("The IP hourglass and the end-to-end argument", "นาฬิกาทราย IP และ end-to-end argument") },
      { code: `     HTTP  SMTP  DNS  RTP  DASH  QUIC …      many applications
              TCP     UDP
                   IP                           ← the "thin waist": one protocol
        Ethernet  Wi-Fi  PPP  cellular  Bluetooth   every device must speak
          copper   fibre   radio                many links and media`, lang: "text" },
      { list: [
        L("**Thin waist:** there is exactly one network-layer protocol, IP, and every Internet device implements it. Anything above or below can change freely as long as it works with IP. (Middleboxes and NAT have since made the waist a little thicker.)", "**Thin waist:** network layer มี protocol เดียวคือ IP และทุกอุปกรณ์บน Internet ต้องมี ส่วนข้างบนและข้างล่างเปลี่ยนได้อิสระตราบที่ทำงานกับ IP ได้ (middlebox และ NAT ทำให้เอวหนาขึ้นนิดหน่อยในภายหลัง)"),
        L("**Internet architectural principles** (RFC 1958): the goal is connectivity, the tool is IP, and the intelligence is **end to end**, at the edge, not hidden inside the network.", "**หลักสถาปัตยกรรมของ Internet** (RFC 1958): เป้าหมายคือการเชื่อมต่อ, เครื่องมือคือ IP และความฉลาดอยู่ที่ **ปลายทั้งสองด้าน** (edge) ไม่ซ่อนอยู่ในเครือข่าย"),
        L("**End-to-end argument:** a function such as reliable delivery could be built hop by hop inside the network, or end to end in the hosts. Only the endpoints can check it fully (a router can corrupt data in memory between two perfect links), so put it at the ends; in-network versions are just performance optimisations.", "**End-to-end argument:** ฟังก์ชันอย่างการส่งที่น่าเชื่อถือสร้างได้ทั้งแบบ hop by hop ในเครือข่าย หรือแบบ end to end ที่ host แต่มีแค่ปลายทางที่ตรวจได้ครบ (router อาจทำข้อมูลเสียใน memory ระหว่าง link ที่สมบูรณ์สองเส้น) จึงควรทำที่ปลาย ส่วนการทำในเครือข่ายเป็นแค่การเพิ่มประสิทธิภาพ"),
      ]},
      { summary: [
        L("Generalized forwarding = match on many header fields + action (forward, drop, modify, to controller).", "generalized forwarding = match หลาย field ใน header + action (forward, drop, modify, ส่งไป controller)"),
        L("Match + action unifies router, switch, firewall and NAT.", "match + action รวม router, switch, firewall และ NAT ไว้ด้วยกัน"),
        L("Middleboxes: NAT, firewall/IDS, load balancer, cache; moving to NFV.", "middlebox: NAT, firewall/IDS, load balancer, cache กำลังย้ายไปเป็น NFV"),
        L("IP is the thin waist; intelligence lives at the edge (end-to-end argument).", "IP คือเอวคอด ความฉลาดอยู่ที่ edge (end-to-end argument)"),
      ]},
    ],
  },
  {
    title: L("Routing: link state, distance vector, OSPF, BGP", "Routing: link state, distance vector, OSPF, BGP"),
    blocks: [
      { p: L(
        "The network is a graph: routers are nodes, links are edges with costs. Routing finds least-cost paths. **Link-state** algorithms are *global*: every router learns the whole topology and computes paths itself. **Distance-vector** algorithms are *decentralised*: each router only knows its neighbours' estimates and updates iteratively.",
        "เครือข่ายเป็นกราฟ: router คือ node และ link คือ edge ที่มี cost routing หาเส้นทาง cost ต่ำสุด อัลกอริทึม **link-state** เป็นแบบ *global*: ทุก router รู้ topology ทั้งหมดแล้วคำนวณเส้นทางเอง ส่วน **distance-vector** เป็นแบบ *กระจาย*: แต่ละ router รู้แค่ค่าประมาณของเพื่อนบ้านแล้วอัปเดตซ้ำๆ",
      )},
      { h: L("Dijkstra (link state)", "Dijkstra (link state)") },
      { code: `Links: u-v 2, u-x 1, u-w 5, v-x 2, v-w 3, x-w 3, x-y 1, w-y 1, w-z 5, y-z 2
Source u. Each column is D(node), p(node) = cost so far, previous hop.

step  N'        v      w      x      y      z
 0    u         2,u    5,u    1,u    ∞      ∞
 1    ux        2,u    4,x           2,x    ∞
 2    uxy       2,u    3,y                  4,y
 3    uxyv             3,y                  4,y
 4    uxyvw                                 4,y
 5    uxyvwz

Forwarding table at u:  v → (u,v)   x, y, w, z → (u,x)
Complexity O(n²) simple, O(n log n + E) with a heap.`, lang: "text" },
      { p: L(
        "Each step: pick the node **not yet in N'** with the smallest D, add it to N', then for each of its neighbours check whether going through it is cheaper. Ties can be broken either way. To build the forwarding table, trace each destination's predecessors back to the source and keep the **first hop**.",
        "แต่ละขั้น: เลือก node ที่ **ยังไม่อยู่ใน N'** และมี D น้อยที่สุด เพิ่มเข้า N' แล้วตรวจเพื่อนบ้านของมันว่าผ่านมันแล้วถูกกว่าไหม ถ้าเสมอกันเลือกตัวไหนก็ได้ การสร้าง forwarding table ให้ไล่ predecessor ของแต่ละปลายทางย้อนกลับไปหาต้นทาง แล้วเก็บ **hop แรก**",
      )},
      { code: `Practice: links u-v 3, u-w 1, u-x 6, w-v 1, w-x 4, v-y 5, x-y 1, x-z 3, y-z 2
Source u. Try it first, then check:

step  N'        v      w      x      y      z
 0    u         3,u    1,u    6,u    ∞      ∞
 1    uw        2,w           5,w    ∞      ∞
 2    uwv                     5,w    7,v    ∞
 3    uwvx                           6,x    8,x
 4    uwvxy                                 8,x   (via y is also 8: a tie)
 5    uwvxyz

Paths: v = u-w-v (2), x = u-w-x (5), y = u-w-x-y (6), z = u-w-x-z (8)
Forwarding table at u: everything goes out on link (u,w).`, lang: "text" },
      { warn: L(
        "If link costs follow the traffic load, link-state routing can **oscillate**: everyone moves to the cheap path, it becomes expensive, everyone moves back. Real networks avoid load-based costs or randomise update times.",
        "ถ้า cost ของ link ขึ้นกับโหลด routing แบบ link-state อาจ **แกว่ง**: ทุกคนย้ายไปเส้นที่ถูก เส้นนั้นแพงขึ้น ทุกคนย้ายกลับ เครือข่ายจริงจึงเลี่ยง cost ที่ขึ้นกับโหลด หรือสุ่มเวลาอัปเดต",
      )},
      { h: L("Bellman-Ford (distance vector)", "Bellman-Ford (distance vector)") },
      { code: `D_x(y) = min over neighbours v of { c(x,v) + D_v(y) }

Each node: wait for a change (link cost or neighbour's vector),
recompute its vector, and tell its neighbours if it changed.

Example: c(x,y) = 2, c(x,z) = 7, D_y(z) = 1
  D_x(z) = min{ 2 + 1, 7 + 0 } = 3   via y`, lang: "text" },
      { p: L(
        "**Good news travels fast, bad news travels slow.** If a link cost drops, the improvement spreads in a few rounds. If it rises, two routers can keep pointing at each other, each raising its estimate a little per round: the **count-to-infinity** problem. With x–y = 4, y–z = 1, x–z = 50 and x–y rising to 60, it takes 44 rounds before z switches to its direct link. **Poisoned reverse** (z tells y its distance to x is ∞ while z routes through y) fixes two-node loops but not longer ones.",
        "**ข่าวดีไปเร็ว ข่าวร้ายไปช้า** ถ้า cost ลดลง การปรับปรุงกระจายในไม่กี่รอบ ถ้าเพิ่มขึ้น router สองตัวอาจชี้หากันไปมา เพิ่มค่าทีละนิดต่อรอบ: ปัญหา **count-to-infinity** เช่น x–y = 4, y–z = 1, x–z = 50 แล้ว x–y เพิ่มเป็น 60 ต้องใช้ 44 รอบกว่า z จะเปลี่ยนไปใช้ link ตรง **poisoned reverse** (z บอก y ว่าระยะถึง x เป็น ∞ ขณะที่ z ไปผ่าน y) แก้ลูปของสอง node ได้ แต่ลูปที่ยาวกว่านั้นไม่ได้",
      )},
      { code: `                  Link state (LS)          Distance vector (DV)
Message size      flood to all: O(nE)      neighbours only
Convergence       O(n²), may oscillate     varies; loops, count-to-infinity
Robustness        each node computes own   a bad entry spreads to everyone`, lang: "text" },
      { h: L("Hierarchy: autonomous systems", "ลำดับชั้น: autonomous system") },
      { p: L(
        "The Internet is too big for one routing algorithm, and each organisation wants control of its own network. So routers are grouped into **autonomous systems (AS)**. **Intra-AS** routing (inside one AS) optimises performance. **Inter-AS** routing (between ASes) is about **policy**: who carries whose traffic.",
        "Internet ใหญ่เกินกว่าจะใช้ routing อัลกอริทึมเดียว และแต่ละองค์กรก็อยากควบคุมเครือข่ายของตัวเอง router จึงถูกจัดกลุ่มเป็น **autonomous system (AS)** routing แบบ **intra-AS** (ภายใน AS) เน้นประสิทธิภาพ ส่วน **inter-AS** (ระหว่าง AS) เน้น **policy**: ใครยอมส่ง traffic ของใคร",
      )},
      { list: [
        L("**OSPF** (intra-AS): link state with Dijkstra; link-state advertisements flooded to the whole AS; authenticated messages; equal-cost multipath; can split a big AS into **areas** with a backbone.", "**OSPF** (intra-AS): link state ที่ใช้ Dijkstra, flood link-state advertisement ไปทั้ง AS, ข้อความมีการยืนยันตัวตน, รองรับหลายเส้นทางที่ cost เท่ากัน และแบ่ง AS ใหญ่เป็น **area** ที่มี backbone ได้"),
        L("**RIP** (intra-AS, old): distance vector, cost = hop count, maximum 15.", "**RIP** (intra-AS, รุ่นเก่า): distance vector, cost = จำนวน hop สูงสุด 15"),
        L("**BGP** (inter-AS): a **path-vector** protocol over TCP (port 179). **eBGP** sessions run between ASes, **iBGP** spreads what was learned inside the AS. An advertisement is a prefix plus attributes: **AS-PATH** (the ASes it passed through, also used to detect loops) and **NEXT-HOP**.", "**BGP** (inter-AS): protocol แบบ **path-vector** บน TCP (port 179) session **eBGP** อยู่ระหว่าง AS ส่วน **iBGP** กระจายสิ่งที่ได้เรียนรู้ภายใน AS การประกาศคือ prefix พร้อม attribute: **AS-PATH** (AS ที่ผ่านมา ใช้ตรวจลูปด้วย) และ **NEXT-HOP**"),
      ]},
      { code: `BGP route selection, in order
  1. highest local preference       (a policy decision)
  2. shortest AS-PATH
  3. closest NEXT-HOP router        ("hot-potato": leave my AS as fast as possible)
  4. other tie-breakers

Policy example: a customer network attached to two providers
does NOT advertise routes from one provider to the other,
so it never carries transit traffic between them.`, lang: "text" },
      { summary: [
        L("Link state = global map + Dijkstra; distance vector = Bellman-Ford with neighbours.", "link state = แผนที่ทั้งหมด + Dijkstra, distance vector = Bellman-Ford กับเพื่อนบ้าน"),
        L("DV: bad news slow (count-to-infinity); poisoned reverse helps two-node loops only.", "DV: ข่าวร้ายไปช้า (count-to-infinity), poisoned reverse ช่วยได้แค่ลูปสอง node"),
        L("Intra-AS (OSPF, RIP) = performance; inter-AS (BGP) = policy.", "intra-AS (OSPF, RIP) = ประสิทธิภาพ, inter-AS (BGP) = policy"),
        L("BGP: path vector, AS-PATH + NEXT-HOP; local pref → AS-PATH → hot potato.", "BGP: path vector, AS-PATH + NEXT-HOP, local pref → AS-PATH → hot potato"),
      ]},
    ],
  },
  {
    title: L("SDN control plane and network management", "SDN control plane และ network management"),
    blocks: [
      { p: L(
        "Traditionally every router runs its own routing algorithm (**per-router control plane**). With **SDN**, a logically centralised **remote controller** computes the forwarding tables and installs them in the switches. Why bother? It's easier to manage and avoids misconfigurations, the tables can do generalised match + action, and **traffic engineering** becomes possible: with OSPF you can only steer traffic by changing link weights, and you can't split traffic between two paths or route differently by source. The controller can do all of that directly.",
        "แบบดั้งเดิม router ทุกตัวรัน routing algorithm ของตัวเอง (**per-router control plane**) ใน **SDN** มี **remote controller** ที่รวมศูนย์ในเชิงตรรกะคำนวณ forwarding table แล้วติดตั้งให้ switch ทำไมต้องทำ? จัดการง่ายกว่าและเลี่ยงการตั้งค่าผิด, ตารางทำ match + action แบบทั่วไปได้ และทำ **traffic engineering** ได้: กับ OSPF ปรับ traffic ได้แค่ด้วยการเปลี่ยน weight ของ link และแบ่ง traffic ไปสองเส้นทาง หรือ route ต่างกันตามต้นทางไม่ได้ แต่ controller ทำได้ทั้งหมดโดยตรง",
      )},
      { code: `   routing app   access control   load balancer      ← network-control apps
        └──────────── northbound API (REST, intents) ──┐
   ┌───────────────────────────────────────────────────┴┐
   │  SDN controller (network OS): ONOS, OpenDaylight   │
   │   network-wide state: topology, links, flow tables │
   │   distributed, replicated for performance and HA   │
   └──────────── southbound API (OpenFlow) ─────────────┘
        switch        switch        switch               ← data plane`, lang: "text" },
      { list: [
        L("**Controller → switch** OpenFlow messages: *features* (what can you do?), *configure*, *modify-state* (add, delete or change flow entries), *packet-out* (send this packet out of a port).", "ข้อความ OpenFlow **controller → switch**: *features* (ทำอะไรได้บ้าง), *configure*, *modify-state* (เพิ่ม ลบ หรือแก้ flow entry), *packet-out* (ส่ง packet นี้ออก port)"),
        L("**Switch → controller**: *packet-in* (a packet with no matching rule), *flow-removed* (an entry timed out or was deleted), *port status* (a port went up or down).", "**switch → controller**: *packet-in* (packet ที่ไม่มีกฎตรง), *flow-removed* (entry หมดเวลาหรือถูกลบ), *port status* (port ขึ้นหรือล่ม)"),
      ]},
      { code: `Link failure, step by step
  1. switch S1 sees a link fail → OpenFlow port-status message to the controller
  2. the controller updates its link-state view
  3. the Dijkstra routing app (registered for link changes) is notified
  4. it reads the graph, recomputes least-cost paths
  5. it asks the flow-table module for new tables
  6. the controller pushes them to the affected switches with OpenFlow`, lang: "text" },
      { warn: L(
        "SDN challenges: the controller must be robust and scale (it is a distributed system), it is an attack target, real-time and mission-critical traffic still need guarantees, and SDN across *multiple* ISPs (inter-domain) is still largely BGP.",
        "ความท้าทายของ SDN: controller ต้องทนทานและขยายได้ (มันคือ distributed system), เป็นเป้าการโจมตี, traffic แบบ real-time และงานสำคัญยังต้องการการรับประกัน และ SDN ข้าม ISP *หลายราย* (inter-domain) ส่วนใหญ่ยังเป็น BGP",
      )},
      { h: L("Network management", "Network management") },
      { p: L(
        "Network management means monitoring and configuring thousands of devices. The parts: a **managing server** (with human operators), **managed devices** (routers, switches, hosts), each with an **agent** and **data** about its configuration, operational state and statistics, and a **management protocol** between them. Operators can use a CLI per device, SNMP, or NETCONF with YANG.",
        "network management คือการเฝ้าดูและตั้งค่าอุปกรณ์นับพัน ส่วนประกอบ: **managing server** (มีผู้ดูแลที่เป็นคน), **managed device** (router, switch, host) ที่แต่ละตัวมี **agent** และ **data** เกี่ยวกับการตั้งค่า สถานะการทำงานและสถิติ และ **management protocol** ระหว่างกัน ผู้ดูแลใช้ CLI ทีละเครื่อง, SNMP หรือ NETCONF กับ YANG ได้",
      )},
      { code: `SNMP (UDP; agent on port 161, traps to port 162)
  data lives in each device's MIB (Management Information Base)
  two modes: request/response, and trap (device reports an event on its own)

  GetRequest / GetNextRequest / GetBulkRequest   manager → agent  read data
  SetRequest                                     manager → agent  set a MIB value
  Response                                       agent → manager  the answer
  Trap                                           agent → manager  "something happened"

NETCONF (RPC in XML over a secure transport such as TLS or SSH)
  <get-config>   read a configuration     <get>      config + operational state
  <edit-config>  change it (reply <ok> or <rpc-error> with rollback)
  <lock>/<unlock> lock the datastore      <create-subscription> event notifications
  can commit one change atomically across MANY devices

YANG: the data-modelling language that describes NETCONF data, its
structure, types and constraints, so configurations can be checked.`, lang: "text" },
      { summary: [
        L("SDN: per-router control plane → remote controller; easier management and traffic engineering.", "SDN: control plane ในแต่ละ router → remote controller จัดการง่ายขึ้นและทำ traffic engineering ได้"),
        L("Northbound API to apps, southbound (OpenFlow) to switches.", "northbound API ไปหา app ส่วน southbound (OpenFlow) ไปหา switch"),
        L("Switch → controller: packet-in, flow-removed, port status.", "switch → controller: packet-in, flow-removed, port status"),
        L("SNMP: MIB, Get/Set/Response/Trap over UDP. NETCONF: XML RPC, atomic multi-device config, modelled in YANG.", "SNMP: MIB, Get/Set/Response/Trap บน UDP, NETCONF: XML RPC, ตั้งค่าหลายอุปกรณ์แบบ atomic, ใช้ YANG อธิบายข้อมูล"),
      ]},
    ],
  },
  {
    title: L("Link layer: error detection and multiple access", "Link layer: การตรวจ error และ multiple access"),
    blocks: [
      { p: L(
        "The link layer moves a **frame** across **one link** between adjacent nodes. It's implemented in the **network interface card** (NIC). A datagram may cross many different link types on its way (Ethernet, Wi-Fi, fibre), each with its own framing and rules.",
        "link layer ย้าย **frame** ข้าม **link เดียว** ระหว่าง node ที่ติดกัน ทำงานอยู่ใน **network interface card** (NIC) datagram หนึ่งอาจข้าม link หลายแบบระหว่างทาง (Ethernet, Wi-Fi, fibre) ซึ่งแต่ละแบบมีรูปแบบ frame และกฎของตัวเอง",
      )},
      { h: L("Link-layer services", "บริการของ link layer") },
      { list: [
        L("**Framing and link access:** wrap the datagram in a frame with a header and trailer; take turns on a shared medium; MAC addresses (not IP addresses) name the sender and receiver.", "**Framing และการเข้าถึง link:** ห่อ datagram ด้วย frame ที่มี header และ trailer, ผลัดกันใช้สื่อที่แชร์, ใช้ MAC address (ไม่ใช่ IP address) ระบุผู้ส่งและผู้รับ"),
        L("**Reliable delivery between neighbours:** rarely used on low-error links like fibre or twisted pair, but used on wireless links where errors are common. Why also end to end? A link can only fix its own hop; TCP still checks the whole path (the end-to-end argument).", "**การส่งที่น่าเชื่อถือระหว่างเพื่อนบ้าน:** ไม่ค่อยใช้บน link ที่ error น้อยอย่าง fibre หรือสายคู่บิดเกลียว แต่ใช้บน link ไร้สายที่ error บ่อย ทำไมยังต้องมี end to end? link แก้ได้แค่ hop ของตัวเอง TCP ยังต้องตรวจทั้งเส้นทาง (end-to-end argument)"),
        L("**Flow control** between adjacent nodes, **error detection** (drop or ask to resend), **error correction** (fix bits without resending).", "**flow control** ระหว่าง node ที่ติดกัน, **การตรวจ error** (ทิ้งหรือขอให้ส่งใหม่), **การแก้ error** (แก้ bit โดยไม่ต้องส่งใหม่)"),
        L("**Half duplex** (both ends can send, but not at the same time) or **full duplex**.", "**half duplex** (ส่งได้ทั้งสองฝั่ง แต่ไม่พร้อมกัน) หรือ **full duplex**"),
      ]},
      { h: L("Error detection", "การตรวจ error") },
      { list: [
        L("**Single parity bit:** detects any odd number of flipped bits, but misses even ones.", "**parity bit เดียว:** ตรวจได้เมื่อ bit พลิกเป็นจำนวนคี่ แต่พลาดเมื่อพลิกเป็นจำนวนคู่"),
        L("**Two-dimensional parity:** parity for each row and column; can **locate and correct** a single-bit error.", "**parity สองมิติ:** parity ของทุกแถวและหลัก **หาตำแหน่งและแก้** error bit เดียวได้"),
        L("**Internet checksum:** one's-complement sum of 16-bit words; cheap, used in IP/TCP/UDP.", "**Internet checksum:** ผลรวมแบบ one's complement ของ word 16 bit ถูก ใช้ใน IP/TCP/UDP"),
        L("**CRC:** strongest, done in NIC hardware; Ethernet and Wi-Fi use CRC-32. Detects every burst error of r bits or fewer. Common sizes: CRC-8, CRC-16, CRC-32, CRC-64, where an n-bit CRC uses an (n+1)-bit generator.", "**CRC:** แข็งแรงที่สุด ทำใน hardware ของ NIC, Ethernet และ Wi-Fi ใช้ CRC-32 ตรวจ burst error ที่ยาวไม่เกิน r bit ได้ทั้งหมด ขนาดที่ใช้บ่อย: CRC-8, CRC-16, CRC-32, CRC-64 โดย CRC n bit ใช้ generator ยาว n+1 bit"),
      ]},
      { code: `Internet checksum of two 16-bit words
    1011 0011 0101 0110
  + 1100 1010 1001 0011
  ─────────────────────
  1 0111 1101 1110 1001     ← carry out of the top bit
  wrap the carry around: + 1
    0111 1101 1110 1010     sum
    1000 0010 0001 0101     checksum = flip every bit of the sum

Receiver: add both words AND the checksum (with wraparound) → 1111 1111 1111 1111.
Any 0 bit means an error. It can miss errors that cancel out, e.g. two flips
in the same bit column in opposite directions.`, lang: "text" },
      { code: `CRC: data D, generator G of r+1 bits. Append r zero bits, divide by G
using XOR (modulo-2, no carries). The remainder R is sent after D.

D = 101110, G = 1001 (r = 3)

  101110000 ÷ 1001
  1001
  ----
   0101
   0000      (leading bit 0 → XOR with 0000)
   ----
    1010
    1001
    ----
     0110
     0000
     ----
      1100
      1001
      ----
       1010
       1001
       ----
        011   ← R

Send 101110 011. Receiver divides all 9 bits by G: remainder 0 = no error detected.`, lang: "text" },
      { h: L("Multiple access: sharing one medium", "Multiple access: การใช้สื่อเดียวร่วมกัน") },
      { p: L(
        "On a broadcast link (old shared Ethernet, Wi-Fi, cable) two nodes transmitting at once **collide**. Three families of MAC protocol share the channel:",
        "บน link แบบ broadcast (Ethernet แบบแชร์รุ่นเก่า, Wi-Fi, cable) ถ้าสอง node ส่งพร้อมกันจะ **ชนกัน (collide)** MAC protocol สามตระกูลใช้แบ่ง channel:",
      )},
      { tip: L(
        "The **ideal** multiple access protocol on a channel of rate R: (1) one active node can send at rate R; (2) M active nodes each get R/M on average; (3) fully decentralised, with no master node and no clock or slot synchronisation; (4) simple. Judge each protocol below against these four.",
        "multiple access protocol ที่ **ดีที่สุด** บน channel อัตรา R: (1) ถ้าส่งอยู่ node เดียวต้องได้อัตรา R, (2) ถ้า M node ส่งพร้อมกันได้เฉลี่ยคนละ R/M, (3) กระจายเต็มที่ ไม่มี master node ไม่ต้อง sync นาฬิกาหรือ slot, (4) เรียบง่าย ใช้สี่ข้อนี้ประเมินแต่ละ protocol ด้านล่าง",
      )},
      { list: [
        L("**Channel partitioning:** TDMA (time slots), FDMA (frequency bands), CDMA (codes). Fair and collision-free, but a lone sender still gets only 1/N of the rate.", "**แบ่ง channel:** TDMA (ช่วงเวลา), FDMA (ช่วงความถี่), CDMA (รหัส) ยุติธรรมและไม่ชน แต่ถ้าส่งอยู่คนเดียวก็ยังได้แค่ 1/N ของอัตรา"),
        L("**Random access:** send at full rate; on collision, wait a random time. Slotted ALOHA reaches at most **1/e ≈ 37%** efficiency, pure ALOHA **1/(2e) ≈ 18%**. **CSMA** listens first (carrier sense); **CSMA/CD** also aborts as soon as it detects a collision.", "**random access:** ส่งเต็มอัตรา ถ้าชนก็รอเวลาสุ่ม slotted ALOHA ได้ประสิทธิภาพสูงสุด **1/e ≈ 37%** pure ALOHA ได้ **1/(2e) ≈ 18%** **CSMA** ฟังก่อนส่ง (carrier sense) ส่วน **CSMA/CD** ยังหยุดทันทีเมื่อตรวจพบการชน"),
        L("**Taking turns:** polling by a master, or passing a token. No collisions and full rate for one sender, but the master or token is a single point of failure, plus polling overhead.", "**ผลัดกัน:** master ไล่ถาม (polling) หรือส่ง token ต่อกัน ไม่ชนและส่งเต็มอัตราได้ แต่ master หรือ token เป็นจุดล้มเดียว และมี overhead ของการถาม"),
      ]},
      { code: `Ethernet CSMA/CD with binary exponential backoff
  1. sense the channel; idle → transmit, busy → wait until idle
  2. collision detected → abort and send a jam signal
  3. after the m-th collision, choose K at random from {0, 1, …, 2^m − 1}
     and wait K × 512 bit times; go to 1   (m capped at 10)

Why collisions still happen: propagation delay. B may not hear A's signal yet.
Minimum frame 64 bytes, so a sender is still transmitting when a collision
from the far end of the cable returns.`, lang: "text" },
      { h: L("Cable access uses all three", "Cable access ใช้ทั้งสามแบบ") },
      { p: L(
        "A cable network (**DOCSIS**) mixes every family. **FDM** splits the cable into downstream and upstream frequency channels; downstream is a broadcast from one sender, the **CMTS** at the cable headend, so it has no contention. Upstream is shared by many homes and uses **TDM** minislots: the CMTS sends a **MAP** frame assigning slots, and modems ask for slots by sending requests in contention slots with **random access** and binary backoff.",
        "เครือข่าย cable (**DOCSIS**) ผสมทุกตระกูล **FDM** แบ่งสาย cable เป็น channel ความถี่ขาลงและขาขึ้น ขาลงเป็น broadcast จากผู้ส่งคนเดียวคือ **CMTS** ที่ cable headend จึงไม่มีการแย่ง ขาขึ้นใช้ร่วมกันหลายบ้านและใช้ minislot แบบ **TDM**: CMTS ส่ง frame **MAP** เพื่อแจกช่อง และ modem ขอช่องด้วยการส่ง request ใน slot แบบแย่งชิงโดยใช้ **random access** และ binary backoff",
      )},
      { list: [
        L("**Partitioning:** TDMA, FDMA, CDMA.", "**แบ่ง channel:** TDMA, FDMA, CDMA"),
        L("**Random access:** ALOHA, slotted ALOHA, CSMA, CSMA/CD (Ethernet), CSMA/CA (802.11). Carrier sensing is easy on wires, hard on wireless.", "**random access:** ALOHA, slotted ALOHA, CSMA, CSMA/CD (Ethernet), CSMA/CA (802.11) carrier sense ทำง่ายบนสาย แต่ยากบนไร้สาย"),
        L("**Taking turns:** polling (Bluetooth), token passing (FDDI, token ring).", "**ผลัดกัน:** polling (Bluetooth), token passing (FDDI, token ring)"),
      ]},
      { summary: [
        L("Parity detects odd errors; 2-D parity corrects one; CRC is the strongest, in hardware.", "parity ตรวจ error จำนวนคี่, parity สองมิติแก้ได้หนึ่ง bit, CRC แข็งแรงที่สุดและทำใน hardware"),
        L("CRC = modulo-2 division by G; append the r-bit remainder.", "CRC = หารแบบ modulo-2 ด้วย G แล้วต่อเศษ r bit ท้าย"),
        L("MAC families: partitioning, random access, taking turns.", "ตระกูล MAC: แบ่ง channel, random access, ผลัดกัน"),
        L("Slotted ALOHA 37%, pure 18%; CSMA/CD backoff K ∈ {0 … 2^m − 1}.", "slotted ALOHA 37%, pure 18%, CSMA/CD backoff K ∈ {0 … 2^m − 1}"),
      ]},
    ],
  },
  {
    title: L("LANs: MAC addresses, ARP, Ethernet, switches, VLANs", "LAN: MAC address, ARP, Ethernet, switch, VLAN"),
    blocks: [
      { p: L(
        "A **MAC address** is 48 bits, burned into the NIC, written like 1A:2F:BB:76:09:AD. It's **flat** (portable: the same wherever the laptop goes), like a national ID number. An IP address is **hierarchical** and depends on which subnet you're attached to, like a postal address. FF:FF:FF:FF:FF:FF is the broadcast address.",
        "**MAC address** ยาว 48 bit ฝังอยู่ใน NIC เขียนแบบ 1A:2F:BB:76:09:AD เป็นแบบ **flat** (พกพาได้ เหมือนเดิมไม่ว่า laptop ไปที่ไหน) คล้ายเลขบัตรประชาชน ส่วน IP address เป็นแบบ **ลำดับชั้น** และขึ้นกับ subnet ที่ต่ออยู่ คล้ายที่อยู่ไปรษณีย์ FF:FF:FF:FF:FF:FF คือ broadcast address",
      )},
      { h: L("ARP: IP → MAC on the same subnet", "ARP: IP → MAC ใน subnet เดียวกัน") },
      { code: `A (IP .1) wants to send to B (IP .2) on the same LAN, MAC unknown:
  A → FF:FF:FF:FF:FF:FF   ARP request  "who has 192.168.1.2? tell .1"
  B → A (unicast)         ARP reply    "192.168.1.2 is at 49:BD:D2:C7:56:2A"
  A caches it in its ARP table for a few minutes (soft state)

Sending OFF the subnet, to a server elsewhere:
  frame dst MAC = the ROUTER's MAC (the default gateway, found with ARP)
  datagram dst IP = the SERVER's IP
  The router strips the frame, forwards the datagram, builds a new frame.`, lang: "text" },
      { warn: L(
        "ARP has no authentication, so any host can answer for any IP. **ARP spoofing** makes victims send their traffic to an attacker (man in the middle). Defences: static ARP entries for gateways, dynamic ARP inspection on switches.",
        "ARP ไม่มีการยืนยันตัวตน host ไหนก็ตอบแทน IP ใดก็ได้ **ARP spoofing** ทำให้เหยื่อส่ง traffic ไปให้ผู้โจมตี (man in the middle) วิธีป้องกัน: ตั้ง ARP ของ gateway แบบ static, dynamic ARP inspection บน switch",
      )},
      { h: L("The Ethernet frame", "Ethernet frame") },
      { code: `┌──────────┬─────────┬─────────┬──────┬────────────────┬─────┐
│ preamble │ dst MAC │ src MAC │ type │ data           │ CRC │
│ 8 bytes  │ 6       │ 6       │ 2    │ 46 – 1500      │ 4   │
└──────────┴─────────┴─────────┴──────┴────────────────┴─────┘
type: 0x0800 IPv4 · 0x0806 ARP · 0x86DD IPv6
preamble: 7 bytes of 10101010 then 1 byte 10101011, to sync the receiver's clock
Connectionless and unreliable: a frame with a bad CRC is just dropped, and no
ACKs or NAKs are sent (TCP recovers if needed).
A NIC passes a frame up only if the destination is its own MAC or broadcast.
802.3 standards share this frame and MAC protocol, at speeds from 10 Mbps to
400 Gbps, over copper (…BASE-T) or fibre (…BASE-SX/LX).`, lang: "text" },
      { h: L("Switches learn by themselves", "switch เรียนรู้เอง") },
      { list: [
        L("A switch is **transparent** (hosts don't know it exists) and **plug-and-play**. Each port is its own collision domain, so with full-duplex links there are no collisions at all.", "switch **โปร่งใส** (host ไม่รู้ว่ามีอยู่) และ **เสียบแล้วใช้ได้เลย** แต่ละ port เป็น collision domain ของตัวเอง เมื่อใช้ link แบบ full duplex จึงไม่มีการชนเลย"),
        L("**Self-learning:** when a frame arrives, record (source MAC, incoming port, time) in the switch table.", "**self-learning:** เมื่อ frame เข้ามา บันทึก (MAC ต้นทาง, port ที่เข้า, เวลา) ลงใน switch table"),
        L("**Forwarding:** destination known → send out that one port (or drop it if it's the incoming port). Unknown → **flood** to all other ports.", "**forwarding:** รู้ปลายทาง → ส่งออก port นั้นช่องเดียว (หรือทิ้งถ้าเป็น port ที่เข้ามา) ไม่รู้ → **flood** ไปทุก port อื่น"),
        L("**Switch vs router:** switches are layer 2, learn by themselves, but need a loop-free (spanning tree) topology and flood broadcasts everywhere. Routers are layer 3, need configuration, but contain broadcasts and use the best paths.", "**switch กับ router:** switch อยู่ layer 2 เรียนรู้เอง แต่ต้องมี topology ไม่มีลูป (spanning tree) และ flood broadcast ไปทั่ว router อยู่ layer 3 ต้องตั้งค่า แต่จำกัด broadcast และใช้เส้นทางที่ดีที่สุดได้"),
      ]},
      { h: L("A real campus network (exam-style question)", "เครือข่ายมหาวิทยาลัยจริง (แนวข้อสอบ)") },
      { p: L(
        "A typical exam question shows a campus diagram and asks which protocol runs at each tier, and why. A large university network looks like this, from the outside in:",
        "ข้อสอบมักให้แผนภาพเครือข่ายมหาวิทยาลัย แล้วถามว่าแต่ละชั้นใช้ protocol อะไรและเพราะอะไร เครือข่ายมหาวิทยาลัยขนาดใหญ่มีหน้าตาแบบนี้ จากนอกเข้าใน:",
      )},
      { code: `          Internet / upstream ISPs
                 │  eBGP          inter-domain routing to other ASes (10–100G)
         ┌── border routers ──┐   + firewalls
         │       iBGP         │   share the external routes inside the campus AS
         └────── core ────────┘   intra-domain routing: IS-IS or OSPF (40–100G)
         ┌─────┬─────┬─────┬────────┐
       agg1  agg2  agg3  agg4   data centre, Wi-Fi controllers
         │     │     │     │      aggregation routers, still IS-IS/OSPF
     building switches            layer-2 Ethernet switching, VLANs (1–10G)
         │
   wired jacks, Wi-Fi access points → tens of thousands of end devices

Why the split?  eBGP = policy with other organisations; IS-IS/OSPF = fast,
least-cost routing inside; layer-2 switches = plug-and-play, cheap, self-learning
near the users. Routers between tiers contain broadcast traffic.`, lang: "text" },
      { p: L(
        "**Switches vs routers**, side by side: both are store-and-forward and both have forwarding tables. Routers examine **network-layer** headers and compute tables with **routing algorithms on IP addresses**. Switches examine **link-layer** headers and build tables by **flooding and learning MAC addresses**. (With SDN, both are just match + action tables installed by a controller.)",
        "**switch กับ router** เทียบกัน: ทั้งคู่เป็น store-and-forward และมี forwarding table router ดู header ของ **network layer** และคำนวณตารางด้วย **routing algorithm บน IP address** ส่วน switch ดู header ของ **link layer** และสร้างตารางด้วย **การ flood และเรียนรู้ MAC address** (ใน SDN ทั้งคู่เป็นแค่ตาราง match + action ที่ controller ติดตั้งให้)",
      )},
      { h: L("VLANs", "VLAN") },
      { p: L(
        "A **VLAN** splits one physical switch into several virtual LANs, each its own broadcast domain, for isolation and less broadcast traffic. Ports are assigned to VLANs. A **trunk port** carries several VLANs between switches, adding an **802.1Q tag** (12-bit VLAN ID, so up to 4094 VLANs) to each frame. Traffic between VLANs must go through a router.",
        "**VLAN** แบ่ง switch ตัวเดียวเป็นหลาย LAN เสมือน แต่ละอันเป็น broadcast domain ของตัวเอง เพื่อแยกกันและลด traffic broadcast port ถูกกำหนดให้อยู่ใน VLAN ส่วน **trunk port** ส่งหลาย VLAN ระหว่าง switch โดยเติม **tag 802.1Q** (VLAN ID 12 bit ได้สูงสุด 4094 VLAN) ให้แต่ละ frame traffic ระหว่าง VLAN ต้องผ่าน router",
      )},
      { summary: [
        L("MAC = 48-bit flat; IP = hierarchical.", "MAC = 48 bit แบบ flat, IP = แบบลำดับชั้น"),
        L("ARP broadcasts a request, gets a unicast reply, caches it. Off-subnet → gateway's MAC.", "ARP broadcast คำถาม ได้คำตอบแบบ unicast แล้ว cache ไว้ ถ้านอก subnet → ใช้ MAC ของ gateway"),
        L("Ethernet: 46–1500 data bytes, CRC-32, type 0x0800/0x0806.", "Ethernet: data 46–1500 byte, CRC-32, type 0x0800/0x0806"),
        L("Switches self-learn source MACs and flood unknown destinations.", "switch เรียนรู้ MAC ต้นทางเองและ flood ปลายทางที่ไม่รู้จัก"),
        L("VLAN = separate broadcast domains; 802.1Q tags on trunks.", "VLAN = broadcast domain แยกกัน, ใช้ tag 802.1Q บน trunk"),
      ]},
    ],
  },
  {
    title: L("MPLS and datacenter networks", "MPLS และเครือข่าย datacenter"),
    blocks: [
      { h: L("MPLS: forwarding on labels", "MPLS: forwarding ด้วย label") },
      { p: L(
        "**Multiprotocol Label Switching** speeds up forwarding inside a provider network by putting a short fixed-length **label** in front of the IP datagram. Label-switched routers look up an exact label instead of doing longest prefix match. The idea is borrowed from virtual circuits, but the IP datagram inside keeps its normal addresses.",
        "**Multiprotocol Label Switching** เร่งการ forward ในเครือข่ายของผู้ให้บริการด้วยการแปะ **label** สั้นความยาวคงที่ไว้หน้า IP datagram router แบบ label-switched ค้น label ตรงตัวแทนการทำ longest prefix match แนวคิดยืมมาจาก virtual circuit แต่ IP datagram ข้างในยังมี address ตามปกติ",
      )},
      { code: `Ethernet header | MPLS header | IP header | rest of the frame
MPLS header (32 bits): label 20 · Exp (class of service) 3 · S (bottom of stack) 1 · TTL 8

Label swapping, path R4 → R3 → R2 → R1 → destination A
  router  in label  out label  dest  out interface
  R4        –          10       A        1         ← ingress: classify, push label
  R3       10           6       A        1
  R2        6           8       A        0
  R1        8           –       A        0         ← egress: pop label, IP takes over
Labels only mean something on one link, so each router rewrites them.`, lang: "text" },
      { list: [
        L("**Why MPLS:** IP routing picks a path from the **destination address alone**. MPLS can send flows to the same destination along **different paths** (traffic engineering), and switch to a precomputed backup path when a link fails (**fast reroute**). It also carries VPNs for business customers.", "**ทำไมต้อง MPLS:** IP routing เลือกเส้นทางจาก **address ปลายทางเท่านั้น** MPLS ส่ง flow ที่ไปปลายทางเดียวกันด้วย **เส้นทางต่างกัน** ได้ (traffic engineering) และสลับไปเส้นทางสำรองที่คำนวณไว้แล้วเมื่อ link ล่ม (**fast reroute**) และยังใช้ทำ VPN ให้ลูกค้าธุรกิจ"),
        L("**Signalling:** RSVP-TE sets up label paths, using link information that OSPF/IS-IS flood with extra traffic-engineering fields.", "**Signalling:** RSVP-TE ตั้งเส้นทาง label โดยใช้ข้อมูล link ที่ OSPF/IS-IS flood ไว้พร้อม field สำหรับ traffic engineering"),
      ]},
      { h: L("Inside a datacenter", "ภายใน datacenter") },
      { p: L(
        "Large datacenters hold tens to hundreds of thousands of servers serving search, video, social media and cloud tenants. The network must handle huge east-west traffic between servers, stay up when parts fail, and squeeze the most out of the hardware.",
        "datacenter ขนาดใหญ่มี server หลักหมื่นถึงหลักแสนเครื่องที่ให้บริการค้นหา วิดีโอ โซเชียลมีเดีย และลูกค้า cloud เครือข่ายต้องรับ traffic แนวนอน (east-west) ระหว่าง server ปริมาณมหาศาล, ทำงานต่อได้เมื่อบางส่วนล่ม และใช้ hardware ให้คุ้มที่สุด",
      )},
      { code: `                  border routers          ← links to the outside world
             ┌─────────┴─────────┐
           tier-1 switches               each connects to ~16 tier-2 switches
        ┌──────┴──────┐
      tier-2 switches                    each connects to ~16 ToR switches
     ┌───┴───┐
   ToR switches  (Top of Rack, one per rack; 100–400G Ethernet to the servers)
     │
   rack of 20–40 server blades

Many equal-cost paths between any two racks → spread flows across them
(ECMP), and survive switch or link failures.`, lang: "text" },
      { list: [
        L("**Load balancer** (application-layer routing): receives external requests, picks a server inside to do the work, and returns the result, hiding the datacenter's internals from the client.", "**Load balancer** (routing ระดับ application): รับ request จากภายนอก เลือก server ข้างในให้ทำงาน แล้วส่งผลกลับ โดยซ่อนรายละเอียดภายใน datacenter จาก client"),
        L("**Link layer:** RoCE, remote DMA over converged Ethernet, lets one server read another's memory with very low latency.", "**Link layer:** RoCE (remote DMA over converged Ethernet) ให้ server หนึ่งอ่าน memory ของอีกเครื่องได้ด้วย latency ต่ำมาก"),
        L("**Transport:** ECN-based congestion control (DCTCP, DCQCN) keeps queues short; some designs try hop-by-hop backpressure.", "**Transport:** congestion control ที่ใช้ ECN (DCTCP, DCQCN) ทำให้ queue สั้น บางแบบทดลองใช้ backpressure ทีละ hop"),
        L("**Routing and management:** SDN is used widely inside and between datacenters (Google's Orion, for example); related services and data are placed in the same or nearby racks to avoid crossing tier-1/tier-2 switches.", "**Routing และการจัดการ:** ใช้ SDN อย่างแพร่หลายภายในและระหว่าง datacenter (เช่น Orion ของ Google) และวาง service กับข้อมูลที่เกี่ยวข้องไว้ใน rack เดียวกันหรือใกล้กัน เพื่อไม่ต้องข้าม switch ชั้น tier-1/tier-2"),
      ]},
      { summary: [
        L("MPLS: 20-bit label, swapped at each router; enables traffic engineering, fast reroute, VPNs.", "MPLS: label 20 bit เปลี่ยนที่ทุก router ทำ traffic engineering, fast reroute และ VPN ได้"),
        L("IP picks paths by destination only; MPLS can use different paths per flow.", "IP เลือกเส้นทางตามปลายทางอย่างเดียว ส่วน MPLS ใช้เส้นทางต่างกันต่อ flow ได้"),
        L("Datacenter: border → tier-1 → tier-2 → ToR → racks; many paths for load and failures.", "datacenter: border → tier-1 → tier-2 → ToR → rack มีหลายเส้นทางเพื่อกระจายโหลดและรับความล้มเหลว"),
        L("Load balancers, RDMA/RoCE, ECN congestion control, SDN, locality.", "load balancer, RDMA/RoCE, congestion control แบบ ECN, SDN, การวางให้ใกล้กัน"),
      ]},
    ],
  },
  {
    title: L("Wireless and mobile networks", "เครือข่ายไร้สายและเคลื่อนที่"),
    blocks: [
      { p: L(
        "Wireless links are harder than wires: the signal **weakens with distance** (path loss), suffers **interference** from other devices on the same band, and arrives along several paths that interfere with each other (**multipath**). So bit error rates are higher, and senders adapt their modulation to the **signal-to-noise ratio**: higher SNR allows faster modulation for the same error rate.",
        "link ไร้สายยากกว่าสาย: สัญญาณ **อ่อนลงตามระยะทาง** (path loss), โดน **รบกวน** จากอุปกรณ์อื่นในย่านเดียวกัน และมาถึงหลายเส้นทางที่ทับกัน (**multipath**) อัตรา bit error จึงสูงกว่า และผู้ส่งต้องปรับ modulation ตาม **signal-to-noise ratio**: SNR สูงใช้ modulation ที่เร็วขึ้นได้ที่อัตรา error เท่าเดิม",
      )},
      { h: L("The hidden terminal problem", "ปัญหา hidden terminal") },
      { code: `A ))))     B     (((( C
A and C can both reach B but can't hear each other
(distance or a wall). Carrier sense doesn't help: A thinks the channel
is idle while C is sending, and their frames collide at B.`, lang: "text" },
      { h: L("802.11 (Wi-Fi) uses CSMA/CA", "802.11 (Wi-Fi) ใช้ CSMA/CA") },
      { p: L(
        "A Wi-Fi radio can't detect collisions while sending (its own signal drowns everything out, and hidden terminals exist anyway), so Wi-Fi **avoids** collisions instead and confirms every frame with an **ACK**.",
        "วิทยุ Wi-Fi ตรวจการชนขณะส่งไม่ได้ (สัญญาณของตัวเองกลบทุกอย่าง และยังมี hidden terminal อยู่) Wi-Fi จึง **หลีกเลี่ยง** การชนแทน และยืนยันทุก frame ด้วย **ACK**",
      )},
      { code: `Sender
  1. channel idle for DIFS → transmit the whole frame (no collision detection)
  2. channel busy → pick a random backoff; count down only while idle;
     transmit at 0
  3. no ACK → double the backoff range, go to 2
Receiver
  frame OK → wait SIFS (shorter than DIFS, so the ACK goes first) → send ACK

Optional RTS/CTS for long frames:
  sender → AP: RTS (short)   AP → everyone: CTS   → all others stay quiet
  The CTS reaches hidden terminals too. Collisions can only hit the short RTS.`, lang: "text" },
      { list: [
        L("A **BSS** is one access point (AP) and its hosts. The AP sends **beacons** with its SSID; hosts scan passively (listen) or actively (send probe requests), then associate and authenticate.", "**BSS** คือ access point (AP) หนึ่งตัวกับ host ของมัน AP ส่ง **beacon** ที่มี SSID host สแกนแบบ passive (ฟัง) หรือ active (ส่ง probe request) แล้ว associate และยืนยันตัวตน"),
        L("An 802.11 frame has up to **four addresses**: usually the receiver (AP), the transmitter (host) and the router interface beyond the AP. The AP rewrites it into a normal Ethernet frame for the wired side.", "frame ของ 802.11 มี address ได้ถึง **สี่ตัว** ปกติคือผู้รับ (AP), ผู้ส่ง (host) และ interface ของ router ที่อยู่หลัง AP แล้ว AP แปลงเป็น Ethernet frame ปกติสำหรับฝั่งสาย"),
        L("Moving between APs in the same subnet keeps the IP address; the switch relearns the host's new port from its next frame.", "การย้ายระหว่าง AP ใน subnet เดียวกันยังคง IP address เดิม switch จะเรียนรู้ port ใหม่ของ host จาก frame ถัดไป"),
      ]},
      { h: L("Cellular and mobility", "Cellular และการเคลื่อนที่") },
      { p: L(
        "In 4G/5G, phones attach to a **base station**. Mobility is handled by the network: a **home network** keeps track of where the subscriber is, and traffic is tunnelled to the current **visited network**. A **handover** moves an active connection from one base station to the next without changing the phone's IP address.",
        "ใน 4G/5G โทรศัพท์เชื่อมกับ **base station** การเคลื่อนที่จัดการโดยเครือข่าย: **home network** ติดตามว่าผู้ใช้อยู่ที่ไหน และ traffic ถูก tunnel ไปยัง **visited network** ปัจจุบัน **handover** ย้าย connection ที่ใช้อยู่จาก base station หนึ่งไปอีกตัวโดยไม่เปลี่ยน IP address ของโทรศัพท์",
      )},
      { summary: [
        L("Wireless: path loss, interference, multipath → more errors, rate adapts to SNR.", "ไร้สาย: path loss, การรบกวน, multipath → error มากขึ้น อัตราปรับตาม SNR"),
        L("Hidden terminals break carrier sense.", "hidden terminal ทำให้ carrier sense ใช้ไม่ได้"),
        L("CSMA/CA: DIFS, random backoff, link-layer ACK after SIFS; RTS/CTS reserves the channel.", "CSMA/CA: DIFS, backoff แบบสุ่ม, ACK ระดับ link หลัง SIFS, RTS/CTS จอง channel"),
        L("Cellular: home network tracks the user; handover keeps the connection.", "cellular: home network ติดตามผู้ใช้, handover รักษา connection ไว้"),
      ]},
    ],
  },
  {
    title: L("A day in the life of a web request", "หนึ่งวันของ web request"),
    blocks: [
      { p: L(
        "A student plugs a laptop into the campus network and opens www.google.com. Every protocol in this course takes part. This is a common final-exam question: list the steps in order and name the protocol and layer at each one.",
        "นิสิตเสียบ laptop เข้าเครือข่ายมหาวิทยาลัยแล้วเปิด www.google.com ทุก protocol ในวิชานี้มีส่วนร่วม นี่เป็นคำถามที่ออก final บ่อย: เรียงขั้นตอนตามลำดับ และบอก protocol กับ layer ของแต่ละขั้น",
      )},
      { code: `1. DHCP      laptop has no IP. DHCP DISCOVER in UDP in IP (to 255.255.255.255)
             in an Ethernet broadcast frame (FF:…:FF). The switch floods it.
             DHCP server answers: IP address, mask, gateway, DNS server.
2. ARP       to reach the DNS server (off-subnet) the frame must go to the
             gateway. ARP broadcast "who has <gateway IP>?" → router's MAC.
3. DNS       DNS query in UDP to port 53 → gateway → campus network → DNS
             server. Routes there were set up by OSPF inside the campus and
             BGP between ISPs. Reply: the IP of www.google.com.
4. TCP       3-way handshake (SYN, SYN-ACK, ACK) to the server's port 443.
5. TLS       handshake: certificate, key exchange → encrypted channel.
6. HTTP      GET / → 200 OK with HTML. The browser fetches more objects
             (persistent connection / HTTP/2), maybe from a CDN chosen by DNS.

Every hop: the router does longest prefix match, decrements TTL, and builds
a new link-layer frame. Switches forward by MAC. TCP congestion control
paces the whole transfer.`, lang: "text" },
      { h: L("Tools to see it for yourself", "เครื่องมือที่ใช้ดูด้วยตัวเอง") },
      { code: `ip addr / ifconfig            # your IP, mask, MAC
ip route / netstat -rn        # routing table, default gateway
ip neigh / arp -a             # ARP cache
ping 8.8.8.8                  # ICMP echo: reachability + RTT
traceroute 8.8.8.8            # path via TTL + ICMP time exceeded
dig www.example.com           # DNS lookup
curl -v https://example.com   # TLS + HTTP request/response headers
ss -tan / netstat -an         # open TCP connections and their states
sudo tcpdump -i any port 53   # capture packets (Wireshark for a GUI)`, lang: "bash" },
      { tip: L(
        "In Wireshark, filters like `dns`, `tcp.flags.syn == 1`, `http` or `arp` let you watch each step of the list above. Capture while running `curl` to see DNS, the TCP handshake and TLS one after another.",
        "ใน Wireshark ตัวกรองอย่าง `dns`, `tcp.flags.syn == 1`, `http` หรือ `arp` ให้ดูแต่ละขั้นในรายการข้างบนได้ ลอง capture ระหว่างรัน `curl` จะเห็น DNS, TCP handshake และ TLS ตามลำดับ",
      )},
      { summary: [
        L("DHCP → ARP (gateway) → DNS → TCP handshake → TLS → HTTP.", "DHCP → ARP (gateway) → DNS → TCP handshake → TLS → HTTP"),
        L("Frames change at every hop; the IP datagram's addresses don't (except through NAT).", "frame เปลี่ยนทุก hop แต่ address ของ IP datagram ไม่เปลี่ยน (ยกเว้นผ่าน NAT)"),
        L("OSPF and BGP built the routes before the request ever started.", "OSPF และ BGP สร้างเส้นทางไว้ก่อนที่ request จะเริ่มเสียอีก"),
      ]},
    ],
  },
];
