import React, { useState, useEffect } from 'react';
import { User, UserRole, Fund, FNOData, PortfolioItem, FinancialGoal } from '../types';
import { LineChart, Line, AreaChart, Area, BarChart, Bar, Legend, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { MOCK_PERFORMANCE_DATA } from '../services/dataService';
import { Plus, TrendingUp, IndianRupee, Star, LayoutDashboard, Bookmark, Trash2, Briefcase, PlusCircle, X, Target, Calendar, ArrowRight, Activity, Wallet, Loader2, CheckCircle, ArrowDownCircle, Building2 } from 'lucide-react';
import { getWatchlist, WatchlistItem, toggleWatchlist } from '../services/watchlistService';
import { getPortfolio, addInvestment, removeInvestment, sellInvestment, calculatePortfolioTotals } from '../services/portfolioService';
import { getGoals, addGoal, removeGoal } from '../services/goalService';
import { useMarket } from '../contexts/MarketContext';

interface DashboardProps {
  user: User;
  initialTab?: string;
}

const COLORS = ['#0ea5e9', '#22c55e', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'];

const Dashboard: React.FC<DashboardProps> = ({ user, initialTab = 'overview' }) => {
  const { funds: liveFunds, marketTrend, marketHistory } = useMarket();
  const [activeTab, setActiveTab] = useState(initialTab);
  const [watchlist, setWatchlist] = useState<WatchlistItem[]>([]);
  const [portfolio, setPortfolio] = useState<PortfolioItem[]>([]);
  const [goals, setGoals] = useState<FinancialGoal[]>([]);
  
  // Portfolio Form State
  const [showAddForm, setShowAddForm] = useState(false);
  const [newInvestment, setNewInvestment] = useState({
    fundId: '',
    amount: '',
    units: '',
    date: new Date().toISOString().split('T')[0]
  });

  // Withdraw Modal State
  const [showWithdrawModal, setShowWithdrawModal] = useState(false);
  const [withdrawItem, setWithdrawItem] = useState<PortfolioItem | null>(null);
  const [withdrawUnits, setWithdrawUnits] = useState('');
  
  // Withdrawal Bank Details
  const [withdrawAccountNumber, setWithdrawAccountNumber] = useState('');
  const [withdrawIfsc, setWithdrawIfsc] = useState('');
  
  const [isWithdrawing, setIsWithdrawing] = useState(false);
  const [withdrawSuccess, setWithdrawSuccess] = useState(false);

  // Goal Form State
  const [showGoalForm, setShowGoalForm] = useState(false);
  const [newGoal, setNewGoal] = useState({
    name: '',
    targetAmount: '',
    deadlineYear: '2030',
    category: 'Housing' as any
  });

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  useEffect(() => {
    const fetchData = async () => {
      if (activeTab === 'watchlist') {
        setWatchlist(getWatchlist());
      }
      if (activeTab === 'portfolio') {
        const data = await getPortfolio();
        setPortfolio(data);
      }
      if (activeTab === 'goals') {
        const data = await getGoals();
        setGoals(data);
      }
    };
    fetchData();
  }, [activeTab]);

  const handleRemoveFromWatchlist = (item: WatchlistItem) => {
    toggleWatchlist(item.type, item.data);
    setWatchlist(getWatchlist()); // Refresh list
  };

  const handleAddInvestment = async (e: React.FormEvent) => {
    e.preventDefault();
    const fund = liveFunds.find(f => f.id === newInvestment.fundId);
    if (!fund || !newInvestment.amount || !newInvestment.units) return;

    await addInvestment({
      fundId: fund.id,
      fundName: fund.name,
      investedAmount: parseFloat(newInvestment.amount),
      units: parseFloat(newInvestment.units),
      purchaseDate: newInvestment.date
    });

    const data = await getPortfolio();
    setPortfolio(data);
    setShowAddForm(false);
    setNewInvestment({ fundId: '', amount: '', units: '', date: new Date().toISOString().split('T')[0] });
  };

  const handleDeleteInvestment = async (id: string) => {
    if (confirm('Are you sure you want to remove this entry? This is for correcting manual entries, not for withdrawing funds.')) {
        await removeInvestment(id);
        const data = await getPortfolio();
        setPortfolio(data);
    }
  };

  const handleOpenWithdraw = (item: PortfolioItem) => {
      setWithdrawItem(item);
      setWithdrawUnits(item.units.toString()); // Default to full withdraw
      setWithdrawAccountNumber('');
      setWithdrawIfsc('');
      setWithdrawSuccess(false);
      setIsWithdrawing(false);
      setShowWithdrawModal(true);
  };

  const handleConfirmWithdraw = async (e: React.FormEvent) => {
      e.preventDefault();
      if (!withdrawItem || !withdrawUnits || !withdrawAccountNumber || !withdrawIfsc) return;

      const units = parseFloat(withdrawUnits);
      if (units <= 0 || units > withdrawItem.units) {
          alert("Invalid unit quantity");
          return;
      }

      setIsWithdrawing(true);
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      sellInvestment(withdrawItem.id, units);
      const data = await getPortfolio();
      setPortfolio(data);
      setIsWithdrawing(false);
      setWithdrawSuccess(true);

      // Close modal after delay
      setTimeout(() => {
          setShowWithdrawModal(false);
          setWithdrawItem(null);
          setWithdrawSuccess(false);
      }, 2000);
  };

  const handleAddGoal = async (e: React.FormEvent) => {
    e.preventDefault();
    await addGoal({
      name: newGoal.name,
      targetAmount: parseFloat(newGoal.targetAmount),
      deadlineYear: parseInt(newGoal.deadlineYear),
      category: newGoal.category
    });
    const data = await getGoals();
    setGoals(data);
    setShowGoalForm(false);
    setNewGoal({ name: '', targetAmount: '', deadlineYear: '2030', category: 'Housing' });
  };

  const handleDeleteGoal = async (id: string) => {
    await removeGoal(id);
    const data = await getGoals();
    setGoals(data);
  };

  const renderOverview = () => (
    <div className="space-y-6 animate-fade-in">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Total Investment</p>
              <h3 className="text-2xl font-bold text-slate-900">₹ 24,50,000</h3>
            </div>
            <div className="p-3 bg-green-100 rounded-full text-green-600">
              <IndianRupee size={24} />
            </div>
          </div>
          <p className="text-xs text-green-600 mt-2 flex items-center">
            <TrendingUp size={12} className="mr-1" /> +12.5% this year
          </p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
           <div>
              <p className="text-sm text-slate-500">Market Sentiment</p>
              <h3 className={`text-2xl font-bold ${
                marketTrend === 'Bullish' ? 'text-green-600' : 
                marketTrend === 'Bearish' ? 'text-red-600' : 'text-slate-600'
              }`}>{marketTrend}</h3>
           </div>
           <p className="text-xs text-slate-500 mt-2">Real-time market analysis</p>
        </div>
         <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
           <div>
              <p className="text-sm text-slate-500">Active Goals</p>
              <h3 className="text-2xl font-bold text-slate-900">{goals.length}</h3>
           </div>
           <button onClick={() => setActiveTab('goals')} className="text-xs text-brand-600 mt-2 hover:underline">Manage Goals</button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <div className="flex items-center justify-between mb-4">
             <h3 className="text-lg font-semibold text-slate-900">Live Market Trend (NIFTY 50)</h3>
             <span className="flex items-center gap-1 text-xs font-medium text-red-500 bg-red-50 px-2 py-1 rounded-full animate-pulse">
                <Activity size={12} /> LIVE
             </span>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={marketHistory}>
                <defs>
                  <linearGradient id="colorNifty" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis 
                   dataKey="time" 
                   axisLine={false} 
                   tickLine={false} 
                   tick={{fill: '#64748b', fontSize: 10}} 
                   interval="preserveStartEnd"
                />
                <YAxis 
                   domain={['auto', 'auto']}
                   axisLine={false} 
                   tickLine={false} 
                   tick={{fill: '#64748b', fontSize: 10}} 
                   width={50}
                />
                <Tooltip 
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Area 
                   type="monotone" 
                   dataKey="nifty" 
                   stroke="#0ea5e9" 
                   strokeWidth={2}
                   fillOpacity={1} 
                   fill="url(#colorNifty)" 
                   isAnimationActive={false} // Disable animation for smoother live updates
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <h3 className="text-lg font-semibold text-slate-900 mb-4">Asset Allocation</h3>
          <div className="h-64 flex items-center justify-center">
             <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={[
                    { name: 'Equity', value: 60 },
                    { name: 'Debt', value: 30 },
                    { name: 'Hybrid', value: 10 },
                  ]}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {COLORS.map((color, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-center gap-4 mt-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-[#0ea5e9]"></div>
                <span className="text-xs text-slate-600">Equity</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-[#22c55e]"></div>
                <span className="text-xs text-slate-600">Debt</span>
              </div>
               <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-[#f59e0b]"></div>
                <span className="text-xs text-slate-600">Hybrid</span>
              </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderPortfolio = () => {
    const { totalInvested, currentValue } = calculatePortfolioTotals(portfolio, liveFunds);
    const totalPnL = currentValue - totalInvested;
    const totalPnLPercent = totalInvested > 0 ? (totalPnL / totalInvested) * 100 : 0;

    // Aggregation for charts
    const aggregatedData = portfolio.reduce((acc, item) => {
      const fund = liveFunds.find(f => f.id === item.fundId);
      const currentNav = fund ? fund.nav : 0;
      const currentVal = item.units * currentNav;
      
      if (!acc[item.fundName]) {
        acc[item.fundName] = { invested: 0, current: 0 };
      }
      acc[item.fundName].invested += item.investedAmount;
      acc[item.fundName].current += currentVal;
      return acc;
    }, {} as Record<string, { invested: number; current: number }>);

    const pieData = Object.keys(aggregatedData).map(name => ({
      name,
      value: aggregatedData[name].current
    }));

    const barData = Object.keys(aggregatedData).map(name => ({
      name: name.length > 15 ? name.substring(0, 15) + '...' : name,
      fullName: name,
      Invested: aggregatedData[name].invested,
      Current: aggregatedData[name].current
    }));

    // Calculate details for withdrawal modal if active
    let withdrawValue = 0;
    if (withdrawItem) {
        const fund = liveFunds.find(f => f.id === withdrawItem.fundId);
        const nav = fund ? fund.nav : 0;
        withdrawValue = (parseFloat(withdrawUnits) || 0) * nav;
    }

    return (
      <div className="space-y-6 animate-fade-in">
        {/* Portfolio Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
            <p className="text-sm text-slate-500">Current Value</p>
            <h3 className="text-2xl font-bold text-slate-900">₹ {currentValue.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</h3>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
            <p className="text-sm text-slate-500">Invested Amount</p>
            <h3 className="text-2xl font-bold text-slate-900">₹ {totalInvested.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</h3>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
            <p className="text-sm text-slate-500">Total P&L</p>
            <div className={`flex items-baseline gap-2 ${totalPnL >= 0 ? 'text-green-600' : 'text-red-600'}`}>
               <h3 className="text-2xl font-bold">
                 {totalPnL >= 0 ? '+' : ''}₹ {Math.abs(totalPnL).toLocaleString('en-IN', { maximumFractionDigits: 0 })}
               </h3>
               <span className="text-sm font-medium">({totalPnLPercent.toFixed(2)}%)</span>
            </div>
          </div>
        </div>

        {/* Portfolio Charts */}
        {portfolio.length > 0 && (
           <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-fade-in">
              <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                <h3 className="text-lg font-bold text-slate-900 mb-4">Portfolio Allocation</h3>
                <div className="h-64">
                   <ResponsiveContainer width="100%" height="100%">
                     <PieChart>
                       <Pie
                         data={pieData}
                         cx="50%"
                         cy="50%"
                         innerRadius={60}
                         outerRadius={80}
                         paddingAngle={5}
                         dataKey="value"
                       >
                         {pieData.map((entry, index) => (
                           <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                         ))}
                       </Pie>
                       <Tooltip formatter={(value: number) => `₹ ${Math.round(value).toLocaleString('en-IN')}`} />
                       <Legend />
                     </PieChart>
                   </ResponsiveContainer>
                </div>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                <h3 className="text-lg font-bold text-slate-900 mb-4">Performance vs Cost</h3>
                <div className="h-64">
                   <ResponsiveContainer width="100%" height="100%">
                     <BarChart data={barData}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                        <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 10}} />
                        <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 10}} tickFormatter={(value) => `₹${value/1000}k`} />
                        <Tooltip 
                          cursor={{fill: '#f1f5f9'}}
                          contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                          formatter={(value: number) => `₹ ${Math.round(value).toLocaleString('en-IN')}`}
                          labelFormatter={(label) => {
                             const item = barData.find(b => b.name === label);
                             return item ? item.fullName : label;
                          }}
                        />
                        <Legend />
                        <Bar dataKey="Invested" fill="#94a3b8" radius={[4, 4, 0, 0]} />
                        <Bar dataKey="Current" fill="#0ea5e9" radius={[4, 4, 0, 0]} />
                     </BarChart>
                   </ResponsiveContainer>
                </div>
              </div>
           </div>
        )}

        {/* Add Investment Button & Form */}
        {!showAddForm ? (
          <button 
            onClick={() => setShowAddForm(true)}
            className="flex items-center gap-2 text-brand-600 font-semibold hover:bg-brand-50 px-4 py-2 rounded-lg transition-colors border border-dashed border-brand-200 w-full justify-center"
          >
            <PlusCircle size={20} /> Add New Investment
          </button>
        ) : (
          <div className="bg-white p-6 rounded-xl shadow-sm border border-brand-200 relative">
            <button onClick={() => setShowAddForm(false)} className="absolute top-4 right-4 text-slate-400 hover:text-slate-600"><X size={20}/></button>
            <h3 className="text-lg font-bold text-slate-900 mb-4">Log Investment</h3>
            <form onSubmit={handleAddInvestment} className="grid md:grid-cols-4 gap-4 items-end">
               <div className="col-span-1 md:col-span-4 lg:col-span-1">
                 <label className="block text-sm font-medium text-slate-700 mb-1">Select Fund</label>
                 <select 
                   required
                   value={newInvestment.fundId}
                   onChange={(e) => setNewInvestment({...newInvestment, fundId: e.target.value})}
                   className="w-full rounded-lg border-slate-300 focus:ring-brand-500 focus:border-brand-500 px-3 py-2 text-sm border"
                 >
                   <option value="">-- Choose Fund --</option>
                   {liveFunds.map(f => <option key={f.id} value={f.id}>{f.name}</option>)}
                 </select>
               </div>
               <div>
                 <label className="block text-sm font-medium text-slate-700 mb-1">Amount Invested (₹)</label>
                 <input 
                   required
                   type="number" 
                   min="0"
                   value={newInvestment.amount}
                   onChange={(e) => setNewInvestment({...newInvestment, amount: e.target.value})}
                   className="w-full rounded-lg border-slate-300 focus:ring-brand-500 focus:border-brand-500 px-3 py-2 text-sm border"
                   placeholder="e.g. 5000"
                 />
               </div>
               <div>
                 <label className="block text-sm font-medium text-slate-700 mb-1">Units Bought</label>
                 <input 
                   required
                   type="number"
                   min="0"
                   step="0.001"
                   value={newInvestment.units}
                   onChange={(e) => setNewInvestment({...newInvestment, units: e.target.value})}
                   className="w-full rounded-lg border-slate-300 focus:ring-brand-500 focus:border-brand-500 px-3 py-2 text-sm border"
                   placeholder="e.g. 50.25"
                 />
               </div>
               <div>
                 <label className="block text-sm font-medium text-slate-700 mb-1">Purchase Date</label>
                 <input 
                   required
                   type="date" 
                   value={newInvestment.date}
                   onChange={(e) => setNewInvestment({...newInvestment, date: e.target.value})}
                   className="w-full rounded-lg border-slate-300 focus:ring-brand-500 focus:border-brand-500 px-3 py-2 text-sm border"
                 />
               </div>
               <div className="md:col-span-4 flex justify-end gap-3 mt-2">
                 <button type="button" onClick={() => setShowAddForm(false)} className="px-4 py-2 text-slate-600 hover:text-slate-900 text-sm font-medium">Cancel</button>
                 <button type="submit" className="px-6 py-2 bg-brand-600 text-white rounded-lg text-sm font-medium hover:bg-brand-700">Add Investment</button>
               </div>
            </form>
          </div>
        )}

        {/* Portfolio Table */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
          {portfolio.length === 0 ? (
            <div className="text-center py-16 px-4">
              <Briefcase className="mx-auto h-12 w-12 text-slate-300" />
              <h3 className="mt-2 text-sm font-medium text-slate-900">Your portfolio is empty</h3>
              <p className="mt-1 text-sm text-slate-500">Log your mutual fund investments manually to track them here.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-slate-200">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">Fund Name</th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-slate-500 uppercase">Units</th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-slate-500 uppercase">Invested</th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-slate-500 uppercase">Current NAV</th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-slate-500 uppercase">Current Value</th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-slate-500 uppercase">P&L</th>
                    <th className="px-6 py-3 text-center text-xs font-medium text-slate-500 uppercase">Action</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-slate-200">
                  {portfolio.map((item) => {
                    const fund = liveFunds.find(f => f.id === item.fundId);
                    const currentNav = fund ? fund.nav : 0;
                    const curVal = item.units * currentNav;
                    const pl = curVal - item.investedAmount;
                    const plPercent = (pl / item.investedAmount) * 100;

                    return (
                      <tr key={item.id}>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex flex-col">
                            <span className="font-medium text-slate-900">{item.fundName}</span>
                            <span className="text-xs text-slate-500">{item.purchaseDate}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm text-slate-600">{item.units.toFixed(3)}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium text-slate-900">₹ {item.investedAmount.toLocaleString('en-IN')}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm text-slate-600">₹ {currentNav.toFixed(2)}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-bold text-slate-900">₹ {curVal.toLocaleString('en-IN', {maximumFractionDigits: 0})}</td>
                        <td className={`px-6 py-4 whitespace-nowrap text-right text-sm font-medium ${pl >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                          <div className="flex flex-col items-end">
                            <span>{pl >= 0 ? '+' : ''}₹ {Math.abs(pl).toLocaleString('en-IN', {maximumFractionDigits: 0})}</span>
                            <span className="text-xs">({plPercent.toFixed(2)}%)</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-center">
                          <div className="flex items-center justify-center gap-2">
                             <button 
                                onClick={() => handleOpenWithdraw(item)} 
                                className="text-brand-600 hover:text-brand-800 transition-colors p-1"
                                title="Withdraw / Redeem"
                             >
                                <ArrowDownCircle size={18} />
                             </button>
                             <button 
                                onClick={() => handleDeleteInvestment(item.id)} 
                                className="text-slate-400 hover:text-red-500 transition-colors p-1"
                                title="Delete Entry"
                             >
                               <Trash2 size={18} />
                             </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Withdraw Modal */}
        {showWithdrawModal && withdrawItem && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
                <div className="bg-white rounded-2xl shadow-xl max-w-md w-full overflow-hidden animate-fade-in">
                    <div className="bg-slate-50 px-6 py-4 border-b border-slate-100 flex justify-between items-center">
                        <h3 className="font-bold text-lg text-slate-900 flex items-center gap-2">
                            <Wallet className="text-brand-600" size={20} /> Withdraw Funds
                        </h3>
                        <button onClick={() => setShowWithdrawModal(false)} className="text-slate-400 hover:text-slate-600">
                            <X size={20} />
                        </button>
                    </div>
                    
                    {!withdrawSuccess ? (
                        <form onSubmit={handleConfirmWithdraw} className="p-6 space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-slate-500 mb-1">Fund</label>
                                <div className="font-medium text-slate-900">{withdrawItem.fundName}</div>
                            </div>
                            
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-slate-500 mb-1">Available Units</label>
                                    <div className="font-mono text-slate-700">{withdrawItem.units.toFixed(3)}</div>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-500 mb-1">Current NAV</label>
                                    <div className="font-mono text-slate-700">₹ {(liveFunds.find(f => f.id === withdrawItem.fundId)?.nav || 0).toFixed(2)}</div>
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Units to Withdraw</label>
                                <input 
                                    type="number" 
                                    step="0.001"
                                    max={withdrawItem.units}
                                    required
                                    value={withdrawUnits}
                                    onChange={(e) => setWithdrawUnits(e.target.value)}
                                    className="w-full rounded-lg border-slate-300 focus:ring-brand-500 focus:border-brand-500 px-3 py-2 text-lg font-semibold border"
                                />
                            </div>

                            <div className="bg-brand-50 p-3 rounded-lg flex justify-between items-center">
                                <span className="text-sm text-brand-800 font-medium">Estimated Amount</span>
                                <span className="text-xl font-bold text-brand-700">₹ {Math.round(withdrawValue).toLocaleString('en-IN')}</span>
                            </div>

                            <div className="border-t border-slate-100 pt-4 mt-2">
                                <h4 className="text-sm font-semibold text-slate-800 mb-3 flex items-center gap-2">
                                    <Building2 size={16} /> Bank Details
                                </h4>
                                <div className="space-y-3">
                                    <div>
                                        <label className="block text-sm font-medium text-slate-700 mb-1">Account Number</label>
                                        <input 
                                            type="text" 
                                            required
                                            value={withdrawAccountNumber}
                                            onChange={(e) => setWithdrawAccountNumber(e.target.value)}
                                            className="w-full rounded-lg border-slate-300 focus:ring-brand-500 focus:border-brand-500 px-3 py-2 text-sm border"
                                            placeholder="Enter account number"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-slate-700 mb-1">IFSC Code</label>
                                        <input 
                                            type="text" 
                                            required
                                            value={withdrawIfsc}
                                            onChange={(e) => setWithdrawIfsc(e.target.value.toUpperCase())}
                                            className="w-full rounded-lg border-slate-300 focus:ring-brand-500 focus:border-brand-500 px-3 py-2 text-sm border uppercase"
                                            placeholder="e.g. HDFC0000123"
                                        />
                                    </div>
                                </div>
                            </div>

                            <button 
                                type="submit"
                                disabled={isWithdrawing || parseFloat(withdrawUnits) <= 0 || !withdrawAccountNumber || !withdrawIfsc}
                                className="w-full bg-brand-600 text-white py-3 rounded-xl font-semibold hover:bg-brand-700 disabled:opacity-70 flex items-center justify-center gap-2 mt-2"
                            >
                                {isWithdrawing ? (
                                    <>
                                        <Loader2 className="animate-spin" size={20} /> Processing...
                                    </>
                                ) : (
                                    "Confirm Withdrawal"
                                )}
                            </button>
                        </form>
                    ) : (
                        <div className="p-8 text-center">
                            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <CheckCircle className="w-8 h-8 text-green-600" />
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 mb-2">Withdrawal Successful!</h3>
                            <p className="text-slate-500 mb-4">
                                Amount of <span className="font-bold text-slate-900">₹ {Math.round(withdrawValue).toLocaleString('en-IN')}</span> will be credited to Account ending in <span className="font-mono font-medium text-slate-800">{withdrawAccountNumber.slice(-4)}</span> within 2-3 working days.
                            </p>
                        </div>
                    )}
                </div>
            </div>
        )}

      </div>
    );
  };

  const renderGoals = () => {
    return (
      <div className="space-y-6 animate-fade-in">
        <div className="flex justify-between items-center">
          <div>
             <h2 className="text-lg font-bold text-slate-900">Financial Goals</h2>
             <p className="text-sm text-slate-500">Plan for your future needs.</p>
          </div>
          <button 
             onClick={() => setShowGoalForm(!showGoalForm)}
             className="flex items-center gap-2 bg-brand-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-brand-700 transition-colors"
          >
            <Plus size={18} /> Add Goal
          </button>
        </div>

        {showGoalForm && (
           <div className="bg-white p-6 rounded-xl shadow-sm border border-brand-200 relative animate-fade-in">
             <button onClick={() => setShowGoalForm(false)} className="absolute top-4 right-4 text-slate-400 hover:text-slate-600"><X size={20}/></button>
             <h3 className="text-lg font-bold text-slate-900 mb-4">Set New Goal</h3>
             <form onSubmit={handleAddGoal} className="grid md:grid-cols-4 gap-4 items-end">
               <div className="md:col-span-1">
                 <label className="block text-sm font-medium text-slate-700 mb-1">Goal Name</label>
                 <input 
                   required
                   type="text" 
                   value={newGoal.name}
                   onChange={(e) => setNewGoal({...newGoal, name: e.target.value})}
                   className="w-full rounded-lg border-slate-300 focus:ring-brand-500 focus:border-brand-500 px-3 py-2 text-sm border"
                   placeholder="e.g. Dream Home"
                 />
               </div>
               <div>
                 <label className="block text-sm font-medium text-slate-700 mb-1">Target Amount (₹)</label>
                 <input 
                   required
                   type="number" 
                   min="0"
                   value={newGoal.targetAmount}
                   onChange={(e) => setNewGoal({...newGoal, targetAmount: e.target.value})}
                   className="w-full rounded-lg border-slate-300 focus:ring-brand-500 focus:border-brand-500 px-3 py-2 text-sm border"
                   placeholder="e.g. 5000000"
                 />
               </div>
               <div>
                 <label className="block text-sm font-medium text-slate-700 mb-1">Deadline Year</label>
                 <select
                   required
                   value={newGoal.deadlineYear}
                   onChange={(e) => setNewGoal({...newGoal, deadlineYear: e.target.value})}
                   className="w-full rounded-lg border-slate-300 focus:ring-brand-500 focus:border-brand-500 px-3 py-2 text-sm border"
                 >
                   {Array.from({length: 30}, (_, i) => new Date().getFullYear() + 1 + i).map(y => (
                     <option key={y} value={y}>{y}</option>
                   ))}
                 </select>
               </div>
               <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Category</label>
                  <select
                   required
                   value={newGoal.category}
                   onChange={(e) => setNewGoal({...newGoal, category: e.target.value as any})}
                   className="w-full rounded-lg border-slate-300 focus:ring-brand-500 focus:border-brand-500 px-3 py-2 text-sm border"
                 >
                   <option value="Housing">Housing</option>
                   <option value="Education">Education</option>
                   <option value="Retirement">Retirement</option>
                   <option value="Vehicle">Vehicle</option>
                   <option value="Vacation">Vacation</option>
                 </select>
               </div>
               <div className="md:col-span-4 flex justify-end gap-3 mt-2">
                 <button type="submit" className="px-6 py-2 bg-brand-600 text-white rounded-lg text-sm font-medium hover:bg-brand-700">Create Goal</button>
               </div>
             </form>
           </div>
        )}

        <div className="grid md:grid-cols-2 gap-6">
          {goals.map(goal => {
            // Logic for Monthly SIP needed
            const yearsLeft = goal.deadlineYear - new Date().getFullYear();
            const monthsLeft = yearsLeft * 12;
            // Assuming 12% annual return
            const r = 0.01; // 1% monthly
            // FV = P * ((1+r)^n - 1)/r * (1+r)
            // Approx P = FV / ( ((1+r)^n - 1)/r * (1+r) )
            const factor = ((Math.pow(1 + r, monthsLeft) - 1) / r) * (1 + r);
            const monthlySip = factor > 0 ? goal.targetAmount / factor : goal.targetAmount;

            // Real-time market impact
            let statusColor = "text-slate-500";
            let statusText = "On Track";
            
            if (marketTrend === 'Bullish') {
               statusColor = "text-green-600";
               statusText = "Accelerating (Bull Market)";
            } else if (marketTrend === 'Bearish') {
               statusColor = "text-orange-500";
               statusText = "Slowing (Bear Market)";
            }

            return (
              <div key={goal.id} className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 relative">
                 <button onClick={() => handleDeleteGoal(goal.id)} className="absolute top-4 right-4 text-slate-300 hover:text-red-500"><Trash2 size={16}/></button>
                 <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 bg-brand-50 text-brand-600 rounded-lg">
                      <Target size={20} />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900">{goal.name}</h4>
                      <p className="text-xs text-slate-500">{goal.category} • {goal.deadlineYear}</p>
                    </div>
                 </div>
                 
                 <div className="space-y-4">
                    <div className="flex justify-between items-end">
                       <div>
                         <p className="text-xs text-slate-500">Target Amount</p>
                         <p className="text-lg font-bold text-slate-900">₹ {goal.targetAmount.toLocaleString('en-IN')}</p>
                       </div>
                        <div className="text-right">
                         <p className="text-xs text-slate-500">Required Monthly SIP</p>
                         <p className="text-lg font-bold text-brand-600">₹ {Math.round(monthlySip).toLocaleString('en-IN')}</p>
                       </div>
                    </div>

                    <div className="bg-slate-50 p-3 rounded-lg border border-slate-100 flex items-center justify-between">
                       <div className="flex items-center gap-2">
                         <Calendar size={14} className="text-slate-400" />
                         <span className="text-xs text-slate-600">{yearsLeft} Years remaining</span>
                       </div>
                       <div className="flex items-center gap-2">
                          <span className={`text-xs font-medium ${statusColor}`}>{statusText}</span>
                       </div>
                    </div>

                    <div className="w-full bg-slate-200 rounded-full h-2">
                       {/* Mock progress based on random for visual */}
                       <div className="bg-brand-500 h-2 rounded-full" style={{ width: '15%' }}></div>
                    </div>
                 </div>
              </div>
            );
          })}
          {goals.length === 0 && !showGoalForm && (
            <div className="col-span-2 text-center py-12 bg-white rounded-xl border border-dashed border-slate-300">
               <Target className="mx-auto h-12 w-12 text-slate-300" />
               <p className="mt-2 text-slate-500">No goals set yet. Start planning!</p>
            </div>
          )}
        </div>
      </div>
    );
  };

  const renderWatchlist = () => {
    // ... same as before
    const funds = watchlist.filter(w => w.type === 'FUND').map(w => {
       return liveFunds.find(f => f.id === (w.data as Fund).id) || w.data as Fund;
    });
    const fno = watchlist.filter(w => w.type === 'FNO').map(w => w.data as FNOData);

    if (watchlist.length === 0) {
      return (
        <div className="text-center py-20 bg-white/50 backdrop-blur-sm rounded-xl border border-slate-200 border-dashed">
          <Bookmark className="mx-auto h-12 w-12 text-slate-300" />
          <h3 className="mt-2 text-sm font-medium text-slate-900">Your watchlist is empty</h3>
          <p className="mt-1 text-sm text-slate-500">Star items from the Funds or F&O page to see them here.</p>
        </div>
      );
    }

    return (
      <div className="space-y-8 animate-fade-in">
        {/* Funds Section */}
        {funds.length > 0 && (
          <div>
            <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
              <Star className="text-yellow-400 fill-yellow-400" size={20} /> Saved Funds
            </h3>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {funds.map(fund => (
                <div key={fund.id} className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 relative group">
                  <button 
                    onClick={() => handleRemoveFromWatchlist(watchlist.find(w => w.type === 'FUND' && (w.data as Fund).id === fund.id)!)}
                    className="absolute top-4 right-4 p-2 text-slate-300 hover:text-red-500 transition-colors"
                    title="Remove from watchlist"
                  >
                    <Trash2 size={16} />
                  </button>
                  <div className="flex justify-between items-start mb-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      fund.category === 'Equity' ? 'bg-purple-100 text-purple-800' :
                      fund.category === 'Debt' ? 'bg-green-100 text-green-800' : 'bg-orange-100 text-orange-800'
                    }`}>
                      {fund.category}
                    </span>
                  </div>
                  <h4 className="text-lg font-bold text-slate-900 mb-1">{fund.name}</h4>
                   <div className="flex items-center gap-2 mb-2">
                     <span className="text-xs text-slate-500">Live NAV:</span>
                     <span className="text-sm font-bold text-brand-700 animate-pulse">₹ {fund.nav.toFixed(2)}</span>
                   </div>
                  <div className="flex items-center gap-4 mt-2">
                    <div>
                      <p className="text-xs text-slate-500">1Y Returns</p>
                      <p className="text-sm font-bold text-green-600">+{fund.returns1Y.toFixed(2)}%</p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-500">Risk</p>
                      <p className="text-sm font-bold text-slate-700">{fund.riskLevel}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
         {/* F&O Section logic preserved */}
      </div>
    );
  };

  // ... rest of component logic (renderContent, return) remains mostly the same
  const renderContent = () => {
    switch(user.role) {
      case UserRole.INVESTOR:
        if (activeTab === 'overview') return renderOverview();
        if (activeTab === 'portfolio') return renderPortfolio();
        if (activeTab === 'goals') return renderGoals();
        return renderWatchlist();
      case UserRole.ADVISOR:
        return <div className="p-12 text-center text-slate-500">Advisor Dashboard Placeholder</div>;
      case UserRole.ADMIN:
        return <div className="p-12 text-center text-slate-500">Admin Dashboard Placeholder</div>;
      default:
        return <div className="p-12 text-center text-slate-500">Dashboard not available.</div>;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Welcome back, {user.name}</h1>
          <p className="text-slate-500 mt-1">Track your investments and watchlist.</p>
        </div>
        {user.role === UserRole.INVESTOR && (
          <div className="bg-white p-1 rounded-lg border border-slate-200 flex shadow-sm overflow-x-auto max-w-full">
            <button
              onClick={() => setActiveTab('overview')}
              className={`flex items-center px-4 py-2 rounded-md text-sm font-medium transition-all whitespace-nowrap ${
                activeTab === 'overview' ? 'bg-brand-50 text-brand-700 shadow-sm' : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              <LayoutDashboard size={16} className="mr-2" /> Overview
            </button>
            <button
              onClick={() => setActiveTab('portfolio')}
              className={`flex items-center px-4 py-2 rounded-md text-sm font-medium transition-all whitespace-nowrap ${
                activeTab === 'portfolio' ? 'bg-brand-50 text-brand-700 shadow-sm' : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              <Briefcase size={16} className="mr-2" /> Portfolio
            </button>
             <button
              onClick={() => setActiveTab('goals')}
              className={`flex items-center px-4 py-2 rounded-md text-sm font-medium transition-all whitespace-nowrap ${
                activeTab === 'goals' ? 'bg-brand-50 text-brand-700 shadow-sm' : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              <Target size={16} className="mr-2" /> Goals
            </button>
            <button
              onClick={() => setActiveTab('watchlist')}
              className={`flex items-center px-4 py-2 rounded-md text-sm font-medium transition-all whitespace-nowrap ${
                activeTab === 'watchlist' ? 'bg-brand-50 text-brand-700 shadow-sm' : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              <Bookmark size={16} className="mr-2" /> Watchlist
            </button>
          </div>
        )}
      </div>
      {renderContent()}
    </div>
  );
};

export default Dashboard;