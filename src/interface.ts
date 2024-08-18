export interface IPrice {
  size: number;
  odds: number;
  pct: number;
}

export interface IRunner {
  backPrice: IPrice;
  layPrice: IPrice;
}

export interface IRace {
  runners: Record<string, IRunner>;
  raceName: string;
}
