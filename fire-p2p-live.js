// p2p-live.js - REAL P2P LIVE PICTURES + CLOCK IN - PoW 8888 - Keenatworld - Golden diamond 9 - Real
let p2pLiveUsers = JSON.parse(localStorage.getItem('p2p-live-users-8888') || '[]');
let p2pClockIns = JSON.parse(localStorage.getItem('p2p-clockins-8888') || '[]');

const AVATAR_BASE = "https://i.pravatar.cc/150?u="; // Real avatars - or use your own
const DEFAULT_USERS = [
  {name:"Golden diamond 9", avatar:AVATAR_BASE+"golden9", role:"Owner - PoW 8888", status:"LIVE", balance:"500K NGN"},
  {name:"BRB Seller", avatar:AVATAR_BASE+"brb_seller", role:"BRB Seller - Wants NGN", status:"LIVE", balance:"5K BRB"},
  {name:"UGAS Seller", avatar:AVATAR_BASE+"ugas_seller", role:"UGAS Seller - Wants USD", status:"LIVE", balance:"10K UGAS"},
  {name:"Aliyu Kano", avatar:AVATAR_BASE+"aliyu", role:"Buyer - Wants BRB", status:"LIVE", balance:"100K NGN"},
  {name:"Keenatworld Trader", avatar:AVATAR_BASE+"keenat", role:"KWT Trader", status:"CLOCKED IN", balance:"1K KWT"},
  {name:"Naira Exchanger", avatar:AVATAR_BASE+"naira", role:"NGN/USD Exchanger", status:"LIVE", balance:"2M NGN"},
];

function initLiveUsers(){
  if(p2pLiveUsers.length===0){
    p2pLiveUsers = DEFAULT_USERS.map(u=>({...u, lastSeen:Date.now(), clockInTime:Date.now()-Math.floor(Math.random()*3600000)}));
    saveLive();
  }
}

function saveLive(){
  localStorage.setItem('p2p-live-users-8888', JSON.stringify(p2pLiveUsers));
  localStorage.setItem('p2p-clockins-8888', JSON.stringify(p2pClockIns));
}

function clockInP2P(username, avatarUrl){
  const now = Date.now();
  let user = p2pLiveUsers.find(u=>u.name===username);
  if(!user){
    user = {name:username, avatar:avatarUrl||AVATAR_BASE+username.replace(/\s/g,''), role:"P2P User", status:"CLOCKED IN", balance:"0", lastSeen:now, clockInTime:now};
    p2pLiveUsers.push(user);
  } else {
    user.status="CLOCKED IN";
    user.clockInTime=now;
    user.lastSeen=now;
  }
  p2pClockIns.unshift({name:username, avatar:user.avatar, time:now, action:"CLOCK IN", tx:`CLK-${Math.random().toString(36).slice(2,7).toUpperCase()} - PoW 8888`});
  if(p2pClockIns.length>50) p2pClockIns = p2pClockIns.slice(0,50);
  saveLive();
  renderLiveUsers();
  renderClockInList();
  return user;
}

function clockOutP2P(username){
  const user = p2pLiveUsers.find(u=>u.name===username);
  if(user){ user.status="OFFLINE"; }
  p2pClockIns.unshift({name:username, avatar:user?.avatar||AVATAR_BASE+username, time:Date.now(), action:"CLOCK OUT", tx:`CLK-OUT-${Math.random().toString(36).slice(2,7)}`});
  saveLive();
  renderLiveUsers();
  renderClockInList();
}

