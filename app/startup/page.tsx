"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

/* ── Question Definitions ─────────────────────────────────────────── */
type QuestionType = "radio" | "checkbox" | "textarea";

interface Question {
  id: number;
  label: string;
  question: string;
  emphasis: string; // the serif-italic word
  type: QuestionType;
  options?: string[];
  placeholder?: string;
  minWords?: number;
}

const QUESTIONS: Question[] = [
  {
    id: 1,
    label: "Question 1 of 10",
    question: "What is your startup's",
    emphasis: "name?",
    type: "textarea",
    placeholder: "e.g. GrowGrid, FinFlow, MediTrack…",
  },
  {
    id: 2,
    label: "Question 2 of 10",
    question: "What problem are you",
    emphasis: "solving?",
    type: "textarea",
    placeholder: "Describe the core problem in at least 50 words…",
    minWords: 50,
  },
  {
    id: 3,
    label: "Question 3 of 10",
    question: "What stage is your",
    emphasis: "startup at?",
    type: "radio",
    options: ["Idea", "Pre-Seed", "Seed", "Series A+"],
  },
  {
    id: 4,
    label: "Question 4 of 10",
    question: "How much have you",
    emphasis: "raised so far?",
    type: "radio",
    options: ["$0", "$0 – $100k", "$100k – $500k", "$500k – $1M", "$1M+"],
  },
  {
    id: 5,
    label: "Question 5 of 10",
    question: "What is your primary",
    emphasis: "business model?",
    type: "radio",
    options: ["B2B", "B2C", "B2B2C", "Marketplace", "Subscription", "Freemium"],
  },
  {
    id: 6,
    label: "Question 6 of 10",
    question: "What industry or",
    emphasis: "vertical are you in?",
    type: "textarea",
    placeholder: "e.g. FinTech, HealthTech, EdTech, AgriTech…",
  },
  {
    id: 7,
    label: "Question 7 of 10",
    question: "Who is your",
    emphasis: "target customer?",
    type: "textarea",
    placeholder: "Describe your primary customer segment…",
  },
  {
    id: 8,
    label: "Question 8 of 10",
    question: "What are your key",
    emphasis: "metrics?",
    type: "textarea",
    placeholder: "MRR, DAU, active users, churn rate…",
  },
  {
    id: 9,
    label: "Question 9 of 10",
    question: "What type of support are",
    emphasis: "you looking for?",
    type: "checkbox",
    options: [
      "Capital",
      "Mentorship",
      "Network",
      "Partnerships",
      "Technical Help",
      "Marketing",
    ],
  },
  {
    id: 10,
    label: "Question 10 of 10",
    question: "What is your 12-month",
    emphasis: "growth goal?",
    type: "textarea",
    placeholder: "Describe your target milestones for the next 12 months…",
  },
];

const LETTER_MAP = ["A", "B", "C", "D", "E", "F"];

