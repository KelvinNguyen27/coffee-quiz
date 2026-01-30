"use client";

import { ScoreResult } from "../data/quizData";

interface ResultScreenProps {
  result: ScoreResult;
  onRetake: () => void;
}

export default function ResultScreen({ result, onRetake }: ResultScreenProps) {
  const { primary, scores } = result;

  return (
    <div className="flex flex-col items-center text-center w-full animate-fade-in">
      <p
        className="text-sm font-semibold uppercase tracking-widest mb-1"
        style={{ color: "var(--color-primary)", fontFamily: "var(--font-body)" }}
      >
        Your Result
      </p>

      <div className="text-6xl mb-4 animate-float">{primary.emoji}</div>

      <h2
        className="text-3xl md:text-4xl font-bold mb-1 leading-tight"
        style={{ fontFamily: "var(--font-heading)", color: "var(--color-heading)" }}
      >
        {primary.name}
      </h2>

      <p
        className="text-lg font-semibold mb-4"
        style={{ color: "var(--color-primary)", fontFamily: "var(--font-body)" }}
      >
        Your coffee match: {primary.coffeeMatch}
      </p>

      <p
        className="text-base mb-8 max-w-md leading-relaxed"
        style={{ color: "var(--color-text-secondary)", fontFamily: "var(--font-body)" }}
      >
        {primary.description}
      </p>

      <div className="w-full max-w-sm mb-8">
        <h3
          className="text-sm font-semibold uppercase tracking-widest mb-4 text-left"
          style={{ color: "var(--color-text-secondary)", fontFamily: "var(--font-body)" }}
        >
          Personality Breakdown
        </h3>
        <div className="flex flex-col gap-3">
          {scores.map(({ type, percentage }) => (
            <div key={type.type} className="flex flex-col gap-1">
              <div className="flex justify-between text-sm" style={{ fontFamily: "var(--font-body)" }}>
                <span style={{ color: "var(--color-text)" }}>
                  {type.emoji} {type.name}
                </span>
                <span
                  className="font-semibold"
                  style={{ color: "var(--color-primary)" }}
                >
                  {percentage}%
                </span>
              </div>
              <div
                className="w-full h-2.5 rounded-full overflow-hidden"
                style={{ background: "var(--color-dot-inactive)" }}
              >
                <div
                  className="h-full rounded-full transition-all duration-700 ease-out"
                  style={{
                    width: `${percentage}%`,
                    background:
                      percentage > 0
                        ? "linear-gradient(90deg, var(--color-primary), var(--color-primary-dark))"
                        : "transparent",
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex gap-3 text-2xl mb-6">
        <span>☕</span>
        <span>🫘</span>
        <span>☕</span>
      </div>

      <button
        onClick={onRetake}
        className="px-10 py-4 rounded-full text-lg font-semibold text-white transition-all duration-300 hover:scale-105 hover:shadow-lg active:scale-95 cursor-pointer"
        style={{
          background: "linear-gradient(135deg, var(--color-primary), var(--color-primary-dark))",
          fontFamily: "var(--font-body)",
        }}
      >
        Retake Quiz
      </button>
    </div>
  );
}
