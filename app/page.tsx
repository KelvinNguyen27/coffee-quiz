"use client";

import { useState } from "react";
import WelcomeScreen from "./components/WelcomeScreen";
import QuizQuestion from "./components/QuizQuestion";
import ResultScreen from "./components/ResultScreen";
import {
  questions,
  calculateResult,
  PersonalityType,
  ScoreResult,
} from "./data/quizData";

type Screen = "welcome" | "quiz" | "result";

export default function Home() {
  const [screen, setScreen] = useState<Screen>("welcome");
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<PersonalityType[]>([]);
  const [result, setResult] = useState<ScoreResult | null>(null);

  const handleStart = () => {
    setScreen("quiz");
    setCurrentQuestion(0);
    setAnswers([]);
  };

  const handleAnswer = (type: string) => {
    const newAnswers = [...answers, type as PersonalityType];
    setAnswers(newAnswers);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setResult(calculateResult(newAnswers));
      setScreen("result");
    }
  };

  const handleRetake = () => {
    setScreen("welcome");
    setCurrentQuestion(0);
    setAnswers([]);
    setResult(null);
  };

  return (
    <div className="flex items-center justify-center min-h-screen px-4 py-8">
      <main
        className="w-full max-w-[540px] rounded-2xl shadow-xl px-8 py-10 md:px-10 md:py-12"
        style={{ background: "var(--color-card)" }}
      >
        {screen === "welcome" && <WelcomeScreen onStart={handleStart} />}
        {screen === "quiz" && (
          <QuizQuestion
            key={currentQuestion}
            question={questions[currentQuestion]}
            questionNumber={currentQuestion + 1}
            totalQuestions={questions.length}
            onAnswer={handleAnswer}
          />
        )}
        {screen === "result" && result && (
          <ResultScreen result={result} onRetake={handleRetake} />
        )}
      </main>
    </div>
  );
}
