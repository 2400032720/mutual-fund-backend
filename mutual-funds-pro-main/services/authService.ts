import { User, UserRole } from '../types';

const STORAGE_KEY = 'mutualfundspro_user';
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api';

export const login = async (email: string, role: UserRole): Promise<User> => {
  // In a real scenario, you would call the Spring Boot backend:
  // const response = await fetch(`${API_URL}/auth/login`, {
  //   method: 'POST',
  //   headers: { 'Content-Type': 'application/json' },
  //   body: JSON.stringify({ email, role })
  // });
  // const data = await response.json();
  // return data.user;

  // For now, we simulate the network delay and keep the local logic
  await new Promise(resolve => setTimeout(resolve, 800));

  // Check if we have a stored user with this email to preserve isVerified status
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) {
    const existingUser = JSON.parse(stored) as User;
    if (existingUser.email === email) {
      // Return existing user (preserves isVerified state)
      return existingUser;
    }
  }

  // Create new user if not found
  const user: User = {
    id: Math.random().toString(36).substr(2, 9),
    name: email.split('@')[0],
    email,
    role,
    avatar: `https://ui-avatars.com/api/?name=${email}&background=0ea5e9&color=fff`,
    isVerified: false // Default to false for new users
  };

  localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
  return user;
};

export const verifyUser = async (): Promise<User> => {
  // Simulate API call
  await new Promise(resolve => setTimeout(resolve, 1500));

  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) {
    const user = JSON.parse(stored) as User;
    user.isVerified = true;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
    return user;
  }
  throw new Error("No user found to verify");
};

export const logout = async (): Promise<void> => {
  localStorage.removeItem(STORAGE_KEY);
  window.location.reload();
};

export const getCurrentUser = (): User | null => {
  const stored = localStorage.getItem(STORAGE_KEY);
  return stored ? JSON.parse(stored) : null;
};