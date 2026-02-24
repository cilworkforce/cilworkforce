const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema({
  postedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  postedByType: {
    type: String,
    enum: ['employer', 'vendor'],
    required: true
  },
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  category: {
    type: String,
    required: true
  },
  requirements: [{
    type: String
  }],
  location: {
    type: String,
    required: true
  },
  salary: {
    min: {
      type: Number,
      required: true
    },
    max: {
      type: Number,
      required: true
    },
    period: {
      type: String,
      enum: ['hourly', 'daily', 'weekly', 'monthly', 'yearly'],
      default: 'hourly'
    }
  },
  duration: {
    type: String
  },
  status: {
    type: String,
    enum: ['open', 'in_progress', 'completed', 'cancelled', 'expired'],
    default: 'open'
  },
  applicants: [{
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    appliedAt: {
      type: Date,
      default: Date.now
    },
    status: {
      type: String,
      enum: ['pending', 'shortlisted', 'rejected', 'hired'],
      default: 'pending'
    },
    notes: String
  }],
  startDate: Date,
  endDate: Date
}, {
  timestamps: true
});

// Index for search functionality
jobSchema.index({ title: 'text', description: 'text' });
jobSchema.index({ status: 1, category: 1 });
jobSchema.index({ 'applicants.userId': 1 });

module.exports = mongoose.model('Job', jobSchema);