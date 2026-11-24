export type Transaction = { id: string; description: string; amount: number; date: string; category: string; type: string };
export type Budget = { id: string; category: string; amount: number };
export type Goal = { id: string; name: string; target: number; saved: number; deadline: string | null };
export type FinanceData = { transactions: Transaction[]; budgets: Budget[]; goals: Goal[] };
export const categories = ['Alimentação', 'Moradia', 'Transporte', 'Lazer', 'Saúde', 'Educação', 'Compras', 'Outros', 'Salário', 'Freelance'];
export const money = (value: number) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
export function monthlySummary(rows: Transaction[], month: string) {
  const current = rows.filter(r => r.date.startsWith(month));
  const income = current.filter(r => r.type === 'income').reduce((s,r) => s+r.amount,0);
  const expense = current.filter(r => r.type === 'expense').reduce((s,r) => s+r.amount,0);
  return { income, expense, balance: income-expense, current };
}
export function budgetStatus(spent: number, limit: number) { return spent >= limit ? 'reached' : spent >= limit * .8 ? 'warning' : 'healthy'; }
export function budgetUsage(data: FinanceData, month: string) {
  const expenses = monthlySummary(data.transactions, month).current.filter(row => row.type === 'expense');
  return data.budgets.map(budget => {
    const spent = expenses.filter(row => row.category === budget.category).reduce((sum, row) => sum + row.amount, 0);
    return { ...budget, spent, percent: spent / budget.amount * 100, status: budgetStatus(spent, budget.amount) };
  });
}
export function expenseBudgetAlerts(data: FinanceData, expense: Pick<Transaction, 'type' | 'date' | 'category'>, month: string) {
  if (expense.type !== 'expense' || !expense.date.startsWith(month)) return [];
  return budgetUsage(data, month).filter(budget => budget.category === expense.category && budget.status !== 'healthy');
}
export function spendingBalanceAlert(data: FinanceData, month: string) {
  const balance = data.transactions.reduce((sum, row) => sum + (row.type === 'income' ? row.amount : -row.amount), 0);
  const expense = monthlySummary(data.transactions, month).expense;
  if (balance <= 0 || expense < balance * .8) return null;
  return { balance, expense, percent: expense / balance * 100, status: expense >= balance ? 'reached' as const : 'warning' as const };
}
export function clearAllTransactions(data: FinanceData): FinanceData {
  return { ...data, transactions: [] };
}
export function demoData(): FinanceData {
  return { transactions: [
    {id:'1',description:'Salário',amount:5200,date:'2026-11-05',category:'Salário',type:'income'},
    {id:'2',description:'Projeto freelance',amount:1300,date:'2026-11-10',category:'Freelance',type:'income'},
    {id:'3',description:'Aluguel do apartamento',amount:1500,date:'2026-11-06',category:'Moradia',type:'expense'},
    {id:'4',description:'Supermercado',amount:385.9,date:'2026-11-14',category:'Alimentação',type:'expense'},
    {id:'5',description:'Restaurante',amount:89.9,date:'2026-11-13',category:'Alimentação',type:'expense'},
    {id:'6',description:'Uber',amount:32.5,date:'2026-11-12',category:'Transporte',type:'expense'},
    {id:'7',description:'Cinema com amigos',amount:65,date:'2026-11-11',category:'Lazer',type:'expense'},
    {id:'8',description:'Combustível',amount:220,date:'2026-11-09',category:'Transporte',type:'expense'},
    {id:'9',description:'Plano de saúde',amount:280,date:'2026-11-08',category:'Saúde',type:'expense'},
    {id:'10',description:'Compras do mês',amount:320,date:'2026-11-07',category:'Compras',type:'expense'},
    {id:'11',description:'Café e almoço',amount:174.2,date:'2026-11-03',category:'Alimentação',type:'expense'},
    {id:'12',description:'Show',amount:180,date:'2026-11-02',category:'Lazer',type:'expense'},
    ...['06','07','08','09','10'].flatMap((m,i) => [{id:`i${m}`,description:'Receitas anteriores',amount:4800+i*250,date:`2026-${m}-05`,category:'Salário',type:'income'},{id:`e${m}`,description:'Despesas anteriores',amount:3100+i*140,date:`2026-${m}-06`,category:'Outros',type:'expense'}])
  ], budgets:[{id:'b1',category:'Alimentação',amount:800},{id:'b2',category:'Lazer',amount:300},{id:'b3',category:'Transporte',amount:400}], goals:[{id:'g1',name:'Reserva de emergência',target:10000,saved:6500,deadline:'2027-06-30'},{id:'g2',name:'Viagem de férias',target:5000,saved:1800,deadline:'2027-01-31'}] };
}