import ContactPage from './pages/ContactPage.jsx';
import './styles/pages.css';
import useScrollReveal from './hooks/useScrollReveal.js';
import useSmoothWheel from './hooks/useSmoothWheel.js';
import Footer from './components/Footer.jsx';
import Articles from './components/Articles.jsx';
import Feedback from './components/Feedback.jsx';
import React,{useState,useEffect} from 'react';
import {createRoot} from 'react-dom/client';
import {motion,AnimatePresence,MotionConfig} from 'framer-motion';
import './styles/style.css';
import './styles/work.css';
import WorkAndServices from './components/WorkAndServices.jsx';
import AboutIntro from './components/AboutIntro.jsx';
import './styles/buttons.css';
import catalog from './data/projects.json';
const dashboards = catalog.filter(project => project.type.endsWith('Power BI'));
const projects = catalog.filter(project => !dashboards.includes(project));
const featuredProjects = projects.slice(0, 4);
const faqs = [
  ['How long does a typical project take?', 'A focused flow takes less time than a full product redesign. Once we review the scope, I share a timeline with milestones for design, feedback and handoff.'],
  ['What does your design process look like?', 'I map the workflow with your team, explore it in wireframes, then refine the interface and build a clickable prototype for review.'],
  ['Do you offer revisions?', 'We can plan feedback rounds around the key milestones and agree on the revision scope before starting.'],
  ['Do you provide post-launch support?', 'We can discuss design QA, usability improvements and ongoing support when we define the project scope.']
];
const nav=[['About','/#about'],['Services','/#services'],['Portfolio','/portfolio/'],['Contact','/contact/']];
function Button({children,href='/contact/'}){return <a className="cta" href={href}><span>{children}</span><span aria-hidden="true">&rarr;</span></a>}
function Mockup({p}){return <div className="mock" style={{background:p.color}} aria-label={'Concept illustration for '+p.name}><div className="mock-window"><div className="mock-side"><b>◈ {p.name}</b>{p.labels.map(x=><span key={x}>{x}</span>)}</div><div className="mock-main"><small>WORKSPACE / OVERVIEW</small><h3>{p.labels[0]} overview</h3><div className="mock-stats">{p.labels.map(x=><div key={x}><small>{x}</small><strong>—</strong></div>)}</div><div className="mock-chart">{[32,52,42,75,61,89,70,95,82,68,91,100].map((h,i)=><i key={i} style={{height:h+'%'}}/>)}</div><div className="mock-lines"><i/><i/><i/></div></div></div><span className="concept">Illustrative UI concept</span></div>}
function ProjectArtwork({project, index = 0, eager = false, card = false}) {
  const [failed, setFailed] = useState(false);
  const illustration = !card && project.caseIllustrations[index - project.images.length];
  const src = project.images[index] || illustration?.src;
  if (!src || failed) return <Mockup p={project}/>;
  const artwork = <img className="project-artwork" src={src}
    alt={illustration?.alt || project.name + (index ? ' project screen ' + (index + 1) : ' design preview')}
    loading={eager ? 'eager' : 'lazy'} decoding="async" onError={() => setFailed(true)}/>;
  if (!card) return artwork;
  return <div className="project-thumbnail" style={{backgroundColor: project.color}}>
    <img className="project-thumbnail__wash" src={src} alt="" loading="lazy" decoding="async"/>
    {artwork}
  </div>;
}
function ProjectList({items, onSelect}) {
  const list = React.useRef(null);
  useScrollReveal(list, '.selected-work__card');
  return (
  <div className="selected-work__list" ref={list}>
    {items.map((project, index) => (
      <article className="selected-work__card" key={project.name}>
        <h3>{project.name}</h3>
        <span className="selected-work__number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
        <div className="selected-work__copy">
          <p>{project.desc}</p>
          <a className="cta" href={'/project/?id=' + encodeURIComponent(project.name.toLowerCase().replace(/[^a-z0-9]+/g, '-'))} aria-label={'Explore ' + project.name}>
            <span>Explore Project</span><span aria-hidden="true">&#8594;</span>
          </a>
        </div>
        <div className="selected-work__visual"><ProjectArtwork project={project} card/></div>
      </article>
    ))}
  </div>
  );
}

const collections = {
  'All Projects': [...projects, ...dashboards],
  'Designs': projects,
  'Data Dashboards': dashboards,
};

function PortfolioGallery({onSelect}) {
  const [filter, setFilter] = useState('All Projects');
  return <div className="portfolio-gallery">
    <div className="portfolio-filters" role="group" aria-label="Filter projects">
      {Object.keys(collections).map(label => (
        <button key={label} type="button" aria-pressed={filter === label} onClick={() => setFilter(label)}>
          {filter === label && <motion.span className="filter-pill" layoutId="portfolio-filter-pill"
            transition={{ type: 'spring', stiffness: 400, damping: 36 }} aria-hidden="true" />}
          <span>{label}</span>
        </button>
      ))}
    </div>
    <div key={filter} className="portfolio-results">
      <ProjectList items={collections[filter]} onSelect={onSelect}/>
    </div>
  </div>;
}

