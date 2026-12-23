import { useEffect, useRef, useState } from "react";
import {
  ArrowDown, ArrowUp, ArrowUpRight, ChevronLeft, ChevronRight, Download,
  Github, Gitlab, HeartPulse, Mail, MapPin, Menu, Plus, ReceiptText, CalendarDays, X,
} from "lucide-react";
import { AI_TOOLS, EDUCATION, EXPERIENCE, LANGUAGES, PROFILE, PROJECTS, SKILLS, type Project } from "./portfolio";

const sections = ["Projects", "About", "Experience", "Skills", "Contact"];
const releases = PROJECTS.filter(p => p.apkPure);

function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    function dismiss(e: PointerEvent) {
      if (e.target instanceof Element && !e.target.closest("header")) setOpen(false);
    }
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, [open]);
  useEffect(() => {
    const blocks = sections.map(name => document.getElementById(name.toLowerCase())!);
    function track() {
      const reached = blocks.filter(el => el.getBoundingClientRect().top <= 140);
      setActive(window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
        ? "contact" : reached[reached.length - 1]?.id ?? "");
    }
    track();
    window.addEventListener("scroll", track, { passive: true });
    return () => window.removeEventListener("scroll", track);
  }, []);
  return <header onKeyDown={e => {
    if (e.key === "Escape") { setOpen(false); toggle.current?.focus(); }
  }} onBlur={e => { if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setOpen(false); }}>
    <div className="wrap bar" onClick={e => { if ((e.target as Element).closest("a")) setOpen(false); }}>
      <a className="brand" href="#home"><img src="/favicon.svg" alt="" width="36" height="36"/>{PROFILE.name}</a>
      <button className="toggle" ref={toggle} aria-controls="links" aria-expanded={open}
        aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
      <nav id="links" className={open ? "open" : ""}>
        {sections.map(name => <a key={name} href={"#" + name.toLowerCase()}
          aria-current={active === name.toLowerCase() ? "location" : undefined}>
          {name === "Contact" ? <>Let’s talk <ArrowUpRight/></> : name}
        </a>)}
      </nav>
    </div>
  </header>;
}

function Resume() {
  return <a className="button outline" href={PROFILE.resume} download="BhoneMyatHein_Resume.pdf"><Download/> Résumé</a>;
}

const time = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Yangon", hour:"2-digit", minute:"2-digit" });
function Portrait() {
  const [now, setNow] = useState(new Date());
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 10000);
    return () => clearInterval(timer);
  }, []);
  return <figure>
    <div className="print">
      <img src={PROFILE.photo} alt="Bhone Myat Hein standing in the hills" width="432" height="432" fetchPriority="high"/>
      <figcaption><span><MapPin/> Yangon, Myanmar</span><time>{time.format(now)} MMT</time></figcaption>
    </div>
    <svg className="sun" viewBox="-50 -50 100 100" aria-hidden="true">
      {Array.from({length:16}, (_,i) => <path key={i} transform={`rotate(${i*22.5})`} d="M-5 0 -3 -49 3 -49 5 0Z"/>)}
    </svg>
    <svg className="scribble" viewBox="0 0 150 90" aria-hidden="true">
      <path d="M5 80C77 88 106 23 69 28S60 105 141 9M115 12L142 7 139 34"/>
    </svg>
  </figure>;
}

function Hero() {
  return <section className="hero wrap" aria-label="Introduction">
    <div>
      <p className="label hello"><i/> Hi, I’m {PROFILE.name}</p>
      <h1>Mobile &amp; <br/><em>Full-Stack</em><br/> Developer<span>.</span></h1>
      <p className="intro">I build Android and iOS apps and the web platforms behind them. I’m a senior developer at FutureHub Myanmar and the founder of Blessing Dot Else.</p>
      <div className="actions"><a className="button" href="#projects">View projects <ArrowDown/></a><Resume/></div>
    </div>
    <Portrait/>
  </section>;
}

