"use client";

import Link from "next/link";
import {
  Activity,
  ArrowRight,
  BookOpen,
  Boxes,
  Check,
  Cloud,
  Copy,
  Crosshair,
  Footprints,
  Gauge,
  Globe2,
  Grid2X2,
  KeyRound,
  Keyboard,
  Layers3,
  Lock,
  MapPin,
  MessageCircle,
  Monitor,
  Palette,
  Plus,
  Search,
  Send,
  Settings2,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Star,
  Swords,
  Trash2,
  UserCircle2,
  UserRound,
  Users,
  WandSparkles,
} from "lucide-react";
import { useState } from "react";
import { CookieBanner } from "@/components/cookie-banner";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { useToast } from "@/components/toast";
import { Reveal } from "@/components/reveal";
import { Magnetic } from "@/components/magnetic";
import { Parallax } from "@/components/parallax";
import { HudScene } from "@/components/hud-scene";
import { TracedTitle } from "@/components/traced-title";

const sideCategories = [
  { label: "All", icon: Grid2X2 },
  { label: "Combat", icon: Swords },
  { label: "Movement", icon: Footprints },
  { label: "Player", icon: UserRound },
  { label: "Render", icon: Monitor },
  { label: "Visual", icon: WandSparkles },
  { label: "Client", icon: Boxes },
];

const configs = [
  { name: "Legit_04", tag: "Public", grad: "g-green", date: "03.04.2026", fav: true },
  { name: "Legit_05", tag: "Private", grad: "g-red", date: "03.04.2026", fav: false },
  { name: "Rage_01", tag: "Public", grad: "g-blue", date: "28.03.2026", fav: true },
  { name: "HvH_Main", tag: "Private", grad: "g-purple", date: "21.03.2026", fav: false },
  { name: "Legit_03", tag: "Public", grad: "g-orange", date: "14.03.2026", fav: false },
  { name: "Closet", tag: "Private", grad: "g-teal", date: "02.03.2026", fav: false },
];

