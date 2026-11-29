// future-wave.js - BITCOIN FUTURE WAVE - 2023 PORTFOLIO - YA DANNE BLACK RACK DA AMINA BANK - PoW 8888 - Keenatworld - Golden diamond 9
let futureWaveTx = JSON.parse(localStorage.getItem('future-wave-tx-8888') || '[]');
let futureBalances = JSON.parse(localStorage.getItem('future-balances-8888') || '{"BTCF":100,"BRACK":100,"AMINA":100}');

const FUTURE_TOKENS = {
  BTCF: {name:"Bitcoin Future", symbol:"BTCF", color:"#f7931a", desc:"Bitcoin Future 2023 - Wave gaba - Ya danne duka - Portfolio 2023 +280% - Future Crypto - PoW 8888", price:380, change:"+280%", icon:"🚀"},
  BRACK: {name:"Black Rack", symbol:"BRACK", color:"#ef4444", desc:"Black Rack Coin - 2023 - Ya fadi -75% - An danne shi - PoW 8888", price:25, change:"-75%", icon:"📉"},
  AMINA: {name:"Amina Bank", symbol:"AMINA", color:"#3b82f6", desc:"Amina Bank Token - 2023 - Stable -15% - An danne - PoW 8888", price:85, change:"-15%", icon:"🏦"}
};

const PORTFOLIO_2023_HISTORY = {
  months: ['Jan 23','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec 23'],
  BTCF: [100,115,135,128,155,180,210,195,240,280,320,380],
  BRACK: [100,105,95,85,70,60,55,45,40,35,30,25],
  AMINA: [100,102,108,105,110,108,105,100,95,90,88,85]
};

function saveFuture(){
  localStorage.setItem('future-wave-tx-8888', JSON.stringify(futureWaveTx));
  localStorage.setItem('future-balances-8888', JSON.stringify(futureBalances));
}

async function sendFutureWave({sender, fromCoin, toCoin, amount}){
  const amt = parseFloat(amount);
  if(!FUTURE_TOKENS[fromCoin] || !FUTURE_TOKENS[toCoin]) return {success:false, error:"Coin not found - BTCF, BRACK, AMINA only - Future Wave"};
  if(fromCoin===toCoin) return {success:false, error:"Cannot swap same coin - Future Wave"};
  
  // Real PoW 8888 for future wave - Showcase BTCF dominance
  const lastHash = futureWaveTx.length ? futureWaveTx[futureWaveTx.length-1].hash : 'FUTURE-2023-8888';
  let proof=0, powHash='', start=Date.now();
  for(;;){
    const guess=`FUTURE-WAVE:${lastHash}:${proof}:${sender}:${fromCoin}:${toCoin}:${amt}:${Date.now()}-BTCF-DANNE-8888`;
    powHash = await sha256Fire(guess);
    if(powHash.startsWith('8888')) break;
    proof++;
    if(proof%400===0) await new Promise(r=>setTimeout(r,0));
  }
  const elapsed = ((Date.now()-start)/1000).toFixed(2);
  const txHash = await sha256Fire(`FUTURE-${sender}-${fromCoin}-${toCoin}-${amt}-${Date.now()}-2023-BTCF-8888`);
  
  // Conversion rate based on 2023 performance - BTCF is king
  const fromPrice = FUTURE_TOKENS[fromCoin].price;
  const toPrice = FUTURE_TOKENS[toCoin].price;
  const converted = (amt * fromPrice / toPrice).toFixed(4);
  
  const tx = {
    id:`FUT-${Math.random().toString(36).slice(2,7).toUpperCase()}`,
    sender, fromCoin, toCoin, amount:amt, converted, fromPrice, toPrice,
    hash:txHash, powHash, proof, elapsed,
    timestamp:Date.now(),
    status:`FUTURE WAVE SETTLED - ${fromCoin}->${toCoin} - BTCF Ya danne ${fromCoin} & ${toCoin} - 2023 Portfolio - PoW 8888`,
    note: fromCoin==='BTCF' ? `BTCF Dominance - Ya danne ${toCoin} - Future wave gaba` : `${fromCoin} swapped to ${toCoin} - BTCF still king 2023`
  };
  futureWaveTx.push(tx);
  saveFuture();
  
  let dominanceMsg = "";
  if(toCoin==='BTCF') dominanceMsg = `🚀 SMART MOVE - Ka koma BTCF - 2023 Winner +280% - Ya danne Black Rack & Amina Bank`;
  else if(fromCoin==='BTCF') dominanceMsg = `⚠️ Ka bar BTCF - Winner - Ya danne duka 2023`;
  else dominanceMsg = `Both ${fromCoin} & ${toCoin} an danne su da BTCF a 2023 - BTCF +280% vs ${fromCoin} ${FUTURE_TOKENS[fromCoin].change}`;
  
  return {success:true, tx, dominanceMsg, message:`✅ FUTURE WAVE SETTLED - ${sender} - ${amt} ${fromCoin} ($${fromPrice}) -> ${converted} ${toCoin} ($${toPrice}) - Hash ${powHash.slice(0,12)} - Proof ${proof} - ${elapsed}s - ${dominanceMsg} - PoW 8888 - 2023 Portfolio`};
}

