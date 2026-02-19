# Arabic Learning App — Technical Specification for Landing Page

> このドキュメントは、紹介サイト（HP）を別リポジトリで構築する Claude Code 向けに、
> アプリの正確なデザイン・ロジック・コンポーネント構造を伝えるための仕様書です。

---

## 1. Design System (Design Tokens)

### 1-1. ランク定義（Bronze / Silver / Gold / Diamond）

ランクは保存単語数（`wordCount`）で決まります。以下が完全な定義です。

```typescript
// ランク閾値と対応するスタイル定義
const RANKS = [
  {
    // ダイヤモンド: 2000語以上
    min: 2000,
    rankJa: "ダイヤモンド",
    title: "Polyglot",
    icon: "💎",
    barBg: "linear-gradient(90deg,#a855f7,#3b82f6,#06b6d4,#10b981,#eab308)",
    cardBg: "linear-gradient(135deg,rgba(168,85,247,0.10) 0%,rgba(59,130,246,0.08) 100%)",
    borderColor: "rgba(168,85,247,0.45)",
    glow: "0 0 10px rgba(168,85,247,0.18)",
    labelColor: "#a78bfa",
  },
  {
    // ゴールド: 1000〜1999語
    min: 1000,
    rankJa: "ゴールド",
    title: "Linguist",
    icon: "👑",
    barBg: "linear-gradient(90deg,#fbbf24,#f59e0b,#d97706)",
    cardBg: "linear-gradient(135deg,rgba(251,191,36,0.12) 0%,rgba(217,119,6,0.08) 100%)",
    borderColor: "rgba(251,191,36,0.45)",
    glow: "0 0 10px rgba(251,191,36,0.15)",
    labelColor: "#d97706",
  },
  {
    // シルバー: 500〜999語
    min: 500,
    rankJa: "シルバー",
    title: "Scholar",
    icon: "🥈",
    barBg: "linear-gradient(90deg,#94a3b8,#cbd5e1,#e2e8f0)",
    cardBg: "linear-gradient(135deg,rgba(148,163,184,0.10) 0%,rgba(203,213,225,0.07) 100%)",
    borderColor: "rgba(148,163,184,0.45)",
    glow: "0 0 10px rgba(148,163,184,0.12)",
    labelColor: "#64748b",
  },
  {
    // ブロンズ: 0〜499語
    min: 0,
    rankJa: "ブロンズ",
    title: "Apprentice",
    icon: "🥉",
    barBg: "linear-gradient(90deg,#b45309,#d97706,#f59e0b)",
    cardBg: "linear-gradient(135deg,rgba(180,83,9,0.10) 0%,rgba(217,119,6,0.07) 100%)",
    borderColor: "rgba(180,83,9,0.35)",
    glow: "0 0 10px rgba(180,83,9,0.08)",
    labelColor: "#b45309",
  },
];
```

### 1-2. Glassmorphism クラス

アプリ全体で使われている Glassmorphism の具体的なクラス・インラインスタイル。

| 用途 | Tailwind クラス |
|------|----------------|
| サイドバードロップダウン | `bg-white/95 dark:bg-zinc-800/95 backdrop-blur-sm border border-zinc-200 dark:border-zinc-700 shadow-lg rounded-xl` |
| ホバーツールチップ | `bg-white/90 dark:bg-zinc-900/90 backdrop-blur-sm border border-zinc-200 dark:border-zinc-700 shadow-lg rounded-lg` |
| RPGモーダル背景オーバーレイ | `bg-black/70 backdrop-blur-sm` |
| RPGモーダルヘッダー | `style={{ background: "rgba(15,12,41,0.9)", backdropFilter: "blur(12px)" }}` |
| インタラクティブ要素ホバー | `bg-white/10 hover:bg-white/15` |

### 1-3. カラーパレット（Tailwind 標準 + カスタム）

