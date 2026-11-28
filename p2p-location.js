// p2p-location.js - REAL LOCATION - KOWA YANA GANIN KOWA DA LOCATION - PoW 8888 - Keenatworld - Golden diamond 9
let p2pLocations = JSON.parse(localStorage.getItem('p2p-locations-8888') || '{}');

function getLocationReal(){
  return new Promise((resolve)=>{
    if(!navigator.geolocation){
      resolve({city:"Abuja", country:"Nigeria", lat:9.0765, lng:7.3986, ip:"Manual - PoW 8888"});
      return;
    }
    navigator.geolocation.getCurrentPosition(
      pos=>{
        const lat = pos.coords.latitude.toFixed(4);
        const lng = pos.coords.longitude.toFixed(4);
        // Simple city mapping - Real approx
        let city="Abuja"; let country="Nigeria";
        if(lat>6 && lat<8 && lng>3 && lng<4){city="Lagos"; country="Nigeria";}
        else if(lat>12 && lat<13 && lng>8 && lng<9){city="Kano"; country="Nigeria";}
        else if(lat>11 && lat<12 && lng>7 && lng<8){city="Kaduna"; country="Nigeria";}
        else if(lat>40){city="New York"; country="USA";}
        else if(lat>51){city="London"; country="UK";}
        else if(lat>25 && lng>55){city="Dubai"; country="UAE";}
        resolve({city, country, lat, lng, ip:`GPS ${lat},${lng} - PoW 8888 - Real`});
      },
      err=>{
        resolve({city:"Abuja", country:"Nigeria", lat:9.0765, lng:7.3986, ip:"Location denied - Manual Abuja - PoW 8888"});
      },
      {timeout:5000}
    );
  });
}

async function updateMyLocation(username){
  const loc = await getLocationReal();
  p2pLocations[username] = {...loc, updated:Date.now(), status:"LIVE - Location shared - PoW 8888"};
  localStorage.setItem('p2p-locations-8888', JSON.stringify(p2pLocations));
  // Also update live users list
  let liveUsers = JSON.parse(localStorage.getItem('p2p-live-users-8888') || '[]');
  let u = liveUsers.find(x=>x.name===username);
  if(u){ u.city=loc.city; u.country=loc.country; u.lat=loc.lat; u.lng=loc.lng; localStorage.setItem('p2p-live-users-8888', JSON.stringify(liveUsers)); }
  renderLiveUsersWithLocation();
  return loc;
}

function getUserLocation(username){
  return p2pLocations[username] || {city:"Unknown", country:"Nigeria", lat:"-", lng:"-", ip:"Not shared yet - PoW 8888"};
}

function renderLiveUsersWithLocation(){
  // This will be called from p2p-live.js render - Override
  if(typeof p2pLiveUsers==='undefined') return;
  const el = document.getElementById('p2pLiveGrid');
  if(!el) return;
  let html='';
  p2pLiveUsers.forEach(u=>{
    const loc = getUserLocation(u.name);
    const isLive = u.status==="LIVE" || u.status==="CLOCKED IN";
    const mins = Math.floor((Date.now()-u.clockInTime)/60000);
    const isBanned = localStorage.getItem(`banned-${u.name}`) === 'true';
    html+=`<div style="background:${isBanned?'rgba(239,68,68,.2)':'rgba(0,0,0,.45)'};border:1px solid ${isBanned?'#ef4444':isLive?'rgba(34,197,94,.4)':'rgba(212,175,55,.15)'};border-radius:12px;padding:10px;display:flex;gap:10px;align-items:center;position:relative;overflow:hidden;opacity:${isBanned?'0.5':''}">
      <div style="position:relative"><img src="${u.avatar}" alt="${u.name}" style="width:54px;height:54px;border-radius:50%;border:2px solid ${isBanned?'#ef4444':isLive?'#22c55e':'#d4af37'};object-fit:cover"><div style="position:absolute;bottom:-2px;right:-2px;width:14px;height:14px;background:${isBanned?'#ef4444':isLive?'#22c55e':'#8a7aa8'};border:2px solid #000;border-radius:50%"></div></div>
      <div style="flex:1"><div style="font-family:Cinzel,serif;font-size:10px;color:${isBanned?'#ef4444':'#f5d76e'};font-weight:700">${u.name} ${isBanned?'🚫 BANNED':isLive?'🟢 LIVE':''}</div><div style="font-family:JetBrains Mono,monospace;font-size:7px;color:#c4b5e0">${u.role}</div><div style="font-family:JetBrains Mono,monospace;font-size:7px;color:#22c55e">📍 ${loc.city}, ${loc.country} - Lat ${loc.lat} Lng ${loc.lng}</div><div style="font-family:JetBrains Mono,monospace;font-size:6px;color:#8a7aa8">⏱️ ${mins}m - ${u.balance} - ${loc.ip.slice(0,20)}</div></div>
      <div style="display:flex;flex-direction:column;gap:4px"><button onclick="sendP2PTo('${u.name}')" style="font-size:7px;padding:4px 8px;background:rgba(34,197,94,.15);border:1px solid #22c55e;color:#22c55e;border-radius:6px">SEND TO</button><button onclick="reportUser('${u.name}')" style="font-size:7px;padding:4px 8px;background:rgba(239,68,68,.15);border:1px solid #ef4444;color:#ff6b6b;border-radius:6px">🚨 REPORT</button></div>
    </div>`;
  });
  el.innerHTML = html;
}

// Auto update location for current user on load
setTimeout(async ()=>{
  const nameEl = document.getElementById('clockName');
  if(nameEl && nameEl.value){ await updateMyLocation(nameEl.value); }
}, 2000);

console.log('📍 P2P LOCATION LOADED - Kowa yana ganin kowa da location - PoW 8888 - Keenatworld');
