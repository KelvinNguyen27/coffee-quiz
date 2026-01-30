export type PersonalityType =
  | "classic"
  | "adventurer"
  | "socialite"
  | "dreamer"
  | "powerhouse";

export interface QuizOption {
  text: string;
  emoji: string;
  type: PersonalityType;
}

export interface QuizQuestion {
  question: string;
  options: QuizOption[];
}

export interface PersonalityResult {
  type: PersonalityType;
  name: string;
  coffeeMatch: string;
  emoji: string;
  description: string;
}

export const personalityTypes: Record<PersonalityType, PersonalityResult> = {
  classic: {
    type: "classic",
    name: "The Classic",
    coffeeMatch: "Drip Coffee",
    emoji: "☕",
    description:
      "You appreciate the beauty in simplicity. Reliable, grounded, and comforting — just like a perfectly brewed cup of drip coffee. You're the person everyone counts on, and you wouldn't have it any other way.",
  },
  adventurer: {
    type: "adventurer",
    name: "The Adventurer",
    coffeeMatch: "Pour Over",
    emoji: "🌍",
    description:
      "Curious and detail-oriented, you savor every nuance life has to offer. Like a carefully crafted pour over, you believe the journey matters as much as the destination. Every cup is a new discovery.",
  },
  socialite: {
    type: "socialite",
    name: "The Socialite",
    coffeeMatch: "Latte",
    emoji: "🎉",
    description:
      "Warm, friendly, and always bringing people together — you're the human equivalent of a perfectly frothed latte. Coffee for you is about connection, conversation, and making everyone feel welcome.",
  },
  dreamer: {
    type: "dreamer",
    name: "The Dreamer",
    coffeeMatch: "Mocha",
    emoji: "🌙",
    description:
      "Creative, whimsical, and a little bit sweet — just like a rich mocha. You see the world through an artistic lens and believe life is too short for anything ordinary. Your imagination knows no bounds.",
  },
  powerhouse: {
    type: "powerhouse",
    name: "The Powerhouse",
    coffeeMatch: "Espresso",
    emoji: "⚡",
    description:
      "Bold, driven, and unapologetically intense. Like a straight shot of espresso, you pack a punch and get things done. No fluff, no filler — just pure, concentrated energy.",
  },
};

export const questions: QuizQuestion[] = [
  {
    question: "How do you start your morning?",
    options: [
      { text: "With a steady, familiar routine", emoji: "🌅", type: "classic" },
      { text: "Trying something I haven't before", emoji: "✨", type: "adventurer" },
      { text: "Catching up with friends or family", emoji: "💬", type: "socialite" },
      { text: "Lost in thought or daydreaming", emoji: "💭", type: "dreamer" },
      { text: "Hitting the ground running", emoji: "🏃", type: "powerhouse" },
    ],
  },
  {
    question: "Pick your ideal weekend activity:",
    options: [
      { text: "Reading a good book at home", emoji: "📚", type: "classic" },
      { text: "Exploring a new neighborhood", emoji: "🗺️", type: "adventurer" },
      { text: "Brunch with friends", emoji: "🥂", type: "socialite" },
      { text: "Visiting an art gallery or museum", emoji: "🎨", type: "dreamer" },
      { text: "Working on a passion project", emoji: "🔥", type: "powerhouse" },
    ],
  },
  {
    question: "Your friends would describe you as:",
    options: [
      { text: "Dependable and steady", emoji: "🤝", type: "classic" },
      { text: "Curious and open-minded", emoji: "🔍", type: "adventurer" },
      { text: "The life of the party", emoji: "🎊", type: "socialite" },
      { text: "Creative and imaginative", emoji: "🦋", type: "dreamer" },
      { text: "Ambitious and focused", emoji: "🎯", type: "powerhouse" },
    ],
  },
  {
    question: "Choose your ideal vacation:",
    options: [
      { text: "A cozy cabin retreat", emoji: "🏡", type: "classic" },
      { text: "Backpacking through new countries", emoji: "🎒", type: "adventurer" },
      { text: "A beach resort with the crew", emoji: "🏖️", type: "socialite" },
      { text: "A quaint European village", emoji: "🏰", type: "dreamer" },
      { text: "A bustling city with endless energy", emoji: "🌃", type: "powerhouse" },
    ],
  },
  {
    question: "What matters most in your coffee?",
    options: [
      { text: "Consistency and comfort", emoji: "🫶", type: "classic" },
      { text: "Unique origin and flavor notes", emoji: "🌿", type: "adventurer" },
      { text: "Sharing the experience with others", emoji: "👯", type: "socialite" },
      { text: "A touch of sweetness and creativity", emoji: "🍫", type: "dreamer" },
      { text: "Strong, bold, and effective", emoji: "💪", type: "powerhouse" },
    ],
  },
];

export interface ScoreResult {
  primary: PersonalityResult;
  scores: { type: PersonalityResult; percentage: number }[];
}

export function calculateResult(answers: PersonalityType[]): ScoreResult {
  const counts: Record<PersonalityType, number> = {
    classic: 0,
    adventurer: 0,
    socialite: 0,
    dreamer: 0,
    powerhouse: 0,
  };

  for (const answer of answers) {
    counts[answer]++;
  }

  const total = answers.length;
  const scores = Object.entries(counts)
    .map(([type, count]) => ({
      type: personalityTypes[type as PersonalityType],
      percentage: Math.round((count / total) * 100),
    }))
    .sort((a, b) => b.percentage - a.percentage);

  return {
    primary: scores[0].type,
    scores,
  };
}
