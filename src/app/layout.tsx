import type { Metadata } from "next";
import localFont from "next/font/local";
import { Providers } from "@/components/providers";
import { getSiteUrl } from "@/lib/seo";
import "./globals.css";
import "./portfolio.css";

const geist = localFont({
  src: "./fonts/geist-latin.woff2",
  variable: "--font-geist",
  weight: "100 900",
  display: "swap",
});

const geistMono = localFont({
  src: "./fonts/geist-mono-latin.woff2",
  variable: "--font-geist-mono",
  weight: "100 900",
  display: "swap",
});

const title = "Gustavo Andrade — Desenvolvedor full stack";
const description =
  "Portfólio de Gustavo Andrade, desenvolvedor full stack em Aracaju, Sergipe. Conheça os projetos, as tecnologias e as histórias por trás do trabalho.";
export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: { default: title, template: "%s — Gustavo Andrade" },
  description,
  applicationName: "Gustavo Andrade",
  alternates: { canonical: "/" },
  authors: [{ name: "Gustavo Andrade" }],
  openGraph: {
    title,
    description,
    url: "/",
    siteName: "Gustavo Andrade",
    type: "website",
    locale: "pt_BR",
    images: [{ url: "/profile/gustavo-hero.webp", alt: "Gustavo Andrade" }],
  },
  twitter: {
    card: "summary",
    title,
    description,
    images: ["/profile/gustavo-hero.webp"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body className={`${geist.variable} ${geistMono.variable}`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
