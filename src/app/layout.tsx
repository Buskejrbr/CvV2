import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://devbuske.com"),
  title: {
    default: "João Vitor Buske | Desenvolvimento, Cloud e Dados",
    template: "%s | João Vitor Buske",
  },
  description:
    "Portfólio de João Vitor Buske, desenvolvedor em formação com foco em C#, Python, Cloud, SQL e Engenharia de Dados.",
  keywords: [
    "João Vitor Buske",
    "Desenvolvedor",
    "C#",
    "Python",
    "Cloud",
    "SQL",
    "Engenharia de Dados",
  ],
  authors: [{ name: "João Vitor Buske", url: "https://devbuske.com" }],
  openGraph: {
    title: "João Vitor Buske | Desenvolvimento, Cloud e Dados",
    description:
      "Projetos, estudos e trajetória de um desenvolvedor em formação.",
    url: "https://devbuske.com",
    siteName: "devbuske.com",
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "João Vitor Buske | Desenvolvimento, Cloud e Dados",
    description:
      "Projetos, estudos e trajetória de um desenvolvedor em formação.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#05070d",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} min-h-screen bg-background font-sans text-text antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
