import { L, type Lesson } from "../types";
import { decomposeFig, fusionFig, hydeFig, ladderFig, multiVectorFig, ragMap, routingFig, selfCheckFig } from "./rag-figures";

const SMART = L("Smarter retrieval", "Retrieval ที่ฉลาดขึ้น");

/** Follows parts 5-14 of LangChain's "RAG from Scratch" video series; parts 1-4 are the basic lessons. */
export const retrievalLessons: Lesson[] = [
  {
    section: SMART,
    title: L("Multi-query and RAG-Fusion", "Multi-query และ RAG-Fusion"),
    blocks: [
      { p: L(
        "These lessons cover parts 5-14 of LangChain's **RAG from Scratch** video series (parts 1-4, the overview, indexing, retrieval and generation, are the basic lessons at the start of this track). Each technique fixes one place where simple RAG fails:",
        "บทกลุ่มนี้ครอบคลุมตอนที่ 5-14 ของวิดีโอชุด **RAG from Scratch** ของ LangChain (ตอนที่ 1-4 คือภาพรวม, indexing, retrieval และ generation ซึ่งอยู่ในบทพื้นฐานช่วงต้นของ track นี้แล้ว) แต่ละเทคนิคแก้จุดที่ RAG แบบง่ายพลาดคนละจุด:",
      )},
      { fig: ragMap },
      { list: [
        L("**1 Translate** the question: this lesson and the next (parts 5-9).", "**1 แปลง** คำถาม: บทนี้และบทถัดไป (ตอนที่ 5-9)"),
        L("**2 Route** and **3 Structure**: two lessons (parts 10-11).", "**2 เลือกทาง** และ **3 ทำ filter**: สองบท (ตอนที่ 10-11)"),
        L("**4 Index** in smarter ways: two lessons (parts 12-14).", "**4 Index** ให้ฉลาดขึ้น: สองบท (ตอนที่ 12-14)"),
        L("**5 Filter** and **6 Answer** with checks: the last lesson. The videos show it only in this map.", "**5 คัดกรอง** และ **6 ตอบ** พร้อมการตรวจ: บทสุดท้าย ในวิดีโอมีแค่ในแผนผังนี้"),
      ]},
      { h: L("The problem: your words are not the document's words", "ปัญหา: คำที่เราใช้ไม่ใช่คำในเอกสาร") },
      { p: L(
        "We search a small company handbook of 10 sentences. The question is about paying for a Python course, and the handbook has the answer. But look at what comes first (similarity from `all-MiniLM-L6-v2`):",
        "เราค้นคู่มือบริษัทเล็กๆ ที่มี 10 ประโยค คำถามคือบริษัทออกค่าเรียน Python ให้ไหม และในคู่มือมีคำตอบ แต่ดูว่าอะไรมาเป็นอันดับแรก (ค่าความคล้ายจาก `all-MiniLM-L6-v2`):",
      )},
      { code: `Q: Can I study Python and have the company pay?

0.316  Working from another country is limited to 20 days per year...   ← wrong
0.290  Each employee has a 10,000 baht yearly budget for courses...     ← the answer
0.231  Full-time employees receive 15 days of paid annual leave...`, lang: "text" },
      { h: L("Multi-query: ask in several ways", "Multi-query: ถามหลายแบบ") },
      { p: L(
        "Let the LLM write several versions of the question, search with **each one**, then keep every chunk once (the **unique union**). If one wording misses, another may hit.",
        "ให้ LLM เขียนคำถามหลายเวอร์ชัน ค้นด้วย **ทุกเวอร์ชัน** แล้วเก็บแต่ละ chunk ไว้ครั้งเดียว (**unique union**) ถ้าคำแบบหนึ่งหาไม่เจอ อีกแบบอาจเจอ",
      )},
      { code: `# model and store are the ones from the earlier lessons
from pydantic import BaseModel, Field
from langchain_core.prompts import ChatPromptTemplate

class Queries(BaseModel):
    """Search queries for the company handbook."""
    queries: list[str] = Field(description="3 different ways to ask the question")

rewrite = (
    ChatPromptTemplate.from_template(
        "Rewrite this question in 3 different ways, to search a company handbook.\\n"
        "Question: {question}"
    )
    | model.with_structured_output(Queries)
    | (lambda r: r.queries)                      # → a list of 3 strings
)

def unique_union(results):                       # results = one list of docs per query
    seen = {}
    for docs in results:
        for d in docs:
            seen.setdefault(d.page_content, d)   # keep the first copy only
    return list(seen.values())

retriever = store.as_retriever(search_kwargs={"k": 3})
multi_query = rewrite | retriever.map() | unique_union
docs = multi_query.invoke({"question": "Can I study Python and have the company pay?"})`, lang: "py" },
      { p: L(
        "`retriever.map()` means 'run the retriever on every item of the list', and it runs them in parallel. With 3 rewrites and k = 3 we could get 9 chunks; here only **4** are different.",
        "`retriever.map()` แปลว่า 'รัน retriever กับทุกตัวใน list' และรันพร้อมกัน เขียนใหม่ 3 แบบ k = 3 จะได้มากสุด 9 chunk แต่ที่นี่ไม่ซ้ำกันแค่ **4**",
      )},
      { h: L("RAG-Fusion: also rank them", "RAG-Fusion: จัดอันดับด้วย") },
      { fig: fusionFig },
      { p: L(
        "A union has no order. **RAG-Fusion** is multi-query plus **reciprocal rank fusion**, the same formula as in the hybrid search lesson: each list gives a chunk `1 / (60 + rank)` points. A chunk that is high in **many** lists wins.",
        "union ไม่มีลำดับ **RAG-Fusion** คือ multi-query บวก **reciprocal rank fusion** สูตรเดียวกับบท hybrid search: แต่ละรายการให้คะแนน chunk เท่ากับ `1 / (60 + อันดับ)` chunk ที่อยู่สูงใน **หลาย** รายการจะชนะ",
      )},
      { code: `def rrf(results, k=60):
    scores, by_text = {}, {}
    for docs in results:
        for rank, d in enumerate(docs, start=1):
            by_text[d.page_content] = d
            scores[d.page_content] = scores.get(d.page_content, 0) + 1 / (k + rank)
    best = sorted(scores, key=scores.get, reverse=True)
    return [(by_text[t], round(scores[t], 4)) for t in best]

fusion = rewrite | retriever.map() | rrf`, lang: "py" },
      { code: `rewrites: "yearly budget for courses and books"
          "employee training reimbursement"
          "does the company pay for learning"

0.0492  course budget    1st, 1st, 1st   = 3 × 1/61           ← now first
0.0481  annual leave     3rd, 2nd, 2nd   = 1/63 + 1/62 + 1/62
0.0317  health insurance  - , 3rd, 3rd   = 1/63 + 1/63
0.0161  hotel costs      2nd,  - ,  -    = 1/62`, lang: "text" },
      { warn: L(
        "This costs one extra LLM call and several searches per question. All rewrites come from the same model, so if it misunderstands the question, every search goes wrong together. Try it only after you have measured that retrieval is the problem.",
        "วิธีนี้เพิ่มการเรียก LLM หนึ่งครั้งและการค้นหลายครั้งต่อคำถาม และทุกเวอร์ชันมาจาก model เดียวกัน ถ้ามันเข้าใจคำถามผิด การค้นทุกครั้งจะผิดไปด้วยกัน ใช้เมื่อวัดแล้วว่าปัญหาอยู่ที่ retrieval",
      )},
      { h: L("If you follow the videos' code", "ถ้าทำตามโค้ดในวิดีโอ") },
      { p: L(
        "The notebooks were written in early 2024 and some imports have moved. Use the names on the right:",
        "notebook เขียนไว้ต้นปี 2024 และ import บางตัวย้ายที่แล้ว ให้ใช้ชื่อทางขวา:",
      )},
      { code: `in the videos                              now
langchain.prompts                          langchain_core.prompts
langchain.text_splitter                    langchain_text_splitters
langchain_core.pydantic_v1                 pydantic
langchain_community.vectorstores.Chroma    langchain_chroma.Chroma
langchain.retrievers.multi_vector          langchain_classic.retrievers.multi_vector
retriever.get_relevant_documents(q)        retriever.invoke(q)`, lang: "text" },
      { summary: [
        L("Query translation = change the question before searching.", "Query translation = ปรับคำถามก่อนค้น"),
        L("Multi-query: several wordings, search each, keep the unique union.", "Multi-query: ถามหลายแบบ ค้นทุกแบบ เก็บแบบไม่ซ้ำ"),
        L("RAG-Fusion: multi-query + RRF, so chunks found by many wordings go to the top.", "RAG-Fusion: multi-query + RRF ทำให้ chunk ที่หลายแบบเจอขึ้นไปอยู่บนสุด"),
      ]},
    ],
  },
  {
    section: SMART,
    title: L("Decomposition, step-back and HyDE", "Decomposition, step-back และ HyDE"),
    blocks: [
      { p: L(
        "Three more ways to translate a question. Choose by **what is wrong with it**: too big, too specific, or written in different words from the documents.",
        "อีกสามวิธีในการแปลงคำถาม เลือกจาก **คำถามมีปัญหาอะไร**: ใหญ่เกินไป เจาะจงเกินไป หรือใช้คำต่างจากเอกสาร",
      )},
      { fig: ladderFig },
      { h: L("Decomposition: too big → split it", "Decomposition: ใหญ่เกินไป → แบ่ง") },
      { p: L(
        "'My trip is 2 nights and I land at 23:00. What can I claim back?' is really two questions: hotels and taxis. Split it, answer each part with its own search, then combine.",
        "'ไปทำงาน 2 คืน เครื่องลง 5 ทุ่ม เบิกอะไรได้บ้าง?' จริงๆ คือสองคำถาม: โรงแรมกับแท็กซี่ ให้แบ่งออก ค้นและตอบทีละส่วน แล้วรวมกัน",
      )},
      { fig: decomposeFig },
      { code: `from langchain_core.output_parsers import StrOutputParser

class SubQuestions(BaseModel):
    """Small questions that together answer the big one."""
    questions: list[str]

split = ChatPromptTemplate.from_template(
    "Split into 2-3 smaller questions that can each be searched alone:\\n{question}"
) | model.with_structured_output(SubQuestions)

answer = ChatPromptTemplate.from_template(
    "Earlier answers:\\n{notes}\\n\\nContext:\\n{context}\\n\\n"
    "Answer using only the above: {question}"
) | model | StrOutputParser()

def text(docs):
    return "\\n".join(d.page_content for d in docs)

big = "My trip is 2 nights and I land at 23:00. What can I claim back?"
notes = ""
for q in split.invoke({"question": big}).questions:
    a = answer.invoke({"notes": notes, "context": text(retriever.invoke(q)), "question": q})
    notes += f"Q: {q}\\nA: {a}\\n"          # the next question can use this answer

final = answer.invoke({"notes": notes, "context": "", "question": big})`, lang: "py" },
      { list: [
        L("**One after another** (this code): each answer is added to the notes, so question 2 can build on answer 1. Needed for 'Who is my manager, and what is **their** email?'", "**ทีละข้อต่อกัน** (โค้ดนี้): ทุกคำตอบถูกเติมลง notes ข้อ 2 จึงใช้คำตอบของข้อ 1 ได้ จำเป็นกับคำถามแบบ 'หัวหน้าฉันคือใคร และอีเมล **ของเขา** คืออะไร?'"),
        L("**In parallel**: answer each part alone, combine at the end. Faster, but only when the parts don't depend on each other.", "**พร้อมกัน**: ตอบแต่ละส่วนแยกกันแล้วรวมตอนท้าย เร็วกว่า แต่ใช้ได้เฉพาะเมื่อแต่ละส่วนไม่ขึ้นต่อกัน"),
      ]},
      { p: L(
        "The slides name two papers behind this. **Least-to-most** splits first, then solves in order, as this code does. **IR-CoT** doesn't plan all the questions at the start: it searches, thinks one step, and uses that thought as the next search. 'Which country made this ride?' → find the maker → search the maker → find its country.",
        "ในสไลด์อ้างถึงสองเปเปอร์ **Least-to-most** แบ่งก่อนแล้วแก้ตามลำดับ เหมือนโค้ดนี้ ส่วน **IR-CoT** ไม่วางคำถามทั้งหมดตั้งแต่แรก: ค้น คิดหนึ่งขั้น แล้วใช้ความคิดนั้นเป็นคำค้นถัดไป 'เครื่องเล่นนี้ผลิตที่ประเทศไหน?' → หาผู้ผลิต → ค้นผู้ผลิต → เจอประเทศ",
      )},
      { h: L("Step-back: too specific → ask the general question too", "Step-back: เจาะจงเกินไป → ถามแบบกว้างด้วย") },
      { p: L(
        "Personal details pull the search away from the rule. A **step-back question** is the general question behind it. Measured on the same handbook:",
        "รายละเอียดส่วนตัวดึงการค้นออกจากกฎที่ต้องการ **step-back question** คือคำถามกว้างๆ ที่อยู่เบื้องหลัง วัดกับคู่มือเดิม:",
      )},
      { code: `                                                      best match
"I joined in March, took 4 days off in June and
 want to go to Osaka for 12 days in December. OK?"    0.377  leave carry-over
"What are the rules for annual leave?"                0.711  leave carry-over
                                                      0.648  15 days per year`, lang: "text" },
      { code: `step_back = ChatPromptTemplate.from_messages([
    ("system", "Turn the question into a more general one."),
    ("human", "Can I carry 3 days of leave into January?"),      # one example is
    ("ai", "What are the rules for carrying over leave?"),       # enough to show the style
    ("human", "{question}"),
]) | model | StrOutputParser()

question = "I joined in March, took 4 days off in June and want 12 days in December. OK?"
general = step_back.invoke({"question": question})
context = text(retriever.invoke(question) + retriever.invoke(general))   # use both`, lang: "py" },
      { p: L(
        "Search with **both** questions, but answer the **original** one. The general question only finds the background rules.",
        "ค้นด้วย **ทั้งสอง** คำถาม แต่ตอบคำถาม **เดิม** คำถามกว้างมีไว้หากฎพื้นฐานเท่านั้น",
      )},
      { h: L("HyDE: different words → search with a fake answer", "HyDE: คำต่างกัน → ค้นด้วยคำตอบปลอม") },
      { p: L(
        "A question and its answer often look different. **HyDE** (Hypothetical Document Embeddings) asks the LLM to **write a pretend handbook sentence**, then embeds that instead of the question. An answer looks more like another answer.",
        "คำถามกับคำตอบมักหน้าตาไม่เหมือนกัน **HyDE** (Hypothetical Document Embeddings) ให้ LLM **แต่งประโยคคู่มือขึ้นมา** แล้ว embed ประโยคนั้นแทนคำถาม คำตอบย่อมคล้ายคำตอบด้วยกันมากกว่า",
      )},
      { fig: hydeFig },
      { code: `hyde = ChatPromptTemplate.from_template(
    "Write one sentence from a company handbook that answers: {question}"
) | model | StrOutputParser()

docs = (hyde | retriever).invoke({"question": "I'm wiped out and want a break, what do I get?"})`, lang: "py" },
      { code: `score of "Full-time employees receive 15 days of paid annual leave per year."

with the question   "I'm wiped out and want a break..."            0.181  (3rd place)
with a fake page    "Employees are entitled to a number of paid
                     annual leave days each year to rest."         0.730  (1st place)`, lang: "text" },
      { warn: L(
        "The made-up sentence may contain **wrong facts**. That is fine for searching, but never put it in the final prompt: answer only from the real chunks. HyDE also helps little when the LLM knows nothing about the topic, such as your internal project names.",
        "ประโยคที่แต่งขึ้นอาจมี **ข้อมูลผิด** ใช้ค้นได้ แต่ห้ามใส่ใน prompt สุดท้าย ให้ตอบจาก chunk จริงเท่านั้น และ HyDE ช่วยได้น้อยถ้า LLM ไม่รู้เรื่องนั้นเลย เช่น ชื่อโปรเจกต์ภายในของเรา",
      )},
      { p: L(
        "The scores above are real, but the rewritten sentences were written by hand to show the idea. Your model's rewrites will differ, so measure with your own test set.",
        "คะแนนด้านบนเป็นค่าจริง แต่ประโยคที่แปลงแล้วเขียนด้วยมือเพื่อให้เห็นไอเดีย model ของคุณจะเขียนต่างออกไป ให้วัดกับชุดทดสอบของตัวเอง",
      )},
      { summary: [
        L("Question too big: decomposition. Sub-questions, one after another or in parallel.", "คำถามใหญ่เกินไป: decomposition แบ่งเป็นข้อย่อย ทำต่อกันหรือพร้อมกัน"),
        L("Question too specific: step-back. Also search the general question.", "คำถามเจาะจงเกินไป: step-back ค้นคำถามแบบกว้างด้วย"),
        L("Question worded differently from the documents: HyDE. Search with a pretend answer.", "คำถามใช้คำต่างจากเอกสาร: HyDE ค้นด้วยคำตอบที่แต่งขึ้น"),
        L("The pretend answer is only for searching, never evidence.", "คำตอบที่แต่งขึ้นใช้ค้นเท่านั้น ไม่ใช่หลักฐาน"),
      ]},
    ],
  },
  {
    section: SMART,
    title: L("Routing: send the question to the right place", "Routing: ส่งคำถามไปให้ถูกที่"),
    blocks: [
      { p: L(
        "Real apps have more than one source: a handbook in a vector store, orders in SQL, maybe the web. A **router** reads the question and picks one. There are two kinds.",
        "app จริงมีแหล่งข้อมูลมากกว่าหนึ่ง: คู่มือใน vector store, order ใน SQL หรืออาจมีเว็บ **router** อ่านคำถามแล้วเลือกหนึ่งแหล่ง มีสองแบบ",
      )},
      { fig: routingFig },
      { h: L("Logical routing: the LLM chooses", "Logical routing: ให้ LLM เลือก") },
      { p: L(
        "Describe the sources and make the model answer with **one name from a fixed list**. `Literal` is that list: any other value raises a `ValidationError`, so a made-up source can't slip through.",
        "อธิบายแต่ละแหล่ง แล้วบังคับให้ model ตอบเป็น **หนึ่งชื่อจากรายการตายตัว** `Literal` คือรายการนั้น ค่าอื่นจะเกิด `ValidationError` ชื่อแหล่งที่แต่งขึ้นเองจึงหลุดไปไม่ได้",
      )},
      { code: `from typing import Literal
from pydantic import BaseModel
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.runnables import RunnableLambda

class Route(BaseModel):
    """Pick the one source that can answer the question."""
    source: Literal["handbook", "orders_db", "web"]

router = ChatPromptTemplate.from_template(
    "handbook = company rules. orders_db = numbers about orders. web = everything else.\\n"
    "Question: {question}"
) | model.with_structured_output(Route)

# each value is a chain you already built
chains = {"handbook": rag_chain, "orders_db": sql_chain, "web": web_chain}

def pick(x):
    return chains[router.invoke(x).source]     # returning a chain makes LangChain run it

app = RunnableLambda(pick)
app.invoke({"question": "How many orders shipped in May?"})   # → sql_chain`, lang: "py" },
      { h: L("Semantic routing: the nearest meaning wins", "Semantic routing: ความหมายใกล้สุดชนะ") },
      { p: L(
        "No LLM call. Embed a **description of each route** once. For each question, compare its vector with the descriptions and take the closest.",
        "ไม่ต้องเรียก LLM เลย embed **คำอธิบายของแต่ละเส้นทาง** ครั้งเดียว เมื่อมีคำถามก็เทียบ vector กับคำอธิบาย แล้วเลือกอันที่ใกล้ที่สุด",
      )},
      { code: `import numpy as np

routes = {
    "hr":      "Questions about leave, sick days, working from home and benefits",
    "it":      "Questions about laptops, passwords, software and network problems",
    "finance": "Questions about expenses, receipts, invoices and reimbursement",
}
names = list(routes)
vectors = np.array(embeddings.embed_documents(list(routes.values())))   # once

def semantic_route(question: str, minimum: float = 0.15) -> str:
    scores = vectors @ np.array(embeddings.embed_query(question))
    if scores.max() < minimum:
        return "ask_user"                     # nothing fits: don't guess
    return names[int(scores.argmax())]`, lang: "py" },
      { code: `                            hr      it   finance
The wifi keeps dropping   -0.07   0.19   -0.08    → it
How do I claim my taxi?   -0.01  -0.02    0.25    → finance
Can I take Friday off?     0.25  -0.00    0.06    → hr
What's a black hole?      -0.05   0.05    0.03    → ask_user`, lang: "text" },
      { p: L(
        "A route doesn't have to be a database. In the video, semantic routing picks a **prompt**: a physics question gets the 'physics professor' prompt, a maths question gets the 'mathematician' one.",
        "เส้นทางไม่จำเป็นต้องเป็น database ในวิดีโอใช้ semantic routing เลือก **prompt**: คำถามฟิสิกส์ได้ prompt 'อาจารย์ฟิสิกส์' คำถามเลขได้ prompt 'นักคณิตศาสตร์'",
      )},
      { warn: L(
        "Without the minimum score, the black hole question would go to IT, because **something** is always closest. The right minimum depends on your embedding model: ours is 0.15, and with 0.2 the wifi question would be refused. Choose it by testing real questions.",
        "ถ้าไม่มีคะแนนขั้นต่ำ คำถามเรื่องหลุมดำจะถูกส่งไป IT เพราะต้องมี **สักอัน** ที่ใกล้ที่สุดเสมอ ค่าขั้นต่ำที่เหมาะขึ้นกับ embedding model ของเราใช้ 0.15 ถ้าใช้ 0.2 คำถาม wifi จะถูกปฏิเสธ ให้เลือกโดยทดสอบกับคำถามจริง",
      )},
      { p: L(
        "The dot product `@` equals cosine similarity only when vectors have length 1, as they do here. If yours don't, divide by the lengths first.",
        "dot product `@` เท่ากับ cosine similarity เฉพาะเมื่อ vector ยาว 1 ซึ่งที่นี่เป็นแบบนั้น ถ้าของคุณไม่ใช่ ให้หารด้วยความยาวก่อน",
      )},
      { code: `             logical (LLM)                semantic (embeddings)
speed/cost   one model call               one tiny embedding
good at      rules, tricky wording        many similar questions
needs        clear source descriptions    descriptions + a minimum score
explainable  can ask it for a reason      only a number`, lang: "text" },
      { tip: L(
        "A router chooses **once**. An agent with several search tools can choose, look at the result, and choose again. Start with a router when one source is enough; see the AI Agents track for the other case.",
        "router เลือก **ครั้งเดียว** ส่วน agent ที่มี tool ค้นหลายตัวเลือก ดูผล แล้วเลือกใหม่ได้ ถ้าใช้แหล่งเดียวพอให้เริ่มที่ router อีกกรณีดูที่ track AI Agents",
      )},
      { summary: [
        L("Routing picks the source (or the prompt) before retrieving.", "Routing เลือกแหล่งข้อมูล (หรือ prompt) ก่อน retrieve"),
        L("Logical: LLM + `Literal` schema. Flexible, costs a call.", "Logical: LLM + schema `Literal` ยืดหยุ่น แต่เสียหนึ่ง call"),
        L("Semantic: closest description by embedding. Fast and cheap.", "Semantic: คำอธิบายที่ใกล้สุดด้วย embedding เร็วและถูก"),
        L("Always have an answer for 'none of these'.", "ต้องมีทางออกสำหรับ 'ไม่ใช่สักอัน' เสมอ"),
      ]},
    ],
  },
  {
    section: SMART,
    title: L("Query structuring: words into filters", "Query structuring: เปลี่ยนคำเป็น filter"),
    blocks: [
      { p: L(
        "'RAG videos since 2024, 5 minutes or less' has two parts: a **topic** (RAG) and **conditions** (year, length). Embeddings understand the topic but are bad at conditions: they can't compare numbers. So split the question: search by meaning, filter by metadata.",
        "'วิดีโอ RAG ตั้งแต่ปี 2024 ไม่เกิน 5 นาที' มีสองส่วน: **หัวข้อ** (RAG) และ **เงื่อนไข** (ปี, ความยาว) embedding เข้าใจหัวข้อแต่ไม่เก่งเรื่องเงื่อนไข เพราะเปรียบเทียบตัวเลขไม่ได้ จึงแยกคำถาม: ค้นด้วยความหมาย กรองด้วย metadata",
      )},
      { h: L("1. Describe the search as a schema", "1. อธิบายการค้นเป็น schema") },
      { code: `from typing import Optional
from pydantic import BaseModel, Field

class VideoSearch(BaseModel):
    """A search over tutorial videos."""
    query: str = Field(description="What the video is about, without dates or lengths")
    min_year: Optional[int] = Field(None, description="Only if the user gives a year")
    max_minutes: Optional[int] = Field(None, description="Only if the user gives a length")

to_search = model.with_structured_output(VideoSearch)
s = to_search.invoke("RAG videos since 2024, 5 minutes or less")
# we want: VideoSearch(query="RAG", min_year=2024, max_minutes=5)`, lang: "py" },
      { p: L(
        "The descriptions do the work. 'Only if the user gives a year' stops the model from inventing a filter nobody asked for, which would silently hide good results.",
        "คำอธิบายคือส่วนสำคัญ 'ใส่เฉพาะเมื่อผู้ใช้บอกปี' ช่วยไม่ให้ model แต่ง filter ที่ไม่มีใครขอ ซึ่งจะซ่อนผลดีๆ ไปแบบเงียบๆ",
      )},
      { h: L("2. Turn the schema into a filter", "2. เปลี่ยน schema เป็น filter") },
      { code: `def to_filter(s: VideoSearch):
    parts = []
    if s.min_year is not None:
        parts.append({"year": {"$gte": s.min_year}})        # >=
    if s.max_minutes is not None:
        parts.append({"minutes": {"$lte": s.max_minutes}})  # <=
    if not parts:
        return None                                         # no filter at all
    return parts[0] if len(parts) == 1 else {"$and": parts}

docs = store.similarity_search(s.query, k=3, filter=to_filter(s))`, lang: "py" },
      { code: `without a filter, searching the whole sentence
  RAG in five minutes           2024    5 min
  Evaluating RAG answers        2024   22 min   ← too long
  Build a RAG app step by step  2023   14 min   ← too old and too long

query "RAG" + filter {"$and": [{"year": {"$gte": 2024}}, {"minutes": {"$lte": 5}}]}
  RAG in five minutes           2024    5 min
  RAG chunking tips             2025    4 min
  Agents with tools             2024    4 min   ← passes the filter, not about RAG`, lang: "text" },
      { p: L(
        "The last line shows the limit: a filter removes what breaks the rule, but k = 3 still fills the third place with the next closest video. Filters check the **conditions**; similarity only **orders** what is left.",
        "บรรทัดสุดท้ายแสดงข้อจำกัด: filter ตัดสิ่งที่ผิดเงื่อนไข แต่ k = 3 ก็ยังเติมอันดับสามด้วยวิดีโอที่ใกล้ถัดไป filter ตรวจ **เงื่อนไข** ส่วนความคล้ายแค่ **เรียงลำดับ** สิ่งที่เหลือ",
      )},
      { warn: L(
        "Filter syntax belongs to the database. This is **Chroma's**: two conditions must be inside `$and`, and `$and` with only one condition is an error, which is why `to_filter` has three cases. Other stores write it differently.",
        "syntax ของ filter ขึ้นกับ database อันนี้เป็นของ **Chroma**: สองเงื่อนไขต้องอยู่ใน `$and` และ `$and` ที่มีเงื่อนไขเดียวจะ error `to_filter` จึงมีสามกรณี store อื่นเขียนต่างออกไป",
      )},
      { h: L("The same idea for other databases", "ไอเดียเดียวกันกับ database อื่น") },
      { list: [
        L("**Vector store:** question → metadata filter (this lesson).", "**Vector store:** คำถาม → metadata filter (บทนี้)"),
        L("**SQL:** question → `SELECT ...` (text-to-SQL). Use a read-only user.", "**SQL:** คำถาม → `SELECT ...` (text-to-SQL) ใช้ user ที่อ่านได้อย่างเดียว"),
        L("**Graph:** question → Cypher (see the `GraphCypherQAChain` lesson).", "**Graph:** คำถาม → Cypher (ดูบท `GraphCypherQAChain`)"),
      ]},
      { tip: L(
        "Permission filters are different. 'Only this user's documents' must be added by **your code** from the login, never by the LLM from the question.",
        "filter เรื่องสิทธิ์เป็นคนละเรื่อง 'เฉพาะเอกสารของผู้ใช้คนนี้' ต้องใส่โดย **โค้ดของเรา** จากข้อมูล login ห้ามให้ LLM สร้างจากคำถาม",
      )},
      { summary: [
        L("Topic → similarity search. Conditions → metadata filter.", "หัวข้อ → similarity search เงื่อนไข → metadata filter"),
        L("Structured output turns the sentence into fields; code turns fields into a filter.", "structured output เปลี่ยนประโยคเป็น field แล้วโค้ดเปลี่ยน field เป็น filter"),
        L("Make every condition optional, and say when to fill it.", "ให้ทุกเงื่อนไขเป็น optional และบอกว่าใส่เมื่อไร"),
      ]},
    ],
  },
  {
    section: SMART,
    title: L("Smarter indexes: summaries, parents and RAPTOR", "Index ที่ฉลาดขึ้น: summary, parent และ RAPTOR"),
    blocks: [
      { p: L(
        "Small chunks are easy to **find** (one clear idea each). Big chunks are better to **answer from** (nothing missing). You don't have to choose: search one thing, return another. This is **multi-representation indexing**.",
        "chunk เล็ก **หาเจอ** ง่าย (มีไอเดียเดียวชัดๆ) chunk ใหญ่ **ใช้ตอบ** ได้ดีกว่า (ข้อมูลครบ) ไม่จำเป็นต้องเลือก: ค้นด้วยสิ่งหนึ่ง แล้วคืนอีกสิ่งหนึ่ง นี่คือ **multi-representation indexing**",
      )},
      { fig: multiVectorFig },
      { h: L("Search summaries, return full documents", "ค้น summary คืนเอกสารเต็ม") },
      { code: `import uuid
from langchain_chroma import Chroma
from langchain_core.documents import Document
from langchain_core.output_parsers import StrOutputParser
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.stores import InMemoryStore
from langchain_classic.retrievers.multi_vector import MultiVectorRetriever

summarize = ChatPromptTemplate.from_template(
    "Summarise in one sentence what questions this document answers:\\n\\n{doc}"
) | model | StrOutputParser()
summaries = summarize.batch([{"doc": d.page_content} for d in docs])

retriever = MultiVectorRetriever(
    vectorstore=Chroma(collection_name="summaries", embedding_function=embeddings),
    docstore=InMemoryStore(),          # lost on restart: use a persistent store in production
    id_key="doc_id",
    search_kwargs={"k": 1},
)
ids = [str(uuid.uuid4()) for _ in docs]
retriever.vectorstore.add_documents(
    [Document(s, metadata={"doc_id": i}) for s, i in zip(summaries, ids)]
)
retriever.docstore.mset(list(zip(ids, docs)))      # same ids: this is the link`, lang: "py" },
      { code: `Q: Can I get money back for a cab?
searched:  "Claiming taxis and hotels on business trips."
returned:  EXPENSES POLICY
           Taxi rides after 22:00 can be claimed with a receipt.
           Hotel costs on business trips are reimbursed up to 3,000 baht per night.`, lang: "text" },
      { p: L(
        "This also works for **tables and images**: embed a text summary of the table, but give the model the real table.",
        "ใช้กับ **ตารางและรูปภาพ** ได้ด้วย: embed ข้อความสรุปของตาราง แต่ส่งตารางจริงให้ model",
      )},
      { h: L("Parent document: search small chunks, return the parent", "Parent document: ค้น chunk เล็ก คืนตัวแม่") },
      { p: L(
        "The same trick without any LLM calls: embed small **child** chunks, return the big **parent** they came from. Two children of one parent return it only once.",
        "เทคนิคเดียวกันแต่ไม่ต้องเรียก LLM: embed chunk **ลูก** เล็กๆ แล้วคืน **แม่** ก้อนใหญ่ที่มันมาจาก ลูกสองตัวของแม่เดียวกันจะคืนแม่ครั้งเดียว",
      )},
      { code: `from langchain_classic.retrievers import ParentDocumentRetriever
from langchain_text_splitters import RecursiveCharacterTextSplitter

parents = ParentDocumentRetriever(
    vectorstore=Chroma(collection_name="children", embedding_function=embeddings),
    docstore=InMemoryStore(),
    child_splitter=RecursiveCharacterTextSplitter(chunk_size=100, chunk_overlap=0),
    search_kwargs={"k": 2},
)
parents.add_documents(docs)            # splits and links for you
parents.invoke("Do I need a doctor's note?")
# matched child: "Sick leave longer than 2 days requires a medical certificate."
# returned:      the whole LEAVE POLICY document`, lang: "py" },
      { h: L("RAPTOR: a tree of summaries", "RAPTOR: ต้นไม้ของ summary") },
      { p: L(
        "'What does the handbook cover overall?' has no single chunk that answers it. **RAPTOR** prepares for such questions: **group** similar chunks, **summarise** each group, then do the same to the summaries until one is left. Store **everything**, chunks and summaries, in one index.",
        "'คู่มือนี้ครอบคลุมเรื่องอะไรบ้าง?' ไม่มี chunk ไหนตอบได้ลำพัง **RAPTOR** เตรียมไว้สำหรับคำถามแบบนี้: **จัดกลุ่ม** chunk ที่คล้ายกัน **สรุป** แต่ละกลุ่ม แล้วทำซ้ำกับ summary จนเหลืออันเดียว จากนั้นเก็บ **ทั้งหมด** ทั้ง chunk และ summary ใน index เดียว",
      )},
      { code: `              [ whole handbook ]                 1 summary     ← big questions
             /        |         \\
      [ group 1 ] [ group 2 ] [ group 3 ]        3 summaries
       /  |  \\      /  |  \\      /  |  \\
      c   c   c    c   c   c    c   c   c ...    10 chunks     ← detail questions

10 + 3 + 1 = 14 texts in the index`, lang: "text" },
      { code: `import numpy as np
from sklearn.cluster import KMeans

summarize = ChatPromptTemplate.from_template(
    "Summarise these notes in two sentences:\\n\\n{notes}"
) | model | StrOutputParser()

def build_tree(texts, group_size=3):
    everything, level = list(texts), list(texts)
    while len(level) > 1:
        n = max(1, len(level) // group_size)
        vectors = np.array(embeddings.embed_documents(level))
        labels = KMeans(n_clusters=n, random_state=0, n_init=10).fit_predict(vectors)
        groups = [[t for t, l in zip(level, labels) if l == c] for c in range(n)]
        level = [summarize.invoke({"notes": "\\n".join(g)}) for g in groups]
        everything += level
    return everything

store.add_texts(build_tree(texts))     # 10 texts in → 14 texts stored`, lang: "py" },
      { p: L(
        "This is a simple version. The paper uses Gaussian mixtures instead of k-means, so one chunk can belong to several groups.",
        "นี่คือเวอร์ชันง่าย ในเปเปอร์ใช้ Gaussian mixture แทน k-means ทำให้หนึ่ง chunk อยู่ได้หลายกลุ่ม",
      )},
      { warn: L(
        "Summaries cost LLM calls at indexing time and go **stale**: when a document changes, its summary (and in RAPTOR, every summary above it) must be rebuilt. A summary can also be wrong, so cite the original chunks.",
        "summary ต้องเรียก LLM ตอนทำ index และ **เก่าได้**: เมื่อเอกสารเปลี่ยน ต้องสร้าง summary ใหม่ (ใน RAPTOR รวมถึงทุก summary ที่อยู่เหนือมัน) และ summary อาจผิดได้ จึงควรอ้างอิง chunk ต้นฉบับ",
      )},
      { summary: [
        L("Multi-representation: embed something small, return something complete.", "Multi-representation: embed ของเล็ก คืนของที่ครบ"),
        L("`MultiVectorRetriever` = summaries; `ParentDocumentRetriever` = small chunks, no LLM.", "`MultiVectorRetriever` = summary; `ParentDocumentRetriever` = chunk เล็ก ไม่ใช้ LLM"),
        L("RAPTOR: cluster → summarise → repeat, for questions about the whole collection.", "RAPTOR: จัดกลุ่ม → สรุป → ทำซ้ำ สำหรับคำถามเกี่ยวกับเอกสารทั้งชุด"),
      ]},
    ],
  },
  {
    section: SMART,
    title: L("ColBERT: one vector per token", "ColBERT: หนึ่ง vector ต่อหนึ่ง token"),
    blocks: [
      { p: L(
        "A normal embedding squeezes a whole chunk into **one** vector, so small details can get lost. **ColBERT** keeps **one vector for every token** (a word or piece of a word) and compares them one by one. This is called **late interaction**: question and document meet only at the end, when scoring.",
        "embedding ปกติบีบทั้ง chunk เป็น vector **เดียว** รายละเอียดเล็กๆ จึงหายได้ **ColBERT** เก็บ **หนึ่ง vector ต่อหนึ่ง token** (คำหรือชิ้นส่วนของคำ) แล้วเทียบทีละตัว เรียกว่า **late interaction**: คำถามกับเอกสารมาเจอกันแค่ตอนท้าย คือตอนให้คะแนน",
      )},
      { h: L("MaxSim, slowly", "MaxSim แบบช้าๆ") },
      { p: L(
        "For each question token, find its **best** match in the document (the max). Then **add** those best scores. Example with 2 question tokens and 3 document tokens:",
        "สำหรับ token แต่ละตัวในคำถาม หาคู่ที่ **ดีที่สุด** ในเอกสาร (max) แล้ว **บวก** คะแนนที่ดีที่สุดเหล่านั้น ตัวอย่างคำถาม 2 token เอกสาร 3 token:",
      )},
      { code: `              costs   business   night     best
hotel          0.9      0.2       0.1   →   0.9
nightly        0.1      0.3       0.8   →   0.8
                                  score =   0.9 + 0.8 = 1.7`, lang: "text" },
      { code: `def maxsim(question_vectors, doc_vectors) -> float:
    table = question_vectors @ doc_vectors.T     # every token against every token
    return float(table.max(axis=1).sum())        # best per question token, then add`, lang: "py" },
      { h: L("Run it", "ลองรัน") },
      { p: L(
        "The video uses the RAGatouille library. Here is a lighter way with `fastembed`, so you can see the vectors yourself. The first run downloads about 0.44 GB.",
        "ในวิดีโอใช้ไลบรารี RAGatouille ตรงนี้ใช้ `fastembed` ซึ่งเบากว่าและเห็น vector ได้เอง รันครั้งแรกจะดาวน์โหลดประมาณ 0.44 GB",
      )},
      { code: `# pip install fastembed
from fastembed import LateInteractionTextEmbedding

colbert = LateInteractionTextEmbedding("colbert-ir/colbertv2.0")
doc_vectors = list(colbert.embed(texts))                    # the 10 handbook sentences
print(doc_vectors[0].shape)     # (15, 128)  15 tokens, 128 numbers each

q = list(colbert.query_embed("Does insurance cover my wife?"))[0]
print(q.shape)                  # (32, 128)  questions are padded to 32 tokens

ranked = sorted(zip(texts, doc_vectors), key=lambda p: maxsim(q, p[1]), reverse=True)
for t, v in ranked[:2]:
    print(round(maxsim(q, v), 2), t)
# 22.53 Health insurance covers the employee, a spouse and children.
# 6.15 Taxi rides after 22:00 can be claimed with a receipt.`, lang: "py" },
      { p: L(
        "The score is a **sum over 32 tokens**, so it can go up to about 32. Never compare it with a cosine score from another model; only the order matters.",
        "คะแนนคือ **ผลบวกของ 32 token** จึงสูงได้ถึงราว 32 ห้ามเทียบกับคะแนน cosine จาก model อื่น สิ่งที่สำคัญคือลำดับเท่านั้น",
      )},
      { h: L("The price: storage", "ราคาที่จ่าย: พื้นที่เก็บ") },
      { code: `our 10 short sentences, 4 bytes per number

one vector each (384 numbers)     15,360 bytes
ColBERT (every token × 128)       82,944 bytes    ≈ 5.4 times more`, lang: "text" },
      { p: L(
        "Longer chunks have more tokens, so the gap grows. Real ColBERT indexes compress the vectors. A common cheaper design: normal vector search fetches 50 chunks, then ColBERT **re-ranks** only those.",
        "chunk ยาวมี token มากขึ้น ช่องว่างจึงยิ่งกว้าง index จริงของ ColBERT จะบีบอัด vector ไว้ แบบที่ประหยัดกว่าและใช้กันบ่อย: ให้ vector search ปกติดึงมา 50 chunk แล้วใช้ ColBERT **จัดอันดับใหม่** เฉพาะพวกนั้น",
      )},
      { code: `                 one vector      ColBERT           cross-encoder
compares         chunk vectors   token vectors     reads both texts together
docs prepared?   yes             yes               no, runs per pair
speed            fastest         middle            slowest
detail           lowest          high              highest
use it for       first search    search/re-rank    re-ranking the last few`, lang: "text" },
      { h: L("Which technique should I use?", "ควรใช้เทคนิคไหน?") },
      { code: `what goes wrong                               try
user words ≠ document words                   multi-query, HyDE, hybrid search
right chunk found, but too low in the list    RAG-Fusion, re-ranking, ColBERT
one question hides several questions          decomposition
too many personal details in the question     step-back
several data sources                          routing
dates, numbers, categories in the question    query structuring
chunk found, but context is missing           parent document, multi-vector
questions about the whole collection          RAPTOR
answers even when nothing useful was found    CRAG, Self-RAG (next lesson)`, lang: "text" },
      { tip: L(
        "Don't add them all. Measure hit rate first, find the most common failure, add **one** technique, and measure again. Hybrid search and good chunks are usually the first things to try.",
        "อย่าใส่ทุกอย่าง ให้วัด hit rate ก่อน หาความผิดพลาดที่เจอบ่อยที่สุด เพิ่ม **หนึ่ง** เทคนิค แล้ววัดใหม่ ปกติ hybrid search กับ chunk ที่ดีคือสิ่งแรกที่ควรลอง",
      )},
      { summary: [
        L("ColBERT stores one vector per token, not one per chunk.", "ColBERT เก็บหนึ่ง vector ต่อ token ไม่ใช่ต่อ chunk"),
        L("MaxSim: best match for each question token, then add them up.", "MaxSim: คู่ที่ดีที่สุดของแต่ละ token ในคำถาม แล้วบวกกัน"),
        L("More detail, but a much bigger index. Often used as a re-ranker.", "ละเอียดกว่าแต่ index ใหญ่กว่ามาก มักใช้เป็น re-ranker"),
        L("Pick the technique that matches the failure you measured.", "เลือกเทคนิคให้ตรงกับความผิดพลาดที่วัดได้"),
      ]},
    ],
  },
  {
    section: SMART,
    title: L("CRAG and Self-RAG: check, then try again", "CRAG และ Self-RAG: ตรวจแล้วลองใหม่"),
    blocks: [
      { p: L(
        "Everything so far runs in one direction: search, then answer, even when the search found nothing useful. The last idea in the map is a **loop**: check the work, and search again if it isn't good. This is called **active retrieval**.",
        "ทุกอย่างที่ผ่านมาวิ่งทางเดียว: ค้นแล้วตอบ แม้จะค้นไม่เจออะไรที่ใช้ได้ ไอเดียสุดท้ายในแผนผังคือ **ลูป**: ตรวจงาน ถ้าไม่ดีก็ค้นใหม่ เรียกว่า **active retrieval**",
      )},
      { fig: selfCheckFig },
      { list: [
        L("**CRAG** (Corrective RAG) checks the **documents** before answering. Useless chunks are dropped. If none are left, try another search or another source, such as the web.", "**CRAG** (Corrective RAG) ตรวจ **เอกสาร** ก่อนตอบ chunk ที่ใช้ไม่ได้ถูกทิ้ง ถ้าไม่เหลือเลยก็ค้นใหม่หรือใช้แหล่งอื่น เช่น เว็บ"),
        L("**Self-RAG** checks the **answer** after writing it: is every claim supported by the documents?", "**Self-RAG** ตรวจ **คำตอบ** หลังเขียนเสร็จ: ทุกข้อความมีหลักฐานในเอกสารไหม?"),
        L("**RRR** (Rewrite-Retrieve-Read) is the rewrite step: improve the query, then search.", "**RRR** (Rewrite-Retrieve-Read) คือขั้นเขียนใหม่: ปรับคำค้นให้ดีขึ้นแล้วค่อยค้น"),
      ]},
      { p: L(
        "The papers train special models for these checks. In an app, the usual simple version asks an LLM yes/no questions, which is what we build here.",
        "ในเปเปอร์มีการ train model พิเศษสำหรับการตรวจ แต่ใน app มักใช้แบบง่าย คือถาม LLM ว่าใช่หรือไม่ ซึ่งเป็นแบบที่เราจะสร้างที่นี่",
      )},
      { h: L("1. The checks", "1. ตัวตรวจ") },
      { code: `from typing import TypedDict
from pydantic import BaseModel
from langchain_core.output_parsers import StrOutputParser
from langchain_core.prompts import ChatPromptTemplate
from langgraph.graph import END, START, StateGraph

class Grade(BaseModel):
    """The result of one yes/no check."""
    ok: bool

def ask(template):                               # a chain that returns text
    return ChatPromptTemplate.from_template(template) | model | StrOutputParser()

def check(template):                             # a chain that returns True or False
    grader = ChatPromptTemplate.from_template(template) | model.with_structured_output(Grade)
    return grader | (lambda g: g.ok)

relevant = check("Does this text help answer the question?\\nQuestion: {question}\\nText: {doc}")
grounded = check("Is every claim in the answer supported by the notes?\\nNotes: {docs}\\nAnswer: {answer}")
reword   = ask("This search found nothing useful. Write a better search query.\\nQuestion: {question}")
respond  = ask("Answer using only these notes.\\nNotes: {docs}\\nQuestion: {question}")`, lang: "py" },
      { h: L("2. The steps and the decisions", "2. ขั้นตอนและการตัดสินใจ") },
      { p: L(
        "A loop needs LangGraph (see the AI Agents track). Each node returns only what changed; the two `after_...` functions return the **name of the next node**.",
        "ลูปต้องใช้ LangGraph (ดู track AI Agents) แต่ละ node คืนเฉพาะสิ่งที่เปลี่ยน ส่วนฟังก์ชัน `after_...` สองตัวคืน **ชื่อของ node ถัดไป**",
      )},
      { code: `class State(TypedDict):
    question: str        # never changes
    query: str           # what we search with; rewritten when needed
    docs: list[str]
    answer: str
    tries: int

def retrieve(s):
    found = [d.page_content for d in retriever.invoke(s["query"])]
    return {"docs": [d for d in found if relevant.invoke({"question": s["question"], "doc": d})]}

def rewrite(s):
    return {"query": reword.invoke({"question": s["question"]}), "tries": s["tries"] + 1}

def generate(s):
    return {"answer": respond.invoke({"docs": s["docs"], "question": s["question"]})}

def give_up(s):
    return {"answer": "I could not find this in the documents."}

def again(s):                                    # every loop needs a maximum
    return "rewrite" if s["tries"] < 2 else "give_up"

def after_retrieve(s):                           # CRAG: are the documents good?
    return "generate" if s["docs"] else again(s)

def after_generate(s):                           # Self-RAG: is the answer good?
    return END if grounded.invoke({"docs": s["docs"], "answer": s["answer"]}) else again(s)`, lang: "py" },
      { h: L("3. Connect and run", "3. ต่อเข้าด้วยกันแล้วรัน") },
      { code: `g = StateGraph(State)
for node in (retrieve, rewrite, generate, give_up):
    g.add_node(node.__name__, node)
g.add_edge(START, "retrieve")
g.add_conditional_edges("retrieve", after_retrieve, ["generate", "rewrite", "give_up"])
g.add_conditional_edges("generate", after_generate, [END, "rewrite", "give_up"])
g.add_edge("rewrite", "retrieve")
g.add_edge("give_up", END)
app = g.compile()

q = "Can I study Python and have the company pay?"
for step in app.stream({"question": q, "query": q, "docs": [], "answer": "", "tries": 0}):
    print(step)`, lang: "py" },
      { code: `{'retrieve': {'docs': []}}                       ← found the wrong chunk, so it was dropped
{'rewrite': {'query': 'yearly budget for courses and books', 'tries': 1}}
{'retrieve': {'docs': ['Each employee has a 10,000 baht yearly budget for courses and books.']}}
{'generate': {'answer': 'Yes, from your 10,000 baht yearly budget for courses.'}}`, lang: "text" },
      { p: L(
        "This is the question from the multi-query lesson, where the top result was about working abroad. Here the check notices and the second search finds the answer. (This run used scripted model replies to test the flow; a real model's words will differ.)",
        "นี่คือคำถามจากบท multi-query ที่ผลอันดับแรกเป็นเรื่องทำงานต่างประเทศ ที่นี่ตัวตรวจจับได้ และการค้นครั้งที่สองเจอคำตอบ (การรันนี้ใช้คำตอบจำลองของ model เพื่อทดสอบ flow model จริงจะใช้คำต่างออกไป)",
      )},
      { warn: L(
        "Count the calls: 4 chunks means 4 relevance checks, plus the answer, plus one more check, and all of it again after a rewrite. Use a small, cheap model for the checks, and keep the limit of 2 tries. A checker can be wrong too, so test it like any other part.",
        "ลองนับ call: 4 chunk คือตรวจ 4 ครั้ง บวกคำตอบ บวกตรวจอีกหนึ่งครั้ง และทำซ้ำทั้งหมดหลัง rewrite ให้ใช้ model เล็กราคาถูกในการตรวจ และจำกัดไว้ 2 ครั้ง ตัวตรวจก็ผิดได้ จึงต้องทดสอบเหมือนส่วนอื่น",
      )},
      { summary: [
        L("CRAG checks documents before answering; Self-RAG checks the answer after.", "CRAG ตรวจเอกสารก่อนตอบ Self-RAG ตรวจคำตอบหลังเขียน"),
        L("Not good? Rewrite the query and search again.", "ไม่ดี? เขียนคำค้นใหม่แล้วค้นอีกครั้ง"),
        L("Always limit the tries, and say 'I could not find this' at the end.", "จำกัดจำนวนครั้งเสมอ และตอบว่า 'หาไม่พบ' เมื่อหมดโอกาส"),
        L("It is better quality for more calls and more waiting.", "ได้คุณภาพดีขึ้น แลกกับ call ที่มากขึ้นและรอนานขึ้น"),
      ]},
    ],
  },
];
