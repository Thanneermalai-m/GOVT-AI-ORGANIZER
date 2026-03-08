"use client";

import type { UserRole } from "@/lib/role-session";
import { ThemeToggle } from "../theme-toggle";

const roleAccentText: Record<UserRole, string> = {
  citizen: "text-cyan-300",
  student: "text-violet-300",
};

export function Topbar({ role }: { role: UserRole }) {
  return (
    <div className="sticky top-0 z-20 border-b border-slate-800/80 bg-slate-950/95 px-4 py-3 backdrop-blur-xl lg:px-8">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-slate-500">
            Dashboard
          </p>
          <p className="mt-0.5 text-sm font-semibold text-slate-100">
            {role === "citizen" ? (
              <>
                Citizen <span className={roleAccentText[role]}>schemes overview</span>
              </>
            ) : (
              <>
                Student <span className={roleAccentText[role]}>scholarships & exams</span>
              </>
            )}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <ThemeToggle />
        </div>
      </div>
    </div>
  );
}

