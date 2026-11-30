import type { Metadata } from "next";
import { AuthCard } from "@/components/auth-card";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = { title: "Регистрация — Godlike DLC" };

export default function RegistrationPage() {
  return (
    <>
      <SiteHeader />
      <main className="auth-page"><AuthCard mode="register" /></main>
    </>
  );
}
