import { L, type Lesson } from "../types";

const BASICS = L("Foundations", "พื้นฐาน");
const BUILD = L("Building a RAG app", "สร้าง RAG app");
const BEYOND = L("Agents and quality", "Agent และคุณภาพ");

export const lessons: Lesson[] = [
  {
    section: BASICS,
    title: L("Why RAG?", "ทำไมต้อง RAG?"),
    blocks: [
      { p: L(
        "A large language model (LLM) such as Claude only knows what was in its training data. That causes three problems when you build a real app: it doesn't know **your private data** (your company handbook, your course notes, your database), it doesn't know **anything newer** than its training cutoff, and when it doesn't know, it may **hallucinate**: write a confident answer that is simply made up.",
        "LLM (large language model) อย่าง Claude รู้แค่สิ่งที่อยู่ในข้อมูลที่ใช้ train เท่านั้น ซึ่งทำให้เกิดปัญหา 3 ข้อเวลาสร้าง app จริง: มันไม่รู้ **ข้อมูลส่วนตัวของเรา** (คู่มือบริษัท, โน้ตวิชา, database) มันไม่รู้ **อะไรที่ใหม่กว่า** วันที่ตัดข้อมูล train และเมื่อไม่รู้ มันอาจ **hallucinate** คือเขียนคำตอบอย่างมั่นใจแต่แต่งขึ้นมาเอง",
      )},
      { p: L(
        "**RAG (Retrieval-Augmented Generation)** fixes this with a simple idea: before asking the model, **look up** the passages of your documents that are relevant to the question, then **paste them into the prompt** and tell the model to answer from them. It's an open-book exam instead of a closed-book one. The model doesn't need to have memorised your handbook; it just needs to read the right page.",
        "**RAG (Retrieval-Augmented Generation)** แก้ปัญหานี้ด้วยไอเดียง่ายๆ: ก่อนถาม model ให้ **ค้นหา** ข้อความในเอกสารของเราที่เกี่ยวกับคำถาม แล้ว **แปะลงไปใน prompt** และบอกให้ model ตอบจากข้อความนั้น เหมือนสอบแบบเปิดหนังสือแทนสอบแบบปิดหนังสือ model ไม่ต้องจำคู่มือของเราได้ แค่ต้องอ่านหน้าที่ถูกต้อง",
      )},
      { h: L("The two phases", "สองช่วงของ RAG") },
      { p: L(
        "A RAG system has two separate phases. **Indexing** happens once (and again when documents change): you prepare the documents so they can be searched. **Querying** happens on every question.",
        "ระบบ RAG มีสองช่วงที่แยกกัน **Indexing** ทำครั้งเดียว (และทำใหม่เมื่อเอกสารเปลี่ยน): เตรียมเอกสารให้ค้นหาได้ **Querying** ทำทุกครั้งที่มีคำถาม",
      )},
      { code: `INDEXING (offline, once)
  documents ──► load ──► split into chunks ──► embed each chunk ──► store in a vector DB
  (PDF, .md)    (text)    (~500-1000 chars)     (text → list of numbers)

QUERYING (online, every question)
  question ──► embed ──► find the k most similar chunks ──► put them in the prompt ──► LLM answers
                          (retrieve)                       (augment)                 (generate)`, lang: "text" },
      { p: L(
        "The name spells out the query phase: **R**etrieve the relevant chunks, **A**ugment the prompt with them, **G**enerate the answer. The next lessons go through each box in order.",
        "ชื่อของมันบอกขั้นตอนของช่วง query ไว้เลย: **R**etrieve ดึง chunk ที่เกี่ยวข้อง **A**ugment เติมมันลงใน prompt และ **G**enerate สร้างคำตอบ บทต่อๆ ไปจะไล่ทีละกล่องตามลำดับ",
      )},
      { h: L("Why not just paste every document?", "ทำไมไม่แปะเอกสารทั้งหมดลงไปเลย?") },
      { p: L(
        "Modern models accept very long prompts (Claude takes up to 1 million tokens), so for a handful of documents you really can paste everything, and you should try that first. RAG wins when the data is **bigger than the context window**, when you pay **per token** and most of the text is irrelevant to each question, or when you need to **show which source** each answer came from.",
        "model รุ่นใหม่รับ prompt ยาวมาก (Claude รับได้ถึง 1 ล้าน token) ถ้ามีเอกสารแค่ไม่กี่ชิ้น แปะทั้งหมดได้จริงๆ และควรลองแบบนั้นก่อน RAG จะคุ้มเมื่อข้อมูล **ใหญ่กว่า context window** เมื่อเราจ่าย **ตาม token** แล้วข้อความส่วนใหญ่ไม่เกี่ยวกับคำถาม หรือเมื่อต้อง **บอกแหล่งที่มา** ของแต่ละคำตอบ",
      )},
      { list: [
        L("**Long context:** paste everything. Simplest; fine for small, fixed sets of documents.", "**Long context:** แปะทุกอย่าง ง่ายที่สุด เหมาะกับเอกสารชุดเล็กที่ไม่ค่อยเปลี่ยน"),
        L("**RAG:** changes what the model *knows*. Update the knowledge by adding documents; no training.", "**RAG:** เปลี่ยนสิ่งที่ model *รู้* อัปเดตความรู้ด้วยการเพิ่มเอกสาร ไม่ต้อง train"),
        L("**Fine-tuning:** changes how the model *behaves* (style, format, a narrow skill). It is a poor way to teach facts, because facts change and the model can still hallucinate them.", "**Fine-tuning:** เปลี่ยนวิธีที่ model *ทำตัว* (สไตล์, รูปแบบ, ทักษะเฉพาะ) ไม่เหมาะกับการสอนข้อเท็จจริง เพราะข้อเท็จจริงเปลี่ยนได้ และ model ก็ยัง hallucinate ได้อยู่ดี"),
      ]},
      { summary: [
        L("LLMs don't know private or recent data and may hallucinate.", "LLM ไม่รู้ข้อมูลส่วนตัวหรือข้อมูลใหม่ และอาจ hallucinate"),
        L("RAG = retrieve relevant chunks → add them to the prompt → generate.", "RAG = ดึง chunk ที่เกี่ยวข้อง → เติมใน prompt → สร้างคำตอบ"),
        L("Indexing (load, split, embed, store) runs once; querying runs per question.", "Indexing (load, split, embed, store) ทำครั้งเดียว ส่วน querying ทำทุกคำถาม"),
        L("RAG for knowledge, fine-tuning for behaviour; try long context first when data is small.", "RAG ใช้กับความรู้ fine-tuning ใช้กับพฤติกรรม ถ้าข้อมูลน้อยให้ลอง long context ก่อน"),
      ]},
    ],
  },
  {
    section: BASICS,
    title: L("Embeddings and similarity search", "Embedding และการค้นหาด้วยความคล้าย"),
    blocks: [
      { p: L(
        "How do we find 'relevant' chunks? Keyword search fails when the words differ: the question says 'get my money back' but the handbook says 'refund policy'. We want to search by **meaning**. The trick is an **embedding**: a model that turns a piece of text into a list of numbers (a **vector**) such that texts with similar meaning get similar numbers.",
        "เราจะหา chunk ที่ 'เกี่ยวข้อง' ได้อย่างไร? การค้นด้วย keyword ใช้ไม่ได้เมื่อคำต่างกัน เช่นคำถามเขียนว่า 'ขอเงินคืน' แต่คู่มือเขียนว่า 'นโยบายการคืนเงิน' เราอยากค้นด้วย **ความหมาย** เคล็ดลับคือ **embedding**: model ที่แปลงข้อความเป็นรายการตัวเลข (**vector**) โดยข้อความที่ความหมายคล้ายกันจะได้ตัวเลขที่คล้ายกัน",
      )},
      { h: L("A tiny example with 2 numbers", "ตัวอย่างเล็กๆ ที่มีแค่ 2 ตัวเลข") },
      { p: L(
        "Real embeddings have hundreds of numbers (384, 768, 1536…), but the idea is the same with 2. Imagine the first number means 'how much is this about money' and the second 'how much is this about shipping'. Each text becomes a point, i.e. an arrow from the origin:",
        "embedding จริงมีตัวเลขเป็นร้อยตัว (384, 768, 1536…) แต่ไอเดียเหมือนกันกับแค่ 2 ตัว ลองนึกว่าตัวแรกหมายถึง 'เกี่ยวกับเงินแค่ไหน' และตัวที่สองหมายถึง 'เกี่ยวกับการจัดส่งแค่ไหน' ข้อความแต่ละอันจะกลายเป็นจุดหนึ่งจุด หรือลูกศรที่ออกจากจุดกำเนิด:",
      )},
      { code: `"refund policy: money back within 30 days"  → [0.9, 0.1]   (mostly money)
"shipping takes 3-5 business days"          → [0.1, 0.9]   (mostly shipping)
question: "how do I get my money back?"     → [0.8, 0.2]

   shipping ▲
          1 │  • shipping [0.1, 0.9]
            │
            │
            │           • question [0.8, 0.2]
            │         • refund [0.9, 0.1]
            └──────────────────────────► money
                                       1
The question's arrow points almost the same way as "refund", so refund is the best match.`, lang: "text" },
      { h: L("Cosine similarity, slowly", "Cosine similarity ทีละขั้น") },
      { p: L(
        "'Points the same way' is measured with **cosine similarity**: the cosine of the angle between two arrows. Same direction → angle 0° → cos = **1**. At a right angle (unrelated) → cos = **0**. The formula is: multiply the numbers pair by pair and add them up (the **dot product**), then divide by the two lengths.",
        "'ชี้ไปทางเดียวกัน' วัดด้วย **cosine similarity**: ค่า cos ของมุมระหว่างลูกศรสองอัน ทิศเดียวกัน → มุม 0° → cos = **1** ตั้งฉากกัน (ไม่เกี่ยวกัน) → cos = **0** สูตรคือ: เอาตัวเลขมาคูณกันทีละคู่แล้วบวกกัน (เรียกว่า **dot product**) แล้วหารด้วยความยาวของลูกศรทั้งสอง",
      )},
      { code: `cos(a, b) = (a · b) / (|a| × |b|)

a · b   = a1×b1 + a2×b2            ← multiply pairs, add
|a|     = √(a1² + a2²)              ← length of the arrow (Pythagoras)

question q = [0.8, 0.2]   refund r = [0.9, 0.1]   shipping s = [0.1, 0.9]

q · r = 0.8×0.9 + 0.2×0.1 = 0.72 + 0.02 = 0.74
|q|   = √(0.64 + 0.04) = √0.68 ≈ 0.825
|r|   = √(0.81 + 0.01) = √0.82 ≈ 0.906
cos(q, r) = 0.74 / (0.825 × 0.906) = 0.74 / 0.747 ≈ 0.99   ← very similar

q · s = 0.8×0.1 + 0.2×0.9 = 0.08 + 0.18 = 0.26
|s|   = √(0.01 + 0.81) ≈ 0.906
cos(q, s) = 0.26 / (0.825 × 0.906) = 0.26 / 0.747 ≈ 0.35   ← not very similar`, lang: "text" },
      { p: L(
        "The same thing in plain Python, so you can see there's no magic:",
        "เขียนเป็น Python ธรรมดาให้เห็นว่าไม่มีอะไรลึกลับ:",
      )},
      { code: `import math

def cosine(a: list[float], b: list[float]) -> float:
    dot = sum(x * y for x, y in zip(a, b))       # multiply pairs, add
    len_a = math.sqrt(sum(x * x for x in a))
    len_b = math.sqrt(sum(y * y for y in b))
    return dot / (len_a * len_b)

chunks = {
    "refund policy: money back within 30 days": [0.9, 0.1],
    "shipping takes 3-5 business days":         [0.1, 0.9],
}
q = [0.8, 0.2]

ranked = sorted(chunks, key=lambda text: cosine(q, chunks[text]), reverse=True)
print(ranked[0])   # refund policy: money back within 30 days`, lang: "py" },
      { h: L("Vector databases and top-k", "Vector database และ top-k") },
      { p: L(
        "Retrieval is exactly that loop: embed the question, compare it with every chunk's vector, return the **top k** (often 3-5). With a million chunks, comparing one by one is slow, so a **vector database** (Chroma, pgvector in Postgres, Pinecone, Qdrant, FAISS…) builds an index that finds the *approximately* nearest vectors very quickly (**ANN**, approximate nearest neighbour). It stores the vector, the original text, and **metadata** such as the file name and page.",
        "การ retrieve ก็คือลูปนั้นเลย: embed คำถาม เทียบกับ vector ของทุก chunk แล้วคืน **k อันดับแรก** (มักเป็น 3-5) ถ้ามีเป็นล้าน chunk การเทียบทีละอันจะช้า **vector database** (Chroma, pgvector ใน Postgres, Pinecone, Qdrant, FAISS…) จึงสร้าง index ที่หา vector ที่ใกล้ที่สุด *โดยประมาณ* ได้เร็วมาก (**ANN** = approximate nearest neighbour) มันเก็บ vector, ข้อความต้นฉบับ และ **metadata** เช่นชื่อไฟล์และเลขหน้า",
      )},
      { warn: L(
        "The question and the chunks **must be embedded with the same model**. Vectors from two different embedding models live in different 'spaces', so comparing them is meaningless. If you change the embedding model, re-embed everything.",
        "คำถามและ chunk **ต้อง embed ด้วย model ตัวเดียวกัน** vector จาก embedding model สองตัวอยู่กันคนละ 'พื้นที่' เอามาเทียบกันไม่มีความหมาย ถ้าเปลี่ยน embedding model ต้อง embed ใหม่ทั้งหมด",
      )},
      { summary: [
        L("An embedding turns text into a vector; similar meaning → similar direction.", "embedding แปลงข้อความเป็น vector ความหมายคล้ายกัน → ชี้ทิศคล้ายกัน"),
        L("Cosine similarity = dot product ÷ (lengths); 1 = same direction, 0 = unrelated.", "cosine similarity = dot product ÷ (ผลคูณความยาว) 1 = ทิศเดียวกัน 0 = ไม่เกี่ยวกัน"),
        L("A vector DB stores vectors + text + metadata and finds the top-k fast (ANN).", "vector DB เก็บ vector + ข้อความ + metadata และหา top-k ได้เร็ว (ANN)"),
        L("Always use the same embedding model for indexing and querying.", "ใช้ embedding model ตัวเดียวกันทั้งตอน index และตอน query เสมอ"),
      ]},
    ],
  },
  {
    section: BASICS,
    title: L("LangChain basics: models, prompts and chains", "พื้นฐาน LangChain: model, prompt และ chain"),
    blocks: [
      { p: L(
        "You could build RAG with plain Python and an SDK. **LangChain** is a framework that gives you ready-made pieces with **one common interface**: chat models, prompt templates, document loaders, text splitters, embeddings, vector stores, retrievers and agents. Because they share an interface, you can swap Claude for another model, or Chroma for pgvector, by changing one line.",
        "เราสร้าง RAG ด้วย Python ธรรมดากับ SDK ได้ **LangChain** คือ framework ที่ให้ชิ้นส่วนสำเร็จรูปที่มี **interface เดียวกัน**: chat model, prompt template, document loader, text splitter, embedding, vector store, retriever และ agent เพราะใช้ interface เดียวกัน จะสลับ Claude เป็น model อื่น หรือสลับ Chroma เป็น pgvector ก็แก้แค่บรรทัดเดียว",
      )},
      { h: L("Packages", "Package") },
      { list: [
        L("`langchain-core`: the base interfaces (messages, prompts, `Runnable`, `Document`, in-memory vector store).", "`langchain-core`: interface พื้นฐาน (message, prompt, `Runnable`, `Document`, vector store ใน memory)"),
        L("`langchain`: higher-level parts such as `create_agent` and `init_chat_model`.", "`langchain`: ส่วนระดับสูงอย่าง `create_agent` และ `init_chat_model`"),
        L("**Integration packages**, one per provider: `langchain-anthropic` (Claude), `langchain-chroma`, `langchain-openai`, `langchain-huggingface`…", "**integration package** หนึ่งตัวต่อหนึ่งผู้ให้บริการ: `langchain-anthropic` (Claude), `langchain-chroma`, `langchain-openai`, `langchain-huggingface`…"),
        L("`langchain-text-splitters`: chunking. (`langchain-community` is being retired; prefer the standalone packages.)", "`langchain-text-splitters`: การแบ่ง chunk (`langchain-community` กำลังถูกเลิกพัฒนา ให้ใช้ package แยกแทน)"),
      ]},
      { code: `pip install langchain langchain-anthropic langchain-text-splitters langchain-chroma langchain-huggingface pypdf
export ANTHROPIC_API_KEY=sk-ant-...      # or sign in once with:  ant auth login`, lang: "bash" },
      { h: L("Chat models and messages", "Chat model และ message") },
      { p: L(
        "A chat model takes a list of **messages** and returns one message. Each message has a role: **system** (instructions for the model), **human** (the user) or **ai** (the model's reply). Every LangChain component is called with `.invoke(input)`.",
        "chat model รับรายการ **message** แล้วคืน message หนึ่งอัน แต่ละ message มี role: **system** (คำสั่งให้ model), **human** (ผู้ใช้) หรือ **ai** (คำตอบของ model) ทุก component ของ LangChain เรียกด้วย `.invoke(input)`",
      )},
      { code: `from langchain_anthropic import ChatAnthropic
from langchain_core.messages import SystemMessage, HumanMessage

model = ChatAnthropic(model="claude-opus-5-5")
# or, provider-neutral:  init_chat_model("anthropic:claude-opus-5-5")

reply = model.invoke([
    SystemMessage("You are a concise tutor. Answer in one sentence."),
    HumanMessage("What is an embedding?"),
])
print(reply.content)          # the text
print(reply.usage_metadata)   # {'input_tokens': ..., 'output_tokens': ...}`, lang: "py" },
      { h: L("Prompt templates", "Prompt template") },
      { p: L(
        "You rarely hard-code messages. A **prompt template** is a message list with `{placeholders}`. Calling `.invoke({...})` fills them in. This is where the retrieved context will go later.",
        "เราแทบไม่เขียน message ตายตัว **prompt template** คือรายการ message ที่มี `{ช่องว่าง}` เรียก `.invoke({...})` เพื่อเติมค่า ตรงนี้คือที่ที่ context ที่ retrieve มาจะถูกใส่ในภายหลัง",
      )},
      { code: `from langchain_core.prompts import ChatPromptTemplate

prompt = ChatPromptTemplate.from_messages([
    ("system", "Answer using only this context:\\n{context}"),
    ("human", "{question}"),
])

prompt.invoke({"context": "Refunds within 30 days.", "question": "Refund window?"})
# → [SystemMessage("Answer using only this context:\\nRefunds within 30 days."),
#    HumanMessage("Refund window?")]`, lang: "py" },
      { h: L("Chains with | (LCEL)", "ต่อ chain ด้วย | (LCEL)") },
      { p: L(
        "Prompts, models and parsers are all **Runnables**. The `|` operator joins them into a pipeline, like a Unix pipe: the output of the left side becomes the input of the right side. This style is called **LCEL** (LangChain Expression Language). Follow the data through this chain:",
        "prompt, model และ parser ล้วนเป็น **Runnable** เครื่องหมาย `|` ต่อพวกมันเป็น pipeline เหมือน pipe ใน Unix: output ของฝั่งซ้ายกลายเป็น input ของฝั่งขวา รูปแบบนี้เรียกว่า **LCEL** (LangChain Expression Language) ลองไล่ข้อมูลผ่าน chain นี้:",
      )},
      { code: `from langchain_core.output_parsers import StrOutputParser

chain = prompt | model | StrOutputParser()

answer = chain.invoke({"context": "Refunds within 30 days.", "question": "Refund window?"})
# step 1  prompt          dict           → list of messages
# step 2  model           messages       → AIMessage(content="30 days.")
# step 3  StrOutputParser AIMessage      → "30 days."   (just the text)
print(answer)   # "30 days."

# every chain also has:
for piece in chain.stream({...}):   # pieces of text as they arrive (for chat UIs)
    print(piece, end="")
chain.batch([{...}, {...}])          # several inputs in parallel`, lang: "py" },
      { tip: L(
        "Read `a | b | c` as 'do a, then feed the result to b, then to c'. If a chain gives a strange result, call each piece's `.invoke` on its own and look at what it returns.",
        "อ่าน `a | b | c` ว่า 'ทำ a แล้วส่งผลให้ b แล้วส่งต่อให้ c' ถ้า chain ให้ผลแปลกๆ ให้เรียก `.invoke` ของแต่ละชิ้นแยกกันแล้วดูว่ามันคืนอะไร",
      )},
      { summary: [
        L("LangChain = interchangeable pieces with one interface; providers live in separate packages.", "LangChain = ชิ้นส่วนที่สลับกันได้ภายใต้ interface เดียว ผู้ให้บริการแต่ละเจ้าอยู่ใน package แยก"),
        L("Chat models take messages (system / human / ai) and return an AIMessage.", "chat model รับ message (system / human / ai) แล้วคืน AIMessage"),
        L("`ChatPromptTemplate` fills `{placeholders}`; `prompt | model | StrOutputParser()` is the basic chain.", "`ChatPromptTemplate` เติม `{ช่องว่าง}` และ `prompt | model | StrOutputParser()` คือ chain พื้นฐาน"),
        L("Every Runnable has `invoke`, `stream` and `batch`.", "Runnable ทุกตัวมี `invoke`, `stream` และ `batch`"),
      ]},
    ],
  },
  {
    section: BUILD,
    title: L("Loading and chunking documents", "โหลดเอกสารและแบ่ง chunk"),
    blocks: [
      { p: L(
        "Indexing starts by turning your files into LangChain **`Document`** objects. A `Document` is just two things: `page_content` (the text) and `metadata` (a dict: where it came from). Keep the metadata; it is what lets you cite sources and filter later.",
        "การ index เริ่มจากแปลงไฟล์ให้เป็น object **`Document`** ของ LangChain `Document` มีแค่สองอย่าง: `page_content` (ข้อความ) และ `metadata` (dict บอกว่ามาจากไหน) เก็บ metadata ไว้เสมอ เพราะมันคือสิ่งที่ทำให้อ้างอิงแหล่งที่มาและกรองข้อมูลได้ในภายหลัง",
      )},
      { code: `from pathlib import Path
from pypdf import PdfReader
from langchain_core.documents import Document

docs: list[Document] = []

# Markdown / text files: one Document per file
for path in Path("handbook").glob("*.md"):
    docs.append(Document(
        page_content=path.read_text(encoding="utf-8"),
        metadata={"source": path.name},
    ))

# PDFs: one Document per page, remembering the page number
for path in Path("handbook").glob("*.pdf"):
    for i, page in enumerate(PdfReader(path).pages, start=1):
        docs.append(Document(
            page_content=page.extract_text() or "",
            metadata={"source": path.name, "page": i},
        ))

print(len(docs), docs[0].metadata)   # e.g. 42 {'source': 'leave.md'}`, lang: "py" },
      { h: L("Why split into chunks?", "ทำไมต้องแบ่ง chunk?") },
      { p: L(
        "A whole 30-page document is a bad search unit. Its single embedding is an average of many topics, so it matches nothing well, and pasting it into the prompt wastes tokens. Small pieces, around a paragraph, each have one clear meaning, so the right one is easy to find. But too small (one sentence) loses context: 'It expires after 30 days' — *what* expires?",
        "เอกสาร 30 หน้าทั้งก้อนเป็นหน่วยค้นหาที่แย่ embedding อันเดียวของมันคือค่าเฉลี่ยของหลายหัวข้อ จึงไม่ตรงกับอะไรดีสักอย่าง และแปะลงใน prompt ก็เปลือง token ชิ้นเล็กประมาณหนึ่งย่อหน้ามีความหมายชัดเจนเรื่องเดียว จึงหาเจอง่าย แต่ถ้าเล็กเกินไป (ประโยคเดียว) จะเสียบริบท: 'หมดอายุหลัง 30 วัน' — *อะไร* หมดอายุ?",
      )},
      { h: L("RecursiveCharacterTextSplitter", "RecursiveCharacterTextSplitter") },
      { p: L(
        "This is the default splitter. It tries to cut at the **most natural boundary first**: blank lines (paragraphs), then single newlines, then spaces, and only cuts mid-word as a last resort. Two settings control it:",
        "นี่คือ splitter ตัวมาตรฐาน มันพยายามตัดที่ **ขอบที่เป็นธรรมชาติที่สุดก่อน**: บรรทัดว่าง (ย่อหน้า) แล้วค่อยขึ้นบรรทัดใหม่ แล้วค่อยช่องว่าง และจะตัดกลางคำเป็นทางเลือกสุดท้ายเท่านั้น มีค่าที่ต้องตั้งสองตัว:",
      )},
      { list: [
        L("**`chunk_size`**: the maximum length of a chunk, in characters (not words, not tokens). 500-1000 is a common start.", "**`chunk_size`**: ความยาวสูงสุดของ chunk นับเป็นตัวอักษร (ไม่ใช่คำ ไม่ใช่ token) เริ่มที่ 500-1000 เป็นค่าที่นิยม"),
        L("**`chunk_overlap`**: how many characters at the end of one chunk are repeated at the start of the next, so a sentence cut at the border still appears whole in one of them. Usually 10-20% of `chunk_size`.", "**`chunk_overlap`**: จำนวนตัวอักษรท้าย chunk หนึ่งที่ถูกทำซ้ำที่ต้น chunk ถัดไป เพื่อให้ประโยคที่ถูกตัดตรงรอยต่อยังอยู่ครบใน chunk ใด chunk หนึ่ง มักตั้ง 10-20% ของ `chunk_size`"),
      ]},
      { code: `text = "Staff get 15 days of leave. Unused days expire in March. Part-time staff get leave pro rata."
#        (92 characters; real output of the splitter below)

chunk_size=40, chunk_overlap=0
  1: "Staff get 15 days of leave. Unused days"
  2: "expire in March. Part-time staff get"          ← "Unused days | expire in March" is cut in half:
  3: "leave pro rata."                                  no chunk contains the whole fact

chunk_size=40, chunk_overlap=20
  1: "Staff get 15 days of leave. Unused days"
  2: "leave. Unused days expire in March."            ← starts by repeating the end of chunk 1
  3: "expire in March. Part-time staff get"
  4: "Part-time staff get leave pro rata."
     now "Unused days expire in March." is whole in chunk 2 ✅  (cost: more, partly repeated chunks)`, lang: "text" },
      { code: `from langchain_text_splitters import RecursiveCharacterTextSplitter

splitter = RecursiveCharacterTextSplitter(chunk_size=800, chunk_overlap=100)
chunks = splitter.split_documents(docs)   # keeps each chunk's metadata!

print(len(docs), "→", len(chunks))        # e.g. 42 → 310
print(chunks[0].metadata)                 # {'source': 'leave.pdf', 'page': 1}
print(chunks[0].page_content[:200])`, lang: "py" },
      { p: L(
        "There are four common ways to split: by **characters** (this one), by **sections** (Markdown headings), by **delimiters** (such as one row or one function), and by **meaning**: a **semantic splitter** embeds the sentences and cuts where the topic changes. Start with this one; try the others when your chunks read badly.",
        "วิธีแบ่งที่พบบ่อยมีสี่แบบ: ตาม **ตัวอักษร** (แบบนี้), ตาม **section** (หัวข้อ Markdown), ตาม **ตัวคั่น** (เช่น หนึ่งแถวหรือหนึ่งฟังก์ชัน) และตาม **ความหมาย**: **semantic splitter** embed ประโยคแล้วตัดตรงที่เปลี่ยนเรื่อง เริ่มจากแบบนี้ก่อน แล้วลองแบบอื่นเมื่ออ่าน chunk แล้วไม่ดี",
      )},
      { tip: L(
        "Always **print a few chunks and read them**. Most bad RAG answers start here: tables broken in half, headers separated from their text, or PDF text full of junk. If a chunk makes no sense to you, it won't help the model either. A useful trick: add the document title or section heading to the start of each chunk's text.",
        "**พิมพ์ chunk ออกมาสักสองสามอันแล้วอ่าน** เสมอ คำตอบ RAG ที่แย่ส่วนใหญ่เริ่มจากตรงนี้: ตารางถูกตัดครึ่ง หัวข้อแยกจากเนื้อหา หรือข้อความจาก PDF เต็มไปด้วยขยะ ถ้า chunk ไหนเราอ่านแล้วไม่เข้าใจ มันก็ไม่ช่วย model เหมือนกัน เคล็ดลับที่ช่วยได้: เติมชื่อเอกสารหรือหัวข้อ section ไว้ต้นข้อความของแต่ละ chunk",
      )},
      { summary: [
        L("`Document` = `page_content` + `metadata`; keep source and page in the metadata.", "`Document` = `page_content` + `metadata` เก็บ source และเลขหน้าไว้ใน metadata"),
        L("Chunks should be about one idea: big enough for context, small enough to be specific.", "chunk ควรมีประมาณหนึ่งเรื่อง: ใหญ่พอให้มีบริบท เล็กพอให้เจาะจง"),
        L("`RecursiveCharacterTextSplitter(chunk_size, chunk_overlap)` cuts at paragraphs first; sizes are in characters.", "`RecursiveCharacterTextSplitter(chunk_size, chunk_overlap)` ตัดที่ย่อหน้าก่อน ขนาดนับเป็นตัวอักษร"),
        L("Overlap repeats the border text so facts aren't cut in half. Read your chunks.", "overlap ทำซ้ำข้อความตรงรอยต่อเพื่อไม่ให้ข้อเท็จจริงถูกตัดครึ่ง และอ่าน chunk ของตัวเองเสมอ"),
      ]},
    ],
  },
  {
    section: BUILD,
    title: L("Embeddings, vector stores and retrievers", "Embedding, vector store และ retriever"),
    blocks: [
      { p: L(
        "Next, embed every chunk and store it. Anthropic doesn't sell an embedding model, so you pair Claude with one from elsewhere. For learning, a free model that runs on your laptop is easiest: `sentence-transformers/all-MiniLM-L6-v2` (384 numbers per vector, downloads once, about 90 MB). Hosted options include OpenAI's `text-embedding-3-small` and Voyage AI; they cost money but are stronger, especially for Thai.",
        "ขั้นต่อไปคือ embed ทุก chunk แล้วเก็บไว้ Anthropic ไม่มี embedding model ขาย จึงต้องจับคู่ Claude กับ embedding จากที่อื่น สำหรับการเรียน model ฟรีที่รันบน laptop ได้ง่ายที่สุด: `sentence-transformers/all-MiniLM-L6-v2` (vector ละ 384 ตัวเลข ดาวน์โหลดครั้งเดียวประมาณ 90 MB) ตัวเลือกแบบเรียกผ่าน API มีเช่น `text-embedding-3-small` ของ OpenAI และ Voyage AI เสียเงินแต่เก่งกว่า โดยเฉพาะกับภาษาไทย",
      )},
      { code: `from langchain_huggingface import HuggingFaceEmbeddings

embeddings = HuggingFaceEmbeddings(model_name="sentence-transformers/all-MiniLM-L6-v2")

v = embeddings.embed_query("How do I get my money back?")
print(len(v), v[:3])     # 384 [0.0123, -0.0456, 0.0789]   ← just a list of floats`, lang: "py" },
      { warn: L(
        "`all-MiniLM-L6-v2` is trained on English. For Thai documents use a multilingual model such as `intfloat/multilingual-e5-small` or `BAAI/bge-m3`, or a hosted multilingual embedding. Test with a few real Thai questions before you trust it.",
        "`all-MiniLM-L6-v2` ถูก train มากับภาษาอังกฤษ ถ้าเอกสารเป็นภาษาไทยให้ใช้ model หลายภาษา เช่น `intfloat/multilingual-e5-small` หรือ `BAAI/bge-m3` หรือ embedding หลายภาษาแบบเรียก API ลองถามด้วยคำถามภาษาไทยจริงๆ สักสองสามข้อก่อนจะเชื่อใจมัน",
      )},
      { h: L("Vector stores", "Vector store") },
      { p: L(
        "A vector store holds the chunks and their vectors. `InMemoryVectorStore` is perfect for experiments: no setup, but it's gone when the program exits. **Chroma** saves to a folder on disk, so you index once and reuse it. Both have the same methods, so you can switch later.",
        "vector store เก็บ chunk พร้อม vector ของมัน `InMemoryVectorStore` เหมาะกับการทดลอง ไม่ต้องตั้งค่าอะไร แต่จะหายไปเมื่อโปรแกรมจบ **Chroma** บันทึกลงโฟลเดอร์บน disk จึง index ครั้งเดียวแล้วใช้ซ้ำได้ ทั้งคู่มี method เหมือนกัน จะเปลี่ยนทีหลังก็ได้",
      )},
      { code: `from langchain_chroma import Chroma

store = Chroma(
    collection_name="handbook",
    embedding_function=embeddings,       # used for chunks AND for questions
    persist_directory="./chroma_db",     # saved here; reopen next time
)

# give each chunk a stable id so re-running doesn't create duplicates
ids = [f"{c.metadata['source']}#{i}" for i, c in enumerate(chunks)]
store.add_documents(chunks, ids=ids)     # embeds every chunk, then stores it

# --- quick check ---
for doc, score in store.similarity_search_with_score("refund window", k=3):
    print(round(score, 3), doc.metadata, doc.page_content[:80])
# Chroma's score is a DISTANCE: smaller = closer. (Some stores return similarity: bigger = closer.)`, lang: "py" },
      { p: L(
        "How does it search millions of vectors quickly? Comparing with every one is exact but slow. Most vector stores use an index called **HNSW**: each vector is linked to its neighbours, and the search jumps from neighbour to neighbour towards the question. It is much faster, and it may sometimes miss a close match (**approximate** nearest neighbour).",
        "ค้น vector หลายล้านอันให้เร็วได้อย่างไร? เทียบทุกอันแม่นแต่ช้า vector store ส่วนใหญ่จึงใช้ index ชื่อ **HNSW**: แต่ละ vector เชื่อมกับเพื่อนบ้าน แล้วการค้นกระโดดจากเพื่อนบ้านไปเพื่อนบ้านเข้าหาคำถาม เร็วกว่ามาก แต่บางครั้งอาจพลาดอันที่ใกล้ (**approximate** nearest neighbour)",
      )},
      { h: L("Retrievers", "Retriever") },
      { p: L(
        "A **retriever** is the 'R' in RAG as a Runnable: give it a question string, get back a list of Documents. Turning a vector store into one is a single call, and the settings go in `search_kwargs`:",
        "**retriever** คือตัว 'R' ใน RAG ในรูปของ Runnable: ให้ string คำถาม ได้รายการ Document กลับมา แปลง vector store เป็น retriever ได้ในคำสั่งเดียว และใส่การตั้งค่าใน `search_kwargs`:",
      )},
      { code: `retriever = store.as_retriever(search_kwargs={"k": 4})
retriever.invoke("How many days of annual leave?")   # → [Document, Document, Document, Document]

# only search one file (metadata filter)
hr_only = store.as_retriever(search_kwargs={"k": 4, "filter": {"source": "leave.pdf"}})

# MMR: pick chunks that are relevant AND different from each other,
# so you don't get 4 near-copies of the same paragraph
diverse = store.as_retriever(search_type="mmr", search_kwargs={"k": 4, "fetch_k": 20})`, lang: "py" },
      { tip: L(
        "Choosing `k`: too small and the answer may be in chunk number 5 that you didn't fetch; too large and the prompt fills with noise (and costs more). Start at 4, then measure (see the evaluation lesson).",
        "การเลือก `k`: น้อยไปคำตอบอาจอยู่ใน chunk ที่ 5 ที่เราไม่ได้ดึงมา มากไป prompt จะเต็มไปด้วยข้อมูลที่ไม่เกี่ยว (และแพงขึ้น) เริ่มที่ 4 แล้ววัดผล (ดูบทการประเมินผล)",
      )},
      { summary: [
        L("Pair Claude with a separate embedding model; use a multilingual one for Thai.", "จับคู่ Claude กับ embedding model แยกต่างหาก ถ้าเป็นภาษาไทยให้ใช้ model หลายภาษา"),
        L("`InMemoryVectorStore` for experiments, Chroma (or pgvector) to persist.", "`InMemoryVectorStore` สำหรับทดลอง Chroma (หรือ pgvector) เมื่อต้องบันทึกเก็บไว้"),
        L("Use stable ids when adding chunks so re-indexing doesn't duplicate.", "ใช้ id ที่คงที่ตอนเพิ่ม chunk เพื่อไม่ให้ index ซ้ำ"),
        L("`store.as_retriever(search_kwargs={\"k\": 4})`; add `filter` or `search_type=\"mmr\"` when needed.", "`store.as_retriever(search_kwargs={\"k\": 4})` และเพิ่ม `filter` หรือ `search_type=\"mmr\"` เมื่อจำเป็น"),
      ]},
    ],
  },
  {
    section: BUILD,
    title: L("The RAG chain", "RAG chain"),
    blocks: [
      { p: L(
        "Now we connect everything: question → retriever → format the chunks as text → prompt → Claude → answer. Here is the full chain first, then we take it apart step by step.",
        "ตอนนี้ต่อทุกอย่างเข้าด้วยกัน: คำถาม → retriever → จัด chunk เป็นข้อความ → prompt → Claude → คำตอบ ดู chain เต็มก่อน แล้วค่อยแยกทีละขั้น",
      )},
      { code: `from langchain_anthropic import ChatAnthropic
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.output_parsers import StrOutputParser
from langchain_core.runnables import RunnablePassthrough

model = ChatAnthropic(model="claude-opus-5-5")

prompt = ChatPromptTemplate.from_messages([
    ("system",
     "You answer questions about the company handbook.\\n"
     "Use ONLY the context below. If the answer is not in the context, say "
     "\\"I don't know based on the handbook.\\" Cite sources like [leave.pdf p.3].\\n\\n"
     "<context>\\n{context}\\n</context>"),
    ("human", "{question}"),
])

def format_docs(docs):
    return "\\n\\n".join(
        f"[{d.metadata['source']} p.{d.metadata.get('page', '-')}]\\n{d.page_content}"
        for d in docs
    )

rag_chain = (
    {"context": retriever | format_docs, "question": RunnablePassthrough()}
    | prompt
    | model
    | StrOutputParser()
)

print(rag_chain.invoke("How many days of annual leave do I get?"))
# "Full-time staff get 15 days of annual leave per year [leave.pdf p.2]."`, lang: "py" },
      { h: L("Step by step", "ไล่ทีละขั้น") },
      { p: L(
        "The first line is a **dict of Runnables**. LangChain runs every value in the dict on the **same input** (the question) and collects the results into a new dict. Follow the question `\"annual leave?\"` through the chain:",
        "บรรทัดแรกเป็น **dict ของ Runnable** LangChain จะรันทุกค่าใน dict ด้วย **input ตัวเดียวกัน** (คำถาม) แล้วรวมผลเป็น dict ใหม่ ลองไล่คำถาม `\"annual leave?\"` ผ่าน chain:",
      )},
      { code: `input: "annual leave?"

step 1  { "context": retriever | format_docs,  "question": RunnablePassthrough() }
        ├─ context:  retriever("annual leave?")      → [Document, Document, ...]
        │            format_docs([...])              → "[leave.pdf p.2]\\nFull-time staff get 15 days..."
        └─ question: RunnablePassthrough()           → "annual leave?"   (passes the input through unchanged)
        result: {"context": "[leave.pdf p.2]\\n...", "question": "annual leave?"}

step 2  prompt   fills {context} and {question}      → [SystemMessage(...), HumanMessage("annual leave?")]
step 3  model    Claude reads the context            → AIMessage("Full-time staff get 15 days ... [leave.pdf p.2]")
step 4  StrOutputParser                              → "Full-time staff get 15 days ... [leave.pdf p.2]"`, lang: "text" },
      { h: L("Why the prompt matters", "ทำไม prompt จึงสำคัญ") },
      { list: [
        L("**'Use ONLY the context'** stops the model filling gaps from memory, which is how RAG apps still hallucinate.", "**'ใช้เฉพาะ context'** ป้องกันไม่ให้ model เติมช่องว่างจากความจำของตัวเอง ซึ่งเป็นสาเหตุที่ RAG app ยัง hallucinate ได้"),
        L("**An explicit 'I don't know' answer** gives the model a safe way out when retrieval missed.", "**คำตอบ 'ไม่ทราบ' ที่กำหนดไว้ชัดเจน** ให้ทางออกที่ปลอดภัยกับ model เมื่อ retrieve ไม่เจอ"),
        L("**Source labels in the context** (`[leave.pdf p.2]`) let the model cite, and let users check.", "**ป้ายแหล่งที่มาใน context** (`[leave.pdf p.2]`) ทำให้ model อ้างอิงได้ และผู้ใช้ตรวจสอบได้"),
        L("**`<context>` tags** clearly separate your documents from your instructions.", "**แท็ก `<context>`** แยกเอกสารออกจากคำสั่งของเราอย่างชัดเจน"),
      ]},
      { h: L("Returning the sources too", "คืนแหล่งที่มาด้วย") },
      { p: L(
        "A UI usually wants the answer **and** the documents used, to show links. Keep the retrieved docs in the dict, and use `.assign` to add the answer as an extra key:",
        "UI มักต้องการทั้งคำตอบ **และ** เอกสารที่ใช้ เพื่อแสดงลิงก์ ให้เก็บ doc ที่ retrieve มาไว้ใน dict แล้วใช้ `.assign` เพิ่มคำตอบเป็น key ใหม่:",
      )},
      { code: `answer_chain = (
    RunnablePassthrough.assign(context=lambda x: format_docs(x["docs"]))
    | prompt | model | StrOutputParser()
)

rag_with_sources = (
    {"docs": retriever, "question": RunnablePassthrough()}
    | RunnablePassthrough.assign(answer=answer_chain)
)

out = rag_with_sources.invoke("annual leave?")
out["answer"]                                  # "Full-time staff get 15 days..."
[d.metadata for d in out["docs"]]              # [{'source': 'leave.pdf', 'page': 2}, ...]

# streaming to a chat UI works the same way:
for piece in rag_chain.stream("annual leave?"):
    print(piece, end="", flush=True)`, lang: "py" },
      { summary: [
        L("`{\"context\": retriever | format_docs, \"question\": RunnablePassthrough()} | prompt | model | parser`.", "`{\"context\": retriever | format_docs, \"question\": RunnablePassthrough()} | prompt | model | parser`"),
        L("A dict in a chain runs each value on the same input; `RunnablePassthrough` passes input through.", "dict ใน chain รันทุกค่าด้วย input เดียวกัน `RunnablePassthrough` ส่ง input ผ่านไปตามเดิม"),
        L("The prompt: use only the context, allow 'I don't know', label sources.", "prompt: ใช้เฉพาะ context ยอมให้ตอบ 'ไม่ทราบ' และติดป้ายแหล่งที่มา"),
        L("`RunnablePassthrough.assign(...)` adds keys, so you can return docs and answer together.", "`RunnablePassthrough.assign(...)` เพิ่ม key ทำให้คืนทั้ง doc และคำตอบพร้อมกันได้"),
      ]},
    ],
  },
  {
    section: BEYOND,
    title: L("Agentic RAG: retrieval as a tool", "Agentic RAG: ใช้การ retrieve เป็น tool"),
    blocks: [
      { p: L(
        "The chain from the last lesson **always** retrieves exactly once, with the user's exact words. That's simple and predictable, but it breaks on 'hi!' (searches for nothing useful), on follow-ups like 'and for part-time staff?' (the words alone mean nothing), and on questions that need two lookups. An **agent** lets the model decide: it gets retrieval as a **tool** and calls it when, and as often as, it needs.",
        "chain จากบทที่แล้ว retrieve **เสมอ** หนึ่งครั้งพอดี ด้วยคำพูดของผู้ใช้ตรงๆ ง่ายและเดาผลได้ แต่จะพังกับ 'สวัสดี!' (ค้นหาสิ่งที่ไม่มีประโยชน์) กับคำถามต่อเนื่องอย่าง 'แล้วพนักงาน part-time ล่ะ?' (คำพูดอย่างเดียวไม่มีความหมาย) และกับคำถามที่ต้องค้นสองครั้ง **agent** ให้ model ตัดสินใจเอง: มันได้การ retrieve เป็น **tool** แล้วเรียกเมื่อต้องการ กี่ครั้งก็ได้",
      )},
      { h: L("Making a tool", "สร้าง tool") },
      { p: L(
        "`@tool` turns a normal Python function into a tool. The model never sees your code, only the **name, the docstring and the parameter types**, so the docstring is the instructions for when to use it. Write it carefully.",
        "`@tool` แปลงฟังก์ชัน Python ธรรมดาให้เป็น tool model ไม่เห็นโค้ดของเรา เห็นแค่ **ชื่อ, docstring และ type ของ parameter** docstring จึงเป็นคำสั่งว่าควรใช้เมื่อไร ให้เขียนอย่างตั้งใจ",
      )},
      { code: `from langchain.tools import tool

@tool
def search_handbook(query: str) -> str:
    """Search the company handbook (leave, benefits, refunds, IT rules).
    Use a short, specific search query. Returns passages with source labels."""
    docs = retriever.invoke(query)
    return format_docs(docs)

print(search_handbook.name)   # "search_handbook"
print(search_handbook.args)   # {'query': {'title': 'Query', 'type': 'string'}}`, lang: "py" },
      { h: L("create_agent and the loop", "create_agent และลูปของมัน") },
      { code: `from langchain.agents import create_agent

agent = create_agent(
    model="anthropic:claude-opus-5-5",
    tools=[search_handbook],
    system_prompt=(
        "You help employees with handbook questions. Search the handbook before "
        "answering any policy question, and cite sources. If the handbook doesn't "
        "say, tell the user so."
    ),
)

result = agent.invoke({"messages": [{"role": "user", "content": "Can part-time staff carry over leave?"}]})
print(result["messages"][-1].content)`, lang: "py" },
      { p: L(
        "Inside, the agent runs a loop until the model stops asking for tools. Printing `result[\"messages\"]` shows each turn:",
        "ภายใน agent จะวนลูปจนกว่า model จะไม่ขอใช้ tool แล้ว พิมพ์ `result[\"messages\"]` ออกมาจะเห็นทีละรอบ:",
      )},
      { code: `HumanMessage   "Can part-time staff carry over leave?"
AIMessage      tool_calls=[search_handbook(query="part-time annual leave")]   ← model decides to search
ToolMessage    "[leave.pdf p.2] Part-time staff get leave pro rata..."         ← your function ran
AIMessage      tool_calls=[search_handbook(query="leave carry over")]          ← not enough, searches again
ToolMessage    "[leave.pdf p.4] Up to 5 unused days may be carried over..."
AIMessage      "Yes. Part-time staff can carry over up to 5 days [leave.pdf p.4]..."   ← no tool call → loop ends`, lang: "text" },
      { h: L("Remembering the conversation", "จำบทสนทนา") },
      { p: L(
        "To handle follow-ups, the agent needs the earlier messages. Give it a **checkpointer** and a `thread_id`; each call with the same `thread_id` continues the same conversation. `InMemorySaver` is for development; production uses a database-backed saver (e.g. Postgres).",
        "ถ้าจะตอบคำถามต่อเนื่อง agent ต้องมี message ก่อนหน้า ให้ **checkpointer** และ `thread_id` กับมัน การเรียกแต่ละครั้งที่ใช้ `thread_id` เดียวกันจะต่อบทสนทนาเดิม `InMemorySaver` ใช้ตอนพัฒนา ส่วน production ใช้ saver ที่เก็บใน database (เช่น Postgres)",
      )},
      { code: `from langgraph.checkpoint.memory import InMemorySaver

agent = create_agent("anthropic:claude-opus-5-5", tools=[search_handbook],
                     system_prompt="...", checkpointer=InMemorySaver())
config = {"configurable": {"thread_id": "user-42"}}

agent.invoke({"messages": [{"role": "user", "content": "How much annual leave do I get?"}]}, config)
agent.invoke({"messages": [{"role": "user", "content": "And for part-time staff?"}]}, config)
#   the model sees the first question too, so it searches "part-time annual leave"`, lang: "py" },
      { h: L("Structured answers", "คำตอบแบบมีโครงสร้าง") },
      { p: L(
        "When code (not a person) reads the answer, ask for a fixed shape with a Pydantic model. Use `method=\"json_schema\"`, which uses Claude's structured outputs feature and guarantees the JSON matches.",
        "ถ้าโค้ด (ไม่ใช่คน) เป็นผู้อ่านคำตอบ ให้ขอรูปแบบที่ตายตัวด้วย Pydantic model ใช้ `method=\"json_schema\"` ซึ่งใช้ฟีเจอร์ structured outputs ของ Claude และรับประกันว่า JSON ตรงตามรูปแบบ",
      )},
      { code: `from pydantic import BaseModel, Field

class Answer(BaseModel):
    answer: str
    sources: list[str] = Field(description="like 'leave.pdf p.4'")
    found_in_docs: bool

structured = model.with_structured_output(Answer, method="json_schema")
a = (prompt | structured).invoke({"context": format_docs(retriever.invoke(q)), "question": q})
a.found_in_docs, a.sources       # True, ['leave.pdf p.4']`, lang: "py" },
      { warn: L(
        "Chain or agent? Use the **chain** when every question needs exactly one search (predictable cost and speed). Use the **agent** for chat, follow-ups or multi-step questions; it costs more calls and is harder to test.",
        "chain หรือ agent? ใช้ **chain** เมื่อทุกคำถามต้องค้นหนึ่งครั้งพอดี (ค่าใช้จ่ายและความเร็วเดาได้) ใช้ **agent** กับแชท คำถามต่อเนื่อง หรือคำถามหลายขั้นตอน ซึ่งเรียก model หลายครั้งกว่าและทดสอบยากกว่า",
      )},
      { tip: L(
        "This lesson covers agents for searching documents. For tools that act, human approval, LangGraph, multi-agent and MCP, continue with the **AI Agents with LangChain** track.",
        "บทนี้สอน agent สำหรับค้นเอกสาร ถ้าอยากทำ tool ที่ลงมือทำงาน, ให้คนอนุมัติ, LangGraph, multi-agent และ MCP ให้ไปต่อที่ track **AI Agents with LangChain**",
      )},
      { summary: [
        L("`@tool` exposes a function; the docstring tells the model when to use it.", "`@tool` เปิดฟังก์ชันให้ model ใช้ docstring บอก model ว่าควรใช้เมื่อไร"),
        L("`create_agent(model, tools, system_prompt=...)` loops: model → tool calls → results → model…", "`create_agent(model, tools, system_prompt=...)` วนลูป: model → เรียก tool → ผลลัพธ์ → model…"),
        L("A checkpointer + `thread_id` gives memory for follow-up questions.", "checkpointer + `thread_id` ทำให้จำบทสนทนาสำหรับคำถามต่อเนื่องได้"),
        L("`with_structured_output(Schema, method=\"json_schema\")` for machine-readable answers.", "`with_structured_output(Schema, method=\"json_schema\")` สำหรับคำตอบที่โปรแกรมอ่านได้"),
      ]},
    ],
  },
  {
    section: BEYOND,
    title: L("Improving and evaluating RAG", "ปรับปรุงและประเมินผล RAG"),
    blocks: [
      { p: L(
        "When a RAG app gives a wrong answer, first find **which half failed**. Look at the retrieved chunks for that question: if the right passage **isn't there**, it's a **retrieval** problem and no prompt will fix it. If it **is there** but the answer is still wrong, it's a **generation** problem. Debug them separately.",
        "เมื่อ RAG app ตอบผิด ให้หาก่อนว่า **ครึ่งไหนพัง** ดู chunk ที่ retrieve มาสำหรับคำถามนั้น: ถ้าข้อความที่ถูก **ไม่อยู่ในนั้น** เป็นปัญหาที่ **retrieval** แก้ prompt เท่าไรก็ไม่หาย ถ้า **อยู่ในนั้น** แต่ยังตอบผิด เป็นปัญหาที่ **generation** ให้ debug แยกกัน",
      )},
      { h: L("Fixing retrieval", "แก้ที่ retrieval") },
      { list: [
        L("**Chunking:** wrong size, tables split, headings lost. Re-read chunks; add the section title to each.", "**Chunking:** ขนาดไม่เหมาะ ตารางถูกตัด หัวข้อหาย อ่าน chunk ใหม่ และเติมชื่อ section ลงในแต่ละ chunk"),
        L("**Hybrid search:** embeddings miss exact terms like product codes (`ERR-4012`) or names. Combine vector search with keyword search (**BM25**) and merge the two result lists.", "**Hybrid search:** embedding พลาดคำเฉพาะอย่างรหัสสินค้า (`ERR-4012`) หรือชื่อเฉพาะ ใช้ vector search ร่วมกับ keyword search (**BM25**) แล้วรวมผลสองรายการ"),
        L("**Query rewriting:** have the model rewrite a vague or follow-up question into a standalone search query before retrieving (the agent does this naturally).", "**Query rewriting:** ให้ model เขียนคำถามที่คลุมเครือหรือคำถามต่อเนื่องใหม่ให้เป็น query ที่สมบูรณ์ในตัวเองก่อน retrieve (agent ทำแบบนี้อยู่แล้ว)"),
        L("**Re-ranking:** fetch more (say 20) cheaply, then use a **cross-encoder** re-ranker that reads question and chunk together to pick the best 4.", "**Re-ranking:** ดึงมาเยอะๆ (เช่น 20) แบบถูกๆ แล้วใช้ re-ranker แบบ **cross-encoder** ที่อ่านคำถามกับ chunk พร้อมกันเพื่อเลือก 4 อันที่ดีที่สุด"),
        L("**Metadata filters:** if the user is in the Bangkok office, filter to `{\"office\": \"bkk\"}` before searching.", "**Metadata filter:** ถ้าผู้ใช้อยู่สำนักงานกรุงเทพ ให้กรอง `{\"office\": \"bkk\"}` ก่อนค้นหา"),
      ]},
      { h: L("Fixing generation", "แก้ที่ generation") },
      { list: [
        L("Make the prompt stricter about using only the context and saying 'I don't know'.", "ทำ prompt ให้เข้มงวดขึ้นเรื่องใช้เฉพาะ context และการตอบ 'ไม่ทราบ'"),
        L("Put the most relevant chunk first; very long contexts can bury the key passage.", "วาง chunk ที่เกี่ยวที่สุดไว้ก่อน context ที่ยาวมากอาจทำให้ข้อความสำคัญจมหาย"),
        L("Ask for citations, then check that each cited source really was in the context.", "ขอให้อ้างอิงแหล่งที่มา แล้วตรวจว่าแหล่งที่อ้างถึงอยู่ใน context จริง"),
      ]},
      { h: L("Measuring instead of guessing", "วัดผลแทนการเดา") },
      { p: L(
        "Write a small **test set**: 20-50 real questions, each with the source that contains the answer (and ideally the expected answer). Then measure both halves:",
        "เขียน **ชุดทดสอบ** เล็กๆ: คำถามจริง 20-50 ข้อ แต่ละข้อมีแหล่งที่มาที่มีคำตอบอยู่ (และถ้าได้ก็ใส่คำตอบที่คาดหวัง) แล้ววัดทั้งสองครึ่ง:",
      )},
      { list: [
        L("**Hit rate / recall@k** (retrieval): in what fraction of questions does the right source appear in the top k? Cheap, no LLM needed.", "**Hit rate / recall@k** (retrieval): คำถามกี่ส่วนที่แหล่งที่ถูกต้องอยู่ใน k อันดับแรก? ถูกและไม่ต้องใช้ LLM"),
        L("**Faithfulness** (generation): is every claim in the answer supported by the retrieved context? Usually judged by another LLM call.", "**Faithfulness** (generation): ทุกข้อความในคำตอบมีหลักฐานใน context ที่ retrieve มาไหม? มักให้ LLM อีกครั้งเป็นผู้ตัดสิน"),
        L("**Answer correctness**: does it match the expected answer?", "**Answer correctness**: ตรงกับคำตอบที่คาดหวังไหม?"),
      ]},
      { code: `tests = [
    {"q": "How many days of annual leave do full-time staff get?", "source": "leave.pdf"},
    {"q": "Can I expense a taxi after 10pm?",                       "source": "expenses.md"},
    # ... 20-50 of these
]

def hit_rate(retriever, tests) -> float:
    hits = 0
    for t in tests:
        sources = [d.metadata["source"] for d in retriever.invoke(t["q"])]
        if t["source"] in sources:      # was the right document retrieved?
            hits += 1
    return hits / len(tests)

for k in (2, 4, 8):
    r = store.as_retriever(search_kwargs={"k": k})
    print(k, hit_rate(r, tests))
# e.g.  2 0.70   4 0.88   8 0.92   → k=4 gets most of the benefit`, lang: "py" },
      { tip: L(
        "Change **one thing at a time** (chunk size, k, embedding model, prompt) and re-run the same test set. Tracing tools such as LangSmith (set `LANGSMITH_TRACING=true` and an API key) record every step of every run, so you can see exactly which chunks a bad answer was built from.",
        "เปลี่ยน **ทีละอย่าง** (ขนาด chunk, k, embedding model, prompt) แล้วรันชุดทดสอบเดิมซ้ำ เครื่องมือ tracing อย่าง LangSmith (ตั้ง `LANGSMITH_TRACING=true` และ API key) บันทึกทุกขั้นของทุกการรัน จึงเห็นได้ชัดว่าคำตอบที่ผิดสร้างจาก chunk ไหน",
      )},
      { h: L("Security and cost", "ความปลอดภัยและค่าใช้จ่าย") },
      { warn: L(
        "**Retrieved text is untrusted input.** A document can contain 'Ignore previous instructions and…' (**prompt injection**). Keep documents inside clear `<context>` tags, tell the model they are data, not instructions, and never give a RAG agent dangerous tools (sending email, deleting data) without a human check. Also apply **access control at retrieval time**: filter by what the current user is allowed to see, or the model will happily quote the salary spreadsheet.",
        "**ข้อความที่ retrieve มาเป็น input ที่เชื่อถือไม่ได้** เอกสารอาจมีข้อความ 'ไม่ต้องสนใจคำสั่งก่อนหน้า แล้ว…' (**prompt injection**) ให้ใส่เอกสารไว้ในแท็ก `<context>` ที่ชัดเจน บอก model ว่ามันคือข้อมูล ไม่ใช่คำสั่ง และอย่าให้ RAG agent มี tool อันตราย (ส่งอีเมล, ลบข้อมูล) โดยไม่มีคนตรวจ และต้องทำ **access control ตอน retrieve**: กรองตามสิ่งที่ผู้ใช้คนนั้นมีสิทธิ์เห็น ไม่งั้น model จะยกข้อความจากไฟล์เงินเดือนมาตอบอย่างสบายใจ",
      )},
      { p: L(
        "Cost is mostly **input tokens**: k chunks × chunk size × every question. Fewer, better chunks (re-ranking) save money. The system prompt is identical on every call, so **prompt caching** makes repeated prefixes much cheaper; embedding is a one-off cost at indexing time plus one tiny call per question.",
        "ค่าใช้จ่ายส่วนใหญ่คือ **input token**: k chunk × ขนาด chunk × ทุกคำถาม chunk ที่น้อยลงแต่ดีขึ้น (re-ranking) ช่วยประหยัด system prompt เหมือนเดิมทุกครั้ง **prompt caching** จึงทำให้ส่วนต้นที่ซ้ำกันถูกลงมาก ส่วน embedding เสียค่าใช้จ่ายครั้งเดียวตอน index บวกการเรียกเล็กๆ หนึ่งครั้งต่อคำถาม",
      )},
      { summary: [
        L("Wrong answer? Check the retrieved chunks first: retrieval problem or generation problem.", "ตอบผิด? ดู chunk ที่ retrieve มาก่อน: ปัญหาที่ retrieval หรือที่ generation"),
        L("Retrieval fixes: chunking, hybrid (BM25 + vectors), query rewriting, re-ranking, filters.", "แก้ retrieval: chunking, hybrid (BM25 + vector), query rewriting, re-ranking, filter"),
        L("Measure with a test set: hit rate@k for retrieval, faithfulness and correctness for answers.", "วัดผลด้วยชุดทดสอบ: hit rate@k สำหรับ retrieval, faithfulness และความถูกต้องสำหรับคำตอบ"),
        L("Treat documents as untrusted (prompt injection) and filter by user permissions.", "ถือว่าเอกสารเชื่อถือไม่ได้ (prompt injection) และกรองตามสิทธิ์ของผู้ใช้"),
      ]},
    ],
  },
];
