export function waitForElement(
  selector: string,
  callback: (element: Element) => void,
  timeoutCallback?: () => void,
  timeoutDuration: number = 5000
) {
  const currurl = window.location.href;
  const element = document.querySelector(selector);

  if (element) {
    callback(element);
    return;
  }

  const observer = new MutationObserver((mutations, obs) => {
    if (window.location.href === currurl) {
      const element = document.querySelector(selector);

      if (element) {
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
        observer.disconnect();
        timeoutCallback();
      }, timeoutDuration)
    : null;
}
