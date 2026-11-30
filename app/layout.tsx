import type { Metadata } from "next";
import { Manrope, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { ToastProvider } from "@/components/toast";
import { IntroProvider } from "@/components/intro";
import { PageTransition } from "@/components/page-transition";
import { CursorGlow } from "@/components/cursor-glow";
import { ScrollFX } from "@/components/scroll-fx";
import { Ambient } from "@/components/ambient";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin", "cyrillic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Godlike DLC - Advanced Minecraft Client",
  description:
    "An advanced Minecraft client packed with top-tier modifications designed for high performance and extended possibilities.",
  applicationName: "Godlike DLC",
  keywords: ["Minecraft client", "Godlike DLC", "Minecraft mods", "PvP client"],
  openGraph: {
    title: "Godlike DLC - Advanced Minecraft Client",
    description: "Advanced Minecraft Client with Premium Features",
    type: "website",
    locale: "en_US",
    siteName: "Godlike DLC",
  },
  twitter: {
    card: "summary_large_image",
    title: "Godlike DLC - Advanced Minecraft Client",
    description: "Advanced Minecraft Client with Premium Features",
  },
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ru"
      data-scroll-behavior="smooth"
      className={`${spaceGrotesk.variable} ${manrope.variable}`}
    >
      <body className="antialiased">
        <ToastProvider>
          <IntroProvider>
            <Ambient />
            <CursorGlow />
            <ScrollFX />
            <PageTransition>{children}</PageTransition>
          </IntroProvider>
        </ToastProvider>
      </body>
    </html>
  );
}
