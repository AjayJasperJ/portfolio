import { useEffect, useState } from 'react';
import { ArrowDown, ArrowDownRight, ArrowUp, ArrowUpRight, Code2, Download, Github, Layers3, Mail, Menu, Smartphone, WifiOff, X, MapPin, Linkedin, Copy, Check, Moon, Sun } from 'lucide-react';
import CursorSmoke from './components/CursorSmoke';
import ProjectGallery from './components/ProjectGallery';
import { email, github, linkedin, resume, projects } from './data';
import './portfolio.css';
import './light-theme.css';

const nav = [['Work','work'],['About','about'],['Experience','experience'],['Contact','contact']];
const skills = [
  { icon: Smartphone, title:'Mobile experiences', text:'Flutter, Dart, Android and iOS. Responsive UI, app migrations and production delivery.', items:['Flutter','Dart','Android','iOS'] },
  { icon: WifiOff, title:'Resilient data', text:'Offline-first architecture, connectivity-aware networking, caching and reliable REST integrations.', items:['Dio','Hive','REST APIs','Caching'] },
  { icon: Layers3, title:'Systems & architecture', text:'Reusable components, clean architecture, state management and pragmatic unit testing.', items:['Clean architecture','State management','Testing'] },
  { icon: Code2, title:'Engineering workflow', text:'Performance tuning, debugging, Git, and specification-driven AI-assisted development.', items:['Git','Debugging','Performance','AI tooling'] },
];
const experience = [
  {date:'Oct 2025 — Present', role:'Flutter Developer', company:'Wibits Web Solutions LLP', location:'Nagercoil', description:'Develop and maintain production Flutter applications backed by REST APIs and complex business workflows. Migrate existing apps to Flutter, create reusable components, and improve performance and code quality.',current:true},
  {date:'Independent projects', role:'Freelance Flutter Developer', company:'Client applications',location:'',description:'Delivered mobile applications across spiritual worship, real estate event management, and shipping attendance management: Nercha, NearEstate, and Hellenic.',current:false},
  {date:'Aug 2024 — Feb 2025', role:'Flutter App Development Trainee', company:'Srishti Innovative',location:'Trivandrum',description:'Completed a six-month practical Flutter internship, earning an A+ performance grade for the internship project.',current:false},
  {date:'2020 — 2024', role:'B.E. Computer Science & Engineering', company:'Ponjesly College of Engineering',location:'Nagercoil',description:'Built a foundation in software development and computer science.',current:false},
];

type Theme = 'dark' | 'light';

function Header({theme,onToggleTheme}: {theme:Theme;onToggleTheme:()=>void}){
  const [menu,setMenu]=useState(false);
  const [active,setActive]=useState('home');
  useEffect(()=>{
    const observer=new IntersectionObserver(entries=>{
      const visible=entries.filter(e=>e.isIntersecting).sort((a,b)=>b.intersectionRatio-a.intersectionRatio);
      if(visible[0])setActive(visible[0].target.id);
    },{rootMargin:'-18% 0px -55% 0px'});
    ['home',...nav.map(([,id])=>id)].forEach(id=>{const el=document.getElementById(id);if(el)observer.observe(el);});
    return ()=>observer.disconnect();
  },[]);
  useEffect(()=>{
    if(!menu)return;
    const close=(e:KeyboardEvent)=>{if(e.key==='Escape')setMenu(false);};
    window.addEventListener('keydown',close);
    return ()=>window.removeEventListener('keydown',close);
  },[menu]);
  return <header className="site-header"><div className="header-inner">
    <a className="brand" href="#home" aria-label="Ajay Jasper J home" onClick={()=>setMenu(false)}><span className="brand-mark">aj<span>.</span></span><span className="brand-name">AJAY JASPER J<small>FLUTTER DEVELOPER</small></span></a>
    <nav id="navigation" className={menu?'nav-links is-open':'nav-links'} aria-label="Main navigation">{nav.map(([label,id])=><a onClick={()=>setMenu(false)} href={'#'+id} key={id} aria-current={active===id?'location':undefined}>{label}</a>)}</nav>
    <div className="header-actions">
      <button className="theme-toggle" type="button" aria-label={theme==='dark'?'Switch to light mode':'Switch to dark mode'} title={theme==='dark'?'Switch to light mode':'Switch to dark mode'} onClick={onToggleTheme}>{theme==='dark'?<Sun size={18}/>:<Moon size={18}/>}<span>{theme==='dark'?'Light':'Dark'}</span></button>
      <a className="header-cta" href={'mailto:'+email}>Let's talk <ArrowUpRight size={17}/></a>
      <button className="menu-button" aria-expanded={menu} aria-controls="navigation" aria-label={menu?'Close menu':'Open menu'} onClick={()=>setMenu(v=>!v)}>{menu?<X/>:<Menu/>}</button>
    </div>
  </div></header>;
}

