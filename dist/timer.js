"use strict";
(() => {
  // src/timer.ts
  var consoleoutput = document.getElementById("console-output");
  if (!consoleoutput) {
    console.log("console not found");
  } else {
    consoleoutput.innerHTML = "Timer script injected on " + window.location.href + " at " + (/* @__PURE__ */ new Date()).toLocaleString() + "<br>";
    const runners = Array.from(document.querySelectorAll("tr.runner-line"));
    consoleoutput.innerHTML += "Found " + runners.length + " runners<br>";
    let outtable = "<table>";
    for (const runner of runners) {
      const runnername = runner.querySelector("h3.runner-name");
      const buttons = Array.from(runner.querySelectorAll("ours-price-button"));
      const backButton = buttons[2];
      const layButton = buttons[3];
      const backLabels = Array.from(backButton.querySelectorAll("label"));
      const layLabels = Array.from(layButton.querySelectorAll("label"));
      outtable += "<tr><td>" + runnername?.textContent + "</td><td>" + backLabels[0].textContent + "</td><td>" + layLabels[0].textContent + "</td></tr>";
    }
    outtable += "</table>";
    consoleoutput.innerHTML += outtable;
  }
})();
