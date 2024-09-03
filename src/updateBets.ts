import { findNextInSequence } from "./utils";

function simulateTyping(
  inputElement: HTMLInputElement,
  text: string,
  delay = 100
) {
  if (text === inputElement.value) {
    return;
  }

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

  const runnerBetInputs: Record<string, IPotBets> = {};

  for (var i = 0; i < potbets.length; i++) {
    if (potbets[i] instanceof HTMLElement) {
      const spans = potbets[i].getElementsByTagName("span");
      const spanText = (spans[0] as HTMLElement).innerText;
      const runnerMatch = spanText.match(/^[0-9]+\. (.*)$/);
      //console.log(JSON.stringify(spanText), runnerMatch);

      const { name, runnerData } = runnerMatch
        ? { name: runnerMatch[1], runnerData: data.runners[runnerMatch[1]] }
        : { name: spanText, runnerData: data.runners[spanText] };
      const diff = runnerData.difference.sigDiff;

      const betInput = runnerBetInputs[name] ?? { runnerData };

      runnerBetInputs[name] = betInput;

      const side = potbets[i].getAttribute("side");

      const inputs = potbets[i].getElementsByTagName("input");

      const potbet: IPotBet = {
        element: potbets[i] as HTMLElement,
        price: inputs[0],
        size: inputs[1],
      };

      if (side === "$ctrl.backBetsSide") {
        betInput.back = potbet;
      } else if (side === "$ctrl.layBetsSide") {
        betInput.lay = potbet;
      }

      /*
      const calcOdds =
        diff === 1
          ? runnerData.backPrice.odds
          : findNextInSequence(
              runnerData.backPrice.odds,
              Math.floor(diff / 2)
            ) ?? runnerData.backPrice.odds;

      const targetSize = orOne(20 / calcOdds).toFixed(2);

      const targetOdds = String(calcOdds);

      //console.log((inputs[0] as HTMLInputElement).value);
      if (inputs[0].value !== targetOdds) {
        simulateTyping(inputs[0], targetOdds, 150);
      }
      if (inputs[1].value !== targetSize) {
        simulateTyping(inputs[1], targetSize, 150);
      }
        */
    }

    Object.keys(runnerBetInputs).map((key) => {
      const potbets = runnerBetInputs[key];

      if (potbets.back && potbets.lay) {
        const backSize =
          (2 * potbets.runnerData.backPrice.odds) /
          potbets.runnerData.layPrice.odds;

        simulateTyping(
          potbets.back.price,
          String(potbets.runnerData.layPrice.odds),
          0
        );
        simulateTyping(potbets.back.size, backSize.toFixed(2), 150);

        simulateTyping(
          potbets.lay.price,
          String(potbets.runnerData.backPrice.odds),
          0
        );
        simulateTyping(potbets.lay.size, "2", 150);
      }
    });
  }
}

function orOne(theNum: number): number {
  return theNum >= 1 ? theNum : 1;
}
