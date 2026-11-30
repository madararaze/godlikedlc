"use client";

import { useEffect, useRef, useState } from "react";
import { useIntroDone } from "./intro";

const lines = ["Godlike raises", "the bar"];

type Char = { c: string; x: number; y: number; i: number };

export function TracedTitle() {
  const done = useIntroDone();
  const rootRef = useRef<HTMLHeadingElement>(null);
  const [geom, setGeom] = useState<{ w: number; h: number; fs: number; chars: Char[] } | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const measure = () => {
      const box = root.getBoundingClientRect();
      const fs = parseFloat(getComputedStyle(root).fontSize) || 72;
      const chars: Char[] = [];
      let i = 0;
      root.querySelectorAll<HTMLElement>("[data-char]").forEach((span) => {
        const c = span.dataset.char || "";
        if (c.trim() === "") return;
        const r = span.getBoundingClientRect();
        chars.push({
          c,
          x: r.left - box.left,
          y: r.top - box.top + fs * 0.82,
          i: i++,
        });
      });
      setGeom({ w: box.width, h: box.height, fs, chars });
    };

    measure();
    document.fonts?.ready.then(measure);
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const letter = (ch: Char, key: string) => (
    <text key={key} x={ch.x} y={ch.y} style={{ ["--i" as string]: ch.i }}>
      {ch.c}
    </text>
  );

  return (
    <h1 ref={rootRef} className={`traced-title${done ? " is-armed" : ""}`}>
      <span className="ht-fill">
        {lines.map((line, li) => (
          <span className="ht-line-block" key={li}>
            {Array.from(line).map((c, ci) => (
              <span data-char={c} key={ci}>
                {c === " " ? "\u00a0" : c}
              </span>
            ))}
          </span>
        ))}
      </span>

      {geom && (
        <>
          <svg
            className="ht-halo ht-overlay"
            viewBox={`0 0 ${geom.w} ${geom.h}`}
            aria-hidden="true"
            style={{ fontSize: geom.fs }}
          >
            {geom.chars.map((ch) => letter(ch, `h${ch.i}`))}
          </svg>
          <svg
            className="ht-ink ht-overlay"
            viewBox={`0 0 ${geom.w} ${geom.h}`}
            aria-hidden="true"
            style={{ fontSize: geom.fs }}
          >
            {geom.chars.map((ch) => letter(ch, `n${ch.i}`))}
          </svg>
          <svg
            className="ht-line ht-overlay"
            viewBox={`0 0 ${geom.w} ${geom.h}`}
            aria-hidden="true"
            style={{ fontSize: geom.fs }}
          >
            {geom.chars.map((ch) => letter(ch, `l${ch.i}`))}
          </svg>
        </>
      )}
    </h1>
  );
}
