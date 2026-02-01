router.get("/admin/users", async (req, res) => {
    const users = await User.find();
    res.json(users);
});


if (localStorage.getItem("isAdmin") !== "true") {
  alert("Unauthorized access");
  window.location.href = "admin-login.html";
}


// Demo data (later from MongoDB)
let requests = [
  {
    id: 1,
    username: "Joshua",
    email: "joshua@email.com",
    status: "pending"
  },
  {
    id: 2,
    username: "Daniel",
    email: "daniel@email.com",
    status: "pending"
  }
];

const table = document.getElementById("requestTable");

function renderTable() {
  table.innerHTML = "";

  requests.forEach(user => {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${user.username}</td>
      <td>${user.email}</td>
      <td class="${user.status === "active" ? "status-active" : "status-pending"}">
        ${user.status}
      </td>
      <td>
        ${
          user.status === "pending"
            ? `<button class="approve" onclick="approve(${user.id})">Approve</button>
               <button class="reject" onclick="reject(${user.id})">Reject</button>`
            : "—"
        }
      </td>
    `;

    table.appendChild(row);
  });
}

function approve(id) {
  const user = requests.find(u => u.id === id);
  user.status = "active";
  alert(`Wallet activated for ${user.username}`);
  renderTable();
}

function reject(id) {
  requests = requests.filter(u => u.id !== id);
  alert("Request rejected");
  renderTable();
}

renderTable();

function approve(id) {
  const user = requests.find(u => u.id === id);
  user.status = "active";

  localStorage.setItem("fundingStatus", "approved");
  localStorage.setItem("walletActive", "true");

  alert(`Wallet activated for ${user.username}`);
  renderTable();
}