function renderFutureWave(){
  const balEl = document.getElementById('futureBalances');
  if(balEl){
    let html = `<div style="display:flex;gap:8px;flex-wrap:wrap">`;
    Object.keys(FUTURE_TOKENS).forEach(k=>{
      const t = FUTURE_TOKENS[k];
      html+=`<div style="background:rgba(0,0,0,.4);border:1px solid ${t.color};border-radius:10px;padding:10px;min-width:140px;flex:1">
        <div style="font-family:Cinzel,serif;font-size:11px;color:${t.color};font-weight:800">${t.icon} ${t.name} ${t.symbol}</div>
        <div style="font-family:JetBrains Mono,monospace;font-size:10px;color:#f5d76e">Price: $${t.price} - ${t.change}</div>
        <div style="font-family:JetBrains Mono,monospace;font-size:7px;color:#c4b5e0">${t.desc}</div>
        <div style="font-family:JetBrains Mono,monospace;font-size:7px;color:#8a7aa8;margin-top:4px">2023: Jan $100 -> Dec $${t.price}</div>
      </div>`;
    });
    html+=`</div><div style="margin-top:8px;font-family:JetBrains Mono,monospace;font-size:8px;color:#22c55e;text-align:center">🏆 WINNER 2023: BTCF +280% - Ya danne BLACK RACK -75% da AMINA BANK -15% - Future Wave Gaba - PoW 8888</div>`;
    balEl.innerHTML = html;
  }
  
  const histEl = document.getElementById('futureHistory');
  if(histEl){
    let html='';
    futureWaveTx.slice(-15).reverse().forEach(t=>{
      html+=`<div style="background:${t.toCoin==='BTCF'?'rgba(247,147,26,.1)':'rgba(0,0,0,.2)'};border:1px solid ${t.toCoin==='BTCF'?'#f7931a':'rgba(212,175,55,.15)'};border-radius:6px;padding:6px;margin-bottom:4px;font-family:JetBrains Mono,monospace;font-size:7px">
        <span style="color:${FUTURE_TOKENS[t.fromCoin].color}">${t.fromCoin} ${t.amount}</span> -> <span style="color:${FUTURE_TOKENS[t.toCoin].color}">${t.toCoin} ${t.converted}</span> - ${t.sender} - ${new Date(t.timestamp).toLocaleTimeString()}<br>
        <span style="color:#8a7aa8">${t.status.slice(0,80)}...</span><br>
        <span style="color:#d4af37">${t.hash.slice(0,12)}... - PoW ${t.powHash.slice(0,10)} - ${t.elapsed}s</span>
      </div>`;
    });
    histEl.innerHTML = html || '<div style="color:#8a7aa8;font-size:8px">No Future Wave tx yet - 2023 Portfolio - BTCF Ya danne duka - PoW 8888</div>';
  }
}

setInterval(()=>{ if(document.getElementById('futureBalances')) renderFutureWave(); }, 3000);
console.log('🌊 FUTURE WAVE LOADED - Bitcoin Future - 2023 Portfolio - Ya danne Black Rack & Amina Bank - PoW 8888 - Keenatworld');
