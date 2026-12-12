import type { Metadata } from "next";
import { Fredoka, Poppins } from "next/font/google";

import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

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
// SEO
// ==========================================

export const metadata: Metadata = {
  title: {
    default: "Instituto Sara Camilo | Do Maternal ao Ensino Fundamental I",
    template: "%s | Instituto Sara Camilo",
  },

  description:
    "Conheça o Instituto Educacional Sara Camilo. " +
    "30 anos de história, do Maternal ao Ensino Fundamental I. " +
    "Matrículas abertas para 2027. Agende uma visita!",

  applicationName: "Instituto Educacional Sara Camilo",

  keywords: [
    "Instituto Sara Camilo",
    "Instituto Educacional Sara Camilo",
    "IESC",
    "Escola infantil",
    "Educação infantil",
    "Maternal",
    "Ensino Fundamental I",
    "Matrículas 2027",
  ],

  authors: [
    {
      name: "Instituto Educacional Sara Camilo",
    },
  ],

  creator: "Clintin dos Sites",

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "Instituto Educacional Sara Camilo",

    title: "Instituto Sara Camilo | Matrículas Abertas 2027",

    description:
      "O mundo precisa de pessoas transformadoras. " +
      "Nós ajudamos a formá-las! " +
      "Do Maternal ao Ensino Fundamental I.",
  },

  twitter: {
    card: "summary_large_image",

    title: "Instituto Sara Camilo | Matrículas Abertas 2027",

    description:
      "30 anos de história. Conheça nossa escola e agende uma visita.",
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
    <html lang="pt-BR">
      <body className={`${fredoka.variable} ${poppins.variable} antialiased`}>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
