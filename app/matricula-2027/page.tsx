import Testimonials from "@/components/home/Testimonials";
import EnrollmentBenefits from "@/components/matriculas/EnrollmentBenefits";
import EnrollmentCTA from "@/components/matriculas/EnrollmentCTA";
import EnrollmentFAQ from "@/components/matriculas/EnrollmentFAQ";
import EnrollmentHero from "@/components/matriculas/EnrollmentHero";
import EnrollmentLevels from "@/components/matriculas/EnrollmentLevels";
import EnrollmentProcess from "@/components/matriculas/EnrollmentProcess";
import EnrollmentVisit from "@/components/matriculas/EnrollmentVisit";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Matrículas 2027 | Instituto Educacional Sara Camilo",

  description:
    "Matrículas abertas para 2027 em Contagem - MG. Educação Infantil e Ensino Fundamental I, do Maternal 2 ao 5º ano. Agende uma visita e conheça nossa escola.",

  alternates: {
    canonical: "/matricula-2027",
  },

  openGraph: {
    title: "Matrículas 2027 | Instituto Educacional Sara Camilo",

    description:
      "O futuro do seu filho merece um grande começo. Conheça nossa escola, consulte a disponibilidade de vagas e agende uma visita.",

    url: "/matricula-2027",
    siteName: "Instituto Educacional Sara Camilo",
    locale: "pt_BR",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",

    title: "Matrículas 2027 | Instituto Educacional Sara Camilo",

    description:
      "Do Maternal 2 ao 5º ano do Ensino Fundamental I. Matrículas 2027 em Contagem - MG.",
  },
};

export default function MatriculasPage() {
  return (
    <main id="matriculas-2027">
      <EnrollmentHero />

      <EnrollmentLevels />

      <EnrollmentBenefits />

      <EnrollmentProcess />

      <EnrollmentVisit />

      <Testimonials />

      <EnrollmentFAQ />

      <EnrollmentCTA />

      {/* Location */}
    </main>
  );
}
