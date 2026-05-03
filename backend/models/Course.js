const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Course title is required'],
    trim: true,
    maxlength: 200
  },
  provider: {
    type: String,
    required: [true, 'Provider is required'],
    trim: true
  },
  url: {
    type: String,
    required: [true, 'URL is required'],
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Description is required'],
    maxlength: 2000
  },
  teachingStyle: [{
    type: String,
    enum: ['lecture-heavy', 'project-based', 'discussion-heavy', 'self-paced', 'cohort-based', 'lab-based', 'seminar']
  }],
  cognitiveDemand: [{
    type: String,
    enum: ['quantitative', 'systems-thinking', 'narrative', 'creative', 'analytical', 'practical']
  }],
  socialStructure: {
    type: String,
    enum: ['solo', 'small-group', 'large-cohort', 'mentored'],
    required: true
  },
  difficulty: {
    type: String,
    enum: ['Beginner', 'Intermediate', 'Advanced'],
    required: true
  },
  prerequisites: [{
    type: String,
    trim: true
  }],
  domainTags: [{
    type: String,
    trim: true
  }],
  outcomes: [{
    type: String,
    trim: true
  }],
  demandProfile: {
    cognitiveDepth: { type: Number, required: true, min: 0, max: 100 },
    motivationalClarity: { type: Number, required: true, min: 0, max: 100 },
    socialLearningAffinity: { type: Number, required: true, min: 0, max: 100 },
    challengeAppetite: { type: Number, required: true, min: 0, max: 100 },
    interestCoherence: { type: Number, required: true, min: 0, max: 100 }
  }
}, {
  timestamps: true
});

// Text index for search
courseSchema.index({ title: 'text', description: 'text', provider: 'text', domainTags: 'text' });
courseSchema.index({ difficulty: 1 });
courseSchema.index({ provider: 1 });

module.exports = mongoose.model('Course', courseSchema);
