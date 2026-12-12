"use client";

import Image from "next/image";

import { motion, useReducedMotion } from "motion/react";

import {
  Blocks,
  GraduationCap,
  CheckCircle2,
  ArrowRight,
  HeartHandshake,
  MessageCircle,
  Sparkles,
} from "lucide-react";

// ==========================================
// ETAPAS DE ENSINO
// ==========================================

const educationLevels = [
  {
    id: "matriculas-educacao-infantil",

    icon: Blocks,

    label: "A partir do Maternal 2",

    title: "Educação Infantil",

    subtitle: "Pequenas descobertas, grandes aprendizados.",

    description:
      "Uma fase especial, marcada por descobertas, novas experiências e pelo desenvolvimento das primeiras habilidades. Um ambiente acolhedor para aprender, brincar, criar e crescer.",

    image: "/images/matriculas/educacao-infantil.webp",

    imageAlt:
      "Crianças realizando atividades educativas e brincadeiras na Educação Infantil",

    benefits: [
      "Aprendizagem através do brincar",
      "Desenvolvimento da autonomia",
      "Estímulo à criatividade e à curiosidade",
      "Socialização e desenvolvimento emocional",
      "Acolhimento e adaptação escolar",
    ],

    iconColor: "text-secondary",

    iconBackground: "bg-secondary/10",

    labelColor: "text-secondary",

    checkColor: "text-secondary",

    buttonClass: "bg-secondary text-navy hover:bg-secondary-hover",

    decoration: "bg-secondary/10",
  },

  {
    id: "matriculas-ensino-fundamental",

    icon: GraduationCap,

    label: "Do 1º ao 5º ano",

    title: "Ensino Fundamental I",

    subtitle: "Conhecimento para transformar o futuro.",

    description:
      "Uma etapa de novas responsabilidades e grandes conquistas, que fortalece a aprendizagem, amplia conhecimentos e incentiva o desenvolvimento intelectual, social e emocional.",

    image: "/images/matriculas/ensino-fundamental.webp",

    imageAlt:
      "Alunos do Ensino Fundamental realizando atividades escolares em sala de aula",

    benefits: [
      "Alfabetização e letramento",
      "Desenvolvimento do raciocínio lógico",
      "Estímulo ao pensamento crítico",
      "Incentivo à autonomia nos estudos",
      "Formação de valores e responsabilidade",
    ],

    iconColor: "text-primary",

    iconBackground: "bg-accent/15",

    labelColor: "text-primary",

    checkColor: "text-primary",

    buttonClass: "bg-primary text-white hover:bg-navy",

    decoration: "bg-accent/10",
  },
];

// ==========================================
// COMPONENTE ENROLLMENT LEVELS
// ==========================================

