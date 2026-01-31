import React from 'react';
import { TrendingUp, Menu, Lock } from 'lucide-react';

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

export default Header;