```
// メインUI
bg-zinc-900 / bg-zinc-800 / bg-zinc-700   → ダークサイドバー・カード
bg-white / bg-zinc-50                       → ライトモード
border-zinc-200 / border-zinc-700          → ボーダー
text-zinc-400 / text-zinc-500              → サブテキスト

// アクセントカラー（ランク依存）
#a855f7  → Diamond Purple
#fbbf24  → Gold Yellow
#94a3b8  → Silver Gray
#d97706  → Bronze Orange

// プログレスバー
bg-emerald-500  → 完了（100%）
bg-sky-500      → 進行中（50-99%）
bg-amber-500    → 開始（0-49%）
```

---

## 2. フォントファミリー

### 2-1. UIフォント（Next.js Google Fonts）

```typescript
// app/layout.tsx
import { Geist, Geist_Mono } from "next/font/google";
const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
```

### 2-2. 多言語フォント（PDF書き出し時）

```html
<!-- PDF用フォントスタック -->
font-family: 'Noto Naskh Arabic', 'Noto Sans Arabic', 'Noto Sans JP',
             'Arial Unicode MS', 'Geiza Pro', 'Hiragino Sans',
             'Hiragino Kaku Gothic ProN', 'Meiryo', sans-serif;
```

| 言語 | フォント | ウェイト |
|------|----------|----------|
| アラビア語 | Noto Naskh Arabic, Noto Sans Arabic | 400, 700 |
| 日本語 | Noto Sans JP | 400, 700, 900 |
| ロシア語（キリル） | Noto Sans（Google Fonts ラテン拡張で対応） | 400, 700 |

**フォント読み込み戦略（PDF生成時）:**
```typescript
// document.fonts.ready を待ってから PDF 生成
await document.fonts.ready;
await new Promise(r => setTimeout(r, 500)); // 追加500ms待機
```

---

## 3. アニメーションとインタラクション

### 3-1. CSS カスタムアニメーション（globals.css）

```css
/* シネマフラッシュカード用グリッチ演出 */
@keyframes cinema-chromatic {
  0%   { transform: translate(0); filter: none; }
  50%  { transform: translate(-1px, 1px); filter: hue-rotate(10deg); }
  100% { transform: translate(0); filter: none; }
}

@keyframes cinema-text-glitch {
  0%   { transform: translate(0); }
  50%  { transform: translate(1px, -1px); }
  100% { transform: translate(0); }
}

@keyframes gacha-pop {
  0%   { transform: scale(0.5); opacity: 0; }
  70%  { transform: scale(1.08); opacity: 1; }
  100% { transform: scale(1); }
}

@keyframes sparkle-float {
  0%   { transform: translateY(0) scale(1); opacity: 1; }
  100% { transform: translateY(-60px) scale(0.3); opacity: 0; }
}

@keyframes gacha-glow {
  0%, 100% { box-shadow: 0 0 20px rgba(255,215,0,0.3); }
  50%       { box-shadow: 0 0 40px rgba(255,215,0,0.7); }
}
```

### 3-2. Tailwind トランジション設定値一覧

| 要素 | duration | easing | 効果 |
|------|----------|--------|------|
| ゲージバー幅 | `duration-700` (700ms) | default | `width: X%` アニメーション |
| フォルダアコーディオン | `duration-300` (300ms) | `ease-in-out` | `maxHeight: 0 ↔ 2000px` |
| チェブロンアイコン回転 | `duration-200` (200ms) | default | `rotate-180` |
| ナビドット拡縮 | `duration-200` (200ms) | default | `width: 6px ↔ 16px` |
| カード押下 | `duration-150` (150ms) | default | `scale(0.98)` |
| ツールチップ表示 | `duration-150` (150ms) | default | `opacity: 0 ↔ 1` |

### 3-3. Framer Motion 設定（フラッシュカード）

