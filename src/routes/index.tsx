import { CvViewer } from "@/components/cv-viewer";
import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  Github,
  Mail,
  MapPin,
  Code2,
  Menu,
  X,
  GraduationCap,
} from "lucide-react";
import { ParticlePortrait } from "@/components/particle-portrait";
import { Magnetic } from "@/components/magnetic";
import { Footer } from "@/components/footer";
import { Contact } from "@/components/contact";
import { TechStack } from "@/components/tech-stack";
import { Worldclick } from "@/components/worldclick";
import { ScrollProgress } from "@/components/scroll-progress";
import { Spotlight } from "@/components/spotlight";
import { EncryptedName } from "@/components/encrypted-name";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Nério Manuel — Junior Frontend Developer" },
      {
        name: "description",
        content:
          "Portfólio de Nério Manuel. Transformo ideias em experiências digitais. Conhece os meus projectos, tecnologias e percurso.",
      },
      {
        property: "og:title",
        content: "Nério Manuel — Junior Frontend Developer",
      },
      {
        property: "og:description",
        content:
          "Transformo ideias em experiências digitais. Projectos, competências e contacto.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Portfolio,
});
const sections = [
  { id: "inicio", label: "Início" },
  { id: "sobre", label: "Sobre mim" },
  { id: "tecnologias", label: "Tecnologias" },
  { id: "projectos", label: "Projectos" },
  { id: "contacto", label: "Contacto" },
];
const projects = [
  {
    number: "01",
    name: "PRO ÁGUA",
    subtitle: "Sistema de Gestão de Contadores de Água",
    description:
      "Uma solução digital para organizar instalações, acompanhar operações e transformar dados em decisões.",
    stack: ["React", "Supabase", "JavaScript"],
    url: "https://pro-agua.vercel.app/",
    image: "/images/proagua-preview.webp",
  },
  {
    number: "02",
    name: "PRO ÁGUA WEBSITE",
    subtitle: "Website institucional",
    description:
      "Apresenta o Pro Água e a sua proposta para uma gestão mais inteligente da água.",
    stack: ["HTML", "CSS", "JavaScript"],
    url: "https://pro-agua-website.vercel.app/",
    image: "/images/website-preview.webp",
  },
  {
    number: "03",
    name: "NZILA",
    subtitle: "Plataforma de Localização de Combustível",
    description:
      "Encontra postos de combustível e consulta a disponibilidade antes de saíres de casa.",
    stack: ["React", "JavaScript", "Leaflet", "CSS"],
    url: "https://nzila-fuel.vercel.app/",
    image: "/images/nzila-preview.webp",
  },
  {
    number: "04",
    name: "EQUILIBRA",
    subtitle: "Gestão Financeira Pessoal",
    description:
      "Organiza receitas, controla despesas e acompanha a tua situação financeira com mais clareza.",
    stack: ["React", "JavaScript", "Vite", "CSS"],
    url: null,
    image: "/images/equilibra-preview.webp",
  },
];
const techGroups = [
  {
    title: "Frontend",
    items: [
      ["HTML5", "html5"],
      ["CSS3", "css3"],
      ["JavaScript", "javascript"],
      ["React", "react"],
    ],
  },
  {
    title: "Backend e dados",
    items: [
      ["Supabase", "supabase"],
      ["PostgreSQL", "postgresql"],
    ],
  },
  {
    title: "Ferramentas",
    items: [
      ["Git", "git"],
      ["GitHub", "github"],
      ["VS Code", "vscode"],
      ["Vite", "vitejs"],
    ],
  },
];
function Portfolio() {
  const [active, setActive] = useState("inicio");
  const [expanded, setExpanded] = useState(false);
  const [hovered, setHovered] = useState(false);
  const navOpen = expanded || hovered;
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
    const reveals = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            reveals.unobserve(entry.target);
          }
        }),
      { threshold: 0.1 },
    );
    document
      .querySelectorAll(".reveal")
      .forEach((element) => reveals.observe(element));
    const navigation = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          if (entry.isIntersecting) setActive(entry.target.id);
      },
      { rootMargin: "-15% 0px -55% 0px" },
    );
    sections.forEach((section) => {
      const element = document.getElementById(section.id);
      if (element) navigation.observe(element);
    });
    return () => {
      reveals.disconnect();
      navigation.disconnect();
    };
  }, []);
  // tocar fora fecha o menu
  useEffect(() => {
    if (!navOpen) return;
    const outside = (event: PointerEvent) => {
      if (!(event.target as Element).closest(".island")) {
        setExpanded(false);
        setHovered(false);
      }
    };
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [navOpen]);
  return (
    <div className={mounted ? "portfolio is-mounted" : "portfolio"}>
      <Spotlight />
      <a className="skip-link" href="#main">
        Saltar para o conteúdo
      </a>
      <header className="top-bar">
        <a
          href="#inicio"
          className="wordmark"
          aria-label="Nério Manuel — início"
        >
          n<span>m.</span>
        </a>
        <a className="top-contact" href="mailto:neriomanuel03@outlook.com">
          Vamos conversar <ArrowUpRight size={14} />
        </a>
      </header>
      <nav
        className={`island ${navOpen ? "expanded" : ""}`}
        aria-label="Navegação principal"
        onPointerEnter={(event) => {
          if (event.pointerType === "mouse") setHovered(true);
        }}
        onPointerLeave={(event) => {
          if (event.pointerType === "mouse") setHovered(false);
        }}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget))
            setExpanded(false);
        }}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            setExpanded(false);
            setHovered(false);
            event.currentTarget.querySelector("button")?.focus();
          }
        }}
      >
        <button
          className="island-toggle"
          aria-label={navOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={navOpen}
          aria-controls="island-links"
          onClick={() => {
            setExpanded(!navOpen);
            setHovered(false);
          }}
        >
          <Code2 size={18} />
          <span>Nério Manuel</span>
          <span className="status-dot" />
          {navOpen ? <X size={15} /> : <Menu size={15} />}
        </button>
        <div className="island-links" id="island-links" inert={!navOpen}>
          {sections.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              className={active === section.id ? "active" : ""}
              aria-current={active === section.id ? "location" : undefined}
              onClick={() => {
                setExpanded(false);
                setHovered(false);
              }}
            >
              {section.label}
            </a>
          ))}
        </div>
      </nav>
      <ScrollProgress />
      <main id="main">
        <section id="inicio" className="hero section-shell">
          <div className="hero-content">
            <div className="eyebrow">
              <span className="status-dot" /> OLÁ, MUNDO. EU SOU
            </div>
            <EncryptedName />
            <div className="developer-role">
              <span className="role-line" /> Júnior Developer
            </div>
            <p className="hero-tagline">
              Transformo ideias em
              <br />
              <span>experiências digitais.</span>
            </p>
            <p className="hero-description">
              Crio aplicações web responsivas e fáceis de usar.
            </p>
            <div className="hero-actions">
              <Magnetic>
                <a className="button-primary" href="#projectos">
                  Ver projectos{" "}
                  <ArrowUpRight className="arrow-down" size={18} />
                </a>
              </Magnetic>
              <CvViewer />
            </div>
            <div className="hero-social">
              <a
                href="https://github.com/Neriomanuel03"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub de Nério Manuel"
              >
                <Github size={19} />
              </a>
              <a
                href="mailto:neriomanuel03@outlook.com"
                aria-label="Enviar email"
              >
                <Mail size={19} />
              </a>
              <span className="social-divider" />
              <span>
                <MapPin size={12} /> Angola, Luanda
              </span>
            </div>
          </div>
          <ParticlePortrait />
          <div className="hero-bottom">
            <a href="#sobre">
              <span className="scroll-icon">
                <ArrowDown size={13} />
              </span>{" "}
              SCROLL PARA EXPLORAR
            </a>
            <span>CRIATIVIDADE. CÓDIGO. PROPÓSITO.</span>
            <span className="hero-index">01 — 05</span>
          </div>
        </section>
        <section
          id="sobre"
          className="section-shell content-section about-section"
        >
          <SectionTitle number="01" title="SOBRE MIM" />
          <div className="about-grid">
            <div className="reveal">
              <h2>
                Um pouco sobre mim<span className="text-primary">.</span>
              </h2>
              <p className="large-copy">
                Comecei pela curiosidade &<br />
                Fiquei pelo gosto de construir.
              </p>
              <div className="education">
                <GraduationCap size={22} />
                <div>
                  <strong>Engenharia Informática</strong>
                  <span>Universidade Lusíada de Angola</span>
                </div>
              </div>
            </div>
            <div className="about-copy reveal">
              {" "}
              <p>
                A minha jornada começou com a formação em Informática e levou-me
                ao desenvolvimento web, onde encontrei no Frontend a área de que
                mais gosto.
              </p>
              <p>
                Actualmente, estou focado no <em>desenvolvimento Frontend</em>,
                trabalhando com tecnologias modernas para construir aplicações
                web responsivas, intuitivas e funcionais.
              </p>{" "}
              <p>
                Tenho desenvolvido projectos como Nzila, Pro Água e Equilibra,
                explorando diferentes áreas do desenvolvimento web, desde a
                criação de interfaces até à integração com bases de dados.
              </p>
            </div>
          </div>
        </section>
        <section id="tecnologias" className="section-shell content-section">
          <SectionTitle number="02" title="TECNOLOGIAS" />
          <h2 className="section-heading reveal">
            As ferramentas por trás
            <br />
            das minhas ideias<span className="text-primary">.</span>
          </h2>
          <p className="section-description reveal">
            Tecnologias que utilizo nos meus projectos.
          </p>
          <TechStack groups={techGroups} projects={projects} />
        </section>
        <section id="projectos" className="section-shell content-section">
          <SectionTitle number="03" title="PROJECTOS" />
          <div className="projects-heading reveal">
            <h2 className="section-heading">
              Projectos<span className="text-primary">.</span>
            </h2>
            <span>SELECÇÃO DE TRABALHOS / 2026</span>
          </div>
          <p className="section-description reveal">
            Alguns projectos que desenvolvi.
          </p>
          <div className="projects-list">
            {projects.map((project) => (
              <article key={project.number} className="project reveal">
                <div className="project-image">
                  <img
                    src={project.image}
                    alt={`Página inicial do projecto ${project.name}`}
                    loading="lazy"
                  />
                  <span className="project-number">{project.number} /</span>
                </div>
                <div className="project-info">
                  <div className="eyebrow">PROJECTO {project.number}</div>
                  <h3>{project.name}</h3>
                  <p className="project-subtitle">{project.subtitle}</p>
                  <p>{project.description}</p>
                  <div className="stack-tags">
                    {project.stack.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>
                  {project.url ? (
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noreferrer"
                      className="project-link"
                    >
                      Explorar projecto <ArrowUpRight size={18} />
                    </a>
                  ) : (
                    <span className="project-unavailable">
                      Sem ligação pública
                    </span>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>
        <Worldclick
          title={<SectionTitle number="04" title="A MINHA EMPRESA" />}
        />
        <Contact title={<SectionTitle number="05" title="CONTACTO" />} />
      </main>
      <Footer />
    </div>
  );
}
function SectionTitle({ number, title }: { number: string; title: string }) {
  return (
    <div className="section-label reveal">
      <span>{number} /</span>
      <p>{title}</p>
      <div />
    </div>
  );
}
