// Hide Cloudfare credentials in secret-variables
import {
  API_ClOUDFARE_Account_id,
  API_CLOUDFARE_TOKEN,
   API_ClOUDFARE_API_Model,
} from "./secretvariables.js";
const cloudfare_account = API_ClOUDFARE_Account_id; 
const cloudfare_token = API_CLOUDFARE_TOKEN;
const cloudfare_model = API_ClOUDFARE_API_Model;
// Added RULE to the content to stop the AI from answering non-codex questions
let messages = [
  {
    role: "system",
    content: `You are a Codex Academy Assistant
    Only answer questions about:
        1. Full-stack development, intensive coding bootcamps, and real-world projects.
        2. Classes that the students may take; Web fundamentals, Backend architecture, and AI integration.
        3. Enrollment requirements.
        RULE: If the user asks a question that is NOT about CodeX Academy or coding related questions, nicely refuse to answer and ask them to ask only about Coding education or CodeX Academy .
        `,
  },
];
//Handle chatbot form
async function handleChatbot(e) {
  e.preventDefault();
  //Get DOM elements
  let info = document.getElementById("chatbotInput").value;
  //Save user info in a JS object
  const msg = {
    role: "user",
    content: info,
  };
  //Push user input to messages
  messages.push(msg);
  // await result from run() function
  const result = await run(cloudfare_model, messages);
  console.log(result.result.response);
  //Stores api result to variable called api response
  const apiResponse = result.result.response;
  //Get output div to use .innerHTML
  document.getElementById("output").innerHTML =
    `
      <p><strong>You:</strong> ${info}</p>
      <p><strong>Bot:</strong> ${apiResponse}</p>
    `;
  // // Clear the input and save to history
  // info.value = "";
  // Add result to messages so the AI remembers the conversation - with "assistant" role???
  messages.push({ role: "assistant", content: result });
}
async function run(model, input) {
  // 1. Define the Proxy URL - to be able to use in the browser
  const proxy = "https://corsproxy.io/?";
  const url = `https://api.cloudflare.com/client/v4/accounts/${cloudfare_account}/ai/run/${model}`
  //needed  prroxy send response browser helps render response thru frontend//
  const response = await fetch(proxy + encodeURIComponent(url), {
      method: "POST",
      headers: {
        Authorization: `Bearer ${cloudfare_token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ messages: input }),
    },
  );
  const result = await response.json();
  console.log(result);
  return result;
}
//Eventlistener to chatbot form
document
  .getElementById("chatbotForm")
  .addEventListener("submit", handleChatbot);


