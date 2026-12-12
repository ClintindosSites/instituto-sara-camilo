"use client";

import Image from "next/image";
import Link from "next/link";

import { motion, useReducedMotion } from "motion/react";

import {
  ArrowRight,
  Blocks,
  BookOpen,
  Sparkles,
  Rocket,
  Pencil,
  CalendarDays,
  CheckCircle2,
} from "lucide-react";

// ==========================================
// ETAPAS DE ENSINO
// ==========================================

const educationLevels = [
  {
    id: "educacao-infantil",
    icon: Blocks,
    label: "Os primeiros passos",
    title: "Educação Infantil",
    period: "A partir do Maternal 2",
    description:
      "Um universo de descobertas, brincadeiras e experiências que estimulam a criatividade, a socialização e o desenvolvimento de cada criança.",
    image: "/images/education/educacao-infantil.webp",
    imageAlt:
      "Ilustração de crianças uniformizadas realizando atividades lúdicas",
    href: "/ensino/educacao-infantil",
    features: [
      "Aprendizado através de brincadeiras",
      "Desenvolvimento e socialização",
      "Criatividade e novas descobertas",
    ],
    background: "bg-primary",
    iconBackground: "bg-secondary",
  },
  {
    id: "ensino-fundamental",
    icon: BookOpen,
    label: "Novos horizontes",
    title: "Ensino Fundamental I",
    period: "Do 1º ao 5º ano",
    description:
      "Uma jornada de construção do conhecimento, desenvolvimento da autonomia e formação de valores que acompanham nossos alunos para toda a vida.",
    image: "/images/education/ensino-fundamental.webp",
    imageAlt:
      "Ilustração de um estudante uniformizado realizando uma atividade escolar",
    href: "/ensino/ensino-fundamental",
    features: [
      "Construção do conhecimento",
      "Autonomia e pensamento crítico",
      "Formação humana e cidadania",
    ],
    background: "bg-[#075D91]",
    iconBackground: "bg-secondary",
  },
];

// ==========================================
// COMPONENTE EDUCATION LEVELS
// ==========================================

