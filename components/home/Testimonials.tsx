"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";

import { motion, useReducedMotion } from "motion/react";

import {
  ArrowRight,
  Play,
  Quote,
  Heart,
  CalendarDays,
  Sparkles,
  Users,
} from "lucide-react";

// ==========================================
// DEPOIMENTOS EM VÍDEO
// ==========================================

const testimonials = [
  {
    id: 1,
    video: "/videos/testimonials/depoimento-01.mp4",
    poster: "/images/testimonials/capa-01.webp",
    title: "Depoimento de família",
    duration: "1:42",
  },
  {
    id: 2,
    video: "/videos/testimonials/depoimento-02.mp4",
    poster: "/images/testimonials/capa-02.webp",
    title: "Depoimento de família",
    duration: "1:24",
  },
  {
    id: 3,
    video: "/videos/testimonials/depoimento-03.mp4",
    poster: "/images/testimonials/capa-03.webp",
    title: "Depoimento de família",
    duration: "0:43",
  },
];

// ==========================================
// COMPONENTE PRINCIPAL
// ==========================================

export default function Testimonials() {
  const reduceMotion = useReducedMotion();

  const videoRefs = useRef<Record<number, HTMLVideoElement | null>>({});

  const [startedVideos, setStartedVideos] = useState<number[]>([]);

  // ==========================================
  // CONTROLE DE REPRODUÇÃO
  // ==========================================

  function pauseOtherVideos(id: number) {
    Object.entries(videoRefs.current).forEach(([videoId, video]) => {
      if (Number(videoId) !== id) {
        video?.pause();
      }
    });
  }

  function playVideo(id: number) {
    pauseOtherVideos(id);

    setStartedVideos(previous =>
      previous.includes(id) ? previous : [...previous, id]
    );
  }

  // ==========================================
  // RENDERIZAÇÃO
  // ==========================================

  return (
    <section
      id="depoimentos"
      aria-labelledby="testimonials-title"
      className="relative isolate overflow-hidden bg-primary py-16 text-white md:py-24 lg:py-28"
    >
      {/* ==========================================
          ELEMENTOS DECORATIVOS
      ========================================== */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute inset-0 bg-linear-to-br from-primary via-primary to-navy" />

        {/* Traço orgânico superior */}

        <svg
          viewBox="0 0 500 400"
          fill="none"
          className="absolute -right-40 -top-48 w-125w-[650px]"
        >
          <path
            d="M0 320C100 80 420 -30 440 150C460 330 160 350 190 170"
            stroke="#FF6A00"
            strokeWidth="38"
            strokeLinecap="round"
          />
        </svg>

        {/* Traço orgânico inferior */}

        <svg
          viewBox="0 0 500 400"
          fill="none"
          className="absolute -bottom-48 -left-40 w-125 opacity-25"
        >
          <path
            d="M0 200C120 0 380 30 350 210C320 390 80 350 150 150"
            stroke="#00B2E3"
            strokeWidth="40"
            strokeLinecap="round"
          />
        </svg>

        {/* Aspas decorativas */}

        <Quote
          size={220}
          strokeWidth={1}
          className="absolute left-[3%] top-[8%] hidden -rotate-12 text-white/5 lg:block"
        />

        <Heart
          size={100}
          strokeWidth={1}
          className="absolute bottom-[15%] right-[5%] rotate-12 text-white/10"
        />

        <Sparkles
          size={55}
          strokeWidth={1.5}
          className="absolute right-[12%] top-[18%] hidden text-secondary/60 lg:block"
        />

        {/* Textura pontilhada */}

        <div
          className="absolute left-[5%] top-[45%] size-32 opacity-15"
          style={{
            backgroundImage:
              "radial-gradient(circle, #FFFFFF 2px, transparent 2px)",
            backgroundSize: "16px 16px",
          }}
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

          <div className="mb-6 inline-flex items-center gap-3">
            <span className="h-1 w-7 rounded-full bg-secondary" />

            <span className="rounded-full border border-white/15 bg-white/10 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white sm:text-sm">
              Depoimentos das famílias
            </span>

            <span className="h-1 w-7 rounded-full bg-secondary" />
          </div>

          {/* Título */}

          <h2
            id="testimonials-title"
            className="font-heading text-[clamp(2.5rem,5vw,4.5rem)] font-bold leading-tight tracking-tight"
          >
            Quem confia,{" "}
            <span className="relative inline-block text-secondary">
              recomenda!
              <svg
                aria-hidden="true"
                viewBox="0 0 400 20"
                preserveAspectRatio="none"
                fill="none"
                className="absolute -bottom-2 left-0 h-3 w-full"
              >
                <path
                  d="M5 14C100 0 300 0 395 14"
                  stroke="#00B2E3"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h2>

          <p className="mx-auto mt-7 max-w-3xl text-base leading-relaxed text-white/85 md:text-lg">
            A confiança das famílias faz parte da nossa história. Conheça as
            experiências de pais e responsáveis que escolheram o Instituto
            Educacional Sara Camilo para a educação de seus filhos.
          </p>
        </motion.div>

        {/* ==========================================
            GRID DE DEPOIMENTOS
        ========================================== */}

        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => {
            const hasStarted = startedVideos.includes(testimonial.id);

            return (
              <motion.article
                key={testimonial.id}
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
                  delay: reduceMotion ? 0 : index * 0.12,
                }}
                className="group relative mx-auto w-full max-w-85 overflow-hidden rounded-[30px] border-[5px] border-white bg-white shadow-2xl"
              >
                {/* ==========================================
                    PLAYER DE VÍDEO
                ========================================== */}

                <div className="relative aspect-9/16 overflow-hidden rounded-t-3xl bg-navy">
                  {hasStarted ? (
                    <video
                      ref={element => {
                        videoRefs.current[testimonial.id] = element;
                      }}
                      src={testimonial.video}
                      poster={testimonial.poster}
                      controls
                      autoPlay
                      playsInline
                      preload="metadata"
                      onPlay={() => pauseOtherVideos(testimonial.id)}
                      aria-label={testimonial.title}
                      className="absolute inset-0 h-full w-full object-contain"
                    />
                  ) : (
                    <button
                      type="button"
                      onClick={() => playVideo(testimonial.id)}
                      aria-label={`Reproduzir depoimento ${testimonial.id}`}
                      className="absolute inset-0 flex w-full cursor-pointer items-center justify-center overflow-hidden focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-accent"
                    >
                      {/* Capa do vídeo */}

                      <Image
                        src={testimonial.poster}
                        alt=""
                        fill
                        sizes="(max-width: 639px) 90vw, 340px"
                        className="object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none"
                      />

                      {/* Overlay */}

                      <div className="absolute inset-0 bg-black/20 transition-colors duration-300 group-hover:bg-black/10" />

                      <div className="absolute inset-0 bg-linear-to-t from-black/65 via-transparent to-black/10" />

                      {/* Aspas */}

                      <div className="absolute left-4 top-4 flex size-11 items-center justify-center rounded-2xl bg-white/90 text-primary shadow-lg">
                        <Quote size={23} aria-hidden="true" />
                      </div>

                      {/* Duração */}

                      <span className="absolute right-4 top-4 rounded-full bg-black/60 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-sm">
                        {testimonial.duration}
                      </span>

                      {/* Botão Play */}

                      <div className="relative z-10 flex size-20 items-center justify-center rounded-full border-4 border-white/40 bg-secondary text-white shadow-2xl transition-transform duration-300 group-hover:scale-110 motion-reduce:transition-none sm:size-24">
                        <Play
                          size={36}
                          fill="currentColor"
                          aria-hidden="true"
                          className="ml-1"
                        />
                      </div>

                      {/* Chamada inferior */}

                      <div className="absolute inset-x-0 bottom-6 px-4 text-center">
                        <p className="font-heading text-xl font-semibold text-white">
                          Histórias reais
                        </p>

                        <p className="mt-1 text-sm text-white/85">
                          Clique para assistir
                        </p>
                      </div>
                    </button>
                  )}
                </div>

                {/* ==========================================
                    IDENTIFICAÇÃO DO DEPOIMENTO
                ========================================== */}

                <div className="relative p-5 text-primary">
                  <div className="flex items-center gap-3">
                    <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-surface">
                      <Users
                        size={25}
                        strokeWidth={1.8}
                        className="text-secondary"
                        aria-hidden="true"
                      />
                    </div>

                    <div>
                      <h3 className="font-heading text-lg font-bold">
                        Família IESC
                      </h3>

                      <p className="text-xs text-muted">Pais e responsáveis</p>
                    </div>
                  </div>

                  <div className="mt-4 h-1 w-10 rounded-full bg-secondary" />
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
          className="mx-auto mt-14 max-w-4xl text-center md:mt-20"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-2.5 text-xs font-bold uppercase tracking-wider sm:text-sm">
            <CalendarDays
              size={19}
              className="text-secondary"
              aria-hidden="true"
            />
            Matrículas abertas 2027
          </div>

          <h3 className="font-heading text-[clamp(2rem,4vw,3.2rem)] font-bold leading-tight">
            Sua família também pode fazer parte{" "}
            <span className="text-secondary">dessa história!</span>
          </h3>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-white/85 md:text-lg">
            Venha conhecer nossa escola e descubra as possibilidades para uma
            nova etapa na educação do seu filho.
          </p>

          {/* Botões de conversão */}

          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/matriculas"
              className="group inline-flex min-h-16 w-full items-center justify-center gap-3 rounded-full bg-secondary px-8 py-4 font-heading text-lg font-semibold text-navy shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-secondary-hover sm:w-auto motion-reduce:hover:translate-y-0"
            >
              Quero matricular meu filho
              <ArrowRight
                size={23}
                aria-hidden="true"
                className="transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
              />
            </Link>

            <Link
              href="/matriculas#agendar-visita"
              className="inline-flex min-h-16 w-full items-center justify-center gap-3 rounded-full border-2 border-white/30 px-8 py-4 font-heading text-lg font-semibold text-white transition-colors duration-300 hover:bg-white/10 sm:w-auto"
            >
              <CalendarDays size={22} aria-hidden="true" />
              Agendar uma visita
            </Link>
          </div>

          <p className="mt-5 text-sm text-white/75">
            Do Maternal 2 ao 5º ano do Ensino Fundamental.
          </p>
        </motion.div>
      </div>

      {/* ==========================================
          DIVISOR INFERIOR
      ========================================== */}

      <svg
        aria-hidden="true"
        viewBox="0 0 1440 70"
        preserveAspectRatio="none"
        className="absolute inset-x-0 -bottom-px h-8 w-full md:h-14"
      >
        <path
          d="M0 35C240 80 480 0 720 35C960 70 1200 0 1440 35V70H0Z"
          fill="#00B2E3"
          opacity="0.5"
        />

        <path
          d="M0 50C240 95 480 15 720 50C960 85 1200 15 1440 50V70H0Z"
          fill="#FFFFFF"
        />
      </svg>
    </section>
  );
}
