import type { Problem } from "@/content/types";

/** Infer a TypeScript type that fits every value in `vals` (taken from the tests). */
function infer(vals: unknown[]): string {
  const parts = new Set<string>();
  const arrays: unknown[][] = [];
  for (const v of vals) {
    if (v === null || v === undefined) parts.add("null");
    else if (Array.isArray(v)) arrays.push(v);
    else if (typeof v === "number") parts.add("number");
    else if (typeof v === "string") parts.add("string");
    else if (typeof v === "boolean") parts.add("boolean");
    else parts.add("Record<string, unknown>");
  }
  if (arrays.length) {
    const inner = arrays.flat().length ? infer(arrays.flat()) : "number";
    parts.add(inner.includes("|") ? `(${inner})[]` : `${inner}[]`);
  }
  const list = [...parts].filter((x) => x !== "null");
  if (parts.has("null")) list.push("null");
  return list.join(" | ") || "unknown";
}

/** Builds a TypeScript version of a problem from its JavaScript version. */
export function tsVersion(p: Problem): Problem["js"] {
  const { fn } = p.js;
  const typed = p.params
    .map((name, i) => `${name}: ${infer(p.tests.map((t) => t.args[i]))}`)
    .join(", ");
  const ret = infer(p.tests.map((t) => t.expected));
  const signature = `function ${fn}(${typed}): ${ret}`;
  // replace the untyped signature of the main function: "function fn(a, b)"
  const sigRe = new RegExp(`function\\s+${fn}\\s*\\([^)]*\\)`);
  return {
    fn,
    starter: `${signature} {\n  // write your solution here\n  \n}\n`,
    solution: p.js.solution.replace(sigRe, signature),
  };
}

export type RunLang = "js" | "ts" | "py";

/** The starter/solution for a problem in the chosen language. */
export const sourceFor = (p: Problem, lang: RunLang) => (lang === "ts" ? tsVersion(p) : p[lang]);

/** Strip TypeScript types so the code can run as plain JavaScript (no type checking). */
export async function stripTypes(code: string): Promise<string> {
  const { transform } = await import("sucrase");
  return transform(code, { transforms: ["typescript"], disableESTransforms: true }).code;
}
