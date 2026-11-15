import { describe,it,expect } from 'vitest';
import { monthlySummary,budgetStatus } from '@/lib/finance';
describe('Finanças pessoais',()=>{
 it('calcula receitas, despesas e saldo somente do mês escolhido',()=>{
  const rows=[{id:'1',description:'Salário',amount:5000,date:'2026-11-05',category:'Salário',type:'income'},{id:'2',description:'Aluguel',amount:1500,date:'2026-11-06',category:'Moradia',type:'expense'},{id:'3',description:'Outro mês',amount:300,date:'2026-10-06',category:'Outros',type:'expense'}];
  expect(monthlySummary(rows,'2026-11')).toMatchObject({income:5000,expense:1500,balance:3500});
 });
 it('alerta quando o limite é atingido ou ultrapassado',()=>{expect(budgetStatus(800,800)).toBe('reached');expect(budgetStatus(801,800)).toBe('reached');expect(budgetStatus(100,800)).toBe('healthy');});
});