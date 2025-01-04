document.addEventListener("DOMContentLoaded", () => {
  const button = document.getElementById("docalcs") as HTMLButtonElement;
  button.addEventListener("click", () => {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      if (tabs[0].id) {
        chrome.scripting.executeScript({
          target: { tabId: tabs[0].id },
          func: () => {
            console.clear();
            console.log("insane");
            const divsWithClass = document.querySelectorAll("tr.runner-line");

            // Iterate over the found divs
            divsWithClass.forEach((div) => {
              const runnername = div.querySelector("div.name");

              const prices = div.querySelectorAll("ours-price-button");

              // Do something with each div, for example:
              console.log(runnername.textContent);

              prices.forEach((price) => {
                if (price.getAttribute("type") === "back") {
                  const button = price.querySelector("button");
                  if (button?.getAttribute("is-best-selection") === "true") {
                    console.log(button.textContent);
                  }
                }
              });
            });
          },
        });
      }
    });
  });
});
