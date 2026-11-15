import { createFileRoute } from '@tanstack/react-router';
import { FinanceApp, pageHead } from '@/components/finance-app';
export const Route=createFileRoute('/demo/planejamento')({head:()=>pageHead('Planejamento — demonstração','Planejamento financeiros do MeuBolso com dados fictícios e acesso público.'),component:()=> <FinanceApp view="planning"/>});
