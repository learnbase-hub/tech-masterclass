'use client';
import Link from 'next/link';
import {useEffect,useState} from 'react';
import {useRouter} from 'next/navigation';
import {getSupabase} from '../../../lib/supabase';
export default function AuthCallback(){
 const router=useRouter();const [error,setError]=useState('');
 useEffect(()=>{
  let mounted=true;
  async function finish(){
   const db=getSupabase();if(!db){setError('Authentication is not configured.');return;}
   try{
    const params=new URLSearchParams(window.location.search);
    const urlError=params.get('error_description')||params.get('error');
    if(urlError)throw new Error(urlError);
    const code=params.get('code');
    if(code){const {error}=await db.auth.exchangeCodeForSession(code);if(error)throw error;}
    const {data:{session},error:sessionError}=await db.auth.getSession();
    if(sessionError)throw sessionError;
    if(!session)throw new Error('We could not verify your sign-in. Please try again.');
    if(!mounted)return;
    const fragment=new URLSearchParams(window.location.hash.slice(1));
    const recovery=fragment.get('type')==='recovery'||params.get('type')==='recovery';
    router.replace(recovery?'/auth/reset-password':'/learn');
   }catch(e){if(mounted)setError(e instanceof Error?e.message:'Sign-in could not be completed.')}
  }
  void finish();return()=>{mounted=false};
 },[router]);
 return <main className="auth-page auth-callback"><div className="auth-card"><h1>{error?'Sign-in unsuccessful':'Completing sign-in…'}</h1><p role="status">{error||'Checking your account securely.'}</p><Link href="/auth/login">Back to login</Link></div></main>;
}
