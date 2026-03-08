import { mkdirSync, existsSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { randomUUID } from "node:crypto";
import type { ChangeBriefing, PolicySnapshot, TraceEvent, UserProfile } from "@/lib/types";

const dataDir = path.join(process.cwd(), "data");
const snapshotsFile = path.join(dataDir, "snapshots.json");
const briefingsFile = path.join(dataDir, "briefings.json");
const profilesFile = path.join(dataDir, "profiles.json");
const tracesFile = path.join(dataDir, "traces.json");
const evalFile = path.join(dataDir, "eval-results.json");

function ensureDataDir() {
  if (!existsSync(dataDir)) {
    mkdirSync(dataDir, { recursive: true });
  }
}

function readJson<T>(file: string, fallback: T): T {
  ensureDataDir();
  if (!existsSync(file)) {
    writeFileSync(file, JSON.stringify(fallback, null, 2));
    return fallback;
  }
  return JSON.parse(readFileSync(file, "utf8")) as T;
}

function writeJson<T>(file: string, value: T) {
  ensureDataDir();
  writeFileSync(file, JSON.stringify(value, null, 2));
}

export function getSnapshots() {
  return readJson<PolicySnapshot[]>(snapshotsFile, []);
}

export function saveSnapshots(list: PolicySnapshot[]) {
  writeJson(snapshotsFile, list);
}

export function getBriefings() {
  return readJson<ChangeBriefing[]>(briefingsFile, []);
}

export function saveBriefings(list: ChangeBriefing[]) {
  writeJson(briefingsFile, list);
}

export function getProfiles() {
  return readJson<UserProfile[]>(profilesFile, []);
}

export function saveProfiles(list: UserProfile[]) {
  writeJson(profilesFile, list);
}

export function getTraces() {
  return readJson<TraceEvent[]>(tracesFile, []);
}

export function appendTrace(event: Omit<TraceEvent, "id" | "at">) {
  const traces = getTraces();
  traces.unshift({
    id: randomUUID(),
    at: new Date().toISOString(),
    ...event
  });
  writeJson(tracesFile, traces.slice(0, 400));
}

export function readEvalResults<T>(fallback: T): T {
  return readJson<T>(evalFile, fallback);
}

export function writeEvalResults<T>(value: T) {
  writeJson(evalFile, value);
}