function ProjectDetails({project}) {
  return <article className="inner-page case-article">
    <div className="case-column">
      <span className="case-label">{project.type}</span>
      <h1>{project.name}</h1>
      <p className="case-summary">{project.desc}</p>
      <div className="case-cover"><ProjectArtwork project={project} eager/></div>
      <h2>Where the journey started</h2>
      <p>{project.challenge}</p>
      <h2>My role</h2>
      <p>{project.role}</p>
      <h2>Designing the experience</h2>
      <p>{project.detail}</p>
      <div className="case-pair">
        {[1, 2].map(index => <figure key={index}>
          <ProjectArtwork project={project} index={index}/>
        </figure>)}
      </div>
      <h2>Design decisions</h2>
      <p>{project.design}</p>
      <h2>Final thoughts</h2>
      <p>{project.closing}</p>
      <a className="cta" href="/portfolio/"><span>Go Back</span><span aria-hidden="true">&larr;</span></a>
    </div>
  </article>;
}

function PageTitle({children}) {
  return <div className="page-title"><h1>{children}</h1><Button href="/">Back to Home</Button></div>;
}

const page = location.pathname.split('/')[1];
const projectSlug = new URLSearchParams(location.search).get('id') ||
  (location.pathname.split('/')[1] === 'project' ? location.pathname.split('/').filter(Boolean)[1] : null);
const allProjects = [...projects, ...dashboards];
const currentProject = allProjects.find(project =>
  project.name.toLowerCase().replace(/[^a-z0-9]+/g, '-') === projectSlug
);
function App(){useSmoothWheel();useScrollReveal();const [menu,setMenu]=useState(false),[active,setActive]=useState(null),[faq,setFaq]=useState(0);useEffect(()=>{if(!active)return;const fn=e=>{if(e.key==='Escape')setActive(null)};window.addEventListener('keydown',fn);return()=>window.removeEventListener('keydown',fn)},[active]);return <MotionConfig reducedMotion="user"><header><a className="brand" href="/">KP<span>✳</span></a><button className="menu-toggle" aria-expanded={menu} onClick={()=>setMenu(!menu)}>{menu?'Close':'Menu'}</button><nav className={menu?'open':''}>{nav.map(([label,id])=><a key={id} href={id} onClick={()=>setMenu(false)}>{label}</a>)}</nav><div className="nav-contact"><Button>Get In Touch</Button></div></header><main id="home">{page === 'project' ? (
  currentProject ? <ProjectDetails project={currentProject}/> : <section className="inner-page"><PageTitle>Project not found</PageTitle><Button href="/portfolio/">Browse projects</Button></section>
) : page === 'portfolio' ? (
  <section className="inner-page selected-work"><div className="portfolio-introduction">
    <h1>Design Moves<br />Brands Forward</h1>
    <p>Thoughts, perspectives, and ideas shaping modern brands and digital experiences.</p>
  </div><PortfolioGallery onSelect={setActive}/></section>
) : page === 'contact' ? (
  <section className="inner-page"><PageTitle>Contact Us</PageTitle><ContactPage/></section>
) : <><AboutIntro contact={<Button>Get In Touch</Button>} projectCount={featuredProjects.length}/><WorkAndServices feedback={<Feedback renderPreview={name => <Mockup p={projects.find(project => project.name === name)}/>}/>} contact={<Button>Start A Project</Button>} renderPreview={visual => <Mockup p={featuredProjects[visual === "web" ? 0 : 1]}/>}><section id="work" className="selected-work" aria-labelledby="work-title">
  <div className="selected-work__heading">
    <span className="portfolio-about__label"><span aria-hidden="true">&#10023;</span> My Portfolio</span>
    <h2 id="work-title">Projects That<br />Delivered Real Impact</h2>
  </div>
  <ProjectList items={featuredProjects} onSelect={setActive}/>
  <div className="all-projects"><Button href="/portfolio/">View all projects</Button></div>
</section></WorkAndServices><section className="collaboration-faq" aria-labelledby="faq-title">
  <div className="collaboration-faq__intro">
    <span>FAQ</span>
    <h2 id="faq-title">Got questions about working together?</h2>
    <Button>Get In Touch</Button>
  </div>
  <div className="collaboration-faq__questions">
    {faqs.map(([question, answer], index) => (
      <div className="collaboration-faq__item" key={question}>
        <h3><button aria-expanded={faq === index} aria-controls={'faq-answer-' + index} onClick={() => setFaq(faq === index ? -1 : index)}>
          {question}<span aria-hidden="true">{faq === index ? '\u2212' : '+'}</span>
        </button></h3>
        <div id={'faq-answer-' + index} className="faq-answer" data-open={faq === index} aria-hidden={faq !== index}><div><p>{answer}</p></div></div>
      </div>
    ))}
  </div>
</section><Articles/></>}</main><Footer/><AnimatePresence>{active&&<motion.div className="overlay" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={()=>setActive(null)}><motion.article role="dialog" aria-modal="true" aria-label={active.name} className="dialog" initial={{y:30}} animate={{y:0}} exit={{y:30}} onClick={e=>e.stopPropagation()}><button autoFocus className="close" onClick={()=>setActive(null)} aria-label="Close project">×</button><Mockup p={active}/><small>{active.type}</small><h2>{active.name}</h2><p>{active.desc}</p><p>{active.detail}</p></motion.article></motion.div>}</AnimatePresence></MotionConfig>}
createRoot(document.getElementById('root')).render(<App/>);
