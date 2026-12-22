'use client';
import {useState} from 'react';

const examples=[
 {name:'Set an alarm for 7:00 AM', icon:'⏰', answer:'ordinary', explanation:'A fixed alarm uses a clock and a rule. It does not need AI.'},
 {name:'Recognize a cat in a new photo using a trained model', icon:'📸', answer:'ai', explanation:'A trained image classifier uses machine learning to recognize patterns.'},
 {name:'Calculate the total of two prices', icon:'🧮', answer:'ordinary', explanation:'Standard arithmetic is regular programming, not AI by itself.'},
 {name:'Generate a short explanation from a learner question', icon:'💬', answer:'ai', explanation:'A generative language model can create text from a prompt; the explanation should be verified.'}
] as const;
export default function IntroActivity(){
 const [index,setIndex]=useState(0);
 const [choice,setChoice]=useState<'ai'|'ordinary'|null>(null);
 const [correct,setCorrect]=useState(0);
 const [seen,setSeen]=useState(0);
 const item=examples[index];
 function select(value:'ai'|'ordinary'){if(choice!==null)return;setChoice(value);setSeen(v=>v+1);if(value===item.answer)setCorrect(v=>v+1)}
 function next(){setIndex(i=>i+1);setChoice(null)}
 function restart(){setIndex(0);setChoice(null);setCorrect(0);setSeen(0)}
 return <section className="intro-activity" aria-label="AI or ordinary software interactive activity">
  <div className="intro-activity-head"><span className="intro-activity-eyebrow">TRY IT YOURSELF</span><h3>Does this task need AI?</h3><p>Choose an answer and discover why. Some tasks are perfectly solved without AI.</p></div>
  {index<examples.length?<div className="intro-activity-body">
   <div className="intro-activity-progress"><span>Scenario {index+1} of {examples.length}</span><span>{correct} correct</span></div>
   <div className="intro-activity-scenario"><span aria-hidden="true">{item.icon}</span><strong>{item.name}</strong></div>
   <div className="intro-activity-buttons"><button type="button" disabled={choice!==null} aria-pressed={choice==='ai'} onClick={()=>select('ai')}>Uses AI</button><button type="button" disabled={choice!==null} aria-pressed={choice==='ordinary'} onClick={()=>select('ordinary')}>Ordinary software</button></div>
   {choice!==null&&<div className={'intro-activity-feedback '+(choice===item.answer?'is-correct':'is-incorrect')} role="status"><strong>{choice===item.answer?'✓ Exactly!':'Not quite — here is why.'}</strong><p>{item.explanation}</p><button type="button" onClick={next}>{index===examples.length-1?'See my result':'Next scenario →'}</button></div>}
  </div>:<div className="intro-activity-result"><span aria-hidden="true">🎉</span><h4>You answered {correct} out of {seen} correctly.</h4><p>The key lesson: choose AI only when the task benefits from intelligent techniques or learning; simple tasks often do not.</p><button type="button" onClick={restart}>Try again</button></div>}
 </section>;
}
