
chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab)=>{
  if(changeInfo.status === "complete" && /^http/.test(tab.url)){
    chrome.scripting.executeScript({
      target: {tabId},
      files: ["inject.js"]
    });
  }
});

chrome.runtime.onMessage.addListener((msg)=>{
  if(msg.openPopup){
    chrome.action.openPopup();
  }
});
