import { traceSpan } from "@/lib/tracing";

interface Input {
  url?: string;
  controlledText?: string;
}

export async function fetchPolicySource(input: Input) {
  return traceSpan("function", "fetch-policy-source", { hasUrl: Boolean(input.url), hasControlledText: Boolean(input.controlledText) }, async () => {
    if (input.controlledText) {
      return {
        sourceType: "controlled-input",
        text: input.controlledText,
        fetchedAt: new Date().toISOString()
      };
    }

    if (!input.url) {
      throw new Error("fetch-policy-source requires url or controlledText");
    }

    const response = await fetch(input.url, { cache: "no-store" });
    if (!response.ok) {
      throw new Error(`Failed to fetch source: ${response.status}`);
    }

    return {
      sourceType: "url",
      text: await response.text(),
      fetchedAt: new Date().toISOString()
    };
  });
}
