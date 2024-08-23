"use strict";
(() => {
  // src/waitforelement.ts
  function waitForElement(selector, callback, timeoutCallback, timeoutDuration = 5e3) {
    const currurl = window.location.href;
    const element = document.querySelector(selector);
    let fired = false;
    if (element) {
      callback(element);
      return;
    }
    const observer = new MutationObserver((mutations, obs) => {
      if (window.location.href === currurl) {
        const element2 = document.querySelector(selector);
        if (element2) {
          fired = true;
          timeoutId && clearTimeout(timeoutId);
          callback(element2);
          obs.disconnect();
        }
      } else {
        obs.disconnect();
      }
    });
    observer.observe(document, {
      childList: true,
      subtree: true
    });
    const timeoutId = timeoutCallback ? setTimeout(() => {
      if (window.location.href === currurl) {
        if (!fired) {
          observer.disconnect();
          timeoutCallback();
        }
      }
    }, timeoutDuration) : null;
  }
})();
