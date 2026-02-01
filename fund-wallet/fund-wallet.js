document.getElementById("fundForm").addEventListener("submit", e => {
  e.preventDefault();

  localStorage.setItem("fundingStatus", "pending");

  alert("Funding submitted. Await admin verification.");
  window.location.href = "dashboard.html";
});
