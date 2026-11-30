"use client";

import { Activity, Crosshair, Gauge, Keyboard, MapPin, MousePointer2, Timer } from "lucide-react";
import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { createPortal } from "react-dom";
import { FogCanvas } from "./fog-canvas";

const potions = [
  ["Resistance", "0:45"],
  ["Strength II", "0:30"],
  ["Swiftness II", "0:22"],
];

const staff = [
  ["Administrator", "Godlike"],
  ["Helper", "Moderator"],
  ["Tester", "Murderer"],
];

export function HudScene() {
  const [mounted, setMounted] = useState(false);
  const drag = useRef<{ el: HTMLElement; x: number; y: number; dx: number; dy: number } | null>(null);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    const el = (e.target as HTMLElement).closest<HTMLElement>(".hud-item, .hud-panel");
    if (!el) return;
    drag.current = {
      el,
      x: e.clientX,
      y: e.clientY,
      dx: Number(el.dataset.dx || 0),
      dy: Number(el.dataset.dy || 0),
    };
    el.setPointerCapture(e.pointerId);
    el.style.cursor = "grabbing";
  };

  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d) return;
    const dx = d.dx + e.clientX - d.x;
    const dy = d.dy + e.clientY - d.y;
    d.el.style.setProperty("--dx", `${dx}px`);
    d.el.style.setProperty("--dy", `${dy}px`);
    d.el.dataset.dx = String(dx);
    d.el.dataset.dy = String(dy);
  };

  const onPointerUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d) return;
    d.el.releasePointerCapture(e.pointerId);
    d.el.style.cursor = "";
    drag.current = null;
  };

  return createPortal(
    <div
      className="hud-scene"
      aria-hidden="true"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
    >
      <FogCanvas />
      <span className="hud-cross" style={{ top: "17%", left: "2.4%" }}>+</span>
      <span className="hud-cross" style={{ top: "74%", left: "2.4%" }}>+</span>
      <span className="hud-cross" style={{ top: "23%", right: "2.4%" }}>+</span>
      <span className="hud-cross" style={{ top: "80%", right: "2.4%" }}>+</span>

      <div className="hud-item" style={{ top: "13%", left: "3%", animationDelay: "-2s" }}>
        <MousePointer2 size={11} /> RIGHT CLICK settings
      </div>
      <div className="hud-item" style={{ top: "19%", left: "6%", animationDelay: "-7s" }}>
        <Activity size={11} /> 14 MS
      </div>
      <div className="hud-panel" style={{ top: "27%", left: "2.6%", animationDelay: "-4s" }}>
        <span className="hud-panel-title">Potions</span>
        {potions.map(([name, time]) => (
          <div className="hud-row" key={name}>
            <span className="hud-dot" />
            <span>{name}</span>
            <span className="hud-time">{time}</span>
          </div>
        ))}
      </div>
      <div className="hud-item" style={{ top: "49%", left: "6%", animationDelay: "-8s" }}>
        <Keyboard size={11} /> Keybinds
      </div>
      <div className="hud-item" style={{ top: "55%", left: "3%", animationDelay: "-3s" }}>
        <MapPin size={11} /> Waypoints · 312m
      </div>
      <div className="hud-item hud-item-ghost" style={{ top: "67%", left: "6%", animationDelay: "-11s" }}>
        <Timer size={11} /> Cooldowns
      </div>
      <div className="hud-coords" style={{ bottom: "6%", left: "4%" }}>X -146 &nbsp; Y 80 &nbsp; Z 812</div>

      <div className="hud-item" style={{ top: "13%", right: "3%", animationDelay: "-5s" }}>
        <Gauge size={11} /> 19.6 TPS
      </div>
      <div className="hud-item hud-item-ghost" style={{ top: "19%", right: "7%", animationDelay: "-9s" }}>
        144 FPS
      </div>
      <div className="hud-panel" style={{ top: "27%", right: "2.6%", animationDelay: "-9s" }}>
        <span className="hud-panel-title">StaffList</span>
        {staff.map(([role, name]) => (
          <div className="hud-row" key={name}>
            <span className="hud-dot" />
            <span>{role}</span>
            <span className="hud-time">{name}</span>
          </div>
        ))}
      </div>
      <div className="hud-item" style={{ top: "50%", right: "6%", animationDelay: "-1s" }}>
        <Timer size={11} /> Cooldowns
      </div>
      <div className="hud-item" style={{ top: "56%", right: "3%", animationDelay: "-6s" }}>
        <Crosshair size={11} /> TriggerBot · enabled
      </div>
      <div className="hud-item hud-item-ghost" style={{ top: "68%", right: "6%", animationDelay: "-13s" }}>
        <MapPin size={11} /> Waypoints
      </div>
      <div className="hud-coords" style={{ bottom: "6%", right: "4%" }}>144 FPS &nbsp; 14 MS</div>
    </div>,
    document.body
  );
}
