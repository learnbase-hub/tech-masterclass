'use client';
import {useState} from 'react';
export type QuizQuestion={question:string;options:string[];correct:string;explanation:string};
export default function LessonQuiz({questions}:{questions:QuizQuestion[]}){
 const [answers,setAnswers]=useState<Record<number,string>>({});
 const completed=questions.filter((_,i)=>answers[i]!==undefined).length;
 const correct=questions.reduce((sum,q,i)=>sum+(answers[i]===q.correct?1:0),0);
 return <section className="content-card quiz-card" aria-label="Knowledge check">
  <span className="eyebrow">CHECK YOUR UNDERSTANDING</span><h2>Apply what you learned</h2>
  <p className="quiz-intro">Answer each question, then read the explanation. Incorrect attempts are part of learning.</p>
  {questions.map((q,i)=><div className="lesson-question" key={i}>
   <p><strong>{i+1}. {q.question}</strong></p>
   <div className="answer-options">{q.options.map(option=><button type="button" key={option} aria-pressed={answers[i]===option} className={answers[i]===option?'answer-selected':''} onClick={()=>setAnswers(a=>({...a,[i]:option}))}>{option}</button>)}</div>
   {answers[i]!==undefined&&<p role="status" className={'feedback '+(answers[i]===q.correct?'correct':'incorrect')}>{answers[i]===q.correct?'✓ Correct. ':'Not quite. '}{q.explanation}</p>}
  </div>)}
  <div className="quiz-summary" aria-live="polite"><span>{completed}/{questions.length} answered</span><strong>{completed===questions.length?`Score: ${correct}/${questions.length}`:'Keep practicing'}</strong><button type="button" onClick={()=>setAnswers({})}>Try again</button></div>
 </section>;
}
