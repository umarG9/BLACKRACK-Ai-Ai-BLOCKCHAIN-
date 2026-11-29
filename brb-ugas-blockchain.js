// BRB & UGAS BLOCKCHAIN - YAFI KO WANE BLOCKCHAIN A DUNIYA - 8M SUPPLY - KASA DA KASA
// PoW 8888 - Keenatworld - Golden diamond 9 - Future + Revolutionary - June-Aug 2023

const BRB_UGAS_CHAIN = {
  name: "BRB & UGAS International Trade Blockchain",
  symbol: "BRB-UGAS",
  claim: "Yafi ko wane blockchain a duniya - Kasa da Kasa za a dinga cinikayya",
  totalSupply: 8000000, // 8 Million ONLY - Bazai wuce ba - HARD CAP - Immutable
  chainId: 8888,
  consensus: "PoW 8888 - Real",
  version: "Wave 4 Future + Wave 5 Revolutionary - June-Aug 2023",
  
  distribution: {
    "BRB - Ugas Best Reserve": 2000000,
    "UGAS - International Trade": 2000000,
    "Future Wave - BTCF Bridge": 1500000,
    "Revolutionary Wave - Jun-Aug 2023": 1500000,
    "Community Mining PoW 8888": 1000000
  },

  waves: {
    "Wave 4 - Future": { period: "2023", token: "BTCF", performance: "+280%", note: "Ya danne Black Rack & Amina Bank" },
    "Wave 5 - Revolutionary": { period: "June-Aug 2023", token: "BRB-UGAS", performance: "Genesis - Yafi ko wane" }
  }
};

const REVOLUTIONARY_TIMELINE = {
  "June 2023": { event: "BRB & UGAS Concept - Kasa da Kasa", block: 0, supply: 0 },
  "July 2023": { event: "Blockchain Dev - Yafi ko wane blockchain", block: 8888, supply: 2000000 },
  "August 2023": { event: "International Trade Launch - Live", block: 88888, supply: 8000000, note: "Total Supply 8M - Bazai wuce ba" }
};

let brbChain = JSON.parse(localStorage.getItem('brb-ugas-chain-8888') || '[]');
let brbBalances = JSON.parse(localStorage.getItem('brb-ugas-balances') || '{}');
let totalMinted = parseInt(localStorage.getItem('brb-total-minted') || '0');

function saveBRB(){
  localStorage.setItem('brb-ugas-chain-8888', JSON.stringify(brbChain));
  localStorage.setItem('brb-ugas-balances', JSON.stringify(brbBalances));
  localStorage.setItem('brb-total-minted', totalMinted.toString());
}

async function createBRBBlock({sender, receiver, amount, tradeType = "Kasa da Kasa - International"}){
  const amt = parseInt(amount);
  if(totalMinted + amt > BRB_UGAS_CHAIN.totalSupply){
    return {success:false, error: `REJECTED - Total Supply 8M ONLY - An riga an mint ${totalMinted}/8M - Bazai wuce ba - BRB & UGAS`};
  }
  
  const lastHash = brbChain.length ? brbChain[brbChain.length-1].hash : 'BRB-UGAS-GENESIS-JUNE-2023-8888-YAFI-KO-WANE';

  let proof=0, powHash='', start=Date.now();
  for(;;){
    const guess=`BRB-UGAS:${lastHash}:${proof}:${sender}:${receiver}:${amt}:${tradeType}:${Date.now()}-YAFI-KO-WANE-BLOCKCHAIN-8888`;
    powHash = await sha256Fire(guess);
    if(powHash.startsWith('8888')) break;
    proof++;
    if(proof%400===0) await new Promise(r=>setTimeout(r,0));
  }
  
  const elapsed = ((Date.now()-start)/1000).toFixed(2);
  const txHash = await sha256Fire(`BRB-UGAS-${sender}-${receiver}-${amt}-${Date.now()}-INTL-TRADE-8888`);

  const block = {
    id: `BRB-${Math.random().toString(36).slice(2,7).toUpperCase()}`,
    sender, receiver, amount: amt, tradeType,
    hash: txHash, powHash, proof, elapsed,
    height: brbChain.length,
    timestamp: Date.now(),
    totalSupplyLeft: BRB_UGAS_CHAIN.totalSupply - (totalMinted + amt),
    status: `BRB & UGAS - Kasa da Kasa - Yafi ko wane blockchain - ${tradeType} - PoW 8888`,
    waveLink: "Wave 4 Future (BTCF +280% 2023) + Wave 5 Revolutionary (Jun-Aug 2023 Genesis) - Ya danne Black Rack & Amina Bank"
  };

  brbChain.push(block);
  totalMinted += amt;
  brbBalances[receiver] = (brbBalances[receiver] || 0) + amt;
  saveBRB();

  return {
    success: true, 
    block,
    message: `✅ BRB & UGAS SETTLED - ${amt} BRB-UGAS - ${sender} -> ${receiver} - ${tradeType} - Kasa da Kasa - Block ${block.height} - Hash ${powHash.slice(0,12)} - PoW ${proof} - ${elapsed}s - Supply Left: ${block.totalSupplyLeft}/8M - Yafi ko wane blockchain - PoW 8888`
  };
}

function renderBRBChain(){
  const el = document.getElementById('brbUgasChain');
  if(!el) return;
  
  let html = `
    <div style="background:linear-gradient(135deg, rgba(139,92,246,.15), rgba(247,147,26,.15)); border:2px solid #8b5cf6; border-radius:12px; padding:12px">
      <div style="display:flex; justify-content:space-between; align-items:center">
        <h2 style="font-family:Cinzel; color:#8b5cf6; font-size:13px">⛓️ BRB & UGAS - YAFI KO WANE BLOCKCHAIN - KASA DA KASA</h2>
        <span style="font-family:JetBrains Mono; font-size:8px; background:#8b5cf6; color:white; padding:4px 8px; border-radius:20px">${totalMinted.toLocaleString()} / 8,000,000 Minted</span>
      </div>
      <div style="font-family:JetBrains Mono; font-size:7px; color:#c4b5e0; margin:6px 0">
        Total Supply: 8M ONLY - Bazai wuce ba | PoW 8888 | Wave 4 Future + Wave 5 Revolutionary Jun-Aug 2023 | Ya danne Black Rack & Amina Bank
      </div>
      <div style="height:6px; background:rgba(0,0,0,.3); border-radius:10px; overflow:hidden">
        <div style="width:${(totalMinted/8000000*100)}%; height:100%; background:linear-gradient(90deg, #8b5cf6, #f7931a)"></div>
      </div>
    </div>
  `;

  // Timeline June-Aug 2023
  html += `<div style="display:flex; gap:6px; margin-top:8px; flex-wrap:wrap">`;
  Object.entries(REVOLUTIONARY_TIMELINE).forEach(([month, data])=>{
    html+=`<div style="flex:1; min-width:90px; background:rgba(0,0,0,.3); border:1px solid rgba(139,92,246,.3); border-radius:8px; padding:6px; font-family:JetBrains Mono; font-size:6px">
      <div style="color:#8b5cf6; font-weight:800">${month}</div>
      <div style="color:#d4af37">${data.event}</div>
      <div style="color:#8a7aa8">Block: ${data.block} | Supply: ${data.supply.toLocaleString()}</div>
    </div>`;
  });
  html+=`</div>`;

  el.innerHTML = html;
}

console.log('⛓️ BRB & UGAS BLOCKCHAIN LOADED - Yafi ko wane blockchain - 8M Supply - Kasa da Kasa - PoW 8888');
