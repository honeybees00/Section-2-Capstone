import prompt from "prompt-sync";
import dotenv from "dotenv";
dotenv.config();

const input = prompt();

//  ENV VARIABLES
const apiAccount = process.env.API_ClOUDFARE_Account_id;
const apiToken = process.env.API_CLOUDFARE_TOKEN;
const apiModel = process.env.API_ClOUDFARE_API_Model;

console.log(apiAccount);
console.log(apiModel);
console.log(apiToken);
// MESSAGE
document.getElementById("chatBtn").addEventListener("click", () => {
  const input = document.getElementById("chatInput").value;
  const response = document.getElementById("chatResponse");

  response.textContent = "Ask me about Codex Academy!";
});

let messages = [
  {
    role: "system",
    content: `You are an AI agent. Answer all questions about Codex Academy. Decline questions that do not apply to Codex.`
  }
];

console.log("Current messages array:", messages);

// MAIN APP
(async () => {
  console.log("Program started. Type 'exit' to quit.\n");

  let info = "";

  while (info.toLowerCase()!== "exit") {
    info = input("Ask me anything about Codex Academy: ");

    if (info.toLowerCase() === "exit") break;

    console.log("User typed:", info);

    const msg = {
      role: "user",
      content: info
    };

    messages.push(msg);

    //  Step 3: Data trans
    messages.forEach(message => {
      console.log(`${message.role}: ${message.content}`);
    });

    try {
      const result = await run(apiModel, messages);
      console.log(result.result.response);
    } catch (error) {
      console
    }

    console.log("\n---\n"); // separator
  }

  console.log("Chatbot session ended. Data loaded successfully ");
})();

//  API FUNCTION
async function run(model, msg) {
  const response = await fetch(
    `https://api.cloudflare.com/client/v4/accounts/${apiAccount}/ai/run/${model}`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiToken}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ messages: msg })
    }
  );

  const result = await response.json();
  return result;
}







