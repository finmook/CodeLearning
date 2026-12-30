"use client";

import { useId } from "react";
import type { FigTone, Figure } from "@/content/types";
import { usePrefs } from "./prefs";

const TONE: Record<FigTone, string> = {
  accent: "var(--accent)",
  ok: "var(--ok)",
  warn: "var(--warn)",
  bad: "var(--bad)",
  vio: "var(--tok-ann)",
};
const colour = (c?: FigTone) => (c ? TONE[c] : "var(--muted)");

/** Draws a Figure as SVG, in the reader's language and theme. Scrolls sideways on small screens. */
export function Diagram({ fig }: { fig: Figure }) {
  const { tr } = usePrefs();
  const head = `arrow-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  return (
    <figure className="my-6 overflow-hidden rounded-xl border border-rule bg-paper">
      <div className="overflow-x-auto p-3">
        <svg viewBox={`0 0 ${fig.w} ${fig.h}`} role="img" aria-label={tr(fig.caption)} className="block w-full min-w-[620px]" fontSize={13}>
          <defs>
            <marker id={head} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M0 0 10 5 0 10z" fill="var(--muted)" />
            </marker>
          </defs>
          {fig.arrows.map((a, i) => (
            <polyline
              key={i}
              points={a.p.map((q) => q.join(",")).join(" ")}
              fill="none"
              stroke="var(--muted)"
              strokeWidth={1.4}
              strokeDasharray={a.dash ? "4 4" : undefined}
              markerEnd={a.plain ? undefined : `url(#${head})`}
            />
          ))}
          {fig.rings?.map((r, i) => (
            <circle key={i} cx={r.x} cy={r.y} r={r.r} fill="none" stroke="var(--ok)" strokeDasharray="3 4" />
          ))}
          {fig.boxes.map((b, i) => {
            const lines = tr(b.t).split("\n");
            return (
              <g key={i}>
                <rect x={b.x} y={b.y} width={b.w} height={b.h} rx={8} fill="var(--paper)" />
                <rect x={b.x} y={b.y} width={b.w} height={b.h} rx={8} fill={colour(b.c)} fillOpacity={b.c ? 0.12 : 0.05} stroke={colour(b.c)} strokeWidth={1.2} />
                {lines.map((line, k) => (
                  <text key={k} x={b.x + b.w / 2} y={b.y + b.h / 2 + (k - (lines.length - 1) / 2) * 17} textAnchor="middle" dominantBaseline="central" fill="var(--ink)">
                    {line}
                  </text>
                ))}
              </g>
            );
          })}
          {fig.dots?.map((d, i) => (
            <g key={i}>
              <circle cx={d.x} cy={d.y} r={6} fill={colour(d.c)} />
              <text x={d.x + 12} y={d.y} dominantBaseline="central" fill="var(--ink-2)">{tr(d.t)}</text>
            </g>
          ))}
          {fig.labels?.map((l, i) => (
            <text key={i} x={l.x} y={l.y} textAnchor="middle" dominantBaseline="central" fill="var(--ink-2)" fontWeight={600} fontSize={12.5}>
              {tr(l.t)}
            </text>
          ))}
        </svg>
      </div>
      <figcaption className="border-t border-rule px-4 py-2.5 text-[14px] leading-[1.6] text-muted">{tr(fig.caption)}</figcaption>
    </figure>
  );
}
