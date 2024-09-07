export function summeriseHistory(
  history: Array<Array<IRunnerSimple>>
): Array<ISummary> {
  const resultMap: Record<string, ISummary> = {};

  history.map((histPoint) => {
    histPoint.map((runner) => {
      const resData: ISummary = resultMap[runner.name] ?? {
        name: runner.name,
        layPriceMax: runner.layPrice,
        layPriceMin: runner.layPrice,
        diff: runner.backPrice - runner.layPrice,
        backPriceMax: runner.backPrice,
        backPriceMin: runner.backPrice,
      };

      if (runner.backPrice > 0) {
        resData.backPriceMax = Math.max(resData.backPriceMax, runner.backPrice);
        resData.backPriceMin = Math.min(resData.backPriceMin, runner.backPrice);
      }
      if (runner.layPrice > 0) {
        resData.layPriceMax = Math.max(resData.layPriceMax, runner.layPrice);
        resData.layPriceMin = Math.min(resData.layPriceMin, runner.layPrice);
      }

      resData.diff = resData.backPriceMax - resData.layPriceMin;

      resultMap[runner.name] = resData;
    });
  });

  return Object.keys(resultMap).map((key) => resultMap[key]);
}
