"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, RotateCcw } from "lucide-react";

import { assessmentQuestions, assessmentThemes, type ThemeId } from "@/data/home";
import t from "./tools.module.css";

const TOTAL = assessmentQuestions.length;

/**
 * Trading Psychology Assessment (Blueprint §5.1).
 *
 * A self-reflection exercise: answers are summed per theme and the strongest
 * themes are shown with the Edgecipline capabilities that relate to them.
 * Nothing leaves the browser and nothing is stored.
 */
export function Assessment() {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [step, setStep] = useState(0);
  const heading = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);

  // Move focus to the new question or the result after navigation — but not
  // on first render, which would steal focus on page load.
  useEffect(() => {
    if (!moved.current) return;
    heading.current?.focus();
  }, [step]);

  const go = (next: number) => {
    moved.current = true;
    setStep(next);
  };

  const done = step >= TOTAL;
  const question = assessmentQuestions[Math.min(step, TOTAL - 1)];
  const chosen = answers[question.id];

  const scores = new Map<ThemeId, number>();
  for (const q of assessmentQuestions) {
    const option = answers[q.id] === undefined ? null : q.options[answers[q.id]];
    if (option?.theme) scores.set(option.theme, (scores.get(option.theme) ?? 0) + option.weight);
  }
  const themes = [...scores.entries()]
    .filter(([, score]) => score >= 2)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([id]) => id);

  return (
    <div className={t.tool}>
      <div className={t.toolBar}>
        <span>Self-reflection · {TOTAL} questions</span>
        <span aria-hidden="true">{done ? "Result" : `${String(step + 1).padStart(2, "0")} / ${String(TOTAL).padStart(2, "0")}`}</span>
      </div>
      <div className={t.progress} aria-hidden="true">
        <span style={{ width: `${(Math.min(step, TOTAL) / TOTAL) * 100}%` }} />
      </div>

      {!done ? (
        <form
          className={t.question}
          onSubmit={(e) => {
            e.preventDefault();
            if (chosen !== undefined) go(step + 1);
          }}
        >
          <h3 ref={heading} tabIndex={-1} className={t.questionTitle} id={`q-${question.id}`}>
            <span className={t.srOnly}>Question {step + 1} of {TOTAL}: </span>
            {question.prompt}
          </h3>
          <fieldset aria-labelledby={`q-${question.id}`} className={t.options}>
            {question.options.map((option, i) => (
              <label key={option.label} className={t.option} data-checked={chosen === i || undefined}>
                <input
                  type="radio"
                  name={question.id}
                  value={i}
                  checked={chosen === i}
                  onChange={() => setAnswers((a) => ({ ...a, [question.id]: i }))}
                />
                <span className={t.optionKey} aria-hidden="true">{String.fromCharCode(65 + i)}</span>
                <span>{option.label}</span>
              </label>
            ))}
          </fieldset>
          <div className={t.actions}>
            <button type="button" className={t.ghost} onClick={() => go(step - 1)} disabled={step === 0}>
              <ArrowLeft size={16} aria-hidden="true" /> Back
            </button>
            <button type="submit" className={t.primary} disabled={chosen === undefined}>
              {step === TOTAL - 1 ? "See my reflection" : "Next"} <ArrowRight size={16} aria-hidden="true" />
            </button>
          </div>
        </form>
      ) : (
        <div className={t.result} aria-live="polite">
          <h3 ref={heading} tabIndex={-1} className={t.questionTitle}>Your reflection summary</h3>
          {themes.length === 0 ? (
            <p className={t.resultLead}>
              Your answers describe a steady, reviewed process. A structured journal is still how you would confirm that
              in your own records — screenshot-to-journal, setup scoring and the weekly report are built for exactly that.
            </p>
          ) : (
            <ol className={t.themes}>
              {themes.map((id, i) => {
                const theme = assessmentThemes[id];
                return (
                  <li key={id}>
                    <span className={t.themeNum}>{String(i + 1).padStart(2, "0")}</span>
                    <div>
                      <h4>{theme.name}</h4>
                      <p>{theme.reflection}</p>
                      <p className={t.relates}>Related in Edgecipline</p>
                      <ul className={t.chips}>
                        {theme.features.map((f) => <li key={f}>{f}</li>)}
                      </ul>
                    </div>
                  </li>
                );
              })}
            </ol>
          )}
          <div className={t.actions}>
            <button
              type="button"
              className={t.ghost}
              onClick={() => {
                setAnswers({});
                go(0);
              }}
            >
              <RotateCcw size={16} aria-hidden="true" /> Start again
            </button>
            <a className={t.primary} href="#waitlist">
              Get launch updates <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      )}

      <p className={t.disclaimer}>
        Self-reflection exercise — not a validated psychological diagnosis and not an analysis of your actual trading
        history. Your answers stay in this browser tab and are not saved.
      </p>
    </div>
  );
}
