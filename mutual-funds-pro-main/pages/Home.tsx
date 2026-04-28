import React from 'react';
import { ArrowRight, Shield, BarChart2, Users, Search } from 'lucide-react';
import { MOCK_FUNDS } from '../services/dataService';
import { User } from '../types';

interface HomeProps {
  user: User | null;
  onNavigate: (page: string) => void;
}

const Home: React.FC<HomeProps> = ({ user, onNavigate }) => {
  return (
    <div className="flex flex-col min-h-[calc(100vh-64px)]">
      {/* Hero Section - Light Live Theme */}
      <section className="relative overflow-hidden pt-20 pb-16 lg:pb-32">
        {/* Live Animated Grid Background for Hero */}
        <div className="absolute inset-0 bg-grid-pattern opacity-[0.03]"></div>
        <div className="absolute inset-0">
             <div className="absolute top-0 right-0 w-96 h-96 bg-brand-200 rounded-full mix-blend-multiply filter blur-[128px] opacity-60 animate-pulse-slow"></div>
             <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-200 rounded-full mix-blend-multiply filter blur-[128px] opacity-60 animate-pulse-slow animation-delay-2000"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <main className="mt-10 mx-auto max-w-7xl sm:mt-12 md:mt-16 lg:mt-20 xl:mt-28">
              <div className="lg:grid lg:grid-cols-12 lg:gap-8">
                <div className="sm:text-center md:max-w-4xl md:mx-auto lg:col-span-12 lg:text-center">
                  <h1 className="text-4xl tracking-tight font-extrabold text-slate-900 sm:text-5xl md:text-6xl">
                    <span className="block">Smart investing for a</span>
                    <span className="block text-transparent bg-clip-text bg-gradient-to-r from-brand-600 to-purple-600">secure future</span>
                  </h1>
                  <p className="mt-3 text-base text-slate-600 sm:mt-5 sm:text-lg sm:max-w-2xl sm:mx-auto md:mt-5 md:text-xl">
                    Analyze mutual funds with AI-driven insights. Understand risks, track performance, and make informed decisions with Mutual Funds Pro.
                  </p>
                  <div className="mt-8 sm:max-w-lg sm:mx-auto sm:text-center">
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        {user ? (
                           <>
                            <button
                              onClick={() => onNavigate('dashboard')}
                              className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-lg text-white bg-brand-600 hover:bg-brand-700 md:py-4 md:text-lg transition-all shadow-lg hover:shadow-brand-500/25"
                            >
                              Go to Dashboard
                            </button>
                            <button
                              onClick={() => onNavigate('funds')}
                              className="w-full flex items-center justify-center px-8 py-3 border border-slate-300 text-base font-medium rounded-lg text-slate-700 bg-white hover:bg-slate-50 md:py-4 md:text-lg transition-all shadow-sm"
                            >
                              Explore Funds
                            </button>
                           </>
                        ) : (
                           <>
                            <button
                              onClick={() => onNavigate('register')}
                              className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-lg text-white bg-brand-600 hover:bg-brand-700 md:py-4 md:text-lg transition-all shadow-lg hover:shadow-brand-500/25"
                            >
                              Create Account
                            </button>
                            <button
                              onClick={() => onNavigate('login')}
                              className="w-full flex items-center justify-center px-8 py-3 border border-slate-300 text-base font-medium rounded-lg text-slate-700 bg-white hover:bg-slate-50 md:py-4 md:text-lg transition-all shadow-sm"
                            >
                              Sign In
                            </button>
                           </>
                        )}
                    </div>
                  </div>
                </div>
              </div>
            </main>
        </div>
      </section>

      {/* Feature Section with Glassmorphism Cards */}
      <section className="py-12 bg-white/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:text-center">
            <h2 className="text-base text-brand-600 font-semibold tracking-wide uppercase">Why Mutual Funds Pro?</h2>
            <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              A better way to perceive investments
            </p>
            <p className="mt-4 max-w-2xl text-xl text-slate-500 lg:mx-auto">
              We combine traditional financial data with behavioral analysis to help you pick funds that match your personality.
            </p>
          </div>

          <div className="mt-10">
            <dl className="space-y-10 md:space-y-0 md:grid md:grid-cols-3 md:gap-x-8 md:gap-y-10">
              <div className="relative p-6 bg-white rounded-2xl shadow-sm border border-slate-200 hover:shadow-md transition-shadow">
                <dt>
                  <div className="absolute flex items-center justify-center h-12 w-12 rounded-md bg-brand-50 text-brand-600">
                    <BarChart2 className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <p className="ml-16 text-lg leading-6 font-medium text-slate-900">Deep Analytics</p>
                </dt>
                <dd className="mt-2 ml-16 text-base text-slate-500">
                  Detailed breakdown of fund structure, historical returns, and volatility metrics.
                </dd>
              </div>

              <div className="relative p-6 bg-white rounded-2xl shadow-sm border border-slate-200 hover:shadow-md transition-shadow">
                <dt>
                  <div className="absolute flex items-center justify-center h-12 w-12 rounded-md bg-brand-50 text-brand-600">
                    <Shield className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <p className="ml-16 text-lg leading-6 font-medium text-slate-900">Risk Assessment</p>
                </dt>
                <dd className="mt-2 ml-16 text-base text-slate-500">
                  Understand the "why" behind the risk. Is it market volatility or credit risk? We explain it simply.
                </dd>
              </div>

              <div className="relative p-6 bg-white rounded-2xl shadow-sm border border-slate-200 hover:shadow-md transition-shadow">
                <dt>
                  <div className="absolute flex items-center justify-center h-12 w-12 rounded-md bg-brand-50 text-brand-600">
                    <Users className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <p className="ml-16 text-lg leading-6 font-medium text-slate-900">Expert & AI Guidance</p>
                </dt>
                <dd className="mt-2 ml-16 text-base text-slate-500">
                  Get advice from certified financial advisors or chat with our 24/7 AI assistant.
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* Top Funds Preview */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Trending Mutual Funds</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {MOCK_FUNDS.slice(0, 3).map((fund) => (
              <div key={fund.id} className="bg-white/80 backdrop-blur-md rounded-xl shadow-sm border border-slate-200 p-6 hover:shadow-lg hover:scale-[1.02] transition-all">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      fund.category === 'Equity' ? 'bg-purple-100 text-purple-800' :
                      fund.category === 'Debt' ? 'bg-green-100 text-green-800' : 'bg-orange-100 text-orange-800'
                    }`}>
                      {fund.category}
                    </span>
                    <h3 className="text-lg font-semibold text-slate-900 mt-2">{fund.name}</h3>
                  </div>
                  <span className="flex items-center text-yellow-400 text-sm font-bold">
                     {'★'.repeat(fund.rating)}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <p className="text-xs text-slate-500">1Y Returns</p>
                    <p className="text-sm font-semibold text-green-600">+{fund.returns1Y}%</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">Risk</p>
                    <p className="text-sm font-semibold text-slate-700">{fund.riskLevel}</p>
                  </div>
                </div>
                <button
                   onClick={() => onNavigate('funds')}
                   className="w-full py-2 px-4 border border-slate-300 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors"
                >
                  View Details
                </button>
              </div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <button onClick={() => onNavigate('funds')} className="text-brand-600 font-medium hover:text-brand-700 inline-flex items-center">
              View all funds <ArrowRight size={16} className="ml-1" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;