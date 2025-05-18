import { getBetData } from "./getPriceData";
import { updateBets } from "./updateBets";
import { waitForElement } from "./waitforelement";
import type { IRace } from "./interface";
import { colorscheme } from "./colorscheme";

console.log("Content script loaded");

// Update clock function
function updateClock() {
  const clockElement = document.querySelector('.betext-clock');
  if (clockElement) {
    const now = new Date();
    const hours = now.getHours().toString().padStart(2, '0');
    const minutes = now.getMinutes().toString().padStart(2, '0');
    const seconds = now.getSeconds().toString().padStart(2, '0');
    clockElement.textContent = `${hours}:${minutes}:${seconds}`;
  }
}

function cycle() {
  console.clear();
  console.log("Update clock");
  updateClock();

  processRunners();
}

function processRunners() {
  console.log("Process runners");

  const runners = document.querySelectorAll(".runner-line");

  const runnerData: Array<{ runnername?: string; pct?: number; runnerCount?: number, runnerDataSpan?: Element }> = [];
  let totalProb = 0;
  let runnerCount = 0;

  runners.forEach((runner) => {

    runnerCount++;
    const runnerName = runner.querySelector("h3.runner-name");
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
    runnerData.push({
      runnerDataSpan,
      runnerCount,
      runnername: String(runnerName?.textContent),
      pct: Number(prob),
    });
    totalProb += Number(prob);
  });

  runnerData.forEach((rd) => {
    const truepct = ((rd.pct ?? 0) / totalProb) * 100;
    const trueodds = 1 / ((rd.pct ?? 0) / totalProb);

    if (rd.runnerDataSpan) {

      rd.runnerDataSpan.innerHTML = '<table border="1" width="450" >' +
      (rd.runnerCount == 1 ? "<tr><th>Pct</th><th>True Pct</th><th>True Odds</th></tr>": "") + 
      '<tr style="background:' + colorscheme[Math.floor(Math.random() * colorscheme.length)] + '"><td width="150" align="right" style="padding-right: 5px;">' +
        
        rd.pct?.toFixed(2) + '</td><td width="150" align="right" style="padding-right: 5px;">' +
        truepct.toFixed(2) + '</td><td width="150" align="right" style="padding-right: 5px;">' +
        trueodds.toFixed(2) + '</td></tr></table>';
    }
  });
}

// Create and inject the navigation bar
if (!document.getElementById("betext-navbar")) {

  // Add custom CSS for the navigation bar
  const style = document.createElement('style');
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

  const navbar = document.createElement('div');
  navbar.id = "betext-navbar";
  navbar.className = 'betext-navbar';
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

  // Update clock every second
  setInterval(cycle, 1000);
}

// Code to be executed on the page
console.log("Content script injected on", window.location.href);

