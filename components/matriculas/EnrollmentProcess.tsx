"use client";

import { motion, useReducedMotion } from "motion/react";

import {
  MessageCircle,
  School,
  ClipboardList,
  GraduationCap,
  ArrowRight,
  CalendarDays,
  HeartHandshake,
  Sparkles,
} from "lucide-react";

// ==========================================
// ETAPAS DO PROCESSO DE MATRÍCULA
// ==========================================

const steps = [
  {
    number: "01",

    icon: MessageCircle,

    title: "Entre em contato",

    description:
      "Preencha nosso formulário e converse diretamente com a secretaria pelo WhatsApp. Nossa equipe está pronta para esclarecer suas primeiras dúvidas.",

    color: "text-secondary",

    background: "bg-secondary/10",

    numberClass: "bg-secondary text-navy",

    line: "bg-secondary",
  },

  {
    number: "02",

    icon: School,

    title: "Conheça nossa escola",

    description:
      "Agende uma visita ao Instituto Educacional Sara Camilo, conheça nossos espaços e descubra nossa proposta pedagógica.",

    color: "text-primary",

    background: "bg-accent/15",

    numberClass: "bg-primary text-white",

    line: "bg-accent",
  },

  {
    number: "03",

    icon: ClipboardList,

    title: "Receba as orientações",

    description:
      "Nossa secretaria irá orientar sua família sobre valores, disponibilidade de vagas, etapas de ensino e documentação necessária.",

    color: "text-secondary",

    background: "bg-secondary/10",

    numberClass: "bg-secondary text-navy",

    line: "bg-secondary",
  },

  {
    number: "04",

    icon: GraduationCap,

    title: "Realize a matrícula",

    description:
      "Após receber todas as orientações, conclua o processo junto à secretaria e prepare seu filho para uma nova jornada de aprendizagem em 2027.",

    color: "text-primary",

    background: "bg-accent/15",

    numberClass: "bg-primary text-white",

    line: "bg-accent",
  },
];

// ==========================================
// COMPONENTE ENROLLMENT PROCESS
// ==========================================

