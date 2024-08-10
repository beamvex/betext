chrome.runtime.onInstalled.addListener(() => {
  console.log("Extension Installed");
});

chrome.action.onClicked.addListener(async (tab) => {
  if (tab.id) {
    await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      function: changeBackgroundColor,
    });
  }
});

function changeBackgroundColor() {
  document.body.style.backgroundColor = "lightblue";
}
