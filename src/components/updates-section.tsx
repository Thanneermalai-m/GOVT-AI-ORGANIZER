"use client";

import { motion } from "framer-motion";
import { schemes, type Scheme } from "../data/schemes";

const RECENT_LIMIT = 8;

function formatDate(iso: string) {
  try {
    const d = new Date(iso);
    return d.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  } catch {
    return iso;
  }
}

export function UpdatesSection() {
  const recentlyAdded = [...schemes]
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    )
    .slice(0, RECENT_LIMIT);

  return (
    <section
      id="updates"
      className="scroll-mt-24 rounded-3xl border border-slate-800/70 bg-slate-900/50 p-6 backdrop-blur-xl sm:p-8"
    >
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="inline-flex items-center gap-1.5 rounded-full border border-cyan-500/40 bg-cyan-500/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-cyan-300">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-pulse" />
            What&apos;s New
          </p>
          <h2 className="mt-3 text-xl font-semibold text-slate-50 sm:text-2xl">
            Recently added schemes
          </h2>
          <p className="mt-1 max-w-xl text-sm text-slate-300">
            Newly listed government schemes and portals. Updated regularly.
          </p>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {recentlyAdded.map((scheme, i) => (
          <SchemeCard key={scheme.id} scheme={scheme} index={i} />
        ))}
      </div>
    </section>
  );
}

function SchemeCard({ scheme, index }: { scheme: Scheme; index: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-20px" }}
      transition={{ duration: 0.25, delay: index * 0.04 }}
      className="group flex flex-col rounded-2xl border border-slate-800/80 bg-slate-900/70 p-4 shadow-lg ring-1 ring-white/5 transition hover:border-cyan-500/30 hover:ring-cyan-500/20"
    >
      <div className="flex flex-1 flex-col">
        <span className="text-[10px] font-medium uppercase tracking-wider text-cyan-400/90">
          Added {formatDate(scheme.createdAt)}
        </span>
        <h3 className="mt-2 text-sm font-semibold text-slate-50 line-clamp-2 group-hover:text-cyan-100">
          {scheme.name}
        </h3>
        <p className="mt-1.5 line-clamp-2 text-xs text-slate-300">
          {scheme.description}
        </p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          <span className="rounded-full bg-slate-800/80 px-2 py-0.5 text-[10px] text-slate-300">
            {scheme.category}
          </span>
          {scheme.section !== "Other" && (
            <span className="rounded-full bg-cyan-500/15 px-2 py-0.5 text-[10px] text-cyan-200">
              {scheme.section}
            </span>
          )}
        </div>
      </div>
      <a
        href={scheme.officialUrl}
        target="_blank"
        rel="noreferrer"
        className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-400 hover:text-cyan-300"
      >
        Open portal
        <span aria-hidden>↗</span>
      </a>
    </motion.article>
  );
}
