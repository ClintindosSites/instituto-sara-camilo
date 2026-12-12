"use client";

import Image from "next/image";
import Link from "next/link";

import { motion, useReducedMotion } from "motion/react";

import { ArrowRight, GraduationCap, Users, BookOpen } from "lucide-react";

// ==========================================
// DIFERENCIAIS INSTITUCIONAIS
// ==========================================

const values = [
  {
    icon: GraduationCap,
    title: "Formação com valores",
    color: "text-secondary",
  },
  {
    icon: Users,
    title: "Ambiente acolhedor",
    color: "text-primary",
  },
  {
    icon: BookOpen,
    title: "Aprendizado significativo",
    color: "text-secondary",
  },
];

// ==========================================
// MEDALHA COMEMORATIVA
// ==========================================

function AnniversaryBadge() {
  return (
    <svg
      viewBox="0 0 220 260"
      role="img"
      aria-label="30 anos de história"
      className="h-auto w-full drop-shadow-xl"
    >
      <defs>
        <linearGradient
          id="about-medal-gradient"
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%"
        >
          <stop offset="0%" stopColor="#FFC107" />
          <stop offset="100%" stopColor="#FF9800" />
        </linearGradient>
      </defs>

      {/* Fitas inferiores */}

      <path d="M65 155L35 238L75 225L98 255L125 170Z" fill="#133E7C" />

      <path d="M145 155L185 238L145 225L122 255L95 170Z" fill="#041640" />

      {/* Contorno ondulado da medalha */}

      <path
        d={
          Array.from({ length: 96 }, (_, index) => {
            const angle = (index / 96) * Math.PI * 2 - Math.PI / 2;

            const radius = 94 + Math.cos(angle * 16) * 4;

            const x = 110 + Math.cos(angle) * radius;
            const y = 105 + Math.sin(angle) * radius;

            return `${index === 0 ? "M" : "L"}${x.toFixed(2)},${y.toFixed(2)}`;
          }).join(" ") + " Z"
        }
        fill="url(#about-medal-gradient)"
      />

      {/* Círculo interno */}

      <circle
        cx="110"
        cy="105"
        r="82"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="1.8"
        opacity="0.85"
      />

      {/* Ramos decorativos */}

      <g fill="#133E7C">
        {Array.from({ length: 7 }, (_, index) => (
          <g key={index}>
            <ellipse
              cx={38 + index * 1.2}
              cy={88 + index * 8}
              rx="3"
              ry="6"
              transform={`rotate(-35 ${38 + index * 1.2} ${88 + index * 8})`}
            />

            <ellipse
              cx={182 - index * 1.2}
              cy={88 + index * 8}
              rx="3"
              ry="6"
              transform={`rotate(35 ${182 - index * 1.2} ${88 + index * 8})`}
            />
          </g>
        ))}
      </g>

      {/* Texto comemorativo */}

      <g fill="#041640" textAnchor="middle" className="font-heading">
        <text x="110" y="112" fontSize="78" fontWeight="700">
          30
        </text>

        <text x="110" y="144" fontSize="29" fontWeight="700">
          ANOS
        </text>

        <text x="110" y="166" fontSize="17" fontWeight="600">
          de história
        </text>
      </g>
    </svg>
  );
}

// ==========================================
// COMPONENTE ABOUT
// ==========================================

