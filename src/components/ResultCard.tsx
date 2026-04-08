import React, { useState } from "react";
import { SearchResult } from "../types";
import { MODULES } from "../data";

interface ResultCardProps {
  result: SearchResult;
  tokens: string[];
  defaultOpen?: boolean;
}

function escapeHtml(s: string) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function highlight(text: string, tokens: string[]): string {
  let escaped = escapeHtml(text);
  for (const tok of tokens) {
    if (tok.length < 3) continue;
    const rx = new RegExp(`(${tok.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`, "gi");
    escaped = escaped.replace(rx, '<mark class="bg-yellow-200 px-0.5 rounded">$1</mark>');
  }
  return escaped;
}

const VERDICT_CONFIG = {
  covered:  { label: "✅ Versichert",  className: "bg-green-100 text-green-800" },
  excluded: { label: "❌ Ausschluss",  className: "bg-red-100 text-red-800" },
  info:     { label: "ℹ️ Information", className: "bg-sky-100 text-sky-800" },
};

export function ResultCard({ result, tokens, defaultOpen = false }: ResultCardProps) {
  const [open, setOpen] = useState(defaultOpen);
  const { sec, score } = result;
  const m = MODULES[sec.mod];
  const verdict = VERDICT_CONFIG[sec.type] ?? VERDICT_CONFIG.info;

  return (
    <div className="bg-white rounded-xl border border-gray-200 mb-2.5 overflow-hidden transition-shadow hover:shadow-md">
      {/* Header */}
      <div
        className="flex items-center gap-3 p-4 cursor-pointer select-none"
        onClick={() => setOpen((o) => !o)}
      >
        <span className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap ${verdict.className}`}>
          {verdict.label}
        </span>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-gray-800 truncate">{sec.title}</p>
          <p className="text-xs text-gray-400 mt-0.5">{sec.id}</p>
        </div>
        {m && (
          <span
            className="px-2.5 py-1 rounded-xl text-xs font-semibold text-white whitespace-nowrap"
            style={{ background: m.color }}
          >
            {m.short}
          </span>
        )}
        <span className={`text-gray-400 text-lg transition-transform duration-200 ${open ? "rotate-180" : ""}`}>
          ▾
        </span>
      </div>

      {/* Body */}
      {open && (
        <div className="border-t border-gray-100 px-4 pb-4 pt-3">
          <p className="text-xs text-gray-400 mb-2">
            Abschnitt {sec.id} · {m?.name ?? sec.mod} · Relevanz: {score.toFixed(1)}
          </p>
          <p
            className="text-sm leading-relaxed text-gray-700 whitespace-pre-wrap"
            dangerouslySetInnerHTML={{ __html: highlight(sec.text, tokens) }}
          />
        </div>
      )}
    </div>
  );
}
