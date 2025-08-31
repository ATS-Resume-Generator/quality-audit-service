const express = require('express');
const router = express.Router();
const validationMiddleware = require('../middleware/validation');
const hallucinationDetector = require('../services/hallucinationDetector');
const qualityScorer = require('../services/qualityScorer');
const verificationService = require('../services/verificationService');
const atsChecker = require('../services/atsChecker');
const AuditReport = require('../models/AuditReport');

// POST /audit - Audit generated resume for accuracy and hallucinations
router.post('/audit', validationMiddleware.validateAudit, async (req, res) => {
    try {
        const { resume } = req.body;
        const auditResult = await hallucinationDetector.detectHallucinations(resume);
        const qualityScore = await qualityScorer.calculateScore(resume);
        const auditReport = new AuditReport({ resume, auditResult, qualityScore });
        await auditReport.save();
        res.status(201).json(auditReport);
    } catch (error) {
        res.status(500).json({ error: 'Error auditing resume' });
    }
});

// POST /verify - Verify resume content against original master resume
router.post('/verify', validationMiddleware.validateVerify, async (req, res) => {
    try {
        const { generatedResume, masterResume } = req.body;
        const verificationResult = await verificationService.verifyContent(generatedResume, masterResume);
        res.status(200).json(verificationResult);
    } catch (error) {
        res.status(500).json({ error: 'Error verifying resume' });
    }
});

// POST /score - Calculate overall quality score
router.post('/score', validationMiddleware.validateScore, async (req, res) => {
    try {
        const { resume } = req.body;
        const score = await qualityScorer.calculateScore(resume);
        res.status(200).json({ score });
    } catch (error) {
        res.status(500).json({ error: 'Error calculating score' });
    }
});

// POST /detect-hallucinations - Detect fabricated information
router.post('/detect-hallucinations', validationMiddleware.validateDetect, async (req, res) => {
    try {
        const { resume } = req.body;
        const hallucinationResult = await hallucinationDetector.detectHallucinations(resume);
        res.status(200).json(hallucinationResult);
    } catch (error) {
        res.status(500).json({ error: 'Error detecting hallucinations' });
    }
});

// POST /compare - Compare original vs generated resume
router.post('/compare', validationMiddleware.validateCompare, async (req, res) => {
    try {
        const { originalResume, generatedResume } = req.body;
        const comparisonResult = await verificationService.compareResumes(originalResume, generatedResume);
        res.status(200).json(comparisonResult);
    } catch (error) {
        res.status(500).json({ error: 'Error comparing resumes' });
    }
});

// GET /audit/:id - Get audit report by ID
router.get('/audit/:id', async (req, res) => {
    try {
        const auditReport = await AuditReport.findById(req.params.id);
        if (!auditReport) {
            return res.status(404).json({ error: 'Audit report not found' });
        }
        res.status(200).json(auditReport);
    } catch (error) {
        res.status(500).json({ error: 'Error retrieving audit report' });
    }
});

// GET /health - Health check endpoint
router.get('/health', (req, res) => {
    res.status(200).json({ status: 'OK' });
});

module.exports = router;