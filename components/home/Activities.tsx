"use client";

import Image from "next/image";
import Link from "next/link";

import { motion, useReducedMotion } from "motion/react";

import {
  ArrowRight,
  FlaskConical,
  Palette,
  Trophy,
  PartyPopper,
  Sparkles,
  Star,
  CalendarDays,
} from "lucide-react";

// ==========================================
// ATIVIDADES ESCOLARES
// ==========================================

const activities = [
  {
    id: "projetos-pedagogicos",
    icon: FlaskConical,
    title: "Projetos pedagógicos",
    description:
      "Descobertas, experiências e novos conhecimentos que despertam a curiosidade e o prazer em aprender.",
    image: "/images/activities/projetos-pedagogicos.webp",
    alt: "Ilustração de crianças participando de projetos pedagógicos",
    label: "Descobrir",
    color: "bg-secondary",
  },
  {
    id: "arte-e-cultura",
    icon: Palette,
    title: "Arte e cultura",
    description:
      "Experiências que estimulam a criatividade, a expressão, a imaginação e a valorização da diversidade.",
    image: "/images/activities/arte-e-cultura.webp",
    alt: "Ilustração de crianças realizando atividades artísticas",
    label: "Criar",
    color: "bg-accent",
  },
  {
    id: "esporte-e-recreacao",
    icon: Trophy,
    title: "Esporte e recreação",
    description:
      "Momentos de movimento, diversão e convivência que incentivam a cooperação e o desenvolvimento infantil.",
    image: "/images/activities/esporte-e-recreacao.webp",
    alt: "Ilustração de crianças participando de atividades recreativas",
    label: "Brincar",
    color: "bg-accent",
  },
  {
    id: "eventos-escolares",
    icon: PartyPopper,
    title: "Eventos e experiências",
    description:
      "Momentos especiais que fortalecem os vínculos, aproximam as famílias e constroem memórias para toda a vida.",
    image: "/images/activities/eventos-escolares.webp",
    alt: "Ilustração de crianças participando de eventos escolares",
    label: "Celebrar",
    color: "bg-secondary",
  },
];

// ==========================================
// COMPONENTE ACTIVITIES
// ==========================================