```typescript
// シネマフラッシュカード の card flip / drag
import { motion, AnimatePresence } from "framer-motion";

// カード入場
initial={{ opacity: 0, scale: 0.95, y: 20 }}
animate={{ opacity: 1, scale: 1, y: 0 }}
exit={{ opacity: 0, scale: 0.95, y: -20 }}
transition={{ duration: 0.3, ease: "easeOut" }}

// スワイプ（左右）
drag="x"
dragConstraints={{ left: 0, right: 0 }}
onDragEnd={(_, info) => {
  if (info.offset.x > 100) handleCorrect();
  if (info.offset.x < -100) handleIncorrect();
}}
```

---

## 4. 主要機能のロジック概要

### 4-1. calculateLevel 関数

```typescript
// app/page.tsx
function calculateLevel(count: number): number {
  return Math.max(1, Math.floor(count / 10) + 1);
}
// 10単語ごとに1レベルアップ。最低レベルは1。
// 例: 0語 → Lv.1 / 45語 → Lv.5 / 100語 → Lv.11
```

### 4-2. ランク計算ロジック

```typescript
function getRank(wordCount: number) {
  if (wordCount >= 2000) return RANKS[0]; // Diamond
  if (wordCount >= 1000) return RANKS[1]; // Gold
  if (wordCount >= 500)  return RANKS[2]; // Silver
  return RANKS[3];                         // Bronze
}

// ランク内進捗率（ゲージ充填率）
function getFillPct(wordCount: number, rank: typeof RANKS[number]) {
  const nextMin = /* 次ランクの閾値 */;
  const prev = rank.min;
  return ((wordCount - prev) / (nextMin - prev)) * 100;
  // Diamond の場合は min(100, (wordCount - 2000) / 10) で上限なし
}
```

### 4-3. PDF書き出しレイアウト定数

```typescript
// jsPDF + html2canvas による A4 PDF 生成
const A4W   = 210;          // A4 幅 (mm)
const A4H   = 297;          // A4 高さ (mm)
const MRG   = 18;           // マージン (mm、四辺共通)
const HDR   = 10;           // ヘッダー高さ (mm)
const FTR   = 8;            // フッター高さ (mm)
const CW    = A4W - MRG*2;  // コンテンツ幅 = 174mm
const CH    = A4H - MRG*2 - HDR - FTR; // コンテンツ高さ = 243mm
const RPXW  = 560;          // レンダリング幅 (CSS px)
const MM2PX = RPXW / CW;    // 変換比率 ≈ 3.22 px/mm
const MAX_PX = CH * MM2PX;  // 最大ページ高さ ≈ 782px
```

**PDF フォントサイズ一覧:**

| 要素 | サイズ |
|------|--------|
| ヘッダータイトル | 17px, font-weight:700 |
| 言語・日付 | 10.5px |
| レベルバッジ | 9.5px |
| セクション見出し | 8.5px, uppercase |
| 本文（原文） | 10.5px, line-height:1.75 |
| 本文（日本語訳） | 10px, line-height:1.7 |
| 単語カード（単語） | 11px, bold |
| 単語カード（品詞） | 8px |
| 単語カード（意味） | 9px |
| クイズ設問 | 10.5px, bold |
| クイズ選択肢 | 10px |
| クイズ解説 | 9px |
| フッター | 7.5px |

**RTL（アラビア語）処理:**
```typescript
// arabic-persian-reshaper で文字形状変換後、DOM に dir="rtl" を付与
import reshaper from "arabic-persian-reshaper";
const shaped = reshaper.convertArabic(arabicText);
container.setAttribute("dir", "rtl");
container.style.unicodeBidi = "bidi-override";
container.style.fontVariantLigatures = "common-ligatures";
```

---

## 5. コンポーネント構造（React コード抜粋）

### 5-1. サイドバー全体構造

