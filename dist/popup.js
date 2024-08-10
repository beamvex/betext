"use strict";
document.addEventListener("DOMContentLoaded", () => {
    const button = document.getElementById("changeColor");
    button.addEventListener("click", () => {
        chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
            if (tabs[0].id) {
                chrome.scripting.executeScript({
                    target: { tabId: tabs[0].id },
                    function: () => {
                        document.body.style.backgroundColor = "lightgreen";
                    },
                });
            }
        });
    });
});
