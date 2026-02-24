const mongoose = require('mongoose');

const workerProfileSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true
  },
  category: {
    type: String,
    enum: ['property', 'hospitality', 'agriculture', 'construction', 'solar'],
    required: true
  },
  experience: {
    type: Number, // years of experience
    min: 0,
    default: 0
  },
  skills: [{
    type: String,
    trim: true
  }],
  availability: {
    type: String,
    enum: ['immediate', 'notice_period', 'unavailable'],
    default: 'immediate'
  },
  expectedPay: {
    amount: {
      type: Number,
      min: 0
    },
    period: {
      type: String,
      enum: ['hourly', 'daily', 'weekly', 'monthly'],
      default: 'hourly'
    }
  },
  documents: [{
    type: {
      type: String,
      enum: ['id', 'certificate', 'reference', 'qualification']
    },
    url: String,
    verified: {
      type: Boolean,
      default: false
    },
    uploadedAt: {
      type: Date,
      default: Date.now
    }
  }],
  verificationLevel: {
    type: Number,
    min: 1,
    max: 5,
    default: 1
  },
  completedJobs: {
    type: Number,
    default: 0
  },
  rating: {
    type: Number,
    min: 0,
    max: 5,
    default: 0
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('WorkerProfile', workerProfileSchema);