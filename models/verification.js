const mongoose = require('mongoose');

const verificationSchema = new mongoose.Schema({
  verificationId: {
    type: String,
    unique: true,
    required: true
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  userType: {
    type: String,
    enum: ['worker', 'employer', 'vendor', 'staff'],
    required: true
  },
  verificationType: {
    type: String,
    enum: [
      'identity', 
      'background', 
      'education', 
      'employment', 
      'professional', 
      'address',
      'bank',
      'tax',
      'business',
      'license',
      'insurance',
      'reference',
      'skill'
    ],
    required: true
  },
  level: {
    type: Number,
    min: 1,
    max: 5
  },
  status: {
    type: String,
    enum: ['pending', 'in_progress', 'verified', 'rejected', 'expired', 'appealed'],
    default: 'pending'
  },
  priority: {
    type: String,
    enum: ['low', 'medium', 'high', 'urgent'],
    default: 'medium'
  },
  submittedData: {
    type: mongoose.Schema.Types.Mixed,
    required: true
  },
  documents: [{
    documentType: String,
    fileName: String,
    fileUrl: String,
    fileSize: Number,
    mimeType: String,
    uploadedAt: {
      type: Date,
      default: Date.now
    },
    extractedData: mongoose.Schema.Types.Mixed,
    ocrProcessed: Boolean
  }],
  assignedTo: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Staff'
  },
  assignedAt: Date,
  startedAt: Date,
  completedAt: Date,
  verifiedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Staff'
  },
  verifiedAt: Date,
  verificationMethod: {
    type: String,
    enum: ['manual', 'automated', 'third_party', 'hybrid'],
    default: 'manual'
  },
  thirdPartyVerification: {
    provider: String,
    referenceId: String,
    status: String,
    response: mongoose.Schema.Types.Mixed,
    verifiedAt: Date
  },
  results: {
    isVerified: Boolean,
    score: Number,
    confidence: Number,
    matches: [{
      field: String,
      verified: Boolean,
      confidence: Number,
      notes: String
    }],
    discrepancies: [{
      field: String,
      expected: String,
      found: String,
      severity: {
        type: String,
        enum: ['info', 'warning', 'critical']
      }
    }],
    overallRemarks: String
  },
  rejectionReason: {
    code: String,
    message: String,
    details: String,
    canAppeal: {
      type: Boolean,
      default: true
    }
  },
  appeal: {
    filedAt: Date,
    reason: String,
    supportingDocuments: [String],
    reviewedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Staff'
    },
    reviewedAt: Date,
    decision: {
      type: String,
      enum: ['approved', 'rejected']
    },
    decisionReason: String
  },
  validityPeriod: {
    from: Date,
    to: Date,
    isPermanent: {
      type: Boolean,
      default: false
    }
  },
  notifications: [{
    sentTo: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    type: String,
    sentAt: Date,
    status: String
  }],
  history: [{
    action: {
      type: String,
      enum: ['submitted', 'assigned', 'started', 'updated', 'verified', 'rejected', 'appealed', 'expired']
    },
    performedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    performedAt: {
      type: Date,
      default: Date.now
    },
    notes: String,
    metadata: mongoose.Schema.Types.Mixed
  }],
  metadata: {
    ipAddress: String,
    userAgent: String,
    location: String,
    deviceInfo: String,
    submittedFrom: String
  },
  expiresAt: Date,
  isActive: {
    type: Boolean,
    default: true
  },
  tags: [String],
  notes: [{
    addedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    content: String,
    date: {
      type: Date,
      default: Date.now
    },
    isInternal: {
      type: Boolean,
      default: true
    }
  }]
}, {
  timestamps: true
});

// Generate verification ID before saving
verificationSchema.pre('save', async function(next) {
  if (this.isNew) {
    const year = new Date().getFullYear();
    const month = (new Date().getMonth() + 1).toString().padStart(2, '0');
    const count = await mongoose.model('Verification').countDocuments();
    this.verificationId = `VER${year}${month}${(count + 1).toString().padStart(6, '0')}`;
  }
  next();
});

// Indexes
verificationSchema.index({ verificationId: 1 });
verificationSchema.index({ userId: 1, userType: 1 });
verificationSchema.index({ status: 1, verificationType: 1 });
verificationSchema.index({ assignedTo: 1, status: 1 });
verificationSchema.index({ 'validityPeriod.to': 1 });
verificationSchema.index({ createdAt: -1 });

module.exports = mongoose.model('Verification', verificationSchema);