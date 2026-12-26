import { Download, FileText } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { getCheatSheets, type CheatSheetTopic } from "@/lib/cheatSheets";

export const metadata = {
  title: "Cheat Sheets",
  description:
    "Printable sheets for data analysts on working with AI, Git, Python, SQL and more, each in a technical and an executive edition.",
};

const formatMb = (bytes: number) => `${(bytes / 1_000_000).toFixed(1)} MB`;

function TopicCard({ topic }: { topic: CheatSheetTopic }) {
  return (
    <div className="rounded-xl border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 p-5 flex flex-col gap-4">
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-semibold text-neutral-900 dark:text-white leading-snug">
          {topic.topic}
        </h3>
        {topic.category !== topic.topic && (
          <span className="shrink-0 text-xs font-medium px-2 py-0.5 rounded-full bg-neutral-100 dark:bg-neutral-700 text-muted">
            {topic.category}
          </span>
        )}
      </div>
      <ul className="flex flex-col gap-3">
        {topic.editions.map((e) => (
          <li key={e.slug}>
            <a
              href={e.pdf}
              target="_blank"
              rel="noopener"
              className="group flex items-start gap-2 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <FileText size={16} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
              <span>
                <span className="block text-sm font-medium text-neutral-900 dark:text-white group-hover:text-accent transition-colors">
                  {e.edition}
                  {e.pages === 2 && <span className="text-muted font-normal"> · two pages</span>}
                </span>
                <span className="block text-sm text-muted leading-relaxed">{e.headline}</span>
                <span className="sr-only"> (PDF, opens in a new tab)</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function CheatSheetsPage() {
  const { groups, packages } = getCheatSheets();

  return (
    <>
      <Navbar />
      <main className="pt-14 min-h-screen">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h1 className="text-3xl font-bold text-neutral-900 dark:text-white mb-2">
            Cheat Sheets
          </h1>
          <p className="text-muted mb-8">
            Printable one- and two-page sheets for data analysts, from my
            Signal Sheets series. Each opens as a PDF sized for US Letter.
          </p>

          <section aria-labelledby="cs-packages" className="mb-14">
            <h2 id="cs-packages" className="text-sm font-semibold uppercase tracking-wide text-muted mb-3">
              Download a full set
            </h2>
            <div className="flex flex-wrap gap-3">
              {packages.map((p) => (
                <a
                  key={p.pdf}
                  href={p.pdf}
                  download
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-200 dark:hover:bg-neutral-700 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <Download size={16} aria-hidden="true" />
                  {p.label}
                  <span className="sr-only"> (PDF download)</span>
                  <span className="text-muted font-normal">{formatMb(p.sizeBytes)}</span>
                </a>
              ))}
            </div>
          </section>

          {groups.map((g) => (
            <section key={g.id} aria-labelledby={`cs-${g.id}`} className="mb-14">
              <h2 id={`cs-${g.id}`} className="text-xl font-semibold text-neutral-900 dark:text-white mb-1">
                {g.title}
              </h2>
              <p className="text-muted text-sm mb-6">{g.blurb}</p>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {g.topics.map((t) => (
                  <TopicCard key={t.key} topic={t} />
                ))}
              </div>
            </section>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
