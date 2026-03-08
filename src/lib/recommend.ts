import { Scheme, schemes } from "../data/schemes";

export interface RecommendationInput {
  goal: string;
  role: string;
}

export interface RecommendationResult {
  scheme: Scheme;
  score: number;
  explanation: string;
}

function tokenize(text: string) {
  return text
    .toLowerCase()
    .split(/[^a-z0-9]+/i)
    .filter(Boolean);
}

export function recommendSchemes({
  goal,
  role,
}: RecommendationInput): RecommendationResult[] {
  const goalTokens = tokenize(goal);
  const roleTokens = tokenize(role);
  const allTokens = [...goalTokens, ...roleTokens];

  const scored: RecommendationResult[] = schemes.map((scheme) => {
    const haystack = [
      scheme.name,
      scheme.description,
      scheme.category,
      scheme.eligibility,
      scheme.benefits,
      ...scheme.tags,
    ]
      .join(" ")
      .toLowerCase();

    let tokenMatches = 0;
    for (const token of allTokens) {
      if (!token) continue;
      if (haystack.includes(token)) {
        tokenMatches += 4; // strong match on keywords
      }
    }

    // Role-specific boosts
    const roleLower = role.toLowerCase();
    let roleBoost = 0;
    if (roleLower.includes("engineering") || roleLower.includes("btech")) {
      if (scheme.tags.some((t) => t.toLowerCase().includes("engineering"))) {
        roleBoost += 12;
      }
    }
    if (roleLower.includes("student")) {
      if (scheme.eligibilitySegments.includes("student")) {
        roleBoost += 10;
      }
    }
    if (roleLower.includes("founder") || roleLower.includes("startup")) {
      if (
        scheme.eligibilitySegments.includes("startup") ||
        scheme.category === "Startup Schemes"
      ) {
        roleBoost += 12;
      }
    }
    if (roleLower.includes("farmer")) {
      if (
        scheme.eligibilitySegments.includes("farmer") ||
        scheme.category === "Agriculture"
      ) {
        roleBoost += 12;
      }
    }

    const popularityComponent = scheme.popularityScore * 0.4;
    const baseScore = tokenMatches + roleBoost + popularityComponent;

    return {
      scheme,
      score: baseScore,
      explanation: buildExplanation(scheme, goalTokens, roleTokens, roleLower),
    };
  });

  return scored
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 5);
}

function buildExplanation(
  scheme: Scheme,
  goalTokens: string[],
  roleTokens: string[],
  roleLower: string
) {
  const matchedGoalTokens = goalTokens.filter((token) =>
    [
      scheme.name,
      scheme.description,
      scheme.category,
      scheme.benefits,
      ...scheme.tags,
    ]
      .join(" ")
      .toLowerCase()
      .includes(token)
  );

  const reasons: string[] = [];

  if (matchedGoalTokens.length) {
    reasons.push(
      `Your goal mentions "${matchedGoalTokens
        .slice(0, 3)
        .join(", ")}", which aligns with this platform's focus.`
    );
  }

  if (roleTokens.length) {
    if (scheme.eligibilitySegments.includes("student") && roleLower.includes("student")) {
      reasons.push("It explicitly supports students as a primary beneficiary.");
    }
    if (
      (scheme.eligibilitySegments.includes("startup") ||
        scheme.category === "Startup Schemes") &&
      (roleLower.includes("startup") || roleLower.includes("founder"))
    ) {
      reasons.push("It is designed for startups and early-stage founders.");
    }
    if (
      scheme.eligibilitySegments.includes("farmer") &&
      roleLower.includes("farmer")
    ) {
      reasons.push("It targets farmers and agriculture-focused beneficiaries.");
    }
  }

  if (scheme.popularityScore >= 90) {
    reasons.push("It is widely used and highly trusted (high popularity score).");
  }

  if (!reasons.length) {
    reasons.push(
      "Its category and tags are a good semantic match for your goal and profile."
    );
  }

  return reasons.join(" ");
}

