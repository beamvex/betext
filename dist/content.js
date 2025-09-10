"use strict";
(() => {
  // src/waitforelement.ts
  function waitForElement(selector, timeout = 1e4) {
    return new Promise((resolve, reject) => {
      const element = document.querySelector(selector);
      if (element) {
        resolve(element);
        return;
      }
      const observer = new MutationObserver((mutations) => {
        const element2 = document.querySelector(selector);
        if (element2) {
          observer.disconnect();
          resolve(element2);
        }
      });
      observer.observe(document.body, {
        childList: true,
        subtree: true
      });
      setTimeout(() => {
        observer.disconnect();
        reject(new Error(`Element ${selector} not found within ${timeout}ms`));
      }, timeout);
    });
  }

  // src/content.ts
  console.log("Content script loaded");
  var consolediv = document.createElement("div");
  consolediv.style.width = "100%";
  consolediv.style.border = "none";
  consolediv.style.height = "60px";
  consolediv.style.backgroundColor = "#f0f0f0";
  consolediv.innerHTML = "<h1>Console</h1>";
  waitForElement("div.right-side-column").then((rightSideColumn) => {
    rightSideColumn.appendChild(consolediv);
    console.log("Frame injected into div.right-side-column");
  }).catch((error) => {
    console.warn(
      "div.right-side-column not found, falling back to document.body:",
      error.message
    );
    document.body.appendChild(consolediv);
  });
  console.log("Content script injected on", window.location.href);
})();
