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
    if (request.type === "TO_DEVTOOLS") {
        console.log("Message received in DevTools panel:", request.message);
        if (logContent) {
            // Create or replace the table inside the div with id 'tableContainer'
            jsonToTable(request, "log-content");
        }
    }
});
function jsonToTable(json, divId) {
    const targetDiv = typeof divId === "string" ? document.getElementById(divId) : divId;
    if (!targetDiv) {
        console.error(`Div with id "${divId}" not found.`);
        return;
    }
    // Clear the target div
    targetDiv.innerHTML = "";
    const table = document.createElement("table");
    const thead = document.createElement("thead");
    const tbody = document.createElement("tbody");
    // Helper function to create table rows
    function createRow(item, headers, tbody) {
        const row = document.createElement("tr");
        headers.forEach((header) => {
            const td = document.createElement("td");
            const value = item[header];
            if (value && typeof value === "object" && !Array.isArray(value)) {
                // If the value is a nested object, recursively create a nested table
                const nested = document.createElement("div");
                td.appendChild(nested);
                jsonToTable(value, nested);
            }
            else {
                td.textContent = value ? value.toString() : "";
            }
            row.appendChild(td);
        });
        tbody.appendChild(row);
    }
    // Check if json is an array and has at least one element
    if (Array.isArray(json) && json.length > 0) {
        // Create table headers
        const headers = Array.from(new Set(json.flatMap((item) => Object.keys(item))));
        const headerRow = document.createElement("tr");
        headers.forEach((header) => {
            const th = document.createElement("th");
            th.textContent = header;
            headerRow.appendChild(th);
        });
        thead.appendChild(headerRow);
        // Create table rows
        json.forEach((item) => createRow(item, headers, tbody));
    }
    else {
        // If JSON is not an array or is empty, create a simple table
        const headers = Object.keys(json);
        const headerRow = document.createElement("tr");
        headers.forEach((header) => {
            const th = document.createElement("th");
            th.textContent = header;
            headerRow.appendChild(th);
        });
        thead.appendChild(headerRow);
        createRow(json, headers, tbody);
    }
    table.appendChild(thead);
    table.appendChild(tbody);
    targetDiv.appendChild(table);
}
