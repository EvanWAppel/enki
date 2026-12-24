import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/types";

// A live card is one link: clicking anywhere on it opens the interactive.
// Source and detail links live on the project's /projects card instead.
export default function InteractiveCard({ project }: { project: Project }) {
  const [name, subtitle] = project.title.split(": ");
  // Name the link by its title, not the whole card's text; the summary describes it.
  const ids = {
    title: `interactive-${project.id}-title`,
    desc: `interactive-${project.id}-desc`,
    newTab: `interactive-${project.id}-newtab`,
  };
  const body = (
    <>
      <div className="flex items-start justify-between gap-3">
        <h2 id={ids.title} className="font-semibold text-neutral-900 dark:text-white leading-snug group-hover:text-accent transition-colors">
          {name}
          {subtitle && <span className="block text-sm font-normal text-muted">{subtitle}</span>}
        </h2>
        {project.live ? (
          <ArrowUpRight size={18} aria-hidden="true" className="shrink-0 text-muted group-hover:text-accent transition-colors" />
        ) : (
          <span className="shrink-0 text-xs font-medium px-2 py-0.5 rounded-full bg-neutral-100 dark:bg-neutral-700 text-muted">
            Coming soon
          </span>
        )}
      </div>
      <p id={ids.desc} className="text-sm text-muted leading-relaxed">{project.description}</p>
    </>
  );
  const card = "rounded-xl border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 p-5 flex flex-col gap-3";

  if (!project.live) return <div className={card}>{body}</div>;
  return (
    <a
      href={project.live}
      target="_blank"
      rel="noopener noreferrer"
      aria-labelledby={`${ids.title} ${ids.newTab}`}
      aria-describedby={ids.desc}
      className={`group ${card} hover:border-accent hover:shadow-sm transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent`}
    >
      {body}
      <span id={ids.newTab} className="sr-only">(opens in a new tab)</span>
    </a>
  );
}
