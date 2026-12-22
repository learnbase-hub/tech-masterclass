type Props={title:string;items:string[]};
export default function ConceptFlow({title,items}:Props){
 return <figure className="concept-flow" aria-label={title}>
  <div className="concept-flow-title"><span aria-hidden="true">✦</span> {title}</div>
  <div className="concept-flow-steps" role="list">{items.map((item,index)=><div className="concept-flow-item" role="listitem" key={index}>
   <span className="concept-flow-number" aria-hidden="true">{index+1}</span><strong>{item}</strong>
   {index<items.length-1&&<span className="concept-flow-arrow" aria-hidden="true">→</span>}
  </div>)}</div>
  <figcaption>Follow the steps from left to right (or top to bottom on smaller screens).</figcaption>
 </figure>;
}
