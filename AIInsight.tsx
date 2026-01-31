import React, { useState } from 'react';
import { Bot, Sparkles, AlertCircle } from 'lucide-react';
import { analyzeInvestorStrategy } from '../services/geminiService';
import { Investor, AnalysisStatus } from '../types';

interface AIInsightProps {
  investor: Investor;
}

const AIInsight: React.FC<AIInsightProps> = ({ investor }) => {
  const [status, setStatus] = useState<AnalysisStatus>(AnalysisStatus.IDLE);
  const [insight, setInsight] = useState<string>('');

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
             {/* Simple renderer since we aren't installing 'react-markdown' in this scaffold */}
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

export default AIInsight;