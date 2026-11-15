import { createFileRoute } from '@tanstack/react-router';
import { FinanceApp, pageHead } from '@/components/finance-app';
export const Route=createFileRoute('/demo/relatorios')({head:()=>pageHead('Relatórios — demonstração','Relatórios financeiros do MeuBolso com dados fictícios e acesso público.'),component:()=> <FinanceApp view="reports"/>});
