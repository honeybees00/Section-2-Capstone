
// =======================
// CHATBOT LOGIC
// =======================

const chatButton = document.getElementById("chatButton");
const chatInput = document.getElementById("chatInput");
const chatResponse = document.getElementById("chatResponse");

chatButton.addEventListener("click", async () => {
  const question = chatInput.value.trim();
  if (!question) return;

  chatResponse.textContent = "Ask me anything about codex Accademy";

  try {
    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question })
    });

    const data = await res.json();
    chatResponse.textContent =
      data.answer || "Thank you for your question";
  } catch (err) {
    console.error(err);
    chatResponse.textContent = "Error contacting the chatbot.";
  }

  chatInput.value = "";
});


// =======================
// SUPABASE LEAD FORM
// =======================

// 1️ Connect to Supabase
const supabaseUrl = "https://ugzptqatywysefonuqip.supabase.co";
const supabaseKey = "sb_publishable_lRYMGNg-YE9AHtKOHSgyZQ_Mg54pPEf"; 
const supabaseClient = supabase.createClient(supabaseUrl, supabaseKey);

// 2️ Grab form + message elements
const form = document.getElementById("dataForm");
const message = document.getElementById("formMessage");

// 3️ Listen for form submission
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  // 4️ Get input values
  const name = document.getElementById("userName").value;
  const email = document.getElementById("userEmail").value;

  // 5️ Insert into Supabase
  const { error } = await supabaseClient
    .from("leads")
    .insert([{ name, email }]);

  //  Handle response
  if (error) {
    console.error(error);
    message.textContent = "Oops! Something went wrong, try again.";
    message.style.color = "red";
  } else {
    message.textContent = " Thanks for contacting Codex Academy!";
    message.style.color = "green";
    form.reset();
  }
});
