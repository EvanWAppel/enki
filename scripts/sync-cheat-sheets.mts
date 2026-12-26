// Snapshot the Signal Sheets one-pagers into the site.
//
//   npm run sync:cheat-sheets                  # shallow-clones EvanWAppel/signal-sheets
//   npm run sync:cheat-sheets -- --from <dir>  # or reads a local checkout
//
// Copies each sheet's rendered PDF and the three reader packages into
// public/cheat-sheets/, and writes data/cheatSheets.json from the sheet HTML
// (topic, edition, headline). It reads the PDFs as committed in signal-sheets,
// so run that repo's build.sh first if the HTML changed.

import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import type {
  CheatSheetEdition,
  CheatSheetGroup,
  CheatSheetGroupId,
  CheatSheetManifest,
  CheatSheetPackage,
  CheatSheetTopic,
} from "../lib/cheatSheets";

const REPO = "EvanWAppel/signal-sheets";
const URL_BASE = "/cheat-sheets";

const GROUPS: Omit<CheatSheetGroup, "topics">[] = [
  {
    id: "core",
    title: "The basics",
    blurb:
      "Each topic comes in two editions: Technical, for someone who needs to start doing it today, and Executive, a plain-language overview for non-technical readers.",
  },
  {
    id: "two-pager",
    title: "Two-pagers",
    blurb: "Technical editions that run two pages, printed front and back.",
  },
  {
    id: "advanced",
    title: "Advanced",
    blurb: "For analysts past the basics.",
  },
];

const PACKAGES = [
  { label: "Technical package", file: "signal-sheets-technical.pdf" },
  { label: "Executive package", file: "signal-sheets-executive.pdf" },
  { label: "Advanced package", file: "signal-sheets-advanced.pdf" },
];

// Card titles that would otherwise repeat another card's, keyed by topic key.
// Wording follows the signal-sheets README.
const TOPIC_LABELS: Record<string, string> = {
  "revl-technical-2p": "REVL, with a worked example",
};

const ENTITIES: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " " };

function decode(s: string): string {
  return s
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&(\w+);/g, (m, name) => ENTITIES[name] ?? m);
}

function text(html: string): string {
  return decode(html.replace(/<[^>]+>/g, "")).replace(/\s+/g, " ").trim();
}

function isSkipped(slug: string): boolean {
  return slug.startsWith("package-") || slug === "signal-sheets-index";
}

/** Parse one sheet; relPath is relative to signal-sheets/sheets/. Null for covers and the index. */
export function parseSheet(relPath: string, html: string): CheatSheetEdition | null {
  const slug = path.basename(relPath, ".html");
  if (isSkipped(slug)) return null;

  const title = html.match(/<title>([^<]*)<\/title>/)?.[1];
  const kicker = html.match(/<div class="kicker">([\s\S]*?)<\/div>/)?.[1];
  const h1 = html.match(/<h1>([\s\S]*?)<\/h1>/)?.[1];
  const edition = kicker?.match(/<b>([^<]+)<\/b>/)?.[1];
  const crumbs = kicker?.match(/<span>([^<]+)<\/span>/)?.[1];
  if (!title || !h1 || !edition || !crumbs || !title.includes(" — ")) {
    throw new Error(`${relPath}: missing <title> "Topic — Edition", kicker or <h1>`);
  }

  const [topic, editionLine] = decode(title).split(" — ");
  // "Signal Sheets · Data platforms · Snowflake" → "Data platforms".
  const parts = decode(crumbs).split(" · ").slice(1);
  const advanced = relPath.startsWith("advanced/");
  const pages = /two pages/.test(editionLine) ? 2 : 1;

  return {
    slug,
    key: slug.replace(/-(technical|executive)$/, ""),
    group: advanced ? "advanced" : pages === 2 ? "two-pager" : "core",
    topic,
    edition: decode(edition),
    category: parts[0] ?? topic,
    headline: text(h1),
    pages,
    pdf: `${URL_BASE}/${advanced ? "advanced/" : ""}${slug}.pdf`,
  };
}

/** Sheet slugs in the order the signal-sheets README first names them. */
export function readmeOrder(readme: string): string[] {
  const slugs = [...readme.matchAll(/`(?:sheets\/)?(?:advanced\/)?([\w-]+)\.html`/g)].map((m) => m[1]);
  return [...new Set(slugs)];
}

