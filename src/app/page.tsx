import { Suspense } from "react";
import Link from "next/link";
import { DirectoryShell } from "../components/directory-shell";
import { AIRecommender } from "../components/ai-recommender";
import { UpdatesSection } from "../components/updates-section";
import { Footer } from "../components/footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-slate-50">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-slate-800/50">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-20%,rgba(34,211,238,0.12),transparent)]" />
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="mx-auto max-w-3xl text-center">
            <p className="inline-flex items-center gap-2 rounded-full border border-slate-700/80 bg-slate-900/70 px-4 py-1.5 text-xs font-medium text-slate-300 backdrop-blur-sm">
              <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.6)]" />
              Trusted by students, professionals & citizens
            </p>
            <h1 className="mt-6 text-4xl font-bold tracking-tight text-slate-50 sm:text-5xl lg:text-6xl">
              Discover the{" "}
              <span className="bg-gradient-to-r from-teal-300 via-cyan-300 to-sky-400 bg-clip-text text-transparent">
                right government scheme
              </span>{" "}
              for your goals
            </h1>
            <p className="mt-4 text-base text-slate-300 sm:text-lg">
              Browse verified Indian government portals, schemes, and scholarships with
              smart filters and AI-powered goal recommendations.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="#schemes"
                className="inline-flex items-center gap-2 rounded-xl bg-cyan-500 px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-[0_12px_40px_rgba(34,211,238,0.45)] transition hover:bg-cyan-400 hover:shadow-[0_16px_50px_rgba(34,211,238,0.55)]"
              >
                Browse schemes
              </Link>
              <Link
                href="#updates"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-600/80 bg-slate-800/60 px-5 py-2.5 text-sm font-medium text-slate-200 transition hover:border-slate-500 hover:bg-slate-700/60"
              >
                What&apos;s new
              </Link>
              <Link
                href="#ai"
                className="inline-flex items-center gap-2 rounded-xl border border-cyan-500/40 bg-cyan-500/10 px-5 py-2.5 text-sm font-medium text-cyan-200 transition hover:bg-cyan-500/20"
              >
                AI recommendations
              </Link>
            </div>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4 text-xs text-slate-400">
              <span className="flex items-center gap-1.5">
                <svg className="h-4 w-4 text-emerald-400/80" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                Verified official links only
              </span>
              <span className="flex items-center gap-1.5">
                <svg className="h-4 w-4 text-cyan-400/80" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                New schemes · Get notified
              </span>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 pb-16 pt-12 sm:px-6 lg:px-8">
        {/* Updates – Recently added */}
        <section className="mb-16">
          <UpdatesSection />
        </section>

        {/* Schemes directory + AI */}
        <section id="schemes" className="scroll-mt-24">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-semibold text-slate-50 sm:text-3xl">
                Scheme directory
              </h2>
              <p className="mt-1 text-sm text-slate-400">
                Filter by focus area, category, state, and eligibility. Sort by featured, deadline, or recently added.
              </p>
            </div>
          </div>

          <main className="flex flex-1 flex-col gap-6 lg:flex-row">
            <div className="flex-1">
              <Suspense
                fallback={
                  <div className="text-slate-300">Loading directory…</div>
                }
              >
                <DirectoryShell />
              </Suspense>
            </div>
            <div id="ai" className="scroll-mt-24">
              <AIRecommender />
            </div>
          </main>
        </section>
      </div>

      <Footer />
    </div>
  );
}
