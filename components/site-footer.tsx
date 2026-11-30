"use client";

import Link from "next/link";
import { QrCode, Send, MessageCircle, Play, Sparkles } from "lucide-react";

const columns = [
  {
    title: "Продукт",
    links: [
      ["Возможности", "/#features"],
      ["Цены", "/#pricing"],
      ["Профиль", "/account"],
      ["Партнёрство", "/partnership"],
    ],
  },
  {
    title: "Сообщество",
    links: [
      ["Discord", "https://discord.gg/godlikedlc"],
      ["YouTube", "https://youtube.com"],
      ["Telegram", "https://t.me/godlike_manager"],
      ["Поддержка", "/#help"],
    ],
  },
  {
    title: "Компания",
    links: [
      ["О нас", "/#features"],
      ["Пресс-кит", "/partnership"],
      ["Партнёрство", "/partnership"],
      ["Партнёрская программа", "/partnership"],
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-top">
          <div className="footer-brand">
            <div className="brand">
              <Sparkles size={19} strokeWidth={1.7} /> Godlike <span className="brand-dlc">DLC</span>
              <span className="footer-qr"><QrCode size={13} /></span>
            </div>
            <p>Современный клиент Minecraft. Чистый визуал, плавная производительность и серьёзная игра.</p>
            <div className="footer-socials">
              <a className="social" href="https://t.me/godlike_manager" target="_blank" rel="noreferrer"><Send size={12} /> Telegram</a>
              <a className="social" href="https://discord.gg/godlikedlc" target="_blank" rel="noreferrer"><MessageCircle size={12} /> Discord</a>
              <a className="social" href="https://youtube.com" target="_blank" rel="noreferrer"><Play size={12} /> YouTube</a>
            </div>
          </div>

          {columns.map((col) => (
            <div className="footer-col" key={col.title}>
              <h4>{col.title}</h4>
              {col.links.map(([label, href]) =>
                href.startsWith("http") ? (
                  <a key={label} href={href} target="_blank" rel="noreferrer">{label}</a>
                ) : (
                  <Link key={label} href={href}>{label}</Link>
                )
              )}
            </div>
          ))}
        </div>

        <div className="footer-bottom">
          <div>
            <div>© 2026 Godlike DLC. Все права защищены.</div>
            <div style={{ marginTop: 6 }}>Не связан с Mojang или Microsoft</div>
          </div>
          <div className="footer-bottom-links">
            <Link href="/privacy">Политика конфиденциальности</Link>
            <Link href="/terms">Пользовательское соглашение</Link>
            <Link href="/rules">Правила пользования</Link>
            <Link href="/#pricing">Цены и тарифы</Link>
            <Link href="/#help">Контакты</Link>
            <button onClick={() => { localStorage.removeItem("godlike_cookie"); location.reload(); }}>Настройки cookie</button>
          </div>
        </div>
      </div>
    </footer>
  );
}
