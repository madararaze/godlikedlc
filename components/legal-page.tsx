import { SiteHeader } from "./site-header";
import { SiteFooter } from "./site-footer";
import { CookieBanner } from "./cookie-banner";

export type LegalSection = {
  title: string;
  paragraphs?: string[];
  list?: string[];
};

export function LegalPage({
  badge,
  title,
  subtitle,
  updated,
  sections,
}: {
  badge: string;
  title: string;
  subtitle: string;
  updated: string;
  sections: LegalSection[];
}) {
  return (
    <>
      <SiteHeader />
      <main className="legal">
        <header className="legal-head">
          <span className="legal-badge">{badge}</span>
          <h1 className="legal-title">{title}</h1>
          <p className="legal-sub">{subtitle}</p>
          <p className="legal-updated">Обновлено: {updated}</p>
        </header>

        <div className="legal-grid">
          <aside className="legal-toc" aria-label="Содержание">
            <span>Содержание</span>
            {sections.map((section, i) => (
              <a key={section.title} href={`#section-${i + 1}`}>
                <b>{String(i + 1).padStart(2, "0")}</b>
                {section.title}
              </a>
            ))}
          </aside>

          <article className="legal-body">
            {sections.map((section, i) => (
              <section key={section.title} id={`section-${i + 1}`}>
                <h2>
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  {section.title}
                </h2>
                {section.paragraphs?.map((text) => (
                  <p key={text.slice(0, 40)}>{text}</p>
                ))}
                {section.list && (
                  <ul>
                    {section.list.map((item) => (
                      <li key={item.slice(0, 40)}>{item}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
            <p className="legal-footnote">
              Если что-то осталось непонятным — напишите нам в Telegram{" "}
              <a href="https://t.me/godlike_manager" target="_blank" rel="noreferrer">
                @godlike_manager
              </a>
              . Отвечаем по будням с 10:00 до 22:00 (МСК).
            </p>
          </article>
        </div>
      </main>
      <SiteFooter />
      <CookieBanner />
    </>
  );
}
