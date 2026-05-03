export type CognitiveArchetype = {
  name: string;
  description: string;
  famousExamples: string[];
  strengths: string[];
  blindSpots: string[];
};

export type DimensionScores = {
  cognitiveDepth: number;
  motivationalClarity: number;
  socialLearningAffinity: number;
  challengeAppetite: number;
  interestCoherence: number;
};

export interface Course {
  id: string;
  title: string;
  provider: string;
  url: string;
  description: string;
  teachingStyle: ('lecture-heavy' | 'project-based' | 'discussion-heavy' | 'self-paced' | 'cohort-based')[];
  cognitiveDemand: ('systems-thinking' | 'narrative' | 'quantitative' | 'creative')[];
  socialStructure: 'solo' | 'small-group' | 'large-cohort';
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  prerequisites: string;
  domainTags: string[];
  outcomes: string[];
  demandProfile: DimensionScores;
}

export interface CourseFeedback {
  courseId: string;
  liked: boolean;
  comment?: string;
  timestamp: number;
}

export interface UserProfile {
  id: string;
  name: string;
  age?: number;
  occupation?: string;
  archetype: CognitiveArchetype;
  scores: DimensionScores;
  summary: string;
  growthEdges: string[];
  interestNodes: { id: string; label: string; x: number; y: number }[];
  interestLinks: { source: string; target: string }[];
  feedback?: CourseFeedback[];
  learnerModel: LearnerModel;
  portfolio: {
    skills: string[];
    competencies: string[];
  };
}

export interface LearnerModel {
  demographics?: {
    age?: number;
    occupation?: string;
  };
  cognitiveStyle: {
    systems: number;
    narrative: number;
    data: number;
    abstraction: number;
  };
  motivationTopology: {
    mastery: number;
    socialValidation: number;
    careerOutcome: number;
    curiosity: number;
  };
  challengeCalibration: {
    comfort: number;
    productiveStruggle: number;
    overwhelmed: number;
  };
}

