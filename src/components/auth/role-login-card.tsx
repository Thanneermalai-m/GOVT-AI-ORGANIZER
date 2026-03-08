"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { setClientRole, type UserRole } from "@/lib/role-session";

const roleCopy: Record<
  UserRole,
  { title: string; subtitle: string; gradient: string }
> = {
  citizen: {
    title: "Citizen Portal",
    subtitle:
      "Explore income support, welfare, housing, health and core citizen schemes personalised to your profile.",
    gradient: "from-cyan-500/80 via-emerald-400/80 to-sky-500/80",
  },
  student: {
    title: "Student Portal",
    subtitle:
      "Discover scholarships, exams, internships, and education loans aligned with your study path.",
    gradient: "from-violet-500/80 via-fuchsia-400/80 to-sky-400/80",
  },
};

export function RoleLoginCard({ role }: { role: UserRole }) {
  const router = useRouter();
  const copy = roleCopy[role];

  const handleContinue = () => {
    setClientRole(role);
    router.push(`/dashboard/${role}`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.35 }}
      className="w-full max-w-md"
    >
      <div className="relative overflow-hidden rounded-3xl border border-slate-800/80 bg-slate-950/80 shadow-[0_24px_80px_rgba(15,23,42,0.95)] backdrop-blur-2xl">
        <div
          className={`pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-br ${copy.gradient} opacity-60 blur-3xl`}
        />
        <div className="relative space-y-6 px-7 pb-7 pt-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-slate-900/80 px-3 py-1 text-[11px] font-medium text-slate-200">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.8)]" />
            Secure role-based workspace
          </div>
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl">
              {copy.title}
            </h1>
            <p className="mt-2 text-sm text-slate-300">{copy.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={handleContinue}
            className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-950 shadow-[0_16px_50px_rgba(148,163,184,0.55)] transition hover:bg-white"
          >
            Continue to dashboard
          </button>
          <p className="text-[11px] leading-relaxed text-slate-400">
            We remember your role on this device to personalise recommendations, goals, and saved
            schemes. This prototype does not store any sensitive personal identifiers.
          </p>
        </div>
      </div>
    </motion.div>
  );
}

