import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

interface User {
  id: number;
  name: string;
  email: string;
  role: string;
}

interface Admin {
  id: number;
  username: string;
  email: string;
  role: string;
}

interface AuthState {
  user: User | null;
  admin: Admin | null;
  token: string | null;
  adminToken: string | null;
  setUser: (user: User, token: string) => void;
  setAdmin: (admin: Admin, token: string) => void;
  logout: () => void;
  logoutAdmin: () => void;
  isAuthenticated: () => boolean;
  isAdminAuthenticated: () => boolean;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      admin: null,
      token: null,
      adminToken: null,
      setUser: (user, token) => set({ user, token }),
      setAdmin: (admin, adminToken) => set({ admin, adminToken }),
      logout: () => set({ user: null, token: null }),
      logoutAdmin: () => set({ admin: null, adminToken: null }),
      isAuthenticated: () => !!get().token && !!get().user,
      isAdminAuthenticated: () => !!get().adminToken && !!get().admin,
    }),
    {
      name: 'auth-storage',
      storage: createJSONStorage(() => localStorage),
    }
  )
);

