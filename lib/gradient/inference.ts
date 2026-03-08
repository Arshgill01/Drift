import { traceSpan } from "@/lib/tracing";

export async function runServerlessInference(prompt: string): Promise<string | null> {
  return traceSpan("agent", "Serverless Inference", { enabled: Boolean(process.env.GRADIENT_SERVERLESS_ENDPOINT) }, async () => {
    const endpoint = process.env.GRADIENT_SERVERLESS_ENDPOINT;
    const apiKey = process.env.GRADIENT_API_KEY;

    if (!endpoint || !apiKey) {
      return null;
    }

    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        input: prompt,
        max_tokens: 280,
        temperature: 0.1
      })
    });

    if (!response.ok) {
      return null;
    }

    const payload = (await response.json()) as { output?: string; text?: string };
    return payload.output ?? payload.text ?? null;
  });
}
