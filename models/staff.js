const mongoose = require('mongoose');

const staffSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true
  },
  staffId: {
    type: String,
    unique: true,
    required: true
  },
  employeeId: String,
  department: {
    type: String,
    enum: ['administration', 'verification', 'support', 'finance', 'hr', 'operations', 'it', 'management'],
    required: true
  },
  position: {
    type: String,
    required: true
  },
  jobTitle: String,
  role: {
    type: String,
    enum: ['super_admin', 'admin', 'manager', 'supervisor', 'officer', 'assistant'],
    required: true
  },
  permissions: [{
    module: {
      type: String,
      enum: ['users', 'workers', 'employers', 'vendors', 'jobs', 'contracts', 'payments', 'reports', 'settings', 'verification']
    },
    actions: {
      create: { type: Boolean, default: false },
      read: { type: Boolean, default: false },
      update: { type: Boolean, default: false },
      delete: { type: Boolean, default: false },
      approve: { type: Boolean, default: false }
    }
  }],
  employmentDetails: {
    joinDate: {
      type: Date,
      required: true
    },
    contractType: {
      type: String,
      enum: ['permanent', 'contract', 'temporary', 'intern'],
      default: 'permanent'
    },
    workLocation: String,
    reportingTo: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Staff'
    },
    employmentStatus: {
      type: String,
      enum: ['active', 'on_leave', 'resigned', 'terminated'],
      default: 'active'
    },
    resignationDate: Date,
    terminationReason: String
  },
  personalInfo: {
    dateOfBirth: Date,
    gender: {
      type: String,
      enum: ['male', 'female', 'other', 'prefer_not_to_say']
    },
    maritalStatus: {
      type: String,
      enum: ['single', 'married', 'divorced', 'widowed']
    },
    nationality: String,
    emergencyContact: {
      name: String,
      relationship: String,
      phone: String,
      email: String
    }
  },
  documents: {
    resume: {
      url: String,
      uploadedAt: Date
    },
    idProof: {
      type: {
        type: String,
        enum: ['passport', 'driving_license', 'national_id']
      },
      number: String,
      url: String
    },
    education: [{
      degree: String,
      institution: String,
      year: Number,
      certificate: String
    }],
    contracts: [{
      title: String,
      signedAt: Date,
      documentUrl: String
    }]
  },
  workSchedule: {
    workDays: [{
      day: {
        type: String,
        enum: ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday']
      },
      startTime: String,
      endTime: String,
      isWorking: { type: Boolean, default: true }
    }],
    weeklyHours: {
      type: Number,
      default: 40
    },
    timezone: {
      type: String,
      default: 'UTC'
    }
  },
  compensation: {
    salary: {
      amount: Number,
      currency: {
        type: String,
        default: 'USD'
      },
      period: {
        type: String,
        enum: ['hourly', 'monthly', 'annually'],
        default: 'monthly'
      }
    },
    bankDetails: {
      accountHolderName: String,
      accountNumber: String,
      bankName: String,
      branchName: String,
      ifscCode: String,
      swiftCode: String
    },
    taxInfo: {
      taxId: String,
      socialSecurity: String
    },
    benefits: [String]
  },
  performance: {
    lastReviewDate: Date,
    nextReviewDate: Date,
    rating: {
      type: Number,
      min: 1,
      max: 5
    },
    reviews: [{
      reviewerId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Staff'
      },
      reviewDate: Date,
      rating: Number,
      feedback: String,
      goals: [String]
    }],
    achievements: [{
      title: String,
      date: Date,
      description: String
    }]
  },
  activities: {
    lastLogin: Date,
    lastActivity: Date,
    loginCount: {
      type: Number,
      default: 0
    },
    actionsCount: {
      type: Number,
      default: 0
    },
    tasksCompleted: {
      type: Number,
      default: 0
    }
  },
  assignedTasks: [{
    taskId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Task'
    },
    title: String,
    description: String,
    assignedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Staff'
    },
    assignedDate: Date,
    dueDate: Date,
    priority: {
      type: String,
      enum: ['low', 'medium', 'high', 'urgent'],
      default: 'medium'
    },
    status: {
      type: String,
      enum: ['pending', 'in_progress', 'completed', 'cancelled'],
      default: 'pending'
    },
    completedAt: Date,
    notes: String
  }],
  assignedVerifications: [{
    verificationId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Verification'
    },
    assignedAt: Date,
    completedAt: Date,
    status: String
  }],
  training: [{
    courseName: String,
    provider: String,
    startDate: Date,
    completionDate: Date,
    certificateUrl: String,
    status: {
      type: String,
      enum: ['enrolled', 'in_progress', 'completed'],
      default: 'enrolled'
    }
  }],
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

// Generate staff ID before saving
staffSchema.pre('save', async function(next) {
  if (this.isNew) {
    const year = new Date().getFullYear();
    const count = await mongoose.model('Staff').countDocuments();
    this.staffId = `STF${year}${(count + 1).toString().padStart(6, '0')}`;
  }
  next();
});

// Indexes
staffSchema.index({ staffId: 1 });
staffSchema.index({ userId: 1 });
staffSchema.index({ department: 1, position: 1 });
staffSchema.index({ 'employmentDetails.employmentStatus': 1 });
staffSchema.index({ role: 1 });

module.exports = mongoose.model('Staff', staffSchema);