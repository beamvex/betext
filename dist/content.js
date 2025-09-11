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
  var consolediv = document.getElementById("consolediv");
  if (!consolediv) {
    console.log("console not found going to create it");
    consolediv = createConsole();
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
  } else {
    console.log("Console already exists, skipping creation");
  }
  console.log("Content script injected on", window.location.href);
  function createConsole() {
    const consolediv2 = document.createElement("div");
    consolediv2.id = "consolediv";
    consolediv2.style.width = "100%";
    consolediv2.style.border = "none";
    consolediv2.style.height = "60px";
    consolediv2.style.backgroundColor = "#f0f0f0";
    consolediv2.innerHTML = "<h1>Console</h1>";
    return consolediv2;
  }
})();
