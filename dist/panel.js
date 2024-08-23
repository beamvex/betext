"use strict";
var _a;
let logContent;
if (document) {
    logContent = document.getElementById("log-content");
    (_a = document.getElementById("myButton")) === null || _a === void 0 ? void 0 : _a.addEventListener("click", () => {
        console.log("Button clicked!");
        if (logContent) {
            logContent.innerText += "hello\n";
        }
    });
}
// Example of using the inspected window to get the page title
chrome.devtools.inspectedWindow.eval("document.title", (result, isException) => {
    if (logContent) {
        logContent.innerText += result + "\n";
    }
    if (isException) {
        console.error("Error fetching title:", isException);
    }
    else {
        console.log("Page title is:", result);
    }
});
// DevTools Script
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.type === "RACING_DATA") {
        console.log("Message received in DevTools panel:", request.message);
        if (logContent) {
            // Create or replace the table inside the div with id 'tableContainer'
            jsonToTable(request.message.runners, "log-content", 0, (key) => key !== "size" && key !== "backPressed", (key, value) => key === "pct" ? `${value.toFixed(2)}%` : value.toString());
        }
    }
});
function jsonToTable(json, divId, level = 0, filterCallback, formatCallback) {
    const targetDiv = typeof divId === "string" ? document.getElementById(divId) : divId;
    if (!targetDiv) {
        console.error(`Div with id "${divId}" not found.`);
        return;
    }
    // Clear the target div
    targetDiv.innerHTML = "";
    const table = document.createElement("table");
    table.classList.add(`table-level-${level}`);
    const tbody = document.createElement("tbody");
    function createRowWithHeadersOnLeft(item, headers, tbody) {
        headers.forEach((header) => {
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
            }
            else {
                td.textContent = formatCallback
                    ? formatCallback(header, value)
                    : value
                        ? value.toString()
                        : "";
            }
            row.appendChild(td);
            tbody.appendChild(row);
        });
    }
    function createRowWithHeadersOnTop(item, headers, tbody) {
        const headerRow = document.createElement("tr");
        const dataRow = document.createElement("tr");
        headers.forEach((header) => {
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
            }
            else {
                td.textContent = formatCallback
                    ? formatCallback(header, value)
                    : value
                        ? value.toString()
                        : "";
            }
            dataRow.appendChild(td);
        });
        tbody.appendChild(headerRow);
        tbody.appendChild(dataRow);
    }
    const headers = Array.isArray(json) && json.length > 0
        ? Object.keys(json[0])
        : Object.keys(json);
    if (level % 2 === 0) {
        // Level is even: headers on the left
        if (Array.isArray(json)) {
            json.forEach((item) => createRowWithHeadersOnLeft(item, Object.keys(item), tbody));
        }
        else {
            createRowWithHeadersOnLeft(json, headers, tbody);
        }
    }
    else {
        // Level is odd: headers on the top
        if (Array.isArray(json)) {
            json.forEach((item) => createRowWithHeadersOnTop(item, Object.keys(item), tbody));
        }
        else {
            createRowWithHeadersOnTop(json, headers, tbody);
        }
    }
    table.appendChild(tbody);
    targetDiv.appendChild(table);
}
