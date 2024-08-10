chrome.runtime.onInstalled.addListener(() => {
  console.log("Extension Installed");
});

function changeBackgroundColor() {
  document.body.style.backgroundColor = "lightblue";
}

chrome.action.onClicked.addListener(async (tab) => {
  if (tab.id) {
    await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: changeBackgroundColor,
    });
  }
});
