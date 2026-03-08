"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Scheme,
  schemes,
  allCategories,
  allStates,
  EligibilitySegment,
} from "../data/schemes";

type SortOption = "featured" | "deadline" | "recent";
type SectionFilter =
  | "all"
  | "Education & Scholarships"
  | "Employment & Skills"
  | "Health & Welfare";

const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

function matchesSearch(scheme: Scheme, query: string) {
  if (!query.trim()) return true;
  const q = query.toLowerCase();
  return (
    scheme.name.toLowerCase().includes(q) ||
    scheme.description.toLowerCase().includes(q) ||
    scheme.category.toLowerCase().includes(q) ||
    scheme.tags.some((t) => t.toLowerCase().includes(q))
  );
}

function filterSchemes(
  list: Scheme[],
  options: {
    section: SectionFilter;
    category: string | "all";
    state: string | "all";
    eligibility: EligibilitySegment | "all";
    minPopularity: number;
    onlyClosingSoon: boolean;
    search: string;
    startingLetter: string | "all";
  }
) {
  const now = new Date();
  return list.filter((scheme) => {
    if (options.section !== "all" && scheme.section !== options.section) {
      return false;
    }
    if (!matchesSearch(scheme, options.search)) return false;
    if (options.category !== "all" && scheme.category !== options.category) {
      return false;
    }
    if (options.state !== "all" && scheme.state !== options.state) {
      return false;
    }
    if (
      options.eligibility !== "all" &&
      !scheme.eligibilitySegments.includes(options.eligibility)
    ) {
      return false;
    }
    if (scheme.popularityScore < options.minPopularity) return false;

    if (options.onlyClosingSoon && scheme.deadline) {
      const deadlineDate = new Date(scheme.deadline);
      const diffDays = (deadlineDate.getTime() - now.getTime()) / 86400000;
      if (diffDays < 0 || diffDays > 30) return false;
    } else if (options.onlyClosingSoon && !scheme.deadline) {
      return false;
    }

    if (
      options.startingLetter !== "all" &&
      !scheme.name.toUpperCase().startsWith(options.startingLetter)
    ) {
      return false;
    }

    return true;
  });
}

function sortSchemes(list: Scheme[], sort: SortOption) {
  const copy = [...list];
  if (sort === "featured") {
    return copy.sort((a, b) => b.popularityScore - a.popularityScore);
  }
  if (sort === "recent") {
    return copy.sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }
  // deadline
  return copy.sort((a, b) => {
    if (!a.deadline) return 1;
    if (!b.deadline) return -1;
    return (
      new Date(a.deadline).getTime() - new Date(b.deadline).getTime()
    );
  });
}

function getDeadlineMeta(deadline?: string) {
  if (!deadline) return { label: "Open", tone: "soft" as const };
  const now = new Date();
  const d = new Date(deadline);
  const diffDays = Math.round(
    (d.getTime() - now.getTime()) / 86400000
  );
  if (diffDays < 0) return { label: "Closed", tone: "danger" as const };
  if (diffDays === 0) return { label: "Closes today", tone: "danger" as const };
  if (diffDays <= 7)
    return { label: `Closing in ${diffDays} days`, tone: "danger" as const };
  if (diffDays <= 30)
    return { label: `Closing in ${diffDays} days`, tone: "warn" as const };
  return { label: `Closes in ${diffDays} days`, tone: "soft" as const };
}

