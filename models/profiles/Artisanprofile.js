const mongoose = require('mongoose');

const artisanProfileSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true
  },
  skills: [{
    type: String,
    trim: true
  }],
  tools: [{
    type: String,
    trim: true
  }],
  portfolio: [{
    title: {
      type: String,
      required: true
    },
    description: String,
    images: [String],
    completedDate: Date
  }],
  certifications: [{
    name: {
      type: String,
      required: true
    },
    issuingAuthority: String,
    dateObtained: Date,
    expiryDate: Date,
    documentUrl: String
  }],
  availability: {
    status: {
      type: String,
      enum: ['available', 'busy', 'unavailable'],
      default: 'available'
    },
    schedule: [{
      day: String,
      hours: String
    }]
  },
  rating: {
    type: Number,
    min: 0,
    max: 5,
    default: 0
  },
  completedJobs: {
    type: Number,
    default: 0
  },
  earnings: {
    total: {
      type: Number,
      default: 0
    },
    pending: {
      type: Number,
      default: 0
    },
    withdrawn: {
      type: Number,
      default: 0
    }
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('ArtisanProfile', artisanProfileSchema);