"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { UserRole } from "@/lib/role-session";
import { Home, Sparkles, Bookmark, LineChart } from "lucide-react";

const navItems = [
  { href: "/dashboard/citizen", label: "Citizen dashboard", icon: Home, role: "citizen" },
  { href: "/dashboard/student", label: "Student dashboard", icon: Home, role: "student" },
  { href: "/#ai", label: "AI recommendations", icon: Sparkles, role: "both" },
  { href: "/#schemes", label: "Scheme directory", icon: LineChart, role: "both" },
  { href: "/dashboard/citizen#saved", label: "Saved schemes", icon: Bookmark, role: "both" },
] as const;

export function Sidebar({ role }: { role: UserRole }) {
  const pathname = usePathname();

  return (
    <aside className="hidden w-64 shrink-0 border-r border-slate-800/80 bg-slate-950/95 px-4 py-5 lg:block">
      <div className="mb-6 px-1 text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
        {role === "citizen" ? "Citizen workspace" : "Student workspace"}
      </div>
      <nav className="space-y-1.5">
        {navItems
          .filter((item) => item.role === role || item.role === "both")
          .map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-2 rounded-xl px-3 py-2 text-sm transition ${
                  active
                    ? "bg-slate-800 text-slate-50"
                    : "text-slate-300 hover:bg-slate-900 hover:text-slate-50"
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{item.label}</span>
              </Link>
            );
          })}
      </nav>
    </aside>
  );
}

