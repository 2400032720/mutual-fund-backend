import React, { useState, useEffect } from 'react';
import { Fund } from '../types';
import { CreditCard, Smartphone, Building, ShieldCheck, ArrowLeft, Loader2, CheckCircle } from 'lucide-react';
import { addInvestment } from '../services/portfolioService';

interface PaymentProps {
  fund: Fund | null;
  onNavigate: (page: string) => void;
  onComplete: () => void;
}

const Payment: React.FC<PaymentProps> = ({ fund, onNavigate, onComplete }) => {
  const [amount, setAmount] = useState<number>(5000);
  const [method, setMethod] = useState<'upi' | 'card' | 'netbanking'>('upi');
  const [processing, setProcessing] = useState(false);
  const [success, setSuccess] = useState(false);
  
  // Payment Form States
  const [upiId, setUpiId] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cardName, setCardName] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');

  if (!fund) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <h2 className="text-xl font-semibold text-slate-700">No fund selected</h2>
        <button onClick={() => onNavigate('funds')} className="mt-4 text-brand-600 hover:underline">
          Go back to Funds
        </button>
      </div>
    );
  }

  const units = amount / fund.nav;

  const handlePayment = async (e: React.FormEvent) => {
    e.preventDefault();
    setProcessing(true);

    // Simulate API call for payment gateway
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Add to portfolio
    addInvestment({
      fundId: fund.id,
      fundName: fund.name,
      investedAmount: Number(amount),
      units: units,
      purchaseDate: new Date().toISOString().split('T')[0]
    });

    setProcessing(false);
    setSuccess(true);

    // Redirect after showing success
    setTimeout(() => {
      onNavigate('dashboard');
      onComplete(); // Cleanup if needed
    }, 2000);
  };

  if (success) {
    return (
      <div className="min-h-[calc(100vh-64px)] flex items-center justify-center bg-gray-50 px-4">
        <div className="bg-white p-8 rounded-2xl shadow-lg text-center max-w-md w-full animate-fade-in">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-10 h-10 text-green-600" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 mb-2">Payment Successful!</h2>
          <p className="text-slate-600 mb-6">
            You have successfully invested <span className="font-bold text-slate-900">₹{amount.toLocaleString('en-IN')}</span> in {fund.name}.
          </p>
          <div className="text-sm text-slate-500 mb-6">
            Redirecting to Dashboard...
          </div>
          <Loader2 className="w-6 h-6 animate-spin mx-auto text-brand-600" />
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <button 
        onClick={() => onNavigate('funds')}
        className="flex items-center text-slate-500 hover:text-slate-900 mb-6 transition-colors"
      >
        <ArrowLeft size={20} className="mr-2" /> Back to Funds
      </button>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Left Column: Payment Methods */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="p-6 border-b border-slate-100">
              <h2 className="text-xl font-bold text-slate-900">Select Payment Method</h2>
            </div>
            
            <div className="p-6 space-y-4">
              {/* UPI Option */}
              <div 
                className={`border rounded-xl p-4 cursor-pointer transition-all ${method === 'upi' ? 'border-brand-500 bg-brand-50' : 'border-slate-200 hover:border-slate-300'}`}
                onClick={() => setMethod('upi')}
              >
                <div className="flex items-center gap-4">
                  <div className={`p-2 rounded-lg ${method === 'upi' ? 'bg-white text-brand-600' : 'bg-slate-100 text-slate-500'}`}>
                    <Smartphone size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900">UPI</h3>
                    <p className="text-sm text-slate-500">Google Pay, PhonePe, Paytm</p>
                  </div>
                  <div className="ml-auto">
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${method === 'upi' ? 'border-brand-600' : 'border-slate-300'}`}>
                      {method === 'upi' && <div className="w-2.5 h-2.5 rounded-full bg-brand-600" />}
                    </div>
                  </div>
                </div>
                
                {method === 'upi' && (
                  <div className="mt-4 pl-14 animate-fade-in">
                    <label className="block text-sm font-medium text-slate-700 mb-1">Enter UPI ID</label>
                    <input 
                      type="text" 
                      placeholder="username@bank" 
                      className="w-full rounded-lg border-slate-300 focus:ring-brand-500 focus:border-brand-500 px-3 py-2 text-sm border"
                      value={upiId}
                      onChange={(e) => setUpiId(e.target.value)}
                    />
                    <button className="mt-2 text-xs text-brand-600 font-medium hover:underline">Verify VPA</button>
                  </div>
                )}
              </div>

              {/* Card Option */}
              <div 
                className={`border rounded-xl p-4 cursor-pointer transition-all ${method === 'card' ? 'border-brand-500 bg-brand-50' : 'border-slate-200 hover:border-slate-300'}`}
                onClick={() => setMethod('card')}
              >
                <div className="flex items-center gap-4">
                  <div className={`p-2 rounded-lg ${method === 'card' ? 'bg-white text-brand-600' : 'bg-slate-100 text-slate-500'}`}>
                    <CreditCard size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900">Credit / Debit Card</h3>
                    <p className="text-sm text-slate-500">Visa, Mastercard, Rupay</p>
                  </div>
                  <div className="ml-auto">
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${method === 'card' ? 'border-brand-600' : 'border-slate-300'}`}>
                      {method === 'card' && <div className="w-2.5 h-2.5 rounded-full bg-brand-600" />}
                    </div>
                  </div>
                </div>

                {method === 'card' && (
                  <div className="mt-4 pl-14 grid grid-cols-2 gap-4 animate-fade-in">
                    <div className="col-span-2">
                      <label className="block text-sm font-medium text-slate-700 mb-1">Card Number</label>
                      <input 
                        type="text" 
                        placeholder="0000 0000 0000 0000" 
                        className="w-full rounded-lg border-slate-300 focus:ring-brand-500 focus:border-brand-500 px-3 py-2 text-sm border"
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value)}
                      />
                    </div>
                    <div className="col-span-2">
                       <label className="block text-sm font-medium text-slate-700 mb-1">Card Holder Name</label>
                      <input 
                        type="text" 
                        placeholder="John Doe" 
                        className="w-full rounded-lg border-slate-300 focus:ring-brand-500 focus:border-brand-500 px-3 py-2 text-sm border"
                        value={cardName}
                        onChange={(e) => setCardName(e.target.value)}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Expiry</label>
                      <input 
                        type="text" 
                        placeholder="MM/YY" 
                        className="w-full rounded-lg border-slate-300 focus:ring-brand-500 focus:border-brand-500 px-3 py-2 text-sm border"
                        value={expiry}
                        onChange={(e) => setExpiry(e.target.value)}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">CVV</label>
                      <input 
                        type="password" 
                        placeholder="123" 
                        className="w-full rounded-lg border-slate-300 focus:ring-brand-500 focus:border-brand-500 px-3 py-2 text-sm border"
                        value={cvv}
                        onChange={(e) => setCvv(e.target.value)}
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Net Banking Option */}
              <div 
                className={`border rounded-xl p-4 cursor-pointer transition-all ${method === 'netbanking' ? 'border-brand-500 bg-brand-50' : 'border-slate-200 hover:border-slate-300'}`}
                onClick={() => setMethod('netbanking')}
              >
                <div className="flex items-center gap-4">
                  <div className={`p-2 rounded-lg ${method === 'netbanking' ? 'bg-white text-brand-600' : 'bg-slate-100 text-slate-500'}`}>
                    <Building size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900">Net Banking</h3>
                    <p className="text-sm text-slate-500">All major Indian banks supported</p>
                  </div>
                  <div className="ml-auto">
                     <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${method === 'netbanking' ? 'border-brand-600' : 'border-slate-300'}`}>
                      {method === 'netbanking' && <div className="w-2.5 h-2.5 rounded-full bg-brand-600" />}
                    </div>
                  </div>
                </div>

                {method === 'netbanking' && (
                  <div className="mt-4 pl-14 animate-fade-in">
                     <label className="block text-sm font-medium text-slate-700 mb-1">Select Bank</label>
                     <select className="w-full rounded-lg border-slate-300 focus:ring-brand-500 focus:border-brand-500 px-3 py-2 text-sm border bg-white">
                       <option>HDFC Bank</option>
                       <option>SBI</option>
                       <option>ICICI Bank</option>
                       <option>Axis Bank</option>
                       <option>Kotak Mahindra Bank</option>
                     </select>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 sticky top-24">
            <h2 className="text-lg font-bold text-slate-900 mb-4">Investment Summary</h2>
            
            <div className="mb-6 pb-6 border-b border-slate-100">
              <p className="text-xs text-slate-500 uppercase tracking-wide mb-1">Fund Name</p>
              <h3 className="font-semibold text-slate-900">{fund.name}</h3>
              <span className={`inline-flex mt-2 items-center px-2 py-0.5 rounded text-xs font-medium ${
                fund.category === 'Equity' ? 'bg-purple-100 text-purple-800' : 'bg-blue-100 text-blue-800'
              }`}>
                {fund.category}
              </span>
            </div>

            <div className="mb-6">
               <label className="block text-sm font-medium text-slate-700 mb-2">Amount to Invest (₹)</label>
               <input 
                  type="number"
                  min="500"
                  step="500"
                  value={amount}
                  onChange={(e) => setAmount(Number(e.target.value))}
                  className="w-full rounded-lg border-slate-300 focus:ring-brand-500 focus:border-brand-500 px-4 py-3 text-lg font-semibold border"
               />
               <p className="text-xs text-slate-500 mt-2 text-right">Min: ₹500</p>
            </div>

            <div className="space-y-3 mb-6 bg-slate-50 p-4 rounded-lg">
               <div className="flex justify-between text-sm">
                 <span className="text-slate-600">Current NAV</span>
                 <span className="font-medium">₹{fund.nav.toFixed(2)}</span>
               </div>
               <div className="flex justify-between text-sm">
                 <span className="text-slate-600">Est. Units</span>
                 <span className="font-medium text-brand-600">{units.toFixed(3)}</span>
               </div>
               <div className="flex justify-between text-sm pt-2 border-t border-slate-200">
                 <span className="font-bold text-slate-900">Total Payable</span>
                 <span className="font-bold text-slate-900">₹{amount.toLocaleString('en-IN')}</span>
               </div>
            </div>

            <button 
              onClick={handlePayment}
              disabled={processing || amount <= 0}
              className="w-full bg-brand-600 text-white py-3 rounded-xl font-semibold shadow-lg shadow-brand-500/30 hover:bg-brand-700 disabled:opacity-70 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
            >
              {processing ? (
                <>
                  <Loader2 className="animate-spin" size={20} /> Processing...
                </>
              ) : (
                <>
                  <ShieldCheck size={20} /> Pay Securely
                </>
              )}
            </button>

            <p className="text-center text-xs text-slate-400 mt-4 flex items-center justify-center gap-1">
              <ShieldCheck size={12} /> 100% Safe & Secure Payments
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Payment;