export const ARCHETYPES: CognitiveArchetype[] = [
  {
    name: "The Architect",
    description: "You see the world as a series of interlocking systems. You prefer to understand the blueprint before laying the first brick, excelling at structural analysis and long-term planning.",
    famousExamples: ["Ada Lovelace", "Robert Moses"],
    strengths: ["Structural thinking", "Logical rigor", "Precision"],
    blindSpots: ["Over-analysis", "Neglecting human factors"]
  },
  {
    name: "The Connector",
    description: "Learning for you is a social act. You find meaning in the narrative and the human element, thriving in collaborative environments where ideas are verbalized and shared.",
    famousExamples: ["Malcolm Gladwell", "Maya Angelou"],
    strengths: ["Empathy", "Synthesis", "Communication"],
    blindSpots: ["Groupthink", "Distraction in isolation"]
  },
  {
    name: "The Pioneer",
    description: "You are drawn to the frontier of knowledge. Ambiguity doesn't scare you; it energizes you. You prefer abstract concepts and high-challenge environments.",
    famousExamples: ["Marie Curie", "Steve Jobs"],
    strengths: ["Innovation", "Resilience", "Vision"],
    blindSpots: ["Impatience with basics", "Risk-blindness"]
  },
  {
    name: "The Builder",
    description: "You learn by doing. Abstract theory is only valuable to you when it can be applied to a concrete problem. You are performance-driven and highly practical.",
    famousExamples: ["Isambard Kingdom Brunel", "Elon Musk"],
    strengths: ["Execution", "Pragmatism", "Focus"],
    blindSpots: ["Short-termism", "Underestimating theory"]
  },
  {
    name: "The Sage",
    description: "You seek deep, fundamental truths. You are comfortable with long periods of solitary study and prefer highly abstract, theoretical frameworks that explain the 'why' behind the 'how'.",
    famousExamples: ["Albert Einstein", "Simone de Beauvoir"],
    strengths: ["Intellectual depth", "Originality", "Focus"],
    blindSpots: ["Detachment from reality", "Difficulty communicating basics"]
  },
  {
    name: "The Explorer",
    description: "Your learning is driven by pure curiosity. You follow threads of interest wherever they lead, often connecting disparate fields in unexpected ways. You thrive on variety and novelty.",
    famousExamples: ["Leonardo da Vinci", "Richard Feynman"],
    strengths: ["Cross-disciplinary thinking", "Adaptability", "Curiosity"],
    blindSpots: ["Lack of specialization", "Difficulty finishing projects"]
  },
  {
    name: "The Strategist",
    description: "You learn to win. You are highly focused on outcomes and efficiency, preferring structured environments where you can master the rules of the game and then optimize them.",
    famousExamples: ["Sheryl Sandberg", "Garry Kasparov"],
    strengths: ["Efficiency", "Goal-orientation", "Analytical clarity"],
    blindSpots: ["Narrow focus", "Underestimating non-quantifiable factors"]
  },
  {
    name: "The Artisan",
    description: "You seek mastery of a specific craft. You learn through repetitive practice and deep immersion in a single domain, valuing technical excellence above all else.",
    famousExamples: ["Jiro Ono", "Stradivarius"],
    strengths: ["Technical precision", "Dedication", "Quality"],
    blindSpots: ["Resistance to change", "Narrow perspective"]
  },
  {
    name: "The Catalyst",
    description: "You learn to empower others. You are drawn to subjects that have a direct human impact and prefer learning environments that are high-energy and socially dynamic.",
    famousExamples: ["Brené Brown", "Nelson Mandela"],
    strengths: ["Inspiration", "Social impact", "Energy"],
    blindSpots: ["Emotional exhaustion", "Over-simplification"]
  },
  {
    name: "The Polymath",
    description: "You refuse to be boxed in. You seek to master multiple unrelated domains, finding deep satisfaction in the synthesis of diverse knowledge systems.",
    famousExamples: ["Benjamin Franklin", "Hedy Lamarr"],
    strengths: ["Synthesis", "Versatility", "Broad perspective"],
    blindSpots: ["Spreading too thin", "Intellectual arrogance"]
  },
  {
    name: "The Pragmatist",
    description: "You value what works. You are skeptical of abstract theory unless it has immediate, demonstrable utility. You prefer straightforward, efficient learning paths.",
    famousExamples: ["Andrew Carnegie", "Martha Stewart"],
    strengths: ["Practicality", "Reliability", "Common sense"],
    blindSpots: ["Lack of imagination", "Resistance to radical innovation"]
  },
  {
    name: "The Visionary",
    description: "You see what could be. You are drawn to grand narratives and future-oriented thinking, often ignoring current constraints in favor of long-term possibilities.",
    famousExamples: ["Nikola Tesla", "Buckminster Fuller"],
    strengths: ["Imagination", "Long-term thinking", "Inspiration"],
    blindSpots: ["Impracticality", "Ignoring details"]
  }
];

export const MOCK_USER: UserProfile = {
  id: 'user-123',
  name: 'Alex Lycoris',
  archetype: ARCHETYPES[0],
  scores: {
    cognitiveDepth: 85,
    motivationalClarity: 70,
    socialLearningAffinity: 40,
    challengeAppetite: 90,
    interestCoherence: 75
  },
  summary: 'A systems-oriented learner with a high appetite for technical challenge and abstract modeling.',
  growthEdges: ['Social synthesis', 'Narrative integration'],
  interestNodes: [],
  interestLinks: [],
  learnerModel: {
    cognitiveStyle: {
      systems: 85,
      narrative: 40,
      data: 90,
      abstraction: 75
    },
    motivationTopology: {
      mastery: 90,
      socialValidation: 30,
      careerOutcome: 70,
      curiosity: 85
    },
    challengeCalibration: {
      comfort: 20,
      productiveStruggle: 70,
      overwhelmed: 10
    }
  },
  portfolio: {
    skills: ['Python', 'Systems Theory', 'Data Modeling'],
    competencies: ['Analytical Reasoning', 'Strategic Planning']
  }
};

