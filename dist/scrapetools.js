"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getBetData = getBetData;
function getBetData(opb) {
    const message = {};
    for (let i = 0; i < opb.length; i++) {
        const runnerData = {};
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
