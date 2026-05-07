'use client';

import { useRef } from 'react';
import { usePortfolioStore } from '@/store/usePortfolioStore';

export function PortfolioProvider({ data, children }: { data: any, children: React.ReactNode }) {
  // We use a ref so we only hydrate the store ONCE on initial load
  const initialized = useRef(false);
  
  if (!initialized.current) {
    usePortfolioStore.getState().setPortfolioData(data);
    initialized.current = true;
  }

  return <>{children}</>;
}