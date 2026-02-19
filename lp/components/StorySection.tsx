"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const DIAMOND_BAR =
  "linear-gradient(90deg,#a855f7,#3b82f6,#06b6d4,#10b981,#eab308)";

// 本文を自然な区切りで分割（資産自慢を排除し、探求者・教育者向けのトーンへ）
const QUOTE_PARTS = [
  {
    text: "私は作家であり、一人の言語オタクです。",
    highlight: false,
  },
  {
    text: "アラビア語やロシア語……マイナー言語の深淵に潜ろうとする時、私たちはいつも",
    highlight: false,
  },
  {
    text: "『教材の不在』という壁に突き当たります。",
    highlight: true,
  },
  {
    text: "だからこそ、ウェブ上のあらゆるテキストを、最高の教材へと昇華させるシステムを構築しました。",
    highlight: false,
  },
  {
    text: "語彙を増やすことは、誰にも奪われない知的な『資産』を積み上げること。",
    highlight: true,
  },
  {
    text: "このアプリは、マイナー言語を愛し、その文化を護り、伝えようとする探求者たちのための司令塔です。",
    highlight: false,
  },
];

export default function StorySection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      ref={ref}
      className="relative bg-neutral-950 overflow-hidden py-28 lg:py-40"
    >
      {/* ── 背景: 中央集中のソフトグロー ────────────────────────────── */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          animate={{ scale: [1, 1.08, 1], opacity: [0.5, 0.7, 0.5] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
                     w-[800px] h-[500px] rounded-full"
          style={{
            background:
              "radial-gradient(ellipse, rgba(168,85,247,0.07) 0%, rgba(59,130,246,0.04) 40%, transparent 70%)",
            filter: "blur(80px)",
          }}
        />
        <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-neutral-950 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-neutral-950 to-transparent" />
      </div>

      <div className="relative z-10 max-w-3xl mx-auto px-6 lg:px-10">

        {/* オーバーライン */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.45 }}
          className="text-center text-[11px] font-semibold uppercase tracking-[0.2em] mb-12"
          style={{ color: "#a78bfa" }}
        >
          ✦ From the Developer ✦
        </motion.p>

        {/* 開き大括弧（装飾） */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          aria-hidden
          className="text-[7rem] leading-none font-bold mb-2 select-none"
          style={{
            background: DIAMOND_BAR,
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            lineHeight: 0.8,
          }}
        >
          「
        </motion.div>

        {/* 本文 — 行ごとにスタガーイン */}
        <div className="space-y-3 pl-2">
          {QUOTE_PARTS.map((part, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, ease: "easeOut", delay: 0.2 + i * 0.1 }}
              className={[
                "text-[clamp(1.1rem,2.2vw,1.375rem)]",
                "leading-[1.9]",
                "tracking-wide",
                part.highlight
                  ? "font-bold text-white"
                  : "text-zinc-400 font-normal",
              ].join(" ")}
            >
              {part.highlight ? (
                <span
                  style={{
                    background: DIAMOND_BAR,
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  {part.text}
                </span>
              ) : (
                part.text
              )}
            </motion.p>
          ))}
        </div>

        {/* 閉じ括弧 + 署名 */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.85 }}
          className="mt-8 flex items-end justify-between"
        >
          <div
            aria-hidden
            className="text-[7rem] font-bold select-none leading-none"
            style={{
              background: DIAMOND_BAR,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              lineHeight: 0.7,
            }}
          >
            」
          </div>

          {/* 署名 */}
          <div className="text-right">
            <div className="flex items-center gap-3 justify-end mb-1">
              {/* Diamond グラデーション アバター */}
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold"
                style={{ background: DIAMOND_BAR }}
              >
                YI
              </div>
              <div>
                <p className="text-xs font-semibold text-white">アプリ開発者</p>
                <p className="text-[10px] text-zinc-600">YukiIshibashi</p>
              </div>
            </div>
            {/* Diamond ゲージ（装飾） */}
            <div className="flex justify-end items-center gap-1.5">
              <span className="text-[10px] text-zinc-600">💎 Diamond</span>
              <div className="w-16 h-[2px] rounded-full" style={{ background: DIAMOND_BAR }} />
            </div>
          </div>
        </motion.div>

        {/* 区切り線 */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={inView ? { scaleX: 1 } : {}}
          transition={{ duration: 0.7, ease: "easeOut", delay: 1.0 }}
          className="mt-14 h-px origin-left"
          style={{ background: "linear-gradient(90deg, rgba(168,85,247,0.4), transparent)" }}
        />
      </div>
    </section>
  );
}
