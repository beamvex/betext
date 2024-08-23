import { jsonToTable as simpleJsonToTable } from "./jsonToTable";

let logContent: HTMLElement | null;

if (document) {
  logContent = document.getElementById("log-content");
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

function simplifyData(betData: IRace): IRunnerSimple[] {
  const result: IRunnerSimple[] = Object.keys(betData.runners).map(
    (runnerName) => {
      const simple: IRunnerSimple = {
        name: runnerName,
        backPrice: betData.runners[runnerName].backPrice.pct,
        difference: betData.runners[runnerName].difference.sigDiff,
        layPrice: betData.runners[runnerName].layPrice.pct,
      };
      return simple;
    }
  );

  return result;
}

// DevTools Script
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.type === "RACING_DATA") {
    const updateTime = document.getElementById("update-time");

    const d = new Date();

    const datestring =
      d.getDate() +
      "-" +
      (d.getMonth() + 1) +
      "-" +
      d.getFullYear() +
      " " +
      d.getHours() +
      ":" +
      d.getMinutes() +
      ":" +
      d.getSeconds();

    if (updateTime instanceof HTMLElement) {
      updateTime.innerText = datestring;
    }

    if (logContent) {
      // Create or replace the table inside the div with id 'tableContainer'
      simpleJsonToTable(
        simplifyData(request.message),
        "log-content",
        0,
        (key) => key !== "size" && key !== "backPressed",
        (key, value) =>
          key === "backPrice"
            ? `${value.toFixed(2)}%`
            : key === "layPrice"
            ? `${value.toFixed(2)}%`
            : value.toString()
      );
    }
  }
});
