import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import InteractiveCard from "@/components/interactives/InteractiveCard";
import type { Project } from "@/types";

// Fixture cards, so the tests don't break when a real interactive ships.
const base: Project = {
  id: "demo",
  title: "Demo: A Test Interactive",
  description: "What the demo does.",
  tech: ["JavaScript"],
  github: "https://github.com/EvanWAppel/demo",
};
const render = (project: Project) => renderToStaticMarkup(createElement(InteractiveCard, { project }));

describe("InteractiveCard", () => {
  const live = render({ ...base, live: "https://demo.evanappel.me/" });

  it("makes the whole card one link that opens the live interactive in a new tab", () => {
    expect(live).toMatch(/^<a [^>]*href="https:\/\/demo\.evanappel\.me\/"/);
    expect(live).toContain('target="_blank"');
    expect(live).toContain('rel="noopener noreferrer"');
    expect(live.match(/<a /g)).toHaveLength(1);
  });

  it("names the link by its title and new-tab note, and describes it with the summary", () => {
    expect(live).toMatch(/aria-labelledby="interactive-demo-title interactive-demo-newtab"/);
    expect(live).toMatch(/aria-describedby="interactive-demo-desc"/);
    expect(live).toMatch(/<h2 id="interactive-demo-title"/);
    expect(live).toMatch(/<p id="interactive-demo-desc"/);
    expect(live).toMatch(/<span id="interactive-demo-newtab" class="sr-only">\(opens in a new tab\)<\/span>/);
  });

  it("leaves a coming-soon card unlinked", () => {
    const html = render(base);
    expect(html).not.toContain("<a ");
    expect(html).toContain("Coming soon");
  });
});
