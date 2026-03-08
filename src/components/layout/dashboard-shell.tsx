"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import type { UserRole } from "@/lib/role-session";
import { Sidebar } from "./sidebar";
import { Topbar } from "./topbar";

const roleAccent: Record<UserRole, string> = {
  citizen: "from-cyan-500/70 via-emerald-400/60 to-sky-500/60",
  student: "from-violet-500/70 via-fuchsia-400/60 to-sky-400/60",
};

export function DashboardShell({
  role,
  children,
}: {
  role: UserRole;
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-50">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_top,rgba(8,47,73,0.3),transparent_55%)]" />
      <div className="relative flex min-h-screen">
        <Sidebar role={role} />
        <main className="flex-1">
          <Topbar role={role} />
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="mx-auto flex max-w-6xl flex-col gap-6 px-4 pb-12 pt-6 lg:px-8"
          >
            <div className="rounded-3xl border border-slate-800/80 bg-slate-950/80 p-[1px] shadow-[0_24px_70px_rgba(15,23,42,0.9)] backdrop-blur-xl">
              <div
                className={`rounded-[1.4rem] bg-gradient-to-br ${roleAccent[role]} p-0.5`}
              >
                <div className="rounded-[1.25rem] bg-slate-950/95 p-5 sm:p-6 lg:p-7">
                  {children}
                </div>
              </div>
            </div>
          </motion.div>
        </main>
      </div>
    </div>
  );
}

