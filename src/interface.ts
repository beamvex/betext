export interface IDifference {
  numericDiff: number;
  sigDiff: number;
}

export interface IPrice {
  size: number;
  odds: number;
  pct: number;
}

export interface IRunner {
  backPrice: IPrice;
  difference: IDifference;
  layPrice: IPrice;
  backPressed: boolean;
}

export interface IRace {
  runners: Record<string, IRunner>;
  raceName: string;
}

export interface IRunnerSimple {
  name: string;
  backPrice: number;
  difference: number;
  layPrice: number;
}

interface ISummary {
  name: string;
  backPriceMin: number;
  backPriceMax: number;
  diff: number;
  layPriceMin: number;
  layPriceMax: number;
}

interface IPotBet {
  element: HTMLElement;
  price: HTMLInputElement;
  size: HTMLInputElement;
}

interface IPotBets {
  back?: IPotBet;
  lay?: IPotBet;
  runnerData: IRunner;
}
