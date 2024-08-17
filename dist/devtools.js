"use strict";
// Create a new panel in the DevTools window
chrome.devtools.panels.create("BetFair Extension", "icons/icon32.png", "panel.html", function (panel) {
    console.log("Custom panel created.");
});
