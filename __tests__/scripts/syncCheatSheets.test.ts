import { describe, expect, it } from "vitest";
import { buildManifest, parseSheet, readmeOrder } from "@/scripts/sync-cheat-sheets.mjs";

// Minimal sheets shaped like signal-sheets/sheets/*.html.
const sheet = (title: string, kicker: string, h1?: string) =>
  `<!DOCTYPE html><html><head><title>${title}</title></head><body><div class="page"><header>` +
  `<div class="kicker">${kicker}</div>` +
  (h1 ? `<h1>${h1}</h1>` : "") +
  `</header></div></body></html>`;

const gitTech = sheet(
  "Git — Technical edition",
  "<b>Technical</b><span>Signal Sheets · Version control</span>",
  "Git for analysts: <em>the daily loop</em>",
);
const gitExec = sheet(
  "Git — Executive edition",
  "<b>Executive</b><span>Signal Sheets · Version control</span>",
  "Version control turns analysis into an <em>auditable asset</em>",
);
const regex2p = sheet(
  "Regex — Technical edition, two pages",
  "<b>Technical</b><span>Signal Sheets · Regex for analysts</span>",
  "Regex: describe the <em>shape</em> of text",
);
const rustAdv = sheet(
  "Rust — Technical edition",
  '<b>Technical</b><b class="adv">Advanced</b><span>Signal Sheets · Beyond Python · Rust</span>',
  "Rust: <em>fast, safe, and strict about it</em>",
);

describe("parseSheet", () => {
  it("reads topic, edition, category and a plain-text headline", () => {
    expect(parseSheet("git-technical.html", gitTech)).toEqual({
      slug: "git-technical",
      key: "git",
      group: "core",
      topic: "Git",
      edition: "Technical",
      category: "Version control",
      headline: "Git for analysts: the daily loop",
      pages: 1,
      pdf: "/cheat-sheets/git-technical.pdf",
    });
  });

  it("files two-page sheets under two-pagers", () => {
    const s = parseSheet("regex-technical.html", regex2p);
    expect(s?.group).toBe("two-pager");
    expect(s?.pages).toBe(2);
  });

  it("keeps the -2p suffix in the topic key so it doesn't merge with the one-pager", () => {
    const s = parseSheet(
      "revl-technical-2p.html",
      sheet(
        "REVL — Technical edition, two pages",
        "<b>Technical</b><span>Signal Sheets · Working with AI</span>",
        "REVL: work with AI <em>in a loop</em>",
      ),
    );
    expect(s?.key).toBe("revl-technical-2p");
    expect(s?.group).toBe("two-pager");
  });

  it("files sheets under advanced/ as advanced, using the most specific category before the topic", () => {
    const s = parseSheet("advanced/rust-technical.html", rustAdv);
    expect(s?.group).toBe("advanced");
    expect(s?.category).toBe("Beyond Python");
    expect(s?.pdf).toBe("/cheat-sheets/advanced/rust-technical.pdf");
  });

  it("decodes HTML entities in the headline", () => {
    const s = parseSheet(
      "x-technical.html",
      sheet("X — Technical edition", "<b>Technical</b><span>Signal Sheets · X</span>", "Who&#39;s typing &amp; why"),
    );
    expect(s?.headline).toBe("Who's typing & why");
  });

  it("skips package covers and the index sheet", () => {
    const cover = sheet("Signal Sheets — Technical package", "<b>Technical</b><span>Signal Sheets · The technical package</span>");
    expect(parseSheet("package-technical-cover.html", cover)).toBeNull();
    expect(parseSheet("advanced/package-advanced-cover.html", cover)).toBeNull();
    expect(parseSheet("signal-sheets-index.html", sheet("Signal Sheets — Index", "<b>Index</b>", "x"))).toBeNull();
  });

  it("throws on a sheet it can't parse rather than guessing", () => {
    expect(() => parseSheet("broken-technical.html", "<html></html>")).toThrow(/broken-technical/);
  });
});

describe("readmeOrder", () => {
  it("lists sheet slugs in the order the README first names them", () => {
    const readme = [
      "| Git | `sheets/git-technical.html` | `sheets/git-executive.html` |",
      "| REVL, worked | `sheets/revl-technical-2p.html` |",
      "| Rust | `rust-technical.html` | |",
      "`sheets/git-technical.html` again",
    ].join("\n");
    expect(readmeOrder(readme)).toEqual(["git-technical", "git-executive", "revl-technical-2p", "rust-technical"]);
  });
});

describe("buildManifest", () => {
  const sheets = [
    parseSheet("advanced/rust-technical.html", rustAdv)!,
    parseSheet("git-executive.html", gitExec)!,
    parseSheet("regex-technical.html", regex2p)!,
    parseSheet("git-technical.html", gitTech)!,
  ];

  it("groups editions by topic, technical first, groups in a fixed order", () => {
    const m = buildManifest(sheets, ["regex-technical", "git-technical"], { repo: "r", commit: "c" }, []);
    expect(m.groups.map((g) => g.id)).toEqual(["core", "two-pager", "advanced"]);
    const git = m.groups[0].topics[0];
    expect(git.topic).toBe("Git");
    expect(git.editions.map((e) => e.edition)).toEqual(["Technical", "Executive"]);
  });

  it("names a topic after its technical edition", () => {
    const aws = [
      parseSheet(
        "advanced/aws-executive.html",
        sheet("AWS for analytics — Executive edition", '<b>Executive</b><b class="adv">Advanced</b><span>Signal Sheets · Data platforms · AWS</span>', "a"),
      )!,
      parseSheet(
        "advanced/aws-technical.html",
        sheet("AWS for data analysts — Technical edition", '<b>Technical</b><b class="adv">Advanced</b><span>Signal Sheets · Data platforms · AWS</span>', "b"),
      )!,
    ];
    const m = buildManifest(aws, [], { repo: "r", commit: "c" }, []);
    expect(m.groups.find((g) => g.id === "advanced")!.topics[0].topic).toBe("AWS for data analysts");
  });

  it("orders topics by README position, then alphabetically for unlisted ones", () => {
    const sql = parseSheet(
      "sql-technical.html",
      sheet("SQL — Technical edition", "<b>Technical</b><span>Signal Sheets · SQL</span>", "s"),
    )!;
    const agile = parseSheet(
      "agile-technical.html",
      sheet("Agile — Technical edition", "<b>Technical</b><span>Signal Sheets · Agile</span>", "a"),
    )!;
    const m = buildManifest([...sheets, sql, agile], ["sql-technical", "git-executive"], { repo: "r", commit: "c" }, []);
    expect(m.groups[0].topics.map((t) => t.topic)).toEqual(["SQL", "Git", "Agile"]);
  });

  it("drops groups with no sheets and carries source and packages through", () => {
    const pkgs = [{ label: "Technical package", pdf: "/cheat-sheets/packages/t.pdf", sizeBytes: 10 }];
    const m = buildManifest([sheets[3]], [], { repo: "r", commit: "abc" }, pkgs);
    expect(m.groups.map((g) => g.id)).toEqual(["core"]);
    expect(m.source).toEqual({ repo: "r", commit: "abc" });
    expect(m.packages).toEqual(pkgs);
  });
});
