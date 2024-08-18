chrome.runtime.onInstalled.addListener(() => {
  console.log("Extension Installed");
});

chrome.action.onClicked.addListener(async (tab) => {
  if (tab.id) {
    chrome.tabs.create(
      {
        url: "https://www.betfair.com/exchange/plus/en/greyhound-racing-betting-4339",
      },
      function (tab) {
        console.log("New tab opened with ID:", tab.id);
      }
    );

    /*
    await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: changeBackgroundColor,
    });*/
  }
});

const injectedTabs: Record<number, boolean> = {};

// Function to inject script
function injectScript(tabId: number) {
  injectedTabs[tabId] = true;

  chrome.scripting.executeScript(
    {
      target: { tabId: tabId },
      files: ["dist/content.js"], // Specify the file containing the script to inject,
    },
    () => {
      if (chrome.runtime.lastError) {
        console.error(chrome.runtime.lastError);
      } else {
        console.log("Script injected into tab:", tabId);
      }
    }
  );
}

// Listen for when a tab is updated
chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (
    changeInfo.status === "complete" &&
    /^https?:/.test(tab.url ?? "") &&
    /.*betfair.com.*/.test(tab.url ?? "")
  ) {
    console.log("got", tab.url, tabId);
    injectScript(tabId);
  }
});

// Background Script
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.type === "FROM_PAGE") {
    chrome.runtime.sendMessage({
      type: "TO_DEVTOOLS",
      message: request.message,
    });
  }
});
