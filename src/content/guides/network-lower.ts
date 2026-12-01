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
      { h: L("Inside a router", "ภายใน router") },
      { list: [
        L("**Input ports** terminate the link, then look up the destination and queue the packet if the fabric is busy.", "**Input port** รับจาก link แล้วค้นปลายทาง และเข้า queue ถ้า fabric ยังไม่ว่าง"),
        L("**Switching fabric** moves packets from inputs to outputs: through memory, a shared bus, or an interconnection network (crossbar).", "**Switching fabric** ย้าย packet จาก input ไป output: ผ่าน memory, bus ที่ใช้ร่วมกัน หรือ interconnection network (crossbar)"),
        L("**Output ports** queue packets when they arrive faster than the link can send. Full buffer → **drop**. A **scheduler** picks what goes next: FIFO, priority, round robin or weighted fair queueing.", "**Output port** เก็บ packet เข้า queue เมื่อมาเร็วกว่าที่ link ส่งได้ ถ้า buffer เต็ม → **drop** ส่วน **scheduler** เลือกว่าตัวไหนไปก่อน: FIFO, priority, round robin หรือ weighted fair queueing"),
        L("**Head-of-line (HOL) blocking:** at an input queue, the packet at the front waits for a busy output, and blocks packets behind it whose outputs are free.", "**Head-of-line (HOL) blocking:** ใน input queue packet หัวแถวรอ output ที่ไม่ว่าง และขวาง packet ข้างหลังที่ output ว่างอยู่"),
      ]},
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
        L("Router = input ports + fabric + output queues + scheduler; HOL blocking at inputs.", "router = input port + fabric + output queue + scheduler และมี HOL blocking ที่ input"),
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
      { code: `ICMP rides inside IP (protocol 1). Common type/code:
  0/0   echo reply              ← ping answer
  8/0   echo request            ← ping
  3/x   destination unreachable (3/3 = port unreachable)
  11/0  TTL expired             ← traceroute uses this

traceroute: send probes with TTL = 1, 2, 3, …
  the router where TTL hits 0 replies "time exceeded" → you learn its address and RTT
  the destination finally replies "port unreachable" (UDP) or echo reply → stop`, lang: "text" },
      { summary: [
        L("DHCP DORA over UDP 67/68 gives IP, mask, gateway, DNS.", "DHCP DORA บน UDP 67/68 ให้ IP, mask, gateway, DNS"),
        L("NAT maps (public IP, port) ↔ (private IP, port) in a table.", "NAT จับคู่ (public IP, port) ↔ (private IP, port) ในตาราง"),
        L("IPv6: 128 bits, 40-byte header, no checksum, no router fragmentation.", "IPv6: 128 bit, header 40 byte, ไม่มี checksum, router ไม่ fragment"),
        L("Traceroute = increasing TTL + ICMP time exceeded.", "traceroute = เพิ่ม TTL ทีละหนึ่ง + ICMP time exceeded"),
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
    title: L("Link layer: error detection and multiple access", "Link layer: การตรวจ error และ multiple access"),
    blocks: [
      { p: L(
        "The link layer moves a **frame** across **one link** between adjacent nodes. It's implemented in the **network interface card** (NIC). A datagram may cross many different link types on its way (Ethernet, Wi-Fi, fibre), each with its own framing and rules.",
        "link layer ย้าย **frame** ข้าม **link เดียว** ระหว่าง node ที่ติดกัน ทำงานอยู่ใน **network interface card** (NIC) datagram หนึ่งอาจข้าม link หลายแบบระหว่างทาง (Ethernet, Wi-Fi, fibre) ซึ่งแต่ละแบบมีรูปแบบ frame และกฎของตัวเอง",
      )},
      { h: L("Error detection", "การตรวจ error") },
      { list: [
        L("**Single parity bit:** detects any odd number of flipped bits, but misses even ones.", "**parity bit เดียว:** ตรวจได้เมื่อ bit พลิกเป็นจำนวนคี่ แต่พลาดเมื่อพลิกเป็นจำนวนคู่"),
        L("**Two-dimensional parity:** parity for each row and column; can **locate and correct** a single-bit error.", "**parity สองมิติ:** parity ของทุกแถวและหลัก **หาตำแหน่งและแก้** error bit เดียวได้"),
        L("**Internet checksum:** one's-complement sum of 16-bit words; cheap, used in IP/TCP/UDP.", "**Internet checksum:** ผลรวมแบบ one's complement ของ word 16 bit ถูก ใช้ใน IP/TCP/UDP"),
        L("**CRC:** strongest, done in NIC hardware; Ethernet and Wi-Fi use CRC-32. Detects every burst error of r bits or fewer.", "**CRC:** แข็งแรงที่สุด ทำใน hardware ของ NIC, Ethernet และ Wi-Fi ใช้ CRC-32 ตรวจ burst error ที่ยาวไม่เกิน r bit ได้ทั้งหมด"),
      ]},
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
Connectionless and unreliable: a frame with a bad CRC is just dropped.`, lang: "text" },
      { h: L("Switches learn by themselves", "switch เรียนรู้เอง") },
      { list: [
        L("A switch is **transparent** (hosts don't know it exists) and **plug-and-play**. Each port is its own collision domain, so with full-duplex links there are no collisions at all.", "switch **โปร่งใส** (host ไม่รู้ว่ามีอยู่) และ **เสียบแล้วใช้ได้เลย** แต่ละ port เป็น collision domain ของตัวเอง เมื่อใช้ link แบบ full duplex จึงไม่มีการชนเลย"),
        L("**Self-learning:** when a frame arrives, record (source MAC, incoming port, time) in the switch table.", "**self-learning:** เมื่อ frame เข้ามา บันทึก (MAC ต้นทาง, port ที่เข้า, เวลา) ลงใน switch table"),
        L("**Forwarding:** destination known → send out that one port (or drop it if it's the incoming port). Unknown → **flood** to all other ports.", "**forwarding:** รู้ปลายทาง → ส่งออก port นั้นช่องเดียว (หรือทิ้งถ้าเป็น port ที่เข้ามา) ไม่รู้ → **flood** ไปทุก port อื่น"),
        L("**Switch vs router:** switches are layer 2, learn by themselves, but need a loop-free (spanning tree) topology and flood broadcasts everywhere. Routers are layer 3, need configuration, but contain broadcasts and use the best paths.", "**switch กับ router:** switch อยู่ layer 2 เรียนรู้เอง แต่ต้องมี topology ไม่มีลูป (spanning tree) และ flood broadcast ไปทั่ว router อยู่ layer 3 ต้องตั้งค่า แต่จำกัด broadcast และใช้เส้นทางที่ดีที่สุดได้"),
      ]},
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
