import React from "react";
import { MODULES } from "../data";

interface ModuleSelectorProps {
  activeModules: Set<string>;
  onToggle: (key: string) => void;
  onToggleAll: () => void;
}

export function ModuleSelector({
  activeModules,
  onToggle,
  onToggleAll,
}: ModuleSelectorProps) {
  const allActive = activeModules.size === Object.keys(MODULES).length;

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5 mb-5 shadow-sm">
      <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-4">
        Aktive Versicherungsbausteine
      </h2>
      <div className="flex flex-wrap gap-2 items-center">
        {Object.entries(MODULES).map(([key, m]) => {
          const active = activeModules.has(key);
          return (
            <button
              key={key}
              onClick={() => onToggle(key)}
              title={m.name}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg border-2 text-sm font-medium transition-all hover:-translate-y-px hover:shadow-md`}
              style={
                active
                  ? { background: m.color, borderColor: m.color, color: "white" }
                  : { background: "#f7fafc", borderColor: "#e2e8f0", color: "#4a5568" }
              }
            >
              <span className="text-lg">{m.icon}</span>
              <span>{m.short}</span>
            </button>
          );
        })}
        <button
          onClick={onToggleAll}
          className="ml-auto px-3 py-1.5 bg-gray-100 border border-gray-200 rounded-md text-xs text-gray-500 hover:bg-gray-200 transition-colors"
        >
          {allActive ? "Alle abwählen" : "Alle aktivieren"}
        </button>
      </div>
    </div>
  );
}
