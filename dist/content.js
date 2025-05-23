"use strict";
(() => {
  // src/colorscheme.ts
  var rgbToHex = (r, g, b) => {
    const toHex = (n) => Math.round(n).toString(16).padStart(2, "0");
    return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
  };
  var startColor = { r: 135, g: 206, b: 250 };
  var endColor = { r: 255, g: 99, b: 71 };
  var colorscheme = Array.from({ length: 1e4 }, (_, i) => {
    const ratio = i / 9999;
    const r = startColor.r + (endColor.r - startColor.r) * ratio;
    const g = startColor.g + (endColor.g - startColor.g) * ratio;
    const b = startColor.b + (endColor.b - startColor.b) * ratio;
    return rgbToHex(r, g, b);
  });

  // src/content.ts
  console.log("Content script loaded");
  function updateClock() {
    const clockElement = document.querySelector(".betext-clock");
    if (clockElement) {
      const now = /* @__PURE__ */ new Date();
      const hours = now.getHours().toString().padStart(2, "0");
      const minutes = now.getMinutes().toString().padStart(2, "0");
      const seconds = now.getSeconds().toString().padStart(2, "0");
      clockElement.textContent = `${hours}:${minutes}:${seconds}`;
    }
  }
  function cycle() {
    console.clear();
    console.log("Update clock");
    updateClock();
    processRunners();
  }
  var runnerData = {};
  function processRunners() {
    console.log("Process runners");
    const runners = document.querySelectorAll(".runner-line");
    let totalProb = 0;
    let runnerCount = 0;
    runners.forEach((runner) => {
      runnerCount++;
      const runnerName = runner.querySelector("h3.runner-name");
      const runnerNameStr = String(runnerName?.textContent);
      let runnerDataSpan = runner.querySelector(`#extdata-${runnerCount}`);
      if (!runnerDataSpan) {
        runnerDataSpan = document.createElement("span");
        runnerDataSpan.id = `extdata-${runnerCount}`;
        runnerDataSpan.textContent = "happy ";
        runnerName?.parentNode?.appendChild(runnerDataSpan);
      }
      const runnerOdds = runner.querySelectorAll("ours-price-button");
      const bestBack = runnerOdds[2];
      const bestBackOdds = Number(bestBack.querySelectorAll("label")[0].textContent);
      const prob = (100 / bestBackOdds).toFixed(2);
      runnerData[runnerNameStr] = runnerData[runnerNameStr] ?? {
        runnerDataSpan,
        runnerCount,
        runnername: runnerNameStr
      };
      runnerData[runnerNameStr].pct = Number(prob);
      totalProb += Number(prob);
    });
    Object.keys(runnerData).forEach((key) => {
      const rd = runnerData[key];
      const truepct = (rd.pct ?? 0) / totalProb * 100;
      const trueodds = 1 / ((rd.pct ?? 0) / totalProb);
      if (!rd.targetPct) {
        rd.targetPct = truepct;
        rd.targetOdds = trueodds;
      }
      const pctRounded = Math.floor(Number(rd.pct?.toFixed(2)) * 100);
      if (rd.runnerDataSpan) {
        const diff = (rd.pct ?? 0) - (rd.targetPct ?? 0);
        const diffPct = (diff > 0 ? "+" : "") + diff.toFixed(2);
        rd.runnerDataSpan.innerHTML = '<table border="1" width="320" >' + (rd.runnerCount == 1 ? `<tr>
        <th align="center" style="padding: 5px;">Target Pct</th>
        <th align="center" style="padding: 5px;">Target Odds</th>
        <th align="center" style="padding: 5px;">Current Pct</th>
        <th align="center" style="padding: 5px;">Diff</th>
        </tr>` : "") + '<tr style="background:' + colorscheme[pctRounded] + `"><td width="80" align="right" style="padding: 5px;">${rd.targetPct?.toFixed(2)}</td>
        <td width="80" align="right" style="padding: 5px;">${rd.targetOdds?.toFixed(2)}</td>
        <td width="80" align="right" style="padding: 5px;">${rd.pct?.toFixed(2)}</td>
        <td width="80" align="right" style="padding: 5px; color: ${diff > 0 ? "#ff4444" : "#44ff44"};">${diffPct}</td>
      </tr>
      </table>`;
      }
    });
  }
  if (!document.getElementById("betext-navbar")) {
    const style = document.createElement("style");
    style.textContent = `
  .betext-navbar {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    height: 40px;
    background-color:rgb(20, 20, 21);
    color: white;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 20px;
    z-index: 9999;
    font-family: Arial, sans-serif;
  }
  .betext-nav-links {
    display: flex;
    align-items: center;
  }
  .betext-clock {
    font-size: 16px;
    font-weight: 500;
    padding: 0 15px;
    color: #ffffff;
  }
  .betext-navbar a {
    color: white;
    text-decoration: none;
    padding: 0 15px;
    height: 100%;
    display: flex;
    align-items: center;
  }
  .betext-navbar a:hover {
    background-color: #434C5E;
  }
  body {
    margin-top: 40px !important;
  }
`;
    document.head.appendChild(style);
    const navbar = document.createElement("div");
    navbar.id = "betext-navbar";
    navbar.className = "betext-navbar";
    navbar.innerHTML = `
  <div class="betext-nav-links">
    <a href="/exchange/plus/">Home</a>
    <a href="/exchange/plus/horse-racing">Horse Racing</a>
    <a href="/exchange/plus/football">Football</a>
    <a href="/exchange/plus/cricket">Cricket</a>
    <a href="/exchange/plus/tennis">Tennis</a>
  </div>
  <div class="betext-clock"></div>
`;
    document.body.insertBefore(navbar, document.body.firstChild);
    setInterval(cycle, 1e3);
  }
  console.log("Content script injected on", window.location.href);
})();
