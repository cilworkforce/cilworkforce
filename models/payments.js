const mongoose = require('mongoose');

const paymentSchema = new mongoose.Schema({
  paymentId: {
    type: String,
    unique: true,
    required: true
  },
  transactionId: {
    type: String,
    unique: true,
    sparse: true
  },
  fromUser: {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    userType: {
      type: String,
      enum: ['employer', 'vendor', 'worker', 'staff']
    }
  },
  toUser: {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    userType: {
      type: String,
      enum: ['employer', 'vendor', 'worker', 'staff']
    }
  },
  referenceType: {
    type: String,
    enum: ['job', 'contract', 'subscription', 'fee', 'penalty', 'refund', 'withdrawal', 'deposit'],
    required: true
  },
  referenceId: {
    type: mongoose.Schema.Types.ObjectId,
    refPath: 'referenceModel'
  },
  referenceModel: {
    type: String,
    enum: ['Job', 'Contract', 'Subscription']
  },
  paymentFor: String,
  amount: {
    type: Number,
    required: true,
    min: 0
  },
  currency: {
    type: String,
    default: 'USD',
    uppercase: true
  },
  tax: {
    amount: {
      type: Number,
      default: 0
    },
    rate: {
      type: Number,
      default: 0
    },
    description: String
  },
  discount: {
    amount: {
      type: Number,
      default: 0
    },
    code: String,
    description: String
  },
  totalAmount: {
    type: Number,
    required: true
  },
  fee: {
    platform: {
      type: Number,
      default: 0
    },
    processing: {
      type: Number,
      default: 0
    },
    other: {
      type: Number,
      default: 0
    }
  },
  netAmount: {
    type: Number,
    required: true
  },
  paymentMethod: {
    type: {
      type: String,
      enum: ['credit_card', 'debit_card', 'bank_transfer', 'paypal', 'stripe', 'cash', 'mobile_money', 'check'],
      required: true
    },
    provider: String,
    accountLastFour: String,
    cardBrand: String,
    expiryDate: String,
    bankName: String,
    accountNumber: String,
    routingNumber: String,
    swiftCode: String,
    paypalEmail: String,
    mobileProvider: String,
    mobileNumber: String,
    checkNumber: String
  },
  paymentDetails: {
    invoiceNumber: String,
    poNumber: String,
    description: String,
    lineItems: [{
      description: String,
      quantity: Number,
      unitPrice: Number,
      amount: Number
    }]
  },
  status: {
    type: String,
    enum: [
      'pending', 
      'processing', 
      'authorized', 
      'completed', 
      'failed', 
      'refunded', 
      'partially_refunded',
      'cancelled',
      'disputed',
      'on_hold'
    ],
    default: 'pending'
  },
  statusHistory: [{
    status: String,
    changedAt: {
      type: Date,
      default: Date.now
    },
    changedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    reason: String
  }],
  timeline: {
    initiatedAt: {
      type: Date,
      default: Date.now
    },
    authorizedAt: Date,
    processedAt: Date,
    completedAt: Date,
    failedAt: Date,
    refundedAt: Date
  },
  gatewayResponse: {
    gateway: String,
    transactionId: String,
    authorizationCode: String,
    status: String,
    responseCode: String,
    responseMessage: String,
    fullResponse: mongoose.Schema.Types.Mixed
  },
  refunds: [{
    refundId: String,
    amount: Number,
    reason: String,
    status: {
      type: String,
      enum: ['pending', 'processed', 'failed']
    },
    requestedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    requestedAt: Date,
    processedAt: Date,
    gatewayResponse: mongoose.Schema.Types.Mixed
  }],
  disputes: [{
    disputeId: String,
    raisedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    reason: String,
    evidence: [String],
    status: {
      type: String,
      enum: ['open', 'investigating', 'resolved', 'lost', 'won']
    },
    resolvedAt: Date,
    resolution: String
  }],
  receipts: [{
    receiptNumber: String,
    url: String,
    generatedAt: Date,
    sentTo: String
  }],
  notifications: [{
    sentTo: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    type: String,
    sentAt: Date,
    status: String
  }],
  metadata: {
    ipAddress: String,
    userAgent: String,
    location: String,
    deviceInfo: String,
    notes: String
  },
  security: {
    riskScore: {
      type: Number,
      min: 0,
      max: 100
    },
    fraudCheck: {
      performed: Boolean,
      result: String,
      details: mongoose.Schema.Types.Mixed
    },
    verificationLevel: {
      type: String,
      enum: ['low', 'medium', 'high']
    }
  },
  reconciliation: {
    batchId: String,
    reconciled: {
      type: Boolean,
      default: false
    },
    reconciledAt: Date,
    reconciledBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Staff'
    },
    notes: String
  }
}, {
  timestamps: true
});

// Generate payment ID before saving
paymentSchema.pre('save', async function(next) {
  if (this.isNew) {
    const year = new Date().getFullYear();
    const month = (new Date().getMonth() + 1).toString().padStart(2, '0');
    const count = await mongoose.model('Payment').countDocuments();
    this.paymentId = `PAY${year}${month}${(count + 1).toString().padStart(6, '0')}`;
  }
  next();
});

// Indexes
paymentSchema.index({ paymentId: 1 });
paymentSchema.index({ transactionId: 1 });
paymentSchema.index({ 'fromUser.userId': 1, 'fromUser.userType': 1 });
paymentSchema.index({ 'toUser.userId': 1, 'toUser.userType': 1 });
paymentSchema.index({ referenceType: 1, referenceId: 1 });
paymentSchema.index({ status: 1, 'timeline.completedAt': -1 });
paymentSchema.index({ createdAt: -1 });

module.exports = mongoose.model('Payment', paymentSchema);