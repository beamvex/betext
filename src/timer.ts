(() => {
  console.clear();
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
    consolediv.style.width = "800px";
    consolediv.style.border = "none";
    //consolediv.style.height = "100vh";
    consolediv.style.backgroundColor = "#0f0f0f";
    consolediv.style.position = "fixed";
    consolediv.style.right = "0px";
    consolediv.style.top = "600px";
    consolediv.style.bottom = "20px";
    consolediv.style.zIndex = "1000";
    consolediv.style.overflow = "auto";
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

  let consoleoutput = document.getElementById("console-output");

  if (!consoleoutput) {
    console.log("console not found");
    return;
  }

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

  consoleoutput.innerHTML +=
    "Lowest mid price: " +
    runnerData[lowestMidPrice]?.name +
    " " +
    runnerData[lowestMidPrice]?.backPrice +
    " " +
    runnerData[lowestMidPrice]?.layPrice +
    " " +
    runnerData[lowestMidPrice]?.midPrice;

  for (const [index, runner] of runnerData.entries()) {
    if (index === lowestMidPrice) {
      pressTheButton(runner.backButton);
      pressTheButton(runner.layButton);
    } else {
      pressTheButton(runner.backButton, false);
      pressTheButton(runner.layButton, false);
    }
  }

  updateBets(runnerData);

  function pressTheButton(button: Element, shouldPress: boolean = true) {
    const actualButton = button.querySelector("button");
    const isPressed = actualButton?.getAttribute("is-pressed");
    if (
      (shouldPress && isPressed !== "true") ||
      (!shouldPress && isPressed === "true")
    ) {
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

  function simulateTyping(inputElement: HTMLInputElement, text: string) {
    // Clear the input first
    inputElement.value = "";

    // Focus the input
    inputElement.focus();

    // Simulate typing each character
    for (let i = 0; i < text.length; i++) {
      const char = text[i];

      // Add character to input
      inputElement.value += char;

      // Dispatch input event
      const inputEvent = new Event("input", {
        bubbles: true,
        cancelable: true,
      });
      inputElement.dispatchEvent(inputEvent);

      // Dispatch change event for the last character
      if (i === text.length - 1) {
        const changeEvent = new Event("change", {
          bubbles: true,
          cancelable: true,
        });
        inputElement.dispatchEvent(changeEvent);
      }
    }

    // Blur the input
    inputElement.blur();
  }

  function updateBets(runnersData: any[]) {
    const potbacks = Array.from(
      document.querySelectorAll("section.betslip__potential-bet--back")
    );
    const potlays = Array.from(
      document.querySelectorAll("section.betslip__potential-bet--lay")
    );
    for (const potbet of potbacks) {
      const name = potbet.querySelector("span");
      const runnerData = runnersData.find(
        (rd) => rd.name === name?.textContent
      );
      console.log(name?.textContent);
      const inputs = Array.from(potbet.querySelectorAll("input"));
      console.log(inputs[0].value, inputs[1].value);
      if (runnerData?.layPrice !== Number(inputs[0].value)) {
        simulateTyping(inputs[0], String(runnerData?.layPrice));
      }
      if (inputs[1].value !== "2") {
        simulateTyping(inputs[1], "2");
      }
    }
    for (const potbet of potlays) {
      const name = potbet.querySelector("span");
      const runnerData = runnersData.find(
        (rd) => rd.name === name?.textContent
      );
      console.log(name?.textContent);
      const inputs = Array.from(potbet.querySelectorAll("input"));
      console.log(inputs[0].value, inputs[1].value);
      if (runnerData?.backPrice !== Number(inputs[0].value)) {
        simulateTyping(inputs[0], String(runnerData?.backPrice));
      }
      if (inputs[1].value !== "2") {
        simulateTyping(inputs[1], "2");
      }
    }
  }
})();
