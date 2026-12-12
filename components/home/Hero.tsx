"use client";

import Image from "next/image";
import Link from "next/link";

import { motion, useReducedMotion } from "motion/react";

import {
  ArrowRight,
  CalendarDays,
  GraduationCap,
  Award,
  Sparkles,
  BookOpen,
  Heart,
} from "lucide-react";

// ==========================================
// HERO SECTION
// ==========================================

export default function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden bg-primary text-white"
    >
      {/* ==========================================
          BACKGROUND E ELEMENTOS DECORATIVOS
      ========================================== */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        {/* Gradiente institucional */}

        <div className="absolute inset-0 bg-linear-to-br from-navy/60 via-primary to-primary" />

        {/* Textura pontilhada */}

        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "radial-gradient(circle, #ffffff 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />

        {/* Forma orgânica superior */}

        <svg
          viewBox="0 0 500 500"
          fill="none"
          className="absolute -right-36 -top-40 w-100 opacity-80 lg:w-150"
        >
          <path
            d="M40 20C180 20 320 140 260 240C200 340 60 260 110 150C160 40 350 90 460 260"
            stroke="#FF6A00"
            strokeWidth="38"
            strokeLinecap="round"
          />
        </svg>

        {/* Forma orgânica inferior */}

        <svg
          viewBox="0 0 400 300"
          fill="none"
          className="absolute -bottom-28 -left-36 w-87.5 opacity-30 lg:w-125"
        >
          <path
            d="M-20 200C100 40 240 20 280 100C320 180 160 260 100 160C40 60 260 20 420 100"
            stroke="#00B2E3"
            strokeWidth="25"
            strokeLinecap="round"
          />
        </svg>

        {/* Iluminação atrás dos alunos */}

        <div className="absolute right-0 top-1/2 size-112.5 -translate-y-1/2 rounded-full bg-accent/15 blur-[120px]" />

        {/* Pequenos elementos gráficos */}

        <Sparkles
          size={42}
          className="absolute left-[48%] top-[12%] hidden text-accent/60 lg:block"
        />

        <BookOpen
          size={45}
          className="absolute bottom-[15%] left-[43%] hidden -rotate-12 text-white/15 lg:block"
        />

        <Heart
          size={32}
          className="absolute right-[8%] top-[28%] rotate-12 text-secondary/70"
        />
      </div>

      {/* ==========================================
          CONTEÚDO PRINCIPAL
      ========================================== */}

      <div className="container-site relative">
        <div className="grid items-center gap-10 pb-24 pt-14 md:pt-20 lg:min-h-162.5 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8 lg:pb-28 lg:pt-16 xl:min-h-180">
          {/* ==========================================
              CONTEÚDO TEXTUAL
          ========================================== */}

          <motion.div
            initial={{
              opacity: reduceMotion ? 1 : 0,
              y: reduceMotion ? 0 : 25,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: reduceMotion ? 0 : 0.7,
              ease: "easeOut",
            }}
            className="relative z-10 text-center lg:text-left"
          >
            {/* Badge de matrículas */}

            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-2.5 sm:px-5">
              <span className="relative flex size-2.5">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-75 motion-reduce:animate-none" />

                <span className="relative inline-flex size-2.5 rounded-full bg-accent" />
              </span>

              <span className="text-xs font-semibold uppercase tracking-wider text-accent sm:text-sm">
                Matrículas abertas 2027
              </span>
            </div>

            {/* Título principal */}

            <h1
              id="hero-title"
              className="font-heading text-[clamp(2.5rem,5vw,4.5rem)] font-bold leading-[1.08] tracking-tight"
            >
              O mundo precisa
              <br className="hidden xl:block" /> de pessoas{" "}
              <span className="relative inline-block text-accent">
                transformadoras.
                {/* Sublinhado orgânico */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 450 22"
                  fill="none"
                  preserveAspectRatio="none"
                  className="absolute -bottom-2 left-0 h-3 w-full sm:h-4"
                >
                  <path
                    d="M5 15C110 1 290 1 445 12"
                    stroke="#FF6A00"
                    strokeWidth="7"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>

            {/* Subtítulo */}

            <p className="mt-7 font-heading text-2xl font-medium text-secondary sm:text-3xl lg:text-4xl">
              Nós ajudamos a formá-las!
            </p>

            {/* Descrição */}

            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg lg:mx-0">
              Do Maternal ao Ensino Fundamental I, uma história de aprendizado,
              descobertas e novas possibilidades para o futuro do seu filho.
            </p>

            {/* ==========================================
                BOTÕES DE CONVERSÃO
            ========================================== */}

            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row lg:justify-start">
              {/* CTA principal */}

              <Link
                href="/matriculas"
                className="group inline-flex min-h-14 w-full items-center justify-center gap-3 rounded-full bg-secondary px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-secondary-hover hover:shadow-xl sm:w-auto sm:text-base"
              >
                <CalendarDays size={21} className="shrink-0" />
                Agende uma visita
                <ArrowRight
                  size={19}
                  className="shrink-0 transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>

              {/* CTA secundário */}

              <Link
                href="/sobre-nos"
                className="group inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-full border-2 border-white/40 px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:border-white hover:bg-white hover:text-primary sm:w-auto sm:text-base"
              >
                Conheça a escola
                <ArrowRight
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
            </div>

            {/* ==========================================
                INDICADORES DE CONFIANÇA
            ========================================== */}

            <div className="mt-9 flex flex-wrap items-center justify-center gap-x-6 gap-y-4 border-t border-white/15 pt-6 lg:justify-start">
              <div className="flex items-center gap-3 text-left">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-white/10">
                  <Award size={24} className="text-secondary" />
                </div>

                <div>
                  <p className="font-heading text-xl font-semibold leading-tight">
                    30 anos
                  </p>

                  <p className="text-xs text-white/75">De história</p>
                </div>
              </div>

              <div className="hidden h-10 w-px bg-white/20 sm:block" />

              <div className="flex items-center gap-3 text-left">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-white/10">
                  <GraduationCap size={25} className="text-accent" />
                </div>

                <div>
                  <p className="font-heading text-lg font-semibold leading-tight">
                    Educação
                  </p>

                  <p className="text-xs text-white/75">
                    Maternal ao Fundamental I
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* ==========================================
              ÁREA VISUAL DOS ALUNOS
          ========================================== */}

          <motion.div
            initial={{
              opacity: reduceMotion ? 1 : 0,
              x: reduceMotion ? 0 : 35,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              duration: reduceMotion ? 0 : 0.85,
              delay: reduceMotion ? 0 : 0.15,
              ease: "easeOut",
            }}
            className="relative mx-auto w-full max-w-142.5"
          >
            {/* Container visual */}

            <div className="relative aspect-[1/1.05] w-full">
              {/* Círculo de fundo */}

              <div
                aria-hidden="true"
                className="absolute inset-[10%] rounded-full bg-accent/15"
              />

              {/* Forma orgânica laranja */}

              <svg
                aria-hidden="true"
                viewBox="0 0 600 600"
                fill="none"
                className="absolute inset-0 size-full"
              >
                <path
                  d="M110 480C-10 350 50 110 230 80C410 50 560 190 510 340C460 490 220 490 170 330C120 170 370 100 530 200"
                  stroke="#FF6A00"
                  strokeWidth="38"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>

              {/* Círculo tracejado */}

              <div
                aria-hidden="true"
                className="absolute inset-[6%] rounded-full border-2 border-dashed border-white/20"
              />

              {/* Fotografia dos alunos */}

              <div className="absolute inset-x-0 bottom-0 top-[3%] z-10">
                <Image
                  src="/images/hero/alunos-hero.webp"
                  alt="Alunos do Instituto Educacional Sara Camilo"
                  fill
                  preload
                  sizes="(max-width: 768px) 90vw, (max-width: 1280px) 45vw, 570px"
                  className="object-contain object-bottom drop-shadow-[0_15px_25px_rgba(0,0,0,0.2)]"
                />
              </div>

              {/* ==========================================
                  SELO DE 30 ANOS
              ========================================== */}

              <motion.div
                animate={reduceMotion ? { y: 0 } : { y: [0, -9, 0] }}
                transition={{
                  duration: 4,
                  repeat: reduceMotion ? 0 : Infinity,
                  ease: "easeInOut",
                }}
                className="absolute right-0 top-[5%] z-20 flex size-24 rotate-6 flex-col items-center justify-center rounded-full border-4 border-white bg-secondary text-navy shadow-xl sm:size-32"
              >
                <Award size={21} className="mb-0.5 sm:size-7" />

                <span className="font-heading text-4xl font-bold leading-none sm:text-5xl">
                  30
                </span>

                <span className="text-xs font-bold uppercase tracking-widest">
                  Anos
                </span>
              </motion.div>

              {/* ==========================================
                  CARD FLUTUANTE
              ========================================== */}

              <motion.div
                animate={reduceMotion ? { y: 0 } : { y: [0, 8, 0] }}
                transition={{
                  duration: 5,
                  repeat: reduceMotion ? 0 : Infinity,
                  ease: "easeInOut",
                }}
                className="absolute bottom-[8%] left-0 z-20 flex items-center gap-3 rounded-2xl border border-white/50 bg-white p-3 text-primary shadow-xl sm:-left-4 sm:p-4"
              >
                <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-surface sm:size-12">
                  <Heart
                    size={24}
                    className="text-secondary"
                    fill="currentColor"
                  />
                </div>

                <div>
                  <p className="font-heading text-base font-semibold leading-tight sm:text-xl">
                    Educar para
                  </p>

                  <p className="font-heading text-lg font-bold leading-tight text-primary sm:text-2xl">
                    transformar!
                  </p>
                </div>
              </motion.div>

              {/* Elementos decorativos menores */}

              <Sparkles
                aria-hidden="true"
                size={38}
                className="absolute bottom-[20%] right-0 z-20 rotate-12 text-accent"
              />

              <div
                aria-hidden="true"
                className="absolute left-[5%] top-[15%] size-5 rotate-45 rounded-sm bg-secondary"
              />
            </div>
          </motion.div>
        </div>
      </div>

      {/* ==========================================
          DIVISOR ORGÂNICO INFERIOR
      ========================================== */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 leading-none"
      >
        <svg
          viewBox="0 0 1440 100"
          preserveAspectRatio="none"
          className="block h-10 w-full sm:h-16 lg:h-20"
        >
          <path
            d="M0 55C240 110 480 0 720 35C960 70 1200 100 1440 20V100H0Z"
            fill="#00B2E3"
            opacity="0.35"
          />

          <path
            d="M0 75C240 20 480 100 720 65C960 30 1200 0 1440 55V100H0Z"
            fill="#E6F6FD"
          />
        </svg>
      </div>
    </section>
  );
}
