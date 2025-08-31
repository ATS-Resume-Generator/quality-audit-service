const mongoose = require('mongoose');
const AuditReport = require('../models/AuditReport');
const { calculateScore } = require('../utils/scoreCalculator');

const qualityScorer = {
    async scoreResume(auditData) {
        const { accuracy, completeness, relevance } = auditData;

        // Calculate overall quality score
        const overallScore = calculateScore(accuracy, completeness, relevance);

        // Create a new audit report
        const auditReport = new AuditReport({
            accuracy,
            completeness,
            relevance,
            overallScore,
            createdAt: new Date(),
        });

        // Save the audit report to the database
        try {
            await auditReport.save();
            return auditReport;
        } catch (error) {
            throw new Error('Error saving audit report: ' + error.message);
        }
    },

    async getAuditReportById(reportId) {
        try {
            const report = await AuditReport.findById(reportId);
            if (!report) {
                throw new Error('Audit report not found');
            }
            return report;
        } catch (error) {
            throw new Error('Error retrieving audit report: ' + error.message);
        }
    },
};

module.exports = qualityScorer;