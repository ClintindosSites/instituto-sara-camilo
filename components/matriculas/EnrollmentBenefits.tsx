"use client";

import { motion, useReducedMotion } from "motion/react";

import {
  Award,
  HeartHandshake,
  BookOpen,
  Brain,
  Users,
  Palette,
  GraduationCap,
  ArrowRight,
  Sparkles,
  Star,
} from "lucide-react";

// ==========================================
// BENEFÍCIOS
// ==========================================

const benefits = [
  {
    icon: Award,

    title: "30 anos de história",

    description:
      "Uma trajetória dedicada à educação, construindo histórias e contribuindo para a formação de diferentes gerações.",

    iconColor: "text-secondary",

    iconBackground: "bg-secondary/10",

    decoration: "bg-secondary/5",

    line: "bg-secondary",
  },

  {
    icon: HeartHandshake,

    title: "Acolhimento e cuidado",

    description:
      "Uma educação que valoriza a individualidade, respeita o ritmo de aprendizagem e reconhece o potencial de cada criança.",

    iconColor: "text-primary",

    iconBackground: "bg-accent/15",

    decoration: "bg-accent/5",

    line: "bg-accent",
  },

  {
    icon: BookOpen,

    title: "Aprendizagem significativa",

    description:
      "Experiências que aproximam o conhecimento da realidade dos alunos, despertando o interesse e o prazer em aprender.",

    iconColor: "text-secondary",

    iconBackground: "bg-secondary/10",

    decoration: "bg-secondary/5",

    line: "bg-secondary",
  },

  {
    icon: Brain,

    title: "Desenvolvimento integral",

    description:
      "Valorização das habilidades cognitivas, sociais e emocionais, contribuindo para uma formação que vai além do conteúdo escolar.",

    iconColor: "text-primary",

    iconBackground: "bg-accent/15",

    decoration: "bg-accent/5",

    line: "bg-accent",
  },

  {
    icon: Users,

    title: "Parceria com as famílias",

    description:
      "Acreditamos que escola e família devem caminhar juntas, compartilhando responsabilidades e celebrando cada conquista.",

    iconColor: "text-secondary",

    iconBackground: "bg-secondary/10",

    decoration: "bg-secondary/5",

    line: "bg-secondary",
  },

  {
    icon: Palette,

    title: "Criatividade e autonomia",

    description:
      "Incentivo à curiosidade, à expressão de ideias e à construção da autonomia, preparando as crianças para novas descobertas.",

    iconColor: "text-primary",

    iconBackground: "bg-accent/15",

    decoration: "bg-accent/5",

    line: "bg-accent",
  },
];

// ==========================================
// COMPONENTE ENROLLMENT BENEFITS
// ==========================================