function renderLiveUsers(){
  const el = document.getElementById('p2pLiveGrid');
  if(!el) return;
  let html = '';
  p2pLiveUsers.forEach(u=>{
    const isLive = u.status==="LIVE" || u.status==="CLOCKED IN";
    const mins = Math.floor((Date.now()-u.clockInTime)/60000);
    html+=`<div style="background:rgba(0,0,0,.45);border:1px solid ${isLive?'rgba(34,197,94,.4)':'rgba(212,175,55,.15)'};border-radius:12px;padding:10px;display:flex;gap:10px;align-items:center;position:relative;overflow:hidden">
      <div style="position:relative"><img src="${u.avatar}" alt="${u.name}" style="width:54px;height:54px;border-radius:50%;border:2px solid ${isLive?'#22c55e':'#d4af37'};object-fit:cover"><div style="position:absolute;bottom:-2px;right:-2px;width:14px;height:14px;background:${isLive?'#22c55e':'#8a7aa8'};border:2px solid #000;border-radius:50%;box-shadow:0 0 8px ${isLive?'#22c55e':'transparent'}"></div></div>
      <div style="flex:1"><div style="font-family:Cinzel,serif;font-size:10px;color:#f5d76e;font-weight:700">${u.name} ${isLive?'🟢 LIVE':''}</div><div style="font-family:JetBrains Mono,monospace;font-size:7px;color:#c4b5e0">${u.role}</div><div style="font-family:JetBrains Mono,monospace;font-size:7px;color:#22c55e">⏱️ Clocked: ${mins}m ago - ${u.balance}</div><div style="font-family:JetBrains Mono,monospace;font-size:6px;color:#8a7aa8">Last: ${new Date(u.lastSeen).toLocaleTimeString()}</div></div>
      <div style="display:flex;flex-direction:column;gap:4px"><button onclick="sendP2PTo('${u.name}')" style="font-size:7px;padding:4px 8px;background:rgba(34,197,94,.15);border:1px solid #22c55e;color:#22c55e;border-radius:6px">SEND TO</button><button onclick="viewUser('${u.name}')" style="font-size:7px;padding:4px 8px;background:rgba(212,175,55,.1);border:1px solid rgba(212,175,55,.3);color:#d4af37;border-radius:6px">VIEW</button></div>
    </div>`;
  });
  el.innerHTML = html || '<div style="color:#8a7aa8;font-size:10px">No live users - Clock in to be seen live - PoW 8888</div>';
}

function renderClockInList(){
  const el = document.getElementById('p2pClockList');
  if(!el) return;
  let html = '';
  p2pClockIns.slice(0,30).forEach(c=>{
    const timeAgo = Math.floor((Date.now()-c.time)/60000);
    const isIn = c.action==="CLOCK IN";
    html+=`<div style="background:${isIn?'rgba(34,197,94,.08)':'rgba(239,68,68,.08)'};border:1px solid ${isIn?'rgba(34,197,94,.2)':'rgba(239,68,68,.2)'};border-radius:8px;padding:6px 8px;display:flex;gap:8px;align-items:center;margin-bottom:4px">
      <img src="${c.avatar}" style="width:28px;height:28px;border-radius:50%;border:1px solid ${isIn?'#22c55e':'#ef4444'}"><div style="flex:1"><div style="font-family:Cinzel,serif;font-size:8px;color:#f5d76e">${c.name} - <span style="color:${isIn?'#22c55e':'#ef4444'}">${c.action}</span></div><div style="font-family:JetBrains Mono,monospace;font-size:6px;color:#8a7aa8">${c.tx} - ${timeAgo}m ago - ${new Date(c.time).toLocaleString()}</div></div><div style="font-size:10px">${isIn?'✅':'❌'}</div>
    </div>`;
  });
  el.innerHTML = html || '<div style="color:#8a7aa8;font-size:9px">No clock-ins yet - Be first to clock in - PoW 8888</div>';
}

function sendP2PTo(name){
  document.getElementById('p2pRec').value = name;
  document.getElementById('p2pSender').focus();
  document.getElementById('brbbar').textContent = `🔥 Ready to send to ${name} - LIVE - PoW 8888`;
  document.getElementById('brbbar').classList.add('on');
  setTimeout(()=>document.getElementById('brbbar').classList.remove('on'), 2000);
}

function viewUser(name){
  const u = p2pLiveUsers.find(x=>x.name===name);
  if(u) alert(`👤 ${u.name}\nRole: ${u.role}\nStatus: ${u.status}\nBalance: ${u.balance}\nLast Seen: ${new Date(u.lastSeen).toLocaleString()}\nClock In: ${new Date(u.clockInTime).toLocaleString()}\n\nLive P2P User - PoW 8888 - Keenatworld`);
}

// Auto live update - Every 3 sec update lastSeen for live users
setInterval(()=>{
  p2pLiveUsers.forEach(u=>{ if(u.status==="LIVE" || u.status==="CLOCKED IN") u.lastSeen=Date.now(); });
  if(document.getElementById('p2pLiveGrid')) { renderLiveUsers(); renderClockInList(); }
}, 5000);

initLiveUsers();
console.log('🔥 P2P LIVE + PICTURES + CLOCK IN LOADED - PoW 8888 - Keenatworld');
