"use strict";
(() => {
  // src/summariseHistory.ts
  function summeriseHistory(history) {
    const resultMap = {};
    history.map((histPoint) => {
      histPoint.map((runner) => {
        const resData = resultMap[runner.name] ?? {
          name: runner.name,
          layPriceMax: runner.layPrice,
          layPriceMin: runner.layPrice,
          backPriceMax: runner.backPrice,
          backPriceMin: runner.backPrice
        };
        resData.backPriceMax = Math.max(resData.backPriceMax, runner.backPrice);
        resData.backPriceMin = Math.min(resData.backPriceMin, runner.backPrice);
        resData.layPriceMax = Math.max(resData.layPriceMax, runner.layPrice);
        resData.layPriceMin = Math.min(resData.layPriceMin, runner.layPrice);
        resultMap[runner.name] = resData;
      });
    });
    return Object.keys(resultMap).map((key) => resultMap[key]);
  }
})();
