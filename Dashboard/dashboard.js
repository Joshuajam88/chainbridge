const sidebar = document.getElementById("sidebar");
const overlay = document.getElementById("overlay");

function toggleSidebar() {
  sidebar.classList.toggle("show");
  overlay.classList.toggle("show");
}

function closeSidebar() {
  sidebar.classList.remove("show");
  overlay.classList.remove("show");
}

document.getElementById("fundForm").addEventListener("submit", e => {
  e.preventDefault();

  localStorage.setItem("fundingStatus", "pending");

  alert("Funding submitted. Await admin verification.");
  window.location.href = "dashboard.html";
});