export default function About() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="sobre-nos"
      aria-labelledby="about-title"
      className="relative isolate overflow-hidden bg-white py-16 md:py-24 lg:py-28"
    >
      {/* ==========================================
          BACKGROUND DECORATIVO
      ========================================== */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        {/* Forma azul inferior esquerda */}

        <svg
          viewBox="0 0 700 600"
          className="absolute -bottom-24 -left-32 hidden w-162.5 lg:block xl:w-195"
        >
          <path
            d="M0 160C180 80 340 120 480 260C620 400 580 530 400 600H0Z"
            fill="#133E7C"
          />
        </svg>

        {/* Traço orgânico superior */}

        <svg
          viewBox="0 0 400 400"
          fill="none"
          className="absolute -left-40 -top-44 hidden w-105 lg:block"
        >
          <path
            d="M10 320C80 100 300 0 350 120C400 240 180 320 110 220"
            stroke="#FF6A00"
            strokeWidth="38"
            strokeLinecap="round"
          />
        </svg>

        {/* Textura discreta */}

        <div
          className="absolute right-0 top-12 h-40 w-40 opacity-[0.07]"
          style={{
            backgroundImage:
              "radial-gradient(circle, #133E7C 1.5px, transparent 1.5px)",
            backgroundSize: "15px 15px",
          }}
        />
      </div>

      <div className="container-site">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-14 xl:gap-20">
          {/* ==========================================
              COMPOSIÇÃO VISUAL
          ========================================== */}

          <motion.div
            initial={{
              opacity: reduceMotion ? 1 : 0,
              x: reduceMotion ? 0 : -35,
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
            className="relative mx-auto w-full max-w-170"
          >
            <div className="relative aspect-[1/1.12] w-full">
              {/* ==========================================
                  FORMAS DECORATIVAS
              ========================================== */}

              {/* Fundo azul */}

              <div
                aria-hidden="true"
                className="absolute bottom-[2%] left-0 h-[48%] w-[78%] rounded-[45%_55%_65%_35%/50%_40%_60%_50%] bg-primary lg:hidden"
              />

              {/* Traço laranja atrás da fachada */}

              <svg
                aria-hidden="true"
                viewBox="0 0 600 650"
                fill="none"
                className="absolute inset-0 h-full w-full"
              >
                <path
                  d="M-20 100C150 -70 340 -30 240 150C140 330 -40 230 80 420C200 600 510 350 590 540C620 610 570 660 500 680"
                  stroke="#FF6A00"
                  strokeWidth="42"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>

              {/* ==========================================
                  FOTOGRAFIA PRINCIPAL — FACHADA
              ========================================== */}

              <div
                className="absolute left-[2%] top-[2%] z-10 h-[67%] w-[94%] overflow-hidden bg-surface shadow-lg"
                style={{
                  borderRadius: "56% 44% 40% 60% / 35% 38% 62% 65%",
                }}
              >
                <Image
                  src="/images/about/fachada-escola.webp"
                  alt="Representação ilustrativa da fachada do Instituto Educacional Sara Camilo"
                  fill
                  sizes="(max-width: 1023px) 90vw, 620px"
                  className="object-cover object-center"
                />
              </div>

              {/* ==========================================
                  TRAÇO LARANJA INTERMEDIÁRIO
              ========================================== */}

              <svg
                aria-hidden="true"
                viewBox="0 0 600 650"
                fill="none"
                className="pointer-events-none absolute inset-0 z-20 h-full w-full"
              >
                <path
                  d="M300 490C310 360 450 370 510 460C570 550 640 560 610 660"
                  stroke="#FF6A00"
                  strokeWidth="32"
                  strokeLinecap="round"
                />
              </svg>

              {/* ==========================================
                  FOTO SECUNDÁRIA — PROFESSORA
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
                viewport={{ once: true }}
                transition={{
                  duration: reduceMotion ? 0 : 0.6,
                  delay: reduceMotion ? 0 : 0.2,
                }}
                className="absolute bottom-[9%] left-[3%] z-30 h-[40%] w-[52%]"
              >
                <div className="relative h-full w-full -rotate-8 overflow-hidden rounded-[22px] border-[5px] border-white bg-surface shadow-[0_15px_35px_rgba(0,0,0,0.2)] transition-transform duration-500 hover:rotate-0 sm:rounded-[30px] sm:border-[7px] motion-reduce:transition-none">
                  <Image
                    src="/images/about/sobre-escola.webp"
                    alt="Cena ilustrativa de uma professora auxiliando um aluno durante uma atividade escolar"
                    fill
                    sizes="(max-width: 1023px) 50vw, 340px"
                    className="object-cover object-center"
                  />
                </div>
              </motion.div>

              {/* ==========================================
                  TERCEIRA FOTO — AMIZADE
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
                viewport={{ once: true }}
                transition={{
                  duration: reduceMotion ? 0 : 0.6,
                  delay: reduceMotion ? 0 : 0.35,
                }}
                className="absolute bottom-[1%] right-[1%] z-40 h-[33%] w-[55%]"
              >
                <div className="relative h-full w-full rotate-6 overflow-hidden rounded-[20px] border-[5px] border-white bg-surface shadow-[0_15px_35px_rgba(0,0,0,0.2)] transition-transform duration-500 hover:rotate-0 sm:rounded-[28px] sm:border-[7px] motion-reduce:transition-none">
                  <Image
                    src="/images/about/amizade-alunos.webp"
                    alt="Cena ilustrativa de amizade entre três crianças uniformizadas"
                    fill
                    sizes="(max-width: 1023px) 55vw, 370px"
                    className="object-cover object-center"
                  />
                </div>
              </motion.div>

              {/* ==========================================
                  MEDALHA DE 30 ANOS
              ========================================== */}

              <motion.div
                initial={{
                  opacity: reduceMotion ? 1 : 0,
                  scale: reduceMotion ? 1 : 0.7,
                }}
                whileInView={{
                  opacity: 1,
                  scale: 1,
                }}
                viewport={{ once: true }}
                transition={{
                  duration: reduceMotion ? 0 : 0.6,
                  delay: reduceMotion ? 0 : 0.45,
                }}
                className="absolute right-[1%] top-[39%] z-50 w-[34%] max-w-55"
              >
                <AnniversaryBadge />
              </motion.div>
            </div>
          </motion.div>

          {/* ==========================================
              CONTEÚDO INSTITUCIONAL
          ========================================== */}

          <motion.div
            initial={{
              opacity: reduceMotion ? 1 : 0,
              x: reduceMotion ? 0 : 30,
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
            className="relative text-center lg:text-left"
          >
            {/* Identificação da seção */}

            <div className="mb-6 inline-flex items-center gap-3">
              <span
                aria-hidden="true"
                className="h-1 w-8 rounded-full bg-secondary"
              />

              <span className="rounded-full bg-surface px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-primary sm:text-sm">
                Sobre nós
              </span>
            </div>

            {/* ==========================================
                TÍTULO
            ========================================== */}

            <h2
              id="about-title"
              className="font-heading text-[clamp(2.3rem,4.2vw,4rem)] font-bold leading-[1.08] tracking-tight text-primary"
            >
              Instituto Educacional
              <br className="hidden sm:block" /> Sara Camilo
            </h2>

            {/* Subtítulo */}

            <p className="mt-4 font-heading text-xl font-semibold leading-snug text-secondary sm:text-2xl xl:text-[28px]">
              Tradição, acolhimento e educação de qualidade.
            </p>

            {/* ==========================================
                APRESENTAÇÃO INSTITUCIONAL
            ========================================== */}

            <div className="mt-7 space-y-5 text-base leading-relaxed text-muted md:text-lg">
              <p>
                Há 30 anos, o{" "}
                <strong className="font-semibold text-primary">
                  Instituto Educacional Sara Camilo (IESC)
                </strong>{" "}
                se dedica à formação de crianças, unindo aprendizado, valores,
                respeito e cidadania em um ambiente acolhedor.
              </p>

              <p>
                Atendemos do{" "}
                <strong className="font-semibold text-primary">
                  Maternal 2 ao 5º ano do Ensino Fundamental
                </strong>
                , proporcionando experiências significativas que contribuem para
                o desenvolvimento integral de cada aluno.
              </p>
            </div>

            {/* ==========================================
                DIFERENCIAIS INSTITUCIONAIS
            ========================================== */}

            <div className="mt-9 grid grid-cols-3 divide-x divide-primary/10 sm:mt-11">
              {values.map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.title}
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
                      duration: reduceMotion ? 0 : 0.4,
                      delay: reduceMotion ? 0 : index * 0.1,
                    }}
                    className="group flex flex-col items-center px-2 text-center sm:px-4"
                  >
                    {/* Ícone */}

                    <div className="mb-3 flex h-14 w-16 items-center justify-center rounded-2xl bg-surface transition-transform duration-300 group-hover:-translate-y-1 sm:h-20 sm:w-24 motion-reduce:group-hover:translate-y-0">
                      <Icon
                        aria-hidden="true"
                        strokeWidth={1.8}
                        className={`size-8 sm:size-11 ${item.color}`}
                      />
                    </div>

                    {/* Título */}

                    <h3 className="max-w-40 font-heading text-sm font-semibold leading-tight text-primary sm:text-lg xl:text-xl">
                      {item.title}
                    </h3>
                  </motion.div>
                );
              })}
            </div>

            {/* ==========================================
                CTA PRINCIPAL
            ========================================== */}

            <div className="mt-10 sm:mt-12">
              <Link
                href="/sobre-nos"
                className="group inline-flex min-h-14 w-full items-center justify-center gap-4 rounded-full bg-secondary px-7 py-4 font-heading text-lg font-semibold text-navy shadow-[0_8px_25px_rgba(255,106,0,0.2)] transition-all duration-300 hover:-translate-y-1 hover:bg-secondary-hover hover:shadow-xl sm:w-auto sm:px-10 sm:text-xl motion-reduce:hover:translate-y-0"
              >
                Conheça nossa história
                <ArrowRight
                  size={25}
                  className="shrink-0 transition-transform duration-300 group-hover:translate-x-2 motion-reduce:transition-none"
                />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
