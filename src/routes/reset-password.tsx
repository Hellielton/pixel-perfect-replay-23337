import { createFileRoute } from '@tanstack/react-router';
import { useEffect, useState } from 'react';
import { AuthForm } from '@/components/auth-form';
import { pageHead } from '@/components/finance-app';
export const Route=createFileRoute('/reset-password')({head:()=>pageHead('Redefinir senha','Recupere o acesso à sua conta MeuBolso com segurança.'),component:Page});
function Page(){const [recovery,setRecovery]=useState(false);useEffect(()=>{setRecovery(window.location.hash.includes('type=recovery')||window.location.pathname==='/reset-password');},[]);return recovery?<AuthForm reset/>:<div className="empty">Verificando link de recuperação…</div>;}
