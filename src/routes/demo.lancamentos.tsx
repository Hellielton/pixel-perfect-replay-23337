import { createFileRoute } from '@tanstack/react-router';
import { FinanceApp, pageHead } from '@/components/finance-app';
export const Route=createFileRoute('/demo/lancamentos')({head:()=>pageHead('Lançamentos — demonstração','Lançamentos financeiros do MeuBolso com dados fictícios e acesso público.'),component:()=> <FinanceApp view="transactions"/>});