```tsx
{/* Sidebar container */}
<aside className="flex h-full flex-col bg-zinc-900 dark:bg-zinc-950">

  {/* ① 言語メーターカルーセル（上部） */}
  <MeterCarousel />

  {/* ② 言語別フォルダリスト（中部・スクロール可） */}
  <div className="flex-1 overflow-y-auto space-y-1 p-2">
    {languages.map(lang => (
      <LanguageFolder key={lang.id} lang={lang} />
    ))}
  </div>

  {/* ③ コントロールエリア（下部固定） */}
  <div className="shrink-0 border-t border-zinc-800 p-2">
    <SettingsDropdown />
  </div>

</aside>
```

### 5-2. 言語メーターカルーセル（MeterCarousel）

```tsx
function MeterCarousel() {
  const [meterIdx, setMeterIdx] = useState(0);
  const rank = getRank(languages[meterIdx].wordCount);
  const filled = rank.fillPct / 100;

  return (
    <div className="p-3">
      {/* メインカード */}
      <button
        className="w-full rounded-xl p-3.5 text-left transition-transform duration-150 active:scale-[0.98]"
        style={{ background: rank.cardBg, border: `1px solid ${rank.borderColor}` }}
        onClick={() => setRpgOpen(true)}
      >
        {/* 言語フラグ + ランク */}
        <div className="flex items-center gap-2 mb-2">
          <span className="text-2xl">{lang.flag}</span>
          <div>
            <p className="text-xs font-bold" style={{ color: rank.labelColor }}>
              {rank.icon} {rank.rankJa}
            </p>
            <p className="text-[10px] text-zinc-400">{rank.title}</p>
          </div>
          <div className="ml-auto text-right">
            <p className="text-lg font-bold text-white">Lv.{rank.level}</p>
            <p className="text-[10px] text-zinc-400">{lang.wordCount}語</p>
          </div>
        </div>

        {/* ゲージバー */}
        <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-700"
            style={{
              width: `${Math.max(3, filled * 100)}%`,
              background: rank.barBg,
              boxShadow: rank.glow,
            }}
          />
        </div>

        {/* 次のマイルストーン */}
        <p className="mt-1 text-[10px] text-zinc-500">
          次のランクまで {rank.nextMilestone - lang.wordCount}語
        </p>
      </button>

      {/* ナビゲーションドット */}
      <div className="flex justify-center gap-1.5 mt-2">
        {languages.map((_, i) => (
          <button
            key={i}
            onClick={() => setMeterIdx(i)}
            className="h-1.5 rounded-full transition-all duration-200"
            style={{
              width: i === meterIdx ? "16px" : "6px",
              background: i === meterIdx ? rank.barBg : "rgba(160,165,170,0.4)",
            }}
          />
        ))}
      </div>
    </div>
  );
}
```

### 5-3. 言語フォルダ（LanguageFolder）

