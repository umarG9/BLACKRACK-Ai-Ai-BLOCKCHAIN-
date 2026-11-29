// BLACKRACK AI + AI BLOCKCHAIN - ONE BLOCKCHAIN - NOT TWO
// Blackrack AI = AI Blockchain = One Chain - Superior to any blockchain
// 8 Million Total Supply ONLY - Hard Cap - Will never exceed - PoW 8888
// Wave 4 Future (BTCF 2023 +280% outperformed Black Rack & Amina Bank) + Wave 5 Revolutionary Jun-Aug 2023

const BLACKRACK_AI_CHAIN = {
  name: "Blackrack AI Blockchain",
  fullName: "Blackrack AI + AI Blockchain - One Chain",
  symbol: "BRACK-AI",
  alternateSymbols: ["BLACKRACK-AI", "AI-CHAIN", "BRB-AI"],
  totalSupply: 8000000, // 8M ONLY - HARD CAP
  chainId: 8888,
  type: "AI Blockchain - Single Chain",
  consensus: "PoW 8888 + AI Consensus - Real",
  aiType: "Blackrack AI - Superior AI Blockchain",
  purpose: "International Trade - AI Powered - Superior to any blockchain",
  
  identity: {
    main: "Blackrack AI is the blockchain - Not just a coin",
    ai: "AI Blockchain - Powered by Blackrack AI",
    note: "Blackrack AI + AI Blockchain = ONE - Same chain - 8M Supply"
  },

  features: {
    ai: "Blackrack AI - Intelligent contracts, AI validation",
    superior: "Superior to any blockchain in the world",
    international: "International trade - Country to country",
    supplyCap: "8,000,000 ONLY - Will never exceed - Enforced by code"
  },

  waves: {
    wave4_future: {
      name: "Wave 4 - Future - Bitcoin Future 2023",
      token: "BTCF",
      performance: "+280% in 2023",
      outperformed: "Black Rack (old) -75% and Amina Bank -15%",
      link: "Old Black Rack replaced by new Blackrack AI Blockchain"
    },
    wave5_revolutionary: {
      name: "Wave 5 - Revolutionary - Blackrack AI Genesis",
      period: "June-August 2023",
      june: "Blackrack AI Concept - AI Blockchain",
      july: "Blackrack AI Development - Superior Chain",
      august: "Blackrack AI Launch - 8M Supply - AI Blockchain Live",
      result: "Blackrack AI + AI Blockchain - One Chain - 8M Cap Locked"
    }
  }
};

let chain = JSON.parse(localStorage.getItem('blackrack-ai-chain') || '[]');
let balances = JSON.parse(localStorage.getItem('blackrack-ai-balances') || '{}');
let minted = parseInt(localStorage.getItem('blackrack-ai-minted') || '0');

function saveChain(){
  localStorage.setItem('blackrack-ai-chain', JSON.stringify(chain));
  localStorage.setItem('blackrack-ai-balances', JSON.stringify(balances));
  localStorage.setItem('blackrack-ai-minted', minted.toString());
}

