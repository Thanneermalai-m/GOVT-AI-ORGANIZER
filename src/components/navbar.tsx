"use client";

import Link from "next/link";
import { useState } from "react";
import { ThemeToggle } from "./theme-toggle";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/#schemes", label: "Schemes" },
  { href: "/#updates", label: "Updates" },
  { href: "/#ai", label: "AI Recommend" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [portalOpen, setPortalOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 border-b border-slate-800/60 bg-slate-950/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-2 text-slate-50 hover:text-cyan-200"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500 to-sky-600 text-lg font-bold text-white shadow-lg shadow-cyan-500/25">
            G
          </span>
          <span className="text-lg font-semibold tracking-tight">
            GovGuide <span className="text-cyan-400">AI</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-slate-300 transition hover:bg-slate-800/60 hover:text-slate-50"
            >
              {item.label}
            </Link>
          ))}

          <div className="relative ml-2">
            <button
              type="button"
              onClick={() => setPortalOpen((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-slate-300 transition hover:bg-slate-800/60 hover:text-slate-50"
            >
              <span>Portal</span>
              <svg
                className="h-4 w-4"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M6 8L10 12L14 8"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            {portalOpen && (
              <div className="absolute right-0 mt-2 w-40 rounded-xl border border-slate-800 bg-slate-950/95 p-1 text-sm shadow-xl">
                <Link
                  href="/login/student"
                  className="block rounded-lg px-3 py-2 text-slate-200 hover:bg-slate-800/80"
                  onClick={() => setPortalOpen(false)}
                >
                  Student Portal
                </Link>
                <Link
                  href="/login/citizen"
                  className="block rounded-lg px-3 py-2 text-slate-200 hover:bg-slate-800/80"
                  onClick={() => setPortalOpen(false)}
                >
                  Citizen Portal
                </Link>
              </div>
            )}
          </div>
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <div className="hidden items-center gap-2 md:flex">
            <Link
              href="/login"
              className="rounded-xl border border-slate-700/80 bg-slate-900/60 px-3 py-1.5 text-sm font-medium text-slate-200 hover:border-slate-500 hover:bg-slate-800/80"
            >
              Login
            </Link>
            <Link
              href="/signup"
              className="rounded-xl bg-cyan-500 px-3.5 py-1.5 text-sm font-semibold text-slate-950 shadow-[0_10px_40px_rgba(34,211,238,0.6)] hover:bg-cyan-400"
            >
              Signup
            </Link>
          </div>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-700/80 bg-slate-900/60 text-slate-300 hover:bg-slate-800 md:hidden"
            aria-label="Toggle menu"
          >
            {open ? (
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-slate-800/60 bg-slate-950/95 px-4 py-3 backdrop-blur-xl md:hidden">
          <nav className="flex flex-col gap-0.5">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-300 hover:bg-slate-800/60 hover:text-slate-50"
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-2 rounded-xl border border-slate-800/80 bg-slate-900/80 p-2">
              <p className="px-2 pb-1 text-xs font-medium text-slate-400">Portal</p>
              <Link
                href="/login/student"
                onClick={() => setOpen(false)}
                className="block rounded-lg px-3 py-2 text-sm font-medium text-slate-200 hover:bg-slate-800/80"
              >
                Student Portal
              </Link>
              <Link
                href="/login/citizen"
                onClick={() => setOpen(false)}
                className="mt-1 block rounded-lg px-3 py-2 text-sm font-medium text-slate-200 hover:bg-slate-800/80"
              >
                Citizen Portal
              </Link>
            </div>
            <div className="mt-3 flex gap-2">
              <Link
                href="/login"
                onClick={() => setOpen(false)}
                className="flex-1 rounded-lg border border-slate-700/80 bg-slate-900/60 px-3 py-2.5 text-center text-sm font-medium text-slate-200 hover:border-slate-500 hover:bg-slate-800/80"
              >
                Login
              </Link>
              <Link
                href="/signup"
                onClick={() => setOpen(false)}
                className="flex-1 rounded-lg bg-cyan-500 px-3 py-2.5 text-center text-sm font-semibold text-slate-950 shadow-[0_10px_40px_rgba(34,211,238,0.6)] hover:bg-cyan-400"
              >
                Signup
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

