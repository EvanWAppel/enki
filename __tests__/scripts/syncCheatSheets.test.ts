import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { buildManifest, parseSheet, readmeOrder, sync } from "@/scripts/sync-cheat-sheets.mjs";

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

  it("keeps a one-page executive with its two-page technical edition under two-pagers", () => {
    const regexExec = parseSheet(
      "regex-executive.html",
      sheet("Regex — Executive edition", "<b>Executive</b><span>Signal Sheets · Regex for analysts</span>", "r"),
    )!;
    const m = buildManifest([regexExec, sheets[2]], [], { repo: "r", commit: "c" }, []);
    expect(m.groups.map((g) => g.id)).toEqual(["two-pager"]);
    const regex = m.groups[0].topics[0];
    expect(regex.editions.map((e) => [e.edition, e.pages, e.group])).toEqual([
      ["Technical", 2, "two-pager"],
      ["Executive", 1, "two-pager"],
    ]);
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

  it("relabels the REVL two-pager so it doesn't read as a duplicate of the one-pager", () => {
    const revl2p = parseSheet(
      "revl-technical-2p.html",
      sheet(
        "REVL — Technical edition, two pages",
        "<b>Technical</b><span>Signal Sheets · Working with AI</span>",
        "REVL: work with AI <em>in a loop</em>",
      ),
    )!;
    const m = buildManifest([revl2p], [], { repo: "r", commit: "c" }, []);
    expect(m.groups[0].topics[0].topic).toBe("REVL, with a worked example");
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

describe("sync", () => {
  // A throwaway signal-sheets checkout and site root, with one sheet's PDF missing.
  function fixture({ dirty = false } = {}) {
    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "cheat-sheets-test-"));
    const src = path.join(tmp, "src");
    const root = path.join(tmp, "root");
    fs.mkdirSync(path.join(src, "sheets", "advanced"), { recursive: true });
    fs.mkdirSync(path.join(src, "pdf", "packages"), { recursive: true });
    fs.writeFileSync(path.join(src, "sheets", "git-technical.html"), gitTech);
    fs.writeFileSync(path.join(src, "sheets", "git-executive.html"), gitExec);
    fs.writeFileSync(path.join(src, "pdf", "git-technical.pdf"), "%PDF");
    for (const f of ["signal-sheets-technical.pdf", "signal-sheets-executive.pdf", "signal-sheets-advanced.pdf"]) {
      fs.writeFileSync(path.join(src, "pdf", "packages", f), "%PDF");
    }
    fs.writeFileSync(path.join(src, "README.md"), "");
    const git = (...args: string[]) => execFileSync("git", ["-C", src, ...args], { stdio: "ignore" });
    git("init", "-q");
    git("add", ".");
    git("-c", "user.name=t", "-c", "user.email=t@t", "commit", "-qm", "x");
    if (dirty) fs.writeFileSync(path.join(src, "README.md"), "edited");
    fs.mkdirSync(path.join(root, "public", "cheat-sheets"), { recursive: true });
    fs.mkdirSync(path.join(root, "data"));
    fs.writeFileSync(path.join(root, "public", "cheat-sheets", "old.pdf"), "%PDF");
    return { src, root };
  }

  it("fails before touching the site when a sheet's PDF is missing", () => {
    const { src, root } = fixture();
    expect(() => sync(src, root)).toThrow(/git-executive\.pdf/);
    expect(fs.existsSync(path.join(root, "public", "cheat-sheets", "old.pdf"))).toBe(true);
    expect(fs.existsSync(path.join(root, "data", "cheatSheets.json"))).toBe(false);
  });

  it("replaces the old snapshot once every PDF is present", () => {
    const { src, root } = fixture();
    fs.writeFileSync(path.join(src, "pdf", "git-executive.pdf"), "%PDF");
    execFileSync("git", ["-C", src, "add", "."]);
    execFileSync("git", ["-C", src, "-c", "user.name=t", "-c", "user.email=t@t", "commit", "-qm", "y"]);
    const m = sync(src, root);
    expect(m.groups[0].topics[0].editions).toHaveLength(2);
    expect(fs.existsSync(path.join(root, "public", "cheat-sheets", "old.pdf"))).toBe(false);
    expect(fs.existsSync(path.join(root, "public", "cheat-sheets", "git-executive.pdf"))).toBe(true);
  });

  it("refuses a checkout with uncommitted changes, so the recorded commit matches the content", () => {
    const { src, root } = fixture({ dirty: true });
    expect(() => sync(src, root)).toThrow(/uncommitted/);
  });
});
