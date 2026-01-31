export interface Holding {
  ticker: string;
  name: string;
  allocation: number; // percentage
  sector: string;
}

export interface PerformancePoint {
  year: number;
  investorReturn: number; // percentage growth since start
  marketReturn: number; // S&P 500 equivalent
}

export interface Investor {
  id: string;
  name: string;
  firm: string;
  image: string; // URL
  description: string;
  cagr: number; // Compound Annual Growth Rate
  netWorth: string;
  topHoldings: Holding[];
  history: PerformancePoint[];
  philosophy: string;
}

export enum AnalysisStatus {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}
