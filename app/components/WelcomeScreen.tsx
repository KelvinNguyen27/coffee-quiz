"use client";

interface WelcomeScreenProps {
  onStart: () => void;
}

export default function WelcomeScreen({ onStart }: WelcomeScreenProps) {
  return (
    <div className="flex flex-col items-center text-center animate-fade-in">
      <div className="text-7xl mb-6 animate-float">☕</div>
      <h1
        className="text-4xl md:text-5xl font-bold mb-4 leading-tight"
        style={{ fontFamily: "var(--font-heading)", color: "var(--color-heading)" }}
      >
        What&apos;s Your Coffee Personality?
      </h1>
      <p
        className="text-lg mb-8 max-w-sm"
        style={{ color: "var(--color-text-secondary)" }}
      >
        Discover the brew that matches your soul
      </p>
      <div className="flex gap-3 text-3xl mb-10">
        <span>🫘</span>
        <span>☕</span>
        <span>🍵</span>
        <span>🧋</span>
        <span>🫘</span>
      </div>
      <button
        onClick={onStart}
        className="px-10 py-4 rounded-full text-lg font-semibold text-white transition-all duration-300 hover:scale-105 hover:shadow-lg active:scale-95 cursor-pointer"
        style={{
          background: "linear-gradient(135deg, var(--color-primary), var(--color-primary-dark))",
          fontFamily: "var(--font-body)",
        }}
      >
        Start Quiz
      </button>
    </div>
  );
}
