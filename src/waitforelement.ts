export function waitForElement(
  selector: string,
  callback: (element: Element) => void,
  timeoutCallback?: () => void,
  timeoutDuration: number = 5000
) {
  const currurl = window.location.href;
  const element = document.querySelector(selector);
  let fired = false;

  if (element) {
    callback(element);
    return;
  }

  const observer = new MutationObserver((mutations, obs) => {
    if (window.location.href === currurl) {
      const element = document.querySelector(selector);

      if (element) {
        fired = true;
        timeoutId && clearTimeout(timeoutId);
        callback(element);
        obs.disconnect();
      }
    } else {
      obs.disconnect();
    }
  });

  observer.observe(document, {
    childList: true,
    subtree: true,
  });

  const timeoutId = timeoutCallback
    ? setTimeout(() => {
        if (window.location.href === currurl) {
          if (!fired) {
            observer.disconnect();
            timeoutCallback();
          }
        }
      }, timeoutDuration)
    : null;
}
