import api from '../utils/api';
import { DimensionScores, CognitiveArchetype, Course, UserProfile } from '../types';

export async function generateProfileSummary(
  scores: DimensionScores,
  archetype: CognitiveArchetype
): Promise<string> {
  try {
    const { data } = await api.post('/ai/profile-summary', { scores, archetype });
    return data.summary || "Your learning profile suggests a unique blend of curiosity and focus, tailored to your specific cognitive strengths.";
  } catch (error) {
    console.error("Error generating profile summary:", error);
    return "Your learning profile suggests a unique blend of curiosity and focus, tailored to your specific cognitive strengths.";
  }
}

export async function generateMatchExplanation(
  scores: DimensionScores,
  course: Course,
  archetype: CognitiveArchetype,
  fitScore: number,
  stretchScore: number,
  readinessScore: number
): Promise<string> {
  try {
    const { data } = await api.post('/ai/match-explanation', {
      scores,
      course,
      archetype,
      fitScore,
      stretchScore,
      readinessScore,
    });
    return data.explanation || "This course aligns well with your learning style and academic goals.";
  } catch (error) {
    console.error("Error generating match explanation:", error);
    return "This course aligns well with your learning style and academic goals.";
  }
}

export async function generateDeepDiveQuestions(answers: any): Promise<any[]> {
  try {
    const { data } = await api.post('/ai/deep-dive-questions', { answers });
    return data.questions || [];
  } catch (error) {
    console.error("Error generating deep dive questions:", error);
    return [];
  }
}

export async function generateGlobalInsights(
  scores: DimensionScores,
  archetype: CognitiveArchetype
): Promise<string> {
  try {
    const { data } = await api.post('/ai/global-insights', { scores, archetype });
    return data.insight || "Your profile suggests a high capacity for complex problem-solving and a preference for structured, deep-dive learning environments.";
  } catch (error) {
    console.error("Error generating global insights:", error);
    return "Your profile suggests a high capacity for complex problem-solving and a preference for structured, deep-dive learning environments.";
  }
}

export async function generateGrowthEdges(profile: UserProfile): Promise<string[]> {
  try {
    const { data } = await api.post('/ai/growth-edges', {
      scores: profile.scores,
      archetype: profile.archetype,
    });
    return data.growthEdges || [];
  } catch (error) {
    console.error("Error generating growth edges:", error);
    return [];
  }
}
