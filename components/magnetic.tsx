"use client";

import { useRef } from "react";

export function Magnetic({
  children,
  strength = 0.22,
  className = "",
}: {
  children: React.ReactNode;
  strength?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);

  const move = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left - r.width / 2) * strength;
    const y = (e.clientY - r.top - r.height / 2) * strength;
    el.style.transition = "transform .12s linear";
    el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  };

  const leave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transition = "transform .55s cubic-bezier(.2,.8,.2,1)";
    el.style.transform = "translate3d(0,0,0)";
  };

  return (
    <span
      ref={ref}
      className={`magnetic ${className}`.trim()}
      onMouseMove={move}
      onMouseLeave={leave}
    >
      {children}
    </span>
  );
}
