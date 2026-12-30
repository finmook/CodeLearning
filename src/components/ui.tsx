"use client";

import { useState } from "react";
import type { CodeLang, L } from "@/content/types";
import { highlight, langLabel } from "@/lib/highlight";
import { usePrefs } from "./prefs";

/** Renders `inline code` and **bold** inside translated text. */
export function Rich({ text, className }: { text: L | string; className?: string }) {
  const { tr } = usePrefs();
  const parts = tr(text).split(/(`[^`]+`|\*\*[^*]+\*\*)/g);
  return (
    <span className={className}>
      {parts.map((p, i) =>
        p.startsWith("`") && p.endsWith("`") && p.length > 1 ? (
          <code key={i} className="icode">{p.slice(1, -1)}</code>
        ) : p.startsWith("**") && p.endsWith("**") ? (
          <strong key={i} className="font-semibold text-ink">{p.slice(2, -2)}</strong>
        ) : (
          p
        ),
      )}
    </span>
  );
}

export function Code({ code, lang = "ts", label, compact }: { code: string; lang?: CodeLang; label?: string; compact?: boolean }) {
  const { t } = usePrefs();
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1400);
    } catch {}
  };
  return (
    <figure className={`group overflow-hidden rounded-xl border border-rule bg-code ${compact ? "my-0" : "my-5"}`}>
      <figcaption className="flex items-center justify-between border-b border-rule px-4 py-2 text-[12px] font-medium text-muted">
        <span>{label ?? langLabel[lang]}</span>
        <button
          type="button"
          onClick={copy}
          className="no-print rounded-md px-2 py-0.5 text-muted transition hover:bg-paper hover:text-accent"
        >
          {copied ? "✓ " + t("copied") : t("copy")}
        </button>
      </figcaption>
      <pre className="overflow-x-auto px-4 py-3.5 font-mono text-[13.5px] leading-[1.75] text-code-ink [tab-size:2]">
        <code dangerouslySetInnerHTML={{ __html: highlight(code, lang) }} />
      </pre>
    </figure>
  );
}

export function Eyebrow({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`eyebrow ${className}`}>{children}</div>;
}

export function Meter({ value, label }: { value: number; label?: string }) {
  return (
    <div className="flex flex-col gap-1.5">
      <div className="relative h-1.5 overflow-hidden rounded-full bg-rule-2">
        <i className="absolute inset-y-0 left-0 rounded-full bg-accent transition-[width] duration-500" style={{ width: `${Math.round(value * 100)}%` }} />
      </div>
      {label && <span className="text-[12px] text-muted">{label}</span>}
    </div>
  );
}

const MARKS: Record<string, { text: string; color: string }> = {
  python: { text: "Py", color: "#3776ab" },
  typescript: { text: "TS", color: "#3178c6" },
  nodejs: { text: "JS", color: "#3f8f3a" },
  nextjs: { text: "N", color: "#111827" },
  prisma: { text: "Pr", color: "#2d3748" },
  springboot: { text: "Sb", color: "#5b9a2f" },
  docker: { text: "Dk", color: "#1d63ed" },
  kubernetes: { text: "K8", color: "#326ce5" },
  patterns: { text: "DP", color: "#b45309" },
  dsa: { text: "{ }", color: "#be185d" },
  pytorch: { text: "Pt", color: "#d9411e" },
  agents: { text: "AI", color: "#047857" },
  ml: { text: "ML", color: "#0e7490" },
  dl: { text: "DL", color: "#6d28d9" },
  golang: { text: "Go", color: "#00a7d0" },
  redis: { text: "Rd", color: "#d82c20" },
  sql: { text: "SQL", color: "#336791" },
  angular: { text: "Ng", color: "#c3002f" },
  swarch: { text: "SA", color: "#4f46e5" },
  compsec: { text: "Sec", color: "#0f766e" },
  cppds: { text: "C++", color: "#00599c" },
  sds: { text: "SDN", color: "#b7410e" },
  network: { text: "Net", color: "#0369a1" },
  dsde: { text: "DS", color: "#7c3aed" },
  softeng: { text: "SE", color: "#0f766e" },
  patrec: { text: "PR", color: "#9333ea" },
  statphys: { text: "ST", color: "#0d9488" },
};

/** Small coloured monogram tile for a track. */
export function StackMark({ id, size = 40 }: { id: string; size?: number }) {
  const m = MARKS[id] ?? { text: id.slice(0, 2), color: "#475569" };
  return (
    <span
      aria-hidden
      className="inline-grid shrink-0 place-items-center rounded-xl font-mono font-semibold text-white ring-1 ring-white/10"
      style={{ width: size, height: size, background: m.color, fontSize: size * 0.36 }}
    >
      {m.text}
    </span>
  );
}
