export function getBetData(
  opb: HTMLCollectionOf<Element>
): Record<string, any> {
  const message: Record<string, any> = {};

  for (let i = 0; i < opb.length; i++) {
    const runnerData: Record<string, any> = {};
    const runner = opb[i];
    let runnerName = "unk";

    const cells = runner.getElementsByTagName("td");

    for (let j = 0; j < cells.length; j++) {
      if (j == 0) {
        const h3s = cells[j].getElementsByTagName("h3");
        if (h3s && h3s.length > 0) {
          runnerName = h3s[0].innerText;
        }
      }
    }

    message[runnerName] = runnerData;
  }
  return message;
}
