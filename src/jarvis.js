const OpenAIClient = require('./openai-client');
const config = require('../config');

class Jarvis {
  constructor(customConfig = {}) {
    this.config = { ...config, ...customConfig };
    this.client = new OpenAIClient();
    this.commandHistory = [];
    this.isProcessing = false;
  }

  /**
   * Initialize Jarvis
   */
  initialize() {
    console.log('\n' + '='.repeat(60));
    console.log(`🤖 ${this.config.jarvis.name} INITIALIZED`);
    console.log('='.repeat(60));
    console.log(this.config.jarvis.welcomeMessage);
    console.log('\nType your commands (type "exit" to quit, "clear" to clear history)\n');
  }

  /**
   * Execute a user command
   * @param {string} input - User input
   * @param {boolean} stream - Whether to stream the response
   * @returns {Promise<string>} - Response from Jarvis
   */
  async execute(input, stream = true) {
    if (this.isProcessing) {
      return 'J.A.R.V.I.S is already processing a command. Please wait.';
    }

    if (!input || input.trim().length === 0) {
      return 'Please provide a command.';
    }

    this.isProcessing = true;
    const trimmedInput = input.trim();

    try {
      // Handle special commands
      if (trimmedInput.toLowerCase() === 'clear') {
        this.clearHistory();
        return 'Conversation history cleared.';
      }

      if (trimmedInput.toLowerCase() === 'history') {
        return this.getHistorySummary();
      }

      if (trimmedInput.toLowerCase() === 'help') {
        return this.getHelpText();
      }

      // Add to command history
      this.commandHistory.push({
        timestamp: new Date(),
        command: trimmedInput,
        status: 'executing',
      });

      // Get response from OpenAI
      let response;
      if (stream && this.config.app.streamResponses) {
        response = await this.client.streamMessage(trimmedInput, (chunk) => {
          process.stdout.write(chunk);
        });
        console.log(); // New line after streaming
      } else {
        response = await this.client.sendMessage(trimmedInput, false);
      }

      // Update command history status
      this.commandHistory[this.commandHistory.length - 1].status = 'completed';

      return response;
    } catch (error) {
      // Update command history with error
      if (this.commandHistory.length > 0) {
        this.commandHistory[this.commandHistory.length - 1].status = 'error';
        this.commandHistory[this.commandHistory.length - 1].error = error.message;
      }

      console.error(`Error: ${error.message}`);
      return `I encountered an error: ${error.message}`;
    } finally {
      this.isProcessing = false;
    }
  }

  /**
   * Get conversation history
   * @returns {Array} - Conversation history
   */
  getHistory() {
    return this.client.getHistory();
  }

  /**
   * Get summary of command history
   * @returns {string} - Summary text
   */
  getHistorySummary() {
    if (this.commandHistory.length === 0) {
      return 'No commands executed yet.';
    }

    let summary = `\n📋 Command History (${this.commandHistory.length} commands):\n`;
    summary += '-'.repeat(60) + '\n';

    this.commandHistory.slice(-10).forEach((cmd, index) => {
      const time = cmd.timestamp.toLocaleTimeString();
      const status = cmd.status === 'completed' ? '✓' : cmd.status === 'error' ? '✗' : '⏳';
      summary += `${status} [${time}] ${cmd.command.substring(0, 50)}${cmd.command.length > 50 ? '...' : ''}\n`;
    });

    return summary;
  }

  /**
   * Get help text
   * @returns {string} - Help information
   */
  getHelpText() {
    return `
╔════════════════════════════════════════════════════════════╗
║                   J.A.R.V.I.S - HELP                      ║
╚════════════════════════════════════════════════════════════╝

AVAILABLE COMMANDS:
• Type any natural language command or question
• "clear"   - Clear conversation history
• "history" - Show recent command history
• "help"    - Display this help message
• "exit"    - Exit J.A.R.V.I.S

EXAMPLES:
✓ "What's the weather like?"
✓ "Write a poem about cats"
✓ "Explain quantum computing"
✓ "Generate Python code for a calculator"
✓ "Summarize this text: [your text]"
✓ "What are the top 5 programming languages?"

J.A.R.V.I.S can help with:
• Answering questions
• Writing and editing
• Coding assistance
• Creative tasks
• Analysis and research
• Problem-solving
• And much more!

Type "exit" to quit the application.
`;
  }

  /**
   * Clear conversation history
   */
  clearHistory() {
    this.client.clearHistory();
  }

  /**
   * Get last N messages from history
   * @param {number} n - Number of messages
   * @returns {Array} - Last N messages
   */
  getLastMessages(n = 10) {
    return this.client.getLastMessages(n);
  }

  /**
   * Get status
   * @returns {Object} - Current status
   */
  getStatus() {
    return {
      name: this.config.jarvis.name,
      isProcessing: this.isProcessing,
      commandsExecuted: this.commandHistory.length,
      conversationLength: this.client.getHistory().length,
      model: this.config.openai.model,
    };
  }
}

module.exports = Jarvis;