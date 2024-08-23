import { getBetData } from "./getPriceData";
import { waitForElement } from "./waitforelement";

const myLoc = window.location.href;

console.log("Content script loaded");

// Code to be executed on the page
console.log("Content script injected on", window.location.href);

// More complex actions can be performed here
// Example: Alert the URL of the current page
console.log("This script is running on: " + window.location.href);

// injected-script.js

function timerLoop() {
  if (myLoc === window.location.href) {
    console.log("tick");
    const opb = document.getElementsByClassName("runner-line");

    const message = getBetData(opb);

    sendBetData(message);

    setTimeout(() => {
      timerLoop();
    }, 1000);
  } else {
    console.log("changed page");
  }
}

function sendBetData(message: IRace) {
  // Injected or Content Script
  chrome.runtime.sendMessage({
    type: "RACING_DATA",
    message,
  });
}

waitForElement(
  "button.rh-back-all",
  function (button) {
    const opb = document.getElementsByClassName("runner-line");
    let message = getBetData(opb);

    let pressButton = false;

    Object.keys(message.runners).map((runner) => {
      if (!message.runners[runner].backPressed) {
        pressButton = true;
      }
    });

    // Simulate a click event
    if (button instanceof HTMLButtonElement) {
      if (pressButton) {
        button.click();
        console.log("Button clicked");
      }
    } else {
      console.log("Button not found");
    }

    message = getBetData(opb);

    pressButton = false;

    Object.keys(message.runners).map((runner) => {
      if (!message.runners[runner].backPressed) {
        pressButton = true;
      }
    });

    // Simulate a click event
    if (button instanceof HTMLButtonElement) {
      if (pressButton) {
        button.click();
        console.log("Button clicked");
      }
    } else {
      console.log("Button not found");
    }

    timerLoop();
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
