"use client";

import Link from "next/link";

import { motion, useReducedMotion } from "motion/react";

import {
  ArrowRight,
  CalendarDays,
  GraduationCap,
  Heart,
  MapPin,
  Sparkles,
  BookOpen,
} from "lucide-react";

// ==========================================
// COMPONENTE PRINCIPAL
// ==========================================

export default function CTA() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="matriculas"
      aria-labelledby="cta-title"
      className="relative isolate overflow-hidden bg-primary py-24 text-white md:py-32 lg:py-40"
    >
      {/* ==========================================
          IMAGEM DE FUNDO FIXA
      ========================================== */}

      <div
        aria-hidden="true"
        className="absolute inset-0 -z-30 bg-cover bg-center bg-no-repeat bg-scroll lg:bg-fixed motion-reduce:bg-scroll"
        style={{
          backgroundImage: "url('/images/cta/bg-matricula.webp')",
        }}
      />

      {/* ==========================================
          OVERLAY INSTITUCIONAL
      ========================================== */}

      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20 bg-primary/75"
      />

      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20 bg-linear-to-t from-navy/90 via-transparent to-navy/30"
      />

      {/* ==========================================
          ELEMENTOS DECORATIVOS
      ========================================== */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        {/* Traço orgânico superior esquerdo */}

        <svg
          viewBox="0 0 500 400"
          fill="none"
          className="absolute -left-40 -top-44 w-100 opacity-90 lg:w-137.5"
        >
          <path
            d="M20 300C100 30 430 -20 420 160C410 340 140 330 180 140"
            stroke="#FF6A00"
            strokeWidth="35"
            strokeLinecap="round"
          />
        </svg>

        {/* Traço orgânico inferior direito */}

        <svg
          viewBox="0 0 500 400"
          fill="none"
          className="absolute -bottom-44 -right-40 w-100 opacity-60 lg:w-137.5"
        >
          <path
            d="M20 300C100 30 430 -20 420 160C410 340 140 330 180 140"
            stroke="#00B2E3"
            strokeWidth="35"
            strokeLinecap="round"
          />
        </svg>

        {/* Elementos escolares */}

        <GraduationCap
          size={130}
          strokeWidth={1}
          className="absolute left-[7%] top-[25%] hidden -rotate-12 text-white/15 lg:block"
        />

        <BookOpen
          size={110}
          strokeWidth={1}
          className="absolute bottom-[15%] left-[10%] hidden rotate-12 text-white/10 lg:block"
        />

        <Heart
          size={110}
          strokeWidth={1}
          className="absolute right-[8%] top-[25%] hidden rotate-12 text-white/15 lg:block"
        />

        <Sparkles
          size={60}
          strokeWidth={1.5}
          className="absolute bottom-[25%] right-[13%] hidden text-secondary/70 lg:block"
        />

        {/* Textura pontilhada */}

        <div
          className="absolute left-[4%] top-[55%] size-28 opacity-20"
          style={{
            backgroundImage:
              "radial-gradient(circle, #FFFFFF 2px, transparent 2px)",
            backgroundSize: "16px 16px",
          }}
        />

        <div
          className="absolute right-[5%] top-[12%] size-28 opacity-20"
          style={{
            backgroundImage:
              "radial-gradient(circle, #FFFFFF 2px, transparent 2px)",
            backgroundSize: "16px 16px",
          }}
        />
      </div>

      {/* ==========================================
          CONTEÚDO PRINCIPAL
      ========================================== */}

      <div className="container-site">
        <motion.div
          initial={{
            opacity: reduceMotion ? 1 : 0,
            y: reduceMotion ? 0 : 30,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.2,
          }}
          transition={{
            duration: reduceMotion ? 0 : 0.7,
            ease: "easeOut",
          }}
          className="mx-auto max-w-5xl text-center"
        >
          {/* ==========================================
              IDENTIFICAÇÃO
          ========================================== */}

          <div className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-secondary/30 bg-secondary px-5 py-3 text-xs font-bold uppercase tracking-wider text-navy shadow-xl sm:px-7 sm:text-sm">
            <CalendarDays size={20} strokeWidth={2} aria-hidden="true" />
            Matrículas abertas 2027
          </div>

          {/* ==========================================
              TÍTULO PRINCIPAL
          ========================================== */}

          <h2
            id="cta-title"
            className="font-heading text-[clamp(2.8rem,6vw,5.5rem)] font-bold leading-[1.08] tracking-tight"
          >
            O futuro do seu filho começa com uma{" "}
            <span className="relative inline-block text-secondary">
              grande escolha!
              <svg
                aria-hidden="true"
                viewBox="0 0 600 25"
                preserveAspectRatio="none"
                fill="none"
                className="absolute -bottom-3 left-0 h-4 w-full md:h-5"
              >
                <path
                  d="M5 18C150 0 450 0 595 18"
                  stroke="#00B2E3"
                  strokeWidth="6"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h2>

          {/* ==========================================
              COPY DE CONVERSÃO
          ========================================== */}

          <p className="mx-auto mt-9 max-w-3xl text-base leading-relaxed text-white/95 md:text-xl">
            Mais do que ensinar, queremos inspirar descobertas, cultivar valores
            e acompanhar cada conquista do seu filho. Proporcione a ele uma
            educação que acolhe, inspira e transforma.
          </p>

          <p className="mt-4 font-heading text-xl font-semibold text-white md:text-2xl">
            Venha fazer parte da família Sara Camilo!
          </p>

          {/* ==========================================
              BOTÕES DE CONVERSÃO
          ========================================== */}

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            {/* Botão principal */}

            <Link
              href="/matriculas"
              className="group inline-flex min-h-17 w-full items-center justify-center gap-3 rounded-full bg-secondary px-7 py-4 font-heading text-lg font-semibold text-navy shadow-xl transition-all duration-300 hover:-translate-y-1 hover:bg-secondary-hover hover:shadow-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:w-auto sm:px-9 motion-reduce:transform-none"
            >
              Quero matricular meu filho
              <ArrowRight
                size={24}
                strokeWidth={2.2}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
              />
            </Link>

            {/* Botão secundário */}

            <Link
              href="/matriculas#agendar-visita"
              className="group inline-flex min-h-17 w-full items-center justify-center gap-3 rounded-full border-2 border-white/60 bg-white/10 px-7 py-4 font-heading text-lg font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-white hover:bg-white hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:w-auto sm:px-9 motion-reduce:transform-none"
            >
              <CalendarDays size={23} strokeWidth={2} aria-hidden="true" />
              Agendar uma visita
            </Link>
          </div>

          {/* ==========================================
              INFORMAÇÕES COMPLEMENTARES
          ========================================== */}

          <div className="mx-auto mt-10 flex max-w-3xl flex-col items-center justify-center gap-4 border-t border-white/20 pt-7 sm:flex-row sm:gap-7">
            <div className="flex items-center gap-2.5">
              <GraduationCap
                size={24}
                className="shrink-0 text-secondary"
                aria-hidden="true"
              />

              <span className="text-sm font-medium text-white/90 md:text-base">
                Maternal 2 ao 5º ano
              </span>
            </div>

            <span
              aria-hidden="true"
              className="hidden h-6 w-px bg-white/25 sm:block"
            />

            <div className="flex items-center gap-2.5">
              <MapPin
                size={23}
                className="shrink-0 text-secondary"
                aria-hidden="true"
              />

              <span className="text-sm font-medium text-white/90 md:text-base">
                Contagem – Minas Gerais
              </span>
            </div>

            <span
              aria-hidden="true"
              className="hidden h-6 w-px bg-white/25 sm:block"
            />

            <div className="flex items-center gap-2.5">
              <Heart
                size={22}
                className="shrink-0 text-secondary"
                aria-hidden="true"
              />

              <span className="text-sm font-medium text-white/90 md:text-base">
                Educação com carinho
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
