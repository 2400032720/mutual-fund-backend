import React from 'react';
import { BookOpen, TrendingUp, AlertTriangle, PieChart } from 'lucide-react';

const Education: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-3xl font-bold text-slate-900">Investment Academy</h1>
        <p className="mt-4 text-lg text-slate-600">Master the basics of mutual funds and build a stronger portfolio.</p>
      </div>

      <div className="space-y-12">
        {/* Section 1 */}
        <section className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="p-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-blue-100 rounded-lg text-blue-600">
                <PieChart size={24} />
              </div>
              <h2 className="text-xl font-bold text-slate-900">What are Mutual Funds?</h2>
            </div>
            <div className="prose prose-slate max-w-none text-slate-600">
              <p>
                A mutual fund is a company that pools money from many investors and invests the money in securities such as stocks, bonds, and short-term debt. The combined holdings of the mutual fund are known as its portfolio. Investors buy shares in mutual funds. Each share represents an investor's part ownership in the fund and the income it generates.
              </p>
              <h4 className="font-semibold text-slate-800 mt-4">Key Benefits:</h4>
              <ul className="list-disc pl-5 mt-2 space-y-1">
                <li>Professional Management: Fund managers do the research for you.</li>
                <li>Diversification: Spreads risk across many investments.</li>
                <li>Affordability: You can start with a small amount.</li>
                <li>Liquidity: Easy to redeem your shares for cash.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Section 2 */}
        <section className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
           <div className="p-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-orange-100 rounded-lg text-orange-600">
                <AlertTriangle size={24} />
              </div>
              <h2 className="text-xl font-bold text-slate-900">Understanding Risk</h2>
            </div>
             <div className="prose prose-slate max-w-none text-slate-600">
              <p>
                All investments carry some degree of risk. Mutual funds are no exception. Understanding the relationship between risk and reward is crucial for selecting the right fund. Generally, higher potential returns come with higher risk.
              </p>
              <div className="grid md:grid-cols-2 gap-6 mt-6">
                <div className="bg-slate-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-slate-900">Equity Funds (High Risk)</h4>
                  <p className="text-sm mt-1">Invest in stocks. Subject to market volatility but offer high long-term growth potential.</p>
                </div>
                 <div className="bg-slate-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-slate-900">Debt Funds (Low-Moderate Risk)</h4>
                  <p className="text-sm mt-1">Invest in bonds. Safer than equity but offer lower returns. Good for income generation.</p>
                </div>
              </div>
            </div>
           </div>
        </section>

        {/* Section 3 */}
        <section className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
           <div className="p-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-green-100 rounded-lg text-green-600">
                <TrendingUp size={24} />
              </div>
              <h2 className="text-xl font-bold text-slate-900">How to Choose a Fund</h2>
            </div>
            <div className="prose prose-slate max-w-none text-slate-600">
              <p>Choosing the right fund depends on your financial goals, time horizon, and risk tolerance.</p>
              <ol className="list-decimal pl-5 mt-4 space-y-2">
                <li><strong className="text-slate-800">Identify your Goal:</strong> Are you saving for retirement (Long-term) or a vacation (Short-term)?</li>
                <li><strong className="text-slate-800">Assess Risk Tolerance:</strong> Can you handle market drops? If not, stick to debt or hybrid funds.</li>
                <li><strong className="text-slate-800">Check Expense Ratio:</strong> Lower fees mean more returns in your pocket.</li>
                <li><strong className="text-slate-800">Review Performance:</strong> Look at consistency over 3-5 years, not just last year's winner.</li>
              </ol>
            </div>
           </div>
        </section>
      </div>
    </div>
  );
};

export default Education;
