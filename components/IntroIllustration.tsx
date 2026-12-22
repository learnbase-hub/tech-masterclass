import type {ReactNode} from 'react';

type Kind='everyday-gallery'|'email-cards'|'cat-dog-training'|'camera-story'|'capabilities'|'mistake'|'recap'|'vocabulary';

function Shell({title,subtitle,children}:{title:string;subtitle:string;children:ReactNode}){
 return <figure className="intro-picture"><div className="intro-picture-heading"><strong>{title}</strong><span>{subtitle}</span></div>{children}</figure>;
}
function Cat({color='#d99c62'}:{color?:string}){
 return <svg className="intro-animal" viewBox="0 0 170 140" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Illustration of a cat">
  <path d="M37 47 L43 8 L74 31 L96 32 L128 8 L133 49" fill={color} stroke="#936e5b" strokeWidth="3" strokeLinejoin="round"/>
  <ellipse cx="85" cy="73" rx="60" ry="53" fill={color} stroke="#936e5b" strokeWidth="3"/>
  <ellipse cx="64" cy="69" rx="7" ry="10" fill="#28293d"/><ellipse cx="107" cy="69" rx="7" ry="10" fill="#28293d"/>
  <path d="M78 91 L93 91 L85 99 Z" fill="#a86e71"/><path d="M85 99 Q76 108 68 101 M85 99 Q95 108 103 101" stroke="#684e56" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
  <path d="M50 93 L15 85 M49 101 L15 103 M117 93 L154 85 M118 101 L154 103" stroke="#735859" strokeWidth="2" strokeLinecap="round"/>
  <path d="M42 20 L48 38 L61 32 Z M126 20 L109 32 L122 38 Z" fill="#f3b9b1"/>
 </svg>;
}
function Dog(){
 return <svg className="intro-animal" viewBox="0 0 170 140" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Illustration of a dog">
  <path d="M44 38 C12 8 5 36 30 79 L48 84 M123 38 C153 6 168 37 141 79 L121 84" fill="#ae7450" stroke="#84583e" strokeWidth="3"/>
  <ellipse cx="84" cy="72" rx="56" ry="54" fill="#e6be8a" stroke="#a27d55" strokeWidth="3"/>
  <ellipse cx="64" cy="69" rx="7" ry="9" fill="#27263a"/><ellipse cx="105" cy="69" rx="7" ry="9" fill="#27263a"/>
  <ellipse cx="84" cy="98" rx="26" ry="19" fill="#f5e5d0"/><ellipse cx="84" cy="92" rx="12" ry="8" fill="#4a3d3b"/>
  <path d="M84 99 L84 107 M84 107 Q76 114 69 108 M84 107 Q92 114 100 108" fill="none" stroke="#584646" strokeWidth="2.5"/>
 </svg>;
}
function Photo({animal,label,unseen=false}:{animal:'cat'|'dog';label?:string;unseen?:boolean}){
 return <div className={'intro-photo '+(unseen?'intro-photo-new':'')}>
  <div className="intro-photo-art">{animal==='cat'?<Cat color={unseen?'#a0a1a6':'#d99c62'}/>:<Dog/>}</div>
  <span className="intro-photo-label">{label||'New photo'}</span>
 </div>;
}
function Gallery(){
 const values=[{icon:'📸',title:'Photo recognition',tag:'Learns patterns',detail:'A model predicts what an image shows.',tone:'blue'},{icon:'💬',title:'Writing assistant',tag:'Generates language',detail:'An LLM drafts a new explanation.',tone:'purple'},{icon:'🗺️',title:'Route planning',tag:'Search and planning',detail:'A system explores route options.',tone:'green'},{icon:'⏰',title:'Daily alarm',tag:'No AI necessary',detail:'A fixed time triggers a notification.',tone:'amber'}];
 return <Shell title="AI around us" subtitle="Familiar products can use very different techniques.">
  <div className="intro-gallery">{values.map((v,i)=><div className={'intro-gallery-card intro-tone-'+v.tone} key={i}><div className="intro-gallery-art" aria-hidden="true">{v.icon}</div><div className="intro-gallery-info"><strong>{v.title}</strong><span>{v.tag}</span><p>{v.detail}</p></div></div>)}</div>
  <figcaption>Notice the alarm: automation is not automatically artificial intelligence. Route planning can involve AI methods, but an ordinary shortest-path routine is not necessarily AI.</figcaption>
 </Shell>;
}
function Email(){
 return <Shell title="Why one keyword isn't enough" subtitle="Two emails contain the same word but have different meanings.">
  <div className="intro-emails">
   <div className="intro-email-card"><div className="intro-mail-head"><span aria-hidden="true">✉</span><span>Message A</span></div><strong>Claim your free prize!</strong><p>Congratulations! Act now to collect it.</p><span className="intro-email-flag">Keyword rule: SPAM</span><small>Could be spam</small></div>
   <div className="intro-email-card"><div className="intro-mail-head"><span aria-hidden="true">✉</span><span>Message B</span></div><strong>Your free library book is ready</strong><p>Collect your reserved book tomorrow.</p><span className="intro-email-flag">Keyword rule: SPAM</span><small className="intro-email-warning">But this message could be legitimate!</small></div>
  </div>
  <figcaption>A rule that flags every email containing “free” catches both. An ML classifier may learn richer patterns from labeled examples, but can still make mistakes.</figcaption>
 </Shell>;
}
function CatDog(){
 return <Shell title="See the difference: training vs inference" subtitle="The new photo is deliberately different from the labeled training examples.">
  <div className="intro-animal-stage">
   <div className="intro-animal-section">
    <span className="intro-stage-label">STEP 1 · TRAINING EXAMPLES</span>
    <div className="intro-animal-pair"><Photo animal="cat" label="Cat"/><Photo animal="dog" label="Dog"/></div>
    <p>During training, the model learns patterns from many labeled images.</p>
   </div>
   <div className="intro-stage-connector" aria-hidden="true">→</div>
   <div className="intro-animal-section intro-trained">
    <span className="intro-stage-label">STEP 2 · LEARNED MODEL</span>
    <div className="intro-model-visual" aria-hidden="true"><span>◉</span><strong>Trained model</strong><small>Learned parameters</small></div>
    <p>Training changes numerical parameters. The model does not memorize a single rule for every photo.</p>
   </div>
  </div>
  <div className="intro-inference-stage"><div><span className="intro-stage-label">STEP 3 · NEW PHOTO</span><Photo animal="cat" unseen label="Unseen example"/></div><div className="intro-inference-arrow" aria-hidden="true">→</div><div className="intro-inference-result"><small>Model output</small><strong>Possible: Cat</strong><span>Prediction, not a guarantee</span></div></div>
  <figcaption>Training means learning from examples. Inference means applying the learned model to a new input. These are simplified illustrations, not real classifier output or measured accuracy.</figcaption>
 </Shell>;
}
function Camera(){
 return <Shell title="An Android AI feature, from start to finish" subtitle="A fictional leaf-identification application.">
  <div className="intro-phone-story"><div className="intro-phone"><div className="intro-phone-screen"><small>1 · Capture</small><div className="intro-leaf">🌿</div><span>Choose a photo</span></div></div><span className="intro-phone-arrow" aria-hidden="true">→</span><div className="intro-phone"><div className="intro-phone-screen"><small>2 · Prepare</small><div className="intro-leaf">▦</div><span>Resize / normalize</span></div></div><span className="intro-phone-arrow" aria-hidden="true">→</span><div className="intro-phone"><div className="intro-phone-screen"><small>3 · Predict</small><div className="intro-leaf">◉</div><span>Trained classifier</span></div></div><span className="intro-phone-arrow" aria-hidden="true">→</span><div className="intro-phone"><div className="intro-phone-screen"><small>4 · Display</small><div className="intro-leaf">✓</div><span>Possibly mango leaf</span></div></div></div>
  <figcaption>The app handles permissions, input preparation and the result UI. A trained model supplies only the prediction. If the result is uncertain, show “Unable to identify reliably”.</figcaption>
 </Shell>;
}
function Capabilities(){
 const capabilities=[['👁️','Perception','Recognizing signals or objects'],['💬','Language','Working with written or spoken words'],['🧩','Reasoning','Combining information to solve problems'],['🗺️','Planning','Considering actions and routes']];
 return <Shell title="AI is bigger than chatbots" subtitle="Four broad kinds of tasks studied in AI."><div className="intro-capabilities">{capabilities.map(([emoji,name,detail])=><div className="intro-capability" key={name}><span aria-hidden="true">{emoji}</span><strong>{name}</strong><small>{detail}</small></div>)}</div><figcaption>AI includes several ways of reasoning or learning. Not every application uses a language model.</figcaption></Shell>;
}
function Mistake(){
 return <Shell title="What if an AI model gets it wrong?" subtitle="A model may confidently choose the wrong label.">
  <div className="intro-error-example"><Photo animal="dog" label="Actual: Dog"/><div className="intro-error-output"><span aria-hidden="true">⚠</span><strong>Model predicted: Cat</strong><p>Incorrect. Let the user review the result, and avoid claiming certainty.</p></div></div>
  <figcaption>This is an illustrative mistake, not a measured prediction from an actual model.</figcaption>
 </Shell>;
}
function Vocabulary(){
 const terms=[['📚','Dataset','A collection of examples'],['🏷️','Label','Known answer for an example'],['📌','Feature','An input clue used by a model'],['🧠','Model','Maps inputs to outputs'],['⚙️','Parameter','A learned numerical setting'],['🔄','Training','Adjust parameters with examples'],['🔎','Inference','Use the model on new input']];
 return <Shell title="New words, made easier" subtitle="Learn each term in one short sentence."><div className="intro-terms">{terms.map(([emoji,word,meaning])=><div className="intro-term" key={word}><span aria-hidden="true">{emoji}</span><strong>{word}</strong><small>{meaning}</small></div>)}</div><figcaption>You only need the main idea for now. Upcoming lessons explore the technical details.</figcaption></Shell>;
}
function Recap(){
 const items=[['AI','Many methods, not one app'],['Simple rules','Often enough for fixed tasks'],['Machine learning','Finds patterns from examples'],['Training / inference','Learn first, then use'],['Reliability','Predictions must be checked']];
 return <Shell title="Your five-minute visual recap" subtitle="Explain these five statements in your own words."><div className="intro-recap">{items.map(([a,b],i)=><div className="intro-recap-item" key={i}><span>{i+1}</span><div><strong>{a}</strong><small>{b}</small></div></div>)}</div><figcaption>If you can describe each card using a familiar example, you have the main ideas of this lesson.</figcaption></Shell>;
}
export default function IntroIllustration({kind}:{kind:Kind}){
 switch(kind){case 'everyday-gallery':return <Gallery/>;case 'email-cards':return <Email/>;case 'cat-dog-training':return <CatDog/>;case 'camera-story':return <Camera/>;case 'capabilities':return <Capabilities/>;case 'mistake':return <Mistake/>;case 'vocabulary':return <Vocabulary/>;case 'recap':return <Recap/>;}
}
