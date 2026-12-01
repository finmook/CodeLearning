import { L, type Lesson } from "../types";

/** Computer Networks: overview, application layer and transport layer. */
export const upperLessons: Lesson[] = [
  {
    title: L("The Internet, layers and delay", "Internet, layer และ delay"),
    blocks: [
      { p: L(
        "The Internet is a network of networks. **Hosts** (end systems: laptops, phones, servers) sit at the **edge** and run applications. The **core** is a mesh of **routers** and links owned by many ISPs. Hosts reach the core through an **access network**: home Wi-Fi + fibre/DSL/cable, a cellular network, or an enterprise Ethernet.",
        "Internet คือเครือข่ายของเครือข่าย **host** (end system เช่น laptop, มือถือ, server) อยู่ที่ **edge** และรัน application ส่วน **core** คือโครงข่ายของ **router** และ link ที่ ISP หลายเจ้าเป็นเจ้าของ host เข้าถึง core ผ่าน **access network** เช่น Wi-Fi บ้าน + fibre/DSL/cable, เครือข่ายมือถือ หรือ Ethernet ในองค์กร",
      )},
      { h: L("Packet switching vs circuit switching", "Packet switching กับ circuit switching") },
      { list: [
        L("**Circuit switching** (old telephone network): resources along the path are reserved for the whole call. Guaranteed rate, but idle capacity is wasted. Shared by **FDM** (frequency slices) or **TDM** (time slots).", "**Circuit switching** (เครือข่ายโทรศัพท์เดิม): จองทรัพยากรตลอดเส้นทางไว้ทั้งการโทร ได้อัตราที่รับประกัน แต่ช่วงที่ว่างก็เสียเปล่า แบ่งด้วย **FDM** (แบ่งความถี่) หรือ **TDM** (แบ่งช่วงเวลา)"),
        L("**Packet switching** (the Internet): data is cut into packets; each link is shared on demand. Routers **store-and-forward**: a whole packet must arrive before it's sent on. Far more users fit on the same link because they're rarely all active at once, at the cost of **queueing delay and loss** under load.", "**Packet switching** (Internet): ข้อมูลถูกตัดเป็น packet และใช้ link ร่วมกันตามความต้องการ router ทำแบบ **store-and-forward** คือต้องได้ packet ครบก่อนส่งต่อ ผู้ใช้จึงอยู่บน link เดียวกันได้มากกว่ามาก เพราะแทบไม่มีใครใช้พร้อมกันทั้งหมด แลกกับ **queueing delay และ loss** เมื่อโหลดสูง"),
      ]},
      { h: L("Four sources of delay per hop", "delay สี่แบบในแต่ละ hop") },
      { code: `d_nodal = d_proc + d_queue + d_trans + d_prop

d_proc   processing    check header, pick output link       (µs)
d_queue  queueing      wait behind other packets            (0 … large)
d_trans  transmission  push all bits onto the link = L / R  (L bits, R bps)
d_prop   propagation   travel along the wire      = d / s   (s ≈ 2×10^8 m/s)

Example: L = 1500 bytes = 12,000 bits, R = 10 Mbps
  d_trans = 12,000 / 10,000,000 = 1.2 ms
  1000 km of fibre: d_prop = 10^6 / (2×10^8) = 5 ms`, lang: "text" },
      { tip: L(
        "Transmission vs propagation is a classic exam trap. Transmission depends on **packet size and link rate** and has nothing to do with distance. Propagation depends on **distance** and has nothing to do with packet size.",
        "transmission กับ propagation เป็นจุดหลอกที่ออกสอบบ่อย transmission ขึ้นกับ **ขนาด packet และอัตราของ link** ไม่เกี่ยวกับระยะทาง ส่วน propagation ขึ้นกับ **ระยะทาง** ไม่เกี่ยวกับขนาด packet",
      )},
      { p: L(
        "**Traffic intensity** La/R (a = packets per second arriving) predicts queueing: near 0 the queue is tiny, as it approaches 1 the delay grows very fast, and above 1 the queue grows without bound and packets are **dropped**. End-to-end **throughput** is limited by the slowest link on the path, the **bottleneck**: min(R1, R2, …).",
        "**Traffic intensity** La/R (a = จำนวน packet ที่เข้ามาต่อวินาที) ใช้ทำนาย queue ถ้าใกล้ 0 queue เล็กมาก ถ้าเข้าใกล้ 1 delay จะพุ่งขึ้นเร็วมาก และถ้าเกิน 1 queue โตไม่หยุดจน packet ถูก **drop** ส่วน **throughput** ปลายทางถึงปลายทางถูกจำกัดด้วย link ที่ช้าที่สุดในเส้นทาง คือ **bottleneck**: min(R1, R2, …)",
      )},
      { h: L("Layers and encapsulation", "Layer และ encapsulation") },
      { code: `Layer          Unit        Example protocols         Address
5 Application  message     HTTP, DNS, SMTP           (URL, name)
4 Transport    segment     TCP, UDP                  port
3 Network      datagram    IP, ICMP, OSPF, BGP       IP address
2 Link         frame       Ethernet, Wi-Fi, ARP      MAC address
1 Physical     bits        copper, fibre, radio

OSI adds Presentation + Session between 5 and 4 (7 layers in total).

Sending:  [data] → [TCP|data] → [IP|TCP|data] → [Eth|IP|TCP|data|FCS]
Each layer adds its own header; the receiver strips them in reverse.`, lang: "text" },
      { p: L(
        "Hosts implement all five layers. **Routers** process up to layer 3, and **switches** only up to layer 2. Layering lets each part change independently (Wi-Fi replaced Ethernet cables without changing TCP), at the cost of some duplicated work.",
        "host มีครบทั้งห้า layer **router** ประมวลผลถึง layer 3 ส่วน **switch** ถึงแค่ layer 2 การแบ่ง layer ทำให้แต่ละส่วนเปลี่ยนได้อิสระ (Wi-Fi มาแทนสาย Ethernet โดยไม่ต้องแก้ TCP) แลกกับงานที่ซ้ำกันบ้าง",
      )},
      { summary: [
        L("Edge = hosts and access networks; core = routers run by ISPs.", "edge = host และ access network ส่วน core = router ของ ISP"),
        L("Packet switching shares links on demand; circuit switching reserves them.", "packet switching ใช้ link ร่วมกันตามต้องการ ส่วน circuit switching จองไว้"),
        L("Delay = processing + queueing + transmission (L/R) + propagation (d/s).", "delay = processing + queueing + transmission (L/R) + propagation (d/s)"),
        L("Throughput = bottleneck link rate. La/R → 1 means queues explode.", "throughput = อัตราของ bottleneck link ถ้า La/R → 1 queue จะระเบิด"),
        L("Five layers: message, segment, datagram, frame, bits.", "ห้า layer: message, segment, datagram, frame, bits"),
      ]},
    ],
  },
  {
    title: L("Application layer and HTTP", "Application layer และ HTTP"),
    blocks: [
      { p: L(
        "Network applications run only on end hosts, never on routers. Two architectures: **client–server** (an always-on server with a fixed address, e.g. the web) and **peer-to-peer** (peers both request and serve, so capacity grows with users, e.g. BitTorrent). Processes talk through a **socket**, the door between the application and the transport layer, identified by **IP address + port**.",
        "application บนเครือข่ายรันแค่บน end host ไม่รันบน router มีสองสถาปัตยกรรม: **client–server** (server เปิดตลอดและมีที่อยู่คงที่ เช่น เว็บ) และ **peer-to-peer** (peer ทั้งขอและให้บริการ ความจุจึงโตตามจำนวนผู้ใช้ เช่น BitTorrent) process คุยกันผ่าน **socket** ซึ่งเป็นประตูระหว่าง application กับ transport layer ระบุด้วย **IP address + port**",
      )},
      { p: L(
        "An app picks its transport by what it needs: **TCP** gives reliable, in-order bytes with congestion control (web, email, file transfer). **UDP** gives none of that but adds no delay or connection setup (DNS, VoIP, games, and QUIC builds its own reliability on top of UDP).",
        "app เลือก transport ตามที่ต้องการ: **TCP** ให้ byte ที่ส่งถึงแน่นอน เรียงลำดับ และมี congestion control (เว็บ, email, ส่งไฟล์) ส่วน **UDP** ไม่มีสิ่งเหล่านั้น แต่ไม่เพิ่ม delay หรือการตั้ง connection (DNS, VoIP, เกม และ QUIC ก็สร้างความน่าเชื่อถือของตัวเองบน UDP)",
      )},
      { h: L("HTTP request and response", "HTTP request และ response") },
      { code: `GET /index.html HTTP/1.1
Host: www.example.com
User-Agent: Mozilla/5.0
Cookie: session=4f2a
                                   ← blank line ends the headers
HTTP/1.1 200 OK
Content-Type: text/html
Content-Length: 1532
Last-Modified: Tue, 01 Dec 2026 08:00:00 GMT
Set-Cookie: session=4f2a

<html>…`, lang: "text" },
      { list: [
        L("**Methods:** GET (read), POST (send data in the body), PUT (replace), DELETE, HEAD (headers only).", "**Method:** GET (อ่าน), POST (ส่งข้อมูลใน body), PUT (แทนที่), DELETE, HEAD (เอาแค่ header)"),
        L("**Status codes:** 200 OK, 301 Moved Permanently, 304 Not Modified, 400 Bad Request, 404 Not Found, 500 Internal Server Error, 505 HTTP Version Not Supported.", "**Status code:** 200 OK, 301 Moved Permanently, 304 Not Modified, 400 Bad Request, 404 Not Found, 500 Internal Server Error, 505 HTTP Version Not Supported"),
        L("HTTP is **stateless**: the server remembers nothing between requests. **Cookies** add state: the server sends Set-Cookie, the browser returns it on every later request, and the server looks it up in its database.", "HTTP เป็นแบบ **stateless** server ไม่จำอะไรระหว่าง request **cookie** เพิ่ม state เข้าไป: server ส่ง Set-Cookie แล้ว browser ส่งค่ากลับมาในทุก request ถัดไป และ server นำไปค้นในฐานข้อมูล"),
        L("**Conditional GET:** a cache sends If-Modified-Since; the server answers 304 with no body if nothing changed. Web caches (proxies) cut response time and the institution's link traffic.", "**Conditional GET:** cache ส่ง If-Modified-Since ถ้าไม่มีอะไรเปลี่ยน server ตอบ 304 โดยไม่มี body web cache (proxy) ช่วยลดเวลาตอบและ traffic บน link ขององค์กร"),
      ]},
      { h: L("Response time: persistent vs non-persistent", "เวลาตอบ: persistent กับ non-persistent") },
      { code: `RTT = time for a small packet to go to the server and back.

Non-persistent HTTP (HTTP/1.0): one TCP connection per object
  per object = 1 RTT (TCP handshake) + 1 RTT (request/response) + file transmit
  page with base HTML + 10 images, one at a time ≈ 11 × 2 RTT = 22 RTT

Persistent HTTP (HTTP/1.1 default): connection stays open
  first object 2 RTT, then 1 RTT per object        → 2 + 10 = 12 RTT
  with pipelining: all 10 images in about 1 RTT   → ≈ 3 RTT`, lang: "text" },
      { p: L(
        "**HTTP/2** sends many requests over one TCP connection as interleaved **frames** with priorities, which fixes HTTP-level head-of-line blocking. But a single lost TCP segment still stalls every stream. **HTTP/3** runs over **QUIC** (on UDP), whose streams are independent, and combines the transport and TLS handshakes into one round trip.",
        "**HTTP/2** ส่งหลาย request ผ่าน TCP connection เดียวเป็น **frame** สลับกันพร้อม priority แก้ head-of-line blocking ระดับ HTTP ได้ แต่ถ้า TCP segment หายตัวเดียว ทุก stream ก็ยังหยุดรอ **HTTP/3** รันบน **QUIC** (บน UDP) ซึ่ง stream เป็นอิสระต่อกัน และรวม handshake ของ transport กับ TLS ไว้ในรอบเดียว",
      )},
      { h: L("Email", "Email") },
      { p: L(
        "**SMTP** (TCP port 25) *pushes* mail from the sender's agent to their mail server and then server to server. Reading mail is a *pull*, done with **IMAP** (keeps mail and folders on the server) or **POP3** (downloads), or simply over HTTP in webmail.",
        "**SMTP** (TCP port 25) *push* อีเมลจากโปรแกรมของผู้ส่งไปยัง mail server แล้วส่งต่อ server ไป server ส่วนการอ่านอีเมลเป็นการ *pull* ใช้ **IMAP** (เก็บอีเมลและโฟลเดอร์ไว้บน server) หรือ **POP3** (ดาวน์โหลดลงเครื่อง) หรือผ่าน HTTP ใน webmail",
      )},
      { summary: [
        L("Socket = IP + port; client–server vs P2P.", "socket = IP + port; client–server กับ P2P"),
        L("HTTP is stateless; cookies add state; 304 means use your cached copy.", "HTTP เป็น stateless, cookie เพิ่ม state, 304 แปลว่าใช้ของใน cache ได้"),
        L("Non-persistent: 2 RTT per object. Persistent: 1 RTT per object after the first.", "non-persistent: 2 RTT ต่อ object ส่วน persistent: 1 RTT ต่อ object หลังตัวแรก"),
        L("HTTP/2 multiplexes on one TCP connection; HTTP/3 uses QUIC over UDP.", "HTTP/2 multiplex บน TCP connection เดียว, HTTP/3 ใช้ QUIC บน UDP"),
        L("SMTP pushes mail; IMAP/POP3 pull it.", "SMTP push อีเมล ส่วน IMAP/POP3 pull"),
      ]},
    ],
  },
  {
    title: L("DNS, CDNs and P2P", "DNS, CDN และ P2P"),
    blocks: [
      { p: L(
        "**DNS** turns names (www.example.com) into IP addresses. It's a distributed, hierarchical database, because one central server would be a single point of failure, too far from most users and impossible to keep up to date. It mostly runs over **UDP port 53**.",
        "**DNS** แปลงชื่อ (www.example.com) เป็น IP address เป็นฐานข้อมูลแบบกระจายและเป็นลำดับชั้น เพราะ server กลางตัวเดียวจะเป็นจุดล้มเดียว อยู่ไกลจากผู้ใช้ส่วนใหญ่ และอัปเดตไม่ทัน ส่วนใหญ่ทำงานบน **UDP port 53**",
      )},
      { code: `                 root (.)                 13 logical root servers
          ┌────────┼────────┐
        com       org       th              TLD servers
         │                   │
   example.com            ac.th            authoritative servers
                             │
                         chula.ac.th

Iterative resolution (the usual case)
  host → local resolver:   "www.example.com?"           (recursive request)
  resolver → root:         "try the .com TLD at …"
  resolver → .com TLD:     "try ns1.example.com at …"
  resolver → authoritative:"93.184.215.14"
  resolver → host:         answer, and caches it for TTL seconds`, lang: "text" },
      { p: L(
        "In **iterative** queries each server replies with a referral and the resolver does the walking. In **recursive** queries each server asks the next one itself, which puts the load on the servers higher up. **Caching** makes most lookups skip the root and often the TLD entirely.",
        "ใน query แบบ **iterative** แต่ละ server ตอบกลับด้วยการชี้ทางต่อ แล้ว resolver ไล่ถามเอง ส่วนแบบ **recursive** แต่ละ server ไปถามตัวถัดไปเอง ทำให้ server ชั้นบนรับโหลดหนัก **caching** ทำให้การค้นส่วนใหญ่ข้าม root และบ่อยครั้งข้าม TLD ไปเลย",
      )},
      { h: L("Resource records", "Resource record") },
      { list: [
        L("**A**: name → IPv4 address. **AAAA**: name → IPv6 address.", "**A**: ชื่อ → IPv4 address ส่วน **AAAA**: ชื่อ → IPv6 address"),
        L("**NS**: domain → its authoritative name server.", "**NS**: domain → name server ที่ authoritative ของมัน"),
        L("**CNAME**: alias → canonical (real) name.", "**CNAME**: ชื่อเล่น → ชื่อจริง (canonical)"),
        L("**MX**: domain → its mail server.", "**MX**: domain → mail server ของมัน"),
      ]},
      { code: `dig www.example.com A          # ask your resolver
dig +trace www.example.com     # walk root → TLD → authoritative yourself
dig example.com MX
nslookup www.example.com`, lang: "bash" },
      { warn: L(
        "DNS replies are not authenticated by default, so an attacker who guesses the query ID can **poison** a resolver's cache with a fake address. DNSSEC signs records; DNS over HTTPS/TLS encrypts the query itself.",
        "โดยปกติคำตอบ DNS ไม่มีการยืนยันตัวตน ผู้โจมตีที่เดา query ID ได้จึง **poison** cache ของ resolver ด้วยที่อยู่ปลอมได้ DNSSEC เซ็นชื่อ record ส่วน DNS over HTTPS/TLS เข้ารหัสตัว query",
      )},
      { h: L("Content distribution networks", "Content distribution network") },
      { p: L(
        "A **CDN** stores copies of content on servers close to users. DNS does the steering: the site's name is a CNAME into the CDN's domain, and the CDN's authoritative DNS answers with the address of a nearby, lightly loaded cache. Video uses **DASH**: the file is split into chunks at several bitrates, and the client picks the bitrate for each chunk based on its measured bandwidth.",
        "**CDN** เก็บสำเนาเนื้อหาไว้บน server ที่อยู่ใกล้ผู้ใช้ DNS เป็นตัวพาไป: ชื่อของเว็บเป็น CNAME ชี้เข้า domain ของ CDN แล้ว DNS ของ CDN ตอบด้วยที่อยู่ของ cache ที่ใกล้และโหลดน้อย วิดีโอใช้ **DASH**: ไฟล์ถูกแบ่งเป็น chunk หลาย bitrate และ client เลือก bitrate ของแต่ละ chunk ตาม bandwidth ที่วัดได้",
      )},
      { h: L("Why P2P scales", "ทำไม P2P ขยายได้") },
      { code: `Distribute a file of F bits to N peers
  u_s = server upload, d_min = slowest download, u_i = peer uploads

Client–server: D ≥ max( N·F / u_s ,  F / d_min )          grows linearly in N
P2P:           D ≥ max( F / u_s ,  F / d_min ,  N·F / (u_s + Σu_i) )
                                   each peer adds upload capacity, so D levels off`, lang: "text" },
      { summary: [
        L("DNS is a hierarchy: root → TLD → authoritative, with local resolvers caching for TTL.", "DNS เป็นลำดับชั้น: root → TLD → authoritative และ resolver ในพื้นที่ cache ไว้ตาม TTL"),
        L("Iterative = referrals; recursive = the server asks on your behalf.", "iterative = ชี้ทางต่อ, recursive = server ถามแทนให้"),
        L("A, AAAA, NS, CNAME, MX. UDP 53.", "A, AAAA, NS, CNAME, MX บน UDP 53"),
        L("CDNs steer users to nearby caches through DNS; DASH adapts bitrate per chunk.", "CDN พาผู้ใช้ไปยัง cache ใกล้ๆ ผ่าน DNS ส่วน DASH ปรับ bitrate ต่อ chunk"),
        L("P2P distribution time flattens because every peer also uploads.", "เวลาแจกจ่ายแบบ P2P แบนลงเพราะทุก peer ก็อัปโหลดด้วย"),
      ]},
    ],
  },
  {
    title: L("Transport layer, UDP and reliable data transfer", "Transport layer, UDP และ reliable data transfer"),
    blocks: [
      { p: L(
        "The network layer moves datagrams **host to host**. The transport layer extends that to **process to process**. At the sender it **multiplexes**: gathers data from many sockets and adds headers with port numbers. At the receiver it **demultiplexes**: uses those ports to hand each segment to the right socket.",
        "network layer ย้าย datagram จาก **host ไป host** ส่วน transport layer ขยายเป็นจาก **process ไป process** ที่ผู้ส่งจะ **multiplex** คือรวบรวมข้อมูลจากหลาย socket แล้วเติม header ที่มี port number ที่ผู้รับจะ **demultiplex** คือใช้ port เหล่านั้นส่ง segment ให้ socket ที่ถูกต้อง",
      )},
      { list: [
        L("**UDP socket** is identified by (destination IP, destination port). Segments from different senders to the same port land in the **same** socket.", "**UDP socket** ระบุด้วย (IP ปลายทาง, port ปลายทาง) segment จากผู้ส่งต่างคนที่มาที่ port เดียวกันจะเข้า socket **เดียวกัน**"),
        L("**TCP socket** is identified by the 4-tuple (source IP, source port, dest IP, dest port). A web server on port 80 has a **separate socket per client** connection.", "**TCP socket** ระบุด้วย 4-tuple (IP ต้นทาง, port ต้นทาง, IP ปลายทาง, port ปลายทาง) web server ที่ port 80 จึงมี **socket แยกต่อ connection ของแต่ละ client**"),
      ]},
      { h: L("UDP", "UDP") },
      { code: `UDP header: 8 bytes
 ┌──────────────┬──────────────┐
 │ source port  │  dest port   │   16 bits each
 ├──────────────┼──────────────┤
 │ length       │  checksum    │
 └──────────────┴──────────────┘

Checksum: add the 16-bit words with end-around carry (one's-complement sum),
then flip every bit. The receiver adds everything including the checksum;
all 1s means no error detected.`, lang: "text" },
      { p: L(
        "UDP is connectionless and unreliable: no handshake, no retransmission, no ordering, no congestion control. It's used when speed matters more than perfection, or when the application builds its own reliability.",
        "UDP ไม่มี connection และไม่รับประกัน: ไม่มี handshake, ไม่ส่งซ้ำ, ไม่เรียงลำดับ, ไม่มี congestion control ใช้เมื่อความเร็วสำคัญกว่าความสมบูรณ์ หรือเมื่อ application สร้างความน่าเชื่อถือเอง",
      )},
      { h: L("Building reliability: the rdt ideas", "สร้างความน่าเชื่อถือ: แนวคิดของ rdt") },
      { list: [
        L("**Checksum** to detect bit errors.", "**checksum** เพื่อตรวจ bit error"),
        L("**ACK / NAK** so the receiver can tell the sender what happened.", "**ACK / NAK** ให้ผู้รับบอกผู้ส่งว่าเกิดอะไรขึ้น"),
        L("**Sequence numbers** so the receiver can spot duplicates after a retransmission (rdt2.1 needs only 0 and 1).", "**sequence number** ให้ผู้รับจับ packet ซ้ำหลังการส่งซ้ำได้ (rdt2.1 ใช้แค่ 0 กับ 1)"),
        L("**Timer**: if no ACK arrives in time, assume loss and retransmit (rdt3.0, the *alternating-bit protocol*).", "**timer**: ถ้า ACK ไม่มาทันเวลา ถือว่าหายและส่งซ้ำ (rdt3.0 หรือ *alternating-bit protocol*)"),
      ]},
      { h: L("Why stop-and-wait is slow", "ทำไม stop-and-wait ถึงช้า") },
      { code: `R = 1 Gbps, L = 1000 bytes = 8000 bits, RTT = 30 ms
d_trans = L / R = 8 µs

U_sender = (L/R) / (RTT + L/R) = 0.008 / 30.008 ≈ 0.00027

The link is busy 0.027% of the time: about 267 kbps on a 1 Gbps link.
Pipelining N packets per RTT multiplies utilisation by N (until it reaches 1).`, lang: "text" },
      { h: L("Go-Back-N vs Selective Repeat", "Go-Back-N กับ Selective Repeat") },
      { list: [
        L("**Go-Back-N:** up to N unACKed packets in flight. **Cumulative ACK** (\"I have everything up to n\"). The receiver **discards** out-of-order packets. One timer for the oldest packet; on timeout, resend **all** unACKed packets.", "**Go-Back-N:** มี packet ที่ยังไม่ได้ ACK ได้สูงสุด N ตัว ใช้ **cumulative ACK** (\"ได้ครบถึง n แล้ว\") ผู้รับ **ทิ้ง** packet ที่มาผิดลำดับ มี timer เดียวสำหรับ packet เก่าสุด เมื่อ timeout ส่ง **ทั้งหมด** ที่ยังไม่ได้ ACK ใหม่"),
        L("**Selective Repeat:** the receiver **buffers** out-of-order packets and ACKs each one **individually**. A timer per packet; resend only the one that timed out. Needs window size ≤ half the sequence-number space, or old and new packets become ambiguous.", "**Selective Repeat:** ผู้รับ **เก็บ** packet ที่มาผิดลำดับไว้ และ ACK **ทีละตัว** มี timer ต่อ packet ส่งซ้ำแค่ตัวที่ timeout ต้องมี window ≤ ครึ่งหนึ่งของช่วง sequence number มิฉะนั้นจะแยก packet เก่ากับใหม่ไม่ออก"),
      ]},
      { summary: [
        L("Transport = process to process via ports. UDP demux by dest (IP, port); TCP by 4-tuple.", "transport = process ไป process ผ่าน port, UDP demux ด้วย (IP, port) ปลายทาง, TCP ด้วย 4-tuple"),
        L("UDP: 8-byte header, checksum only.", "UDP: header 8 byte มีแค่ checksum"),
        L("Reliability = checksum + ACK + sequence numbers + timeout.", "ความน่าเชื่อถือ = checksum + ACK + sequence number + timeout"),
        L("Stop-and-wait utilisation = (L/R)/(RTT + L/R); pipelining fixes it.", "utilisation ของ stop-and-wait = (L/R)/(RTT + L/R) แก้ด้วย pipelining"),
        L("GBN: cumulative ACK, resend all. SR: individual ACK, buffer, resend one.", "GBN: cumulative ACK ส่งซ้ำทั้งหมด, SR: ACK รายตัว เก็บไว้ ส่งซ้ำตัวเดียว"),
      ]},
    ],
  },
  {
    title: L("TCP: connections, RTT and flow control", "TCP: connection, RTT และ flow control"),
    blocks: [
      { p: L(
        "TCP is point-to-point, connection-oriented and full duplex. It sends a reliable, in-order **byte stream**, so its sequence numbers count **bytes**, not segments. The ACK number is the **next byte expected**, and ACKs are cumulative.",
        "TCP เป็นแบบจุดต่อจุด มี connection และ full duplex ส่ง **byte stream** ที่ถึงแน่นอนและเรียงลำดับ sequence number จึงนับเป็น **byte** ไม่ใช่ segment ส่วน ACK number คือ **byte ถัดไปที่รอรับ** และ ACK เป็นแบบ cumulative",
      )},
      { code: `Host A sends 1000 bytes starting at seq 42
  A → B   seq=42,   len=1000
  B → A   ack=1042                 "send me byte 1042 next"

TCP header (20 bytes without options)
  src port | dst port | sequence number | acknowledgement number
  header len | flags URG ACK PSH RST SYN FIN | receive window | checksum | …`, lang: "text" },
      { h: L("Three-way handshake and teardown", "Three-way handshake และการปิด") },
      { code: `Client                                   Server (LISTEN)
  SYN, seq=x                  ──────────►
                              ◄──────────  SYN+ACK, seq=y, ack=x+1
  ACK, ack=y+1   (may carry data) ───────►   ESTABLISHED

Close (each direction closes on its own)
  FIN                         ──────────►
                              ◄──────────  ACK
                              ◄──────────  FIN
  ACK                         ──────────►
  TIME_WAIT (≈ 2 × max segment lifetime), then CLOSED`, lang: "text" },
      { tip: L(
        "Why three messages and not two? Both sides must pick an initial sequence number and see the other side **acknowledge** it. Two messages would leave the server unsure whether the client got its SYN-ACK, and a delayed old SYN could open a half-connection.",
        "ทำไมต้องสามข้อความ ไม่ใช่สอง? ทั้งสองฝั่งต้องเลือก sequence number เริ่มต้นและเห็นอีกฝั่ง **ยืนยัน** ถ้ามีแค่สองข้อความ server จะไม่แน่ใจว่า client ได้ SYN-ACK หรือยัง และ SYN เก่าที่มาช้าอาจเปิด connection ครึ่งเดียวได้",
      )},
      { h: L("Estimating RTT and the timeout", "ประมาณ RTT และ timeout") },
      { code: `EstimatedRTT = (1 − α)·EstimatedRTT + α·SampleRTT        α = 0.125
DevRTT       = (1 − β)·DevRTT + β·|SampleRTT − EstimatedRTT|   β = 0.25
TimeoutInterval = EstimatedRTT + 4·DevRTT

Example: EstimatedRTT = 100 ms, DevRTT = 10 ms, SampleRTT = 140 ms
  EstimatedRTT = 0.875·100 + 0.125·140 = 105 ms
  DevRTT       = 0.75·10 + 0.25·|140 − 105| = 7.5 + 8.75 = 16.25 ms
  Timeout      = 105 + 4·16.25 = 170 ms`, lang: "text" },
      { warn: L(
        "Don't take a SampleRTT from a **retransmitted** segment: you can't tell which copy the ACK belongs to (Karn's algorithm). After a timeout TCP also **doubles** the timeout interval.",
        "อย่าเอา SampleRTT จาก segment ที่ **ส่งซ้ำ** เพราะบอกไม่ได้ว่า ACK เป็นของสำเนาไหน (Karn's algorithm) และหลัง timeout TCP จะ **เพิ่ม timeout เป็นสองเท่า**",
      )},
      { h: L("Fast retransmit", "Fast retransmit") },
      { p: L(
        "When a segment is lost, every later segment makes the receiver repeat the same ACK. After **3 duplicate ACKs** the sender resends the missing segment immediately, without waiting for the timer.",
        "เมื่อ segment หาย ทุก segment ที่ตามมาทำให้ผู้รับส่ง ACK เดิมซ้ำ เมื่อได้ **duplicate ACK 3 ตัว** ผู้ส่งจะส่ง segment ที่หายซ้ำทันทีโดยไม่รอ timer",
      )},
      { h: L("Flow control", "Flow control") },
      { p: L(
        "**Flow control** stops the sender from overflowing the **receiver's buffer**. The receiver advertises its free space in the **rwnd** (receive window) field of every segment, and the sender keeps LastByteSent − LastByteAcked ≤ rwnd. Don't confuse it with **congestion control**, which protects the **network**.",
        "**flow control** กันไม่ให้ผู้ส่งส่งจนล้น **buffer ของผู้รับ** ผู้รับประกาศพื้นที่ว่างใน field **rwnd** (receive window) ของทุก segment และผู้ส่งต้องรักษา LastByteSent − LastByteAcked ≤ rwnd อย่าสับสนกับ **congestion control** ซึ่งปกป้อง **เครือข่าย**",
      )},
      { summary: [
        L("Sequence numbers count bytes; ACK = next byte expected (cumulative).", "sequence number นับเป็น byte, ACK = byte ถัดไปที่รอ (cumulative)"),
        L("Open: SYN, SYN-ACK, ACK. Close: FIN/ACK each way, then TIME_WAIT.", "เปิด: SYN, SYN-ACK, ACK ปิด: FIN/ACK แต่ละทาง แล้ว TIME_WAIT"),
        L("Timeout = EstimatedRTT + 4·DevRTT (α = 1/8, β = 1/4).", "timeout = EstimatedRTT + 4·DevRTT (α = 1/8, β = 1/4)"),
        L("3 duplicate ACKs → fast retransmit.", "duplicate ACK 3 ตัว → fast retransmit"),
        L("Flow control = rwnd (receiver); congestion control = cwnd (network).", "flow control = rwnd (ผู้รับ) ส่วน congestion control = cwnd (เครือข่าย)"),
      ]},
    ],
  },
  {
    title: L("TCP congestion control", "TCP congestion control"),
    blocks: [
      { p: L(
        "Congestion means too many sources sending too fast for the **network**. The symptoms are long queueing delays and lost packets, and the costs include retransmitting packets that were only delayed and wasting upstream capacity on packets dropped later. TCP uses an **end-to-end** approach: it infers congestion from loss (and delay), and limits itself with a **congestion window**.",
        "congestion คือมีหลายแหล่งส่งเร็วเกินกว่าที่ **เครือข่าย** รับไหว อาการคือ queueing delay ยาวและ packet หาย ต้นทุนรวมถึงการส่งซ้ำ packet ที่แค่ช้า และการเปลือง capacity ต้นทางไปกับ packet ที่ถูก drop ทีหลัง TCP ใช้แนวทาง **end-to-end**: อนุมาน congestion จากการหาย (และ delay) แล้วจำกัดตัวเองด้วย **congestion window**",
      )},
      { code: `LastByteSent − LastByteAcked ≤ min(cwnd, rwnd)
rate ≈ cwnd / RTT   bytes per second`, lang: "text" },
      { h: L("The three phases", "สามช่วง") },
      { list: [
        L("**Slow start:** cwnd starts at 1 MSS and grows by 1 MSS per ACK, so it **doubles every RTT** (exponential). Runs until cwnd reaches **ssthresh**.", "**Slow start:** cwnd เริ่มที่ 1 MSS และเพิ่ม 1 MSS ต่อ ACK จึง **เพิ่มเป็นสองเท่าทุก RTT** (exponential) ทำจน cwnd ถึง **ssthresh**"),
        L("**Congestion avoidance:** above ssthresh, grow by about **1 MSS per RTT** (linear). This is the *additive increase* of AIMD.", "**Congestion avoidance:** เหนือ ssthresh เพิ่มประมาณ **1 MSS ต่อ RTT** (linear) คือ *additive increase* ของ AIMD"),
        L("**Fast recovery** (Reno): after 3 duplicate ACKs, set ssthresh = cwnd/2, cwnd = ssthresh + 3 MSS, and continue linearly. This is the *multiplicative decrease*.", "**Fast recovery** (Reno): หลัง duplicate ACK 3 ตัว ตั้ง ssthresh = cwnd/2, cwnd = ssthresh + 3 MSS แล้วเพิ่มแบบ linear ต่อ นี่คือ *multiplicative decrease*"),
      ]},
      { code: `Event                  Tahoe                       Reno
3 duplicate ACKs       ssthresh = cwnd/2           ssthresh = cwnd/2
                       cwnd = 1, slow start        cwnd = ssthresh + 3, fast recovery
Timeout                ssthresh = cwnd/2           ssthresh = cwnd/2
                       cwnd = 1, slow start        cwnd = 1, slow start

Why the difference? Duplicate ACKs prove later segments still get through
(mild congestion). A timeout means nothing gets through (severe).

cwnd (MSS) per round, ssthresh = 8, loss by 3 dup ACKs when cwnd = 12:
  1 2 4 8 9 10 11 12 | Reno → 9 (=6+3) 10 11 …   Tahoe → 1 2 4 6 7 …`, lang: "text" },
      { tip: L(
        "Exam-style questions usually give a cwnd-vs-round graph and ask where slow start runs (curve doubles), where congestion avoidance runs (straight line), and whether each drop was a timeout (falls to 1) or 3 duplicate ACKs (falls to about half).",
        "ข้อสอบมักให้กราฟ cwnd เทียบกับรอบ แล้วถามว่าช่วงไหนเป็น slow start (เส้นเพิ่มเป็นสองเท่า), ช่วงไหนเป็น congestion avoidance (เส้นตรง) และการตกแต่ละครั้งเกิดจาก timeout (ตกไป 1) หรือ duplicate ACK 3 ตัว (ตกไปประมาณครึ่ง)",
      )},
      { h: L("Throughput, fairness and modern variants", "Throughput, fairness และรุ่นใหม่") },
      { list: [
        L("Average Reno throughput ≈ **0.75 · W / RTT**, where W is the window at loss (the sawtooth swings between W/2 and W).", "throughput เฉลี่ยของ Reno ≈ **0.75 · W / RTT** โดย W คือ window ตอนเกิด loss (ฟันเลื่อยแกว่งระหว่าง W/2 กับ W)"),
        L("**Fairness:** AIMD drives K flows sharing a bottleneck of rate R toward R/K each. Flows with shorter RTTs get more; UDP and apps that open many parallel connections can take more than their share.", "**Fairness:** AIMD ทำให้ K flow ที่ใช้ bottleneck อัตรา R ร่วมกันเข้าหา R/K ต่อตัว flow ที่ RTT สั้นกว่าได้มากกว่า ส่วน UDP และ app ที่เปิดหลาย connection ขนานกันอาจได้เกินส่วนของตัวเอง"),
        L("**CUBIC** (Linux default) grows cwnd as a cubic function of time since the last loss: fast when far below the old maximum, gentle near it.", "**CUBIC** (ค่าเริ่มต้นของ Linux) เพิ่ม cwnd เป็นฟังก์ชันกำลังสามของเวลานับจาก loss ครั้งล่าสุด: เร็วเมื่ออยู่ต่ำกว่าค่าสูงสุดเดิมมาก และค่อยๆ เมื่อเข้าใกล้"),
        L("**Delay-based** control (BBR) estimates bottleneck bandwidth and minimum RTT to keep the pipe full without filling queues. **ECN** lets routers mark packets instead of dropping them.", "การควบคุมแบบ **ใช้ delay** (BBR) ประมาณ bandwidth ของ bottleneck และ RTT ต่ำสุด เพื่อให้ท่อเต็มโดยไม่ทำให้ queue เต็ม ส่วน **ECN** ให้ router มาร์ก packet แทนการ drop"),
      ]},
      { summary: [
        L("Send rate ≈ cwnd/RTT; window = min(cwnd, rwnd).", "อัตราส่ง ≈ cwnd/RTT, window = min(cwnd, rwnd)"),
        L("Slow start doubles per RTT up to ssthresh; then +1 MSS per RTT.", "slow start เพิ่มสองเท่าต่อ RTT จนถึง ssthresh จากนั้น +1 MSS ต่อ RTT"),
        L("Loss: ssthresh = cwnd/2. Timeout → cwnd = 1. 3 dup ACKs → Reno halves, Tahoe resets to 1.", "loss: ssthresh = cwnd/2 ถ้า timeout → cwnd = 1 ถ้า dup ACK 3 ตัว → Reno ลดครึ่ง Tahoe กลับเป็น 1"),
        L("AIMD converges to a fair share; average ≈ 0.75 W/RTT.", "AIMD เข้าหาส่วนแบ่งที่เท่ากัน ค่าเฉลี่ย ≈ 0.75 W/RTT"),
      ]},
    ],
  },
];
