import { NextResponse } from "next/server";
import OpenAI from "openai";
import { recommendSchemes } from "@/lib/recommend";

const openaiApiKey = process.env.OPENAI_API_KEY;

export async function POST(req: Request) {
  const { messages } = await req.json();

  if (!messages || messages.length === 0) {
    return NextResponse.json({
      reply: "Hello! Tell me your goal like “I want scholarship for engineering in Tamil Nadu” and I’ll find matching schemes.",
      schemes: [],
    });
  }

  const lastMessage = messages[messages.length - 1].content as string;

  // Lightweight heuristic recommendation using existing engine
  const baseRecs = recommendSchemes({
    goal: lastMessage,
    role: lastMessage,
  }).map((r) => ({
    id: r.scheme.id,
    name: r.scheme.name,
    category: r.scheme.category,
    state: r.scheme.state ?? "All India",
    deadline: r.scheme.deadline ?? null,
    officialUrl: r.scheme.officialUrl,
    matchPercentage: Math.min(98, Math.round(r.score)),
    eligibility: r.scheme.eligibility,
    benefits: r.scheme.benefits,
    explanation: r.explanation,
    requiredDocuments: r.scheme.requiredDocuments,
  }));

  // If no OpenAI key, return heuristic-only answer
  if (!openaiApiKey) {
    const reply = buildPlainReply(lastMessage, baseRecs);
    return NextResponse.json({ reply, schemes: baseRecs });
  }

  const client = new OpenAI({ apiKey: openaiApiKey });

  const systemPrompt =
    "You are GovGuide AI, an assistant that explains Indian government schemes in simple language. " +
    "Given the user goal and a list of candidate schemes (with name, category, eligibility, benefits, deadline, documents, and links), " +
    "you must:\n" +
    "1) Briefly restate the user goal.\n" +
    "2) For each scheme, give: short description, who is eligible, why it matches the goal, deadline, and official apply link.\n" +
    "3) Provide an eligibility probability score from 0–100% per scheme.\n" +
    "4) Generate a smart document checklist merging required documents across schemes.\n" +
    "5) Provide a clear step-by-step application guide (portal navigation + form filling help) based on the schemes.\n" +
    "Keep answers concise, structured with bullet points and headings, and never invent fake government URLs.";

  const openAiMessages = [
    {
      role: "system" as const,
      content: systemPrompt,
    },
    {
      role: "user" as const,
      content: JSON.stringify({
        goal: lastMessage,
        candidates: baseRecs,
      }),
    },
  ];

  const completion = await client.chat.completions.create({
    model: "gpt-4.1-mini",
    messages: openAiMessages,
    temperature: 0.3,
  });

  const reply =
    completion.choices[0]?.message?.content ??
    buildPlainReply(lastMessage, baseRecs);

  return NextResponse.json({
    reply,
    schemes: baseRecs,
  });
}

function buildPlainReply(goal: string, recs: ReturnType<typeof recommendSchemes>) {
  if (!recs.length) {
    return `I could not find a strong match for “${goal}” in the current dataset. Try describing whether you are a student, farmer, entrepreneur, or citizen and what you want help with (scholarship, business loan, housing, health etc.).`;
  }

  const lines = [
    `Here are some schemes that match your goal “${goal}”:`,
    "",
  ];

  recs.slice(0, 5).forEach((r, idx) => {
    lines.push(
      `${idx + 1}. ${r.scheme.name} (${r.scheme.category}) – popular score ${
        r.scheme.popularityScore
      }.`,
      `   Why it matches: ${r.explanation}`,
      `   Official link: ${r.scheme.officialUrl}`,
      ""
    );
  });

  lines.push(
    "For a more accurate match, tell me your state, education/occupation, annual income range, and whether you are a student, farmer, woman, entrepreneur, or senior citizen."
  );

  return lines.join("\n");
}
