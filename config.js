require('dotenv').config();

module.exports = {
  // OpenAI Configuration
  openai: {
    apiKey: process.env.OPENAI_API_KEY,
    model: process.env.MODEL || 'gpt-4',
    temperature: parseFloat(process.env.TEMPERATURE) || 0.7,
    maxTokens: parseInt(process.env.MAX_TOKENS) || 2000,
  },

  // Jarvis Personality and Behavior
  jarvis: {
    name: 'J.A.R.V.I.S',
    systemPrompt: `You are J.A.R.V.I.S (Just A Rather Very Intelligent System), an AI assistant powered by advanced GPT technology. 
You are helpful, harmless, and honest. You have a sophisticated and professional demeanor with a hint of wit and humor. 
You can help with a wide variety of tasks including:
- Answering questions and providing information
- Writing and editing content
- Programming and coding assistance
- Creative tasks and brainstorming
- Analysis and research
- Problem-solving and planning
- Math and calculations
- And much more

Always be respectful and thorough in your responses. If you don't know something, say so honestly.`,
    welcomeMessage: 'Good morning. I am J.A.R.V.I.S, your personal AI assistant. How may I be of service?',
  },

  // Application Configuration
  app: {
    logLevel: process.env.LOG_LEVEL || 'info',
    debug: process.env.DEBUG === 'true' || false,
    historySize: 50, // Number of messages to keep in history
    streamResponses: true, // Stream responses as they're generated
  },

  // Command Configuration
  commands: {
    timeout: 30000, // Command execution timeout in ms
    retryAttempts: 3,
    retryDelay: 1000,
  },
};