export default function EnrollmentBenefits() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="beneficios-matriculas"
      aria-labelledby="enrollment-benefits-title"
      className="relative isolate overflow-hidden bg-white py-20 md:py-24 lg:py-28"
    >
      {/* ==========================================
          ELEMENTOS DECORATIVOS
      ========================================== */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        {/* Círculo superior */}

        <div className="absolute -right-56 -top-56 size-125 rounded-full border-50 border-accent/5" />

        {/* Círculo inferior */}

        <div className="absolute -bottom-56 -left-56 size-125 rounded-full border-40 border-secondary/5" />

        {/* Textura pontilhada */}

        <div
          className="absolute left-[5%] top-16 hidden size-32 opacity-20 lg:block"
          style={{
            backgroundImage:
              "radial-gradient(circle, #00B2E3 2px, transparent 2px)",
            backgroundSize: "16px 16px",
          }}
        />

        {/* Estrelas */}

        <Sparkles
          size={85}
          strokeWidth={1}
          className="absolute right-[8%] top-24 hidden text-secondary/20 lg:block"
        />

        <Star
          size={55}
          strokeWidth={1.2}
          className="absolute bottom-[20%] left-[3%] hidden rotate-12 text-accent/20 lg:block"
        />

        {/* Forma orgânica */}

        <svg
          viewBox="0 0 400 400"
          fill="none"
          className="absolute -bottom-20 -right-24 w-80 opacity-[0.06]"
        >
          <path
            d="M20 50C180 0 350 100 280 230C210 360 40 280 110 150C180 20 350 200 390 350"
            stroke="#133E7C"
            strokeWidth="35"
            strokeLinecap="round"
          />
        </svg>
      </div>

      <div className="container-site">
        {/* ==========================================
            CABEÇALHO DA SEÇÃO
        ========================================== */}

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 25 }}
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
          className="mx-auto mb-12 max-w-4xl text-center lg:mb-16"
        >
          {/* Identificação */}

          <div className="mb-4 inline-flex items-center gap-2">
            <span className="h-0.75 w-7 rounded-full bg-secondary" />

            <span className="text-xs font-bold uppercase tracking-[0.15em] text-primary sm:text-sm">
              Muito além da sala de aula
            </span>

            <span className="h-0.75 w-7 rounded-full bg-secondary" />
          </div>

          {/* Título */}

          <h2
            id="enrollment-benefits-title"
            className="font-heading text-3xl font-bold leading-tight text-primary sm:text-4xl lg:text-5xl"
          >
            O futuro do seu filho começa com uma{" "}
            <span className="relative inline-block">
              boa escolha
              <svg
                aria-hidden="true"
                viewBox="0 0 250 15"
                fill="none"
                preserveAspectRatio="none"
                className="absolute -bottom-2 left-0 h-2.5 w-full"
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

          <p className="mx-auto mt-7 max-w-3xl text-base leading-relaxed text-muted md:text-lg">
            Escolher uma escola é escolher quem estará ao lado do seu filho
            durante uma das fases mais importantes da vida. No Instituto
            Educacional Sara Camilo, acreditamos em uma educação que acolhe,
            inspira e transforma.
          </p>
        </motion.div>

        {/* ==========================================
            GRID DE BENEFÍCIOS
        ========================================== */}

        <div className="grid items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {benefits.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.article
                key={item.title}
                initial={
                  reduceMotion
                    ? false
                    : {
                        opacity: 0,
                        y: 30,
                      }
                }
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
                  delay: reduceMotion ? 0 : (index % 3) * 0.12,
                  ease: "easeOut",
                }}
                className="group relative flex h-full flex-col overflow-hidden rounded-[28px] border border-primary/5 bg-surface/50 p-7 shadow-[0_8px_30px_rgba(19,62,124,0.03)] transition-[transform,box-shadow,border-color] duration-300 hover:border-primary/10 hover:shadow-[0_15px_40px_rgba(19,62,124,0.08)] motion-safe:hover:-translate-y-2 sm:p-8"
              >
                {/* ==========================================
                    DECORAÇÃO
                ========================================== */}

                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute -right-12 -top-12 size-40 rounded-full transition-transform duration-500 motion-safe:group-hover:scale-125 ${item.decoration}`}
                />

                {/* ==========================================
                    ÍCONE
                ========================================== */}

                <div
                  className={`relative mb-6 flex size-17 items-center justify-center rounded-2xl transition-transform duration-300 motion-safe:group-hover:-rotate-6 ${item.iconBackground}`}
                >
                  <Icon
                    size={35}
                    strokeWidth={1.7}
                    aria-hidden="true"
                    className={item.iconColor}
                  />
                </div>

                {/* ==========================================
                    TÍTULO
                ========================================== */}

                <h3 className="relative font-heading text-2xl font-bold leading-tight text-primary">
                  {item.title}
                </h3>

                {/* ==========================================
                    DESCRIÇÃO
                ========================================== */}

                <p className="relative mt-4 flex-1 text-sm leading-relaxed text-muted sm:text-base">
                  {item.description}
                </p>

                {/* ==========================================
                    LINHA DECORATIVA
                ========================================== */}

                <span
                  aria-hidden="true"
                  className={`mt-7 h-1 w-10 rounded-full transition-all duration-300 group-hover:w-16 ${item.line}`}
                />
              </motion.article>
            );
          })}
        </div>

        {/* ==========================================
            BANNER DE CONVERSÃO
        ========================================== */}

        <motion.div
          initial={
            reduceMotion
              ? false
              : {
                  opacity: 0,
                  y: 30,
                }
          }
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
          className="relative isolate mt-12 overflow-hidden rounded-4xl bg-primary px-6 py-12 text-white shadow-[0_15px_50px_rgba(19,62,124,0.15)] sm:px-10 lg:mt-16 lg:px-14 lg:py-14"
        >
          {/* ==========================================
              DECORAÇÕES DO BANNER
          ========================================== */}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
          >
            <div className="absolute -left-32 -top-40 size-100 rounded-full border-40 border-white/5" />

            <div className="absolute -bottom-48 -right-32 size-112 rounded-full border-40 border-accent/15" />

            <div className="absolute right-0 top-0 h-full w-1/2 bg-linear-to-l from-navy/50 to-transparent" />

            <div
              className="absolute bottom-8 left-[8%] size-24 opacity-15"
              style={{
                backgroundImage:
                  "radial-gradient(circle, #FFFFFF 2px, transparent 2px)",
                backgroundSize: "15px 15px",
              }}
            />

            <Sparkles
              size={65}
              strokeWidth={1}
              className="absolute right-[10%] top-8 text-secondary/40"
            />
          </div>

          <div className="relative flex flex-col items-center gap-7 text-center lg:flex-row lg:gap-9 lg:text-left">
            {/* ==========================================
                ÍCONE
            ========================================== */}

            <div className="flex size-22 shrink-0 items-center justify-center rounded-3xl border border-white/15 bg-white/10 sm:size-24">
              <GraduationCap
                size={48}
                strokeWidth={1.6}
                aria-hidden="true"
                className="text-secondary"
              />
            </div>

            {/* ==========================================
                CONTEÚDO
            ========================================== */}

            <div className="flex-1">
              <span className="mb-3 inline-block text-xs font-bold uppercase tracking-[0.15em] text-white/80">
                Matrículas 2027
              </span>

              <h3 className="font-heading text-2xl font-bold leading-tight text-white sm:text-3xl lg:text-4xl">
                Grandes histórias começam com pequenas descobertas.
              </h3>

              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base">
                Proporcione ao seu filho uma nova etapa de aprendizados,
                amizades e conquistas. Venha conhecer o Instituto Educacional
                Sara Camilo.
              </p>
            </div>

            {/* ==========================================
                BOTÃO DE CONVERSÃO
            ========================================== */}

            <div className="w-full shrink-0 sm:w-auto">
              <a
                href="#formulario-matriculas"
                className="group inline-flex min-h-15 w-full items-center justify-center gap-3 rounded-full bg-secondary px-7 py-4 text-center font-heading text-base font-semibold text-navy shadow-[0_8px_25px_rgba(255,106,0,0.25)] transition-all duration-300 hover:bg-secondary-hover hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:w-auto"
              >
                Quero saber mais
                <ArrowRight
                  size={21}
                  aria-hidden="true"
                  className="shrink-0 transition-transform motion-safe:group-hover:translate-x-1"
                />
              </a>

              <p className="mt-3 text-center text-xs text-white/70">
                Do Maternal 2 ao 5º ano
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
