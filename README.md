# Section-2-Capstone
section 2 capstone project

# Codex Academy Chatbot

## Product Brief
This project is a Node.js command-line chatbot that answers questions about Codex Academy. It uses the Cloudflare AI API to provide responses, and it is designed to **decline any questions not related to Codex Academy**. The goal is to demonstrate API usage, data transformation, and safe output in a simple chatbot interface.


## Links
- Repository: [https://github.com/yourusername/codex-chatbot](https://github.com/yourusername/codex-chatbot)
- Live site: N/A (Node CLI application)

## Architecture Overview
- `chatbot.js`: Main Node.js file
  - Imports `prompt-sync` and `dotenv`
  - Reads environment variables for API account, token, and model
  - Stores all messages in an array
  - Uses `forEach` to loop over messages and print them (data transformation)
  - Sends messages to Cloudflare AI API using `fetch`
  - Outputs AI responses safely to the console
- `.env`: Contains API credentials (never committed)
- Data flow:
  1. User types a message → stored in `messages` array  
  2. Chat history sent to Cloudflare AI API → AI response received  
  3. Messages printed to console with `forEach` → step 3 satisfied

## Notes
- **API keys**: Stored in `.env`, never committed
- **AI usage**: Chatbot only answers Codex-related questions
- **Node.js**: Uses async/await inside an async IIFE
- **Dependencies**: `prompt-sync` and `dotenv`
-**Form-label to use the bootstrap class.
info page will be linked to products

