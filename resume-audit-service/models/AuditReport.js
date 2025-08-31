const mongoose = require('mongoose');

const auditReportSchema = new mongoose.Schema({
    accuracy: {
        type: Number,
        required: true
    },
    completeness: {
        type: Number,
        required: true
    },
    relevance: {
        type: Number,
        required: true
    },
    issues: [{
        type: String
    }],
    createdAt: {
        type: Date,
        default: Date.now
    },
    updatedAt: {
        type: Date,
        default: Date.now
    }
});

auditReportSchema.pre('save', function(next) {
    this.updatedAt = Date.now();
    next();
});

const AuditReport = mongoose.model('AuditReport', auditReportSchema);

module.exports = AuditReport;