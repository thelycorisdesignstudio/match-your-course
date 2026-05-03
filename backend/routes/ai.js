const express = require('express');
const auth = require('../middleware/auth');
const { callAI } = require('../utils/ai');

const router = express.Router();

// POST /api/ai/profile-summary - Generate profile summary via Claude
router.post('/profile-summary', auth, async (req, res) => {
  try {
    const { cognitiveScores, archetype, learnerModel } = req.body;

    if (!cognitiveScores && !learnerModel) {
      return res.status(400).json({ error: 'Profile data is required.' });
    }

    const profileData = JSON.stringify({ cognitiveScores, archetype, learnerModel }, null, 2);

    const summary = await callAI(
      'You are an educational psychologist AI specializing in learner profiling. Generate a concise, encouraging profile summary (2-3 paragraphs) that highlights the learner\'s cognitive strengths, preferred learning styles, and areas for growth. Use warm, professional language.',
      `Here is the learner's cognitive assessment data:\n${profileData}\n\nGenerate a personalized learning profile summary that the learner will see on their dashboard.`
    );

    res.json({ summary });
  } catch (error) {
    console.error('AI profile summary error:', error);
    res.status(500).json({ error: 'Failed to generate profile summary.' });
  }
});

// POST /api/ai/match-explanation - Generate match explanation
router.post('/match-explanation', auth, async (req, res) => {
  try {
    const { learnerProfile, course, matchScore } = req.body;

    if (!learnerProfile || !course || !matchScore) {
      return res.status(400).json({ error: 'Learner profile, course, and match score are required.' });
    }

    const prompt = `
Learner Profile: ${JSON.stringify(learnerProfile)}
Course: ${course.title} by ${course.provider} (${course.difficulty})
Teaching Style: ${course.teachingStyle?.join(', ')}
Match Score: ${matchScore.overall}/100
Score Breakdown:
- Fit: ${matchScore.components?.fit}/100
- Readiness: ${matchScore.components?.readiness}/100
- Stretch: ${matchScore.components?.stretch}/100
- Neural Resonance: ${matchScore.components?.neuralResonance}/100
- Growth Edge: ${matchScore.components?.geo}/100

Explain in 2-3 paragraphs why this course is matched to this learner. Be specific about which dimensions align well and which offer growth. Be encouraging.`;

    const explanation = await callAI(
      'You are an educational advisor AI. Generate insightful, personalized match explanations that help learners understand why a course fits their profile.',
      prompt
    );

    res.json({ explanation });
  } catch (error) {
    console.error('AI match explanation error:', error);
    res.status(500).json({ error: 'Failed to generate match explanation.' });
  }
});

// POST /api/ai/growth-edges - Generate growth recommendations
router.post('/growth-edges', auth, async (req, res) => {
  try {
    const { learnerModel, matchHistory, currentCourses } = req.body;

    if (!learnerModel) {
      return res.status(400).json({ error: 'Learner model is required.' });
    }

    const prompt = `
Learner Model:
- Cognitive Depth: ${learnerModel.cognitiveDepth}/100
- Motivational Clarity: ${learnerModel.motivationalClarity}/100
- Social Learning Affinity: ${learnerModel.socialLearningAffinity}/100
- Challenge Appetite: ${learnerModel.challengeAppetite}/100
- Interest Coherence: ${learnerModel.interestCoherence}/100

${matchHistory ? `Recent Match History: ${JSON.stringify(matchHistory)}` : ''}
${currentCourses ? `Current Courses: ${JSON.stringify(currentCourses)}` : ''}

Identify 3-5 specific growth edges for this learner. For each growth edge:
1. Name the dimension or skill area
2. Explain the current level and the opportunity
3. Suggest a specific type of course or activity that would help
4. Rate the growth potential (Low/Medium/High)

Format as a structured list. Be encouraging and specific.`;

    const recommendations = await callAI(
      'You are an educational growth advisor AI. Identify specific, actionable growth edges for learners based on their cognitive profile. Be constructive, specific, and encouraging.',
      prompt
    );

    res.json({ recommendations });
  } catch (error) {
    console.error('AI growth edges error:', error);
    res.status(500).json({ error: 'Failed to generate growth recommendations.' });
  }
});

module.exports = router;
