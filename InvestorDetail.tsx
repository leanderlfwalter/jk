import React from 'react';
import { Investor } from '../types';
import PortfolioChart from './PortfolioChart';
import AIInsight from './AIInsight';
import { ArrowLeft, PieChart, Info, Building2 } from 'lucide-react';

interface InvestorDetailProps {
  investor: Investor;
  onBack: () => void;
}

const InvestorDetail: React.FC<InvestorDetailProps> = ({ investor, onBack }) => {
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

export default InvestorDetail;
