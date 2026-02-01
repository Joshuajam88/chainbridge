// PARTICLE BACKGROUND
const canvas = document.getElementById("particle-canvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];

class Particle {
  constructor() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.size = Math.random() * 3 + 1;
    this.speedX = Math.random() * 1 - 0.5;
    this.speedY = Math.random() * 1 - 0.5;
  }

  update() {
    this.x += this.speedX;
    this.y += this.speedY;

    if (this.x > canvas.width) this.x = 0;
    if (this.x < 0) this.x = canvas.width;
    if (this.y > canvas.height) this.y = 0;
    if (this.y < 0) this.y = canvas.height;
  }

  draw() {
    ctx.fillStyle = "rgba(255,255,255,0.6)";
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
  }
}

function initParticles() {
  particles = [];
  for (let i = 0; i < 120; i++) {
    particles.push(new Particle());
  }
}
initParticles();

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => {
    p.update();
    p.draw();
  });
  requestAnimationFrame(animate);
}
animate();

window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  initParticles();
});

// SCROLL ANIMATIONS
const animatedElements = document.querySelectorAll(
  ".fade-in, .step, .card, .price-card, .testimony, .faq-box"
);

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
    }
  });
}, { threshold: 0.2 });

animatedElements.forEach(el => observer.observe(el));

// LIVE CRYPTO
// const cryptoGrid = document.getElementById("cryptoGrid");

// const coins = ["bitcoin", "ethereum", "binancecoin", "solana", "tether"];

// async function loadCryptoPrices() {
//   try {
//     const response = await fetch(
//       `https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&ids=${coins.join(",")}&price_change_percentage=24h`
//     );

//     const data = await response.json();

//     cryptoGrid.innerHTML = "";

//     data.forEach(coin => {
//       const changeClass =
//         coin.price_change_percentage_24h >= 0 ? "up" : "down";

//       cryptoGrid.innerHTML += `
//         <div class="crypto-card">
//           <h3>${coin.name} (${coin.symbol.toUpperCase()})</h3>
//           <p>$${coin.current_price.toLocaleString()}</p>
//           <p class="${changeClass}">
//             ${coin.price_change_percentage_24h.toFixed(2)}% (24h)
//           </p>
//         </div>
//       `;
//     });

//   } catch (error) {
//     cryptoGrid.innerHTML = "<p>Unable to load crypto prices.</p>";
//     console.error(error);
//   }
// }

// // Initial load
// loadCryptoPrices();

// // Auto-refresh every 15 seconds
// setInterval(loadCryptoPrices, 15000);


const cryptoGrid = document.getElementById("cryptoGrid");
const searchCoin = document.getElementById("searchCoin");

let allCoins = [];

// LOAD MANY CRYPTOCURRENCIES
async function loadMarket() {
  const res = await fetch(
    "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=50&page=1&price_change_percentage=24h"
  );

  allCoins = await res.json();
  displayCoins(allCoins);
}

function displayCoins(coins) {
  cryptoGrid.innerHTML = "";

  coins.forEach(coin => {
    const changeClass =
      coin.price_change_percentage_24h >= 0 ? "up" : "down";

    cryptoGrid.innerHTML += `
      <div class="crypto-card" onclick="openTrade('${coin.symbol.toUpperCase()}USDT', '${coin.name}')">
        <h3>${coin.name} (${coin.symbol.toUpperCase()})</h3>
        <p>$${coin.current_price.toLocaleString()}</p>
        <p class="${changeClass}">
          ${coin.price_change_percentage_24h.toFixed(2)}%
        </p>
      </div>
    `;
  });
}

// SEARCH
searchCoin.addEventListener("input", () => {
  const value = searchCoin.value.toLowerCase();
  const filtered = allCoins.filter(c =>
    c.name.toLowerCase().includes(value)
  );
  displayCoins(filtered);
});

// AUTO REFRESH
setInterval(loadMarket, 20000);
loadMarket();

// =====================
// LIVE TRADE VIEW
// =====================
function openTrade(symbol, name) {
  document.getElementById("tradeModal").style.display = "flex";
  document.getElementById("tradeTitle").innerText = `${name} Live Market`;

  document.getElementById("tradingview_chart").innerHTML = "";

  new TradingView.widget({
    container_id: "tradingview_chart",
    autosize: true,
    symbol: `BINANCE:${symbol}`,
    interval: "15",
    timezone: "Etc/UTC",
    theme: "dark",
    style: "1",
    locale: "en",
    enable_publishing: false,
    allow_symbol_change: true,
    hide_side_toolbar: false
  });
}

function closeTrade() {
  document.getElementById("tradeModal").style.display = "none";
}

