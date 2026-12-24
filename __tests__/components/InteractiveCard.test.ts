import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import InteractiveCard from "@/components/interactives/InteractiveCard";
import { getInteractives } from "@/data/interactives";

const render = (id: string) => {
  const project = getInteractives().find((p) => p.id === id)!;
  return renderToStaticMarkup(createElement(InteractiveCard, { project }));
};

describe("InteractiveCard", () => {
  it("makes the whole card one link that opens the live interactive", () => {
    const html = render("power-mix");
    expect(html).toMatch(/^<a [^>]*href="https:\/\/power-mix\.evanappel\.me\/"/);
    expect(html).toContain('target="_blank"');
    expect(html.match(/<a /g)).toHaveLength(1);
  });

  it("leaves a coming-soon card unlinked", () => {
    const html = render("traffic-jam");
    expect(html).not.toContain("<a ");
    expect(html).toContain("Coming soon");
  });
});
