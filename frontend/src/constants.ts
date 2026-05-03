import { DimensionScores } from "./types";

export type QuestionType = 'choice' | 'slider' | 'card-sort';

export interface Question {
  id: string;
  module: 1 | 2 | 3 | 4;
  text: string;
  type: QuestionType;
  options?: { label: string; value: Partial<DimensionScores>; archetypeHint?: string }[];
  minLabel?: string;
  maxLabel?: string;
}

export const ASSESSMENT_QUESTIONS: Question[] = [
  // Module 1: Cognitive Style
  {
    id: 'c1',
    module: 1,
    text: "You're trying to understand a new city for the first time. What do you do first?",
    type: 'choice',
    options: [
      { label: "Study a map to understand the layout and transport systems.", value: { cognitiveDepth: 20 }, archetypeHint: "Architect" },
      { label: "Walk around and let the atmosphere and stories of the streets guide me.", value: { cognitiveDepth: 5 }, archetypeHint: "Connector" },
      { label: "Find the most unique, off-the-beaten-path spot I can find.", value: { challengeAppetite: 15 }, archetypeHint: "Pioneer" },
      { label: "Go straight to a specific landmark I've planned to see.", value: { interestCoherence: 10 }, archetypeHint: "Builder" }
    ]
  },
  {
    id: 'c2',
    module: 1,
    text: "When explaining a complex idea, do you prefer starting with the big picture or the specific details?",
    type: 'slider',
    minLabel: "Specific Details",
    maxLabel: "Big Picture"
  },
  // Module 2: Motivational Structure
  {
    id: 'm1',
    module: 2,
    text: "Would you rather be the best in a small room or average in a legendary one?",
    type: 'choice',
    options: [
      { label: "Best in a small room (Mastery/Performance)", value: { motivationalClarity: 15 } },
      { label: "Average in a legendary one (Belonging/Growth)", value: { socialLearningAffinity: 10 } }
    ]
  },
  {
    id: 'm2',
    module: 2,
    text: "How much does the 'why' behind a task matter to you compared to the 'how'?",
    type: 'slider',
    minLabel: "The 'How' (Execution)",
    maxLabel: "The 'Why' (Purpose)"
  },
  // Module 1: Cognitive Style (continued)
  {
    id: 'c3',
    module: 1,
    text: "When you encounter a new problem, do you prefer to break it down into its smallest components or see it as a single, integrated challenge?",
    type: 'choice',
    options: [
      { label: "Break it down into smallest components (Bottom-up)", value: { cognitiveDepth: 10 } },
      { label: "See it as an integrated challenge (Top-down)", value: { cognitiveDepth: 5 } }
    ]
  },
  {
    id: 'c4',
    module: 1,
    text: "Do you prefer learning through abstract theories or concrete, real-world examples?",
    type: 'slider',
    minLabel: "Concrete Examples",
    maxLabel: "Abstract Theories"
  },
  {
    id: 'c5',
    module: 1,
    text: "In a project, are you more focused on the overarching narrative or the technical precision?",
    type: 'choice',
    options: [
      { label: "Overarching narrative", value: { cognitiveDepth: -5 } },
      { label: "Technical precision", value: { cognitiveDepth: 15 } }
    ]
  },
  // Module 2: Motivational Structure (continued)
  {
    id: 'm3',
    module: 2,
    text: "What motivates you more: achieving a personal best or being recognized by your peers?",
    type: 'choice',
    options: [
      { label: "Achieving a personal best (Mastery)", value: { motivationalClarity: 10 } },
      { label: "Being recognized by peers (Performance)", value: { motivationalClarity: 5, socialLearningAffinity: 5 } }
    ]
  },
  {
    id: 'm4',
    module: 2,
    text: "How much does the difficulty of a task influence your desire to complete it?",
    type: 'slider',
    minLabel: "I prefer clear, manageable tasks",
    maxLabel: "I am energized by high difficulty"
  },
  {
    id: 'm5',
    module: 2,
    text: "Would you rather work on a project with a clear, immediate outcome or one with a long-term, visionary goal?",
    type: 'choice',
    options: [
      { label: "Clear, immediate outcome", value: { motivationalClarity: 5, interestCoherence: 5 } },
      { label: "Long-term, visionary goal", value: { motivationalClarity: 15, challengeAppetite: 10 } }
    ]
  },
  // Module 3: Social Learning Profile (continued)
  {
    id: 's2',
    module: 3,
    text: "When you're stuck on a problem, what's your first instinct?",
    type: 'choice',
    options: [
      { label: "Think it through in silence.", value: { socialLearningAffinity: -10 } },
      { label: "Talk it out with someone else.", value: { socialLearningAffinity: 15 } }
    ]
  },
  {
    id: 's3',
    module: 3,
    text: "How much does the energy of a group affect your own productivity?",
    type: 'slider',
    minLabel: "I work best in my own bubble",
    maxLabel: "I feed off the group's energy"
  },
  {
    id: 's4',
    module: 3,
    text: "In a group setting, do you prefer to lead the discussion or listen and synthesize?",
    type: 'choice',
    options: [
      { label: "Lead the discussion", value: { socialLearningAffinity: 10 } },
      { label: "Listen and synthesize", value: { socialLearningAffinity: 5, cognitiveDepth: 5 } }
    ]
  },
  // Module 4: Interest Graph
  {
    id: 'i1',
    module: 4,
    text: "Sort these 'Interest Seeds' based on your current resonance.",
    type: 'card-sort',
    options: [
      { label: "Bio-mimicry", value: { cognitiveDepth: 5, interestCoherence: 5 } },
      { label: "Decentralized Finance", value: { challengeAppetite: 10, systems: 10 } as any },
      { label: "Stoic Philosophy", value: { cognitiveDepth: 10, narrative: 10 } as any },
      { label: "Generative Art", value: { creative: 15, abstraction: 10 } as any },
      { label: "Urban Farming", value: { concrete: 10, socialLearningAffinity: 5 } as any },
      { label: "Quantum Computing", value: { cognitiveDepth: 15, challengeAppetite: 15 } as any },
      { label: "Behavioral Economics", value: { systems: 10, narrative: 5 } as any },
      { label: "Space Exploration", value: { challengeAppetite: 10, curiosity: 15 } as any },
      { label: "Cybersecurity", value: { systems: 10, mastery: 10 } as any },
      { label: "Sustainable Architecture", value: { systems: 10, creative: 5 } as any },
      { label: "Artificial Intelligence", value: { systems: 15, challengeAppetite: 10 } as any },
      { label: "Micro-biology", value: { cognitiveDepth: 10, data: 10 } as any },
      { label: "Linguistic Anthropology", value: { narrative: 10, socialLearningAffinity: 10 } as any },
      { label: "Game Theory", value: { systems: 15, data: 10 } as any },
      { label: "Renewable Energy", value: { systems: 10, careerOutcome: 10 } as any },
      { label: "Neuroscience", value: { cognitiveDepth: 15, curiosity: 10 } as any }
    ]
  },
  {
    id: 'i2',
    module: 4,
    text: "Which of these tensions do you find more compelling?",
    type: 'choice',
    options: [
      { label: "Individual vs. Collective", value: { socialLearningAffinity: 5 } },
      { label: "Order vs. Chaos", value: { cognitiveDepth: 5 } },
      { label: "Nature vs. Nurture", value: { interestCoherence: 5 } },
      { label: "Tradition vs. Innovation", value: { challengeAppetite: 5 } }
    ]
  },
  {
    id: 'i3',
    module: 4,
    text: "Which domain feels more 'alive' to you right now?",
    type: 'choice',
    options: [
      { label: "The mechanics of the universe", value: { cognitiveDepth: 10 } },
      { label: "The evolution of human culture", value: { socialLearningAffinity: 10 } },
      { label: "The architecture of digital spaces", value: { cognitiveDepth: 5, challengeAppetite: 5 } },
      { label: "The biology of consciousness", value: { cognitiveDepth: 15 } }
    ]
  },
  {
    id: 'i4',
    module: 4,
    text: "If you could solve one global challenge, which would it be?",
    type: 'choice',
    options: [
      { label: "Climate stability", value: { challengeAppetite: 10, interestCoherence: 5 } },
      { label: "Universal education", value: { motivationalClarity: 10, socialLearningAffinity: 5 } },
      { label: "Eradicating disease", value: { motivationalClarity: 10, cognitiveDepth: 5 } },
      { label: "Interplanetary travel", value: { challengeAppetite: 15 } }
    ]
  }
];
