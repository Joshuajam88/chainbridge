// Load saved settings
document.getElementById("username").value = localStorage.getItem("username") || "";
document.getElementById("email").value = localStorage.getItem("email") || "";

document.getElementById("walletStatus").innerText =
  localStorage.getItem("walletActive") === "true" ? "Active" : "Inactive";

document.getElementById("accountMode").value =
  localStorage.getItem("accountMode") || "demo";

document.getElementById("emailNotif").checked =
  localStorage.getItem("emailNotif") === "true";

document.getElementById("tradeNotif").checked =
  localStorage.getItem("tradeNotif") === "true";

// Profile
function saveProfile() {
  localStorage.setItem("username", document.getElementById("username").value);
  localStorage.setItem("email", document.getElementById("email").value);
  alert("Profile updated");
}

// Security
function changePassword() {
  const pass = document.getElementById("password").value;
  const confirm = document.getElementById("confirmPassword").value;

  if (pass !== confirm) {
    alert("Passwords do not match");
    return;
  }

  alert("Password updated successfully");
}

// Wallet
function requestActivation() {
  localStorage.setItem("walletRequest", "pending");
  alert("Wallet activation request submitted");
}

// Mode
function switchMode() {
  localStorage.setItem("accountMode", document.getElementById("accountMode").value);
  alert("Trading mode updated");
}

// Notifications
function saveNotifications() {
  localStorage.setItem("emailNotif", document.getElementById("emailNotif").checked);
  localStorage.setItem("tradeNotif", document.getElementById("tradeNotif").checked);
  alert("Notification preferences saved");
}
