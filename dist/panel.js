"use strict";
(() => {
  // src/jsonToTable.ts
  function simpleJsonToTable(jsonArray, divId, filterCallback, formatCallback, classCallback) {
    const targetDiv = typeof divId === "string" ? document.getElementById(divId) : divId;
    if (!targetDiv) {
      console.error(`Div with id "${divId}" not found.`);
      return;
    }
    targetDiv.innerHTML = "";
    const table = document.createElement("table");
    const thead = document.createElement("thead");
    const tbody = document.createElement("tbody");
    if (jsonArray.length === 0) {
      targetDiv.appendChild(table);
      return;
    }
    const headers = Object.keys(jsonArray[0]).filter(
      (key) => !filterCallback || filterCallback(key, jsonArray[0][key])
    );
    const headerRow = document.createElement("tr");
    headers.forEach((header) => {
      const th = document.createElement("th");
      th.textContent = header;
      headerRow.appendChild(th);
    });
    thead.appendChild(headerRow);
    jsonArray.forEach((item) => {
      const row = document.createElement("tr");
      headers.forEach((header) => {
        const td = document.createElement("td");
        const value = item[header];
        if (classCallback) {
          td.className = classCallback(header, value);
        }
        td.textContent = formatCallback ? formatCallback(header, value) : value ? value.toString() : "";
        row.appendChild(td);
      });
      tbody.appendChild(row);
    });
    table.appendChild(thead);
    table.appendChild(tbody);
    targetDiv.appendChild(table);
  }

  // src/summariseHistory.ts
  function summeriseHistory(history2) {
    const resultMap = {};
    history2.map((histPoint) => {
      histPoint.map((runner) => {
        const resData = resultMap[runner.name] ?? {
          name: runner.name,
          layPriceMax: runner.layPrice,
          layPriceMin: runner.layPrice,
          diff: runner.backPrice - runner.layPrice,
          backPriceMax: runner.backPrice,
          backPriceMin: runner.backPrice
        };
        if (runner.backPrice > 0) {
          resData.backPriceMax = Math.max(resData.backPriceMax, runner.backPrice);
          resData.backPriceMin = Math.min(resData.backPriceMin, runner.backPrice);
        }
        if (runner.layPrice > 0) {
          resData.layPriceMax = Math.max(resData.layPriceMax, runner.layPrice);
          resData.layPriceMin = Math.min(resData.layPriceMin, runner.layPrice);
        }
        resData.diff = resData.backPriceMax - resData.layPriceMin;
        resultMap[runner.name] = resData;
      });
    });
    return Object.keys(resultMap).map((key) => resultMap[key]);
  }

  // src/panel.ts
  var logContent;
  if (document) {
    logContent = document.getElementById("log-content");
  }
  var history = [];
  var raceNameCurr = "";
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
  function simplifyData(betData) {
    const result = Object.keys(betData.runners).map(
      (runnerName) => {
        const simple = {
          name: runnerName,
          backPrice: betData.runners[runnerName].backPrice.odds,
          difference: betData.runners[runnerName].difference.sigDiff,
          layPrice: betData.runners[runnerName].layPrice.odds
        };
        return simple;
      }
    );
    return result;
  }
  function padNumber(num, pad) {
    return String(num).padStart(pad, "0");
  }
  chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.type === "RACING_DATA") {
      const updateTime = document.getElementById("update-time");
      const raceName = document.getElementById("race-name");
      const d = /* @__PURE__ */ new Date();
      const datestring = padNumber(d.getDate(), 2) + "-" + padNumber(d.getMonth() + 1, 2) + "-" + d.getFullYear() + " " + padNumber(d.getHours(), 2) + ":" + padNumber(d.getMinutes(), 2) + ":" + padNumber(d.getSeconds(), 2);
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
        simpleJsonToTable(
          histSum,
          "log-content",
          (key) => true,
          (key, value) => key === "diff" ? `${value.toFixed(2)}` : value.toString(),
          (key, value) => key === "diff" ? value > 0 ? "greencell" : "redcell" : ""
        );
      }
    }
  });
})();
