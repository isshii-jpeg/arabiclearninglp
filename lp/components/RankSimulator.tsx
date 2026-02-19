"use client";

import { useState, useId } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RANKS, calculateLevel, getRank, getFillPct } from "@/lib/ranks";

// ── 定数 ──────────────────────────────────────────────────────────────────────
const MAX_WORDS = 3000;

// スライダー上のマイルストーンマーカー（ランク境界）
const MILESTONES = [
  { words: 0,    label: "0",     rank: "ブロンズ" },
  { words: 500,  label: "500",   rank: "シルバー" },
  { words: 1000, label: "1,000", rank: "ゴールド" },
  { words: 2000, label: "2,000", rank: "ダイヤ" },
] as const;

// クイックセットボタン（デモ用）
const QUICK_PRESETS = [
  { label: "0語",     value: 0 },
  { label: "250語",   value: 250 },
  { label: "750語",   value: 750 },
  { label: "1,500語", value: 1500 },
  { label: "2,500語", value: 2500 },
];

// ────────────────────────────────────────────────────────────────────────────

export default function RankSimulator() {
  const inputId = useId();
  const [wordCount, setWordCount] = useState(0);

  const rank    = getRank(wordCount);
  const level   = calculateLevel(wordCount);
  const fillPct = getFillPct(wordCount, rank);
  const wordsToNext =
    rank.rankJa === "ダイヤモンド" ? null : rank.nextMilestone - wordCount;

  function handleChange(val: number) {
    setWordCount(Math.min(MAX_WORDS, Math.max(0, val)));
  }

  return (
    <div className="w-full max-w-lg mx-auto space-y-4">

      {/* ── タイトル ─────────────────────────────────────────────────────── */}
      <div className="text-center">
        <h2 className="text-2xl font-bold text-white tracking-tight">
          🎮 ランク シミュレーター
        </h2>
        <p className="text-zinc-400 text-sm mt-1">
          語彙数を動かして、リアルタイムでランクを確認
        </p>
      </div>

      {/* ── 入力エリア ───────────────────────────────────────────────────── */}
      <div className="bg-zinc-900 rounded-2xl border border-zinc-800 p-6 space-y-5">

        {/* スライダー */}
        <div>
          <div className="flex items-center gap-3 mb-3">
            <label htmlFor={inputId} className="text-xs text-zinc-500 shrink-0">
              語彙数
            </label>
            {/* インライン数値入力 */}
            <input
              id={inputId}
              type="number"
              min={0}
              max={MAX_WORDS}
              value={wordCount}
              onChange={e => handleChange(Number(e.target.value))}
              className="w-28 bg-zinc-800 rounded-lg px-3 py-1.5 text-white text-base font-bold font-mono text-center
                         border focus:outline-none focus:ring-1 transition-colors"
              style={{ borderColor: rank.borderColor }}
            />
            <span className="text-zinc-400 text-sm">語</span>
            <span
              className="ml-auto text-sm font-bold"
              style={{ color: rank.labelColor }}
            >
              {rank.icon} {rank.rankJa}
            </span>
          </div>

          {/* レンジスライダー */}
          <div className="relative">
            {/* トラック（カラーオーバーレイ） */}
            <div className="relative h-5 flex items-center">
              {/* ベーストラック */}
              <div className="absolute inset-x-0 h-2 rounded-full bg-zinc-700" />
              {/* 塗りつぶし */}
              <motion.div
                className="absolute left-0 h-2 rounded-full pointer-events-none"
                animate={{ width: `${(wordCount / MAX_WORDS) * 100}%` }}
                transition={{ duration: 0.15 }}
                style={{ background: rank.barBg }}
              />
              <input
                type="range"
                min={0}
                max={MAX_WORDS}
                value={wordCount}
                onChange={e => handleChange(Number(e.target.value))}
                className="relative w-full h-2 bg-transparent appearance-none cursor-pointer z-10"
                style={
                  {
                    "--thumb-color": rank.labelColor,
                    accentColor: rank.labelColor,
                  } as React.CSSProperties
                }
              />
            </div>

            {/* マイルストーンマーカー */}
            <div className="relative h-7 mt-0.5 select-none">
              {MILESTONES.map(m => {
                const pct = (m.words / MAX_WORDS) * 100;
                const isActive = rank.min === m.words;
                return (
                  <button
                    key={m.words}
                    onClick={() => handleChange(m.words)}
                    className="absolute -translate-x-1/2 flex flex-col items-center gap-0.5
                               group transition-opacity"
                    style={{ left: `${pct}%` }}
                    title={`${m.rank} (${m.label}語)`}
                  >
                    <div
                      className="w-px h-2 transition-colors"
                      style={{
                        background: isActive ? rank.labelColor : "rgba(82,82,91,0.8)",
                      }}
                    />
                    <span
                      className="text-[9px] whitespace-nowrap transition-colors group-hover:text-zinc-300"
                      style={{ color: isActive ? rank.labelColor : "#52525b" }}
                    >
                      {m.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* クイックプリセット */}
        <div className="flex gap-2 flex-wrap">
          {QUICK_PRESETS.map(p => (
            <button
              key={p.value}
              onClick={() => handleChange(p.value)}
              className="px-2.5 py-1 rounded-lg text-[11px] font-medium border transition-all duration-150
                         active:scale-95"
              style={
                wordCount === p.value
                  ? {
                      background: rank.borderColor,
                      borderColor: rank.borderColor,
                      color: rank.labelColor,
                    }
                  : {
                      background: "rgba(39,39,42,0.5)",
                      borderColor: "rgba(63,63,70,0.5)",
                      color: "#71717a",
                    }
              }
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      {/* ── メインランクカード（AnimatePresence でランク切替アニメ） ──── */}
      <AnimatePresence mode="wait">
        <motion.div
          key={rank.rankJa}
          initial={{ opacity: 0, scale: 0.95, y: 12 }}
          animate={{ opacity: 1, scale: 1,    y: 0  }}
          exit={{    opacity: 0, scale: 0.95, y: -12 }}
          // §3-3 カード入場と同じ duration: 0.3 / easeOut
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="rounded-2xl p-6 overflow-hidden"
          style={{
            background:  rank.cardBg,
            border:      `1px solid ${rank.borderColor}`,
            boxShadow:   rank.glow,
          }}
        >
          {/* 上段: アイコン + ランク名 + レベル */}
          <div className="flex items-start gap-4 mb-5">
            {/* ランクアイコン（pop アニメーション） */}
            <motion.div
              key={rank.rankJa + "-icon"}
              initial={{ scale: 0.5, rotate: -8, opacity: 0 }}
              animate={{ scale: 1,   rotate: 0,  opacity: 1 }}
              transition={{ duration: 0.4, ease: [0.34, 1.56, 0.64, 1] }}
              className="text-5xl leading-none select-none"
            >
              {rank.icon}
            </motion.div>

            <div className="flex-1 min-w-0">
              <p
                className="text-xs font-bold uppercase tracking-wider"
                style={{ color: rank.labelColor }}
              >
                {rank.rankJa}
              </p>
              <p className="text-lg font-bold text-white leading-tight">
                {rank.title}
              </p>
              <p className="text-zinc-500 text-[11px] mt-0.5">
                {wordCount.toLocaleString()} 語 保存済み
              </p>
            </div>

            {/* レベル表示 */}
            <motion.div
              key={level}
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: 1,   opacity: 1 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="text-right shrink-0"
            >
              <p className="text-4xl font-bold text-white tabular-nums leading-none">
                Lv.<span style={{ color: rank.labelColor }}>{level}</span>
              </p>
              <p className="text-[10px] text-zinc-500 mt-1">レベル</p>
            </motion.div>
          </div>

          {/* ゲージエリア */}
          <div className="space-y-2">
            {/* 上段ラベル: ランク境界 + パーセント */}
            <div className="flex justify-between items-baseline">
              <span className="text-[10px] text-zinc-600 tabular-nums">
                {rank.min.toLocaleString()}語
              </span>
              <motion.span
                key={Math.round(fillPct)}
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
                className="text-xs font-bold tabular-nums"
                style={{ color: rank.labelColor }}
              >
                {fillPct.toFixed(1)}%
              </motion.span>
              <span className="text-[10px] text-zinc-600 tabular-nums">
                {rank.nextMilestone.toLocaleString()}語
              </span>
            </div>

            {/* ゲージバー本体 ── §3-2: duration 700ms */}
            <div className="h-2.5 rounded-full bg-white/10 overflow-hidden">
              <motion.div
                className="h-full rounded-full"
                // アニメーション開始を 3% にして空っぽ感をなくす（§5-2 参照）
                initial={{ width: "3%" }}
                animate={{ width: `${Math.max(3, fillPct)}%` }}
                transition={{ duration: 0.7, ease: "easeOut" }} // §3-2: 700ms
                style={{
                  background: rank.barBg,
                  boxShadow:  rank.glow,
                }}
              />
            </div>

            {/* 下段: 次のマイルストーンまでの残り語数 */}
            <div className="flex justify-between items-center">
              {wordsToNext !== null ? (
                <p className="text-[11px] text-zinc-500">
                  次のランクまで{" "}
                  <span
                    className="font-bold tabular-nums"
                    style={{ color: rank.labelColor }}
                  >
                    {wordsToNext.toLocaleString()}
                  </span>
                  語
                </p>
              ) : (
                <p className="text-[11px]" style={{ color: rank.labelColor }}>
                  🎉 最高ランク到達！
                </p>
              )}
              <p className="text-[10px] text-zinc-600">
                次回 Lv.{calculateLevel(wordCount) + 1} まで{" "}
                {10 - (wordCount % 10) === 10 ? 10 : 10 - (wordCount % 10)}語
              </p>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* ── ランクバッジ行（クリックで語数をジャンプ） ───────────────── */}
      <div className="grid grid-cols-4 gap-2">
        {/* RANKS は Diamond→Bronze 順なので reverse して Bronze→Diamond に */}
        {[...RANKS].reverse().map(r => {
          const isActive = r.rankJa === rank.rankJa;
          return (
            <motion.button
              key={r.rankJa}
              onClick={() => handleChange(r.min)}
              whileTap={{ scale: 0.95 }}
              className="rounded-xl p-3 text-center transition-all duration-150"
              style={{
                background:   isActive ? r.cardBg : "rgba(39,39,42,0.4)",
                border:       `1px solid ${isActive ? r.borderColor : "rgba(63,63,70,0.4)"}`,
                boxShadow:    isActive ? r.glow : "none",
                opacity:      isActive ? 1 : 0.45,
              }}
              title={`${r.rankJa}（${r.min}語〜）に設定`}
            >
              <div className="text-2xl mb-1 leading-none">{r.icon}</div>
              <p
                className="text-[9px] font-bold leading-tight"
                style={{ color: isActive ? r.labelColor : "#52525b" }}
              >
                {r.rankJa}
              </p>
              <p className="text-[8px] text-zinc-600 mt-0.5 tabular-nums">
                {r.min.toLocaleString()}語〜
              </p>
            </motion.button>
          );
        })}
      </div>

      <p className="text-center text-[10px] text-zinc-700">
        クリックでランク境界にジャンプ
      </p>
    </div>
  );
}
