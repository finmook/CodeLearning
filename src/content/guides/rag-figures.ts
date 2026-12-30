import { L, type Figure, type FigBox, type FigTone } from "../types";

const box = (x: number, y: number, w: number, h: number, t: FigBox["t"], c?: FigTone): FigBox => ({ x, y, w, h, t, c });

/** The whole RAG system on one page. */
export const ragMap: Figure = {
  w: 760, h: 400,
  boxes: [
    box(10, 165, 80, 40, L("Question", "คำถาม")),
    box(115, 165, 90, 40, L("1 Translate", "1 แปลง"), "bad"),
    box(230, 165, 80, 40, L("2 Route", "2 เลือกทาง"), "warn"),
    box(335, 165, 95, 40, L("3 Structure", "3 ทำ filter"), "accent"),
    box(455, 105, 90, 36, "Graph DB"), box(455, 167, 90, 36, "SQL DB"), box(455, 229, 90, 36, "Vector store", "ok"),
    box(570, 165, 75, 40, L("5 Filter", "5 คัดกรอง"), "warn"),
    box(670, 165, 80, 40, L("6 Answer", "6 ตอบ"), "vio"),
    box(60, 20, 200, 66, L("multi-query, RAG-Fusion\ndecomposition\nstep-back, HyDE", "multi-query, RAG-Fusion\ndecomposition\nstep-back, HyDE"), "bad"),
    box(290, 20, 185, 66, L("text-to-SQL\ntext-to-Cypher\nmetadata filters", "text-to-SQL\ntext-to-Cypher\nmetadata filter"), "accent"),
    box(505, 20, 205, 66, L("re-ranking, RAG-Fusion\nCRAG: check the documents", "re-ranking, RAG-Fusion\nCRAG: ตรวจเอกสาร"), "warn"),
    box(150, 250, 240, 50, L("logical: the LLM picks\nsemantic: the nearest meaning", "logical: LLM เลือก\nsemantic: ความหมายใกล้สุด"), "warn"),
    box(150, 325, 355, 60, L("4 Index: chunking, parent document, summaries\nRAPTOR, ColBERT", "4 Index: chunking, parent document, summary\nRAPTOR, ColBERT"), "ok"),
    box(560, 325, 190, 60, L("Self-RAG:\ncheck the answer", "Self-RAG:\nตรวจคำตอบ"), "vio"),
  ],
  arrows: [
    { p: [[90, 185], [113, 185]] }, { p: [[205, 185], [228, 185]] }, { p: [[310, 185], [333, 185]] },
    { p: [[430, 185], [453, 127]] }, { p: [[430, 185], [453, 185]] }, { p: [[430, 185], [453, 243]] },
    { p: [[545, 123], [568, 175]] }, { p: [[545, 185], [568, 185]] }, { p: [[545, 247], [568, 197]] }, { p: [[645, 185], [668, 185]] },
    { p: [[160, 86], [160, 163]], dash: true, plain: true }, { p: [[382, 86], [382, 163]], dash: true, plain: true },
    { p: [[607, 86], [607, 163]], dash: true, plain: true }, { p: [[270, 205], [270, 250]], dash: true, plain: true },
    { p: [[480, 265], [480, 325]], dash: true, plain: true }, { p: [[730, 205], [730, 325]], dash: true, plain: true },
    { p: [[700, 205], [700, 285], [525, 285], [525, 267]] }, { p: [[607, 205], [607, 285]], plain: true },
  ],
  labels: [{ x: 612, y: 303, t: L("not good? search again", "ไม่ดี? ค้นใหม่") }],
  caption: L("The whole system. The loop at the bottom right searches again when the documents or the answer are not good enough.", "ทั้งระบบในภาพเดียว ลูปด้านขวาล่างคือการค้นใหม่เมื่อเอกสารหรือคำตอบยังไม่ดีพอ"),
};

const fan = (dy = 0): Pick<Figure, "boxes" | "arrows"> => ({
  boxes: [
    box(10, 78 + dy, 90, 40, L("Question", "คำถาม")),
    ...[0, 1, 2].flatMap((i) => [
      box(150, 15 + i * 63 + dy, 60, 40, `Q${i + 1}`, "bad" as const),
      box(255, 15 + i * 63 + dy, 90, 40, L("search", "ค้น"), "ok" as const),
      box(390, 15 + i * 63 + dy, 80, 40, L("chunks", "chunk")),
    ]),
  ],
  arrows: [0, 1, 2].flatMap((i) => [
    { p: [[100, 98 + dy], [148, 35 + i * 63 + dy]] as [number, number][] },
    { p: [[210, 35 + i * 63 + dy], [253, 35 + i * 63 + dy]] as [number, number][] },
    { p: [[345, 35 + i * 63 + dy], [388, 35 + i * 63 + dy]] as [number, number][] },
    { p: [[470, 35 + i * 63 + dy], [513, 98 + dy]] as [number, number][] },
  ]),
});

