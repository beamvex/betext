"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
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
chrome.action.onClicked.addListener((tab) => __awaiter(void 0, void 0, void 0, function* () {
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
}));
// Function to inject script
function injectScript(tabId) {
    chrome.scripting.executeScript({
        target: { tabId: tabId },
        files: ["dist/content.js"], // Specify the file containing the script to inject
    }, () => {
        if (chrome.runtime.lastError) {
            console.error(chrome.runtime.lastError);
        }
        else {
            console.log("Script injected into tab:", tabId);
        }
    });
}
// Listen for when a tab is updated
chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
    var _a, _b;
    if (changeInfo.status === "complete" &&
        /^https?:/.test((_a = tab.url) !== null && _a !== void 0 ? _a : "") &&
        /.*betfair.com.*/.test((_b = tab.url) !== null && _b !== void 0 ? _b : "")) {
        console.log("got", tab.url);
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
