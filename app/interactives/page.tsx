import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import InteractiveCard from "@/components/interactives/InteractiveCard";
import { getInteractives } from "@/data/interactives";

export const metadata = {
  title: "Interactives",
  description:
    "Interactive explainers and simulators: refill Lake Mead, rebalance the US power grid, balance the federal budget, run reactor accidents and more.",
};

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
