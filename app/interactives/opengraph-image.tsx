import { ImageResponse } from "next/og";
import { siteConfig } from "@/data/site";
import { OG_SIZE, ogCard } from "@/lib/ogCard";

// Dedicated share card for /interactives, since the page sets its own openGraph.
export const alt = `Interactives — ${siteConfig.name}`;
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    ogCard({
      badge: "Available for work",
      title: "Interactives",
      subtitle: `${siteConfig.name} — ${siteConfig.title}`,
      tagline: "Explainers and simulators: Lake Mead, the power grid, the federal budget, reactor accidents and more.",
    }),
    { ...size },
  );
}
