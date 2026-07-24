# Quick Start Guide for J.A.R.V.I.S

## 1. Install Dependencies

```bash
npm install
```

## 2. Get Your OpenAI API Key

1. Go to [OpenAI Platform](https://platform.openai.com)
2. Sign up or log in
3. Navigate to API keys section
4. Create a new secret key
5. Copy the key (you won't see it again!)

## 3. Configure Environment

Create a `.env` file in the root directory:

```bash
cp .env.example .env
```

Then edit `.env` and paste your OpenAI API key:

```env
OPENAI_API_KEY=sk-your-key-here
MODEL=gpt-4
TEMPERATURE=0.7
MAX_TOKENS=2000
```

## 4. Start J.A.R.V.I.S

```bash
npm start
```

You should see:

```
============================================================
🤖 J.A.R.V.I.S INITIALIZED
============================================================
Good morning. I am J.A.R.V.I.S, your personal AI assistant. How may I be of service?

Type your commands (type "exit" to quit, "clear" to clear history)

You: 
```

## 5. Start Using

Type any command you want:

```
You: Hello! What can you do?
J.A.R.V.I.S: I'm J.A.R.V.I.S, your AI assistant. I can help you with...

You: Write me a funny poem about programming
J.A.R.V.I.S: Here's a poem for you...

You: help
```

## Special Commands

- **help** - Display available commands
- **history** - Show recent command history
- **clear** - Clear conversation history
- **exit** - Quit J.A.R.V.I.S

## Troubleshooting

### "Invalid API Key" Error
- Check that your API key is correctly copied to `.env`
- Make sure you have billing enabled on your OpenAI account
- Try creating a new API key

### "Cannot find module 'openai'"
```bash
npm install
```

### "OPENAI_API_KEY is not defined"
- Ensure `.env` file exists in the root directory
- Check that `OPENAI_API_KEY=` is set with your actual key
- Restart the application

## Next Steps

- Customize the system prompt in `config.js`
- Add more advanced features
- Integrate with external APIs
- Build a web interface

Enjoy using J.A.R.V.I.S! 🤖