const features = [
  {
    num: "01",
    title: "Игровой GUI",
    desc: "Встроенный интерфейс для тонкой настройки каждого модуля прямо в игре.",
    visual: (
      <>
        <div className="feature-visual visual-gui visual-grid" />
        <div className="mock-window dark" style={{ top: 30, left: 26, width: 160 }}>
          <div className="mock-head"><SlidersHorizontal size={10} /> Function <span className="mock-dots"><i /><i /><i /></span></div>
          <div className="mock-line"><span>Условия</span><span>Приоритет</span></div>
          <div className="mock-line"><span>Дальность</span><span>Цвет</span></div>
          <div className="mock-line"><span>Точно в срок</span><span>вкл</span></div>
        </div>
        <div className="mock-window" style={{ top: 48, left: 152, width: 205 }}>
          <div className="mock-head"><Settings2 size={10} /> Interface <span className="mock-dots"><i /><i /><i /></span></div>
          <div className="mock-line"><span>Режим отображения</span></div>
          <div className="mock-seg"><span>Обычный</span><span>Программный</span></div>
          <div className="mock-line"><span>Оптимизация GUI</span><span>вкл</span></div>
          <div className="mock-line"><span>Гуманный HUD</span><span>выкл</span></div>
          <div className="mock-line"><span>Стилистика</span><span>по умолчанию</span></div>
          <div className="mock-bar" />
        </div>
        <div className="mock-chip dark" style={{ top: 194, left: 30 }}><Sparkles size={9} /> 24 модуля</div>
      </>
    ),
  },
  {
    num: "02",
    title: "HUD элементы",
    desc: "Настраиваемые экранные виджеты — биндинги, зелья, путевые точки, кулдауны и многое другое.",
    visual: (
      <>
        <div className="feature-visual visual-hud visual-grid" />
        <div className="mock-window dark" style={{ top: 26, left: 24, width: 136 }}>
          <div className="mock-head">Potions</div>
          <div className="mock-line"><span>Resistance</span><span>0:45</span></div>
          <div className="mock-line"><span>Strength II</span><span>0:30</span></div>
          <div className="mock-line"><span>Swiftness II</span><span>0:22</span></div>
        </div>
        <div className="mock-chip" style={{ top: 30, left: 178 }}><Keyboard size={9} /> Keybinds</div>
        <div className="mock-chip mid" style={{ top: 30, right: 24 }}><Gauge size={9} /> 19.6 TPS</div>
        <div className="mock-chip dark" style={{ top: 76, left: 170 }}><Layers3 size={9} /> Equipment</div>
        <div className="mock-chip ghost" style={{ top: 76, right: 44 }}><Activity size={9} /> Cooldowns</div>
        <div className="mock-chip" style={{ top: 122, left: 40 }}><MapPin size={9} /> Waypoint 312m</div>
        <div className="mock-chip mid" style={{ top: 122, left: 196 }}><Sparkles size={9} /> Blink</div>
        <div className="mock-window dark" style={{ top: 148, right: 24, width: 148 }}>
          <div className="mock-head">StaffList</div>
          <div className="mock-line"><span>Administrator</span><span>Godlike</span></div>
          <div className="mock-line"><span>Helper</span><span>Moderator</span></div>
        </div>
        <div className="mock-chip ghost" style={{ top: 190, left: 50 }}><Users size={9} /> StaffList</div>
      </>
    ),
  },
  {
    num: "03",
    title: "Веб-Конфиги",
    desc: "Настраивайте конфигурации прямо на сайте, делитесь конфигами с другими игроками, создавайте приватные конфиги.",
    visual: (
      <>
        <div className="feature-visual visual-config visual-grid" />
        <div className="mock-window" style={{ top: 30, left: 80, width: 218 }}>
          <div className="mock-head"><Lock size={10} /> Legit_04 <span className="mock-dots"><i /><i /><i /></span></div>
          <div className="mock-line"><span>Приватный конфиг</span><span>нет</span></div>
          <div className="mock-line"><span>Пароль: ••••••••</span><span>скопировать</span></div>
          <div className="mock-line"><span>Генератор ключа</span><span>вкл</span></div>
          <div className="mock-bar" />
        </div>
        <div className="mock-window" style={{ top: 74, right: 20, width: 214 }}>
          <div className="mock-head"><Cloud size={10} /> Legit_04 <span className="mock-dots"><i /><i /><i /></span></div>
          <div className="mock-line"><span>Легитный конфиг Minecraft</span></div>
          <div className="mock-line"><span>Оптимизация визуала</span></div>
          <div className="mock-line"><span>Создан: 28.05.2026</span></div>
        </div>
        <div className="mock-window dark" style={{ top: 152, left: 34, width: 180 }}>
          <div className="mock-head"><Star size={10} /> HvH_Main</div>
          <div className="mock-line"><span>Публичный конфиг</span><span>3</span></div>
        </div>
      </>
    ),
  },
  {
    num: "04",
    title: "Элементы",
    desc: "Огромное количество различных элементов, уведомлений, списков информации, настройте все под себя.",
    visual: (
      <>
        <div className="feature-visual visual-elements visual-grid" />
        <div className="mock-chip dark" style={{ top: 26, left: 26 }}><Gauge size={9} /> 19.6 TPS</div>
        <div className="mock-chip mid" style={{ top: 26, left: 122 }}><Activity size={9} /> Godlike 144 FPS · 14 MS</div>
        <div className="mock-chip ink" style={{ top: 26, right: 22 }}><Crosshair size={9} /> GodlikeEnemy · бан</div>
        <div className="mock-chip" style={{ top: 72, left: 36 }}><Crosshair size={9} /> Включено TriggerBot</div>
        <div className="mock-chip dark" style={{ top: 72, left: 216 }}><ShieldCheck size={9} /> 4 HP</div>
        <div className="mock-chip ghost" style={{ top: 72, right: 26 }}><MapPin size={9} /> Waypoints</div>
        <div className="mock-window dark" style={{ top: 112, left: 26, width: 205 }}>
          <div className="mock-head">Notifications</div>
          <div className="mock-line"><span>Launcher947100</span><span>4 HP</span></div>
          <div className="mock-line"><span>Godlike Friend</span><span>в сети</span></div>
        </div>
        <div className="mock-chip mid" style={{ top: 160, right: 24 }}><Users size={9} /> Добавить GodlikeFriend</div>
        <div className="mock-chip dark" style={{ top: 192, left: 252 }}><Activity size={9} /> 14 MS</div>
      </>
    ),
  },
];

