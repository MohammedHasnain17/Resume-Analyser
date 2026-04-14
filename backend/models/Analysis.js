const mongoose = require('mongoose');

const analysisSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  resumeText: {
    type: String,
    required: true
  },
  originalFileName: {
    type: String,
    default: 'resume.pdf'
  },
  jobDescription: {
    type: String,
    required: true
  },
  jobTitle: {
    type: String,
    default: ''
  },
  company: {
    type: String,
    default: ''
  },
  atsScore: {
    type: Number,
    min: 0,
    max: 100,
    required: true
  },
  skillMatchPercentage: {
    type: Number,
    min: 0,
    max: 100,
    required: true
  },
  matchedSkills: [{
    type: String,
    trim: true
  }],
  missingSkills: [{
    type: String,
    trim: true
  }],
  missingKeywords: [{
    type: String,
    trim: true
  }],
  strengths: [{
    type: String
  }],
  weaknesses: [{
    type: String
  }],
  aiFeedback: {
    type: String,
    required: true
  },
  improvementTips: [{
    category: String,
    tip: String,
    priority: {
      type: String,
      enum: ['high', 'medium', 'low'],
      default: 'medium'
    }
  }],
  resumeStrengthScore: {
    type: Number,
    min: 0,
    max: 100,
    default: 0
  },
  experienceMatch: {
    type: Number,
    min: 0,
    max: 100,
    default: 0
  },
  educationMatch: {
    type: Number,
    min: 0,
    max: 100,
    default: 0
  },
  status: {
    type: String,
    enum: ['processing', 'completed', 'failed'],
    default: 'completed'
  }
}, {
  timestamps: true
});

// Index for efficient user history queries
analysisSchema.index({ userId: 1, createdAt: -1 });

// Virtual for formatted date
analysisSchema.virtual('formattedDate').get(function() {
  return this.createdAt.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
});

module.exports = mongoose.model('Analysis', analysisSchema);
