"use strict";
(() => {
  // src/timer.ts
  (() => {
    console.clear();
    let consolediv = document.getElementById("consolediv");
    if (!consolediv) {
      console.log("console not found going to create it");
      createConsole().then((newConsolediv) => {
        document.body.appendChild(newConsolediv);
      });
    } else {
      console.log("Console already exists, skipping creation");
    }
    console.log("Content script injected on", window.location.href);
    async function createConsole() {
      const consolediv2 = document.createElement("div");
      consolediv2.id = "consolediv";
      consolediv2.style.width = "800px";
      consolediv2.style.border = "none";
      consolediv2.style.backgroundColor = "#0f0f0f";
      consolediv2.style.position = "fixed";
      consolediv2.style.right = "0px";
      consolediv2.style.top = "600px";
      consolediv2.style.bottom = "20px";
      consolediv2.style.zIndex = "1000";
      consolediv2.style.overflow = "auto";
      consolediv2.style.opacity = "0.75";
      try {
        const response = await fetch(chrome.runtime.getURL("console.html"));
        const htmlContent = await response.text();
        consolediv2.innerHTML = htmlContent;
      } catch (error) {
        console.error("Failed to load console.html:", error);
        consolediv2.innerHTML = "<h1>Console (fallback)</h1>";
      }
      return consolediv2;
    }
    let consoleoutput = document.getElementById("console-output");
    if (!consoleoutput) {
      console.log("console not found");
      return;
    }
    consoleoutput.innerHTML = "Timer script injected on " + window.location.href + " at " + (/* @__PURE__ */ new Date()).toLocaleString() + "<br>";
    const runnerData = [];
    const runners = Array.from(document.querySelectorAll("tr.runner-line"));
    consoleoutput.innerHTML += "Found " + runners.length + " runners<br>";
    let outtable = "<table border='1'>";
    let lowestMidPrice = 0;
    for (const [index, runner] of runners.entries()) {
      const runnername = runner.querySelector("h3.runner-name");
      const buttons = Array.from(runner.querySelectorAll("ours-price-button"));
      if (buttons.length < 4) {
        continue;
      }
      const backPrice = Number(buttons[2].querySelector("label")?.textContent);
      const layPrice = Number(buttons[3].querySelector("label")?.textContent);
      const midPrice = (backPrice + layPrice) / 2;
      if (midPrice < runnerData[lowestMidPrice]?.midPrice) {
        lowestMidPrice = index;
      }
      runnerData.push({
        name: runnername?.textContent,
        midPrice,
        backPrice,
        layPrice,
        runner,
        backButton: buttons[2],
        layButton: buttons[3]
      });
    }
    runnerData.forEach((runner) => {
      outtable += "<tr><td style='text-align: left; padding: 5px;'>" + runner.name + "</td><td style='text-align: right; padding: 5px;'>" + runner.backPrice + "</td><td style='text-align: right; padding: 5px;'>" + runner.layPrice + "</td><td style='text-align: right; padding: 5px;'>" + runner.midPrice + "</td></tr>";
    });
    outtable += "</table>";
    consoleoutput.innerHTML += outtable;
    consoleoutput.innerHTML += "Lowest mid price: " + runnerData[lowestMidPrice]?.name + " " + runnerData[lowestMidPrice]?.backPrice + " " + runnerData[lowestMidPrice]?.layPrice + " " + runnerData[lowestMidPrice]?.midPrice;
    for (const [index, runner] of runnerData.entries()) {
      if (index === lowestMidPrice) {
        pressTheButton(runner.backButton);
        pressTheButton(runner.layButton);
      } else {
        pressTheButton(runner.backButton, false);
        pressTheButton(runner.layButton, false);
      }
    }
    updateBets(runnerData);
    function pressTheButton(button, shouldPress = true) {
      const actualButton = button.querySelector("button");
      const isPressed = actualButton?.getAttribute("is-pressed");
      if (shouldPress && isPressed !== "true" || !shouldPress && isPressed === "true") {
        const clickEvent = new MouseEvent("click", {
          view: window,
          bubbles: true,
          cancelable: true,
          clientX: 0,
          clientY: 0
        });
        actualButton?.dispatchEvent(clickEvent);
      }
    }
    function simulateTyping(inputElement, text) {
      inputElement.value = "";
      inputElement.focus();
      for (let i = 0; i < text.length; i++) {
        const char = text[i];
        inputElement.value += char;
        const inputEvent = new Event("input", {
          bubbles: true,
          cancelable: true
        });
        inputElement.dispatchEvent(inputEvent);
        if (i === text.length - 1) {
          const changeEvent = new Event("change", {
            bubbles: true,
            cancelable: true
          });
          inputElement.dispatchEvent(changeEvent);
        }
      }
      inputElement.blur();
    }
    function updateBets(runnersData) {
      const potbacks = Array.from(
        document.querySelectorAll("section.betslip__potential-bet--back")
      );
      const potlays = Array.from(
        document.querySelectorAll("section.betslip__potential-bet--lay")
      );
      for (const potbet of potbacks) {
        const name = potbet.querySelector("span");
        const runnerData2 = runnersData.find(
          (rd) => rd.name === name?.textContent
        );
        console.log(name?.textContent);
        const inputs = Array.from(potbet.querySelectorAll("input"));
        console.log(inputs[0].value, inputs[1].value);
        if (runnerData2?.layPrice !== Number(inputs[0].value)) {
          simulateTyping(inputs[0], String(runnerData2?.layPrice));
        }
        if (inputs[1].value !== "2") {
          simulateTyping(inputs[1], "2");
        }
      }
      for (const potbet of potlays) {
        const name = potbet.querySelector("span");
        const runnerData2 = runnersData.find(
          (rd) => rd.name === name?.textContent
        );
        console.log(name?.textContent);
        const inputs = Array.from(potbet.querySelectorAll("input"));
        console.log(inputs[0].value, inputs[1].value);
        if (runnerData2?.backPrice !== Number(inputs[0].value)) {
          simulateTyping(inputs[0], String(runnerData2?.backPrice));
        }
        if (inputs[1].value !== "2") {
          simulateTyping(inputs[1], "2");
        }
      }
    }
  })();
})();
