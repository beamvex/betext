import { findNumberIndex } from "./utils";

export function getPriceData(
  labels: HTMLCollectionOf<HTMLLabelElement>,
  price: IPrice
): void {
  price.odds = Number(labels[0].innerText);
  price.size = Number(labels[1].innerText.substring(1));
  price.pct = 100 / price.odds;
}

export function getBetData(opb: HTMLCollectionOf<Element>): IRace {
  const message: IRace = { runners: {}, raceName: "" };

  for (let i = 0; i < opb.length; i++) {
    const runner = opb[i];
    let runnerName = "unk";
    const back: IPrice = { odds: 0, size: 0, pct: 0 };
    const lay: IPrice = { odds: 0, size: 0, pct: 0 };
    const difference: IDifference = { numericDiff: 0, sigDiff: 0 };
    const runnerData: IRunner = {
      backPrice: back,
      difference,
      layPrice: lay,
      backPressed: false,
    };

    const cells = runner.getElementsByTagName("td");

    for (let j = 0; j < cells.length; j++) {
      if (j == 0) {
        const h3s = cells[j].getElementsByTagName("h3");
        if (h3s && h3s.length > 0) {
          runnerName = h3s[0].innerText;
        }
      } else if (j == 3) {
        const labels = cells[j].getElementsByTagName("label");
        if (labels && labels.length > 0) {
          getPriceData(labels, back);
        }
        const buttons = cells[j].getElementsByTagName("button");

        if (buttons && buttons.length > 0) {
          const pressed = buttons[0].getAttribute("is-pressed");
          runnerData.backPressed = pressed === "true";
        }
      } else if (j == 4) {
        const labels = cells[j].getElementsByTagName("label");
        if (labels && labels.length > 0) {
          getPriceData(labels, lay);
        }
      }
    }

    difference.numericDiff = lay.odds - back.odds;
    difference.sigDiff = findNumberIndex(lay.odds) - findNumberIndex(back.odds);

    message.runners[runnerName] = runnerData;
  }
  return message;
}
