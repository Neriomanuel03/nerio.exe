import { useEffect, useRef, useState, type ReactNode } from 'react';

// Muda a frase aqui. Palavras entre *asteriscos* ficam destacadas.
const TEXT = 'Não quero apenas escrever código. Quero transformar *problemas* *reais* em interfaces *simples,* rápidas e fáceis de usar. Cada projecto é uma oportunidade de *aprender,* melhorar e criar algo que faça *diferença.*';

export function TextReveal({ title }: { title: ReactNode }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const words = TEXT.split(' ');
  const [lit, setLit] = useState(0);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setLit(words.length); return; }
    const update = () => {
      const box = ref.current?.getBoundingClientRect();
      if (!box) return;
      // começa perto do fundo do ecrã e acaba quando o texto chega ao meio
      const start = window.innerHeight * .85, end = Math.max(0, (window.innerHeight - box.height) / 2);
      const progress = Math.min(1, Math.max(0, (start - box.top) / (start - end)));
      setLit(Math.round(progress * words.length));
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => { window.removeEventListener('scroll', update); window.removeEventListener('resize', update); };
  }, [words.length]);
  return <section className="section-shell content-section text-reveal">
    {title}
    <p ref={ref}>{words.map((word, index) => <span key={index} className={`${index < lit ? 'lit' : ''} ${word.startsWith('*') ? 'accent' : ''}`}>{word.replaceAll('*', '')} </span>)}</p>
  </section>;
}
