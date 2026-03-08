"use client";

import { useState } from "react";

type Message = {
  role: "user" | "assistant";
  content: string;
};

interface RecommendedScheme {
  id: string;
  name: string;
  category: string;
  state: string;
  deadline: string | null;
  officialUrl: string;
  matchPercentage: number;
  eligibility: string;
}

export function AIRecommender() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [schemes, setSchemes] = useState<RecommendedScheme[]>([]);

  const sendMessage = async () => {
    if (!input.trim() || loading) return;

    const newMessages: Message[] = [
      ...messages,
      { role: "user", content: input },
    ];
    setMessages(newMessages);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/recommend", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messages: newMessages,
        }),
      });

      const data = await res.json();

      setMessages([
        ...newMessages,
        {
          role: "assistant",
          content: data.reply || "No response.",
        },
      ]);
      if (Array.isArray(data.schemes)) {
        setSchemes(data.schemes);
      }
    } catch (error) {
      setMessages([
        ...newMessages,
        { role: "assistant", content: "Error fetching AI response." },
      ]);
    }

    setLoading(false);
  };

  return (
    <div className="flex h-[520px] w-full flex-col rounded-3xl border border-slate-800/80 bg-slate-950/80 p-4 text-sm shadow-[0_20px_60px_rgba(15,23,42,0.9)] backdrop-blur-2xl">
      <header className="mb-3 flex items-center justify-between gap-3">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
            Goal-based AI recommendation
          </p>
          <p className="mt-1 text-xs text-slate-300">
            Ask in natural language. We&apos;ll return top schemes, eligibility, match %, and links.
          </p>
        </div>
      </header>

      <div className="grid flex-1 gap-3 md:grid-cols-[1.2fr_minmax(0,1.4fr)]">
        <div className="flex flex-col rounded-2xl border border-slate-800/80 bg-slate-950/80">
          <div className="flex-1 space-y-2 overflow-y-auto p-3">
            {messages.length === 0 && (
              <div className="text-[11px] text-slate-400">
                Examples:
                <ul className="mt-1 space-y-1">
                  <li>
                    •{" "}
                    <span className="font-mono text-[11px] text-cyan-300">
                      I want scholarship for studying engineering in Tamil Nadu
                    </span>
                  </li>
                  <li>
                    •{" "}
                    <span className="font-mono text-[11px] text-cyan-300">
                      Compare central vs state scholarship for my B.Tech course
                    </span>
                  </li>
                  <li>
                    •{" "}
                    <span className="font-mono text-[11px] text-cyan-300">
                      What documents do I need for NSP?
                    </span>
                  </li>
                </ul>
              </div>
            )}
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`max-w-[85%] rounded-2xl px-3 py-2 text-xs leading-relaxed ${
                  msg.role === "user"
                    ? "ml-auto bg-cyan-500 text-slate-950"
                    : "bg-slate-900/90 text-slate-100"
                }`}
              >
                {msg.content}
              </div>
            ))}
            {loading && (
              <div className="max-w-[70%] rounded-2xl bg-slate-900/90 px-3 py-2 text-[11px] text-slate-300">
                Thinking about best matching schemes…
              </div>
            )}
          </div>
          <div className="border-t border-slate-800/80 p-2.5">
            <div className="flex items-center gap-2">
              <input
                className="flex-1 rounded-2xl border border-slate-700/80 bg-slate-950/80 px-3 py-2 text-xs text-slate-50 outline-none ring-0 placeholder:text-slate-500 focus:border-cyan-400/60 focus:ring-1 focus:ring-cyan-400/40"
                placeholder='Tell us your goal, e.g. "Scholarship for B.Tech in Tamil Nadu"'
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && sendMessage()}
              />
              <button
                type="button"
                onClick={sendMessage}
                disabled={loading}
                className="inline-flex items-center rounded-2xl bg-cyan-400 px-3 py-2 text-xs font-semibold text-slate-950 shadow-[0_10px_30px_rgba(34,211,238,0.7)] hover:bg-cyan-300 disabled:opacity-60"
              >
                Ask AI
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-col rounded-2xl border border-slate-800/80 bg-slate-950/80 p-3">
          <div className="mb-2 flex items-center justify-between text-[11px]">
            <p className="font-semibold uppercase tracking-[0.16em] text-slate-500">
              Top matches
            </p>
            <p className="text-slate-400">
              {schemes.length ? `${schemes.length} schemes` : "No results yet"}
            </p>
          </div>
          <div className="flex-1 space-y-2 overflow-y-auto pr-1 text-xs">
            {schemes.map((s) => (
              <div
                key={s.id}
                className="space-y-1 rounded-2xl border border-slate-800/80 bg-slate-900/80 p-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[13px] font-semibold text-slate-50">
                    {s.name}
                  </p>
                  <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">
                    {s.matchPercentage}% match
                  </span>
                </div>
                <p className="text-[11px] text-slate-400">
                  {s.category} · {s.state}
                </p>
                <p className="text-[11px] text-slate-400 line-clamp-2">
                  {s.eligibility}
                </p>
                <div className="mt-1 flex items-center justify-between gap-2">
                  <a
                    href={s.officialUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 rounded-full bg-cyan-400/10 px-2 py-1 text-[10px] font-medium text-cyan-200 ring-1 ring-cyan-400/40 hover:bg-cyan-400/20"
                  >
                    Apply on official portal
                    <span aria-hidden>↗</span>
                  </a>
                </div>
              </div>
            ))}
            {!schemes.length && (
              <p className="text-[11px] text-slate-400">
                When you ask a question, matching schemes will appear here with match
                percentage, eligibility and apply links.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
