"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Fingerprint, QrCode, Sparkles } from "lucide-react";
import { useState } from "react";
import { useToast } from "./toast";

type Mode = "login" | "register";

export function AuthCard({ mode }: { mode: Mode }) {
  const router = useRouter();
  const toast = useToast();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [repeat, setRepeat] = useState("");
  const [captcha, setCaptcha] = useState(false);

  const isLogin = mode === "login";

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!email || !password) {
      toast("Введите email и пароль");
      return;
    }
    if (!isLogin && password !== repeat) {
      toast("Пароли не совпадают");
      return;
    }
    if (!isLogin && !captcha) {
      toast("Подтвердите, что вы человека");
      return;
    }
    localStorage.setItem("godlike_auth", "1");
    localStorage.setItem("godlike_email", email);
    toast(isLogin ? "Добро пожаловать!" : "Аккаунт создан");
    router.push("/account");
  }

  return (
    <div className="auth-card">
      <div className="auth-logo"><Sparkles size={22} strokeWidth={1.6} /></div>
      <h1 className="auth-title">{isLogin ? "Вход" : "Создать аккаунт"}</h1>
      <p className="auth-sub">
        Добро пожаловать в Godlike.<br />
        {isLogin ? (
          <>Нет аккаунта? <Link href="/registration">Зарегистрироваться</Link></>
        ) : (
          <>Уже есть аккаунт? <Link href="/login">Войти</Link></>
        )}
      </p>

      <form onSubmit={submit}>
        <div className="field">
          <div className="field-head"><label htmlFor="email">Email</label></div>
          <input id="email" type="email" placeholder="m@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>

        <div className="field">
          <div className="field-head">
            <label htmlFor="password">Пароль</label>
            {isLogin && <button type="button" onClick={() => toast("Ссылка для сброса отправлена")}>Забыли пароль?</button>}
          </div>
          <input id="password" type="password" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} />
        </div>

        {!isLogin && (
          <div className="field">
            <div className="field-head"><label htmlFor="repeat">Подтвердите пароль</label></div>
            <input id="repeat" type="password" placeholder="••••••••" value={repeat} onChange={(e) => setRepeat(e.target.value)} />
          </div>
        )}

        {!isLogin && (
          <div className="captcha">
            <span>Подтвердите, что вы человека</span>
            <button type="button" aria-label="Подтвердить" className={captcha ? "checked" : ""} onClick={() => setCaptcha((v) => !v)} />
          </div>
        )}

        <button className="auth-primary" type="submit">
          {isLogin ? "Войти" : "Создать аккаунт"} <ArrowRight size={15} style={{ verticalAlign: "middle" }} />
        </button>

        {isLogin && (
          <div className="auth-row">
            <button className="auth-alt" type="button" onClick={submit}><Fingerprint size={15} /> Войти по passkey</button>
            <button className="auth-alt auth-qr" type="button" aria-label="Войти по QR-коду" onClick={submit}><QrCode size={17} /></button>
          </div>
        )}
      </form>

      <p className="auth-legal">
        Нажимая «Продолжить», вы соглашаетесь с <u onClick={() => toast("Пользовательское соглашение")}>Пользовательским соглашением</u> и <u onClick={() => toast("Политика конфиденциальности")}>Политикой конфиденциальности</u>.
      </p>
    </div>
  );
}
