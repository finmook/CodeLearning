import { L, type Lesson } from "../types";

const SEARCH = L("Better retrieval", "Retrieval ที่ดีขึ้น");
const EVAL = L("Evaluating RAG", "ประเมินผล RAG");
const GRAPH = L("Graph RAG", "Graph RAG");

export const advancedLessons: Lesson[] = [
  {
    section: SEARCH,
    title: L("Dense vs sparse search: BM25 and hybrid", "ค้นแบบ dense กับ sparse: BM25 และ hybrid"),
    blocks: [
      { p: L(
        "The vector search you have used so far is **dense retrieval**: an embedding model turns each chunk into a few hundred numbers, almost all non-zero, that capture its **meaning**. The older alternative is **sparse retrieval**: one position per word in the vocabulary, and nearly all of them are zero because a chunk uses only a few words. It matches **words**, not meaning.",
        "vector search ที่ใช้มาจนถึงตอนนี้คือ **dense retrieval**: embedding model แปลงแต่ละ chunk เป็นตัวเลขหลายร้อยตัวที่แทบไม่มีตัวไหนเป็นศูนย์ และเก็บ **ความหมาย** ไว้ อีกแบบที่เก่ากว่าคือ **sparse retrieval**: มีหนึ่งตำแหน่งต่อหนึ่งคำในคลังคำ และเกือบทั้งหมดเป็นศูนย์เพราะ chunk หนึ่งใช้แค่ไม่กี่คำ มันจับคู่ **คำ** ไม่ใช่ความหมาย",
      )},
      { code: `              dense (embeddings)          sparse (TF-IDF, BM25)
vector        [0.12, -0.48, 0.07, ...]    [0, 0, 2.1, 0, 0, 0, 0.7, 0, ...]
finds         similar meaning             the same words
good at       synonyms, paraphrases       error codes, names, rare terms
weak at       exact codes, new names      "car" does not find "automobile"
explainable?  hard to say why             yes: these words matched
cost          needs an embedding model    just counting words`, lang: "text" },
      { h: L("TF-IDF and BM25", "TF-IDF และ BM25") },
      { p: L(
        "**TF-IDF** scores a word high when it appears often in this chunk (term frequency) but in few other chunks (inverse document frequency). So 'the' is worth almost nothing and 'ERR-4012' is worth a lot. **BM25** improves it in two ways: repeating a word gives **less and less** extra score, and long chunks don't win just because they contain more words.",
        "**TF-IDF** ให้คะแนนคำสูงเมื่อคำนั้นปรากฏบ่อยใน chunk นี้ (term frequency) แต่อยู่ใน chunk อื่นน้อย (inverse document frequency) คำว่า 'the' จึงแทบไม่มีค่า ส่วน 'ERR-4012' มีค่ามาก **BM25** ปรับปรุงสองอย่าง: การซ้ำคำเดิมได้คะแนนเพิ่ม **น้อยลงเรื่อยๆ** และ chunk ยาวไม่ได้ชนะเพียงเพราะมีคำเยอะกว่า",
      )},
      { code: `how much a word counts in BM25 (k1 = 1.5, chunk of average length)

times it appears    1      2      5      10     100
weight              1.00   1.43   1.92   2.17   2.46    ← flattens, can never pass 2.5`, lang: "text" },
      { h: L("BM25 in LangChain", "BM25 ใน LangChain") },
      { code: `# pip install rank_bm25 langchain-community
import re
from langchain_community.retrievers import BM25Retriever

def tokenize(text: str) -> list[str]:
    return re.findall(r"[\\w-]+", text.lower())      # lowercase, drop punctuation

chunks = [
    "Python was created by Guido van Rossum and released in 1991.",
    "Python is a popular language for machine learning (ML).",
    "The PyTorch library is a popular Python library for AI and ML.",
]
bm25 = BM25Retriever.from_texts(chunks, k=3, preprocess_func=tokenize)
print(bm25.invoke("When was Python created?")[0].page_content)
# Python was created by Guido van Rossum and released in 1991.

# have Document objects? use from_documents, which keeps the metadata
# bm25 = BM25Retriever.from_documents(docs, k=4, preprocess_func=tokenize)`, lang: "py" },
      { warn: L(
        "By default `BM25Retriever` only splits on spaces, so `created?` does not match `created` and `python` does not match `Python`. Pass a `preprocess_func`. This matters even more for **Thai**, which has no spaces between words: a whole sentence becomes one 'word' and nothing matches. Use a Thai tokenizer such as `word_tokenize` from `pythainlp`.",
        "ค่าเริ่มต้นของ `BM25Retriever` แค่ตัดด้วยช่องว่าง `created?` จึงไม่ตรงกับ `created` และ `python` ไม่ตรงกับ `Python` ให้ส่ง `preprocess_func` เข้าไป เรื่องนี้ยิ่งสำคัญกับ **ภาษาไทย** ที่ไม่เว้นวรรคระหว่างคำ: ทั้งประโยคจะกลายเป็น 'คำ' เดียวและไม่ตรงกับอะไรเลย ให้ใช้ตัวตัดคำไทย เช่น `word_tokenize` จาก `pythainlp`",
      )},
      { p: L(
        "A BM25 retriever is a normal retriever, so it drops straight into the RAG chain in place of `store.as_retriever()`.",
        "BM25 retriever เป็น retriever ปกติ จึงใส่ใน RAG chain แทน `store.as_retriever()` ได้ทันที",
      )},
      { h: L("Hybrid: use both", "Hybrid: ใช้ทั้งสองแบบ") },
      { p: L(
        "Dense and sparse fail on different questions, so combining them is often better than either. Their scores are on different scales and can't be added directly. **Reciprocal rank fusion (RRF)** uses only the **position** in each list: a chunk gets `1 / (60 + rank)` from every list it appears in.",
        "dense กับ sparse พลาดคนละคำถามกัน ใช้ร่วมกันจึงมักดีกว่าใช้แบบเดียว แต่คะแนนของทั้งสองอยู่คนละสเกล บวกกันตรงๆ ไม่ได้ **Reciprocal rank fusion (RRF)** ใช้แค่ **อันดับ** ในแต่ละรายการ: chunk ได้ `1 / (60 + rank)` จากทุกรายการที่มันอยู่",
      )},
      { code: `dense list:  A, B, C          BM25 list:  C, A, D

A   1/61 + 1/62 = 0.0325   ← first: high in both lists
C   1/63 + 1/61 = 0.0323
B   1/62        = 0.0161
D   1/63        = 0.0159`, lang: "text" },
      { code: `# pip install langchain-classic
from langchain_classic.retrievers import EnsembleRetriever

hybrid = EnsembleRetriever(
    retrievers=[bm25, store.as_retriever(search_kwargs={"k": 4})],
    weights=[0.5, 0.5],          # raise the first to trust exact words more
)
docs = hybrid.invoke("What does ERR-4012 mean?")`, lang: "py" },
      { summary: [
        L("Dense = meaning (embeddings). Sparse = exact words (TF-IDF, BM25).", "Dense = ความหมาย (embedding) Sparse = คำที่ตรงกัน (TF-IDF, BM25)"),
        L("BM25 limits the value of repeated words and adjusts for chunk length.", "BM25 จำกัดค่าของคำที่ซ้ำ และปรับตามความยาว chunk"),
        L("Give `BM25Retriever` a `preprocess_func`; Thai needs a real word tokenizer.", "ให้ `preprocess_func` กับ `BM25Retriever` เสมอ ภาษาไทยต้องใช้ตัวตัดคำจริงๆ"),
        L("Hybrid search merges both lists by rank (RRF), not by raw score.", "Hybrid search รวมสองรายการด้วยอันดับ (RRF) ไม่ใช่คะแนนดิบ"),
      ]},
    ],
  },
  {
    section: EVAL,
    title: L("Four checks and an LLM judge", "การตรวจ 4 แบบและ LLM เป็นกรรมการ"),
    blocks: [
      { p: L(
        "A RAG answer passes through several steps, and each one can fail. Every evaluation is really a **comparison between two things**. Knowing which two tells you which step to fix.",
        "คำตอบของ RAG ผ่านหลายขั้นตอน และแต่ละขั้นพลาดได้ทั้งนั้น การประเมินทุกแบบคือ **การเทียบของสองอย่าง** ถ้ารู้ว่าเทียบอะไรกับอะไร ก็รู้ว่าต้องแก้ขั้นไหน",
      )},
      { code: `check                 compares                       low score → fix
retrieval relevance   documents  ↔ question          chunking, k, hybrid search
faithfulness          answer     ↔ documents         the prompt (hallucination)
answer relevance      answer     ↔ question          the prompt (off topic)
answer correctness    answer     ↔ reference answer  look at the three above`, lang: "text" },
      { p: L(
        "Only the last one needs a **reference answer** (also called ground truth) written by a person. The first three can run on real user questions.",
        "มีแค่ข้อสุดท้ายที่ต้องมี **คำตอบอ้างอิง** (หรือ ground truth) ที่คนเขียนไว้ สามข้อแรกรันกับคำถามจริงของผู้ใช้ได้เลย",
      )},
      { h: L("Why == is not enough", "ทำไมใช้ == ไม่พอ") },
      { p: L(
        "'Retrieval and generation' and 'It retrieves documents, then generates an answer' mean the same thing, but as strings they differ. So we ask a second LLM to grade the answer, like a teacher with an answer key. This is called **LLM-as-a-judge**.",
        "'Retrieval and generation' กับ 'It retrieves documents, then generates an answer' ความหมายเดียวกัน แต่เป็น string ที่ต่างกัน เราจึงให้ LLM อีกตัวตรวจคำตอบ เหมือนครูที่มีเฉลย เรียกว่า **LLM-as-a-judge**",
      )},
      { code: `from typing import Literal
from pydantic import BaseModel, Field
from langchain_anthropic import ChatAnthropic
from langchain_core.prompts import ChatPromptTemplate

class Grade(BaseModel):
    reasoning: str = Field(description="one short sentence")
    verdict: Literal["CORRECT", "INCORRECT"]

judge_prompt = ChatPromptTemplate.from_template("""You are grading a student's answer.
Question: {question}
Reference answer: {reference}
Student answer: {answer}

Grade the meaning, not the wording. Extra correct detail is fine.
A missing or contradicting fact is INCORRECT.""")

judge_model = ChatAnthropic(model="claude-opus-5-5")
judge = judge_prompt | judge_model.with_structured_output(Grade, method="json_schema")

grade = judge.invoke({
    "question": "What are the main components of RAG architecture?",
    "reference": "Retrieval and Generation",
    "answer": "Training and encoding",
})
print(grade.verdict)      # INCORRECT`, lang: "py" },
      { p: L(
        "Putting `reasoning` **before** `verdict` makes the model explain first and decide second, and gives you something to read when you disagree with a grade.",
        "การวาง `reasoning` **ก่อน** `verdict` ทำให้ model อธิบายก่อนแล้วค่อยตัดสิน และเรามีเหตุผลให้อ่านเมื่อไม่เห็นด้วยกับผลตรวจ",
      )},
      { code: `def accuracy(tests: list[dict]) -> float:
    grades = judge.batch([
        {"question": t["q"], "reference": t["reference"], "answer": rag_chain.invoke(t["q"])}
        for t in tests
    ])
    return sum(g.verdict == "CORRECT" for g in grades) / len(grades)`, lang: "py" },
      { warn: L(
        "A judge is an LLM, so it makes mistakes too. Grade about 20 answers yourself and compare. If you and the judge often disagree, make its instructions more specific before trusting the score.",
        "กรรมการก็เป็น LLM จึงตัดสินผิดได้เหมือนกัน ลองตรวจเองสัก 20 คำตอบแล้วเทียบกัน ถ้าเรากับกรรมการเห็นต่างกันบ่อย ให้เขียนคำสั่งให้เจาะจงขึ้นก่อนจะเชื่อคะแนน",
      )},
      { tip: L(
        "Older tutorials use `LangChainStringEvaluator(\"qa\", ...)` from `langsmith.evaluation`. It has been removed from recent LangSmith versions. The judge above does the same job with parts you already know.",
        "tutorial เก่าใช้ `LangChainStringEvaluator(\"qa\", ...)` จาก `langsmith.evaluation` ซึ่งถูกลบออกจาก LangSmith รุ่นใหม่แล้ว กรรมการด้านบนทำงานเดียวกันด้วยชิ้นส่วนที่เรารู้จักอยู่แล้ว",
      )},
      { summary: [
        L("Each check compares two things: question, documents, answer, reference.", "การตรวจแต่ละแบบเทียบของสองอย่าง: คำถาม เอกสาร คำตอบ คำตอบอ้างอิง"),
        L("Only answer correctness needs a reference answer.", "มีแค่ answer correctness ที่ต้องมีคำตอบอ้างอิง"),
        L("LLM-as-a-judge compares meaning, which string equality can't.", "LLM-as-a-judge เทียบความหมาย ซึ่งการเทียบ string ทำไม่ได้"),
        L("Ask for reasoning first, and check the judge against your own grading.", "ขอเหตุผลก่อน และเทียบกรรมการกับการตรวจของเราเอง"),
      ]},
    ],
  },
  {
    section: EVAL,
    title: L("Ragas: faithfulness and context precision", "Ragas: faithfulness และ context precision"),
    blocks: [
      { p: L(
        "**Ragas** is a library with ready-made RAG metrics. Its four core ones score the two halves separately, so a bad number points at the half to fix.",
        "**Ragas** คือ library ที่มีตัววัด RAG สำเร็จรูป ตัววัดหลัก 4 ตัวให้คะแนนสองครึ่งแยกกัน คะแนนที่แย่จึงชี้ไปที่ครึ่งที่ต้องแก้",
      )},
      { code: `half         metric              question it answers
generation   faithfulness        is every claim supported by the context?
generation   answer relevancy    does the answer address the question?
retrieval    context precision   are the useful chunks ranked at the top?
retrieval    context recall      was everything we needed retrieved?`, lang: "text" },
      { h: L("Faithfulness by hand", "คิด faithfulness ด้วยมือ") },
      { p: L(
        "An LLM splits the answer into single claims, then checks each one against the context. The score is supported claims ÷ all claims, from 0 to 1.",
        "LLM แยกคำตอบเป็นข้อความย่อยทีละข้อ แล้วตรวจแต่ละข้อกับ context คะแนนคือ จำนวนข้อที่มีหลักฐาน ÷ ทุกข้อ ได้ค่าตั้งแต่ 0 ถึง 1",
      )},
      { code: `context:  "Full-time staff get 15 days of annual leave. Up to 5 days carry over."
answer:   "You get 15 days of leave, 5 can be carried over, and unused days are paid out."

claim 1   15 days of leave            supported
claim 2   5 days carry over           supported
claim 3   unused days are paid out    NOT in the context → hallucination

faithfulness = 2 / 3 = 0.67`, lang: "text" },
      { warn: L(
        "Faithful does not mean true. If the retrieved document is wrong or out of date, an answer that repeats it scores 1.0 and is still false. Faithfulness only says the model stuck to its context.",
        "faithful ไม่ได้แปลว่าจริง ถ้าเอกสารที่ retrieve มาผิดหรือเก่า คำตอบที่พูดตามก็ได้ 1.0 ทั้งที่ผิด faithfulness บอกแค่ว่า model ยึดตาม context",
      )},
      { h: L("Context precision by hand", "คิด context precision ด้วยมือ") },
      { p: L(
        "Context precision rewards putting useful chunks **first**. At every position holding a useful chunk, compute precision so far (useful chunks up to here ÷ position), then average those values.",
        "context precision ให้คะแนนการวาง chunk ที่มีประโยชน์ไว้ **ก่อน** ทุกตำแหน่งที่เป็น chunk มีประโยชน์ ให้คิด precision ถึงตรงนั้น (จำนวน chunk ที่มีประโยชน์จนถึงตรงนี้ ÷ ตำแหน่ง) แล้วเฉลี่ย",
      )},
      { code: `retrieved       precision at the useful positions     score
yes yes no      1/1, 2/2                              1.00
yes no  yes     1/1, 2/3                              0.83
no  yes yes     1/2, 2/3                              0.58   ← same chunks, worse order`, lang: "text" },
      { h: L("Running Ragas", "รัน Ragas") },
      { code: `# pip install ragas anthropic
import asyncio
from anthropic import AsyncAnthropic
from ragas.llms import llm_factory
from ragas.metrics.collections import ContextPrecision, Faithfulness

llm = llm_factory("claude-opus-5-5", provider="anthropic", client=AsyncAnthropic())

question = "How much annual leave do I get?"
contexts = [d.page_content for d in retriever.invoke(question)]

async def main():
    f = await Faithfulness(llm=llm).ascore(
        user_input=question,
        response=rag_chain.invoke(question),      # judges the ANSWER
        retrieved_contexts=contexts,
    )
    p = await ContextPrecision(llm=llm).ascore(
        user_input=question,
        reference="15 days for full-time staff",  # judges the RETRIEVER
        retrieved_contexts=contexts,
    )
    print(f.value, p.value)

asyncio.run(main())`, lang: "py" },
      { p: L(
        "Look at the inputs: faithfulness takes the generated `response`, context precision takes a `reference` and never sees the generated answer. A perfect precision may print as 0.99999999995, because Ragas adds a tiny number to avoid dividing by zero. Read it as 1.",
        "สังเกต input: faithfulness รับ `response` ที่สร้างขึ้น ส่วน context precision รับ `reference` และไม่เห็นคำตอบที่สร้างเลย precision ที่เต็มอาจพิมพ์ออกมาเป็น 0.99999999995 เพราะ Ragas บวกเลขเล็กมากๆ กันหารด้วยศูนย์ ให้อ่านว่า 1",
      )},
      { tip: L(
        "Courses often show `EvaluatorChain` from `ragas.integrations.langchain` with keys `question`, `answer`, `contexts` and `ground_truth`. That import fails with LangChain 1.x. The new names are `user_input`, `response`, `retrieved_contexts` and `reference`.",
        "คอร์สมักสอน `EvaluatorChain` จาก `ragas.integrations.langchain` ที่ใช้ key `question`, `answer`, `contexts` และ `ground_truth` ซึ่ง import ไม่ได้แล้วกับ LangChain 1.x ชื่อใหม่คือ `user_input`, `response`, `retrieved_contexts` และ `reference`",
      )},
      { summary: [
        L("Faithfulness = supported claims ÷ all claims. It judges the generator.", "Faithfulness = ข้อความที่มีหลักฐาน ÷ ทุกข้อความ ใช้ตัดสิน generator"),
        L("Context precision rewards useful chunks near the top. It judges the retriever.", "Context precision ให้คะแนนเมื่อ chunk ที่มีประโยชน์อยู่บนๆ ใช้ตัดสิน retriever"),
        L("Context recall asks whether anything needed is missing.", "Context recall ถามว่ามีอะไรที่จำเป็นแต่ขาดไปไหม"),
        L("Faithful is not the same as true.", "faithful ไม่เหมือนกับถูกต้อง"),
      ]},
    ],
  },
  {
    section: GRAPH,
    title: L("Graph databases and Cypher", "Graph database และ Cypher"),
    blocks: [
      { p: L(
        "Vector search finds chunks that **sound like** the question. It struggles when the answer needs several facts joined together, such as 'Which city is the building James visited in?', because no single chunk says it. A **graph database** stores the connections themselves, so you can follow them.",
        "vector search หา chunk ที่ **คล้าย** คำถาม แต่ลำบากเมื่อคำตอบต้องเชื่อมหลายข้อเท็จจริง เช่น 'ตึกที่ James ไปเที่ยวอยู่เมืองอะไร?' เพราะไม่มี chunk ไหนบอกตรงๆ **graph database** เก็บความเชื่อมโยงไว้เลย เราจึงเดินตามได้",
      )},
      { list: [
        L("**Node:** a thing, such as a person, place or company. It has a **label** (its type) and **properties**.", "**Node:** สิ่งหนึ่ง เช่น คน สถานที่ บริษัท มี **label** (ชนิด) และ **property**"),
        L("**Relationship (edge):** a named arrow from one node to another. The direction matters.", "**Relationship (edge):** ลูกศรมีชื่อจาก node หนึ่งไปอีก node ทิศทางมีความหมาย"),
      ]},
      { code: `(Gaudí) ──ARCHITECTED──▶ (Sagrada Família) ──LOCATED_IN──▶ (Barcelona)
                                 ▲
                              VISITED
                                 │
                              (James)

James → Sagrada Família → Barcelona      two hops, exact answer`, lang: "text" },
      { h: L("Cypher: draw what you want", "Cypher: วาดสิ่งที่ต้องการ") },
      { p: L(
        "**Neo4j** is the most common graph database, and **Cypher** is its query language. A query is a small drawing: round brackets are nodes, square brackets are relationships, and the arrow is the direction.",
        "**Neo4j** คือ graph database ที่นิยมที่สุด และ **Cypher** คือภาษา query ของมัน query คือภาพวาดเล็กๆ: วงเล็บกลมคือ node วงเล็บเหลี่ยมคือ relationship และลูกศรคือทิศทาง",
      )},
      { code: `MATCH (p:Person {name: "James"})-[:VISITED]->(place)
RETURN place.name

(p:Person {name: "James"})    p = variable, Person = label, {…} = property filter
-[:VISITED]->                 a VISITED arrow, pointing right
(place)                       any node; call it "place"
RETURN                        what to give back`, lang: "text" },
      { code: `two hops:  in which city is the place James visited?
MATCH (:Person {name: "James"})-[:VISITED]->()-[:LOCATED_IN]->(city)
RETURN city.name

filter and sort (like SQL)
MATCH (m:Model) WHERE m.year >= 2023
RETURN m.id ORDER BY m.year DESC LIMIT 5

count
MATCH (:Person)-[:VISITED]->(place)
RETURN place.name, count(*) AS visits`, lang: "text" },
      { warn: L(
        "A property that doesn't exist is **not an error** in Cypher. It is just `null`, and `ORDER BY ... DESC` puts nulls **first**. A typo like `m.yeer` therefore returns a confident, meaningless result. A wrong direction or label is silent too: you get zero rows (Neo4j may add a warning).",
        "property ที่ไม่มีอยู่จริง **ไม่ใช่ error** ใน Cypher มันแค่เป็น `null` และ `ORDER BY ... DESC` วาง null ไว้ **ก่อน** การพิมพ์ผิดเป็น `m.yeer` จึงได้ผลลัพธ์ที่ดูมั่นใจแต่ไม่มีความหมาย ทิศทางหรือ label ที่ผิดก็เงียบเหมือนกัน: ได้ผลลัพธ์ 0 แถว (Neo4j อาจมีคำเตือน)",
      )},
      { h: L("Vector RAG or Graph RAG?", "Vector RAG หรือ Graph RAG?") },
      { code: `             vector RAG                    graph RAG
stores       chunks as embeddings          entities and relationships
finds by     similarity                    following arrows with a query
best for     "What does the policy say?"   "Who works with whom?", counts, multi-hop
costs        one embedding per chunk       one LLM call per chunk to extract facts`, lang: "text" },
      { summary: [
        L("Nodes are things, relationships are named arrows between them.", "Node คือสิ่งต่างๆ relationship คือลูกศรมีชื่อระหว่างกัน"),
        L("`MATCH (a)-[:REL]->(b) RETURN b` is the basic Cypher shape.", "`MATCH (a)-[:REL]->(b) RETURN b` คือรูปแบบพื้นฐานของ Cypher"),
        L("Use a graph for multi-hop questions and connections, vectors for open questions about text.", "ใช้ graph กับคำถามหลายทอดและความเชื่อมโยง ใช้ vector กับคำถามเปิดเกี่ยวกับข้อความ"),
        L("Wrong names give null or no rows, not an error.", "ชื่อที่ผิดได้ null หรือไม่มีแถว ไม่ใช่ error"),
      ]},
    ],
  },
  {
    section: GRAPH,
    title: L("From text to a Neo4j graph", "จากข้อความเป็น graph ใน Neo4j"),
    blocks: [
      { p: L(
        "Your documents are text, not nodes. To build a graph, an LLM reads each chunk and writes down the entities and relationships it finds. The pipeline is: load → split → **extract** → store.",
        "เอกสารของเราเป็นข้อความ ไม่ใช่ node การสร้าง graph จึงให้ LLM อ่านทีละ chunk แล้วจดสิ่งต่างๆ กับความสัมพันธ์ที่เจอ ขั้นตอนคือ: load → split → **extract** → store",
      )},
      { h: L("Start Neo4j", "เปิด Neo4j") },
      { code: `docker run -p 7474:7474 -p 7687:7687 \\
  -e NEO4J_AUTH=neo4j/change-me-please \\
  -e NEO4J_PLUGINS='["apoc"]' neo4j:5

pip install langchain-neo4j langchain-experimental langchain-community wikipedia tiktoken`, lang: "bash" },
      { p: L(
        "Port 7687 is for your program and 7474 is a web page where you can see the graph. LangChain needs the **APOC** plugin to read the schema.",
        "port 7687 ให้โปรแกรมของเราต่อ ส่วน 7474 เป็นหน้าเว็บที่ดู graph ได้ LangChain ต้องใช้ plugin **APOC** เพื่ออ่าน schema",
      )},
      { h: L("Load, split, extract", "Load, split, extract") },
      { code: `from langchain_anthropic import ChatAnthropic
from langchain_community.document_loaders import WikipediaLoader
from langchain_experimental.graph_transformers import LLMGraphTransformer
from langchain_text_splitters import TokenTextSplitter

raw = WikipediaLoader(query="large language model", load_max_docs=3).load()
docs = TokenTextSplitter(chunk_size=100, chunk_overlap=20).split_documents(raw)

transformer = LLMGraphTransformer(
    llm=ChatAnthropic(model="claude-opus-5-5"),
    allowed_nodes=["Model", "Organization", "Concept"],
    allowed_relationships=[
        ("Model", "DEVELOPED_BY", "Organization"),   # (from, name, to)
        ("Model", "BASED_ON", "Model"),
        ("Model", "USES", "Concept"),
    ],
)
graph_docs = transformer.convert_to_graph_documents(docs)   # one LLM call per chunk`, lang: "py" },
      { code: `GraphDocument(
  nodes=[Node(id='Gpt-4', type='Model'), Node(id='Openai', type='Organization'), ...],
  relationships=[
    Relationship(source=Node(id='Gpt-4', ...), target=Node(id='Openai', ...), type='DEVELOPED_BY'),
  ...])`, lang: "text" },
      { warn: L(
        "Without `allowed_nodes` and `allowed_relationships` the LLM invents its own names, and you get a messy graph: `DEVELOPED_BY`, `CREATED_BY` and `MADE_BY` all meaning the same, or arrows pointing the wrong way, like `2023 → INTRODUCED_IN → GPT-4`. Decide the schema first.",
        "ถ้าไม่กำหนด `allowed_nodes` และ `allowed_relationships` LLM จะตั้งชื่อเอง แล้ว graph จะเละ: `DEVELOPED_BY`, `CREATED_BY` และ `MADE_BY` ที่แปลเหมือนกันหมด หรือลูกศรกลับทิศอย่าง `2023 → INTRODUCED_IN → GPT-4` ให้ออกแบบ schema ก่อน",
      )},
      { h: L("Store and look at the schema", "บันทึกและดู schema") },
      { code: `import os
from langchain_neo4j import Neo4jGraph

graph = Neo4jGraph(
    url=os.environ["NEO4J_URI"],            # e.g. bolt://localhost:7687
    username=os.environ["NEO4J_USERNAME"],
    password=os.environ["NEO4J_PASSWORD"],  # never write it in the code
)
graph.add_graph_documents(graph_docs, include_source=True, baseEntityLabel=True)

graph.refresh_schema()       # re-read it after adding data
print(graph.get_schema)      # a property, so no ()

graph.query("MATCH (m:Model {id: 'Gpt-4'})-[:DEVELOPED_BY]->(o) RETURN o.id")
# [{'o.id': 'Openai'}]`, lang: "py" },
      { list: [
        L("`include_source=True` also saves each chunk as a `Document` node, with a `MENTIONS` arrow to every entity found in it. You can trace a fact back to its text.", "`include_source=True` บันทึกแต่ละ chunk เป็น node `Document` ด้วย พร้อมลูกศร `MENTIONS` ไปยังทุก entity ที่เจอ จึงย้อนดูได้ว่าข้อเท็จจริงมาจากข้อความไหน"),
        L("`baseEntityLabel=True` adds a second label, `__Entity__`, to every entity. One index on it speeds up importing and lookup.", "`baseEntityLabel=True` เพิ่ม label ที่สองคือ `__Entity__` ให้ทุก entity ทำ index อันเดียวบน label นี้ก็ import และค้นหาเร็วขึ้น"),
        L("Extracted entities store their name in `id`, not `name`, and the spelling is title-cased (`Openai`).", "entity ที่ extract มาเก็บชื่อไว้ใน `id` ไม่ใช่ `name` และตัวสะกดถูกปรับเป็นตัวใหญ่ต้นคำ (`Openai`)"),
      ]},
      { summary: [
        L("`LLMGraphTransformer` turns chunks into nodes and relationships.", "`LLMGraphTransformer` แปลง chunk เป็น node และ relationship"),
        L("Fix the allowed node and relationship types before extracting.", "กำหนดชนิดของ node และ relationship ก่อน extract"),
        L("`include_source=True` keeps the link from fact to text.", "`include_source=True` เก็บทางเชื่อมจากข้อเท็จจริงไปยังข้อความ"),
        L("Call `refresh_schema()` after the graph changes.", "เรียก `refresh_schema()` หลัง graph เปลี่ยน"),
      ]},
    ],
  },
  {
    section: GRAPH,
    title: L("Asking the graph: GraphCypherQAChain", "ถาม graph ด้วย GraphCypherQAChain"),
    blocks: [
      { p: L(
        "Users ask in normal language, but Neo4j needs Cypher. **GraphCypherQAChain** bridges the gap with two LLM calls: one **writes the query** from the question and the graph schema, and one **writes the answer** from the rows that come back.",
        "ผู้ใช้ถามด้วยภาษาปกติ แต่ Neo4j ต้องการ Cypher **GraphCypherQAChain** เชื่อมสองฝั่งด้วยการเรียก LLM สองครั้ง: ครั้งแรก **เขียน query** จากคำถามกับ schema ของ graph ครั้งที่สอง **เขียนคำตอบ** จากแถวที่ได้กลับมา",
      )},
      { code: `question + schema ──▶ LLM 1 ──▶ Cypher ──▶ Neo4j ──▶ rows ──▶ LLM 2 ──▶ answer
                      └── generate ──┘                       └─ summarise ─┘`, lang: "text" },
      { code: `from langchain_neo4j import GraphCypherQAChain

graph.refresh_schema()                  # LLM 1 only knows what the schema says

chain = GraphCypherQAChain.from_llm(
    llm=ChatAnthropic(model="claude-opus-5-5"),
    graph=graph,
    verbose=True,                       # print the Cypher and the rows
    return_intermediate_steps=True,     # and return them, for logging and tests
    allow_dangerous_requests=True,      # required; read the warning below
)
result = chain.invoke({"query": "Who developed GPT-4?"})
print(result["result"])
print(result["intermediate_steps"][0]["query"])   # the Cypher that ran`, lang: "py" },
      { warn: L(
        "`allow_dangerous_requests=True` means you accept that an LLM writes queries that run on your real database. A strange question, or a prompt injection, could produce `DETACH DELETE`. The setting does not protect you: connect with a **read-only database user** (roles need Neo4j Enterprise or Aura; with the free Community edition, use a copy of the data).",
        "`allow_dangerous_requests=True` แปลว่ายอมรับว่า LLM จะเขียน query ที่รันบน database จริง คำถามแปลกๆ หรือ prompt injection อาจทำให้ได้ `DETACH DELETE` การตั้งค่านี้ไม่ได้ป้องกันอะไร ให้ต่อด้วย **user ที่อ่านได้อย่างเดียว** (การกำหนด role ต้องใช้ Neo4j Enterprise หรือ Aura ถ้าใช้ Community ที่ฟรี ให้ใช้สำเนาของข้อมูล)",
      )},
      { h: L("A confident wrong answer", "คำตอบผิดที่ดูมั่นใจ") },
      { p: L(
        "Always read the generated Cypher. Here is a run for 'What is the most accurate model?':",
        "อ่าน Cypher ที่สร้างขึ้นเสมอ นี่คือผลการรันคำถาม 'What is the most accurate model?':",
      )},
      { code: `Generated Cypher:
MATCH (m:Model) RETURN m ORDER BY m.accuracy DESC LIMIT 1

Full Context:
[{'m': {'id': 'Artificial Neural Networks'}}]

Final answer: Artificial Neural Networks`, lang: "text" },
      { p: L(
        "The nodes only have an `id`. There is no `accuracy` property, so every value is `null`, the sort does nothing and `LIMIT 1` returns an arbitrary node. The second LLM can't tell and reports it as fact. The right answer was 'the graph doesn't contain accuracy'.",
        "node มีแค่ `id` ไม่มี property `accuracy` ทุกค่าจึงเป็น `null` การเรียงไม่มีผล และ `LIMIT 1` คืน node ไหนก็ได้มาหนึ่งอัน LLM ตัวที่สองไม่รู้เรื่องนี้จึงรายงานเหมือนเป็นความจริง คำตอบที่ถูกคือ 'graph ไม่มีข้อมูล accuracy'",
      )},
      { h: L("Customising each step", "ปรับแต่ละขั้น") },
      { code: `step              model         prompt
write Cypher      cypher_llm    cypher_prompt
write answer      qa_llm        qa_prompt`, lang: "text" },
      { code: `chain = GraphCypherQAChain.from_llm(
    cypher_llm=strong_model,     # the hard step
    qa_llm=cheap_model,          # the easy step
    graph=graph, allow_dangerous_requests=True,
)`, lang: "py" },
      { summary: [
        L("Two LLM calls: question → Cypher, then rows → answer.", "เรียก LLM สองครั้ง: คำถาม → Cypher แล้ว แถว → คำตอบ"),
        L("Use a read-only database user; the flag itself protects nothing.", "ใช้ database user ที่อ่านได้อย่างเดียว ตัว flag ไม่ได้ป้องกันอะไร"),
        L("Turn on `verbose` or `return_intermediate_steps` and read the Cypher.", "เปิด `verbose` หรือ `return_intermediate_steps` แล้วอ่าน Cypher"),
        L("An invented property gives a wrong answer, not an error.", "property ที่แต่งขึ้นให้คำตอบผิด ไม่ใช่ error"),
      ]},
    ],
  },
  {
    section: GRAPH,
    title: L("Making Graph RAG reliable", "ทำให้ Graph RAG เชื่อถือได้"),
    blocks: [
      { p: L(
        "The weak point of Graph RAG is turning the question into Cypher. If the query is wrong, everything after it is wrong. Three techniques help, and they work together: **filter** the schema, **validate** the query, and show **few-shot** examples.",
        "จุดอ่อนของ Graph RAG คือการแปลงคำถามเป็น Cypher ถ้า query ผิด ทุกอย่างหลังจากนั้นก็ผิด มีสามเทคนิคที่ช่วยได้และใช้ร่วมกันได้: **กรอง** schema **ตรวจ** query และให้ตัวอย่างแบบ **few-shot**",
      )},
      { h: L("1. Filter the schema", "1. กรอง schema") },
      { p: L(
        "A big schema gives the LLM more ways to go wrong. Hide the types that don't help with `exclude_types`, or list only the ones you want with `include_types` (not both).",
        "schema ใหญ่ทำให้ LLM มีทางผิดมากขึ้น ซ่อนชนิดที่ไม่ช่วยด้วย `exclude_types` หรือระบุเฉพาะที่ต้องการด้วย `include_types` (ใช้พร้อมกันไม่ได้)",
      )},
      { code: `chain = GraphCypherQAChain.from_llm(
    llm=model, graph=graph, exclude_types=["Concept"], allow_dangerous_requests=True,
)
print(chain.graph_schema)     # the filtered schema the LLM sees
# graph.get_schema still shows everything: only the chain is filtered`, lang: "py" },
      { h: L("2. Validate the query", "2. ตรวจ query") },
      { p: L(
        "LLMs often reverse arrows. `validate_cypher=True` compares each relationship in the query with the schema and flips it when the direction is wrong. If a relationship doesn't fit the schema either way, it drops the query and the context is empty.",
        "LLM มักสลับทิศลูกศร `validate_cypher=True` เทียบ relationship ใน query กับ schema แล้วกลับทิศให้ถ้าผิด ถ้า relationship ไม่ตรงกับ schema ทั้งสองทิศ มันจะทิ้ง query นั้นและ context จะว่าง",
      )},
      { code: `schema     (:Model)-[:DEVELOPED_BY]->(:Organization)

generated  MATCH (o:Organization)-[:DEVELOPED_BY]->(m:Model) RETURN o.id
corrected  MATCH (o:Organization)<-[:DEVELOPED_BY]-(m:Model) RETURN o.id     ← flipped

generated  MATCH (o:Organization)-[:DEVELOPS]->(m:Model) RETURN o.id
corrected  (empty: DEVELOPS is not in the schema)

generated  MATCH (m:Model) RETURN m ORDER BY m.accuracy DESC LIMIT 1
corrected  (unchanged: properties are NOT checked)`, lang: "text" },
      { h: L("3. Few-shot examples", "3. ตัวอย่างแบบ few-shot") },
      { p: L(
        "Show the LLM a few questions with their correct Cypher, and it copies the pattern: which label to use, which direction, and that names live in `id`.",
        "ให้ LLM ดูคำถามสองสามข้อพร้อม Cypher ที่ถูก มันจะเลียนแบบรูปแบบ: ใช้ label ไหน ทิศไหน และชื่ออยู่ใน `id`",
      )},
      { code: `from langchain_core.prompts import FewShotPromptTemplate, PromptTemplate

examples = [
    {"question": "Who developed Gpt-4?",
     "query": "MATCH (m:Model {{id: 'Gpt-4'}})-[:DEVELOPED_BY]->(o:Organization) RETURN o.id"},
    {"question": "How many models are there?",
     "query": "MATCH (m:Model) RETURN count(DISTINCT m)"},
]
example_prompt = PromptTemplate.from_template("User input: {question}\\nCypher query: {query}")

cypher_prompt = FewShotPromptTemplate(
    examples=examples,
    example_prompt=example_prompt,
    prefix=(
        "You are a Neo4j expert. Write one Cypher query that answers the question.\\n"
        "Use only the labels, relationships and properties in this schema:\\n{schema}\\n\\n"
        "Examples:"
    ),
    suffix="User input: {question}\\nCypher query:",
    input_variables=["question", "schema"],
)
print(cypher_prompt.format(question="Who made Llama?", schema="..."))   # check it first`, lang: "py" },
      { warn: L(
        "Notice the double braces in `{{id: 'Gpt-4'}}`. LangChain reads single braces as a template variable, so `{id: 'Gpt-4'}` inside an example fails with `KeyError: 'id'`. Doubled braces come out as single ones in the final prompt.",
        "สังเกตปีกกาคู่ใน `{{id: 'Gpt-4'}}` LangChain อ่านปีกกาเดี่ยวเป็นตัวแปรของ template ดังนั้น `{id: 'Gpt-4'}` ในตัวอย่างจะพังด้วย `KeyError: 'id'` ปีกกาคู่จะกลายเป็นปีกกาเดี่ยวใน prompt สุดท้าย",
      )},
      { tip: L(
        "Run every example query on your own graph before using it. The LLM copies your examples, mistakes included: an example with a relationship or property that isn't in the schema teaches it to invent more.",
        "รัน query ตัวอย่างทุกอันบน graph ของเราก่อนใช้ LLM เลียนแบบตัวอย่างรวมทั้งข้อผิดพลาด: ตัวอย่างที่ใช้ relationship หรือ property ที่ไม่มีใน schema จะสอนให้มันแต่งเพิ่ม",
      )},
      { h: L("All together", "รวมทั้งหมด") },
      { code: `chain = GraphCypherQAChain.from_llm(
    llm=model,
    graph=graph,
    cypher_prompt=cypher_prompt,       # few-shot, "use only this schema"
    exclude_types=["Concept"],         # smaller schema
    validate_cypher=True,              # fix arrow directions
    return_intermediate_steps=True,    # so tests can check the Cypher
    allow_dangerous_requests=True,     # with a read-only user
)`, lang: "py" },
      { summary: [
        L("The question → Cypher step is where Graph RAG usually fails.", "ขั้น คำถาม → Cypher คือจุดที่ Graph RAG มักพลาด"),
        L("`exclude_types` / `include_types` shrink the schema the LLM sees.", "`exclude_types` / `include_types` ย่อ schema ที่ LLM เห็น"),
        L("`validate_cypher=True` fixes directions, but not invented properties.", "`validate_cypher=True` แก้ทิศทาง แต่ไม่แก้ property ที่แต่งขึ้น"),
        L("Few-shot examples need tested queries and doubled braces `{{ }}`.", "ตัวอย่าง few-shot ต้องใช้ query ที่ทดสอบแล้วและปีกกาคู่ `{{ }}`"),
      ]},
    ],
  },
];
