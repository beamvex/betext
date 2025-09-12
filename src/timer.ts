(() => {
  let consoleoutput = document.getElementById("console-output");
  if (!consoleoutput) {
    console.log("console not found");
  } else {
    consoleoutput.innerHTML =
      "Timer script injected on " +
      window.location.href +
      " at " +
      new Date().toLocaleString() +
      "<br>";

    const runnerData = [];

    const runners = Array.from(document.querySelectorAll("tr.runner-line"));
    consoleoutput.innerHTML += "Found " + runners.length + " runners<br>";

    let outtable = "<table border='1'>";
    let lowestMidPrice = 0;
    

    for (const [index, runner] of runners.entries()) {
      const runnername = runner.querySelector("h3.runner-name");
      const buttons = Array.from(runner.querySelectorAll("ours-price-button"));

      if (buttons.length < 4) {
        continue;
      }

      const backPrice = Number(buttons[2].querySelector("label")?.textContent);
      const layPrice = Number(buttons[3].querySelector("label")?.textContent);

      const midPrice = (backPrice + layPrice) / 2;

      if (midPrice < runnerData[lowestMidPrice]?.midPrice) {
        lowestMidPrice = index;
      }      

      
      runnerData.push({
        name: runnername?.textContent,
        midPrice,
        backPrice,
        layPrice,
        runner,
        backButton: buttons[2],
        layButton: buttons[3],
      });
    }

    runnerData.forEach((runner) => {
      outtable +=
        "<tr><td style='text-align: left; padding: 5px;'>" +
        runner.name +
        "</td><td style='text-align: right; padding: 5px;'>" +
        runner.backPrice +
        "</td><td style='text-align: right; padding: 5px;'>" +
        runner.layPrice + 
        "</td><td style='text-align: right; padding: 5px;'>" +
        runner.midPrice +
        "</td></tr>";
    });

    outtable += "</table>";

    consoleoutput.innerHTML += outtable;

    consoleoutput.innerHTML += "Lowest mid price: " + runnerData[lowestMidPrice]?.name + " " + runnerData[lowestMidPrice]?.backPrice + " " + runnerData[lowestMidPrice]?.layPrice + " " + runnerData[lowestMidPrice]?.midPrice;

    pressTheButton(runnerData[lowestMidPrice]?.backButton);
    pressTheButton(runnerData[lowestMidPrice]?.layButton);
  }

  function pressTheButton(button: Element) {
    const actualButton = button.querySelector("button");
    if (actualButton?.getAttribute("is-pressed") !== "true") {
      // Simulate proper mouse click with events
      const clickEvent = new MouseEvent("click", {
        view: window,
        bubbles: true,
        cancelable: true,
        clientX: 0,
        clientY: 0,
      });
      actualButton?.dispatchEvent(clickEvent);
    }
  }
})();
