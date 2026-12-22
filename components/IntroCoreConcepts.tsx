import type {ReactNode} from 'react';

function Box({eyebrow,title,detail,kind}:{eyebrow:string;title:string;detail:string;kind:'input'|'process'|'prediction'|'review'}){
 const icons={input:'📷',process:'🧠',prediction:'🏷️',review:'🔍'};
 return <div className={'intro-core-step intro-core-'+kind}>
  <span className="intro-core-step-icon" aria-hidden="true">{icons[kind]}</span>
  <div><small>{eyebrow}</small><strong>{title}</strong><p>{detail}</p></div>
 </div>;
}
function Wrapper({heading,children,description}:{heading:string;children:ReactNode;description:string}){
 return <figure className="intro-core-figure">
  <div className="intro-core-head"><strong>{heading}</strong><span>{description}</span></div>
  {children}
 </figure>;
}
function Flow(){
 return <Wrapper heading="One complete example: an AI photo feature" description="Follow an unseen cat photo from user action to a result that can be checked.">
  <div className="intro-core-flow" role="list" aria-label="Input, trained model, prediction and review">
   <div role="listitem"><Box kind="input" eyebrow="1. INPUT" title="New cat photo" detail="The person chooses a picture." /></div>
   <span aria-hidden="true" className="intro-core-arrow">→</span>
   <div role="listitem"><Box kind="process" eyebrow="2. PROCESS" title="Trained model" detail="The model looks for learned patterns." /></div>
   <span aria-hidden="true" className="intro-core-arrow">→</span>
   <div role="listitem"><Box kind="prediction" eyebrow="3. OUTPUT" title="Possible: Cat" detail="This is a prediction, not a fact." /></div>
  </div>
  <div className="intro-core-review"><span aria-hidden="true">↳</span><Box kind="review" eyebrow="4. CHECK" title="Review the result" detail="The app can show uncertainty and let a person correct mistakes." /></div>
  <figcaption><strong>What happened before this?</strong> During training, the model learned from many examples. It normally does not retrain itself just because one person uploads a new photo. The camera, buttons and result screen are ordinary application code around the model.</figcaption>
 </Wrapper>;
}
function Myths(){
 const rows=[
  {misconception:'If software is automatic, it must be AI.',reality:'An alarm or calculator can use ordinary fixed instructions.'},
  {misconception:'An AI-generated answer must be correct.',reality:'A model can sound confident and still be mistaken.'},
  {misconception:'All AI uses a trained machine-learning model.',reality:'Search, planning and knowledge-based systems are also AI approaches.'},
  {misconception:'Every correction instantly teaches the model.',reality:'Feedback is not necessarily training. Updating a model takes an intentional learning process.'},
  {misconception:'An AI app is only the AI model.',reality:'A working product also needs input handling, regular code, safety checks and a clear user interface.'}
 ];
 return <Wrapper heading="Five things AI does not automatically mean" description="Compare common assumptions with the more accurate explanation.">
  <div className="intro-myth-list">{rows.map((r,i)=><div className="intro-myth-row" key={i}><div><span aria-hidden="true">✕</span><p>{r.misconception}</p></div><div><span aria-hidden="true">✓</span><p>{r.reality}</p></div></div>)}</div>
  <figcaption>Think of AI as a set of techniques inside a complete software product—not magic, a promise of correctness, or proof that a machine thinks like a person.</figcaption>
 </Wrapper>;
}
export default function IntroCoreConcepts({kind}:{kind:'flow'|'myths'}){
 return kind==='flow'?<Flow/>:<Myths/>;
}
