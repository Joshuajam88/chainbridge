const form = document.getElementById("contactForm");
const successMsg = document.getElementById("successMsg");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  // Simulate sending message
  successMsg.textContent = "Your message has been sent successfully!";
  form.reset();

  // Clear success message after 4 seconds
  setTimeout(() => {
    successMsg.textContent = "";
  }, 4000);
});