export const fusionFig: Figure = {
  w: 760, h: 200,
  boxes: [...fan().boxes, box(515, 72, 110, 52, L("union, or\nRRF ranking", "union หรือ\nจัดอันดับ RRF"), "warn"), box(670, 78, 80, 40, L("answer", "คำตอบ"), "vio")],
  arrows: [...fan().arrows, { p: [[625, 98], [668, 98]] }],
  caption: L("Multi-query and RAG-Fusion have the same shape. Only the yellow box differs: union removes copies, RRF also orders them.", "Multi-query กับ RAG-Fusion หน้าตาเหมือนกัน ต่างแค่กล่องสีเหลือง: union ตัดตัวซ้ำ ส่วน RRF จัดลำดับด้วย"),
};

export const ladderFig: Figure = {
  w: 760, h: 220,
  boxes: [
    box(260, 15, 270, 44, L("Step-back: a more general question", "Step-back: คำถามที่กว้างขึ้น"), "ok"),
    box(110, 88, 110, 44, L("Question", "คำถาม")),
    box(400, 88, 340, 44, L("Multi-query, RAG-Fusion: same level, new words", "Multi-query, RAG-Fusion: ระดับเดิม เปลี่ยนคำ"), "accent"),
    box(260, 161, 270, 44, L("Decomposition: smaller questions", "Decomposition: คำถามที่เล็กลง"), "bad"),
  ],
  arrows: [
    { p: [[165, 88], [165, 37], [258, 37]] }, { p: [[220, 110], [398, 110]] }, { p: [[165, 132], [165, 183], [258, 183]] },
    { p: [[45, 175], [45, 45]] },
  ],
  labels: [{ x: 45, y: 32, t: L("general", "กว้าง") }, { x: 45, y: 196, t: L("specific", "เจาะจง") }],
  caption: L("Three directions to change a question: up, sideways or down.", "เปลี่ยนคำถามได้สามทิศ: ขึ้น ไปด้านข้าง หรือลง"),
};

export const decomposeFig: Figure = {
  w: 760, h: 200,
  boxes: [
    ...[0, 1, 2].flatMap((i) => [
      box(15, 38 + i * 54, 70, 36, `Q${i + 1}`, "bad" as const), box(125, 38 + i * 54, 95, 36, L("search", "ค้น"), "ok" as const),
      box(260, 38 + i * 54, 90, 36, L(`answer ${i + 1}`, `คำตอบ ${i + 1}`), "vio" as const),
      box(410, 38 + i * 54, 70, 36, `Q${i + 1}`, "bad" as const), box(520, 38 + i * 54, 90, 36, L(`answer ${i + 1}`, `คำตอบ ${i + 1}`), "vio" as const),
    ]),
    box(660, 87, 90, 46, L("combine", "รวม"), "warn"),
  ],
  arrows: [
    ...[0, 1, 2].flatMap((i) => [
      { p: [[85, 56 + i * 54], [123, 56 + i * 54]] as [number, number][] }, { p: [[220, 56 + i * 54], [258, 56 + i * 54]] as [number, number][] },
      { p: [[480, 56 + i * 54], [518, 56 + i * 54]] as [number, number][] }, { p: [[610, 56 + i * 54], [658, 110]] as [number, number][] },
    ]),
    { p: [[290, 74], [222, 100]], dash: true }, { p: [[290, 128], [222, 154]], dash: true },
  ],
  labels: [{ x: 180, y: 20, t: L("one after another", "ทีละข้อต่อกัน") }, { x: 570, y: 20, t: L("in parallel", "พร้อมกัน") }],
  caption: L("Left: each answer is passed to the next question. Right: every part is searched and answered alone, then combined.", "ซ้าย: คำตอบถูกส่งต่อให้ข้อถัดไป ขวา: ค้นและตอบแต่ละส่วนแยกกันแล้วรวม"),
};

export const hydeFig: Figure = {
  w: 760, h: 230,
  boxes: [
    box(15, 90, 100, 44, L("Question", "คำถาม"), "warn"),
    box(170, 35, 150, 44, L("made-up answer", "คำตอบที่แต่งขึ้น"), "warn"),
  ],
  dots: [
    { x: 560, y: 62, t: L("made-up answer", "คำตอบที่แต่งขึ้น"), c: "warn" }, { x: 585, y: 90, t: L("the right chunk", "chunk ที่ถูกต้อง"), c: "ok" },
    { x: 450, y: 185, t: L("the question itself", "ตัวคำถามเอง"), c: "warn" }, { x: 630, y: 190, t: L("other chunk", "chunk อื่น") }, { x: 390, y: 115, t: L("other chunk", "chunk อื่น") },
  ],
  rings: [{ x: 572, y: 76, r: 30 }],
  arrows: [{ p: [[115, 104], [168, 62]] }, { p: [[320, 57], [548, 61]] }, { p: [[115, 122], [438, 184]], dash: true }],
  caption: L("Every dot is a text turned into numbers; near means similar. The made-up answer lands beside the right chunk, the question lands far away.", "แต่ละจุดคือข้อความที่แปลงเป็นตัวเลข ใกล้แปลว่าคล้าย คำตอบที่แต่งขึ้นไปอยู่ข้าง chunk ที่ถูก ส่วนคำถามอยู่ไกล"),
};

