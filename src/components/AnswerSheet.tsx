"use client";

import { useEffect, useRef, useState } from "react";
import { useMotion } from "@/lib/motion";
import { replay, tierFor, TEST_LENGTH, type Level } from "@/lib/staircase";

const rows: { level: Level; label: string }[] = [
  { level: 3, label: "Above exam level" },
  { level: 2, label: "Exam level" },
  { level: 1, label: "Easy to moderate" },
];

const tierText = {
  1: "Tier 1: handles questions above exam level.",
  2: "Tier 2: handles exam-level questions.",
  3: "Tier 3: should learn the basics first.",
};

// The run that plays by itself when the sheet scrolls into view.
const EXAMPLE = [..."10110010110101101101"].map((n) => n === "1");
const STEP_MS = 480;

export function AnswerSheet() {
  const motion = useMotion();
  const box = useRef<HTMLDivElement>(null);
  const [answers, setAnswers] = useState<boolean[]>([]);
  const [playing, setPlaying] = useState(true);
  const { steps, level } = replay(answers);
  const done = answers.length >= TEST_LENGTH;

  useEffect(() => {
    if (!playing || !box.current) return;
    let timer: ReturnType<typeof setInterval> | undefined;
    const seen = new IntersectionObserver(
      ([entry]) => {
        clearInterval(timer);
        if (!entry.isIntersecting) return;
        if (!motion) {
          setAnswers(EXAMPLE);
          return;
        }
        setAnswers((a) => (a.length < TEST_LENGTH ? a : []));
        timer = setInterval(() => {
          setAnswers((a) => (a.length < TEST_LENGTH ? [...a, EXAMPLE[a.length]] : a));
        }, STEP_MS);
      },
      { threshold: 0.5 },
    );
    seen.observe(box.current);
    return () => {
      clearInterval(timer);
      seen.disconnect();
    };
  }, [playing, motion]);

  const answer = (correct: boolean) => {
    setPlaying(false);
    setAnswers((a) => (a.length < TEST_LENGTH ? [...a, correct] : a));
  };
  const clear = () => {
    setPlaying(false);
    setAnswers([]);
  };

  const current = rows.find((r) => r.level === level)!;
  const status = done
    ? tierText[tierFor(steps)]
    : `Question ${answers.length + 1} of ${TEST_LENGTH}, ${current.label.toLowerCase()}.`;
  const y = (l: Level) => 3 - l + 0.5;

  return (
    <div ref={box} className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="p-4 sm:p-8 md:grid md:grid-cols-[8.5rem_1fr]" aria-hidden="true">
        <div className="hidden md:grid md:grid-rows-3 md:items-center">
          {rows.map((r) => (<span key={r.level} className="text-sm text-soft">{r.label}</span>))}
        </div>
        <div className="relative">
          <svg viewBox={`0 0 ${TEST_LENGTH} 3`} preserveAspectRatio="none" className="absolute inset-0 size-full">
            {steps.slice(1).map((s, i) => (
              <line
                key={i}
                x1={i + 0.5} y1={y(steps[i].level)} x2={i + 1.5} y2={y(s.level)}
                vectorEffect="non-scaling-stroke"
                className="step stroke-soft/50"
              />
            ))}
          </svg>
          {rows.map((row) => (
            <div key={row.level} className="relative grid h-18 grid-cols-[repeat(20,minmax(0,1fr))] items-center">
              <span className="absolute top-0 left-0 bg-surface pr-1.5 text-sm leading-none text-soft md:hidden">{row.label}</span>
              {Array.from({ length: TEST_LENGTH }, (_, i) => {
                const step = steps[i];
                const here = step?.level === row.level;
                const now = !done && i === answers.length && level === row.level;
                return (
                  <span
                    key={i}
                    className={`relative mx-auto aspect-square w-[78%] max-w-8 rounded-full border bg-surface ${
                      here ? "border-accent" : now ? "border-ink ring-2 ring-ink/25" : "border-soft/35"
                    }`}
                  >
                    {here && step.correct && <span className="step absolute -inset-px rounded-full bg-accent" />}
                    {here && !step.correct && (
                      <svg viewBox="0 0 10 10" className="step absolute inset-0 size-full text-accent">
                        <path d="M3 3l4 4M7 3l-4 4" stroke="currentColor" strokeWidth="1.4" />
                      </svg>
                    )}
                  </span>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-x-6 gap-y-4 border-t border-line p-4 sm:px-8 sm:py-5">
        <p aria-live={playing ? "off" : "polite"} className="basis-full font-medium md:flex-1 md:basis-0">
          {status}
        </p>
        <div className="flex flex-wrap gap-2">
          {done ? (
            <button type="button" onClick={clear} className="btn btn-main">Take it yourself</button>
          ) : (
            <>
              <button type="button" onClick={() => answer(true)} className="btn btn-main">Answer right</button>
              <button type="button" onClick={() => answer(false)} className="btn">Answer wrong</button>
              <button
                type="button"
                onClick={clear}
                disabled={answers.length === 0}
                className="btn disabled:opacity-40"
              >
                Clear
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
