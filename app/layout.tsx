import type { Metadata } from "next";
import { Fredoka, Poppins } from "next/font/google";

import "./globals.css";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import WhatsAppFloat from "@/components/layout/WhatsAppFloat";

// ==========================================
// CONFIGURAÇÕES INSTITUCIONAIS
// ==========================================

const SITE_URL = "https://institutosaracamilo.com.br";

const SITE_NAME = "Instituto Educacional Sara Camilo";

const SITE_TITLE = "Instituto Sara Camilo | Escola em Contagem - MG";

const SITE_DESCRIPTION =
  "Conheça o Instituto Educacional Sara Camilo, em Contagem - MG. " +
  "30 anos de história e dedicação à educação, do Maternal 2 " +
  "ao 5º ano do Ensino Fundamental I. " +
  "Matrículas abertas para 2027. Agende uma visita!";

// ==========================================
// TIPOGRAFIA
// ==========================================

const fredoka = Fredoka({
  variable: "--font-fredoka",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

// ==========================================
// SEO GLOBAL
// ==========================================

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),

  // ==========================================
  // TÍTULOS
  // ==========================================

  title: {
    default: SITE_TITLE,
    template: "%s | Instituto Sara Camilo",
  },

  description: SITE_DESCRIPTION,

  applicationName: SITE_NAME,

  // ==========================================
  // PALAVRAS-CHAVE
  // ==========================================

  keywords: [
    "Instituto Sara Camilo",
    "Instituto Educacional Sara Camilo",
    "IESC",
    "Escola em Contagem",
    "Escola particular em Contagem",
    "Escola infantil em Contagem",
    "Educação Infantil em Contagem",
    "Maternal em Contagem",
    "Ensino Fundamental em Contagem",
    "Ensino Fundamental I",
    "Matrículas 2027",
    "Matrículas escolares em Contagem",
    "Matrículas abertas em Contagem",
    "Escola particular em Contagem MG",
  ],

  // ==========================================
  // AUTORIA E DESENVOLVIMENTO
  // ==========================================

  authors: [
    {
      name: SITE_NAME,
      url: SITE_URL,
    },
  ],

  creator: "Clintin dos Sites",

  publisher: SITE_NAME,

  // ==========================================
  // INDEXAÇÃO
  // ==========================================

  robots: {
    index: true,
    follow: true,

    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  // ==========================================
  // OPEN GRAPH
  // FACEBOOK, WHATSAPP E LINKEDIN
  // ==========================================

  openGraph: {
    type: "website",

    locale: "pt_BR",

    siteName: SITE_NAME,

    title: SITE_TITLE,

    description:
      "30 anos de história, educação e acolhimento. " +
      "Do Maternal 2 ao 5º ano do Ensino Fundamental I, " +
      "em Contagem - MG. Conheça nossa escola!",

    // A imagem será identificada automaticamente
    // pelo arquivo app/opengraph-image.webp.
  },

  // ==========================================
  // TWITTER / X
  // ==========================================

  twitter: {
    card: "summary_large_image",

    title: SITE_TITLE,

    description:
      "Educação Infantil e Ensino Fundamental I em Contagem - MG. " +
      "Conheça nossa escola e agende uma visita.",

    // Utiliza a imagem Open Graph como fallback.
  },

  // ==========================================
  // CATEGORIA
  // ==========================================

  category: "education",

  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
};

// ==========================================
// ROOT LAYOUT
// ==========================================

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" data-scroll-behavior="smooth">
      <body className={`${fredoka.variable} ${poppins.variable} antialiased`}>
        <Header />

        {children}

        <Footer />

        <WhatsAppFloat />
      </body>
    </html>
  );
}