const paymentMethods = [
  "СБП", "Карта RU", "Карта EU", "FunPay", "ЮMoney", "PayPal",
  "Crypto", "CryptoBot", "Stars", "ЕРИП", "Валюта", "Баланс",
];

const plans = [
  { name: "1 МЕСЯЦ", price: "$8", period: "/мес" },
  { name: "3 МЕСЯЦА", price: "$20", period: "/квартал" },
  { name: "НАВСЕГДА", price: "$70", period: "/навсегда" },
];

const planFeatures = [
  "Полный доступ", "Регулярные обновления", "Приоритет в поддержке",
  "Все модули", "Хранение веб-конфигов",
];

const helpLinks = [
  { icon: MessageCircle, title: "Связаться в Discord", desc: "Живой чат, конфиги и помощь от команды и сообщества.", cta: "Открыть Discord" },
  { icon: Send, title: "Связаться в Telegram", desc: "Поддержка в личных сообщениях: @godlike_manager.", cta: "Открыть Telegram" },
  { icon: BookOpen, title: "Открыть базу знаний", desc: "Ответы на частые вопросы о клиенте, лоадере, оплате и обходах.", cta: "Открыть базу знаний" },
  { icon: UserCircle2, title: "Перейти в профиль", desc: "Подписка, загрузка лоадера, конфиги и настройки аккаунта в одном месте.", cta: "Открыть профиль" },
];

const faqs = [  { q: "Как установить клиент?", a: "После покупки скачайте лоадер из личного кабинета, запустите его и введите ваш ключ. Подробности по запуску будут в личном кабинете." },
  { q: "Где получить помощь?", a: "Свяжитесь с поддержкой через Telegram в разделе «Контакты». Наша команда оперативно ответит на все ваши вопросы." },
  { q: "Как сбросить HWID?", a: "Вы можете приобрести услугу сброса HWID в вашем личном профиле. Если у вас есть вопросы — свяжитесь с поддержкой через Telegram с данными вашего аккаунта." },
  { q: "Как встать на медиа?", a: "Откройте вкладку «Медиа» в профиле, привяжите TikTok или YouTube и отправляйте ролики с тегом #godlike_dlc. За одобренные ролики начисляются выплаты, которые можно вывести прямо из кабинета." },
  { q: "Лоадер не запускается, что делать?", a: "Установите Java 21. Подробное решение проблем можно найти во вкладке «Помощь по установке» в личном профиле." },
  { q: "Какие способы оплаты поддерживаются?", a: "Карты, СБП, ЮMoney, FunPay, PayPal, Telegram Stars и криптовалюта. Доступные способы показываются при оформлении — доступ открывается сразу после подтверждения оплаты." },
  { q: "Можно ли пользоваться клиентом на двух компьютерах?", a: "Ключ привязан к одной машине. Чтобы перенести его, сбросьте HWID в личном кабинете — услуга доступна там же, а поддержка поможет, если что-то пойдёт не так." },
  { q: "Как часто обновляются обходы?", a: "По мере изменений в античитах, обычно в течение суток. Обновления приходят вместе с лоадером автоматически — скачивать что-то заново вручную не нужно." },
  { q: "Где хранить конфиги и как ими делиться?", a: "Во вкладке «Веб-конфиги» в личном кабинете: собираете конфиг на сайте, оставляете приватным или передаёте ключ другим игрокам. Импортированные конфиги появятся в клиенте после следующего запуска." },
  { q: "Что такое бета и как её получить?", a: "Бета — ранний доступ к функциям до общего релиза. Её можно купить вместе с подпиской или докупить отдельно в окне оплаты: опция «Доступ к бете» находится прямо при оформлении." },
  { q: "Какие системные требования?", a: "Всё, что комфортно тянет Minecraft, потянет и клиент: Windows 10 или 11, 8 ГБ оперативной памяти и Java 21. Отдельная видеокарта не требуется." },
  { q: "Можно ли вернуть деньги?", a: "Да. Пока лоадер не скачан, скрипт запуска не скопирован и клиент не запускался — полностью, в любой момент. После этого доступ считается оказанным." },
  { q: "Могут ли забанить за использование клиента?", a: "Абсолютной защиты не существует. Обходы поддерживаются в актуальном состоянии, но самый безопасный вариант — легитный конфиг и разумные настройки: готовые пресеты в клиенте собраны именно под это." },
  { q: "Как работает партнёрская программа?", a: "Выкладываете видео со своей меткой, проводите их через вкладку «Медиа» и получаете выплаты, которые выводятся из личного кабинета. Полные условия — на странице «Партнёрство»." },
];

