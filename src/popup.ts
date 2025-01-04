document.addEventListener("DOMContentLoaded", () => {
  const button = document.getElementById("docalcs") as HTMLButtonElement;
  button.addEventListener("click", () => {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      if (tabs[0].id) {
        chrome.scripting.executeScript({
          target: { tabId: tabs[0].id },
          func: () => {
            console.clear();

            const divsWithClass = document.querySelectorAll("tr.runner-line");

            let totalPct = 0;

            const runnerData: Array<{ runnername?: string; pct?: number }> = [];

            // Iterate over the found divs
            divsWithClass.forEach((div) => {
              const runnername = div.querySelector("div.name");

              const prices = div.querySelectorAll("ours-price-button");

              prices.forEach((price) => {
                if (price.getAttribute("type") === "back") {
                  const button = price.querySelector("button");
                  if (button?.getAttribute("is-best-selection") === "true") {
                    const labels = button.querySelectorAll("label");

                    const pct = 100 / Number(labels[0].textContent);
                    totalPct += pct;
                    runnerData.push({
                      runnername: String(runnername?.textContent),
                      pct,
                    });
                  }
                }
              });
            });

            runnerData.forEach((rd) => {
              const truepct = ((rd.pct ?? 0) / totalPct) * 100;
              const trueodds = 1 / ((rd.pct ?? 0) / totalPct);

              console.log(
                rd.runnername,
                rd.pct?.toFixed(2),
                truepct.toFixed(2),
                trueodds.toFixed(2)
              );
            });

            console.log(totalPct);
          },
        });
      }
    });
  });
});
