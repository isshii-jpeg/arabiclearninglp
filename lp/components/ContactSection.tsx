"use client";

import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";

const CONTACT_EMAIL = "bsbraveshine777@gmail.com";

const DIAMOND_BAR =
  "linear-gradient(90deg,#a855f7,#3b82f6,#06b6d4,#10b981,#eab308)";

const SUBJECT_OPTIONS = [
  "機能追加リクエスト",
  "言語リクエスト",
  "バグ報告",
  "コラボレーション",
  "その他",
] as const;

type FormState = {
  name:    string;
  email:   string;
  subject: string;
  message: string;
};

// §1-2 Glassmorphism: ホバーツールチップ相当のインプットスタイル
const inputBase: React.CSSProperties = {
  background:     "rgba(39,39,42,0.7)",   // zinc-800/70
  backdropFilter: "blur(4px)",             // backdrop-blur-sm
  border:         "1px solid rgba(63,63,70,0.8)", // border-zinc-700
  borderRadius:   "0.75rem",
  color:          "#fff",
  width:          "100%",
  outline:        "none",
  transition:     "border-color 150ms",   // §3-2: duration-150
};

export default function ContactSection() {
  const ref   = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const [form, setForm] = useState<FormState>({
    name: "", email: "", subject: SUBJECT_OPTIONS[0], message: "",
  });
  const [focused, setFocused]   = useState<keyof FormState | null>(null);
  const [submitted, setSubmitted] = useState(false);

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;

    const body = encodeURIComponent(
      `お名前: ${form.name}\nメールアドレス: ${form.email}\n\n${form.message}`
    );
    const subject = encodeURIComponent(`[LP問い合わせ] ${form.subject}`);
    window.open(
      `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`,
      "_blank"
    );
    setSubmitted(true);
  }

  const accentBorder = (field: keyof FormState) =>
    focused === field
      ? "rgba(168,85,247,0.6)"
      : "rgba(63,63,70,0.8)";

  return (
    <section
      ref={ref}
      className="relative bg-neutral-950 overflow-hidden py-28 lg:py-36"
    >
      {/* 背景オーブ（暖かみのある amber → 接続感） */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(168,85,247,0.06) 0%, transparent 65%)",
            filter: "blur(80px)",
          }}
        />
        <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-neutral-950 to-transparent" />
      </div>

      <div className="relative z-10 max-w-2xl mx-auto px-6 lg:px-10">

        {/* ── ヘッダー ──────────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <p
            className="text-[11px] font-semibold uppercase tracking-[0.2em] mb-4"
            style={{ color: "#a78bfa" }}
          >
            ✦ Contact ✦
          </p>
          <h2
            className="text-[clamp(1.75rem,4vw,2.6rem)] font-bold text-white leading-tight"
          >
            機能追加・言語リクエストを
            <br />
            受け付け中
          </h2>
          <p className="mt-4 text-zinc-500 text-sm leading-relaxed">
            新しい言語の追加、機能改善のご要望など、
            <br className="hidden sm:block" />
            お気軽にメッセージをお送りください。
          </p>
        </motion.div>

        {/* ── フォームカード (§1-2 Glassmorphism) ──────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="rounded-2xl p-8"
          style={{
            // §1-2: bg-white/95 dark:bg-zinc-800/95 backdrop-blur-sm の dark 版
            background:     "rgba(24,24,27,0.85)",
            backdropFilter: "blur(4px)",
            border:         "1px solid rgba(63,63,70,0.6)",
            boxShadow:      "0 8px 40px -8px rgba(0,0,0,0.6)",
          }}
        >
          <AnimatePresence mode="wait">
            {submitted ? (
              /* 送信完了 */
              <motion.div
                key="done"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, ease: [0.34, 1.56, 0.64, 1] }}
                className="text-center py-8 space-y-4"
              >
                <motion.div
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="text-5xl"
                >
                  💎
                </motion.div>
                <h3 className="text-lg font-bold text-white">
                  メールアプリが開きました
                </h3>
                <p className="text-sm text-zinc-400">
                  送信先:{" "}
                  <span className="text-violet-400">{CONTACT_EMAIL}</span>
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setForm({ name: "", email: "", subject: SUBJECT_OPTIONS[0], message: "" });
                  }}
                  className="mt-2 text-xs text-zinc-600 hover:text-zinc-400 transition-colors"
                >
                  別のメッセージを送る →
                </button>
              </motion.div>
            ) : (
              /* フォーム本体 */
              <motion.form
                key="form"
                initial={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit}
                className="space-y-5"
                noValidate
              >
                {/* 名前 + メール（2列） */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <LabeledInput
                    label="お名前"
                    name="name"
                    type="text"
                    placeholder="山田 太郎"
                    value={form.name}
                    onChange={handleChange}
                    onFocus={() => setFocused("name")}
                    onBlur={() => setFocused(null)}
                    borderColor={accentBorder("name")}
                    required
                  />
                  <LabeledInput
                    label="メールアドレス"
                    name="email"
                    type="email"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={handleChange}
                    onFocus={() => setFocused("email")}
                    onBlur={() => setFocused(null)}
                    borderColor={accentBorder("email")}
                    required
                  />
                </div>

                {/* 件名（Select） */}
                <div className="space-y-1.5">
                  <label className="block text-[11px] font-semibold text-zinc-500 uppercase tracking-wider">
                    件名
                  </label>
                  <select
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    onFocus={() => setFocused("subject")}
                    onBlur={() => setFocused(null)}
                    className="text-sm px-4 py-3 appearance-none"
                    style={{
                      ...inputBase,
                      borderColor: accentBorder("subject"),
                    }}
                  >
                    {SUBJECT_OPTIONS.map(o => (
                      <option key={o} value={o} className="bg-zinc-900">
                        {o}
                      </option>
                    ))}
                  </select>
                </div>

                {/* メッセージ */}
                <div className="space-y-1.5">
                  <label className="block text-[11px] font-semibold text-zinc-500 uppercase tracking-wider">
                    メッセージ
                  </label>
                  <textarea
                    name="message"
                    rows={5}
                    placeholder="追加してほしい言語や機能について、お気軽にどうぞ…"
                    value={form.message}
                    onChange={handleChange}
                    onFocus={() => setFocused("message")}
                    onBlur={() => setFocused(null)}
                    required
                    className="text-sm px-4 py-3 resize-none leading-relaxed"
                    style={{
                      ...inputBase,
                      borderColor: accentBorder("message"),
                    }}
                  />
                </div>

                {/* 送信ボタン */}
                <div className="flex items-center justify-between gap-4 pt-1">
                  <p className="text-[10px] text-zinc-700 leading-relaxed">
                    送信先:{" "}
                    <span className="text-zinc-600">{CONTACT_EMAIL}</span>
                    <br />
                    ※ メールアプリが開きます
                  </p>
                  <motion.button
                    type="submit"
                    disabled={!form.name || !form.email || !form.message}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    animate={{
                      boxShadow: [
                        "0 0 14px rgba(168,85,247,0.30)",
                        "0 0 28px rgba(168,85,247,0.65)",
                        "0 0 14px rgba(168,85,247,0.30)",
                      ],
                    }}
                    transition={{
                      boxShadow: {
                        duration: 1.5,
                        repeat: Infinity,
                        ease: "easeInOut",
                      },
                    }}
                    className="shrink-0 inline-flex items-center gap-2 px-6 py-3 rounded-xl
                               text-sm font-bold text-white disabled:opacity-40
                               disabled:cursor-not-allowed transition-opacity"
                    style={{ background: DIAMOND_BAR }}
                  >
                    <span>送信する</span>
                    <span aria-hidden>✉️</span>
                  </motion.button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

// ── インプット補助コンポーネント ─────────────────────────────────────────────
type LabeledInputProps = {
  label:       string;
  name:        string;
  type:        string;
  placeholder: string;
  value:       string;
  onChange:    React.ChangeEventHandler<HTMLInputElement>;
  onFocus:     () => void;
  onBlur:      () => void;
  borderColor: string;
  required?:   boolean;
};

function LabeledInput({
  label, name, type, placeholder, value,
  onChange, onFocus, onBlur, borderColor, required,
}: LabeledInputProps) {
  return (
    <div className="space-y-1.5">
      <label className="block text-[11px] font-semibold text-zinc-500 uppercase tracking-wider">
        {label}
      </label>
      <input
        type={type}
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        onFocus={onFocus}
        onBlur={onBlur}
        required={required}
        className="text-sm px-4 py-3"
        style={{
          background:     "rgba(39,39,42,0.7)",
          backdropFilter: "blur(4px)",
          border:         `1px solid ${borderColor}`,
          borderRadius:   "0.75rem",
          color:          "#fff",
          width:          "100%",
          outline:        "none",
          transition:     "border-color 150ms",
        }}
      />
    </div>
  );
}
