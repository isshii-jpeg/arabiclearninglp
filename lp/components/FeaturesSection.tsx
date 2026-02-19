"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

// ── 仕様書 §1-1 グラデーション定数 ───────────────────────────────────────────
const DIAMOND_BAR  = "linear-gradient(90deg,#a855f7,#3b82f6,#06b6d4,#10b981,#eab308)";
const GOLD_BAR     = "linear-gradient(90deg,#fbbf24,#f59e0b,#d97706)";
const SILVER_BAR   = "linear-gradient(90deg,#94a3b8,#cbd5e1,#e2e8f0)";

// ── §6 対応言語一覧 ──────────────────────────────────────────────────────────
const LANGUAGES = [
  { flag: "🇸🇦", label: "Arabic",   native: "العربية", isRTL: true,  special: true  },
  { flag: "🇯🇵", label: "Japanese", native: "日本語",   isRTL: false, special: false },
  { flag: "🇷🇺", label: "Russian",  native: "Русский",  isRTL: false, special: false },
  { flag: "🇺🇸", label: "English",  native: "English",  isRTL: false, special: false },
  { flag: "🇨🇳", label: "Chinese",  native: "中文",     isRTL: false, special: false },
  { flag: "🇪🇸", label: "Spanish",  native: "Español",  isRTL: false, special: false },
  { flag: "🇫🇷", label: "French",   native: "Français", isRTL: false, special: false },
  { flag: "🇩🇪", label: "German",   native: "Deutsch",  isRTL: false, special: false },
  { flag: "🇰🇷", label: "Korean",   native: "한국어",   isRTL: false, special: false },
];

