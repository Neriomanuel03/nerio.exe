import { createFileRoute } from '@tanstack/react-router';
import { useEffect, useState } from 'react';
import { ArrowDown, ArrowUpRight, ArrowRight, Github, Mail, Phone, MapPin, Code2, Menu, X, GraduationCap } from 'lucide-react';
import { ParticlePortrait } from '@/components/particle-portrait';
import { Magnetic } from '@/components/magnetic';
import { CodeLab } from '@/components/code-lab';
import proagua from '@/assets/proagua-preview.png.asset.json';
import website from '@/assets/website-preview.png.asset.json';
import nzila from '@/assets/nzila-preview.png.asset.json';

export const Route = createFileRoute('/')({
  head: () => ({ meta: [
    { title: 'Nério Manuel — Junior Frontend Developer' },
    { name: 'description', content: 'Portfólio de Nério Manuel. Transformo ideias em experiências digitais. Conhece os meus projectos, tecnologias e percurso.' },
    { property: 'og:title', content: 'Nério Manuel — Junior Frontend Developer' },
    { property: 'og:description', content: 'Transformo ideias em experiências digitais. Projectos, competências e contacto.' },
    { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' },
  ] }), component: Portfolio,
});
const sections = [{ id: 'inicio', label: 'Início' }, { id: 'sobre', label: 'Sobre mim' }, { id: 'tecnologias', label: 'Tecnologias' }, { id: 'projectos', label: 'Projectos' }, { id: 'contacto', label: 'Contacto' }];
const projects = [
  { number: '01', name: 'PRO ÁGUA', subtitle: 'Sistema de Gestão de Contadores de Água', description: 'Uma solução digital para organizar instalações, acompanhar operações e transformar dados em decisões.', stack: ['React', 'Supabase', 'JavaScript'], url: 'https://pro-agua.vercel.app/#/instalacoes', image: proagua.url },
  { number: '02', name: 'PRO ÁGUA WEBSITE', subtitle: 'Website institucional', description: 'Uma presença digital que aproxima tecnologia, inovação e a gestão inteligente da água.', stack: ['HTML', 'CSS', 'JavaScript'], url: 'https://pro-agua-website.vercel.app/', image: website.url },
  { number: '03', name: 'NZILA', subtitle: 'Plataforma de Localização de Combustível', description: 'Encontra postos de combustível e consulta a disponibilidade antes de saíres de casa.', stack: ['React', 'JavaScript', 'Leaflet', 'CSS'], url: 'https://nzila-fuel.vercel.app/', image: nzila.url },
  { number: '04', name: 'EQUILIBRA', subtitle: 'Gestão Financeira Pessoal', description: 'Organiza receitas, controla despesas e acompanha a tua situação financeira com mais clareza.', stack: ['React', 'JavaScript', 'Vite', 'CSS'], url: null, image: '/images/equilibra-preview.png' },
];
const techGroups = [
  { title: 'Frontend', items: [['HTML5','html5'],['CSS3','css3'],['JavaScript','javascript'],['React','react']] },
  { title: 'Backend e dados', items: [['Supabase','supabase'],['PostgreSQL','postgresql']] },
  { title: 'Ferramentas', items: [['Git','git'],['GitHub','github'],['VS Code','vscode'],['Vite','vitejs'],['Netlify','netlify'],['Vercel','vercel']] },
];
function Portfolio() {
  const [active, setActive] = useState('inicio');
  const [expanded, setExpanded] = useState(false);
  const [hovered, setHovered] = useState(false);
  const navOpen = expanded || hovered;
  const [typed, setTyped] = useState('NÉRIO MANUEL');
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let interval: ReturnType<typeof setInterval> | undefined;
    if (!reduced) { setTyped(''); let index = 0; interval = setInterval(() => { index++; setTyped('NÉRIO MANUEL'.slice(0, index)); if (index >= 12) clearInterval(interval); }, 105); }
    const reveals = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('revealed'); reveals.unobserve(entry.target); } }), { threshold: .1 });
    document.querySelectorAll('.reveal').forEach(element => reveals.observe(element));
    const navigation = new IntersectionObserver(entries => { for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id); }, { rootMargin: '-15% 0px -55% 0px' });
    sections.forEach(section => { const element = document.getElementById(section.id); if (element) navigation.observe(element); });
    return () => { clearInterval(interval); reveals.disconnect(); navigation.disconnect(); };
  }, []);
  return <div className={mounted ? 'portfolio is-mounted' : 'portfolio'}>
    <a className="skip-link" href="#main">Saltar para o conteúdo</a>
    <header className="top-bar"><a href="#inicio" className="wordmark" aria-label="Nério Manuel — início">n<span>m.</span></a><a className="top-contact" href="mailto:neriomanuel03@outlook.com">Vamos conversar <ArrowUpRight size={14}/></a></header>
    <nav className={`island ${navOpen ? 'expanded' : ''}`} aria-label="Navegação principal" onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)} onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setExpanded(false); }} onKeyDown={event => { if(event.key === 'Escape') { setExpanded(false); setHovered(false); } }}>
      <button className="island-toggle" aria-label={expanded ? 'Fechar menu' : 'Abrir menu'} aria-expanded={navOpen} aria-controls="island-links" onClick={() => setExpanded(!expanded)}><Code2 size={18}/><span>Nério Manuel</span><span className="status-dot"/>{navOpen ? <X size={15}/> : <Menu size={15}/>}</button>
      <div className="island-links" id="island-links" inert={!navOpen}>{sections.map(section => <a key={section.id} href={`#${section.id}`} className={active === section.id ? 'active' : ''} aria-current={active === section.id ? 'location' : undefined} onClick={() => { setExpanded(false); setHovered(false); }}>{section.label}</a>)}</div>
    </nav>
    <main id="main">
      <section id="inicio" className="hero section-shell">
        <div className="hero-content"><div className="eyebrow"><span className="status-dot"/> OLÁ, MUNDO. EU SOU</div>
          <h1 aria-label="Nério Manuel"><span aria-hidden="true">{typed.split(' ').slice(0,1).join(' ')}<br/><span className="name-accent">{typed.includes(' ') ? typed.slice(6) : ''}</span><span className="typing-cursor">_</span></span></h1>
          <div className="developer-role"><span className="role-line"/> Junior Frontend Developer</div>
          <h2>Transformo ideias em<br/><span>experiências digitais.</span></h2>
          <p className="hero-description">Estudante de Engenharia Informática, apaixonado por tecnologia e pela criação de interfaces que fazem a diferença.</p>
          <div className="hero-actions"><Magnetic><a className="button-primary" href="#projectos">Ver projectos <ArrowUpRight size={18}/></a></Magnetic><a className="button-secondary" href="#contacto">Contactar-me <ArrowRight size={17}/></a></div>
          <div className="hero-social"><a href="https://github.com/Neriomanuel03" target="_blank" rel="noreferrer" aria-label="GitHub de Nério Manuel"><Github size={19}/></a><a href="mailto:neriomanuel03@outlook.com" aria-label="Enviar email"><Mail size={19}/></a><span className="social-divider"/><span><MapPin size={12}/> Angola</span></div>
        </div>
        <ParticlePortrait/>
        <div className="hero-bottom"><a href="#sobre"><span className="scroll-icon"><ArrowDown size={13}/></span> SCROLL PARA EXPLORAR</a><span>CRIATIVIDADE. CÓDIGO. PROPÓSITO.</span><span className="hero-index">01 — 06</span></div>
      </section>
      <section id="sobre" className="section-shell content-section about-section"><SectionTitle number="01" title="SOBRE MIM"/><div className="about-grid"><div className="reveal"><h2>Olá, sou o Nério<span className="text-primary">.</span></h2><p className="large-copy">Curioso por natureza.<br/>Developer por paixão.</p><div className="education"><GraduationCap size={22}/><div><strong>Engenharia Informática</strong><span>Universidade Lusíada de Angola</span></div></div></div><div className="about-copy reveal"><p>A minha jornada na tecnologia começou com a formação em Informática e evoluiu para o desenvolvimento web.</p><p>Actualmente, estudo Engenharia Informática e dedico-me à construção de aplicações e websites, procurando transformar problemas reais em soluções digitais.</p><p>Gosto de aprender através da prática, experimentar novas tecnologias e melhorar continuamente a qualidade dos meus projectos.</p><p>O meu foco está no <em>desenvolvimento Frontend</em>, especialmente na criação de interfaces que conciliam funcionalidade, desempenho e experiência do utilizador.</p></div></div></section>
      <section id="tecnologias" className="section-shell content-section"><SectionTitle number="02" title="TECNOLOGIAS"/><h2 className="section-heading reveal">As ferramentas por trás<br/>das minhas ideias<span className="text-primary">.</span></h2><p className="section-description reveal">Tecnologias que utilizo nos meus projectos.</p><div className="tech-grid">{techGroups.map(group => <div className="tech-group reveal" key={group.title}><h3>{group.title}</h3><div className="tech-items">{group.items.map(([name, icon]) => <div className="tech-item" key={name}><img loading="lazy" src={`https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${icon}/${icon}-original.svg`} alt=""/><span>{name}</span></div>)}</div></div>)}</div></section>
      <section id="projectos" className="section-shell content-section"><SectionTitle number="03" title="PROJECTOS"/><div className="projects-heading reveal"><h2 className="section-heading">Projectos<span className="text-primary">.</span></h2><span>SELECÇÃO DE TRABALHOS / 2026</span></div><p className="section-description reveal">Alguns projectos que desenvolvi.</p><div className="projects-list">{projects.map(project => <article key={project.number} className="project reveal"><div className="project-image"><img src={project.image} alt={`Página inicial do projecto ${project.name}`} loading="lazy"/><span className="project-number">{project.number} /</span></div><div className="project-info"><div className="eyebrow">PROJECTO {project.number}</div><h3>{project.name}</h3><h4>{project.subtitle}</h4><p>{project.description}</p><div className="stack-tags">{project.stack.map(tech => <span key={tech}>{tech}</span>)}</div>{project.url ? <a href={project.url} target="_blank" rel="noreferrer" className="project-link">Explorar projecto <ArrowUpRight size={18}/></a> : <span className="project-unavailable">Sem ligação pública</span>}</div></article>)}</div></section>
      <CodeLab title={<SectionTitle number="04" title="NA PRÁTICA"/>}/>
      <section id="contacto" className="section-shell content-section contact-section"><SectionTitle number="05" title="CONTACTO"/><div className="reveal"><div className="eyebrow contact-eyebrow"><span className="status-dot"/> ABERTO A NOVAS POSSIBILIDADES</div><h2>Vamos construir algo<br/><span className="text-primary">interessante?</span></h2><p>Tens uma ideia, um projecto ou uma oportunidade?<br/>Estou disponível para conversar e explorar novas possibilidades.</p><a className="email-link" href="mailto:neriomanuel03@outlook.com">neriomanuel03@outlook.com <ArrowUpRight size={30}/></a><div className="contact-links"><a href="tel:+244940125888"><Phone size={16}/> +244 940 125 888 <ArrowUpRight size={14}/></a><a href="https://github.com/Neriomanuel03" target="_blank" rel="noreferrer"><Github size={17}/> GitHub <ArrowUpRight size={14}/></a><span><MapPin size={16}/> Angola</span></div></div></section>
    </main><footer className="section-shell"><a href="#inicio" className="wordmark" aria-label="Voltar ao início">n<span>m.</span></a><p>© 2026 Nério Manuel. Todos os direitos reservados.</p><a href="#inicio">Voltar ao topo <ArrowUpRight size={14}/></a></footer>
  </div>;
}
function SectionTitle({ number, title }: { number: string; title: string }) { return <div className="section-label reveal"><span>{number} /</span><h2>{title}</h2><div/></div>; }
