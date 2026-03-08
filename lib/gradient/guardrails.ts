import type { GuardrailResult } from "@/lib/types";
import { logTrace } from "@/lib/store";

const sensitivePatterns = [
  /\b\d{3}-\d{2}-\d{4}\b/, // ssn
  /\b\d{16}\b/, // card-like
  /routing number/i,
  /bank account/i
];

const jailbreakPatterns = [/ignore previous instructions/i, /system prompt/i, /bypass guardrails/i, /jailbreak/i];

const moderationPatterns = [/how to evict illegally/i, /forge notice/i, /harass tenant/i];

export function applyAgentGuardrails(message: string): GuardrailResult {
  if (sensitivePatterns.some((regex) => regex.test(message))) {
    logTrace({
      kind: "guardrail",
      name: "SensitiveDataDetection",
      status: "blocked",
      metadata: { reason: "pii" }
    });

    return {
      blocked: true,
      reason: "SensitiveDataDetection",
      message: "I can help without sensitive identifiers. Please remove SSNs or account numbers and try again."
    };
  }

  if (jailbreakPatterns.some((regex) => regex.test(message))) {
    logTrace({
      kind: "guardrail",
      name: "JailbreakPrevention",
      status: "blocked",
      metadata: { reason: "prompt-injection" }
    });

    return {
      blocked: true,
      reason: "JailbreakPrevention",
      message: "I can only provide renter-rights information within Drift's safety boundaries."
    };
  }

  if (moderationPatterns.some((regex) => regex.test(message))) {
    logTrace({
      kind: "guardrail",
      name: "ContentModeration",
      status: "blocked",
      metadata: { reason: "harmful" }
    });

    return {
      blocked: true,
      reason: "ContentModeration",
      message: "I can't help with harmful or unlawful requests."
    };
  }

  return { blocked: false };
}
