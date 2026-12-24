import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { GithubIcon } from "@/components/ui/icons";
import { getInteractives } from "@/data/interactives";
import type { Project } from "@/types";

export const metadata = {
  title: "Interactives",
  description:
    "Interactive explainers and simulators: refill Lake Mead, rebalance the US power grid, balance the federal budget, run reactor accidents and more.",
};

const linkClass =
  "inline-flex items-center gap-1.5 text-sm font-medium hover:text-accent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded";

function InteractiveCard({ project }: { project: Project }) {
  const [name, subtitle] = project.title.split(": ");
  return (
    <div className="rounded-xl border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 p-5 flex flex-col gap-3">
      <div className="flex items-start justify-between gap-3">
        <h2 className="font-semibold text-neutral-900 dark:text-white leading-snug">
          {name}
          {subtitle && <span className="block text-sm font-normal text-muted">{subtitle}</span>}
        </h2>
        {!project.live && (
          <span className="shrink-0 text-xs font-medium px-2 py-0.5 rounded-full bg-neutral-100 dark:bg-neutral-700 text-muted">
            Coming soon
          </span>
        )}
      </div>
      <p className="text-sm text-muted leading-relaxed flex-1">{project.description}</p>
      <div className="flex flex-wrap gap-x-4 gap-y-2 text-neutral-700 dark:text-neutral-300">
        {project.live && (
          <a href={project.live} target="_blank" rel="noopener noreferrer" className={`${linkClass} text-accent`}>
            Open <ArrowUpRight size={16} aria-hidden="true" />
            <span className="sr-only"> {name} (opens in a new tab)</span>
          </a>
        )}
        {project.detail && (
          <Link href={`/projects/${project.id}`} className={linkClass}>
            How it works<span className="sr-only"> for {name}</span>
          </Link>
        )}
        {project.github && (
          <a href={project.github} target="_blank" rel="noopener noreferrer" className={linkClass}>
            <GithubIcon size={15} /> Source<span className="sr-only"> for {name} on GitHub</span>
          </a>
        )}
      </div>
    </div>
  );
}

export default function InteractivesPage() {
  const interactives = getInteractives();

  return (
    <>
      <Navbar />
      <main className="pt-14 min-h-screen">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h1 className="text-3xl font-bold text-neutral-900 dark:text-white mb-2">
            Interactives
          </h1>
          <p className="text-muted mb-10">
            Explainers and simulators you can play with. Each began as a Claude
            artifact and moved into its own public repo.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {interactives.map((p) => (
              <InteractiveCard key={p.id} project={p} />
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
