import { useEffect, useRef, useState, type ReactNode } from 'react';

const steps = [
  { name: 'Estrutura', text: 'Primeiro, o conteúdo certo no sítio certo.', code: '<article>\n  <h3>Uma ideia</h3>\n  <p>À espera de forma.</p>\n  <button>Gostei</button>\n</article>' },
  { name: 'Estilo', text: 'Depois, cor, espaço e hierarquia.', code: 'article {\n  padding: 28px;\n  border-radius: 18px;\n  background: #101b2d;\n}' },
  { name: 'Interacção', text: 'A interface passa a responder. Experimenta o botão.', code: 'const [likes, setLikes] = useState(0);\n\nbutton.onClick = () =>\n  setLikes(likes + 1);' },
  { name: 'Responsivo', text: 'Por fim, adapta-se a qualquer ecrã.', code: '@media (max-width: 480px) {\n  article {\n    width: 220px;\n    text-align: center;\n  }\n}' },
];

export function CodeLab({ title }: { title: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const [step, setStep] = useState(0);
  const [chars, setChars] = useState(0);
  const [likes, setLikes] = useState(0);
  const [auto, setAuto] = useState(true);
  const [visible, setVisible] = useState(false);
  const code = steps[step]!.code;
  useEffect(() => {
    if (!ref.current || !window.IntersectionObserver) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry?.isIntersecting ?? false), { threshold: .35 });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (!visible) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setChars(code.length); return; }
    if (chars < code.length) { const timer = setTimeout(() => setChars(chars + 1), 22); return () => clearTimeout(timer); }
    if (!auto) return;
    const timer = setTimeout(() => { setStep((step + 1) % steps.length); setChars(0); }, 2600);
    return () => clearTimeout(timer);
  }, [visible, chars, code, step, auto]);
  return <section ref={ref} className="section-shell content-section code-lab reveal">
    {title}
    <h3 className="lab-title">Do código à <span className="text-primary">interface.</span></h3>
    <p>{steps[step]!.text}</p>
    <div className="lab-steps">{steps.map((item, index) => <button key={item.name} aria-pressed={index === step} onClick={() => { setAuto(false); setStep(index); setChars(0); }}>{index + 1}. {item.name}</button>)}</div>
    <div className="lab-grid">
      <pre aria-label={code}>{code.slice(0, chars)}<i/></pre>
      <div className="lab-stage">
        <article className={`lab-card level-${step}`}>
          <h3>Uma ideia</h3>
          <p>{step ? 'Agora já tem forma.' : 'À espera de forma.'}</p>
          <button onClick={() => { setAuto(false); if (step >= 2) setLikes(likes + 1); }}>Gostei{step >= 2 ? ` · ${likes}` : ''}</button>
        </article>
      </div>
    </div>
  </section>;
}
