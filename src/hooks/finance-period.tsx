import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

const FinancePeriodContext = createContext<{ month: string; setMonth: (month: string) => void } | null>(null);

export function FinancePeriodProvider({ children }: { children: ReactNode }) {
  const [month, setMonth] = useState('');
  useEffect(() => {
    const today = new Date();
    setMonth(`${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}`);
  }, []);
  return <FinancePeriodContext.Provider value={{ month, setMonth }}>{children}</FinancePeriodContext.Provider>;
}

export function useFinancePeriod() {
  const period = useContext(FinancePeriodContext);
  if (!period) throw new Error('FinancePeriodProvider ausente.');
  return period;
}