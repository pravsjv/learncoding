const { GoogleGenerativeAI } = require('@google/generative-ai');

class RateLimiter {
  constructor(maxRequests, windowMs) {
    this.maxRequests = maxRequests;
    this.windowMs = windowMs;
    this.requests = [];
  }

  async wait() {
    const now = Date.now();
    // Remove requests outside the current window
    this.requests = this.requests.filter(time => now - time < this.windowMs);
    
    if (this.requests.length >= this.maxRequests) {
      const oldestRequest = this.requests[0];
      const waitTime = this.windowMs - (now - oldestRequest);
      if (waitTime > 0) {
        await new Promise(resolve => setTimeout(resolve, waitTime));
        return this.wait(); // Recursive call to check again
      }
    }
    
    this.requests.push(now);
  }
}

class GeminiClient {
  constructor(apiKey, config = {}) {
    this.apiKey = apiKey;
    this.model = config.model || 'gemini-1.5-flash';
    this.debug = config.debug || false;
    
    // Rate limiter: 15 requests per minute by default for Gemini
    this.rateLimiter = new RateLimiter(
      config.rateLimitRequests || 15,
      config.rateLimitWindow || 60000
    );
    
    // Initialize Gemini API
    this.genAI = new GoogleGenerativeAI(apiKey);
    this.generativeModel = this.genAI.getGenerativeModel({ model: this.model });

    // Configure generation settings
    this.generationConfig = {
      temperature: config.temperature || 0.2,
      topK: config.topK || 40,
      topP: config.topP || 0.95,
      maxOutputTokens: config.maxTokens || 4000,
    };

    // Safety settings
    this.safetySettings = [
      {
        category: 'HARM_CATEGORY_HARASSMENT',
        threshold: 'BLOCK_MEDIUM_AND_ABOVE',
      },
      {
        category: 'HARM_CATEGORY_HATE_SPEECH',
        threshold: 'BLOCK_MEDIUM_AND_ABOVE',
      },
      {
        category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT',
        threshold: 'BLOCK_MEDIUM_AND_ABOVE',
      },
      {
        category: 'HARM_CATEGORY_DANGEROUS_CONTENT',
        threshold: 'BLOCK_MEDIUM_AND_ABOVE',
      },
    ];
  }

  async makeRequest(prompt, retries = 3) {
    await this.rateLimiter.wait();
    
    for (let attempt = 1; attempt <= retries; attempt++) {
      try {
        if (this.debug) {
          console.log('Gemini API Request:', {
            model: this.model,
            prompt: prompt.substring(0, 200) + '...',
            config: this.generationConfig
          });
        }

        const result = await this.generativeModel.generateContent({
          contents: [{ role: 'user', parts: [{ text: prompt }] }],
          generationConfig: this.generationConfig,
          safetySettings: this.safetySettings,
        });

        const response = await result.response;
        const text = response.text();

        if (this.debug) {
          console.log('Gemini API Response:', {
            text: text.substring(0, 200) + '...',
            candidateCount: response.candidates?.length || 0
          });
        }

        return {
          success: true,
          content: text,
          usage: {
            promptTokens: result.response.usageMetadata?.promptTokenCount || 0,
            completionTokens: result.response.usageMetadata?.candidatesTokenCount || 0,
            totalTokens: result.response.usageMetadata?.totalTokenCount || 0
          },
          model: this.model
        };

      } catch (error) {
        console.error(`Gemini API attempt ${attempt}/${retries} failed:`, error);
        
        if (attempt === retries || this.isNonRetryableError(error)) {
          return {
            success: false,
            error: this.handleError(error).message,
            content: ''
          };
        }
        
        // Exponential backoff for retries
        const delay = Math.pow(2, attempt) * 1000;
        await new Promise(resolve => setTimeout(resolve, delay));
        console.log(`Gemini API retry ${attempt}/${retries} after ${delay}ms`);
      }
    }
  }

  isNonRetryableError(error) {
    // Don't retry on authentication or invalid request errors
    return error.message.includes('API_KEY_INVALID') ||
           error.message.includes('PERMISSION_DENIED') ||
           error.message.includes('INVALID_ARGUMENT');
  }

