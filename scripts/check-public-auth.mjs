// Build-time guard: the browser receives every NEXT_PUBLIC_* value.
// Missing values intentionally allow the site to run in guest mode.
const url = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';
if (!url && !key) {
  console.log('No public Supabase configuration; guest mode.');
  process.exit(0);
}
if (!url || !key) throw new Error('Set both public Supabase variables or leave both unset.');
let parsed;
try { parsed = new URL(url); } catch { throw new Error('Invalid Supabase project URL.'); }
if (parsed.protocol !== 'https:' || parsed.username || parsed.password || parsed.search || parsed.hash) {
  throw new Error('Expected an HTTPS Supabase project URL, without credentials, query, or fragment.');
}
let browserSafe = /^sb_publishable_[A-Za-z0-9_-]+$/.test(key);
if (!browserSafe && key.split('.').length === 3) {
  try {
    const payload = JSON.parse(Buffer.from(key.split('.')[1], 'base64url').toString('utf8'));
    browserSafe = payload.role === 'anon';
  } catch {}
}
if (!browserSafe) throw new Error('Provide only a publishable or legacy anon key; never a secret or service_role key.');
console.log('Public Supabase configuration shape validated; RLS and live auth require separate verification.');
