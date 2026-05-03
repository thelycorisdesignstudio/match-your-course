const express = require('express');
const auth = require('../middleware/auth');
const User = require('../models/User');
const Course = require('../models/Course');
const { callAI } = require('../utils/ai');

const router = express.Router();

// Dimensions used for matching
const DIMENSIONS = ['cognitiveDepth', 'motivationalClarity', 'socialLearningAffinity', 'challengeAppetite', 'interestCoherence'];

/**
 * Compute multi-dimensional match score between a learner profile and a course demand profile
 */
function computeMatchScore(learnerModel, courseDemandProfile) {
  const dimensionScores = {};
  let totalFit = 0;
  let totalStretch = 0;
  let totalReadiness = 0;

  for (const dim of DIMENSIONS) {
    const learnerVal = learnerModel[dim] || 50;
    const courseVal = courseDemandProfile[dim] || 50;

    // Fit: How well the learner's level matches the course demand
    const fit = Math.max(0, 100 - Math.abs(learnerVal - courseVal));

    // Stretch: How much the course pushes the learner beyond their current level
    const stretch = courseVal > learnerVal
      ? Math.min(100, (courseVal - learnerVal) * 1.5)
      : 0;

    // Readiness: How prepared the learner is for this course
    const readiness = learnerVal >= courseVal
      ? 100
      : Math.max(0, 100 - (courseVal - learnerVal) * 0.8);

    dimensionScores[dim] = { fit, stretch, readiness, learnerVal, courseVal };
    totalFit += fit;
    totalStretch += stretch;
    totalReadiness += readiness;
  }

  const avgFit = totalFit / DIMENSIONS.length;
  const avgStretch = totalStretch / DIMENSIONS.length;
  const avgReadiness = totalReadiness / DIMENSIONS.length;

  // Neural Resonance: How coherent the learner's profile is with the course pattern
  const neuralResonance = computeNeuralResonance(learnerModel, courseDemandProfile);

  // Growth-Edge Overlap (GEO): Alignment between learner's growth areas and course strengths
  const geo = computeGEO(learnerModel, courseDemandProfile);

  // Overall score: weighted combination
  const overall = Math.round(
    avgFit * 0.4 +
    avgReadiness * 0.25 +
    avgStretch * 0.15 +
    neuralResonance * 0.1 +
    geo * 0.1
  );

  return {
    overall: Math.min(100, Math.max(0, overall)),
    dimensions: dimensionScores,
    components: {
      fit: Math.round(avgFit),
      stretch: Math.round(avgStretch),
      readiness: Math.round(avgReadiness),
      neuralResonance: Math.round(neuralResonance),
      geo: Math.round(geo)
    }
  };
}

/**
 * Compute Neural Resonance - pattern similarity between learner and course profiles
 */
function computeNeuralResonance(learnerModel, courseDemandProfile) {
  // Cosine similarity-inspired metric
  let dotProduct = 0;
  let learnerMag = 0;
  let courseMag = 0;

  for (const dim of DIMENSIONS) {
    const l = learnerModel[dim] || 50;
    const c = courseDemandProfile[dim] || 50;
    dotProduct += l * c;
    learnerMag += l * l;
    courseMag += c * c;
  }

  learnerMag = Math.sqrt(learnerMag);
  courseMag = Math.sqrt(courseMag);

  if (learnerMag === 0 || courseMag === 0) return 50;

  const cosineSim = dotProduct / (learnerMag * courseMag);
  return cosineSim * 100;
}

/**
 * Compute Growth-Edge Overlap (GEO)
 * Areas where the learner is weaker but the course is strong = growth opportunity
 */
function computeGEO(learnerModel, courseDemandProfile) {
  let geoScore = 0;
  let count = 0;

  for (const dim of DIMENSIONS) {
    const learnerVal = learnerModel[dim] || 50;
    const courseVal = courseDemandProfile[dim] || 50;

    // Growth edge: where course demands more than learner has, but not overwhelmingly so
    const gap = courseVal - learnerVal;
    if (gap > 0 && gap <= 40) {
      // Sweet spot for growth: 5-30 point gap
      const growthPotential = gap >= 5 && gap <= 30
        ? 100 - Math.abs(gap - 17.5) * 3
        : Math.max(0, 60 - gap);
      geoScore += Math.max(0, Math.min(100, growthPotential));
      count++;
    } else if (gap > 40) {
      // Too big a gap
      geoScore += Math.max(0, 30 - (gap - 40));
      count++;
    }
  }

  return count > 0 ? geoScore / count : 50;
}

