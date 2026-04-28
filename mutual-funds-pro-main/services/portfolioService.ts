import { PortfolioItem } from '../types';

const STORAGE_KEY = 'mf_pro_portfolio';
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api';

export const getPortfolio = async (userId?: string): Promise<PortfolioItem[]> => {
  try {
    // Real call:
    // if (userId) {
    //   const response = await fetch(`${API_URL}/portfolio/${userId}`);
    //   return await response.json();
    // }
    
    const items = localStorage.getItem(STORAGE_KEY);
    return items ? JSON.parse(items) : [];
  } catch {
    return [];
  }
};

export const addInvestment = async (item: Omit<PortfolioItem, 'id'>): Promise<PortfolioItem> => {
  const portfolio = await getPortfolio();
  const newItem = { ...item, id: Date.now().toString() };
  portfolio.push(newItem);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(portfolio));
  return newItem;
};

export const removeInvestment = async (id: string) => {
  const portfolio = await getPortfolio();
  const newPortfolio = portfolio.filter(item => item.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(newPortfolio));
};

export const sellInvestment = async (id: string, unitsToSell: number) => {
  const portfolio = await getPortfolio();
  const itemIndex = portfolio.findIndex(i => i.id === id);
  
  if (itemIndex > -1) {
    const item = portfolio[itemIndex];
    
    // If selling almost all (floating point tolerance) or more, remove it
    if (unitsToSell >= item.units - 0.001) {
      portfolio.splice(itemIndex, 1);
    } else {
      // Partial withdrawal
      // We reduce the invested amount proportionally to keep the average purchase price same
      const remainingRatio = (item.units - unitsToSell) / item.units;
      item.units -= unitsToSell;
      item.investedAmount = item.investedAmount * remainingRatio;
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(portfolio));
  }
};

export const calculatePortfolioTotals = (portfolio: PortfolioItem[], funds: any[]) => {
  let totalInvested = 0;
  let currentValue = 0;

  portfolio.forEach(item => {
    totalInvested += item.investedAmount;
    const fund = funds.find(f => f.id === item.fundId);
    if (fund) {
      currentValue += item.units * fund.nav;
    } else {
      // Fallback if fund not found
      currentValue += item.investedAmount; 
    }
  });

  return { totalInvested, currentValue };
};