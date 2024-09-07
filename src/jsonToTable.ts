export function jsonToTable(
  json: any,
  divId: string | HTMLDivElement,
  level: number = 0,
  filterCallback?: (key: string, value: any) => boolean,
  formatCallback?: (key: string, value: any) => string
): void {
  const targetDiv =
    typeof divId === "string" ? document.getElementById(divId) : divId;

  if (!targetDiv) {
    console.error(`Div with id "${divId}" not found.`);
    return;
  }

  // Clear the target div
  targetDiv.innerHTML = "";

  const table = document.createElement("table");
  table.classList.add(`table-level-${level}`);

  const tbody = document.createElement("tbody");

  function createRowWithHeadersOnLeft(
    item: any,
    headers: string[],
    tbody: HTMLTableSectionElement
  ) {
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
      } else {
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

  function createRowWithHeadersOnTop(
    item: any,
    headers: string[],
    tbody: HTMLTableSectionElement
  ) {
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
      } else {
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

  const headers =
    Array.isArray(json) && json.length > 0
      ? Object.keys(json[0])
      : Object.keys(json);

  if (level % 2 === 0) {
    // Level is even: headers on the left
    if (Array.isArray(json)) {
      json.forEach((item: any) =>
        createRowWithHeadersOnLeft(item, Object.keys(item), tbody)
      );
    } else {
      createRowWithHeadersOnLeft(json, headers, tbody);
    }
  } else {
    // Level is odd: headers on the top
    if (Array.isArray(json)) {
      json.forEach((item: any) =>
        createRowWithHeadersOnTop(item, Object.keys(item), tbody)
      );
    } else {
      createRowWithHeadersOnTop(json, headers, tbody);
    }
  }

  table.appendChild(tbody);
  targetDiv.appendChild(table);
}

export function simpleJsonToTable(
  jsonArray: Array<Record<string, any>>, // Expecting an array of objects
  divId: string | HTMLDivElement,
  filterCallback?: (key: string, value: any) => boolean,
  formatCallback?: (key: string, value: any) => string,
  classCallback?: (key: string, value: any) => string
): void {
  const targetDiv =
    typeof divId === "string" ? document.getElementById(divId) : divId;

  if (!targetDiv) {
    console.error(`Div with id "${divId}" not found.`);
    return;
  }

  // Clear the target div
  targetDiv.innerHTML = "";

  // Create the table and its body
  const table = document.createElement("table");
  const thead = document.createElement("thead");
  const tbody = document.createElement("tbody");

  if (jsonArray.length === 0) {
    targetDiv.appendChild(table);
    return; // Return early if the array is empty
  }

  // Get headers from the first object
  const headers = Object.keys(jsonArray[0]).filter(
    (key) => !filterCallback || filterCallback(key, jsonArray[0][key])
  );

  // Create header row
  const headerRow = document.createElement("tr");
  headers.forEach((header) => {
    const th = document.createElement("th");
    th.textContent = header;
    headerRow.appendChild(th);
  });
  thead.appendChild(headerRow);

  // Create table rows
  jsonArray.forEach((item) => {
    const row = document.createElement("tr");
    headers.forEach((header) => {
      const td = document.createElement("td");

      const value = item[header];

      if (classCallback) {
        td.className = classCallback(header, value);
      }

      td.textContent = formatCallback
        ? formatCallback(header, value)
        : value
        ? value.toString()
        : "";
      row.appendChild(td);
    });
    tbody.appendChild(row);
  });

  table.appendChild(thead);
  table.appendChild(tbody);
  targetDiv.appendChild(table);
}
