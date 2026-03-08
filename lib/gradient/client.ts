import type { KBChunk, UserProfile } from "@/lib/types";
import { traceSpan } from "@/lib/tracing";
import { applyAgentGuardrails } from "@/lib/gradient/guardrails";
import { retrieveFromCanonicalKB } from "@/lib/kb/retrieval";
import { functionRegistry } from "@/lib/functions";

interface ChatInput {
  message: string;
  profile: UserProfile;
}

interface ChatResponse {
  agent: "Drift Router" | "Policy Coach";
  answer: string;
  citations: KBChunk[];
  guardrail?: string;
}

const GREETING = /\b(hi|hello|hey|what is drift|who are you)\b/i;

function legalBoundaryLine() {
  return "This is legal information, not legal advice.";
}

async function callGradientManagedAgent(agentId: string, message: string) {
  const baseUrl = process.env.GRADIENT_BASE_URL;
  const apiKey = process.env.GRADIENT_API_KEY;

  if (!baseUrl || !apiKey || !agentId) {
    return null;
  }

  const response = await fetch(`${baseUrl}/agents/${agentId}/responses`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`
    },
    body: JSON.stringify({
      input: message,
      guardrails: {
        sensitive_data_detection: true,
        jailbreak_prevention: true,
        content_moderation: true
      }
    })
  });

  if (!response.ok) {
    throw new Error(`Gradient managed agent error: ${response.status}`);
  }

  const payload = (await response.json()) as { output_text?: string };
  return payload.output_text ?? null;
}

async function runPolicyCoach(message: string, profile: UserProfile): Promise<ChatResponse> {
  return traceSpan("agent", "Policy Coach", { managed: true }, async () => {
    const kbHits = retrieveFromCanonicalKB(message, 3);

    const managedAgentId = process.env.GRADIENT_POLICY_COACH_AGENT_ID;
    if (managedAgentId) {
      const managedResponse = await callGradientManagedAgent(
        managedAgentId,
        `${message}\n\nProfile city: ${profile.city}. Keep response concise and cite official source.`
      ).catch(() => null);
      if (managedResponse) {
        return {
          agent: "Policy Coach",
          answer: `${managedResponse}\n\n${legalBoundaryLine()}`,
          citations: kbHits
        };
      }
    }

    const sourceLine = kbHits.length
      ? `Based on official sources like ${kbHits.map((hit) => hit.title).join(", ")}, this likely applies if your tenancy matches the local scope.`
      : "Based on California and San Francisco renter protections, scope depends on your tenancy details.";

    const profilePrompt = profile.city === "San Francisco"
      ? "Since your profile is in San Francisco, local Rent Ordinance updates may directly matter."
      : "Your city may not fall under SF-specific rules, so statewide CA rules are usually the baseline.";

    return {
      agent: "Policy Coach",
      answer: `${sourceLine} ${profilePrompt} ${legalBoundaryLine()}`,
      citations: kbHits
    };
  });
}

function isGreeting(message: string) {
  return GREETING.test(message);
}

export async function runDriftRouterChat(input: ChatInput): Promise<ChatResponse> {
  return traceSpan("agent", "Drift Router", { managed: true }, async () => {
    const guardrail = applyAgentGuardrails(input.message);
    if (guardrail.blocked) {
      return {
        agent: "Drift Router",
        answer: guardrail.message ?? "Request blocked by guardrails.",
        citations: [],
        guardrail: guardrail.reason
      };
    }

    if (/\b(my profile|my rent|my city|my lease)\b/i.test(input.message)) {
      const profile = await functionRegistry["get-user-profile"](input.profile.id);
      return {
        agent: "Drift Router",
        answer: `You are set to ${profile.city}, ${profile.leaseType}, monthly rent $${profile.monthlyRent}. I can use this to assess change impact. ${legalBoundaryLine()}`,
        citations: []
      };
    }

    if (isGreeting(input.message)) {
      return {
        agent: "Drift Router",
        answer:
          "Drift monitors California and San Francisco renter-rule changes, then explains what changed, whether you may be affected, and what to do next.",
        citations: []
      };
    }

    const routerManagedId = process.env.GRADIENT_ROUTER_AGENT_ID;
    if (routerManagedId) {
      const managedDecision = await callGradientManagedAgent(
        routerManagedId,
        `Route this request to Policy Coach when it asks about renter rights or policy changes. User message: ${input.message}`
      ).catch(() => null);

      if (managedDecision && /policy coach/i.test(managedDecision)) {
        return runPolicyCoach(input.message, input.profile);
      }
    }

    return runPolicyCoach(input.message, input.profile);
  });
}
