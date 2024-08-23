"use strict";
(() => {
  // src/getPriceData.ts
  function getPriceData(labels, price) {
    price.odds = Number(labels[0].innerText);
    price.size = Number(labels[1].innerText.substring(1));
    price.pct = 100 / price.odds;
  }
  function getBetData(opb) {
    const message = { runners: {}, raceName: "" };
    for (let i = 0; i < opb.length; i++) {
      const runner = opb[i];
      let runnerName = "unk";
      const back = { odds: 0, size: 0, pct: 0 };
      const lay = { odds: 0, size: 0, pct: 0 };
      const runnerData = {
        backPrice: back,
        layPrice: lay,
        backPressed: false
      };
      const cells = runner.getElementsByTagName("td");
      for (let j = 0; j < cells.length; j++) {
        if (j == 0) {
          const h3s = cells[j].getElementsByTagName("h3");
          if (h3s && h3s.length > 0) {
            runnerName = h3s[0].innerText;
          }
        } else if (j == 3) {
          const labels = cells[j].getElementsByTagName("label");
          if (labels && labels.length > 0) {
            getPriceData(labels, back);
          }
          const buttons = cells[j].getElementsByTagName("button");
          if (buttons && buttons.length > 0) {
            const pressed = buttons[0].getAttribute("is-pressed");
            runnerData.backPressed = pressed === "true";
          }
        } else if (j == 4) {
          const labels = cells[j].getElementsByTagName("label");
          if (labels && labels.length > 0) {
            getPriceData(labels, lay);
          }
        }
      }
      message.runners[runnerName] = runnerData;
    }
    return message;
  }

  // src/waitforelement.ts
  function waitForElement(selector, callback, timeoutCallback, timeoutDuration = 5e3) {
    const currurl = window.location.href;
    const element = document.querySelector(selector);
    let fired = false;
    if (element) {
      callback(element);
      return;
    }
    const observer = new MutationObserver((mutations, obs) => {
      if (window.location.href === currurl) {
        const element2 = document.querySelector(selector);
        if (element2) {
          fired = true;
          timeoutId && clearTimeout(timeoutId);
          callback(element2);
          obs.disconnect();
        }
      } else {
        obs.disconnect();
      }
    });
    observer.observe(document, {
      childList: true,
      subtree: true
    });
    const timeoutId = timeoutCallback ? setTimeout(() => {
      if (window.location.href === currurl) {
        if (!fired) {
          observer.disconnect();
          timeoutCallback();
        }
      }
    }, timeoutDuration) : null;
  }

  // src/content.ts
  var myLoc = window.location.href;
  console.log("Content script loaded");
  console.log("Content script injected on", window.location.href);
  console.log("This script is running on: " + window.location.href);
  function timerLoop() {
    if (myLoc === window.location.href) {
      console.log("tick");
      const opb = document.getElementsByClassName("runner-line");
      const message = getBetData(opb);
      sendBetData(message);
      setTimeout(() => {
        timerLoop();
      }, 1e3);
    } else {
      console.log("changed page");
    }
  }
  function sendBetData(message) {
    chrome.runtime.sendMessage({
      type: "RACING_DATA",
      message
    });
  }
  waitForElement(
    "button.rh-back-all",
    function(button) {
      const opb = document.getElementsByClassName("runner-line");
      let message = getBetData(opb);
      let pressButton = false;
      Object.keys(message.runners).map((runner) => {
        if (!message.runners[runner].backPressed) {
          pressButton = true;
        }
      });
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
        message: "timed out"
      });
    }
  );
  chrome.runtime.sendMessage({
    type: "TO_DEVTOOLS",
    message: "running on page " + window.location.href
  });
})();
