"use client";

import { useEffect } from "react";
import { motion, useAnimation } from "framer-motion";
import RankSimulator from "@/components/RankSimulator";

// ── §6 対応言語一覧 ──────────────────────────────────────────────────────────
const LANGUAGES = [
  { flag: "🇸🇦", native: "العربية" },
  { flag: "🇯🇵", native: "日本語" },
  { flag: "🇷🇺", native: "Русский" },
  { flag: "🇺🇸", native: "English" },
  { flag: "🇨🇳", native: "中文" },
  { flag: "🇪🇸", native: "Español" },
  { flag: "🇫🇷", native: "Français" },
  { flag: "🇩🇪", native: "Deutsch" },
  { flag: "🇰🇷", native: "한국어" },
];

// Diamond グラデーション (§1-1)
const DIAMOND_BAR =
  "linear-gradient(90deg,#a855f7,#3b82f6,#06b6d4,#10b981,#eab308)";
const DIAMOND_CARD =
  "linear-gradient(135deg,rgba(168,85,247,0.10) 0%,rgba(59,130,246,0.08) 100%)";

// ────────────────────────────────────────────────────────────────────────────

/** 背景グラデーションオーブ（Diamond カラーパレットで浮遊） */
function BackgroundOrbs() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {/* Purple orb — top-left */}
      <motion.div
        aria-hidden
        animate={{ x: [0, 50, -25, 0], y: [0, -40, 30, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-40 -left-40 w-[700px] h-[700px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(168,85,247,0.18) 0%, transparent 65%)",
          filter: "blur(72px)",
        }}
      />
      {/* Blue orb — center-right */}
      <motion.div
        aria-hidden
        animate={{ x: [0, -35, 45, 0], y: [0, 50, -30, 0] }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 4,
        }}
        className="absolute top-1/3 -right-48 w-[600px] h-[600px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(59,130,246,0.14) 0%, transparent 65%)",
          filter: "blur(72px)",
        }}
      />
      {/* Cyan orb — bottom-center */}
      <motion.div
        aria-hidden
        animate={{ x: [0, 30, -50, 0], y: [0, -50, 25, 0] }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 8,
        }}
        className="absolute -bottom-32 left-1/3 w-[500px] h-[500px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(6,182,212,0.12) 0%, transparent 65%)",
          filter: "blur(72px)",
        }}
      />
      {/* Amber orb — top-right */}
      <motion.div
        aria-hidden
        animate={{ x: [0, -25, 35, 0], y: [0, 40, -15, 0] }}
        transition={{
          duration: 28,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 12,
        }}
        className="absolute top-10 right-1/4 w-[350px] h-[350px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(234,179,8,0.09) 0%, transparent 65%)",
          filter: "blur(72px)",
        }}
      />
      {/* Emerald orb — center-left */}
      <motion.div
        aria-hidden
        animate={{ x: [0, 40, -20, 0], y: [0, -30, 45, 0] }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 6,
        }}
        className="absolute top-1/2 -left-20 w-[300px] h-[300px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(16,185,129,0.08) 0%, transparent 65%)",
          filter: "blur(60px)",
        }}
      />

      {/* フィルムグレイン (cinema-chromatic 質感) */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.028]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundSize: "192px 192px",
        }}
      />

      {/* 下部グラデーションフェード */}
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-neutral-950 to-transparent" />
      {/* 上部グラデーション */}
      <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-neutral-950 to-transparent" />
    </div>
  );
}

// ────────────────────────────────────────────────────────────────────────────

/** テキスト出現 + cinema-text-glitch 演出コントローラー */
function useGlitchSequence(delay = 0.2) {
  const controls = useAnimation();

  useEffect(() => {
    async function run() {
      // フェードイン
      await controls.start({
        opacity: 1,
        y: 0,
        transition: { duration: 0.55, ease: "easeOut", delay },
      });
      // cinema-text-glitch: translate(1px, -1px) を数回適用 (§3-1)
      await controls.start({
        x: [0, 1, -1, 1, 0],
        y: [0, -1, 1, -1, 0],
        transition: { duration: 0.35, ease: "easeOut", times: [0, 0.25, 0.5, 0.75, 1] },
      });
      await controls.start({ x: 0, y: 0, transition: { duration: 0.1 } });
    }
    run();
  }, [controls, delay]);

  return controls;
}

