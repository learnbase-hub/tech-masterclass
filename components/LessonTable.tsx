import type {ReactNode} from 'react';

type Props={headers:string[];rows:string[][];align?:('left'|'center'|'right')[];caption?:string};
function inline(text:string):ReactNode[]{
 return text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g).filter(Boolean).map((part,i)=>{
  if(part.startsWith('**')&&part.endsWith('**'))return <strong key={i}>{part.slice(2,-2)}</strong>;
  if(part.startsWith('`')&&part.endsWith('`'))return <code key={i}>{part.slice(1,-1)}</code>;
  return part;
 });
}
export default function LessonTable({headers,rows,align=[],caption}:Props){
 // Older MDX-to-JSX conversions included blank columns on both ends.
 // Strip them only when every row has matching empty cells.
 const leading=headers[0]===''&&rows.every(r=>r[0]==='')?1:0;
 const trailing=headers.at(-1)===''&&rows.every(r=>r.at(-1)==='')?1:0;
 const from=leading,to=headers.length-trailing;
 const cleanHeaders=headers.slice(from,to);
 const cleanRows=rows.map(r=>r.slice(from,to));
 const cleanAlign=align.slice(from,to);
 return <div className="lesson-table-scroll" role="region" tabIndex={0} aria-label={caption||`Comparison table: ${cleanHeaders.join(', ')}`}>
  <table className="lesson-table">
   {caption&&<caption>{caption}</caption>}
   <thead><tr>{cleanHeaders.map((name,i)=><th scope="col" key={i} style={{textAlign:cleanAlign[i]||'left'}}>{inline(name)}</th>)}</tr></thead>
   <tbody>{cleanRows.map((row,i)=><tr key={i}>{cleanHeaders.map((_,j)=><td key={j} style={{textAlign:cleanAlign[j]||'left'}}>{inline(row[j]||'')}</td>)}</tr>)}</tbody>
  </table>
 </div>;
}
