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
})();
