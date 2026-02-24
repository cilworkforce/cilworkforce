const mongoose = require('mongoose');

const auditLogSchema = new mongoose.Schema({
  logId: {
    type: String,
    unique: true,
    required: true
  },
  timestamp: {
    type: Date,
    default: Date.now,
    index: true
  },
  user: {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    userType: {
      type: String,
      enum: ['admin', 'staff', 'worker', 'employer', 'vendor', 'system'],
      required: true
    },
    email: String,
    name: String,
    ipAddress: String,
    userAgent: String,
    sessionId: String
  },
  action: {
    type: {
      type: String,
      enum: [
        'CREATE', 'READ', 'UPDATE', 'DELETE', 
        'LOGIN', 'LOGOUT', 'LOGIN_FAILED',
        'VIEW', 'EXPORT', 'IMPORT',
        'APPROVE', 'REJECT', 'VERIFY',
        'SUSPEND', 'ACTIVATE', 'DEACTIVATE',
        'ASSIGN', 'UNASSIGN',
        'UPLOAD', 'DOWNLOAD',
        'PAYMENT', 'REFUND',
        'SEND', 'RECEIVE',
        'CHANGE_PASSWORD', 'RESET_PASSWORD',
        'PERMISSION_CHANGE', 'ROLE_CHANGE'
      ],
      required: true
    },
    description: String,
    status: {
      type: String,
      enum: ['success', 'failure', 'pending'],
      default: 'success'
    },
    duration: Number, // in milliseconds
    result: mongoose.Schema.Types.Mixed
  },
  resource: {
    type: {
      type: String,
      enum: [
        'user', 'worker', 'employer', 'vendor', 'staff',
        'job', 'contract', 'payment', 'report', 'verification',
        'document', 'setting', 'permission', 'role',
        'notification', 'message', 'review',
        'system', 'database', 'file', 'api'
      ],
      required: true
    },
    id: mongoose.Schema.Types.Mixed,
    name: String,
    before: mongoose.Schema.Types.Mixed,
    after: mongoose.Schema.Types.Mixed,
    changes: [{
      field: String,
      from: mongoose.Schema.Types.Mixed,
      to: mongoose.Schema.Types.Mixed
    }]
  },
  location: {
    module: String,
    controller: String,
    action: String,
    route: String,
    method: String,
    query: mongoose.Schema.Types.Mixed,
    body: mongoose.Schema.Types.Mixed,
    params: mongoose.Schema.Types.Mixed
  },
  request: {
    url: String,
    method: String,
    headers: mongoose.Schema.Types.Mixed,
    params: mongoose.Schema.Types.Mixed,
    query: mongoose.Schema.Types.Mixed,
    body: mongoose.Schema.Types.Mixed,
    responseTime: Number,
    responseStatus: Number
  },
  security: {
    severity: {
      type: String,
      enum: ['info', 'low', 'medium', 'high', 'critical'],
      default: 'info'
    },
    category: {
      type: String,
      enum: ['authentication', 'authorization', 'data_access', 'data_modification', 'configuration', 'compliance']
    },
    riskScore: {
      type: Number,
      min: 0,
      max: 100
    },
    flags: [String],
    anomalies: [String]
  },
  compliance: {
    regulations: [String],
    dataClassification: {
      type: String,
      enum: ['public', 'internal', 'confidential', 'restricted']
    },
    retentionPeriod: Date,
    consentId: String
  },
  metadata: {
    environment: {
      type: String,
      enum: ['development', 'staging', 'production'],
      default: 'production'
    },
    version: String,
    buildNumber: String,
    serverId: String,
    processId: String,
    threadId: String
  },
  context: {
    sessionId: String,
    transactionId: String,
    traceId: String,
    spanId: String,
    parentId: String
  },
  tags: [String],
  notes: String
}, {
  timestamps: true
});

// Generate log ID before saving
auditLogSchema.pre('save', async function(next) {
  if (this.isNew) {
    const date = new Date();
    const year = date.getFullYear();
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const day = date.getDate().toString().padStart(2, '0');
    const count = await mongoose.model('AuditLog').countDocuments({
      timestamp: {
        $gte: new Date(date.setHours(0,0,0,0)),
        $lt: new Date(date.setHours(23,59,59,999))
      }
    });
    this.logId = `AUD${year}${month}${day}${(count + 1).toString().padStart(6, '0')}`;
  }
  next();
});

// Indexes for efficient querying
auditLogSchema.index({ 'user.userId': 1, timestamp: -1 });
auditLogSchema.index({ 'action.type': 1, timestamp: -1 });
auditLogSchema.index({ 'resource.type': 1, 'resource.id': 1 });
auditLogSchema.index({ 'security.severity': 1, timestamp: -1 });
auditLogSchema.index({ timestamp: -1 });
auditLogSchema.index({ 'user.ipAddress': 1 });
auditLogSchema.index({ tags: 1 });

// Add this static method before module.exports
auditLogSchema.statics.log = async function(logData) {
  try {
    // Transform the incoming data to match your schema
    const auditEntry = {
      user: {
        userId: logData.userId === 'system' ? null : logData.userId, // Can't use 'system' as ObjectId
        userType: logData.userId === 'system' ? 'system' : (logData.userType || 'system'),
        ipAddress: logData.ipAddress,
        userAgent: logData.userAgent
      },
      action: {
        type: 'VIEW', // Default to VIEW since that's in your enum
        description: logData.action || `${logData.method || 'GET'} ${logData.path || 'unknown'}`,
        status: logData.status || 'success',
        duration: logData.duration ? parseInt(logData.duration) : undefined
      },
      resource: {
        type: 'api', // Default to api
        name: logData.path || 'unknown'
      },
      location: {
        route: logData.path,
        method: logData.method
      },
      request: {
        url: logData.path,
        method: logData.method,
        responseTime: logData.duration ? parseInt(logData.duration) : undefined,
        responseStatus: logData.statusCode
      },
      metadata: {
        environment: process.env.NODE_ENV || 'development'
      }
    };
    
    // Remove undefined values
    const cleanEntry = JSON.parse(JSON.stringify(auditEntry));
    
    return await this.create(cleanEntry);
  } catch (error) {
    console.error('Error creating audit log:', error);
    return null;
  }
};

module.exports = mongoose.model('AuditLog', auditLogSchema);