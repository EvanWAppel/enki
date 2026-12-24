import manifest from "@/data/cheatSheets.json";

// The cheat sheets are the Signal Sheets one-pagers (EvanWAppel/signal-sheets).
// scripts/sync-cheat-sheets.mts copies their PDFs into public/cheat-sheets/ and
// writes data/cheatSheets.json; this module only reads that snapshot.

export type CheatSheetGroupId = "core" | "two-pager" | "advanced";

export type CheatSheetEdition = {
  slug: string;
  key: string;
  group: CheatSheetGroupId;
  topic: string;
  edition: string;
  category: string;
  headline: string;
  pages: number;
  pdf: string;
};

export type CheatSheetTopic = {
  key: string;
  topic: string;
  category: string;
  editions: CheatSheetEdition[];
};

export type CheatSheetGroup = {
  id: CheatSheetGroupId;
  title: string;
  blurb: string;
  topics: CheatSheetTopic[];
};

export type CheatSheetPackage = { label: string; pdf: string; sizeBytes: number };

export type CheatSheetManifest = {
  source: { repo: string; commit: string };
  groups: CheatSheetGroup[];
  packages: CheatSheetPackage[];
};

export function getCheatSheets(): CheatSheetManifest {
  return manifest as CheatSheetManifest;
}
