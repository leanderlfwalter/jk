import React from 'react';
import { Search, ChevronRight, TrendingUp, Shield, Activity } from 'lucide-react';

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

        {/* Dashboard Preview Image - The requested picture */}
        <div className="relative mt-10 max-w-5xl mx-auto">
          <div className="rounded-xl bg-slate-900/5 p-2 lg:p-4 ring-1 ring-inset ring-slate-900/10 lg:rounded-2xl backdrop-blur-3xl">
            <div className="relative rounded-lg bg-white shadow-2xl overflow-hidden border border-slate-200">
              <img
                src="https://github.com/leanderlfwalter/ff/issues/1#issue-3880100143?raw=true"
                alt="Investment Dashboard Preview"
                className="w-full h-auto object-cover"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2670&auto=format&fit=crop"; 
                }}
              />
              {/* Optional overlay gradient to integrate bottom nicely */}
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

export default Hero;