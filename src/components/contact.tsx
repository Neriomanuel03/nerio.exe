import { useState, type FormEvent, type ReactNode } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";

const EMAIL = "neriomanuel03@outlook.com";
// cola aqui a chave que o Web3Forms envia para o teu email (https://web3forms.com)
const ACCESS_KEY = "690b2f96-9371-4901-8386-b20d7e72ba0d";

export function Contact({ title }: { title: ReactNode }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle",
  );
  // envia pelo Web3Forms, sem servidor próprio
  const send = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    data.set("access_key", ACCESS_KEY);
    data.set("subject", `Contacto do portfólio: ${data.get("name")}`);
    setStatus("sending");
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
        signal: AbortSignal.timeout(15000),
      });
      const result = await response.json();
      if (!response.ok || result.success !== true)
        throw new Error(result.message);
      form.reset();
      setStatus("sent");
    } catch (error) {
      console.error(error);
      setStatus("error");
    }
  };
  return (
    <section
      id="contacto"
      className="section-shell content-section contact-new"
    >
      {title}
      <div className="contact-grid reveal">
        <div>
          <div className="eyebrow">
            <span className="status-dot" /> ABERTO A NOVAS POSSIBILIDADES
          </div>
          <h2>
            Vamos construir algo
            <br />
            <span className="text-primary">interessante?</span>
          </h2>
          <p>
            Tens uma ideia, um projecto ou uma oportunidade? Estou disponível
            para conversar e explorar novas possibilidades.
          </p>
          <div className="contact-list">
            <button type="button" onClick={copy}>
              {copied ? <Check size={17} /> : <Copy size={17} />}
              <span aria-live="polite">
                {EMAIL}
                <em className="copy-hint">
                  {copied ? "Email copiado!" : "Clica para copiar"}
                </em>
              </span>
            </button>
            <a
              href="https://wa.me/244940125888"
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={17} />
              <span>WhatsApp</span>
              <ArrowUpRight size={14} />
            </a>
            <a href="tel:+244940125888">
              <Phone size={17} />
              <span>+244 940 125 888</span>
              <ArrowUpRight size={14} />
            </a>
            <a
              href="https://github.com/Neriomanuel03"
              target="_blank"
              rel="noreferrer"
            >
              <Github size={17} />
              <span>GitHub</span>
              <ArrowUpRight size={14} />
            </a>
          </div>
          <small>
            <MapPin size={13} /> Angola, Luanda
          </small>
        </div>
        <form onSubmit={send}>
          <label>
            O teu nome
            <input
              name="name"
              required
              autoComplete="name"
              placeholder="Como te chamas?"
            />
          </label>
          <label>
            O teu email
            <input
              type="email"
              name="email"
              required
              autoComplete="email"
              placeholder="Para onde te respondo?"
            />
          </label>
          <label>
            A tua mensagem
            <textarea
              name="message"
              required
              rows={7}
              placeholder="Fala-me da tua ideia…"
            />
          </label>
          {/* campo escondido contra spam */}
          <input
            type="checkbox"
            name="botcheck"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            hidden
          />
          <button
            type="submit"
            className="button-primary"
            disabled={status === "sending"}
          >
            {status === "sending" ? "A enviar…" : "Enviar mensagem"}{" "}
            <Send size={16} />
          </button>
          <div className={`form-status ${status}`} role="status">
            {status === "sent" &&
              "Mensagem enviada. Obrigado, respondo assim que puder."}
            {status === "error" && (
              <>
                Não foi possível enviar. Tenta pelo{" "}
                <a
                  href="https://wa.me/244940125888"
                  target="_blank"
                  rel="noreferrer"
                >
                  WhatsApp
                </a>{" "}
                ou por <a href={`mailto:${EMAIL}`}>email</a>.
              </>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
