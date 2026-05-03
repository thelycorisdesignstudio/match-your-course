const express = require('express');
const Course = require('../models/Course');

const router = express.Router();

// GET /api/courses - List all courses with optional filters
router.get('/', async (req, res) => {
  try {
    const { difficulty, provider, teachingStyle, socialStructure, page = 1, limit = 50 } = req.query;

    const filter = {};

    if (difficulty) {
      filter.difficulty = difficulty;
    }
    if (provider) {
      filter.provider = { $regex: provider, $options: 'i' };
    }
    if (teachingStyle) {
      filter.teachingStyle = { $in: teachingStyle.split(',') };
    }
    if (socialStructure) {
      filter.socialStructure = socialStructure;
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const [courses, total] = await Promise.all([
      Course.find(filter)
        .sort({ title: 1 })
        .skip(skip)
        .limit(parseInt(limit)),
      Course.countDocuments(filter)
    ]);

    res.json({
      courses,
      pagination: {
        total,
        page: parseInt(page),
        limit: parseInt(limit),
        pages: Math.ceil(total / parseInt(limit))
      }
    });
  } catch (error) {
    console.error('List courses error:', error);
    res.status(500).json({ error: 'Failed to fetch courses.' });
  }
});

// GET /api/courses/:id - Single course
router.get('/:id', async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) {
      return res.status(404).json({ error: 'Course not found.' });
    }
    res.json({ course });
  } catch (error) {
    console.error('Get course error:', error);
    if (error.kind === 'ObjectId') {
      return res.status(400).json({ error: 'Invalid course ID.' });
    }
    res.status(500).json({ error: 'Failed to fetch course.' });
  }
});

// POST /api/courses/search - Text search
router.post('/search', async (req, res) => {
  try {
    const { query, filters = {} } = req.body;

    if (!query || query.trim().length === 0) {
      return res.status(400).json({ error: 'Search query is required.' });
    }

    const searchFilter = {
      $text: { $search: query.trim() }
    };

    // Apply additional filters
    if (filters.difficulty) searchFilter.difficulty = filters.difficulty;
    if (filters.provider) searchFilter.provider = { $regex: filters.provider, $options: 'i' };
    if (filters.socialStructure) searchFilter.socialStructure = filters.socialStructure;

    const courses = await Course.find(searchFilter, {
      score: { $meta: 'textScore' }
    })
      .sort({ score: { $meta: 'textScore' } })
      .limit(20);

    res.json({
      courses,
      query: query.trim(),
      count: courses.length
    });
  } catch (error) {
    console.error('Search courses error:', error);
    res.status(500).json({ error: 'Search failed.' });
  }
});

module.exports = router;
