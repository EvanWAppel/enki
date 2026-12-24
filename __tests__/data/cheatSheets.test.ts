import fs from "fs";
import path from "path";
import { describe, expect, it } from "vitest";
import { getCheatSheets } from "@/lib/cheatSheets";

// Guards the committed snapshot written by scripts/sync-cheat-sheets.mts.
const PUBLIC = path.join(process.cwd(), "public");
const manifest = getCheatSheets();
const editions = manifest.groups.flatMap((g) => g.topics.flatMap((t) => t.editions));

describe("cheat sheets manifest", () => {
  it("has all three groups with sheets in them", () => {
    expect(manifest.groups.map((g) => g.id)).toEqual(["core", "two-pager", "advanced"]);
    for (const g of manifest.groups) expect(g.topics.length).toBeGreaterThan(0);
  });

  it("records the signal-sheets commit it was synced from", () => {
    expect(manifest.source.repo).toBe("EvanWAppel/signal-sheets");
    expect(manifest.source.commit).toMatch(/^[0-9a-f]{40}$/);
  });

  it("points every edition and package at a PDF that exists under public/", () => {
    const pdfs = [...editions.map((e) => e.pdf), ...manifest.packages.map((p) => p.pdf)];
    const missing = pdfs.filter((p) => !fs.existsSync(path.join(PUBLIC, p)));
    expect(missing).toEqual([]);
  });

  it("ships no PDFs the manifest doesn't link", () => {
    const linked = new Set([...editions.map((e) => e.pdf), ...manifest.packages.map((p) => p.pdf)]);
    const walk = (dir: string): string[] =>
      fs.readdirSync(dir, { withFileTypes: true }).flatMap((d) =>
        d.isDirectory() ? walk(path.join(dir, d.name)) : [path.join(dir, d.name)],
      );
    const shipped = walk(path.join(PUBLIC, "cheat-sheets"))
      .filter((f) => f.endsWith(".pdf"))
      .map((f) => "/" + path.relative(PUBLIC, f));
    expect(shipped.filter((f) => !linked.has(f))).toEqual([]);
  });

  it("has unique slugs and a headline for every edition", () => {
    const slugs = editions.map((e) => e.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const e of editions) expect(e.headline, e.slug).not.toBe("");
  });

  it("is em-dash-free (house style)", () => {
    const copy = manifest.groups.flatMap((g) => [
      g.title,
      g.blurb,
      ...g.topics.flatMap((t) => [t.topic, t.category, ...t.editions.map((e) => e.headline)]),
    ]);
    expect(copy.filter((c) => c.includes("—"))).toEqual([]);
  });

  it("offers the technical, executive and advanced packages", () => {
    expect(manifest.packages.map((p) => p.label)).toEqual([
      "Technical package",
      "Executive package",
      "Advanced package",
    ]);
  });
});
