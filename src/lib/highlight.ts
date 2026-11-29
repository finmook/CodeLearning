import type { CodeLang } from "@/content/types";

const JS = "await break case catch class const continue default delete do else export extends finally for from function if import in instanceof let new of return static super switch this throw try typeof var void while yield async null undefined true false";
const TS = JS + " interface type enum implements public private protected readonly as keyof infer never unknown any string number boolean declare namespace satisfies abstract is";

const WORDS: Record<string, string> = {
  js: JS,
  ts: TS,
  tsx: TS,
  py: "and as assert async await break class continue def del elif else except finally for from global if import in is lambda nonlocal not or pass raise return try while with yield None True False self",
  java: "abstract boolean break byte case catch char class continue default do double else enum extends final finally float for if implements import instanceof int interface long new package private protected public return short static super switch this throw throws try void while var record null true false",
  prisma: "model enum datasource generator type",
  bash: "npm npx node pip python mvn docker kubectl prisma cd export sudo",
  dockerfile: "FROM AS RUN COPY ADD WORKDIR CMD ENTRYPOINT EXPOSE ENV ARG USER HEALTHCHECK VOLUME LABEL",
  yaml: "true false null",
  sql: "SELECT FROM WHERE JOIN LEFT RIGHT INNER OUTER FULL CROSS ON USING AND OR NOT IN IS NULL LIKE BETWEEN EXISTS AS DISTINCT INSERT INTO VALUES UPDATE SET DELETE RETURNING CONFLICT DO GROUP BY HAVING ORDER ASC DESC LIMIT OFFSET UNION ALL WITH RECURSIVE CASE WHEN THEN ELSE END OVER PARTITION ROWS PRECEDING FOLLOWING CURRENT ROW FILTER CREATE TABLE INDEX PRIMARY KEY UNIQUE REFERENCES CHECK DEFAULT CASCADE BEGIN COMMIT ROLLBACK FOR EXPLAIN ANALYZE EXCLUDED true false",
  properties: "",
  text: "",
  cpp: "auto bool break case catch char class const continue default delete do double else enum explicit false for friend if inline int long namespace new nullptr operator private protected public return short signed sizeof size_t static struct switch template this throw true try typedef typename unsigned using virtual void while include define",
  go: "break case chan const continue default defer else fallthrough for func go goto if import interface map package range return select struct switch type var nil true false iota any error string int int64 float64 bool byte rune make new len cap append",
  html: "",
  proto: "syntax package import service rpc returns stream message repeated optional enum string int32 int64 bool double float bytes",
};
const SETS = Object.fromEntries(
  Object.entries(WORDS).map(([k, v]) => [k, new Set(v.split(" ").filter(Boolean))]),
) as Record<string, Set<string>>;

const HASH_COMMENT = new Set(["py", "bash", "yaml", "dockerfile", "properties"]);

const RE_HASH = /(#[^\n]*)|("""[\s\S]*?"""|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*')|(@@?[\w.]+)|(\b\d[\d_]*(?:\.\d+)?(?:[a-zA-Z]+)?\b)|([A-Za-z_$][\w$]*)/g;
const RE_SQL = /(--[^\n]*|\/\*[\s\S]*?\*\/)|('(?:''|[^'\n])*')|(@@?[\w.]+)|(\b\d+(?:\.\d+)?\b)|([A-Za-z_$][\w$]*)/g;
const RE_SLASH = /(\/\*[\s\S]*?\*\/|\/\/[^\n]*)|("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|`(?:\\.|[^`\\])*`)|(@@?[\w.]+)|(\b\d[\d_]*(?:\.\d+)?[lLfF]?\b)|([A-Za-z_$][\w$]*)/g;

const esc = (s: string) => s.replace(/[&<>]/g, (c) => (c === "&" ? "&amp;" : c === "<" ? "&lt;" : "&gt;"));
const span = (cls: string, s: string) => `<span class="tok-${cls}">${esc(s)}</span>`;

/** Tiny, dependency-free highlighter. Returns escaped HTML. */
export function highlight(src: string, lang: CodeLang = "ts"): string {
  if (lang === "text") return esc(src);
  const kw = SETS[lang] ?? SETS.ts;
  const re = new RegExp((lang === "sql" ? RE_SQL : HASH_COMMENT.has(lang) ? RE_HASH : RE_SLASH).source, "g");
  let out = "";
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(src))) {
    out += esc(src.slice(last, m.index));
    last = re.lastIndex;
    const [tok, com, str, ann, num, word] = m;
    if (com) out += span("com", tok);
    else if (str) out += span("str", tok);
    else if (ann) out += span("ann", tok);
    else if (num) out += span("num", tok);
    else if (word) {
      const next = src.slice(last).match(/^\s*(.)/)?.[1];
      if (kw.has(word)) out += span("kw", tok);
      else if (lang === "yaml" && next === ":") out += span("kw", tok);
      else if (next === "(") out += span("fn", tok);
      else if (/^[A-Z]/.test(word) && lang !== "bash" && lang !== "yaml") out += span("type", tok);
      else out += esc(tok);
    } else out += esc(tok);
  }
  return out + esc(src.slice(last));
}

export const langLabel: Record<CodeLang, string> = {
  js: "JavaScript", ts: "TypeScript", tsx: "TSX", py: "Python", java: "Java", prisma: "Prisma",
  bash: "Shell", yaml: "YAML", dockerfile: "Dockerfile", sql: "SQL", properties: "Properties", text: "Text",
  cpp: "C++", proto: "Protobuf", go: "Go", html: "HTML",
};
