
const $ = s => document.querySelector(s);
const search = $('#search');
const sessionsList = $('#sessionsList');

function uid(){ return Date.now().toString(36)+Math.random().toString(36).slice(2,6); }

async function load() {
  return new Promise(r => chrome.storage.local.get(['sessions','history'], res => {
    r({ sessions: res.sessions || {}, history: res.history || [] });
  }));
}

async function save(store){
  return new Promise(r => chrome.storage.local.set(store, r));
}

async function saveHistoryEntry(entry){
  const store = await load();
  store.history.push({
    time: Date.now(),
    action: entry,
  });
  await save(store);
}

async function render(filter=""){
  const { sessions } = await load();
  sessionsList.innerHTML = "";
  const items = Object.values(sessions).filter(s => s.name.toLowerCase().includes(filter.toLowerCase()));
  if(!items.length) return sessionsList.innerHTML = "<div>No sessions found.</div>";
  items.forEach(s=>{
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `<div><b>${s.name}</b><br><small>${s.tabs.length} tabs</small></div>
      <button class="open">Open</button>`;
    sessionsList.append(card);
    card.querySelector(".open").onclick = ()=>openSession(s);
  });
}

async function openSession(s){
  await saveHistoryEntry("Opened session: " + s.name);
  chrome.windows.create({ url: s.tabs.map(t=>t.url) });
}

$('#saveBtn').onclick = async ()=>{
  const name = $('#sessionName').value.trim() || ("Session "+new Date().toLocaleTimeString());
  const group = $('#groupName').value.trim();
  chrome.tabs.query({currentWindow:true}, async tabs=>{
    const store = await load();
    const id = uid();
    store.sessions[id] = {
      id, name, group,
      tabs: tabs.map(t=>({title:t.title,url:t.url})),
      created: Date.now()
    };
    await save(store);
    await saveHistoryEntry("Saved session: " + name);
    render();
  });
};

$('#exportHistory').onclick = async ()=>{
  const store = await load();
  const blob = new Blob([JSON.stringify(store.history,null,2)],{type:"application/json"});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href=url; a.download="tabvalut-history.json"; a.click();
};

search.oninput = ()=>render(search.value);

render();
