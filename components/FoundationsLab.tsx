'use client';
import {useState} from 'react';

type Kind='linear-model'|'classification-metrics'|'token-demo';
type Props={kind:Kind};
const samples=[{km:1,minutes:11},{km:2,minutes:14},{km:3,minutes:17},{km:4,minutes:20}];
const clamp=(n:number,min:number,max:number)=>Math.min(max,Math.max(min,n));

function LinearModelLab(){
 const [weight,setWeight]=useState(1);
 const [bias,setBias]=useState(4);
 const [distance,setDistance]=useState(3);
 const [epochs,setEpochs]=useState(0);
 const mae=samples.reduce((sum,row)=>sum+Math.abs(weight*row.km+bias-row.minutes),0)/samples.length;
 function step(){
  // Mean squared error gradients over four synthetic examples.
  const n=samples.length;
  const dw=samples.reduce((s,row)=>s+2*(weight*row.km+bias-row.minutes)*row.km,0)/n;
  const db=samples.reduce((s,row)=>s+2*(weight*row.km+bias-row.minutes),0)/n;
  setWeight(w=>clamp(w-.025*dw,-5,12));
  setBias(b=>clamp(b-.025*db,-5,25));
  setEpochs(v=>v+1);
 }
 function reset(){setWeight(1);setBias(4);setEpochs(0);setDistance(3)}
 return <section className="foundation-lab" aria-label="Interactive model training simulator">
  <div className="foundation-lab-head"><span className="foundation-lab-tag">INTERACTIVE MINI LAB</span><h3>Train a tiny delivery-time model</h3><p>This is a real numerical example of gradient descent on four fictional delivery records. It is not a production prediction model.</p></div>
  <div className="foundation-lab-grid">
   <label>Distance to predict: <strong>{distance} km</strong><input type="range" min="1" max="6" step="1" value={distance} onChange={e=>setDistance(Number(e.target.value))}/></label>
   <div className="foundation-lab-output"><small>Predicted minutes</small><strong>{(weight*distance+bias).toFixed(1)}</strong><span>{weight.toFixed(2)} × {distance} + {bias.toFixed(2)}</span></div>
   <div className="foundation-lab-output"><small>Mean absolute error on examples</small><strong>{mae.toFixed(2)} min</strong><span>Training steps: {epochs}</span></div>
  </div>
  <div className="foundation-lab-buttons"><button type="button" onClick={step}>Train one step ↗</button><button type="button" onClick={()=>{const w=weight,b=bias;let nw=w,nb=b;for(let i=0;i<10;i++){const dw=samples.reduce((s,row)=>s+2*(nw*row.km+nb-row.minutes)*row.km,0)/4;const db=samples.reduce((s,row)=>s+2*(nw*row.km+nb-row.minutes),0)/4;nw=clamp(nw-.025*dw,-5,12);nb=clamp(nb-.025*db,-5,25)}setWeight(nw);setBias(nb);setEpochs(v=>v+10)}}>Train 10 steps</button><button type="button" className="lab-reset" onClick={reset}>Reset</button></div>
  <p className="foundation-lab-foot">Observe how training changes <strong>weight</strong> and <strong>bias</strong>. Dragging the distance slider only performs inference—it does not train the model. An error measured on training examples is not a held-out test score.</p>
 </section>;
}

function MetricsLab(){
 const [tp,setTp]=useState(8);const [fp,setFp]=useState(12);const [fn,setFn]=useState(2);const [tn,setTn]=useState(978);
 const precision=tp+fp?tp/(tp+fp):null;
 const recall=tp+fn?tp/(tp+fn):null;
 const accuracy=(tp+tn)/(tp+fp+fn+tn);
 const pct=(v:number|null)=>v===null?'Undefined':(100*v).toFixed(1)+'%';
 return <section className="foundation-lab" aria-label="Interactive confusion matrix">
  <div className="foundation-lab-head"><span className="foundation-lab-tag">INTERACTIVE MINI LAB</span><h3>Explore classification mistakes</h3><p>Adjust the number of fictional events. The model predicts whether an event needs review. These are evaluation counts, not security decisions.</p></div>
  <div className="metrics-lab-controls">
   {([{name:'True positives',value:tp,set:setTp},{name:'False positives',value:fp,set:setFp},{name:'False negatives',value:fn,set:setFn},{name:'True negatives',value:tn,set:setTn}] as const).map(item=><label key={item.name}>{item.name}<input type="number" min="0" max="100000" step="1" value={item.value} onChange={e=>item.set(clamp(Math.floor(Number(e.target.value)||0),0,100000))}/></label>)}
  </div>
  <div className="metrics-lab-layout">
   <div className="metrics-matrix" role="table" aria-label="Confusion matrix"><div role="row"><span role="columnheader">Actual / Predicted</span><b role="columnheader">Review</b><b role="columnheader">Normal</b></div><div role="row"><strong role="rowheader">Review</strong><span className="metrics-positive" role="cell">{tp} TP</span><span className="metrics-negative" role="cell">{fn} FN</span></div><div role="row"><strong role="rowheader">Normal</strong><span className="metrics-negative" role="cell">{fp} FP</span><span className="metrics-positive" role="cell">{tn} TN</span></div></div>
   <div className="metrics-scores"><p><span>Accuracy</span><strong>{pct(accuracy)}</strong></p><p><span>Precision (review)</span><strong>{pct(precision)}</strong></p><p><span>Recall (review)</span><strong>{pct(recall)}</strong></p></div>
  </div>
  <p className="foundation-lab-foot"><strong>Try:</strong> Set TP = 0, FP = 0, FN = 10, TN = 990. Accuracy becomes 99%, yet recall is 0%. Precision is undefined because no positives were predicted.</p>
 </section>;
}
function TokenLab(){
 const [prompt,setPrompt]=useState('AI helps people learn.');
 const words=prompt.trim()?prompt.trim().split(/\s+/).filter(Boolean):[];
 return <section className="foundation-lab" aria-label="Interactive word-based token analogy">
  <div className="foundation-lab-head"><span className="foundation-lab-tag">INTERACTIVE CONCEPT</span><h3>Break a sentence into pieces</h3><p>Experiment with how text might be divided into units before a model processes it.</p></div>
  <label className="token-input">Try a sentence<textarea rows={3} value={prompt} maxLength={250} onChange={e=>setPrompt(e.target.value)} aria-label="Sentence to split into words"/></label>
  <div className="token-pieces" aria-live="polite">{words.length?words.map((word,i)=><span key={i}>{word}</span>):<small>Enter words to see the pieces.</small>}</div>
  <p className="foundation-lab-foot"><strong>Important:</strong> This is a whitespace-based word splitting analogy, <strong>not</strong> a real LLM tokenizer. Actual tokenizers can split words into subwords or punctuation and may treat spaces differently.</p>
 </section>;
}
export default function FoundationsLab({kind}:Props){
 if(kind==='linear-model')return <LinearModelLab/>;
 if(kind==='classification-metrics')return <MetricsLab/>;
 return <TokenLab/>;
}
