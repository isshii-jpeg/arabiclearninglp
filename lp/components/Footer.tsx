"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";

// §1-1 Diamond グラデーション
const DIAMOND_BAR =
  "linear-gradient(90deg,#a855f7,#3b82f6,#06b6d4,#10b981,#eab308)";

// §3-1 sparkle-float: §6 対応言語のパレットで色付け
const SPARKLE_DEFS = [
  { x: -90, y: 0,  size: 5, color: "#a855f7", delay: 0.00 },
  { x: -60, y: 10, size: 4, color: "#3b82f6", delay: 0.08 },
  { x: -30, y: -5, size: 6, color: "#06b6d4", delay: 0.16 },
  { x:  -8, y:  8, size: 3, color: "#10b981", delay: 0.05 },
  { x:  18, y: -8, size: 5, color: "#eab308", delay: 0.12 },
  { x:  48, y:  5, size: 4, color: "#fbbf24", delay: 0.20 },
  { x:  75, y: -4, size: 6, color: "#a855f7", delay: 0.09 },
  { x: 100, y:  6, size: 3, color: "#06b6d4", delay: 0.25 },
] as const;

// ── Sparkle 単一粒子 ─────────────────────────────────────────────────────────
// §3-1 sparkle-float: translateY(-60px) scale(0.3) opacity(0) / 0.8s ease-out forwards
function Sparkle({
  x, y, size, color, delay,
}: (typeof SPARKLE_DEFS)[number]) {
  return (
    <motion.span
      aria-hidden
      initial={{ opacity: 1, y: 0, scale: 1 }}
      animate={{ opacity: 0, y: -60, scale: 0.3 }}       // §3-1 sparkle-float の値を厳守
      transition={{ duration: 0.8, ease: "easeOut", delay }} // §3-1: 0.8s ease-out forwards
      className="absolute pointer-events-none rounded-full"
      style={{
        width:     size,
        height:    size,
        left:      `calc(50% + ${x}px)`,
        bottom:    `calc(100% + ${-y}px)`,
        background: color,
        boxShadow: `0 0 ${size * 2}px ${color}`,
      }}
    />
  );
}

// ── Footer 本体 ──────────────────────────────────────────────────────────────
export default function Footer() {
  const ref    = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: false, margin: "-60px" });

  // sparkle-float を定期的に再トリガー
  const [sparkleKey, setSparkleKey] = useState(0);

  useEffect(() => {
    if (!inView) return;
    // 初回 1s 後に発火、以降 4s ごとにリピート
    const first = setTimeout(() => setSparkleKey(k => k + 1), 1000);
    const id    = setInterval(() => setSparkleKey(k => k + 1), 4000);
    return () => { clearTimeout(first); clearInterval(id); };
  }, [inView]);

  return (
    <footer
      ref={ref}
      className="relative overflow-hidden"
      style={{ background: "#000000" }}  // 漆黒
    >
      {/* ── cinema-chromatic ノイズレイヤー (§3-1 強め) ────────────── */}
      {/* Layer 1: 静的グレイン (ベース) */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          opacity: 0.055,
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundSize: "160px 160px",
        }}
      />
      {/* Layer 2: cinema-chromatic アニメーション付きグレイン (§3-1 cinema-chromatic) */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none animate-cinema-chromatic"
        style={{
          opacity: 0.035,
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='512' height='512'%3E%3Cfilter id='n2'%3E%3CfeTurbulence type='turbulence' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='3'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n2)'/%3E%3C/svg%3E")`,
          backgroundSize: "220px 220px",
          mixBlendMode: "screen",
        }}
      />

      {/* 上端グロー — 前セクションとの接続 */}
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent, rgba(168,85,247,0.3), rgba(59,130,246,0.3), transparent)" }}
      />

      {/* ── メインコンテンツ ────────────────────────────────────────── */}
      <div className="relative z-10 max-w-3xl mx-auto px-6 py-20 lg:py-28 text-center">

        {/* ロゴ / アプリ名 */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55 }}
          className="mb-3"
        >
          <span
            className="text-2xl font-black tracking-tight"
            style={{
              background: DIAMOND_BAR,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Multilingual Reader
          </span>
        </motion.div>

        {/* タグライン */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.45, delay: 0.1 }}
          className="text-zinc-600 text-sm tracking-wide mb-14"
        >
          マイナー言語の聖域へ、ようこそ。
        </motion.p>

        {/* 区切りライン */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={inView ? { scaleX: 1 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="h-px origin-center mb-14 mx-auto max-w-xs"
          style={{ background: "linear-gradient(90deg, transparent, rgba(168,85,247,0.3), transparent)" }}
        />

        {/* ── 最終 CTA + sparkle-float ────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, delay: 0.3 }}
          className="relative inline-block"
        >
          {/* §3-1 sparkle-float: inView 時にリピート起動 */}
          <AnimatePresence>
            {sparkleKey > 0 &&
              SPARKLE_DEFS.map((s, i) => (
                <Sparkle key={`${sparkleKey}-${i}`} {...s} />
              ))}
          </AnimatePresence>

          {/* CTA ボタン (gacha-glow × Diamond) */}
          <motion.a
            href="https://arabiclearning-eight.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            animate={{
              boxShadow: [
                "0 0 24px rgba(168,85,247,0.40), 0 0 0 rgba(59,130,246,0)",
                "0 0 48px rgba(168,85,247,0.80), 0 0 32px rgba(59,130,246,0.35)",
                "0 0 24px rgba(168,85,247,0.40), 0 0 0 rgba(59,130,246,0)",
              ],
            }}
            transition={{
              boxShadow: { duration: 1.5, repeat: Infinity, ease: "easeInOut" },
              scale:     { type: "spring", stiffness: 400, damping: 15 },
            }}
            className="relative inline-flex items-center gap-3 px-8 py-4 rounded-2xl
                       text-white font-bold text-base sm:text-lg overflow-hidden"
            style={{ background: DIAMOND_BAR }}
          >
            {/* 内側ハイライト */}
            <span
              aria-hidden
              className="absolute inset-0 rounded-2xl"
              style={{
                background: "linear-gradient(135deg,rgba(255,255,255,0.12) 0%,transparent 55%)",
              }}
            />
            <span aria-hidden className="relative z-10 text-xl">🗺️</span>
            <span className="relative z-10">
              聖域への扉を、今すぐ開く
            </span>
            <motion.span
              aria-hidden
              className="relative z-10 text-white/70"
              animate={{ x: [0, 4, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            >
              →
            </motion.span>
          </motion.a>

          {/* ボタン下注釈 */}
          <p className="mt-3 text-[11px] text-zinc-700">
            無料でスタート · クレジットカード不要
          </p>
        </motion.div>

        {/* ── フッターリンク行 ────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.4, delay: 0.6 }}
          className="mt-20 pt-8 border-t border-zinc-900 flex flex-col sm:flex-row
                     items-center justify-between gap-3 text-[11px] text-zinc-700"
        >
          <p>© 2026 Multilingual Reader. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <span
              className="font-medium"
              style={{ color: "#52525b" }}
            >
              Powered by Next.js · Tailwind · Framer Motion
            </span>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
