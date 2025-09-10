"use strict";
(() => {
  // src/waitforelement.ts
  function waitForElement(selector, timeout = 1e4) {
    return new Promise((resolve, reject) => {
      const element = document.querySelector(selector);
      if (element) {
        resolve(element);
        return;
      }
      const observer = new MutationObserver((mutations) => {
        const element2 = document.querySelector(selector);
        if (element2) {
          observer.disconnect();
          resolve(element2);
        }
      });
      observer.observe(document.body, {
        childList: true,
        subtree: true
      });
      setTimeout(() => {
        observer.disconnect();
        reject(new Error(`Element ${selector} not found within ${timeout}ms`));
      }, timeout);
    });
  }
})();
