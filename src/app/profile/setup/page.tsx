"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

type Role = "student" | "citizen";

interface StudentProfile {
  age: string;
  education: string;
  course: string;
  income: string;
  state: string;
  careerGoal: string;
}

interface CitizenProfile {
  age: string;
  occupation: string;
  income: string;
  state: string;
  category: string;
  needs: string[];
}

const needsOptions = ["housing", "farming", "business", "health"] as const;

export default function ProfileSetupPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [role, setRole] = useState<Role>("student");
  const [student, setStudent] = useState<StudentProfile>({
    age: "",
    education: "",
    course: "",
    income: "",
    state: "",
    careerGoal: "",
  });
  const [citizen, setCitizen] = useState<CitizenProfile>({
    age: "",
    occupation: "",
    income: "",
    state: "",
    category: "",
    needs: [],
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const r = searchParams.get("role");
    if (r === "student" || r === "citizen") {
      setRole(r);
    }
  }, [searchParams]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const body =
        role === "student"
          ? { role, studentProfile: student }
          : { role, citizenProfile: citizen };

      const res = await fetch("/api/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setError(data.error ?? "Could not save profile.");
        setLoading(false);
        return;
      }

      router.push(role === "student" ? "/dashboard/student" : "/dashboard/citizen");
    } catch (err) {
      console.error(err);
      setError("Something went wrong. Please try again.");
      setLoading(false);
    }
  };

  const toggleNeed = (value: (typeof needsOptions)[number]) => {
    setCitizen((prev) => {
      const has = prev.needs.includes(value);
      return {
        ...prev,
        needs: has
          ? prev.needs.filter((n) => n !== value)
          : [...prev.needs, value],
      };
    });
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 px-4">
      <div className="relative w-full max-w-2xl overflow-hidden rounded-3xl border border-slate-800/80 bg-slate-950/80 shadow-[0_24px_80px_rgba(15,23,42,0.95)] backdrop-blur-2xl">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-44 bg-[radial-gradient(circle_at_top,_rgba(129,140,248,0.8),_transparent_55%)] opacity-80 blur-3xl" />
        <div className="relative grid gap-8 px-8 pb-8 pt-8 md:grid-cols-[1.1fr,1fr]">
          <div className="space-y-4">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-slate-400">
                Profile setup
              </p>
              <h1 className="mt-1 text-2xl font-semibold tracking-tight text-slate-50">
                Tell us about yourself
              </h1>
              <p className="mt-2 text-sm text-slate-300">
                We&apos;ll use this to personalise <span className="font-medium text-cyan-200">AI recommendations</span>,{" "}
                <span className="font-medium text-cyan-200">eligible schemes</span>, and{" "}
                <span className="font-medium text-cyan-200">deadline alerts</span>.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {role === "student" ? (
                <>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <Field label="Age">
                      <input
                        type="number"
                        min={10}
                        max={80}
                        value={student.age}
                        onChange={(e) =>
                          setStudent((p) => ({ ...p, age: e.target.value }))
                        }
                        className="w-full rounded-xl border border-slate-700/80 bg-slate-900/80 px-3 py-2 text-sm text-slate-50 outline-none focus:border-cyan-400/70 focus:ring-1 focus:ring-cyan-400/60"
                      />
                    </Field>
                    <Field label="State">
                      <input
                        type="text"
                        value={student.state}
                        onChange={(e) =>
                          setStudent((p) => ({ ...p, state: e.target.value }))
                        }
                        placeholder="e.g. Tamil Nadu"
                        className="w-full rounded-xl border border-slate-700/80 bg-slate-900/80 px-3 py-2 text-sm text-slate-50 outline-none focus:border-cyan-400/70 focus:ring-1 focus:ring-cyan-400/60"
                      />
                    </Field>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <Field label="Education level">
                      <input
                        type="text"
                        value={student.education}
                        onChange={(e) =>
                          setStudent((p) => ({ ...p, education: e.target.value }))
                        }
                        placeholder="e.g. B.Tech, Diploma"
                        className="w-full rounded-xl border border-slate-700/80 bg-slate-900/80 px-3 py-2 text-sm text-slate-50 outline-none focus:border-cyan-400/70 focus:ring-1 focus:ring-cyan-400/60"
                      />
                    </Field>
                    <Field label="Course / branch">
                      <input
                        type="text"
                        value={student.course}
                        onChange={(e) =>
                          setStudent((p) => ({ ...p, course: e.target.value }))
                        }
                        placeholder="e.g. Computer Science"
                        className="w-full rounded-xl border border-slate-700/80 bg-slate-900/80 px-3 py-2 text-sm text-slate-50 outline-none focus:border-cyan-400/70 focus:ring-1 focus:ring-cyan-400/60"
                      />
                    </Field>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <Field label="Family annual income (₹)">
                      <input
                        type="number"
                        min={0}
                        value={student.income}
                        onChange={(e) =>
                          setStudent((p) => ({ ...p, income: e.target.value }))
                        }
                        placeholder="e.g. 300000"
                        className="w-full rounded-xl border border-slate-700/80 bg-slate-900/80 px-3 py-2 text-sm text-slate-50 outline-none focus:border-cyan-400/70 focus:ring-1 focus:ring-cyan-400/60"
                      />
                    </Field>
                    <Field label="Career goal">
                      <input
                        type="text"
                        value={student.careerGoal}
                        onChange={(e) =>
                          setStudent((p) => ({ ...p, careerGoal: e.target.value }))
                        }
                        placeholder="e.g. Scholarship for engineering in Tamil Nadu"
                        className="w-full rounded-xl border border-slate-700/80 bg-slate-900/80 px-3 py-2 text-sm text-slate-50 outline-none focus:border-cyan-400/70 focus:ring-1 focus:ring-cyan-400/60"
                      />
                    </Field>
                  </div>
                </>
              ) : (
                <>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <Field label="Age">
                      <input
                        type="number"
                        min={18}
                        max={90}
                        value={citizen.age}
                        onChange={(e) =>
                          setCitizen((p) => ({ ...p, age: e.target.value }))
                        }
                        className="w-full rounded-xl border border-slate-700/80 bg-slate-900/80 px-3 py-2 text-sm text-slate-50 outline-none focus:border-cyan-400/70 focus:ring-1 focus:ring-cyan-400/60"
                      />
                    </Field>
                    <Field label="State">
                      <input
                        type="text"
                        value={citizen.state}
                        onChange={(e) =>
                          setCitizen((p) => ({ ...p, state: e.target.value }))
                        }
                        placeholder="e.g. Tamil Nadu"
                        className="w-full rounded-xl border border-slate-700/80 bg-slate-900/80 px-3 py-2 text-sm text-slate-50 outline-none focus:border-cyan-400/70 focus:ring-1 focus:ring-cyan-400/60"
                      />
                    </Field>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <Field label="Occupation">
                      <input
                        type="text"
                        value={citizen.occupation}
                        onChange={(e) =>
                          setCitizen((p) => ({ ...p, occupation: e.target.value }))
                        }
                        placeholder="e.g. Farmer, Self-employed, Salaried"
                        className="w-full rounded-xl border border-slate-700/80 bg-slate-900/80 px-3 py-2 text-sm text-slate-50 outline-none focus:border-cyan-400/70 focus:ring-1 focus:ring-cyan-400/60"
                      />
                    </Field>
                    <Field label="Category (optional)">
                      <input
                        type="text"
                        value={citizen.category}
                        onChange={(e) =>
                          setCitizen((p) => ({ ...p, category: e.target.value }))
                        }
                        placeholder="e.g. SC/ST/OBC/General"
                        className="w-full rounded-xl border border-slate-700/80 bg-slate-900/80 px-3 py-2 text-sm text-slate-50 outline-none focus:border-cyan-400/70 focus:ring-1 focus:ring-cyan-400/60"
                      />
                    </Field>
                  </div>
                  <Field label="Household annual income (₹)">
                    <input
                      type="number"
                      min={0}
                      value={citizen.income}
                      onChange={(e) =>
                        setCitizen((p) => ({ ...p, income: e.target.value }))
                      }
                      placeholder="e.g. 400000"
                      className="w-full rounded-xl border border-slate-700/80 bg-slate-900/80 px-3 py-2 text-sm text-slate-50 outline-none focus:border-cyan-400/70 focus:ring-1 focus:ring-cyan-400/60"
                    />
                  </Field>
                  <Field label="What do you need help with?">
                    <div className="flex flex-wrap gap-2">
                      {needsOptions.map((n) => {
                        const active = citizen.needs.includes(n);
                        return (
                          <button
                            key={n}
                            type="button"
                            onClick={() => toggleNeed(n)}
                            className={`rounded-full border px-3 py-1.5 text-xs font-medium capitalize transition ${
                              active
                                ? "border-emerald-400/80 bg-emerald-500/10 text-emerald-200 shadow-[0_0_16px_rgba(52,211,153,0.6)]"
                                : "border-slate-700/80 bg-slate-900/80 text-slate-300 hover:border-slate-500"
                            }`}
                          >
                            {n}
                          </button>
                        );
                      })}
                    </div>
                  </Field>
                </>
              )}

              {error && (
                <p className="text-xs font-medium text-rose-400 bg-rose-500/10 border border-rose-500/40 rounded-xl px-3 py-2">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="inline-flex w-full items-center justify-center rounded-2xl bg-slate-50 px-4 py-2.5 text-sm font-semibold text-slate-950 shadow-[0_16px_50px_rgba(148,163,184,0.55)] transition hover:bg-white disabled:opacity-70"
              >
                {loading ? "Saving profile..." : "Save profile and continue"}
              </button>
            </form>
          </div>

          <div className="space-y-4 rounded-2xl border border-slate-800/80 bg-slate-950/90 p-4 text-xs text-slate-300">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
              What you unlock
            </p>
            <ul className="space-y-2">
              <li>
                <span className="mr-1 text-emerald-400">●</span>
                AI goal-based recommendations with eligibility probabilities for{" "}
                <span className="font-medium text-slate-100">top matching schemes</span>.
              </li>
              <li>
                <span className="mr-1 text-emerald-400">●</span>
                Personalised dashboard with{" "}
                <span className="font-medium text-slate-100">saved schemes, trending updates,</span>{" "}
                and{" "}
                <span className="font-medium text-slate-100">
                  deadline reminder alerts
                </span>
                .
              </li>
              <li>
                <span className="mr-1 text-emerald-400">●</span>
                Smart eligibility checker and document checklist based on your profile.
              </li>
              <li>
                <span className="mr-1 text-emerald-400">●</span>
                AI application guide to navigate complex government portals step by step.
              </li>
            </ul>
            <p className="text-[11px] text-slate-500">
              You can update these details later from your dashboard. We never ask for Aadhaar
              numbers or upload of documents inside GovGuide AI.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <label className="text-xs font-medium text-slate-300">{label}</label>
      {children}
    </div>
  );
}

