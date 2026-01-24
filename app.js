
// =======================
// SUPABASE LEAD FORM
// =======================

// 1️ Connect to Supabase
const supabaseUrl = "https://wwtctwboxdubvuwdngec.supabase.co";
const supabaseKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Ind3dGN0d2JveGR1YnZ1d2RuZ2VjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQ5MDMyMTgsImV4cCI6MjA4MDQ3OTIxOH0.XuzdDje5ddNokmPSfJ1mgwvXNzap6rhCSBZRrsOdXJw";
const supabaseClient = supabase.createClient(supabaseUrl, supabaseKey);

// 2️ Grab form + message elements
const form = document.getElementById("dataForm");


// 3️ Listen for form submission
form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const statusMessage = document.getElementById("formMessage");

  // 4️ Get input values
  const name = document.getElementById("userName").value;
  const email = document.getElementById("userEmail").value;
  const message=document.getElementById("message").value;


  // 5️ Insert into Supabase
  const { error } = await supabaseClient
    .from("Leads")
    .insert([{ name, email,message}]);

  //  Handle response
  if (error) {
    console.error(error);
    statusMessage.textContent = "Oops! Something went wrong, try again.";
    statusMessage.style.color = "white";
  } else {
    statusMessage.textContent = " Thanks for contacting Codex Academy!";
    statusMessage.style.color = "white";
    form.reset();
  }
});
