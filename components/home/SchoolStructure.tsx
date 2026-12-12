"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

import { motion, AnimatePresence, useReducedMotion } from "motion/react";

import {
  ArrowRight,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  X,
  ZoomIn,
  School,
  BookOpen,
  Utensils,
  Trophy,
  Heart,
  Sparkles,
} from "lucide-react";

// ==========================================
// FOTOGRAFIAS DA ESTRUTURA
// ==========================================

const gallery = [
  {
    src: "/images/structure/patio.webp",
    title: "Área de recreação",
    alt: "Área de recreação escolar",
  },
  {
    src: "/images/structure/sala-de-aula.webp",
    title: "Salas de aula",
    alt: "Ambiente de aprendizado escolar",
  },
  {
    src: "/images/structure/refeitorio.webp",
    title: "Refeitório",
    alt: "Espaço destinado à alimentação escolar",
  },
  {
    src: "/images/structure/quadra.webp",
    title: "Espaço esportivo",
    alt: "Espaço destinado às atividades esportivas",
  },
];

// ==========================================
// CARACTERÍSTICAS DA ESTRUTURA
// ==========================================

const features = [
  {
    icon: School,
    title: "Área de recreação",
  },
  {
    icon: BookOpen,
    title: "Salas de aula",
  },
  {
    icon: Utensils,
    title: "Espaço para alimentação",
  },
  {
    icon: Trophy,
    title: "Atividades físicas",
  },
  {
    icon: Heart,
    title: "Ambiente acolhedor",
  },
  {
    icon: Sparkles,
    title: "Espaços para descobertas",
  },
];

// ==========================================
// COMPONENTE PRINCIPAL
// ==========================================

