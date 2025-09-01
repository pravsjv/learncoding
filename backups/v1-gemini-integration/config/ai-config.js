const path = require('path');

class AIConfig {
  constructor() {
    // Load environment variables
    require('dotenv').config({ path: path.join(__dirname, '../../.env') });
    
    this.config = {
      gemini: {
        apiKey: process.env.GEMINI_API_KEY,
        apiUrl: process.env.GEMINI_API_URL || 'https://generativelanguage.googleapis.com/v1beta',
        model: process.env.GEMINI_MODEL || 'gemini-1.5-flash',
        maxTokens: parseInt(process.env.GEMINI_MAX_TOKENS) || 4000,
        rateLimitRequests: parseInt(process.env.GEMINI_RATE_LIMIT_REQUESTS) || 15,
        rateLimitWindow: parseInt(process.env.GEMINI_RATE_LIMIT_WINDOW) || 60000,
        temperature: parseFloat(process.env.GEMINI_TEMPERATURE) || 0.2,
        topK: parseInt(process.env.GEMINI_TOP_K) || 40,
        topP: parseFloat(process.env.GEMINI_TOP_P) || 0.95
      },
      debug: process.env.AI_DEBUG === 'true',
      features: {
        codeReview: true,
        testGeneration: true,
        suggestions: true,
        explanations: true
      }
    };
  }

  getGeminiConfig() {
    return this.config.gemini;
  }

  isDebugEnabled() {
    return this.config.debug;
  }

  isFeatureEnabled(feature) {
    return this.config.features[feature] || false;
  }

  validateConfiguration() {
    const errors = [];
    
    if (!this.config.gemini.apiKey || this.config.gemini.apiKey === 'your_gemini_api_key_here') {
      errors.push('Gemini API key is not configured. Please set GEMINI_API_KEY in .env file');
    }
    
    if (!this.config.gemini.apiUrl) {
      errors.push('Gemini API URL is not configured');
    }
    
    if (!this.config.gemini.model) {
      errors.push('Gemini model is not configured');
    }
    
    return {
      valid: errors.length === 0,
      errors,
      config: this.config
    };
  }

  // Get configuration for different AI operations
  getReviewConfig() {
    return {
      ...this.getGeminiConfig(),
      maxTokens: 4000,
      temperature: 0.1 // Lower temperature for more consistent reviews
    };
  }

  getTestGenerationConfig() {
    return {
      ...this.getGeminiConfig(),
      maxTokens: 6000, // More tokens for test generation
      temperature: 0.2
    };
  }

  getSuggestionConfig() {
    return {
      ...this.getGeminiConfig(),
      maxTokens: 3000,
      temperature: 0.3 // Slightly higher for creative suggestions
    };
  }

  getExplanationConfig() {
    return {
      ...this.getGeminiConfig(),
      maxTokens: 4000,
      temperature: 0.2
    };
  }
}

// Singleton instance
let configInstance = null;

function getConfig() {
  if (!configInstance) {
    configInstance = new AIConfig();
  }
  return configInstance;
}

module.exports = {
  AIConfig,
  getConfig
};