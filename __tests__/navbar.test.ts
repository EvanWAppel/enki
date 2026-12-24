import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

describe("navbar", () => {
  it("has a Cheat Sheets tab linking to /cheat-sheets", () => {
    const nav = readFileSync(join(__dirname, "..", "components", "layout", "Navbar.tsx"), "utf8");
    expect(nav).toContain('{ label: "Cheat Sheets", href: "/cheat-sheets" }');
  });

  it("has an Interactives tab linking to /interactives", () => {
    const nav = readFileSync(join(__dirname, "..", "components", "layout", "Navbar.tsx"), "utf8");
    expect(nav).toContain('{ label: "Interactives", href: "/interactives" }');
  });
});
