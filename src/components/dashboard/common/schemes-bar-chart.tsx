"use client";

import { motion } from "framer-motion";

export function SchemesBarChart({
  applied,
  approved,
  pending,
}: {
  applied: number;
  approved: number;
  pending: number;
}) {
  const max = Math.max(applied, approved, pending, 1);
  const bars = [
    { label: "Applied", value: applied, color: "from-sky-400 to-cyan-400" },
    { label: "Approved", value: approved, color: "from-emerald-400 to-lime-400" },
    { label: "Pending", value: pending, color: "from-amber-400 to-orange-400" },
  ];

  return (
    <div className="flex h-40 items-end justify-between gap-4">
      {bars.map((bar) => (
        <div key={bar.label} className="flex-1 space-y-1.5 text-center">
          <motion.div
            className="mx-auto flex w-8 items-end justify-center rounded-full bg-slate-900/80"
            initial={{ height: 0 }}
            animate={{ height: `${(bar.value / max) * 100}%` }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <div
              className={`w-full rounded-full bg-gradient-to-t ${bar.color} shadow-[0_0_16px_rgba(56,189,248,0.7)]`}
            />
          </motion.div>
          <p className="text-xs font-medium text-slate-200">{bar.label}</p>
          <p className="text-[11px] text-slate-400">{bar.value}</p>
        </div>
      ))}
    </div>
  );
}

