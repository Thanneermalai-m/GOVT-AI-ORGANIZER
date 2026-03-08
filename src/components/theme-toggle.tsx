"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="inline-flex items-center gap-1 rounded-full border border-slate-700/70 bg-slate-900/70 px-3 py-1.5 text-[11px] font-medium text-slate-100 shadow-[0_10px_30px_rgba(15,23,42,0.9)] transition hover:border-cyan-400/60 hover:text-cyan-100"
      aria-label="Toggle dark mode"
    >
      <span
        className={`h-2 w-2 rounded-full shadow-[0_0_0_3px_rgba(56,189,248,0.4)] ${
          isDark ? "bg-cyan-400" : "bg-amber-300"
        }`}
      />
      <span>{isDark ? "Dark" : "Light"} mode</span>
    </button>
  );
}

