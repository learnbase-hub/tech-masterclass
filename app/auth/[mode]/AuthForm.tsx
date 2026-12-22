'use client';
import Link from 'next/link';
import {useRouter} from 'next/navigation';
import {useState,type FormEvent} from 'react';
import {getSupabase,isAuthConfigured} from '../../../lib/supabase';
import {authCallbackUrl} from '../../../lib/paths';

export type Mode='login'|'signup'|'forgot-password'|'reset-password';
const labels:{[K in Mode]:{title:string;description:string;action:string}}={
 login:{title:'Welcome back',description:'Continue your learning journey.',action:'Log in'},
 signup:{title:'Create your account',description:'Save your learning journey as you grow.',action:'Create account'},
 'forgot-password':{title:'Reset your password',description:'We will send a secure recovery link to your email.',action:'Send recovery link'},
 'reset-password':{title:'Choose a new password',description:'Enter a new password for your account.',action:'Update password'}
};
export default function AuthForm({mode}:{mode:Mode}){
 const router=useRouter();
 const [email,setEmail]=useState('');const [password,setPassword]=useState('');const [name,setName]=useState('');const [busy,setBusy]=useState(false);const [message,setMessage]=useState('');const [error,setError]=useState('');
 const configured=isAuthConfigured();
 async function submit(event:FormEvent<HTMLFormElement>){
  event.preventDefault();setError('');setMessage('');
  const db=getSupabase();if(!db){setError('Authentication has not been configured yet.');return;}
  setBusy(true);
  try{
   if(mode==='login'){
    const result=await db.auth.signInWithPassword({email,password});if(result.error)throw result.error;router.replace('/learn');
   }else if(mode==='signup'){
    const result=await db.auth.signUp({email,password,options:{data:{display_name:name.trim()},emailRedirectTo:authCallbackUrl()}});if(result.error)throw result.error;
    setMessage(result.data.session?'Account created. You can continue learning.':'Check your email for a confirmation link before signing in.');
    if(result.data.session)router.replace('/learn');
   }else if(mode==='forgot-password'){
    const result=await db.auth.resetPasswordForEmail(email,{redirectTo:authCallbackUrl()});if(result.error)throw result.error;
    setMessage('If an account exists for that email, a recovery link has been sent.');
   }else{
    if(password.length<8)throw new Error('Use at least 8 characters.');
    const result=await db.auth.updateUser({password});if(result.error)throw result.error;
    setMessage('Password updated. You can continue learning.');setPassword('');
   }
  }catch(e){setError(e instanceof Error?e.message:'Something went wrong. Please try again.')}finally{setBusy(false)}
 }
 async function google(){
  const db=getSupabase();if(!db)return;
  setBusy(true);setError('');
  try{const {error}=await db.auth.signInWithOAuth({provider:'google',options:{redirectTo:authCallbackUrl()}});if(error)throw error;}
  catch(e){setError(e instanceof Error?e.message:'Unable to start Google sign-in.');setBusy(false)}
 }
 return <div className="auth-page"><header className="auth-top"><Link href="/" className="landing-brand"><span className="landing-brand-icon">✦</span><span>learn<span className="landing-brand-highlight">space</span></span></Link><Link className="auth-back" href="/">← Back to tutorials</Link></header>
  <main className="auth-card"><span className="auth-card-icon">✦</span><h1>{labels[mode].title}</h1><p className="auth-description">{labels[mode].description}</p>
   {!configured&&<p role="status" className="auth-notice">Live sign-in is not enabled yet. You can still <Link href="/learn">explore tutorials as a guest</Link>.</p>}
   {(mode==='login'||mode==='signup')&&<><button type="button" className="google-login" onClick={google} disabled={!configured||busy}><span className="google-g">G</span> Continue with Google</button><div className="auth-divider"><span>or continue with email</span></div></>}
   <form onSubmit={submit} className="auth-form">
    {mode==='signup'&&<label>Display name <input autoComplete="name" placeholder="What should we call you?" value={name} onChange={e=>setName(e.target.value)} maxLength={70}/></label>}
    {mode!=='reset-password'&&<label>Email address <input type="email" required autoComplete="email" placeholder="you@example.com" value={email} onChange={e=>setEmail(e.target.value)}/></label>}
    {(mode==='login'||mode==='signup'||mode==='reset-password')&&<label>Password <input type="password" required minLength={mode==='login'?1:8} autoComplete={mode==='login'?'current-password':'new-password'} placeholder={mode==='login'?'Your password':'At least 8 characters'} value={password} onChange={e=>setPassword(e.target.value)}/></label>}
    {mode==='login'&&<Link className="auth-forgot" href="/auth/forgot-password">Forgot password?</Link>}
    {error&&<p role="alert" className="auth-error">{error}</p>}{message&&<p role="status" className="auth-success">{message}</p>}
    <button type="submit" disabled={!configured||busy} className="auth-submit">{busy?'Please wait…':labels[mode].action}</button>
   </form>
   <div className="auth-bottom">{mode==='login'?<>New here? <Link href="/auth/signup">Create an account</Link></>:mode==='signup'?<>Already have an account? <Link href="/auth/login">Log in</Link></>:<Link href="/auth/login">Back to login</Link>}</div>
   <Link href="/learn" className="auth-guest">Continue learning as a guest →</Link>
  </main><footer className="auth-footer">Learn at your pace. Your progress matters.</footer>
 </div>;
}
