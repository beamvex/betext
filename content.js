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
System.register("utils", [], function (exports_3, context_3) {
    "use strict";
    var __moduleName = context_3 && context_3.id;
    function waitForElement(selector, callback, timeoutCallback, timeoutDuration) {
        if (timeoutDuration === void 0) { timeoutDuration = 5000; }
        var currurl = window.location.href;
        var element = document.querySelector(selector);
        if (element) {
            callback(element);
            return;
        }
        var observer = new MutationObserver(function (mutations, obs) {
            if (window.location.href === currurl) {
                var element_1 = document.querySelector(selector);
                if (element_1) {
                    timeoutId && clearTimeout(timeoutId);
                    callback(element_1);
                    obs.disconnect();
                }
            }
            else {
                obs.disconnect();
            }
        });
        observer.observe(document, {
            childList: true,
            subtree: true,
        });
        var timeoutId = timeoutCallback
            ? setTimeout(function () {
                observer.disconnect();
                timeoutCallback();
            }, timeoutDuration)
            : null;
    }
    exports_3("waitForElement", waitForElement);
    return {
        setters: [],
        execute: function () {
        }
    };
});
System.register("content", ["scrapetools", "utils"], function (exports_4, context_4) {
    "use strict";
    var scrapetools_1, utils_1;
    var __moduleName = context_4 && context_4.id;
    return {
        setters: [
            function (scrapetools_1_1) {
                scrapetools_1 = scrapetools_1_1;
            },
            function (utils_1_1) {
                utils_1 = utils_1_1;
            }
        ],
        execute: function () {
            console.log("Content script loaded");
            // Code to be executed on the page
            console.log("Content script injected on", window.location.href);
            // More complex actions can be performed here
            // Example: Alert the URL of the current page
            console.log("This script is running on: " + window.location.href);
            // injected-script.js
            utils_1.waitForElement("button.rh-back-all", function (button) {
                var opb = document.getElementsByClassName("runner-line");
                var message = scrapetools_1.getBetData(opb);
                // Simulate a click event
                if (button instanceof HTMLButtonElement) {
                    button.click();
                    console.log("Button clicked");
                }
                else {
                    console.log("Button not found");
                }
                // Injected or Content Script
                chrome.runtime.sendMessage({
                    type: "TO_DEVTOOLS",
                    message: message,
                });
            }, function () {
                console.log("timed out");
                chrome.runtime.sendMessage({
                    type: "TO_DEVTOOLS",
                    message: "timed out",
                });
            });
            chrome.runtime.sendMessage({
                type: "TO_DEVTOOLS",
                message: "running on page " + window.location.href,
            });
        }
    };
});
