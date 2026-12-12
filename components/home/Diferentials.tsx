"use client";

import Link from "next/link";

import { motion, useReducedMotion } from "motion/react";

import {
  ArrowRight,
  Award,
  HeartHandshake,
  BookOpen,
  Lightbulb,
  Users,
  GraduationCap,
  CalendarDays,
  Sparkles,
  Star,
} from "lucide-react";

// ==========================================
// DIFERENCIAIS DA INSTITUIÇÃO
// ==========================================

const differentials = [
  {
    icon: Award,
    title: "30 anos de história",
    description:
      "Uma trajetória dedicada à educação e à formação de gerações, fazendo parte da história de crianças e famílias.",
    color: "text-secondary",
    background: "bg-secondary/10",
  },
  {
    icon: HeartHandshake,
    title: "Ambiente acolhedor",
    description:
      "Um olhar atento à individualidade de cada criança, valorizando o respeito, o cuidado e o sentimento de pertencimento.",
    color: "text-primary",
    background: "bg-surface",
  },
  {
    icon: BookOpen,
    title: "Aprendizado significativo",
    description:
      "Experiências que conectam o conhecimento ao cotidiano, despertando o interesse e o prazer em aprender.",
    color: "text-secondary",
    background: "bg-secondary/10",
  },
  {
    icon: Lightbulb,
    title: "Criatividade e autonomia",
    description:
      "Incentivo à curiosidade, à construção de novas ideias e ao desenvolvimento da confiança em suas próprias capacidades.",
    color: "text-primary",
    background: "bg-surface",
  },
  {
    icon: Users,
    title: "Parceria com as famílias",
    description:
      "Uma caminhada compartilhada entre escola e família, valorizando o diálogo e o desenvolvimento de cada aluno.",
    color: "text-secondary",
    background: "bg-secondary/10",
  },
  {
    icon: GraduationCap,
    title: "Formação para a vida",
    description:
      "Uma educação que valoriza o conhecimento, a responsabilidade, a empatia e a construção de um futuro melhor.",
    color: "text-primary",
    background: "bg-surface",
  },
];

// ==========================================
// COMPONENTE DIFFERENTIALS
// ==========================================

