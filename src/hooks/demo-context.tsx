import { createContext, useContext } from 'react';
import { demoData, type FinanceData } from '@/lib/finance';
export const DemoContext=createContext<{demo:FinanceData;setDemo:(data:FinanceData)=>void}>({demo:demoData(),setDemo:()=>{}});
export const useDemo=()=>useContext(DemoContext);