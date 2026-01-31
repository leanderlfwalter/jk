import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import InvestorCard from './components/InvestorCard';
import InvestorDetail from './components/InvestorDetail';
import { INVESTORS } from './constants';
import { Investor } from './types';
import { Filter, TrendingUp } from 'lucide-react';

function App() {
  const [selectedInvestor, setSelectedInvestor] = useState<Investor | null>(null);

  const handleInvestorClick = (investor: Investor) => {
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

export default App;