export function DirectoryShell() {
  const [search, setSearch] = useState("");
  const [section, setSection] = useState<SectionFilter>("all");
  const [category, setCategory] = useState<string | "all">("all");
  const [state, setState] = useState<string | "all">("all");
  const [eligibility, setEligibility] =
    useState<EligibilitySegment | "all">("all");
  const [minPopularity, setMinPopularity] = useState(0);
  const [onlyClosingSoon, setOnlyClosingSoon] = useState(false);
  const [sort, setSort] = useState<SortOption>("featured");
  const [startingLetter, setStartingLetter] = useState<string | "all">("all");
  const [selectedScheme, setSelectedScheme] = useState<Scheme | null>(null);

  const filtered = useMemo(
    () =>
      sortSchemes(
        filterSchemes(schemes, {
          section,
          category,
          state,
          eligibility,
          minPopularity,
          onlyClosingSoon,
          search,
          startingLetter,
        }),
        sort
      ),
    [
      category,
      section,
      state,
      eligibility,
      minPopularity,
      onlyClosingSoon,
      search,
      sort,
      startingLetter,
    ]
  );

  return (
    <div className="flex w-full flex-1 flex-col gap-6 lg:flex-row">
      {/* Filters */}
      <aside className="w-full space-y-4 rounded-3xl border border-slate-800/70 bg-slate-900/60 p-4 shadow-[0_18px_60px_rgba(15,23,42,0.85)] backdrop-blur-xl lg:max-w-xs lg:p-5">
        <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">
          Smart Filters
        </h2>

        <div className="flex flex-wrap gap-2 text-xs">
          {[
            { id: "all" as SectionFilter, label: "All focus areas" },
            {
              id: "Education & Scholarships" as SectionFilter,
              label: "Education & Scholarships",
            },
            {
              id: "Employment & Skills" as SectionFilter,
              label: "Employment & Skills",
            },
            {
              id: "Health & Welfare" as SectionFilter,
              label: "Health & Welfare",
            },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSection(item.id)}
              className={`rounded-full px-3 py-1 text-[11px] font-medium transition ${
                section === item.id
                  ? "bg-cyan-400 text-slate-950 shadow-[0_10px_30px_rgba(34,211,238,0.6)]"
                  : "bg-slate-900/80 text-slate-200 hover:bg-slate-800/80"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="space-y-3">
          <label className="space-y-1 text-xs text-slate-300">
            <div>Keyword search</div>
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search schemes, portals, benefits…"
              className="w-full rounded-2xl border border-slate-700/70 bg-slate-900/80 px-3 py-2 text-sm text-slate-50 outline-none ring-0 placeholder:text-slate-500 focus:border-cyan-400/60 focus:ring-2 focus:ring-cyan-400/40"
            />
          </label>

          <label className="space-y-1 text-xs text-slate-300">
            <div>Category</div>
            <select
              value={category}
              onChange={(e) =>
                setCategory(e.target.value as typeof category)
              }
              className="w-full rounded-2xl border border-slate-700/70 bg-slate-900/80 px-3 py-2 text-sm text-slate-50 outline-none focus:border-cyan-400/60 focus:ring-2 focus:ring-cyan-400/40"
            >
              <option value="all">All categories</option>
              {allCategories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </label>

          <label className="space-y-1 text-xs text-slate-300">
            <div>State</div>
            <select
              value={state}
              onChange={(e) => setState(e.target.value as typeof state)}
              className="w-full rounded-2xl border border-slate-700/70 bg-slate-900/80 px-3 py-2 text-sm text-slate-50 outline-none focus:border-cyan-400/60 focus:ring-2 focus:ring-cyan-400/40"
            >
              <option value="all">All India / Pan-India</option>
              {allStates.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </label>

          <label className="space-y-1 text-xs text-slate-300">
            <div>Eligibility</div>
            <select
              value={eligibility}
              onChange={(e) =>
                setEligibility(
                  e.target.value === "all"
                    ? "all"
                    : (e.target.value as EligibilitySegment)
                )
              }
              className="w-full rounded-2xl border border-slate-700/70 bg-slate-900/80 px-3 py-2 text-sm text-slate-50 outline-none focus:border-cyan-400/60 focus:ring-2 focus:ring-cyan-400/40"
            >
              <option value="all">Anyone</option>
              <option value="student">Student</option>
              <option value="farmer">Farmer</option>
              <option value="woman">Woman</option>
              <option value="senior_citizen">Senior Citizen</option>
              <option value="entrepreneur">Entrepreneur</option>
              <option value="startup">Startup</option>
              <option value="minority">Minority</option>
            </select>
          </label>

          <label className="space-y-1 text-xs text-slate-300">
            <div className="flex items-center justify-between">
              <span>Popularity</span>
              <span className="text-[10px] text-slate-400">
                {minPopularity}+ score
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={100}
              step={10}
              value={minPopularity}
              onChange={(e) => setMinPopularity(Number(e.target.value))}
              className="w-full accent-cyan-400"
            />
          </label>

          <label className="flex cursor-pointer items-center gap-2 text-xs text-slate-300">
            <input
              type="checkbox"
              checked={onlyClosingSoon}
              onChange={(e) => setOnlyClosingSoon(e.target.checked)}
              className="h-3.5 w-3.5 rounded border-slate-600 bg-slate-900 text-cyan-400"
            />
            <span>
              Show only{" "}
              <span className="font-semibold text-amber-300">
                closing soon
              </span>{" "}
              schemes
            </span>
          </label>
        </div>

        <div className="pt-3 text-xs text-slate-400">
          <div className="mb-1 font-semibold text-slate-300">
            Directory stats
          </div>
          <div className="flex items-center justify-between">
            <span>Total schemes</span>
            <span className="font-mono text-slate-200">
              {schemes.length}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span>Currently visible</span>
            <span className="font-mono text-emerald-300">
              {filtered.length}
            </span>
          </div>
        </div>
      </aside>

      {/* Directory + A-Z */}
      <section className="flex-1 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-slate-800/70 bg-slate-900/60 p-3 backdrop-blur-xl">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <button
              onClick={() => setStartingLetter("all")}
              className={`rounded-full px-2.5 py-1 font-medium transition ${
                startingLetter === "all"
                  ? "bg-cyan-400 text-slate-950 shadow-[0_0_0_1px_rgba(8,47,73,0.7)]"
                  : "bg-slate-900/80 text-slate-200 hover:bg-slate-800/80"
              }`}
            >
              All
            </button>
            {alphabet.map((letter) => (
              <button
                key={letter}
                onClick={() =>
                  setStartingLetter(
                    startingLetter === letter ? "all" : letter
                  )
                }
                className={`rounded-full px-2.5 py-1 text-[11px] font-medium transition ${
                  startingLetter === letter
                    ? "bg-slate-100 text-slate-900"
                    : "bg-slate-900/70 text-slate-300 hover:bg-slate-800/80"
                }`}
              >
                {letter}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-300">
            <span className="hidden text-[11px] uppercase tracking-[0.18em] text-slate-500 sm:inline">
              Sort
            </span>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortOption)}
              className="rounded-full border border-slate-700/80 bg-slate-900/80 px-3 py-1.5 text-xs text-slate-50 outline-none focus:border-cyan-400/60 focus:ring-2 focus:ring-cyan-400/40"
            >
              <option value="featured">Featured · Popular first</option>
              <option value="deadline">Closing soon</option>
              <option value="recent">Recently added</option>
            </select>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          <AnimatePresence>
            {filtered.map((scheme) => {
              const deadlineMeta = getDeadlineMeta(scheme.deadline);
              return (
                <motion.article
                  key={scheme.id}
                  layout
                  initial={{ opacity: 0, y: 10, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.97 }}
                  transition={{ duration: 0.18, ease: "easeOut" }}
                  className="group flex flex-col justify-between rounded-3xl border border-slate-800/80 bg-slate-900/70 p-4 shadow-[0_16px_48px_rgba(15,23,42,0.9)] ring-1 ring-white/5 backdrop-blur-2xl"
                >
                  <div className="space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-sm font-semibold text-slate-50">
                        {scheme.name}
                      </h3>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.16em] ${
                          deadlineMeta.tone === "danger"
                            ? "bg-rose-500/15 text-rose-300 ring-1 ring-rose-500/30"
                            : deadlineMeta.tone === "warn"
                            ? "bg-amber-400/10 text-amber-200 ring-1 ring-amber-400/30"
                            : "bg-emerald-400/10 text-emerald-200 ring-1 ring-emerald-400/30"
                        }`}
                      >
                        {deadlineMeta.label}
                      </span>
                    </div>
                    <p className="line-clamp-3 text-xs text-slate-300">
                      {scheme.description}
                    </p>
                  </div>

                  <div className="mt-3 flex flex-wrap items-center gap-1.5 text-[11px] text-slate-300">
                    <span className="rounded-full bg-slate-800/70 px-2 py-0.5 text-[10px] uppercase tracking-[0.18em] text-slate-300">
                      {scheme.category}
                    </span>
                    {scheme.state && (
                      <span className="rounded-full bg-sky-500/10 px-2 py-0.5 text-[10px] text-sky-200 ring-1 ring-sky-500/30">
                        {scheme.state}
                      </span>
                    )}
                    <span className="rounded-full bg-slate-800/80 px-2 py-0.5 text-[10px] text-slate-300">
                      Popularity · {scheme.popularityScore}
                    </span>
                  </div>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {scheme.tags.slice(0, 4).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-slate-900/80 px-2 py-0.5 text-[10px] text-slate-300 ring-1 ring-slate-700/60"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-3 pt-3 text-xs">
                    <a
                      href={scheme.officialUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-cyan-400 px-3 py-1.5 text-xs font-semibold text-slate-950 shadow-[0_12px_30px_rgba(34,211,238,0.5)] transition hover:bg-cyan-300 hover:shadow-[0_14px_40px_rgba(34,211,238,0.65)]"
                    >
                      Open official portal
                      <span aria-hidden>↗</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setSelectedScheme(scheme)}
                      className="inline-flex items-center gap-1 rounded-full border border-slate-700/80 bg-slate-900/80 px-3 py-1.5 text-[11px] text-slate-200 transition hover:border-cyan-400/60 hover:text-cyan-200"
                    >
                      View details
                    </button>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </div>

        {filtered.length === 0 && (
          <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-slate-700/80 bg-slate-900/40 px-6 py-10 text-center text-sm text-slate-300">
            <p className="font-medium text-slate-100">
              No schemes match your filters.
            </p>
            <p className="mt-1 max-w-md text-xs text-slate-400">
              Try clearing some filters or broadening your search keywords. New
              schemes and portals can be added to the dataset over time.
            </p>
          </div>
        )}
        <AnimatePresence>
          {selectedScheme && (
            <motion.div
              key={selectedScheme.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 flex items-center justify-center bg-slate-950/70 px-4 py-8 backdrop-blur-xl"
            >
              <motion.div
                initial={{ y: 20, scale: 0.96, opacity: 0 }}
                animate={{ y: 0, scale: 1, opacity: 1 }}
                exit={{ y: 10, scale: 0.97, opacity: 0 }}
                transition={{ duration: 0.18, ease: "easeOut" }}
                className="relative max-h-[90vh] w-full max-w-2xl overflow-hidden rounded-3xl border border-slate-700/70 bg-slate-900/95 p-5 text-sm text-slate-100 shadow-[0_24px_80px_rgba(15,23,42,0.95)]"
              >
                <button
                  type="button"
                  onClick={() => setSelectedScheme(null)}
                  className="absolute right-4 top-4 rounded-full border border-slate-700/80 bg-slate-900/80 px-2 py-1 text-[11px] text-slate-300 hover:border-cyan-400/60 hover:text-cyan-100"
                >
                  Close
                </button>
                <div className="mb-3 flex flex-wrap items-center gap-2 pr-12">
                  <h3 className="text-base font-semibold text-slate-50">
                    {selectedScheme.name}
                  </h3>
                  <span className="rounded-full bg-slate-800/80 px-2 py-0.5 text-[10px] uppercase tracking-[0.18em] text-slate-300">
                    {selectedScheme.category}
                  </span>
                  {selectedScheme.section !== "Other" && (
                    <span className="rounded-full bg-cyan-500/15 px-2 py-0.5 text-[10px] text-cyan-200">
                      {selectedScheme.section}
                    </span>
                  )}
                </div>
                <div className="custom-scrollbar max-h-[70vh] space-y-4 overflow-y-auto pr-2 text-xs">
                  <p className="text-slate-200">
                    {selectedScheme.description}
                  </p>
                  <div>
                    <h4 className="mb-1 font-semibold text-slate-100">
                      Eligibility
                    </h4>
                    <p className="text-slate-300">
                      {selectedScheme.eligibility}
                    </p>
                  </div>
                  <div>
                    <h4 className="mb-1 font-semibold text-slate-100">
                      Key benefits
                    </h4>
                    <p className="text-slate-300">
                      {selectedScheme.benefits}
                    </p>
                  </div>
                  <div>
                    <h4 className="mb-1 font-semibold text-slate-100">
                      Application process
                    </h4>
                    <p className="text-slate-300">
                      {selectedScheme.applicationProcess}
                    </p>
                  </div>
                  {selectedScheme.requiredDocuments.length > 0 && (
                    <div>
                      <h4 className="mb-1 font-semibold text-slate-100">
                        Required documents
                      </h4>
                      <ul className="list-inside list-disc space-y-0.5 text-slate-300">
                        {selectedScheme.requiredDocuments.map((doc) => (
                          <li key={doc}>{doc}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  <div className="flex flex-wrap gap-1.5">
                    {selectedScheme.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-slate-900/80 px-2 py-0.5 text-[10px] text-slate-300 ring-1 ring-slate-700/60"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="pt-2">
                    <a
                      href={selectedScheme.officialUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-cyan-400 px-3 py-1.5 text-[11px] font-semibold text-slate-950 shadow-[0_14px_40px_rgba(34,211,238,0.7)] hover:bg-cyan-300"
                    >
                      Go to official website
                      <span aria-hidden>↗</span>
                    </a>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </div>
  );
}

