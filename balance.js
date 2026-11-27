// balances.js - Display balances - Real - PoW 8888 - Keenatworld
function renderBalances() {
  const ledger = listLedger();
  let html = '<div style="font-family:Cinzel,serif;font-size:10px;color:#d4af37;margin-bottom:8px">🔥 REAL P2P BALANCES - INSTANT NGN/USD - PoW 8888 - KEENATWORLD</div>';
  Object.entries(ledger).forEach(([user, bals])=>{
    html+=`<div style="background:rgba(0,0,0,.4);border:1px solid rgba(212,175,55,.15);border-radius:8px;padding:8px;margin-bottom:6px"><b style="color:#f5d76e">${user}</b><br>`;
    Object.entries(bals).forEach(([cur, amt])=>{
      html+=`<span style="font-family:JetBrains Mono,monospace;font-size:8px;color:#c4b5e0;margin-right:8px">${cur}: ${amt.toFixed ? amt.toFixed(2) : amt}</span>`;
    });
    html+=`</div>`;
  });
  const el=document.getElementById('fireBalances');
  if(el) el.innerHTML=html;
}

function renderP2PHistory() {
  const txs = listP2PTx().slice(-20).reverse();
  let html = '<div style="font-family:Cinzel,serif;font-size:10px;color:#d4af37;margin-bottom:8px">📜 P2P HISTORY - LAST 20 - REAL PoW 8888</div>';
  txs.forEach(tx=>{
    html+=`<div style="background:rgba(0,0,0,.3);border:1px solid rgba(212,175,55,.1);border-radius:6px;padding:6px;margin-bottom:4px;font-family:JetBrains Mono,monospace;font-size:7px"><span style="color:#22c55e">${tx.status}</span> - ${tx.sender} -> ${tx.recipient} - ${tx.amount} ${tx.fromCurrency} -> ${tx.convertedAmount.toFixed(2)} ${tx.toCurrency} - Hash ${tx.hash.slice(0,12)}... - PoW ${tx.powHash.slice(0,8)}... - ${new Date(tx.timestamp).toLocaleTimeString()}<br><span style="color:#8a7aa8">${tx.note}</span></div>`;
  });
  const el=document.getElementById('fireHistory');
  if(el) el.innerHTML=html;
}

setInterval(()=>{ if(typeof listLedger!=='undefined'){ renderBalances(); renderP2PHistory(); } }, 2000);
