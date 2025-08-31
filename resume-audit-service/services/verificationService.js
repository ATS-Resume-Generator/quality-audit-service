const mongoose = require('mongoose');
const AuditReport = require('../models/AuditReport');
const textSimilarity = require('../utils/textSimilarity');

// Function to verify resume content against the original master resume
async function verifyResume(generatedResume, masterResume) {
    const similarityScore = await textSimilarity.calculateSimilarity(generatedResume, masterResume);
    return {
        isVerified: similarityScore > 0.8, // Threshold for verification
        similarityScore
    };
}

// Function to save verification results to the database
async function saveVerificationReport(reportData) {
    const report = new AuditReport(reportData);
    return await report.save();
}

// Function to compare generated resume with the master resume
async function compareResumes(generatedResume, masterResume) {
    const verificationResult = await verifyResume(generatedResume, masterResume);
    const reportData = {
        generatedResume,
        masterResume,
        isVerified: verificationResult.isVerified,
        similarityScore: verificationResult.similarityScore,
        createdAt: new Date()
    };
    await saveVerificationReport(reportData);
    return reportData;
}

module.exports = {
    verifyResume,
    compareResumes
};