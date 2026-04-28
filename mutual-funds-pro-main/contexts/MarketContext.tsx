import React, { createContext, useContext, useState, useEffect, ReactNode, useRef } from 'react';
import { Fund, FNOData, MarketHistoryPoint } from '../types';
import { MOCK_FUNDS, MOCK_FNO_DATA } from '../services/dataService';

interface MarketContextType {
  funds: Fund[];
  fnoData: FNOData[];
  marketStatus: 'Live' | 'Closed';
  marketTrend: 'Bullish' | 'Bearish' | 'Neutral';
  lastUpdated: number;
  marketHistory: MarketHistoryPoint[];
}

const MarketContext = createContext<MarketContextType | undefined>(undefined);

// Helper to generate some initial history so graphs aren't empty on load
const generateInitialHistory = (): MarketHistoryPoint[] => {
  const history: MarketHistoryPoint[] = [];
  let nifty = 24500;
  let banknifty = 52100;
  const now = Date.now();
  for (let i = 20; i >= 0; i--) {
    // Add some random noise
    nifty += (Math.random() - 0.5) * 20;
    banknifty += (Math.random() - 0.5) * 40;
    
    history.push({
      time: new Date(now - i * 3000).toLocaleTimeString([], { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' }),
      nifty,
      banknifty,
    });
  }
  return history;
};

export const MarketProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [funds, setFunds] = useState<Fund[]>(MOCK_FUNDS);
  const [fnoData, setFnoData] = useState<FNOData[]>(MOCK_FNO_DATA);
  const [marketTrend, setMarketTrend] = useState<'Bullish' | 'Bearish' | 'Neutral'>('Neutral');
  const [lastUpdated, setLastUpdated] = useState(Date.now());
  const [marketHistory, setMarketHistory] = useState<MarketHistoryPoint[]>(generateInitialHistory());

  useEffect(() => {
    // Determine a random market trend for the session
    const trends: ('Bullish' | 'Bearish' | 'Neutral')[] = ['Bullish', 'Bearish', 'Neutral'];
    setMarketTrend(trends[Math.floor(Math.random() * trends.length)]);

    const interval = setInterval(() => {
      // 1. Fluctuate Funds
      setFunds(currentFunds => currentFunds.map(fund => {
        const volatility = fund.riskLevel === 'Very High' ? 0.008 : 
                           fund.riskLevel === 'High' ? 0.005 : 
                           fund.riskLevel === 'Moderate' ? 0.002 : 0.0005;
        
        const changeFactor = 1 + (Math.random() - 0.5) * volatility;
        const newNav = fund.nav * changeFactor;
        const returnChange = (changeFactor - 1) * 100;

        return {
          ...fund,
          nav: newNav,
          returns1Y: fund.returns1Y + returnChange
        };
      }));

      // 2. Fluctuate F&O
      setFnoData(currentFno => currentFno.map(item => {
        const volatility = 0.003; // F&O moves fast
        const changeFactor = 1 + (Math.random() - 0.5) * volatility;
        const newPrice = item.price * changeFactor;
        const priceDiff = newPrice - item.price;
        
        return {
          ...item,
          price: newPrice,
          change: item.change + priceDiff,
          changePercent: ((item.change + priceDiff) / (newPrice - (item.change + priceDiff))) * 100
        };
      }));

      setLastUpdated(Date.now());

    }, 3000); // Update every 3 seconds

    return () => clearInterval(interval);
  }, []);

  // Effect to update history whenever F&O Data changes
  useEffect(() => {
    if (fnoData.length > 0) {
      const nifty = fnoData.find(d => d.symbol === 'NIFTY' && d.type === 'Future')?.price || 24500;
      const banknifty = fnoData.find(d => d.symbol === 'BANKNIFTY' && d.type === 'Future')?.price || 52100;
      
      const newPoint: MarketHistoryPoint = {
        time: new Date().toLocaleTimeString([], { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' }),
        nifty,
        banknifty
      };

      setMarketHistory(prev => {
        const newHistory = [...prev, newPoint];
        // Keep last 30 points
        if (newHistory.length > 30) return newHistory.slice(newHistory.length - 30);
        return newHistory;
      });
    }
  }, [lastUpdated]); // Trigger on timer tick rather than FnoData reference to ensure sync

  return (
    <MarketContext.Provider value={{ funds, fnoData, marketStatus: 'Live', marketTrend, lastUpdated, marketHistory }}>
      {children}
    </MarketContext.Provider>
  );
};

export const useMarket = () => {
  const context = useContext(MarketContext);
  if (context === undefined) {
    throw new Error('useMarket must be used within a MarketProvider');
  }
  return context;
};