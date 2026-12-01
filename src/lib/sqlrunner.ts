"use client";

import type { SqlProblem } from "@/content/types";
import { setupSql, type Table } from "./sqlcore";

const PGLITE = "https://cdn.jsdelivr.net/npm/@electric-sql/pglite@0.6.1/dist/index.js";

export type SqlCase = { expected?: Table; got?: Table; error?: string };
export type SqlOutcome = { kind: "done"; cases: SqlCase[] } | { kind: "error"; error: string };

/*
 * One long-lived module worker runs PGlite (PostgreSQL compiled to WebAssembly).
 * Each dataset gets a fresh schema; the reference solution gives the expected
 * result and the user's query runs on the same data.
 */
const WORKER = `
import { PGlite } from "${PGLITE}";
const ready = PGlite.create();
// keep dates and timestamps as the text Postgres prints, so results compare exactly
const raw = (s) => s;
const opts = { rowMode: "array", parsers: { 1082: raw, 1114: raw, 1184: raw, 1083: raw, 1186: raw } };

async function last(db, sql) {
  const results = await db.exec(sql, opts);
  const r = [...results].reverse().find((x) => x.fields && x.fields.length);
  if (!r) throw new Error("The last statement must be a query that returns rows (a SELECT).");
  return { columns: r.fields.map((f) => f.name), rows: r.rows };
}

self.onmessage = async (e) => {
  const db = await ready;
  self.postMessage({ kind: "loaded" });
  const { setups, solution, code } = e.data;
  const cases = [];
  for (const setup of setups) {
    const c = {};
    try {
      await db.exec("ROLLBACK").catch(() => {});
      await db.exec("RESET ALL; DROP SCHEMA IF EXISTS practice CASCADE; CREATE SCHEMA practice; SET search_path TO practice;\\n" + setup);
      c.expected = await last(db, solution);
    } catch (err) {
      self.postMessage({ kind: "error", error: "Problem setup failed: " + (err && err.message || err) });
      return;
    }
    try {
      c.got = await last(db, code);
    } catch (err) {
      c.error = String(err && err.message || err);
    }
    cases.push(c);
  }
  self.postMessage({ kind: "done", cases });
};`;

let worker: Worker | null = null;
const getWorker = () => {
  if (!worker) {
    const url = URL.createObjectURL(new Blob([WORKER], { type: "text/javascript" }));
    worker = new Worker(url, { type: "module" });
  }
  return worker;
};

export function runSql(p: SqlProblem, code: string, onLoaded: () => void, timeoutMs = 6000): Promise<SqlOutcome> {
  return new Promise((resolve) => {
    const w = getWorker();
    let timer: ReturnType<typeof setTimeout> | undefined;
    const finish = (r: SqlOutcome) => {
      clearTimeout(timer);
      w.onmessage = null;
      resolve(r);
    };
    w.onmessage = (e) => {
      if (e.data.kind === "loaded") {
        onLoaded();
        timer = setTimeout(() => {
          w.terminate();
          worker = null;
          finish({ kind: "error", error: `Time limit exceeded (${timeoutMs / 1000}s). Is a join missing its ON condition?` });
        }, timeoutMs);
        return;
      }
      finish(e.data as SqlOutcome);
    };
    w.onerror = (e) => {
      worker = null;
      finish({ kind: "error", error: e.message || "Could not load the database. Check your internet connection." });
    };
    w.postMessage({ setups: p.datasets.map((d) => setupSql(p, d)), solution: p.solution, code });
  });
}
