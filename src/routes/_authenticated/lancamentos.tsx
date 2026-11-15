import { createFileRoute } from '@tanstack/react-router';
import { useSuspenseQuery } from '@tanstack/react-query';
import { FinanceApp, pageHead } from '@/components/finance-app';
import { financeQuery } from '@/lib/finance-query';
export const Route=createFileRoute('/_authenticated/lancamentos')({head:()=>pageHead('Meus lançamentos','Organize suas finanças pessoais com o MeuBolso. Seus dados são privados.'),loader:({context})=>context.queryClient.ensureQueryData(financeQuery),component:Page});
function Page(){const {data}=useSuspenseQuery(financeQuery);return <FinanceApp demo={false} initialData={data} view="transactions"/>;}
