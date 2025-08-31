const axios = require('axios');
const { HUGGING_FACE_API_KEY } = process.env;

const calculateTextSimilarity = async (text1, text2) => {
    try {
        const response = await axios.post('https://api-inference.huggingface.co/models/sentence-transformers/all-MiniLM-L6-v2', {
            inputs: [text1, text2],
        }, {
            headers: {
                Authorization: `Bearer ${HUGGING_FACE_API_KEY}`,
            },
        });

        const similarityScore = response.data[0].score;
        return similarityScore;
    } catch (error) {
        console.error('Error calculating text similarity:', error);
        throw new Error('Text similarity calculation failed');
    }
};

module.exports = {
    calculateTextSimilarity,
};