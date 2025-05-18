"use strict";
(() => {
  // src/colorscheme.ts
  var rgbToHex = (r, g, b) => {
    const toHex = (n) => Math.round(n).toString(16).padStart(2, "0");
    return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
  };
  var startColor = { r: 135, g: 206, b: 250 };
  var endColor = { r: 255, g: 99, b: 71 };
  var colorscheme = Array.from({ length: 1e4 }, (_, i) => {
    const ratio = i / 9999;
    const r = startColor.r + (endColor.r - startColor.r) * ratio;
    const g = startColor.g + (endColor.g - startColor.g) * ratio;
    const b = startColor.b + (endColor.b - startColor.b) * ratio;
    return rgbToHex(r, g, b);
  });
})();