export default function Differentials() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="diferenciais"
      aria-labelledby="differentials-title"
      className="relative isolate overflow-hidden bg-primary py-16 md:py-24 lg:py-28"
    >
      {/* BACKGROUND FOTOGRÁFICO FIXO */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20 bg-cover bg-center bg-no-repeat bg-scroll lg:bg-fixed"
        style={{
          backgroundImage: "url('/images/differentials/bg-differentials.webp')",
        }}
      >
        {/* Overlay neutro para preservar as cores da foto */}
        <div className="absolute inset-0 bg-black/35" />

        {/* Gradiente para melhorar a leitura do título */}
        <div className="absolute inset-0 bg-linear-to-b from-black/45 via-transparent to-black/20" />
      </div>
      {/* ==========================================
          ELEMENTOS DECORATIVOS
      ========================================== */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        {/* Traço orgânico laranja */}

        <svg
          viewBox="0 0 500 400"
          fill="none"
          className="absolute -left-64 -top-48 hidden w-137.5 lg:block"
        >
          <path
            d="M0 320C100 80 420 -30 440 150C460 330 160 350 190 170"
            stroke="#FF6A00"
            strokeWidth="40"
            strokeLinecap="round"
          />
        </svg>

        {/* Forma azul-claro */}

        <div className="absolute -bottom-48 -right-48 size-125 rounded-full bg-surface/70" />

        {/* Textura pontilhada */}

        <div
          className="absolute right-[5%] top-[15%] h-32 w-32 opacity-15"
          style={{
            backgroundImage:
              "radial-gradient(circle, #00B2E3 2px, transparent 2px)",
            backgroundSize: "16px 16px",
          }}
        />

        <Sparkles
          size={55}
          strokeWidth={1.5}
          className="absolute left-[8%] top-[20%] hidden text-secondary/40 xl:block"
        />

        <Star
          size={45}
          strokeWidth={1.5}
          className="absolute right-[8%] top-[9%] hidden rotate-12 text-accent/40 lg:block"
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
          className="mx-auto mb-12 max-w-4xl text-center md:mb-16"
        >
          {/* Identificação */}

          <div className="mb-5 inline-flex items-center gap-3">
            <span
              aria-hidden="true"
              className="h-1 w-7 rounded-full bg-secondary"
            />

            <span className="rounded-full bg-surface px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-primary sm:text-sm">
              Nossos diferenciais
            </span>

            <span
              aria-hidden="true"
              className="h-1 w-7 rounded-full bg-secondary"
            />
          </div>

          {/* Título principal */}

          <h2
            id="differentials-title"
            className="font-heading text-[clamp(2.3rem,4.5vw,4rem)] font-bold leading-[1.12] tracking-tight text-primary"
          >
            Por que escolher o Instituto{" "}
            <span className="relative inline-block text-secondary">
              Sara Camilo?
              <svg
                aria-hidden="true"
                viewBox="0 0 400 18"
                preserveAspectRatio="none"
                fill="none"
                className="absolute -bottom-2 left-0 h-3 w-full"
              >
                <path
                  d="M4 12C100 0 300 0 396 12"
                  stroke="#00B2E3"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h2>

          {/* Descrição */}

          <p className="mx-auto mt-7 max-w-3xl text-white leading-relaxed md:text-lg">
            Escolher a escola do seu filho é escolher parte do seu futuro. No
            IESC, valorizamos cada etapa do aprendizado, unindo educação,
            acolhimento e formação humana.
          </p>
        </motion.div>

        {/* ==========================================
            GRID DE DIFERENCIAIS
        ========================================== */}

        <div className="grid items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {differentials.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.article
                key={item.title}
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
                  amount: 0.15,
                }}
                transition={{
                  duration: reduceMotion ? 0 : 0.5,
                  delay: reduceMotion ? 0 : index * 0.08,
                  ease: "easeOut",
                }}
                className="group relative flex h-full flex-col overflow-hidden rounded-[28px] border border-primary/10 bg-white p-7 shadow-[0_8px_30px_rgba(19,62,124,0.06)] transition-all duration-300 hover:-translate-y-2 hover:border-accent/40 hover:shadow-[0_15px_40px_rgba(19,62,124,0.12)] sm:p-8 motion-reduce:hover:translate-y-0"
              >
                {/* Círculo decorativo */}

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-12 -top-12 size-32 rounded-full bg-surface/70 transition-transform duration-500 group-hover:scale-125 motion-reduce:transition-none"
                />

                {/* Numeração */}

                <span
                  aria-hidden="true"
                  className="absolute right-6 top-5 font-heading text-5xl font-bold text-primary/[0.07]"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>

                {/* Ícone */}

                <div
                  className={`relative mb-6 flex size-19 items-center justify-center rounded-3xl ${item.background} transition-transform duration-300 group-hover:-rotate-6 motion-reduce:group-hover:rotate-0`}
                >
                  <Icon
                    size={38}
                    strokeWidth={1.7}
                    aria-hidden="true"
                    className={item.color}
                  />
                </div>

                {/* Título */}

                <h3 className="relative font-heading text-2xl font-semibold leading-tight text-primary">
                  {item.title}
                </h3>

                {/* Descrição */}

                <p className="relative mt-3 text-base leading-relaxed text-muted">
                  {item.description}
                </p>

                {/* Linha decorativa inferior */}

                <div className="mt-auto pt-6">
                  <span
                    aria-hidden="true"
                    className={`block h-1 w-10 rounded-full transition-all duration-500 group-hover:w-20 ${
                      index % 2 === 0 ? "bg-secondary" : "bg-accent"
                    }`}
                  />
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* ==========================================
            BANNER DE MATRÍCULAS 2027
        ========================================== */}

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
            amount: 0.15,
          }}
          transition={{
            duration: reduceMotion ? 0 : 0.7,
            ease: "easeOut",
          }}
          className="relative isolate mt-12 overflow-hidden rounded-4xl bg-primary px-6 py-10 text-white shadow-xl sm:px-10 md:mt-16 md:rounded-[40px] lg:px-14 lg:py-14"
        >
          {/* ==========================================
              BACKGROUND DO BANNER
          ========================================== */}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
          >
            <div className="absolute inset-0 bg-linear-to-br from-primary to-navy" />

            <svg
              viewBox="0 0 500 400"
              fill="none"
              className="absolute -right-32 -top-40 w-112.5"
            >
              <path
                d="M0 320C100 80 420 -30 440 150C460 330 160 350 190 170"
                stroke="#FF6A00"
                strokeWidth="38"
                strokeLinecap="round"
              />
            </svg>

            <div className="absolute -bottom-40 -left-24 size-80 rounded-full border-35 border-accent/15" />

            <div
              className="absolute bottom-8 right-[25%] h-24 w-24 opacity-15"
              style={{
                backgroundImage:
                  "radial-gradient(circle, #FFFFFF 2px, transparent 2px)",
                backgroundSize: "14px 14px",
              }}
            />
          </div>

          <div className="relative flex flex-col items-center justify-between gap-8 text-center lg:flex-row lg:text-left">
            {/* Conteúdo do banner */}

            <div className="max-w-2xl">
              {/* Matrículas abertas */}

              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-wider sm:text-sm">
                <CalendarDays
                  size={18}
                  aria-hidden="true"
                  className="text-secondary"
                />
                Matrículas abertas 2027
              </div>

              <h3 className="font-heading text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl text-secondary">
                Uma nova história{" "}
                <span className="text-white">começa aqui!</span>
              </h3>

              <p className="mt-4 text-base leading-relaxed text-white/85 md:text-lg">
                Faça parte da família IESC em 2027. Conheça nossa escola e saiba
                como matricular seu filho, do Maternal 2 ao 5º ano do Ensino
                Fundamental.
              </p>
            </div>

            {/* ==========================================
                BOTÕES DE CONVERSÃO
            ========================================== */}

            <div className="flex w-full shrink-0 flex-col gap-3 sm:max-w-85">
              <Link
                href="/matriculas"
                className="group inline-flex min-h-16 w-full items-center justify-center gap-3 rounded-full bg-secondary px-6 py-4 font-heading text-lg font-semibold text-navy shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-secondary-hover motion-reduce:hover:translate-y-0"
              >
                Quero matricular meu filho
                <ArrowRight
                  size={23}
                  aria-hidden="true"
                  className="shrink-0 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
                />
              </Link>

              <Link
                href="/matriculas#agendar-visita"
                className="inline-flex min-h-14 w-full items-center justify-center gap-3 rounded-full border border-white/30 px-6 py-4 text-sm font-semibold text-white transition-colors duration-300 hover:bg-white/10 sm:text-base"
              >
                <CalendarDays size={20} aria-hidden="true" />
                Agendar uma visita
              </Link>

              <p className="text-center text-xs text-white/70">
                Conheça nossa proposta para o ano letivo de 2027.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
