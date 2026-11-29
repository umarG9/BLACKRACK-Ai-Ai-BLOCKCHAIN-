// WAVE 4 - BITCOIN FUTURE CRYPTO - 2023 PORTFOLIO - Ya danne Black Rack & Amina Bank & BRB
// PoW 8888 - Real - Keenatworld - Golden diamond 9

const FUTURE_WAVE_TOKENS = {
  BTCF: {
    name: "Bitcoin Future",
    symbol: "BTCF",
    logo: "₿F",
    color: "#f7931a",
    price_2023_start: 100,
    price_2023_end: 380,
    gain: "+280%",
    rank: 1,
    desc: "Bitcoin Future - Gaba yake - 2023 Portfolio - Ya danne ko wani coin - Best of Century"
  },
  BRACK: {
    name: "Black Rack",
    symbol: "BRACK",
    logo: "B",
    color: "#ef4444",
    price_2023_start: 100,
    price_2023_end: 25,
    gain: "-75%",
    rank: 99,
    desc: "Black Rack - Ya fadi a 2023"
  },
  AMINA: {
    name: "Amina Bank",
    symbol: "AMINA",
    logo: "A",
    color: "#3b82f6",
    price_2023_start: 100,
    price_2023_end: 85,
    gain: "-15%",
    rank: 50,
    desc: "Amina Bank - Stable amma ya kasa lashe BTCF"
  },
  BRB: {
    name: "UGAS BRB Best of Century",
    symbol: "BRB",
    logo: "B",
    color: "#8b5cf6",
    price_2023_start: 100,
    price_2023_end: 40,
    gain: "-60%",
    rank: 80,
    desc: "UGAS BRB - Best of Century claim - Amma BTCF ya danne shi 2023"
  }
};

// Portfolio function - Nuna BTCF ya danne duka
function get2023PortfolioComparison() {
  return {
    winner: "BTCF",
    message: "BITCOIN FUTURE 2023 YA DANNE BLACK RACK, AMINA BANK, da BRB - BEST OF CENTURY'S - PoW 8888 REAL",
    performance: [
      { month: "Jan-Dec 2023", BTCF: 380, BRACK: 25, AMINA: 85, BRB: 40 }
    ]
  };
}

// Add to main wave selector
function addFutureWaveToUI() {
  const waveContainer = document.getElementById('wave-container');
  const html = `
    <div class="wave-card future-wave active-gaba">
      <h2>🚀 WAVE 4 - FUTURE - BITCOIN FUTURE - 2023</h2>
      <p><b>Portfolio 2023: BTCF ya danne Black Rack & Amina Bank & BRB</b></p>
      <div class="token-list">
        <div class="token BTCF">BTCF +280% - BEST</div>
        <div class="token BRACK">BLACK RACK -75%</div>
        <div class="token AMINA">AMINA BANK -15%</div>
        <div class="token BRB">BRB UGAS -60%</div>
      </div>
      <button onclick="tradeBTCF()">Trade BTCF Now - Real - Instant</button>
    </div>
  `;
  waveContainer.innerHTML += html;
    }
