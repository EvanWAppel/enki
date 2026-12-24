import { ImageResponse } from "next/og";
import { siteConfig } from "@/data/site";
import { OG_SIZE, ogCard } from "@/lib/ogCard";

// Dedicated share card for /cheat-sheets, since the page sets its own openGraph.
export const alt = `Cheat Sheets — ${siteConfig.name}`;
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    ogCard({
      badge: "Available for work",
      title: "Cheat Sheets",
      subtitle: `${siteConfig.name} — ${siteConfig.title}`,
      tagline: "Printable one-pagers for data analysts on AI, Git, Python, SQL and more.",
    }),
    { ...size },
  );
}
