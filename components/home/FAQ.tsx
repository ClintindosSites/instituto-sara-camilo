"use client";

import Link from "next/link";
import { useState } from "react";

import { motion, AnimatePresence, useReducedMotion } from "motion/react";

import {
  Plus,
  Minus,
  ArrowRight,
  MessagesSquare,
  HelpCircle,
  Sparkles,
  CalendarDays,
  Heart,
} from "lucide-react";

// ==========================================
// PERGUNTAS FREQUENTES
// ==========================================

const faqs = [
  {
    question: "Quais etapas de ensino o Instituto Sara Camilo oferece?",
    answer:
      "O Instituto Educacional Sara Camilo atende crianças do Maternal 2 ao 5º ano do Ensino Fundamental, acompanhando diferentes etapas do desenvolvimento e da aprendizagem infantil.",
  },
  {
    question: "Como realizar a matrícula para 2027?",
    answer:
      "Para iniciar o processo de matrícula para 2027, entre em contato com nossa equipe de atendimento. Você receberá informações sobre disponibilidade de vagas, documentação necessária, valores e demais orientações.",
  },
  {
    question: "Posso conhecer a escola antes de realizar a matrícula?",
    answer:
      "Entre em contato com nossa equipe para consultar a disponibilidade de visitas. Conhecer os ambientes e conversar com os profissionais da escola é uma etapa importante na escolha da instituição de ensino.",
  },
  {
    question: "Qual é a proposta pedagógica da escola?",
    answer:
      "Nossa proposta valoriza a aprendizagem, o desenvolvimento infantil e a formação integral da criança. Convidamos as famílias a conhecer nossa proposta pedagógica e conversar com nossa equipe para entender como ela é aplicada em cada etapa de ensino.",
  },
  {
    question: "Quais são os horários das aulas?",
    answer:
      "Os horários podem variar conforme a etapa de ensino. Entre em contato com nossa secretaria para consultar os turnos e horários disponíveis para o ano letivo de 2027.",
  },
  {
    question: "Quais documentos são necessários para a matrícula?",
    answer:
      "A documentação necessária pode variar de acordo com a idade e a etapa escolar do aluno. Nossa equipe fornecerá a lista completa de documentos e orientações durante o atendimento.",
  },
  {
    question: "Qual é o valor da mensalidade escolar?",
    answer:
      "Para consultar os valores das mensalidades, condições de pagamento e informações sobre a matrícula de 2027, entre em contato diretamente com nossa equipe de atendimento.",
  },
  {
    question: "Onde fica o Instituto Educacional Sara Camilo?",
    answer:
      "O Instituto Educacional Sara Camilo está localizado em Contagem, Minas Gerais. Entre em contato com nossa equipe para receber informações de localização e orientações para conhecer a escola.",
  },
];

