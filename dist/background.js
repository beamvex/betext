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
  function injectScript(tabId) {
    if (injectedTabs[tabId]) return;
    injectedTabs[tabId] = false;
    chrome.scripting.executeScript({
      target: { tabId },
      files: ["dist/content.js"]
    }).catch((err) => console.error("Script injection failed:", err));
  }
  chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
    console.log("Tab updated:", tabId, changeInfo.status, tab.url);
    if (changeInfo.status === "complete" && tab.url?.includes("betfair.com/exchange")) {
      injectScript(tabId);
    }
  });
})();
