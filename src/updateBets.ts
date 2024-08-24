import { findNextInSequence } from "./utils";

function simulateTyping(
  inputElement: HTMLInputElement,
  text: string,
  delay = 100
) {
  // Clear any existing value in the input box
  inputElement.value = "";

  let index = 0;

  function typeCharacter() {
    if (index < text.length) {
      inputElement.value += text[index];
      index++;
      // Trigger input event to simulate real typing
      inputElement.dispatchEvent(new Event("input"));
      // Schedule the next character
      setTimeout(typeCharacter, delay);
    }
  }

  // Start typing
  typeCharacter();
}

export function updateBets(data: IRace): void {
  const potbets = document.getElementsByTagName("betslip-potential-bet");

  for (var i = 0; i < potbets.length; i++) {
    if (potbets[i] instanceof HTMLElement) {
      const spans = potbets[i].getElementsByTagName("span");
      const spanText = (spans[0] as HTMLElement).innerText;
      const runnerMatch = spanText.match(/^[0-9]+\. (.*)$/);
      //console.log(JSON.stringify(spanText), runnerMatch);
      if (runnerMatch) {
        const runnerData = data.runners[runnerMatch[1]];
        const diff = runnerData.difference.sigDiff;

        const calcOdds =
          diff === 1
            ? runnerData.backPrice.odds
            : findNextInSequence(
                runnerData.backPrice.odds,
                Math.floor(diff / 2)
              ) ?? runnerData.backPrice.odds;

        const targetSize = orOne(20 / calcOdds).toFixed(2);

        const targetOdds = String(calcOdds);

        const inputs = potbets[i].getElementsByTagName("input");
        //console.log((inputs[0] as HTMLInputElement).value);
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

function orOne(theNum: number): number {
  return theNum >= 1 ? theNum : 1;
}