export default function SchoolStructure() {
  const reduceMotion = useReducedMotion();

  const [activeImage, setActiveImage] = useState<number | null>(null);

  // ==========================================
  // CONTROLES DA GALERIA
  // ==========================================

  function nextImage() {
    setActiveImage(current =>
      current === null ? null : (current + 1) % gallery.length
    );
  }

  function previousImage() {
    setActiveImage(current =>
      current === null ? null : (current - 1 + gallery.length) % gallery.length
    );
  }

  const isOpen = activeImage !== null;

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setActiveImage(null);
      }

      if (event.key === "ArrowRight") {
        nextImage();
      }

      if (event.key === "ArrowLeft") {
        previousImage();
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;

      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  // ==========================================
  // RENDERIZAÇÃO
  // ==========================================

  return (
    <>
      <section
        id="estrutura"
        aria-labelledby="structure-title"
        className="relative isolate overflow-hidden bg-white py-16 md:py-24 lg:py-28"
      >
        {/* ==========================================
            ELEMENTOS DECORATIVOS
        ========================================== */}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
        >
          <div className="absolute -right-40 -top-56 size-125 rounded-full bg-surface" />

          <div className="absolute -bottom-48 -left-40 size-100 rounded-full bg-surface/70" />

          <svg
            viewBox="0 0 500 400"
            fill="none"
            className="absolute -bottom-56 -right-36 w-137.5"
          >
            <path
              d="M0 320C100 80 420 -30 440 150C460 330 160 350 190 170"
              stroke="#FF6A00"
              strokeWidth="38"
              strokeLinecap="round"
            />
          </svg>

          <div
            className="absolute left-[3%] top-[12%] h-32 w-32 opacity-10"
            style={{
              backgroundImage:
                "radial-gradient(circle, #00B2E3 2px, transparent 2px)",
              backgroundSize: "16px 16px",
            }}
          />
        </div>

        <div className="container-site">
          <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            {/* ==========================================
                CONTEÚDO INSTITUCIONAL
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
                duration: reduceMotion ? 0 : 0.65,
              }}
              className="text-center lg:text-left"
            >
              {/* Identificação */}

              <div className="mb-6 inline-flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="h-1 w-8 rounded-full bg-secondary"
                />

                <span className="rounded-full bg-surface px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-primary sm:text-sm">
                  Nossa estrutura
                </span>
              </div>

              {/* Título */}

              <h2
                id="structure-title"
                className="font-heading text-[clamp(2.3rem,4vw,3.8rem)] font-bold leading-[1.1] tracking-tight text-primary"
              >
                Um espaço para aprender,
                <span className="mt-1 block text-secondary">
                  brincar e crescer.
                </span>
              </h2>

              {/* Descrição */}

              <p className="mt-6 text-base leading-relaxed text-muted md:text-lg">
                Cada descoberta faz parte de uma grande jornada. Conheça os
                ambientes do Instituto Educacional Sara Camilo e descubra onde
                seu filho poderá viver novas experiências em 2027.
              </p>

              {/* ==========================================
                  CARACTERÍSTICAS
              ========================================== */}

              <div className="mt-9 grid grid-cols-2 gap-x-4 gap-y-7 sm:grid-cols-3">
                {features.map((feature, index) => {
                  const Icon = feature.icon;

                  return (
                    <motion.div
                      key={feature.title}
                      initial={{
                        opacity: reduceMotion ? 1 : 0,
                        y: reduceMotion ? 0 : 15,
                      }}
                      whileInView={{
                        opacity: 1,
                        y: 0,
                      }}
                      viewport={{ once: true }}
                      transition={{
                        duration: reduceMotion ? 0 : 0.4,
                        delay: reduceMotion ? 0 : index * 0.07,
                      }}
                      className="group flex flex-col items-center text-center"
                    >
                      <div className="mb-3 flex size-19 items-center justify-center rounded-3xl bg-surface transition-transform duration-300 group-hover:-translate-y-1 motion-reduce:transition-none">
                        <Icon
                          size={35}
                          strokeWidth={1.7}
                          aria-hidden="true"
                          className={
                            index % 2 === 0 ? "text-secondary" : "text-primary"
                          }
                        />
                      </div>

                      <h3 className="max-w-37.5 font-heading text-base font-semibold leading-tight text-primary sm:text-lg">
                        {feature.title}
                      </h3>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>

            {/* ==========================================
                GALERIA DE FOTOGRAFIAS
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
                duration: reduceMotion ? 0 : 0.65,
              }}
              className="relative"
            >
              {/* Moldura decorativa */}

              <div
                aria-hidden="true"
                className="absolute -right-2 -top-3 h-[65%] w-[96%] rotate-2 rounded-[40px] bg-secondary sm:-right-3 sm:-top-4"
              />

              {/* Detalhes laranjas */}

              <svg
                aria-hidden="true"
                viewBox="0 0 80 80"
                fill="none"
                className="absolute -right-4 -top-12 z-20 hidden w-16 sm:block"
              >
                <path
                  d="M20 40L28 12M40 45L60 20M48 62L75 54"
                  stroke="#FF6A00"
                  strokeWidth="7"
                  strokeLinecap="round"
                />
              </svg>

              <div className="relative grid grid-cols-3 gap-3 sm:gap-4">
                {gallery.map((photo, index) => (
                  <button
                    key={photo.src}
                    type="button"
                    onClick={() => setActiveImage(index)}
                    aria-label={`Ampliar fotografia: ${photo.title}`}
                    className={`group relative cursor-pointer overflow-hidden border-4 border-white bg-surface shadow-[0_8px_25px_rgba(19,62,124,0.15)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary ${
                      index === 0
                        ? "col-span-3 aspect-16/10 rounded-4xl sm:rounded-[40px]"
                        : "aspect-square rounded-[18px] sm:aspect-4/3 sm:rounded-3xl"
                    }`}
                  >
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes={
                        index === 0
                          ? "(max-width: 1023px) 100vw, 55vw"
                          : "(max-width: 1023px) 33vw, 18vw"
                      }
                      className="object-cover transition-transform duration-700 group-hover:scale-110 motion-reduce:transition-none"
                    />

                    {/* Overlay */}

                    <div className="absolute inset-0 bg-linear-to-t from-black/70 via-transparent to-transparent" />

                    {/* Ícone de ampliação */}

                    <span className="absolute right-3 top-3 flex size-9 items-center justify-center rounded-full bg-white/90 text-primary shadow-md transition-colors group-hover:bg-secondary sm:size-11">
                      <ZoomIn size={20} aria-hidden="true" />
                    </span>

                    {/* Legenda */}

                    <span
                      className={`absolute inset-x-0 bottom-0 text-left font-heading font-semibold text-white ${
                        index === 0
                          ? "p-5 text-xl sm:p-7 sm:text-2xl"
                          : "p-2 text-xs sm:p-4 sm:text-base"
                      }`}
                    >
                      {photo.title}
                    </span>
                  </button>
                ))}
              </div>

              <p className="mt-4 text-center text-xs text-muted sm:text-sm">
                Clique nas fotografias para ampliar.
              </p>
            </motion.div>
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
            className="relative isolate mt-14 overflow-hidden rounded-4xl bg-primary px-6 py-9 text-white shadow-xl sm:px-10 lg:mt-20 lg:rounded-[40px]"
          >
            {/* Background */}

            <div
              aria-hidden="true"
              className="absolute inset-0 -z-10 bg-linear-to-r from-primary to-navy"
            />

            <div
              aria-hidden="true"
              className="absolute -right-16 -top-24 -z-10 size-64 rounded-full border-30 border-accent/15"
            />

            <div className="flex flex-col items-center gap-7 text-center lg:flex-row lg:justify-between lg:text-left">
              {/* Ano letivo */}

              <div className="flex shrink-0 items-center gap-4">
                <CalendarDays
                  size={58}
                  strokeWidth={1.5}
                  aria-hidden="true"
                  className="text-white"
                />

                <div className="text-left">
                  <p className="font-heading text-xl font-semibold sm:text-2xl">
                    Matrículas abertas
                  </p>

                  <p className="font-heading text-6xl font-bold leading-none text-secondary sm:text-7xl">
                    2027
                  </p>
                </div>
              </div>

              {/* Divisor */}

              <div
                aria-hidden="true"
                className="hidden h-20 w-px bg-white/25 xl:block"
              />

              {/* Chamada */}

              <div className="max-w-md">
                <h3 className="font-heading text-2xl font-semibold leading-tight sm:text-3xl">
                  Venha conhecer de perto a nossa escola!
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-white/80">
                  Do Maternal 2 ao 5º ano do Ensino Fundamental.
                </p>
              </div>

              {/* Botão */}

              <Link
                href="/matriculas#agendar-visita"
                className="group inline-flex min-h-16 w-full shrink-0 items-center justify-center gap-3 rounded-full bg-secondary px-7 py-4 font-heading text-lg font-semibold text-navy shadow-lg transition-colors duration-300 hover:bg-secondary-hover sm:w-auto"
              >
                <CalendarDays size={22} aria-hidden="true" />
                Agendar uma visita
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

      {/* ==========================================
          LIGHTBOX DA GALERIA
      ========================================== */}

      <AnimatePresence>
        {activeImage !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Galeria de fotografias da escola"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              duration: reduceMotion ? 0 : 0.2,
            }}
            onClick={() => setActiveImage(null)}
            className="fixed inset-0 z-100 flex items-center justify-center bg-black/95 p-4 backdrop-blur-md"
          >
            {/* Fechar */}

            <button
              type="button"
              autoFocus
              onClick={() => setActiveImage(null)}
              aria-label="Fechar galeria"
              className="absolute right-5 top-5 z-20 flex size-12 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
            >
              <X size={28} />
            </button>

            {/* Imagem ampliada */}

            <div
              onClick={event => event.stopPropagation()}
              className="relative w-full max-w-5xl"
            >
              <div className="relative h-[65dvh] w-full">
                <Image
                  key={gallery[activeImage].src}
                  src={gallery[activeImage].src}
                  alt={gallery[activeImage].alt}
                  fill
                  sizes="100vw"
                  className="object-contain"
                />
              </div>

              {/* Navegação */}

              <div className="mt-5 flex items-center justify-between gap-4 text-white">
                <button
                  type="button"
                  onClick={previousImage}
                  aria-label="Fotografia anterior"
                  className="flex size-12 shrink-0 cursor-pointer items-center justify-center rounded-full bg-white/10 hover:bg-white/20"
                >
                  <ChevronLeft size={27} />
                </button>

                <div aria-live="polite" className="text-center">
                  <p className="font-heading text-lg font-semibold sm:text-2xl">
                    {gallery[activeImage].title}
                  </p>

                  <p className="mt-1 text-sm text-white/60">
                    {activeImage + 1} / {gallery.length}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={nextImage}
                  aria-label="Próxima fotografia"
                  className="flex size-12 shrink-0 cursor-pointer items-center justify-center rounded-full bg-white/10 hover:bg-white/20"
                >
                  <ChevronRight size={27} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
