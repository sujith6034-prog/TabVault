
document.getElementById("openPopup").onclick = ()=>{
  chrome.runtime.sendMessage({ openPopup: true });
};
