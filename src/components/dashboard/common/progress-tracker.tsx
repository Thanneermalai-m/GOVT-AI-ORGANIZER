"use client";

import { motion } from "framer-motion";

export function ProgressTracker({ completed, goal }: { completed: number; goal: number }) {
  const pct = goal > 0 ? Math.min((completed / goal) * 100, 100) : 0;

  let message = "Let’s start with your first application.";
  if (pct >= 20 && pct < 60) message = "Good momentum. Keep applying consistently.";
  if (pct >= 60 && pct < 90) message = "You’re close. One more focused push.";
  if (pct >= 90 && pct < 100) message = "Almost there – finish strong.";
  if (pct === 100) message = "Goal achieved. Consider setting a higher target.";

  return (
    <div className="space-y-3">
      <div className="flex items-baseline justify-between">
        <p className="text-sm font-medium text-slate-200">Goal progress</p>
        <p className="text-xs text-slate-400">
          {completed}/{goal} schemes
        </p>
      </div>
      <div className="relative h-4 overflow-hidden rounded-full bg-slate-800/80">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-emerald-400 via-cyan-400 to-sky-400 shadow-[0_0_20px_rgba(34,211,238,0.7)]"
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        />
      </div>
      <p className="text-xs text-slate-300">{message}</p>
    </div>
  );
}