function ProjectLinks({p}: {p: Project}) {
  return <div className="links">
    {p.apkPure && <a href={p.apkPure} target="_blank" rel="noreferrer">APKPure <ArrowUpRight/></a>}
    {p.repo && <a href={p.repo} target="_blank" rel="noreferrer">{p.repo.includes("gitlab") ? "GitLab" : "GitHub"} <ArrowUpRight/></a>}
    {p.live && <a href={p.live} target="_blank" rel="noreferrer">Live site <ArrowUpRight/></a>}
  </div>;
}

function ProjectDialog({p, close}: {p: Project; close: () => void}) {
  const ref = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const images = p.images ?? [];
  function step(by: number) { setIndex(n => (n + by + images.length) % images.length); }
  useEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    return () => dialog.close();
  }, []);
  return <dialog ref={ref} aria-labelledby="project-name" onCancel={close}
    onClick={e => { if(e.target === ref.current) close(); }}
    onKeyDown={e => {
      if (!images.length) return;
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    }}>
    <article>
      <div className="dialogbar"><span className="label">{p.year} / {p.status}</span>
        <button onClick={close} aria-label="Close project"><X/></button>
      </div>
      <div className="story">
        <h2 id="project-name">{p.title}</h2>
        <ProjectLinks p={p}/>
        {p.apkPure && <p className="meta">{p.releaseMeta}<br/>{p.packageName}</p>}
        <p>{p.description}</p>
        {images.length > 0 && <div className="gallery">
          <img src={images[index]} alt={`${p.title} preview ${index+1}`}/>
          <div><button aria-label="Previous image" onClick={() => step(-1)}><ChevronLeft/></button>
            <span aria-live="polite">{index + 1} / {images.length}</span>
            <button aria-label="Next image" onClick={() => step(1)}><ChevronRight/></button>
          </div>
        </div>}
        <h3>Project highlights</h3>
        <ul>{p.highlights.map(line => <li key={line}>{line}</li>)}</ul>
        <div className="tags">{p.tech.map(t => <span key={t}>{t}</span>)}</div>
      </div>
    </article>
  </dialog>;
}

const filters: Record<string, (p: Project) => boolean> = {
  All: () => true,
  APKPure: p => !!p.apkPure,
  "Full-stack": p => p.tech.some(t => /Next\.js|Laravel/.test(t)),
  "Offline-first": p => /offline/i.test(p.tag),
  "Source code": p => !!p.repo,
};
function Projects() {
  const [filter, setFilter] = useState("All");
  const [expanded, setExpanded] = useState(false);
  const [selected, select] = useState<Project | null>(null);
  const matches = PROJECTS.filter(filters[filter]);
  const visible = expanded ? matches : matches.slice(0, 3);
  return <section className="wrap block" id="projects">
    <div className="heading">
      <h2>Selected <em>projects</em></h2>
      <div className="filters" role="group" aria-label="Filter projects">
        {Object.keys(filters).map(f => <button key={f} aria-pressed={f === filter}
          onClick={() => {setFilter(f); setExpanded(f !== "All");}}>{f}</button>)}
      </div>
    </div>
    <div className="cards">
      {visible.map(p => <article key={p.title} className="project">
        <div className="art" style={{"--color":p.accent} as React.CSSProperties} aria-hidden="true">
          <div className="tile">{p.icon ? <img loading="lazy" src={p.icon} alt=""/> :
            p.title.startsWith("Zay") ? <ReceiptText/> : p.title.startsWith("Tele") ? <HeartPulse/> : <CalendarDays/>}</div>
        </div>
        <div className="projectcopy">
          <p className="label">{p.tag}</p>
          <h3><button onClick={() => select(p)} aria-haspopup="dialog">{p.title.split(" — ")[0]} <ArrowUpRight/></button></h3>
          <p>{p.summary}</p>
          <ProjectLinks p={p}/>
        </div>
      </article>)}
    </div>
    {filter === "All" && <button className="more button outline" onClick={() => {
      setExpanded(!expanded);
      if (expanded) document.getElementById("projects")?.scrollIntoView();
    }}>{expanded ? <>Show fewer <ArrowUp/></> : <>View all {matches.length} projects <Plus/></>}</button>}
    {selected && <ProjectDialog p={selected} close={() => select(null)}/>}
  </section>;
}

