// Background script for Betfair Exchange Extension

chrome.runtime.onInstalled.addListener(() => {
  console.log("Extension Installed");
});

// Open Betfair Exchange when extension icon is clicked
chrome.action.onClicked.addListener(() => {
  chrome.tabs.create({
    url: "https://www.betfair.com/exchange/plus/",
  });
});

// Track which tabs have had scripts injected
const injectedTabs: Record<number, chrome.tabs.Tab> = {};

// Function to inject script
function injectScript(tab: chrome.tabs.Tab) {
  const tabId = tab.id ?? 0;
  console.table(injectedTabs);
  if (injectedTabs[tabId!]) {
    console.log("Script already injected for tab", tab.id);
    return;
  }
  injectedTabs[tabId!] = tab;
  console.log("Injecting script for tab", tabId);
  chrome.scripting
    .executeScript({
      target: { tabId: tabId },
      files: ["dist/content.js"],
    })
    .catch((err) => console.error("Script injection failed:", err));
}

// Listen for when a tab is updated
chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  console.log("Tab updated:", tabId, changeInfo.status, tab.url);
  if (
    changeInfo.status === "complete" &&
    tab.url?.includes("betfair.com/exchange")
  ) {
    // Add a small delay to ensure DOM is fully ready
    setTimeout(() => {
      // Double-check the page is still the same URL before injecting
      chrome.tabs.get(tabId, (currentTab) => {
        if (currentTab.url?.includes("betfair.com/exchange")) {
          injectScript(currentTab);
        }
      });
    }, 1000); // Wait 1 second after "complete" status
  }
});

chrome.tabs.onRemoved.addListener((tabId) => {
  delete injectedTabs[tabId];
});

const timerId = setInterval(async () => {
  for (const tabId of Object.entries(injectedTabs)) {
    await chrome.scripting
      .executeScript({
        target: { tabId: tabId[1].id! },
        files: ["dist/timer.js"],
      })
      .catch((err) => console.error("Script injection failed:", err));
  }
}, 1000);
