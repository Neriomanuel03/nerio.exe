import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
// Retrato já recortado (fundo transparente)
const portrait = "/images/nerio-portrait-cutout.webp";
// Do menos denso para o mais denso
const glyphs = " .:-=+*#%@";
const fontSize = 7;

type Dot = {
  x: number;
  y: number;
  homeX: number;
  homeY: number;
  vx: number;
  vy: number;
  glyph: string;
  alpha: number;
  delay: number;
  phase: number;
};
export function ParticlePortrait() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pausedRef = useRef(false);
  const [paused, setPaused] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);
  // alinha a base do retrato com a base dos botões (só quando estão lado a lado)
  useEffect(() => {
    const wrap = canvasRef.current?.parentElement;
    const actions = document.querySelector<HTMLElement>(".hero-actions");
    if (!wrap || !actions) return;
    const top = (element: HTMLElement) => {
      let y = 0;
      for (
        let node: HTMLElement | null = element;
        node;
        node = node.offsetParent as HTMLElement | null
      )
        y += node.offsetTop;
      return y;
    };
    const align = () => {
      const sideBySide =
        wrap.getBoundingClientRect().left >
        actions.getBoundingClientRect().left + 100;
      const scale = Math.min(wrap.offsetWidth / 480, wrap.offsetHeight / 540);
      const portraitBottom = top(wrap) + (wrap.offsetHeight + 540 * scale) / 2;
      wrap.style.translate = sideBySide
        ? `0 ${Math.min(0, top(actions) + actions.offsetHeight - portraitBottom)}px`
        : "0 0";
    };
    align();
    window.addEventListener("resize", align);
    void document.fonts?.ready.then(align);
    return () => window.removeEventListener("resize", align);
  }, []);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let frame = 0,
      disposed = false,
      visible = true;
    const mouse = {
      x: -1000,
      y: -1000,
      targetX: -1000,
      targetY: -1000,
      active: false,
    };
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const image = new Image();
    const width = 480,
      height = 540;
    canvas.width = width * 2;
    canvas.height = height * 2;
    ctx.scale(2, 2);
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? false;
    });
    observer.observe(canvas);
    const move = (event: PointerEvent) => {
      // o canvas usa object-fit: contain, por isso descontam-se as margens
      const box = canvas.getBoundingClientRect();
      const scale = Math.min(box.width / width, box.height / height);
      mouse.targetX =
        (event.clientX - box.left - (box.width - width * scale) / 2) / scale;
      mouse.targetY =
        (event.clientY - box.top - (box.height - height * scale) / 2) / scale;
      mouse.x = mouse.targetX;
      mouse.y = mouse.targetY; // resposta imediata, sem atraso
      mouse.active = true;
    };
    const leave = () => {
      mouse.active = false;
    };
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerleave", leave);
    canvas.addEventListener("pointercancel", leave);
    image.onload = () => {
      if (disposed) return;
      const sample = document.createElement("canvas");
      sample.width = width;
      sample.height = height;
      const sampling = sample.getContext("2d", { willReadFrequently: true });
      if (!sampling) return;
      sampling.drawImage(image, 354, 40, 790, 728, 0, 0, width, height);
      const pixels = sampling.getImageData(0, 0, width, height).data;
      const dots: Dot[] = [];
      for (let y = 0; y < height; y += fontSize * 1.1)
        for (let x = 0; x < width; x += fontSize * 0.7) {
          const index = (Math.floor(y) * width + Math.floor(x)) * 4;
          if ((pixels[index + 3] ?? 0) <= 128) continue;
          const light =
            ((pixels[index] ?? 0) +
              (pixels[index + 1] ?? 0) +
              (pixels[index + 2] ?? 0)) /
            765;
          // reforça o contraste para a camisa preta não desaparecer
          const tone = Math.min(1, Math.max(0, (light - 0.07) / 0.43));
          const spread = reduced ? 0 : 400;
          dots.push({
            x: x + (Math.random() - 0.5) * spread,
            y: y + (Math.random() - 0.5) * spread,
            homeX: x,
            homeY: y,
            vx: 0,
            vy: 0,
            glyph: glyphs[1 + Math.round(tone * (glyphs.length - 2))] ?? ".",
            alpha: 0.4 + tone * 0.6,
            delay: reduced ? 0 : Math.random() * 0.4,
            phase: Math.random() * Math.PI * 2,
          });
        }
      const sprites = new Map<string, HTMLCanvasElement>();
      for (const glyph of glyphs.slice(1)) {
        const sprite = document.createElement("canvas");
        sprite.width = sprite.height = 24;
        const pen = sprite.getContext("2d");
        if (pen) {
          pen.font = `${fontSize * 2}px monospace`;
          pen.textAlign = "center";
          pen.textBaseline = "middle";
          pen.fillStyle = "rgb(100,255,218)";
          pen.fillText(glyph, 12, 12);
        }
        sprites.set(glyph, sprite);
      }
      setReady(true);
      let elapsed = 0,
        last = 0;
      const draw = (time: number) => {
        if (disposed) return;
        frame = requestAnimationFrame(draw);
        // limita a cerca de 60 fps, também em ecrãs de 120 Hz
        if (last && time - last < 15) return;
        const step = last ? Math.min(0.05, (time - last) / 1000) : 0;
        last = time;
        if (!visible || (pausedRef.current && elapsed > 4)) return;
        elapsed = reduced ? 10 : elapsed + step;
        ctx.clearRect(0, 0, width, height);
        for (const dot of dots) {
          const age = elapsed - dot.delay;
          if (age < 0) continue;
          const fade = 1 - (1 - Math.min(age / 1.5, 1)) ** 2;
          const ease = 1 - (1 - Math.min(age / 2.5, 1)) ** 3;
          let shimmer = 0;
          if (reduced) {
            dot.x = dot.homeX;
            dot.y = dot.homeY;
          } else {
            if (mouse.active) {
              const dx = dot.x - mouse.x,
                dy = dot.y - mouse.y,
                distance = Math.hypot(dx, dy),
                reach = width * 0.2;
              if (distance > 0 && distance < reach) {
                const force = (1 - distance / reach) * 7;
                dot.vx += (dx / distance) * force;
                dot.vy += (dy / distance) * force;
              }
            }
            dot.vx += (dot.homeX - dot.x) * (0.01 + ease * 0.08);
            dot.vy += (dot.homeY - dot.y) * (0.01 + ease * 0.08);
            const alive = mouse.active || age < 3;
            if (alive) {
              shimmer = Math.sin(elapsed * 2 + dot.phase) * 0.1;
              dot.vx += Math.sin(elapsed * 0.5 + dot.homeY * 0.1) * 0.15;
              dot.vy += Math.cos(elapsed * 0.5 + dot.homeX * 0.1) * 0.15;
            }
            dot.vx *= alive ? 0.92 : 0.85;
            dot.vy *= alive ? 0.92 : 0.85;
            dot.x += dot.vx;
            dot.y += dot.vy;
          }
          ctx.globalAlpha = Math.min(
            1,
            Math.max(0, dot.alpha * fade + shimmer),
          );
          const sprite = sprites.get(dot.glyph);
          if (sprite) ctx.drawImage(sprite, dot.x - 6, dot.y - 6, 12, 12);
        }
      };
      frame = requestAnimationFrame(draw);
    };
    image.onerror = () => setReady(false);
    image.src = portrait;
    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      observer.disconnect();
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerleave", leave);
      canvas.removeEventListener("pointercancel", leave);
    };
  }, []);
  return (
    <div className="portrait-wrap">
      <canvas
        ref={canvasRef}
        role="img"
        aria-label="Retrato de Nério Manuel formado por partículas turquesa"
        data-ready={ready}
      />
      <button
        className="animation-control"
        onClick={() => setPaused(!paused)}
        aria-label={paused ? "Retomar animação" : "Pausar animação"}
      >
        {paused ? <Play size={13} /> : <Pause size={13} />}
      </button>
    </div>
  );
}