export default function EducationLevels() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="ensino"
      aria-labelledby="education-title"
      className="relative isolate overflow-hidden bg-surface py-16 md:py-24 lg:py-28"
    >
      {/* ==========================================
          ELEMENTOS DECORATIVOS
      ========================================== */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        {/* Forma orgânica superior esquerda */}

        <svg
          viewBox="0 0 500 300"
          fill="none"
          className="absolute -left-40 -top-36 w-112.5 opacity-90 lg:w-150"
        >
          <path
            d="M0 0H500C440 100 320 140 200 100C100 65 50 170 0 230Z"
            fill="#133E7C"
          />
        </svg>

        {/* Forma orgânica inferior direita */}

        <svg
          viewBox="0 0 500 400"
          fill="none"
          className="absolute -bottom-48 -right-36 w-112.5 lg:w-162.5"
        >
          <path
            d="M0 400C70 220 200 160 300 200C400 240 450 100 500 0V400Z"
            fill="#FF6A00"
          />
        </svg>

        {/* Foguete */}

        <Rocket
          size={65}
          strokeWidth={1.5}
          className="absolute left-[7%] top-[18%] hidden -rotate-12 text-primary/25 lg:block"
        />

        {/* Lápis */}

        <Pencil
          size={65}
          strokeWidth={1.5}
          className="absolute right-[7%] top-[12%] hidden rotate-12 text-secondary/50 lg:block"
        />

        {/* Estrelas */}

        <Sparkles
          size={45}
          strokeWidth={1.5}
          className="absolute right-[15%] top-[24%] hidden text-secondary/60 md:block"
        />

        {/* Linha tracejada decorativa */}

        <svg
          viewBox="0 0 300 150"
          fill="none"
          className="absolute left-0 top-[23%] hidden w-55 opacity-30 lg:block"
        >
          <path
            d="M0 130C80 130 30 30 120 50C210 70 140 140 250 10"
            stroke="#133E7C"
            strokeWidth="3"
            strokeDasharray="9 12"
            strokeLinecap="round"
          />
        </svg>

        {/* Textura pontilhada */}

        <div
          className="absolute bottom-24 left-[5%] h-36 w-36 opacity-15"
          style={{
            backgroundImage:
              "radial-gradient(circle, #00B2E3 2px, transparent 2px)",
            backgroundSize: "16px 16px",
          }}
        />
      </div>

      <div className="container-site">
        {/* ==========================================
            CABEÇALHO DA SEÇÃO
        ========================================== */}

        <motion.div
          initial={{
            opacity: reduceMotion ? 1 : 0,
            y: reduceMotion ? 0 : 25,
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
            duration: reduceMotion ? 0 : 0.6,
            ease: "easeOut",
          }}
          className="relative mx-auto mb-12 max-w-4xl text-center md:mb-16"
        >
          {/* Identificação */}

          <div className="mb-5 inline-flex items-center gap-3">
            <span className="h-1 w-7 rounded-full bg-secondary" />

            <span className="rounded-full bg-white px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-primary shadow-sm sm:text-sm">
              Nossas etapas de ensino
            </span>

            <span className="h-1 w-7 rounded-full bg-secondary" />
          </div>

          {/* Título */}

          <h2
            id="education-title"
            className="font-heading text-[clamp(2.3rem,5vw,4rem)] font-bold leading-[1.12] tracking-tight text-primary"
          >
            Cada etapa,
            <br className="hidden sm:block" />{" "}
            <span className="relative inline-block text-secondary">
              uma nova descoberta!
              <svg
                aria-hidden="true"
                viewBox="0 0 500 20"
                fill="none"
                preserveAspectRatio="none"
                className="absolute -bottom-2 left-0 h-3 w-full"
              >
                <path
                  d="M5 13C150 0 350 0 495 13"
                  stroke="#00B2E3"
                  strokeWidth="6"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h2>

          {/* Descrição */}

          <p className="mx-auto mt-7 max-w-2xl text-base leading-relaxed text-muted md:text-lg">
            Do Maternal 2 ao 5º ano do Ensino Fundamental, acompanhamos cada
            etapa do desenvolvimento infantil, valorizando o aprendizado, o
            acolhimento e as novas descobertas.
          </p>
        </motion.div>

        {/* ==========================================
            CARDS DAS ETAPAS DE ENSINO
        ========================================== */}

        <div className="grid items-stretch gap-8 lg:grid-cols-2">
          {educationLevels.map((level, index) => {
            const Icon = level.icon;

            return (
              <motion.article
                key={level.id}
                initial={{
                  opacity: reduceMotion ? 1 : 0,
                  y: reduceMotion ? 0 : 35,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                  amount: 0.15,
                }}
                transition={{
                  duration: reduceMotion ? 0 : 0.65,
                  delay: reduceMotion ? 0 : index * 0.15,
                  ease: "easeOut",
                }}
                className={`group relative flex h-full flex-col overflow-hidden rounded-4xl border-[5px] border-white ${level.background} text-white shadow-[0_15px_40px_rgba(19,62,124,0.15)] transition-shadow duration-300 hover:shadow-[0_20px_50px_rgba(19,62,124,0.25)]`}
              >
                {/* ==========================================
                    ÁREA DA FOTOGRAFIA
                ========================================== */}

                <div className="relative aspect-16/10 overflow-hidden bg-primary">
                  <Image
                    src={level.image}
                    alt={level.imageAlt}
                    fill
                    sizes="(max-width: 1023px) 100vw, 50vw"
                    className="object-cover object-center transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none"
                  />

                  {/* Gradiente sobre a imagem */}

                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-linear-to-t from-navy/40 via-transparent to-transparent"
                  />

                  {/* Identificação da etapa */}

                  <div className="absolute left-5 top-5 z-10 rounded-full bg-white px-4 py-2 text-xs font-bold uppercase tracking-wider text-primary shadow-md sm:left-6 sm:top-6">
                    {level.label}
                  </div>

                  {/* Divisor orgânico laranja */}

                  <svg
                    aria-hidden="true"
                    viewBox="0 0 600 65"
                    preserveAspectRatio="none"
                    className="absolute inset-x-0 -bottom-px h-10 w-full sm:h-14"
                  >
                    <path
                      d="M0 30C150 75 300 -15 450 20C520 35 560 45 600 15V65H0Z"
                      fill="#FF6A00"
                    />

                    <path
                      d="M0 45C150 90 300 0 450 35C520 50 560 60 600 30V65H0Z"
                      fill={index === 0 ? "#133E7C" : "#075D91"}
                    />
                  </svg>
                </div>

                {/* ==========================================
                    CONTEÚDO DO CARD
                ========================================== */}

                <div className="relative flex flex-1 flex-col px-6 pb-8 pt-5 sm:px-9 sm:pb-10">
                  {/* Decoração interna */}

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-20 -right-20 size-64 rounded-full border-25 border-white/5"
                  />

                  {/* Ícone e título */}

                  <div className="relative mb-5 flex items-center gap-4">
                    <div
                      className={`flex size-16 shrink-0 items-center justify-center rounded-[20px] ${level.iconBackground} text-navy shadow-lg sm:size-20`}
                    >
                      <Icon size={36} strokeWidth={1.7} aria-hidden="true" />
                    </div>

                    <h3 className="font-heading text-3xl font-bold leading-tight sm:text-4xl">
                      {level.title}
                    </h3>
                  </div>

                  {/* Período escolar */}

                  <div className="relative mb-5">
                    <span className="inline-flex rounded-full border border-white/25 bg-white/10 px-5 py-2 text-sm font-semibold text-white">
                      {level.period}
                    </span>
                  </div>

                  {/* Descrição */}

                  <p className="relative text-base leading-relaxed text-white/90 sm:text-lg">
                    {level.description}
                  </p>

                  {/* Características */}

                  <ul className="relative mb-8 mt-6 space-y-3">
                    {level.features.map(feature => (
                      <li
                        key={feature}
                        className="flex items-start gap-3 text-sm leading-relaxed text-white/95 sm:text-base"
                      >
                        <CheckCircle2
                          size={20}
                          strokeWidth={2}
                          aria-hidden="true"
                          className="mt-0.5 shrink-0 text-accent"
                        />

                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* ==========================================
                      BOTÃO SAIBA MAIS
                  ========================================== */}

                  <div className="relative mt-auto">
                    <Link
                      href={level.href}
                      aria-label={`Saiba mais sobre ${level.title}`}
                      className="group/button inline-flex min-h-14 w-full items-center justify-between gap-4 rounded-full bg-white py-2 pl-6 pr-2 font-heading text-lg font-semibold text-primary transition-colors duration-300 hover:bg-surface sm:w-auto sm:min-w-60"
                    >
                      Saiba mais
                      <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-secondary text-navy">
                        <ArrowRight
                          size={23}
                          className="transition-transform duration-300 group-hover/button:translate-x-1 motion-reduce:transition-none"
                        />
                      </span>
                    </Link>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* ==========================================
            CTA COMPLEMENTAR
        ========================================== */}

        <motion.div
          initial={{
            opacity: reduceMotion ? 1 : 0,
            y: reduceMotion ? 0 : 20,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{ once: true }}
          transition={{
            duration: reduceMotion ? 0 : 0.6,
          }}
          className="relative mt-12 flex flex-col items-center justify-center gap-5 rounded-[28px] border border-primary/10 bg-white px-6 py-7 text-center shadow-sm md:flex-row md:justify-between md:px-9 md:text-left"
        >
          <div className="flex flex-col items-center gap-4 md:flex-row">
            <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-surface">
              <CalendarDays
                size={29}
                strokeWidth={1.8}
                className="text-primary"
                aria-hidden="true"
              />
            </div>

            <div>
              <p className="font-heading text-xl font-semibold text-primary sm:text-2xl">
                Qual será a próxima descoberta do seu filho?
              </p>

              <p className="mt-1 text-sm leading-relaxed text-muted">
                Venha conhecer de perto nossa proposta educacional.
              </p>
            </div>
          </div>

          <Link
            href="/matriculas"
            className="group inline-flex min-h-14 w-full shrink-0 items-center justify-center gap-3 rounded-full bg-secondary px-7 py-4 font-semibold text-navy transition-colors duration-300 hover:bg-secondary-hover md:w-auto"
          >
            Agende uma visita
            <ArrowRight
              size={20}
              className="transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
            />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
