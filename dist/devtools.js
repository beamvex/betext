"use strict";
(() => {
  // src/devtools.ts
  chrome.devtools.panels.create(
    "BetFair Extension",
    "icons/icon32.png",
    "panel.html",
    function(panel) {
      console.log("Custom panel created.");
    }
  );
})();
