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
import type { ChangeBriefing, PolicySnapshot, TraceEvent, UserProfile } from "@/lib/types";

const defaultProfile: UserProfile = {
  id: "default-profile",
  city: "San Francisco",
  monthlyRent: 2800,
  incomeLevel: "moderate",
  leaseType: "month-to-month",
  buildingAge: "pre-1979",
  unitCount: "16+",
  updatedAt: new Date().toISOString()
};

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

export function getUserProfile(profileId = defaultProfile.id) {
  const profiles = getProfiles();
  if (profiles.length === 0) {
    saveProfiles([defaultProfile]);
    return defaultProfile;
  }
  return profiles.find((profile) => profile.id === profileId) ?? profiles[0];
}

export function upsertUserProfile(profile: Omit<UserProfile, "updatedAt">) {
  const profiles = getProfiles();
  const next: UserProfile = {
    ...profile,
    updatedAt: new Date().toISOString()
  };
  const idx = profiles.findIndex((item) => item.id === profile.id);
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
