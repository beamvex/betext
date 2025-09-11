"use strict";
(() => {
  // src/background.ts
  chrome.runtime.onInstalled.addListener(() => {
    console.log("Extension Installed");
  });
  chrome.action.onClicked.addListener(() => {
    chrome.tabs.create({
      url: "https://www.betfair.com/exchange/plus/"
    });
  });
  var injectedTabs = {};
  function injectScript(tab) {
    const tabId = tab.id ?? 0;
    console.table(injectedTabs);
    if (injectedTabs[tabId]) {
      console.log("Script already injected for tab", tab.id);
      return;
    }
    injectedTabs[tabId] = false;
    console.log("Injecting script for tab", tabId);
    chrome.scripting.executeScript({
      target: { tabId },
      files: ["dist/content.js"]
    }).catch((err) => console.error("Script injection failed:", err));
  }
  chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
    console.log("Tab updated:", tabId, changeInfo.status, tab.url);
    if (changeInfo.status === "complete" && tab.url?.includes("betfair.com/exchange")) {
      setTimeout(() => {
        chrome.tabs.get(tabId, (currentTab) => {
          if (currentTab.url?.includes("betfair.com/exchange")) {
            injectScript(currentTab);
          }
        });
      }, 1e3);
    }
  });
})();