function Contact(){
  const [copy,setCopy]=useState(false);
  const [failed,setFailed]=useState(false);
  useEffect(()=>{if(!copy)return;const t=window.setTimeout(()=>setCopy(false),2200);return()=>window.clearTimeout(t);},[copy]);
  const copyEmail=async()=>{try{await navigator.clipboard.writeText(email);setCopy(true);setFailed(false);}catch{setFailed(true);}};
  return <section id="contact" className="contact-section"><div className="section-shell contact-inner">
    <span className="section-label"><i/> GET IN TOUCH</span>
    <div className="contact-main"><h2>Let’s build<br/>something <em>good.</em></h2><a href={'mailto:'+email} className="contact-arrow" aria-label="Email Ajay"><ArrowUpRight strokeWidth={1.3}/></a></div>
    <div className="contact-bottom"><p>I’m open to meaningful mobile development opportunities, interesting projects, and good conversations.</p><div className="contact-links"><div className="email-row"><a href={'mailto:'+email}><Mail size={18}/> {email}</a><button className="icon-button" type="button" title="Copy email" aria-label="Copy email address" onClick={copyEmail}>{copy?<Check size={18}/>:<Copy size={18}/>}</button></div><div className="copy-notice" role="status">{copy?'Email copied':failed?'Could not copy. You can select the email address.':''}</div><div className="social-links"><a href={github} target="_blank" rel="noreferrer"><Github size={17}/> GitHub <ArrowUpRight size={14}/></a><a href={linkedin} target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn <ArrowUpRight size={14}/></a></div></div></div>
  </div></section>;
}

