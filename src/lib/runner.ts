"use client";

import type { Problem } from "@/content/types";
import { stripTypes, type RunLang } from "./tsgen";

export type TestResult = { ok: boolean; value?: unknown; error?: string };
export type RunOutcome =
  | { kind: "done"; results: TestResult[]; logs: string[] }
  | { kind: "error"; error: string; logs: string[] };

const PYODIDE = "https://cdn.jsdelivr.net/pyodide/v0.27.7/full/";

/* ---------- JavaScript: a fresh worker per run, killed on timeout ---------- */
const JS_WORKER = `
self.onmessage = (e) => {
  const { code, fn, tests } = e.data;
  const logs = [];
  const fmt = (x) => typeof x === "string" ? x : (() => { try { return JSON.stringify(x); } catch { return String(x); } })();
  console.log = console.info = console.warn = console.error = (...a) => logs.push(a.map(fmt).join(" "));
  let f;
  try {
    f = new Function(code + "\\n;return typeof " + fn + " === 'function' ? " + fn + " : undefined;")();
    if (!f) throw new Error("function " + fn + " is not defined");
  } catch (err) {
    self.postMessage({ kind: "error", error: String(err && err.message || err), logs });
    return;
  }
  const results = tests.map((t) => {
    try {
      const v = f(...structuredClone(t.args));
      return { ok: true, value: v === undefined ? null : JSON.parse(JSON.stringify(v)) };
    } catch (err) {
      return { ok: false, error: String(err && err.message || err) };
    }
  });
  self.postMessage({ kind: "done", results, logs });
};`;

function runJs(code: string, fn: string, tests: Problem["tests"], timeoutMs = 4000): Promise<RunOutcome> {
  return new Promise((resolve) => {
    const url = URL.createObjectURL(new Blob([JS_WORKER], { type: "text/javascript" }));
    const w = new Worker(url);
    const timer = setTimeout(() => {
      w.terminate();
      resolve({ kind: "error", error: `Time limit exceeded (${timeoutMs / 1000}s). Is there an infinite loop?`, logs: [] });
    }, timeoutMs);
    w.onmessage = (e) => {
      clearTimeout(timer);
      w.terminate();
      URL.revokeObjectURL(url);
      resolve(e.data as RunOutcome);
    };
    w.onerror = (e) => {
      clearTimeout(timer);
      w.terminate();
      resolve({ kind: "error", error: e.message || "Worker error", logs: [] });
    };
    w.postMessage({ code, fn, tests });
  });
}

/* ---------- Python: one long-lived Pyodide worker ---------- */
const PY_WORKER = `
importScripts("${PYODIDE}pyodide.js");
const ready = loadPyodide({ indexURL: "${PYODIDE}" });
const tail = (m) => String(m).trim().split("\\n").slice(-3).join("\\n");
self.onmessage = async (e) => {
  const py = await ready;
  self.postMessage({ kind: "loaded" });
  const { code, fn, tests } = e.data;
  const logs = [];
  py.setStdout({ batched: (s) => logs.push(s) });
  py.setStderr({ batched: (s) => logs.push(s) });
  const g = py.globals.get("dict")();
  try {
    py.runPython(code, { globals: g });
    if (!py.runPython("callable(globals().get(" + JSON.stringify(fn) + "))", { globals: g }))
      throw new Error("function " + fn + " is not defined");
  } catch (err) {
    self.postMessage({ kind: "error", error: tail(err.message), logs });
    g.destroy();
    return;
  }
  const results = tests.map((t) => {
    try {
      g.set("__args_json", JSON.stringify(t.args));
      const out = py.runPython("__import__('json').dumps(" + fn + "(*__import__('json').loads(__args_json)))", { globals: g });
      return { ok: true, value: JSON.parse(out) };
    } catch (err) {
      return { ok: false, error: tail(err.message) };
    }
  });
  g.destroy();
  self.postMessage({ kind: "done", results, logs });
};`;

let pyWorker: Worker | null = null;
const getPyWorker = () => {
  if (!pyWorker) {
    const url = URL.createObjectURL(new Blob([PY_WORKER], { type: "text/javascript" }));
    pyWorker = new Worker(url);
  }
  return pyWorker;
};

function runPy(code: string, fn: string, tests: Problem["tests"], onLoaded: () => void, timeoutMs = 6000): Promise<RunOutcome> {
  return new Promise((resolve) => {
    const w = getPyWorker();
    let timer: ReturnType<typeof setTimeout> | undefined;
    const finish = (r: RunOutcome) => {
      clearTimeout(timer);
      w.onmessage = null;
      resolve(r);
    };
    w.onmessage = (e) => {
      if (e.data.kind === "loaded") {
        onLoaded();
        // the time limit only starts once Python has finished loading
        timer = setTimeout(() => {
          w.terminate();
          pyWorker = null;
          finish({ kind: "error", error: `Time limit exceeded (${timeoutMs / 1000}s). Is there an infinite loop?`, logs: [] });
        }, timeoutMs);
        return;
      }
      finish(e.data as RunOutcome);
    };
    w.onerror = (e) => {
      pyWorker = null;
      finish({ kind: "error", error: e.message || "Could not load Python. Check your internet connection.", logs: [] });
    };
    w.postMessage({ code, fn, tests });
  });
}

export async function runTests(problem: Problem, lang: RunLang, code: string, onPyLoaded: () => void): Promise<RunOutcome> {
  if (lang === "py") return runPy(code, problem.py.fn, problem.tests, onPyLoaded);
  if (lang === "ts") {
    try {
      code = await stripTypes(code);
    } catch (err) {
      return { kind: "error", error: "TypeScript syntax error: " + (err instanceof Error ? err.message : String(err)), logs: [] };
    }
  }
  return runJs(code, problem.js.fn, problem.tests);
}

/* ---------- comparing results ---------- */
const stable = (v: unknown): string => JSON.stringify(v);
const sortVals = (xs: unknown[]) =>
  xs.slice().sort((a, b) => (typeof a === "number" && typeof b === "number" ? a - b : stable(a) < stable(b) ? -1 : stable(a) > stable(b) ? 1 : 0));

export function normalise(v: unknown, mode: Problem["compare"] = "exact"): string {
  if (!Array.isArray(v) || mode === "exact") return stable(v);
  if (mode === "sorted") return stable(sortVals(v));
  return stable(sortVals(v.map((x) => (Array.isArray(x) ? sortVals(x) : x))));
}
