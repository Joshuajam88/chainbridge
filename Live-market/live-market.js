const coins = [
  "btcusdt","ethusdt","bnbusdt","solusdt",
  "xrpusdt","dogeusdt","adausdt","maticusdt"
];

const marketList = document.getElementById("marketList");
const chartContainer = document.getElementById("chart");

let chart, candleSeries, socket;
let currentSymbol = "btcusdt";

/* ---------------- CHART INIT ---------------- */
function initChart() {
  chart = LightweightCharts.createChart(chartContainer, {
    layout: {
      background: { color: "#020617" },
      textColor: "#ffffff"
    },
    grid: {
      vertLines: { color: "#1e293b" },
      horzLines: { color: "#1e293b" }
    },
    timeScale: {
      timeVisible: true,
      secondsVisible: false
    }
  });

  candleSeries = chart.addCandlestickSeries();

  resizeChart();
  window.addEventListener("resize", resizeChart);
}

function resizeChart() {
  chart.resize(
    chartContainer.clientWidth,
    chartContainer.clientHeight
  );
}

/* ---------------- MARKET LIST ---------------- */
coins.forEach(symbol => {
  const div = document.createElement("div");
  div.className = "market-item";
  div.innerText = symbol.toUpperCase();
  div.onclick = () => loadSymbol(symbol);
  marketList.appendChild(div);
});

/* ---------------- LOAD SYMBOL ---------------- */
async function loadSymbol(symbol) {
  currentSymbol = symbol;

  if (socket) socket.close();
  candleSeries.setData([]);

  // 1️⃣ LOAD HISTORICAL DATA
  const res = await fetch(
    `https://api.binance.com/api/v3/klines?symbol=${symbol.toUpperCase()}&interval=1m&limit=200`
  );
  const data = await res.json();

  const candles = data.map(d => ({
    time: d[0] / 1000,
    open: parseFloat(d[1]),
    high: parseFloat(d[2]),
    low: parseFloat(d[3]),
    close: parseFloat(d[4])
  }));

  candleSeries.setData(candles);

  // 2️⃣ LIVE WEBSOCKET
  socket = new WebSocket(
    `wss://stream.binance.com:9443/ws/${symbol}@kline_1m`
  );

  socket.onmessage = e => {
    const k = JSON.parse(e.data).k;

    candleSeries.update({
      time: k.t / 1000,
      open: parseFloat(k.o),
      high: parseFloat(k.h),
      low: parseFloat(k.l),
      close: parseFloat(k.c)
    });
  };
}

/* ---------------- BUY / SELL ---------------- */
function buy() {
  alert(`BUY ${currentSymbol.toUpperCase()} (Demo)`);
}

function sell() {
  alert(`SELL ${currentSymbol.toUpperCase()} (Demo)`);
}

/* ---------------- INIT ---------------- */
initChart();
loadSymbol(currentSymbol);
