"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  BadgeCheck,
  Bell,
  BookOpen,
  Check,
  Cloud,
  Coins,
  Copy,
  CreditCard,
  Download,
  EyeOff,
  Fingerprint,
  Gift,
  Grid2X2,
  KeyRound,
  LayoutGrid,
  Lock,
  Menu,
  MessageCircle,
  MonitorSmartphone,
  Palette,
  Plus,
  RefreshCw,
  Search,
  Settings2,
  ShieldCheck,
  Snowflake,
  Sparkles,
  Tag,
  Users,
  Video,
  Wallet,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useToast } from "@/components/toast";

type SectionKey =
  | "overview" | "profile" | "subscription" | "license" | "loader" | "freeze"
  | "promo" | "finance" | "payments" | "install" | "verification" | "security"
  | "webconfigs" | "friends" | "market" | "media" | "events" | "beta"
  | "resourcepacks" | "textures" | "partnership" | "settings";

const groups: { title: string; items: { key: SectionKey; label: string; icon: typeof Grid2X2; beta?: boolean }[] }[] = [
  { title: "Аккаунт", items: [
    { key: "overview", label: "Обзор", icon: Grid2X2 },
    { key: "profile", label: "Профиль", icon: Fingerprint },
  ] },
  { title: "Подписка", items: [
    { key: "subscription", label: "Подписка", icon: CreditCard },
    { key: "license", label: "Ключ и HWID", icon: KeyRound },
    { key: "loader", label: "Лоадер", icon: Download },
    { key: "freeze", label: "Заморозка подписки", icon: Snowflake },
    { key: "promo", label: "Промокод", icon: Tag },
    { key: "finance", label: "Финансы", icon: Wallet },
    { key: "payments", label: "Выплаты", icon: Coins },
  ] },
  { title: "Помощь", items: [
    { key: "install", label: "Помощь по установке", icon: BookOpen },
    { key: "verification", label: "Помощь по проверкам", icon: ShieldCheck },
    { key: "security", label: "Безопасность", icon: Lock },
  ] },
  { title: "Сервисы", items: [
    { key: "webconfigs", label: "Веб-конфиги", icon: Cloud },
    { key: "friends", label: "Друзья", icon: Users },
    { key: "market", label: "Маркет", icon: LayoutGrid },
    { key: "media", label: "Медиа", icon: Video },
    { key: "events", label: "Ивенты", icon: Bell },
    { key: "beta", label: "BETA", icon: Sparkles, beta: true },
    { key: "resourcepacks", label: "Ресурспаки", icon: Palette },
    { key: "textures", label: "Текстуры", icon: LayoutGrid },
    { key: "partnership", label: "Партнёрство", icon: BadgeCheck },
  ] },
  { title: "Настройки", items: [
    { key: "settings", label: "Оформление", icon: Settings2 },
  ] },
];

const sectionMeta: Record<SectionKey, { title: string; subtitle: string; icon: typeof Grid2X2 }> = {
  overview: { title: "Обзор", subtitle: "Всё важное о вашей подписке и аккаунте.", icon: Grid2X2 },
  profile: { title: "Профиль", subtitle: "Личные данные и настройки аккаунта.", icon: Fingerprint },
  subscription: { title: "Подписка", subtitle: "Управление тарифом и продление доступа.", icon: CreditCard },
  license: { title: "Ключ и HWID", subtitle: "Ключ лоадера, привязка и сброс HWID.", icon: KeyRound },
  loader: { title: "Лоадер", subtitle: "Скачайте и настройте файл запуска клиента.", icon: Download },
  freeze: { title: "Заморозка подписки", subtitle: "Поставьте подписку на паузу.", icon: Snowflake },
  promo: { title: "Промокод", subtitle: "Скидки для вас и ваших друзей.", icon: Tag },
  finance: { title: "Финансы", subtitle: "Баланс, пополнение и история операций.", icon: Wallet },
  payments: { title: "Выплаты", subtitle: "Заявки на вывод и история выплат.", icon: Coins },
  install: { title: "Помощь по установке", subtitle: "Пошаговое руководство по запуску.", icon: BookOpen },
  verification: { title: "Помощь по проверкам", subtitle: "Прохождение проверок безопасно.", icon: ShieldCheck },
  security: { title: "Безопасность", subtitle: "Пароль и привязанные сервисы.", icon: Lock },
  webconfigs: { title: "Веб-конфиги", subtitle: "Создавайте, делитесь и импортируйте пресеты.", icon: Cloud },
  friends: { title: "Друзья", subtitle: "Добавляйте друзей и дарите подписки.", icon: Users },
  market: { title: "Маркет", subtitle: "Конфиги и ресурспаки от сообщества.", icon: LayoutGrid },
  media: { title: "Медиа", subtitle: "Ролики, просмотры и выплаты за контент.", icon: Video },
  events: { title: "Ивенты", subtitle: "Розыгрыши и ключи для зрителей.", icon: Bell },
  beta: { title: "BETA", subtitle: "Функции в тестировании — онлайн UNO.", icon: Sparkles },
  resourcepacks: { title: "Ресурспаки", subtitle: "Редактор текстур и свои ресурспаки.", icon: Palette },
  textures: { title: "Текстуры", subtitle: "Все текстуры Minecraft в одном месте.", icon: LayoutGrid },
  partnership: { title: "Партнёрство", subtitle: "Медиа-программа, промокод и выплаты.", icon: BadgeCheck },
  settings: { title: "Оформление", subtitle: "Внешний вид личного кабинета.", icon: Settings2 },
};

