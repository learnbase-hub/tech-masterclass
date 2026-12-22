'use client';
import Link from 'next/link';
import {useMemo,useState} from 'react';
type Course={name:string;category:string;description:string;symbol:string;tone:string;level:string;status:'Available'|'Coming soon';topics:string;href?:string};
const courses:Course[]=[
{name:'Artificial Intelligence',category:'AI & MACHINE LEARNING',description:'Build strong AI foundations before exploring machine learning, LLMs, agents and hands-on projects.',symbol:'✦',tone:'purple',status:'Available',level:'Beginner to advanced',topics:'12 modules',href:'/learn'},
{name:'Android Development',category:'MOBILE DEVELOPMENT',description:'Master Android fundamentals, platform internals, Jetpack, security and SDK engineering.',symbol:'▣',tone:'green',status:'Available',level:'Beginner to advanced',topics:'20 modules',href:'/android'},
{name:'Kotlin Programming',category:'PROGRAMMING LANGUAGES',description:'Write expressive Kotlin and master language features through practical examples.',symbol:'{ }',tone:'orange',status:'Coming soon',level:'Planned course',topics:'In planning'},
{name:'Cloud Computing',category:'CLOUD & DEVOPS',description:'Understand cloud concepts, infrastructure, deployments and developer workflows.',symbol:'☁',tone:'blue',status:'Coming soon',level:'Planned course',topics:'In planning'},
{name:'Web Development',category:'WEB TECHNOLOGIES',description:'Learn frontend, backend and the foundations of modern responsive web applications.',symbol:'⌘',tone:'pink',status:'Coming soon',level:'Planned course',topics:'In planning'},
{name:'Security & Identity',category:'APPLICATION SECURITY',description:'Learn practical authentication, software security and digital identity engineering.',symbol:'◇',tone:'teal',status:'Coming soon',level:'Planned course',topics:'In planning'}
];
const filters=['All tutorials','Available now','Coming soon'] as const;
export default function CourseCatalog(){
 const [filter,setFilter]=useState<(typeof filters)[number]>('All tutorials');
 const [query,setQuery]=useState('');
 const results=useMemo(()=>courses.filter(course=>{
  const matchesStatus=filter==='All tutorials'||(filter==='Available now'?course.status==='Available':course.status==='Coming soon');
  return matchesStatus&&[course.name,course.category,course.description].join(' ').toLowerCase().includes(query.trim().toLowerCase());
 }),[filter,query]);
 return <>
  <div className="catalog-controls">
   <div className="catalog-filters" role="group" aria-label="Filter tutorials">{filters.map(f=><button type="button" key={f} aria-pressed={filter===f} className={'catalog-filter'+(filter===f?' active':'')} onClick={()=>setFilter(f)}>{f}</button>)}</div>
   <label className="catalog-search"><span aria-hidden="true">⌕</span><input aria-label="Search tutorials" placeholder="Search tutorials…" value={query} onChange={event=>setQuery(event.target.value)}/></label>
  </div>
  <div className="landing-tracks">{results.map(course=><article key={course.name} className={'landing-track-card track-'+course.tone}>
   <div className="landing-track-top"><span className="landing-track-symbol" aria-hidden="true">{course.symbol}</span><span className={'landing-track-status'+(course.href?' available':'')}>{course.status}</span></div>
   <small>{course.category}</small><h3>{course.name}</h3><p>{course.description}</p>
   <div className="track-meta"><span>{course.level}</span><span>{course.topics}</span></div>
   <div className="landing-track-footer">{course.href?<Link href={course.href} aria-label={'Explore '+course.name}>Explore path <span aria-hidden="true">↗</span></Link>:<span className="landing-soon-label">On our roadmap</span>}</div>
  </article>)}</div>
  {!results.length&&<div className="catalog-empty"><h3>No matching tutorials</h3><p>Try a different search or browse all categories.</p><button type="button" onClick={()=>{setQuery('');setFilter('All tutorials')}}>Show all tutorials</button></div>}
 </>;
}
