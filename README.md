# J.A.R.V.I.S - AI Assistant

J.A.R.V.I.S (Just A Rather Very Intelligent System) is an AI-powered assistant that does anything you tell it to do. It uses OpenAI's GPT API to understand and execute your commands.

## Features

- 🤖 Natural language processing with GPT-4
- 🎯 Command execution and task automation
- 💬 Conversational interface
- 🔧 Extensible plugin system
- 📝 Command history and logging
- ⚡ Real-time response streaming

## Installation

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- OpenAI API key

### Setup

1. Clone the repository:
```bash
git clone https://github.com/b75271412-gif/J.A.R.V.I.S.git
cd J.A.R.V.I.S
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the root directory:
```env
OPENAI_API_KEY=your_api_key_here
MODEL=gpt-4
```

## Usage

### Start the Jarvis App

```bash
npm start
```

### Interactive Mode

Once running, type your commands naturally:

```
You: What's the weather like?
J.A.R.V.I.S: I'll check that for you...

You: Tell me a joke
J.A.R.V.I.S: Why did the AI go to school? To improve its learning model!

You: Create a summary of this text: [your text]
J.A.R.V.I.S: [Summary provided]
```

### Command Examples

- "Search for information about..."
- "Write a poem about..."
- "Calculate..."
- "Explain how..."
- "Generate code for..."
- "Answer the question..."

## Configuration

Edit `config.js` to customize:
- Model parameters (temperature, max tokens)
- System behavior and personality
- Plugin settings
- Logging preferences

## Project Structure

```
J.A.R.V.I.S/
├── src/
│   ├── main.js           # Entry point
│   ├── jarvis.js         # Core Jarvis class
│   ├── openai-client.js  # OpenAI API wrapper
│   ├── commands/         # Command handlers
│   └── utils/            # Utility functions
├── config.js             # Configuration
├── .env.example          # Environment variables template
├── package.json
└── README.md
```

## API Reference

### Jarvis Class

```javascript
const jarvis = new Jarvis(config);

// Send a command
await jarvis.execute(userInput);

// Get conversation history
jarvis.getHistory();

// Clear history
jarvis.clearHistory();
```

## Environment Variables

- `OPENAI_API_KEY` - Your OpenAI API key (required)
- `MODEL` - GPT model to use (default: gpt-4)
- `TEMPERATURE` - Response creativity (0-1, default: 0.7)
- `MAX_TOKENS` - Maximum response length (default: 2000)

## License

MIT

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.