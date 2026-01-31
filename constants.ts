import { Investor } from './types';

export const INVESTORS: Investor[] = [
  {
    id: 'buffett',
    name: 'Warren Buffett',
    firm: 'Berkshire Hathaway',
    image: 'https://picsum.photos/id/1062/400/400',
    description: 'The Oracle of Omaha. Focuses on value investing, finding high-quality companies with durable competitive advantages (moats) trading at fair prices.',
    cagr: 20.1,
    netWorth: '$130B+',
    philosophy: 'Value Investing',
    topHoldings: [
      { ticker: 'AAPL', name: 'Apple Inc.', allocation: 50.04, sector: 'Technology' },
      { ticker: 'BAC', name: 'Bank of America', allocation: 10.8, sector: 'Financials' },
      { ticker: 'AXP', name: 'American Express', allocation: 8.5, sector: 'Financials' },
      { ticker: 'KO', name: 'Coca-Cola', allocation: 7.2, sector: 'Consumer Staples' },
      { ticker: 'CVX', name: 'Chevron', allocation: 5.9, sector: 'Energy' },
    ],
    history: [
      { year: 2019, investorReturn: 11.0, marketReturn: 31.5 },
      { year: 2020, investorReturn: 2.4, marketReturn: 18.4 },
      { year: 2021, investorReturn: 29.6, marketReturn: 28.7 },
      { year: 2022, investorReturn: 4.0, marketReturn: -18.1 },
      { year: 2023, investorReturn: 15.8, marketReturn: 26.3 },
    ]
  },
  {
    id: 'dalio',
    name: 'Ray Dalio',
    firm: 'Bridgewater Associates',
    image: 'https://picsum.photos/id/1025/400/400',
    description: 'Founder of the world’s largest hedge fund. Famous for the "All Weather" portfolio strategy designed to perform well across different economic environments.',
    cagr: 11.3,
    netWorth: '$19B+',
    philosophy: 'Global Macro / Risk Parity',
    topHoldings: [
      { ticker: 'IVV', name: 'iShares Core S&P 500', allocation: 5.6, sector: 'ETF' },
      { ticker: 'IEMG', name: 'iShares Core MSCI Emerging', allocation: 4.8, sector: 'ETF' },
      { ticker: 'GOOGL', name: 'Alphabet Inc.', allocation: 3.5, sector: 'Technology' },
      { ticker: 'META', name: 'Meta Platforms', allocation: 3.1, sector: 'Technology' },
      { ticker: 'PEP', name: 'PepsiCo', allocation: 2.9, sector: 'Consumer Staples' },
    ],
    history: [
      { year: 2019, investorReturn: 13.2, marketReturn: 31.5 },
      { year: 2020, investorReturn: 8.1, marketReturn: 18.4 },
      { year: 2021, investorReturn: 14.5, marketReturn: 28.7 },
      { year: 2022, investorReturn: -4.5, marketReturn: -18.1 },
      { year: 2023, investorReturn: 9.2, marketReturn: 26.3 },
    ]
  },
  {
    id: 'simmons',
    name: 'Jim Simons',
    firm: 'Renaissance Technologies',
    image: 'https://picsum.photos/id/1005/400/400',
    description: 'The Quant King. Uses complex mathematical models and algorithms to predict price changes in financial markets with the Medallion Fund.',
    cagr: 39.1,
    netWorth: '$28B+',
    philosophy: 'Quantitative / HFT',
    topHoldings: [
      { ticker: 'NVO', name: 'Novo Nordisk', allocation: 2.1, sector: 'Healthcare' },
      { ticker: 'META', name: 'Meta Platforms', allocation: 1.8, sector: 'Technology' },
      { ticker: 'VRTX', name: 'Vertex Pharma', allocation: 1.5, sector: 'Healthcare' },
      { ticker: 'AMZN', name: 'Amazon.com', allocation: 1.4, sector: 'Consumer Discret.' },
      { ticker: 'PLTR', name: 'Palantir Tech', allocation: 1.2, sector: 'Technology' },
    ],
    history: [
      { year: 2019, investorReturn: 35.0, marketReturn: 31.5 },
      { year: 2020, investorReturn: 76.0, marketReturn: 18.4 },
      { year: 2021, investorReturn: 48.0, marketReturn: 28.7 },
      { year: 2022, investorReturn: 19.0, marketReturn: -18.1 },
      { year: 2023, investorReturn: 32.0, marketReturn: 26.3 },
    ]
  },
  {
    id: 'ackman',
    name: 'Bill Ackman',
    firm: 'Pershing Square',
    image: 'https://picsum.photos/id/1/400/400',
    description: 'Activist investor who takes large stakes in companies and pushes for management changes to unlock value.',
    cagr: 16.8,
    netWorth: '$3.5B',
    philosophy: 'Activist Value',
    topHoldings: [
      { ticker: 'CMG', name: 'Chipotle Mexican Grill', allocation: 18.2, sector: 'Consumer Discret.' },
      { ticker: 'QSR', name: 'Restaurant Brands Intl', allocation: 16.5, sector: 'Consumer Discret.' },
      { ticker: 'HLT', name: 'Hilton Worldwide', allocation: 14.8, sector: 'Consumer Discret.' },
      { ticker: 'LOW', name: 'Lowe\'s Companies', allocation: 13.9, sector: 'Consumer Discret.' },
      { ticker: 'GOOG', name: 'Alphabet Inc.', allocation: 12.1, sector: 'Technology' },
    ],
    history: [
      { year: 2019, investorReturn: 58.1, marketReturn: 31.5 },
      { year: 2020, investorReturn: 70.2, marketReturn: 18.4 },
      { year: 2021, investorReturn: 26.9, marketReturn: 28.7 },
      { year: 2022, investorReturn: -8.8, marketReturn: -18.1 },
      { year: 2023, investorReturn: 26.7, marketReturn: 26.3 },
    ]
  }
];
