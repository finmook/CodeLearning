import type { SqlDataset, SqlProblem } from "@/content/types";

export type Cell = string | number | boolean | null;
export type Table = { columns: string[]; rows: Cell[][] };

const literal = (v: string | number | null) =>
  v === null ? "NULL" : typeof v === "number" ? String(v) : `'${v.replace(/'/g, "''")}'`;

/** CREATE TABLE + INSERT statements that load one dataset. */
export function setupSql(p: SqlProblem, data: SqlDataset): string {
  return p.tables
    .map((t) => {
      const create = `CREATE TABLE ${t.name} (${t.columns.map(([c, type]) => `${c} ${type}`).join(", ")});`;
      const rows = data[t.name] ?? [];
      const insert = rows.length ? `\nINSERT INTO ${t.name} VALUES ${rows.map((r) => `(${r.map(literal).join(", ")})`).join(", ")};` : "";
      return create + insert;
    })
    .join("\n");
}

/** Make equal values compare equal: 2.50 = 2.5 = '2.50', true = 't'. */
function cell(v: Cell): string {
  if (v === null) return "null";
  if (typeof v === "boolean") return v ? "true" : "false";
  if (typeof v === "number" || /^-?\d+(\.\d+)?$/.test(v)) return String(Math.round(Number(v) * 1e4) / 1e4);
  return v;
}

const rowKey = (r: Cell[]) => JSON.stringify(r.map(cell));

export type Verdict = { ok: true } | { ok: false; reason: "columns" | "count" | "values" };

export function compareTables(got: Table, want: Table, ordered: boolean): Verdict {
  const names = (t: Table) => t.columns.map((c) => c.toLowerCase()).join(",");
  if (names(got) !== names(want)) return { ok: false, reason: "columns" };
  if (got.rows.length !== want.rows.length) return { ok: false, reason: "count" };
  const a = got.rows.map(rowKey);
  const b = want.rows.map(rowKey);
  if (!ordered) {
    a.sort();
    b.sort();
  }
  return a.every((x, i) => x === b[i]) ? { ok: true } : { ok: false, reason: "values" };
}

/** Show a value the way psql would. */
export const display = (v: Cell) => (v === null ? "NULL" : String(v));
