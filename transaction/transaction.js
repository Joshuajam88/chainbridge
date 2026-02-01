const transactions = [
  {
    date: "2026-01-22",
    type: "deposit",
    asset: "USDT",
    amount: "500",
    account: "real",
    status: "pending"
  },
  {
    date: "2026-01-22",
    type: "buy",
    asset: "BTC",
    amount: "0.015",
    account: "demo",
    status: "success"
  },
  {
    date: "2026-01-21",
    type: "sell",
    asset: "ETH",
    amount: "1.2",
    account: "real",
    status: "success"
  }
];

const table = document.getElementById("transactionTable");
const accountFilter = document.getElementById("accountType");
const typeFilter = document.getElementById("transactionType");

function renderTransactions() {
  table.innerHTML = "";

  const filtered = transactions.filter(tx => {
    return (
      (accountFilter.value === "all" || tx.account === accountFilter.value) &&
      (typeFilter.value === "all" || tx.type === typeFilter.value)
    );
  });

  filtered.forEach(tx => {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${tx.date}</td>
      <td>${tx.type.toUpperCase()}</td>
      <td>${tx.asset}</td>
      <td>${tx.amount}</td>
      <td>${tx.account.toUpperCase()}</td>
      <td class="status-${tx.status}">${tx.status}</td>
    `;

    table.appendChild(row);
  });
}

accountFilter.addEventListener("change", renderTransactions);
typeFilter.addEventListener("change", renderTransactions);

renderTransactions();

transactions.push({
  date: new Date().toISOString().split("T")[0],
  type: "buy",
  asset: "BTC",
  amount: "0.01",
  account: "real",
  status: "success"
});
