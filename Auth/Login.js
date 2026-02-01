document.getElementById("loginForm").addEventListener("submit", async function (e) {
    e.preventDefault();

    let email = document.getElementById("email").value;
    let pw = document.getElementById("password").value;

    const res = await fetch("http://localhost:3000/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password: pw })
    });

    const data = await res.json();

    if (data.error) {
        alert(data.error);
    } else {
        localStorage.setItem("token", data.token);
        alert("Login successful!");
        window.location.href = "../dashboard/dashboard.html";
    }
});
