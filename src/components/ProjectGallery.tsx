import { useState } from 'react';
import { ArrowUpRight, Github, Download, HeartPulse, Building2, Anchor, Wallet, Gamepad2, ScanLine, Smartphone, Network, Terminal, CalendarDays, Flame, Lock } from 'lucide-react';
import { categories, projects, projectDownloads, github, email, type Project } from '../data';

const categoryLabels: Record<string,string> = { Freelance:'Client apps', Vibecoded:'Experiments', Internship:'Internship', 'Other Projects':'Other work', Packages:'Developer tools' };
const designs = {
  nercha: { icon: Flame, color: '#c9a2ef', detail:'Worship & content', variant:'soft' },
  estate: { icon: Building2, color: '#e4bc90', detail:'Real estate & events', variant:'blocks' },
  hellenic: { icon: Anchor, color: '#9db7fa', detail:'Attendance & operations', variant:'waves' },
  world: { icon: Gamepad2, color: '#c7e494', detail:'Offline island adventure', variant:'terrain' },
  mimic: { icon: ScanLine, color: '#9de6e0', detail:'Motion capture prototype', variant:'scan' },
  wallet: { icon: Wallet, color: '#aec7f4', detail:'Mobile client app', variant:'blocks' },
  blood: { icon: HeartPulse, color: '#efaaa9', detail:'Mobile client app', variant:'soft' },
  designer: { icon: Smartphone, color: '#dccef6', detail:'Android UI experiment', variant:'scan' },
  like: { icon: Network, color: '#ccfa93', detail:'Offline-first networking', variant:'network' },
  devtool: { icon: Terminal, color: '#b4c3ef', detail:'Developer tooling', variant:'scan' },
  calendar: { icon: CalendarDays, color: '#f0cb9b', detail:'Custom calendar UI', variant:'blocks' },
};
function ProjectArtwork({project}: {project:Project}) {
  const design = designs[project.visual as keyof typeof designs];
  const Icon = design.icon;
  return <div className={'project-art art-'+design.variant} style={{ '--art-accent':design.color } as React.CSSProperties} aria-hidden="true">
    <div className="art-grid"/><div className="art-halo"/><div className="art-shape shape-a"/><div className="art-shape shape-b"/><div className="art-shape shape-c"/>
    <div className="art-icon"><Icon size={42} strokeWidth={1.25}/></div>
    <div className="art-subtitle">{design.detail}</div>
  </div>;
}
function ProjectCard({project:p}: {project:Project}) {
  const external = !p.private;
  const href = p.private ? 'mailto:'+email+'?subject='+encodeURIComponent('Project enquiry: '+p.name) : p.link;
  return <article className="project-card">
    <ProjectArtwork project={p}/>
    <div className="project-info">
      <div className="project-meta"><span className={'project-status '+(p.status==='In production'||p.status==='Published package'?'live':'')}><i/>{p.status}</span><span>{categoryLabels[p.category]}</span></div>
      <h3>{p.name}</h3>
      <p>{p.description}</p>
      <ul className="tags" aria-label={p.name+' technologies'}>{p.tags.map(t=><li key={t}>{t}</li>)}</ul>
      {!!projectDownloads[p.name]?.length && <div className="store-links">{projectDownloads[p.name].map(link=><a key={link.href} href={link.href} target="_blank" rel="noreferrer" aria-label={p.name+': '+link.label}><Download size={13}/>{link.label}<ArrowUpRight size={13}/></a>)}</div>}
      <div className="card-footer">
        <a className="card-link" href={href} {...(external?{target:'_blank',rel:'noreferrer'}:{})}>{p.label}<ArrowUpRight size={17}/></a>
        {p.private?<span className="private-label" title="Client source code is private"><Lock size={14}/> Private</span>:<a className="icon-button" href={github+'/'+p.repo} target="_blank" rel="noreferrer" aria-label={p.name+' source on GitHub'}><Github size={19}/></a>}
      </div>
    </div>
  </article>;
}
export default function ProjectGallery() {
  const [filter,setFilter]=useState('All');
  const sorted = [...projects].sort((a,b)=>categories.findIndex(c=>c.name===a.category)-categories.findIndex(c=>c.name===b.category));
  const visible = sorted.filter(p=>filter==='All'||p.category===filter);
  return <section id="work" className="section-shell work-section">
    <div className="section-heading"><div><span className="section-label"><i/> SELECTED WORK</span><h2>Built to be <em>used.</em></h2></div><p>From production client applications to developer tools and experiments — a look at what I build, how I think, and what I’m learning.</p></div>
    <div className="gallery-toolbar"><div className="filters" role="group" aria-label="Filter projects">{['All',...categories.map(c=>c.name)].map(category=><button key={category} type="button" onClick={()=>setFilter(category)} aria-pressed={filter===category} className={filter===category?'selected':''}>{category==='All'?'All projects':categoryLabels[category]}<span>{category==='All'?projects.length:projects.filter(p=>p.category===category).length}</span></button>)}</div><a className="text-link" href={github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={16}/></a></div>
    <div className="sr-only" role="status">{visible.length} projects shown</div>
    <div className="project-grid">{visible.map(p=><ProjectCard key={p.name} project={p}/>)}</div>
    <p className="gallery-note">Artwork is illustrative. Client application source code remains private; public projects link directly to their repositories or releases.</p>
  </section>;
}