export default function AccountPage() {
  const router = useRouter();
  const toast = useToast();
  const [section, setSection] = useState<SectionKey>("overview");
  const [email, setEmail] = useState("");
  const [loaderOpen, setLoaderOpen] = useState(false);
  const [loaderName, setLoaderName] = useState("Spotify.exe");
  const [hidden, setHidden] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    if (localStorage.getItem("godlike_auth") !== "1") {
      router.replace("/login");
      return;
    }
    setEmail(localStorage.getItem("godlike_email") || "godlikeplayer@example.com");
  }, [router]);

  const copy = (text: string, label = "Скопировано!") => {
    navigator.clipboard?.writeText(text).catch(() => {});
    toast(label);
  };

  const key = "SYS-8F4C-2A91-7DB5-3E60";

  function renderContent() {
    switch (section) {
      case "overview":
        return (
          <div className="acc-grid">
            <div className="panel">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <h3>Подписка</h3>
                <span className="status-pill"><span className="status-dot" /> Активна</span>
              </div>
              <div className="panel-label">Статус</div>
              <div className="info-list">
                <div className="info-row"><span>Тариф</span><span>Godlike DLC · 1 месяц</span></div>
                <div className="info-row"><span>До</span><span>30 декабря 2026</span></div>
                <div className="info-row"><span>Осталось</span><span>30 дней</span></div>
                <div className="info-row"><span>Бета-доступ</span><span>Не активна</span></div>
              </div>
              <div className="acc-actions">
                <button className="btn-white" onClick={() => setSection("subscription")}>Продлить подписку <ArrowRight size={14} /></button>
                <button className="btn-outline" onClick={() => setSection("subscription")}>Докупить BETA</button>
              </div>
            </div>

            <div className="panel">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <h3>Ключ лоадера</h3>
                <button className="icon-btn" aria-label="Скрыть данные" onClick={() => setHidden((v) => !v)}><EyeOff size={14} /></button>
              </div>
              <p>Сохраните ключ в надёжном месте и не передавайте его другим.</p>
              <div className="key-box">
                <code>{hidden ? "•••• •••• •••• •••• ••••" : key}</code>
                <button className="icon-btn" aria-label="Копировать ключ" onClick={() => copy(key, "Ключ скопирован!")}><Copy size={14} /></button>
              </div>
              <div className="acc-actions">
                <button className="btn-white" onClick={() => setLoaderOpen(true)}><Download size={14} /> Скачать лоадер</button>
                <button className="btn-outline" onClick={() => setSection("license")}>Ключ и HWID</button>
              </div>
            </div>

            <div className="panel">
              <h3>HWID</h3>
              <p>Ключ привязан к этому компьютеру. Чтобы использовать клиент на другом устройстве, сбросьте HWID.</p>
              <div className="info-list">
                <div className="info-row"><span>Устройство</span><span>Windows 11 · PC-01</span></div>
                <div className="info-row"><span>HWID</span><span>{hidden ? "••••••••••••" : "A93F-7C21-88DE-40B1"}</span></div>
              </div>
              <div className="acc-actions">
                <button className="btn-outline" onClick={() => toast("Сброс HWID — опция в разработке")}>Сброс HWID</button>
              </div>
            </div>

            <div className="panel">
              <h3>Быстрые действия</h3>
              <div className="mini-grid">
                <div className="mini-card"><b>6</b><span>веб-конфигов</span></div>
                <div className="mini-card"><b>3</b><span>друга</span></div>
                <div className="mini-card"><b>144</b><span>FPS в игре</span></div>
              </div>
              <div className="acc-actions">
                <button className="btn-outline" onClick={() => setSection("webconfigs")}><Cloud size={14} /> Веб-конфиги</button>
                <button className="btn-outline" onClick={() => setSection("install")}><BookOpen size={14} /> Как установить</button>
              </div>
            </div>
          </div>
        );

      case "profile":
        return (
          <div className="acc-grid">
            <div className="panel">
              <h3>Личные данные</h3>
              <div className="info-list">
                <div className="info-row"><span>Никнейм</span><span>GodlikePlayer</span></div>
                <div className="info-row"><span>Email</span><span>{email}</span></div>
                <div className="info-row"><span>Регистрация</span><span>03 марта 2026</span></div>
                <div className="info-row"><span>Статус</span><span>В сети</span></div>
              </div>
            </div>
            <div className="panel">
              <h3>Сменить пароль</h3>
              <div className="field"><div className="field-head"><label>Текущий пароль</label></div><input type="password" placeholder="••••••••" /></div>
              <div className="field"><div className="field-head"><label>Новый пароль</label></div><input type="password" placeholder="••••••••" /></div>
              <div className="field"><div className="field-head"><label>Повторите пароль</label></div><input type="password" placeholder="••••••••" /></div>
              <div className="acc-actions"><button className="btn-white" onClick={() => toast("Пароль успешно изменён")}>Подтвердить</button></div>
            </div>
            <div className="panel wide">
              <h3>Привязка аккаунтов</h3>
              <p>Привяжите Telegram, чтобы получать уведомления и быстро связываться с поддержкой.</p>
              <div className="acc-actions">
                <button className="btn-outline" onClick={() => toast("Telegram привязан")}><MessageCircle size={14} /> Привязать Telegram</button>
                <button className="btn-outline" onClick={() => toast("Аккаунт отвязан")}>Отвязать Telegram</button>
                <button className="btn-outline" onClick={() => { localStorage.removeItem("godlike_auth"); router.push("/login"); }}>Выйти</button>
              </div>
            </div>
          </div>
        );

      case "subscription":
        return (
          <div className="acc-grid">
            <div className="panel wide">
              <h3>Ваша подписка</h3>
              <p>Все платежи разовые: подписки с автоматическим списанием нет. Доступ открывается сразу после подтверждения оплаты.</p>
              <div className="mini-grid">
                <div className="mini-card"><b>$8</b><span>1 месяц</span></div>
                <div className="mini-card"><b>$20</b><span>3 месяца</span></div>
                <div className="mini-card"><b>$70</b><span>навсегда</span></div>
              </div>
              <div className="acc-actions">
                <button className="btn-white" onClick={() => toast("Выберите тариф в разделе цен")}>Продлить подписку <ArrowRight size={14} /></button>
                <button className="btn-outline" onClick={() => toast("Бета подключена")}>Докупить BETA</button>
                <button className="btn-outline" onClick={() => toast("Управление подпиской")}>Управлять подпиской</button>
              </div>
            </div>
            <GenericPanel icon={Snowflake} text="Заморозка подписки позволяет поставить таймер на паузу и вернуться позже." cta="Заморозить" onClick={() => toast("Подписка заморожена")} />
            <GenericPanel icon={Gift} text="Дарите подписку друзьям — ключ придёт на их аккаунт сразу после оплаты." cta="Подарить" onClick={() => toast("Подарок оформлен")} />
          </div>
        );

      case "license":
        return (
          <div className="acc-grid">
            <div className="panel wide">
              <h3>Ключ лоадера</h3>
              <p>Нажмите на ключ, чтобы скопировать его. Используйте его при первом запуске лоадера.</p>
              <div className="key-box"><code>{hidden ? "•••• •••• •••• •••• ••••" : key}</code><button className="icon-btn" onClick={() => copy(key, "Ключ скопирован!")}><Copy size={14} /></button></div>
            </div>
            <div className="panel">
              <h3>Сброс HWID</h3>
              <p>Сбросьте HWID для использования клиента на другом устройстве. Стоимость услуги — $3.</p>
              <div className="acc-actions"><button className="btn-white" onClick={() => toast("HWID успешно сброшен!")}>Оплатить сброс</button></div>
            </div>
            <div className="panel">
              <h3>Активные устройства</h3>
              <div className="info-list"><div className="info-row"><span>PC-01</span><span>Windows 11 · сейчас</span></div></div>
            </div>
          </div>
        );

      case "loader":
        return (
          <div className="acc-grid">
            <div className="panel wide">
              <h3>Скачать лоадер</h3>
              <p>Лоадер — небольшой файл запуска. Дайте ему любое имя, установите дополнительный вес, иконку и хоткей.</p>
              <div className="acc-actions"><button className="btn-white" onClick={() => setLoaderOpen(true)}><Download size={14} /> Скачать лоадер</button></div>
            </div>
            <GenericPanel icon={MonitorSmartphone} text="Перед запуском установите Java 21 и выберите поддерживаемый лаунчер." cta="Помощь по установке" onClick={() => setSection("install")} />
            <GenericPanel icon={Fingerprint} text="Не передавайте ключ и файл лоадера другим игрокам." cta="Безопасность" onClick={() => setSection("security")} />
          </div>
        );

      case "install":
        return (
          <div className="panel wide">
            <h3>Как установить Godlike DLC</h3>
            <p>Следуйте шагам — это займёт несколько минут.</p>
            {[
              ["01", "Выберите лаунчер", "Используйте Minecraft Launcher, Legacy Launcher, TLauncher или Ogulniega. Другие лаунчеры официально не поддерживаются."],
              ["02", "Скачайте лоадер", "Нажмите «Скачать лоадер» в профиле и сохраните файл в удобное место."],
              ["03", "Установите Java 21", "Проверьте версию командой java -version в командной строке. Needed: Java 21 или выше."],
              ["04", "Запустите и введите ключ", "Откройте лоадер, введите ключ из личного кабинета и дождитесь входа в клиент."],
              ["05", "Решите проблему", "Если лоадер не запускается, проверьте Java, antivirus и путь без кириллицы."],
            ].map(([n, title, text]) => (
              <div className="step" key={n}><span className="step-num">{n}</span><div><b>{title}</b><p>{text}</p></div></div>
            ))}
          </div>
        );

      case "webconfigs":
        return (
          <div className="panel wide">
            <h3>Веб-конфиги</h3>
            <p>Собирайте конфигурации на сайте и делитесь ими с друзьями по ключу.</p>
            <div className="acc-actions">
              <button className="btn-white" onClick={() => toast("Новый конфиг создан")}><Plus size={14} /> Новый конфиг</button>
              <button className="btn-outline" onClick={() => toast("Вставьте ключ конфига")}><KeyRound size={14} /> Импортировать</button>
            </div>
            <div className="mini-grid" style={{ gridTemplateColumns: "repeat(3, minmax(0,1fr))", marginTop: 22 }}>
              {["Legit_04", "Rage_01", "Closet"].map((name, i) => (
                <div className="mini-card" key={name}><b>{name}</b><span>{i === 1 ? "Публичный" : "Приватный"} · 03.04.2026</span></div>
              ))}
            </div>
          </div>
        );

      case "media":
        return (
          <div className="acc-grid">
            <div className="panel">
              <h3>Медиа-программа</h3>
              <p>Привяжите TikTok или YouTube, загружайте ролики с тегом #godlike_dlc и получайте выплаты.</p>
              <div className="acc-actions"><button className="btn-outline" onClick={() => toast("Платформа привязана")}><Video size={14} /> Привязать платформу</button></div>
            </div>
            <div className="panel">
              <h3>Ваши ролики</h3>
              <div className="info-list">
                <div className="info-row"><span>Godlike DLC review</span><span>12 400 просмотров</span></div>
                <div className="info-row"><span>Лучший PvP клиент</span><span>3 120 просмотров</span></div>
              </div>
              <div className="acc-actions"><button className="btn-white" onClick={() => toast("Заявка на выплату отправлена!")}>Подать заявку на выплату</button></div>
            </div>
          </div>
        );

      case "settings":
        return (
          <div className="acc-grid">
            <div className="panel">
              <h3>Оформление</h3>
              <p>Выберите, как выглядит личный кабинет.</p>
              <div className="pay-grid" style={{ gridTemplateColumns: "1fr 1fr", marginTop: 16 }}>
                <button className="pay-btn active" type="button">Обычный</button>
                <button className="pay-btn" type="button" onClick={() => toast("GUI-оформление включено")}>GUI</button>
              </div>
            </div>
            <div className="panel">
              <h3>Эффекты</h3>
              {["Подсветка краёв", "Скрыть боковое меню", "Эффекты страницы", "Показывать адрес окна"].map((label) => (
                <div className="info-row" key={label}><span>{label}</span><button className="icon-btn" style={{ width: 22, height: 22 }} onClick={() => toast(`${label}: включено`)}><Check size={12} /></button></div>
              ))}
            </div>
          </div>
        );

      default: {
        const Icon = sectionMeta[section].icon;
        return (
          <div className="panel placeholder-panel wide">
            <span className="auth-logo">{Icon && <Icon size={20} />}</span>
            <h3>{sectionMeta[section].title}</h3>
            <p>{sectionMeta[section].subtitle}</p>
            <p style={{ color: "#666" }}>Раздел в разработке — скоро появится.</p>
          </div>
        );
      }
    }
  }

  return (
    <>
      <div className="header-fixed">
        <div className="header-pill">
          <Link href="/" className="brand"><Sparkles size={18} strokeWidth={1.7} /> Godlike <span className="brand-dlc">DLC</span></Link>
          <nav className="site-nav">
            <Link className="nav-link" href="/#features">Функции</Link>
            <Link className="nav-link" href="/#pricing">Цены</Link>
            <Link className="nav-link" href="/#help">Поддержка</Link>
          </nav>
          <div className="header-actions">
            <Link className="btn-white" href="/">На сайт <ArrowRight size={14} /></Link>
            <button className="icon-btn menu-toggle" aria-label="Меню" onClick={() => setSidebarOpen((v) => !v)}><Menu size={16} /></button>
          </div>
        </div>
      </div>

      <main className="account-page">
        <div className="account-shell">
          <aside className={`acc-side ${sidebarOpen ? "open" : ""}`}>
            <div className="brand"><Sparkles size={17} strokeWidth={1.7} /> Godlike <span className="brand-dlc">DLC</span></div>
            {groups.map((group) => (
              <div key={group.title}>
                <div className="acc-group-title">{group.title}</div>
                {group.items.map(({ key: itemKey, label, icon: Icon, beta }) => (
                  <button
                    key={itemKey}
                    className={`acc-item ${section === itemKey ? "active" : ""}`}
                    type="button"
                    onClick={() => { setSection(itemKey); setSidebarOpen(false); }}
                  >
                    <Icon size={14} /> {label}
                    {beta && <span className="beta-tag">BETA</span>}
                  </button>
                ))}
              </div>
            ))}
          </aside>

          <div className="acc-main">
            <div className="acc-head">
              <div>
                <h1>{sectionMeta[section].title}</h1>
                <p>{sectionMeta[section].subtitle}</p>
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                <button className="icon-btn" aria-label="Поиск" onClick={() => toast("Поиск по разделам")}><Search size={15} /></button>
                <button className="icon-btn" aria-label="Уведомления" onClick={() => toast("Новых уведомлений нет")}><Bell size={15} /></button>
              </div>
            </div>
            {renderContent()}
          </div>
        </div>
      </main>

      {loaderOpen && (
        <div className="modal-backdrop" onClick={() => setLoaderOpen(false)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head">
              <h3>Скачать лоадер</h3>
              <button className="icon-btn" aria-label="Закрыть" onClick={() => setLoaderOpen(false)}><X size={15} /></button>
            </div>
            <p className="muted" style={{ fontSize: 12, marginTop: 10, lineHeight: 1.6 }}>
              Введите имя файла, задайте дополнительный вес, установите иконку и хоткей для открытия лоадера.
            </p>
            <div className="field">
              <div className="field-head"><label>Название</label><button type="button" onClick={() => setLoaderName(`Client_${Math.floor(Math.random() * 9000 + 1000)}.exe`)}>Сгенерировать случайно</button></div>
              <input value={loaderName} onChange={(e) => setLoaderName(e.target.value)} />
            </div>
            <div className="modal-grid">
              <div className="field"><div className="field-head"><label>Min KB</label></div><input defaultValue="120" /></div>
              <div className="field"><div className="field-head"><label>Max KB</label></div><input defaultValue="480" /></div>
            </div>
            <div className="acc-actions">
              <button className="btn-outline" onClick={() => toast("Иконка выбрана")}><Palette size={14} /> Иконка</button>
              <button className="btn-outline" onClick={() => toast("Нажмите клавишу…")}>Хоткей: не задан</button>
            </div>
            <div className="acc-actions" style={{ marginTop: 22 }}>
              <button className="btn-white" onClick={() => { toast("Лоадер успешно скачан!"); setLoaderOpen(false); }}><Download size={14} /> Скачать</button>
              <button className="btn-outline" onClick={() => setLoaderOpen(false)}>Отмена</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function GenericPanel({ icon: Icon, text, cta, onClick }: { icon: typeof Grid2X2; text: string; cta: string; onClick: () => void }) {
  return (
    <div className="panel">
      <Icon size={20} style={{ color: "#aaa" }} />
      <h3 style={{ marginTop: 12 }}>{cta}</h3>
      <p>{text}</p>
      <div className="acc-actions"><button className="btn-outline" onClick={onClick}>{cta} <ArrowRight size={13} /></button></div>
    </div>
  );
}
