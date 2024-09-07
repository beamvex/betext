import { getBetData } from "./getPriceData";
import { updateBets } from "./updateBets";
import { waitForElement } from "./waitforelement";

const myLoc = window.location.href;

console.log("Content script loaded");

// Code to be executed on the page
console.log("Content script injected on", window.location.href);

function getRaceName(document: Document): string {
  return document.querySelector("span.venue-name")?.innerHTML ?? "RACENAME";
}

function timerLoop() {
  if (myLoc === window.location.href) {
    const opb = document.getElementsByClassName("runner-line");

    const message = getBetData(opb);

    message.raceName = getRaceName(document);

    sendBetData(message);

    updateBets(message);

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
  function (button: Element) {
    const opb = document.getElementsByClassName("runner-line");
    let message = getBetData(opb);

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
