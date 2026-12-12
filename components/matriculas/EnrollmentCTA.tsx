import {
  ArrowRight,
  CalendarDays,
  GraduationCap,
  HeartHandshake,
  MapPin,
  Sparkles,
} from "lucide-react";

import { FaWhatsapp } from "react-icons/fa";

// ==========================================
// CONFIGURAÇÕES DO WHATSAPP
// ==========================================

const WHATSAPP_NUMBER = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").replace(
  /\D/g,
  ""
);

const WHATSAPP_MESSAGE =
  "Olá! Gostaria de receber mais informações sobre as matrículas de 2027 no Instituto Educacional Sara Camilo. Poderiam me orientar sobre valores, vagas e o processo de matrícula?";

const hasValidWhatsApp = /^55[1-9]\d{9,10}$/.test(WHATSAPP_NUMBER);

const whatsappUrl = hasValidWhatsApp
  ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      WHATSAPP_MESSAGE
    )}`
  : "#formulario-matriculas";

// ==========================================
// COMPONENTE ENROLLMENT CTA
// ==========================================

export default function EnrollmentCTA() {
  return (
    <section
      id="matriculas-final"
      aria-labelledby="enrollment-cta-title"
      className="relative isolate overflow-hidden bg-primary bg-[url('/images/matriculas/bg-cta.webp')] bg-cover bg-center bg-no-repeat bg-scroll py-24 text-white sm:py-28 lg:bg-fixed lg:py-40 motion-reduce:bg-scroll"
    >
      {/* ==========================================
          OVERLAY DO BACKGROUND
      ========================================== */}

      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-primary/80"
      />

      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-t from-navy/90 via-navy/20 to-primary/30"
      />

      {/* ==========================================
          ELEMENTOS DECORATIVOS
      ========================================== */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute -left-48 -top-48 size-112 rounded-full border-40 border-white/5" />

        <div className="absolute -bottom-56 -right-48 size-125 rounded-full border-50 border-accent/15" />

        <div
          className="absolute left-[8%] top-16 hidden size-32 opacity-20 lg:block"
          style={{
            backgroundImage:
              "radial-gradient(circle, #FFFFFF 2px, transparent 2px)",
            backgroundSize: "16px 16px",
          }}
        />

        <Sparkles
          size={90}
          strokeWidth={1}
          className="absolute right-[10%] top-20 hidden text-secondary/50 lg:block"
        />

        <Sparkles
          size={55}
          strokeWidth={1}
          className="absolute bottom-24 left-[12%] hidden text-accent/50 lg:block"
        />
      </div>

      {/* ==========================================
          CONTEÚDO PRINCIPAL
      ========================================== */}

      <div className="container-site">
        <div className="mx-auto max-w-5xl text-center">
          {/* Identificação */}

          <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-white/25 bg-white/10 px-5 py-3 backdrop-blur-md">
            <span className="relative flex size-3">
              <span className="absolute inline-flex size-full rounded-full bg-secondary opacity-75 motion-safe:animate-ping" />

              <span className="relative inline-flex size-3 rounded-full bg-secondary" />
            </span>

            <span className="text-xs font-bold uppercase tracking-[0.15em] text-white sm:text-sm">
              Matrículas abertas 2027
            </span>
          </div>

          {/* Título */}

          <h2
            id="enrollment-cta-title"
            className="font-heading text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl xl:text-7xl"
          >
            O futuro do seu filho merece um{" "}
            <span className="relative inline-block text-secondary">
              grande começo.
              <svg
                aria-hidden="true"
                viewBox="0 0 400 18"
                fill="none"
                preserveAspectRatio="none"
                className="absolute -bottom-3 left-0 h-3 w-full"
              >
                <path
                  d="M4 12C100 0 300 0 396 12"
                  stroke="#00B2E3"
                  strokeWidth="6"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h2>

          {/* Descrição */}

          <p className="mx-auto mt-9 max-w-3xl text-base leading-relaxed text-white/90 sm:text-lg lg:text-xl">
            Cada descoberta, cada amizade e cada conquista fazem parte de uma
            história única. Venha construir essa história com o Instituto
            Educacional Sara Camilo.
          </p>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base">
            Matrículas para o ano letivo de 2027, do Maternal 2 ao 5º ano do
            Ensino Fundamental I, em Contagem — MG.
          </p>

          {/* ==========================================
              DESTAQUES
          ========================================== */}

          <div className="mt-9 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-3 backdrop-blur-sm">
              <GraduationCap
                size={21}
                aria-hidden="true"
                className="text-secondary"
              />

              <span className="text-sm font-medium">30 anos de história</span>
            </div>

            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-3 backdrop-blur-sm">
              <HeartHandshake
                size={21}
                aria-hidden="true"
                className="text-secondary"
              />

              <span className="text-sm font-medium">
                Educação e acolhimento
              </span>
            </div>

            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-3 backdrop-blur-sm">
              <MapPin size={21} aria-hidden="true" className="text-secondary" />

              <span className="text-sm font-medium">Contagem — MG</span>
            </div>
          </div>

          {/* ==========================================
              BOTÕES DE CONVERSÃO
          ========================================== */}

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row sm:flex-wrap">
            {/* WhatsApp */}

            <a
              id="enrollment-final-whatsapp"
              href={whatsappUrl}
              target={hasValidWhatsApp ? "_blank" : undefined}
              rel={hasValidWhatsApp ? "noopener noreferrer" : undefined}
              className="group inline-flex min-h-16 w-full items-center justify-center gap-3 rounded-full bg-secondary px-7 py-5 text-center font-heading text-lg font-semibold text-navy shadow-[0_10px_40px_rgba(255,106,0,0.35)] transition-all duration-300 hover:bg-secondary-hover hover:shadow-xl motion-safe:hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:w-auto"
            >
              <FaWhatsapp size={25} aria-hidden="true" className="shrink-0" />
              Quero matricular meu filho
              <ArrowRight
                size={22}
                aria-hidden="true"
                className="shrink-0 transition-transform motion-safe:group-hover:translate-x-1"
              />
            </a>

            {/* Agendamento */}

            <a
              id="enrollment-final-visit"
              href="#agendar-visita"
              className="group inline-flex min-h-16 w-full items-center justify-center gap-3 rounded-full border-2 border-white/60 bg-white/10 px-7 py-5 text-center font-heading text-lg font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:border-white hover:bg-white hover:text-primary motion-safe:hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:w-auto"
            >
              <CalendarDays size={24} aria-hidden="true" className="shrink-0" />
              Agendar uma visita
              <ArrowRight
                size={21}
                aria-hidden="true"
                className="shrink-0 transition-transform motion-safe:group-hover:translate-x-1"
              />
            </a>
          </div>

          {/* Informação complementar */}

          <p className="mt-6 text-sm leading-relaxed text-white/75">
            Consulte nossa secretaria sobre valores, condições de matrícula e
            disponibilidade de vagas.
          </p>

          {/* ==========================================
              ASSINATURA INSTITUCIONAL
          ========================================== */}

          <div className="mx-auto mt-12 max-w-md border-t border-white/20 pt-8">
            <p className="font-heading text-xl font-semibold text-white sm:text-2xl">
              Instituto Educacional Sara Camilo
            </p>

            <p className="mt-2 text-sm tracking-wide text-white/80">
              Educando hoje, construindo o amanhã.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