  handleError(error) {
    const errorMessage = error.message || error.toString();
    
    if (errorMessage.includes('API_KEY_INVALID')) {
      return new Error('Invalid Gemini API key. Please check your GEMINI_API_KEY in .env file');
    } else if (errorMessage.includes('PERMISSION_DENIED')) {
      return new Error('Permission denied. Please verify your Gemini API key has proper permissions');
    } else if (errorMessage.includes('QUOTA_EXCEEDED')) {
      return new Error('Quota exceeded. Please check your Gemini API usage limits');
    } else if (errorMessage.includes('RATE_LIMIT_EXCEEDED')) {
      return new Error('Rate limit exceeded. Please wait before making more requests');
    } else if (errorMessage.includes('MODEL_NOT_FOUND')) {
      return new Error(`Model ${this.model} not found. Please check your model configuration`);
    } else if (errorMessage.includes('SAFETY')) {
      return new Error('Content was blocked by safety filters. Please modify your request');
    } else if (error.code === 'ECONNRESET' || error.code === 'ENOTFOUND') {
      return new Error('Network error: Unable to reach Gemini API. Please check your internet connection');
    } else {
      return new Error(`Gemini API Error: ${errorMessage}`);
    }
  }

  async analyzeCode(code, analysisType = 'review') {
    const prompt = this.buildPrompt(code, analysisType);
    return await this.makeRequest(prompt);
  }

  buildPrompt(code, type) {
    const prompts = {
      review: this.buildReviewPrompt(code),
      test: this.buildTestPrompt(code),
      suggest: this.buildSuggestionPrompt(code),
      explain: this.buildExplanationPrompt(code)
    };
    
    return prompts[type] || prompts.review;
  }

  buildReviewPrompt(code) {
    return `Please review this Java code for best practices, potential bugs, security issues, and improvements. 

Structure your response as follows:
1. **Critical Issues** - Bugs, security vulnerabilities, or errors that could cause failures
2. **Warnings** - Code smells, performance issues, or maintenance concerns  
3. **Suggestions** - Improvements for readability, maintainability, or efficiency
4. **Best Practices** - Recommendations for better Java coding standards

For each issue, include:
- Line number (if applicable)
- Brief description
- Suggested fix
- Reason for the recommendation

Java code to review:
\`\`\`java
${code}
\`\`\``;
  }

  buildTestPrompt(code) {
    return `Generate comprehensive JUnit test cases for the following Java code. Include:

1. **Unit Tests** - Test all public methods with normal inputs
2. **Edge Cases** - Test boundary conditions, null inputs, empty collections
3. **Error Cases** - Test exception handling and invalid inputs
4. **Integration Tests** - Test method interactions if applicable

Requirements:
- Use JUnit 4 syntax
- Include proper imports
- Add descriptive test method names
- Include assertions with meaningful messages
- Cover both positive and negative test scenarios

Java code to test:
\`\`\`java
${code}
\`\`\`

Return only the complete test class code with proper package declaration and imports.`;
  }

  buildSuggestionPrompt(code) {
    return `Analyze this Java code and provide improvement suggestions focusing on:

1. **Code Quality** - Readability, maintainability, and clarity
2. **Performance** - Optimization opportunities and efficiency improvements
3. **Design Patterns** - Better architectural approaches
4. **Refactoring** - Code restructuring for better design

For each suggestion:
- Explain the current issue
- Provide the improved code snippet
- Explain the benefits of the change

Java code:
\`\`\`java
${code}
\`\`\``;
  }

  buildExplanationPrompt(code) {
    return `Explain this Java code in detail:

1. **Purpose** - What does this code do?
2. **Logic Flow** - Step-by-step explanation of the execution
3. **Key Concepts** - Important Java concepts used
4. **Potential Issues** - Any concerns or edge cases

Make the explanation clear and educational, suitable for learning purposes.

Java code:
\`\`\`java
${code}
\`\`\``;
  }

  async generateTests(code) {
    return await this.analyzeCode(code, 'test');
  }

  async getSuggestions(code) {
    return await this.analyzeCode(code, 'suggest');
  }

  async explainCode(code) {
    return await this.analyzeCode(code, 'explain');
  }

  // Health check method
  async healthCheck() {
    try {
      const result = await this.makeRequest('Hello, respond with just "OK" to confirm the API is working.');
      
      if (result.success && result.content.toLowerCase().includes('ok')) {
        return { 
          healthy: true, 
          response: result.content,
          model: this.model 
        };
      } else {
        return { 
          healthy: false, 
          error: 'Unexpected response from health check',
          response: result.content 
        };
      }
    } catch (error) {
      return { 
        healthy: false, 
        error: error.message 
      };
    }
  }
}

module.exports = GeminiClient;