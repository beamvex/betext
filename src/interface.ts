interface IPrice {
  size: number;
  odds: number;
  pct: number;
}

interface IRunner {
  backPrice: IPrice;
  layPrice: IPrice;
  backPressed: boolean;
}

interface IRace {
  runners: Record<string, IRunner>;
  raceName: string;
}
