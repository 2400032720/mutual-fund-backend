import React, { useState, useEffect } from 'react';
import { useMarket } from '../contexts/MarketContext';
import { Search, Star, User, AlertCircle, ArrowUp, ArrowDown } from 'lucide-react';
import { toggleWatchlist, isInWatchlist } from '../services/watchlistService';
import { Fund } from '../types';

interface FundsProps {
  onInvest?: (fund: Fund) => void;
}

const Funds: React.FC<FundsProps> = ({ onInvest }) => {
  const { funds, lastUpdated } = useMarket();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState<string>('All');
  const [filterRisk, setFilterRisk] = useState<string>('All');
  const [watchlistUpdate, setWatchlistUpdate] = useState(0);

  const filteredFunds = funds.filter(fund => {
    const matchesSearch = fund.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'All' || fund.category === filterCategory;
    const matchesRisk = filterRisk === 'All' || fund.riskLevel === filterRisk;
    return matchesSearch && matchesCategory && matchesRisk;
  });

  const handleWatchlistToggle = (fund: any) => {
    toggleWatchlist('FUND', fund);
    setWatchlistUpdate(prev => prev + 1);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Explore Mutual Funds</h1>
        <p className="mt-2 text-slate-600">Discover over 2,000+ schemes tailored to your financial goals.</p>
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <div className="relative flex-[2]">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-slate-400" />
          </div>
          <input
            type="text"
            className="block w-full pl-10 pr-3 py-2 border border-slate-300 rounded-lg leading-5 bg-white placeholder-slate-500 focus:outline-none focus:placeholder-slate-400 focus:ring-1 focus:ring-brand-500 focus:border-brand-500 sm:text-sm"
            placeholder="Search e.g., HDFC, SBI, Small Cap..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex-1">
             <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="block w-full pl-3 pr-3 py-2 border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-brand-500 focus:border-brand-500 sm:text-sm"
            >
              <option value="All">All Categories</option>
              <option value="Equity">Equity</option>
              <option value="Debt">Debt</option>
              <option value="Hybrid">Hybrid</option>
              <option value="ELSS">ELSS (Tax Saving)</option>
              <option value="Index">Index Funds</option>
            </select>
        </div>
        <div className="flex-1">
             <select
              value={filterRisk}
              onChange={(e) => setFilterRisk(e.target.value)}
              className="block w-full pl-3 pr-3 py-2 border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-brand-500 focus:border-brand-500 sm:text-sm"
            >
              <option value="All">All Risk Levels</option>
              <option value="Low">Low Risk</option>
              <option value="Moderate">Moderate Risk</option>
              <option value="High">High Risk</option>
              <option value="Very High">Very High Risk</option>
            </select>
        </div>
      </div>

      {/* Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredFunds.map((fund) => {
          const isWatched = isInWatchlist('FUND', fund);
          return (
          <div key={fund.id} className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 hover:shadow-lg transition-all duration-200 flex flex-col justify-between relative group">
            
            {/* Watchlist Button */}
            <button
              onClick={() => handleWatchlistToggle(fund)}
              className={`absolute top-6 right-6 p-2 rounded-full transition-all ${
                isWatched 
                  ? 'text-yellow-400 bg-yellow-50 hover:bg-yellow-100' 
                  : 'text-slate-300 bg-transparent hover:bg-slate-50 hover:text-slate-400'
              }`}
              title={isWatched ? "Remove from Watchlist" : "Add to Watchlist"}
            >
              <Star size={20} className={isWatched ? "fill-yellow-400" : ""} />
            </button>

            <div>
              <div className="flex justify-between items-start mb-4 pr-10">
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                  fund.category === 'Equity' || fund.category === 'Index' || fund.category === 'ELSS' ? 'bg-purple-100 text-purple-800' :
                  fund.category === 'Debt' ? 'bg-green-100 text-green-800' : 'bg-orange-100 text-orange-800'
                }`}>
                  {fund.category}
                </span>
                 <div className="flex items-center bg-yellow-50 px-2 py-0.5 rounded border border-yellow-100">
                     <span className="text-sm font-bold text-slate-700 mr-1">{fund.rating}</span>
                     <Star size={12} className="text-yellow-400 fill-yellow-400" />
                  </div>
              </div>

              <h3 className="text-lg font-bold text-slate-900 mt-2 leading-tight mb-1">{fund.name}</h3>
              <p className="text-xs text-slate-500 flex items-center gap-1 mb-4">
                <User size={12} /> {fund.fundManager}
              </p>

              <div className="grid grid-cols-3 gap-2 mb-4">
                 <div className="bg-slate-50 p-2 rounded text-center">
                    <p className="text-[10px] text-slate-500">1Y</p>
                    <p className={`text-sm font-bold ${fund.returns1Y >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                        {fund.returns1Y > 0 ? '+' : ''}{fund.returns1Y.toFixed(2)}%
                    </p>
                 </div>
                 <div className="bg-slate-50 p-2 rounded text-center">
                    <p className="text-[10px] text-slate-500">3Y</p>
                    <p className="text-sm font-bold text-green-600">{fund.returns3Y}%</p>
                 </div>
                 <div className="bg-slate-50 p-2 rounded text-center">
                    <p className="text-[10px] text-slate-500">5Y</p>
                    <p className="text-sm font-bold text-green-600">{fund.returns5Y}%</p>
                 </div>
              </div>

              <div className="flex justify-between items-center text-xs text-slate-500 mb-4 border-t border-slate-100 pt-3">
                <div className="flex flex-col">
                  <span>NAV</span>
                  <span className="font-semibold text-slate-900 transition-all duration-500 flex items-center gap-1">
                     ₹{fund.nav.toFixed(2)}
                     {/* Simplified visual indicator of change */}
                     <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse"></span>
                  </span>
                </div>
                 <div className="flex flex-col text-right">
                  <span>Exp. Ratio</span>
                  <span className="font-semibold text-slate-900">{fund.expenseRatio}%</span>
                </div>
              </div>
            </div>

            <button 
              onClick={() => onInvest && onInvest(fund)}
              className="w-full flex items-center justify-center px-4 py-2 border border-brand-600 text-sm font-medium rounded-lg text-white bg-brand-600 hover:bg-brand-700 transition-colors"
            >
              Invest Now
            </button>
          </div>
        )})}
      </div>
      
      {filteredFunds.length === 0 && (
        <div className="text-center py-12">
           <AlertCircle className="mx-auto h-12 w-12 text-slate-300" />
           <h3 className="mt-2 text-sm font-medium text-slate-900">No funds found</h3>
           <p className="mt-1 text-sm text-slate-500">Try adjusting your search or filter.</p>
        </div>
      )}
    </div>
  );
};

export default Funds;