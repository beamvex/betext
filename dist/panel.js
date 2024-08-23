"use strict";
(() => {
  // src/jsonToTable.ts
  function jsonToTable(json, divId, level = 0, filterCallback, formatCallback) {
    const targetDiv = typeof divId === "string" ? document.getElementById(divId) : divId;
    if (!targetDiv) {
      console.error(`Div with id "${divId}" not found.`);
      return;
    }
    targetDiv.innerHTML = "";
    const table = document.createElement("table");
    table.classList.add(`table-level-${level}`);
    const tbody = document.createElement("tbody");
    function createRowWithHeadersOnLeft(item, headers2, tbody2) {
      headers2.forEach((header) => {
        const value = item[header];
        if (filterCallback && !filterCallback(header, value)) {
          return;
        }
        const row = document.createElement("tr");
        const th = document.createElement("th");
        th.textContent = header;
        row.appendChild(th);
        const td = document.createElement("td");
        if (value && typeof value === "object" && !Array.isArray(value)) {
          const nested = document.createElement("div");
          td.appendChild(nested);
          jsonToTable(value, nested, level + 1, filterCallback, formatCallback);
        } else {
          td.textContent = formatCallback ? formatCallback(header, value) : value ? value.toString() : "";
        }
        row.appendChild(td);
        tbody2.appendChild(row);
      });
    }
    function createRowWithHeadersOnTop(item, headers2, tbody2) {
      const headerRow = document.createElement("tr");
      const dataRow = document.createElement("tr");
      headers2.forEach((header) => {
        const value = item[header];
        if (filterCallback && !filterCallback(header, value)) {
          return;
        }
        const th = document.createElement("th");
        th.textContent = header;
        headerRow.appendChild(th);
        const td = document.createElement("td");
        if (value && typeof value === "object" && !Array.isArray(value)) {
          const nested = document.createElement("div");
          td.appendChild(nested);
          jsonToTable(value, nested, level + 1, filterCallback, formatCallback);
        } else {
          td.textContent = formatCallback ? formatCallback(header, value) : value ? value.toString() : "";
        }
        dataRow.appendChild(td);
      });
      tbody2.appendChild(headerRow);
      tbody2.appendChild(dataRow);
    }
    const headers = Array.isArray(json) && json.length > 0 ? Object.keys(json[0]) : Object.keys(json);
    if (level % 2 === 0) {
      if (Array.isArray(json)) {
        json.forEach(
          (item) => createRowWithHeadersOnLeft(item, Object.keys(item), tbody)
        );
      } else {
        createRowWithHeadersOnLeft(json, headers, tbody);
      }
    } else {
      if (Array.isArray(json)) {
        json.forEach(
          (item) => createRowWithHeadersOnTop(item, Object.keys(item), tbody)
        );
      } else {
        createRowWithHeadersOnTop(json, headers, tbody);
      }
    }
    table.appendChild(tbody);
    targetDiv.appendChild(table);
  }

  // src/panel.ts
  var logContent;
  if (document) {
    logContent = document.getElementById("log-content");
  }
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
          backPrice: betData.runners[runnerName].backPrice.pct,
          difference: betData.runners[runnerName].difference.sigDiff,
          layPrice: betData.runners[runnerName].layPrice.pct
        };
        return simple;
      }
    );
    return result;
  }
  chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.type === "RACING_DATA") {
      const updateTime = document.getElementById("update-time");
      const d = /* @__PURE__ */ new Date();
      const datestring = d.getDate() + "-" + (d.getMonth() + 1) + "-" + d.getFullYear() + " " + d.getHours() + ":" + d.getMinutes() + ":" + d.getSeconds();
      if (updateTime instanceof HTMLElement) {
        updateTime.innerText = datestring;
      }
      if (logContent) {
        jsonToTable(
          simplifyData(request.message),
          "log-content",
          0,
          (key) => key !== "size" && key !== "backPressed",
          (key, value) => key === "backPrice" ? `${value.toFixed(2)}%` : key === "layPrice" ? `${value.toFixed(2)}%` : value.toString()
        );
      }
    }
  });
})();
