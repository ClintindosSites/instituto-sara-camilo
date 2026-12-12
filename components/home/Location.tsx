"use client";

import Link from "next/link";

import { motion, useReducedMotion } from "motion/react";

import {
  MapPin,
  Phone,
  Clock,
  Navigation,
  ArrowRight,
  CalendarDays,
  Camera,
  Heart,
  ExternalLink,
} from "lucide-react";

// ==========================================
// INFORMAÇÕES DE CONTATO
// ==========================================

const school = {
  name: "Instituto Educacional Sara Camilo",
  address: "Rua Dezoito, 346",
  neighborhood: "Milanez",
  city: "Contagem - MG",
  cep: "32143-190",
  phone: "(31) 3355-7586",
  phoneLink: "tel:+553133557586",
  instagram: "https://www.instagram.com/institutosaracamilo/",
  instagramUser: "@institutosaracamilo",
  openingHours: "Segunda a sexta-feira",
  openingTime: "Das 7h às 17h30",
  placeId: "ChIJ2a9R0CSUpgARS_WdYIQ9438",
};

const mapQuery = encodeURIComponent(
  `${school.name}, ${school.address}, ${school.neighborhood}, ${school.city}, Brasil`
);

const mapsEmbed = `https://maps.google.com/maps?q=${mapQuery}&t=&z=16&ie=UTF8&iwloc=&output=embed`;

const mapsDirections = `https://www.google.com/maps/dir/?api=1&destination=${mapQuery}&destination_place_id=${school.placeId}`;

// ==========================================
// COMPONENTE PRINCIPAL
// ==========================================

