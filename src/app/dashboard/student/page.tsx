import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { SchemesBarChart } from "@/components/dashboard/common/schemes-bar-chart";
import { ProgressTracker } from "@/components/dashboard/common/progress-tracker";
import { schemes } from "@/data/schemes";

export default async function StudentDashboardPage() {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    redirect("/login?callbackUrl=/dashboard/student");
  }
  const role = (session.user as any).role;
  if (role !== "student") {
    redirect("/dashboard/citizen");
  }

  const educationSchemes = schemes.filter((s) =>
    ["Education", "Scholarships", "Government Jobs", "Skill Development"].includes(s.category)
  );

  const trending = [...educationSchemes]
    .sort((a, b) => b.popularityScore - a.popularityScore)
    .slice(0, 5);

  const deadlines = [...educationSchemes]
    .filter((s) => s.deadline)
    // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
    .sort((a, b) => new Date(a.deadline!).getTime() - new Date(b.deadline!).getTime())
    .slice(0, 5);

  return (
    <DashboardShell role="student">
      <div className="grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,1.3fr)]">
        <section className="space-y-5">
          <header className="flex items-center justify-between gap-3">
            <div>
              <h1 className="text-lg font-semibold text-slate-50 sm:text-xl">
                🎯 Your scholarship & exam cockpit
              </h1>
              <p className="mt-1 text-xs text-slate-400">
                Track recommended scholarships, upcoming exams, and saved opportunities in one premium dashboard.
              </p>
            </div>
          </header>

          <div className="grid gap-4 md:grid-cols-3">
            <Card title="AI recommended schemes" value="Personalised" helper="Based on your profile & goals" />
            <Card title="Eligible schemes" value="Auto-filtered" helper="Fast eligibility checks" />
            <Card title="Saved schemes" value="Bookmark & compare" helper="Shortlist your best options" />
          </div>

          <div className="grid gap-4 md:grid-cols-[minmax(0,1.7fr)_minmax(0,1.3fr)]">
            <div className="space-y-4 rounded-2xl border border-slate-800/80 bg-slate-950/80 p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
                Application momentum
              </p>
              <ProgressTracker completed={0} goal={5} />
            </div>
            <div className="space-y-4 rounded-2xl border border-slate-800/80 bg-slate-950/80 p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
                Scheme status overview
              </p>
              <SchemesBarChart applied={2} approved={1} pending={3} />
            </div>
          </div>

          <section className="space-y-3 rounded-2xl border border-slate-800/80 bg-slate-950/80 p-4">
            <header className="flex items-center justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
                  Deadline tracker
                </p>
                <p className="text-sm text-slate-300">
                  Scholarships and exams closing soon.
                </p>
              </div>
            </header>
            <div className="divide-y divide-slate-800/80 text-xs">
              {deadlines.length === 0 && (
                <p className="py-3 text-slate-400">
                  No dated deadlines in the sample dataset yet – you can still use bookmarks and reminders per scheme.
                </p>
              )}
              {deadlines.map((s) => (
                <div key={s.id} className="flex items-center justify-between gap-3 py-2.5">
                  <div>
                    <p className="font-medium text-slate-100">{s.name}</p>
                    <p className="mt-0.5 text-[11px] text-slate-400">{s.category}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[11px] font-semibold text-amber-300">
                      Closes soon
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </section>

        <aside className="space-y-4">
          <section className="space-y-3 rounded-2xl border border-slate-800/80 bg-slate-950/80 p-4">
            <header>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
                Trending schemes
              </p>
              <p className="mt-1 text-xs text-slate-300">
                Popular with students on the platform.
              </p>
            </header>
            <div className="space-y-2 text-xs">
              {trending.map((s) => (
                <div
                  key={s.id}
                  className="flex items-start justify-between gap-3 rounded-xl border border-slate-800/80 bg-slate-900/60 px-3 py-2.5"
                >
                  <div>
                    <p className="line-clamp-2 text-[13px] font-medium text-slate-100">
                      {s.name}
                    </p>
                    <p className="mt-0.5 text-[11px] text-slate-400">{s.category}</p>
                  </div>
                  <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">
                    {s.popularityScore}
                  </span>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-3 rounded-2xl border border-slate-800/80 bg-slate-950/80 p-4 text-xs">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
              AI assistant tips
            </p>
            <ul className="space-y-1.5 text-slate-300">
              <li>
                Try:{" "}
                <span className="font-mono text-[11px] text-cyan-300">
                  I want scholarship for studying engineering in Tamil Nadu
                </span>
              </li>
              <li>
                Ask:{" "}
                <span className="font-mono text-[11px] text-cyan-300">
                  Compare NSP vs State scholarship for my income
                </span>
              </li>
              <li>
                Or:{" "}
                <span className="font-mono text-[11px] text-cyan-300">
                  What documents do I need for NSP?
                </span>
              </li>
            </ul>
          </section>
        </aside>
      </div>
    </DashboardShell>
  );
}

function Card({
  title,
  value,
  helper,
}: {
  title: string;
  value: string;
  helper: string;
}) {
  return (
    <div className="space-y-1.5 rounded-2xl border border-slate-800/80 bg-slate-950/80 p-4">
      <p className="text-xs font-medium text-slate-400">{title}</p>
      <p className="text-sm font-semibold text-slate-50">{value}</p>
      <p className="text-[11px] text-slate-500">{helper}</p>
    </div>
  );
}