// ────────────────────────────────────────────────────────────────────────────

export default function HeroSection() {
  const headlineControls = useGlitchSequence(0.25);

  return (
    <section className="relative min-h-screen bg-neutral-950 overflow-hidden flex items-center">
      <BackgroundOrbs />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-14 py-24 lg:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_440px] xl:grid-cols-[1fr_500px] gap-14 lg:gap-20 items-center">

          {/* ── 左カラム: コピーライティング + CTA ──────────────────────── */}
          <div className="space-y-8 lg:space-y-10">

            {/* バッジラベル */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide uppercase"
              style={{
                background: DIAMOND_CARD,
                border: "1px solid rgba(168,85,247,0.35)",
                color: "#a78bfa",
              }}
            >
              <span aria-hidden>🗺️</span>
              <span>マイナー言語の探求者へ</span>
            </motion.div>

            {/* メインキャッチコピー（cinema-text-glitch） */}
            <div className="overflow-visible">
              <motion.h1
                initial={{ opacity: 0, y: 32 }}
                animate={headlineControls}
                className="text-[clamp(2.4rem,5.5vw,4.2rem)] font-bold leading-[1.12] tracking-tight"
              >
                {/* 1行目: 白 */}
                <span className="block text-white">
                  言葉は、あなただけの
                </span>
                {/* 2行目: Diamond グラデーション */}
                <span
                  className="block"
                  style={{
                    background: DIAMOND_BAR,
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  『聖域』になる。
                </span>
              </motion.h1>
            </div>

            {/* サブコピー */}
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: "easeOut", delay: 0.55 }}
              className="text-[clamp(1rem,2vw,1.125rem)] text-zinc-400 leading-[1.85] max-w-[520px]"
            >
              <strong className="text-zinc-200 font-semibold">
                教材がない。辞書が足りない。
              </strong>
              <br />
              そんな孤独な探求は、もう終わりだ。
              <br />
              ウェブの深淵から、あなただけの読解教材を無限に生成する。
              <br />
              作家の審美眼とRPGの熱狂が、マイナー言語の荒野を
              <strong className="text-zinc-200 font-semibold">
                『庭園』
              </strong>
              へと変える。
            </motion.p>

            {/* 対応言語フラグ一覧 (§6) */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: "easeOut", delay: 0.7 }}
              className="flex flex-wrap gap-2"
            >
              {LANGUAGES.map((lang, i) => (
                <motion.div
                  key={lang.native}
                  initial={{ opacity: 0, scale: 0.75 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.72 + i * 0.055, duration: 0.3, ease: "easeOut" }}
                  className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg"
                  style={{
                    background: "rgba(255,255,255,0.035)",
                    border: "1px solid rgba(255,255,255,0.07)",
                  }}
                >
                  <span className="text-lg leading-none" aria-hidden>{lang.flag}</span>
                  <span className="text-[11px] text-zinc-500 leading-none">{lang.native}</span>
                </motion.div>
              ))}
            </motion.div>

            {/* CTA ボタン (gacha-glow × Diamond) */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: "easeOut", delay: 0.9 }}
              className="space-y-3"
            >
              {/* ボタン本体 */}
              <motion.a
                href="https://arabiclearning-eight.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-flex items-center gap-3 px-8 py-4 rounded-2xl text-white font-bold text-base sm:text-lg transition-transform duration-150 active:scale-[0.97]"
                style={{ background: DIAMOND_BAR }}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                // §3-1 gacha-glow: Diamond カラーで pulsing glow (§1-1 boxShadow 値)
                animate={{
                  boxShadow: [
                    "0 0 22px rgba(168,85,247,0.35), 0 0 0px rgba(59,130,246,0)",
                    "0 0 42px rgba(168,85,247,0.75), 0 0 28px rgba(59,130,246,0.4)",
                    "0 0 22px rgba(168,85,247,0.35), 0 0 0px rgba(59,130,246,0)",
                  ],
                }}
                transition={{
                  boxShadow: {
                    duration: 1.5,   // §3-1 gacha-glow: 1.5s ease-in-out infinite
                    repeat: Infinity,
                    ease: "easeInOut",
                  },
                }}
              >
                {/* 内側のグラデーション輝き */}
                <span
                  aria-hidden
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{
                    background:
                      "linear-gradient(135deg,rgba(255,255,255,0.15) 0%,transparent 60%)",
                  }}
                />
                <span aria-hidden className="text-xl relative z-10">🗺️</span>
                <span className="relative z-10">
                  聖域への扉を、今すぐ開く
                </span>
                <motion.span
                  aria-hidden
                  className="relative z-10 text-white/75"
                  animate={{ x: [0, 3, 0] }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                >
                  →
                </motion.span>
              </motion.a>

              <p className="text-[11px] text-zinc-700 pl-1">
                無料でスタート · クレジットカード不要
              </p>
            </motion.div>
          </div>

          {/* ── 右カラム: ランク シミュレーター 体験デモ ────────────────── */}
          <motion.div
            initial={{ opacity: 0, x: 28, scale: 0.96 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.4 }}
            className="relative"
          >
            {/* 「体験デモ」ラベル */}
            <div className="flex items-center gap-3 mb-5">
              <div
                className="h-px flex-1"
                style={{
                  background:
                    "linear-gradient(90deg, transparent, rgba(168,85,247,0.45))",
                }}
              />
              <span
                className="text-[10px] font-semibold uppercase tracking-[0.18em] shrink-0"
                style={{ color: "#a78bfa" }}
              >
                ✦ 体験デモ ✦
              </span>
              <div
                className="h-px flex-1"
                style={{
                  background:
                    "linear-gradient(90deg, rgba(168,85,247,0.45), transparent)",
                }}
              />
            </div>

            {/* グラデーションボーダーラッパー */}
            <div
              className="rounded-3xl p-[1.5px]"
              style={{
                background:
                  "linear-gradient(135deg,rgba(168,85,247,0.6) 0%,rgba(59,130,246,0.35) 40%,rgba(6,182,212,0.35) 70%,rgba(16,185,129,0.25) 100%)",
              }}
            >
              {/* ガラスカード本体 */}
              <div
                className="rounded-[22px] p-6 sm:p-8"
                style={{
                  background: "rgba(9,9,11,0.88)",
                  backdropFilter: "blur(24px)",
                }}
              >
                <RankSimulator />
              </div>
            </div>

            {/* 右上コーナーグロー装飾 */}
            <div
              aria-hidden
              className="absolute -top-10 -right-10 w-40 h-40 rounded-full pointer-events-none"
              style={{
                background:
                  "radial-gradient(circle, rgba(168,85,247,0.25) 0%, transparent 70%)",
                filter: "blur(24px)",
              }}
            />
            {/* 左下コーナーグロー装飾 */}
            <div
              aria-hidden
              className="absolute -bottom-6 -left-6 w-28 h-28 rounded-full pointer-events-none"
              style={{
                background:
                  "radial-gradient(circle, rgba(6,182,212,0.18) 0%, transparent 70%)",
                filter: "blur(20px)",
              }}
            />

            {/* カード下のサブテキスト */}
            <p className="mt-4 text-center text-[11px] text-zinc-700">
              スライダーを動かしてランクアップを体験
            </p>
          </motion.div>

        </div>
      </div>

      {/* ページ下端スクロールヒント */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] text-zinc-700 uppercase tracking-widest">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          className="w-px h-8 rounded-full"
          style={{
            background:
              "linear-gradient(180deg, rgba(168,85,247,0.6), transparent)",
          }}
        />
      </motion.div>
    </section>
  );
}
