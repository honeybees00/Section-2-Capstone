import prompt from "prompt-sync";
import dotenv from "dotenv";
dotenv.config();
const input = prompt();


// ENV VARIABLES
const apiAccount = process.env.API_ClOUDFARE_Account_id;
const apiToken = process.env.API_CLOUDFARE_TOKEN;
const apiModel = process.env.API_ClOUDFARE_API_Model;
console.log (apiAccount);
console.log(apiModel);
console.log(apiToken);
// AI SYSTEM MESSAGE needs to decline non codex questions//
let messages = [
  {
    role: "system",
    content: `You are an AI agent answer all question on codex academy, decline to anwswer questions that dont apply to codex`


    
  }
];

// MAIN APP 

  console.log("program started")
  let info = "";

  while (info!=="exit") {
    info = input("Ask me anything about Codex academy: ");

    
    console.log("user typed:", info);
    

    const msg = {
      role: "user",
      content: info
    };

    messages.push(msg);

    const result = await run(apiModel, messages);
    console.log(result.result.response);
  }




// API FUNCTION
async function run(model, msg) {
  const response = await fetch(
    `https://api.cloudflare.com/client/v4/accounts/${apiAccount}/ai/run/${model}`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiToken}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({messages: msg})
    }
  );

  const result = await response.json();
  return result;
  
  

}


