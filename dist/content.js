"use strict";
(() => {
  // src/utils.ts
  var ODDS_SEQUENCE = [
    1.01,
    1.02,
    1.03,
    1.04,
    1.05,
    1.06,
    1.07,
    1.08,
    1.09,
    1.1,
    1.11,
    1.12,
    1.13,
    1.14,
    1.15,
    1.16,
    1.17,
    1.18,
    1.19,
    1.2,
    1.21,
    1.22,
    1.23,
    1.24,
    1.25,
    1.26,
    1.27,
    1.28,
    1.29,
    1.3,
    1.31,
    1.32,
    1.33,
    1.34,
    1.35,
    1.36,
    1.37,
    1.38,
    1.39,
    1.4,
    1.41,
    1.42,
    1.43,
    1.44,
    1.45,
    1.46,
    1.47,
    1.48,
    1.49,
    1.5,
    1.51,
    1.52,
    1.53,
    1.54,
    1.55,
    1.56,
    1.57,
    1.58,
    1.59,
    1.6,
    1.61,
    1.62,
    1.63,
    1.64,
    1.65,
    1.66,
    1.67,
    1.68,
    1.69,
    1.7,
    1.71,
    1.72,
    1.73,
    1.74,
    1.75,
    1.76,
    1.77,
    1.78,
    1.79,
    1.8,
    1.81,
    1.82,
    1.83,
    1.84,
    1.85,
    1.86,
    1.87,
    1.88,
    1.89,
    1.9,
    1.91,
    1.92,
    1.93,
    1.94,
    1.95,
    1.96,
    1.97,
    1.98,
    1.99,
    2,
    2.02,
    2.04,
    2.06,
    2.08,
    2.1,
    2.12,
    2.14,
    2.16,
    2.18,
    2.2,
    2.22,
    2.24,
    2.26,
    2.28,
    2.3,
    2.32,
    2.34,
    2.36,
    2.38,
    2.4,
    2.42,
    2.44,
    2.46,
    2.48,
    2.5,
    2.52,
    2.54,
    2.56,
    2.58,
    2.6,
    2.62,
    2.64,
    2.66,
    2.68,
    2.7,
    2.72,
    2.74,
    2.76,
    2.78,
    2.8,
    2.82,
    2.84,
    2.86,
    2.88,
    2.9,
    2.92,
    2.94,
    2.96,
    2.98,
    3,
    3.05,
    3.1,
    3.15,
    3.2,
    3.25,
    3.3,
    3.35,
    3.4,
    3.45,
    3.5,
    3.55,
    3.6,
    3.65,
    3.7,
    3.75,
    3.8,
    3.85,
    3.9,
    3.95,
    4,
    4.1,
    4.2,
    4.3,
    4.4,
    4.5,
    4.6,
    4.7,
    4.8,
    4.9,
    5,
    5.1,
    5.2,
    5.3,
    5.4,
    5.5,
    5.6,
    5.7,
    5.8,
    5.9,
    6,
    6.2,
    6.4,
    6.6,
    6.8,
    7,
    7.2,
    7.4,
    7.6,
    7.8,
    8,
    8.2,
    8.4,
    8.6,
    8.8,
    9,
    9.2,
    9.4,
    9.6,
    9.8,
    10,
    10.5,
    11,
    11.5,
    12,
    12.5,
    13,
    13.5,
    14,
    14.5,
    15,
    15.5,
    16,
    16.5,
    17,
    17.5,
    18,
    18.5,
    19,
    19.5,
    20,
    21,
    22,
    23,
    24,
    25,
    26,
    27,
    28,
    29,
    30,
    32,
    34,
    36,
    38,
    40,
    42,
    44,
    46,
    48,
    50,
    55,
    60,
    65,
    70,
    75,
    80,
    85,
    90,
    95,
    100,
    110,
    120,
    130,
    140,
    150,
    160,
    170,
    180,
    190,
    200,
    210,
    220,
    230,
    240,
    250,
    260,
    270,
    280,
    290,
    300,
    310,
    320,
    330,
    340,
    350,
    360,
    370,
    380,
    390,
    400,
    410,
    420,
    430,
    440,
    450,
    460,
    470,
    480,
    490,
    500,
    510,
    520,
    530,
    540,
    550,
    560,
    570,
    580,
    590,
    600,
    610,
    620,
    630,
    640,
    650,
    660,
    670,
    680,
    690,
    700,
    710,
    720,
    730,
    740,
    750,
    760,
    770,
    780,
    790,
    800,
    810,
    820,
    830,
    840,
    850,
    860,
    870,
    880,
    890,
    900,
    910,
    920,
    930,
    940,
    950,
    960,
    970,
    980,
    990,
    1e3
  ];
  function findNumberIndex(value) {
    return ODDS_SEQUENCE.indexOf(value);
  }
  function findNextInSequence(num, steps) {
    let low = 0;
    let high = ODDS_SEQUENCE.length - 1;
    while (low <= high) {
      const mid = Math.floor((low + high) / 2);
      if (ODDS_SEQUENCE[mid] <= num) {
        low = mid + 1;
      } else {
        high = mid - 1;
      }
    }
    let targetIndex = low + steps;
    if (targetIndex >= 0 && targetIndex < ODDS_SEQUENCE.length) {
      return ODDS_SEQUENCE[targetIndex];
    } else {
      return null;
    }
  }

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
      const difference = { numericDiff: 0, sigDiff: 0 };
      const runnerData = {
        backPrice: back,
        difference,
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
      difference.numericDiff = lay.odds - back.odds;
      difference.sigDiff = findNumberIndex(lay.odds) - findNumberIndex(back.odds);
      message.runners[runnerName] = runnerData;
    }
    return message;
  }

  // src/updateBets.ts
  function simulateTyping(inputElement, text, delay = 100) {
    inputElement.value = "";
    let index = 0;
    function typeCharacter() {
      if (index < text.length) {
        inputElement.value += text[index];
        index++;
        inputElement.dispatchEvent(new Event("input"));
        setTimeout(typeCharacter, delay);
      }
    }
    typeCharacter();
  }
  function updateBets(data) {
    const potbets = document.getElementsByTagName("betslip-potential-bet");
    for (var i = 0; i < potbets.length; i++) {
      if (potbets[i] instanceof HTMLElement) {
        const spans = potbets[i].getElementsByTagName("span");
        const spanText = spans[0].innerText;
        const runnerMatch = spanText.match(/^[0-9]+\. (.*)$/);
        if (runnerMatch) {
          const runnerData = data.runners[runnerMatch[1]];
          const diff = runnerData.difference.sigDiff;
          const calcOdds = diff === 1 ? runnerData.backPrice.odds : findNextInSequence(runnerData.backPrice.odds, 1) ?? 0;
          const targetSize = (100 / calcOdds).toFixed(2);
          const targetOdds = String(calcOdds);
          const inputs = potbets[i].getElementsByTagName("input");
          if (inputs[0].value !== targetOdds) {
            simulateTyping(inputs[0], targetOdds, 150);
          }
          if (inputs[1].value !== targetSize) {
            simulateTyping(inputs[1], targetSize, 150);
          }
        }
      }
    }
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
      updateBets(message);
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
  function buttonPressNeeded(message) {
    let pressButton = false;
    Object.keys(message.runners).map((runner) => {
      if (!message.runners[runner].backPressed) {
        pressButton = true;
      }
    });
    return pressButton;
  }
  function clickBackAll(message, button) {
    if (button instanceof HTMLButtonElement) {
      if (buttonPressNeeded(message)) {
        button.click();
        console.log("Button clicked");
      }
    } else {
      console.log("Button not found");
    }
  }
  waitForElement(
    "button.rh-back-all",
    function(button) {
      const opb = document.getElementsByClassName("runner-line");
      let message = getBetData(opb);
      clickBackAll(message, button);
      message = getBetData(opb);
      clickBackAll(message, button);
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
