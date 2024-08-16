"use strict";
var _a;
// Create a new panel in the DevTools window
chrome.devtools.panels.create("My Panel", "icons/icon32.png", "panel.html", function (panel) {
    console.log("Custom panel created.");
});
if (document) {
    (_a = document.getElementById("myButton")) === null || _a === void 0 ? void 0 : _a.addEventListener("click", () => {
        console.log("Button clicked!");
    });
}
// Example of using the inspected window to get the page title
chrome.devtools.inspectedWindow.eval("document.title", (result, isException) => {
    if (isException) {
        console.error("Error fetching title:", isException);
    }
    else {
        console.log("Page title is:", result);
    }
});
