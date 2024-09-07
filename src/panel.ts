import { simpleJsonToTable } from "./jsonToTable";
import { summeriseHistory } from "./summariseHistory";

let logContent: HTMLElement | null;

if (document) {
  logContent = document.getElementById("log-content");
}

const history: Array<Array<IRunnerSimple>> = [];
let raceNameCurr = "";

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
        backPrice: betData.runners[runnerName].backPrice.odds,
        difference: betData.runners[runnerName].difference.sigDiff,
        layPrice: betData.runners[runnerName].layPrice.odds,
      };
      return simple;
    }
  );

  return result;
}

function padNumber(num: number, pad: number): string {
  return String(num).padStart(pad, "0");
}

// DevTools Script
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.type === "RACING_DATA") {
    const updateTime = document.getElementById("update-time");
    const raceName = document.getElementById("race-name");

    const d = new Date();

    const datestring =
      padNumber(d.getDate(), 2) +
      "-" +
      padNumber(d.getMonth() + 1, 2) +
      "-" +
      d.getFullYear() +
      " " +
      padNumber(d.getHours(), 2) +
      ":" +
      padNumber(d.getMinutes(), 2) +
      ":" +
      padNumber(d.getSeconds(), 2);

    if (updateTime instanceof HTMLElement) {
      updateTime.innerText = datestring;
    }
    if (raceName instanceof HTMLElement) {
      raceName.innerText = request.message.raceName;
    }

    if (raceNameCurr !== request.message.raceName) {
      raceNameCurr = request.message.raceName;
      history.length = 0;
    }

    const simple = simplifyData(request.message);

    history.push(simple);

    const histSum = summeriseHistory(history);

    if (logContent) {
      // Create or replace the table inside the div with id 'tableContainer'
      simpleJsonToTable(
        histSum,
        "log-content",
        (key) => true,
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
