import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowDown, ArrowUpRight, Menu, X, Sun, Moon, Sparkles, MonitorSmartphone, Layers3, LayoutGrid, MousePointer2, Mail, Linkedin, Github, ExternalLink, CheckCircle2 } from 'lucide-react';
import novaShot from './assets/nova.webp';
import fixoraShot from './assets/fixora.webp';
import foodloopShot from './assets/foodloop.webp';
import foodloopShopsShot from './assets/foodloop-shops.webp';
import './styles.css';

const projects = [
  {
    number: '01', name: 'NOVA', type: 'Fashion e-commerce website',
    description: 'A premium fashion storefront focused on editorial presentation, calm navigation and a refined shopping experience.',
    role: 'UI design · Responsive web experience', tags: ['E-commerce', 'Web UI', 'Visual design'], image: novaShot,
    live: 'https://build-nova-fashion-store.vercel.app/', github: 'https://github.com/dhanush826/BuildNOVAFashionStore',
    challenge: 'Create a fashion storefront that feels premium without making product discovery complicated.',
    approach: 'Use editorial imagery, restrained navigation, clear calls to action and generous spacing to create a focused browsing experience.',
    outcome: 'A live responsive storefront concept with a distinct visual identity and clear shopping entry points.'
  },
  {
    number: '02', name: 'FIXORA', type: 'Home services booking app',
    description: 'A Bengaluru-focused home services experience that helps people discover services and move through a clear booking journey.',
    role: 'UX flow · UI design · Interactive prototype', tags: ['Mobile-first', 'Booking flow', 'Service marketplace'], image: fixoraShot,
    live: 'https://fixora-home-services-booking-app.vercel.app/', github: 'https://github.com/dhanush826/FIXORAHomeservicesBookingApp',
    challenge: 'Help users find a suitable home-service professional and understand the next step in booking.',
    approach: 'Organise service categories, search, location context and booking-related navigation into a consistent interface. Guest preview lets visitors explore the experience.',
    outcome: 'A live interactive service-booking concept with a guest preview and connected customer journey.'
  },
  {
    number: '03', name: 'FOODLOOP', type: 'Food rescue marketplace',
    description: 'A marketplace concept for discovering surplus food nearby, comparing deals and choosing convenient pickup windows.',
    role: 'Product concept · UI design · Marketplace flow', tags: ['Marketplace', 'Food rescue', 'Responsive UI'], image: foodloopShot,
    live: 'https://food-rescue-marketplace.vercel.app/', github: 'https://github.com/dhanush826/FoodRescueMarketplace',
    challenge: 'Make surplus-food offers easy to discover and compare while communicating savings and pickup details.',
    approach: 'Highlight nearby offers, discounts, remaining quantities, pickup times and local sellers in scannable cards.',
    outcome: 'A live marketplace concept that presents food deals and pickup information in a clear browsing experience.'
  }
];

const services = [
  { icon: MonitorSmartphone, title: 'Website UI Design', text: 'Clean, responsive website interfaces with clear hierarchy and purposeful calls to action.' },
  { icon: Layers3, title: 'Mobile App UI/UX', text: 'Intuitive mobile experiences shaped around user tasks, navigation and useful interactions.' },
  { icon: LayoutGrid, title: 'Landing Pages', text: 'Focused pages that communicate value quickly and guide visitors toward the next step.' },
  { icon: MousePointer2, title: 'Website Redesign', text: 'Thoughtful improvements to layout, consistency, usability and visual presentation.' }
];

