import type { Metadata } from "next";
import { StubPage } from "@/components/stub-page";

export const metadata: Metadata = { title: "Текстуры — Godlike DLC" };

export default function TexturesPage() {
  return <StubPage title="Текстуры" description="Все текстуры Minecraft в одном месте — любой размер и формат." />;
}
