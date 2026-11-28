import { L, type Stack } from "./types";

export const compsec: Stack = {
  id: "compsec",
  name: "Computer Security",
  group: "course",
  lang: "text",
  tagline: L("CIA, access control, crypto, networks, forensics", "CIA, access control, crypto, network, forensics"),
  blurb: L(
    "Summarised from your security cheat sheets and lecture slides (Ch1–4, 6, 7, buffer overflow, network I–II, auditing, forensics, pen-testing & OWASP). The challenge set includes questions in the style of the past final exam.",
    "สรุปจาก cheat sheet และสไลด์วิชา security ของคุณ (Ch1–4, 6, 7, buffer overflow, network I–II, auditing, forensics, pen-test และ OWASP) ชุดคำถามมีข้อแนวเดียวกับข้อสอบ final ปีก่อนด้วย",
  ),
  lessons: [
    {
      title: L("Foundations: CIA, AAA, principles & malware", "พื้นฐาน: CIA, AAA, หลักการ และ malware"),
      blocks: [
        { p: L(
          "Security means protecting resources from unauthorised access at a particular time: **who can do what, when**. **Privacy** is the freedom to control your own personal information. A breach is always a security problem but not always a privacy one.",
          "Security คือการปกป้องทรัพยากรจากการเข้าถึงโดยไม่ได้รับอนุญาตในช่วงเวลาหนึ่ง: **ใครทำอะไรได้ เมื่อไร** ส่วน **privacy** คือสิทธิ์ในการควบคุมข้อมูลส่วนตัวของเรา การรั่วไหลเป็นปัญหา security เสมอ แต่ไม่จำเป็นต้องเป็นปัญหา privacy เสมอไป",
        )},
        { list: [
          L("**CIA**: Confidentiality (limit disclosure) · Integrity (no unauthorised modification) · Availability (usable when needed).", "**CIA**: Confidentiality (จำกัดการเปิดเผย) · Integrity (ไม่ถูกแก้โดยมิชอบ) · Availability (พร้อมใช้งาน)"),
          L("**AAA** (Kerberos): Authentication (who are you?) · Authorization (may you do this?) · Accounting/Auditing (what did you do?). The slides add **Authenticity** as a 4th A.", "**AAA** (Kerberos): Authentication (คุณคือใคร?) · Authorization (ทำสิ่งนี้ได้ไหม?) · Accounting/Auditing (ทำอะไรไปบ้าง?) และสไลด์เพิ่ม **Authenticity** เป็น A ตัวที่ 4"),
          L("Missing one component means the system is not secure, but having all of them doesn't make it secure either.", "ขาดองค์ประกอบใดไปก็ไม่ปลอดภัย แต่มีครบก็ไม่ได้แปลว่าปลอดภัย"),
        ]},
        { h: L("STRIDE threat model", "Threat model แบบ STRIDE") },
        { code: `Spoofing                 ↔ authentication
Tampering                ↔ integrity
Repudiation              ↔ non-repudiation (audit + signatures)
Information disclosure   ↔ confidentiality
Denial of service        ↔ availability
Elevation of privilege   ↔ authorization` },
        { h: L("10 security principles", "หลักการ security 10 ข้อ") },
        { list: [
          L("**Least privilege** (minimum access for the minimum time) · **Defense in depth** (layers) · **Secure failure** (fail closed) · **Secure the weakest link**.", "**Least privilege** (สิทธิ์น้อยสุด เวลาสั้นสุด) · **Defense in depth** (หลายชั้น) · **Secure failure** (ล้มเหลวแบบปิด) · **ดูแลจุดอ่อนที่สุด**"),
          L("**Compartmentalization** (e.g. web server in a DMZ) · **Simplicity** · **Promote privacy** (collect only what you need).", "**Compartmentalization** (เช่น web server ใน DMZ) · **Simplicity** · **Promote privacy** (เก็บเท่าที่จำเป็น)"),
          L("**Hard to hide secrets** (no security by obscurity: public algorithms, secret keys) · **Don't extend trust easily** · **Trust the community** (publicly scrutinised crypto).", "**Hard to hide secrets** (ไม่พึ่งการซ่อน: algorithm เปิดเผย key เป็นความลับ) · **อย่าไว้ใจง่าย** · **Trust the community** (crypto ที่ผ่านการตรวจสอบสาธารณะ)"),
        ]},
        { h: L("Malware & social attacks", "Malware และการโจมตีทางสังคม") },
        { code: `virus      attaches to a host program, needs user action
worm       spreads by itself over the network (Morris worm, 1988)
trojan     looks useful, hides a payload
spyware    secretly collects data
ransomware encrypts files and demands a ransom
botnet     many machines controlled via C&C (DDoS, spam, click fraud)
phishing   tricks the person (email, phone, web, IM)
pharming   redirects to the wrong site (DNS/hosts poisoning) → technical, not social engineering
MITM       intercepts or modifies traffic` },
      ],
    },
    {
      title: L("Authentication & passwords", "Authentication และรหัสผ่าน"),
      blocks: [
        { list: [
          L("Factors: **something you know** (password), **something you have** (token, card), **something you are** (biometrics: watch FAR/FRR), and **trust** (a third party such as Google login or ChulaSSO). **MFA** combines different factor types.", "ปัจจัย: **สิ่งที่รู้** (password) · **สิ่งที่มี** (token, บัตร) · **สิ่งที่เป็น** (biometrics ระวัง FAR/FRR) · **ความไว้ใจ** (บุคคลที่สาม เช่น Google login, ChulaSSO) **MFA** ใช้ปัจจัยต่างประเภทกัน"),
          L("**Challenge–response**: A sends a fresh nonce N; B returns {N}k. This proves B knows k, and the fresh N stops **replay** attacks.", "**Challenge–response**: A ส่ง nonce N ใหม่ B ตอบ {N}k เป็นการพิสูจน์ว่า B รู้ k และ N ที่ใหม่เสมอกันการโจมตีแบบ **replay**"),
          L("**ZKPP**: prove you know a secret without revealing it (the cave/tunnel example, repeated many times).", "**ZKPP**: พิสูจน์ว่ารู้ความลับโดยไม่เปิดเผย (ตัวอย่างอุโมงค์ ทำซ้ำหลายรอบ)"),
        ]},
        { h: L("Password storage, in historical order", "การเก็บรหัสผ่าน เรียงตามยุค") },
        { code: `plaintext       → anyone who reads the file sees every password
hash            → one-way but deterministic: same password = same hash
salted hash     → unique random salt per user (+ pepper per app)
slow adaptive   → bcrypt / scrypt / Argon2: slow and memory-hard  ✓ use this` },
        { h: L("Attacks and defences (a past exam question)", "การโจมตีและการป้องกัน (ข้อสอบเก่า)") },
        { code: `brute force     try every combination   → long passwords, slow hash, lockout / rate limit, MFA
dictionary      common/leaked words     → block common passwords, passphrases, slow hash
rainbow table   precomputed hash→pw     → a unique salt per user + slow hash
replay          resend a captured login → nonce / challenge-response, OTP, TLS
phishing        trick the user          → MFA (app > SMS), awareness, password manager` },
        { p: L(
          "Password space = **kⁿ** (k symbols, length n). Offline worst case ≈ C·kⁿ, average ≈ half that. Online with lockout after t tries: P(success) ≈ t/kⁿ. Note that **lockout can itself become a DoS**.",
          "จำนวนรหัสที่เป็นไปได้ = **kⁿ** (k ตัวอักษร ยาว n) แบบ offline กรณีแย่สุด ≈ C·kⁿ เฉลี่ยประมาณครึ่งหนึ่ง แบบ online ที่ lockout หลัง t ครั้ง: P(สำเร็จ) ≈ t/kⁿ และ **lockout เองก็กลายเป็น DoS ได้**",
        )},
      ],
    },
    {
      title: L("Authorization models & security policies", "Authorization model และ security policy"),
      blocks: [
        { p: L(
          "A **policy** partitions states into authorised and unauthorised. A secure system starts in an authorised state and never enters an unauthorised one. Subject = actor, object = resource, rights = read/write/execute.",
          "**Policy** แบ่งสถานะออกเป็นที่อนุญาตและไม่อนุญาต ระบบที่ปลอดภัยเริ่มในสถานะที่อนุญาตและไม่เข้าสู่สถานะที่ไม่อนุญาต Subject = ผู้กระทำ, Object = ทรัพยากร, Rights = read/write/execute",
        )},
        { code: `DAC    owner decides                 flexible    e.g. Facebook, Google Drive, chmod
MAC    central admin, labels          rigid       e.g. military clearance
RBAC   rights by job role             medium      e.g. sudo, doctor/nurse  (neither MAC nor DAC)
ABAC   rules on user/resource/env     very fine   e.g. role + device + time` },
        { h: L("Multilevel & multilateral models", "Model แบบ multilevel และ multilateral") },
        { code: `Bell-LaPadula (confidentiality):  no read up,   no write down   ("the system may leak")
Biba          (integrity):        no read down, no write up     ("lower levels may be malicious")
Chinese Wall  (conflict of interest): after accessing one firm, no access to its competitors
Clean room:   team A studies and writes the spec, team B builds without seeing the original` },
        { tip: L(
          "Can BLP and Biba be used together? With the **same label** for both, subjects can only read and write at their own level, which is useless. With **separate confidentiality and integrity labels** (Lipner), yes.",
          "ใช้ BLP กับ Biba พร้อมกันได้ไหม? ถ้าใช้ **label เดียวกัน** จะอ่าน/เขียนได้แค่ระดับตัวเอง ซึ่งใช้งานไม่ได้ ถ้าแยก **label ของ confidentiality และ integrity** (Lipner) ก็ใช้ได้",
        )},
        { h: L("Access control matrix → ACL or capability", "Access control matrix → ACL หรือ capability") },
        { list: [
          L("**Matrix**: rows = subjects, columns = objects, cells = rights.", "**Matrix**: แถว = subject, คอลัมน์ = object, ช่อง = สิทธิ์"),
          L("**ACL** = a column stored with the object ('your name on the list at the door'). Easy to review and revoke; hard to answer 'what can I access?'. **Most operating systems use ACLs.**", "**ACL** = คอลัมน์ที่เก็บไว้กับ object ('มีชื่อในรายชื่อหน้าประตู') ตรวจและเพิกถอนง่าย แต่ตอบยากว่า 'ฉันเข้าถึงอะไรได้บ้าง' **OS ส่วนใหญ่ใช้ ACL**"),
          L("**Capability** = a row held by the subject (like a car key). Easy delegation; hard to revoke or audit. Capability-based operating systems are rare.", "**Capability** = แถวที่ subject ถือไว้ (เหมือนกุญแจรถ) มอบสิทธิ์ต่อง่าย แต่เพิกถอนหรือตรวจสอบยาก OS แบบ capability หาได้ยาก"),
          L("Unix `r=4 w=2 x=1` → `755` = rwx r-x r-x. **OAuth 2.0** = delegated authorization; **OIDC** = an identity layer on top. **Zero Trust** = never trust, always verify.", "Unix `r=4 w=2 x=1` → `755` = rwx r-x r-x · **OAuth 2.0** = มอบสิทธิ์แบบจำกัด · **OIDC** = identity layer ด้านบน · **Zero Trust** = ไม่ไว้ใจ ตรวจสอบเสมอ"),
        ]},
        { p: L(
          "Policy design recipe (e.g. a hospital EMR or the university registration system): assets and CIA → policy statements → subjects and objects → model and why → access matrix → enforcement (AAA, audit, availability). A typical answer is RBAC as the base, ABAC conditions (shift, assignment), MAC-style rules nobody can override, and **break-glass access with audit** for emergencies.",
          "สูตรออกแบบ policy (เช่น EMR ของโรงพยาบาล หรือระบบลงทะเบียนมหาวิทยาลัย): asset + CIA → policy statement → subject/object → model และเหตุผล → access matrix → การบังคับใช้ (AAA, audit, availability) คำตอบที่ดีมักใช้ RBAC เป็นหลัก + เงื่อนไข ABAC (เวร, การมอบหมาย) + กฎแบบ MAC ที่ไม่มีใคร override ได้ + **break-glass พร้อม audit** สำหรับเหตุฉุกเฉิน",
        )},
      ],
    },
    {
      title: L("Integrity, encryption & block modes", "Integrity, encryption และ block mode"),
      blocks: [
        { list: [
          L("**Hash**: one-way, fixed-length output. A collision is M1 ≠ M2 with H(M1) = H(M2). A hash checks integrity only if the digest itself is trusted. It is **not encryption**. MD5 and SHA-1 have known collisions; use SHA-256/512.", "**Hash**: ทางเดียว ผลลัพธ์ยาวคงที่ collision คือ M1 ≠ M2 แต่ H เท่ากัน ใช้ตรวจ integrity ได้เมื่อ digest น่าเชื่อถือ **ไม่ใช่การเข้ารหัส** MD5/SHA-1 มี collision ให้ใช้ SHA-256/512"),
          L("**Symmetric** (AES; ChaCha20 for streams): fast, but n people need n(n−1)/2 pairwise keys. A professor proving authorship to 100 students needs 100 keys.", "**Symmetric** (AES; ChaCha20 แบบ stream): เร็ว แต่ n คนต้องใช้ key n(n−1)/2 ดอก อาจารย์ที่ต้องพิสูจน์ตัวตนกับนักศึกษา 100 คนต้องใช้ 100 key"),
          L("**Trusted ≠ secure.** Code signing does not mean bug-free. Encryption alone does not give integrity or authentication.", "**Trusted ≠ Secure** การ sign code ไม่ได้แปลว่าไม่มี bug และการเข้ารหัสอย่างเดียวไม่ได้ให้ integrity หรือ authentication"),
        ]},
        { h: L("Block cipher modes: security vs performance (a past exam question)", "Block cipher mode: security vs performance (ข้อสอบเก่า)") },
        { code: `mode  rule                    hides patterns  parallel enc/dec  notes
ECB   C = E(P)                ✗               ✓ / ✓             no IV; the 'penguin' leak
CBC   Ci = E(Pi ⊕ Ci−1)       ✓               ✗ / ✓             random IV, padding
PCBC  uses Pi−1 ⊕ Ci−1        ✓               ✗ / ✗             errors propagate everywhere
CFB   Ci = Pi ⊕ E(Ci−1)       ✓               ✗ / ✓             stream-like, no padding
OFB   Oi = E(Oi−1)            ✓               keystream precomp no error spread; IV reuse fatal
CTR   P ⊕ E(nonce‖i)          ✓               ✓ / ✓             random access; never reuse nonce
GCM   CTR + GHASH tag         ✓               ✓ / ✓             confidentiality + integrity (AEAD) → use AES-GCM` },
        { warn: L(
          "Only GCM (AEAD) adds integrity. The other modes allow bit-flipping attacks. ECB is the weakest because identical plaintext blocks produce identical ciphertext blocks.",
          "มีแค่ GCM (AEAD) ที่เพิ่ม integrity โหมดอื่นโดนโจมตีแบบ bit-flipping ได้ ECB อ่อนที่สุดเพราะ plaintext block ที่เหมือนกันจะได้ ciphertext เหมือนกัน",
        )},
        { code: `           speed     C / I   scalability   authN / non-repudiation
hash       fastest   – / ✓   –             – / –
symmetric  fast      ✓ / ?   ✗             ✗ / ✗
asymmetric slow      ✓ / ✓   ✓             ? / ✓` },
      ],
    },
    {
      title: L("Public key, PKI & TLS", "Public key, PKI และ TLS"),
      blocks: [
        { list: [
          L("**Confidentiality**: encrypt with the **recipient's public key**; only their private key decrypts.", "**Confidentiality**: เข้ารหัสด้วย **public key ของผู้รับ** แล้วถอดได้ด้วย private key ของผู้รับเท่านั้น"),
          L("**Signature**: sign hash(M) with the **sender's private key**; anyone verifies with the sender's public key. This gives integrity and authenticity, but **not secrecy**.", "**Signature**: sign hash(M) ด้วย **private key ของผู้ส่ง** ใครก็ verify ได้ด้วย public key ของผู้ส่ง ให้ integrity/authenticity แต่ **ไม่ได้ทำให้ข้อความเป็นความลับ**"),
          L("**Sign-then-encrypt**: ((M)Bob_priv)Alice_pub ✓ hides the signature. Encrypt-then-sign with the wrong keys lets anyone strip the signature and re-sign it.", "**Sign แล้วค่อยเข้ารหัส**: ((M)Bob_priv)Alice_pub ✓ ซ่อน signature ไว้ ถ้าเข้ารหัสก่อนแล้ว sign ด้วย key ผิด คนอื่นจะลอก signature ออกแล้ว sign ใหม่ได้"),
          L("**Hybrid / TLS**: public-key crypto establishes a session key, then symmetric crypto encrypts the data. HTTPS = HTTP over TLS. **HTTPS does not stop XSS.**", "**Hybrid / TLS**: ใช้ public key ตกลง session key แล้วใช้ symmetric เข้ารหัสข้อมูล HTTPS = HTTP over TLS และ **HTTPS ไม่ได้กัน XSS**"),
        ]},
        { h: L("PKI: whose key is this?", "PKI: key นี้เป็นของใคร?") },
        { code: `certificate (X.509) = subject + subject public key + issuer + validity + serial + issuer's signature
CA issues · RA registers · VA validates · CRL / OCSP list revocations
chain:  leaf → intermediate → root (self-signed, trusted only because it is in the trust store)
verify: hostname, validity period, signature, path, revocation
lifecycle: enrollment → issuance → validation (→ revocation)
web of trust: users vouch for each other · cross-certification links CAs` },
        { tip: L(
          "Combining hash, symmetric and asymmetric crypto solves most problems **except authentication**: you still have to bind a key to a person. That is the job of certificates. WoSign/StartCom are examples of a breakdown in CA trust.",
          "การใช้ hash + symmetric + asymmetric ร่วมกันแก้ได้เกือบทุกปัญหา **ยกเว้น authentication** เพราะยังต้องผูก key กับตัวบุคคล ซึ่งเป็นหน้าที่ของ certificate กรณี WoSign/StartCom คือตัวอย่างที่ความน่าเชื่อถือของ CA พังลง",
        )},
      ],
    },
    {
      title: L("Network attacks & defences", "การโจมตีและป้องกันบน network"),
      blocks: [
        { code: `layer        examples          attacks → defences
application  HTTP, DNS         DNS cache poisoning → bailiwick checks, random QID + source port, DNSSEC
transport    TCP, UDP          SYN flood → SYN cookies · spoofed segments → random ISN, validate seq
network      IP, ICMP, BGP     IP spoofing → ingress/egress filtering · BGP hijack → route validation/signing
                               ping of death, teardrop (fragmentation bugs) → patch
                               smurf (ICMP reflection) → block directed broadcast
link         Ethernet, ARP     ARP poisoning → MITM → dynamic ARP inspection on the switch + TLS
                               MAC spoofing (MAC = 48 bits, IPv4 = 32 bits)` },
        { list: [
          L("Ports: SSH 22 · Telnet 23 · SMTP 25 · DNS 53 · DHCP 67/68 · HTTP 80 · HTTPS 443.", "Port: SSH 22 · Telnet 23 · SMTP 25 · DNS 53 · DHCP 67/68 · HTTP 80 · HTTPS 443"),
          L("DNS resolution: cache → root → TLD → authoritative. **Kaminsky attack**: forged responses with bogus delegations. **DNS rebinding**: the same domain switches from a public to a private IP; DNSSEC doesn't fix this.", "การ resolve DNS: cache → root → TLD → authoritative · **Kaminsky attack**: ส่ง response ปลอมที่มี delegation ผิด · **DNS rebinding**: domain เดิมเปลี่ยนจาก IP สาธารณะเป็น IP ภายใน ซึ่ง DNSSEC แก้ไม่ได้"),
          L("**Firewall** filters by IP/port. **IDS** detects and alerts. **IPS** detects and blocks. A firewall can't stop an attacker who is already inside, and alone it **cannot stop a large DDoS**.", "**Firewall** กรองตาม IP/port · **IDS** ตรวจจับและแจ้งเตือน · **IPS** ตรวจจับและบล็อก firewall กันคนที่อยู่ข้างในแล้วไม่ได้ และลำพังตัวเดียว **กัน DDoS ขนาดใหญ่ไม่ได้**"),
          L("**Amplification**: factor = response bytes ÷ request bytes. It needs a spoofable, connectionless protocol (UDP: DNS, NTP, memcached). **TCP's handshake makes classic amplification impractical.** Mirai was a botnet of IoT devices with weak passwords.", "**Amplification**: factor = ขนาด response ÷ ขนาด request ต้องใช้ protocol ที่ปลอม source ได้และไม่มี connection (UDP: DNS, NTP, memcached) **handshake ของ TCP ทำให้การ amplify แบบคลาสสิกทำได้ยาก** Mirai คือ botnet จาก IoT ที่ใช้รหัสผ่านอ่อน"),
        ]},
        { tip: L(
          "**Protocol flaw vs implementation bug** (a past exam question): ARP spoofing, DNS cache poisoning and TCP SYN floods are **protocol** weaknesses. Heartbleed (out-of-bounds read), ping of death and teardrop are **implementation** bugs that a patch fixes.",
          "**ช่องโหว่ระดับ protocol vs implementation** (ข้อสอบเก่า): ARP spoofing, DNS cache poisoning, TCP SYN flood เป็นจุดอ่อนของ **protocol** ส่วน Heartbleed (อ่านเกินขอบเขต), ping of death, teardrop เป็น bug ของ **implementation** ที่แก้ได้ด้วย patch",
        )},
      ],
    },
    {
      title: L("Buffer overflow & memory protection", "Buffer overflow และการป้องกัน memory"),
      blocks: [
        { code: `char name[8];       // holds 7 ASCII chars + '\\0'
int  age = 15;
gets(name);         // no bounds check!
// input "Krerk.P01" = 9 chars + '\\0' → 2 bytes overflow into age
// '1' = 0x31 = 49 overwrites age (little-endian, with this example layout)`, lang: "cpp" },
        { p: L(
          "The return address and function pointers are **control data**: overwriting them hijacks execution. A **0-day** is exploited before disclosure or a fix; a 1-day/N-day after.",
          "return address และ function pointer คือ **control data** ถ้าถูกเขียนทับจะถูกยึดการทำงานได้ **0-day** คือช่องโหว่ที่ถูกใช้ก่อนเปิดเผยหรือก่อนแก้ ส่วน 1-day/N-day คือหลังจากนั้น",
        )},
        { code: `bounds checking   check index/base/limit before access
static analysis   find bugs before running
StackGuard        canary checked before return
ProPolice         canary + reorder buffers before pointers
PointGuard        encrypt pointers
shadow stack      separate copy of return addresses
ASLR              randomise memory regions
NX / DEP          stack is not executable
ISR               instruction set randomisation
Secure Bit        tag data crossing domains; CPU refuses to jump to tagged targets` },
        { warn: L(
          "Can a developer prevent buffer overflow **100%**? Realistically no (a past exam question). Defences raise the cost of exploitation, but **data-only corruption** and logic bugs remain, and ASLR, NX and canaries can be bypassed. Use memory-safe languages, safe APIs, bounds checking, fuzzing and defence in depth.",
          "developer กัน buffer overflow ได้ **100%** ไหม? ในทางปฏิบัติไม่ได้ (ข้อสอบเก่า) การป้องกันช่วยทำให้โจมตียากขึ้น แต่ยังมี **data-only corruption** และ logic bug และ ASLR/NX/canary ก็ถูก bypass ได้ ให้ใช้ภาษาที่ memory-safe, API ที่ปลอดภัย, bounds check, fuzzing และ defense in depth",
        )},
      ],
    },
    {
      title: L("Pen-testing, OWASP, auditing & forensics", "Pen-test, OWASP, auditing และ forensics"),
      blocks: [
        { list: [
          L("**Gap analysis** compares against a standard. **Risk** = likelihood × impact. An **audit** checks compliance.", "**Gap analysis** เทียบกับมาตรฐาน · **Risk** = likelihood × impact · **Audit** ตรวจ compliance"),
          L("**Vulnerability assessment** finds weaknesses broadly. A **pen test** proves they are exploitable. **Red team / threat simulation** tests detection and response like a real adversary.", "**Vulnerability assessment** หาช่องโหว่ให้ครอบคลุม · **Pen test** ยืนยันว่าโจมตีได้จริง · **Red team / threat simulation** ทดสอบการตรวจจับและการตอบสนองแบบผู้โจมตีจริง"),
          L("Black box (no information) · grey box (partial) · white box (full source). Process: scope → gather → enumerate → identify → analyse → research → validate → report/retest. Tools: Nmap, Burp (proxy/Repeater), GoBuster.", "Black box (ไม่รู้อะไร) · Grey box (รู้บางส่วน) · White box (มี source) ขั้นตอน: scope → gather → enumerate → identify → analyze → research → validate → report/retest เครื่องมือ: Nmap, Burp (proxy/Repeater), GoBuster"),
          L("**Attack surface** = all the entry points an attacker can reach. Reduce it by closing unused ports and services, removing unused features and accounts, enforcing least privilege, validating input and patching.", "**Attack surface** = จุดเข้าทั้งหมดที่ผู้โจมตีเข้าถึงได้ ลดได้โดยปิด port/service ที่ไม่ใช้ ลบ feature/บัญชีที่ไม่ใช้ ใช้ least privilege, validate input และ patch"),
        ]},
        { h: L("OWASP Top 10 (2025, as in the slides)", "OWASP Top 10 (2025 ตามสไลด์)") },
        { code: `A01 Broken Access Control  IDOR, missing function-level checks, privilege escalation
                           → authorise on the server for every request, deny by default
A03 Supply Chain Failures  → inventory, update and verify dependencies and builds
A05 Injection              SQL → parameterised queries · command → avoid the shell
                           XSS (reflected / stored / DOM) → output encoding, safe DOM APIs
LLM prompt injection       direct (in the prompt) / indirect (via email, web or API data)
                           → treat data as data, least privilege, confirmations` },
        { h: L("Auditing & forensics", "Auditing และ forensics") },
        { list: [
          L("Logging records; auditing analyses. Log time, user, event, success/failure, origin and object. Pipeline: collect → manage → analyse → respond. Sync clocks, protect logs, archive centrally, and use **hash chains** Hᵢ = H(Hᵢ₋₁ ‖ logᵢ) for tamper evidence.", "Logging คือการบันทึก ส่วน auditing คือการวิเคราะห์ ให้ log เวลา, ผู้ใช้, เหตุการณ์, สำเร็จ/ล้มเหลว, ต้นทาง และ object ขั้นตอน: collect → manage → analyze → respond ซิงก์เวลา ป้องกัน log เก็บไว้ส่วนกลาง และใช้ **hash chain** Hᵢ = H(Hᵢ₋₁ ‖ logᵢ) เพื่อตรวจการแก้ไข"),
          L("Raw logs or filtered logs for a big social network? Keep raw logs (in cheap, protected storage) for forensics, and analyse filtered or aggregated streams for alerts. Mention cost, privacy (PDPA) and retention.", "เว็บ social media ใหญ่ควรเก็บ raw log หรือ filtered log? เก็บ raw log (ในที่เก็บราคาถูกที่ป้องกันไว้) สำหรับ forensics และวิเคราะห์จาก stream ที่กรองหรือสรุปแล้วเพื่อแจ้งเตือน พูดถึงต้นทุน privacy (PDPA) และระยะเวลาเก็บด้วย"),
          L("Forensics: acquire an image (dd/FTK, write blocker, hash) → analyse → report, keeping the **chain of custody**. **Deleted ≠ wiped.** **Data carving** recovers files from raw or unallocated space by their headers, not by the file system.", "Forensics: สร้าง image (dd/FTK, write blocker, hash) → วิเคราะห์ → รายงาน โดยรักษา **chain of custody** **ลบ ≠ ล้าง** **Data carving** กู้ไฟล์จากพื้นที่ raw/unallocated โดยดูจาก header ไม่ได้พึ่ง file system"),
          L("**Steganography** hides that a message exists (e.g. LSB changes in an image); steganalysis detects it; a watermark proves ownership.", "**Steganography** ซ่อนการมีอยู่ของข้อความ (เช่นเปลี่ยน LSB ในรูป) · steganalysis ตรวจจับ · watermark ใช้แสดงความเป็นเจ้าของ"),
        ]},
      ],
    },
  ],
  quiz: [
    { type: "mcq", q: L("True or false: HTTPS protects a site against XSS.", "ถูกหรือผิด: HTTPS กัน XSS ได้"),
      options: [L("True", "ถูก"), L("False", "ผิด")], answer: 1,
      explain: L("TLS protects data in transit. XSS is injected script running in the page; prevent it with output encoding and CSP.", "TLS ปกป้องข้อมูลระหว่างส่ง แต่ XSS คือ script ที่ถูกฝังและรันในหน้าเว็บ ต้องป้องกันด้วย output encoding และ CSP") },
    { type: "mcq", q: L("True or false: RBAC grants access by security clearance.", "ถูกหรือผิด: RBAC ให้สิทธิ์ตาม security clearance"),
      options: [L("True", "ถูก"), L("False", "ผิด")], answer: 1,
      explain: L("Clearance labels are MAC (e.g. Bell-LaPadula). RBAC grants rights by job role.", "label ระดับชั้นความลับคือ MAC (เช่น Bell-LaPadula) ส่วน RBAC ให้สิทธิ์ตามบทบาทงาน") },
    { type: "mcq", q: L("True or false: most operating systems are capability-based.", "ถูกหรือผิด: OS ส่วนใหญ่เป็นแบบ capability"),
      options: [L("True", "ถูก"), L("False", "ผิด")], answer: 1,
      explain: L("Most operating systems use ACLs stored with each object. Capability OSes are rare.", "OS ส่วนใหญ่ใช้ ACL ที่เก็บไว้กับ object ส่วน OS แบบ capability หาได้ยาก") },
    { type: "mcq", q: L("True or false: in DAC, the owner of the object manages its permissions.", "ถูกหรือผิด: ใน DAC เจ้าของ object เป็นคนจัดการสิทธิ์"),
      options: [L("True", "ถูก"), L("False", "ผิด")], answer: 0,
      explain: L("Discretionary: the owner decides, as with chmod or sharing in Google Drive.", "Discretionary คือเจ้าของตัดสินใจเอง เช่น chmod หรือการแชร์ใน Google Drive") },
    { type: "mcq", q: L("True or false: pharming is social engineering.", "ถูกหรือผิด: pharming เป็น social engineering"),
      options: [L("True", "ถูก"), L("False", "ผิด")], answer: 1,
      explain: L("Pharming redirects victims technically, through DNS or hosts-file poisoning. Phishing is the social one.", "pharming พาไปเว็บปลอมด้วยวิธีทางเทคนิค ผ่านการ poison DNS หรือไฟล์ hosts ส่วนที่หลอกคนคือ phishing") },
    { type: "mcq", q: L("True or false: Bell-LaPadula and Biba can never be used together.", "ถูกหรือผิด: Bell-LaPadula และ Biba ใช้ร่วมกันไม่ได้เลย"),
      options: [L("True", "ถูก"), L("False: with separate confidentiality and integrity labels they can (Lipner)", "ผิด: ถ้าแยก label ของ confidentiality และ integrity ก็ใช้ร่วมกันได้ (Lipner)")], answer: 1,
      explain: L("With one shared label, subjects can only read and write at their own level. Separate labels make the combination usable.", "ถ้าใช้ label เดียวกัน จะอ่าน/เขียนได้แค่ระดับตัวเอง แต่ถ้าแยก label ก็ใช้ร่วมกันได้จริง") },
    { type: "mcq", q: L("Does encryption alone give you all of AAA?", "การเข้ารหัสอย่างเดียวให้ AAA ครบหรือไม่?"),
      options: [L("Yes", "ใช่"), L("No: with good key management it supports authentication and authorization, but not auditing", "ไม่: ถ้าจัดการ key ดีจะช่วยเรื่อง authentication/authorization แต่ไม่ได้ให้ auditing")], answer: 1,
      explain: L("Accounting needs logs. Encryption doesn't record who did what.", "accounting ต้องใช้ log การเข้ารหัสไม่ได้บันทึกว่าใครทำอะไร") },
    { type: "mcq", q: L("True or false: repudiation can be prevented if auditing is good.", "ถูกหรือผิด: ป้องกัน repudiation ได้ถ้า audit ดี"),
      options: [L("True, if logs are tamper-evident and combined with signatures", "ถูก ถ้า log ตรวจการแก้ไขได้และใช้ร่วมกับ signature"), L("False, auditing is unrelated", "ผิด audit ไม่เกี่ยว")], answer: 0,
      explain: L("Non-repudiation = trustworthy audit trails plus digital signatures (private key on a card).", "non-repudiation = audit trail ที่น่าเชื่อถือ + digital signature (private key อยู่บนบัตร)") },
    { type: "mcq", q: L("Which defence specifically defeats rainbow tables?", "การป้องกันใดที่ใช้ชนะ rainbow table โดยตรง?"),
      options: [L("Account lockout", "ล็อกบัญชี"), L("A unique random salt per user", "salt สุ่มเฉพาะของแต่ละผู้ใช้"), "HTTPS", "CAPTCHA"], answer: 1,
      explain: L("Salts make precomputed hash→password tables useless. Combine them with a slow hash (bcrypt/Argon2).", "salt ทำให้ตาราง hash→password ที่คำนวณไว้ล่วงหน้าใช้ไม่ได้ ใช้ร่วมกับ hash ที่ช้า (bcrypt/Argon2)") },
    { type: "mcq", q: L("Which block mode leaks patterns (the 'penguin' image)?", "block mode ไหนเผย pattern (ภาพ 'เพนกวิน')?"),
      options: ["ECB", "CBC", "CTR", "GCM"], answer: 0,
      explain: L("ECB encrypts each block independently, so equal plaintext blocks give equal ciphertext blocks.", "ECB เข้ารหัสแต่ละ block แยกกัน plaintext ที่เหมือนกันจึงได้ ciphertext ที่เหมือนกัน") },
    { type: "mcq", q: L("Which mode provides both confidentiality and integrity?", "mode ไหนให้ทั้ง confidentiality และ integrity?"),
      options: ["CBC", "OFB", "GCM", "CFB"], answer: 2,
      explain: L("GCM is AEAD: CTR encryption plus a GHASH authentication tag.", "GCM เป็น AEAD: เข้ารหัสแบบ CTR + authentication tag จาก GHASH") },
    { type: "mcq", q: L("To send Alice a secret that only she can read, encrypt with…", "ถ้าจะส่งข้อความลับที่ Alice อ่านได้คนเดียว ต้องเข้ารหัสด้วย…"),
      options: [L("Alice's public key", "public key ของ Alice"), L("Alice's private key", "private key ของ Alice"), L("Your public key", "public key ของเรา"), L("A hash", "hash")], answer: 0,
      explain: L("Only Alice's private key can decrypt it. To also prove it came from you, sign first with your private key.", "มีแค่ private key ของ Alice ที่ถอดได้ ถ้าจะยืนยันว่ามาจากเราด้วย ให้ sign ด้วย private key ของเราก่อน") },
    { type: "mcq", q: L("Can a firewall alone stop a large DDoS?", "firewall ตัวเดียวกัน DDoS ขนาดใหญ่ได้ไหม?"),
      options: [L("Yes, always", "ได้เสมอ"), L("Generally no: the traffic saturates the link upstream; you need scrubbing, a CDN, rate limiting and anycast", "โดยทั่วไปไม่ได้: traffic ทำให้ลิงก์ด้านบนเต็มก่อน ต้องใช้ scrubbing, CDN, rate limit, anycast")], answer: 1,
      explain: L("A firewall can drop some bad packets, but it can't widen the pipe that is already saturated.", "firewall ทิ้ง packet ไม่ดีได้บางส่วน แต่ขยายท่อที่เต็มไปแล้วไม่ได้") },
    { type: "mcq", q: L("Can you mount a classic amplification attack over TCP?", "ทำ amplification attack แบบคลาสสิกผ่าน TCP ได้ไหม?"),
      options: [L("Easily", "ทำได้ง่าย"), L("Not practically: the 3-way handshake stops a spoofed source from receiving the large response", "ทำได้ยาก: 3-way handshake ทำให้ source ที่ปลอมไม่ได้รับ response ขนาดใหญ่")], answer: 1,
      explain: L("Amplification relies on connectionless UDP services such as DNS, NTP and memcached.", "amplification อาศัย service แบบ UDP ที่ไม่มี connection เช่น DNS, NTP, memcached") },
    { type: "mcq", q: L("Which is an implementation bug rather than a protocol flaw?", "ข้อใดเป็น bug ของ implementation ไม่ใช่ช่องโหว่ของ protocol?"),
      options: ["ARP spoofing", "DNS cache poisoning", "Heartbleed", "TCP SYN flood"], answer: 2,
      explain: L("Heartbleed was an out-of-bounds read in OpenSSL, fixed by a patch.", "Heartbleed คือการอ่านเกินขอบเขตใน OpenSSL ซึ่งแก้ได้ด้วย patch") },
    { type: "mcq", q: L("Vulnerability assessment vs threat simulation (red team)?", "vulnerability assessment ต่างจาก threat simulation (red team) อย่างไร?"),
      options: [L("Identical", "เหมือนกัน"), L("VA lists weaknesses broadly; a red team emulates a real attacker to test detection and response", "VA ไล่หาช่องโหว่ให้ครอบคลุม ส่วน red team เลียนแบบผู้โจมตีจริงเพื่อทดสอบการตรวจจับและการตอบสนอง")], answer: 1,
      explain: L("Breadth vs realism. A pen test sits between them by proving that the findings are exploitable.", "เน้นความครอบคลุม vs ความสมจริง ส่วน pen test อยู่ตรงกลางโดยพิสูจน์ว่าช่องโหว่ที่พบโจมตีได้จริง") },
    { type: "fill", q: L("Bell-LaPadula's simple property for confidentiality: no read ____.", "simple property ของ Bell-LaPadula ด้าน confidentiality: no read ____"), code: `no read ____, no write down`, answer: ["up"],
      explain: L("Biba is the mirror image: no read down, no write up.", "Biba กลับด้านกัน: no read down, no write up") },
    { type: "fill", q: L("Unix permission digits for rwx r-x r-x.", "ตัวเลขสิทธิ์ Unix ของ rwx r-x r-x"), lang: "bash", code: `chmod ____ script.sh`, answer: ["755"],
      explain: L("r = 4, w = 2, x = 1 → 7, 5, 5.", "r = 4, w = 2, x = 1 → 7, 5, 5") },
    { type: "mcq", q: L("What is data carving?", "data carving คืออะไร?"),
      options: [L("Encrypting a disk", "เข้ารหัส disk"), L("Recovering files from raw or unallocated space by their headers, without the file system", "กู้ไฟล์จากพื้นที่ raw/unallocated โดยดูจาก header ไม่ต้องพึ่ง file system"), L("Splitting logs", "แบ่ง log"), L("Wiping a disk", "ล้าง disk")], answer: 1,
      explain: L("Deleted is not the same as wiped, so carving often recovers deleted files.", "การลบไม่เท่ากับการล้าง carving จึงมักกู้ไฟล์ที่ถูกลบได้") },
  ],
  cheat: [
    { title: L("Core concepts", "แนวคิดหลัก"), rows: [
      ["CIA", L("Confidentiality · Integrity · Availability", "การรักษาความลับ · ความถูกต้อง · ความพร้อมใช้")],
      ["AAA (+Authenticity)", L("Who are you · may you · what did you do", "คุณคือใคร · ทำได้ไหม · ทำอะไรไป")],
      ["STRIDE", L("Spoofing, Tampering, Repudiation, Info disclosure, DoS, Elevation", "Spoofing, Tampering, Repudiation, Info disclosure, DoS, Elevation")],
      ["Least privilege · defense in depth", L("Minimum rights · many layers", "สิทธิ์น้อยสุด · หลายชั้น")],
      ["Secure failure · weakest link", L("Fail closed · the chain is only as strong as its weakest part", "ล้มเหลวแบบปิด · จุดอ่อนที่สุดกำหนดความแข็งแรง")],
      ["Security ≠ privacy", L("Control of access vs control of your own personal data", "การควบคุมการเข้าถึง vs การควบคุมข้อมูลส่วนตัว")],
    ]},
    { title: L("Access control", "Access control"), rows: [
      ["DAC / MAC / RBAC / ABAC", L("Owner / central labels / job role / attributes", "เจ้าของ / label กลาง / บทบาทงาน / attribute")],
      ["BLP: no read up, no write down", L("Confidentiality", "confidentiality")],
      ["Biba: no read down, no write up", L("Integrity", "integrity")],
      ["Chinese Wall", L("Conflict of interest, based on access history", "conflict of interest ตามประวัติการเข้าถึง")],
      ["ACL (column) vs capability (row)", L("Stored with the object vs held by the subject", "เก็บที่ object vs subject ถือไว้")],
      ["chmod 755", L("rwx r-x r-x (r = 4, w = 2, x = 1)", "rwx r-x r-x (r = 4, w = 2, x = 1)")],
      ["OAuth 2.0 / OIDC", L("Delegated authorization / identity layer", "มอบสิทธิ์ / identity layer")],
    ]},
    { title: L("Passwords & authentication", "รหัสผ่าน และ authentication"), rows: [
      ["kⁿ", L("Password space (k symbols, length n)", "จำนวนรหัสที่เป็นไปได้ (k ตัวอักษร ยาว n)")],
      ["salt + bcrypt/scrypt/Argon2", L("Correct password storage", "วิธีเก็บรหัสผ่านที่ถูกต้อง")],
      ["brute force / dictionary / rainbow", L("Long + slow + lockout / block common / salt", "ยาว + ช้า + lockout / บล็อกรหัสยอดนิยม / salt")],
      ["nonce challenge–response", L("Stops replay attacks", "กัน replay attack")],
      ["ZKPP", L("Prove knowledge without revealing it", "พิสูจน์ว่ารู้โดยไม่เปิดเผย")],
      ["MFA", L("Different factor types: know / have / are", "ปัจจัยต่างประเภท: รู้ / มี / เป็น")],
    ]},
    { title: L("Crypto & PKI", "Crypto และ PKI"), rows: [
      ["hash ≠ encryption", L("One-way integrity check; use SHA-256", "ตรวจ integrity ทางเดียว; ใช้ SHA-256")],
      ["symmetric n(n−1)/2 keys", L("Fast, but key distribution doesn't scale", "เร็ว แต่การแจก key ไม่ scale")],
      ["encrypt with recipient's public", L("Confidentiality", "confidentiality")],
      ["sign with sender's private", L("Integrity + authenticity, not secrecy", "integrity + authenticity ไม่ได้ให้ความลับ")],
      ["ECB ✗ · CBC/CTR ✓ · GCM ✓✓", L("Pattern leak · hidden · + integrity (AEAD)", "เผย pattern · ซ่อนได้ · + integrity (AEAD)")],
      ["X.509: subject, key, issuer, validity, serial, sig", L("Certificate fields", "field ของ certificate")],
      ["leaf → intermediate → root", L("Trust chain; root trusted via the trust store", "trust chain; root น่าเชื่อถือเพราะอยู่ใน trust store")],
    ]},
    { title: L("Network & memory", "Network และ memory"), rows: [
      ["ARP poisoning → MITM", L("Dynamic ARP inspection + TLS", "dynamic ARP inspection + TLS")],
      ["DNS: random QID + port, DNSSEC", L("Against cache poisoning (Kaminsky)", "กัน cache poisoning (Kaminsky)")],
      ["SYN flood → SYN cookies", L("No state stored until the ACK arrives", "ไม่เก็บ state จนกว่าจะได้ ACK")],
      ["amplification = resp ÷ req", L("UDP reflection (DNS, NTP, memcached)", "reflection ผ่าน UDP (DNS, NTP, memcached)")],
      ["firewall / IDS / IPS", L("Filter / detect / block", "กรอง / ตรวจจับ / บล็อก")],
      ["canary · ASLR · NX · shadow stack", L("Buffer overflow mitigations (not 100%)", "การบรรเทา buffer overflow (ไม่ 100%)")],
    ]},
    { title: L("Testing, OWASP, forensics", "Testing, OWASP, forensics"), rows: [
      ["VA → pentest → red team", L("Find → prove → emulate an adversary", "ค้นหา → พิสูจน์ → เลียนแบบผู้โจมตี")],
      ["A01 Broken Access Control", L("IDOR → server-side authorization on every request", "IDOR → ตรวจสิทธิ์ฝั่ง server ทุก request")],
      ["A05 Injection", L("Parameterised SQL, output encoding for XSS", "SQL แบบ parameterized, encode output กัน XSS")],
      ["Hᵢ = H(Hᵢ₋₁ ‖ logᵢ)", L("Tamper-evident log hash chain", "hash chain ของ log ที่ตรวจการแก้ไขได้")],
      ["image + write blocker + hash", L("Forensic acquisition; keep chain of custody", "การเก็บหลักฐาน; รักษา chain of custody")],
      ["carving", L("Recover by headers from unallocated space", "กู้จาก header ในพื้นที่ที่ไม่ได้จัดสรร")],
    ]},
  ],
};
