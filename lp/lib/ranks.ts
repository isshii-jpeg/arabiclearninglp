// ────────────────────────────────────────────────────────────────────────────
// Arabic Learning App — Rank Logic
// 仕様書 app-spec-for-hp.md §1-1 / §4-1 / §4-2 の定義を一字一句継承
// ────────────────────────────────────────────────────────────────────────────

// ── §1-1 ランク定義 ──────────────────────────────────────────────────────────
export const RANKS = [
  {
    // ダイヤモンド: 2000語以上
    min: 2000,
    nextMilestone: 3000,   // gauge 100% 到達点（Landing Page 用）
    rankJa: "ダイヤモンド",
    title: "Polyglot",
    icon: "💎",
    barBg:     "linear-gradient(90deg,#a855f7,#3b82f6,#06b6d4,#10b981,#eab308)",
    cardBg:    "linear-gradient(135deg,rgba(168,85,247,0.10) 0%,rgba(59,130,246,0.08) 100%)",
    borderColor: "rgba(168,85,247,0.45)",
    glow:      "0 0 10px rgba(168,85,247,0.18)",
    labelColor: "#a78bfa",
  },
  {
    // ゴールド: 1000〜1999語
    min: 1000,
    nextMilestone: 2000,
    rankJa: "ゴールド",
    title: "Linguist",
    icon: "👑",
    barBg:     "linear-gradient(90deg,#fbbf24,#f59e0b,#d97706)",
    cardBg:    "linear-gradient(135deg,rgba(251,191,36,0.12) 0%,rgba(217,119,6,0.08) 100%)",
    borderColor: "rgba(251,191,36,0.45)",
    glow:      "0 0 10px rgba(251,191,36,0.15)",
    labelColor: "#d97706",
  },
  {
    // シルバー: 500〜999語
    min: 500,
    nextMilestone: 1000,
    rankJa: "シルバー",
    title: "Scholar",
    icon: "🥈",
    barBg:     "linear-gradient(90deg,#94a3b8,#cbd5e1,#e2e8f0)",
    cardBg:    "linear-gradient(135deg,rgba(148,163,184,0.10) 0%,rgba(203,213,225,0.07) 100%)",
    borderColor: "rgba(148,163,184,0.45)",
    glow:      "0 0 10px rgba(148,163,184,0.12)",
    labelColor: "#64748b",
  },
  {
    // ブロンズ: 0〜499語
    min: 0,
    nextMilestone: 500,
    rankJa: "ブロンズ",
    title: "Apprentice",
    icon: "🥉",
    barBg:     "linear-gradient(90deg,#b45309,#d97706,#f59e0b)",
    cardBg:    "linear-gradient(135deg,rgba(180,83,9,0.10) 0%,rgba(217,119,6,0.07) 100%)",
    borderColor: "rgba(180,83,9,0.35)",
    glow:      "0 0 10px rgba(180,83,9,0.08)",
    labelColor: "#b45309",
  },
] as const;

export type Rank = (typeof RANKS)[number];

// ── §4-1 calculateLevel ──────────────────────────────────────────────────────
// 10単語ごとに1レベルアップ。最低レベルは1。
// 例: 0語 → Lv.1 / 45語 → Lv.5 / 100語 → Lv.11
export function calculateLevel(count: number): number {
  return Math.max(1, Math.floor(count / 10) + 1);
}

// ── §4-2 getRank ─────────────────────────────────────────────────────────────
export function getRank(wordCount: number): Rank {
  if (wordCount >= 2000) return RANKS[0]; // Diamond
  if (wordCount >= 1000) return RANKS[1]; // Gold
  if (wordCount >= 500)  return RANKS[2]; // Silver
  return RANKS[3];                         // Bronze
}

// ── §4-2 getFillPct ──────────────────────────────────────────────────────────
// ランク内進捗率（ゲージ充填率）。0〜100 の数値を返す。
// Diamond の場合: min(100, (wordCount - 2000) / 10)
//   ≡ ((wordCount - 2000) / (3000 - 2000)) * 100  ← 汎用式と同一
export function getFillPct(wordCount: number, rank: Rank): number {
  const prev    = rank.min;
  const nextMin = rank.nextMilestone; // §4-2 の nextMin に対応
  return Math.min(100, Math.max(0, ((wordCount - prev) / (nextMin - prev)) * 100));
}
