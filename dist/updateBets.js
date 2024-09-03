"use strict";
(() => {
  // src/updateBets.ts
  function simulateTyping(inputElement, text, delay = 100) {
    if (text === inputElement.value) {
      return;
    }
    inputElement.value = "";
    let index = 0;
    function typeCharacter() {
      if (index < text.length) {
        inputElement.value += text[index];
        index++;
        inputElement.dispatchEvent(new Event("input"));
        setTimeout(typeCharacter, delay);
      }
    }
    typeCharacter();
  }
  function updateBets(data) {
    const potbets = document.getElementsByTagName("betslip-potential-bet");
    const runnerBetInputs = {};
    for (var i = 0; i < potbets.length; i++) {
      if (potbets[i] instanceof HTMLElement) {
        const spans = potbets[i].getElementsByTagName("span");
        const spanText = spans[0].innerText;
        const runnerMatch = spanText.match(/^[0-9]+\. (.*)$/);
        const { name, runnerData } = runnerMatch ? { name: runnerMatch[1], runnerData: data.runners[runnerMatch[1]] } : { name: spanText, runnerData: data.runners[spanText] };
        const diff = runnerData.difference.sigDiff;
        const betInput = runnerBetInputs[name] ?? { runnerData };
        runnerBetInputs[name] = betInput;
        const side = potbets[i].getAttribute("side");
        const inputs = potbets[i].getElementsByTagName("input");
        const potbet = {
          element: potbets[i],
          price: inputs[0],
          size: inputs[1]
        };
        if (side === "$ctrl.backBetsSide") {
          betInput.back = potbet;
        } else if (side === "$ctrl.layBetsSide") {
          betInput.lay = potbet;
        }
      }
      Object.keys(runnerBetInputs).map((key) => {
        const potbets2 = runnerBetInputs[key];
        if (potbets2.back && potbets2.lay) {
          const backSize = 2 * potbets2.runnerData.backPrice.odds / potbets2.runnerData.layPrice.odds;
          simulateTyping(
            potbets2.back.price,
            String(potbets2.runnerData.layPrice.odds),
            0
          );
          simulateTyping(potbets2.back.size, backSize.toFixed(2), 150);
          simulateTyping(
            potbets2.lay.price,
            String(potbets2.runnerData.backPrice.odds),
            0
          );
          simulateTyping(potbets2.lay.size, "2", 150);
        }
      });
    }
  }
})();
