import React from 'react';
import { LogOut, TrendingUp, Menu, X, Calculator, Activity, Radio, Briefcase } from 'lucide-react';
import { User } from '../types';
import { logout } from '../services/authService';
import { useMarket } from '../contexts/MarketContext';

interface NavbarProps {
  user: User | null;
  onNavigate: (page: string) => void;
  currentPage: string;
}

const Navbar: React.FC<NavbarProps> = ({ user, onNavigate, currentPage }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const { marketStatus, marketTrend } = useMarket();

  const handleLogout = () => {
    logout();
  };

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'funds', label: 'Funds' },
    { id: 'sip', label: 'SIP Calculator', icon: <Calculator size={16} className="inline mr-1 mb-0.5" /> },
    { id: 'fno', label: 'F&O Trading', icon: <Activity size={16} className="inline mr-1 mb-0.5" /> },
    { id: 'education', label: 'Academy' },
  ];

  if (user?.role === 'ADMIN') navItems.push({ id: 'dashboard', label: 'Admin Panel' });
  if (user?.role === 'INVESTOR') {
    navItems.push({ id: 'dashboard', label: 'Dashboard' });
    navItems.push({ id: 'portfolio', label: 'My Investments', icon: <Briefcase size={16} className="inline mr-1 mb-0.5" /> });
  }
  if (user?.role === 'ADVISOR') navItems.push({ id: 'dashboard', label: 'Advisor Desk' });
  if (user?.role === 'ANALYST') navItems.push({ id: 'dashboard', label: 'Analytics' });

  return (
    <nav className="sticky top-0 z-40 w-full border-b border-sky-100 bg-sky-50/80 backdrop-blur-xl transition-all duration-300 shadow-sm">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-50%] left-[-10%] w-[30rem] h-[30rem] bg-brand-100/40 rounded-full mix-blend-multiply filter blur-[60px] animate-blob"></div>
        <div className="absolute top-[-50%] right-[-10%] w-[30rem] h-[30rem] bg-blue-100/40 rounded-full mix-blend-multiply filter blur-[60px] animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-[-50%] left-[20%] w-[30rem] h-[30rem] bg-sky-200/40 rounded-full mix-blend-multiply filter blur-[60px] animate-blob animation-delay-4000"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex justify-between h-16">
          <div className="flex items-center cursor-pointer" onClick={() => onNavigate('home')}>
            <TrendingUp className="h-8 w-8 text-brand-600" />
            <span className="ml-2 text-xl font-bold text-slate-900 tracking-tight">Mutual Funds Pro</span>
          </div>

          <div className="hidden md:flex items-center space-x-2 lg:space-x-6">
            <div className="flex items-center gap-2 px-3 py-1 bg-white/60 rounded-full border border-slate-100 mr-2">
               <Radio size={14} className="text-red-500 animate-pulse" />
               <span className="text-xs font-semibold text-slate-700">LIVE</span>
               <span className={`text-[10px] uppercase font-bold px-1.5 py-0.5 rounded ${
                 marketTrend === 'Bullish' ? 'bg-green-100 text-green-700' : 
                 marketTrend === 'Bearish' ? 'bg-red-100 text-red-700' : 'bg-slate-200 text-slate-600'
               }`}>
                 {marketTrend}
               </span>
            </div>

            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`text-sm font-medium transition-all duration-200 flex items-center px-3 py-1.5 rounded-lg ${
                  currentPage === item.id 
                    ? 'text-brand-700 bg-white/80 border border-brand-100 shadow-sm' 
                    : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
                }`}
              >
                {item.icon && item.icon}
                {item.label}
              </button>
            ))}

            {user ? (
              <div className="flex items-center gap-4 pl-4 border-l border-sky-200">
                <div className="flex flex-col text-right">
                    <span className="text-sm font-semibold text-slate-900">{user.name}</span>
                    <span className="text-xs text-slate-500 capitalize">{user.role.toLowerCase()}</span>
                </div>
                <img src={user.avatar} alt="Avatar" className="h-8 w-8 rounded-full bg-white ring-2 ring-brand-100" />
                <button
                  onClick={handleLogout}
                  className="p-2 text-slate-400 hover:text-red-500 hover:bg-white/50 rounded-lg transition-colors"
                  title="Logout"
                >
                  <LogOut size={20} />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <button
                  onClick={() => onNavigate('login')}
                  className="text-slate-600 hover:text-slate-900 font-medium text-sm px-3 py-1.5 hover:bg-white/50 rounded-lg transition-colors"
                >
                  Sign In
                </button>
                <button
                  onClick={() => onNavigate('register')}
                  className="bg-brand-600 hover:bg-brand-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all shadow-lg shadow-brand-500/20"
                >
                  Get Started
                </button>
              </div>
            )}
          </div>

          <div className="flex items-center md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-md text-slate-500 hover:text-slate-900 hover:bg-white/50 focus:outline-none"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden relative border-t border-sky-100">
          <div className="absolute inset-0 bg-sky-50/95 backdrop-blur-xl -z-10">
             <div className="absolute top-[10%] left-[-20%] w-[15rem] h-[15rem] bg-brand-200/30 rounded-full mix-blend-multiply filter blur-[40px] animate-blob"></div>
             <div className="absolute bottom-[10%] right-[-20%] w-[15rem] h-[15rem] bg-blue-200/30 rounded-full mix-blend-multiply filter blur-[40px] animate-blob animation-delay-2000"></div>
          </div>
          
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 relative z-10">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  onNavigate(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`block w-full text-left px-3 py-2 rounded-md text-base font-medium flex items-center ${
                  currentPage === item.id 
                    ? 'bg-white/80 text-brand-700' 
                    : 'text-slate-600 hover:bg-white/50 hover:text-slate-900'
                }`}
              >
                 {item.icon && <span className="mr-2">{item.icon}</span>}
                {item.label}
              </button>
            ))}
            {!user && (
              <div className="pt-4 border-t border-sky-200 mt-2 flex flex-col gap-2 p-2">
                 <button
                  onClick={() => { onNavigate('login'); setMobileMenuOpen(false); }}
                  className="w-full text-center py-2 text-slate-600 font-medium hover:text-slate-900 hover:bg-white/50 rounded-lg"
                >
                  Sign In
                </button>
                <button
                  onClick={() => { onNavigate('register'); setMobileMenuOpen(false); }}
                  className="w-full text-center py-2 bg-brand-600 text-white rounded-lg font-medium hover:bg-brand-700 shadow-lg shadow-brand-500/20"
                >
                  Get Started
                </button>
              </div>
            )}
            {user && (
                 <button
                  onClick={handleLogout}
                  className="w-full text-left px-3 py-2 text-base font-medium text-red-500 hover:bg-red-50 rounded-md"
                >
                  Log Out
                </button>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;