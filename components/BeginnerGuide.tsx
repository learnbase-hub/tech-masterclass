type Props={question:string;story:string;steps:string[];takeaway:string};
export default function BeginnerGuide({question,story,steps,takeaway}:Props){
 return <section className="beginner-guide" aria-label="Concept explained simply">
  <span className="beginner-kicker">START HERE · IN SIMPLE WORDS</span>
  <h2>{question}</h2>
  <p className="beginner-story">{story}</p>
  <div className="beginner-steps" role="list">{steps.map((step,i)=><div role="listitem" className="beginner-step" key={i}><b>{i+1}</b><span>{step}</span></div>)}</div>
  <p className="beginner-takeaway"><strong>Remember:</strong> {takeaway}</p>
 </section>;
}
