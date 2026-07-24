const { OpenAI } = require('openai');
const config = require('../config');

class OpenAIClient {
  constructor() {
    this.client = new OpenAI({
      apiKey: config.openai.apiKey,
    });
    this.model = config.openai.model;
    this.conversationHistory = [];
  }

  /**
   * Send a message to OpenAI and get a response
   * @param {string} userMessage - The user's message
   * @param {boolean} stream - Whether to stream the response
   * @returns {Promise<string>} - The assistant's response
   */
  async sendMessage(userMessage, stream = false) {
    try {
      // Add user message to history
      this.conversationHistory.push({
        role: 'user',
        content: userMessage,
      });

      const response = await this.client.chat.completions.create({
        model: this.model,
        messages: [
          {
            role: 'system',
            content: config.jarvis.systemPrompt,
          },
          ...this.conversationHistory,
        ],
        temperature: config.openai.temperature,
        max_tokens: config.openai.maxTokens,
        stream: stream,
      });

      if (stream) {
        return response; // Return the stream object
      } else {
        const assistantMessage = response.choices[0].message.content;
        
        // Add assistant response to history
        this.conversationHistory.push({
          role: 'assistant',
          content: assistantMessage,
        });

        return assistantMessage;
      }
    } catch (error) {
      console.error('OpenAI API Error:', error.message);
      throw new Error(`Failed to get response from OpenAI: ${error.message}`);
    }
  }

  /**
   * Stream a message response
   * @param {string} userMessage - The user's message
   * @param {Function} onChunk - Callback for each chunk
   * @returns {Promise<string>} - Full response
   */
  async streamMessage(userMessage, onChunk) {
    try {
      // Add user message to history
      this.conversationHistory.push({
        role: 'user',
        content: userMessage,
      });

      const stream = await this.client.chat.completions.create({
        model: this.model,
        messages: [
          {
            role: 'system',
            content: config.jarvis.systemPrompt,
          },
          ...this.conversationHistory,
        ],
        temperature: config.openai.temperature,
        max_tokens: config.openai.maxTokens,
        stream: true,
      });

      let fullMessage = '';

      for await (const chunk of stream) {
        const content = chunk.choices[0]?.delta?.content || '';
        if (content) {
          fullMessage += content;
          if (onChunk) {
            onChunk(content);
          }
        }
      }

      // Add assistant response to history
      this.conversationHistory.push({
        role: 'assistant',
        content: fullMessage,
      });

      return fullMessage;
    } catch (error) {
      console.error('OpenAI Streaming Error:', error.message);
      throw new Error(`Failed to stream response from OpenAI: ${error.message}`);
    }
  }

  /**
   * Get conversation history
   * @returns {Array} - Conversation history
   */
  getHistory() {
    return this.conversationHistory;
  }

  /**
   * Clear conversation history
   */
  clearHistory() {
    this.conversationHistory = [];
  }

  /**
   * Get the last N messages
   * @param {number} n - Number of messages to retrieve
   * @returns {Array} - Last N messages
   */
  getLastMessages(n = 10) {
    return this.conversationHistory.slice(-n);
  }

  /**
   * Set system prompt
   * @param {string} prompt - New system prompt
   */
  setSystemPrompt(prompt) {
    config.jarvis.systemPrompt = prompt;
  }
}

module.exports = OpenAIClient;