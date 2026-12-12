"use client";

import Image from "next/image";
import Link from "next/link";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";

import {
  ArrowRight,
  CalendarDays,
  Menu,
  X,
  GraduationCap,
  ChevronRight,
} from "lucide-react";

import { FaInstagram } from "react-icons/fa";

// ==========================================
// CONFIGURAÇÕES
// ==========================================

const INSTAGRAM_URL = "https://www.instagram.com/institutosaracamilo/";

const navigation = [
  { label: "Início", href: "/" },
  { label: "Sobre nós", href: "/#sobre-nos" },
  { label: "Ensino", href: "/#ensino" },
  {
    label: "Proposta pedagógica",
    href: "/#proposta-pedagogica",
  },
  { label: "Estrutura", href: "/#estrutura" },
  { label: "Contato", href: "/#localizacao" },
];

// ==========================================
// HEADER
// ==========================================

export default function Header() {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();

  const [menuOpen, setMenuOpen] = useState(false);
  const [visible, setVisible] = useState(true);
  const [scrolled, setScrolled] = useState(false);

  const lastScrollY = useRef(0);
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  // ==========================================
  // SMART STICKY HEADER
  // ==========================================

  useEffect(() => {
    lastScrollY.current = Math.max(0, window.scrollY);

    let frame: number | null = null;

    const handleScroll = () => {
      if (frame !== null) return;

      frame = window.requestAnimationFrame(() => {
        const currentScrollY = Math.max(0, window.scrollY);

        const difference = currentScrollY - lastScrollY.current;

        setScrolled(currentScrollY > 20);

        // Sempre visível próximo ao topo
        if (currentScrollY <= 80) {
          setVisible(true);
          lastScrollY.current = currentScrollY;
        }

        // Mantém visível com menu aberto
        else if (menuOpen) {
          setVisible(true);
          lastScrollY.current = currentScrollY;
        }

        // Evita oscilações com pequenos movimentos
        else if (Math.abs(difference) >= 8) {
          setVisible(difference < 0);
          lastScrollY.current = currentScrollY;
        }

        frame = null;
      });
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);

      if (frame !== null) {
        window.cancelAnimationFrame(frame);
      }
    };
  }, [menuOpen]);

  // ==========================================
  // SIDEBAR E BLOQUEIO DE SCROLL
  // ==========================================

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!menuOpen || !dialog) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    if (!dialog.open) {
      dialog.showModal();
    }

    return () => {
      document.body.style.overflow = previousOverflow;

      if (dialog.open) {
        dialog.close();
      }

      menuButtonRef.current?.focus({
        preventScroll: true,
      });
    };
  }, [menuOpen]);

  // ==========================================
  // FECHAR SIDEBAR NO DESKTOP
  // ==========================================

  useEffect(() => {
    const media = window.matchMedia("(min-width: 1280px)");

    const handleResize = () => {
      if (media.matches) {
        setMenuOpen(false);
      }
    };

    media.addEventListener("change", handleResize);

    return () => {
      media.removeEventListener("change", handleResize);
    };
  }, []);

  // ==========================================
  // FUNÇÕES AUXILIARES
  // ==========================================

  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }

    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const openMenu = () => {
    setVisible(true);
    setMenuOpen(true);
  };

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <>
      {/* ==========================================
          HEADER PRINCIPAL
      ========================================== */}

      <motion.header
        ref={headerRef}
        initial={false}
        animate={{
          y: visible || menuOpen ? "0%" : "-100%",
        }}
        transition={{
          duration: reduceMotion ? 0 : 0.35,
          ease: [0.22, 1, 0.36, 1],
        }}
        onFocusCapture={() => setVisible(true)}
        className={`sticky top-0 z-50 w-full bg-white ${
          scrolled ? "shadow-lg" : "shadow-sm"
        }`}
      >
        {/* ==========================================
            TOP BAR
        ========================================== */}

        <div className="bg-navy text-white">
          <div className="container-site flex min-h-10 items-center justify-center gap-4 py-2 md:justify-between">
            <Link
              href="/matricula-2027"
              className="group flex items-center gap-2 text-xs font-medium sm:text-sm"
            >
              <GraduationCap size={18} className="shrink-0 text-secondary" />

              <span>
                Matrículas abertas para{" "}
                <strong className="text-accent">2027!</strong>
              </span>

              <ArrowRight
                size={15}
                className="hidden transition-transform group-hover:translate-x-1 sm:block"
              />
            </Link>

            <div className="hidden items-center gap-3 md:flex">
              <span className="text-xs text-white/80">
                Acompanhe nossas redes sociais
              </span>

              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram da escola"
                className="flex size-7 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-secondary hover:text-navy"
              >
                <FaInstagram size={15} />
              </a>
            </div>
          </div>
        </div>

        {/* ==========================================
            NAVEGAÇÃO PRINCIPAL
        ========================================== */}

        <div className="border-b-2 border-accent bg-white">
          <div className="container-site flex min-h-24 items-center justify-between gap-3 lg:min-h-28">
            {/* LOGO */}

            <Link
              href="/"
              aria-label="Instituto Sara Camilo - Início"
              className="shrink-0"
            >
              <Image
                src="/images/logo.png"
                alt="Instituto Educacional Sara Camilo"
                width={150}
                height={150}
                preload
                className="size-18 rounded-lg object-contain lg:size-24"
              />
            </Link>

            {/* MENU DESKTOP */}

            <nav
              aria-label="Navegação principal"
              className="hidden items-center gap-5 xl:flex 2xl:gap-7"
            >
              {navigation.map(item => {
                const active = isActive(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className="group relative whitespace-nowrap py-3 text-sm font-medium text-primary transition-colors hover:text-navy"
                  >
                    {item.label}

                    <span
                      className={`absolute bottom-1 left-0 h-0.75 rounded-full bg-secondary transition-all duration-300 ${
                        active ? "w-full" : "w-0 group-hover:w-full"
                      }`}
                    />
                  </Link>
                );
              })}
            </nav>

            {/* BOTÕES */}

            <div className="flex shrink-0 items-center gap-2 sm:gap-3">
              {/* CTA DESKTOP */}

              <Link
                href="/matricula-2027"
                className="group hidden items-center gap-2 rounded-full bg-secondary px-5 py-3.5 text-sm font-semibold text-white transition-all hover:bg-secondary-hover hover:shadow-lg xl:inline-flex"
              >
                <CalendarDays size={18} />
                Matrículas para 2027
                <ArrowRight
                  size={17}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>

              {/* CTA MOBILE */}

              <Link
                href="/matricula-2027"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-secondary px-4 py-3 text-xs font-semibold text-white transition-colors hover:bg-secondary-hover sm:px-5 sm:text-sm xl:hidden"
              >
                <CalendarDays size={16} className="hidden sm:block" />
                Matrículas para 2027
              </Link>

              {/* MENU HAMBÚRGUER */}

              <button
                ref={menuButtonRef}
                type="button"
                onClick={openMenu}
                aria-label="Abrir menu de navegação"
                aria-expanded={menuOpen}
                aria-haspopup="dialog"
                aria-controls="mobile-sidebar"
                className="flex size-11 items-center justify-center rounded-xl bg-surface text-primary transition-colors hover:bg-primary hover:text-white xl:hidden"
              >
                <Menu size={26} />
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* ==========================================
          SIDEBAR MOBILE
      ========================================== */}

      <dialog
        ref={dialogRef}
        id="mobile-sidebar"
        aria-labelledby="sidebar-title"
        onCancel={event => {
          event.preventDefault();
          closeMenu();
        }}
        className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none overflow-hidden bg-transparent p-0 backdrop:bg-transparent"
      >
        <AnimatePresence>
          {menuOpen && (
            <div className="absolute inset-0">
              {/* OVERLAY */}

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{
                  duration: reduceMotion ? 0 : 0.3,
                }}
                onClick={closeMenu}
                aria-hidden="true"
                className="absolute inset-0 bg-navy/65 backdrop-blur-sm"
              />

              {/* PAINEL LATERAL */}

              <motion.aside
                initial={{
                  x: reduceMotion ? 0 : "100%",
                }}
                animate={{ x: 0 }}
                exit={{ x: "100%" }}
                transition={{
                  duration: reduceMotion ? 0 : 0.35,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="absolute inset-y-0 right-0 flex h-full w-[88%] max-w-95 flex-col bg-white shadow-2xl"
              >
                {/* CABEÇALHO DA SIDEBAR */}

                <div className="relative shrink-0 overflow-hidden bg-navy px-5 py-5 text-white">
                  {/* Elemento decorativo */}

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-16 -top-20 size-48 rounded-full border-20 border-secondary/30"
                  />

                  <div className="relative flex items-center justify-between gap-3">
                    <Link
                      href="/"
                      onClick={closeMenu}
                      className="flex items-center gap-3"
                    >
                      <Image
                        src="/images/logo.png"
                        alt="Instituto Sara Camilo"
                        width={75}
                        height={75}
                        className="size-16 rounded-lg object-contain"
                      />

                      <div>
                        <p
                          id="sidebar-title"
                          className="font-heading text-xl font-semibold leading-tight"
                        >
                          Instituto
                          <br />
                          Sara Camilo
                        </p>

                        <span className="text-xs text-accent">
                          30 anos de história
                        </span>
                      </div>
                    </Link>

                    <button
                      type="button"
                      onClick={closeMenu}
                      aria-label="Fechar menu"
                      autoFocus
                      className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-white/10 transition-colors hover:bg-secondary hover:text-navy"
                    >
                      <X size={24} />
                    </button>
                  </div>
                </div>

                {/* CONTEÚDO COM SCROLL */}

                <div className="flex-1 overflow-y-auto overscroll-contain px-5 py-6">
                  <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-muted">
                    Navegação
                  </p>

                  <nav
                    aria-label="Navegação mobile"
                    className="flex flex-col gap-2"
                  >
                    {navigation.map((item, index) => {
                      const active = isActive(item.href);

                      return (
                        <motion.div
                          key={item.href}
                          initial={{
                            opacity: reduceMotion ? 1 : 0,
                            x: reduceMotion ? 0 : 20,
                          }}
                          animate={{
                            opacity: 1,
                            x: 0,
                          }}
                          transition={{
                            duration: reduceMotion ? 0 : 0.25,
                            delay: reduceMotion ? 0 : 0.08 + index * 0.045,
                          }}
                        >
                          <Link
                            href={item.href}
                            onClick={closeMenu}
                            aria-current={active ? "page" : undefined}
                            className={`group flex items-center justify-between rounded-xl px-4 py-4 text-sm font-medium transition-colors ${
                              active
                                ? "bg-surface text-primary"
                                : "text-navy hover:bg-surface"
                            }`}
                          >
                            <span className="flex items-center gap-3">
                              <span
                                className={`size-2 rounded-full ${
                                  active ? "bg-secondary" : "bg-accent"
                                }`}
                              />

                              {item.label}
                            </span>

                            <ChevronRight
                              size={18}
                              className="text-primary transition-transform group-hover:translate-x-1"
                            />
                          </Link>
                        </motion.div>
                      );
                    })}
                  </nav>

                  {/* CARD DE MATRÍCULAS */}

                  <div className="relative mt-7 overflow-hidden rounded-2xl bg-primary p-5 text-white">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-12 -top-12 size-36 rounded-full border-15 border-secondary/40"
                    />

                    <div className="relative">
                      <div className="mb-4 flex size-12 items-center justify-center rounded-xl bg-white/10">
                        <GraduationCap size={27} className="text-accent" />
                      </div>

                      <span className="text-xs font-semibold uppercase tracking-wider text-accent">
                        Matrículas 2027
                      </span>

                      <h2 className="mt-2 font-heading text-3xl font-semibold">
                        O futuro começa aqui!
                      </h2>

                      <p className="mt-3 text-sm leading-relaxed text-white/85">
                        Do Maternal ao Ensino Fundamental I. Venha conhecer
                        nossa escola.
                      </p>

                      <Link
                        href="/matricula-2027"
                        onClick={closeMenu}
                        className="mt-5 flex items-center justify-center gap-2 rounded-full bg-secondary px-4 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-secondary-hover"
                      >
                        Matrículas para 2027
                        <ArrowRight size={18} />
                      </Link>
                    </div>
                  </div>
                </div>

                {/* RODAPÉ DA SIDEBAR */}

                <div className="shrink-0 border-t border-border bg-surface px-5 py-5">
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-3 text-sm font-medium text-primary"
                  >
                    <FaInstagram size={20} />
                    @institutosaracamilo
                  </a>

                  <p className="mt-3 text-center text-xs text-muted">
                    Instituto Educacional Sara Camilo
                  </p>
                </div>
              </motion.aside>
            </div>
          )}
        </AnimatePresence>
      </dialog>
    </>
  );
}
