"use client";

import { useEffect, useRef } from "react";

/**
 * ScrollFX — драйвер скролл-анимаций.
 * Для каждого [data-fx] считает прогресс относительно центра вьюпорта
 * и пишет CSS-переменные, которые читает globals.css.
 *
 *  --p   прогресс от -1 (элемент ниже центра) до 1 (выше центра)
 *  --pa  |--p|
 *  --in  насколько элемент въехал снизу (0 -> 1)
 *  --out насколько элемент ушёл вверх (0 -> 1)
 */
export function ScrollFX() {
  const barRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    const items = Array.from(document.querySelectorAll<HTMLElement>("[data-fx]"));
    if (!items.length) return;

    let raf = 0;
    let lastY = window.scrollY;
    let velocity = 0;

    const measure = () => {
      raf = 0;
      const vh = window.innerHeight || 1;
      const y = window.scrollY;
      const dy = y - lastY;
      lastY = y;
      velocity += (dy - velocity) * 0.18;
      root.style.setProperty(
        "--v",
        Math.max(-70, Math.min(70, velocity)).toFixed(2)
      );
      root.style.setProperty("--sy", Math.max(-80, Math.min(80, y * 0.035)).toFixed(1));

      const max = document.documentElement.scrollHeight - vh || 1;
      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${Math.min(1, Math.max(0, y / max))})`;
      }

      for (const el of items) {
        const rect = el.getBoundingClientRect();
        if (rect.bottom < -vh * 0.6 || rect.top > vh * 1.6) continue;

        const center = rect.top + rect.height / 2;
        const p = Math.max(
          -1,
          Math.min(1, (vh / 2 - center) / (vh / 2 + rect.height / 2))
        );
        el.style.setProperty("--p", p.toFixed(4));
        el.style.setProperty("--pa", Math.abs(p).toFixed(4));
        el.style.setProperty("--in", Math.max(0, -p).toFixed(4));
        el.style.setProperty("--out", Math.max(0, p).toFixed(4));
      }
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="scroll-progress" aria-hidden="true">
      <span ref={barRef} />
    </div>
  );
}
