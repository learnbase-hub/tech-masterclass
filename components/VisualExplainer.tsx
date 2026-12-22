import type {ReactNode} from 'react';

type Kind='ai-map'|'rules-vs-learning'|'model-lifecycle'|'mobile-ai'|'ai-selection';
type Props={kind:Kind; caption?:string};
function Svg({children,label}:{children:ReactNode;label:string}){
 return <svg viewBox="0 0 720 330" role="img" aria-label={label} className="learning-diagram-svg" xmlns="http://www.w3.org/2000/svg">{children}</svg>;
}
function Node({x,y,w=170,h=64,label,sub,fill='#f0edff',stroke='#9d91ee'}:{x:number;y:number;w?:number;h?:number;label:string;sub?:string;fill?:string;stroke?:string}){
 return <g><rect x={x} y={y} width={w} height={h} rx="14" fill={fill} stroke={stroke} strokeWidth="1.5"/><text x={x+w/2} y={y+(sub?26:h/2+5)} fill="#24243d" fontSize="17" fontWeight="700" textAnchor="middle">{label}</text>{sub&&<text x={x+w/2} y={y+45} fill="#555973" fontSize="12" textAnchor="middle">{sub}</text>}</g>;
}
function Arrow({x1,y1,x2,y2}:{x1:number;y1:number;x2:number;y2:number}){
 return <g stroke="#7465c8" strokeWidth="2.5" fill="none" strokeLinecap="round"><path d={`M${x1} ${y1} L${x2} ${y2}`}/><path d={`M${x2-8} ${y2-6} L${x2} ${y2} L${x2-8} ${y2+6}`}/></g>;
}
export default function VisualExplainer({kind,caption}:Props){
 const diagrams:Record<Kind,ReactNode>={
 'ai-map':<Svg label="Conceptual map of AI methods: artificial intelligence includes knowledge-based reasoning and machine learning, and deep learning is part of machine learning. Generative AI is a category of outputs and methods that overlaps with machine learning, including deep learning, and can also use other approaches.">
  <rect x="24" y="20" width="672" height="290" rx="24" fill="#f7f5ff" stroke="#c4b9f5" strokeWidth="2"/>
  <text x="45" y="52" fill="#5347b7" fontSize="20" fontWeight="700">Artificial intelligence</text>
  <Node x={45} y={86} w={215} h={76} label="Rules & planning" sub="Explicit logic and search" fill="#e6f1ff" stroke="#9ac7f5"/>
  <rect x="280" y="81" width="384" height="204" rx="22" fill="#e4f5ef" stroke="#6ebea4" strokeWidth="2"/>
  <text x="301" y="112" fill="#20765d" fontSize="19" fontWeight="700">Machine learning</text>
  <Node x={301} y={128} w={153} h={58} label="Classic ML" sub="Trees, regression" fill="#ffffff" stroke="#81c6b1"/>
  <rect x="473" y="128" width="168" height="133" rx="16" fill="#ede5ff" stroke="#a991ef" strokeWidth="2"/>
  <text x="557" y="158" fill="#6554af" fontSize="17" textAnchor="middle" fontWeight="700">Deep learning</text>
  <Node x={490} y={179} w={134} h={63} label="Neural networks" sub="Many layers" fill="#fff" stroke="#b9a2f5"/>
  <text x="45" y="238" fill="#46415e" fontSize="14" fontWeight="700">Generative AI</text>
  <text x="45" y="259" fill="#656379" fontSize="12">Creates content. Often uses</text>
  <text x="45" y="277" fill="#656379" fontSize="12">deep learning, but not always.</text>
 </Svg>,
 'rules-vs-learning':<Svg label="A comparison between ordinary fixed-rule software and a learned classifier. A fixed threshold does not by itself constitute artificial intelligence.">
  <text x="28" y="32" fontSize="19" fontWeight="750" fill="#302c52">Rule-based software</text>
  <Node x={30} y={55} label="Input data" sub="Failed attempts"/>
  <Arrow x1={206} y1={87} x2={258} y2={87}/>
  <Node x={263} y={55} label="Explicit rules" sub="if attempts ≥ 5" fill="#e7f3ff" stroke="#93bdec"/>
  <Arrow x1={439} y1={87} x2={493} y2={87}/>
  <Node x={498} y={55} w={190} label="Decision" sub="Require verification" fill="#e0f6ed" stroke="#8bcdb2"/>
  <line x1="32" y1="153" x2="687" y2="153" stroke="#e3dff7" strokeWidth="2"/>
  <text x="28" y="186" fontSize="19" fontWeight="750" fill="#302c52">Machine learning</text>
  <Node x={30} y={210} label="Labeled examples" sub="Synthetic history"/>
  <Arrow x1={206} y1={242} x2={258} y2={242}/>
  <Node x={263} y={210} label="Training" sub="Learn parameters" fill="#e7f3ff" stroke="#93bdec"/>
  <Arrow x1={439} y1={242} x2={493} y2={242}/>
  <Node x={498} y={210} w={190} label="Trained model" sub="Used on new events" fill="#e0f6ed" stroke="#8bcdb2"/>
  <text x="360" y="306" textAnchor="middle" fill="#73718b" fontSize="13">The final policy decision still needs explicit safeguards.</text>
 </Svg>,
 'model-lifecycle':<Svg label="Machine learning lifecycle: prepare data, split into training validation and test sets, train parameters, validate and evaluate, then perform inference on new inputs.">
  <Node x={20} y={36} w={150} label="Data" sub="Collect & prepare"/>
  <Arrow x1={174} y1={68} x2={208} y2={68}/>
  <Node x={214} y={36} w={158} label="Split" sub="Train / validate / test" fill="#e6f2ff" stroke="#95c7eb"/>
  <Arrow x1={377} y1={68} x2={413} y2={68}/>
  <Node x={419} y={36} w={125} label="Train" sub="Learn weights" fill="#e9f9ef" stroke="#8dc9aa"/>
  <Arrow x1={548} y1={68} x2={583} y2={68}/>
  <Node x={588} y={36} w={112} label="Evaluate" sub="Held-out data" fill="#fff2e3" stroke="#ecc48a"/>
  <line x1="22" y1="144" x2="697" y2="144" stroke="#dfdcec" strokeWidth="2" strokeDasharray="7 6"/>
  <text x="26" y="174" fill="#6c5bbf" fontSize="17" fontWeight="750">INFERENCE</text>
  <Node x={36} y={207} w={176} label="New input" sub="Unseen event" fill="#e6f2ff" stroke="#95c7eb"/>
  <Arrow x1={217} y1={239} x2={268} y2={239}/>
  <Node x={273} y={207} w={176} label="Trained model" sub="Fixed parameters"/>
  <Arrow x1={454} y1={239} x2={505} y2={239}/>
  <Node x={510} y={207} w={176} label="Prediction" sub="Score or category" fill="#e9f9ef" stroke="#8dc9aa"/>
  <text x="360" y="309" fontSize="13" textAnchor="middle" fill="#78758a">Use validation for tuning; keep testing independent of training decisions.</text>
 </Svg>,
 'mobile-ai':<Svg label="Mobile image classification: user captures a photo, preprocessing prepares pixels, an on-device or cloud model predicts a category, and the interface displays a result with uncertainty and feedback.">
  <Node x={20} y={105} w={143} h={78} label="Camera" sub="User consent" fill="#e8f3ff" stroke="#9bbfee"/>
  <Arrow x1={168} y1={145} x2={199} y2={145}/>
  <Node x={204} y={105} w={148} h={78} label="Preprocess" sub="Resize / normalize"/>
  <Arrow x1={357} y1={145} x2={388} y2={145}/>
  <Node x={393} y={105} w={140} h={78} label="AI model" sub="Local or cloud" fill="#e6f4ef" stroke="#88cbb2"/>
  <Arrow x1={538} y1={145} x2={569} y2={145}/>
  <Node x={574} y={105} w={128} h={78} label="Result UI" sub="Confidence & review" fill="#fff0df" stroke="#e7bb87"/>
  <text x="360" y="57" fill="#302c52" fontSize="23" fontWeight="750" textAnchor="middle">AI-powered mobile feature</text>
  <rect x="89" y="229" width="546" height="56" rx="14" fill="#f8f5ff" stroke="#c8baf5"/>
  <text x="360" y="250" fill="#6251b2" textAnchor="middle" fontSize="16" fontWeight="700">Privacy, error handling and evaluation</text>
  <text x="360" y="269" fill="#66617f" textAnchor="middle" fontSize="12">Consider these at every stage, not only after deployment.</text>
 </Svg>,
 'ai-selection':<Svg label="AI project selection: define the problem, establish a non-AI baseline, evaluate available data and constraints, then choose a technique and test outcomes.">
  <Node x={18} y={100} w={148} label="User problem" sub="What needs improving?"/>
  <Arrow x1={171} y1={132} x2={202} y2={132}/>
  <Node x={207} y={100} w={150} label="Baseline" sub="Rules or simpler tools" fill="#e7f3ff" stroke="#93bdec"/>
  <Arrow x1={362} y1={132} x2={393} y2={132}/>
  <Node x={398} y={100} w={151} label="Constraints" sub="Data, cost, privacy" fill="#fff2df" stroke="#e6bf83"/>
  <Arrow x1={554} y1={132} x2={583} y2={132}/>
  <Node x={588} y={100} w={114} label="Evaluate" sub="Quality & risk" fill="#e0f6ed" stroke="#8bcdb2"/>
  <text x="360" y="52" fill="#302c52" fontSize="22" fontWeight="750" textAnchor="middle">Choose AI because it solves the problem</text>
  <rect x="110" y="224" width="500" height="50" rx="14" fill="#f2eeff" stroke="#bbabf1"/>
  <text x="360" y="244" fill="#5a4dac" textAnchor="middle" fontSize="15" fontWeight="750">Compare with the baseline and inspect failures</text>
  <text x="360" y="260" fill="#69627f" textAnchor="middle" fontSize="12">A complex model is not automatically the best solution.</text>
 </Svg>
 };
 const descriptions:Record<Kind,string>={
 'ai-map':'Conceptual map only: deep learning belongs to ML. Generative AI is an overlapping category, not a separate strict branch of the hierarchy.',
 'rules-vs-learning':'A fixed-rule program acts on explicit instructions. In ML, training learns a model that can then score new data. A fixed threshold alone is not AI.',
 'model-lifecycle':'Training and evaluation happen before everyday inference on new inputs.',
 'mobile-ai':'A simplified mobile AI pipeline from image capture to user-facing predictions.',
 'ai-selection':'Start with a problem, establish a baseline, consider constraints and evaluate results.'
 };
 return <figure className="learning-visual"><div className="learning-visual-header"><span aria-hidden="true">✦</span> VISUAL EXPLANATION</div>{diagrams[kind]}<figcaption>{caption||descriptions[kind]}</figcaption></figure>;
}