// ── カードミニビジュアル: A — ポートフォリオ ─────────────────────────────────
function PortfolioMiniVisual() {
  const langs = [
    {
      flag: "🇸🇦", name: "Arabic",   rankIcon: "💎", rankJa: "ダイヤ",  level: 201,
      pct: 73, barBg: DIAMOND_BAR, labelColor: "#a78bfa",
      borderColor: "rgba(168,85,247,0.35)", cardBg: "rgba(168,85,247,0.07)",
    },
    {
      flag: "🇯🇵", name: "Japanese", rankIcon: "👑", rankJa: "ゴールド", level: 134,
      pct: 56, barBg: GOLD_BAR, labelColor: "#d97706",
      borderColor: "rgba(251,191,36,0.35)", cardBg: "rgba(251,191,36,0.07)",
    },
    {
      flag: "🇷🇺", name: "Russian",  rankIcon: "🥈", rankJa: "シルバー", level: 67,
      pct: 38, barBg: SILVER_BAR, labelColor: "#64748b",
      borderColor: "rgba(148,163,184,0.35)", cardBg: "rgba(148,163,184,0.06)",
    },
  ];

  return (
    <div className="space-y-2">
      {langs.map((lang, i) => (
        <motion.div
          key={lang.name}
          initial={{ opacity: 0, x: -8 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 + i * 0.1, duration: 0.4 }}
          className="flex items-center gap-2.5 rounded-xl px-3 py-2.5"
          style={{ background: lang.cardBg, border: `1px solid ${lang.borderColor}` }}
        >
          <span className="text-xl leading-none">{lang.flag}</span>
          <span className="flex-1 text-[11px] font-semibold text-white">{lang.name}</span>
          {/* ゲージ */}
          <div className="flex items-center gap-2">
            <div className="w-16 h-1 rounded-full bg-white/10 overflow-hidden">
              <motion.div
                className="h-full rounded-full"
                initial={{ width: "3%" }}
                whileInView={{ width: `${lang.pct}%` }}
                viewport={{ once: true }}
                transition={{ delay: 0.6 + i * 0.12, duration: 0.7, ease: "easeOut" }}
                style={{ background: lang.barBg }}
              />
            </div>
            <span className="text-[10px] font-bold shrink-0" style={{ color: lang.labelColor }}>
              {lang.rankIcon} Lv.{lang.level}
            </span>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

// ── カードミニビジュアル: B — AI分析 ─────────────────────────────────────────
function AIMiniVisual() {
  const words = [
    { ar: "يَمْشِي", ja: "歩く", pos: "v." },
    { ar: "الشَّارِع", ja: "通り", pos: "n." },
    { ar: "رَجُل", ja: "男", pos: "n." },
  ];

  return (
    <div className="space-y-3">
      {/* Arabic text snippet */}
      <div
        className="rounded-xl px-4 py-3 text-right"
        style={{
          background: "rgba(59,130,246,0.07)",
          border: "1px solid rgba(59,130,246,0.2)",
        }}
        dir="rtl"
      >
        <p className="text-sm text-zinc-300 leading-relaxed">
          كَانَ{" "}
          <motion.span
            animate={{ color: ["#94a3b8", "#38bdf8", "#94a3b8"] }}
            transition={{ duration: 2.4, repeat: Infinity, delay: 0.3 }}
            className="font-bold"
          >
            الرَّجُلُ
          </motion.span>{" "}
          يَمْشِي فِي{" "}
          <motion.span
            animate={{ color: ["#94a3b8", "#06b6d4", "#94a3b8"] }}
            transition={{ duration: 2.4, repeat: Infinity, delay: 0.9 }}
            className="font-bold"
          >
            الشَّارِع
          </motion.span>
        </p>
        <p className="text-[10px] text-zinc-600 mt-1">AI 分析中... Arabic</p>
      </div>

      {/* 抽出単語バッジ */}
      <div className="flex flex-wrap gap-2">
        {words.map((w, i) => (
          <motion.div
            key={w.ar}
            initial={{ opacity: 0, scale: 0.7 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{
              delay: 0.55 + i * 0.15,
              duration: 0.35,
              ease: [0.34, 1.56, 0.64, 1], // gacha-pop easing
            }}
            className="flex items-center gap-1.5 rounded-lg px-2.5 py-1.5"
            style={{
              background: "rgba(6,182,212,0.08)",
              border: "1px solid rgba(6,182,212,0.25)",
            }}
          >
            <span className="text-xs font-bold text-cyan-300" dir="rtl">{w.ar}</span>
            <span className="text-[9px] text-zinc-600">{w.pos}</span>
            <span className="text-[10px] text-zinc-400">{w.ja}</span>
            <motion.span
              animate={{ opacity: [0, 1, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, delay: i * 0.4 }}
              className="text-[9px] text-emerald-400 font-bold"
            >
              +1
            </motion.span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

// ── カードミニビジュアル: C — PDF ────────────────────────────────────────────
function PDFMiniVisual() {
  const wordCards = [
    { word: "أهلاً",   pos: "n.",  ja: "こんにちは" },
    { word: "كِتَاب",  pos: "n.",  ja: "本" },
    { word: "يَكْتُب", pos: "v.",  ja: "書く" },
  ];

  return (
    /* A4 ミニプレビュー */
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.45, duration: 0.5 }}
      className="rounded-xl overflow-hidden shadow-xl"
      style={{ border: "1px solid rgba(251,191,36,0.2)" }}
    >
      {/* PDF ヘッダー — §4-3 フォントサイズ準拠 */}
      <div
        className="px-4 py-3 flex items-center justify-between"
        style={{ background: "rgba(251,191,36,0.10)", borderBottom: "1px solid rgba(251,191,36,0.15)" }}
      >
        <div>
          <p className="text-[11px] font-bold text-amber-300">📄 学習ワークシート</p>
          <p className="text-[9px] text-zinc-500 mt-0.5">Arabic · 2026-02-19</p>
        </div>
        <div
          className="text-[9px] font-bold px-2 py-0.5 rounded"
          style={{ background: "rgba(251,191,36,0.15)", color: "#fbbf24" }}
        >
          💎 Polyglot
        </div>
      </div>

      {/* 単語カード一覧 — §5-4 準拠レイアウト */}
      <div className="px-4 py-3 space-y-2" style={{ background: "rgba(9,9,11,0.6)" }}>
        {wordCards.map((card, i) => (
          <motion.div
            key={card.word}
            initial={{ opacity: 0, x: 6 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 + i * 0.08, duration: 0.3 }}
            className="flex items-center justify-between rounded-lg px-3 py-2"
            style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}
          >
            <div className="flex items-center gap-2">
              <span
                className="text-xs font-bold text-zinc-400"
                style={{
                  fontFamily: "'Noto Naskh Arabic','Noto Sans Arabic',serif",
                  direction: "rtl",
                }}
              >
                {card.word}
              </span>
              <span
                className="text-[8px] px-1 rounded"
                style={{ background: "rgba(251,191,36,0.12)", color: "#d97706" }}
              >
                {card.pos}
              </span>
            </div>
            <span className="text-[10px] text-zinc-500">{card.ja}</span>
          </motion.div>
        ))}
        {/* フッター */}
        <p className="text-[8px] text-zinc-700 text-center pt-1">
          jsPDF × html2canvas — A4 出力対応
        </p>
      </div>
    </motion.div>
  );
}

// ── メインの機能カードデータ ───────────────────────────────────────────────────
const FEATURES = [
  {
    letter:       "A",
    icon:         "🌐",
    tagline:      "Infinite Materials",
    title:        "無限の教材生成",
    description:
      "教材を待つ時代は終わった。ウェブのすべてが、あなたの教室になる。",
    accentBar:    DIAMOND_BAR,
    accentColor:  "#a78bfa",
    accentBg:     "rgba(168,85,247,0.06)",
    accentBorder: "rgba(168,85,247,0.22)",
    glowColor:    "rgba(168,85,247,0.15)",
    MiniVisual:   PortfolioMiniVisual,
  },
  {
    letter:       "B",
    icon:         "⚡",
    tagline:      "Neural Flash Mode",
    title:        "走馬灯モード",
    description:
      "0.1秒に刻む、語彙の閃光。サイバーパンクな没入感で、脳に異国のリズムを直接書き込む。",
    accentBar:    "linear-gradient(90deg,#3b82f6,#06b6d4,#10b981)",
    accentColor:  "#38bdf8",
    accentBg:     "rgba(59,130,246,0.06)",
    accentBorder: "rgba(59,130,246,0.22)",
    glowColor:    "rgba(6,182,212,0.15)",
    MiniVisual:   AIMiniVisual,
  },
  {
    letter:       "C",
    icon:         "🎮",
    tagline:      "Level. Rank. Proof.",
    title:        "RPGステータス",
    description:
      "積み上げた語彙は、あなたの『格』。レベルとランクが、孤独な学習の足跡を証明する。",
    accentBar:    "linear-gradient(90deg,#f59e0b,#d97706,#b45309)",
    accentColor:  "#fbbf24",
    accentBg:     "rgba(251,191,36,0.06)",
    accentBorder: "rgba(251,191,36,0.22)",
    glowColor:    "rgba(251,191,36,0.12)",
    MiniVisual:   PDFMiniVisual,
  },
] as const;

// ────────────────────────────────────────────────────────────────────────────

function FeatureCard({
  feature,
  index,
}: {
  feature: (typeof FEATURES)[number];
  index: number;
}) {
  const ref  = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      // スクロール in-view アニメーション
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, ease: "easeOut", delay: index * 0.13 }}
      // §3-1 gacha-pop: spring がオーバーシュート (scale 1.07 ピーク) → settle 1.04
      // transition を whileHover 内に定義して props の重複を回避
      whileHover={{
        scale: 1.04,
        y: -10,
        boxShadow: `0 24px 48px -8px ${feature.glowColor}, 0 0 0 1px ${feature.accentBorder}`,
        transition: {
          scale:     { type: "spring", stiffness: 420, damping: 16 },
          y:         { type: "spring", stiffness: 420, damping: 16 },
          boxShadow: { duration: 0.25 },
        },
      }}
      className="relative flex flex-col rounded-2xl overflow-hidden cursor-default"
      style={{
        // §1-2 Glassmorphism: dark sidebar dropdown クラスに相当
        background:     feature.accentBg,
        backdropFilter: "blur(4px)",         // backdrop-blur-sm
        border:         `1px solid ${feature.accentBorder}`,
        boxShadow:      `0 8px 32px -8px ${feature.glowColor}`,
      }}
    >
      {/* 上部アクセントライン */}
      <div
        className="h-[2px] w-full shrink-0"
        style={{ background: feature.accentBar }}
      />

      {/* カード本文 */}
      <div className="flex flex-col flex-1 p-6 gap-5">

        {/* ヘッダー */}
        <div className="flex items-start gap-3">
          {/* レターバッジ */}
          <div
            className="shrink-0 w-9 h-9 rounded-xl flex items-center justify-center text-sm font-bold"
            style={{ background: feature.accentBg, border: `1px solid ${feature.accentBorder}`, color: feature.accentColor }}
          >
            {feature.letter}
          </div>
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-widest mb-0.5" style={{ color: feature.accentColor }}>
              {feature.tagline}
            </p>
            <h3 className="text-base font-bold text-white leading-tight">
              {feature.title}
            </h3>
          </div>
        </div>

        {/* ミニビジュアル */}
        <feature.MiniVisual />

        {/* 説明文 */}
        <p className="text-sm text-zinc-400 leading-relaxed mt-auto">
          {feature.description}
        </p>

        {/* フッターリンク風ラベル */}
        <div className="flex items-center gap-1.5 pt-1 border-t" style={{ borderColor: feature.accentBorder }}>
          <span className="text-xs font-medium" style={{ color: feature.accentColor }}>
            詳しく見る
          </span>
          <motion.span
            className="text-xs"
            style={{ color: feature.accentColor }}
            animate={{ x: [0, 3, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut", delay: index * 0.3 }}
          >
            →
          </motion.span>
        </div>
      </div>
    </motion.div>
  );
}

// ────────────────────────────────────────────────────────────────────────────

export default function FeaturesSection() {
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-80px" });

  return (
    <section className="relative bg-neutral-950 overflow-hidden py-28 lg:py-36">

      {/* ── 背景オーブ (ヒーローから続く薄いグロー) ─────────────────────── */}
      <div className="absolute inset-0 pointer-events-none">
        {/* ヒーローから引き継ぐ Purple — 左上 */}
        <div
          className="absolute -top-60 -left-60 w-[700px] h-[700px] rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(168,85,247,0.07) 0%, transparent 60%)",
            filter: "blur(80px)",
          }}
        />
        {/* Blue — 右中央 */}
        <div
          className="absolute top-1/4 -right-40 w-[500px] h-[500px] rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(59,130,246,0.06) 0%, transparent 60%)",
            filter: "blur(80px)",
          }}
        />
        {/* Amber — 左下 */}
        <div
          className="absolute -bottom-40 left-1/4 w-[400px] h-[400px] rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(251,191,36,0.05) 0%, transparent 60%)",
            filter: "blur(80px)",
          }}
        />
        {/* 上端フェード (hero との接続) */}
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-neutral-950 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-14">

        {/* ── セクションヘッダー ────────────────────────────────────────── */}
        <div ref={headerRef} className="text-center mb-16 lg:mb-20">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.45 }}
            className="text-[11px] font-semibold uppercase tracking-[0.2em] mb-4"
            style={{ color: "#a78bfa" }}
          >
            ✦ Core Features ✦
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="text-[clamp(2rem,4.5vw,3.2rem)] font-bold text-white leading-tight tracking-tight"
          >
            言語を、
            <span
              style={{
                background: DIAMOND_BAR,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              資産
            </span>
            として扱う。
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.22 }}
            className="mt-4 text-zinc-500 text-base max-w-xl mx-auto leading-relaxed"
          >
            単なる暗記アプリではない。あなたの語彙を{" "}
            <span className="text-zinc-300">Bronze → Diamond</span>{" "}
            へと育てる、3つのコアエンジン。
          </motion.p>
        </div>

        {/* ── フィーチャーカードグリッド ───────────────────────────────── */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6">
          {FEATURES.map((feature, i) => (
            <FeatureCard key={feature.letter} feature={feature} index={i} />
          ))}
        </div>

        {/* ── 対応言語バッジ ────────────────────────────────────────────── */}
        <LanguageBadgeStrip />

      </div>
    </section>
  );
}

// ────────────────────────────────────────────────────────────────────────────

function LanguageBadgeStrip() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <div ref={ref} className="mt-20 lg:mt-24">
      {/* ラベル */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 0.4 }}
        className="text-center text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-600 mb-6"
      >
        対応言語
      </motion.p>

      {/* バッジ行 */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="flex flex-wrap justify-center gap-2.5"
      >
        {LANGUAGES.map((lang, i) => (
          <motion.div
            key={lang.label}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.12 + i * 0.07, duration: 0.35, ease: [0.34, 1.56, 0.64, 1] }}
            className="group relative"
          >
            <div
              className="flex items-center gap-2 px-3 py-2 rounded-xl transition-colors duration-150"
              style={
                lang.special
                  ? {
                      // Arabic: 特別ハイライト
                      background: "rgba(168,85,247,0.10)",
                      border: "1px solid rgba(168,85,247,0.35)",
                    }
                  : {
                      background: "rgba(255,255,255,0.03)",
                      border: "1px solid rgba(255,255,255,0.07)",
                    }
              }
            >
              <span className="text-xl leading-none" aria-hidden>{lang.flag}</span>
              <div>
                <p
                  className={`text-[11px] font-semibold leading-none ${
                    lang.special ? "" : "text-zinc-400"
                  }`}
                  style={lang.special ? { color: "#a78bfa" } : {}}
                  dir={lang.isRTL ? "rtl" : "ltr"}
                >
                  {lang.native}
                </p>
                <p className="text-[9px] text-zinc-700 leading-none mt-0.5">{lang.label}</p>
              </div>
              {/* Arabic 専用バッジ */}
              {lang.special && (
                <span
                  className="ml-1 text-[8px] font-bold px-1.5 py-0.5 rounded-full"
                  style={{ background: "rgba(168,85,247,0.18)", color: "#a78bfa" }}
                >
                  RTL
                </span>
              )}
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Arabic プロのこだわり注釈 */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, delay: 0.85 }}
        className="mt-8 max-w-xl mx-auto text-center"
      >
        <div
          className="inline-flex items-start gap-3 px-5 py-4 rounded-2xl text-left"
          style={{
            background: "rgba(168,85,247,0.06)",
            border: "1px solid rgba(168,85,247,0.18)",
          }}
        >
          {/* Arabic テキストサンプル */}
          <span
            className="text-2xl leading-none shrink-0 mt-0.5"
            style={{
              fontFamily: "'Noto Naskh Arabic','Noto Sans Arabic',serif",
              color: "#a78bfa",
            }}
            dir="rtl"
            aria-hidden
          >
            ب
          </span>
          <div>
            <p className="text-[11px] font-semibold text-zinc-300 mb-1">
              アラビア語は「日付重視のミニマルデザイン」
            </p>
            <p className="text-[10px] text-zinc-500 leading-relaxed">
              アラビア語特有の右から左（RTL）の文字組みと、
              <code className="text-[9px] text-zinc-600 bg-zinc-800 px-1 py-0.5 rounded mx-0.5">
                arabic-persian-reshaper
              </code>
              による文字結合処理を実装。学習日・登録日を軸にしたミニマルなカード設計で、
              美しさと実用性を両立したプロ仕様の管理を実現。
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
