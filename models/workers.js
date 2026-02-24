const mongoose = require('mongoose');

const workerSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true
  },
  workerId: {
    type: String,
    unique: true,
    required: true
  },
  category: {
    type: String,
    enum: ['property', 'hospitality', 'agriculture', 'construction', 'solar', 'general'],
    required: true
  },
  subCategory: [String],
  experience: {
    years: {
      type: Number,
      min: 0,
      default: 0
    },
    months: {
      type: Number,
      min: 0,
      max: 11,
      default: 0
    }
  },
  skills: [{
    name: String,
    yearsOfExperience: Number,
    proficiency: {
      type: String,
      enum: ['beginner', 'intermediate', 'advanced', 'expert'],
      default: 'intermediate'
    }
  }],
  certifications: [{
    name: {
      type: String,
      required: true
    },
    issuingAuthority: String,
    licenseNumber: String,
    dateObtained: Date,
    expiryDate: Date,
    documentUrl: String,
    verified: {
      type: Boolean,
      default: false
    },
    verifiedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Staff'
    },
    verifiedAt: Date
  }],
  education: [{
    degree: String,
    institution: String,
    yearOfPassing: Number,
    grade: String,
    documentUrl: String
  }],
  workHistory: [{
    employerName: String,
    employerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Employer'
    },
    position: String,
    startDate: Date,
    endDate: Date,
    isCurrent: Boolean,
    responsibilities: String,
    supervisorName: String,
    supervisorPhone: String,
    reasonForLeaving: String
  }],
  documents: {
    resume: {
      url: String,
      uploadedAt: Date,
      verified: Boolean
    },
    idProof: {
      type: {
        type: String,
        enum: ['aadhar', 'passport', 'driving_license', 'voter_id']
      },
      number: String,
      url: String,
      verified: Boolean,
      verifiedAt: Date
    },
    photo: {
      url: String,
      verified: Boolean
    },
    backgroundCheck: {
      reportUrl: String,
      status: {
        type: String,
        enum: ['pending', 'clear', 'dispute', 'failed'],
        default: 'pending'
      },
      conductedOn: Date,
      validUntil: Date,
      remarks: String
    }
  },
  availability: {
    status: {
      type: String,
      enum: ['available', 'unavailable', 'on_leave', 'busy'],
      default: 'available'
    },
    availableFrom: Date,
    noticePeriod: {
      type: Number, // in days
      default: 0
    },
    preferredWorkType: {
      type: String,
      enum: ['full_time', 'part_time', 'contract', 'temporary'],
      default: 'full_time'
    },
    preferredLocations: [String],
    willingToRelocate: {
      type: Boolean,
      default: false
    },
    workSchedule: [{
      day: {
        type: String,
        enum: ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday']
      },
      available: Boolean,
      startTime: String,
      endTime: String
    }]
  },
  compensation: {
    expectedPay: {
      amount: Number,
      period: {
        type: String,
        enum: ['hourly', 'daily', 'weekly', 'monthly'],
        default: 'hourly'
      },
      currency: {
        type: String,
        default: 'USD'
      }
    },
    minimumPay: Number,
    negotiable: {
      type: Boolean,
      default: true
    },
    lastSalary: {
      amount: Number,
      company: String,
      period: String
    }
  },
  performance: {
    rating: {
      type: Number,
      min: 0,
      max: 5,
      default: 0
    },
    totalRatings: {
      type: Number,
      default: 0
    },
    completedJobs: {
      type: Number,
      default: 0
    },
    ongoingJobs: {
      type: Number,
      default: 0
    },
    cancelledJobs: {
      type: Number,
      default: 0
    },
    attendance: {
      type: Number, // percentage
      default: 100
    },
    punctuality: {
      type: Number, // percentage
      default: 100
    },
    reviews: [{
      employerId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Employer'
      },
      jobId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Contract'
      },
      rating: Number,
      comment: String,
      date: Date
    }]
  },
  verificationLevel: {
    type: Number,
    min: 1,
    max: 5,
    default: 1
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
  emergencyContact: {
    name: String,
    relationship: String,
    phone: String,
    email: String,
    address: String
  },
  bankDetails: {
    accountHolderName: String,
    accountNumber: String,
    bankName: String,
    branchName: String,
    ifscCode: String,
    swiftCode: String,
    verified: Boolean
  },
  taxInfo: {
    panNumber: String,
    gstNumber: String,
    uanNumber: String,
    esiNumber: String
  },
  medicalInfo: {
    bloodGroup: String,
    allergies: [String],
    chronicConditions: [String],
    emergencyMedication: String,
    lastCheckup: Date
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

// Generate worker ID before saving
workerSchema.pre('save', async function(next) {
  if (this.isNew) {
    const year = new Date().getFullYear();
    const count = await mongoose.model('Worker').countDocuments();
    this.workerId = `WRK${year}${(count + 1).toString().padStart(6, '0')}`;
  }
  next();
});

// Indexes
workerSchema.index({ workerId: 1 });
workerSchema.index({ userId: 1 });
workerSchema.index({ category: 1, status: 1 });
workerSchema.index({ 'availability.status': 1 });
workerSchema.index({ 'performance.rating': -1 });
workerSchema.index({ 'verificationLevel': 1 });

module.exports = mongoose.model('Worker', workerSchema);