const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true,
    minlength: 2,
    maxlength: 100
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    lowercase: true,
    trim: true,
    match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email']
  },
  password: {
    type: String,
    required: [true, 'Password is required'],
    minlength: 6,
    select: false
  },
  profile: {
    cognitiveScores: {
      analyticalReasoning: { type: Number, default: 0, min: 0, max: 100 },
      creativeThinking: { type: Number, default: 0, min: 0, max: 100 },
      verbalComprehension: { type: Number, default: 0, min: 0, max: 100 },
      quantitativeAptitude: { type: Number, default: 0, min: 0, max: 100 },
      spatialReasoning: { type: Number, default: 0, min: 0, max: 100 },
      memoryRetention: { type: Number, default: 0, min: 0, max: 100 },
      processingSpeed: { type: Number, default: 0, min: 0, max: 100 },
      criticalThinking: { type: Number, default: 0, min: 0, max: 100 }
    },
    archetype: {
      primary: { type: String, default: '' },
      secondary: { type: String, default: '' },
      description: { type: String, default: '' }
    },
    interestsGraph: {
      nodes: [{ id: String, label: String, weight: Number }],
      edges: [{ source: String, target: String, strength: Number }]
    },
    learnerModel: {
      cognitiveDepth: { type: Number, default: 50, min: 0, max: 100 },
      motivationalClarity: { type: Number, default: 50, min: 0, max: 100 },
      socialLearningAffinity: { type: Number, default: 50, min: 0, max: 100 },
      challengeAppetite: { type: Number, default: 50, min: 0, max: 100 },
      interestCoherence: { type: Number, default: 50, min: 0, max: 100 }
    },
    portfolio: {
      completedCourses: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Course' }],
      savedCourses: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Course' }],
      matchHistory: [{
        courseId: { type: mongoose.Schema.Types.ObjectId, ref: 'Course' },
        score: Number,
        matchedAt: { type: Date, default: Date.now }
      }]
    },
    assessmentCompleted: { type: Boolean, default: false },
    aiSummary: { type: String, default: '' }
  }
}, {
  timestamps: true
});

// Hash password before saving
userSchema.pre('save', async function() {
  if (!this.isModified('password')) return;
  const salt = await bcrypt.genSalt(12);
  this.password = await bcrypt.hash(this.password, salt);
});

// Compare password method
userSchema.methods.comparePassword = async function(candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

// Remove password from JSON output
userSchema.methods.toJSON = function() {
  const obj = this.toObject();
  delete obj.password;
  return obj;
};

module.exports = mongoose.model('User', userSchema);
