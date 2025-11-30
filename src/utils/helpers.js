/**
 * severityFromText - lightweight heuristic
 * returns 'low' | 'medium' | 'high'
 */
export function severityFromText(text = "") {
  const t = text.toLowerCase();
  if (!t) return "low";
  if (t.includes("critical") || t.includes("blocking") || t.includes("blocked") || t.includes("urgent") || t.includes("fail")) return "high";
  if (t.includes("risk") || t.includes("delay") || t.includes("inconsistent") || t.includes("issue")) return "medium";
  return "low";
}
