import { ArrowUp, Github, Mail, MessageCircle } from "lucide-react";

const links = [
  { label: "GitHub", href: "https://github.com/Neriomanuel03", Icon: Github },
  {
    label: "WhatsApp",
    href: "https://wa.me/244940125888",
    Icon: MessageCircle,
  },
  { label: "Email", href: "mailto:neriomanuel03@outlook.com", Icon: Mail },
];

export function Footer() {
  return (
    <footer className="section-shell site-footer">
      <p className="footer-comment">
        {"// obrigado por veres o meu código em acção"}
      </p>
      <p className="footer-tag">
        <i>&lt;</i>
        <span>Nério Manuel</span>
        <i>/&gt;</i>
      </p>
      <p className="footer-code" aria-hidden="true">
        <em>const</em> dev = {"{"} foco: <span>'Frontend'</span>, local:{" "}
        <span>'Luanda'</span> {"}"};
      </p>
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Nério Manuel</p>
        <div className="footer-icons">
          {links.map(({ label, href, Icon }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              title={label}
              {...(href.startsWith("http")
                ? { target: "_blank", rel: "noreferrer" }
                : {})}
            >
              <Icon size={17} />
            </a>
          ))}
          <a href="#inicio" aria-label="Voltar ao topo" title="Voltar ao topo">
            <ArrowUp size={17} />
          </a>
        </div>
      </div>
    </footer>
  );
}
