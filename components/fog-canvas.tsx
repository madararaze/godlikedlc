"use client";

import { useEffect, useRef } from "react";

export function FogCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const blobs = [
      { x: 0.22, y: 0.18, r: 0.42, a: 0.045, s: 0.00021 },
      { x: 0.78, y: 0.3, r: 0.36, a: 0.035, s: 0.00017 },
      { x: 0.5, y: 0.72, r: 0.46, a: 0.03, s: 0.00013 },
    ];

    let w = 0;
    let h = 0;
    let raf = 0;
    let last = 0;

    const resize = () => {
      w = canvas.clientWidth || window.innerWidth;
      h = canvas.clientHeight || window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (time: number) => {
      ctx.clearRect(0, 0, w, h);
      for (const b of blobs) {
        const t = reduced ? 0 : time * b.s;
        const x = (b.x + Math.sin(t) * 0.06) * w;
        const y = (b.y + Math.cos(t * 0.8) * 0.05) * h;
        const r = b.r * Math.max(w, h);
        const g = ctx.createRadialGradient(x, y, 0, x, y, r);
        g.addColorStop(0, `rgba(255,255,255,${b.a})`);
        g.addColorStop(0.55, `rgba(255,255,255,${b.a * 0.35})`);
        g.addColorStop(1, "rgba(255,255,255,0)");
        ctx.fillStyle = g;
        ctx.fillRect(x - r, y - r, r * 2, r * 2);
      }
    };

    const frame = (time: number) => {
      if (time - last < 40) {
        raf = requestAnimationFrame(frame);
        return;
      }
      last = time;
      draw(time);
      raf = requestAnimationFrame(frame);
    };

    resize();
    if (reduced) draw(0);
    else raf = requestAnimationFrame(frame);

    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas className="hb-fog" ref={ref} aria-hidden="true" />;
}
