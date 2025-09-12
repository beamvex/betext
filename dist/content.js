"use strict";
(() => {
  // src/content.ts
  console.log("Content script loaded");
  var consolediv = document.getElementById("consolediv");
  if (!consolediv) {
    console.log("console not found going to create it");
    createConsole().then((newConsolediv) => {
      document.body.appendChild(newConsolediv);
    });
  } else {
    console.log("Console already exists, skipping creation");
  }
  console.log("Content script injected on", window.location.href);
  async function createConsole() {
    const consolediv2 = document.createElement("div");
    consolediv2.id = "consolediv";
    consolediv2.style.width = "800px";
    consolediv2.style.border = "none";
    consolediv2.style.backgroundColor = "#0f0f0f";
    consolediv2.style.position = "fixed";
    consolediv2.style.right = "0px";
    consolediv2.style.top = "600px";
    consolediv2.style.bottom = "20px";
    consolediv2.style.zIndex = "1000";
    consolediv2.style.overflow = "auto";
    consolediv2.style.opacity = "0.75";
    try {
      const response = await fetch(chrome.runtime.getURL("console.html"));
      const htmlContent = await response.text();
      consolediv2.innerHTML = htmlContent;
    } catch (error) {
      console.error("Failed to load console.html:", error);
      consolediv2.innerHTML = "<h1>Console (fallback)</h1>";
    }
    return consolediv2;
  }
})();
