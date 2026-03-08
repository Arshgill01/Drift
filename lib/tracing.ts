import { logTrace } from "@/lib/store";

export async function traceSpan<T>(
  kind: "workflow" | "agent" | "guardrail" | "eval" | "function",
  name: string,
  metadata: Record<string, unknown>,
  fn: () => Promise<T> | T
): Promise<T> {
  const startedAt = Date.now();
  try {
    const result = await fn();
    logTrace({
      kind,
      name,
      status: "ok",
      durationMs: Date.now() - startedAt,
      metadata
    });
    return result;
  } catch (error) {
    logTrace({
      kind,
      name,
      status: "error",
      durationMs: Date.now() - startedAt,
      metadata: {
        ...metadata,
        error: error instanceof Error ? error.message : "unknown"
      }
    });
    throw error;
  }
}
