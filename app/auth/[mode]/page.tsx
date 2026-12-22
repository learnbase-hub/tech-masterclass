import AuthForm, {type Mode} from './AuthForm';

export const dynamicParams = false;

export function generateStaticParams() {
  return (['login', 'signup', 'forgot-password', 'reset-password'] as const)
    .map(mode => ({mode}));
}

export default async function AuthPage({params}: {params: Promise<{mode: Mode}>}) {
  const {mode} = await params;
  return <AuthForm mode={mode}/>;
}
