import { getBetData } from "./scrapetools";
import { waitForElement } from "./utils";

console.log("Content script loaded");

// Code to be executed on the page
console.log("Content script injected on", window.location.href);

// More complex actions can be performed here
// Example: Alert the URL of the current page
console.log("This script is running on: " + window.location.href);

// injected-script.js

waitForElement(
  "button.rh-back-all",
  function (button) {
    const opb = document.getElementsByClassName("runner-line");

    const message = getBetData(opb);

    // Simulate a click event
    if (button instanceof HTMLButtonElement) {
      button.click();
      console.log("Button clicked");
    } else {
      console.log("Button not found");
    }

    // Injected or Content Script
    chrome.runtime.sendMessage({
      type: "TO_DEVTOOLS",

      message,
    });
  },
  () => {
    console.log("timed out");
    chrome.runtime.sendMessage({
      type: "TO_DEVTOOLS",

      message: "timed out",
    });
  }
);

chrome.runtime.sendMessage({
  type: "TO_DEVTOOLS",

  message: "running on page " + window.location.href,
});
