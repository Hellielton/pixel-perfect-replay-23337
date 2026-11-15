import { queryOptions } from '@tanstack/react-query';
import { getFinances } from './finance.functions';
export const financeQuery = queryOptions({queryKey:['finances'],queryFn:()=>getFinances(),staleTime:30000});