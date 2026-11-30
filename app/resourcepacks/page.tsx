import type { Metadata } from "next";
import { StubPage } from "@/components/stub-page";

export const metadata: Metadata = { title: "Редактор ресурспаков — Godlike DLC" };

export default function ResourcepacksPage() {
  return <StubPage title="Редактор ресурспаков" description="Собирайте свои ресурспаки прямо в браузере." />;
}
