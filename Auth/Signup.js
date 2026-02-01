document.getElementById("signupForm").addEventListener("submit", async function (e) {
    e.preventDefault();

    let email = document.getElementById("email").value;
    let pw = document.getElementById("password").value;
    let cpw = document.getElementById("confirmPassword").value;

    if (pw !== cpw) {
        alert("Passwords do not match!");
        return;
    }

    // Send to backend signup
    const res = await fetch("http://localhost:3000/api/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password: pw })
    });

    const data = await res.json();

    if (data.error) {
        alert(data.error);
    } else {
        alert("Signup successful!");
        window.location.href = "login.html";
    }
});


