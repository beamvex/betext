"use strict";
(() => {
  // src/updateBets.ts
  function simulateTyping(inputElement, text, delay = 100) {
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
    for (var i = 0; i < potbets.length; i++) {
      if (potbets[i] instanceof HTMLElement) {
        const spans = potbets[i].getElementsByTagName("span");
        const spanText = spans[0].innerText;
        const runnerMatch = spanText.match(/^[0-9]+\. (.*)$/);
        if (runnerMatch) {
          const runnerData = data.runners[runnerMatch[1]].backPrice;
          const inputs = potbets[i].getElementsByTagName("input");
          const targetOdds = String(runnerData.odds);
          const targetSize = runnerData.pct.toFixed(2);
          if (inputs[0].value !== targetOdds) {
            simulateTyping(inputs[0], targetOdds, 150);
          }
          if (inputs[1].value !== targetSize) {
            simulateTyping(inputs[1], targetSize, 150);
          }
        }
      }
    }
  }
})();