export default function EnrollmentLevels() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="etapas-de-ensino"
      aria-labelledby="enrollment-levels-title"
      className="relative isolate overflow-hidden bg-surface py-20 md:py-24 lg:py-28"
    >
      {/* ==========================================
          ELEMENTOS DECORATIVOS
      ========================================== */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        {/* Círculo esquerdo */}

        <div className="absolute -left-48 top-20 size-100 rounded-full border-40 border-primary/5" />

        {/* Círculo direito */}

        <div className="absolute -bottom-48 -right-48 size-125 rounded-full border-50 border-secondary/10" />

        {/* Textura pontilhada */}

        <div
          className="absolute right-[6%] top-12 size-32 opacity-20"
          style={{
            backgroundImage:
              "radial-gradient(circle, #00B2E3 2px, transparent 2px)",
            backgroundSize: "16px 16px",
          }}
        />

        {/* Forma orgânica */}

        <svg
          viewBox="0 0 400 400"
          fill="none"
          className="absolute -bottom-24 -left-24 w-80 opacity-10"
        >
          <path
            d="M20 50C180 0 350 100 280 230C210 360 40 280 110 150C180 20 350 200 390 350"
            stroke="#133E7C"
            strokeWidth="30"
            strokeLinecap="round"
          />
        </svg>

        <Sparkles
          size={80}
          strokeWidth={1}
          className="absolute left-[8%] top-[15%] hidden text-secondary/20 lg:block"
        />
      </div>

      <div className="container-site">
        {/* ==========================================
            CABEÇALHO DA SEÇÃO
        ========================================== */}

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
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
          className="mx-auto mb-12 max-w-3xl text-center lg:mb-16"
        >
          {/* Identificação */}

          <div className="mb-4 inline-flex items-center gap-2">
            <span className="h-0.75 w-7 rounded-full bg-secondary" />

            <span className="text-xs font-bold uppercase tracking-[0.15em] text-primary sm:text-sm">
              Etapas de ensino — 2027
            </span>

            <span className="h-0.75 w-7 rounded-full bg-secondary" />
          </div>

          {/* Título */}

          <h2
            id="enrollment-levels-title"
            className="font-heading text-3xl font-bold leading-tight text-primary sm:text-4xl lg:text-5xl"
          >
            Uma educação para cada{" "}
            <span className="relative inline-block">
              fase da infância
              <svg
                aria-hidden="true"
                viewBox="0 0 350 15"
                fill="none"
                preserveAspectRatio="none"
                className="absolute -bottom-2 left-0 h-2.5 w-full"
              >
                <path
                  d="M3 10C90 0 260 0 347 10"
                  stroke="#FF6A00"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h2>

          {/* Descrição */}

          <p className="mx-auto mt-7 max-w-2xl text-base leading-relaxed text-muted md:text-lg">
            Do primeiro contato com a escola às grandes conquistas do Ensino
            Fundamental, acompanhamos cada etapa do desenvolvimento do seu filho
            com dedicação, carinho e compromisso com a educação.
          </p>
        </motion.div>

        {/* ==========================================
            GRID DAS ETAPAS DE ENSINO
        ========================================== */}

        <div className="grid items-stretch gap-8 lg:grid-cols-2 lg:gap-10">
          {educationLevels.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.article
                id={item.id}
                key={item.id}
                initial={
                  reduceMotion
                    ? false
                    : {
                        opacity: 0,
                        y: 35,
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
                  duration: reduceMotion ? 0 : 0.6,
                  delay: reduceMotion ? 0 : index * 0.15,
                  ease: "easeOut",
                }}
                className="group relative flex h-full flex-col overflow-hidden rounded-4xl border border-primary/5 bg-white shadow-[0_10px_40px_rgba(19,62,124,0.07)] transition-shadow duration-300 hover:shadow-[0_15px_50px_rgba(19,62,124,0.12)]"
              >
                {/* ==========================================
                    IMAGEM
                ========================================== */}

                <div className="relative aspect-16/10 overflow-hidden bg-primary/5">
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    sizes="(max-width: 1023px) 100vw, 50vw"
                    className="object-cover object-center transition-transform duration-700 motion-safe:group-hover:scale-105"
                  />

                  {/* Gradiente */}

                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-linear-to-t from-navy/40 via-transparent to-transparent"
                  />

                  {/* Identificação sobre a imagem */}

                  <div className="absolute bottom-5 left-5 rounded-full bg-white px-4 py-2 shadow-lg sm:bottom-6 sm:left-6">
                    <span className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary">
                      <span className="size-2 rounded-full bg-secondary" />
                      Matrículas 2027
                    </span>
                  </div>
                </div>

                {/* ==========================================
                    CONTEÚDO DO CARD
                ========================================== */}

                <div className="relative flex flex-1 flex-col p-6 sm:p-8 lg:p-9">
                  {/* Decoração */}

                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute -right-12 -top-8 size-40 rounded-full ${item.decoration}`}
                  />

                  {/* Ícone */}

                  <div
                    className={`relative mb-5 flex size-16 items-center justify-center rounded-2xl ${item.iconBackground} ${item.iconColor}`}
                  >
                    <Icon size={34} strokeWidth={1.8} aria-hidden="true" />
                  </div>

                  {/* Identificação da etapa */}

                  <span
                    className={`relative mb-3 text-xs font-bold uppercase tracking-[0.12em] ${item.labelColor}`}
                  >
                    {item.label}
                  </span>

                  {/* Título */}

                  <h3 className="relative font-heading text-3xl font-bold leading-tight text-primary sm:text-4xl">
                    {item.title}
                  </h3>

                  {/* Subtítulo */}

                  <p className="mt-3 font-heading text-lg font-semibold leading-snug text-primary">
                    {item.subtitle}
                  </p>

                  {/* Descrição */}

                  <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
                    {item.description}
                  </p>

                  {/* Divisor */}

                  <div
                    aria-hidden="true"
                    className="my-7 h-px w-full bg-primary/10"
                  />

                  {/* ==========================================
                      BENEFÍCIOS PEDAGÓGICOS
                  ========================================== */}

                  <div className="flex-1">
                    <h4 className="mb-5 text-sm font-bold uppercase tracking-wider text-primary">
                      Aprendizado e desenvolvimento
                    </h4>

                    <ul className="space-y-4">
                      {item.benefits.map(benefit => (
                        <li key={benefit} className="flex items-start gap-3">
                          <CheckCircle2
                            size={21}
                            strokeWidth={2}
                            aria-hidden="true"
                            className={`mt-0.5 shrink-0 ${item.checkColor}`}
                          />

                          <span className="text-sm font-medium leading-relaxed text-muted sm:text-base">
                            {benefit}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* ==========================================
                      BOTÃO DE MATRÍCULA
                  ========================================== */}

                  <a
                    href="#formulario-matriculas"
                    aria-label={`Solicitar informações sobre matrículas 2027 para ${item.title}`}
                    className={`group/button mt-9 inline-flex min-h-14 w-full items-center justify-center gap-3 rounded-full px-6 py-4 text-center font-heading text-base font-semibold shadow-md transition-all duration-300 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary ${item.buttonClass}`}
                  >
                    Quero matricular meu filho
                    <ArrowRight
                      size={20}
                      aria-hidden="true"
                      className="shrink-0 transition-transform motion-safe:group-hover/button:translate-x-1"
                    />
                  </a>

                  <p className="mt-4 text-center text-xs text-muted">
                    Consulte a disponibilidade de vagas para 2027.
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* ==========================================
            BANNER DE ORIENTAÇÃO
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
          className="relative mt-10 overflow-hidden rounded-[28px] border border-primary/5 bg-white p-6 shadow-sm sm:p-8 lg:mt-12 lg:p-10"
        >
          {/* Decoração */}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 size-48 rounded-full bg-accent/10"
          />

          <div className="relative flex flex-col items-center gap-6 text-center lg:flex-row lg:text-left">
            {/* Ícone */}

            <div className="flex size-18 shrink-0 items-center justify-center rounded-3xl bg-accent/15 text-primary sm:size-20">
              <HeartHandshake size={40} strokeWidth={1.7} aria-hidden="true" />
            </div>

            {/* Texto */}

            <div className="flex-1">
              <h3 className="font-heading text-2xl font-bold leading-tight text-primary sm:text-3xl">
                Não sabe qual é a turma ideal para seu filho?
              </h3>

              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
                Nossa equipe está preparada para orientar sua família,
                esclarecer dúvidas e ajudar na escolha da etapa de ensino
                adequada para o ano letivo de 2027.
              </p>
            </div>

            {/* Botão */}

            <a
              href="#formulario-matriculas"
              className="group inline-flex min-h-14 w-full shrink-0 items-center justify-center gap-3 rounded-full bg-primary px-7 py-4 font-heading text-base font-semibold text-white transition-colors hover:bg-navy focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary sm:w-auto"
            >
              <MessageCircle size={21} aria-hidden="true" />
              Converse com nossa equipe
              <ArrowRight
                size={19}
                aria-hidden="true"
                className="shrink-0 transition-transform motion-safe:group-hover:translate-x-1"
              />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