export function buildManifest(
  sheets: CheatSheetEdition[],
  order: string[],
  source: CheatSheetManifest["source"],
  packages: CheatSheetPackage[],
): CheatSheetManifest {
  const rank = (s: CheatSheetEdition) => {
    const i = order.indexOf(s.slug);
    return i === -1 ? Infinity : i;
  };
  // Technical (or "Start here") before Executive.
  const editionRank = (s: CheatSheetEdition) => (s.edition === "Executive" ? 1 : 0);

  // A topic belongs to one group: a two-page technical edition keeps its one-page
  // executive under two-pagers with it.
  const topicGroup = new Map<string, CheatSheetGroupId>();
  for (const s of sheets) {
    if (topicGroup.get(s.key) !== "two-pager") topicGroup.set(s.key, s.group);
  }
  const grouped = sheets.map((s) => ({ ...s, group: topicGroup.get(s.key)! }));

  const groups = GROUPS.map((g) => {
    const byKey = new Map<string, CheatSheetEdition[]>();
    for (const s of grouped.filter((s) => s.group === g.id)) {
      byKey.set(s.key, [...(byKey.get(s.key) ?? []), s]);
    }
    const topics: (CheatSheetTopic & { rank: number })[] = [...byKey].map(([key, eds]) => {
      const editions = [...eds].sort((a, b) => editionRank(a) - editionRank(b));
      return {
        key,
        topic: TOPIC_LABELS[key] ?? editions[0].topic,
        category: editions[0].category,
        editions,
        rank: Math.min(...editions.map(rank)),
      };
    });
    topics.sort((a, b) => a.rank - b.rank || a.topic.localeCompare(b.topic));
    return { ...g, topics: topics.map(({ rank: _rank, ...t }) => t) };
  }).filter((g) => g.topics.length > 0);

  return { source, groups, packages };
}

export function sync(src: string, root: string): CheatSheetManifest {
  // The manifest records HEAD, so the files must be exactly what HEAD holds.
  const dirty = execFileSync("git", ["-C", src, "status", "--porcelain"], { encoding: "utf8" }).trim();
  if (dirty) throw new Error(`${src} has uncommitted changes; commit or stash them first:\n${dirty}`);

  const sheetsDir = path.join(src, "sheets");
  const htmlFiles = [
    ...fs.readdirSync(sheetsDir).filter((f) => f.endsWith(".html")),
    ...fs.readdirSync(path.join(sheetsDir, "advanced")).filter((f) => f.endsWith(".html")).map((f) => `advanced/${f}`),
  ];
  const sheets = htmlFiles
    .map((rel) => parseSheet(rel, fs.readFileSync(path.join(sheetsDir, rel), "utf8")))
    .filter((s): s is CheatSheetEdition => s !== null);

  // Every PDF to copy, as [source, site URL]. Check them all before deleting anything,
  // so a sheet without a rendered PDF leaves the current snapshot untouched.
  const copies: [string, string][] = [
    ...sheets.map((s): [string, string] => [path.join(src, "pdf", s.pdf.slice(URL_BASE.length + 1)), s.pdf]),
    ...PACKAGES.map(({ file }): [string, string] => [
      path.join(src, "pdf", "packages", file),
      `${URL_BASE}/packages/${file}`,
    ]),
  ];
  const missing = copies.filter(([from]) => !fs.existsSync(from)).map(([from]) => path.relative(src, from));
  if (missing.length) {
    throw new Error(`Missing PDFs in ${src} (run its build.sh and commit):\n${missing.join("\n")}`);
  }

  // public/cheat-sheets/ is owned by this script; start clean so removed sheets drop out.
  fs.rmSync(path.join(root, "public", "cheat-sheets"), { recursive: true, force: true });
  for (const [from, url] of copies) {
    const to = path.join(root, "public", url);
    fs.mkdirSync(path.dirname(to), { recursive: true });
    fs.copyFileSync(from, to);
  }
  const packages = PACKAGES.map(({ label, file }) => {
    const pdf = `${URL_BASE}/packages/${file}`;
    return { label, pdf, sizeBytes: fs.statSync(path.join(root, "public", pdf)).size };
  });

  const commit = execFileSync("git", ["-C", src, "rev-parse", "HEAD"], { encoding: "utf8" }).trim();
  const order = readmeOrder(fs.readFileSync(path.join(src, "README.md"), "utf8"));
  const manifest = buildManifest(sheets, order, { repo: REPO, commit }, packages);
  fs.writeFileSync(path.join(root, "data", "cheatSheets.json"), JSON.stringify(manifest, null, 2) + "\n");
  return manifest;
}

function main() {
  const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
  const fromIdx = process.argv.indexOf("--from");
  let src: string;
  let clone: string | undefined;
  if (fromIdx !== -1) {
    const dir = process.argv[fromIdx + 1];
    if (!dir) throw new Error("usage: sync-cheat-sheets.mts [--from <signal-sheets checkout>]");
    src = path.resolve(dir);
  } else {
    clone = src = fs.mkdtempSync(path.join(os.tmpdir(), "signal-sheets-"));
    execFileSync("git", ["clone", "--quiet", "--depth", "1", `https://github.com/${REPO}.git`, src], { stdio: "inherit" });
  }
  try {
    const m = sync(src, root);
    const count = m.groups.reduce((n, g) => n + g.topics.reduce((k, t) => k + t.editions.length, 0), 0);
    console.log(`Synced ${count} sheets and ${m.packages.length} packages from ${REPO}@${m.source.commit.slice(0, 7)}`);
  } finally {
    if (clone) fs.rmSync(clone, { recursive: true, force: true });
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) main();
