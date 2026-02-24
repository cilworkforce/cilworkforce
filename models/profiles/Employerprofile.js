const mongoose = require('mongoose');

const employerProfileSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true
  },
  companyName: {
    type: String,
    required: true,
    trim: true
  },
  companyRegistration: {
    type: String,
    trim: true
  },
  industry: {
    type: String,
    trim: true
  },
  companySize: {
    type: String,
    enum: ['1-10', '11-50', '51-200', '201-500', '500+']
  },
  location: {
    type: String,
    trim: true
  },
  website: {
    type: String,
    trim: true
  },
  description: {
    type: String
  },
  verified: {
    type: Boolean,
    default: false
  },
  jobsPosted: {
    type: Number,
    default: 0
  },
  totalHires: {
    type: Number,
    default: 0
  },
  companyLogo: {
    type: String,
    default: null
  },
  documents: [{
    type: {
      type: String,
      enum: ['registration', 'tax', 'insurance', 'other']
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
  }]
}, {
  timestamps: true
});

module.exports = mongoose.model('EmployerProfile', employerProfileSchema);