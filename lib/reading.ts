import type { AlignedToken, ReadingMetrics, RiskStatus } from "@/lib/data";

const operationCost = (a: string, b: string) => (a === b ? 0 : 1);

export function alignTokens(reference: string[], recognized: string[]): AlignedToken[] {
  const rows = reference.length + 1;
  const cols = recognized.length + 1;
  const dp = Array.from({ length: rows }, () => Array<number>(cols).fill(0));
  for (let i = 0; i < rows; i++) dp[i][0] = i;
  for (let j = 0; j < cols; j++) dp[0][j] = j;
  for (let i = 1; i < rows; i++) {
    for (let j = 1; j < cols; j++) {
      dp[i][j] = Math.min(
        dp[i - 1][j - 1] + operationCost(reference[i - 1], recognized[j - 1]),
        dp[i - 1][j] + 1,
        dp[i][j - 1] + 1,
      );
    }
  }
  const result: AlignedToken[] = [];
  let i = reference.length;
  let j = recognized.length;
  while (i > 0 || j > 0) {
    if (i > 0 && j > 0 && dp[i][j] === dp[i - 1][j - 1] + operationCost(reference[i - 1], recognized[j - 1])) {
      const match = reference[i - 1] === recognized[j - 1];
      result.push({
        referenceWord: reference[i - 1], recognizedWord: recognized[j - 1],
        operation: match ? "MATCH" : "SUBSTITUTION", referenceIndex: i - 1,
        similarity: match ? 1 : wordSimilarity(reference[i - 1], recognized[j - 1]),
      });
      i--; j--;
    } else if (i > 0 && dp[i][j] === dp[i - 1][j] + 1) {
      result.push({ referenceWord: reference[i - 1], recognizedWord: null, operation: "OMISSION", referenceIndex: i - 1 });
      i--;
    } else {
      result.push({ referenceWord: null, recognizedWord: recognized[j - 1], operation: "INSERTION", referenceIndex: null });
      j--;
    }
  }
  return result.reverse();
}

export function wordSimilarity(a: string, b: string): number {
  const left = Array.from(a); const right = Array.from(b);
  const dp = Array.from({ length: left.length + 1 }, (_, i) => Array.from({ length: right.length + 1 }, (_, j) => i || j));
  for (let i = 1; i <= left.length; i++) for (let j = 1; j <= right.length; j++) {
    dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + (left[i - 1] === right[j - 1] ? 0 : 1));
  }
  return Math.max(0, 1 - dp[left.length][right.length] / Math.max(left.length, right.length, 1));
}

export function calculateMetrics(alignment: AlignedToken[], durationMs: number): ReadingMetrics {
  const referenceTokenCount = alignment.filter((item) => item.referenceWord !== null).length;
  const matchCount = alignment.filter((item) => item.operation === "MATCH").length;
  const omissionCount = alignment.filter((item) => item.operation === "OMISSION").length;
  const substitutionCount = alignment.filter((item) => item.operation === "SUBSTITUTION").length;
  const insertionCount = alignment.filter((item) => item.operation === "INSERTION").length;
  const safe = Math.max(referenceTokenCount, 1);
  const minutes = Math.max(durationMs / 60000, 1 / 60);
  return {
    accuracy: Math.round((matchCount / safe) * 100),
    completion: Math.round(((referenceTokenCount - omissionCount) / safe) * 100),
    estimatedWpm: Math.round((matchCount + substitutionCount) / minutes),
    matchCount, omissionCount, substitutionCount, insertionCount, referenceTokenCount,
  };
}

export function classifyRisk(accuracy: number, completion: number): RiskStatus {
  if (accuracy < 60 || completion < 70) return "NEEDS_ATTENTION";
  if (accuracy >= 80 && completion >= 80) return "ON_TRACK";
  return "PRACTICE_MORE";
}

export function difficultWords(alignment: AlignedToken[]): string[] {
  return [...new Set(alignment.filter((item) => item.operation === "SUBSTITUTION" || item.operation === "OMISSION").map((item) => item.referenceWord).filter((word): word is string => Boolean(word)))];
}
