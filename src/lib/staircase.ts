// The level rules from the English test engine, cut down to what the homepage demo needs.
// Source: sumit-vani-english/src/lib/engine (adaptive.ts, tier.ts). Keep the two in step.
export type Level = 1 | 2 | 3;
export type Tier = 1 | 2 | 3;
export type Step = { level: Level; correct: boolean };

export const TEST_LENGTH = 20;
const START_LEVEL: Level = 2;
const MIN_QUESTIONS_TO_JUDGE = 3;

/** Up one level after a right answer, down one after a wrong answer. */
function nextLevel(level: Level, correct: boolean): Level {
  return Math.min(3, Math.max(1, correct ? level + 1 : level - 1)) as Level;
}

/** Rebuild the whole path from the answers alone, the way the server does. */
export function replay(answers: boolean[]): { steps: Step[]; level: Level } {
  let level: Level = START_LEVEL;
  const steps = answers.map((correct) => {
    const step = { level, correct };
    level = nextLevel(level, correct);
    return step;
  });
  return { steps, level };
}

function verdict(steps: Step[], level: Level): "passed" | "failed" | "unknown" {
  const asked = steps.filter((s) => s.level === level);
  if (asked.length < MIN_QUESTIONS_TO_JUDGE) return "unknown";
  return asked.filter((s) => s.correct).length > asked.length / 2 ? "passed" : "failed";
}

export function tierFor(steps: Step[]): Tier {
  const top = verdict(steps, 3) === "passed";
  if (top && verdict(steps, 2) !== "failed" && verdict(steps, 1) !== "failed") return 1;
  if (top || verdict(steps, 2) === "passed") return 2;
  return 3;
}
