document.getElementById("adminForm").addEventListener("submit", e => {
  e.preventDefault();

  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  // DEMO admin credentials
  if (email === "admin@chainbridge.com" && password === "admin123") {
    localStorage.setItem("isAdmin", "true");
    window.location.href = "admin-dashboard.html";
  } else {
    alert("Invalid admin credentials");
  }
});
