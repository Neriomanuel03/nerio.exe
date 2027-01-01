import { useEffect, useRef } from "react";

// Luz suave no fundo que segue o rato (ignora toques)
export function Spotlight() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const move = (event: PointerEvent) => {
      const light = ref.current;
      if (!light || event.pointerType !== "mouse") return;
      light.style.setProperty("--x", `${event.clientX}px`);
      light.style.setProperty("--y", `${event.clientY}px`);
      light.style.opacity = "1";
    };
    const hide = () => {
      if (ref.current) ref.current.style.opacity = "0";
    };
    window.addEventListener("pointermove", move);
    document.documentElement.addEventListener("mouseleave", hide);
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("mouseleave", hide);
    };
  }, []);
  return <div ref={ref} className="spotlight" aria-hidden="true" />;
}
