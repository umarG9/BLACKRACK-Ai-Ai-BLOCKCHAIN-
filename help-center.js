// help-center.js - CUSTOMER HELP CENTER - KORAFI 24/7 - REGISTER - BAN DIRECT - PoW 8888 - Keenatworld - Golden diamond 9
let complaints = JSON.parse(localStorage.getItem('complaints-8888-keenatworld') || '[]');
let registeredUsers = JSON.parse(localStorage.getItem('registered-users-8888') || '["Golden diamond 9","BRB Seller","UGAS Seller","Aliyu Kano","Keenatworld Trader"]');
let bannedAccounts = JSON.parse(localStorage.getItem('banned-accounts-8888') || '[]');

function saveHelp(){
  localStorage.setItem('complaints-8888-keenatworld', JSON.stringify(complaints));
  localStorage.setItem('registered-users-8888', JSON.stringify(registeredUsers));
  localStorage.setItem('banned-accounts-8888', JSON.stringify(bannedAccounts));
}

function registerUserP2P(username){
  if(!registeredUsers.includes(username)){
    registeredUsers.push(username);
    saveHelp();
    return {success:true, message:`✅ ${username} registered - Yanzu yana cikin kuddi - Can report - 24/7 active - PoW 8888`};
  }
  return {success:false, message:`${username} already registered - PoW 8888`};
}

function submitComplaint({reporter, accused, reason, details, amount}){
  if(!reporter || !accused || !reason) return {success:false, error:"Reporter, Accused, Reason required - Help Center 24/7 - PoW 8888"};
  if(reporter===accused) return {success:false, error:"Cannot report self - Help Center"};
  if(!registeredUsers.includes(reporter)) registerUserP2P(reporter);
  
  const isBannedAlready = bannedAccounts.includes(accused);
  if(isBannedAlready) return {success:false, error:`${accused} already BANNED - 🚫 - Help Center 24/7 - PoW 8888`};
  
  const complaint = {
    id:`CMP-${Math.random().toString(36).slice(2,7).toUpperCase()}-8888`,
    reporter, accused, reason, details:details||"", amount:amount||0,
    timestamp:Date.now(),
    status:"RECEIVED - 24/7 ACTIVE - UNDER REVIEW - PoW 8888",
    hash: Math.random().toString(36).slice(2,10),
    action:"PENDING"
  };
  
  // Auto logic: If reason is scamming or fraud - Direct ban
  const scamKeywords = ["scam","scamming","fraud","419","fake","steal","hack","cheat"];
  const lowerReason = (reason+" "+details).toLowerCase();
  const isScam = scamKeywords.some(k=>lowerReason.includes(k));
  
  if(isScam){
    // Direct ban - Real - Instant - As requested
    bannedAccounts.push(accused);
    localStorage.setItem(`banned-${accused}`, 'true');
    complaint.status = "✅ ACTIONED - BANNED DIRECT - SCAMMING DETECTED - 24/7 ACTIVE - PoW 8888";
    complaint.action = `🚫 BANNED ${accused} - Account banned direct - Scamming - 24/7 - PoW 8888`;
    // Also ban in live users
    let liveUsers = JSON.parse(localStorage.getItem('p2p-live-users-8888')||'[]');
    let u = liveUsers.find(x=>x.name===accused);
    if(u){ u.status="BANNED"; localStorage.setItem('p2p-live-users-8888', JSON.stringify(liveUsers)); }
  } else {
    complaint.status = "⚠️ RECEIVED - 24/7 TEAM REVIEWING - Non-scam - Will review in 24h - PoW 8888";
    complaint.action = "Under review - 24/7 active team - PoW 8888";
  }
  
  complaints.unshift(complaint);
  saveHelp();
  
  return {success:true, complaint, isScam, message: isScam ? `🚨🚨🚨 SCAMMING DETECTED - ${accused} BANNED DIRECT - Account banned instantly - Help Center 24/7 - PoW 8888 - Complaint ${complaint.id}` : `✅ Complaint received - ${complaint.id} - 24/7 team reviewing - Non-scam - PoW 8888`};
}

function reportUser(accusedName){
  const reporter = document.getElementById('clockName')?.value || document.getElementById('complaintReporter')?.value || "Anonymous";
  const reason = prompt(`🚨 REPORT ${accusedName} - Help Center 24/7 - PoW 8888\n\nMe yayi? Rubuta:\n- scamming\n- fraud\n- fake payment\n- etc\n\nIdan ka rubuta scamming - Direct ban atake - PoW 8888\n\nDalili:`, "scamming - fake payment");
  if(!reason) return;
  const details = prompt(`Karin bayani akan ${accusedName} - Details - Help Center:`, `User ${accusedName} did scamming - Amount?`);
  const result = submitComplaint({reporter, accused:accusedName, reason, details, amount:0});
  alert(result.message + `\n\nComplaint ID: ${result.complaint?.id}\nStatus: ${result.complaint?.status}\n\n24/7 Active - Keenatworld Help Center - PoW 8888`);
  renderComplaints();
  renderLiveUsersWithLocation();
}

function renderComplaints(){
  const el = document.getElementById('complaintList');
  if(!el) return;
  let html='';
  complaints.slice(0,20).forEach(c=>{
    const isBanned = c.action.includes('BANNED');
    html+=`<div style="background:${isBanned?'rgba(239,68,68,.15)':'rgba(0,0,0,.3)'};border:1px solid ${isBanned?'#ef4444':'rgba(212,175,55,.15)'};border-radius:8px;padding:8px;margin-bottom:6px">
      <div style="font-family:Cinzel,serif;font-size:9px;color:${isBanned?'#ef4444':'#f5d76e'}">${c.id} - ${c.reporter} -> ${c.accused} ${isBanned?'🚫 BANNED':''}</div>
      <div style="font-family:JetBrains Mono,monospace;font-size:7px;color:#c4b5e0">Reason: ${c.reason} - Amount: ${c.amount} - ${new Date(c.timestamp).toLocaleString()}</div>
      <div style="font-family:JetBrains Mono,monospace;font-size:7px;color:${isBanned?'#ff6b6b':'#22c55e'}">Status: ${c.status}</div>
      <div style="font-family:JetBrains Mono,monospace;font-size:6px;color:#8a7aa8">Details: ${c.details} - Action: ${c.action}</div>
    </div>`;
  });
  el.innerHTML = html || '<div style="color:#8a7aa8;font-size:9px">No complaints yet - 24/7 Active - Be safe - PoW 8888</div>';
  
  const bannedEl = document.getElementById('bannedList');
  if(bannedEl){
    bannedEl.innerHTML = bannedAccounts.length ? bannedAccounts.map(n=>`<span style="background:rgba(239,68,68,.2);border:1px solid #ef4444;border-radius:6px;padding:4px 8px;margin:2px;display:inline-block;font-size:8px;color:#ff6b6b">🚫 ${n} BANNED</span>`).join('') : '<span style="color:#22c55e;font-size:8px">No banned accounts - Clean - PoW 8888</span>';
  }
  
  const regEl = document.getElementById('registeredList');
  if(regEl){
    regEl.innerHTML = registeredUsers.map(n=>`<span style="background:rgba(34,197,94,.1);border:1px solid rgba(34,197,94,.3);border-radius:6px;padding:3px 6px;margin:2px;display:inline-block;font-size:7px;color:#22c55e">✅ ${n}</span>`).join('');
  }
}

setInterval(()=>{ if(document.getElementById('complaintList')) renderComplaints(); }, 4000);
console.log('🆘 HELP CENTER 24/7 LOADED - Korafi + Register + Ban Direct - PoW 8888 - Keenatworld');
