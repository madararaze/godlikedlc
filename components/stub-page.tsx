import { ArrowLeft, Sparkles } from "lucide-react";
import Link from "next/link";
import { SiteHeader } from "./site-header";

export function StubPage({ title, description }: { title: string; description: string }) {
  return (
    <>
      <SiteHeader />
      <main className="auth-page">
        <div className="auth-card" style={{ textAlign: "center" }}>
          <div className="auth-logo"><Sparkles size={22} strokeWidth={1.6} /></div>
          <h1 className="auth-title">{title}</h1>
          <p className="auth-sub" style={{ marginTop: 14 }}>{description}</p>
          <p className="muted" style={{ marginTop: 18, fontSize: 12 }}>Страница в разработке — скоро появится.</p>
          <Link className="btn-white" style={{ marginTop: 24 }} href="/"><ArrowLeft size={14} /> На главную</Link>
        </div>
      </main>
    </>
  );
}
