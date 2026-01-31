import React, { useState } from 'react';
import ReactDOM from 'react-dom/client';
import { GoogleGenAI } from "@google/genai";
import { 
  TrendingUp, Menu, Lock, Search, ArrowRight, Shield, Activity, 
  ChevronRight, Building2, Award, ArrowLeft, PieChart, Info,
  Bot, Sparkles, AlertCircle, Filter
} from 'lucide-react';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';

// --- TYPES ---

export interface Holding {
  ticker: string;
  name: string;
  allocation: number;
  sector: string;
}

export interface PerformancePoint {
  year: number;
  investorReturn: number;
  marketReturn: number;
}

export interface Investor {
  id: string;
  name: string;
  firm: string;
  image: string;
  description: string;
  cagr: number;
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

// --- CONSTANTS ---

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

// --- SERVICES ---

// Polyfill process.env for the browser environment
if (typeof process === 'undefined') {
  window.process = { env: { API_KEY: 'YOUR_API_KEY_HERE' } };
} else if (!process.env) {
  process.env = { API_KEY: 'YOUR_API_KEY_HERE' };
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzeInvestorStrategy = async (investor: Investor): Promise<string> => {
  try {
    const prompt = `
      Analyze the investment strategy of ${investor.name} (${investor.firm}).
      Here are their top holdings: ${investor.topHoldings.map(h => `${h.name} (${h.ticker}) - ${h.allocation}%`).join(', ')}.
      
      Please provide a concise, professional summary (max 200 words) covering:
      1. Core Philosophy (e.g. Value, Growth, Macro)
      2. Risk Profile
      3. Why this portfolio composition makes sense for the current market environment.
      
      Format the output as simple Markdown.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });

    return response.text || "Unable to generate analysis at this time.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Error generating insight. Please check API configuration and ensure a valid API Key is set in script.js.";
  }
};

// --- COMPONENTS ---

// Header
const Header: React.FC = () => {
  return (
    <header className="fixed w-full top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center cursor-pointer gap-2.5">
            <div className="bg-slate-900 rounded-lg p-1.5 text-white">
              <TrendingUp className="h-5 w-5" />
            </div>
            <span className="text-xl font-bold text-slate-900 tracking-tight">InvestBest</span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#" className="text-slate-900 font-medium text-sm border-b-2 border-slate-900 pb-0.5">Super Investors</a>
            <a href="#" className="text-slate-500 font-medium text-sm hover:text-slate-900 transition-colors">13F Filings</a>
            <a href="#" className="text-slate-500 font-medium text-sm hover:text-slate-900 transition-colors">Performance</a>
            <a href="#" className="text-slate-500 font-medium text-sm hover:text-slate-900 transition-colors">Insights</a>
          </nav>

          {/* Actions */}
          <div className="flex items-center space-x-3">
            <button className="hidden md:flex items-center text-slate-600 hover:text-slate-900 text-sm font-medium transition-colors px-3 py-2">
              <Lock className="h-3 w-3 mr-1.5" />
              Log In
            </button>
            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-blue-700 transition-all shadow-sm shadow-blue-200">
              Get Started
            </button>
            <button className="md:hidden text-slate-900 p-2">
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

// Hero
const Hero: React.FC = () => {
  return (
    <div className="relative bg-white pt-16 pb-20 lg:pt-24 lg:pb-28 overflow-hidden">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10">
        
        {/* Badge */}
        <div className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-sm font-medium text-slate-600 mb-8 hover:bg-slate-100 transition-colors cursor-pointer">
          <span className="flex h-2 w-2 rounded-full bg-blue-600 mr-2"></span>
          New: Q3 2024 13F Filings are live
          <ChevronRight className="ml-1 h-4 w-4 text-slate-400" />
        </div>

        {/* Main Heading */}
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-slate-900 mb-6">
          Invest like the <br className="hidden md:block" />
          <span className="text-blue-600">World's Best.</span>
        </h1>

        {/* Subtitle */}
        <p className="mt-4 max-w-2xl mx-auto text-xl text-slate-500 mb-10">
          Track the portfolios of legendary investors. Verified 13F filings, 
          real-time performance tracking, and AI-powered strategy analysis.
        </p>

        {/* Search Input */}
        <div className="max-w-xl mx-auto mb-16 relative">
          <div className="relative flex items-center w-full h-14 rounded-full focus-within:shadow-lg bg-white shadow-md border border-slate-200 overflow-hidden transition-shadow duration-300">
            <div className="grid place-items-center h-full w-12 text-slate-400">
              <Search className="h-5 w-5" />
            </div>
            <input
              className="peer h-full w-full outline-none text-sm text-slate-700 pr-2"
              type="text"
              placeholder="Search investors (e.g. Warren Buffett, Ray Dalio)..."
            />
            <button className="bg-slate-900 hover:bg-slate-800 text-white text-sm font-medium h-10 px-6 rounded-full mr-2 transition-colors">
              Search
            </button>
          </div>
          {/* Quick links */}
          <div className="mt-4 flex justify-center space-x-4 text-xs font-medium text-slate-400">
            <span>Trending:</span>
            <span className="text-slate-600 hover:text-blue-600 cursor-pointer underline decoration-slate-300 underline-offset-2">Bill Ackman</span>
            <span className="text-slate-600 hover:text-blue-600 cursor-pointer underline decoration-slate-300 underline-offset-2">Michael Burry</span>
            <span className="text-slate-600 hover:text-blue-600 cursor-pointer underline decoration-slate-300 underline-offset-2">Li Lu</span>
          </div>
        </div>

        {/* Dashboard Preview Image */}
        <div className="relative mt-10 max-w-5xl mx-auto">
          <div className="rounded-xl bg-slate-900/5 p-2 lg:p-4 ring-1 ring-inset ring-slate-900/10 lg:rounded-2xl backdrop-blur-3xl">
            <div className="relative rounded-lg bg-white shadow-2xl overflow-hidden border border-slate-200">
              <img
                src="https://github.com/leanderlfwalter/ff/issues/1#issue-3880100143?raw=true"
                alt="Investment Dashboard Preview"
                className="w-full h-auto object-cover"
                onError={(e) => {
                  const target = e.target;
                  target.src = "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2670&auto=format&fit=crop"; 
                }}
              />
              <div className="absolute inset-0 ring-1 ring-inset ring-black/10 rounded-lg pointer-events-none"></div>
            </div>
          </div>
          
          {/* Floating Stats */}
          <div className="absolute -right-4 top-10 hidden lg:block animate-in slide-in-from-right-8 duration-1000">
            <div className="bg-white p-4 rounded-xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] border border-slate-100">
              <div className="flex items-center space-x-3 mb-2">
                <div className="bg-green-100 p-1.5 rounded-lg">
                  <TrendingUp className="h-4 w-4 text-green-600" />
                </div>
                <span className="text-sm font-bold text-slate-900">Top Performer</span>
              </div>
              <div className="text-2xl font-bold text-slate-900">+32.4%</div>
              <div className="text-xs text-slate-500">Last 12 Months</div>
            </div>
          </div>

          <div className="absolute -left-4 bottom-20 hidden lg:block animate-in slide-in-from-left-8 duration-1000 delay-200">
             <div className="bg-white p-4 rounded-xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] border border-slate-100">
              <div className="flex items-center space-x-3 mb-2">
                <div className="bg-blue-100 p-1.5 rounded-lg">
                  <Activity className="h-4 w-4 text-blue-600" />
                </div>
                <span className="text-sm font-bold text-slate-900">Active Holdings</span>
              </div>
              <div className="flex -space-x-2">
                 <div className="h-8 w-8 rounded-full bg-slate-100 border-2 border-white flex items-center justify-center text-[10px] font-bold">AAPL</div>
                 <div className="h-8 w-8 rounded-full bg-slate-100 border-2 border-white flex items-center justify-center text-[10px] font-bold">MSFT</div>
                 <div className="h-8 w-8 rounded-full bg-slate-100 border-2 border-white flex items-center justify-center text-[10px] font-bold">TSLA</div>
              </div>
            </div>
          </div>
        </div>

      </div>
      
      {/* Background Gradient */}
      <div className="absolute inset-x-0 top-[calc(100%-13rem)] -z-10 transform-gpu overflow-hidden blur-3xl sm:top-[calc(100%-30rem)]" aria-hidden="true">
        <div className="relative left-[calc(50%+3rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 bg-gradient-to-tr from-[#ff80b5] to-[#9089fc] opacity-20 sm:left-[calc(50%+36rem)] sm:w-[72.1875rem]" style={{clipPath: "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)"}}></div>
      </div>
    </div>
  );
};

// InvestorCard
const InvestorCard: React.FC = ({ investor, onClick }) => {
  return (
    <div 
      onClick={() => onClick(investor)}
      className="group relative bg-white rounded-2xl border border-slate-200 p-6 cursor-pointer hover:shadow-xl hover:shadow-slate-200/50 hover:-translate-y-1 transition-all duration-300 flex flex-col h-full overflow-hidden"
    >
      {/* Header */}
      <div className="flex items-center space-x-4 mb-6">
        <div className="relative flex-shrink-0">
          <img 
            src={investor.image} 
            alt={investor.name} 
            className="w-16 h-16 rounded-full object-cover ring-2 ring-slate-100 group-hover:ring-blue-100 transition-all"
          />
          {investor.cagr > 15 && (
            <div className="absolute -top-1 -right-1 bg-yellow-400 text-yellow-900 p-1 rounded-full shadow-sm" title="High Performer">
              <Award className="h-3 w-3" />
            </div>
          )}
        </div>
        <div>
          <h3 className="font-bold text-lg text-slate-900 leading-tight group-hover:text-blue-600 transition-colors">
            {investor.name}
          </h3>
          <p className="text-sm font-medium text-slate-500">{investor.firm}</p>
        </div>
      </div>

      {/* Description */}
      <p className="text-sm text-slate-600 leading-relaxed line-clamp-2 mb-6 flex-grow">
        {investor.description}
      </p>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4 py-4 border-t border-slate-100 border-dashed">
        <div>
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Return (Hist.)</p>
          <div className="flex items-center text-green-600 font-bold">
            <TrendingUp className="h-3 w-3 mr-1" />
            {investor.cagr}%
          </div>
        </div>
        <div>
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Est. Net Worth</p>
          <p className="font-semibold text-slate-900">{investor.netWorth}</p>
        </div>
      </div>

      {/* Top Holdings Tags */}
      <div className="pt-4 flex flex-wrap gap-2">
        {investor.topHoldings.slice(0, 3).map((holding) => (
          <span 
            key={holding.ticker}
            className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-slate-50 text-slate-600 border border-slate-100 group-hover:bg-blue-50 group-hover:text-blue-700 group-hover:border-blue-100 transition-colors"
          >
            {holding.ticker} <span className="ml-1 text-slate-400 opacity-75 group-hover:text-blue-400">{holding.allocation}%</span>
          </span>
        ))}
        {investor.topHoldings.length > 3 && (
          <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-slate-50 text-slate-400">
            +{investor.topHoldings.length - 3}
          </span>
        )}
      </div>
    </div>
  );
};

// PortfolioChart
const PortfolioChart: React.FC = ({ data, investorName }) => {
  // Transform data for the chart to show cumulative growth (simplified logic for demo)
  // We assume starting at 100 base.
  let currentInvestor = 100;
  let currentMarket = 100;
  
  const chartData = data.map(point => {
    currentInvestor = currentInvestor * (1 + point.investorReturn / 100);
    currentMarket = currentMarket * (1 + point.marketReturn / 100);
    return {
      year: point.year.toString(),
      [investorName]: Math.round(currentInvestor),
      "S&P 500": Math.round(currentMarket)
    };
  });

  // Add initial point
  if (data.length > 0) {
      chartData.unshift({ year: (data[0].year - 1).toString(), [investorName]: 100, "S&P 500": 100 });
  }

  return (
    <div className="h-[300px] w-full mt-6 bg-white p-4 rounded-xl shadow-sm border border-slate-100">
      <h3 className="text-lg font-semibold text-slate-800 mb-4">Performance vs Market</h3>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          data={chartData}
          margin={{
            top: 5,
            right: 30,
            left: 0,
            bottom: 5,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
          <XAxis 
            dataKey="year" 
            axisLine={false} 
            tickLine={false} 
            tick={{fill: '#64748b', fontSize: 12}}
            dy={10}
          />
          <YAxis 
            axisLine={false} 
            tickLine={false} 
            tick={{fill: '#64748b', fontSize: 12}}
          />
          <Tooltip 
            contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
          />
          <Legend wrapperStyle={{ paddingTop: '20px' }} />
          <Line 
            type="monotone" 
            dataKey={investorName} 
            stroke="#2563eb" 
            strokeWidth={3} 
            dot={{ r: 4, fill: '#2563eb', strokeWidth: 0 }}
            activeDot={{ r: 6 }} 
          />
          <Line 
            type="monotone" 
            dataKey="S&P 500" 
            stroke="#94a3b8" 
            strokeWidth={2} 
            strokeDasharray="5 5" 
            dot={{ r: 3, fill: '#94a3b8', strokeWidth: 0 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

// AIInsight
const AIInsight: React.FC = ({ investor }) => {
  const [status, setStatus] = useState(AnalysisStatus.IDLE);
  const [insight, setInsight] = useState('');

  const handleAnalyze = async () => {
    setStatus(AnalysisStatus.LOADING);
    const result = await analyzeInvestorStrategy(investor);
    setInsight(result);
    setStatus(AnalysisStatus.SUCCESS);
  };

  return (
    <div className="mt-8 bg-gradient-to-br from-indigo-50 to-blue-50 rounded-xl p-6 border border-indigo-100 relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-blue-500 opacity-5 rounded-full blur-2xl"></div>

      <div className="flex items-center justify-between mb-4 relative z-10">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-white rounded-lg shadow-sm">
            <Sparkles className="h-5 w-5 text-indigo-600" />
          </div>
          <h3 className="text-lg font-bold text-indigo-900">AI Strategy Analysis</h3>
        </div>
        {status === AnalysisStatus.IDLE && (
          <button 
            onClick={handleAnalyze}
            className="flex items-center space-x-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all shadow-sm hover:shadow-md"
          >
            <Bot className="h-4 w-4" />
            <span>Generate Insight</span>
          </button>
        )}
      </div>

      <div className="relative z-10 min-h-[100px]">
        {status === AnalysisStatus.IDLE && (
          <p className="text-indigo-600/70 text-sm leading-relaxed">
            Click the button above to have Gemini AI analyze {investor.name}'s current portfolio composition, 
            historical performance, and investment philosophy to generate a concise strategic summary.
          </p>
        )}

        {status === AnalysisStatus.LOADING && (
          <div className="flex flex-col items-center justify-center py-6 space-y-3">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
            <p className="text-sm text-indigo-600 font-medium animate-pulse">Analyzing market data...</p>
          </div>
        )}

        {status === AnalysisStatus.SUCCESS && (
          <div className="prose prose-sm prose-indigo text-slate-700 bg-white/60 p-4 rounded-lg border border-indigo-100/50">
             <div className="whitespace-pre-wrap font-medium leading-relaxed text-sm">
               {insight}
             </div>
          </div>
        )}

         {status === AnalysisStatus.ERROR && (
          <div className="flex items-center space-x-2 text-red-600 bg-red-50 p-3 rounded-lg border border-red-100">
            <AlertCircle className="h-5 w-5" />
            <span className="text-sm">Failed to generate analysis. Please try again.</span>
          </div>
        )}
      </div>
    </div>
  );
};

// InvestorDetail
const InvestorDetail: React.FC = ({ investor, onBack }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <button 
        onClick={onBack}
        className="flex items-center text-sm font-medium text-slate-500 hover:text-slate-900 mb-6 transition-colors"
      >
        <ArrowLeft className="h-4 w-4 mr-1" />
        Back to Investors
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Profile & Stats */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="h-32 bg-gradient-to-r from-slate-800 to-slate-900 relative">
               <div className="absolute -bottom-12 left-6">
                 <img 
                  src={investor.image} 
                  alt={investor.name} 
                  className="w-24 h-24 rounded-full border-4 border-white shadow-md object-cover"
                />
               </div>
            </div>
            <div className="pt-14 pb-6 px-6">
              <h1 className="text-2xl font-bold text-slate-900">{investor.name}</h1>
              <div className="flex items-center text-slate-600 mt-1 mb-4">
                <Building2 className="h-4 w-4 mr-1.5" />
                <span className="font-medium">{investor.firm}</span>
              </div>
              
              <div className="flex flex-wrap gap-2 mb-6">
                 <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                   {investor.philosophy}
                 </span>
                 <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                   {investor.cagr}% CAGR
                 </span>
              </div>

              <p className="text-slate-600 text-sm leading-relaxed">
                {investor.description}
              </p>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
            <h3 className="font-bold text-slate-900 mb-4 flex items-center">
              <PieChart className="h-5 w-5 mr-2 text-slate-400" />
              Top Holdings
            </h3>
            <div className="space-y-4">
              {investor.topHoldings.map((holding) => (
                <div key={holding.ticker} className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="w-8 h-8 rounded bg-slate-100 flex items-center justify-center text-xs font-bold text-slate-600 mr-3">
                      {holding.ticker[0]}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-900">{holding.name}</p>
                      <p className="text-xs text-slate-500">{holding.sector}</p>
                    </div>
                  </div>
                  <span className="text-sm font-bold text-slate-700">{holding.allocation}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Analysis & Charts */}
        <div className="lg:col-span-2">
          {/* AI Section */}
          <AIInsight investor={investor} />

          {/* Chart Section */}
          <PortfolioChart data={investor.history} investorName={investor.name} />

          <div className="mt-6 bg-blue-900 rounded-xl p-8 text-white relative overflow-hidden">
            <div className="relative z-10">
              <h3 className="text-xl font-bold mb-2">Want to invest like {investor.name.split(' ')[0]}?</h3>
              <p className="text-blue-100 mb-6 max-w-lg">
                Get real-time alerts when {investor.firm} updates their 13F filings. Never miss a move from the legends.
              </p>
              <button className="bg-white text-blue-900 px-6 py-2.5 rounded-lg font-bold text-sm hover:bg-blue-50 transition-colors">
                Track Portfolio Updates
              </button>
            </div>
            {/* Abstract bg shapes */}
            <div className="absolute right-0 top-0 h-full w-1/3 bg-gradient-to-l from-blue-800 to-transparent opacity-50"></div>
            <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-blue-700 rounded-full blur-3xl opacity-50"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- APP ---

function App() {
  const [selectedInvestor, setSelectedInvestor] = useState(null);

  const handleInvestorClick = (investor) => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setSelectedInvestor(investor);
  };

  const handleBack = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setSelectedInvestor(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 flex flex-col">
      <Header />
      
      {selectedInvestor ? (
        <main className="flex-grow pt-16">
          <InvestorDetail investor={selectedInvestor} onBack={handleBack} />
        </main>
      ) : (
        <>
          <Hero />
          
          <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 flex-grow w-full">
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-4">
              <div>
                <h2 className="text-3xl font-bold text-slate-900 mb-2">
                  Top Investors Directory
                </h2>
                <p className="text-slate-500">
                  Real-time portfolio tracking of the world's best capital allocators.
                </p>
              </div>
              
              <div className="flex items-center space-x-3">
                 <button className="flex items-center space-x-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 shadow-sm">
                   <Filter className="h-4 w-4" />
                   <span>Filter</span>
                 </button>
                 <select className="bg-white border border-slate-200 text-slate-700 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2 px-4 outline-none cursor-pointer hover:border-slate-300 transition-colors shadow-sm h-10">
                   <option>Sort by: Popularity</option>
                   <option>Sort by: Returns (High to Low)</option>
                   <option>Sort by: AUM</option>
                 </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {INVESTORS.map((investor) => (
                <InvestorCard 
                  key={investor.id} 
                  investor={investor} 
                  onClick={handleInvestorClick} 
                />
              ))}
            </div>

            <div className="mt-20 text-center">
               <button className="bg-white text-slate-900 border border-slate-200 px-8 py-3 rounded-xl font-bold text-sm hover:bg-slate-50 hover:border-slate-300 transition-all shadow-sm">
                 View All 45+ Investors
               </button>
            </div>
          </main>
        </>
      )}

      <footer className="bg-white border-t border-slate-200 py-16 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
             <div className="col-span-2">
                <div className="flex items-center gap-2 mb-4">
                  <div className="bg-slate-900 rounded-md p-1 text-white">
                    <TrendingUp className="h-4 w-4" />
                  </div>
                  <span className="font-bold text-slate-900">InvestBest</span>
                </div>
                <p className="text-sm text-slate-500 max-w-xs leading-relaxed">
                  Democratizing access to professional investment data. 
                  Track 13F filings, analyze strategies, and invest with confidence.
                </p>
             </div>
             <div>
               <h4 className="font-bold text-slate-900 mb-4">Platform</h4>
               <ul className="space-y-3 text-sm text-slate-500">
                 <li><a href="#" className="hover:text-blue-600">Super Investors</a></li>
                 <li><a href="#" className="hover:text-blue-600">Hedge Funds</a></li>
                 <li><a href="#" className="hover:text-blue-600">Market Data</a></li>
               </ul>
             </div>
             <div>
               <h4 className="font-bold text-slate-900 mb-4">Resources</h4>
               <ul className="space-y-3 text-sm text-slate-500">
                 <li><a href="#" className="hover:text-blue-600">Methodology</a></li>
                 <li><a href="#" className="hover:text-blue-600">API Documentation</a></li>
                 <li><a href="#" className="hover:text-blue-600">Community</a></li>
               </ul>
             </div>
             <div>
               <h4 className="font-bold text-slate-900 mb-4">Company</h4>
               <ul className="space-y-3 text-sm text-slate-500">
                 <li><a href="#" className="hover:text-blue-600">About Us</a></li>
                 <li><a href="#" className="hover:text-blue-600">Pricing</a></li>
                 <li><a href="#" className="hover:text-blue-600">Contact</a></li>
               </ul>
             </div>
          </div>
          <div className="pt-8 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center text-sm text-slate-400">
            <p>
              &copy; 2024 InvestBest Inc. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
               <a href="#" className="hover:text-slate-600">Privacy Policy</a>
               <a href="#" className="hover:text-slate-600">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

// --- ROOT MOUNT ---

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);