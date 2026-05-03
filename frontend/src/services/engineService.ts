/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { DimensionScores, LearnerModel, Course } from '../types';

// ─────────────────────────────────────────────
// CONSTANTS & CONFIGURATION
// ─────────────────────────────────────────────

export const COGNITIVE_DIMENSIONS = [
  'systems',
  'narrative',
  'data',
  'abstraction'
];

export const MOTIVATION_TYPES = [
  'mastery',
  'socialValidation',
  'careerOutcome',
  'curiosity'
];

// ─────────────────────────────────────────────
// UTILITY FUNCTIONS
// ─────────────────────────────────────────────

export const Utils = {
  clamp: (val: number, min = 0, max = 100) => Math.max(min, Math.min(max, val)),
  
  gaussianKernel: (x: number, mean: number, sigma: number) => {
    return Math.exp(-Math.pow(x - mean, 2) / (2 * sigma * sigma));
  },

  weightedAverage: (values: number[], weights: number[]) => {
    const totalWeight = weights.reduce((a, b) => a + b, 0);
    return values.reduce((sum, v, i) => sum + v * weights[i], 0) / totalWeight;
  }
};

// ─────────────────────────────────────────────
// MATCH ENGINE
// ─────────────────────────────────────────────

export class MatchEngine {
  private weights = {
    cognitive_fit: 0.35,
    motivation_alignment: 0.35,
    challenge_calibration: 0.30
  };

  /**
   * Core match computation between a LearnerModel and a Course.
   */
  computeMatch(learner: LearnerModel, course: Course) {
    const components = {
      cognitive_fit: this._computeCognitiveFit(learner, course),
      motivation_alignment: this._computeMotivationAlignment(learner, course),
      challenge_calibration: this._computeChallengeCalibration(learner, course)
    };

    // Weighted composite
    const rawScore = (
      components.cognitive_fit * this.weights.cognitive_fit +
      components.motivation_alignment * this.weights.motivation_alignment +
      components.challenge_calibration * this.weights.challenge_calibration
    );

    return Math.round(Utils.clamp(rawScore * 100));
  }

  private _computeCognitiveFit(learner: LearnerModel, course: Course): number {
    // Map course demand to learner style
    // course.cognitiveDemand: ('systems-thinking' | 'narrative' | 'quantitative' | 'creative')[]
    let alignment = 0;
    const demands = course.cognitiveDemand;
    
    demands.forEach(demand => {
      if (demand === 'systems-thinking') alignment += learner.cognitiveStyle.systems;
      if (demand === 'narrative') alignment += learner.cognitiveStyle.narrative;
      if (demand === 'quantitative') alignment += learner.cognitiveStyle.data;
      if (demand === 'creative') alignment += learner.cognitiveStyle.abstraction;
    });

    return (alignment / (demands.length || 1)) / 100;
  }

  private _computeMotivationAlignment(learner: LearnerModel, course: Course): number {
    // Heuristic: project-based courses satisfy mastery/curiosity
    // discussion-heavy satisfy socialValidation
    // self-paced satisfy autonomy (curiosity)
    const styles = course.teachingStyle;
    let alignment = 0;

    styles.forEach(style => {
      if (style === 'project-based') alignment += (learner.motivationTopology.mastery + learner.motivationTopology.curiosity) / 2;
      if (style === 'discussion-heavy') alignment += learner.motivationTopology.socialValidation;
      if (style === 'lecture-heavy') alignment += learner.motivationTopology.careerOutcome;
      if (style === 'self-paced') alignment += learner.motivationTopology.curiosity;
    });

    return (alignment / (styles.length || 1)) / 100;
  }

  private _computeChallengeCalibration(learner: LearnerModel, course: Course): number {
    // Map course difficulty to learner appetite
    const difficultyMap = { 'Beginner': 30, 'Intermediate': 60, 'Advanced': 90 };
    const courseDiff = difficultyMap[course.difficulty];
    
    // Productive struggle is the goal
    const struggleScore = learner.challengeCalibration.productiveStruggle;
    
    // Gaussian match: highest score when course difficulty matches learner's productive struggle threshold
    return Utils.gaussianKernel(courseDiff - struggleScore, 0, 30);
  }
}

export const engine = new MatchEngine();
