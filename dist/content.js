"use strict";
console.log("Content script loaded");
// Code to be executed on the page
console.log("Content script injected on", window.location.href);
// More complex actions can be performed here
// Example: Alert the URL of the current page
console.log("This script is running on: " + window.location.href);
// injected-script.js
window.postMessage({
    greeting: "hello there!",
    source: "betfair-extension",
}, "*");
// Injected or Content Script
chrome.runtime.sendMessage({
    type: "TO_DEVTOOLS",
    message: {
        randomObject: {
            bits: { one: "two" },
        },
    },
});
