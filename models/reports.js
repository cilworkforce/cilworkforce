const mongoose = require('mongoose');

const reportSchema = new mongoose.Schema({
  reportId: {
    type: String,
    unique: true,
    required: true
  },
  title: {
    type: String,
    required: true
  },
  type: {
    type: String,
    enum: [
      'financial', 
      'performance', 
      'analytics', 
      'audit', 
      'compliance', 
      'user_activity',
      'job_stats',
      'payment_summary',
      'verification_stats',
      'custom'
    ],
    required: true
  },
  category: {
    type: String,
    enum: ['daily', 'weekly', 'monthly', 'quarterly', 'annual', 'ad_hoc'],
    required: true
  },
  generatedBy: {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    userType: {
      type: String,
      enum: ['admin', 'staff', 'system']
    }
  },
  parameters: {
    dateRange: {
      startDate: {
        type: Date,
        required: true
      },
      endDate: {
        type: Date,
        required: true
      }
    },
    filters: {
      userTypes: [String],
      statuses: [String],
      categories: [String],
      locations: [String],
      departments: [String],
      customFilters: mongoose.Schema.Types.Mixed
    },
    grouping: {
      by: [String],
      aggregation: {
        type: String,
        enum: ['sum', 'average', 'count', 'min', 'max']
      }
    },
    sorting: {
      field: String,
      order: {
        type: String,
        enum: ['asc', 'desc']
      }
    },
    limit: Number
  },
  data: {
    summary: mongoose.Schema.Types.Mixed,
    metrics: [{
      name: String,
      value: mongoose.Schema.Types.Mixed,
      format: String,
      trend: {
        value: Number,
        direction: {
          type: String,
          enum: ['up', 'down', 'stable']
        }
      }
    }],
    charts: [{
      type: {
        type: String,
        enum: ['line', 'bar', 'pie', 'donut', 'table']
      },
      title: String,
      labels: [String],
      datasets: [{
        label: String,
        data: [mongoose.Schema.Types.Mixed],
        backgroundColor: [String],
        borderColor: [String]
      }]
    }],
    tables: [{
      title: String,
      headers: [String],
      rows: [mongoose.Schema.Types.Mixed],
      totals: mongoose.Schema.Types.Mixed
    }],
    rawData: mongoose.Schema.Types.Mixed
  },
  visualizations: {
    dashboard: {
      widgets: [{
        type: String,
        config: mongoose.Schema.Types.Mixed,
        position: {
          row: Number,
          col: Number,
          width: Number,
          height: Number
        }
      }]
    },
    exportFormats: [{
      type: {
        type: String,
        enum: ['pdf', 'excel', 'csv', 'json', 'image']
      },
      url: String,
      generatedAt: Date,
      fileSize: Number
    }]
  },
  distribution: {
    recipients: [{
      email: String,
      name: String,
      role: String
    }],
    sentAt: Date,
    status: {
      type: String,
      enum: ['pending', 'sent', 'failed', 'partial']
    },
    deliveryLogs: [{
      recipient: String,
      status: String,
      sentAt: Date,
      error: String
    }]
  },
  schedule: {
    isScheduled: {
      type: Boolean,
      default: false
    },
    frequency: {
      type: String,
      enum: ['daily', 'weekly', 'monthly', 'quarterly']
    },
    nextRun: Date,
    lastRun: Date,
    cronExpression: String
  },
  permissions: {
    viewRoles: [String],
    viewUsers: [{
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    }],
    exportRoles: [String],
    isPublic: {
      type: Boolean,
      default: false
    },
    shareLink: String,
    shareLinkExpiry: Date
  },
  metadata: {
    timezone: {
      type: String,
      default: 'UTC'
    },
    dataSources: [String],
    processingTime: Number,
    recordCount: Number,
    size: Number,
    version: String
  },
  notes: String,
  tags: [String],
  status: {
    type: String,
    enum: ['generating', 'completed', 'failed', 'cancelled'],
    default: 'generating'
  },
  error: {
    code: String,
    message: String,
    details: mongoose.Schema.Types.Mixed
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
  }]
}, {
  timestamps: true
});

// Generate report ID before saving
reportSchema.pre('save', async function(next) {
  if (this.isNew) {
    const year = new Date().getFullYear();
    const month = (new Date().getMonth() + 1).toString().padStart(2, '0');
    const count = await mongoose.model('Report').countDocuments();
    this.reportId = `RPT${year}${month}${(count + 1).toString().padStart(6, '0')}`;
  }
  next();
});

// Indexes
reportSchema.index({ reportId: 1 });
reportSchema.index({ type: 1, category: 1 });
reportSchema.index({ 'generatedBy.userId': 1 });
reportSchema.index({ 'parameters.dateRange.startDate': 1, 'parameters.dateRange.endDate': 1 });
reportSchema.index({ status: 1 });
reportSchema.index({ createdAt: -1 });

module.exports = mongoose.model('Report', reportSchema);