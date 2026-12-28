import { describe, expect, it } from "vitest";
import { getInteractives, interactiveIds } from "@/data/interactives";

describe("interactives", () => {
  it("lists Evan's thirteen infographic sites in his order", () => {
    expect(interactiveIds).toEqual([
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
    ]);
  });

  it("resolves every id to a project card", () => {
    expect(getInteractives().map((p) => p.id)).toEqual(interactiveIds);
  });

  it("links each live one to its evanappel.me subdomain; the rest have no link yet", () => {
    for (const p of getInteractives()) {
      if (p.live) expect(p.live).toBe(`https://${p.id}.evanappel.me/`);
      else expect(p.wip, `${p.id} has no live link, so it should be work in progress`).toBe(true);
    }
  });
});
