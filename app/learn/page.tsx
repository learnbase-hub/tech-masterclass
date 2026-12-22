'use client';

import {useEffect, useMemo, useState} from 'react';
import Intro from '../../content/introduction.mdx';
import AiVsMl from '../../content/ai-vs-ml.mdx';
import TrainingAndInference from '../../content/training-and-inference.mdx';
import AiApplications from '../../content/ai-applications.mdx';
import DataAndFeatures from '../../content/data-and-features.mdx';
import LearningApproaches from '../../content/learning-approaches.mdx';
import ResponsibleAi from '../../content/responsible-ai.mdx';
import AiProjectWorkflow from '../../content/ai-project-workflow.mdx';
import HowModelsPredict from '../../content/how-models-predict.mdx';
import EvaluatingModels from '../../content/evaluating-models.mdx';
import LlmMentalModel from '../../content/llm-mental-model.mdx';
import LessonQuiz, {type QuizQuestion} from '../../components/LessonQuiz';
import AuthNav from '../../components/AuthNav';
import Link from 'next/link';

type Module = {title:string; icon:string; gradient:string; description:string; topics:string[]};
type Saved = {done:string[]; marks:string[]; notes:Record<string,string>; dark:boolean; lastLesson:string};
type View = 'home'|'courses'|'bookmarks'|'revision';
const modules:Module[] = [
{title:'AI Fundamentals',icon:'✦',gradient:'violet',description:'Build a clear foundation in artificial intelligence and how it works.',topics:['Introduction to Artificial Intelligence','AI vs ML vs DL vs GenAI','Data, Features and Labels','How Machines Learn','How AI Models Make Predictions','Training and inference','Evaluating AI Models','How Large Language Models Work','AI applications','AI Reliability and Responsible Use','AI Project Lifecycle']},
{title:'Python for AI',icon:'⌘',gradient:'sky',description:'Get comfortable with Python, data manipulation and visualization.',topics:['Python basics','NumPy','Pandas']},
{title:'Mathematics for AI',icon:'∑',gradient:'peach',description:'Understand the mathematics behind intelligent systems.',topics:['Linear algebra','Probability','Gradients']},
{title:'Machine Learning',icon:'◈',gradient:'mint',description:'Train models, recognize patterns and evaluate predictions.',topics:['Regression','Classification','Clustering']},
{title:'Model Engineering',icon:'▥',gradient:'rose',description:'Improve reliability with good data and model evaluation.',topics:['Evaluation','Feature engineering']},
{title:'Neural Networks',icon:'◎',gradient:'violet',description:'Explore the building blocks behind modern deep learning.',topics:['Perceptrons','Backpropagation']},
{title:'Advanced Deep Learning',icon:'⚡',gradient:'sky',description:'Learn how neural architectures understand complex inputs.',topics:['CNN','Attention','Transformers']},
{title:'LLM Engineering',icon:'☰',gradient:'peach',description:'Understand large language models and prompt techniques.',topics:['Tokenization','Prompt engineering']},
{title:'Advanced Generative AI',icon:'✳',gradient:'mint',description:'Build with embeddings, retrieval and model adaptation.',topics:['Embeddings','RAG','Fine-tuning']},
{title:'Agentic AI',icon:'⌁',gradient:'rose',description:'Connect models with tools and design useful workflows.',topics:['Tool calling','MCP']},
{title:'Production AI',icon:'☁',gradient:'sky',description:'Learn deployment, monitoring and responsible AI security.',topics:['Deployment','AI security']},
{title:'Mobile & Edge AI',icon:'▣',gradient:'violet',description:'Bring efficient AI experiences to Android devices.',topics:['LiteRT','On-device models']}
];
const allTopics=modules.flatMap(m=>m.topics);
const firstLesson=allTopics[0];
const authoredTopics=['Introduction to Artificial Intelligence','AI vs ML vs DL vs GenAI','Data, Features and Labels','How Machines Learn','How AI Models Make Predictions','Training and inference','Evaluating AI Models','How Large Language Models Work','AI applications','AI Reliability and Responsible Use','AI Project Lifecycle'];
const lessonComponents:Record<string,typeof Intro>={
 'Introduction to Artificial Intelligence':Intro,
 'AI vs ML vs DL vs GenAI':AiVsMl,
 'Training and inference':TrainingAndInference,
 'AI applications':AiApplications,
 'Data, Features and Labels':DataAndFeatures,
 'How Machines Learn':LearningApproaches,
 'AI Reliability and Responsible Use':ResponsibleAi,
 'AI Project Lifecycle':AiProjectWorkflow,
 'How AI Models Make Predictions':HowModelsPredict,
 'Evaluating AI Models':EvaluatingModels,
 'How Large Language Models Work':LlmMentalModel
};
const checks:Record<string,QuizQuestion>={
 'Introduction to Artificial Intelligence':{
  question:'Does every AI system need to learn from training data?',
  options:['Yes, all AI models learn from labeled data','No, rule-based and search systems can also be AI','Yes, except when a system runs offline'],
  correct:'No, rule-based and search systems can also be AI',
  explanation:'AI includes rule-based reasoning and planning methods as well as systems trained on data.'
 },
 'AI vs ML vs DL vs GenAI':{
  question:'Which statement best describes large language models?',
  options:['They are identical to all artificial intelligence','They are a kind of generative model used for language tasks','They are always rule-based expert systems'],
  correct:'They are a kind of generative model used for language tasks',
  explanation:'LLMs are an important family of generative models, but AI includes many other approaches.'
 },
 'Training and inference':{
  question:'When are model parameters usually updated to reduce training loss?',
  options:['During training','During ordinary inference','While rendering a mobile UI'],
  correct:'During training',
  explanation:'Training adjusts parameters. Ordinary inference applies the resulting model to new inputs.'
 },
 'Data, Features and Labels':{
  question:'In supervised learning, which item is the label?',
  options:['The input feature used to predict','The target outcome the model learns to predict','A parameter learned from data'],
  correct:'The target outcome the model learns to predict',
  explanation:'In supervised learning, a label is the known target associated with each training example.'
 },
 'How Machines Learn':{
  question:'Which approach learns from rewards provided by an environment?',
  options:['Supervised classification','Unsupervised clustering','Reinforcement learning'],
  correct:'Reinforcement learning',
  explanation:'Reinforcement learning optimizes behavior using feedback from actions and rewards.'
 },
 'AI Reliability and Responsible Use':{
  question:'An LLM confidently suggests a method that does not exist. What should you do?',
  options:['Assume it is correct because the answer sounds certain','Verify official documentation and run tests','Disable all error logging'],
  correct:'Verify official documentation and run tests',
  explanation:'Generated answers can hallucinate. Verify suggested APIs and behavior before use.'
 },
 'AI Project Lifecycle':{
  question:'What is a sound first step before selecting an AI model?',
  options:['Define a measurable problem and create a baseline','Choose the largest available model','Tune on the held-out test dataset'],
  correct:'Define a measurable problem and create a baseline',
  explanation:'Define requirements and a measurable baseline, then evaluate whether a model adds value.'
 },
 'How AI Models Make Predictions':{
  question:'What changes in the learning lab when you train the model?',
  options:['The weights and bias','Only the distance slider','Only the displayed unit'],
  correct:'The weights and bias',
  explanation:'Training updates model parameters to reduce the optimization objective.'
 },
 'Evaluating AI Models':{
  question:'Which metric measures the share of actual positives that were detected?',
  options:['Accuracy','Precision','Recall'],
  correct:'Recall',
  explanation:'Recall is TP/(TP+FN) when the denominator is nonzero.'
 },
 'How Large Language Models Work':{
  question:'Which statement about LLM tokenization is true?',
  options:['A token must be a whole word','A token may be a word fragment or punctuation','A token is always one sentence'],
  correct:'A token may be a word fragment or punctuation',
  explanation:'Tokenization is model-specific; many tokenizers split text into subwords and punctuation.'
 },
 'AI applications':{
  question:'What should come first when designing an AI-powered product feature?',
  options:['Choose the most popular LLM','Define a measurable user problem and baseline','Move all data to the cloud'],
  correct:'Define a measurable user problem and baseline',
  explanation:'Product requirements and measurable outcomes should guide the choice of technology.'
 }
};
const followUpChecks:Record<string,QuizQuestion>={
  "Introduction to Artificial Intelligence": {
    "question": "Is a fixed failed-attempt threshold automatically AI?",
    "options": [
      "Yes, all if-statements are AI",
      "No, an ordinary deterministic rule is not AI by itself",
      "Yes, when running on Android"
    ],
    "correct": "No, an ordinary deterministic rule is not AI by itself",
    "explanation": "A simple threshold is regular software; AI includes broader reasoning and learned approaches."
  },
  "AI vs ML vs DL vs GenAI": {
    "question": "Which task most clearly calls for generative AI?",
    "options": [
      "Enforce credential revocation",
      "Draft a text summary from a verified document",
      "Check whether 5 is greater than 3"
    ],
    "correct": "Draft a text summary from a verified document",
    "explanation": "Generative AI creates content; authorization requires authoritative checks."
  },
  "Data, Features and Labels": {
    "question": "What is a common example of data leakage?",
    "options": [
      "Using future investigation results to predict a past event",
      "Using a permitted feature available at prediction time",
      "Separating training and testing samples"
    ],
    "correct": "Using future investigation results to predict a past event",
    "explanation": "Future information unavailable at prediction time must not leak into training or evaluation."
  },
  "How Machines Learn": {
    "question": "Which approach creates training targets from the data itself?",
    "options": [
      "Self-supervised learning",
      "Only reinforcement learning",
      "Only manual rules"
    ],
    "correct": "Self-supervised learning",
    "explanation": "Self-supervised training derives prediction targets from its data."
  },
  "How AI Models Make Predictions": {
    "question": "Changing the distance slider without training does what?",
    "options": [
      "Retrains parameters",
      "Produces a new prediction with fixed parameters",
      "Changes test labels"
    ],
    "correct": "Produces a new prediction with fixed parameters",
    "explanation": "Moving the slider changes the input during inference."
  },
  "Training and inference": {
    "question": "Does lower training error guarantee strong performance on new data?",
    "options": [
      "Yes",
      "No, overfitting is possible",
      "Only if the app is offline"
    ],
    "correct": "No, overfitting is possible",
    "explanation": "Models need independent validation and testing to assess generalization."
  },
  "Evaluating AI Models": {
    "question": "If every example is predicted normal and 10 actual positives exist, what is recall?",
    "options": [
      "99%",
      "100%",
      "0%"
    ],
    "correct": "0%",
    "explanation": "TP=0 and FN=10, giving recall 0/(0+10)=0."
  },
  "How Large Language Models Work": {
    "question": "Does adding documentation to a prompt normally retrain LLM weights?",
    "options": [
      "Yes",
      "No, it supplies context at inference time",
      "Only when the text is long"
    ],
    "correct": "No, it supplies context at inference time",
    "explanation": "Prompts influence context; fine-tuning updates parameters."
  },
  "AI applications": {
    "question": "For a fixed seven-day reminder, what is a good starting point?",
    "options": [
      "A language model",
      "A scheduling rule",
      "An image classifier"
    ],
    "correct": "A scheduling rule",
    "explanation": "A simple deterministic feature does not need AI."
  },
  "AI Reliability and Responsible Use": {
    "question": "Does an uncalibrated model score of 0.9 prove 90% correctness?",
    "options": [
      "Yes",
      "No, calibration and evaluation are needed",
      "Only in cloud models"
    ],
    "correct": "No, calibration and evaluation are needed",
    "explanation": "Raw scores are not necessarily calibrated probabilities."
  },
  "AI Project Lifecycle": {
    "question": "What should a held-out test set be used for?",
    "options": [
      "Repeatedly tuning parameters",
      "Final independent evaluation",
      "Public prompt examples"
    ],
    "correct": "Final independent evaluation",
    "explanation": "A test set must remain independent from tuning decisions."
  }
};
const initial:Saved={done:[],marks:[],notes:{},dark:false,lastLesson:''};

