import React, { useState } from 'react';
import { useMarket } from '../contexts/MarketContext';
import { Activity, ArrowUp, ArrowDown, AlertTriangle, Clock, Star } from 'lucide-react';
import { toggleWatchlist, isInWatchlist } from '../services/watchlistService';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const FuturesOptions: React.FC = () => {
  const { fnoData, marketHistory } = useMarket();
  const [watchlistUpdate, setWatchlistUpdate] = useState(0);

  const indices = fnoData.filter(d => d.type === 'Future' && (d.symbol === 'NIFTY' || d.symbol === 'BANKNIFTY'));
  const options = fnoData.filter(d => d.type === 'CE' || d.type === 'PE');

  const handleWatchlistToggle = (item: any) => {
    toggleWatchlist('FNO', item);
    setWatchlistUpdate(prev => prev + 1);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
           <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-2">
            <Activity className="text-brand-600" />
            F&O Dashboard
          </h1>
          <p className="mt-2 text-slate-600">Track Futures & Options for Indices and Stocks.</p>
        </div>
        <div className="bg-red-50 border border-red-100 text-red-700 px-4 py-3 rounded-lg flex items-start gap-3 max-w-lg">
           <AlertTriangle size={20} className="flex-shrink-0 mt-0.5" />
           <p className="text-xs">
             <strong>Risk Warning:</strong> 9 out of 10 individual traders in equity Futures and Options Segment incurred net losses. Trade carefully.
           </p>
        </div>
      </div>

      {/* Live Chart Section */}
      <div className="mb-8 bg-white p-6 rounded-xl shadow-sm border border-slate-200">
        <h3 className="text-lg font-bold text-slate-900 mb-4">Intraday Movement</h3>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={marketHistory}>
              <defs>
                <linearGradient id="gradNifty" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.2}/>
                  <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="gradBank" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#22c55e" stopOpacity={0.2}/>
                  <stop offset="95%" stopColor="#22c55e" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
              <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 10}} />
              <YAxis yAxisId="left" domain={['auto', 'auto']} hide />
              <YAxis yAxisId="right" orientation="right" domain={['auto', 'auto']} hide />
              <Tooltip 
                 contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                 labelStyle={{ color: '#64748b', fontSize: '12px' }}
              />
              <Legend />
              <Area yAxisId="left" type="monotone" dataKey="nifty" name="NIFTY" stroke="#0ea5e9" fill="url(#gradNifty)" isAnimationActive={false} />
              <Area yAxisId="right" type="monotone" dataKey="banknifty" name="BANKNIFTY" stroke="#22c55e" fill="url(#gradBank)" isAnimationActive={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Indices Overview */}
      <div className="grid md:grid-cols-2 gap-6 mb-8">
        {indices.map((index, idx) => {
           const isWatched = isInWatchlist('FNO', index);
           return (
          <div key={idx} className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 relative group transition-all duration-300">
            <button
              onClick={() => handleWatchlistToggle(index)}
              className={`absolute top-4 right-4 p-2 rounded-full transition-all ${
                isWatched 
                  ? 'text-yellow-400 bg-yellow-50' 
                  : 'text-slate-300 hover:text-slate-400'
              }`}
            >
              <Star size={20} className={isWatched ? "fill-yellow-400" : ""} />
            </button>
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold text-slate-900">{index.symbol} FUT</h3>
              <span className="text-xs font-medium bg-slate-100 px-2 py-1 rounded text-slate-600 flex items-center gap-1">
                <Clock size={12} /> Exp: {index.expiry}
              </span>
            </div>
            <div className="flex items-end gap-4">
              <span className="text-3xl font-bold text-slate-900">₹ {index.price.toLocaleString('en-IN', {maximumFractionDigits: 2})}</span>
              <span className={`text-sm font-medium mb-1.5 flex items-center ${index.change >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                {index.change >= 0 ? <ArrowUp size={16} /> : <ArrowDown size={16} />}
                {Math.abs(index.change).toFixed(2)} ({index.changePercent.toFixed(2)}%)
              </span>
            </div>
            <div className="mt-4 pt-4 border-t border-slate-100 flex justify-between text-sm text-slate-500">
              <span>Open Interest</span>
              <span className="font-medium text-slate-700">{index.openInterest.toLocaleString('en-IN')}</span>
            </div>
          </div>
        )})}
      </div>

      {/* Option Chain / Watchlist */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-6 border-b border-slate-200 flex justify-between items-center">
          <h3 className="text-lg font-bold text-slate-900">Active Options Contracts</h3>
          <button className="text-sm text-brand-600 hover:text-brand-700 font-medium">View Full Chain</button>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Symbol</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Expiry</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Strike</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Type</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-slate-500 uppercase tracking-wider">Price</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-slate-500 uppercase tracking-wider">Change</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-slate-500 uppercase tracking-wider">OI</th>
                <th className="px-6 py-3 text-center text-xs font-medium text-slate-500 uppercase tracking-wider">Watch</th>
                <th className="px-6 py-3 text-center text-xs font-medium text-slate-500 uppercase tracking-wider">Action</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-slate-200">
              {options.map((opt, idx) => {
                 const isWatched = isInWatchlist('FNO', opt);
                 return (
                <tr key={idx} className="hover:bg-slate-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900">{opt.symbol}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{opt.expiry}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-900 font-semibold">{opt.strikePrice}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                      opt.type === 'CE' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                    }`}>
                      {opt.type}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-right text-slate-900">₹ {opt.price.toFixed(2)}</td>
                  <td className={`px-6 py-4 whitespace-nowrap text-sm text-right font-medium ${opt.change >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {opt.change >= 0 ? '+' : ''}{opt.change.toFixed(2)} ({opt.changePercent.toFixed(2)}%)
                  </td>
                   <td className="px-6 py-4 whitespace-nowrap text-sm text-right text-slate-500">
                    {(opt.openInterest / 100000).toFixed(2)} L
                   </td>
                  <td className="px-6 py-4 whitespace-nowrap text-center">
                    <button onClick={() => handleWatchlistToggle(opt)} className="text-slate-400 hover:text-yellow-500 transition-colors">
                      <Star size={16} className={isWatched ? "text-yellow-400 fill-yellow-400" : ""} />
                    </button>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-center">
                    <button className="text-brand-600 hover:text-brand-900 text-sm font-medium">Trade</button>
                  </td>
                </tr>
              )})}
            </tbody>
          </table>
        </div>
      </div>
      
      {/* Education Nudge */}
      <div className="mt-8 bg-brand-900 rounded-xl p-8 text-white flex flex-col md:flex-row items-center justify-between">
         <div className="mb-4 md:mb-0">
           <h3 className="text-xl font-bold mb-2">New to F&O?</h3>
           <p className="text-brand-200 max-w-xl">Learn the strategies of Hedging, Arbitrage, and Speculation before you deploy your capital. Check our specialized courses.</p>
         </div>
         <button className="bg-white text-brand-900 px-6 py-3 rounded-lg font-bold hover:bg-brand-50 transition-colors">
           Start Learning
         </button>
      </div>
    </div>
  );
};

export default FuturesOptions;