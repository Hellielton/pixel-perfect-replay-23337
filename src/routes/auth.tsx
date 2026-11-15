import { createFileRoute } from '@tanstack/react-router';
import { AuthForm } from '@/components/auth-form';
import { pageHead } from '@/components/finance-app';
export const Route=createFileRoute('/auth')({validateSearch:(search:Record<string,unknown>):{mode?:string}=>({mode:search['mode']==='signup'?'signup':'login'}),head:()=>pageHead('Acesse sua conta','Entre ou crie sua conta MeuBolso para organizar receitas, despesas e metas.'),component:Page});
function Page(){const {mode}=Route.useSearch();return <AuthForm key={mode} signup={mode==='signup'}/>;}
