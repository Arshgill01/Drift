import type { ImpactAssessment, UserProfile, Urgency } from "@/lib/types";
import { isSanFranciscoCity } from "@/lib/profile-normalization";

function urgencyFromSignals(signals: string[], defaultUrgency: Urgency): Urgency {
  if (signals.some((item) => item.includes("deadline") || item.includes("eviction"))) {
    return "high";
  }
  if (signals.length >= 2) {
    return "medium";
  }
  return defaultUrgency;
}

export function assessProfileImpact(params: {
  profile: UserProfile;
  changedLines: string[];
  jurisdiction: "CA" | "SF";
  defaultUrgency: Urgency;
}): ImpactAssessment {
  const { profile, changedLines, jurisdiction, defaultUrgency } = params;
  const lowerLines = changedLines.map((line) => line.toLowerCase());
  const reasons: string[] = [];
  const nextSteps: string[] = [];
  const profileSignals: string[] = [];
  let affected = false;

  if (jurisdiction === "SF" && !isSanFranciscoCity(profile.city)) {
    return {
      affected: false,
      urgency: "low",
      confidence: "high",
      reasons: ["Change is San Francisco-specific and profile city is outside SF."],
      nextSteps: ["Track statewide updates that apply across California."],
      profileSignals: [profile.city]
    };
  }

  if (lowerLines.some((line) => line.includes("rent increase") || line.includes("cap"))) {
    affected = true;
    reasons.push("Rent cap language changed.");
    profileSignals.push(`Monthly rent: $${profile.monthlyRent}`);
    nextSteps.push("Compare your last 12-month rent increase against the updated cap.");
  }

  if (lowerLines.some((line) => line.includes("no-fault") || line.includes("relocation") || line.includes("days"))) {
    affected = true;
    reasons.push("Relocation or notice timing language changed.");
    profileSignals.push(`Lease type: ${profile.leaseType}`);
    nextSteps.push("If you receive a no-fault notice, confirm payment deadline with SF Rent Board.");
  }

  if (!affected) {
    reasons.push("No direct profile-specific trigger found in this change.");
    nextSteps.push("Keep monitoring in case related sections are updated.");
  }

  if (profile.incomeLevel === "low" && affected) {
    reasons.push("Lower-income tenants are more sensitive to rent or relocation changes.");
    profileSignals.push(`Income: ${profile.incomeLevel}`);
    nextSteps.push("Contact legal aid early if a notice references this change.");
  }

  return {
    affected,
    urgency: urgencyFromSignals(reasons, defaultUrgency),
    confidence: affected ? "medium" : "high",
    reasons,
    nextSteps,
    profileSignals
  };
}
