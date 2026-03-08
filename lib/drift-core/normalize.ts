export function normalizePolicyText(input: string) {
  return input
    .replace(/\r\n/g, "\n")
    .replace(/[ \t]+/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

export function toLines(input: string) {
  return normalizePolicyText(input)
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
}
