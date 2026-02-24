const mongoose = require('mongoose');

const contractSchema = new mongoose.Schema({
  contractId: {
    type: String,
    unique: true,
    required: true
  },
  jobId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Job',
    required: true
  },
  employerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Employer',
    required: true
  },
  workerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Worker',
    required: true
  },
  vendorId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Vendor'
  },
  contractType: {
    type: String,
    enum: ['employment', 'service', 'project', 'temporary', 'consultancy'],
    required: true
  },
  title: {
    type: String,
    required: true
  },
  description: String,
  terms: {
    type: String,
    required: true
  },
  scope: {
    type: String,
    required: true
  },
  deliverables: [{
    item: String,
    description: String,
    dueDate: Date,
    status: {
      type: String,
      enum: ['pending', 'in_progress', 'completed', 'accepted'],
      default: 'pending'
    },
    acceptedAt: Date,
    feedback: String
  }],
  milestones: [{
    title: String,
    description: String,
    dueDate: Date,
    amount: Number,
    status: {
      type: String,
      enum: ['pending', 'in_progress', 'completed', 'paid'],
      default: 'pending'
    },
    completedAt: Date,
    paidAt: Date
  }],
  financialTerms: {
    totalAmount: {
      type: Number,
      required: true
    },
    currency: {
      type: String,
      default: 'USD'
    },
    paymentSchedule: {
      type: String,
      enum: ['lump_sum', 'milestone', 'hourly', 'daily', 'weekly', 'monthly'],
      required: true
    },
    hourlyRate: Number,
    estimatedHours: Number,
    deposit: {
      amount: Number,
      paid: Boolean,
      paidAt: Date
    },
    latePaymentPenalty: {
      type: Number,
      default: 0
    },
    bonus: {
      amount: Number,
      criteria: String
    },
    deductions: [{
      reason: String,
      amount: Number
    }]
  },
  duration: {
    startDate: {
      type: Date,
      required: true
    },
    endDate: {
      type: Date,
      required: true
    },
    trialPeriod: {
      days: Number,
      endDate: Date
    },
    renewable: {
      type: Boolean,
      default: false
    },
    renewalTerms: String
  },
  location: {
    workType: {
      type: String,
      enum: ['onsite', 'remote', 'hybrid'],
      required: true
    },
    address: {
      street: String,
      city: String,
      state: String,
      zipCode: String,
      country: String
    },
    remoteDetails: String
  },
  documents: [{
    type: {
      type: String,
      enum: ['contract', 'addendum', 'nda', 'policy', 'agreement', 'amendment']
    },
    title: String,
    fileUrl: {
      type: String,
      required: true
    },
    version: String,
    uploadedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    uploadedAt: {
      type: Date,
      default: Date.now
    },
    signedByEmployer: {
      type: Boolean,
      default: false
    },
    signedByWorker: {
      type: Boolean,
      default: false
    },
    signedAt: Date,
    expiryDate: Date
  }],
  signatures: {
    employer: {
      signed: {
        type: Boolean,
        default: false
      },
      signedAt: Date,
      ipAddress: String,
      userAgent: String,
      signature: String
    },
    worker: {
      signed: {
        type: Boolean,
        default: false
      },
      signedAt: Date,
      ipAddress: String,
      userAgent: String,
      signature: String
    },
    witnesses: [{
      name: String,
      email: String,
      signed: Boolean,
      signedAt: Date,
      signature: String
    }]
  },
  status: {
    type: String,
    enum: [
      'draft', 
      'pending_employer', 
      'pending_worker', 
      'pending_signatures',
      'active', 
      'completed', 
      'terminated', 
      'expired',
      'disputed',
      'cancelled'
    ],
    default: 'draft'
  },
  progress: {
    percentage: {
      type: Number,
      default: 0
    },
    lastUpdated: Date,
    updates: [{
      message: String,
      updatedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
      },
      updatedAt: Date
    }]
  },
  communications: [{
    type: {
      type: String,
      enum: ['message', 'email', 'call', 'meeting']
    },
    from: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    to: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    content: String,
    attachments: [String],
    date: {
      type: Date,
      default: Date.now
    }
  }],
  amendments: [{
    amendmentId: String,
    title: String,
    description: String,
    changes: String,
    proposedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    proposedAt: Date,
    acceptedByEmployer: Boolean,
    acceptedByWorker: Boolean,
    status: {
      type: String,
      enum: ['proposed', 'accepted', 'rejected', 'implemented'],
      default: 'proposed'
    },
    implementedAt: Date
  }],
  disputes: [{
    disputeId: String,
    raisedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    reason: String,
    description: String,
    evidence: [String],
    status: {
      type: String,
      enum: ['open', 'investigating', 'resolved', 'escalated'],
      default: 'open'
    },
    assignedTo: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Staff'
    },
    resolution: String,
    resolvedAt: Date
  }],
  termination: {
    terminatedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    terminationDate: Date,
    reason: String,
    noticePeriod: Number,
    finalSettlement: {
      amount: Number,
      paid: Boolean,
      paidAt: Date
    }
  },
  compliance: {
    requiredChecks: [String],
    completedChecks: [String],
    lastAuditDate: Date,
    nextAuditDate: Date,
    complianceStatus: {
      type: String,
      enum: ['compliant', 'non_compliant', 'pending'],
      default: 'pending'
    }
  },
  ratings: {
    employerRating: {
      score: {
        type: Number,
        min: 1,
        max: 5
      },
      review: String,
      ratedAt: Date
    },
    workerRating: {
      score: {
        type: Number,
        min: 1,
        max: 5
      },
      review: String,
      ratedAt: Date
    }
  },
  history: [{
    action: String,
    performedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    performedAt: {
      type: Date,
      default: Date.now
    },
    details: mongoose.Schema.Types.Mixed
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

// Generate contract ID before saving
contractSchema.pre('save', async function(next) {
  if (this.isNew) {
    const year = new Date().getFullYear();
    const count = await mongoose.model('Contract').countDocuments();
    this.contractId = `CON${year}${(count + 1).toString().padStart(6, '0')}`;
  }
  next();
});

// Indexes
contractSchema.index({ contractId: 1 });
contractSchema.index({ employerId: 1, status: 1 });
contractSchema.index({ workerId: 1, status: 1 });
contractSchema.index({ vendorId: 1, status: 1 });
contractSchema.index({ 'duration.startDate': 1, 'duration.endDate': 1 });
contractSchema.index({ status: 1, 'compliance.complianceStatus': 1 });

module.exports = mongoose.model('Contract', contractSchema);