export default function Location() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="localizacao"
      aria-labelledby="location-title"
      className="relative isolate overflow-hidden bg-white py-16 md:py-24 lg:py-28"
    >
      {/* ==========================================
          ELEMENTOS DECORATIVOS
      ========================================== */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute -left-40 top-20 size-112.5 rounded-full bg-accent/5 blur-3xl" />

        <div className="absolute -bottom-40 -right-40 size-112.5 rounded-full bg-secondary/10 blur-3xl" />

        <MapPin
          size={200}
          strokeWidth={0.8}
          className="absolute right-[3%] top-[4%] rotate-12 text-primary/5"
        />

        <svg
          viewBox="0 0 400 300"
          fill="none"
          className="absolute -bottom-32 -left-40 w-100 opacity-15"
        >
          <path
            d="M20 200C80 0 350 0 330 160C310 320 80 300 130 140"
            stroke="#FF6A00"
            strokeWidth="25"
            strokeLinecap="round"
          />
        </svg>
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
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: reduceMotion ? 0 : 0.6,
          }}
          className="mx-auto mb-12 max-w-4xl text-center md:mb-16"
        >
          <div className="mb-5 inline-flex items-center gap-3">
            <span className="h-1 w-8 rounded-full bg-secondary" />

            <span className="rounded-full bg-secondary/10 px-4 py-2 text-xs font-bold uppercase tracking-wider text-primary sm:text-sm">
              Nossa localização
            </span>

            <span className="h-1 w-8 rounded-full bg-secondary" />
          </div>

          <h2
            id="location-title"
            className="font-heading text-[clamp(2.5rem,5vw,4.5rem)] font-bold leading-[1.1] tracking-tight text-primary"
          >
            Estamos pertinho{" "}
            <span className="relative inline-block text-secondary">
              de você!
              <svg
                aria-hidden="true"
                viewBox="0 0 300 20"
                preserveAspectRatio="none"
                fill="none"
                className="absolute -bottom-2 left-0 h-3 w-full"
              >
                <path
                  d="M5 15C80 0 220 0 295 15"
                  stroke="#00B2E3"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h2>

          <p className="mx-auto mt-7 max-w-3xl text-base leading-relaxed text-muted md:text-lg">
            Localizado no bairro Milanez, em Contagem, o Instituto Educacional
            Sara Camilo está de portas abertas para receber sua família. Venha
            conhecer nossa estrutura, nossa equipe e nossa proposta pedagógica.
          </p>
        </motion.div>

        {/* ==========================================
            CONTATO E MAPA
        ========================================== */}

        <div className="grid items-stretch gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-8">
          {/* ==========================================
              COLUNA ESQUERDA — CONTATO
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
            className="rounded-[30px] border border-primary/10 bg-surface p-6 sm:p-8 lg:p-10"
          >
            <h3 className="font-heading text-2xl font-bold text-primary md:text-3xl">
              Venha nos visitar!
            </h3>

            <p className="mt-3 leading-relaxed text-muted">
              Estamos esperando por você e sua família. Entre em contato com
              nossa secretaria.
            </p>

            <div className="mt-8 space-y-6">
              {/* Endereço */}

              <div className="flex items-start gap-4">
                <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-white text-secondary shadow-sm">
                  <MapPin size={27} aria-hidden="true" />
                </div>

                <div>
                  <h4 className="font-heading text-lg font-semibold text-primary">
                    Nosso endereço
                  </h4>

                  <address className="mt-1 text-sm not-italic leading-relaxed text-muted sm:text-base">
                    {school.address}
                    <br />
                    Bairro {school.neighborhood}
                    <br />
                    {school.city} | CEP: {school.cep}
                  </address>
                </div>
              </div>

              <div className="h-px bg-primary/10" />

              {/* Telefone */}

              <div className="flex items-start gap-4">
                <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-white text-secondary shadow-sm">
                  <Phone size={25} aria-hidden="true" />
                </div>

                <div>
                  <h4 className="font-heading text-lg font-semibold text-primary">
                    Telefone de contato
                  </h4>

                  <a
                    href={school.phoneLink}
                    className="mt-1 inline-block text-base font-medium text-muted transition-colors hover:text-secondary"
                  >
                    {school.phone}
                  </a>

                  <p className="mt-1 text-sm text-muted">
                    Informações e matrículas
                  </p>
                </div>
              </div>

              <div className="h-px bg-primary/10" />

              {/* Horário */}

              <div className="flex items-start gap-4">
                <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-white text-secondary shadow-sm">
                  <Clock size={26} aria-hidden="true" />
                </div>

                <div>
                  <h4 className="font-heading text-lg font-semibold text-primary">
                    Horário de atendimento
                  </h4>

                  <p className="mt-1 text-sm leading-relaxed text-muted sm:text-base">
                    {school.openingHours}
                    <br />
                    {school.openingTime}
                  </p>
                </div>
              </div>

              <div className="h-px bg-primary/10" />

              {/* Instagram */}

              <div className="flex items-start gap-4">
                <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-white text-secondary shadow-sm">
                  <Camera size={26} aria-hidden="true" />
                </div>

                <div className="min-w-0">
                  <h4 className="font-heading text-lg font-semibold text-primary">
                    Acompanhe nossa rotina
                  </h4>

                  <a
                    href={school.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex items-center gap-2 break-all text-sm font-medium text-muted transition-colors hover:text-secondary sm:text-base"
                  >
                    {school.instagramUser}

                    <ExternalLink
                      size={14}
                      className="shrink-0"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </div>
            </div>

            {/* Botões */}

            <div className="mt-9 flex flex-col gap-3">
              <a
                href={mapsDirections}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-secondary px-6 py-4 font-heading text-base font-semibold text-navy transition-colors hover:bg-secondary-hover"
              >
                <Navigation size={21} aria-hidden="true" />
                Como chegar à escola
                <ArrowRight
                  size={20}
                  aria-hidden="true"
                  className="transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
                />
              </a>

              <a
                href={school.phoneLink}
                className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full border-2 border-primary/20 px-6 py-4 font-heading text-base font-semibold text-primary transition-colors hover:border-primary hover:bg-primary hover:text-white"
              >
                <Phone size={20} aria-hidden="true" />
                Ligar para a escola
              </a>
            </div>
          </motion.div>

          {/* ==========================================
              COLUNA DIREITA — GOOGLE MAPS
          ========================================== */}

          <motion.div
            initial={{
              opacity: reduceMotion ? 1 : 0,
              x: reduceMotion ? 0 : 25,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: reduceMotion ? 0 : 0.6,
              delay: reduceMotion ? 0 : 0.1,
            }}
            className="relative min-h-105 overflow-hidden rounded-[30px] border border-primary/10 bg-surface shadow-xl lg:min-h-162.5"
          >
            <iframe
              src={mapsEmbed}
              title="Localização do Instituto Educacional Sara Camilo em Contagem, Minas Gerais"
              className="absolute inset-0 size-full border-0"
              loading="lazy"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </motion.div>
        </div>

        {/* ==========================================
            BANNER DE AGENDAMENTO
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
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: reduceMotion ? 0 : 0.5,
          }}
          className="relative isolate mt-8 overflow-hidden rounded-[30px] bg-primary p-7 text-white md:p-10"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10"
          >
            <div className="absolute -right-24 -top-24 size-72 rounded-full bg-accent/15" />

            <Heart
              size={180}
              strokeWidth={0.8}
              className="absolute -bottom-16 right-[20%] rotate-12 text-white/10"
            />
          </div>

          <div className="flex flex-col items-start gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">
              <div className="flex size-16 shrink-0 items-center justify-center rounded-[20px] bg-white/10 text-secondary md:size-20">
                <CalendarDays size={36} aria-hidden="true" />
              </div>

              <div>
                <h3 className="font-heading text-2xl font-bold leading-tight md:text-3xl">
                  Que tal conhecer nossa escola pessoalmente?
                </h3>

                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/85 md:text-base">
                  Agende uma visita, conheça nossos espaços e converse com nossa
                  equipe sobre o futuro escolar do seu filho.
                </p>
              </div>
            </div>

            <Link
              href="/matriculas#agendar-visita"
              className="group inline-flex min-h-14 w-full shrink-0 items-center justify-center gap-3 rounded-full bg-secondary px-7 py-4 font-heading text-base font-semibold text-navy transition-colors hover:bg-secondary-hover sm:w-auto"
            >
              Agendar minha visita
              <ArrowRight
                size={22}
                aria-hidden="true"
                className="transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
              />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
