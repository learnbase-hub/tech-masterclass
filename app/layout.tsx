import './style.css';
import type {ReactNode} from 'react';
export const metadata={title:{default:'Tutorials Hub | Learnspace',template:'%s | Learnspace'},description:'Explore step-by-step tutorials and practical learning paths in AI and more.'};
export default function Layout({children}:{children:ReactNode}){return <html lang="en"><body>{children}</body></html>}