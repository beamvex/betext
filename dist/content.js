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
window.onload = function () {
    // Your code here
    console.log("Page is fully loaded");
    waitForElement("button.rh-back-all", function (button) {
        const opb = document.getElementsByClassName("runner-line");
        for (let i = 0; i < opb.length; i++) {
            const runner = opb[i];
            const cells = runner.getElementsByTagName("td");
            for (let j = 0; j < cells.length; j++) {
                console.log(cells[i]);
            }
        }
        // Simulate a click event
        if (button instanceof HTMLButtonElement) {
            button.click();
        }
        else {
            console.log("Button not found");
        }
    });
};
function waitForElement(selector, callback) {
    const observer = new MutationObserver((mutations, obs) => {
        const element = document.querySelector(selector);
        if (element) {
            callback(element);
            obs.disconnect();
        }
    });
    observer.observe(document, {
        childList: true,
        subtree: true,
    });
}
