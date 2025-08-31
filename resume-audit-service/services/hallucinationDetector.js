const { cosineSimilarity } = require('../utils/textSimilarity');
const { getHuggingFaceSimilarity } = require('@huggingface/inference');
const _ = require('lodash');

const THRESHOLD = 0.7; // Define a threshold for hallucination detection

async function detectHallucinations(originalText, generatedText) {
    const similarityScore = await getHuggingFaceSimilarity(originalText, generatedText);
    
    if (similarityScore < THRESHOLD) {
        return {
            hasHallucinations: true,
            message: 'Detected potential hallucinations in the generated resume.',
            score: similarityScore
        };
    }
    
    return {
        hasHallucinations: false,
        message: 'No hallucinations detected.',
        score: similarityScore
    };
}

function checkForFabricatedInformation(originalContent, generatedContent) {
    const originalWords = originalContent.split(' ');
    const generatedWords = generatedContent.split(' ');

    const fabricatedWords = _.difference(generatedWords, originalWords);
    
    return fabricatedWords.length > 0 ? fabricatedWords : null;
}

module.exports = {
    detectHallucinations,
    checkForFabricatedInformation
};