export default function Activities() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="atividades"
      aria-labelledby="activities-title"
      className="relative isolate overflow-hidden bg-surface py-16 md:py-24 lg:py-28"
    >
      {/* ==========================================
          ELEMENTOS DECORATIVOS
      ========================================== */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        {/* Forma orgânica superior */}

        <svg
          viewBox="0 0 500 400"
          fill="none"
          className="absolute -right-52 -top-56 w-137.5"
        >
          <path
            d="M0 320C100 80 420 -30 440 150C460 330 160 350 190 170"
            stroke="#FF6A00"
            strokeWidth="40"
            strokeLinecap="round"
          />
        </svg>

        {/* Forma orgânica inferior */}

        <svg
          viewBox="0 0 500 400"
          fill="none"
          className="absolute -bottom-52 -left-40 w-125 opacity-15"
        >
          <path
            d="M0 200C120 0 380 30 350 210C320 390 80 350 150 150"
            stroke="#133E7C"
            strokeWidth="40"
            strokeLinecap="round"
          />
        </svg>

        {/* Círculos */}

        <div className="absolute -left-48 top-[30%] size-100 rounded-full bg-accent/10" />

        <div className="absolute -bottom-40 -right-32 size-100 rounded-full border-40 border-primary/5" />

        {/* Textura pontilhada */}

        <div
          className="absolute left-[5%] top-[10%] h-32 w-32 opacity-20"
          style={{
            backgroundImage:
              "radial-gradient(circle, #00B2E3 2px, transparent 2px)",
            backgroundSize: "16px 16px",
          }}
        />

        <Sparkles
          size={60}
          strokeWidth={1.5}
          className="absolute left-[9%] top-[20%] hidden text-secondary/50 lg:block"
        />

        <Star
          size={50}
          strokeWidth={1.5}
          className="absolute right-[10%] top-[16%] hidden rotate-12 text-primary/25 lg:block"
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
            <span className="h-1 w-7 rounded-full bg-secondary" />

            <span className="rounded-full bg-white px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-primary shadow-sm sm:text-sm">
              Muito além da sala de aula
            </span>

            <span className="h-1 w-7 rounded-full bg-secondary" />
          </div>

          {/* Título */}

          <h2
            id="activities-title"
            className="font-heading text-[clamp(2.3rem,5vw,4rem)] font-bold leading-[1.12] tracking-tight text-primary"
          >
            Experiências que ensinam,
            <span className="relative mt-1 inline-block text-secondary">
              momentos que transformam!
              <svg
                aria-hidden="true"
                viewBox="0 0 600 20"
                preserveAspectRatio="none"
                fill="none"
                className="absolute -bottom-2 left-0 h-3 w-full"
              >
                <path
                  d="M5 14C150 0 450 0 595 14"
                  stroke="#00B2E3"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h2>

          {/* Descrição */}

          <p className="mx-auto mt-7 max-w-3xl text-base leading-relaxed text-muted md:text-lg">
            Cada experiência é uma oportunidade de aprender, desenvolver
            talentos, construir amizades e descobrir novas possibilidades. Uma
            infância repleta de conhecimento e boas memórias.
          </p>
        </motion.div>

        {/* ==========================================
            GRID DE ATIVIDADES
        ========================================== */}

        <div className="grid gap-6 md:grid-cols-2 lg:gap-8">
          {activities.map((activity, index) => {
            const Icon = activity.icon;

            return (
              <motion.article
                key={activity.id}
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
                  duration: reduceMotion ? 0 : 0.6,
                  delay: reduceMotion ? 0 : (index % 2) * 0.15,
                  ease: "easeOut",
                }}
                className="group relative isolate flex min-h-95 flex-col justify-end overflow-hidden rounded-[30px] border-[5px] border-white bg-primary shadow-[0_12px_35px_rgba(19,62,124,0.15)] sm:min-h-105 lg:min-h-115 lg:rounded-[36px]"
              >
                {/* ==========================================
                    FOTOGRAFIA
                ========================================== */}

                <Image
                  src={activity.image}
                  alt={activity.alt}
                  fill
                  sizes="(max-width: 767px) 100vw, 50vw"
                  className="absolute -z-20 object-cover object-center transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none"
                />

                {/* Overlay para leitura */}

                <div
                  aria-hidden="true"
                  className="absolute inset-0 -z-10 bg-linear-to-t from-black/95 via-black/40 to-transparent"
                />

                {/* ==========================================
                    ETIQUETA SUPERIOR
                ========================================== */}

                <div className="absolute left-5 top-5 sm:left-7 sm:top-7">
                  <span
                    className={`inline-flex items-center gap-2 rounded-full ${activity.color} px-5 py-2.5 font-heading text-sm font-bold uppercase tracking-wider text-navy shadow-lg`}
                  >
                    <Sparkles size={17} aria-hidden="true" />

                    {activity.label}
                  </span>
                </div>

                {/* ==========================================
                    CONTEÚDO DO CARD
                ========================================== */}

                <div className="relative p-6 text-white sm:p-8 lg:p-9">
                  {/* Ícone */}

                  <div
                    className={`mb-5 flex size-16 items-center justify-center rounded-[20px] ${activity.color} text-navy shadow-lg transition-transform duration-300 group-hover:-rotate-6 motion-reduce:group-hover:rotate-0`}
                  >
                    <Icon size={32} strokeWidth={1.8} aria-hidden="true" />
                  </div>

                  {/* Título */}

                  <h3 className="font-heading text-3xl font-bold leading-tight sm:text-4xl">
                    {activity.title}
                  </h3>

                  {/* Descrição */}

                  <p className="mt-3 max-w-lg text-sm leading-relaxed text-white/90 sm:text-base">
                    {activity.description}
                  </p>

                  {/* Linha decorativa */}

                  <span
                    aria-hidden="true"
                    className={`mt-6 block h-1.5 w-12 rounded-full ${activity.color} transition-all duration-500 group-hover:w-24`}
                  />
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* ==========================================
            CTA — MATRÍCULAS 2027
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
          viewport={{ once: true }}
          transition={{
            duration: reduceMotion ? 0 : 0.6,
          }}
          className="relative isolate mx-auto mt-14 max-w-4xl text-center md:mt-20"
        >
          {/* Identificação */}

          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/10 bg-white px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-primary shadow-sm sm:text-sm">
            <CalendarDays
              size={19}
              className="text-secondary"
              aria-hidden="true"
            />
            Matrículas abertas 2027
          </div>

          {/* Título */}

          <h3 className="font-heading text-[clamp(1.9rem,4vw,3rem)] font-bold leading-tight text-primary">
            Que tal fazer parte dessa{" "}
            <span className="text-secondary">história?</span>
          </h3>

          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted md:text-lg">
            Proporcione ao seu filho novas descobertas, aprendizados e
            experiências. Venha fazer parte da família IESC no ano letivo de
            2027.
          </p>

          {/* Botões */}

          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/matriculas"
              className="group inline-flex min-h-16 w-full items-center justify-center gap-3 rounded-full bg-secondary px-8 py-4 font-heading text-lg font-semibold text-navy shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-secondary-hover sm:w-auto motion-reduce:hover:translate-y-0"
            >
              Quero matricular meu filho
              <ArrowRight
                size={23}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
              />
            </Link>

            <Link
              href="/matriculas#agendar-visita"
              className="inline-flex min-h-16 w-full items-center justify-center gap-3 rounded-full border-2 border-primary px-8 py-4 font-heading text-lg font-semibold text-primary transition-colors duration-300 hover:bg-primary hover:text-white sm:w-auto"
            >
              <CalendarDays size={22} aria-hidden="true" />
              Agendar uma visita
            </Link>
          </div>

          <p className="mt-5 text-sm font-medium text-primary/80">
            Do Maternal 2 ao 5º ano do Ensino Fundamental.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
