import type { DiffResult } from "@/lib/types";
import { toLines } from "@/lib/drift-core/normalize";

export function computeStructuredDiff(previousText: string, nextText: string): DiffResult {
  const prevLines = toLines(previousText);
  const nextLines = toLines(nextText);

  const prevSet = new Set(prevLines);
  const nextSet = new Set(nextLines);

  const removed = prevLines.filter((line) => !nextSet.has(line));
  const added = nextLines.filter((line) => !prevSet.has(line));

  const unchangedLineCount = nextLines.filter((line) => prevSet.has(line)).length;

  return { added, removed, unchangedLineCount };
}
