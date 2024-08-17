"use strict";
var _a;
let logContent;
if (document) {
    logContent = document.getElementById("log-content");
    (_a = document.getElementById("myButton")) === null || _a === void 0 ? void 0 : _a.addEventListener("click", () => {
        console.log("Button clicked!");
        if (logContent) {
            logContent.innerText += "hello\n";
        }
    });
}
// Example of using the inspected window to get the page title
chrome.devtools.inspectedWindow.eval("document.title", (result, isException) => {
    if (logContent) {
        logContent.innerText += result + "\n";
    }
    if (isException) {
        console.error("Error fetching title:", isException);
    }
    else {
        console.log("Page title is:", result);
    }
});
// content-script.js
window.addEventListener("message", function (event) {
    if (logContent) {
        logContent.innerText += JSON.stringify(event) + "\n";
    }
    // Only accept messages from the same frame
    if (event.source !== window) {
        return;
    }
    var message = event.data;
    // Only accept messages that we know are ours. Note that this is not foolproof
    // and the page can easily spoof messages if it wants to.
    if (typeof message !== "object" ||
        message === null ||
        message.source !== "betfair-extension") {
        return;
    }
    if (logContent) {
        logContent.innerText += JSON.stringify(message) + "\n";
    }
    chrome.runtime.sendMessage(message);
});
// DevTools Script
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.type === "TO_DEVTOOLS") {
        console.log("Message received in DevTools panel:", request.message);
        if (logContent) {
            logContent.innerText += JSON.stringify(request) + "\n";
        }
    }
});
