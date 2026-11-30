"use client";

import Link from "next/link";
import {
  ChevronDown,
  Languages,
  Menu,
  Sparkles,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import { Magnetic } from "./magnetic";

type DropdownItem = { title: string; desc: string; href: string };

const partnerMenu: DropdownItem[] = [
  { title: "Ваш промокод", desc: "Скидка друзьям, доход вам", href: "/partnership" },
  { title: "Стать партнёром", desc: "Стримеры, комьюнити, медиа", href: "/partnership" },
  { title: "Партнёрская программа", desc: "20% пожизненно с каждой покупки", href: "/partnership" },
];

const studioMenu: DropdownItem[] = [
  { title: "Все текстуры", desc: "Любой размер и формат", href: "/textures" },
  { title: "Редактор ресурспаков", desc: "Свои текстуры без лишних шагов", href: "/resourcepacks" },
  { title: "Партнёрство", desc: "Материалы и пресс-кит", href: "/partnership" },
];

function Dropdown({ label, items }: { label: string; items: DropdownItem[] }) {
  return (
    <div className="dropdown">
      <button className="nav-link" type="button">
        {label} <ChevronDown size={13} />
      </button>
      <div className="dropdown-menu">
        {items.map((item) => (
          <Link key={item.title} href={item.href}>
            {item.title}
            <small>{item.desc}</small>
          </Link>
        ))}
      </div>
    </div>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [authed, setAuthed] = useState(false);
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    setAuthed(localStorage.getItem("godlike_auth") === "1");
    const onScroll = () => setCompact(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className={`header-fixed${compact ? " is-compact" : ""}`}>
      <div className="header-pill">
        <Link href="/" className="brand" aria-label="Godlike — на главную">
          <Sparkles size={19} strokeWidth={1.7} />
          Godlike <span className="brand-dlc">DLC</span>
        </Link>

        <nav className="site-nav" aria-label="Основная навигация">
          <Link className="nav-link" href="/#features">Функции</Link>
          <Link className="nav-link" href="/#pricing">Цены</Link>
          <Dropdown label="Партнёрство" items={partnerMenu} />
          <Dropdown label="Студия" items={studioMenu} />
          <Link className="nav-link" href="/#help">Контакты</Link>
        </nav>

        <div className="header-actions">
          <button className="lang-btn" type="button">
            <Languages size={15} /> Russian <ChevronDown size={12} />
          </button>
          {authed ? (
            <Link className="btn-white" href="/account">Профиль →</Link>
          ) : (
            <>
              <Link className="login-link" href="/login">Войти</Link>
              <Magnetic strength={0.16}><Link className="btn-white" href="/registration">Регистрация →</Link></Magnetic>
            </>
          )}
          <button
            className="icon-btn menu-toggle"
            type="button"
            aria-label={open ? "Закрыть меню" : "Открыть меню"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="mobile-menu">
          <Link href="/#features" onClick={() => setOpen(false)}>Функции</Link>
          <Link href="/#pricing" onClick={() => setOpen(false)}>Цены</Link>
          <Link href="/partnership" onClick={() => setOpen(false)}>Партнёрство</Link>
          <Link href="/textures" onClick={() => setOpen(false)}>Студия</Link>
          <Link href="/#help" onClick={() => setOpen(false)}>Контакты</Link>
          <Link href={authed ? "/account" : "/login"} onClick={() => setOpen(false)}>
            {authed ? "Профиль" : "Войти"}
          </Link>
        </div>
      )}
    </div>
  );
}
