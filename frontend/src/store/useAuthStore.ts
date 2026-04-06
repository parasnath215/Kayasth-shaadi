import { create } from 'zustand';

interface User {
  id: string;
  phone: string;
  isVerified: boolean;
}

interface AuthState {
  user: User | null;
  token: string | null;
  login: (user: User, token: string) => void;
  logout: () => void;
  setVerified: (status: boolean) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null, // You can persist this to localStorage in actual app via 'zustand/middleware'
  token: null,
  login: (user, token) => set({ user, token }),
  logout: () => set({ user: null, token: null }),
  setVerified: (status) => set((state) => ({ user: state.user ? { ...state.user, isVerified: status } : null }))
}));
