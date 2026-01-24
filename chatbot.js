const form = document.getElementById("data_form");
const successMessage = document.getElementById("successMessage");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  successMessage.textContent =
    " Thanks! Your form was submitted successfully.";
  successMessage.style.color = "green";

  form.reset();
});
