"use client";

import Image from "next/image";

import { motion, useReducedMotion } from "motion/react";

import {
  School,
  Users,
  ClipboardList,
  HeartHandshake,
  CalendarDays,
  ArrowRight,
  MapPin,
  Sparkles,
  Clock,
} from "lucide-react";

import { FaWhatsapp } from "react-icons/fa";

// ==========================================
// CONFIGURAÇÕES
// ==========================================

const WHATSAPP_NUMBER = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").replace(
  /\D/g,
  ""
);

const WHATSAPP_MESSAGE = [
  "Olá! Tudo bem?",
  "",
  "Gostaria de agendar uma visita ao Instituto Educacional Sara Camilo.",
  "",
  "Tenho interesse nas matrículas de 2027 e gostaria de conhecer a estrutura da escola, a proposta pedagógica e receber mais informações.",
  "",
  "Quais são os dias e horários disponíveis para uma visita?",
  "",
  "_Contato realizado através do site oficial._",
].join("\n");

const hasValidWhatsApp = /^55[1-9]\d{9,10}$/.test(WHATSAPP_NUMBER);

const whatsappUrl = hasValidWhatsApp
  ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      WHATSAPP_MESSAGE
    )}`
  : "#formulario-matriculas";
const SCHOOL_ADDRESS = {
  street: "Rua Dezoito, 346",
  city: "Contagem",
  state: "MG",
  zipCode: "32143-190",
};

const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  "Instituto Educacional Sara Camilo, Rua Dezoito, 346, Contagem, MG, 32143-190"
)}`;
// ==========================================
// BENEFÍCIOS DA VISITA
// ==========================================

const visitBenefits = [
  {
    icon: School,

    title: "Conheça nossa estrutura",

    description:
      "Explore os espaços de aprendizagem, convivência e desenvolvimento das crianças.",

    color: "text-secondary",

    background: "bg-secondary/10",
  },

  {
    icon: Users,

    title: "Converse com nossa equipe",

    description:
      "Conheça nossa proposta pedagógica e a maneira como valorizamos o desenvolvimento de cada aluno.",

    color: "text-primary",

    background: "bg-accent/15",
  },

  {
    icon: ClipboardList,

    title: "Esclareça suas dúvidas",

    description:
      "Receba orientações sobre valores, disponibilidade de vagas e o processo de matrícula para 2027.",

    color: "text-secondary",

    background: "bg-secondary/10",
  },

  {
    icon: HeartHandshake,

    title: "Sinta nosso acolhimento",

    description:
      "Conheça de perto o ambiente que poderá fazer parte da história educacional do seu filho.",

    color: "text-primary",

    background: "bg-accent/15",
  },
];

// ==========================================
// COMPONENTE ENROLLMENT VISIT
// ==========================================

