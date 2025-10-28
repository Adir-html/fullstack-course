const natural = require('natural');

// Initialize tokenizer
const tokenizer = new natural.WordTokenizer();

/**
 * Analyze sentiment of a given text
 * @param {string} text - Text to analyze
 * @returns {object} - Sentiment analysis result
 */
function analyzeSentiment(text) {
    try {
        if (!text || typeof text !== 'string') {
            return {
                score: 0,
                comparative: 0,
                tokens: [],
                words: [],
                positive: [],
                negative: [],
                sentiment: 'neutral'
            };
        }

        // Clean and tokenize the text
        const cleanText = text.toLowerCase().replace(/[^\w\s]/g, ' ');
        const tokens = tokenizer.tokenize(cleanText);
        
        if (!tokens || tokens.length === 0) {
            return {
                score: 0,
                comparative: 0,
                tokens: [],
                words: [],
                positive: [],
                negative: [],
                sentiment: 'neutral'
            };
        }

        // Stem tokens
        const stemmedTokens = tokens.map(token => natural.PorterStemmer.stem(token));
        
        // Simple sentiment scoring using word lists
        const positiveWordList = getPositiveWords();
        const negativeWordList = getNegativeWords();
        
        let score = 0;
        stemmedTokens.forEach(token => {
            if (positiveWordList.includes(token)) {
                score += 1;
            } else if (negativeWordList.includes(token)) {
                score -= 1;
            }
        });
        
        // Calculate comparative score (score per token)
        const comparative = tokens.length > 0 ? score / tokens.length : 0;
        
        // Determine sentiment category
        let sentiment = 'neutral';
        if (score > 0.1) {
            sentiment = 'positive';
        } else if (score < -0.1) {
            sentiment = 'negative';
        }

        // Get positive and negative words (simplified approach)
        const foundPositiveWords = tokens.filter(token => {
            const stemmed = natural.PorterStemmer.stem(token.toLowerCase());
            return getPositiveWords().includes(stemmed);
        });

        const foundNegativeWords = tokens.filter(token => {
            const stemmed = natural.PorterStemmer.stem(token.toLowerCase());
            return getNegativeWords().includes(stemmed);
        });

        return {
            score: Math.round(score * 1000) / 1000, // Round to 3 decimal places
            comparative: Math.round(comparative * 1000) / 1000,
            tokens: tokens,
            words: stemmedTokens,
            positive: foundPositiveWords,
            negative: foundNegativeWords,
            sentiment: sentiment
        };

    } catch (error) {
        console.error('Error analyzing sentiment:', error);
        return {
            score: 0,
            comparative: 0,
            tokens: [],
            words: [],
            positive: [],
            negative: [],
            sentiment: 'neutral',
            error: error.message
        };
    }
}

/**
 * Analyze sentiment for gift reviews or descriptions
 * @param {string} text - Gift review or description text
 * @returns {object} - Enhanced sentiment analysis for gifts
 */
function analyzeGiftSentiment(text) {
    const basicSentiment = analyzeSentiment(text);
    
    // Gift-specific sentiment keywords
    const giftPositiveKeywords = ['love', 'perfect', 'amazing', 'wonderful', 'beautiful', 
        'excellent', 'fantastic', 'great', 'awesome', 'recommend', 'happy', 'pleased', 
        'satisfied', 'delighted', 'impressed'];
    
    const giftNegativeKeywords = ['hate', 'terrible', 'awful', 'horrible', 'waste', 
        'disappointed', 'regret', 'poor', 'cheap', 'broken', 'defective', 'useless'];

    // Check for gift-specific sentiment
    const tokens = tokenizer.tokenize(text.toLowerCase());
    const giftPositiveCount = tokens.filter(token => 
        giftPositiveKeywords.includes(token)).length;
    const giftNegativeCount = tokens.filter(token => 
        giftNegativeKeywords.includes(token)).length;

    // Adjust sentiment based on gift-specific keywords
    let adjustedScore = basicSentiment.score;
    adjustedScore += (giftPositiveCount * 0.3);
    adjustedScore -= (giftNegativeCount * 0.3);

    let giftSentiment = 'neutral';
    if (adjustedScore > 0.2) {
        giftSentiment = 'positive';
    } else if (adjustedScore < -0.2) {
        giftSentiment = 'negative';
    }

    return {
        ...basicSentiment,
        giftScore: Math.round(adjustedScore * 1000) / 1000,
        giftSentiment: giftSentiment,
        giftPositiveKeywords: tokens.filter(token => giftPositiveKeywords.includes(token)),
        giftNegativeKeywords: tokens.filter(token => giftNegativeKeywords.includes(token))
    };
}

/**
 * Batch analyze sentiment for multiple texts
 * @param {string[]} texts - Array of texts to analyze
 * @returns {object[]} - Array of sentiment analysis results
 */
function batchAnalyzeSentiment(texts) {
    if (!Array.isArray(texts)) {
        return [];
    }
    
    return texts.map((text, index) => ({
        index,
        text: text.substring(0, 100) + (text.length > 100 ? '...' : ''), // Truncate for response
        sentiment: analyzeSentiment(text)
    }));
}

/**
 * Get summary statistics for sentiment analysis results
 * @param {object[]} sentimentResults - Array of sentiment analysis results
 * @returns {object} - Summary statistics
 */
function getSentimentSummary(sentimentResults) {
    if (!Array.isArray(sentimentResults) || sentimentResults.length === 0) {
        return {
            total: 0,
            positive: 0,
            negative: 0,
            neutral: 0,
            averageScore: 0,
            averageComparative: 0
        };
    }

    const total = sentimentResults.length;
    let positive = 0;
    let negative = 0;
    let neutral = 0;
    let totalScore = 0;
    let totalComparative = 0;

    sentimentResults.forEach(result => {
        const sentiment = result.sentiment || result;
        totalScore += sentiment.score || 0;
        totalComparative += sentiment.comparative || 0;
        
        switch (sentiment.sentiment) {
            case 'positive':
                positive++;
                break;
            case 'negative':
                negative++;
                break;
            default:
                neutral++;
        }
    });

    return {
        total,
        positive,
        negative,
        neutral,
        positivePercentage: Math.round((positive / total) * 100),
        negativePercentage: Math.round((negative / total) * 100),
        neutralPercentage: Math.round((neutral / total) * 100),
        averageScore: Math.round((totalScore / total) * 1000) / 1000,
        averageComparative: Math.round((totalComparative / total) * 1000) / 1000
    };
}

// Helper functions for positive and negative word lists
function getPositiveWords() {
    return ['good', 'great', 'excellent', 'amazing', 'wonderful', 'fantastic', 'awesome', 
        'perfect', 'beautiful', 'love', 'like', 'enjoy', 'happy', 'pleased', 'satisfied', 
        'recommend', 'impressed', 'delighted', 'brilliant', 'outstanding'];
}

function getNegativeWords() {
    return ['bad', 'terrible', 'awful', 'horrible', 'hate', 'dislike', 'disappointed', 
        'poor', 'waste', 'regret', 'useless', 'broken', 'defective', 'cheap', 'annoying', 
        'frustrating', 'worst', 'disgusting', 'pathetic', 'ridiculous'];
}

module.exports = {
    analyzeSentiment,
    analyzeGiftSentiment,
    batchAnalyzeSentiment,
    getSentimentSummary,
    natural // Export natural library for additional functionality
};