function About() {
  const degree = EDUCATION[0];
  return <section className="band" id="about"><div className="wrap split">
    <div>
      <p className="label">About me</p>
      <h2>From Yangon, <br/><em>Myanmar.</em></h2>
      <p>I started out fixing issues in the customer and rider apps for Quick Food. Today I work across mobile, backend services, and web interfaces. At FutureHub, that includes making sure a shop can keep selling when its internet goes down.</p>
      <p>For my own platform, Blessing Dot Else, I designed the database, automated payment checks, and published the Android app.</p>
    </div>
    <aside>
      <h3>{releases.length} Android releases</h3>
      {releases.map(p => <a key={p.title} href={p.apkPure} target="_blank" rel="noreferrer">
        <img src={p.icon} alt="" width="46" height="46"/>
        <span>{p.title.split(" — ")[0]}<small>View on APKPure</small></span><ArrowUpRight/>
      </a>)}
    </aside>
    <div><p className="label">Education</p><h3>{degree.degree}</h3><p>{degree.school} · {degree.graduated}</p></div>
    <div><p className="label">Languages</p>{LANGUAGES.map(l => <span className="language" key={l.lang}>{l.lang} <small>{l.level}</small></span>)}</div>
  </div></section>;
}

function Background() {
  return <>
    <section className="wrap block split" id="experience">
      <h2>Work <em>experience</em></h2>
      <div>{EXPERIENCE.map(job => <details key={job.company}>
        <summary><span className="label">{job.period}</span><strong>{job.company}</strong>{job.role}<Plus/></summary>
        {job.highlights.map(h => <p key={h.app}><b>{h.app}</b> {h.detail}</p>)}
      </details>)}</div>
    </section>
    <section className="wrap block" id="skills">
      <h2>Skills <em>&amp; tools</em></h2>
      <div className="skills">{SKILLS.map(group => <div key={group.title}>
        <h3>{group.icon}{group.title}</h3>
        <ul>{group.items.map(item => <li key={item.name}>{item.name}</li>)}</ul>
      </div>)}</div>
      <div className="workflow"><h3>How I work</h3><p>I write code independently and with AI tools including {AI_TOOLS.slice(0,-1).join(", ")} and {AI_TOOLS[AI_TOOLS.length-1]}. I review and test generated code before shipping.</p></div>
    </section>
  </>;
}

function Contact() {
  return <footer id="contact"><div className="wrap">
    <p className="label">Contact</p><h2>Let’s <em>talk.</em></h2>
    <a className="email" href={"mailto:" + PROFILE.email}><Mail/>{PROFILE.email}<ArrowUpRight/></a>
    <div className="actions"><Resume/>
      <a href={PROFILE.github}><Github/> GitHub</a>
      <a href={PROFILE.gitlab}><Gitlab/> GitLab</a>
      <a href={"viber://chat?number=" + encodeURIComponent(PROFILE.viber)}>Viber <ArrowUpRight/></a>
    </div>
    <div className="bottom"><span>© {new Date().getFullYear()} {PROFILE.name} · {PROFILE.role}</span><a href="#home">Back to top <ArrowUp/></a></div>
  </div></footer>;
}

export default function App() {
  return <div id="home">
    <a href="#projects" className="skip">Skip to projects</a>
    <Header/>
    <main><Hero/><Projects/><About/><Background/></main>
    <Contact/>
  </div>;
}
