import type {ReactNode} from 'react';

type Variant='everyday'|'rules-versus-learning'|'training-inference'|'camera-flow';
type Props={variant:Variant};
function Panel({x,y,w,h=104,label,detail,fill='#f4f0ff',stroke='#c2b5f8'}:{x:number;y:number;w:number;h?:number;label:string;detail:string;fill?:string;stroke?:string}){
 return <g><rect x={x} y={y} width={w} height={h} rx="15" fill={fill} stroke={stroke} strokeWidth="1.6"/><text x={x+w/2} y={y+34} fill="#30294a" fontSize="17" fontWeight="700" textAnchor="middle">{label}</text><text x={x+w/2} y={y+60} fill="#544f67" fontSize="12.5" textAnchor="middle">{detail}</text></g>;
}
function Arrow({from,to,y}:{from:number;to:number;y:number}){return <g stroke="#806bd5" strokeWidth="3" fill="none" strokeLinecap="round"><path d={`M${from},${y} L${to},${y}`}/><path d={`M${to-9},${y-7} L${to},${y} L${to-9},${y+7}`}/></g>}
function Frame({name,description,children}:{name:string;description:string;children:ReactNode}){return <figure className="intro-diagram"><div className="intro-diagram-heading"><span aria-hidden="true">◈</span> {name}</div><svg viewBox="0 0 760 310" role="img" aria-label={description} xmlns="http://www.w3.org/2000/svg" className="intro-diagram-svg">{children}</svg><figcaption>{description}</figcaption></figure>}
export default function IntroDiagram({variant}:Props){
 if(variant==='everyday') return <Frame name="AI in everyday life" description="Four familiar tasks: a camera recognizing an object with a learned model, a language assistant generating a reply, a route planner using search, and an ordinary alarm clock using fixed rules. The alarm does not need AI.">
  <rect x="26" y="30" width="345" height="113" rx="18" fill="#edf4ff" stroke="#b3cef5"/><text x="56" y="65" fontSize="30">📸</text><text x="106" y="65" fontSize="19" fill="#2e3e63" fontWeight="700">Photo recognition</text><text x="106" y="91" fontSize="14" fill="#415473">Learns visual patterns</text><text x="106" y="115" fontSize="13" fill="#415473">Machine learning</text>
  <rect x="390" y="30" width="345" height="113" rx="18" fill="#f0eaff" stroke="#ccbbf4"/><text x="421" y="65" fontSize="30">💬</text><text x="474" y="65" fontSize="19" fill="#483361" fontWeight="700">Writing assistant</text><text x="474" y="91" fontSize="14" fill="#614f71">Creates a response</text><text x="474" y="115" fontSize="13" fill="#614f71">Generative AI</text>
  <rect x="26" y="165" width="345" height="113" rx="18" fill="#eaf7f1" stroke="#a6d9bb"/><text x="56" y="200" fontSize="30">🗺️</text><text x="106" y="200" fontSize="19" fill="#245641" fontWeight="700">Route planning</text><text x="106" y="226" fontSize="14" fill="#406451">Searches possible paths</text><text x="106" y="250" fontSize="13" fill="#406451">Search / planning methods</text>
  <rect x="390" y="165" width="345" height="113" rx="18" fill="#fff3e4" stroke="#efc995"/><text x="421" y="200" fontSize="30">⏰</text><text x="474" y="200" fontSize="19" fill="#684b26" fontWeight="700">Daily alarm</text><text x="474" y="226" fontSize="14" fill="#755b37">Rings at a fixed time</text><text x="474" y="250" fontSize="13" fill="#755b37">Ordinary software, not AI</text>
 </Frame>;
 if(variant==='rules-versus-learning')return <Frame name="Two ways to build a solution" description="Top: a developer writes a fixed keyword rule which determines the output. Bottom: labeled examples are used to train a model, which can then classify a new email. An ML prediction can still be wrong.">
  <text x="28" y="36" fill="#3d335e" fontSize="18" fontWeight="800">A. Fixed rule — ordinary programming</text>
  <Panel x={28} y={56} w={198} label="Email arrives" detail="Example: 'free gift'"/><Arrow from={236} to={278} y={106}/><Panel x={286} y={56} w={190} label="Written rule" detail="Contains 'free'?"/><Arrow from={486} to={526} y={106}/><Panel x={534} y={56} w={199} label="Result" detail="Mark as spam" fill="#e9f7ed" stroke="#a7d8b9"/>
  <path d="M28 170 H732" stroke="#e3dcef" strokeDasharray="6 6" strokeWidth="2"/>
  <text x="28" y="201" fill="#3d335e" fontSize="18" fontWeight="800">B. Learning — machine learning</text>
  <Panel x={28} y={216} w={198} h={84} label="Labeled emails" detail="Examples and answers"/><Arrow from={236} to={278} y={257}/><Panel x={286} y={216} w={190} h={84} label="Train model" detail="Learn word patterns"/><Arrow from={486} to={526} y={257}/><Panel x={534} y={216} w={199} h={84} label="Predict new email" detail="Estimate spam class" fill="#e9f7ed" stroke="#a7d8b9"/>
 </Frame>;
 if(variant==='training-inference')return <Frame name="Training and inference are separate" description="Training: labeled examples are used to update model parameters. Inference: a different new photo goes through the trained model to obtain a prediction, without training again.">
  <text x="27" y="32" fill="#6d52b2" fontSize="18" fontWeight="800">TRAINING — learning from examples</text>
  <Panel x={28} y={48} w={208} h={86} label="Labeled images" detail="Cat / dog examples"/><Arrow from={244} to={285} y={91}/><Panel x={295} y={48} w={205} h={86} label="Learning process" detail="Adjust parameters"/><Arrow from={510} to={551} y={91}/><Panel x={561} y={48} w={171} h={86} label="Trained model" detail="Learned patterns" fill="#def5ea" stroke="#9cd4b8"/>
  <path d="M28 163 H732" stroke="#ddd4f2" strokeWidth="2" strokeDasharray="7 6"/>
  <text x="27" y="198" fill="#6d52b2" fontSize="18" fontWeight="800">INFERENCE — using what was learned</text>
  <Panel x={28} y={216} w={208} h={85} label="New image" detail="Not in training"/><Arrow from={244} to={285} y={259}/><Panel x={295} y={216} w={205} h={85} label="Trained model" detail="Apply fixed parameters"/><Arrow from={510} to={551} y={259}/><Panel x={561} y={216} w={171} h={85} label="Prediction" detail="Example: cat" fill="#def5ea" stroke="#9cd4b8"/>
 </Frame>;
 return <Frame name="From a camera photo to an AI result" description="An Android image-classification feature takes a user-approved photo, prepares the image, runs it through a trained classifier, and presents a candidate label with uncertainty and a review option.">
  <Panel x={18} y={92} w={169} h={103} label="1. Capture" detail="User-approved photo"/><Arrow from={197} to={218} y={144}/>
  <Panel x={227} y={92} w={152} h={103} label="2. Prepare" detail="Resize pixels"/><Arrow from={389} to={410} y={144}/>
  <Panel x={419} y={92} w={150} h={103} label="3. Predict" detail="Trained model"/><Arrow from={579} to={600} y={144}/>
  <Panel x={609} y={92} w={133} h={103} label="4. Display" detail="Candidate label" fill="#def5ea" stroke="#9cd4b8"/>
  <rect x="125" y="228" width="510" height="53" rx="14" fill="#f1edff" stroke="#d5c8f6"/>
  <text x="380" y="249" fontSize="16" fill="#5546a2" fontWeight="700" textAnchor="middle">Privacy • Uncertainty • User correction</text>
  <text x="380" y="269" fontSize="12" fill="#6a6290" textAnchor="middle">Safeguards belong throughout the process</text>
 </Frame>;
}
