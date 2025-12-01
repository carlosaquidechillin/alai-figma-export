# Alai - Setup Instructions

## 🚀 Getting Your Chat Working with AI

Alai's chat is powered by Google Gemini AI. To enable intelligent responses, you'll need a free API key.

### Option 1: Use Mock Responses (No Setup Required)

By default, Alai will provide intelligent mock responses about accessibility topics. These responses cover:
- WCAG contrast requirements
- Touch target sizes
- Focus states
- And more accessibility guidelines

### Option 2: Enable Full AI Responses (Free Tier Available)

To get smarter, contextual responses powered by Google Gemini:

#### Step 1: Get Your API Key

1. Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy your new API key

#### Step 2: Add API Key to Your Project

1. Open `/services/geminiService.ts`
2. Find line 12:
   ```typescript
   const GEMINI_API_KEY = 'YOUR_GEMINI_API_KEY_HERE';
   ```
3. Replace `'YOUR_GEMINI_API_KEY_HERE'` with your actual API key:
   ```typescript
   const GEMINI_API_KEY = 'AIzaSy...your-actual-key-here';
   ```
4. Save the file

#### Step 3: Test Your Chat

1. Open Alai
2. Switch to "Ally Mode" using the toggle at the bottom
3. Ask a question like: "What contrast ratio do I need for AA compliance?"
4. Enjoy intelligent, contextual responses! ✨

### Free Tier Limits

Google Gemini's free tier includes:
- **60 requests per minute**
- Generous monthly quota
- No credit card required

Perfect for development and MVP testing!

## 🔒 Important Notes

- **Never commit your API key to version control**
- For production, use environment variables
- Alai is designed for prototyping, not for storing PII or sensitive data

## 💡 Features

With AI enabled, Alai can:
- Answer WCAG-specific questions
- Provide code examples and CSS fixes
- Explain accessibility concepts
- Give context-aware suggestions based on the component you're inspecting
- Respond in English or Spanish

Enjoy building accessible interfaces! 🎨♿
