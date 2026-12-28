import { projects } from "@/data/projects";
import type { Project } from "@/types";

// The /interactives tab: Evan's infographic sites, in his order. Each is also a
// project card in data/projects.ts; a card without a `live` link shows as
// coming soon.
export const interactiveIds = [
  "fill-lake-mead",
  "power-mix",
  "federal-budget",
  "reactor-sim",
  "movie-money",
  "superfund",
  "consumer-credit",
  "traffic-jam",
  "interior-design",
  "macro-economics",
  "grocery",
  "internet",
  "math",
];

export function getInteractives(): Project[] {
  return interactiveIds.map((id) => {
    const p = projects.find((x) => x.id === id);
    if (!p) throw new Error(`data/interactives.ts: no project card with id "${id}"`);
    return p;
  });
}
