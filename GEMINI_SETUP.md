# Gemini API Setup Guide

## Prerequisites

To use the AI features in this Java Editor, you need to set up Google Gemini API access.

## Step 1: Get Gemini API Key

1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Click **"Create API Key"**
4. Choose **"Create API key in new project"** or select an existing project
5. Copy the generated API key

## Step 2: Configure Environment Variables

1. Open the `.env` file in the project root directory
2. Replace `your_gemini_api_key_here` with your actual API key:

```bash
GEMINI_API_KEY=your-actual-api-key-here
```

**Example `.env` file:**
```bash
# Gemini API Configuration
GEMINI_API_KEY=AIzaSyBX1234567890abcdefghijklmnopqrstuvw
GEMINI_MODEL=gemini-1.5-flash
GEMINI_API_URL=https://generativelanguage.googleapis.com/v1beta

# Rate Limiting Configuration
GEMINI_RATE_LIMIT_REQUESTS=15
GEMINI_RATE_LIMIT_WINDOW=60000

# Debug Configuration
AI_DEBUG=true
```

## Step 3: Restart the Application

1. Stop the application if it's running
2. Start it again with `npm start`
3. You should see "AI Service initialized successfully" in the console

## Step 4: Test AI Features

### Available AI Features:

#### 🔍 Code Review Tab
- **Review Code**: Get comprehensive feedback on your Java code
- **Generate Tests**: Create JUnit test cases including edge cases

#### 🤖 AI Suggestions Tab  
- **Get AI Suggestions**: Receive code improvement recommendations
- **Explain Code**: Get detailed explanations of your Java code

## Available Gemini Models

You can change the Gemini model in `.env`:

### **gemini-1.5-flash** (Default - Recommended)
```bash
GEMINI_MODEL=gemini-1.5-flash
```
- **Speed**: Very fast responses
- **Cost**: Most economical
- **Quality**: High quality for most coding tasks
- **Best for**: Code review, suggestions, explanations

### **gemini-1.5-pro**
```bash
GEMINI_MODEL=gemini-1.5-pro
```
- **Speed**: Moderate response time
- **Cost**: Higher cost
- **Quality**: Highest quality and reasoning
- **Best for**: Complex code analysis, advanced test generation

### **gemini-1.0-pro**
```bash
GEMINI_MODEL=gemini-1.0-pro
```
- **Speed**: Fast
- **Cost**: Low cost
- **Quality**: Good for basic tasks
- **Best for**: Simple explanations, basic reviews

## Troubleshooting

### "Configuration needed: Please set your Gemini API key"
- Check that your `.env` file has the correct API key
- Ensure there are no spaces around the `=` sign
- Restart the application after making changes

### "Gemini API health check failed"
- Verify your API key is valid and active
- Check your internet connection
- Ensure the Gemini API is enabled in your Google Cloud Project

### "Permission denied" or "Invalid API key"
- Double-check your API key is correct
- Make sure the Generative AI API is enabled in your Google Cloud Console
- Verify your API key has the necessary permissions

### "Quota exceeded"
- Check your API usage in [Google Cloud Console](https://console.cloud.google.com/)
- You may have reached the free tier limits
- Consider upgrading to a paid plan or wait for quota reset

### "Content was blocked by safety filters"
- Gemini has built-in safety filters
- Try rephrasing your code or removing potentially sensitive content
- This is normal behavior for content that triggers safety checks

### Network/Connection Errors
- Check your internet connection
- Verify firewall settings allow HTTPS requests to `generativelanguage.googleapis.com`
- Try using a VPN if you're behind a restrictive network

## API Usage and Costs

### Free Tier
- Gemini 1.5 Flash: 15 requests per minute, 1,500 requests per day
- Gemini 1.5 Pro: 2 requests per minute, 50 requests per day

### Paid Plans
- Pay-per-use pricing after free tier limits
- Monitor usage in Google Cloud Console
- Consider costs when using AI features frequently

## Configuration Options

### Rate Limiting
Adjust request limits in `.env` (don't exceed API limits):
```bash
GEMINI_RATE_LIMIT_REQUESTS=10    # Reduce to 10 requests per minute
GEMINI_RATE_LIMIT_WINDOW=60000   # 60 seconds window
```

### Model Parameters
Fine-tune model behavior:
```bash
GEMINI_TEMPERATURE=0.1    # Lower = more focused (0.0-1.0)
GEMINI_TOP_K=40          # Top K sampling
GEMINI_TOP_P=0.95        # Top P sampling
GEMINI_MAX_TOKENS=4000   # Maximum response length
```

### Debug Mode
Enable/disable debug logging:
```bash
AI_DEBUG=false  # Disable debug logs for production
```

## Security Notes

- Never commit your `.env` file to version control
- Keep your API key secure and don't share it
- The `.env.example` file shows the format without real credentials
- Consider using different API keys for development vs production
- API keys can be restricted by IP address in Google Cloud Console

## Google AI Studio Features

- **Prompt testing**: Test prompts directly in Google AI Studio
- **API key management**: Create, delete, and restrict API keys
- **Usage monitoring**: Track your API usage and quotas
- **Model comparison**: Compare different Gemini models

## Support

If you encounter issues:
1. Check the console for detailed error messages
2. Verify your Google Cloud project has sufficient quota
3. Review the [Gemini API Documentation](https://ai.google.dev/docs)
4. Check the application logs for debugging information
5. Visit [Google AI Studio](https://makersuite.google.com/) for API key management

## Migration from Claude

If you're migrating from Claude:
1. The interface and features remain the same
2. Only the underlying AI model has changed
3. Gemini may provide different response styles
4. Rate limits and costs are different
5. All existing functionality is preserved