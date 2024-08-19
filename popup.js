document.addEventListener("DOMContentLoaded", function () {
    var button = document.getElementById("changeColor");
    button.addEventListener("click", function () {
        chrome.tabs.query({ active: true, currentWindow: true }, function (tabs) {
            if (tabs[0].id) {
                chrome.scripting.executeScript({
                    target: { tabId: tabs[0].id },
                    func: function () {
                        document.body.style.backgroundColor = "lightgreen";
                    },
                });
            }
        });
    });
});
