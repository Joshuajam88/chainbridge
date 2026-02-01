let realWalletActivated = false;

const activateBtn = document.getElementById("activateBtn");
const message = document.getElementById("message");
const realStatus = document.getElementById("realStatus");

activateBtn.addEventListener("click", () => {
  if (realWalletActivated) {
    message.textContent = "Wallet already activated.";
    return;
  }

  // Simulate activation request
  message.textContent =
    "Activation request submitted. Awaiting approval.";

  activateBtn.disabled = true;
  activateBtn.style.opacity = "0.6";

  // Simulated admin approval (demo)
  setTimeout(() => {
    realWalletActivated = true;
    realStatus.textContent = "Activated";
    realStatus.classList.remove("inactive");
    realStatus.classList.add("active");

    message.textContent =
      "Your ChainBridge wallet has been activated.";
  }, 4000);
});


