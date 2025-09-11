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

    let outtable = "<table>";

    for (const [index, runner] of runners.entries()) {
      const runnername = runner.querySelector("h3.runner-name");
      const buttons = Array.from(runner.querySelectorAll("ours-price-button"));

      if (buttons.length < 4) {
        continue;
      }

      runnerData.push({
        name: runnername?.textContent,
        backPrice: buttons[2].querySelector("label")?.textContent,
        layPrice: buttons[3].querySelector("label")?.textContent,
        runner,
        backButton: buttons[2],
        layButton: buttons[3],
      });
    }

    runnerData.forEach((runner) => {
      outtable +=
        "<tr><td>" +
        runner.name +
        "</td><td>" +
        runner.backPrice +
        "</td><td>" +
        runner.layPrice +
        "</td></tr>";
    });

    outtable += "</table>";

    consoleoutput.innerHTML += outtable;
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
