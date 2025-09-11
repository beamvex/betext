import { waitForElement } from "./waitforelement";

console.log("Content script loaded");

function cycle() {
  console.clear();

  processRunners();
}

type RunnerData = {
  runnername?: string;
  pct?: number;
  lowestPct?: number;
  runnerCount?: number;
  runnerDataSpan?: Element;
  targetPct?: number;
  targetOdds?: number;
};

const runnerData: Record<string, RunnerData> = {};

function processRunners() {
  console.log("Process runners");
}

// Check if console already exists
let consolediv = document.getElementById("consolediv");
if (!consolediv) {
  console.log("console not found going to create it");
  consolediv = createConsole();

  waitForElement("div.right-side-column")
    .then((rightSideColumn) => {
      rightSideColumn.appendChild(consolediv!);
      console.log("Frame injected into div.right-side-column");
    })
    .catch((error) => {
      console.warn(
        "div.right-side-column not found, falling back to document.body:",
        error.message
      );
      document.body.appendChild(consolediv!);
    });
} else {
  console.log("Console already exists, skipping creation");
}

// Code to be executed on the page
console.log("Content script injected on", window.location.href);

function createConsole() {
  const consolediv = document.createElement("div");
  consolediv.id = "consolediv";
  consolediv.style.width = "100%";
  consolediv.style.border = "none";
  consolediv.style.height = "60px";
  consolediv.style.backgroundColor = "#f0f0f0";

  consolediv.innerHTML = "<h1>Console</h1>";
  return consolediv;
}
