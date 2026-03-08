"use client";

import Link from "next/link";

const focusAreas = [
  { name: "Education & Scholarships", href: "/#schemes" },
  { name: "Employment & Skills", href: "/#schemes" },
  { name: "Health & Welfare", href: "/#schemes" },
];

const quickLinks = [
  { name: "All schemes", href: "/#schemes" },
  { name: "Recently added", href: "/#updates" },
  { name: "AI recommendations", href: "/#ai" },
];

export function Footer() {
  return (
    <footer className="border-t border-slate-800/70 bg-slate-950/90">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500 to-sky-600 text-lg font-bold text-white">
                G
              </span>
              <span className="text-lg font-semibold text-slate-50">
                GovGuide <span className="text-cyan-400">AI</span>
              </span>
            </div>
            <p className="mt-3 max-w-xs text-sm text-slate-400">
              Discover the right government scheme for your goals. Verified official links only.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Focus areas
            </h3>
            <ul className="mt-3 space-y-2">
              {focusAreas.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-sm text-slate-300 hover:text-cyan-400"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Quick links
            </h3>
            <ul className="mt-3 space-y-2">
              {quickLinks.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-sm text-slate-300 hover:text-cyan-400"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Updates
            </h3>
            <p className="mt-3 text-sm text-slate-400">
              New schemes are added regularly. Check the Updates section for recently added schemes and enable notifications to stay informed.
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-800/60 pt-8 sm:flex-row">
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} GovGuide AI. For citizens, students & professionals.
          </p>
          <p className="text-xs text-emerald-400/90">
            Verified official links only
          </p>
        </div>
      </div>
    </footer>
  );
}
