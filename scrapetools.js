System.register("interface", [], function (exports_1, context_1) {
    "use strict";
    var __moduleName = context_1 && context_1.id;
    return {
        setters: [],
        execute: function () {
        }
    };
});
System.register("scrapetools", [], function (exports_2, context_2) {
    "use strict";
    var __moduleName = context_2 && context_2.id;
    function getBetData(opb) {
        var message = { runners: {}, raceName: "" };
        for (var i = 0; i < opb.length; i++) {
            var runner = opb[i];
            var runnerName = "unk";
            var back = { odds: 0, size: 0, pct: 0 };
            var lay = { odds: 0, size: 0, pct: 0 };
            var runnerData = { backPrice: back, layPrice: lay };
            var cells = runner.getElementsByTagName("td");
            for (var j = 0; j < cells.length; j++) {
                if (j == 0) {
                    var h3s = cells[j].getElementsByTagName("h3");
                    if (h3s && h3s.length > 0) {
                        runnerName = h3s[0].innerText;
                    }
                }
                else if (j == 2) {
                    var lables = cells[j].getElementsByTagName("label");
                    if (lables && lables.length > 0) {
                        back.odds = Number(lables[0].innerText);
                    }
                }
            }
            message.runners[runnerName] = runnerData;
        }
        return message;
    }
    exports_2("getBetData", getBetData);
    return {
        setters: [],
        execute: function () {
        }
    };
});
