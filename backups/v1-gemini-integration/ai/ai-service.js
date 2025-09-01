const GeminiClient = require('./gemini-client');
const { getConfig } = require('../config/ai-config');

class AIService {
  constructor() {
    this.config = getConfig();
    this.geminiClient = null;
    this.initialized = false;
    this.initializationError = null;
  }

  async initialize() {
    if (this.initialized) {
      return { success: true };
    }

    try {
      // Validate configuration
      const validation = this.config.validateConfiguration();
      if (!validation.valid) {
        this.initializationError = validation.errors.join(', ');
        return {
          success: false,
          error: this.initializationError,
          errors: validation.errors
        };
      }

      // Initialize Gemini client
      const geminiConfig = this.config.getGeminiConfig();
      this.geminiClient = new GeminiClient(geminiConfig.apiKey, {
        model: geminiConfig.model,
        maxTokens: geminiConfig.maxTokens,
        rateLimitRequests: geminiConfig.rateLimitRequests,
        rateLimitWindow: geminiConfig.rateLimitWindow,
        temperature: geminiConfig.temperature,
        topK: geminiConfig.topK,
        topP: geminiConfig.topP,
        debug: this.config.isDebugEnabled()
      });

      // Test the connection
      const healthCheck = await this.geminiClient.healthCheck();
      if (!healthCheck.healthy) {
        this.initializationError = `Gemini API health check failed: ${healthCheck.error}`;
        return {
          success: false,
          error: this.initializationError
        };
      }

      this.initialized = true;
      console.log('AI Service initialized successfully');
      return { success: true };

    } catch (error) {
      this.initializationError = `Failed to initialize AI Service: ${error.message}`;
      console.error(this.initializationError, error);
      return {
        success: false,
        error: this.initializationError
      };
    }
  }

  isInitialized() {
    return this.initialized;
  }

  getInitializationError() {
    return this.initializationError;
  }

  async ensureInitialized() {
    if (!this.initialized) {
      const result = await this.initialize();
      if (!result.success) {
        throw new Error(result.error);
      }
    }
  }

  async reviewCode(code, options = {}) {
    try {
      await this.ensureInitialized();

      if (!code || code.trim().length === 0) {
        return {
          success: false,
          error: 'No code provided for review'
        };
      }

      if (!this.config.isFeatureEnabled('codeReview')) {
        return {
          success: false,
          error: 'Code review feature is disabled'
        };
      }

      console.log('Reviewing code with Gemini...');
      const result = await this.geminiClient.analyzeCode(code, 'review');
      
      if (!result.success) {
        return {
          success: false,
          error: result.error,
          content: ''
        };
      }

      return {
        success: true,
        content: result.content,
        usage: result.usage,
        model: result.model,
        type: 'review'
      };

    } catch (error) {
      console.error('Code review error:', error);
      return {
        success: false,
        error: error.message,
        content: ''
      };
    }
  }

  async generateTests(code, options = {}) {
    try {
      await this.ensureInitialized();

      if (!code || code.trim().length === 0) {
        return {
          success: false,
          error: 'No code provided for test generation'
        };
      }

      if (!this.config.isFeatureEnabled('testGeneration')) {
        return {
          success: false,
          error: 'Test generation feature is disabled'
        };
      }

      console.log('Generating tests with Gemini...');
      const result = await this.geminiClient.generateTests(code);
      
      if (!result.success) {
        return {
          success: false,
          error: result.error,
          content: ''
        };
      }

      return {
        success: true,
        content: result.content,
        usage: result.usage,
        model: result.model,
        type: 'test'
      };

    } catch (error) {
      console.error('Test generation error:', error);
      return {
        success: false,
        error: error.message,
        content: ''
      };
    }
  }

  async getSuggestions(code, options = {}) {
    try {
      await this.ensureInitialized();

      if (!code || code.trim().length === 0) {
        return {
          success: false,
          error: 'No code provided for suggestions'
        };
      }

      if (!this.config.isFeatureEnabled('suggestions')) {
        return {
          success: false,
          error: 'Suggestions feature is disabled'
        };
      }

      console.log('Getting suggestions from Gemini...');
      const result = await this.geminiClient.getSuggestions(code);
      
      if (!result.success) {
        return {
          success: false,
          error: result.error,
          content: ''
        };
      }

      return {
        success: true,
        content: result.content,
        usage: result.usage,
        model: result.model,
        type: 'suggestions'
      };

    } catch (error) {
      console.error('Suggestions error:', error);
      return {
        success: false,
        error: error.message,
        content: ''
      };
    }
  }

  async explainCode(code, options = {}) {
    try {
      await this.ensureInitialized();

      if (!code || code.trim().length === 0) {
        return {
          success: false,
          error: 'No code provided for explanation'
        };
      }

      if (!this.config.isFeatureEnabled('explanations')) {
        return {
          success: false,
          error: 'Code explanation feature is disabled'
        };
      }

      console.log('Explaining code with Gemini...');
      const result = await this.geminiClient.explainCode(code);
      
      if (!result.success) {
        return {
          success: false,
          error: result.error,
          content: ''
        };
      }

      return {
        success: true,
        content: result.content,
        usage: result.usage,
        model: result.model,
        type: 'explanation'
      };

    } catch (error) {
      console.error('Code explanation error:', error);
      return {
        success: false,
        error: error.message,
        content: ''
      };
    }
  }

  async getStatus() {
    try {
      const validation = this.config.validateConfiguration();
      
      return {
        initialized: this.initialized,
        configValid: validation.valid,
        configErrors: validation.errors,
        features: {
          codeReview: this.config.isFeatureEnabled('codeReview'),
          testGeneration: this.config.isFeatureEnabled('testGeneration'),
          suggestions: this.config.isFeatureEnabled('suggestions'),
          explanations: this.config.isFeatureEnabled('explanations')
        },
        error: this.initializationError
      };
    } catch (error) {
      return {
        initialized: false,
        configValid: false,
        error: error.message
      };
    }
  }

  async healthCheck() {
    try {
      if (!this.initialized) {
        return {
          healthy: false,
          error: 'AI Service not initialized'
        };
      }

      const result = await this.geminiClient.healthCheck();
      return result;
    } catch (error) {
      return {
        healthy: false,
        error: error.message
      };
    }
  }
}

// Singleton instance
let serviceInstance = null;

function getAIService() {
  if (!serviceInstance) {
    serviceInstance = new AIService();
  }
  return serviceInstance;
}

module.exports = {
  AIService,
  getAIService
};