import { kbChunks } from "@/lib/kb/chunks";
import type { KBChunk } from "@/lib/types";

function scoreChunk(query: string, chunk: KBChunk) {
  const q = query.toLowerCase();
  const corpus = `${chunk.title} ${chunk.text} ${chunk.tags.join(" ")}`.toLowerCase();
  return q
    .split(/\s+/)
    .filter(Boolean)
    .reduce((score, token) => (corpus.includes(token) ? score + 1 : score), 0);
}

export function retrieveFromCanonicalKB(query: string, limit = 3) {
  return [...kbChunks]
    .map((chunk) => ({ chunk, score: scoreChunk(query, chunk) }))
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((entry) => entry.chunk);
}
