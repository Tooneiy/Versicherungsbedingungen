export interface ModuleMeta {
  name: string;
  short: string;
  color: string;
  icon: string;
}

export interface Section {
  id: string;
  title: string;
  type: "covered" | "excluded" | "info";
  text: string;
  kw: string[];
  mod: string;
}

export interface SearchResult {
  sec: Section;
  score: number;
}