```tsx
function LanguageFolder({ lang }: { lang: Language }) {
  const [isOpen, setIsOpen] = useState(false);
  const rank = getRank(lang.wordCount);

  return (
    <div className="relative group/folder">

      {/* フォルダボタン */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative w-full overflow-hidden rounded-xl p-3 text-left transition-transform duration-150 active:scale-[0.98]"
        style={{
          background: rank.cardBg,
          border: `1px solid ${rank.borderColor}`,
        }}
      >
        {/* ゲージ背景バー（フォルダ内） */}
        <div className="absolute inset-0 rounded-xl overflow-hidden pointer-events-none">
          <div
            className="absolute inset-y-0 left-0 rounded-full transition-all duration-700"
            style={{
              width: `${Math.max(6, rank.fillPct)}%`,
              background: rank.barBg,
              opacity: 0.15,
            }}
          />
        </div>

        {/* フォルダヘッダー */}
        <div className="relative flex items-center gap-2">
          <span className="text-base leading-none">{lang.flag}</span>
          <span className="flex-1 text-xs font-semibold text-white">{lang.label}</span>
          <span
            className="shrink-0 text-[10px] font-bold tabular-nums"
            style={{ color: rank.labelColor }}
          >
            {rank.icon} Lv.{rank.level}
          </span>
          <svg
            className={`h-3.5 w-3.5 shrink-0 text-zinc-400 transition-transform duration-200 ${
              isOpen ? "rotate-180" : ""
            }`}
          >
            {/* ChevronDown icon */}
          </svg>
        </div>
      </button>

      {/* ホバーツールチップ */}
      <div className="pointer-events-none absolute right-0 top-full z-50 mt-1 min-w-[150px] rounded-lg border border-zinc-200 bg-white/90 px-3 py-2 opacity-0 shadow-lg backdrop-blur-sm transition-opacity duration-150 group-hover/folder:opacity-100 dark:border-zinc-700 dark:bg-zinc-900/90">
        <p className="text-xs font-bold" style={{ color: rank.labelColor }}>
          {rank.rankJa} — {rank.title}
        </p>
        <p className="text-[11px] text-zinc-600 dark:text-zinc-400">
          登録単語数: {lang.wordCount}語
        </p>
        <p className="text-[11px] text-zinc-600 dark:text-zinc-400">
          プロジェクト: {lang.projectCount}件
        </p>
      </div>

      {/* アコーディオン展開エリア */}
      <div
        className="overflow-hidden transition-all duration-300 ease-in-out"
        style={{ maxHeight: isOpen ? "2000px" : "0" }}
      >
        <div
          className="ml-3 space-y-0.5 border-l pl-2 py-1"
          style={{ borderColor: rank.borderColor }}
        >
          {lang.projects.map(project => (
            <ProjectItem key={project.id} project={project} rank={rank} />
          ))}
        </div>
      </div>
    </div>
  );
}
```

### 5-4. プロジェクトアイテム（ProjectItem）

```tsx
function ProjectItem({ project, rank }) {
  const progress = project.analyzedCount / project.totalCount * 100;

  return (
    <div className="rounded-lg border border-zinc-800 bg-zinc-900/50 p-2.5">
      <div className="flex items-center gap-1.5">
        {/* レベルバッジ */}
        <span
          className="rounded px-1 py-0.5 text-[9px] font-bold"
          style={{ background: rank.borderColor, color: rank.labelColor }}
        >
          Lv.{calculateLevel(project.wordCount)}
        </span>
        <span className="text-[10px] text-zinc-400">{project.date}</span>
      </div>

      <p className="mt-1 line-clamp-2 text-xs font-medium text-white">
        {project.title}
      </p>

      {/* プログレスバー */}
      <div className="mt-2 h-1 overflow-hidden rounded-full bg-zinc-700">
        <div
          className={`h-full rounded-full transition-all ${
            progress >= 100
              ? "bg-emerald-500"
              : progress >= 50
              ? "bg-sky-500"
              : "bg-amber-500"
          }`}
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}
```

### 5-5. RPGステータス画面（モーダル）

