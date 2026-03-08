import { NextResponse } from "next/server";
import { schemes } from "@/data/schemes";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const state = searchParams.get("state");
  const category = searchParams.get("category");
  const role = searchParams.get("role");
  const mode = searchParams.get("mode") ?? "all";

  const filtered = schemes.filter((scheme) => {
    if (state && scheme.state && scheme.state !== state) return false;
    if (category && scheme.category !== category) return false;
    if (role) {
      const r = role.toLowerCase();
      if (r.includes("student") && !scheme.eligibilitySegments.includes("student")) {
        // for student-focused requests prefer schemes that at least mention student
        return false;
      }
      if (r.includes("farmer") && !scheme.eligibilitySegments.includes("farmer")) {
        return false;
      }
    }
    return true;
  });

  let result = filtered;

  if (mode === "eligible") {
    result = filtered;
  } else if (mode === "trending") {
    result = [...filtered].sort((a, b) => b.popularityScore - a.popularityScore);
  } else if (mode === "deadlines") {
    result = [...filtered].filter((s) => s.deadline);
  }

  return NextResponse.json({
    schemes: result.slice(0, 50),
  });
}

