const readline = require('readline');
const Jarvis = require('./jarvis');
const config = require('../config');

// Initialize Jarvis
const jarvis = new Jarvis(config);

// Create readline interface
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

// Initialize Jarvis
jarvis.initialize();

// Function to prompt user
const promptUser = () => {
  rl.question('You: ', async (input) => {
    if (input.toLowerCase() === 'exit') {
      console.log('\n' + '='.repeat(60));
      console.log('Shutting down J.A.R.V.I.S. Thank you for using me.');
      console.log('='.repeat(60) + '\n');
      rl.close();
      process.exit(0);
    }

    try {
      console.log('\nJ.A.R.V.I.S: ');
      const response = await jarvis.execute(input);

      if (!config.app.streamResponses) {
        console.log(response);
      }

      console.log('\n');
    } catch (error) {
      console.error(`\nError: ${error.message}\n`);
    }

    // Prompt for next command
    promptUser();
  });
};

// Start the prompt loop
prompUser();

// Handle interruption (Ctrl+C)
process.on('SIGINT', () => {
  console.log('\n\n' + '='.repeat(60));
  console.log('J.A.R.V.I.S shutting down gracefully...');
  console.log('='.repeat(60) + '\n');
  rl.close();
  process.exit(0);
});