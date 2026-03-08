export type Urgency = "high" | "medium" | "low";
export type ChangeSignificance = "meaningful" | "structural" | "cosmetic";

export interface PolicySnapshot {
  id: string;
  sourceId: string;
  title: string;
  jurisdiction: "CA" | "SF";
  sourceUrl: string;
  versionTag: string;
  publishedAt: string;
  content: string;
  contentHash: string;
  createdAt: string;
}

export interface DiffResult {
  added: string[];
  removed: string[];
  unchangedLineCount: number;
}

export interface UserProfile {
  id: string;
  city: string;
  monthlyRent: number;
  incomeLevel: "low" | "moderate" | "high";
  leaseType: "month-to-month" | "fixed-term";
  buildingAge: "pre-1979" | "1979-1994" | "1995+";
  unitCount: "2-4" | "5-15" | "16+";
  updatedAt: string;
}

export interface ImpactAssessment {
  affected: boolean;
  urgency: Urgency;
  confidence: "high" | "medium" | "low";
  reasons: string[];
  nextSteps: string[];
  profileSignals: string[];
}

export interface BriefingCitation {
  label: string;
  sourceUrl: string;
  snippet: string;
}

export interface ChangeBriefing {
  id: string;
  sourceId: string;
  title: string;
  jurisdiction: "CA" | "SF";
  createdAt: string;
  previousSnapshotId: string;
  newSnapshotId: string;
  significance: ChangeSignificance;
  urgency: Urgency;
  affectedAudience: string;
  summary: string;
  whatChanged: string[];
  whyItMatters: string[];
  whoIsAffected: string[];
  deadlines: string[];
  suggestedActions: string[];
  citations: BriefingCitation[];
  impactByProfile: Record<string, ImpactAssessment>;
}

export interface NotificationPayload {
  changeId: string;
  title: string;
  urgency: Urgency;
  affected: boolean;
  message: string;
  actions: string[];
}

export interface TraceEvent {
  id: string;
  at: string;
  kind: "workflow" | "agent" | "guardrail" | "eval" | "function";
  name: string;
  status: "ok" | "blocked" | "error";
  durationMs?: number;
  metadata?: Record<string, unknown>;
}

export interface GuardrailResult {
  blocked: boolean;
  reason?: "SensitiveDataDetection" | "JailbreakPrevention" | "ContentModeration";
  message?: string;
}

export interface KBChunk {
  id: string;
  title: string;
  sourceUrl: string;
  text: string;
  tags: string[];
}

export interface EvalCase {
  id: string;
  group: "policy-understanding" | "impact-assessment" | "change-classification";
  input: Record<string, unknown>;
  expected: Record<string, unknown>;
}

export interface EvalResultSummary {
  group: EvalCase["group"];
  total: number;
  passed: number;
  failed: number;
  accuracy: number;
}
