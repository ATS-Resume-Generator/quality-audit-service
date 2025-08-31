const keywords = [
    "JavaScript", "Python", "Java", "C++", "SQL", "HTML", "CSS", "React", "Node.js", "AWS", "Agile", "Scrum", "Git", "Docker"
];

const formattingRequirements = [
    { regex: /^[A-Z][a-z]+, [A-Z][a-z]+$/, description: "Name should be in 'Last, First' format." },
    { regex: /^\d{1,2}\/\d{1,2}\/\d{4}$/, description: "Dates should be in 'MM/DD/YYYY' format." },
    { regex: /^[A-Z][a-z]+( [A-Z][a-z]+)*$/, description: "Job titles should be capitalized." }
];

function checkKeywordUsage(resumeText) {
    const foundKeywords = keywords.filter(keyword => resumeText.includes(keyword));
    return foundKeywords.length > 0 ? foundKeywords : null;
}

function checkFormatting(resumeText) {
    const issues = formattingRequirements.map(req => {
        const matches = resumeText.match(req.regex);
        return matches ? null : req.description;
    }).filter(issue => issue !== null);
    
    return issues.length > 0 ? issues : null;
}

function checkATSCompliance(resumeText) {
    const keywordIssues = checkKeywordUsage(resumeText);
    const formattingIssues = checkFormatting(resumeText);
    
    return {
        keywords: keywordIssues,
        formatting: formattingIssues
    };
}

module.exports = {
    checkATSCompliance
};