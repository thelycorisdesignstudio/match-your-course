const express = require('express');
const auth = require('../middleware/auth');
const User = require('../models/User');
const { callAI } = require('../utils/ai');

const router = express.Router();

// POST /api/profile/assessment - Save assessment results + generate AI profile summary
router.post('/assessment', auth, async (req, res) => {
  try {
    const { cognitiveScores, archetype, interestsGraph, learnerModel } = req.body;

    if (!cognitiveScores && !learnerModel) {
      return res.status(400).json({ error: 'Assessment data is required.' });
    }

    const updateData = {};

    if (cognitiveScores) {
      updateData['profile.cognitiveScores'] = {
        analyticalReasoning: cognitiveScores.analyticalReasoning || 0,
        creativeThinking: cognitiveScores.creativeThinking || 0,
        verbalComprehension: cognitiveScores.verbalComprehension || 0,
        quantitativeAptitude: cognitiveScores.quantitativeAptitude || 0,
        spatialReasoning: cognitiveScores.spatialReasoning || 0,
        memoryRetention: cognitiveScores.memoryRetention || 0,
        processingSpeed: cognitiveScores.processingSpeed || 0,
        criticalThinking: cognitiveScores.criticalThinking || 0
      };
    }

    if (archetype) {
      updateData['profile.archetype'] = {
        primary: archetype.primary || '',
        secondary: archetype.secondary || '',
        description: archetype.description || ''
      };
    }

    if (interestsGraph) {
      updateData['profile.interestsGraph'] = interestsGraph;
    }

    if (learnerModel) {
      updateData['profile.learnerModel'] = {
        cognitiveDepth: Math.min(100, Math.max(0, learnerModel.cognitiveDepth || 50)),
        motivationalClarity: Math.min(100, Math.max(0, learnerModel.motivationalClarity || 50)),
        socialLearningAffinity: Math.min(100, Math.max(0, learnerModel.socialLearningAffinity || 50)),
        challengeAppetite: Math.min(100, Math.max(0, learnerModel.challengeAppetite || 50)),
        interestCoherence: Math.min(100, Math.max(0, learnerModel.interestCoherence || 50))
      };
    }

    updateData['profile.assessmentCompleted'] = true;

    const user = await User.findByIdAndUpdate(
      req.userId,
      { $set: updateData },
      { new: true, runValidators: true }
    );

    // Generate AI summary asynchronously (don't block response)
    let aiSummary = '';
    try {
      const profileData = JSON.stringify({
        cognitiveScores: cognitiveScores || user.profile.cognitiveScores,
        archetype: archetype || user.profile.archetype,
        learnerModel: learnerModel || user.profile.learnerModel
      });

      aiSummary = await callAI(
        'You are an educational psychologist AI. Generate a concise, encouraging profile summary (2-3 paragraphs) for a learner based on their cognitive assessment results. Focus on strengths, learning style, and growth areas.',
        `Here is the learner's assessment data:\n${profileData}\n\nGenerate a personalized learning profile summary.`
      );

      await User.findByIdAndUpdate(req.userId, {
        $set: { 'profile.aiSummary': aiSummary }
      });
    } catch (aiError) {
      console.error('AI summary generation failed:', aiError.message);
      aiSummary = 'Profile summary generation is temporarily unavailable.';
    }

    res.json({
      message: 'Assessment saved successfully',
      profile: user.profile,
      aiSummary
    });
  } catch (error) {
    console.error('Assessment save error:', error);
    res.status(500).json({ error: 'Failed to save assessment results.' });
  }
});

// GET /api/profile/me - Get full profile
router.get('/me', auth, async (req, res) => {
  try {
    const user = await User.findById(req.userId)
      .populate('profile.portfolio.completedCourses')
      .populate('profile.portfolio.savedCourses')
      .populate('profile.portfolio.matchHistory.courseId');

    if (!user) {
      return res.status(404).json({ error: 'User not found.' });
    }

    res.json({
      profile: user.profile,
      name: user.name,
      email: user.email
    });
  } catch (error) {
    console.error('Get profile error:', error);
    res.status(500).json({ error: 'Failed to fetch profile.' });
  }
});

// PUT /api/profile/me - Update profile
router.put('/me', auth, async (req, res) => {
  try {
    const allowedFields = [
      'cognitiveScores', 'archetype', 'interestsGraph',
      'learnerModel', 'portfolio'
    ];

    const updateData = {};
    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updateData[`profile.${field}`] = req.body[field];
      }
    }

    // Also allow updating name
    if (req.body.name) {
      updateData.name = req.body.name.trim();
    }

    if (Object.keys(updateData).length === 0) {
      return res.status(400).json({ error: 'No valid fields to update.' });
    }

    const user = await User.findByIdAndUpdate(
      req.userId,
      { $set: updateData },
      { new: true, runValidators: true }
    );

    res.json({
      message: 'Profile updated successfully',
      profile: user.profile,
      name: user.name
    });
  } catch (error) {
    console.error('Update profile error:', error);
    res.status(500).json({ error: 'Failed to update profile.' });
  }
});

module.exports = router;
