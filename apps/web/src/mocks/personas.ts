import type { Persona } from "@shared/types";

// Same ids as packages/shared/personas (PR #22). Swap for the real files once merged.
export const mockPersonas: Persona[] = [
  {
    id: "sunja",
    name: "순자",
    age: 72,
    tech_skill: 1,
    device: "mobile",
    language: "ko",
    traits: ["Prefers labeled buttons over icons", "Hesitates at popups"],
    patience_steps: 12,
    max_scrolls_per_page: 2,
    reads_fine_print: false,
    voice: "Polite, simple Korean",
  },
  {
    id: "minsu",
    name: "민수",
    age: 34,
    tech_skill: 4,
    device: "mobile",
    language: "ko",
    traits: ["Skims for the main button", "Skips optional steps"],
    patience_steps: 6,
    max_scrolls_per_page: 1,
    reads_fine_print: false,
    voice: "Short, direct Korean",
  },
  {
    id: "priya",
    name: "Priya",
    age: 22,
    tech_skill: 3,
    device: "mobile",
    language: "en",
    traits: ["Reads instructions carefully", "Relies on familiar icons"],
    patience_steps: 18,
    max_scrolls_per_page: 4,
    reads_fine_print: true,
    voice: "Polite English, explains confusion",
  },
  {
    id: "alex",
    name: "Alex",
    age: 27,
    tech_skill: 5,
    device: "desktop",
    language: "en",
    traits: ["Knows common UI patterns", "Retries other paths"],
    patience_steps: 25,
    max_scrolls_per_page: 6,
    reads_fine_print: true,
    voice: "Concise technical English",
  },
];

export const personaById = (id: string) => mockPersonas.find((p) => p.id === id);
