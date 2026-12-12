"use client";

import Image from "next/image";
import Link from "next/link";

import { motion, useReducedMotion } from "motion/react";

import {
  ArrowRight,
  Brain,
  Lightbulb,
  HeartHandshake,
  Users,
  Sparkles,
  BookOpen,
  Star,
} from "lucide-react";

// ==========================================
// PILARES PEDAGÓGICOS
// ==========================================

const pillars = [
  {
    icon: Brain,
    title: "Desenvolvimento integral",
    description: "Valorização dos aspectos cognitivos, sociais e emocionais.",
    color: "text-secondary",
  },
  {
    icon: Lightbulb,
    title: "Criatividade e autonomia",
    description:
      "Incentivo à curiosidade, às descobertas e ao pensamento crítico.",
    color: "text-accent",
  },
  {
    icon: HeartHandshake,
    title: "Formação humana e valores",
    description:
      "Respeito, empatia e responsabilidade para a construção do futuro.",
    color: "text-secondary",
  },
  {
    icon: Users,
    title: "Parceria entre escola e família",
    description:
      "Uma caminhada compartilhada no desenvolvimento de cada criança.",
    color: "text-accent",
  },
];

// ==========================================
// COMPONENTE PEDAGOGICAL PROPOSAL
// ==========================================