```tsx
function RpgStatusModal({ open, onClose, languages }) {
  if (!open) return null;

  return (
    <div className="absolute inset-0 z-50 flex items-center justify-center">
      {/* オーバーレイ */}
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* モーダル本体 */}
      <div
        className="relative z-10 w-full max-w-lg overflow-hidden rounded-2xl shadow-2xl"
        style={{
          background: "linear-gradient(135deg,#0f0c29 0%,#302b63 50%,#24243e 100%)",
        }}
      >
        {/* ヘッダー */}
        <div
          className="sticky top-0 z-10 flex items-center justify-between px-5 py-4"
          style={{
            background: "rgba(15,12,41,0.9)",
            backdropFilter: "blur(12px)",
            borderBottom: "1px solid rgba(255,255,255,0.08)",
          }}
        >
          <h2 className="text-sm font-bold text-white tracking-wider uppercase">
            ⚔️ Language Status
          </h2>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-zinc-400 hover:bg-white/10 hover:text-white transition-colors"
          >
            ✕
          </button>
        </div>

        {/* 言語カードグリッド */}
        <div className="grid grid-cols-2 gap-3 p-5 sm:grid-cols-3">
          {languages.map(lang => {
            const rank = getRank(lang.wordCount);
            const fillPct = rank.fillPct;

            return (
              <div
                key={lang.id}
                className="relative overflow-hidden rounded-xl p-3"
                style={{
                  background: rank.cardBg,
                  border: `1px solid ${rank.borderColor}`,
                }}
              >
                {/* フラグ + ランクバッジ */}
                <div className="flex items-start justify-between mb-2">
                  <span className="text-2xl">{lang.flag}</span>
                  <span
                    className="rounded-full px-2 py-0.5 text-[9px] font-bold"
                    style={{ background: rank.borderColor, color: rank.labelColor }}
                  >
                    {rank.icon} {rank.rankJa}
                  </span>
                </div>

                {/* 言語名 */}
                <p className="text-xs font-bold text-white">{lang.label}</p>
                <p className="text-[10px] text-zinc-500">{lang.nativeName}</p>

                {/* レベル + 称号 */}
                <div className="mt-2">
                  <p className="text-lg font-bold text-white">Lv.{rank.level}</p>
                  <p className="text-[10px]" style={{ color: rank.labelColor }}>
                    {rank.title}
                  </p>
                </div>

                {/* 単語数 */}
                <p className="mt-1 text-[11px] text-zinc-400">
                  {lang.wordCount.toLocaleString()} 語
                </p>

                {/* ミニゲージ */}
                <div className="mt-2 h-[1.5px] rounded-full bg-white/10 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-700"
                    style={{
                      width: `${Math.max(3, fillPct)}%`,
                      background: rank.barBg,
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
```

---

## 6. 対応言語一覧

| 言語 | フラグ | 表示名 | ネイティブ名 |
|------|--------|--------|-------------|
| アラビア語 | 🇸🇦 | Arabic | العربية |
| 日本語 | 🇯🇵 | Japanese | 日本語 |
| ロシア語 | 🇷🇺 | Russian | Русский |
| 英語 | 🇺🇸 | English | English |
| 中国語 | 🇨🇳 | Chinese | 中文 |
| スペイン語 | 🇪🇸 | Spanish | Español |
| フランス語 | 🇫🇷 | French | Français |
| ドイツ語 | 🇩🇪 | German | Deutsch |
| 韓国語 | 🇰🇷 | Korean | 한국어 |

---

## 7. 技術スタック

| カテゴリ | ライブラリ | バージョン |
|----------|-----------|-----------|
| フレームワーク | Next.js (App Router) | 15.x |
| スタイリング | Tailwind CSS v4 | 4.x |
| アニメーション | Framer Motion | 12.34.1 |
| PDF生成 | jsPDF | 4.1.0 |
| DOM→Canvas | html2canvas | 1.4.1 |
| アラビア語整形 | arabic-persian-reshaper | 1.0.1 |
| BGM | Tone.js | 15.1.22 |
| 音声合成 | Web Speech API (SpeechSynthesis) | ブラウザ標準 |
| AI | Claude API (Anthropic) | — |

---

## 8. HPで再現すべきビジュアルの優先順位

紹介サイトで特にインパクトを出すべき要素：

1. **ランクバッジ（Bronze/Silver/Gold/Diamond）** のグラデーション表現
2. **ゲージバー** の filled アニメーション（700ms, グラデーション）
3. **Glassmorphism カード**（`bg-white/90 backdrop-blur-sm`）
4. **RPGステータス画面** のスクリーンショット or モックアップ
5. **ダークベース** のサイドバー（`bg-zinc-900`）とカラーアクセント
6. **多言語フラグ** の並列表示

---

*generated from `/Users/yukiishibashi/arabiclearning/app/page.tsx` — 2026-02-19*
