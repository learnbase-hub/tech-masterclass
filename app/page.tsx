import Link from 'next/link';
import type {Metadata} from 'next';
import AuthNav from '../components/AuthNav';
import CourseCatalog from '../components/CourseCatalog';

export const metadata:Metadata={
 title:'Tutorials Hub | Learn technologies step by step',
 description:'Explore guided tutorials, hands-on learning paths and practical projects. Start with AI and discover upcoming Android, Kotlin, cloud and web development tracks.'
};

export default function TutorialsLanding(){
 return <div className="landing">
  <header className="landing-header"><div className="landing-header-inner">
   <Link href="/" className="landing-brand"><span className="landing-brand-icon">✦</span><span>learn<span className="landing-brand-highlight">space</span></span></Link>
   <nav aria-label="Landing page navigation"><a href="#tutorials">Explore tutorials</a><a href="#how-it-works">How it works</a><AuthNav/></nav>
  </div></header>
  <main>
   <section className="landing-hero"><div className="landing-hero-inner">
    <div className="landing-hero-content">
     <span className="landing-pill"><span className="landing-pulse"/> A learning space for curious minds</span>
     <h1>A world of skills.<br/><span>One place to learn.</span></h1>
     <p>Explore structured tutorials, hands-on practice and guided learning paths that make technology approachable.</p>
     <div className="landing-hero-actions"><a href="#tutorials" className="landing-primary">Explore tutorials <span>→</span></a><Link href="/learn" className="landing-secondary">Continue with AI <span>↗</span></Link></div>
     <div className="landing-hero-metrics"><div><b>6</b><span>Technology tracks</span></div><div><b>12</b><span>AI modules mapped</span></div><div><b>Self-paced</b><span>Learn your way</span></div></div>
    </div>
    <div className="landing-illustration" aria-hidden="true"><div className="landing-illustration-grid"/><div className="landing-floating landing-float-a"><span>✦</span><div><b>Artificial Intelligence</b><small>Learn the essentials</small></div><span className="landing-float-arrow">↗</span></div><div className="landing-orbit-ring"><div className="landing-orbit-core">✳</div><span className="landing-orbit-label one">AI</span><span className="landing-orbit-label two">ML</span><span className="landing-orbit-label three">⌘</span></div><div className="landing-floating landing-float-b"><span className="landing-floating-success">✓</span><div><b>Keep growing</b><small>One lesson at a time</small></div></div></div>
   </div></section>
   <section className="landing-catalog" id="tutorials"><div className="landing-section-header"><div><span className="landing-eyebrow">EXPLORE WHAT INTERESTS YOU</span><h2>Discover our tutorials<span className="landing-heading-dot">.</span></h2><p>Choose a path and build confidence with step-by-step learning.</p></div><span className="landing-catalog-count">2 available · 4 planned</span></div>
    <CourseCatalog />
   </section>
   <section className="landing-method" id="how-it-works"><div><span className="landing-eyebrow">LEARNING THAT STICKS</span><h2>Learn. Practice. Revisit.</h2><p>Learning is more effective when the next step always feels clear. Our interactive learning workspace helps you keep moving forward.</p><Link className="landing-primary" href="/learn">Explore the AI workspace <span>→</span></Link></div><div className="landing-steps"><div><span>01</span><strong>Follow a clear path</strong><p>Organized modules guide you from basics to advanced topics.</p></div><div><span>02</span><strong>Learn by doing</strong><p>Read explanations, take notes and try knowledge checks.</p></div><div><span>03</span><strong>Make revision easy</strong><p>Bookmark important concepts and track what you have learned.</p></div></div></section>
  </main>
  <footer className="landing-footer"><div><span className="landing-brand-icon">✦</span><b>learnspace</b><span>Built for curious minds and lifelong learners.</span></div><Link href="/learn">AI learning workspace ↗</Link></footer>
 </div>
}