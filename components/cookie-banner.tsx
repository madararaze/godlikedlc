"use client";

import { useEffect, useState } from "react";

export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(localStorage.getItem("godlike_cookie") !== "accepted");
  }, []);

  if (!visible) return null;

  const accept = () => {
    localStorage.setItem("godlike_cookie", "accepted");
    setVisible(false);
  };

  return (
    <aside className="cookie" aria-label="Файлы cookie">
      <b>Файлы cookie</b>
      <p>
        Необходимые cookie нужны, чтобы работали вход и оплата. С вашего согласия
        используем ещё два вида: статистику посещений и партнёрские ссылки.
      </p>
      <div className="cookie-actions">
        <button type="button" onClick={accept}>Подробнее</button>
        <button type="button" onClick={accept}>Настроить</button>
        <button type="button" onClick={accept}>Только необходимые</button>
        <button type="button" className="accept" onClick={accept}>Принять все</button>
      </div>
    </aside>
  );
}
