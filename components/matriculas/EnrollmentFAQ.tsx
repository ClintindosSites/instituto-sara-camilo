"use client";

import { useState } from "react";

import { motion, AnimatePresence, useReducedMotion } from "motion/react";

import {
  Plus,
  Minus,
  ArrowRight,
  MessagesSquare,
  CircleHelp,
  Sparkles,
} from "lucide-react";

import { FaWhatsapp } from "react-icons/fa";

// ==========================================
// CONFIGURAÇÕES DO WHATSAPP
// ==========================================

const WHATSAPP_NUMBER = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").replace(
  /\D/g,
  ""
);

const WHATSAPP_MESSAGE =
  "Olá! Tudo bem? Estou visitando o site do Instituto Educacional Sara Camilo e gostaria de esclarecer algumas dúvidas sobre as matrículas de 2027.";

const hasValidWhatsApp = /^55[1-9]\d{9,10}$/.test(WHATSAPP_NUMBER);

const whatsappUrl = hasValidWhatsApp
  ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      WHATSAPP_MESSAGE
    )}`
  : "#formulario-matriculas";

// ==========================================
// PERGUNTAS FREQUENTES
// ==========================================

const faqs = [
  {
    question: "Quais etapas de ensino a escola oferece?",

    answer:
      "O Instituto Educacional Sara Camilo atende crianças desde o Maternal 2, na Educação Infantil, até o 5º ano do Ensino Fundamental I, valorizando o desenvolvimento e a aprendizagem em cada etapa da vida escolar.",
  },

  {
    question: "Como faço para matricular meu filho em 2027?",

    answer:
      "Você pode iniciar o processo preenchendo o formulário disponível nesta página ou entrando em contato diretamente com nossa secretaria pelo WhatsApp. Nossa equipe irá orientar sua família sobre as próximas etapas da matrícula.",
  },

  {
    question: "Posso conhecer a escola antes de realizar a matrícula?",

    answer:
      "Sim! Convidamos sua família a conhecer pessoalmente o Instituto Educacional Sara Camilo. Entre em contato com nossa secretaria para consultar os horários disponíveis e solicitar o agendamento de uma visita.",
  },

  {
    question: "Quais são os valores das mensalidades para 2027?",

    answer:
      "Para conhecer os valores das mensalidades e as condições de matrícula para o ano letivo de 2027, entre em contato com nossa secretaria. Nossa equipe fornecerá as informações de acordo com a etapa de ensino desejada.",
  },

  {
    question: "Quais documentos são necessários para realizar a matrícula?",

    answer:
      "A relação de documentos necessários será informada pela secretaria durante o atendimento, considerando a etapa de ensino e a situação escolar da criança.",
  },

  {
    question: "Como saber se ainda existem vagas disponíveis?",

    answer:
      "A disponibilidade de vagas pode variar conforme a turma e a etapa de ensino. Recomendamos entrar em contato com nossa secretaria para consultar as vagas disponíveis para o ano letivo de 2027.",
  },

  {
    question: "Quais são os turnos e horários das aulas?",

    answer:
      "Entre em contato com nossa secretaria para consultar os turnos disponíveis e os horários das aulas correspondentes à etapa de ensino do seu filho.",
  },

  {
    question:
      "Meu filho estuda em outra escola. Posso solicitar a transferência?",

    answer:
      "Entre em contato com nossa secretaria para verificar a disponibilidade de vagas e receber orientações sobre os procedimentos e documentos necessários para a transferência escolar.",
  },

  {
    question: "Onde fica o Instituto Educacional Sara Camilo?",

    answer:
      "O Instituto Educacional Sara Camilo está localizado em Contagem, Minas Gerais. Você pode consultar nosso endereço, informações de contato e localização no mapa disponível em nosso site.",
  },
];

// ==========================================
// COMPONENTE ENROLLMENT FAQ
// ==========================================

export default function EnrollmentFAQ() {
  const reduceMotion = useReducedMotion();

  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  function toggleFAQ(index: number) {
    setActiveIndex(current => (current === index ? null : index));
  }

  return (
    <section
      id="duvidas-matriculas"
      aria-labelledby="enrollment-faq-title"
      className="relative isolate overflow-hidden bg-surface py-20 md:py-24 lg:py-28"
    >
      {/* ==========================================
          ELEMENTOS DECORATIVOS
      ========================================== */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute -left-56 -top-56 size-125 rounded-full border-40 border-primary/5" />

        <div className="absolute -bottom-56 -right-48 size-125 rounded-full border-50 border-secondary/10" />

        <div
          className="absolute right-[6%] top-16 size-32 opacity-20"
          style={{
            backgroundImage:
              "radial-gradient(circle, #00B2E3 2px, transparent 2px)",
            backgroundSize: "16px 16px",
          }}
        />

        <CircleHelp
          size={160}
          strokeWidth={0.7}
          className="absolute left-[3%] top-[30%] hidden -rotate-12 text-primary/5 xl:block"
        />

        <Sparkles
          size={80}
          strokeWidth={1}
          className="absolute bottom-[15%] right-[5%] hidden text-secondary/20 lg:block"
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
          className="mx-auto mb-12 max-w-4xl text-center lg:mb-16"
        >
          {/* Identificação */}

          <div className="mb-4 inline-flex items-center gap-2">
            <span className="h-0.75 w-7 rounded-full bg-secondary" />

            <span className="text-xs font-bold uppercase tracking-[0.15em] text-primary sm:text-sm">
              Tire suas dúvidas
            </span>

            <span className="h-0.75 w-7 rounded-full bg-secondary" />
          </div>

          {/* Título */}

          <h2
            id="enrollment-faq-title"
            className="font-heading text-3xl font-bold leading-tight text-primary sm:text-4xl lg:text-5xl"
          >
            Perguntas frequentes sobre as{" "}
            <span className="relative inline-block">
              matrículas 2027
              <svg
                aria-hidden="true"
                viewBox="0 0 300 15"
                fill="none"
                preserveAspectRatio="none"
                className="absolute -bottom-2 left-0 h-2.5 w-full"
              >
                <path
                  d="M3 10C80 0 220 0 297 10"
                  stroke="#FF6A00"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h2>

          {/* Descrição */}

          <p className="mx-auto mt-7 max-w-2xl text-base leading-relaxed text-muted md:text-lg">
            Sabemos que escolher uma escola é uma decisão importante. Reunimos
            as principais dúvidas das famílias para ajudar você a dar o próximo
            passo na educação do seu filho.
          </p>
        </motion.div>

        {/* ==========================================
            GRID PRINCIPAL
        ========================================== */}

        <div className="mx-auto grid max-w-6xl items-start gap-8 lg:grid-cols-[1fr_340px] lg:gap-10">
          {/* ==========================================
              ACCORDION DE PERGUNTAS
          ========================================== */}

          <div className="space-y-4">
            {faqs.map((item, index) => {
              const isOpen = activeIndex === index;

              const questionId = `enrollment-faq-question-${index}`;

              const answerId = `enrollment-faq-answer-${index}`;

              return (
                <motion.article
                  key={item.question}
                  initial={reduceMotion ? false : { opacity: 0, y: 15 }}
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
                    delay: reduceMotion ? 0 : (index % 3) * 0.06,
                  }}
                  className={`overflow-hidden rounded-[22px] border bg-white transition-[border-color,box-shadow] duration-300 ${
                    isOpen
                      ? "border-secondary/50 shadow-[0_8px_30px_rgba(19,62,124,0.07)]"
                      : "border-primary/5 shadow-sm hover:border-primary/15"
                  }`}
                >
                  {/* ==========================================
                      PERGUNTA
                  ========================================== */}

                  <h3>
                    <button
                      id={questionId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={answerId}
                      onClick={() => toggleFAQ(index)}
                      className="group flex w-full cursor-pointer items-center justify-between gap-4 rounded-[22px] px-5 py-5 text-left focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-primary sm:px-6 sm:py-6"
                    >
                      <span className="font-heading text-lg font-semibold leading-snug text-primary sm:text-xl">
                        {item.question}
                      </span>

                      <span
                        aria-hidden="true"
                        className={`flex size-10 shrink-0 items-center justify-center rounded-full transition-colors duration-300 ${
                          isOpen
                            ? "bg-secondary text-navy"
                            : "bg-surface text-primary group-hover:bg-primary group-hover:text-white"
                        }`}
                      >
                        {isOpen ? (
                          <Minus size={21} strokeWidth={2} />
                        ) : (
                          <Plus size={21} strokeWidth={2} />
                        )}
                      </span>
                    </button>
                  </h3>

                  {/* ==========================================
                      RESPOSTA ANIMADA
                  ========================================== */}

                  <div
                    id={answerId}
                    role="region"
                    aria-labelledby={questionId}
                    aria-hidden={!isOpen}
                  >
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          key="answer"
                          initial={
                            reduceMotion
                              ? false
                              : {
                                  height: 0,
                                  opacity: 0,
                                }
                          }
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
                          <div className="mx-5 border-t border-primary/5 pb-6 pt-5 sm:mx-6">
                            <p className="text-sm leading-relaxed text-muted sm:text-base">
                              {item.answer}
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

          {/* ==========================================
              CARD LATERAL DE CONVERSÃO
          ========================================== */}

          <motion.aside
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
            className="relative isolate overflow-hidden rounded-[30px] bg-primary p-7 text-white shadow-[0_15px_40px_rgba(19,62,124,0.15)] sm:p-8 lg:sticky lg:top-40"
          >
            {/* Decorações */}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
            >
              <div className="absolute -right-24 -top-24 size-64 rounded-full border-25 border-white/5" />

              <div className="absolute -bottom-28 -left-24 size-72 rounded-full border-30 border-accent/15" />

              <Sparkles
                size={65}
                strokeWidth={1}
                className="absolute right-5 top-6 text-secondary/30"
              />
            </div>

            {/* Ícone */}

            <div className="mb-6 flex size-19 items-center justify-center rounded-3xl border border-white/15 bg-white/10">
              <MessagesSquare
                size={38}
                strokeWidth={1.6}
                aria-hidden="true"
                className="text-secondary"
              />
            </div>

            {/* Identificação */}

            <span className="text-xs font-bold uppercase tracking-[0.15em] text-white/70">
              Estamos aqui para ajudar
            </span>

            {/* Título */}

            <h3 className="mt-4 font-heading text-3xl font-bold leading-tight text-white">
              Ainda ficou com alguma dúvida?
            </h3>

            {/* Descrição */}

            <p className="mt-5 text-sm leading-relaxed text-white/80">
              Cada família tem uma história e necessidades diferentes. Nossa
              equipe está pronta para conversar com você e ajudar na escolha da
              próxima etapa educacional do seu filho.
            </p>

            {/* Botão WhatsApp */}

            <a
              id="enrollment-faq-whatsapp"
              href={whatsappUrl}
              target={hasValidWhatsApp ? "_blank" : undefined}
              rel={hasValidWhatsApp ? "noopener noreferrer" : undefined}
              className="group mt-8 inline-flex min-h-15 w-full items-center justify-center gap-3 rounded-full bg-secondary px-5 py-4 text-center font-heading text-base font-semibold text-navy shadow-[0_8px_25px_rgba(255,106,0,0.2)] transition-colors duration-300 hover:bg-secondary-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <FaWhatsapp size={23} aria-hidden="true" className="shrink-0" />

              {hasValidWhatsApp ? "Falar pelo WhatsApp" : "Entrar em contato"}

              <ArrowRight
                size={19}
                aria-hidden="true"
                className="shrink-0 transition-transform motion-safe:group-hover:translate-x-1"
              />
            </a>

            {/* Separador */}

            <div className="my-6 h-px bg-white/15" />

            {/* Agendamento */}

            <p className="text-center text-sm leading-relaxed text-white/80">
              Prefere conhecer nossa escola pessoalmente?
            </p>

            <a
              href="#agendar-visita"
              className="mt-3 flex items-center justify-center gap-2 rounded-lg py-2 text-sm font-semibold text-white transition-colors hover:text-secondary focus-visible:outline-2 focus-visible:outline-white"
            >
              Agendar uma visita
              <ArrowRight size={17} aria-hidden="true" />
            </a>
          </motion.aside>
        </div>

        {/* ==========================================
            INFORMAÇÃO COMPLEMENTAR
        ========================================== */}

        <p className="mx-auto mt-10 max-w-2xl text-center text-xs leading-relaxed text-muted sm:text-sm">
          Para informações atualizadas sobre valores, documentação, horários e
          disponibilidade de vagas para 2027, consulte nossa secretaria.
        </p>
      </div>
    </section>
  );
}
