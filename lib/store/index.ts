import { createHash, randomUUID } from "node:crypto";
import {
  appendTrace,
  getBriefings,
  getProfiles,
  getSnapshots,
  getTraces,
  readEvalResults,
  saveBriefings,
  saveProfiles,
  saveSnapshots,
  writeEvalResults
} from "@/lib/store/files";
import { createDefaultProfile, DEFAULT_PROFILE_ID, normalizeProfileDraft } from "@/lib/profile-normalization";
import type { ChangeBriefing, PolicySnapshot, TraceEvent, UserProfile } from "@/lib/types";

function asStoredProfile(profile: Omit<UserProfile, "updatedAt">): UserProfile {
  return {
    ...profile,
    updatedAt: new Date().toISOString()
  };
}

function normalizeStoredProfile(profile: UserProfile): UserProfile {
  const normalized = normalizeProfileDraft({
    id: profile.id,
    city: profile.city,
    monthlyRent: profile.monthlyRent,
    incomeLevel: profile.incomeLevel,
    leaseType: profile.leaseType,
    buildingAge: profile.buildingAge,
    unitCount: profile.unitCount
  });

  return {
    ...normalized,
    updatedAt: profile.updatedAt
  };
}

export function createSnapshot(input: Omit<PolicySnapshot, "id" | "createdAt" | "contentHash">): PolicySnapshot {
  return {
    ...input,
    id: randomUUID(),
    contentHash: createHash("sha256").update(input.content).digest("hex"),
    createdAt: new Date().toISOString()
  };
}

export function addSnapshot(snapshot: PolicySnapshot) {
  const snapshots = getSnapshots();
  snapshots.push(snapshot);
  saveSnapshots(snapshots);
}

export function listSnapshots(sourceId?: string) {
  const snapshots = getSnapshots();
  if (!sourceId) {
    return snapshots;
  }
  return snapshots.filter((item) => item.sourceId === sourceId);
}

export function getLatestSnapshot(sourceId: string) {
  return listSnapshots(sourceId).sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1))[0] ?? null;
}

export function addBriefing(briefing: ChangeBriefing) {
  const briefings = getBriefings();
  briefings.push(briefing);
  saveBriefings(briefings);
}

export function listBriefings() {
  return getBriefings().sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
}

export function getBriefingById(id: string) {
  return getBriefings().find((item) => item.id === id) ?? null;
}

export function getUserProfile(profileId = DEFAULT_PROFILE_ID) {
  const profiles = getProfiles();
  if (profiles.length === 0) {
    return asStoredProfile(createDefaultProfile(DEFAULT_PROFILE_ID));
  }
  const selected = profiles.find((profile) => profile.id === profileId) ?? profiles[0];
  return normalizeStoredProfile(selected);
}

export function upsertUserProfile(profile: Omit<UserProfile, "updatedAt">) {
  const profiles = getProfiles();
  const next = asStoredProfile(normalizeProfileDraft(profile));
  const idx = profiles.findIndex((item) => item.id === next.id);
  if (idx === -1) {
    profiles.push(next);
  } else {
    profiles[idx] = next;
  }
  saveProfiles(profiles);
  return next;
}

export function logTrace(event: Omit<TraceEvent, "id" | "at">) {
  appendTrace(event);
}

export function getRecentTraces(limit = 80) {
  return getTraces().slice(0, limit);
}

export function getEvalResults<T>(fallback: T): T {
  return readEvalResults(fallback);
}

export function setEvalResults<T>(value: T) {
  writeEvalResults(value);
}