// POST /api/match - Multi-dimensional weighted matching engine
router.post('/', auth, async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found.' });
    }

    const learnerModel = user.profile.learnerModel || {
      cognitiveDepth: 50,
      motivationalClarity: 50,
      socialLearningAffinity: 50,
      challengeAppetite: 50,
      interestCoherence: 50
    };

    // Get filter options from request body
    const { difficulty, limit = 15, minScore = 0 } = req.body;

    const courseFilter = {};
    if (difficulty) courseFilter.difficulty = difficulty;

    const courses = await Course.find(courseFilter);

    // Compute match scores for all courses
    const matches = courses.map(course => {
      const matchScore = computeMatchScore(
        learnerModel,
        course.demandProfile
      );

      return {
        course: course.toObject(),
        matchScore
      };
    });

    // Filter and sort by overall score
    const filteredMatches = matches
      .filter(m => m.matchScore.overall >= minScore)
      .sort((a, b) => b.matchScore.overall - a.matchScore.overall)
      .slice(0, parseInt(limit));

    // Save top matches to user's match history
    const matchHistory = filteredMatches.slice(0, 5).map(m => ({
      courseId: m.course._id,
      score: m.matchScore.overall,
      matchedAt: new Date()
    }));

    await User.findByIdAndUpdate(req.userId, {
      $set: { 'profile.portfolio.matchHistory': matchHistory }
    });

    res.json({
      matches: filteredMatches,
      learnerModel,
      totalCourses: courses.length,
      matchedCount: filteredMatches.length
    });
  } catch (error) {
    console.error('Match error:', error);
    res.status(500).json({ error: 'Matching failed.' });
  }
});

// POST /api/match/explain - AI-generated match explanation
router.post('/explain', auth, async (req, res) => {
  try {
    const { courseId } = req.body;

    if (!courseId) {
      return res.status(400).json({ error: 'Course ID is required.' });
    }

    const [user, course] = await Promise.all([
      User.findById(req.userId),
      Course.findById(courseId)
    ]);

    if (!user) return res.status(404).json({ error: 'User not found.' });
    if (!course) return res.status(404).json({ error: 'Course not found.' });

    const learnerModel = user.profile.learnerModel;
    const matchScore = computeMatchScore(learnerModel, course.demandProfile);

    const prompt = `
Learner Profile:
- Cognitive Depth: ${learnerModel.cognitiveDepth}/100
- Motivational Clarity: ${learnerModel.motivationalClarity}/100
- Social Learning Affinity: ${learnerModel.socialLearningAffinity}/100
- Challenge Appetite: ${learnerModel.challengeAppetite}/100
- Interest Coherence: ${learnerModel.interestCoherence}/100
- Archetype: ${user.profile.archetype?.primary || 'Not assessed'}

Course: ${course.title} by ${course.provider}
- Difficulty: ${course.difficulty}
- Teaching Style: ${course.teachingStyle.join(', ')}
- Social Structure: ${course.socialStructure}
- Cognitive Demand: ${course.cognitiveDemand.join(', ')}

Match Score: ${matchScore.overall}/100
- Fit: ${matchScore.components.fit}/100
- Readiness: ${matchScore.components.readiness}/100
- Stretch: ${matchScore.components.stretch}/100
- Neural Resonance: ${matchScore.components.neuralResonance}/100
- Growth Edge Overlap: ${matchScore.components.geo}/100

Generate a personalized explanation of why this course is a ${matchScore.overall >= 70 ? 'great' : matchScore.overall >= 50 ? 'good' : 'potential'} match for this learner. Explain the key strengths and any areas that may be challenging. Be encouraging and specific. 2-3 paragraphs.`;

    const explanation = await callAI(
      'You are an educational advisor AI that explains course-learner matches. Be specific, encouraging, and insightful about the learning opportunity.',
      prompt
    );

    res.json({
      explanation,
      matchScore,
      course: {
        id: course._id,
        title: course.title,
        provider: course.provider
      }
    });
  } catch (error) {
    console.error('Match explain error:', error);
    res.status(500).json({ error: 'Failed to generate match explanation.' });
  }
});

module.exports = router;
