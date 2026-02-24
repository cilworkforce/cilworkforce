const mongoose = require('mongoose');

const vendorSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true
  },
  vendorId: {
    type: String,
    unique: true,
    required: true
  },
  businessName: {
    type: String,
    required: true,
    trim: true
  },
  businessType: {
    type: String,
    enum: ['sole_proprietorship', 'partnership', 'llc', 'corporation', 'cooperative'],
    required: true
  },
  registrationNumber: String,
  taxId: String,
  gstNumber: String,
  yearEstablished: Number,
  website: String,
  businessDescription: String,
  services: [{
    name: String,
    description: String,
    category: String,
    priceRange: {
      min: Number,
      max: Number
    },
    isActive: {
      type: Boolean,
      default: true
    }
  }],
  serviceAreas: [{
    city: String,
    state: String,
    zipCodes: [String],
    isActive: Boolean
  }],
  contactInfo: {
    primaryPhone: String,
    secondaryPhone: String,
    email: String,
    alternateEmail: String,
    website: String
  },
  address: {
    registeredOffice: {
      street: String,
      city: String,
      state: String,
      zipCode: String,
      country: String
    },
    billingAddress: {
      street: String,
      city: String,
      state: String,
      zipCode: String,
      country: String
    },
    serviceAddress: {
      street: String,
      city: String,
      state: String,
      zipCode: String,
      country: String
    }
  },
  documents: {
    registrationCertificate: {
      url: String,
      verified: Boolean,
      verifiedAt: Date
    },
    taxCertificate: {
      url: String,
      verified: Boolean,
      verifiedAt: Date
    },
    insuranceCertificate: {
      url: String,
      provider: String,
      policyNumber: String,
      validUntil: Date,
      verified: Boolean
    },
    license: [{
      type: String,
      number: String,
      issuedBy: String,
      issuedDate: Date,
      expiryDate: Date,
      documentUrl: String,
      verified: Boolean
    }],
    agreements: [{
      title: String,
      signedAt: Date,
      documentUrl: String
    }]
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
  team: [{
    name: String,
    position: String,
    email: String,
    phone: String,
    isPrimary: {
      type: Boolean,
      default: false
    },
    permissions: [String]
  }],
  stats: {
    totalJobs: {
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
    totalEarnings: {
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
    },
    responseRate: {
      type: Number,
      default: 100
    },
    responseTime: {
      type: Number, // in hours
      default: 0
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
  subscription: {
    plan: {
      type: String,
      enum: ['basic', 'premium', 'enterprise'],
      default: 'basic'
    },
    startDate: Date,
    endDate: Date,
    autoRenew: {
      type: Boolean,
      default: true
    },
    features: [String]
  },
  compliance: {
    insurance: {
      type: Boolean,
      default: false
    },
    bonded: {
      type: Boolean,
      default: false
    },
    licensed: {
      type: Boolean,
      default: false
    },
    insured: {
      type: Boolean,
      default: false
    },
    workComp: {
      type: Boolean,
      default: false
    },
    lastAuditDate: Date,
    nextAuditDate: Date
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

// Generate vendor ID before saving
vendorSchema.pre('save', async function(next) {
  if (this.isNew) {
    const year = new Date().getFullYear();
    const count = await mongoose.model('Vendor').countDocuments();
    this.vendorId = `VEN${year}${(count + 1).toString().padStart(6, '0')}`;
  }
  next();
});

// Indexes
vendorSchema.index({ vendorId: 1 });
vendorSchema.index({ userId: 1 });
vendorSchema.index({ businessName: 'text' });
vendorSchema.index({ status: 1, verificationStatus: 1 });
vendorSchema.index({ 'serviceAreas.city': 1, 'serviceAreas.state': 1 });
vendorSchema.index({ 'stats.averageRating': -1 });

module.exports = mongoose.model('Vendor', vendorSchema);