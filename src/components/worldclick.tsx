import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";

const services = [
  "Desenvolvimento de websites.",
  "Criação de plataformas digitais.",
  "Soluções tecnológicas para negócios.",
  "Desenvolvimento de interfaces modernas e responsivas.",
];

export function Worldclick({ title }: { title: ReactNode }) {
  return (
    <section
      id="worldclick"
      className="section-shell content-section worldclick"
    >
      {title}
      <article className="wc-panel reveal">
        <header className="wc-head">
          <div>
            <img
              src="/images/worldclick-logo.webp"
              alt="Worldclick"
              loading="lazy"
            />
            <h2>Soluções em Tecnologia</h2>
          </div>
          <span className="wc-badge">Site em desenvolvimento</span>
        </header>
        <p className="wc-motto">
          Mais do que desenvolver websites, criar soluções digitais que
          aproximam negócios das pessoas.
        </p>
        <div className="wc-body">
          <div>
            <p>
              A Worldclick é uma iniciativa que nasceu da minha vontade de
              transformar ideias em soluções digitais. Focada no desenvolvimento
              web e na tecnologia, procura ajudar empresas e empreendedores a
              fortalecer a sua presença digital através de websites modernos,
              funcionais e intuitivos.
            </p>
            <p>
              Como fundador e desenvolvedor, participo directamente na
              concepção, desenvolvimento e evolução dos projectos, procurando
              aliar criatividade, tecnologia e resolução de problemas.
            </p>
          </div>
          <div>
            <h3>O que fazemos</h3>
            <ul>
              {services.map((service) => (
                <li key={service}>{service}</li>
              ))}
            </ul>
          </div>
        </div>
        <footer className="wc-foot">
          <p>
            O website oficial da Worldclick encontra-se actualmente em
            desenvolvimento, estando a ser construído para apresentar a
            identidade, os serviços e as soluções da marca.
          </p>
          <a
            className="button-primary"
            href="https://worldonclick.netlify.app/"
            target="_blank"
            rel="noreferrer"
          >
            Visitar website <ArrowUpRight className="arrow-out" size={16} />
          </a>
        </footer>
      </article>
    </section>
  );
}
