import { Fund, FNOData } from '../types';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api';

export const getFunds = async (): Promise<Fund[]> => {
  try {
    // Real call to Spring Boot:
    // const response = await fetch(`${API_URL}/funds`);
    // return await response.json();
    
    // Fallback to mock data for preview
    return MOCK_FUNDS;
  } catch (error) {
    console.error("Failed to fetch funds:", error);
    return MOCK_FUNDS;
  }
};

export const MOCK_FUNDS: Fund[] = [
  // Equity - Large Cap
  {
    id: '101',
    name: 'HDFC Top 100 Fund',
    category: 'Equity',
    riskLevel: 'High',
    nav: 984.50,
    returns1Y: 32.4,
    returns3Y: 22.8,
    returns5Y: 18.5,
    rating: 4,
    description: 'Predominantly investing in large-cap stocks. Good for long-term wealth creation.',
    fundManager: 'Rahul Baijal',
    expenseRatio: 1.12
  },
  {
    id: '102',
    name: 'ICICI Prudential Bluechip Fund',
    category: 'Equity',
    riskLevel: 'High',
    nav: 102.30,
    returns1Y: 38.2,
    returns3Y: 24.5,
    returns5Y: 19.2,
    rating: 5,
    description: 'Invests in benchmark heavyweights. Stable growth with moderate volatility.',
    fundManager: 'Anish Tawakley',
    expenseRatio: 1.05
  },
  // Equity - Mid/Small Cap
  {
    id: '103',
    name: 'Nippon India Small Cap Fund',
    category: 'Equity',
    riskLevel: 'Very High',
    nav: 185.60,
    returns1Y: 55.5,
    returns3Y: 34.2,
    returns5Y: 28.9,
    rating: 5,
    description: 'High risk, high reward. Invests in small-cap companies with high growth potential.',
    fundManager: 'Samir Rachh',
    expenseRatio: 0.88
  },
  {
    id: '104',
    name: 'SBI Magnum Midcap Fund',
    category: 'Equity',
    riskLevel: 'Very High',
    nav: 245.10,
    returns1Y: 42.1,
    returns3Y: 28.4,
    returns5Y: 24.1,
    rating: 4,
    description: 'Focuses on mid-sized companies that are potential future leaders.',
    fundManager: 'Sohini Andani',
    expenseRatio: 0.96
  },
  // Flexi Cap
  {
    id: '105',
    name: 'Parag Parikh Flexi Cap Fund',
    category: 'Equity',
    riskLevel: 'High',
    nav: 85.40,
    returns1Y: 28.5,
    returns3Y: 21.0,
    returns5Y: 22.5,
    rating: 5,
    description: 'Go-anywhere approach with exposure to foreign stocks (e.g., US Tech).',
    fundManager: 'Rajeev Thakkar',
    expenseRatio: 0.75
  },
  // ELSS (Tax Saving)
  {
    id: '106',
    name: 'Mirae Asset ELSS Tax Saver Fund',
    category: 'ELSS',
    riskLevel: 'High',
    nav: 142.80,
    returns1Y: 30.1,
    returns3Y: 20.5,
    returns5Y: 19.8,
    rating: 5,
    description: 'Tax saving fund with a 3-year lock-in period. Dual benefit of tax saving and wealth creation.',
    fundManager: 'Neelesh Surana',
    expenseRatio: 0.65
  },
  // Debt
  {
    id: '201',
    name: 'Aditya Birla Sun Life Corporate Bond Fund',
    category: 'Debt',
    riskLevel: 'Low',
    nav: 98.20,
    returns1Y: 7.8,
    returns3Y: 6.5,
    returns5Y: 7.2,
    rating: 4,
    description: 'Invests in top-rated corporate bonds. Suitable for 3+ years investment horizon.',
    fundManager: 'Kaustubh Gupta',
    expenseRatio: 0.35
  },
  // Hybrid
  {
    id: '301',
    name: 'SBI Equity Hybrid Fund',
    category: 'Hybrid',
    riskLevel: 'Moderate',
    nav: 260.50,
    returns1Y: 24.5,
    returns3Y: 16.8,
    returns5Y: 15.2,
    rating: 4,
    description: 'Mix of equity (65%+) and debt. Balances growth with stability.',
    fundManager: 'R. Srinivasan',
    expenseRatio: 0.92
  },
  // Index
  {
    id: '401',
    name: 'UTI Nifty 50 Index Fund',
    category: 'Index',
    riskLevel: 'High',
    nav: 150.10,
    returns1Y: 26.5,
    returns3Y: 18.2,
    returns5Y: 16.5,
    rating: 4,
    description: 'Low cost passive fund tracking the Nifty 50 index.',
    fundManager: 'Sharwan Kumar',
    expenseRatio: 0.18
  },
  {
    id: '402',
    name: 'Navi Nifty Next 50 Index Fund',
    category: 'Index',
    riskLevel: 'Very High',
    nav: 14.50,
    returns1Y: 45.2,
    returns3Y: 22.1,
    returns5Y: 18.9,
    rating: 3,
    description: 'Tracks the next 50 largest companies after Nifty 50.',
    fundManager: 'Aditya Mulki',
    expenseRatio: 0.12
  }
];

export const MOCK_FNO_DATA: FNOData[] = [
  { symbol: 'NIFTY', expiry: '26 Oct', type: 'Future', price: 24500.50, change: 120.50, changePercent: 0.49, openInterest: 1250000 },
  { symbol: 'BANKNIFTY', expiry: '26 Oct', type: 'Future', price: 52100.00, change: -150.25, changePercent: -0.29, openInterest: 890000 },
  { symbol: 'RELIANCE', expiry: '26 Oct', type: 'Future', price: 2850.00, change: 15.00, changePercent: 0.53, openInterest: 450000 },
  { symbol: 'HDFCBANK', expiry: '26 Oct', type: 'Future', price: 1650.00, change: -5.00, changePercent: -0.30, openInterest: 670000 },
  { symbol: 'NIFTY', expiry: '26 Oct', strikePrice: 24500, type: 'CE', price: 150.00, change: 25.00, changePercent: 20.0, openInterest: 2100000 },
  { symbol: 'NIFTY', expiry: '26 Oct', strikePrice: 24500, type: 'PE', price: 85.00, change: -30.00, changePercent: -26.0, openInterest: 1800000 },
  { symbol: 'BANKNIFTY', expiry: '26 Oct', strikePrice: 52000, type: 'CE', price: 340.00, change: -45.00, changePercent: -11.6, openInterest: 950000 },
  { symbol: 'BANKNIFTY', expiry: '26 Oct', strikePrice: 52000, type: 'PE', price: 210.00, change: 55.00, changePercent: 35.4, openInterest: 1100000 },
];

export const MOCK_PERFORMANCE_DATA = [
  { name: 'Jan', Portfolio: 4000, Market: 2400 },
  { name: 'Feb', Portfolio: 3000, Market: 1398 },
  { name: 'Mar', Portfolio: 2000, Market: 9800 },
  { name: 'Apr', Portfolio: 2780, Market: 3908 },
  { name: 'May', Portfolio: 1890, Market: 4800 },
  { name: 'Jun', Portfolio: 2390, Market: 3800 },
  { name: 'Jul', Portfolio: 3490, Market: 4300 },
];
