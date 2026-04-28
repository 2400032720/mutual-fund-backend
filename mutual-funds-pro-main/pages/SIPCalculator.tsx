import React, { useState, useEffect } from 'react';
import { Calculator, Calendar, DollarSign, TrendingUp, RefreshCw, IndianRupee } from 'lucide-react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const SIPCalculator: React.FC = () => {
  const [amount, setAmount] = useState<number>(5000);
  const [rate, setRate] = useState<number>(12);
  const [years, setYears] = useState<number>(10);
  const [frequency, setFrequency] = useState<'monthly' | 'daily'>('monthly');

  const [result, setResult] = useState({
    investedAmount: 0,
    estimatedReturns: 0,
    totalValue: 0
  });

  useEffect(() => {
    calculateSIP();
  }, [amount, rate, years, frequency]);

  const calculateSIP = () => {
    const r = rate / 100;
    let n, i, totalInvested, totalVal;

    if (frequency === 'monthly') {
      // Monthly Formula: M * ({[1 + i]^n - 1} / i) * (1 + i)
      // i = r / 12, n = years * 12
      i = r / 12;
      n = years * 12;
      totalInvested = amount * n;
      totalVal = amount * ((Math.pow(1 + i, n) - 1) / i) * (1 + i);
    } else {
      // Daily Formula approximation (Assuming trading days or simple compound)
      // Let's assume 365 days for "Everyday Investing"
      i = r / 365;
      n = years * 365;
      totalInvested = amount * n;
      totalVal = amount * ((Math.pow(1 + i, n) - 1) / i) * (1 + i);
    }

    setResult({
      investedAmount: Math.round(totalInvested),
      estimatedReturns: Math.round(totalVal - totalInvested),
      totalValue: Math.round(totalVal)
    });
  };

  const chartData = [
    { name: 'Invested Amount', value: result.investedAmount },
    { name: 'Est. Returns', value: result.estimatedReturns }
  ];

  const COLORS = ['#94a3b8', '#0ea5e9']; // Slate-400, Brand-500

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-slate-900 flex items-center justify-center gap-2">
          <Calculator className="text-brand-600" />
          SIP Return Calculator
        </h1>
        <p className="mt-2 text-slate-600">Calculate how your small investments grow into big wealth.</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Input Section */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8">
          
          {/* Frequency Toggle */}
          <div className="flex justify-center mb-8">
            <div className="bg-slate-100 p-1 rounded-xl flex">
              <button
                onClick={() => setFrequency('monthly')}
                className={`px-6 py-2 rounded-lg text-sm font-medium transition-all ${
                  frequency === 'monthly' ? 'bg-white text-brand-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                Monthly SIP
              </button>
              <button
                onClick={() => setFrequency('daily')}
                className={`px-6 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-1 ${
                  frequency === 'daily' ? 'bg-white text-brand-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                Everyday Investing <span className="text-[10px] bg-green-100 text-green-700 px-1.5 rounded">New</span>
              </button>
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <div className="flex justify-between mb-2">
                <label className="text-sm font-medium text-slate-700 flex items-center gap-2">
                  <IndianRupee size={16} />
                  {frequency === 'monthly' ? 'Monthly' : 'Daily'} Investment
                </label>
                <div className="bg-brand-50 text-brand-700 px-2 py-0.5 rounded text-sm font-bold">
                  ₹ {amount.toLocaleString('en-IN')}
                </div>
              </div>
              <input
                type="range"
                min={frequency === 'monthly' ? 500 : 50}
                max={frequency === 'monthly' ? 100000 : 5000}
                step={frequency === 'monthly' ? 500 : 50}
                value={amount}
                onChange={(e) => setAmount(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-brand-600"
              />
              <div className="flex justify-between text-xs text-slate-400 mt-1">
                <span>₹ {frequency === 'monthly' ? 500 : 50}</span>
                <span>₹ {frequency === 'monthly' ? '1L' : '5k'}</span>
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-2">
                <label className="text-sm font-medium text-slate-700 flex items-center gap-2">
                  <TrendingUp size={16} />
                  Expected Return Rate (p.a)
                </label>
                <div className="bg-brand-50 text-brand-700 px-2 py-0.5 rounded text-sm font-bold">
                  {rate} %
                </div>
              </div>
              <input
                type="range"
                min="1"
                max="30"
                step="0.5"
                value={rate}
                onChange={(e) => setRate(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-brand-600"
              />
              <div className="flex justify-between text-xs text-slate-400 mt-1">
                <span>1%</span>
                <span>30%</span>
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-2">
                <label className="text-sm font-medium text-slate-700 flex items-center gap-2">
                  <Calendar size={16} />
                  Time Period
                </label>
                <div className="bg-brand-50 text-brand-700 px-2 py-0.5 rounded text-sm font-bold">
                  {years} Years
                </div>
              </div>
              <input
                type="range"
                min="1"
                max="40"
                step="1"
                value={years}
                onChange={(e) => setYears(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-brand-600"
              />
              <div className="flex justify-between text-xs text-slate-400 mt-1">
                <span>1 Yr</span>
                <span>40 Yrs</span>
              </div>
            </div>
          </div>
          
          <div className="mt-8 p-4 bg-yellow-50 border border-yellow-100 rounded-lg text-sm text-yellow-800">
             <p><strong>Did you know?</strong> Starting early matters more than investing big. Everyday investing helps average out market volatility (Rupee Cost Averaging).</p>
          </div>
        </div>

        {/* Result Section */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 flex flex-col justify-between">
          <div>
             <h3 className="text-lg font-semibold text-slate-900 mb-6">Projected Wealth</h3>
             <div className="grid grid-cols-2 gap-4 mb-8">
               <div className="p-4 rounded-xl bg-slate-50">
                 <p className="text-xs text-slate-500 mb-1">Invested Amount</p>
                 <p className="text-lg font-bold text-slate-700">₹ {result.investedAmount.toLocaleString('en-IN')}</p>
               </div>
               <div className="p-4 rounded-xl bg-brand-50">
                 <p className="text-xs text-brand-600 mb-1">Est. Returns</p>
                 <p className="text-lg font-bold text-brand-700">₹ {result.estimatedReturns.toLocaleString('en-IN')}</p>
               </div>
               <div className="col-span-2 p-4 rounded-xl bg-green-50 border border-green-100">
                 <p className="text-xs text-green-600 mb-1">Total Value</p>
                 <p className="text-3xl font-bold text-green-700">₹ {result.totalValue.toLocaleString('en-IN')}</p>
               </div>
             </div>
          </div>

          <div className="h-64 relative">
             <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                >
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value: number) => `₹ ${value.toLocaleString('en-IN')}`} />
                <Legend verticalAlign="bottom" height={36}/>
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="text-center">
                  <p className="text-xs text-slate-400">Total</p>
                  <p className="text-sm font-bold text-slate-700">Wealth</p>
                </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SIPCalculator;