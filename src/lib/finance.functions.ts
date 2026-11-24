import { createServerFn } from '@tanstack/react-start';
import { requireSupabaseAuth } from '@/integrations/supabase/auth-middleware';
import { z } from 'zod';
import type { FinanceData } from './finance';
export const getFinances = createServerFn({method:'GET'}).middleware([requireSupabaseAuth]).handler(async ({context}): Promise<FinanceData> => {
  const transactions = [];
  for(let start=0; ;start+=1000) {
    const result=await context.supabase.from('transactions').select('*').order('date',{ascending:false}).range(start,start+999);
    if(result.error) throw new Error('Não foi possível carregar seus lançamentos.');
    transactions.push(...result.data);
    if(result.data.length<1000) break;
  }
  const [b,g]=await Promise.all([context.supabase.from('budgets').select('*'),context.supabase.from('goals').select('*')]);
  if(b.error||g.error) throw new Error('Não foi possível carregar seu planejamento.');
  return {transactions,budgets:b.data,goals:g.data};
});
const transaction=z.object({id:z.string().uuid().optional(),description:z.string().trim().min(1),amount:z.number().positive(),date:z.string().regex(/^\d{4}-\d{2}-\d{2}$/),category:z.string().min(1),type:z.enum(['income','expense'])});
const budget=z.object({id:z.string().uuid().optional(),category:z.string().min(1),amount:z.number().positive()});
const goal=z.object({id:z.string().uuid().optional(),name:z.string().trim().min(1),target:z.number().positive(),saved:z.number().nonnegative(),deadline:z.string().nullable()});
const mutation=z.discriminatedUnion('table',[z.object({table:z.literal('transactions'),value:transaction}),z.object({table:z.literal('budgets'),value:budget}),z.object({table:z.literal('goals'),value:goal})]);
export const saveFinance = createServerFn({method:'POST'}).middleware([requireSupabaseAuth]).inputValidator((data: z.input<typeof mutation>)=>mutation.parse(data)).handler(async ({data,context})=> {
  const id = data.value.id ? {id:data.value.id} : {};
  const result=data.table==='transactions'
    ? await context.supabase.from('transactions').upsert({...id,description:data.value.description,amount:data.value.amount,date:data.value.date,category:data.value.category,type:data.value.type,user_id:context.userId})
    : data.table==='budgets'
      ? await context.supabase.from('budgets').upsert({...id,category:data.value.category,amount:data.value.amount,user_id:context.userId})
      : await context.supabase.from('goals').upsert({...id,name:data.value.name,target:data.value.target,saved:data.value.saved,deadline:data.value.deadline,user_id:context.userId});
  if(result.error) throw new Error('Não foi possível salvar. Verifique os valores e tente novamente.');
  return {success:true};
});
export const deleteFinance = createServerFn({method:'POST'}).middleware([requireSupabaseAuth]).inputValidator((data:{table:'transactions'|'budgets'|'goals';id:string})=>z.object({table:z.enum(['transactions','budgets','goals']),id:z.string().uuid()}).parse(data)).handler(async ({data,context})=>{
  const {error}=await context.supabase.from(data.table).delete().eq('id',data.id).eq('user_id',context.userId);
  if(error) throw new Error('Não foi possível excluir.');
  return {success:true};
});
export const clearTransactions = createServerFn({method:'POST'}).middleware([requireSupabaseAuth]).handler(async ({context})=>{
  const {error}=await context.supabase.from('transactions').delete().eq('user_id',context.userId);
  if(error) throw new Error('Não foi possível limpar os lançamentos.');
  return {success:true};
});