function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('dhanush-theme') || 'light');
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeProject, setActiveProject] = useState(null);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('dhanush-theme', theme);
  }, [theme]);
  useEffect(() => {
    document.body.style.overflow = activeProject ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [activeProject]);

  const closeMenu = () => setMenuOpen(false);
  const toggleTheme = () => setTheme(theme === 'light' ? 'dark' : 'light');

  return <div className="site-shell">
    <header className="site-header">
      <a className="wordmark" href="#home" onClick={closeMenu} aria-label="Dhanush portfolio home"><span className="wordmark-mark">D.</span><span className="wordmark-name">DHANUSH<span className="wordmark-dot">.</span></span></a>
      <nav className={`main-nav ${menuOpen ? 'is-open' : ''}`}>
        {['About', 'Work', 'Services', 'Contact'].map(item => <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>{item}</a>)}
        <a className="nav-cta" href="#contact" onClick={closeMenu}>Let's talk <ArrowUpRight size={15}/></a>
      </nav>
      <div className="header-actions">
        <button className="theme-toggle" onClick={toggleTheme} aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`} title={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}>{theme === 'light' ? <Moon size={17}/> : <Sun size={17}/>}</button>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X size={21}/> : <Menu size={21}/>}</button>
      </div>
    </header>

    <main>
      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-line"/> INDEPENDENT UI/UX DESIGNER <span className="availability"><i/> OPEN TO OPPORTUNITIES</span></div>
          <h1>Designing digital<br/><span>experiences</span> with<br/>purpose.</h1>
          <p className="hero-description">I create thoughtful digital interfaces that make products easier to understand, navigate and use.</p>
          <div className="hero-actions"><a className="button button-primary" href="#work">Explore selected work <ArrowUpRight size={17}/></a><a className="text-link" href="#about">A little about me <ArrowDown size={15}/></a></div>
        </div>
        <div className="hero-art"><div className="art-topline"><span>DESIGN / THINK / REFINE</span><span>01 — 03</span></div><div className="art-canvas"><div className="art-orbit orbit-one"/><div className="art-orbit orbit-two"/><div className="art-block block-back"/><div className="art-block block-front"><span>Good design<br/>feels effortless.</span><small>DH / DIGITAL EXPERIENCES</small></div><div className="art-stamp"><Sparkles size={19}/><span>THOUGHTFUL<br/>BY DESIGN</span></div><div className="art-index">D—01</div></div><div className="art-caption"><span>Curiosity meets clarity.</span><span>SCROLL TO EXPLORE ↓</span></div></div>
        <div className="hero-bottom"><span>BASED IN BENGALURU, INDIA</span><span>DESIGNING FOR PEOPLE & PURPOSE</span><span>© 2026</span></div>
      </section>

      <section className="intro-strip"><div className="section-wrap intro-inner"><span className="eyebrow">A DESIGN MINDSET</span><p>Good design isn't just how it looks.<br/><em>It's how naturally it works.</em></p><span className="intro-note">Clarity in every detail. Intention in every interaction.</span></div></section>

      <section className="section-wrap section-block" id="about">
        <div className="section-heading"><span className="eyebrow">01 / ABOUT</span><span className="section-side-note">A little context</span></div>
        <div className="about-grid"><h2>Curious by nature.<br/><span>Thoughtful by design.</span></h2><div className="about-copy"><p className="large-copy">I'm Dhanush, a UI/UX designer interested in creating digital experiences that feel clear, useful and considered.</p><p>I enjoy turning ideas into structured user journeys and polished interfaces. My process focuses on understanding the problem, exploring solutions and refining details that make an experience easier to use.</p><a href="#work" className="underlined-link">Explore how I approach projects <ArrowUpRight size={16}/></a></div></div>
        <div className="principles">{[['01','Understand','Start with the people and the problem.'],['02','Simplify','Make complex journeys feel intuitive.'],['03','Craft','Bring consistency to every interface detail.'],['04','Refine','Review, test and improve with purpose.']].map(([n,t,d]) => <div className="principle" key={n}><span>{n}</span><h3>{t}</h3><p>{d}</p></div>)}</div>
      </section>

      <section className="work-section" id="work"><div className="section-wrap section-block">
        <div className="section-heading"><span className="eyebrow">02 / SELECTED WORK</span><span className="section-side-note">Three selected projects · 2026</span></div>
        <div className="work-intro"><h2>Selected work<span className="accent-period">.</span></h2><p>Three different challenges.<br/>One consistent focus on the experience.</p></div>
        <div className="project-list">{projects.map(project => <article className="project-row" key={project.name}>
          <button className="project-visual project-image-button" onClick={() => setActiveProject(project)} aria-label={`View ${project.name} case study`}><img src={project.image} alt={`${project.name} project website screenshot`} loading="lazy"/><span className="image-number">{project.number} / 03</span><span className="visual-open"><ArrowUpRight size={19}/></span></button>
          <div className="project-info"><div className="project-meta"><span>{project.number}</span><span>LIVE PROJECT</span></div><h3>{project.name}</h3><span className="project-type">{project.type}</span><p>{project.description}</p><div className="tag-list">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div><div className="project-actions"><button className="project-link" onClick={() => setActiveProject(project)}>View case study <ArrowUpRight size={16}/></button><a className="project-link" href={project.live} target="_blank" rel="noreferrer">Live website <ExternalLink size={14}/></a><a className="project-link" href={project.github} target="_blank" rel="noreferrer">GitHub <Github size={14}/></a></div></div>
        </article>)}</div>
        <p className="work-footnote">Project concepts and interfaces designed as portfolio explorations. Open each live preview to experience the current build.</p>
      </div></section>

      <section className="section-wrap section-block" id="services"><div className="section-heading"><span className="eyebrow">03 / WHAT I DO</span><span className="section-side-note">Ways I can contribute</span></div><div className="services-heading"><h2>Design that serves<br/><span>a purpose.</span></h2><p>From first impression to final interaction, I focus on making digital products feel considered and easy to navigate.</p></div><div className="services-grid">{services.map((service, i) => { const Icon = service.icon; return <div className="service-card" key={service.title}><span className="service-icon"><Icon/></span><span className="service-number">0{i+1}</span><h3>{service.title}</h3><p>{service.text}</p></div>; })}</div></section>

      <section className="toolkit-section"><div className="section-wrap toolkit-inner"><div><span className="eyebrow">04 / CAPABILITIES</span><h2>Thoughtful process.<br/>Practical tools.</h2></div><div className="capabilities">{['UI Design','UX Thinking','Wireframing','User Flows','Prototyping','Responsive Design','Design Systems','Figma'].map(item => <span key={item}>{item}</span>)}</div></div></section>

      <section className="contact-section" id="contact"><div className="section-wrap contact-inner"><span className="eyebrow">05 / CONTACT</span><div className="contact-main"><h2>Have a good idea?<br/><em>Let's give it shape.</em></h2><a className="contact-circle" href="mailto:dhanush2002820@gmail.com" aria-label="Email Dhanush"><ArrowUpRight size={30}/></a></div><div className="contact-bottom"><p>I'm open to thoughtful collaborations, freelance projects and opportunities to grow with a team.</p><a className="email-link" href="mailto:dhanush2002820@gmail.com"><Mail size={16}/> dhanush2002820@gmail.com</a></div></div></section>
    </main>

    <footer className="footer"><div className="section-wrap footer-inner"><a className="wordmark" href="#home"><span className="wordmark-mark">D.</span><span className="wordmark-name">DHANUSH<span className="wordmark-dot">.</span></span></a><span>Thoughtful design. Meaningful experiences.</span><div className="footer-right"><a href="https://github.com/dhanush826" target="_blank" rel="noreferrer">GitHub ↗</a><a href="#home">Back to top ↑</a><span>© 2026 DHANUSH PORTFOLIO</span></div></div></footer>

    {activeProject && <div className="modal-backdrop" role="presentation" onClick={() => setActiveProject(null)}><div className="project-modal case-study-modal" role="dialog" aria-modal="true" aria-label={`${activeProject.name} case study`} onClick={e => e.stopPropagation()}><button className="modal-close" onClick={() => setActiveProject(null)} aria-label="Close case study"><X/></button><span className="eyebrow">PROJECT {activeProject.number} / CASE STUDY</span><h2>{activeProject.name}<span className="accent-period">.</span></h2><p className="modal-type">{activeProject.type}</p><img className="case-study-image" src={activeProject.image} alt={`${activeProject.name} interface preview`}/><div className="case-meta"><div><small>MY FOCUS</small><strong>{activeProject.role}</strong></div><div><small>PROJECT TYPE</small><strong>{activeProject.type}</strong></div></div><div className="case-copy"><h3>The challenge</h3><p>{activeProject.challenge}</p><h3>Design approach</h3><p>{activeProject.approach}</p><h3>Result</h3><p>{activeProject.outcome}</p></div><div className="tag-list">{activeProject.tags.map(t => <span key={t}>{t}</span>)}</div><div className="case-links"><a className="button button-primary" href={activeProject.live} target="_blank" rel="noreferrer">Visit live website <ExternalLink size={15}/></a><a className="button button-outline" href={activeProject.github} target="_blank" rel="noreferrer">View GitHub <Github size={15}/></a></div></div></div>}
  </div>;
}

createRoot(document.getElementById('root')).render(<App/>);
