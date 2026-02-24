const mongoose = require('mongoose');

const employerSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true
  },
  employerId: {
    type: String,
    unique: true,
    required: true
  },
  companyName: {
    type: String,
    required: true,
    trim: true
  },
  companyType: {
    type: String,
    enum: ['individual', 'small_business', 'corporation', 'non_profit', 'government'],
    required: true
  },
  industry: {
    type: String,
    required: true
  },
  companySize: {
    type: String,
    enum: ['1-10', '11-50', '51-200', '201-500', '501-1000', '1000+'],
    required: true
  },
  registrationNumber: String,
  taxId: String,
  website: String,
  companyDescription: String,
  foundedYear: Number,
  logo: String,
  coverImage: String,
  socialMedia: {
    linkedin: String,
    twitter: String,
    facebook: String,
    instagram: String
  },
  contactInfo: {
    primaryPhone: String,
    secondaryPhone: String,
    email: String,
    hrEmail: String,
    supportEmail: String
  },
  address: {
    headquarters: {
      street: String,
      city: String,
      state: String,
      zipCode: String,
      country: String
    },
    branchOffices: [{
      name: String,
      street: String,
      city: String,
      state: String,
      zipCode: String,
      country: String,
      phone: String,
      email: String
    }]
  },
  documents: {
    registrationCertificate: {
      url: String,
      verified: Boolean,
      verifiedAt: Date
    },
    taxCompliance: {
      url: String,
      verified: Boolean,
      verifiedAt: Date
    },
    insurance: [{
      type: String,
      provider: String,
      policyNumber: String,
      validUntil: Date,
      documentUrl: String
    }],
    agreements: [{
      title: String,
      signedAt: Date,
      documentUrl: String
    }]
  },
  hiringTeam: [{
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    name: String,
    email: String,
    position: String,
    role: {
      type: String,
      enum: ['admin', 'hiring_manager', 'recruiter', 'interviewer'],
      default: 'hiring_manager'
    },
    permissions: [String],
    isActive: {
      type: Boolean,
      default: true
    }
  }],
  stats: {
    totalJobs: {
      type: Number,
      default: 0
    },
    activeJobs: {
      type: Number,
      default: 0
    },
    filledJobs: {
      type: Number,
      default: 0
    },
    totalHires: {
      type: Number,
      default: 0
    },
    averageTimeToHire: {
      type: Number, // in days
      default: 0
    },
    totalSpent: {
      type: Number,
      default: 0
    },
    averageRating: {
      type: Number,
      min: 0,
      max: 5,
      default: 0
    },
    totalReviews: {
      type: Number,
      default: 0
    }
  },
  subscription: {
    plan: {
      type: String,
      enum: ['free', 'basic', 'professional', 'enterprise'],
      default: 'free'
    },
    startDate: Date,
    endDate: Date,
    autoRenew: {
      type: Boolean,
      default: true
    },
    features: [String],
    jobPostLimit: {
      type: Number,
      default: 5
    },
    jobPostsUsed: {
      type: Number,
      default: 0
    }
  },
  billingInfo: {
    billingEmail: String,
    billingPhone: String,
    billingAddress: {
      street: String,
      city: String,
      state: String,
      zipCode: String,
      country: String
    },
    paymentMethod: {
      type: {
        type: String,
        enum: ['credit_card', 'bank_transfer', 'invoice']
      },
      lastFour: String,
      expiryDate: String
    }
  },
  preferences: {
    jobPostingTemplate: {
      title: String,
      description: String,
      requirements: [String]
    },
    interviewSettings: {
      preferredDays: [String],
      preferredTimes: [String],
      interviewDuration: Number,
      videoInterview: Boolean
    },
    notificationSettings: {
      newApplications: { type: Boolean, default: true },
      interviewReminders: { type: Boolean, default: true },
      candidateShortlisted: { type: Boolean, default: true },
      weeklyReports: { type: Boolean, default: true }
    }
  },
  verificationStatus: {
    type: String,
    enum: ['pending', 'in_progress', 'verified', 'rejected'],
    default: 'pending'
  },
  verifiedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Staff'
  },
  verifiedAt: Date,
  status: {
    type: String,
    enum: ['active', 'inactive', 'suspended', 'pending'],
    default: 'pending'
  },
  notes: [{
    addedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    content: String,
    date: {
      type: Date,
      default: Date.now
    }
  }]
}, {
  timestamps: true
});

// Generate employer ID before saving
employerSchema.pre('save', async function(next) {
  if (this.isNew) {
    const year = new Date().getFullYear();
    const count = await mongoose.model('Employer').countDocuments();
    this.employerId = `EMP${year}${(count + 1).toString().padStart(6, '0')}`;
  }
  next();
});

// Indexes
employerSchema.index({ employerId: 1 });
employerSchema.index({ userId: 1 });
employerSchema.index({ companyName: 'text' });
employerSchema.index({ industry: 1, companySize: 1 });
employerSchema.index({ status: 1, verificationStatus: 1 });
employerSchema.index({ 'stats.averageRating': -1 });

module.exports = mongoose.model('Employer', employerSchema);