export default function App(){
  // The head script restores an explicitly saved preference before the first paint.
  const [theme,setTheme]=useState<Theme>(()=>document.documentElement.dataset.theme==='light'?'light':'dark');
  useEffect(()=>{
    document.documentElement.dataset.theme=theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content',theme==='light'?'#f7f5ec':'#0b0e0c');
    try{localStorage.setItem('ajay-portfolio-theme-v2',theme);}catch{/* Storage may be disabled. */}
  },[theme]);
  const [motion,setMotion]=useState(()=>!window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  useEffect(()=>{
    const toggle=window.matchMedia('(prefers-reduced-motion: reduce)');
    const change=(e:MediaQueryListEvent)=>setMotion(!e.matches);
    toggle.addEventListener('change',change);
    return()=>toggle.removeEventListener('change',change);
  },[]);
  useEffect(()=>{
    document.documentElement.dataset.motion=motion?'on':'off';
  },[motion]);
  useEffect(()=>{
    if(!motion)return;
    // Keep content visible until an intersection observer is available.
    const targets=Array.from(document.querySelectorAll<HTMLElement>('.section-heading,.skill-card,.experience-item'));
    const observer=new IntersectionObserver(entries=>{
      for(const e of entries)if(e.isIntersecting){e.target.classList.add('revealed');observer.unobserve(e.target);}
    },{threshold:.13});
    for(const target of targets){if(target.getBoundingClientRect().top>innerHeight)target.classList.add('reveal-ready');observer.observe(target);}
    return()=>{observer.disconnect();targets.forEach(t=>t.classList.remove('reveal-ready','revealed'));};
  },[motion]);
  return <>
    <a href="#main" className="skip-link">Skip to content</a>
    <CursorSmoke enabled={motion} theme={theme}/>
    <Header theme={theme} onToggleTheme={()=>setTheme(t=>t==='dark'?'light':'dark')}/>
    <main id="main">
      <section id="home" className="hero section-shell">
        <div className="hero-copy">
          <div className="hero-location"><span className="availability"><i/> Open to opportunities</span><span><MapPin size={14}/> Tamil Nadu, India</span></div>
          <p className="hero-name">Hello, I’m Ajay Jasper J.</p>
          <h1>Engineering<br/>mobile <em>experiences.</em></h1>
          <p className="hero-description">Flutter developer building production Android &amp; iOS applications, offline-first systems, and developer tools with thoughtful interfaces.</p>
          <div className="hero-actions"><a className="button primary" href="#work">Explore my work <ArrowDownRight size={19}/></a><a className="button secondary" href={resume} download="AjayJasperJ_Resume.pdf"><Download size={18}/> Résumé</a></div>
          <div className="hero-social"><a href={github} target="_blank" rel="noreferrer" aria-label="GitHub profile"><Github size={20}/></a><a href={linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile"><Linkedin size={20}/></a><a href={'mailto:'+email} aria-label="Email Ajay"><Mail size={20}/></a></div>
        </div>
        <img className="hero-portrait" src={`${import.meta.env.BASE_URL}ajay-portrait.webp`} alt="Portrait of Ajay Jasper J" width={1100} height={1005} decoding="async" fetchPriority="high" draggable={false}/>
        <div className="hero-footer"><a href="#work" className="scroll-prompt"><ArrowDown size={16}/> Scroll to explore</a><div className="hero-stats"><span><strong>03</strong> Production client apps</span><span><strong>{projects.length}</strong> Selected projects</span></div></div>
      </section>
      <ProjectGallery/>
      <section id="about" className="section-shell about-section">
        <div className="section-heading"><div><span className="section-label"><i/> ABOUT ME</span><h2>Code with<br/><em>intent.</em></h2></div><div className="about-copy"><p>I’m a Flutter developer based in Marthandam, Tamil Nadu. My work spans production mobile apps, freelance client projects, CRM workflows, and migrations from other frameworks to Flutter.</p><p>I care about the details beyond the UI: how data flows, what happens offline, and how easy it is for the next developer to build on the code.</p><a href={resume} className="text-link" download="AjayJasperJ_Resume.pdf">View my résumé <ArrowUpRight size={17}/></a></div></div>
        <div className="skills-grid">{skills.map(({icon:Icon,title,text,items})=><article className="skill-card" key={title}><div className="skill-icon"><Icon size={25} strokeWidth={1.6}/></div><h3>{title}</h3><p>{text}</p><ul className="tags">{items.map(item=><li key={item}>{item}</li>)}</ul></article>)}</div>
      </section>
      <section id="experience" className="section-shell experience-section">
        <div className="experience-intro"><span className="section-label"><i/> EXPERIENCE</span><h2>Learning.<br/><em>Building.<br/>Shipping.</em></h2><p>Growing through real client work, product development, and hands-on engineering.</p><a className="button secondary" href={resume} download="AjayJasperJ_Resume.pdf"><Download size={17}/> Full résumé</a></div>
        <div className="timeline">{experience.map(e=><article className="experience-item" key={e.role}><div className="timeline-dot"/><div className="experience-date">{e.date}{e.current&&<span className="current"><i/> Current</span>}</div><h3>{e.role}</h3><div className="experience-company">{e.company}{e.location&&<span> · {e.location}</span>}</div><p>{e.description}</p></article>)}</div>
      </section>
      <Contact/>
    </main>
    <footer className="site-footer"><div className="section-shell"><a href="#home" className="brand" aria-label="Back to home"><span className="brand-mark">aj<span>.</span></span></a><span>© {new Date().getFullYear()} Ajay Jasper J</span><a className="text-link" href="#home">Back to top <ArrowUp size={17}/></a></div></footer>
  </>;
}
