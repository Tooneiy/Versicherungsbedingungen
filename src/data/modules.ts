import { ModuleMeta } from '../types';

export const MODULES: Record<string, ModuleMeta> = {
  "B": {
    "name": "Betriebshaftpflicht (BHV)",
    "short": "BHV",
    "color": "#2563eb",
    "icon": "🛡️"
  },
  "C": {
    "name": "Gewerbe-Inhaltsversicherung",
    "short": "GIV",
    "color": "#16a34a",
    "icon": "📦"
  },
  "C2": {
    "name": "Betriebsunterbrechung (MBU)",
    "short": "MBU",
    "color": "#ca8a04",
    "icon": "⏸️"
  },
  "C3": {
    "name": "Betriebsschließung (BS)",
    "short": "BS",
    "color": "#dc2626",
    "icon": "🚪"
  },
  "D": {
    "name": "Geschäftsgebäude (GG)",
    "short": "GG",
    "color": "#7c3aed",
    "icon": "🏢"
  },
  "E": {
    "name": "Elektronikversicherung (EL)",
    "short": "EL",
    "color": "#0891b2",
    "icon": "💻"
  },
  "F": {
    "name": "Maschinenvers. mobil",
    "short": "MSV-m",
    "color": "#b45309",
    "icon": "⚙️"
  },
  "F2": {
    "name": "Maschinenvers. stationär",
    "short": "MSV-s",
    "color": "#be185d",
    "icon": "🔧"
  }
};

export const MODULE_KEYS = Object.keys(MODULES) as string[];
