import { useRef, type PointerEvent, type ReactNode } from "react";

// Puxa o conteúdo na direcção do rato (só com rato e com animações activas)
export function Magnetic({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLSpanElement>(null);
  const move = (event: PointerEvent<HTMLSpanElement>) => {
    const zone = ref.current,
      target = zone?.firstElementChild as HTMLElement | null;
    if (
      !zone ||
      !target ||
      event.pointerType !== "mouse" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const box = zone.getBoundingClientRect();
    const x = event.clientX - box.left - box.width / 2,
      y = event.clientY - box.top - box.height / 2;
    target.style.translate = `${x * 0.35}px ${y * 0.5}px`; // força do íman
  };
  const leave = () => {
    const target = ref.current?.firstElementChild as HTMLElement | null;
    if (target) target.style.translate = "0 0";
  };
  return (
    <span
      ref={ref}
      className="magnetic"
      onPointerMove={move}
      onPointerLeave={leave}
    >
      {children}
    </span>
  );
}
