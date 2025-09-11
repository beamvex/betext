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
  createConsole().then((newConsolediv) => {
    document.body.appendChild(newConsolediv);
  });
} else {
  console.log("Console already exists, skipping creation");
}

// Code to be executed on the page
console.log("Content script injected on", window.location.href);

async function createConsole() {
  const consolediv = document.createElement("div");
  consolediv.id = "consolediv";
  consolediv.style.width = "100%";
  consolediv.style.border = "none";
  consolediv.style.height = "260px";
  consolediv.style.backgroundColor = "#0f0f0f";
  consolediv.style.position = "fixed";
  consolediv.style.bottom = "20px";
  consolediv.style.zIndex = "1";
  consolediv.style.overflow = "hidden";
  consolediv.style.opacity = "0.75";

  try {
    const response = await fetch(chrome.runtime.getURL("console.html"));
    const htmlContent = await response.text();
    consolediv.innerHTML = htmlContent;
  } catch (error) {
    console.error("Failed to load console.html:", error);
    consolediv.innerHTML = "<h1>Console (fallback)</h1>";
  }

  return consolediv;
}
