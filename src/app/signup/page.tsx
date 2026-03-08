"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

const roles = [
  { value: "student", label: "Student Portal" },
  { value: "citizen", label: "Citizen Portal" },
] as const;

export default function SignupPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<(typeof roles)[number]["value"]>("student");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password, role }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setError(data.error ?? "Could not create account.");
        setLoading(false);
        return;
      }

      // After signup, go to profile setup page
      router.push(`/profile/setup?role=${role}`);
    } catch (err) {
      console.error(err);
      setError("Something went wrong. Please try again.");
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 px-4">
      <div className="relative w-full max-w-md overflow-hidden rounded-3xl border border-slate-800/80 bg-slate-950/80 shadow-[0_24px_80px_rgba(15,23,42,0.95)] backdrop-blur-2xl">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.8),_transparent_55%)] opacity-80 blur-3xl" />
        <div className="relative space-y-6 px-7 pb-7 pt-8">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-slate-400">
              Create account
            </p>
            <h1 className="mt-1 text-2xl font-semibold tracking-tight text-slate-50">
              Join GovGuide AI
            </h1>
            <p className="mt-2 text-sm text-slate-300">
              Choose your portal and we&apos;ll build a personalised scheme discovery workspace.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-slate-300">Full name</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-xl border border-slate-700/80 bg-slate-900/80 px-3 py-2.5 text-sm text-slate-50 outline-none ring-0 transition placeholder:text-slate-500 focus:border-cyan-400/70 focus:ring-1 focus:ring-cyan-400/60"
                placeholder="Arjun Kumar"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-slate-300">Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border border-slate-700/80 bg-slate-900/80 px-3 py-2.5 text-sm text-slate-50 outline-none ring-0 transition placeholder:text-slate-500 focus:border-cyan-400/70 focus:ring-1 focus:ring-cyan-400/60"
                placeholder="you@example.com"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-slate-300">Password</label>
              <input
                type="password"
                required
                minLength={8}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-xl border border-slate-700/80 bg-slate-900/80 px-3 py-2.5 text-sm text-slate-50 outline-none ring-0 transition placeholder:text-slate-500 focus:border-cyan-400/70 focus:ring-1 focus:ring-cyan-400/60"
                placeholder="At least 8 characters"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-slate-300">
                Choose your portal
              </label>
              <div className="grid grid-cols-2 gap-2">
                {roles.map((r) => (
                  <button
                    key={r.value}
                    type="button"
                    onClick={() => setRole(r.value)}
                    className={`rounded-xl border px-3 py-2 text-xs font-medium transition ${
                      role === r.value
                        ? "border-cyan-400/80 bg-cyan-500/10 text-cyan-200 shadow-[0_0_20px_rgba(34,211,238,0.4)]"
                        : "border-slate-700/80 bg-slate-900/80 text-slate-300 hover:border-slate-500"
                    }`}
                  >
                    {r.label}
                  </button>
                ))}
              </div>
            </div>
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
              {loading ? "Creating account..." : "Continue to profile setup"}
            </button>
          </form>

          <p className="text-[11px] text-slate-400">
            Already have an account?{" "}
            <a
              href="/login"
              className="font-medium text-cyan-300 hover:text-cyan-200"
            >
              Sign in
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  );
}

