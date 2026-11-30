import type { Metadata } from "next";
import { AuthCard } from "@/components/auth-card";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = { title: "Вход — Godlike DLC" };

export default function LoginPage() {
  return (
    <>
      <SiteHeader />
      <main className="auth-page"><AuthCard mode="login" /></main>
    </>
  );
}
