// alien-p2p.js - ALIEN P2P VIP - MANYAN KUDI - PoW 8888 - Keenatworld - Golden diamond 9 - Real
let alienVIPs = JSON.parse(localStorage.getItem('alien-vip-8888') || '[]');
let alienTx = JSON.parse(localStorage.getItem('alien-tx-8888') || '[]');

const ALIEN_DEFAULT_VIP = [
  {name:"Alien King 👽", avatar:"https://i.pravatar.cc/150?u=alienking", tier:"DIAMOND VIP", minTx:"$10,000 - $100,000", location:"Keenatworld Island - Zone 51", status:"ALIEN LIVE", balance:"$5M"},
  {name:"Golden diamond 9 👑", avatar:"https://i.pravatar.cc/150?u=golden9vip", tier:"GOLDEN VIP", minTx:"$5,000 - $50,000", location:"Abuja - VIP Lounge", status:"OWNER VIP", balance:"$2M"},
  {name:"VIP Whale 🐋", avatar:"https://i.pravatar.cc/150?u=whale", tier:"WHALE VIP", minTx:"$20,000 - $200,000", location:"Dubai - Burj Khalifa", status:"WHALE LIVE", balance:"$10M"},
  {name:"BRB Titan", avatar:"https://i.pravatar.cc/150?u=titan", tier:"TITAN VIP", minTx:"10,000 BRB+", location:"Lagos - Eko Atlantic", status:"TITAN LIVE", balance:"100K BRB"},
];

function initAlienVIP(){
  if(alienVIPs.length===0){
    alienVIPs = ALIEN_DEFAULT_VIP.map(v=>({...v, joined:Date.now()}));
    saveAlien();
  }
}
function saveAlien(){
  localStorage.setItem('alien-vip-8888', JSON.stringify(alienVIPs));
  localStorage.setItem('alien-tx-8888', JSON.stringify(alienTx));
}

async function sendAlienP2P({sender, recipient, amount, currency}){
  const amt = parseFloat(amount);
  if(amt < 5000 && currency==="USD") return {success:false, error:"Alien P2P VIP - Minimum $5,000 - Manyan kudi only - PoW 8888"};
  if(amt < 1000 && (currency==="BRB"||currency==="UGAS")) return {success:false, error:"Alien P2P VIP - Minimum 1,000 BRB/UGAS - Manyan kudi only"};
  // Real PoW 8888 for alien - Harder
  const lastHash = alienTx.length ? alienTx[alienTx.length-1].hash : 'ALIEN-8888';
  let proof=0, powHash='', start=Date.now();
  for(;;){
    const guess=`ALIEN-VIP:${lastHash}:${proof}:${sender}:${recipient}:${amt}:${Date.now()}`;
    powHash = await sha256Fire(guess);
    if(powHash.startsWith('88888')) break; // Harder - 5 8s for VIP
    proof++;
    if(proof%500===0) await new Promise(r=>setTimeout(r,0));
  }
  const elapsed = ((Date.now()-start)/1000).toFixed(2);
  const txHash = await sha256Fire(`ALIEN-${sender}-${recipient}-${amt}-${Date.now()}-VIP-8888`);
  const tx = {id:`ALIEN-${Math.random().toString(36).slice(2,7).toUpperCase()}`, sender, recipient, amount:amt, currency, hash:txHash, powHash, proof, elapsed, timestamp:Date.now(), status:"ALIEN SETTLED - VIP - MANYAN KUDI - PoW 88888", tier:"VIP"};
  alienTx.push(tx);
  saveAlien();
  return {success:true, tx, message:`👽✅ ALIEN P2P VIP SETTLED - MANYAN KUDI - ${sender} -> ${recipient} - ${amt} ${currency} - Hash ${powHash.slice(0,16)} - Proof ${proof} - ${elapsed}s - PoW 88888 - VIP - Manyan kudi only - Real`};
}

function renderAlienVIP(){
  const el = document.getElementById('alienVIPGrid');
  if(!el) return;
  let html='';
  alienVIPs.forEach(v=>{
    html+=`<div style="background:linear-gradient(135deg, rgba(139,92,246,.15), rgba(0,0,0,.5));border:1px solid rgba(139,92,246,.4);border-radius:12px;padding:12px;display:flex;gap:10px;align-items:center;box-shadow:0 0 20px rgba(139,92,246,.2)">
      <img src="${v.avatar}" style="width:60px;height:60px;border-radius:50%;border:2px solid #8b5cf6"><div style="flex:1"><div style="font-family:Cinzel,serif;font-size:11px;color:#c4b5fd;font-weight:800">${v.name} - ${v.tier} 👽</div><div style="font-family:JetBrains Mono,monospace;font-size:7px;color:#a78bfa">📍 ${v.location} - ${v.status}</div><div style="font-family:JetBrains Mono,monospace;font-size:7px;color:#22c55e">Min Tx: ${v.minTx} - ${v.balance}</div></div><button onclick="sendAlienTo('${v.name}')" style="font-size:8px;padding:6px 12px;background:rgba(139,92,246,.2);border:1px solid #8b5cf6;color:#c4b5fd;border-radius:8px">👽 SEND VIP</button>
    </div>`;
  });
  el.innerHTML = html;
}

function renderAlienHistory(){
  const el = document.getElementById('alienHistory');
  if(!el) return;
  let html='';
  alienTx.slice(-10).reverse().forEach(t=>{
    html+=`<div style="background:rgba(139,92,246,.08);border:1px solid rgba(139,92,246,.2);border-radius:6px;padding:6px;margin-bottom:4px;font-family:JetBrains Mono,monospace;font-size:7px"><span style="color:#8b5cf6">👽 VIP ${t.status}</span> - ${t.sender} -> ${t.recipient} - ${t.amount} ${t.currency} - ${new Date(t.timestamp).toLocaleTimeString()}<br><span style="color:#a78bfa">${t.hash.slice(0,16)}... - PoW ${t.powHash.slice(0,10)}... - ${t.elapsed}s</span></div>`;
  });
  el.innerHTML = html || '<div style="color:#8a7aa8;font-size:8px">No Alien VIP tx yet - Manyan kudi only - PoW 88888</div>';
}

function sendAlienTo(name){
  document.getElementById('alienRec').value=name;
  document.getElementById('alienSender').focus();
}

initAlienVIP();
setInterval(()=>{ if(document.getElementById('alienVIPGrid')){ renderAlienVIP(); renderAlienHistory(); } }, 3000);
console.log('👽 ALIEN P2P VIP LOADED - Manyan kudi - PoW 88888 - Keenatworld');