export default function EnrollmentVisit() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="agendar-visita"
      aria-labelledby="enrollment-visit-title"
      className="relative isolate overflow-hidden bg-white py-20 md:py-24 lg:py-28"
    >
      {/* ==========================================
          ELEMENTOS DECORATIVOS
      ========================================== */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute -left-56 -top-48 size-125 rounded-full border-40 border-accent/5" />

        <div className="absolute -bottom-48 -right-48 size-125 rounded-full border-50 border-secondary/5" />

        <div
          className="absolute right-[5%] top-16 size-32 opacity-15"
          style={{
            backgroundImage:
              "radial-gradient(circle, #00B2E3 2px, transparent 2px)",
            backgroundSize: "16px 16px",
          }}
        />

        <Sparkles
          size={80}
          strokeWidth={1}
          className="absolute bottom-20 right-[5%] hidden text-secondary/20 lg:block"
        />
      </div>

      <div className="container-site">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16 xl:gap-20">
          {/* ==========================================
              COLUNA DA IMAGEM
          ========================================== */}

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, x: -30 }}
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
            className="relative pb-8 sm:pb-12"
          >
            {/* Decoração atrás da imagem */}

            <div
              aria-hidden="true"
              className="absolute -left-3 -top-3 h-[85%] w-[85%] rounded-4xl bg-accent/15 sm:-left-5 sm:-top-5"
            />

            <div
              aria-hidden="true"
              className="absolute -right-3 bottom-5 h-[70%] w-[70%] rounded-4xl bg-secondary/15 sm:-right-5"
            />

            {/* Imagem principal */}

            <div className="group relative aspect-4/5 overflow-hidden rounded-4xl bg-surface shadow-[0_20px_60px_rgba(19,62,124,0.15)] sm:aspect-5/6">
              <Image
                src="/images/matriculas/agendar-visita.webp"
                alt="Imagem ilustrativa de uma família sendo recebida por uma educadora no ambiente escolar"
                fill
                sizes="(max-width: 1023px) 100vw, 50vw"
                className="object-cover object-center transition-transform duration-700 motion-safe:group-hover:scale-105"
              />

              {/* Gradiente */}

              <div
                aria-hidden="true"
                className="absolute inset-0 bg-linear-to-t from-navy/70 via-transparent to-transparent"
              />

              {/* Identificação */}

              <div className="absolute bottom-14 left-6 right-6 text-white sm:bottom-16 sm:left-8 sm:right-8">
                <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/15 px-4 py-2 backdrop-blur-md">
                  <span className="size-2 rounded-full bg-secondary" />

                  <span className="text-xs font-bold uppercase tracking-wider">
                    Matrículas 2027
                  </span>
                </div>

                <p className="font-heading text-2xl font-bold leading-tight sm:text-3xl">
                  Um lugar para aprender, crescer e ser feliz.
                </p>
              </div>
            </div>

            {/* ==========================================
                CARD FLUTUANTE
            ========================================== */}

            <div className="absolute bottom-0 left-3 right-3 flex items-center gap-4 rounded-3xl border border-primary/5 bg-white p-5 shadow-[0_15px_40px_rgba(19,62,124,0.15)] sm:left-auto sm:right-5 sm:max-w-sm sm:p-6">
              <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-secondary/10 text-secondary">
                <CalendarDays size={29} strokeWidth={1.8} aria-hidden="true" />
              </div>

              <div>
                <p className="font-heading text-lg font-bold leading-tight text-primary sm:text-xl">
                  Esperamos por sua família!
                </p>

                <p className="mt-1 text-xs leading-relaxed text-muted sm:text-sm">
                  Agende um horário com nossa secretaria.
                </p>
              </div>
            </div>
          </motion.div>

          {/* ==========================================
              COLUNA DE CONTEÚDO
          ========================================== */}

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, x: 30 }}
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
            {/* Identificação */}

            <div className="mb-5 inline-flex items-center gap-2">
              <span className="h-0.75 w-7 rounded-full bg-secondary" />

              <span className="text-xs font-bold uppercase tracking-[0.15em] text-primary sm:text-sm">
                Venha nos conhecer
              </span>
            </div>

            {/* Título */}

            <h2
              id="enrollment-visit-title"
              className="font-heading text-3xl font-bold leading-tight text-primary sm:text-4xl xl:text-5xl"
            >
              O próximo capítulo da história do seu filho{" "}
              <span className="relative inline-block">
                começa aqui.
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

            <p className="mt-7 text-base leading-relaxed text-muted md:text-lg">
              Mais do que escolher uma escola, você está escolhendo um ambiente
              que fará parte da infância e do desenvolvimento do seu filho.
            </p>

            <p className="mt-4 text-base leading-relaxed text-muted">
              Venha conhecer pessoalmente o Instituto Educacional Sara Camilo,
              em Contagem, e descubra o que podemos construir juntos no ano
              letivo de 2027.
            </p>

            {/* ==========================================
                BENEFÍCIOS DA VISITA
            ========================================== */}

            <ul className="mt-8 space-y-6">
              {visitBenefits.map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.li
                    key={item.title}
                    initial={reduceMotion ? false : { opacity: 0, y: 15 }}
                    whileInView={{
                      opacity: 1,
                      y: 0,
                    }}
                    viewport={{
                      once: true,
                      amount: 0.2,
                    }}
                    transition={{
                      duration: reduceMotion ? 0 : 0.4,
                      delay: reduceMotion ? 0 : index * 0.08,
                    }}
                    className="group flex items-start gap-4"
                  >
                    {/* Ícone */}

                    <div
                      className={`flex size-14 shrink-0 items-center justify-center rounded-2xl transition-transform duration-300 motion-safe:group-hover:-rotate-6 ${item.background} ${item.color}`}
                    >
                      <Icon size={27} strokeWidth={1.8} aria-hidden="true" />
                    </div>

                    {/* Conteúdo */}

                    <div className="pt-0.5">
                      <h3 className="font-heading text-xl font-bold leading-tight text-primary">
                        {item.title}
                      </h3>

                      <p className="mt-2 text-sm leading-relaxed text-muted">
                        {item.description}
                      </p>
                    </div>
                  </motion.li>
                );
              })}
            </ul>

            {/* ==========================================
                INFORMAÇÕES DA VISITA
            ========================================== */}

            {/* ==========================================
    LOCALIZAÇÃO E INFORMAÇÕES DA VISITA
========================================== */}

            <div className="mt-8 overflow-hidden rounded-[24px] border border-primary/10 bg-surface/60 p-6">
              <div className="flex items-start gap-4">
                <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-primary text-white">
                  <MapPin size={28} strokeWidth={1.8} aria-hidden="true" />
                </div>

                <div>
                  <h3 className="font-heading text-xl font-bold text-primary">
                    Onde estamos localizados?
                  </h3>

                  <p className="mt-2 text-base font-medium text-primary">
                    {SCHOOL_ADDRESS.street}
                  </p>

                  <p className="mt-1 text-sm leading-relaxed text-muted">
                    {SCHOOL_ADDRESS.city} — {SCHOOL_ADDRESS.state}
                  </p>

                  <p className="mt-1 text-sm text-muted">
                    CEP: {SCHOOL_ADDRESS.zipCode}
                  </p>

                  <a
                    href={mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group mt-4 inline-flex items-center gap-2 font-semibold text-primary transition-colors hover:text-secondary"
                  >
                    Como chegar pelo Google Maps
                    <ArrowRight
                      size={18}
                      aria-hidden="true"
                      className="transition-transform motion-safe:group-hover:translate-x-1"
                    />
                  </a>
                </div>
              </div>

              {/* Separador */}

              <div className="my-5 h-px bg-primary/10" />

              {/* Horário da visita */}

              <div className="flex items-center gap-4">
                <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-secondary/10 text-secondary">
                  <Clock size={25} strokeWidth={1.8} aria-hidden="true" />
                </div>

                <div>
                  <p className="font-heading text-lg font-semibold text-primary">
                    Horários de visita
                  </p>

                  <p className="mt-1 text-sm text-muted">
                    Mediante agendamento com nossa secretaria.
                  </p>
                </div>
              </div>
            </div>
            {/* ==========================================
                BOTÃO DE AGENDAMENTO
            ========================================== */}

            <div className="mt-8">
              <a
                id="enrollment-visit-conversion"
                href={whatsappUrl}
                target={hasValidWhatsApp ? "_blank" : undefined}
                rel={hasValidWhatsApp ? "noopener noreferrer" : undefined}
                className="group inline-flex min-h-15 w-full items-center justify-center gap-3 rounded-full bg-secondary px-7 py-4 text-center font-heading text-base font-semibold text-navy shadow-[0_8px_25px_rgba(255,106,0,0.25)] transition-all duration-300 hover:bg-secondary-hover hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary sm:w-auto"
              >
                <FaWhatsapp size={24} aria-hidden="true" className="shrink-0" />
                Agendar minha visita
                <ArrowRight
                  size={20}
                  aria-hidden="true"
                  className="shrink-0 transition-transform motion-safe:group-hover:translate-x-1"
                />
              </a>

              <p className="mt-4 text-xs leading-relaxed text-muted">
                {hasValidWhatsApp
                  ? "Agendamento diretamente pelo WhatsApp da secretaria."
                  : "Entre em contato através do nosso formulário de matrículas."}
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
