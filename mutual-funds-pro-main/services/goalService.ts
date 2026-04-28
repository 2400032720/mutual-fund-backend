import { FinancialGoal } from '../types';

const STORAGE_KEY = 'mf_pro_goals';
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api';

export const getGoals = async (userId?: string): Promise<FinancialGoal[]> => {
  try {
    // Real call:
    // if (userId) {
    //   const response = await fetch(`${API_URL}/goals/${userId}`);
    //   return await response.json();
    // }
    
    const items = localStorage.getItem(STORAGE_KEY);
    return items ? JSON.parse(items) : [];
  } catch {
    return [];
  }
};

export const addGoal = async (item: Omit<FinancialGoal, 'id' | 'createdAt'>): Promise<FinancialGoal> => {
  const goals = await getGoals();
  const newGoal = { ...item, id: Date.now().toString(), createdAt: Date.now() };
  (goals as any).push(newGoal);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(goals));
  return newGoal;
};

export const removeGoal = async (id: string) => {
  const goals = await getGoals();
  const newGoals = goals.filter(item => item.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(newGoals));
};