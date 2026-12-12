import Image from "next/image";

import {
  ArrowDown,
  ArrowRight,
  Award,
  CalendarDays,
  CheckCircle2,
  GraduationCap,
  HeartHandshake,
  MapPin,
  Sparkles,
} from "lucide-react";

import EnrollmentForm from "./EnrollmentForm";

// ==========================================
// DIFERENCIAIS
// ==========================================

const highlights = [
  "30 anos de história e dedicação à educação",
  "Do Maternal 2 ao 5º ano do Ensino Fundamental",
  "Acolhimento e respeito às individualidades",
  "Parceria entre escola e família",
];

// ==========================================
// BARRA DE CREDIBILIDADE
// ==========================================

const trustItems = [
  {
    icon: Award,
    title: "30 anos",
    description: "Educando gerações",
  },
  {
    icon: GraduationCap,
    title: "Maternal 2 ao 5º ano",
    description: "Educação Infantil e Fundamental",
  },
  {
    icon: HeartHandshake,
    title: "Educação acolhedora",
    description: "Cada criança é única",
  },
  {
    icon: MapPin,
    title: "Contagem – MG",
    description: "Conheça nossa escola",
  },
];

// ==========================================
// COMPONENTE ENROLLMENT HERO
// ==========================================

export default function EnrollmentHero() {
  return (
    <section
      id="inicio-matriculas"
      aria-labelledby="enrollment-hero-title"
      className="relative isolate overflow-hidden bg-primary text-white"
    >
      {/* ==========================================
          BACKGROUND
      ========================================== */}

      <div aria-hidden="true" className="absolute inset-0 -z-20">
        <Image
          src="/images/matriculas/hero.webp"
          alt=""
          fill
          preload
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>

      {/* ==========================================
          CAMADAS DE SOBREPOSIÇÃO
      ========================================== */}

      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-primary/80"
      />

      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-r from-navy/95 via-primary/75 to-primary/30"
      />

      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-t from-navy/70 via-transparent to-navy/20"
      />

      {/* ==========================================
          ELEMENTOS DECORATIVOS
      ========================================== */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        {/* Círculo superior */}

        <div className="absolute -left-40 -top-40 size-100 rounded-full border-40 border-white/5" />

        {/* Círculo inferior */}

        <div className="absolute -bottom-48 -right-48 size-125 rounded-full border-50 border-accent/10" />

        {/* Textura pontilhada */}

        <div
          className="absolute left-[5%] top-[20%] size-32 opacity-20"
          style={{
            backgroundImage:
              "radial-gradient(circle, #00B2E3 2px, transparent 2px)",
            backgroundSize: "18px 18px",
          }}
        />

        {/* Forma orgânica */}

        <svg
          viewBox="0 0 400 400"
          fill="none"
          className="absolute -bottom-32 -left-32 w-100 opacity-10"
        >
          <path
            d="M20 50C180 0 350 100 280 230C210 360 40 280 110 150C180 20 350 200 390 350"
            stroke="#FF6A00"
            strokeWidth="30"
            strokeLinecap="round"
          />
        </svg>

        <Sparkles
          size={85}
          strokeWidth={1}
          className="absolute right-[40%] top-[12%] hidden text-white/15 lg:block"
        />
      </div>

      {/* ==========================================
          CONTEÚDO PRINCIPAL
      ========================================== */}

      <div className="container-site relative py-14 sm:py-20 lg:py-24 xl:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14 xl:gap-20">
          {/* ==========================================
              COLUNA ESQUERDA — COPY
          ========================================== */}

          <div className="enrollment-reveal min-w-0">
            {/* Identificação das matrículas */}

            <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-secondary/40 bg-secondary px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-navy shadow-lg sm:px-5 sm:text-sm">
              <span className="relative flex size-2.5">
                <span className="absolute inline-flex size-full rounded-full bg-navy/40 opacity-75 motion-safe:animate-ping" />

                <span className="relative inline-flex size-2.5 rounded-full bg-navy" />
              </span>
              Matrículas abertas 2027
            </div>

            {/* Identificação da instituição */}

            <p className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-white/85 sm:text-sm">
              <span className="h-0.75 w-8 rounded-full bg-secondary" />
              Instituto Educacional Sara Camilo
            </p>

            {/* Título principal */}

            <h1
              id="enrollment-hero-title"
              className="max-w-3xl font-heading text-[40px] font-bold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-[58px] xl:text-[68px]"
            >
              Grandes futuros começam com{" "}
              <span className="relative inline-block text-secondary">
                pequenas descobertas.
                <svg
                  aria-hidden="true"
                  viewBox="0 0 350 18"
                  fill="none"
                  preserveAspectRatio="none"
                  className="absolute -bottom-2 left-0 h-3 w-full"
                >
                  <path
                    d="M4 12C90 0 260 0 346 12"
                    stroke="#00B2E3"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>

            {/* Descrição principal */}

            <p className="mt-8 max-w-2xl text-base leading-relaxed text-white/90 sm:text-lg lg:text-xl">
              Em 2027, proporcione ao seu filho uma educação que acolhe, inspira
              e transforma. Uma escola que valoriza cada descoberta, acompanha
              cada conquista e prepara crianças para novas possibilidades.
            </p>

            {/* Informação sobre etapas */}

            <p className="mt-5 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
              Educação Infantil e Ensino Fundamental, do{" "}
              <strong className="font-semibold text-white">
                Maternal 2 ao 5º ano
              </strong>
              , em Contagem – MG.
            </p>

            {/* ==========================================
                DIFERENCIAIS
            ========================================== */}

            <ul className="mt-8 grid gap-4">
              {highlights.map(item => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle2
                    size={23}
                    strokeWidth={2}
                    aria-hidden="true"
                    className="mt-0.5 shrink-0 text-secondary"
                  />

                  <span className="text-sm font-medium leading-relaxed text-white/95 sm:text-base">
                    {item}
                  </span>
                </li>
              ))}
            </ul>

            {/* ==========================================
                BOTÕES
            ========================================== */}

            <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
              <a
                href="#formulario-matriculas"
                className="group inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-secondary px-7 py-4 font-heading text-base font-semibold text-navy shadow-[0_8px_30px_rgba(255,106,0,0.3)] transition-colors duration-300 hover:bg-secondary-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                Quero saber mais
                <ArrowRight
                  size={21}
                  aria-hidden="true"
                  className="transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
                />
              </a>

              <a
                href="#agendar-visita"
                className="group inline-flex min-h-14 items-center justify-center gap-3 rounded-full border border-white/40 bg-white/10 px-7 py-4 font-heading text-base font-semibold text-white backdrop-blur-sm transition-colors duration-300 hover:bg-white hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                <CalendarDays size={21} aria-hidden="true" />
                Agendar uma visita
              </a>
            </div>

            {/* Informação complementar */}

            <div className="mt-7 flex items-center gap-2.5">
              <MapPin
                size={18}
                className="shrink-0 text-secondary"
                aria-hidden="true"
              />

              <p className="text-sm text-white/80">
                Bairro Milanez, Contagem – Minas Gerais
              </p>
            </div>
          </div>

          {/* ==========================================
              COLUNA DIREITA — FORMULÁRIO
          ========================================== */}

          <div
            id="formulario-matriculas"
            className="enrollment-reveal-delay relative mx-auto w-full max-w-130 scroll-mt-40 lg:mx-0 lg:justify-self-end"
          >
            {/* Decoração atrás do formulário */}

            <div
              aria-hidden="true"
              className="absolute -left-3 -top-3 -z-10 size-32 rounded-4xl bg-secondary sm:-left-5 sm:-top-5 sm:size-40"
            />

            <div
              aria-hidden="true"
              className="absolute -bottom-3 -right-3 -z-10 size-32 rounded-4xl bg-accent sm:-bottom-5 sm:-right-5 sm:size-40"
            />

            {/* Formulário de captação */}

            <EnrollmentForm />
          </div>
        </div>

        {/* ==========================================
            INDICADOR DE ROLAGEM
        ========================================== */}

        <div className="mt-14 hidden justify-center lg:flex">
          <a
            href="#etapas-de-ensino"
            aria-label="Conhecer as etapas de ensino"
            className="group flex flex-col items-center gap-2 text-white/70 transition-colors hover:text-white"
          >
            <span className="text-xs font-medium uppercase tracking-widest">
              Conheça nossa proposta
            </span>

            <ArrowDown
              size={22}
              aria-hidden="true"
              className="motion-safe:animate-bounce"
            />
          </a>
        </div>
      </div>

      {/* ==========================================
          BARRA DE CREDIBILIDADE
      ========================================== */}

      <div className="relative border-t border-white/10 bg-navy/85 backdrop-blur-md">
        <div className="container-site">
          <div className="grid grid-cols-2 divide-white/10 lg:grid-cols-4 lg:divide-x">
            {trustItems.map(item => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="flex flex-col items-center gap-3 px-3 py-7 text-center sm:px-5 lg:flex-row lg:items-center lg:gap-4 lg:py-8 lg:text-left"
                >
                  {/* Ícone */}

                  <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-secondary sm:size-14">
                    <Icon size={28} strokeWidth={1.8} aria-hidden="true" />
                  </div>

                  {/* Informação */}

                  <div>
                    <p className="font-heading text-base font-semibold leading-tight text-white sm:text-lg">
                      {item.title}
                    </p>

                    <p className="mt-1 text-xs leading-relaxed text-white/70 sm:text-sm">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
