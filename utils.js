System.register("utils", [], function (exports_1, context_1) {
    "use strict";
    var __moduleName = context_1 && context_1.id;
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
    exports_1("waitForElement", waitForElement);
    return {
        setters: [],
        execute: function () {
        }
    };
});
