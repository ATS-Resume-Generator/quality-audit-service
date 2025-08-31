module.exports = {
    calculateQualityScore: (accuracy, completeness, relevance) => {
        const totalWeight = 100;
        const score = (accuracy + completeness + relevance) / 3;
        return Math.min(score, totalWeight);
    },

    determinePassFail: (score, threshold) => {
        return score >= threshold ? 'Pass' : 'Fail';
    },

    generateScoreReport: (auditReport) => {
        return {
            accuracy: auditReport.accuracy,
            completeness: auditReport.completeness,
            relevance: auditReport.relevance,
            overallScore: this.calculateQualityScore(auditReport.accuracy, auditReport.completeness, auditReport.relevance),
            passFail: this.determinePassFail(this.calculateQualityScore(auditReport.accuracy, auditReport.completeness, auditReport.relevance), auditReport.threshold)
        };
    }
};