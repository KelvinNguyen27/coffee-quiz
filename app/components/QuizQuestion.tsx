"use client";

import { QuizQuestion as QuizQuestionType } from "../data/quizData";

interface QuizQuestionProps {
  question: QuizQuestionType;
  questionNumber: number;
  totalQuestions: number;
  onAnswer: (type: string) => void;
}

export default function QuizQuestion({
  question,
  questionNumber,
  totalQuestions,
  onAnswer,
}: QuizQuestionProps) {
  return (
    <div className="flex flex-col items-center w-full animate-fade-in">
      <p
        className="text-sm font-semibold uppercase tracking-widest mb-2"
        style={{ color: "var(--color-primary)", fontFamily: "var(--font-body)" }}
      >
        Question {questionNumber} of {totalQuestions}
      </p>

      <h2
        className="text-2xl md:text-3xl font-bold italic mb-8 text-center leading-snug"
        style={{ fontFamily: "var(--font-heading)", color: "var(--color-heading)" }}
      >
        {question.question}
      </h2>

      <div className="flex flex-col gap-3 w-full">
        {question.options.map((option, index) => (
          <button
            key={index}
            onClick={() => onAnswer(option.type)}
            className="flex items-center gap-4 w-full px-5 py-4 rounded-xl text-left transition-all duration-200 hover:translate-x-1 cursor-pointer"
            style={{
              background: "var(--color-card-hover)",
              border: "2px solid transparent",
              color: "var(--color-text)",
              fontFamily: "var(--font-body)",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "var(--color-primary)";
              e.currentTarget.style.background = "var(--color-option-hover)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "transparent";
              e.currentTarget.style.background = "var(--color-card-hover)";
            }}
          >
            <span className="text-2xl flex-shrink-0">{option.emoji}</span>
            <span className="text-base font-medium">{option.text}</span>
          </button>
        ))}
      </div>

      <div className="flex gap-2 mt-8">
        {Array.from({ length: totalQuestions }).map((_, i) => (
          <div
            key={i}
            className="w-3 h-3 rounded-full transition-all duration-300"
            style={{
              background:
                i < questionNumber
                  ? "var(--color-primary)"
                  : "var(--color-dot-inactive)",
              transform: i === questionNumber - 1 ? "scale(1.3)" : "scale(1)",
            }}
          />
        ))}
      </div>
    </div>
  );
}
