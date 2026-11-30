"use client";

import { usePathname } from "next/navigation";
import { createContext, useContext, useEffect, useRef, useState } from "react";

const IntroContext = createContext(true);

export function useIntroDone() {
  return useContext(IntroContext);
}

export function IntroProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [phase, setPhase] = useState<"idle" | "show" | "leave" | "done">("idle");
  const hasShown = useRef(false);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    // Strict Mode вызывает эффект дважды — useRef сохраняется между вызовами.
    // Повторные переходы по SPA уже не запускают интро.
    if (hasShown.current) return;
    hasShown.current = true;

    setPhase("show");
    timers.current.push(setTimeout(() => setPhase("leave"), 1250));
    timers.current.push(setTimeout(() => setPhase("done"), 1900));
  }, [pathname]);

  const skip = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    setPhase("done");
  };

  return (
    <IntroContext.Provider value={phase === "done"}>
      {children}
      {(phase === "show" || phase === "leave") && (
        <div
          className={`intro-overlay ${phase === "leave" ? "leaving" : ""}`}
          aria-hidden="true"
        >
          <svg className="intro-signature" viewBox="0 0 440 118" aria-hidden="true">
            <text className="sig-line" x="220" y="90" textAnchor="middle">Godlike</text>
            <text className="sig-fill" x="220" y="90" textAnchor="middle">Godlike</text>
          </svg>
          <button className="intro-skip" type="button" onClick={skip}>Пропустить →</button>
        </div>
      )}
    </IntroContext.Provider>
  );
}
