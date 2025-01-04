"use strict";
(() => {
  // src/popup.ts
  document.addEventListener("DOMContentLoaded", () => {
    const button = document.getElementById("docalcs");
    button.addEventListener("click", () => {
      chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
        if (tabs[0].id) {
          chrome.scripting.executeScript({
            target: { tabId: tabs[0].id },
            func: () => {
              console.clear();
              console.log("insane");
              const divsWithClass = document.querySelectorAll("tr.runner-line");
              divsWithClass.forEach((div) => {
                const runnername = div.querySelector("div.name");
                const prices = div.querySelectorAll("ours-price-button");
                console.log(runnername.textContent);
                prices.forEach((price) => {
                  if (price.getAttribute("type") === "back") {
                    const button2 = price.querySelector("button");
                    if (button2?.getAttribute("is-best-selection") === "true") {
                      console.log(button2.textContent);
                    }
                  }
                });
              });
            }
          });
        }
      });
    });
  });
})();
