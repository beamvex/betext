import { jsonToTable } from "./jsonToTable";

let logContent: HTMLElement | null;

if (document) {
  logContent = document.getElementById("log-content");
  document.getElementById("myButton")?.addEventListener("click", () => {
    console.log("Button clicked!");
    if (logContent) {
      logContent.innerText += "hello\n";
    }
  });
}

// Example of using the inspected window to get the page title
chrome.devtools.inspectedWindow.eval(
  "document.title",
  (result, isException) => {
    if (logContent) {
      logContent.innerText += result + "\n";
    }
    if (isException) {
      console.error("Error fetching title:", isException);
    } else {
      console.log("Page title is:", result);
    }
  }
);

// DevTools Script
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.type === "RACING_DATA") {
    console.log("Message received in DevTools panel:", request.message);

    if (logContent) {
      // Create or replace the table inside the div with id 'tableContainer'
      jsonToTable(
        request.message.runners,
        "log-content",
        0,
        (key) => key !== "size" && key !== "backPressed",
        (key, value) =>
          key === "pct" ? `${value.toFixed(2)}%` : value.toString()
      );
    }
  }
});
