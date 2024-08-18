import { IPrice, IRace, IRunner } from "./interface";

export function getBetData(opb: HTMLCollectionOf<Element>): IRace {
  const message: IRace = { runners: {}, raceName: "" };

  for (let i = 0; i < opb.length; i++) {
    const runner = opb[i];
    let runnerName = "unk";
    const back: IPrice = { odds: 0, size: 0, pct: 0 };
    const lay: IPrice = { odds: 0, size: 0, pct: 0 };
    const runnerData: IRunner = { backPrice: back, layPrice: lay };

    const cells = runner.getElementsByTagName("td");

    for (let j = 0; j < cells.length; j++) {
      if (j == 0) {
        const h3s = cells[j].getElementsByTagName("h3");
        if (h3s && h3s.length > 0) {
          runnerName = h3s[0].innerText;
        }
      } else if (j == 2) {
        const lables = cells[j].getElementsByTagName("label");
        if (lables && lables.length > 0) {
          back.odds = Number(lables[0].innerText);
        }
      }
    }

    message.runners[runnerName] = runnerData;
  }
  return message;
}
