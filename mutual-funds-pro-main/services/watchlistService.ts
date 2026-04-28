import { Fund, FNOData } from '../types';

export type WatchlistType = 'FUND' | 'FNO';

export interface WatchlistItem {
  id: string;
  type: WatchlistType;
  data: Fund | FNOData;
  addedAt: number;
}

const KEY = 'mf_pro_watchlist';

const generateId = (type: WatchlistType, data: Fund | FNOData): string => {
  if (type === 'FUND') {
    return (data as Fund).id;
  }
  const fno = data as FNOData;
  return `${fno.symbol}_${fno.expiry}_${fno.type}_${fno.strikePrice || 'FUT'}`;
};

export const getWatchlist = (): WatchlistItem[] => {
  try {
    const item = localStorage.getItem(KEY);
    return item ? JSON.parse(item) : [];
  } catch {
    return [];
  }
};

export const toggleWatchlist = (type: WatchlistType, data: Fund | FNOData): boolean => {
  const list = getWatchlist();
  const id = generateId(type, data);
  const exists = list.find(i => i.id === id);

  if (exists) {
    const newList = list.filter(i => i.id !== id);
    localStorage.setItem(KEY, JSON.stringify(newList));
    return false; // Removed
  } else {
    const newItem: WatchlistItem = { id, type, data, addedAt: Date.now() };
    localStorage.setItem(KEY, JSON.stringify([...list, newItem]));
    return true; // Added
  }
};

export const isInWatchlist = (type: WatchlistType, data: Fund | FNOData): boolean => {
  const list = getWatchlist();
  const id = generateId(type, data);
  return !!list.find(i => i.id === id);
};
