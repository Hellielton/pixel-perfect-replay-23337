import { createFileRoute } from '@tanstack/react-router';
import { FinanceApp, pageHead } from '@/components/finance-app';
export const Route = createFileRoute('/')({head:()=>pageHead('Visão geral — demonstração','Explore o MeuBolso: organize suas finanças pessoais, acompanhe despesas e planeje seus sonhos.'),component:()=> <FinanceApp/>});
