import { create } from 'zustand';

interface PortfolioState {
  data: any | null;
  setPortfolioData: (data: any) => void;
}

export const usePortfolioStore = create<PortfolioState>((set) => ({
  data: null,
  setPortfolioData: (data) => set({ data }),
}));