export default function EnrollmentProcess() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="como-se-matricular"
      aria-labelledby="enrollment-process-title"
      className="relative isolate overflow-hidden bg-surface py-20 md:py-24 lg:py-28"
    >
      {/* ==========================================
          ELEMENTOS DECORATIVOS
      ========================================== */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        {/* Círculo superior esquerdo */}

        <div className="absolute -left-48 -top-48 size-112 rounded-full border-40 border-primary/5" />

        {/* Círculo inferior direito */}

        <div className="absolute -bottom-56 -right-48 size-125 rounded-full border-50 border-secondary/10" />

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
          className="absolute -bottom-28 -left-24 w-80 opacity-[0.07]"
        >
          <path
            d="M20 50C180 0 350 100 280 230C210 360 40 280 110 150C180 20 350 200 390 350"
            stroke="#133E7C"
            strokeWidth="30"
            strokeLinecap="round"
          />
        </svg>

        <Sparkles
          size={75}
          strokeWidth={1}
          className="absolute left-[8%] top-24 hidden text-secondary/25 lg:block"
        />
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
          className="mx-auto mb-14 max-w-3xl text-center lg:mb-20"
        >
          {/* Identificação */}

          <div className="mb-4 inline-flex items-center gap-2">
            <span className="h-0.75 w-7 rounded-full bg-secondary" />

            <span className="text-xs font-bold uppercase tracking-[0.15em] text-primary sm:text-sm">
              Seu primeiro passo para 2027
            </span>

            <span className="h-0.75 w-7 rounded-full bg-secondary" />
          </div>

          {/* Título */}

          <h2
            id="enrollment-process-title"
            className="font-heading text-3xl font-bold leading-tight text-primary sm:text-4xl lg:text-5xl"
          >
            Como{" "}
            <span className="relative inline-block">
              matricular seu filho?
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
            Uma nova história começa com o primeiro passo. Conheça as etapas
            para iniciar o processo de matrícula do seu filho para o ano letivo
            de 2027.
          </p>
        </motion.div>

        {/* ==========================================
            ETAPAS DO PROCESSO
        ========================================== */}

        <div className="relative">
          {/* Linha de conexão — Desktop */}

          <div
            aria-hidden="true"
            className="absolute left-[12.5%] right-[12.5%] top-11 hidden border-t-2 border-dashed border-primary/20 lg:block"
          />

          {/* Grid de etapas */}

          <ol className="relative grid items-stretch gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {steps.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.li
                  key={item.number}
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
                    delay: reduceMotion ? 0 : index * 0.12,
                    ease: "easeOut",
                  }}
                  className="group relative flex h-full flex-col items-center"
                >
                  {/* ==========================================
                      NÚMERO DA ETAPA
                  ========================================== */}

                  <div
                    aria-hidden="true"
                    className={`relative z-10 mb-6 flex size-22 items-center justify-center rounded-full border-8 border-surface font-heading text-2xl font-bold shadow-sm ${item.numberClass}`}
                  >
                    {item.number}
                  </div>

                  {/* ==========================================
                      CARD DA ETAPA
                  ========================================== */}

                  <article className="relative flex w-full flex-1 flex-col items-center overflow-hidden rounded-[28px] border border-primary/5 bg-white px-6 py-9 text-center shadow-[0_8px_30px_rgba(19,62,124,0.05)] transition-[transform,box-shadow] duration-300 hover:shadow-[0_15px_40px_rgba(19,62,124,0.1)] motion-safe:hover:-translate-y-2">
                    {/* Decoração */}

                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute -right-12 -top-12 size-32 rounded-full ${item.background}`}
                    />

                    {/* Ícone */}

                    <div
                      className={`relative mb-6 flex size-19 items-center justify-center rounded-3xl transition-transform duration-300 motion-safe:group-hover:-rotate-6 ${item.background}`}
                    >
                      <Icon
                        size={36}
                        strokeWidth={1.7}
                        aria-hidden="true"
                        className={item.color}
                      />
                    </div>

                    {/* Identificação */}

                    <span className="mb-3 text-xs font-bold uppercase tracking-widest text-muted">
                      Passo {index + 1}
                    </span>

                    {/* Título */}

                    <h3 className="font-heading text-2xl font-bold leading-tight text-primary">
                      {item.title}
                    </h3>

                    {/* Descrição */}

                    <p className="mt-4 flex-1 text-sm leading-relaxed text-muted">
                      {item.description}
                    </p>

                    {/* Linha decorativa */}

                    <span
                      aria-hidden="true"
                      className={`mt-7 h-1 w-10 rounded-full transition-all duration-300 group-hover:w-16 ${item.line}`}
                    />
                  </article>
                </motion.li>
              );
            })}
          </ol>
        </div>

        {/* ==========================================
            BLOCO DE CONVERSÃO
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
          className="mx-auto mt-14 max-w-3xl text-center lg:mt-16"
        >
          {/* Ícone */}

          <div className="mx-auto mb-5 flex size-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            <HeartHandshake size={30} strokeWidth={1.8} aria-hidden="true" />
          </div>

          {/* Título */}

          <h3 className="font-heading text-2xl font-bold leading-tight text-primary sm:text-3xl">
            Estamos ao lado da sua família em cada etapa.
          </h3>

          {/* Descrição */}

          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
            Nossa equipe está preparada para esclarecer suas dúvidas e ajudar
            você a iniciar essa nova jornada educacional com seu filho.
          </p>

          {/* Botões */}

          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row sm:flex-wrap">
            {/* Botão principal */}

            <a
              href="#formulario-matriculas"
              className="group inline-flex min-h-15 w-full items-center justify-center gap-3 rounded-full bg-secondary px-7 py-4 text-center font-heading text-base font-semibold text-navy shadow-[0_8px_25px_rgba(255,106,0,0.25)] transition-all duration-300 hover:bg-secondary-hover hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary sm:w-auto"
            >
              <MessageCircle
                size={22}
                aria-hidden="true"
                className="shrink-0"
              />
              Iniciar processo de matrícula
              <ArrowRight
                size={20}
                aria-hidden="true"
                className="shrink-0 transition-transform motion-safe:group-hover:translate-x-1"
              />
            </a>

            {/* Botão secundário */}

            <a
              href="#agendar-visita"
              className="inline-flex min-h-15 w-full items-center justify-center gap-3 rounded-full border border-primary/20 bg-white px-7 py-4 text-center font-heading text-base font-semibold text-primary transition-colors duration-300 hover:border-primary hover:bg-primary hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary sm:w-auto"
            >
              <CalendarDays size={22} aria-hidden="true" className="shrink-0" />
              Agendar uma visita
            </a>
          </div>

          {/* Informação complementar */}

          <p className="mt-5 text-xs leading-relaxed text-muted">
            Matrículas 2027 — Educação Infantil e Ensino Fundamental I, do
            Maternal 2 ao 5º ano.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
