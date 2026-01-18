import prompt from "prompt-sync";
import dotenv from "dotenv";
dotenv.config();
const input = prompt();

console.log("checkpoint 1")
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
console.log("Current messages array:", messages);
console.log(API_CLOUDFARE_TOKEN

)





// MAIN APP 
(async()=>){
  console.log("program started")
  let info = "";

  while (info.toLowerCase()!=="exit") {
    info = input("Ask me anything about Codex academy: ");
    if (info.toLocaleLowerCase()=="exit") break;

    
    console.log("user typed:", info);
    
    

    const msg = {
      role: "user",
      content: info
    };

    messages.push(msg);
    messages.forEach(message => {
  console.log(`${message.role}: ${message.content}`);
});

try{
// call chatbot API//
    const result = await run(apiModel, messages);
    console.log(result.result.response);
  } catch(error){
  }
    console.error("API Error: error");
    console.log("\n--\n");//separator clearer to read//
}
  
  console.log("Data loaded successfully");
})();
  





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




