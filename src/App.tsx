import React, { useState, useCallback } from "react";
import { ModuleSelector } from "./components/ModuleSelector";
import { SearchBar } from "./components/SearchBar";
import { ResultCard } from "./components/ResultCard";
import { ALL_SECTIONS, MODULES } from "./data";
import { useSearch, tokenize } from "./hooks/useSearch";

const ALL_MODULE_KEYS = Object.keys(MODULES);

export default function App() {
  const [activeModules, setActiveModules] = useState<Set<string>>(
    new Set(ALL_MODULE_KEYS)
  );
  const [query, setQuery] = useState("");
  const [submittedQuery, setSubmittedQuery] = useState("");

  const results = useSearch(ALL_SECTIONS, activeModules, submittedQuery);
  const tokens = submittedQuery ? tokenize(submittedQuery) : [];

  const handleToggle = useCallback((key: string) => {
    setActiveModules((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  }, []);

  const handleToggleAll = useCallback(() => {
    setActiveModules((prev) =>
      prev.size === ALL_MODULE_KEYS.length ? new Set() : new Set(ALL_MODULE_KEYS)
    );
  }, []);

  const handleSearch = useCallback((q: string) => {
    setQuery(q);
    setSubmittedQuery(q);
  }, []);

  const covCount  = results.filter((r) => r.sec.type === "covered").length;
  const exclCount = results.filter((r) => r.sec.type === "excluded").length;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-900 to-blue-600 text-white px-8 py-5 flex items-center gap-4 shadow-lg">
        <span className="text-3xl">🔍</span>
        <div>
          <h1 className="text-xl font-bold tracking-tight">
            Deutscher HandwerkerSchutz – Versicherungscheck
          </h1>
          <p className="text-sm text-blue-200 mt-0.5">
            MV-Gewerbe-Police · Stand 01.2023 · Münchener Verein
          </p>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 py-6">
        {/* Module Selector */}
        <ModuleSelector
          activeModules={activeModules}
          onToggle={handleToggle}
          onToggleAll={handleToggleAll}
        />

        {/* Search Bar */}
        <SearchBar onSearch={handleSearch} />

        {/* Results */}
        {submittedQuery && (
          <div>
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-semibold text-gray-700">
                Ergebnisse für: <em>„{submittedQuery}"</em>
              </h2>
              <span className="text-xs text-gray-400">
                {results.length} Treffer · ✅ {covCount} versichert · ❌ {exclCount} Ausschlüsse
              </span>
            </div>

            {results.length === 0 ? (
              <div className="text-center py-16 text-gray-400">
                <div className="text-5xl mb-3">🔍</div>
                <h3 className="text-lg font-semibold text-gray-500 mb-1">Keine Treffer</h3>
                <p className="text-sm">Versuchen Sie andere Suchbegriffe oder aktivieren Sie weitere Bausteine.</p>
              </div>
            ) : (
              results.map((r, i) => (
                <ResultCard
                  key={`${r.sec.id}-${i}`}
                  result={r}
                  tokens={tokens}
                  defaultOpen={i < 3}
                />
              ))
            )}
          </div>
        )}

        {/* Empty state */}
        {!submittedQuery && (
          <div className="text-center py-16 text-gray-400">
            <div className="text-5xl mb-3">📋</div>
            <h3 className="text-lg font-semibold text-gray-500 mb-1">
              Bausteine auswählen &amp; Frage eingeben
            </h3>
            <p className="text-sm">
              Wählen Sie die aktiven Versicherungsbausteine und beschreiben Sie den Schadenfall.
            </p>
          </div>
        )}
      </div>

      <footer className="text-center py-5 text-xs text-gray-400">
        DHS Versicherungscheck · Nur zur internen Orientierung · Maßgeblich sind stets der
        Versicherungsschein und der vollständige Bedingungstext
      </footer>
    </div>
  );
}
