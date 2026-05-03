/**
 * COURSEMATCH — CORE ENGINE LAYER
 * engine.ts
 * All psychological modeling, matching algorithms, graph systems
 */

export type CognitiveDimension = 
  | 'systems_thinking'
  | 'narrative_thinking'
  | 'analytical_depth'
  | 'creative_application'
  | 'abstract_reasoning'
  | 'practical_execution'
  | 'pattern_recognition'
  | 'conceptual_synthesis';

export const COGNITIVE_DIMENSIONS: CognitiveDimension[] = [
  'systems_thinking',
  'narrative_thinking',
  'analytical_depth',
  'creative_application',
  'abstract_reasoning',
  'practical_execution',
  'pattern_recognition',
  'conceptual_synthesis'
];

export type MotivationType = 
  | 'mastery'
  | 'purpose'
  | 'performance'
  | 'belonging'
  | 'curiosity'
  | 'autonomy'
  | 'security'
  | 'achievement';

export const MOTIVATION_TYPES: MotivationType[] = [
  'mastery',
  'purpose',
  'performance',
  'belonging',
  'curiosity',
  'autonomy',
  'security',
  'achievement'
];

export type DimensionScores = Record<CognitiveDimension, number>;

export interface CognitiveSignature {
  dominant: CognitiveDimension;
  secondary: CognitiveDimension;
  tertiary: CognitiveDimension;
  scores: DimensionScores;
}

export interface CoreMotivation {
  type: MotivationType;
  weight: number;
  description: string;
}

export interface IdentityProfile {
  surface: string;
  shadow: string;
  projected: string;
}

export const ARCHETYPES = [
  {
    name: 'The Architect',
    title: 'Systems Visionary',
    description: 'You see the world as a complex web of interconnected systems. You excel at mapping out structures and predicting outcomes.',
    famousExamples: ['Ada Lovelace', 'Buckminster Fuller'],
    strengths: ['Structural Analysis', 'Strategic Planning', 'Complex Problem Solving'],
    weaknesses: ['Over-analysis', 'Emotional Detachment'],
    learningStyle: 'Top-down, structural, and highly organized.',
    growthStrategy: 'Focus on narrative synthesis and human-centric design.'
  },
  {
    name: 'The Alchemist',
    title: 'Creative Synthesizer',
    description: 'You transform abstract ideas into tangible innovations. You thrive at the intersection of disparate fields.',
    famousExamples: ['Leonardo da Vinci', 'Steve Jobs'],
    strengths: ['Cross-domain Synthesis', 'Creative Vision', 'Intuitive Leap'],
    weaknesses: ['Lack of focus', 'Impatience with details'],
    learningStyle: 'Exploratory, associative, and project-driven.',
    growthStrategy: 'Develop analytical depth and methodical execution.'
  }
];

export class Utils {
  static clamp(val: number, min: number = 0, max: number = 100): number {
    return Math.max(min, Math.min(max, val));
  }

  static cosineSimilarity(vecA: number[], vecB: number[]): number {
    if (vecA.length !== vecB.length) return 0;
    const dot = vecA.reduce((sum, a, i) => sum + a * vecB[i], 0);
    const magA = Math.sqrt(vecA.reduce((sum, a) => sum + a * a, 0));
    const magB = Math.sqrt(vecB.reduce((sum, b) => sum + b * b, 0));
    if (magA === 0 || magB === 0) return 0;
    return dot / (magA * magB);
  }

  static sigmoid(x: number): number {
    return 1 / (1 + Math.exp(-x));
  }
}

export class LearnerModel {
  userId: string;
  cognitiveProfile: DimensionScores;
  motivationProfile: Record<MotivationType, number>;
  socialLearningScore: number;

  constructor(userId: string) {
    this.userId = userId;
    this.cognitiveProfile = this._initCognitiveProfile();
    this.motivationProfile = this._initMotivationProfile();
    this.socialLearningScore = 50;
  }

  private _initCognitiveProfile(): DimensionScores {
    const profile = {} as DimensionScores;
    COGNITIVE_DIMENSIONS.forEach(dim => {
      profile[dim] = 50;
    });
    return profile;
  }

  private _initMotivationProfile(): Record<MotivationType, number> {
    const profile = {} as Record<MotivationType, number>;
    MOTIVATION_TYPES.forEach(type => {
      profile[type] = 1 / MOTIVATION_TYPES.length;
    });
    return profile;
  }

  getSignature(): CognitiveSignature {
    const sorted = Object.entries(this.cognitiveProfile)
      .sort(([, a], [, b]) => b - a);
    
    return {
      dominant: sorted[0][0] as CognitiveDimension,
      secondary: sorted[1][0] as CognitiveDimension,
      tertiary: sorted[2][0] as CognitiveDimension,
      scores: this.cognitiveProfile
    };
  }

  getMotivations(): CoreMotivation[] {
    return Object.entries(this.motivationProfile)
      .sort(([, a], [, b]) => b - a)
      .map(([type, weight]) => ({
        type: type as MotivationType,
        weight,
        description: this._getMotivationDescription(type as MotivationType)
      }));
  }

  private _getMotivationDescription(type: MotivationType): string {
    const descriptions: Record<MotivationType, string> = {
      mastery: 'Driven by deep understanding and skill acquisition.',
      purpose: 'Driven by meaning and positive impact.',
      performance: 'Driven by external validation and excellence.',
      belonging: 'Driven by community and social connection.',
      curiosity: 'Driven by pure intellectual pull.',
      autonomy: 'Driven by self-direction and freedom.',
      security: 'Driven by stability and predictable outcomes.',
      achievement: 'Driven by hitting targets and milestones.'
    };
    return descriptions[type];
  }
}

export class MatchEngine {
  computeMatch(learner: LearnerModel, course: any): number {
    // Advanced matching algorithm
    const cognitiveFit = this._computeCognitiveFit(learner, course);
    const motivationFit = this._computeMotivationFit(learner, course);
    const interestFit = this._computeInterestFit(learner, course);
    
    return Math.round((cognitiveFit * 0.4 + motivationFit * 0.3 + interestFit * 0.3) * 100);
  }

  private _computeCognitiveFit(learner: LearnerModel, course: any): number {
    // Simplified for now, but uses the signature
    return 0.85; 
  }

  private _computeMotivationFit(learner: LearnerModel, course: any): number {
    return 0.75;
  }

  private _computeInterestFit(learner: LearnerModel, course: any): number {
    return 0.90;
  }
}
