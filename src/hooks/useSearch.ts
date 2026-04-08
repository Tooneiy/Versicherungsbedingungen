import { useMemo } from "react";
import { Section, SearchResult } from "../types";

const STOPWORDS = new Set([
  "und","die","der","das","des","dem","den","ein","eine","einer","einem","einen",
  "ist","sind","wird","werden","für","mit","von","zu","im","in","an","auf","bei",
  "auch","sich","oder","nicht","als","nach","aus","wenn","kann","durch","über",
  "sowie","soweit","jedoch","wobei","sofern","falls","dabei","dieser","dieses",
  "diese","solche","welche","welcher","welches","alle","allen","dem","dass","dies",
  "nur","beim","sein","seine","seinen","ihrer","ihrem","keine","keiner","vom","zum",
  "zur","am","um","ab","bis","seit","vor","gegen","ohne","neben","zwischen",
]);

export function tokenize(text: string): string[] {
  return (text.toLowerCase().match(/[a-zäöüß]{3,}/g) ?? []).filter(
    (w) => !STOPWORDS.has(w)
  );
}

export function useSearch(
  sections: Section[],
  activeModules: Set<string>,
  query: string
): SearchResult[] {
  return useMemo(() => {
    if (!query.trim() || activeModules.size === 0) return [];

    const tokens = tokenize(query);
    if (tokens.length === 0) return [];

    const scored: SearchResult[] = [];

    for (const sec of sections) {
      if (!activeModules.has(sec.mod)) continue;

      let score = 0;
      const kw = sec.kw ?? [];
      const textL = (sec.title + " " + sec.text).toLowerCase();

      for (const tok of tokens) {
        if (kw.some((k) => k === tok)) score += 3;
        else if (kw.some((k) => k.includes(tok) || tok.includes(k))) score += 1.5;
        const matches = textL.match(new RegExp(tok, "gi"));
        if (matches) score += matches.length * 0.5;
        if (sec.title.toLowerCase().includes(tok)) score += 2;
      }

      if (score > 0) scored.push({ sec, score });
    }

    scored.sort((a, b) => {
      if (Math.abs(a.score - b.score) < 0.5) {
        const order: Record<string, number> = { excluded: 0, covered: 1, info: 2 };
        return (order[a.sec.type] ?? 2) - (order[b.sec.type] ?? 2);
      }
      return b.score - a.score;
    });

    return scored.slice(0, 20);
  }, [sections, activeModules, query]);
}
