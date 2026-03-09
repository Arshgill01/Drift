import type { UserProfile } from "@/lib/types";

type ProfileDraft = Omit<UserProfile, "updatedAt">;

export const DEFAULT_PROFILE_ID = "default-profile";

const DEFAULT_PROFILE_VALUES: Omit<ProfileDraft, "id"> = {
  city: "San Francisco",
  monthlyRent: 2800,
  incomeLevel: "moderate",
  leaseType: "month-to-month",
  buildingAge: "pre-1979",
  unitCount: "16+"
};

const incomeLevels = new Set<UserProfile["incomeLevel"]>(["low", "moderate", "high"]);
const leaseTypes = new Set<UserProfile["leaseType"]>(["month-to-month", "fixed-term"]);
const buildingAges = new Set<UserProfile["buildingAge"]>(["pre-1979", "1979-1994", "1995+"]);
const unitCounts = new Set<UserProfile["unitCount"]>(["2-4", "5-15", "16+"]);

function toTitleCase(input: string) {
  return input
    .split(" ")
    .filter(Boolean)
    .map((word) => word[0].toUpperCase() + word.slice(1).toLowerCase())
    .join(" ");
}

function normalizeEnum<T extends string>(value: unknown, allowed: Set<T>, fallback: T): T {
  if (typeof value === "string" && allowed.has(value as T)) {
    return value as T;
  }
  return fallback;
}

export function normalizeCity(input: string) {
  const compact = input.trim().replace(/\s+/g, " ");
  if (!compact) {
    return DEFAULT_PROFILE_VALUES.city;
  }

  const canonical = compact.toLowerCase().replace(/\./g, "");
  if (canonical === "sf" || canonical === "san francisco" || canonical === "san fran") {
    return "San Francisco";
  }

  return toTitleCase(compact);
}

export function isSanFranciscoCity(input: string) {
  return normalizeCity(input) === "San Francisco";
}

export function createDefaultProfile(id = DEFAULT_PROFILE_ID): ProfileDraft {
  return {
    id,
    ...DEFAULT_PROFILE_VALUES
  };
}

export function normalizeProfileDraft(input: ProfileDraft): ProfileDraft {
  const parsedRent = Number(input.monthlyRent);
  const monthlyRent = Number.isFinite(parsedRent) ? Math.max(0, Math.round(parsedRent)) : DEFAULT_PROFILE_VALUES.monthlyRent;

  return {
    id: input.id.trim() || DEFAULT_PROFILE_ID,
    city: normalizeCity(input.city),
    monthlyRent,
    incomeLevel: normalizeEnum(input.incomeLevel, incomeLevels, DEFAULT_PROFILE_VALUES.incomeLevel),
    leaseType: normalizeEnum(input.leaseType, leaseTypes, DEFAULT_PROFILE_VALUES.leaseType),
    buildingAge: normalizeEnum(input.buildingAge, buildingAges, DEFAULT_PROFILE_VALUES.buildingAge),
    unitCount: normalizeEnum(input.unitCount, unitCounts, DEFAULT_PROFILE_VALUES.unitCount)
  };
}
