# Fieldnotes

Syntax lessons, challenges and cheat sheets for interview prep, in English and Thai, with dark and light themes.

**Tracks (31):**

- **My university courses:** Software Architecture · Software Engineering · Computer Security · Data Structures (C++) · Software-Defined Systems · Computer Networks · Data Science & Data Engineering · Pattern Recognition · Statistics for Physical Science
- **Languages:** Python · TypeScript · Go
- **Backend:** Node.js · Spring Boot (+ Java) · Prisma · SQL · Redis · RAG & LangChain · AI Agents with LangChain · Agent Harness · FastAPI · Alembic
- **Frontend:** Next.js · Angular
- **DevOps:** Docker · Kubernetes
- **Fundamentals:** Design Patterns · Algorithms & Interview · Machine Learning · PyTorch · Deep Learning

The course tracks are summarised from my own lecture cheat sheets and course work.

Each track has three tabs:

- **Learn**: short lessons with code, notes and pitfalls.
- **Challenge**: multiple choice, predict-the-output and fill-in-the-blank questions, each with an explanation. Keys `1–4` pick an answer and `Enter` moves on. You can retry only the ones you missed.
- **Cheat sheet**: a searchable, printable summary.

Also included:

- **Problems** (`/problems`): 27 LeetCode-style problems, some based on my Data Structures quizzes. Write JavaScript, TypeScript or Python and run them against the tests in the browser. The page has hints, a solution and an interview timer. JS runs in a Web Worker with a 4 s limit. TypeScript has its types stripped by Sucrase (no type checking) and then runs the same way; its starter signatures are generated from each problem's tests. Python runs on Pyodide, loaded from the jsDelivr CDN the first time you use it, so it needs internet.
- **SQL practice** (`/problems/sql`): 12 interview-style PostgreSQL problems (joins, GROUP BY, window functions, gaps and islands). Queries run on PGlite, real Postgres compiled to WebAssembly, loaded from jsDelivr in a Web Worker on first use. Each problem has example tables plus hidden datasets; the expected result is produced by running the reference solution on the same data, then compared with your result (column names, row count, values, and order when the problem asks for it).
- **Drill** (`/drill`): 10 random questions from every track.
- **All cheat sheets** (`/cheatsheets`): every sheet on one page, with a search across all of them.

Progress, your code and your settings are saved in `localStorage`. Nothing is sent to a server.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

## Stack

Next.js 16 (App Router, Cache Components, every page prerendered), React 19, Tailwind CSS v4, TypeScript.

## Adding content

All content lives in `src/content/` as typed data (`types.ts`). Every piece of text is `L("English", "ไทย")`.

- **New track:** create `src/content/<id>.ts` exporting a `Stack`, then add it to the `stacks` array in `src/content/index.ts`. Its routes are generated automatically.
- **New problem:** append to `src/content/problems.ts`. Give it a JS and a Python solution, tests, and a `compare` mode (`"sorted"` / `"sortedNested"`) if the order of the answer doesn't matter.

Design tokens (paper/ink palette, one accent colour) are in `src/app/globals.css`.
