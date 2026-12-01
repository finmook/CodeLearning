export type Lang = "en" | "th";
export type L = { en: string; th: string };
export const L = (en: string, th: string): L => ({ en, th });

export type CodeLang =
  | "js" | "ts" | "tsx" | "py" | "java" | "prisma" | "bash"
  | "yaml" | "dockerfile" | "sql" | "properties" | "text" | "cpp" | "proto" | "go" | "html";

export type Block =
  | { h: L }
  | { p: L }
  | { list: L[] }
  | { code: string; lang?: CodeLang; label?: string }
  | { tip: L }
  | { warn: L }
  /** "Key points" box, usually the last block of a lesson */
  | { summary: L[] };

/** `section` groups lessons under a heading in the sidebar (set it on each lesson of the group). */
export type Lesson = { title: L; blocks: Block[]; section?: L };

export type Question =
  | {
      type: "mcq";
      q: L;
      code?: string;
      lang?: CodeLang;
      options: (string | L)[];
      answer: number;
      explain: L;
    }
  | {
      type: "fill";
      q: L;
      code: string;
      lang?: CodeLang;
      /** accepted answers, compared after trimming and collapsing whitespace */
      answer: string[];
      explain: L;
    };

/** [snippet, meaning] */
export type CheatRow = [string, L];
export type CheatSection = { title: L; rows: CheatRow[] };

export type Group = "course" | "language" | "backend" | "frontend" | "devops" | "fundamentals";

export type Stack = {
  id: string;
  name: string;
  group: Group;
  lang: CodeLang;
  tagline: L;
  blurb: L;
  lessons: Lesson[];
  quiz: Question[];
  cheat: CheatSection[];
};

/** A table in an SQL problem: its name and [column, Postgres type] pairs. */
export type SqlTable = { name: string; columns: [string, string][] };
/** Rows for each table, keyed by table name. */
export type SqlDataset = Record<string, (string | number | null)[][]>;

export type SqlProblem = {
  id: string;
  title: string;
  difficulty: "Easy" | "Medium" | "Hard";
  pattern: string;
  statement: L;
  tables: SqlTable[];
  /** datasets[0] is shown as the example; the others are hidden tests */
  datasets: SqlDataset[];
  /** the expected result for datasets[0], shown in the statement */
  output: { columns: string[]; rows: (string | number | null)[][] };
  /** true when the statement asks for a specific row order */
  ordered?: boolean;
  /** reference query: its result on each dataset is the expected answer */
  solution: string;
  hints: L[];
  explain: L;
};

export type Problem = {
  id: string;
  title: string;
  difficulty: "Easy" | "Medium" | "Hard";
  pattern: string;
  statement: L;
  params: string[];
  js: { fn: string; starter: string; solution: string };
  py: { fn: string; starter: string; solution: string };
  tests: { args: unknown[]; expected: unknown }[];
  /** how to compare results whose order does not matter */
  compare?: "exact" | "sorted" | "sortedNested";
  hints: L[];
  complexity: L;
};
