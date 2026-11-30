"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const previous = useRef(pathname);
  const [wipe, setWipe] = useState(false);

  useEffect(() => {
    if (previous.current === pathname) return;
    previous.current = pathname;
    setWipe(true);
    const timer = setTimeout(() => setWipe(false), 620);
    return () => clearTimeout(timer);
  }, [pathname]);

  return (
    <>
      {wipe && (
        <div className="route-curtain" aria-hidden="true">
          <span className="route-curtain-line" />
        </div>
      )}
      <div key={pathname} className="route-fade">
        {children}
      </div>
    </>
  );
}