export default function HomePage() {  const toast = useToast();
  const [stable, setStable] = useState(true);
  const [payments, setPayments] = useState<Record<number, string>>({ 0: "PayPal", 1: "PayPal", 2: "PayPal" });
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [activeCategory, setActiveCategory] = useState("Combat");

  return (
    <>
      <HudScene />
      <SiteHeader />

      <main>
        {/* HERO */}
        <section className="hero" data-fx="hero">
          <div className="hero-inner">
            <TracedTitle />
            <div className="hero-in" style={{ animationDelay: "160ms" }}>
              <p className="hero-sub">
                Современная модификация для Minecraft с эффектными визуалами,
                плавной производительностью и стильным интерфейсом для комфортного
                и красивого геймплея.
              </p>
            </div>
            <div className="hero-in hero-cta" style={{ animationDelay: "260ms" }}>
              <Magnetic><Link className="btn-white" href="#features">Изучить Godlike <ArrowRight size={15} /></Link></Magnetic>
            </div>

            <div className="hero-in" style={{ animationDelay: "360ms" }}>
            <Parallax speed={0.05}>
            <div className="dash-shell">
              <div className="dash-top">
                <span>Godlike DLC · Configs</span>
                <div className="dash-top-icons"><span /><span /><span /></div>
              </div>
              <div className="dash-body">
                <aside className="dash-side">
                  <div className="brand" style={{ fontSize: 13 }}>
                    <Sparkles size={16} strokeWidth={1.7} /> Godlike
                  </div>
                  <div className="side-title">Client Categories</div>
                  {sideCategories.map(({ label, icon: Icon }) => (
                    <button
                      key={label}
                      className={`side-item ${activeCategory === label ? "active" : ""}`}
                      onClick={() => setActiveCategory(label)}
                      type="button"
                    >
                      <Icon size={14} /> {label}
                    </button>
                  ))}
                  <div className="side-title">Settings</div>
                  <button className="side-item active" type="button"><Settings2 size={14} /> Configs <span className="side-badge">6</span></button>
                  <button className="side-item" type="button"><Users size={14} /> Friends</button>
                  <button className="side-item" type="button"><MapPin size={14} /> Waypoints</button>
                  <button className="side-item" type="button"><Search size={14} /> Search</button>
                  <div className="side-profile">
                    <span className="side-avatar">S</span>
                    <span><b>GodlikePlayer</b><small>www.godlikedlc.com</small></span>
                  </div>
                </aside>

                <div className="dash-main">
                  <div className="dash-toolbar">
                    <span className="dash-tab-active"><Palette size={14} /> Configs</span>
                    <label className="dash-search"><Search size={13} /> Search <kbd>⌃ K</kbd></label>
                    <div className="tool-icons">
                      <button className="icon-btn" aria-label="Избранное" onClick={() => toast("Избранное")}><Star size={14} /></button>
                      <button className="icon-btn" aria-label="Тема" onClick={() => toast("Тема клиента")}><WandSparkles size={14} /></button>
                      <button className="icon-btn" aria-label="Оформление" onClick={() => toast("Оформление")}><SlidersHorizontal size={14} /></button>
                    </div>
                  </div>
                  <div className="dash-subbar">
                    <button className="chip active" type="button">Configs</button>
                    <button className="chip" type="button">Private <span className="count">3</span></button>
                    <button className="chip" type="button">Public <span className="count">3</span></button>
                    <span className="dash-key"><KeyRound size={12} /> Вставьте ключ <Copy size={11} /></span>
                    <button className="btn-white" style={{ borderRadius: 10, padding: "8px 12px", fontSize: 11 }} onClick={() => toast("Новый конфиг создан")}>
                      <Plus size={13} /> Новый конфиг
                    </button>
                  </div>

                  <div className="config-grid">
                    {configs.map((c) => (
                      <article className="config-card" key={c.name}>
                        <div className={`config-top ${c.grad}`}>
                          <div className="config-top-row">
                            <span className="config-name"><Cloud size={13} /> {c.name}</span>
                            <span className="config-star" />
                          </div>
                          <div className="config-bottom">
                            <span className="config-flag"><Lock size={9} style={{ verticalAlign: "middle" }} /> {c.tag}</span>
                            <span className="config-checks">{c.fav && <Check size={13} />}<Star size={13} /></span>
                          </div>
                        </div>
                        <div className="config-body">
                          <p>Легитный конфиг с оптимизированными визуалами и хитбоксами: чище картинка и комфортнее PvP.</p>
                          <div className="config-foot">
                            <span>Создан: {c.date}</span>
                            <span className="config-foot-actions"><Copy size={11} /><Share2Icon /><Trash2 size={11} /><Settings2 size={11} /></span>
                          </div>
                        </div>
                      </article>
                    ))}
                    <button className="add-config" type="button" onClick={() => toast("Добавьте ключ конфига")}>
                      <span className="icon-btn"><Cloud size={16} /></span>
                      <b>Добавить конфиг</b>
                      <small>Нажмите, чтобы создать конфиг</small>
                      <span className="dash-key" style={{ margin: 0, width: "fit-content" }}><KeyRound size={11} /> Вставьте ключ</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
            </Parallax>
            </div>

            <div className="hero-in" style={{ animationDelay: "460ms" }}>
              <p className="hero-note">
                <strong>Всё, что вам нужно.</strong><br />
                Игровой GUI <span className="dot">·</span> HUD элементы <span className="dot">·</span>
                Безопасность <span className="dot">·</span> Веб-конфиги <span className="dot">·</span>
                Вейпоинты <span className="dot">·</span> Друзья <span className="dot">·</span>
                Функции <span className="dot">·</span> Расширенные настройки
              </p>
            </div>
          </div>
        </section>

        <div className="section-divider" />

        {/* FEATURES */}
        <section className="section" id="features" data-fx="section">
          <Reveal>
            <div className="section-head">
              <h2 className="section-title">Продвинутые возможности</h2>
              <p className="section-desc">
                Тщательно подобранный набор улучшений: повышенная стабильность,
                отзывчивость и максимально плавный игровой процесс.
              </p>
            </div>
          </Reveal>
          <div className="feature-grid">
            {features.map((f, i) => (
              <Reveal key={f.num} delay={i * 90}>
                <article className="feature-card">
                  {f.visual}
                  <div className="feature-content">
                    <span className="feature-num">{f.num}</span>
                    <h3>{f.title}</h3>
                    <p>{f.desc}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        <div className="section-divider" />

        {/* PRICING */}
        <section className="section" id="pricing" data-fx="section">
          <Reveal>
            <div className="section-head">
              <h2 className="section-title">Простые цены</h2>
              <p className="section-desc">Одна подписка. Все возможности.</p>
              <div className="tab-switch">
                <button className={stable ? "active" : ""} onClick={() => setStable(true)} type="button">СТАБИЛЬНАЯ · 1.21.4 – 26.2</button>
                <button className={!stable ? "active" : ""} onClick={() => setStable(false)} type="button">БЕТА · 1.21.11 – 26.4</button>
              </div>
              {!stable && (
                <p className="section-desc" style={{ marginTop: 12, fontSize: 11 }}>
                  Ранний доступ к новым функциям и модулям до публичного релиза.
                </p>
              )}
            </div>
          </Reveal>

          <div className="pricing-grid">
            {plans.map((plan, i) => (
              <Reveal key={plan.name} delay={i * 100}>
              <article className="plan">
                <div className="plan-head">
                  <span>Godlike DLC</span>
                  <span className="plan-badge">{stable ? plan.name : "BETA"}</span>
                </div>
                <div className="plan-price"><strong>{plan.price}</strong><span>{plan.period}</span></div>
                <div className="plan-versions">
                  <span>— Minecraft</span>
                  {["26.2", "1.21.11", "1.21.4"].map((v) => <span className="tag" key={v}>{v}</span>)}
                </div>
                <div className="plan-list">
                  {planFeatures.map((f) => (
                    <div key={f}><Check size={12} /> {f}</div>
                  ))}
                </div>
                <div className="pay-label">— Способ оплаты</div>
                <div className="pay-grid">
                  {paymentMethods.map((m) => (
                    <button
                      key={m}
                      type="button"
                      disabled={m === "Баланс"}
                      className={`pay-btn ${payments[i] === m ? "active" : ""}`}
                      onClick={() => setPayments((p) => ({ ...p, [i]: m }))}
                    >
                      {m}
                    </button>
                  ))}
                </div>
                <Magnetic strength={0.12} className="plan-magnetic">
                  <button className="plan-cta" type="button" onClick={() => toast(`Оплата ${plan.price} через ${payments[i]}`)}>
                    Оплатить {plan.price} <ArrowRight size={14} style={{ verticalAlign: "middle" }} />
                  </button>
                </Magnetic>
                <p className="plan-note">Оплачивая, вы принимаете <u onClick={() => toast("Пользовательское соглашение")}>пользовательское соглашение</u></p>
              </article>
              </Reveal>
            ))}
          </div>
        </section>

        <div className="section-divider" />

        {/* HELP */}
        <section className="section" id="help" data-fx="section">
          <Reveal>
            <div className="section-head">
              <h2 className="section-title">Нужна помощь?</h2>
              <p className="section-desc">Ответы на самые частые вопросы. Если чего-то не хватает — напишите нам.</p>
            </div>
          </Reveal>
          <div className="help-grid">
            <div className="help-links">
              {helpLinks.map((link, i) => {
                const Icon = link.icon;
                const href = i === 0 ? "https://discord.gg/godlikedlc" : i === 1 ? "https://t.me/godlike_manager" : i === 2 ? "/#help" : "/account";
                return (
                  <Reveal key={link.title} delay={i * 70}>
                    <a
                      className="help-link"
                      href={href}
                      target={href.startsWith("http") ? "_blank" : undefined}
                      rel="noreferrer"
                    >
                      <span className="help-link-icon"><Icon size={16} /></span>
                      <h3>{link.title}</h3>
                      <p>{link.desc}</p>
                      <span className="cta">{link.cta} →</span>
                    </a>
                  </Reveal>
                );
              })}
            </div>
            <div className="faq-grid">
              {faqs.map((item, i) => (
                <Reveal key={item.q} delay={(i % 4) * 60}>
                  <div className="faq-item">
                    <button className="faq-q" type="button" onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                      <span className="faq-num">{String(i + 1).padStart(2, "0")}</span>
                      <span>{item.q}</span>
                      <span className="plus">{openFaq === i ? "−" : "+"}</span>
                    </button>
                    <div className={`faq-a-wrap${openFaq === i ? " open" : ""}`}>
                      <div className="faq-a">{item.a}</div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
      <CookieBanner />
    </>
  );
}

function Share2Icon() {
  return <Globe2 size={11} />;
}