// TRADING VIEW
function openTrade(symbol, name) {
  const modal = document.getElementById("tradeModal");
  modal.style.display = "flex";

  document.getElementById("tradeTitle").innerText =
    `${name} Live Market`;

  const chart = document.getElementById("tradingview_chart");
  chart.innerHTML = "";

  setTimeout(() => {
    new TradingView.widget({
      container_id: "tradingview_chart",
      autosize: true,
      symbol: `BINANCE:${symbol}`,
      interval: "15",
      timezone: "Etc/UTC",
      theme: "dark",
      style: "1",
      locale: "en",
      enable_publishing: false,
      allow_symbol_change: true,
      hide_side_toolbar: false
    });
  }, 300); // WAIT for modal to render
}

// DEMO AND REAL ACCOUNT INTEGRATION
let currentSymbol = "BTCUSDT";
let currentAccount = "demo";
let demoBalance = 10000;
let realBalance = 0;


async function placeTrade(type) {
  const amount = Number(document.getElementById("amount").value);
  const stopLoss = Number(document.getElementById("stopLoss").value);
  const takeProfit = Number(document.getElementById("takeProfit").value);

  if (!amount || amount <= 0) {
    alert("Enter valid amount");
    return;
  }

  if (amount > demoBalance) {
    alert("Insufficient demo balance");
    return;
  }

  demoBalance -= amount;
  updateBalance();

  const entryPrice = await getLivePrice(currentSymbol);

  activeTrade = {
    type,
    entryPrice,
    stopLoss,
    takeProfit,
    amount
  };

  logTrade(`OPEN ${type.toUpperCase()} @ $${entryPrice}`);

  monitorTrade();
}

async function getLivePrice(symbol) {
  const res = await fetch(
    `https://api.binance.com/api/v3/ticker/price?symbol=${symbol}`
  );
  const data = await res.json();
  return Number(data.price);
}

function monitorTrade() {
  if (!activeTrade) return;

  const interval = setInterval(async () => {
    const price = await getLivePrice(currentSymbol);

    if (
      activeTrade.type === "buy" &&
      (price <= activeTrade.stopLoss || price >= activeTrade.takeProfit)
    ) {
      closeTrade(price);
      clearInterval(interval);
    }

    if (
      activeTrade.type === "sell" &&
      (price >= activeTrade.stopLoss || price <= activeTrade.takeProfit)
    ) {
      closeTrade(price);
      clearInterval(interval);
    }
  }, 3000);
}

function closeTrade(exitPrice) {
  const { entryPrice, amount, type } = activeTrade;

  let profit =
    type === "buy"
      ? (exitPrice - entryPrice) / entryPrice * amount
      : (entryPrice - exitPrice) / entryPrice * amount;

  demoBalance += amount + profit;
  updateBalance();

  logTrade(
    `CLOSE @ $${exitPrice} | P/L: $${profit.toFixed(2)}`
  );

  activeTrade = null;
}

function updateBalance() {
  document.getElementById("balance").innerText =
    `$${demoBalance.toFixed(2)}`;
}

function logTrade(text) {
  const log = document.getElementById("tradeLog");
  log.innerHTML =
    `<p>${new Date().toLocaleTimeString()} — ${text}</p>` +
    log.innerHTML;
}


// function setAccount(type) {
//   currentAccount = type;

//   document.getElementById("demoBtn").classList.remove("active");
//   document.getElementById("realBtn").classList.remove("active");

//   if (type === "demo") {
//     document.getElementById("demoBtn").classList.add("active");
//     document.getElementById("balance").innerText =
//       `$${demoBalance.toLocaleString()}`;
//   } else {
//     document.getElementById("realBtn").classList.add("active");
//     document.getElementById("balance").innerText =
//       "Locked (Fund account)";
//   }
// }

// function placeTrade(type) {
//   const amount = Number(document.getElementById("amount").value);

//   if (!amount || amount <= 0) {
//     alert("Enter valid amount");
//     return;
//   }

//   if (currentAccount === "real") {
//     alert("Real trading not enabled yet.");
//     return;
//   }

//   if (amount > demoBalance) {
//     alert("Insufficient demo balance");
//     return;
//   }

//   demoBalance -= amount;
//   document.getElementById("balance").innerText =
//     `$${demoBalance.toLocaleString()}`;

//   const log = document.getElementById("tradeLog");
//   const time = new Date().toLocaleTimeString();

//   log.innerHTML =
//     `<p>${time} - ${type.toUpperCase()} $${amount} on ${currentSymbol}</p>` +
//     log.innerHTML;
// }

// OPEN TRADE
function openTrade(symbol, name) {
  currentSymbol = symbol;

  document.getElementById("tradeModal").style.display = "flex";
  document.getElementById("tradeTitle").innerText =
    `${name} (${symbol})`;

  document.getElementById("tradingview_chart").innerHTML = "";

  setTimeout(() => {
    new TradingView.widget({
      container_id: "tradingview_chart",
      symbol: `BINANCE:${symbol}`,
      interval: "15",
      autosize: true,
      theme: "dark"
    });
  }, 300);
  
  if (currentAccount === "real" && !realWalletActivated) {
  alert("Real wallet not activated yet.");
  return;
}
}