export default function PedagogicalProposal() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="proposta-pedagogica"
      aria-labelledby="pedagogical-title"
      className="relative isolate overflow-hidden bg-primary py-20 text-white md:py-24 lg:py-32"
    >
      {/* ==========================================
          ELEMENTOS DECORATIVOS
      ========================================== */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        {/* Gradiente de fundo */}

        <div className="absolute inset-0 bg-linear-to-br from-primary via-primary to-navy" />

        {/* Forma orgânica superior */}

        <svg
          viewBox="0 0 500 400"
          fill="none"
          className="absolute -right-48 -top-48 w-125 opacity-80 lg:w-162.5"
        >
          <path
            d="M10 300C100 40 420 -30 440 150C460 330 160 350 190 170"
            stroke="#FF6A00"
            strokeWidth="42"
            strokeLinecap="round"
          />
        </svg>

        {/* Forma orgânica inferior */}

        <svg
          viewBox="0 0 500 400"
          fill="none"
          className="absolute -bottom-48 -left-40 w-125 opacity-15"
        >
          <path
            d="M0 200C120 0 380 30 350 210C320 390 80 350 150 150"
            stroke="#00B2E3"
            strokeWidth="40"
            strokeLinecap="round"
          />
        </svg>

        {/* Círculos decorativos */}

        <div className="absolute -bottom-48 right-[15%] size-112.5 rounded-full border-45 border-white/5" />

        {/* Textura pontilhada */}

        <div
          className="absolute left-[5%] top-12 h-32 w-32 opacity-15"
          style={{
            backgroundImage:
              "radial-gradient(circle, #FFFFFF 1.5px, transparent 1.5px)",
            backgroundSize: "16px 16px",
          }}
        />

        {/* Ícones decorativos */}

        <BookOpen
          size={75}
          strokeWidth={1.2}
          className="absolute bottom-[8%] left-[3%] hidden -rotate-12 text-white/10 xl:block"
        />

        <Star
          size={45}
          strokeWidth={1.5}
          className="absolute right-[8%] top-[15%] rotate-12 text-accent/40"
        />
      </div>

      <div className="container-site">
        <div className="grid items-center gap-14 lg:grid-cols-[1.1fr_1fr] lg:gap-16 xl:gap-24">
          {/* ==========================================
              CONTEÚDO PEDAGÓGICO
          ========================================== */}

          <motion.div
            initial={{
              opacity: reduceMotion ? 1 : 0,
              x: reduceMotion ? 0 : -30,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
              amount: 0.15,
            }}
            transition={{
              duration: reduceMotion ? 0 : 0.7,
              ease: "easeOut",
            }}
          >
            {/* Identificação da seção */}

            <div className="mb-6 inline-flex items-center gap-3">
              <span
                aria-hidden="true"
                className="h-1 w-8 rounded-full bg-secondary"
              />

              <span className="rounded-full border border-white/15 bg-white/10 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white sm:text-sm">
                Proposta pedagógica
              </span>
            </div>

            {/* Título principal */}

            <h2
              id="pedagogical-title"
              className="font-heading text-[clamp(2.4rem,4.5vw,4rem)] font-bold leading-[1.1] tracking-tight"
            >
              Ensinamos para a vida.
              <span className="mt-2 block text-secondary">
                Educamos para o futuro.
              </span>
            </h2>

            {/* Texto institucional */}

            <div className="mt-7 space-y-4 text-base leading-relaxed text-white/90 md:text-lg">
              <p>
                Acreditamos que educar vai muito além de transmitir
                conhecimento. É despertar a curiosidade, incentivar novas
                descobertas e contribuir para a formação de pessoas capazes de
                transformar o mundo.
              </p>

              <p>
                Nossa proposta valoriza o desenvolvimento integral de cada
                criança, respeitando sua individualidade e incentivando o
                aprendizado em cada etapa da vida escolar.
              </p>
            </div>

            {/* ==========================================
                PILARES PEDAGÓGICOS
            ========================================== */}

            <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {pillars.map((pillar, index) => {
                const Icon = pillar.icon;

                return (
                  <motion.article
                    key={pillar.title}
                    initial={{
                      opacity: reduceMotion ? 1 : 0,
                      y: reduceMotion ? 0 : 20,
                    }}
                    whileInView={{
                      opacity: 1,
                      y: 0,
                    }}
                    viewport={{
                      once: true,
                    }}
                    transition={{
                      duration: reduceMotion ? 0 : 0.45,
                      delay: reduceMotion ? 0 : index * 0.1,
                    }}
                    className="group rounded-3xl border border-white/10 bg-white/[0.07] p-5 transition-colors duration-300 hover:border-white/25 hover:bg-white/12"
                  >
                    {/* Ícone */}

                    <div className="mb-4 flex size-12 items-center justify-center rounded-2xl bg-white/10 transition-transform duration-300 group-hover:-rotate-6 motion-reduce:group-hover:rotate-0">
                      <Icon
                        size={27}
                        strokeWidth={1.8}
                        aria-hidden="true"
                        className={pillar.color}
                      />
                    </div>

                    {/* Título */}

                    <h3 className="font-heading text-lg font-semibold leading-tight text-white sm:text-xl">
                      {pillar.title}
                    </h3>

                    {/* Descrição */}

                    <p className="mt-2 text-sm leading-relaxed text-white/80">
                      {pillar.description}
                    </p>
                  </motion.article>
                );
              })}
            </div>

            {/* ==========================================
                BOTÃO PRINCIPAL
            ========================================== */}

            <div className="mt-9">
              <Link
                href="/proposta-pedagogica"
                className="group inline-flex min-h-14 w-full items-center justify-center gap-4 rounded-full bg-secondary px-7 py-4 font-heading text-lg font-semibold text-navy shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-secondary-hover sm:w-auto sm:px-9 motion-reduce:hover:translate-y-0"
              >
                Conheça nossa proposta
                <ArrowRight
                  size={23}
                  aria-hidden="true"
                  className="shrink-0 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
                />
              </Link>
            </div>
          </motion.div>

          {/* ==========================================
              COMPOSIÇÃO FOTOGRÁFICA
          ========================================== */}

          <motion.div
            initial={{
              opacity: reduceMotion ? 1 : 0,
              x: reduceMotion ? 0 : 35,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
              amount: 0.15,
            }}
            transition={{
              duration: reduceMotion ? 0 : 0.7,
              delay: reduceMotion ? 0 : 0.15,
              ease: "easeOut",
            }}
            className="relative mx-auto w-full max-w-150"
          >
            <div className="relative aspect-4/5 w-full">
              {/* Forma turquesa atrás da fotografia */}

              <div
                aria-hidden="true"
                className="absolute bottom-[6%] right-0 h-[86%] w-[92%] rotate-6 rounded-[45%_55%_45%_55%/40%_40%_60%_60%] bg-accent"
              />

              {/* Traço orgânico laranja */}

              <svg
                aria-hidden="true"
                viewBox="0 0 500 600"
                fill="none"
                className="absolute left-[-5%] top-[-5%] h-[110%] w-[110%]"
              >
                <path
                  d="M20 130C120 -20 400 -40 390 140C380 300 40 220 80 410C120 600 420 430 490 550"
                  stroke="#FF6A00"
                  strokeWidth="35"
                  strokeLinecap="round"
                />
              </svg>

              {/* Fotografia principal */}

              <div
                className="absolute left-[3%] top-[3%] z-10 h-[88%] w-[91%] overflow-hidden border-[6px] border-white bg-surface shadow-2xl sm:border-8"
                style={{
                  borderRadius: "48% 52% 35% 65% / 35% 35% 65% 65%",
                }}
              >
                <Image
                  src="/images/pedagogical/proposta-pedagogica.webp"
                  alt="Cena ilustrativa de uma atividade pedagógica com crianças uniformizadas"
                  fill
                  sizes="(max-width: 1023px) 90vw, 600px"
                  className="object-cover object-center"
                />

                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-linear-to-t from-navy/20 to-transparent"
                />
              </div>

              {/* Estrela decorativa superior */}

              <motion.div
                aria-hidden="true"
                animate={reduceMotion ? { y: 0 } : { y: [0, -10, 0] }}
                transition={{
                  duration: 4,
                  repeat: reduceMotion ? 0 : Infinity,
                  ease: "easeInOut",
                }}
                className="absolute right-[1%] top-[5%] z-20"
              >
                <Sparkles
                  strokeWidth={2}
                  className="size-12 text-secondary sm:size-16"
                />
              </motion.div>

              {/* ==========================================
                  CARD FLUTUANTE
              ========================================== */}

              <motion.div
                animate={reduceMotion ? { y: 0 } : { y: [0, -7, 0] }}
                transition={{
                  duration: 5,
                  repeat: reduceMotion ? 0 : Infinity,
                  ease: "easeInOut",
                }}
                className="absolute bottom-[1%] left-[1%] z-30 max-w-[90%] rounded-3xl border-4 border-surface bg-white p-4 text-primary shadow-2xl sm:rounded-[30px] sm:p-6"
              >
                <div className="flex items-center gap-4">
                  <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-secondary text-navy sm:size-16">
                    <BookOpen size={32} strokeWidth={1.8} aria-hidden="true" />
                  </div>

                  <div>
                    <p className="font-heading text-xl font-bold leading-tight sm:text-2xl">
                      Aprender, crescer
                    </p>

                    <p className="font-heading text-xl font-bold leading-tight text-secondary sm:text-2xl">
                      e transformar!
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Pequenos elementos decorativos */}

              <div
                aria-hidden="true"
                className="absolute bottom-[18%] right-0 z-20 size-6 rotate-45 rounded-md bg-secondary"
              />

              <div
                aria-hidden="true"
                className="absolute left-0 top-[20%] z-20 size-4 rounded-full bg-accent"
              />
            </div>
          </motion.div>
        </div>
      </div>

      {/* ==========================================
          DIVISOR INFERIOR
      ========================================== */}

      <svg
        aria-hidden="true"
        viewBox="0 0 1440 70"
        preserveAspectRatio="none"
        className="absolute inset-x-0 -bottom-px h-8 w-full md:h-14"
      >
        <path
          d="M0 35C240 80 480 0 720 35C960 70 1200 0 1440 35V70H0Z"
          fill="#00B2E3"
          opacity="0.5"
        />

        <path
          d="M0 50C240 95 480 15 720 50C960 85 1200 15 1440 50V70H0Z"
          fill="#FFFFFF"
        />
      </svg>
    </section>
  );
}
