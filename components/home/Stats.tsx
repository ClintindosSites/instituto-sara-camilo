"use client";

import { motion, useReducedMotion } from "motion/react";

import { Award, Blocks, GraduationCap, HeartHandshake } from "lucide-react";

// ==========================================
// DADOS DA SEÇÃO
// ==========================================

const stats = [
  {
    icon: Award,
    value: "30 anos",
    title: "De história e dedicação",
    description: "Uma trajetória dedicada à educação e à formação de gerações.",
    color: "text-secondary",
    background: "bg-secondary/10",
    line: "bg-secondary",
  },
  {
    icon: Blocks,
    value: "Maternal 2",
    title: "Os primeiros passos",
    description:
      "Um universo de descobertas, experiências e novas aprendizagens.",
    color: "text-primary",
    background: "bg-accent/15",
    line: "bg-accent",
  },
  {
    icon: GraduationCap,
    value: "Até o 5º ano",
    title: "Ensino Fundamental I",
    description:
      "Conhecimento e desenvolvimento em cada etapa da vida escolar.",
    color: "text-secondary",
    background: "bg-secondary/10",
    line: "bg-secondary",
  },
  {
    icon: HeartHandshake,
    value: "Acolhimento",
    title: "Educação que transforma",
    description:
      "Valorizando o aprendizado, o respeito e o potencial de cada criança.",
    color: "text-primary",
    background: "bg-accent/15",
    line: "bg-accent",
  },
];

// ==========================================
// COMPONENTE STATS
// ==========================================

export default function Stats() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="stats-title"
      className="relative isolate overflow-hidden bg-surface pb-20 pt-10 md:pb-24 md:pt-14 lg:pb-28"
    >
      {/* ==========================================
          ELEMENTOS DECORATIVOS
      ========================================== */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        {/* Forma orgânica esquerda */}

        <svg
          viewBox="0 0 400 400"
          fill="none"
          className="absolute -left-48 top-10 w-87.5 opacity-[0.08]"
        >
          <path
            d="M20 50C180 0 350 100 280 230C210 360 40 280 110 150C180 20 350 200 390 350"
            stroke="#133E7C"
            strokeWidth="35"
            strokeLinecap="round"
          />
        </svg>

        {/* Forma orgânica direita */}

        <svg
          viewBox="0 0 400 400"
          fill="none"
          className="absolute -bottom-48 -right-40 w-105 opacity-15"
        >
          <path
            d="M10 300C50 100 320 20 330 180C340 340 100 350 130 180C160 10 350 100 400 230"
            stroke="#FF6A00"
            strokeWidth="30"
            strokeLinecap="round"
          />
        </svg>

        {/* Textura pontilhada */}

        <div
          className="absolute right-[8%] top-8 h-28 w-28 opacity-15"
          style={{
            backgroundImage:
              "radial-gradient(circle, #00B2E3 2px, transparent 2px)",
            backgroundSize: "15px 15px",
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
            y: reduceMotion ? 0 : 20,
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
          }}
          className="mx-auto mb-10 max-w-3xl text-center md:mb-14"
        >
          {/* Identificação */}

          <div className="mb-4 inline-flex items-center gap-2">
            <span className="h-0.75 w-7 rounded-full bg-secondary" />

            <span className="text-xs font-semibold uppercase tracking-[0.15em] text-primary sm:text-sm">
              Uma história que transforma vidas
            </span>

            <span className="h-0.75 w-7 rounded-full bg-secondary" />
          </div>

          {/* Título */}

          <h2
            id="stats-title"
            className="font-heading text-3xl font-bold leading-tight text-primary sm:text-4xl lg:text-5xl"
          >
            Educação que faz a{" "}
            <span className="relative inline-block text-primary">
              diferença
              <svg
                aria-hidden="true"
                viewBox="0 0 250 15"
                fill="none"
                preserveAspectRatio="none"
                className="absolute -bottom-1 left-0 h-2.5 w-full"
              >
                <path
                  d="M3 10C70 0 180 0 247 10"
                  stroke="#FF6A00"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h2>

          {/* Descrição */}

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted md:text-lg">
            Há 30 anos, construindo histórias e contribuindo para a formação de
            crianças preparadas para descobrir e transformar o mundo.
          </p>
        </motion.div>

        {/* ==========================================
            GRID DE CARDS
        ========================================== */}

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {stats.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.article
                key={item.value}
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
                  duration: reduceMotion ? 0 : 0.5,
                  delay: reduceMotion ? 0 : index * 0.1,
                  ease: "easeOut",
                }}
                className="group relative flex h-full flex-col items-center overflow-hidden rounded-[28px] border border-primary/5 bg-white px-6 py-9 text-center shadow-[0_8px_30px_rgba(19,62,124,0.05)] transition-[transform,box-shadow] duration-300 hover:-translate-y-2 hover:shadow-[0_15px_40px_rgba(19,62,124,0.12)] motion-reduce:hover:translate-y-0"
              >
                {/* Decoração do card */}

                <div
                  aria-hidden="true"
                  className={`absolute -right-10 -top-10 size-28 rounded-full ${item.background} transition-transform duration-500 group-hover:scale-125`}
                />

                {/* Ícone */}

                <div
                  className={`relative mb-6 flex size-19 items-center justify-center rounded-3xl ${item.background} transition-transform duration-300 group-hover:-rotate-6 motion-reduce:group-hover:rotate-0`}
                >
                  <Icon
                    size={36}
                    strokeWidth={1.8}
                    aria-hidden="true"
                    className={item.color}
                  />
                </div>

                {/* Informação principal */}

                <h3 className="relative font-heading text-3xl font-bold leading-tight text-primary xl:text-[34px]">
                  {item.value}
                </h3>

                {/* Subtítulo */}

                <p className="mt-3 text-sm font-semibold text-primary">
                  {item.title}
                </p>

                {/* Descrição */}

                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                  {item.description}
                </p>

                {/* Linha decorativa */}

                <span
                  aria-hidden="true"
                  className={`mt-6 h-1 w-10 rounded-full ${item.line} transition-all duration-300 group-hover:w-16`}
                />
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
