"use strict";
(() => {
  // src/content.ts
  console.log("Content script loaded");
  var consolediv = document.getElementById("consolediv");
  if (!consolediv) {
    console.log("console not found going to create it");
    consolediv = createConsole();
    document.body.appendChild(consolediv);
  } else {
    console.log("Console already exists, skipping creation");
  }
  console.log("Content script injected on", window.location.href);
  function createConsole() {
    const consolediv2 = document.createElement("div");
    consolediv2.id = "consolediv";
    consolediv2.style.width = "100%";
    consolediv2.style.border = "none";
    consolediv2.style.height = "260px";
    consolediv2.style.backgroundColor = "#0f0f0f";
    consolediv2.style.position = "fixed";
    consolediv2.style.bottom = "60px";
    consolediv2.style.zIndex = "1";
    consolediv2.innerHTML = "<h1>Console</h1>";
    return consolediv2;
  }
})();
