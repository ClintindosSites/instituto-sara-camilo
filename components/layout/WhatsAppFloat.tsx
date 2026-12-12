"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

import { motion, AnimatePresence, useReducedMotion } from "motion/react";

import { X, ArrowUpRight, MessageCircle } from "lucide-react";

// ==========================================
// CONFIGURAÇÕES DO WHATSAPP
// ==========================================

const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "";

const whatsappMessage =
  "Olá! Acessei o site do Instituto Educacional Sara Camilo e gostaria de receber informações sobre as matrículas de 2027.";

const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
  whatsappMessage
)}`;

// ==========================================
// ÍCONE DO WHATSAPP
// ==========================================

function WhatsAppIcon({
  size = 30,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.095 3.2 5.076 4.487.709.306 1.262.489 1.693.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347M12.05 21.785h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884a9.82 9.82 0 016.988 2.9 9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884M20.463 3.488A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413" />
    </svg>
  );
}

// ==========================================
// COMPONENTE PRINCIPAL
// ==========================================

export default function WhatsAppFloat() {
  const [isOpen, setIsOpen] = useState(false);

  const reduceMotion = useReducedMotion();

  const toggleRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  // ==========================================
  // CONTROLE DE FOCO E TECLA ESCAPE
  // ==========================================

  useEffect(() => {
    if (!isOpen) return;

    closeRef.current?.focus();

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        toggleRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen]);

  const closeChat = () => {
    setIsOpen(false);
    toggleRef.current?.focus();
  };

  // Não exibe o componente sem um número configurado.

  if (!/^\d{10,15}$/.test(whatsappNumber)) {
    return null;
  }

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-4 sm:bottom-7 sm:right-7">
      {/* ==========================================
          JANELA DE ATENDIMENTO
      ========================================== */}

      <AnimatePresence>
        {isOpen && (
          <motion.section
            id="whatsapp-chat"
            aria-labelledby="whatsapp-chat-title"
            initial={{
              opacity: 0,
              y: reduceMotion ? 0 : 20,
              scale: reduceMotion ? 1 : 0.95,
            }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
            }}
            exit={{
              opacity: 0,
              y: reduceMotion ? 0 : 15,
              scale: reduceMotion ? 1 : 0.95,
            }}
            transition={{
              duration: reduceMotion ? 0 : 0.25,
              ease: "easeOut",
            }}
            className="w-[calc(100vw-40px)] max-w-87.5 origin-bottom-right overflow-hidden rounded-3xl border border-primary/10 bg-white shadow-[0_15px_60px_rgba(0,0,0,0.2)]"
          >
            {/* ==========================================
                CABEÇALHO DO CHAT
            ========================================== */}

            <div className="relative flex items-center gap-3 bg-primary px-5 py-5 text-white ">
              {/* Logo da escola */}

              <div className="relative size-13 shrink-0 overflow-hidden rounded-full border  bg-[#133e7c] p-2">
                <Image
                  src="/images/logo-white.webp"
                  alt="Instituto Sara Camilo"
                  fill
                  sizes="52px"
                  className="object-contain p-1.5"
                />
              </div>

              <div className="min-w-0 flex-1">
                <h2
                  id="whatsapp-chat-title"
                  className="font-heading text-lg font-semibold leading-tight"
                >
                  Instituto Sara Camilo
                </h2>

                <p className="mt-1 text-xs text-white/80">
                  Atendimento da secretaria
                </p>
              </div>

              <button
                ref={closeRef}
                type="button"
                onClick={closeChat}
                aria-label="Fechar janela de atendimento"
                className="flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-white/25 focus-visible:outline-2 focus-visible:outline-white"
              >
                <X size={19} />
              </button>
            </div>

            {/* ==========================================
                CORPO DO CHAT
            ========================================== */}

            <div className="relative isolate overflow-hidden bg-surface px-5 py-6">
              {/* Textura decorativa */}

              <div
                aria-hidden="true"
                className="absolute inset-0 -z-10 opacity-10"
                style={{
                  backgroundImage:
                    "radial-gradient(circle, #133E7C 1px, transparent 1px)",
                  backgroundSize: "18px 18px",
                }}
              />

              {/* Mensagem de boas-vindas */}

              <div className="relative rounded-2xl rounded-tl-sm bg-white p-4 shadow-sm">
                <p className="text-sm font-semibold text-primary">Olá! 👋</p>

                <p className="mt-2 text-sm leading-relaxed text-muted">
                  Seja bem-vindo ao Instituto Educacional Sara Camilo!
                </p>

                <p className="mt-3 text-sm leading-relaxed text-muted">
                  Gostaria de conhecer nossa escola ou receber informações sobre
                  as{" "}
                  <strong className="text-primary">matrículas de 2027?</strong>
                </p>

                <p className="mt-3 text-sm leading-relaxed text-muted">
                  Nossa equipe está à disposição para ajudar você.
                </p>
              </div>
            </div>

            {/* ==========================================
                BOTÃO DE CONVERSÃO
            ========================================== */}

            <div className="bg-white p-5">
              <a
                id="whatsapp-float-conversion"
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-h-13 w-full items-center justify-center gap-3 rounded-full bg-[#128C7E] px-5 py-3.5 font-heading text-base font-semibold text-white shadow-lg transition-colors duration-300 hover:bg-[#075E54] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#128C7E]"
              >
                <WhatsAppIcon size={23} />
                Iniciar conversa
                <ArrowUpRight
                  size={18}
                  aria-hidden="true"
                  className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none"
                />
              </a>

              <p className="mt-3 text-center text-[11px] leading-relaxed text-muted">
                Você será direcionado ao WhatsApp da escola.
              </p>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* ==========================================
          BOTÃO FLUTUANTE
      ========================================== */}

      <motion.div
        initial={{
          opacity: 0,
          y: reduceMotion ? 0 : 20,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: reduceMotion ? 0 : 0.5,
          delay: reduceMotion ? 0 : 0.8,
        }}
        className="flex items-center gap-3"
      >
        {/* Mensagem lateral — desktop */}

        <AnimatePresence>
          {!isOpen && (
            <motion.div
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              transition={{
                duration: reduceMotion ? 0 : 0.2,
              }}
              className="hidden rounded-xl border border-primary/10 bg-white px-4 py-3 shadow-lg md:block"
            >
              <div className="flex items-center gap-2">
                <MessageCircle
                  size={17}
                  className="text-[#128C7E]"
                  aria-hidden="true"
                />

                <span className="text-xs font-semibold text-primary">
                  Como podemos ajudar?
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Container do botão */}

        <div className="relative">
          {/* Efeito de pulsação */}

          {!isOpen && !reduceMotion && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 animate-ping rounded-full bg-[#25D366] opacity-25"
            />
          )}

          <motion.button
            ref={toggleRef}
            type="button"
            onClick={() => setIsOpen(previous => !previous)}
            aria-label={
              isOpen
                ? "Fechar atendimento pelo WhatsApp"
                : "Abrir atendimento pelo WhatsApp"
            }
            aria-expanded={isOpen}
            aria-controls={isOpen ? "whatsapp-chat" : undefined}
            whileHover={reduceMotion ? undefined : { scale: 1.07 }}
            whileTap={reduceMotion ? undefined : { scale: 0.95 }}
            className="relative flex size-15 cursor-pointer items-center justify-center rounded-full border-2 border-white bg-[#25D366] text-white shadow-[0_8px_30px_rgba(37,211,102,0.4)] transition-colors hover:bg-[#20BD5A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#128C7E] sm:size-17"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={isOpen ? "close" : "whatsapp"}
                initial={{
                  opacity: 0,
                  rotate: reduceMotion ? 0 : -30,
                }}
                animate={{
                  opacity: 1,
                  rotate: 0,
                }}
                exit={{
                  opacity: 0,
                  rotate: reduceMotion ? 0 : 30,
                }}
                transition={{
                  duration: reduceMotion ? 0 : 0.15,
                }}
              >
                {isOpen ? (
                  <X size={32} strokeWidth={2.2} />
                ) : (
                  <WhatsAppIcon size={33} />
                )}
              </motion.span>
            </AnimatePresence>
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
}