export default function Home(){
 const [data,setData]=useState<Saved>(initial);
 const [ready,setReady]=useState(false);
 const [view,setView]=useState<View>('home');
 const [active,setActive]=useState('');
 const [query,setQuery]=useState('');
 const [sidebarOpen,setSidebarOpen]=useState(false);
 useEffect(()=>{try{const stored=localStorage.getItem('ai-masterclass');if(stored){const parsed=JSON.parse(stored) as Partial<Saved>;setData({...initial,...parsed,done:Array.isArray(parsed.done)?parsed.done:[],marks:Array.isArray(parsed.marks)?parsed.marks:[],notes:parsed.notes||{}})}}catch{}setReady(true)},[]);
 useEffect(()=>{if(ready)localStorage.setItem('ai-masterclass',JSON.stringify(data))},[data,ready]);
 const progress=Math.round(data.done.length/allTopics.length*100);
 const filtered=useMemo(()=>allTopics.filter(t=>t.toLowerCase().includes(query.trim().toLowerCase())),[query]);
 const nextLesson=authoredTopics.find(t=>!data.done.includes(t))||firstLesson;
 const currentLesson=(data.lastLesson&&authoredTopics.includes(data.lastLesson)?data.lastLesson:nextLesson);
 function navigate(next:View){setView(next);setActive('');setSidebarOpen(false)}
 function openLesson(topic:string){setActive(topic);setSidebarOpen(false);setData(d=>({...d,lastLesson:topic}));window.scrollTo({top:0,behavior:'smooth'})}
 function toggle(key:'done'|'marks',topic:string){setData(d=>({...d,[key]:d[key].includes(topic)?d[key].filter(t=>t!==topic):[...d[key],topic]}))}
 function courseOf(topic:string){return modules.find(m=>m.topics.includes(topic))!}
 const LessonContent=active?lessonComponents[active]:undefined;
 const activeCheck=active?checks[active]:undefined;
 const reviewCheck=active?followUpChecks[active]:undefined;
 const selectedTopics=filtered.filter(t=>view==='bookmarks'?data.marks.includes(t):view==='revision'?data.done.includes(t):true);
 return <div className={'app-shell'+(data.dark?' dark':'')}>
   <header className="topbar">
    <Link href="/" className="brand" aria-label="Back to tutorials home"><span className="brand-mark">✦</span><span>AI<span className="brand-light">Masterclass</span></span></Link>
    <div className="header-actions"><span className="header-label">Your learning space</span><button className="icon-button" title="Toggle color theme" aria-label="Toggle color theme" onClick={()=>setData(d=>({...d,dark:!d.dark}))}>{data.dark?'☀':'☾'}</button><AuthNav/><button className="menu-button" onClick={()=>setSidebarOpen(v=>!v)} aria-label="Toggle navigation">☰</button></div>
   </header>
   <div className="app-layout">
    <aside className={'sidebar'+(sidebarOpen?' sidebar-open':'')}>
     <Link className="catalog-back" href="/">← All tutorials</Link><div className="sidebar-caption">YOUR WORKSPACE</div>
     <nav className="sidebar-nav" aria-label="Main navigation">
      {([{id:'home',symbol:'⌂',label:'Home'},{id:'courses',symbol:'▦',label:'Explore courses'},{id:'bookmarks',symbol:'☆',label:'Bookmarks'},{id:'revision',symbol:'↺',label:'Revision'}] as const).map(item=><button key={item.id} className={'nav-link'+(view===item.id&&!active?' nav-active':'')} onClick={()=>navigate(item.id)}><span>{item.symbol}</span>{item.label}{item.id==='bookmarks'&&data.marks.length>0?<b className="nav-count">{data.marks.length}</b>:null}</button>)}
     </nav>
     <div className="sidebar-heading"><span>YOUR CURRICULUM</span><span>12</span></div>
     <div className="module-list">{modules.map((m,i)=><details key={m.title} open={active?m.topics.includes(active):i===0&&view!=='home'}><summary><span className={'module-dot '+m.gradient}>{m.icon}</span><span className="module-name">{m.title}</span><span className="chevron">⌄</span></summary><div className="module-topics">{m.topics.map(t=><button key={t} className={'topic-link'+(active===t?' topic-active':'')} onClick={()=>openLesson(t)}>{data.done.includes(t)?'✓':'○'} <span>{t}</span></button>)}</div></details>)}</div>
     <div className="sidebar-help"><span>✧ Small steps, big progress</span><p>Build your AI skills one lesson at a time.</p></div>
    </aside>
    <main className="main-area">
     {!active&&view==='home'&&<>
       <div className="welcome-top"><div><span className="eyebrow">YOUR PERSONAL LEARNING DASHBOARD</span><h1>Welcome to your <span className="text-gradient">AI journey.</span> 👋</h1><p className="muted">Explore new ideas, learn at your pace, and turn curiosity into real-world skills.</p></div><span className="welcome-badge">✦ Keep growing</span></div>
       <section className="hero-panel"><div className="hero-copy"><span className="hero-kicker">✦ YOUR NEXT CHAPTER STARTS HERE</span><h2>From curious beginner<br/>to confident AI builder.</h2><p>A clear learning path, bite-sized lessons, and hands-on practice — designed around you.</p><button className="hero-button" onClick={()=>openLesson(currentLesson)}>{data.done.length?'Continue learning':'Start learning'} <span>→</span></button></div><div className="hero-art" aria-hidden="true"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="art-core">✦</div><span className="art-chip chip-one">AI</span><span className="art-chip chip-two">ML</span><span className="art-chip chip-three">✧</span></div></section>
       <div className="stats-grid"><div className="stat-card"><span className="stat-icon purple">▤</span><div><b>{modules.length}</b><span>Learning modules</span></div></div><div className="stat-card"><span className="stat-icon blue">◉</span><div><b>{data.done.length}<em> / {allTopics.length}</em></b><span>Lessons completed</span></div></div><div className="stat-card"><span className="stat-icon orange">★</span><div><b>{data.marks.length}</b><span>Saved for later</span></div></div></div>
       <div className="two-col">
        <section className="content-card continue-card"><div className="section-top"><div><span className="eyebrow">PICK UP WHERE YOU LEFT OFF</span><h2>Continue learning</h2></div><span className="section-symbol">↗</span></div><div className="current-lesson"><span className="lesson-icon">✦</span><div><small>{courseOf(currentLesson).title}</small><h3>{currentLesson}</h3><p>{currentLesson===firstLesson?'Start with the essential ideas behind AI.':'This lesson is ready with practical examples and a quick knowledge check.'}</p></div></div><button className="solid-button" onClick={()=>openLesson(currentLesson)}>Open lesson <span>→</span></button></section>
        <section className="content-card progress-card"><div className="section-top"><div><span className="eyebrow">YOUR ACHIEVEMENT</span><h2>Learning progress</h2></div><span className="section-symbol">◎</span></div><div className="progress-main"><div className="progress-circle" style={{background:'conic-gradient(#7966ec '+progress+'%, var(--ring-track) '+progress+'%)'}}><div><strong>{progress}%</strong><small>Complete</small></div></div><div className="progress-details"><h3>You're building momentum!</h3><p>{data.done.length===0?'Complete your first lesson to begin tracking your progress.':'Every lesson is progress. Keep going at your own pace.'}</p><span>{data.done.length} of {allTopics.length} lessons</span></div></div></section>
       </div>
       <div className="section-heading"><div><span className="eyebrow">EXPLORE AND DISCOVER</span><h2>Explore learning paths</h2><p className="muted">Start with the fundamentals and grow into advanced AI engineering.</p></div><button className="text-button" onClick={()=>navigate('courses')}>View all modules →</button></div>
       <div className="course-grid">{modules.slice(0,6).map((m,i)=><button className="course-card" key={m.title} onClick={()=>openLesson(m.topics[0])}><div className={'course-visual '+m.gradient}><span>{m.icon}</span><i>0{i+1}</i></div><div className="course-body"><small>MODULE {String(i+1).padStart(2,'0')}</small><h3>{m.title}</h3><p>{m.description}</p><div className="course-foot"><span>{m.topics.length} topics</span><b>Explore →</b></div></div></button>)}</div>
       <section className="tip-panel"><span>💡</span><div><h3>A tip for your learning journey</h3><p>Learn a concept, explain it in your own words, then try a small practical example. Save tricky topics to revisit later.</p></div><button onClick={()=>navigate('revision')}>My revision →</button></section>
      </>}
     {!active&&view!=='home'&&<>
      <div className="page-heading"><span className="eyebrow">{view==='courses'?'YOUR ROADMAP':view==='bookmarks'?'YOUR SAVED LESSONS':'REINFORCE YOUR LEARNING'}</span><h1>{view==='courses'?'Explore courses':view==='bookmarks'?'Bookmarks':'Revision center'}</h1><p className="muted">{view==='courses'?'Find the topics you want to learn.':view==='bookmarks'?'A place for lessons you want to revisit.':'Review lessons you have marked as completed.'}</p></div>
      <label className="search-field"><span>⌕</span><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search topics…" aria-label="Search topics"/></label>
      {selectedTopics.length===0?<div className="empty-state"><span>✦</span><h2>Nothing here just yet</h2><p>{query?'Try a different search.':view==='bookmarks'?'Bookmark a lesson to see it here.':'Complete a lesson to add it to revision.'}</p><button className="solid-button" onClick={()=>navigate('courses')}>Explore courses</button></div>:<div className="topic-grid">{selectedTopics.map(t=><button key={t} className="topic-card" onClick={()=>openLesson(t)}><span className={'module-dot '+courseOf(t).gradient}>{courseOf(t).icon}</span><span><small>{courseOf(t).title}</small><strong>{t}</strong></span><span className="topic-arrow">→</span></button>)}</div>}
     </>}
     {active&&<>
      <div className="breadcrumb"><button onClick={()=>navigate('home')}>Home</button><span>›</span><button onClick={()=>navigate('courses')}>{courseOf(active).title}</button><span>›</span><b>{active}</b></div>
      <div className="lesson-heading"><div><span className="eyebrow">LESSON {String(allTopics.indexOf(active)+1).padStart(2,'0')} · {courseOf(active).title.toUpperCase()}</span><h1>{active}</h1><p className="muted">Take your time. Learn, reflect and practice.</p></div><button className={'bookmark-button'+(data.marks.includes(active)?' saved':'')} onClick={()=>toggle('marks',active)}>{data.marks.includes(active)?'★ Saved':'☆ Bookmark'}</button></div>
      <div className="lesson-layout"><div>
       <section className="content-card lesson-content">{LessonContent?<article className="lesson-article"><LessonContent/></article>:<div className="empty-lesson"><span>✍</span><h2>Lesson content coming soon</h2><p>This topic is on our roadmap. Detailed explanations, visualizations and hands-on exercises will be added as the course develops.</p><button className="outline-button" onClick={()=>openLesson(firstLesson)}>Read the first lesson →</button></div>}</section>
       {activeCheck&&reviewCheck&&<LessonQuiz key={active} questions={[activeCheck,reviewCheck]}/>}
       <section className="content-card notes-card"><div className="section-top"><h2>✎ My lesson notes</h2><span className="saved-hint">Saved on this device</span></div><textarea aria-label="Personal lesson notes" placeholder="Write down the ideas you want to remember…" value={data.notes[active]||''} onChange={e=>setData(d=>({...d,notes:{...d.notes,[active]:e.target.value}}))}/></section>
       <div className="lesson-actions"><button className="outline-button" disabled={allTopics.indexOf(active)===0} onClick={()=>openLesson(allTopics[allTopics.indexOf(active)-1])}>← Previous</button><button className="outline-button" disabled={allTopics.indexOf(active)===allTopics.length-1} onClick={()=>openLesson(allTopics[allTopics.indexOf(active)+1])}>Next lesson →</button></div>
      </div><aside className="lesson-rail"><div className="content-card"><span className="eyebrow">YOUR LESSON STATUS</span><h3>{data.done.includes(active)?'✓ Completed':'In progress'}</h3><p>{LessonContent?'Complete the lesson after reviewing the concepts and exercise.':'This lesson is still being developed.'}</p><button className="solid-button" disabled={!LessonContent} onClick={()=>toggle('done',active)}>{data.done.includes(active)?'Mark incomplete':'Mark as complete'}</button></div><div className="content-card"><span className="eyebrow">REVISIT LATER</span><p>Bookmark topics you want to review again.</p><button className="outline-button" onClick={()=>toggle('marks',active)}>{data.marks.includes(active)?'Remove bookmark':'Save lesson ☆'}</button></div></aside></div>
     </>}
    </main>
   </div>
 </div>
}
