"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import { motion, useReducedMotion } from "motion/react";

import {
  Award,
  Blocks,
  GraduationCap,
  HeartHandshake,
  Play,
  Video,
  ArrowRight,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

// ==========================================
// DADOS DA SEÇÃO
// ==========================================

const stats = [
  {
    icon: Award,
    value: "30 anos",
    title: "De história e dedicação",
    description: "Uma trajetória dedicada à educação e à formação de gerações.",
    color: "text-secondary",
    background: "bg-secondary/10",
    line: "bg-secondary",
  },
  {
    icon: Blocks,
    value: "Maternal 2",
    title: "Os primeiros passos",
    description:
      "Um universo de descobertas, experiências e novas aprendizagens.",
    color: "text-primary",
    background: "bg-accent/15",
    line: "bg-accent",
  },
  {
    icon: GraduationCap,
    value: "Até o 5º ano",
    title: "Ensino Fundamental I",
    description:
      "Conhecimento e desenvolvimento em cada etapa da vida escolar.",
    color: "text-secondary",
    background: "bg-secondary/10",
    line: "bg-secondary",
  },
  {
    icon: HeartHandshake,
    value: "Acolhimento",
    title: "Educação que transforma",
    description:
      "Valorizando o aprendizado, o respeito e o potencial de cada criança.",
    color: "text-primary",
    background: "bg-accent/15",
    line: "bg-accent",
  },
];

// ==========================================
// PILARES INSTITUCIONAIS
// ==========================================

const pillars = [
  "Aprendizagem significativa",
  "Desenvolvimento integral da criança",
  "Acolhimento e respeito às individualidades",
  "Parceria entre escola e família",
];

// ==========================================
// CONFIGURAÇÕES DO VÍDEO
// ==========================================

const institutionalVideo = {
  src: "/videos/institucional/conheca-nossa-escola.mp4",
  poster: "/images/institucional/capa-video.webp",
  duration: "01:01",
};

// ==========================================
// COMPONENTE STATS
// ==========================================

export default function Stats() {
  const reduceMotion = useReducedMotion();

  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <section
      id="nossa-historia"
      aria-labelledby="stats-title"
      className="relative isolate overflow-hidden bg-surface py-16 md:py-24 lg:py-28"
    >
      {/* ==========================================
          ELEMENTOS DECORATIVOS
      ========================================== */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <svg
          viewBox="0 0 400 400"
          fill="none"
          className="absolute -left-48 top-10 w-87.5 opacity-[0.08]"
        >
          <path
            d="M20 50C180 0 350 100 280 230C210 360 40 280 110 150C180 20 350 200 390 350"
            stroke="#133E7C"
            strokeWidth="35"
            strokeLinecap="round"
          />
        </svg>

        <svg
          viewBox="0 0 400 400"
          fill="none"
          className="absolute -bottom-48 -right-40 w-105 opacity-15"
        >
          <path
            d="M10 300C50 100 320 20 330 180C340 340 100 350 130 180C160 10 350 100 400 230"
            stroke="#FF6A00"
            strokeWidth="30"
            strokeLinecap="round"
          />
        </svg>

        <div
          className="absolute right-[8%] top-8 h-28 w-28 opacity-15"
          style={{
            backgroundImage:
              "radial-gradient(circle, #00B2E3 2px, transparent 2px)",
            backgroundSize: "15px 15px",
          }}
        />

        <Sparkles
          size={100}
          strokeWidth={1}
          className="absolute bottom-[20%] left-[4%] text-secondary/15"
        />
      </div>

      <div className="container-site">
        {/* ==========================================
            CABEÇALHO DA SEÇÃO
        ========================================== */}

        <motion.div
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
            amount: 0.2,
          }}
          transition={{
            duration: reduceMotion ? 0 : 0.6,
          }}
          className="mx-auto mb-12 max-w-3xl text-center md:mb-16"
        >
          <div className="mb-4 inline-flex items-center gap-2">
            <span className="h-0.75 w-7 rounded-full bg-secondary" />

            <span className="text-xs font-semibold uppercase tracking-[0.15em] text-primary sm:text-sm">
              Uma história que transforma vidas
            </span>

            <span className="h-0.75 w-7 rounded-full bg-secondary" />
          </div>

          <h2
            id="stats-title"
            className="font-heading text-3xl font-bold leading-tight text-primary sm:text-4xl lg:text-5xl"
          >
            Educação que faz a{" "}
            <span className="relative inline-block text-primary">
              diferença
              <svg
                aria-hidden="true"
                viewBox="0 0 250 15"
                fill="none"
                preserveAspectRatio="none"
                className="absolute -bottom-1 left-0 h-2.5 w-full"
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

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted md:text-lg">
            Há 30 anos, construindo histórias e contribuindo para a formação de
            crianças preparadas para descobrir e transformar o mundo.
          </p>
        </motion.div>

        {/* ==========================================
            APRESENTAÇÃO INSTITUCIONAL
        ========================================== */}

        <div className="mb-16 grid items-center gap-10 lg:mb-20 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14 xl:gap-20">
          {/* ==========================================
              COLUNA ESQUERDA — VÍDEO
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
            viewport={{
              once: true,
              amount: 0.15,
            }}
            transition={{
              duration: reduceMotion ? 0 : 0.6,
            }}
            className="relative min-w-0"
          >
            {/* Decorações externas */}

            <div
              aria-hidden="true"
              className="absolute -left-3 -top-3 -z-10 h-32 w-32 rounded-[30px] bg-secondary sm:-left-5 sm:-top-5 sm:size-40"
            />

            <div
              aria-hidden="true"
              className="absolute -bottom-3 -right-3 -z-10 size-32 rounded-[30px] bg-accent sm:-bottom-5 sm:-right-5 sm:size-40"
            />

            {/* Container do player */}

            <div className="relative aspect-video overflow-hidden rounded-3xl border-4 border-white bg-navy shadow-[0_20px_60px_rgba(19,62,124,0.18)] sm:rounded-4xl">
              {isPlaying ? (
                <video
                  src={institutionalVideo.src}
                  poster={institutionalVideo.poster}
                  controls
                  autoPlay
                  playsInline
                  preload="metadata"
                  aria-label="Vídeo institucional do Instituto Educacional Sara Camilo"
                  className="absolute inset-0 size-full bg-black object-contain"
                >
                  Seu navegador não suporta a reprodução de vídeos.
                </video>
              ) : (
                <button
                  type="button"
                  onClick={() => setIsPlaying(true)}
                  aria-label="Reproduzir vídeo institucional do Instituto Sara Camilo"
                  className="group absolute inset-0 size-full cursor-pointer overflow-hidden focus-visible:outline-4 focus-visible:outline-offset-[-6px] focus-visible:outline-accent"
                >
                  {/* Capa */}

                  <Image
                    src={institutionalVideo.poster}
                    alt="Apresentação do Instituto Educacional Sara Camilo"
                    fill
                    sizes="(max-width: 1024px) 100vw, 60vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none"
                  />

                  {/* Overlay */}

                  <div className="absolute inset-0 bg-black/30 transition-colors duration-300 group-hover:bg-black/40" />

                  <div className="absolute inset-0 bg-linear-to-t from-black/75 via-transparent to-black/20" />

                  {/* Identificação superior */}

                  <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-2 text-xs font-semibold text-white backdrop-blur-md sm:left-6 sm:top-6 sm:px-4">
                    <Video size={17} aria-hidden="true" />
                    Vídeo institucional
                  </div>

                  {/* Botão Play */}

                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="relative flex size-20 items-center justify-center sm:size-24">
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 rounded-full border-2 border-white/60 motion-safe:animate-ping"
                      />

                      <span className="relative flex size-16 items-center justify-center rounded-full bg-secondary text-white shadow-2xl transition-transform duration-300 group-hover:scale-110 sm:size-20 motion-reduce:transition-none">
                        <Play
                          size={32}
                          fill="currentColor"
                          strokeWidth={1.5}
                          className="ml-1"
                          aria-hidden="true"
                        />
                      </span>
                    </div>
                  </div>

                  {/* Informações inferiores */}

                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 text-left sm:p-6">
                    <div>
                      <p className="font-heading text-lg font-semibold text-white sm:text-2xl">
                        Conheça nossa escola
                      </p>

                      <p className="mt-1 hidden text-sm text-white/85 sm:block">
                        Instituto Educacional Sara Camilo
                      </p>
                    </div>

                    <span className="shrink-0 rounded-lg bg-black/50 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-sm">
                      {institutionalVideo.duration}
                    </span>
                  </div>
                </button>
              )}
            </div>

            {/* Legenda do vídeo */}

            <div className="mt-7 flex items-center justify-center gap-2 text-center text-xs font-medium text-primary sm:text-sm">
              <Video
                size={18}
                className="shrink-0 text-secondary"
                aria-hidden="true"
              />
              Conheça um pouco da nossa história.
            </div>
          </motion.div>

          {/* ==========================================
              COLUNA DIREITA — CONTEÚDO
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
            viewport={{
              once: true,
              amount: 0.15,
            }}
            transition={{
              duration: reduceMotion ? 0 : 0.6,
              delay: reduceMotion ? 0 : 0.1,
            }}
          >
            {/* Identificação */}

            <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-secondary/10 px-4 py-2 text-xs font-bold uppercase tracking-wider text-primary">
              <Award size={18} className="text-secondary" aria-hidden="true" />
              Conheça o IESC
            </div>

            {/* Título */}

            <h3 className="font-heading text-3xl font-bold leading-[1.15] text-primary sm:text-4xl xl:text-[42px]">
              30 anos ensinando, acolhendo e{" "}
              <span className="text-secondary">transformando.</span>
            </h3>

            {/* Apresentação */}

            <p className="mt-6 text-base leading-relaxed text-muted md:text-lg">
              Cada criança carrega um universo de possibilidades. No Instituto
              Educacional Sara Camilo, acreditamos que educar é incentivar
              descobertas, cultivar valores e acompanhar cada conquista.
            </p>

            <p className="mt-4 text-base leading-relaxed text-muted">
              Do Maternal 2 ao 5º ano do Ensino Fundamental, buscamos
              proporcionar uma experiência escolar acolhedora, significativa e
              dedicada ao desenvolvimento de cada aluno.
            </p>

            {/* Pilares */}

            <ul className="mt-7 space-y-3.5">
              {pillars.map(pillar => (
                <li key={pillar} className="flex items-center gap-3">
                  <CheckCircle2
                    size={22}
                    strokeWidth={2}
                    className="shrink-0 text-secondary"
                    aria-hidden="true"
                  />

                  <span className="text-sm font-medium leading-relaxed text-primary sm:text-base">
                    {pillar}
                  </span>
                </li>
              ))}
            </ul>

            {/* CTA */}

            <Link
              href="/#sobre-nos"
              className="group mt-8 inline-flex min-h-14 w-full items-center justify-center gap-3 rounded-full bg-primary px-7 py-4 font-heading text-base font-semibold text-white shadow-lg transition-colors duration-300 hover:bg-navy focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary sm:w-auto"
            >
              Conheça nossa história
              <ArrowRight
                size={21}
                aria-hidden="true"
                className="transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
              />
            </Link>
          </motion.div>
        </div>

        {/* ==========================================
            GRID DE CARDS
        ========================================== */}

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {stats.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.article
                key={item.value}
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
                  duration: reduceMotion ? 0 : 0.5,
                  delay: reduceMotion ? 0 : index * 0.1,
                  ease: "easeOut",
                }}
                className="group relative flex h-full flex-col items-center overflow-hidden rounded-[28px] border border-primary/5 bg-white px-6 py-9 text-center shadow-[0_8px_30px_rgba(19,62,124,0.05)] transition-[transform,box-shadow] duration-300 hover:-translate-y-2 hover:shadow-[0_15px_40px_rgba(19,62,124,0.12)] motion-reduce:hover:translate-y-0"
              >
                {/* Decoração */}

                <div
                  aria-hidden="true"
                  className={`absolute -right-10 -top-10 size-28 rounded-full ${item.background} transition-transform duration-500 group-hover:scale-125`}
                />

                {/* Ícone */}

                <div
                  className={`relative mb-6 flex size-19 items-center justify-center rounded-3xl ${item.background} transition-transform duration-300 group-hover:-rotate-6 motion-reduce:group-hover:rotate-0`}
                >
                  <Icon
                    size={36}
                    strokeWidth={1.8}
                    aria-hidden="true"
                    className={item.color}
                  />
                </div>

                {/* Informação principal */}

                <h3 className="relative font-heading text-3xl font-bold leading-tight text-primary xl:text-[34px]">
                  {item.value}
                </h3>

                {/* Subtítulo */}

                <p className="mt-3 text-sm font-semibold text-primary">
                  {item.title}
                </p>

                {/* Descrição */}

                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                  {item.description}
                </p>

                {/* Linha decorativa */}

                <span
                  aria-hidden="true"
                  className={`mt-6 h-1 w-10 rounded-full ${item.line} transition-all duration-300 group-hover:w-16`}
                />
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
