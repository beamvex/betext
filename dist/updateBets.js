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
          const inputs = potbets[i].getElementsByTagName("input");
          simulateTyping(
            inputs[0],
            String(data.runners[runnerMatch[1]].backPrice.odds),
            150
          );
          simulateTyping(inputs[1], "1", 150);
        }
      }
    }
  }
})();
