import React, { useState } from "react";

const EXAMPLES = [
  "Werkzeugdiebstahl Fahrzeug",
  "Schaden am Objekt des Kunden",
  "Überschwemmung Gebäude",
  "Datenverlust EDV",
  "Betriebsunterbrechung Brand",
  "Maschinenbruch Baustelle",
  "Umweltschaden Heizöl",
  "Betriebsschließung Behörde",
];

interface SearchBarProps {
  onSearch: (query: string) => void;
}

export function SearchBar({ onSearch }: SearchBarProps) {
  const [input, setInput] = useState("");

  const handleSearch = () => {
    if (input.trim()) onSearch(input.trim());
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5 mb-5 shadow-sm">
      <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-3">
        Schadenfall prüfen
      </h2>
      <div className="flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          placeholder="z.B. Werkzeugdiebstahl aus Fahrzeug, Wasserschaden Gebäude…"
          className="flex-1 px-4 py-3 border-2 border-gray-200 rounded-lg text-base outline-none focus:border-blue-500 transition-colors"
        />
        <button
          onClick={handleSearch}
          className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors whitespace-nowrap"
        >
          Prüfen ▶
        </button>
      </div>
      <div className="flex flex-wrap gap-2 mt-3 items-center">
        <span className="text-xs text-gray-400">Beispiele:</span>
        {EXAMPLES.map((ex) => (
          <button
            key={ex}
            onClick={() => {
              setInput(ex);
              onSearch(ex);
            }}
            className="px-2.5 py-1 bg-gray-100 border border-gray-200 rounded-full text-xs text-gray-600 hover:bg-blue-50 hover:border-blue-300 hover:text-blue-700 transition-colors"
          >
            {ex}
          </button>
        ))}
      </div>
    </div>
  );
}
