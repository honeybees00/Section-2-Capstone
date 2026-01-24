// 1️ Connect to Supabase
const supabaseUrl = https//ugzptqatywysefonuqip.supabase.co

const supabaseKey = ugzptqatywysefonuqip;
const supabase = supabase.createClient(supabaseUrl, supabaseKey);

// 2️ Grab the form and message elements from the page
const form = document.getElementById("data_form");
const message = document.getElementById("leads");

// 3️ Listen for form submission e=any
form.addEventListener(submit, async (e) => {
  e.preventDefault(); // Stop page from refreshing

  // 4️ Get user input values
  const name = document.getElementById(userName).value;
  const email = document.getElementById(userEmail).value;

  // 5️ Send the data to Supabase (API request)
  const { data, error } = await supabase
    .from(leads)
    .insert([{ name, email }]); // Insert new row into "leads" table

  // 6️ Handle response
  if (error) {
    console.error(error); // Log any error to the console
    message.textContent = "Oops! Something went wrong, try again."; // Show friendly error
  } else {
    message.textContent = "Thanks for contacting Codex Academy!"; // Friendly success message
    form.reset(); // Clear the form so user can submit again
  }
});