// ==========================================
// COMPONENTE PRINCIPAL
// ==========================================

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  const reduceMotion = useReducedMotion();

  function toggleQuestion(index: number) {
    setActiveIndex(current => (current === index ? null : index));
  }

  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="relative isolate overflow-hidden bg-surface py-16 md:py-24 lg:py-28"
    >
      {/* ==========================================
          ELEMENTOS DECORATIVOS
      ========================================== */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute -left-40 -top-40 size-112.5 rounded-full bg-accent/10 blur-3xl" />

        <div className="absolute -bottom-40 -right-40 size-112.5 rounded-full bg-secondary/10 blur-3xl" />

        <HelpCircle
          size={180}
          strokeWidth={1}
          className="absolute right-[3%] top-[5%] rotate-12 text-primary/5"
        />

        <Sparkles
          size={60}
          strokeWidth={1.5}
          className="absolute bottom-[10%] left-[4%] -rotate-12 text-secondary/25"
        />

        <svg
          viewBox="0 0 400 300"
          fill="none"
          className="absolute -bottom-32 -right-32 w-100 opacity-15"
        >
          <path
            d="M20 200C80 0 350 0 330 160C310 320 80 300 130 140"
            stroke="#FF6A00"
            strokeWidth="28"
            strokeLinecap="round"
          />
        </svg>
      </div>

      <div className="container-site">
        <div className="grid items-start gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16 xl:gap-24">
          {/* ==========================================
              COLUNA ESQUERDA
          ========================================== */}

          <motion.div
            initial={{
              opacity: reduceMotion ? 1 : 0,
              x: reduceMotion ? 0 : -25,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: reduceMotion ? 0 : 0.6,
            }}
          >
            {/* Identificação */}

            <div className="mb-6 inline-flex items-center gap-3">
              <span className="h-1 w-8 rounded-full bg-secondary" />

              <span className="rounded-full bg-secondary/10 px-4 py-2 text-xs font-bold uppercase tracking-wider text-primary sm:text-sm">
                Perguntas frequentes
              </span>
            </div>

            {/* Título */}

            <h2
              id="faq-title"
              className="font-heading text-[clamp(2.5rem,4.5vw,4.2rem)] font-bold leading-[1.1] tracking-tight text-primary"
            >
              Tudo o que você precisa{" "}
              <span className="relative inline-block text-secondary">
                saber!
                <svg
                  aria-hidden="true"
                  viewBox="0 0 240 18"
                  preserveAspectRatio="none"
                  fill="none"
                  className="absolute -bottom-2 left-0 h-3 w-full"
                >
                  <path
                    d="M4 13C70 0 170 0 236 13"
                    stroke="#00B2E3"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h2>

            <p className="mt-7 text-base leading-relaxed text-muted md:text-lg">
              Sabemos que escolher a escola do seu filho é uma decisão muito
              importante. Por isso, reunimos algumas das principais dúvidas
              sobre nossa escola e o processo de matrículas para 2027.
            </p>

            {/* ==========================================
                CARD DE ATENDIMENTO
            ========================================== */}

            <div className="relative mt-9 isolate overflow-hidden rounded-[30px] bg-primary p-7 text-white shadow-xl sm:p-9">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -z-10"
              >
                <div className="absolute -right-20 -top-20 size-64 rounded-full bg-accent/15" />

                <Heart
                  size={130}
                  strokeWidth={1}
                  className="absolute -bottom-8 -right-5 rotate-12 text-white/10"
                />
              </div>

              <div className="mb-5 flex size-16 items-center justify-center rounded-[20px] bg-white/10 text-secondary">
                <MessagesSquare
                  size={34}
                  strokeWidth={1.8}
                  aria-hidden="true"
                />
              </div>

              <h3 className="font-heading text-2xl font-bold leading-tight sm:text-3xl">
                Ainda ficou com dúvidas?
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-white/85 sm:text-base">
                Nossa equipe está pronta para conversar com você e ajudar sua
                família nessa importante decisão.
              </p>

              <Link
                href="/contato"
                className="group mt-6 inline-flex min-h-14 w-full items-center justify-center gap-3 rounded-full bg-secondary px-6 py-3 font-heading text-base font-semibold text-navy transition-colors hover:bg-secondary-hover sm:w-auto"
              >
                Fale com nossa equipe
                <ArrowRight
                  size={20}
                  aria-hidden="true"
                  className="transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
                />
              </Link>
            </div>

            {/* Informação adicional */}

            <div className="mt-6 flex items-center gap-3">
              <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-white text-secondary shadow-sm">
                <CalendarDays size={23} aria-hidden="true" />
              </div>

              <div>
                <p className="font-heading font-semibold text-primary">
                  Matrículas abertas 2027
                </p>

                <p className="text-sm text-muted">Maternal 2 ao 5º ano</p>
              </div>
            </div>
          </motion.div>

          {/* ==========================================
              COLUNA DIREITA — ACCORDION
          ========================================== */}

          <div className="space-y-4">
            {faqs.map((faq, index) => {
              const isOpen = activeIndex === index;

              const buttonId = `faq-button-${index}`;
              const panelId = `faq-panel-${index}`;

              return (
                <motion.article
                  key={faq.question}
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
                    amount: 0.1,
                  }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.4,
                    delay: reduceMotion ? 0 : index * 0.05,
                  }}
                  className={`overflow-hidden rounded-[22px] border bg-white transition-colors duration-300 ${
                    isOpen
                      ? "border-secondary shadow-lg shadow-primary/5"
                      : "border-primary/10 shadow-sm hover:border-secondary/50"
                  }`}
                >
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleQuestion(index)}
                      className="flex w-full cursor-pointer items-center gap-4 p-5 text-left focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-accent sm:p-6"
                    >
                      {/* Numeração */}

                      <span
                        aria-hidden="true"
                        className={`hidden size-10 shrink-0 items-center justify-center rounded-xl font-heading text-sm font-bold transition-colors sm:flex ${
                          isOpen
                            ? "bg-secondary text-navy"
                            : "bg-surface text-primary"
                        }`}
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      {/* Pergunta */}

                      <span className="flex-1 font-heading text-lg font-semibold leading-snug text-primary md:text-xl">
                        {faq.question}
                      </span>

                      {/* Ícone */}

                      <span
                        className={`flex size-9 shrink-0 items-center justify-center rounded-full transition-colors sm:size-10 ${
                          isOpen
                            ? "bg-primary text-white"
                            : "bg-secondary/10 text-secondary"
                        }`}
                      >
                        {isOpen ? (
                          <Minus size={20} aria-hidden="true" />
                        ) : (
                          <Plus size={20} aria-hidden="true" />
                        )}
                      </span>
                    </button>
                  </h3>

                  {/* Resposta */}

                  <div id={panelId} role="region" aria-labelledby={buttonId}>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          key="answer"
                          initial={{
                            height: 0,
                            opacity: 0,
                          }}
                          animate={{
                            height: "auto",
                            opacity: 1,
                          }}
                          exit={{
                            height: 0,
                            opacity: 0,
                          }}
                          transition={{
                            duration: reduceMotion ? 0 : 0.3,
                            ease: "easeInOut",
                          }}
                          className="overflow-hidden"
                        >
                          <div className="px-5 pb-6 sm:pl-20 sm:pr-6">
                            <div className="mb-4 h-px w-full bg-primary/10" />

                            <p className="text-sm leading-relaxed text-muted sm:text-base">
                              {faq.answer}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
