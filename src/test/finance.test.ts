import { describe,it,expect } from 'vitest';
import { monthlySummary,budgetStatus,budgetUsage,expenseBudgetAlerts,spendingBalanceAlert,clearAllTransactions,demoData,type FinanceData } from '@/lib/finance';
describe('Finanças pessoais',()=>{
 it('calcula receitas, despesas e saldo somente do mês escolhido',()=>{
  const rows=[{id:'1',description:'Salário',amount:5000,date:'2026-11-05',category:'Salário',type:'income'},{id:'2',description:'Aluguel',amount:1500,date:'2026-11-06',category:'Moradia',type:'expense'},{id:'3',description:'Outro mês',amount:300,date:'2026-10-06',category:'Outros',type:'expense'}];
  expect(monthlySummary(rows,'2026-11')).toMatchObject({income:5000,expense:1500,balance:3500});
 });
 it('alerta quando o limite é atingido ou ultrapassado',()=>{expect(budgetStatus(800,800)).toBe('reached');expect(budgetStatus(801,800)).toBe('reached');expect(budgetStatus(100,800)).toBe('healthy');});
 it.each([
  [79.99, 'healthy'],
  [80, 'warning'],
  [99.99, 'warning'],
  [100, 'reached'],
  [120, 'reached'],
 ] as const)('classifica R$ %s para limite de R$ 100 como %s', (spent, status) => {
  expect(budgetStatus(spent, 100)).toBe(status);
 });
 const expense = {id:'food',description:'Almoço',amount:80,date:'2026-12-01',category:'Alimentação',type:'expense'};
 const data: FinanceData = {
  transactions: [expense,
   {...expense,id:'other-category',category:'Transporte',amount:120},
   {...expense,id:'other-month',date:'2026-11-01',amount:120},
   {...expense,id:'income',type:'income',amount:500}],
  budgets:[{id:'food-budget',category:'Alimentação',amount:100},{id:'transport-budget',category:'Transporte',amount:100}],goals:[],
 };
 it('calcula 80% usando somente despesas da categoria e do mês selecionados',()=>{
  expect(budgetUsage(data,'2026-12').find(row=>row.category==='Alimentação')).toMatchObject({spent:80,amount:100,percent:80,status:'warning'});
 });
 it('notifica somente o limite da categoria da despesa salva',()=>{
  expect(expenseBudgetAlerts(data,expense,'2026-12')).toHaveLength(1);
  expect(expenseBudgetAlerts(data,expense,'2026-12')[0]).toMatchObject({category:'Alimentação',spent:80,amount:100,status:'warning'});
 });
 it('não notifica despesas de outro mês',()=>{
  expect(expenseBudgetAlerts(data,{...expense,date:'2026-11-01'},'2026-12')).toEqual([]);
 });
 it('não notifica receitas',()=>{
  expect(expenseBudgetAlerts(data,{...expense,type:'income'},'2026-12')).toEqual([]);
 });
  it('recalcula o limite após editar uma despesa sem somar a versão anterior',()=>{
   const updated = {...data,transactions:data.transactions.map(row=>row.id===expense.id?{...row,amount:100}:row)};
   expect(expenseBudgetAlerts(updated,expense,'2026-12')[0]).toMatchObject({spent:100,status:'reached'});
  });
 });
 describe('Aviso de gastos próximos ao saldo atual',()=>{
  const base: FinanceData = {
   transactions: [
    {id:'income',description:'Salário',amount:2000,date:'2026-10-05',category:'Salário',type:'income'},
   ],
   budgets: [], goals: [],
  };
  const monthExpense = (amount: number) => ({id:'expense',description:'Gastos',amount,date:'2026-11-10',category:'Outros',type:'expense'});
  it.each([
   [800, null],
   [900, 'warning'],
   [999, 'warning'],
   [1000, 'reached'],
   [1500, 'reached'],
  ] as const)('classifica R$ %s de despesas com receita acumulada de R$ 2.000 como %s', (amount, status) => {
   const alert = spendingBalanceAlert({...base,transactions:[...base.transactions,monthExpense(amount)]},'2026-11');
   if (status === null) expect(alert).toBeNull();
   else expect(alert).toMatchObject({balance:2000-amount,expense:amount,status});
  });
  it('ignora despesas de outro mês no cálculo do aviso',()=>{
   const alert = spendingBalanceAlert({...base,transactions:[...base.transactions,{...monthExpense(900),date:'2026-10-10'}]},'2026-11');
   expect(alert).toBeNull();
  });
  it('não avisa quando o saldo acumulado é zero ou negativo',()=>{
   expect(spendingBalanceAlert({transactions:[monthExpense(500)],budgets:[],goals:[]},'2026-11')).toBeNull();
  });
 });
 describe('Limpeza de todos os lançamentos',()=>{
  it('remove todos os lançamentos, zera o saldo e preserva limites e metas',()=>{
   const before = demoData();
   const after = clearAllTransactions(before);
   expect(after.transactions).toEqual([]);
   expect(monthlySummary(after.transactions,'2026-11')).toMatchObject({income:0,expense:0,balance:0,current:[]});
   expect(after.budgets).toEqual(before.budgets);
   expect(after.goals).toEqual(before.goals);
   expect(spendingBalanceAlert(after,'2026-11')).toBeNull();
  });
 });