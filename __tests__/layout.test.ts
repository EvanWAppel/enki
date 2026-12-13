import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

describe("root layout", () => {
  // globals.css sets `scroll-behavior: smooth` on <html>. Since Next 16, route
  // changes inherit it unless <html> opts in with data-scroll-behavior, so the
  // scroll-to-top after a nav click animates from the old position and lands
  // mid-page (e.g. on /projects' "Work in progress").
  it("opts <html> into Next's instant scroll on route change", () => {
    const layout = readFileSync(join(__dirname, "..", "app", "layout.tsx"), "utf8");
    expect(layout).toMatch(/<html[^>]*data-scroll-behavior="smooth"/);
  });
});