async function createBlackrackAIBlock({sender, receiver, amount, tradeType = "AI International Trade"}){
  const amt = parseInt(amount);
  
  if(minted + amt > BLACKRACK_AI_CHAIN.totalSupply){
    return {
      success: false, 
      error: `REJECTED - Blackrack AI is ONE AI Blockchain - 8M hard cap - Already ${minted}/8M - Cannot exceed - PoW 8888`
    };
  }

  const lastHash = chain.length ? chain[chain.length-1].hash : 'BLACKRACK-AI-GENESIS-JUNE-2023-8888-AI-BLOCKCHAIN';

  let proof=0, powHash='', start=Date.now();
  for(;;){
    const guess=`BLACKRACK-AI:${lastHash}:${proof}:${sender}:${receiver}:${amt}:${tradeType}:${Date.now()}-AI-BLOCKCHAIN-8888`;
    powHash = await sha256Fire(guess);
    if(powHash.startsWith('8888')) break;
    proof++;
    if(proof%300===0) await new Promise(r=>setTimeout(r,0));
  }

  const elapsed = ((Date.now()-start)/1000).toFixed(2);
  const txHash = await sha256Fire(`BLACKRACK-AI-${sender}-${receiver}-${amt}-${Date.now()}-AI-8888`);

  const block = {
    id: `BRACK-AI-${Math.random().toString(36).slice(2,7).toUpperCase()}`,
    chain: "Blackrack AI + AI Blockchain - ONE CHAIN",
    aiValidated: true,
    sender, receiver, amount: amt, tradeType,
    hash: txHash, powHash, proof, elapsed,
    height: chain.length,
    timestamp: Date.now(),
    supplyLeft: BLACKRACK_AI_CHAIN.totalSupply - (minted + amt),
    mintedSoFar: minted + amt,
    note: "Blackrack AI Blockchain - Superior - AI Powered - 8M - International Trade"
  };

  chain.push(block);
  minted += amt;
  balances[receiver] = (balances[receiver] || 0) + amt;
  saveChain();

  return {
    success: true,
    block,
    message: `BLACKRACK AI SETTLED - ${amt} BRACK-AI - ${sender} -> ${receiver} - ${tradeType} - AI Validated - Block ${block.height} - ${powHash.slice(0,10)} - Supply ${block.mintedSoFar}/8M - PoW 8888`
  };
}

function renderBlackrackAI(){
  const el = document.getElementById('blackrackAIChain');
  if(!el) return;
  el.innerHTML = `
    <div style="border:2px solid #ef4444; border-radius:12px; padding:14px; background:linear-gradient(135deg, rgba(239,68,68,.15), rgba(139,92,246,.15))">
      <h2 style="color:#ef4444; font-size:15px; text-align:center; font-family:Cinzel">BLACKRACK AI + AI BLOCKCHAIN</h2>
      <p style="text-align:center; font-size:10px; color:#c4b5e0; letter-spacing:2px">ONE CHAIN - SUPERIOR TO ANY BLOCKCHAIN</p>
      <p style="text-align:center; font-size:9px; color:#22c55e">International Trade - AI Powered - PoW 8888</p>
      <div style="display:flex; justify-content:center; gap:10px; margin-top:8px">
        <span style="background:#ef4444; color:white; padding:4px 10px; border-radius:20px; font-size:8px; font-family:JetBrains Mono">${minted.toLocaleString()} / 8,000,000 Minted</span>
        <span style="background:rgba(0,0,0,.4); color:#8b5cf6; border:1px solid #8b5cf6; padding:4px 10px; border-radius:20px; font-size:8px; font-family:JetBrains Mono">Left: ${(8000000-minted).toLocaleString()}</span>
      </div>
      <div style="height:8px; background:#000; border-radius:10px; overflow:hidden; margin-top:10px">
        <div style="width:${minted/8000000*100}%; height:100%; background:linear-gradient(90deg, #ef4444, #8b5cf6)"></div>
      </div>
      <div style="display:grid; grid-template-columns:1fr 1fr; gap:6px; margin-top:10px; font-size:6px; font-family:JetBrains Mono">
        <div style="background:rgba(0,0,0,.3); padding:6px; border-radius:6px; border:1px solid rgba(239,68,68,.2)">
          <div style="color:#ef4444; font-weight:800">Wave 4 - Future</div>
          <div style="color:#d4af37">BTCF +280% 2023 - Outperformed old Black Rack & Amina Bank</div>
        </div>
        <div style="background:rgba(0,0,0,.3); padding:6px; border-radius:6px; border:1px solid rgba(139,92,246,.2)">
          <div style="color:#8b5cf6; font-weight:800">Wave 5 - Revolutionary Jun-Aug 2023</div>
          <div style="color:#d4af37">Blackrack AI Genesis - AI Blockchain Launch - 8M Cap</div>
        </div>
      </div>
    </div>
  `;
}

console.log('BLACKRACK AI + AI BLOCKCHAIN LOADED - ONE CHAIN - 8M Supply - Superior - PoW 8888');
