'use client';
import Link from 'next/link';
import {useEffect,useState} from 'react';
import {getSupabase} from '../lib/supabase';
export default function AuthNav(){
 const [user,setUser]=useState<string|null>(null);
 const [ready,setReady]=useState(false);
 useEffect(()=>{
  const db=getSupabase();
  if(!db){setReady(true);return;}
  let mounted=true;
  db.auth.getUser().then(({data})=>{if(mounted){setUser(data.user?.email||null);setReady(true)}}).catch(()=>setReady(true));
  const {data:{subscription}}=db.auth.onAuthStateChange((_event,session)=>setUser(session?.user?.email||null));
  return ()=>{mounted=false;subscription.unsubscribe()};
 },[]);
 async function signOut(){const db=getSupabase();if(!db)return;await db.auth.signOut();setUser(null)}
 return <div className="auth-nav">{user?<><Link href="/learn" className="auth-profile" title={user}>☻ <span>{user.split('@')[0]}</span></Link><button className="auth-nav-logout" onClick={signOut}>Log out</button></>:<><Link href="/auth/login" className="auth-nav-login">Log in</Link><Link href="/auth/signup" className="auth-nav-signup">Sign up</Link></>}{!ready&&<span className="sr-only">Loading session</span>}</div>;
}