export const routingFig: Figure = {
  w: 760, h: 215,
  boxes: [
    box(10, 35, 90, 40, L("Question", "คำถาม")), box(150, 35, 150, 40, L("LLM reads the options", "LLM อ่านตัวเลือก"), "warn"),
    box(350, 35, 170, 40, `source: "orders_db"`), box(570, 35, 170, 40, L("run the SQL chain", "รัน SQL chain"), "ok"),
    box(10, 140, 90, 40, L("Question", "คำถาม")), box(150, 140, 150, 40, L("embed the question", "embed คำถาม"), "warn"),
    box(350, 140, 170, 40, L("hr 0.25 · it 0.00 · fin 0.06", "hr 0.25 · it 0.00 · fin 0.06")), box(570, 140, 170, 40, L("use the HR route", "ใช้เส้นทาง HR"), "ok"),
  ],
  arrows: [35, 140].flatMap((y) => [[100, 148], [300, 348], [520, 568]].map(([a, b]) => ({ p: [[a, y + 20], [b, y + 20]] as [number, number][] }))),
  labels: [{ x: 70, y: 20, t: L("Logical routing", "Logical routing") }, { x: 74, y: 125, t: L("Semantic routing", "Semantic routing") }],
  caption: L("Logical: the model writes a choice. Semantic: the highest similarity wins, with no LLM call.", "Logical: model เขียนตัวเลือก Semantic: ค่าความคล้ายสูงสุดชนะ ไม่ต้องเรียก LLM"),
};

export const multiVectorFig: Figure = {
  w: 760, h: 215,
  boxes: [
    box(10, 88, 140, 46, L("full document,\ntable or image", "เอกสารเต็ม\nตาราง หรือรูป")),
    box(205, 25, 110, 42, L("summary", "summary"), "vio"), box(385, 25, 140, 42, L("vector store", "vector store"), "ok"), box(610, 25, 135, 42, L("Question", "คำถาม"), "warn"),
    box(385, 150, 140, 42, L("docstore", "docstore"), "accent"), box(610, 150, 135, 42, L("full document", "เอกสารเต็ม"), "accent"),
  ],
  arrows: [
    { p: [[80, 88], [80, 46], [203, 46]] }, { p: [[315, 46], [383, 46]] }, { p: [[80, 134], [80, 171], [383, 171]] },
    { p: [[610, 46], [527, 46]] }, { p: [[455, 67], [455, 148]], dash: true }, { p: [[525, 171], [608, 171]] },
  ],
  labels: [{ x: 512, y: 108, t: L("same doc_id", "doc_id เดียวกัน") }],
  caption: L("The question searches the small summary. The doc_id then fetches the complete document.", "คำถามค้นใน summary เล็กๆ แล้วใช้ doc_id ไปหยิบเอกสารเต็ม"),
};

export const selfCheckFig: Figure = {
  w: 760, h: 235,
  boxes: [
    box(10, 40, 85, 42, L("Question", "คำถาม")), box(135, 40, 100, 42, "retrieve", "ok"),
    box(285, 32, 130, 58, L("CRAG check:\nuseful chunks?", "ตรวจแบบ CRAG:\nchunk ใช้ได้ไหม?"), "warn"),
    box(465, 40, 100, 42, "generate", "vio"),
    box(615, 32, 135, 58, L("Self-RAG check:\nsupported?", "ตรวจแบบ Self-RAG:\nมีหลักฐานไหม?"), "warn"),
    box(285, 160, 130, 42, "rewrite", "bad"), box(465, 160, 100, 42, "give_up"), box(630, 160, 105, 42, L("Answer", "คำตอบ"), "ok"),
  ],
  arrows: [
    { p: [[95, 61], [133, 61]] }, { p: [[235, 61], [283, 61]] }, { p: [[415, 61], [463, 61]] }, { p: [[565, 61], [613, 61]] },
    { p: [[682, 90], [682, 158]] }, { p: [[350, 90], [350, 158]] }, { p: [[285, 181], [185, 181], [185, 84]] },
    { p: [[640, 90], [640, 125], [395, 125], [395, 158]] }, { p: [[415, 181], [463, 181]], dash: true },
  ],
  labels: [{ x: 440, y: 52, t: L("yes", "ใช่") }, { x: 704, y: 128, t: L("yes", "ใช่") }, { x: 330, y: 128, t: L("no", "ไม่") }, { x: 520, y: 117, t: L("no", "ไม่") }, { x: 440, y: 218, t: L("after 2 tries", "ครบ 2 ครั้ง") }],
  caption: L("Two checks, one loop, and a way out.", "ตรวจสองจุด มีหนึ่งลูป และมีทางออก"),
};
