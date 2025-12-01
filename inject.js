
if(!document.getElementById("tabvalut-floating")){
  const iframe = document.createElement("iframe");
  iframe.id = "tabvalut-floating";
  iframe.src = chrome.runtime.getURL("floating.html");
  iframe.style = "position:fixed;bottom:20px;right:20px;width:48px;height:48px;z-index:999999;border:0;pointer-events:auto;";
  document.body.appendChild(iframe);
}
