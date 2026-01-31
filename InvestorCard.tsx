import React from 'react';
import { Investor } from '../types';
import { TrendingUp, Award } from 'lucide-react';

interface InvestorCardProps {
  investor: Investor;
  onClick: (investor: Investor) => void;
}

const InvestorCard: React.FC<InvestorCardProps> = ({ investor, onClick }) => {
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

export default InvestorCard;