export const MOCK_COURSES: Course[] = [
  {
    id: '1',
    title: 'Behavioral Economics',
    provider: 'Coursera',
    url: 'https://www.coursera.org/learn/behavioral-economics',
    description: 'Explore the psychological insights into human behavior and how they influence economic decisions.',
    teachingStyle: ['lecture-heavy', 'discussion-heavy'],
    cognitiveDemand: ['narrative', 'systems-thinking'],
    socialStructure: 'large-cohort',
    difficulty: 'Intermediate',
    prerequisites: 'Intro to Economics',
    domainTags: ['Psychology', 'Decision Theory', 'Economics'],
    outcomes: ['Understand cognitive biases', 'Analyze market behavior'],
    demandProfile: {
      cognitiveDepth: 75,
      motivationalClarity: 60,
      socialLearningAffinity: 70,
      challengeAppetite: 65,
      interestCoherence: 80
    }
  },
  {
    id: '2',
    title: 'Machine Learning Foundations',
    provider: 'Stanford Online',
    url: 'https://online.stanford.edu/courses/cs229-machine-learning',
    description: 'A comprehensive introduction to the fundamental concepts of machine learning and pattern recognition.',
    teachingStyle: ['lecture-heavy', 'project-based'],
    cognitiveDemand: ['quantitative', 'systems-thinking'],
    socialStructure: 'solo',
    difficulty: 'Advanced',
    prerequisites: 'Linear Algebra, Calculus',
    domainTags: ['AI', 'Mathematics', 'Computer Science'],
    outcomes: ['Implement ML algorithms', 'Statistical modeling'],
    demandProfile: {
      cognitiveDepth: 95,
      motivationalClarity: 85,
      socialLearningAffinity: 30,
      challengeAppetite: 90,
      interestCoherence: 85
    }
  },
  {
    id: '3',
    title: 'Human-Computer Interaction',
    provider: 'Georgia Tech',
    url: 'https://www.edx.org/course/human-computer-interaction',
    description: 'Learn the principles of designing interactive systems that are usable, efficient, and enjoyable.',
    teachingStyle: ['project-based', 'discussion-heavy'],
    cognitiveDemand: ['creative', 'narrative'],
    socialStructure: 'small-group',
    difficulty: 'Intermediate',
    prerequisites: 'None',
    domainTags: ['Design', 'UX', 'Psychology'],
    outcomes: ['User research', 'Prototyping'],
    demandProfile: {
      cognitiveDepth: 65,
      motivationalClarity: 70,
      socialLearningAffinity: 90,
      challengeAppetite: 70,
      interestCoherence: 75
    }
  },
  {
    id: '4',
    title: 'Introduction to Philosophy',
    provider: 'MIT OCW',
    url: 'https://ocw.mit.edu/courses/24-00-problems-in-philosophy-fall-2001/',
    description: 'An introduction to the major problems of philosophy, including the nature of reality, knowledge, and ethics.',
    teachingStyle: ['lecture-heavy', 'discussion-heavy'],
    cognitiveDemand: ['narrative', 'creative'],
    socialStructure: 'large-cohort',
    difficulty: 'Beginner',
    prerequisites: 'None',
    domainTags: ['Philosophy', 'Ethics', 'Logic'],
    outcomes: ['Critical thinking', 'Argument analysis'],
    demandProfile: {
      cognitiveDepth: 80,
      motivationalClarity: 50,
      socialLearningAffinity: 60,
      challengeAppetite: 75,
      interestCoherence: 90
    }
  },
  {
    id: '5',
    title: 'Data Science Specialization',
    provider: 'Johns Hopkins / Coursera',
    url: 'https://www.coursera.org/specializations/jhu-data-science',
    description: 'Master the entire data science pipeline, from data collection to visualization and inference.',
    teachingStyle: ['project-based', 'self-paced'],
    cognitiveDemand: ['quantitative', 'systems-thinking'],
    socialStructure: 'solo',
    difficulty: 'Intermediate',
    prerequisites: 'Basic Programming',
    domainTags: ['Data Science', 'Statistics', 'R'],
    outcomes: ['Data cleaning', 'Statistical inference'],
    demandProfile: {
      cognitiveDepth: 85,
      motivationalClarity: 80,
      socialLearningAffinity: 40,
      challengeAppetite: 80,
      interestCoherence: 85
    }
  },
  {
    id: '6',
    title: 'The Science of Well-Being',
    provider: 'Yale / Coursera',
    url: 'https://www.coursera.org/learn/the-science-of-well-being',
    description: 'Explore the psychological research on happiness and learn practical strategies to improve your life.',
    teachingStyle: ['lecture-heavy', 'self-paced'],
    cognitiveDemand: ['narrative'],
    socialStructure: 'large-cohort',
    difficulty: 'Beginner',
    prerequisites: 'None',
    domainTags: ['Psychology', 'Well-being', 'Self-improvement'],
    outcomes: ['Increased happiness', 'Habit formation'],
    demandProfile: {
      cognitiveDepth: 50,
      motivationalClarity: 90,
      socialLearningAffinity: 50,
      challengeAppetite: 40,
      interestCoherence: 70
    }
  },
  {
    id: '7',
    title: 'Financial Markets',
    provider: 'Yale / Coursera',
    url: 'https://www.coursera.org/learn/financial-markets-global',
    description: 'An overview of the ideas, methods, and institutions that permit human society to manage risks and foster enterprise.',
    teachingStyle: ['lecture-heavy', 'discussion-heavy'],
    cognitiveDemand: ['systems-thinking', 'quantitative'],
    socialStructure: 'large-cohort',
    difficulty: 'Intermediate',
    prerequisites: 'Basic Math',
    domainTags: ['Finance', 'Economics', 'Risk Management'],
    outcomes: ['Financial literacy', 'Market analysis'],
    demandProfile: {
      cognitiveDepth: 70,
      motivationalClarity: 75,
      socialLearningAffinity: 60,
      challengeAppetite: 70,
      interestCoherence: 80
    }
  },
  {
    id: '8',
    title: 'CS50: Introduction to Computer Science',
    provider: 'Harvard / edX',
    url: 'https://www.edx.org/course/introduction-computer-science-harvardx-cs50x',
    description: 'An introduction to the intellectual enterprises of computer science and the art of programming.',
    teachingStyle: ['lecture-heavy', 'project-based'],
    cognitiveDemand: ['systems-thinking', 'quantitative'],
    socialStructure: 'large-cohort',
    difficulty: 'Beginner',
    prerequisites: 'None',
    domainTags: ['Computer Science', 'Programming', 'C', 'Python'],
    outcomes: ['Algorithmic thinking', 'Software development'],
    demandProfile: {
      cognitiveDepth: 90,
      motivationalClarity: 85,
      socialLearningAffinity: 40,
      challengeAppetite: 95,
      interestCoherence: 80
    }
  },
  {
    id: '9',
    title: 'Modern & Contemporary American Poetry',
    provider: 'UPenn / Coursera',
    url: 'https://www.coursera.org/learn/modpo',
    description: 'A fast-paced introduction to modern and contemporary American poetry.',
    teachingStyle: ['discussion-heavy', 'cohort-based'],
    cognitiveDemand: ['narrative', 'creative'],
    socialStructure: 'large-cohort',
    difficulty: 'Intermediate',
    prerequisites: 'None',
    domainTags: ['Literature', 'Poetry', 'Humanities'],
    outcomes: ['Poetic analysis', 'Critical reading'],
    demandProfile: {
      cognitiveDepth: 75,
      motivationalClarity: 60,
      socialLearningAffinity: 95,
      challengeAppetite: 80,
      interestCoherence: 85
    }
  },
  {
    id: '10',
    title: 'Quantum Mechanics for Scientists and Engineers',
    provider: 'Stanford Online',
    url: 'https://online.stanford.edu/courses/ee222-quantum-mechanics-scientists-and-engineers',
    description: 'A rigorous introduction to quantum mechanics, focusing on applications in engineering and physical sciences.',
    teachingStyle: ['lecture-heavy'],
    cognitiveDemand: ['systems-thinking', 'quantitative'],
    socialStructure: 'solo',
    difficulty: 'Advanced',
    prerequisites: 'Differential Equations',
    domainTags: ['Physics', 'Quantum Mechanics', 'Engineering'],
    outcomes: ['Quantum modeling', 'Wave mechanics'],
    demandProfile: {
      cognitiveDepth: 100,
      motivationalClarity: 90,
      socialLearningAffinity: 20,
      challengeAppetite: 100,
      interestCoherence: 95
    }
  },
  {
    id: '11',
    title: 'The Architectural Imagination',
    provider: 'Harvard / edX',
    url: 'https://www.edx.org/course/the-architectural-imagination',
    description: 'Learn how to read, analyze, and understand architecture as a cultural expression and a technical achievement.',
    teachingStyle: ['lecture-heavy'],
    cognitiveDemand: ['systems-thinking', 'creative'],
    socialStructure: 'large-cohort',
    difficulty: 'Beginner',
    prerequisites: 'None',
    domainTags: ['Architecture', 'History', 'Design'],
    outcomes: ['Architectural analysis', 'Visual literacy'],
    demandProfile: {
      cognitiveDepth: 70,
      motivationalClarity: 65,
      socialLearningAffinity: 50,
      challengeAppetite: 60,
      interestCoherence: 85
    }
  },
  {
    id: '12',
    title: 'Justice',
    provider: 'Harvard / edX',
    url: 'https://www.edx.org/course/justice-2',
    description: 'An introduction to moral and political philosophy, exploring classic and contemporary theories of justice.',
    teachingStyle: ['lecture-heavy', 'discussion-heavy'],
    cognitiveDemand: ['narrative', 'systems-thinking'],
    socialStructure: 'large-cohort',
    difficulty: 'Beginner',
    prerequisites: 'None',
    domainTags: ['Philosophy', 'Political Science', 'Ethics'],
    outcomes: ['Moral reasoning', 'Political analysis'],
    demandProfile: {
      cognitiveDepth: 85,
      motivationalClarity: 55,
      socialLearningAffinity: 80,
      challengeAppetite: 75,
      interestCoherence: 90
    }
  },
  {
    id: '13',
    title: 'Successful Negotiation',
    provider: 'University of Michigan / Coursera',
    url: 'https://www.coursera.org/learn/negotiation-skills',
    description: 'Learn the essential strategies and skills for successful negotiation in business and life.',
    teachingStyle: ['project-based', 'discussion-heavy'],
    cognitiveDemand: ['narrative', 'creative'],
    socialStructure: 'small-group',
    difficulty: 'Intermediate',
    prerequisites: 'None',
    domainTags: ['Business', 'Negotiation', 'Communication'],
    outcomes: ['Negotiation strategy', 'Conflict resolution'],
    demandProfile: {
      cognitiveDepth: 60,
      motivationalClarity: 80,
      socialLearningAffinity: 90,
      challengeAppetite: 70,
      interestCoherence: 75
    }
  },
  {
    id: '14',
    title: 'Introduction to Psychology',
    provider: 'Yale / Coursera',
    url: 'https://www.coursera.org/learn/introduction-psychology',
    description: 'What are people most afraid of? What do our dreams mean? Is human behavior determined by nature or nurture?',
    teachingStyle: ['lecture-heavy', 'self-paced'],
    cognitiveDemand: ['narrative'],
    socialStructure: 'large-cohort',
    difficulty: 'Beginner',
    prerequisites: 'None',
    domainTags: ['Psychology', 'Science', 'Human Behavior'],
    outcomes: ['Psychological literacy', 'Scientific reasoning'],
    demandProfile: {
      cognitiveDepth: 65,
      motivationalClarity: 60,
      socialLearningAffinity: 50,
      challengeAppetite: 50,
      interestCoherence: 80
    }
  },
  {
    id: '15',
    title: 'Creative Writing Specialization',
    provider: 'Wesleyan / Coursera',
    url: 'https://www.coursera.org/specializations/creative-writing',
    description: 'Master the techniques of creative writing, from plot and character development to style and structure.',
    teachingStyle: ['project-based', 'discussion-heavy'],
    cognitiveDemand: ['creative', 'narrative'],
    socialStructure: 'small-group',
    difficulty: 'Intermediate',
    prerequisites: 'None',
    domainTags: ['Writing', 'Creative Arts', 'Literature'],
    outcomes: ['Short story writing', 'Narrative structure'],
    demandProfile: {
      cognitiveDepth: 60,
      motivationalClarity: 75,
      socialLearningAffinity: 85,
      challengeAppetite: 75,
      interestCoherence: 80
    }
  },
  {
    id: '16',
    title: 'Deep Learning Specialization',
    provider: 'DeepLearning.AI / Coursera',
    url: 'https://www.coursera.org/specializations/deep-learning',
    description: 'Master the foundations of deep learning and build your career in AI.',
    teachingStyle: ['project-based', 'lecture-heavy'],
    cognitiveDemand: ['quantitative', 'systems-thinking'],
    socialStructure: 'solo',
    difficulty: 'Advanced',
    prerequisites: 'Python, Calculus',
    domainTags: ['AI', 'Deep Learning', 'Neural Networks'],
    outcomes: ['Build neural networks', 'Hyperparameter tuning'],
    demandProfile: {
      cognitiveDepth: 95,
      motivationalClarity: 90,
      socialLearningAffinity: 30,
      challengeAppetite: 95,
      interestCoherence: 90
    }
  },
  {
    id: '17',
    title: 'The Strategy of Content Marketing',
    provider: 'UC Davis / Coursera',
    url: 'https://www.coursera.org/learn/content-marketing-strategy',
    description: 'Learn how to create and implement a successful content marketing strategy.',
    teachingStyle: ['lecture-heavy', 'project-based'],
    cognitiveDemand: ['narrative', 'creative'],
    socialStructure: 'solo',
    difficulty: 'Intermediate',
    prerequisites: 'None',
    domainTags: ['Marketing', 'Business', 'Content Strategy'],
    outcomes: ['Content planning', 'Audience analysis'],
    demandProfile: {
      cognitiveDepth: 65,
      motivationalClarity: 80,
      socialLearningAffinity: 40,
      challengeAppetite: 60,
      interestCoherence: 75
    }
  },
  {
    id: '18',
    title: 'Biohacking Your Brain\'s Health',
    provider: 'Emory / Coursera',
    url: 'https://www.coursera.org/learn/biohacking-brain-health',
    description: 'Learn how to optimize your brain health through nutrition, exercise, and lifestyle changes.',
    teachingStyle: ['lecture-heavy', 'self-paced'],
    cognitiveDemand: ['systems-thinking', 'narrative'],
    socialStructure: 'large-cohort',
    difficulty: 'Beginner',
    prerequisites: 'None',
    domainTags: ['Health', 'Neuroscience', 'Biohacking'],
    outcomes: ['Brain optimization', 'Lifestyle management'],
    demandProfile: {
      cognitiveDepth: 60,
      motivationalClarity: 85,
      socialLearningAffinity: 40,
      challengeAppetite: 50,
      interestCoherence: 70
    }
  },
  {
    id: '19',
    title: 'Game Theory',
    provider: 'Stanford / Coursera',
    url: 'https://www.coursera.org/learn/game-theory-1',
    description: 'An introduction to game theory, the mathematical study of strategic interaction.',
    teachingStyle: ['lecture-heavy'],
    cognitiveDemand: ['systems-thinking', 'quantitative'],
    socialStructure: 'solo',
    difficulty: 'Advanced',
    prerequisites: 'Math maturity',
    domainTags: ['Economics', 'Mathematics', 'Strategy'],
    outcomes: ['Strategic analysis', 'Nash equilibrium'],
    demandProfile: {
      cognitiveDepth: 90,
      motivationalClarity: 80,
      socialLearningAffinity: 30,
      challengeAppetite: 90,
      interestCoherence: 85
    }
  },
  {
    id: '20',
    title: 'Introduction to Sustainable Development',
    provider: 'Columbia / edX',
    url: 'https://www.edx.org/course/introduction-to-sustainable-development',
    description: 'An overview of the challenges and opportunities of sustainable development in the 21st century.',
    teachingStyle: ['lecture-heavy', 'discussion-heavy'],
    cognitiveDemand: ['systems-thinking', 'narrative'],
    socialStructure: 'large-cohort',
    difficulty: 'Beginner',
    prerequisites: 'None',
    domainTags: ['Sustainability', 'Environment', 'Policy'],
    outcomes: ['Systems analysis', 'Policy awareness'],
    demandProfile: {
      cognitiveDepth: 75,
      motivationalClarity: 70,
      socialLearningAffinity: 70,
      challengeAppetite: 65,
      interestCoherence: 80
    }
  },
  {
    id: '21',
    title: 'Moralities of Everyday Life',
    provider: 'Yale / Coursera',
    url: 'https://www.coursera.org/learn/moralities',
    description: 'How do we know what is right and wrong? Explore the psychological and philosophical roots of morality.',
    teachingStyle: ['lecture-heavy', 'discussion-heavy'],
    cognitiveDemand: ['narrative', 'creative'],
    socialStructure: 'large-cohort',
    difficulty: 'Beginner',
    prerequisites: 'None',
    domainTags: ['Psychology', 'Philosophy', 'Ethics'],
    outcomes: ['Moral reasoning', 'Empathy development'],
    demandProfile: {
      cognitiveDepth: 70,
      motivationalClarity: 60,
      socialLearningAffinity: 75,
      challengeAppetite: 60,
      interestCoherence: 85
    }
  },
  {
    id: '22',
    title: 'Blockchain Revolution Specialization',
    provider: 'INSEAD / Coursera',
    url: 'https://www.coursera.org/specializations/blockchain-strategy',
    description: 'Learn how blockchain technology will transform business and society.',
    teachingStyle: ['lecture-heavy', 'project-based'],
    cognitiveDemand: ['systems-thinking', 'creative'],
    socialStructure: 'solo',
    difficulty: 'Intermediate',
    prerequisites: 'None',
    domainTags: ['Blockchain', 'Technology', 'Business'],
    outcomes: ['Blockchain strategy', 'Innovation management'],
    demandProfile: {
      cognitiveDepth: 80,
      motivationalClarity: 85,
      socialLearningAffinity: 40,
      challengeAppetite: 85,
      interestCoherence: 80
    }
  },
  {
    id: '23',
    title: 'The Modern World, Part One',
    provider: 'UVA / Coursera',
    url: 'https://www.coursera.org/learn/modern-world',
    description: 'A global history of the modern world from 1760 to 1910.',
    teachingStyle: ['lecture-heavy'],
    cognitiveDemand: ['narrative', 'systems-thinking'],
    socialStructure: 'large-cohort',
    difficulty: 'Beginner',
    prerequisites: 'None',
    domainTags: ['History', 'World Affairs', 'Social Science'],
    outcomes: ['Historical perspective', 'Global awareness'],
    demandProfile: {
      cognitiveDepth: 70,
      motivationalClarity: 50,
      socialLearningAffinity: 50,
      challengeAppetite: 60,
      interestCoherence: 85
    }
  },
  {
    id: '24',
    title: 'Design Thinking for Innovation',
    provider: 'UVA / Coursera',
    url: 'https://www.coursera.org/learn/design-thinking-innovation',
    description: 'Learn how to use design thinking to generate innovative solutions to complex problems.',
    teachingStyle: ['project-based', 'discussion-heavy'],
    cognitiveDemand: ['creative', 'systems-thinking'],
    socialStructure: 'small-group',
    difficulty: 'Beginner',
    prerequisites: 'None',
    domainTags: ['Design', 'Innovation', 'Problem Solving'],
    outcomes: ['Design thinking process', 'Ideation techniques'],
    demandProfile: {
      cognitiveDepth: 65,
      motivationalClarity: 75,
      socialLearningAffinity: 90,
      challengeAppetite: 75,
      interestCoherence: 80
    }
  },
  {
    id: '25',
    title: 'Introduction to Logic',
    provider: 'Stanford / Coursera',
    url: 'https://www.coursera.org/learn/logic-introduction',
    description: 'Learn the fundamental concepts of logic and how to use them to analyze arguments.',
    teachingStyle: ['lecture-heavy'],
    cognitiveDemand: ['systems-thinking', 'quantitative'],
    socialStructure: 'solo',
    difficulty: 'Intermediate',
    prerequisites: 'None',
    domainTags: ['Philosophy', 'Logic', 'Mathematics'],
    outcomes: ['Logical reasoning', 'Formal proof'],
    demandProfile: {
      cognitiveDepth: 95,
      motivationalClarity: 70,
      socialLearningAffinity: 30,
      challengeAppetite: 85,
      interestCoherence: 90
    }
  }
];
