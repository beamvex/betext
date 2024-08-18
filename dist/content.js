"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const scrapetools_1 = require("./scrapetools");
const utils_1 = require("./utils");
console.log("Content script loaded");
// Code to be executed on the page
console.log("Content script injected on", window.location.href);
// More complex actions can be performed here
// Example: Alert the URL of the current page
console.log("This script is running on: " + window.location.href);
// injected-script.js
(0, utils_1.waitForElement)("button.rh-back-all", function (button) {
    const opb = document.getElementsByClassName("runner-line");
    const message = (0, scrapetools_1.getBetData)(opb);
    // Simulate a click event
    if (button instanceof HTMLButtonElement) {
        button.click();
        console.log("Button clicked");
    }
    else {
        console.log("Button not found");
    }
    // Injected or Content Script
    chrome.runtime.sendMessage({
        type: "TO_DEVTOOLS",
        message,
    });
}, () => {
    console.log("timed out");
    chrome.runtime.sendMessage({
        type: "TO_DEVTOOLS",
        message: "timed out",
    });
});
chrome.runtime.sendMessage({
    type: "TO_DEVTOOLS",
    message: "running on page " + window.location.href,
});
