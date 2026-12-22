import {existsSync, readFileSync, readdirSync} from 'node:fs';
import {join} from 'node:path';

const base = process.env.NEXT_PUBLIC_BASE_PATH || '';
const routes = ['', 'learn', 'android', 'auth/login', 'auth/signup', 'auth/forgot-password', 'auth/reset-password', 'auth/callback'];
for (const route of routes) {
  const path = join('out', route, 'index.html');
  if (!existsSync(path)) throw new Error('Missing exported route: ' + route);
  const contents = readFileSync(path, 'utf8');
  for (const [, url] of contents.matchAll(/(?:href|src)="([^"]+)"/g)) {
    if (url.startsWith('/_next/')) {
      if (base) throw new Error('Unprefixed framework asset: ' + route);
    }
    if (url.startsWith(base + '/_next/') && !existsSync(join('out', url.slice(base.length).split('?')[0]))) {
      throw new Error('Missing framework asset: ' + url);
    }
  }
}
function validateAssets(directory) {
  for (const entry of readdirSync(directory, {withFileTypes:true})) {
    const source = join(directory, entry.name);
    if (entry.isDirectory()) validateAssets(source);
    else if (!readFileSync(source).equals(readFileSync(join('out', source.slice('public/'.length))))) {
      throw new Error('Exported asset differs from source: ' + source);
    }
  }
}
validateAssets('public');
console.log('All eight routes and public assets verified.');
