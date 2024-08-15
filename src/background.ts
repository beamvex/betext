chrome.runtime.onInstalled.addListener(() => {
  console.log("Extension Installed");
});

function changeBackgroundColor() {
  console.log("clicked pal");
  console.log(chrome);
  console.log(chrome.tabs);
  chrome.tabs.create({ url: "https://www.example.com" }, function (tab) {
    console.log("New tab opened with ID:", tab.id);
  });
}

chrome.action.onClicked.addListener(async (tab) => {
  if (tab.id) {
    chrome.tabs.create({ url: "https://www.example.com" }, function (tab) {
      console.log("New tab opened with ID:", tab.id);
    });

    /*
    await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: changeBackgroundColor,
    });*/
  }
});

// Listen for when a tab is updated
chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  console.log("got", tab.url);
  if (changeInfo.status === "complete" && /^https?:/.test(tab.url ?? "")) {
    console.log("got", tab.url);
  }
});
