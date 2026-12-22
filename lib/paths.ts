// Next.js Link applies basePath automatically. Plain image URLs need it explicitly.
export function sitePath(path: string): string {
  if (!path.startsWith('/') || path.startsWith('//')) return path;
  return (process.env.NEXT_PUBLIC_BASE_PATH || '') + path;
}

export function authCallbackUrl(): string {
  return new URL(sitePath('/auth/callback/'), window.location.origin).toString();
}
