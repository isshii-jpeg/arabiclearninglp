/** @type {import('tailwindcss').Config} */
// ────────────────────────────────────────────────────────────────────────────
// Arabic Learning App — Landing Page
// 仕様書 (app-spec-for-hp.md) のカラーコード・アニメーション値を一字一句継承
// ────────────────────────────────────────────────────────────────────────────

module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      // ── §1-3 カラーパレット ──────────────────────────────────────────
      colors: {
        // Rank accent colors (§1-1)
        rank: {
          diamond: "#a855f7",   // Diamond Purple
          gold:    "#fbbf24",   // Gold Yellow
          silver:  "#94a3b8",   // Silver Gray
          bronze:  "#d97706",   // Bronze Orange
        },
        // Progress bar colors (§1-3)
        progress: {
          done:    "#10b981",   // bg-emerald-500  完了 100%
          active:  "#0ea5e9",   // bg-sky-500      進行中 50-99%
          start:   "#f59e0b",   // bg-amber-500    開始 0-49%
        },
      },

      // ── §2-1 フォント変数 ─────────────────────────────────────────────
      fontFamily: {
        sans: ["var(--font-geist-sans)", "Arial", "Helvetica", "sans-serif"],
        mono: ["var(--font-geist-mono)", "monospace"],
        // 多言語フォントスタック（§2-2 PDF用）
        arabic: [
          "Noto Naskh Arabic",
          "Noto Sans Arabic",
          "Arial Unicode MS",
          "sans-serif",
        ],
        japanese: [
          "Noto Sans JP",
          "Hiragino Sans",
          "Hiragino Kaku Gothic ProN",
          "Meiryo",
          "sans-serif",
        ],
      },

      // ── §3-2 Tailwind トランジション duration 一覧 ──────────────────
      // （Tailwind 標準に 700ms は含まれているが念のため明示）
      transitionDuration: {
        150: "150ms",   // カード押下 / ツールチップ表示
        200: "200ms",   // チェブロン回転 / ナビドット拡縮
        300: "300ms",   // フォルダアコーディオン
        700: "700ms",   // ゲージバー幅
      },

      // ── §3-1 カスタムアニメーション ───────────────────────────────────
      keyframes: {
        // シネマフラッシュカード用グリッチ演出
        "cinema-chromatic": {
          "0%":   { transform: "translate(0)",         filter: "none" },
          "50%":  { transform: "translate(-1px, 1px)", filter: "hue-rotate(10deg)" },
          "100%": { transform: "translate(0)",         filter: "none" },
        },
        "cinema-text-glitch": {
          "0%":   { transform: "translate(0)" },
          "50%":  { transform: "translate(1px, -1px)" },
          "100%": { transform: "translate(0)" },
        },
        // ガチャポップ
        "gacha-pop": {
          "0%":   { transform: "scale(0.5)", opacity: "0" },
          "70%":  { transform: "scale(1.08)", opacity: "1" },
          "100%": { transform: "scale(1)" },
        },
        // スパークルフロート
        "sparkle-float": {
          "0%":   { transform: "translateY(0) scale(1)",    opacity: "1" },
          "100%": { transform: "translateY(-60px) scale(0.3)", opacity: "0" },
        },
        // ガチャグロー
        "gacha-glow": {
          "0%, 100%": { boxShadow: "0 0 20px rgba(255,215,0,0.3)" },
          "50%":      { boxShadow: "0 0 40px rgba(255,215,0,0.7)" },
        },
        // ランディングページ用汎用アニメーション
        "fade-in-up": {
          "0%":   { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "gauge-fill": {
          "0%":   { width: "3%" },
          "100%": { width: "var(--gauge-pct, 100%)" },
        },
        "rank-badge-pop": {
          "0%":   { transform: "scale(0.8) rotate(-6deg)", opacity: "0" },
          "60%":  { transform: "scale(1.12) rotate(2deg)", opacity: "1" },
          "100%": { transform: "scale(1) rotate(0deg)",    opacity: "1" },
        },
      },
      animation: {
        // §3-1 アニメーション（duration は仕様書の数値を使用）
        "cinema-chromatic":   "cinema-chromatic 0.3s ease-in-out infinite",
        "cinema-text-glitch": "cinema-text-glitch 0.3s ease-in-out infinite",
        "gacha-pop":          "gacha-pop 0.4s cubic-bezier(0.34,1.56,0.64,1) forwards",
        "sparkle-float":      "sparkle-float 0.8s ease-out forwards",
        "gacha-glow":         "gacha-glow 1.5s ease-in-out infinite",
        // ランディングページ用
        "fade-in-up":         "fade-in-up 0.6s ease-out forwards",
        "gauge-fill":         "gauge-fill 0.7s ease-out forwards",  // §3-2: 700ms
        "rank-badge-pop":     "rank-badge-pop 0.5s cubic-bezier(0.34,1.56,0.64,1) forwards",
      },

      // ── Glassmorphism 用ユーティリティ値 (§1-2) ──────────────────────
      backdropBlur: {
        xs: "2px",
        sm: "4px",   // Glassmorphism 標準（backdrop-blur-sm）
        md: "8px",
        lg: "12px",  // RPGモーダルヘッダー: blur(12px)
      },

      // ── RPGモーダル用グラデーション背景色 (§5-5) ─────────────────────
      backgroundImage: {
        "rpg-modal":
          "linear-gradient(135deg,#0f0c29 0%,#302b63 50%,#24243e 100%)",
        // Rank bar gradients（CSS変数経由でも使えるよう定義）
        "rank-diamond":
          "linear-gradient(90deg,#a855f7,#3b82f6,#06b6d4,#10b981,#eab308)",
        "rank-gold":
          "linear-gradient(90deg,#fbbf24,#f59e0b,#d97706)",
        "rank-silver":
          "linear-gradient(90deg,#94a3b8,#cbd5e1,#e2e8f0)",
        "rank-bronze":
          "linear-gradient(90deg,#b45309,#d97706,#f59e0b)",
      },

      // ── ボックスシャドウ（ランク glow, §1-1）────────────────────────
      boxShadow: {
        "rank-diamond": "0 0 10px rgba(168,85,247,0.18)",
        "rank-gold":    "0 0 10px rgba(251,191,36,0.15)",
        "rank-silver":  "0 0 10px rgba(148,163,184,0.12)",
        "rank-bronze":  "0 0 10px rgba(180,83,9,0.08)",
      },
    },
  },
  plugins: [],
};
