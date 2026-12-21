"use client";

import { ReactNode, useEffect, useRef, useState } from "react";

interface IStickyAside {
  className?: string;
  children: ReactNode;
}

/** Üst menünün altında kalan boşluk (px). */
const TOP = 96;
const BOTTOM = 16;

/**
 * Uzun listelerin yanında duran sağ kolon. Ekrana sığıyorsa menünün altına yapışır; sığmıyorsa önce
 * kendisi de kayar, alt ucu ekranın altına gelince orada kalır (negatif top). Böylece kolonun hiçbir
 * kısmı erişilemez olmaz. Yapışma yalnızca lg ve üstünde; mobilde kolon listenin altında akar.
 */
export default function StickyAside({ className = "", children }: IStickyAside) {
  const ref = useRef<HTMLElement>(null);
  const [top, setTop] = useState(TOP);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => setTop(Math.min(TOP, window.innerHeight - el.offsetHeight - BOTTOM));
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    window.addEventListener("resize", update);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <aside ref={ref} className={`lg:sticky lg:self-start ${className}`} style={{ top }}>
      {children}
    </aside>
  );
}