/* ── Main Component ───────────────────────────────────────────────── */
export default function InterviewPage() {
  const router = useRouter();
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string | string[]>>({});
  const [animating, setAnimating] = useState(false);
  const [direction, setDirection] = useState<"forward" | "back">("forward");

  const q = QUESTIONS[current];
  const progress = ((current + 1) / QUESTIONS.length) * 100;

  /* ── Answer Helpers ── */
  const getRadio = () => (answers[q.id] as string) ?? "";
  const getCheckbox = () => (answers[q.id] as string[]) ?? [];
  const getTextarea = () => (answers[q.id] as string) ?? "";

  const setRadio = (val: string) =>
    setAnswers((a) => ({ ...a, [q.id]: val }));

  const toggleCheckbox = (val: string) => {
    const cur = getCheckbox();
    setAnswers((a) => ({
      ...a,
      [q.id]: cur.includes(val) ? cur.filter((v) => v !== val) : [...cur, val],
    }));
  };

  const setTextarea = (val: string) =>
    setAnswers((a) => ({ ...a, [q.id]: val }));

  /* ── Navigation ── */
  const canProceed = () => {
    const ans = answers[q.id];
    if (!ans) return false;
    if (q.type === "textarea") {
      const str = ans as string;
      if (!str.trim()) return false;
      if (q.minWords) {
        const wordCount = str.trim().split(/\s+/).length;
        return wordCount >= q.minWords;
      }
      return true;
    }
    if (q.type === "checkbox") return (ans as string[]).length > 0;
    return true;
  };

  const navigate = (dir: "forward" | "back") => {
    if (animating) return;
    setDirection(dir);
    setAnimating(true);
    setTimeout(() => {
      if (dir === "forward") {
        if (current < QUESTIONS.length - 1) setCurrent((c) => c + 1);
        else router.push("/startup/profile");
      } else {
        if (current > 0) setCurrent((c) => c - 1);
      }
      setAnimating(false);
    }, 280);
  };

  return (
    <div className="font-body text-on-surface bg-surface min-h-screen mesh-gradient-bg overflow-hidden">
      {/* ── Progress Bar ── */}
      <div className="fixed top-0 left-0 w-full h-1.5 bg-surface-container-high z-50">
        <div
          className="h-full bg-primary-container transition-all duration-700 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* ── Header ── */}
      <header className="fixed top-0 left-0 w-full px-8 pt-6 pb-4 flex justify-end items-center z-40">
        <Link
          href="/"
          className="flex items-center gap-2 px-4 py-2 text-on-surface-variant hover:bg-surface-container-highest rounded-full transition-all group"
        >
          <span className="font-label text-sm uppercase tracking-widest">
            Exit
          </span>
          <CloseIcon />
        </Link>
      </header>

      {/* ── Main ── */}
      <main className="relative flex flex-col items-center justify-center min-h-screen px-6 py-24">
        <div
          className="max-w-3xl w-full flex flex-col gap-10 transition-all duration-280"
          style={{
            opacity: animating ? 0 : 1,
            transform: animating
              ? direction === "forward"
                ? "translateY(16px)"
                : "translateY(-16px)"
              : "translateY(0)",
            transition: "opacity 0.28s ease, transform 0.28s ease",
          }}
        >
          {/* ── Question Header ── */}
          <div className="space-y-5">
            <span className="inline-block font-label text-xs uppercase tracking-[0.2em] text-primary font-bold px-4 py-1.5 bg-secondary-container rounded-full">
              {q.label}
            </span>
            <h1 className="font-headline text-4xl md:text-6xl text-on-surface leading-tight tracking-tight">
              {q.question}{" "}
              <span className="italic font-normal text-primary">
                {q.emphasis}
              </span>
            </h1>
          </div>

          {/* ── Answer Card ── */}
          <div className="relative bg-white/70 backdrop-blur-3xl p-8 md:p-12 rounded-2xl shadow-[0px_20px_40px_rgba(22,28,39,0.06)] border border-white/40">
            {/* Radio */}
            {q.type === "radio" && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {q.options!.map((opt, i) => {
                  const active = getRadio() === opt;
                  return (
                    <button
                      key={opt}
                      onClick={() => setRadio(opt)}
                      className={`flex items-center justify-between p-5 rounded-full transition-all duration-200 text-left group ${
                        active
                          ? "bg-primary-container text-on-primary-container ring-2 ring-primary"
                          : "bg-surface-container-lowest text-on-surface hover:bg-surface-container-high border border-outline-variant/10"
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <span
                          className={`font-bold text-lg ${
                            active
                              ? "opacity-50"
                              : "text-on-surface-variant opacity-40"
                          }`}
                        >
                          {LETTER_MAP[i]}
                        </span>
                        <span className="font-semibold text-lg">{opt}</span>
                      </div>
                      {active ? (
                        <CheckCircleFilledIcon />
                      ) : (
                        <span className="w-5 h-5 rounded-full border-2 border-outline-variant/30 opacity-0 group-hover:opacity-40 transition-opacity" />
                      )}
                    </button>
                  );
                })}
              </div>
            )}

            {/* Checkbox */}
            {q.type === "checkbox" && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {q.options!.map((opt, i) => {
                  const checked = getCheckbox().includes(opt);
                  return (
                    <button
                      key={opt}
                      onClick={() => toggleCheckbox(opt)}
                      className={`flex items-center justify-between p-5 rounded-full transition-all duration-200 text-left group ${
                        checked
                          ? "bg-primary-container text-on-primary-container ring-2 ring-primary"
                          : "bg-surface-container-lowest text-on-surface hover:bg-surface-container-high border border-outline-variant/10"
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <span
                          className={`font-bold text-lg ${
                            checked
                              ? "opacity-50"
                              : "text-on-surface-variant opacity-40"
                          }`}
                        >
                          {LETTER_MAP[i]}
                        </span>
                        <span className="font-semibold text-lg">{opt}</span>
                      </div>
                      {checked ? (
                        <CheckCircleFilledIcon />
                      ) : (
                        <span className="w-5 h-5 rounded-full border-2 border-outline-variant/30 opacity-0 group-hover:opacity-40 transition-opacity" />
                      )}
                    </button>
                  );
                })}
              </div>
            )}

            {/* Textarea */}
            {q.type === "textarea" && (
              <div className="space-y-3">
                <textarea
                  value={getTextarea()}
                  onChange={(e) => setTextarea(e.target.value)}
                  placeholder={q.placeholder}
                  rows={5}
                  className="w-full bg-surface-container-low border-none focus:ring-2 focus:ring-primary/50 rounded-xl py-4 px-5 text-on-surface placeholder:text-outline/50 resize-none transition-all text-lg leading-relaxed outline-none"
                />
                {q.minWords && (
                  <p className="text-xs font-label text-on-surface-variant/60 text-right uppercase tracking-wider">
                    {Math.min(
                      getTextarea().trim().split(/\s+/).filter(Boolean).length,
                      q.minWords
                    )}{" "}
                    / {q.minWords} words minimum
                  </p>
                )}
              </div>
            )}

            {/* Action Bar */}
            <div className="mt-10 flex justify-between items-center">
              {/* Back */}
              <button
                onClick={() => navigate("back")}
                disabled={current === 0}
                className="flex items-center gap-2 px-6 py-3 rounded-full text-on-surface-variant font-semibold text-sm hover:bg-surface-container-high transition-all disabled:opacity-0"
              >
                <ArrowBackIcon />
                Back
              </button>

              {/* Keyboard hint */}
              <p className="hidden md:block text-on-surface-variant font-label text-xs tracking-wider">
                Press{" "}
                <kbd className="bg-surface-container px-2 py-0.5 rounded font-bold">
                  ENTER
                </kbd>{" "}
                to continue
              </p>

              {/* Next */}
              <button
                onClick={() => canProceed() && navigate("forward")}
                disabled={!canProceed()}
                className="flex items-center gap-3 bg-primary-container text-on-primary-container px-10 py-5 rounded-full font-bold text-lg shadow-lg hover:shadow-xl active:scale-95 transition-all disabled:opacity-40 disabled:cursor-not-allowed disabled:active:scale-100"
              >
                <span>{current === QUESTIONS.length - 1 ? "Finish" : "Next"}</span>
                <ArrowForwardIcon />
              </button>
            </div>
          </div>

          {/* Footer Meta */}
          <div className="flex justify-center md:justify-start">
            <div className="flex items-center gap-8 opacity-40">
              <div className="flex items-center gap-2">
                <LockIcon />
                <span className="text-xs uppercase tracking-widest font-label">
                  Encrypted Data
                </span>
              </div>
              <div className="flex items-center gap-2">
                <BoltIcon />
                <span className="text-xs uppercase tracking-widest font-label">
                  Fast Track Analysis
                </span>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* ── Ambient Blobs ── */}
      <div className="fixed top-[20%] left-[-5%] w-64 h-64 bg-primary/5 rounded-full blur-3xl -z-10 pointer-events-none" />
      <div className="fixed bottom-[-10%] right-[10%] w-96 h-96 bg-secondary-container/20 rounded-full blur-3xl -z-10 pointer-events-none" />
    </div>
  );
}

/* ── Icon Components ─────────────────────────────────────────────── */
function CloseIcon() {
  return (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
  );
}

function ArrowForwardIcon() {
  return (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
    </svg>
  );
}

function ArrowBackIcon() {
  return (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M11 17l-5-5m0 0l5-5m-5 5h12" />
    </svg>
  );
}

function CheckCircleFilledIcon() {
  return (
    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
      <path fillRule="evenodd" d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12zm13.36-1.814a.75.75 0 10-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 00-1.06 1.06l2.25 2.25a.75.75 0 001.14-.094l3.75-5.25z" clipRule="evenodd" />
    </svg>
  );
}

function LockIcon() {
  return (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
    </svg>
  );
}

function BoltIcon() {
  return (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
    </svg>
  );
}