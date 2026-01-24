const form = document.getElementById("data_form");
const successMessage = document.getElementById("successMessage");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  successMessage.textContent =
    " Thanks! Your form was submitted successfully.";
  successMessage.style.color = "green";

  form.reset();
});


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

