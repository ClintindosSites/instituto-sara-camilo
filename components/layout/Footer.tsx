"use cache";

import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

import {
  ArrowRight,
  ArrowUpRight,
  ChevronRight,
  MapPin,
  Phone,
  Clock,
  Camera,
  Heart,
  GraduationCap,
  Code2,
} from "lucide-react";

// ==========================================
// INFORMAÇÕES INSTITUCIONAIS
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
};

const mapQuery = encodeURIComponent(
  `${school.name}, ${school.address}, ${school.neighborhood}, ${school.city}, Brasil`
);

const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${mapQuery}`;

// ==========================================
// LINKS DE NAVEGAÇÃO
// ==========================================

const navigationLinks = [
  { label: "Início", href: "/" },
  { label: "Sobre nós", href: "/#sobre-nos" },
  { label: "Nossa estrutura", href: "/#estrutura" },
  { label: "Depoimentos", href: "/#depoimentos" },
  { label: "Matrículas 2027", href: "/matriculas" },
  { label: "Perguntas frequentes", href: "/#faq" },
  { label: "Contato", href: "/#localizacao" },
];

// ==========================================
// LINKS DE ENSINO
// ==========================================

const educationLinks = [
  {
    label: "Educação Infantil",
    href: "/#educacao-infantil",
  },
  {
    label: "Ensino Fundamental",
    href: "/#ensino-fundamental",
  },
  {
    label: "Proposta pedagógica",
    href: "/#proposta-pedagogica",
  },
  {
    label: "Nossos diferenciais",
    href: "/#diferenciais",
  },
  {
    label: "Atividades escolares",
    href: "/#atividades",
  },
];

// ==========================================
// CLASSES COMPARTILHADAS
// ==========================================

const socialLinkClass =
  "flex size-11 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition-colors duration-300 hover:border-secondary hover:bg-secondary hover:text-navy focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white";

const contactLinkClass =
  "text-sm leading-relaxed text-white/85 transition-colors duration-300 hover:text-secondary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white";

// ==========================================
// COMPONENTE AUXILIAR — TÍTULO
// ==========================================

function FooterTitle({ children }: { children: ReactNode }) {
  return (
    <div className="mb-6">
      <h2 className="font-heading text-xl font-semibold text-white">
        {children}
      </h2>

      <div
        aria-hidden="true"
        className="mt-3 h-1 w-10 rounded-full bg-secondary"
      />
    </div>
  );
}

// ==========================================
// COMPONENTE AUXILIAR — LINKS
// ==========================================

interface FooterLinksProps {
  links: {
    label: string;
    href: string;
  }[];
}

function FooterLinks({ links }: FooterLinksProps) {
  return (
    <ul className="space-y-3.5">
      {links.map(link => (
        <li key={link.href}>
          <Link
            href={link.href}
            className="group inline-flex items-center gap-2 text-sm leading-relaxed text-white/85 transition-colors duration-300 hover:text-secondary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            <ChevronRight
              size={15}
              aria-hidden="true"
              className="shrink-0 text-secondary transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
            />

            {link.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

// ==========================================
// COMPONENTE AUXILIAR — CONTATO
// ==========================================

interface ContactItemProps {
  icon: ReactNode;
  title: string;
  children: ReactNode;
}

function ContactItem({ icon, title, children }: ContactItemProps) {
  return (
    <div className="flex items-start gap-3">
      <div
        aria-hidden="true"
        className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-secondary"
      >
        {icon}
      </div>

      <div className="min-w-0">
        <p className="mb-1 text-sm font-semibold text-white">{title}</p>

        {children}
      </div>
    </div>
  );
}

// ==========================================
// COMPONENTE PRINCIPAL
// ==========================================

export default function Footer() {
  const currentYear = 2026;

  return (
    <footer className="relative isolate overflow-hidden bg-primary text-white">
      {/* ==========================================
          ELEMENTOS DECORATIVOS
      ========================================== */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute -left-48 -top-48 size-125 rounded-full bg-accent/10 blur-3xl" />

        <div className="absolute -bottom-48 -right-48 size-125 rounded-full bg-secondary/10 blur-3xl" />

        {/* Traço orgânico */}

        <svg
          viewBox="0 0 500 400"
          fill="none"
          className="absolute -right-44 -top-44 w-125 opacity-15"
        >
          <path
            d="M20 300C100 30 430 -20 420 160C410 340 140 330 180 140"
            stroke="#FF6A00"
            strokeWidth="30"
            strokeLinecap="round"
          />
        </svg>

        <GraduationCap
          size={230}
          strokeWidth={0.7}
          className="absolute bottom-[8%] left-[3%] -rotate-12 text-white/5"
        />

        <Heart
          size={180}
          strokeWidth={0.7}
          className="absolute bottom-[10%] right-[5%] rotate-12 text-white/5"
        />
      </div>

      {/* ==========================================
          BANNER SUPERIOR DE MATRÍCULAS
      ========================================== */}

      <div className="container-site">
        <div className="flex flex-col items-start gap-6 border-b border-white/15 py-10 md:py-12 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <div className="flex size-16 shrink-0 items-center justify-center rounded-[20px] bg-white/10 text-secondary">
              <GraduationCap size={35} strokeWidth={1.8} aria-hidden="true" />
            </div>

            <div>
              <h2 className="font-heading text-2xl font-bold leading-tight md:text-3xl">
                Faça parte da nossa família!
              </h2>

              <p className="mt-2 text-sm leading-relaxed text-white/85 md:text-base">
                Matrículas abertas para 2027 — Maternal 2 ao 5º ano do Ensino
                Fundamental.
              </p>
            </div>
          </div>

          <Link
            href="/matriculas"
            className="group inline-flex min-h-14 w-full shrink-0 items-center justify-center gap-3 rounded-full bg-secondary px-7 py-4 font-heading text-base font-semibold text-navy shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-secondary-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:w-auto motion-reduce:transform-none"
          >
            Matricule seu filho
            <ArrowRight
              size={21}
              aria-hidden="true"
              className="transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
            />
          </Link>
        </div>
      </div>

      {/* ==========================================
          CONTEÚDO PRINCIPAL
      ========================================== */}

      <div className="container-site py-12 md:py-16 lg:py-20">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.2fr_0.85fr_1fr_1.2fr] lg:gap-8 xl:gap-12">
          {/* ==========================================
              COLUNA 01 — INSTITUCIONAL
          ========================================== */}

          <div className="min-w-0">
            {/* Logo branca e laranja */}

            <Link
              href="/"
              aria-label="Instituto Educacional Sara Camilo — Página inicial"
              className="inline-flex items-center justify-start rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <div className="relative h-44 w-52 sm:h-48 sm:w-56">
                <Image
                  src="/images/logo-orange-white.webp"
                  alt="Instituto Educacional Sara Camilo — 30 anos"
                  fill
                  sizes="(max-width: 640px) 208px, 224px"
                  className="object-contain object-left"
                />
              </div>
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-[1.9] text-white/85">
              Uma educação que acolhe, inspira e transforma. Acompanhamos cada
              etapa do desenvolvimento infantil, cultivando conhecimento,
              valores, descobertas e novas possibilidades.
            </p>

            <div className="mt-6 flex items-center gap-2.5">
              <Heart
                size={20}
                className="shrink-0 text-secondary"
                aria-hidden="true"
              />

              <span className="font-heading text-base font-medium text-white">
                Educar é transformar vidas.
              </span>
            </div>

            {/* Redes sociais e contato */}

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={school.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram do Instituto Sara Camilo"
                className={socialLinkClass}
              >
                <Camera size={21} aria-hidden="true" />
              </a>

              <a
                href={school.phoneLink}
                aria-label="Ligar para o Instituto Sara Camilo"
                className={socialLinkClass}
              >
                <Phone size={19} aria-hidden="true" />
              </a>

              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Localização do Instituto Sara Camilo no Google Maps"
                className={socialLinkClass}
              >
                <MapPin size={21} aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* ==========================================
              COLUNA 02 — NAVEGAÇÃO
          ========================================== */}

          <nav aria-label="Navegação do rodapé">
            <FooterTitle>Navegação</FooterTitle>

            <FooterLinks links={navigationLinks} />
          </nav>

          {/* ==========================================
              COLUNA 03 — ENSINO
          ========================================== */}

          <nav aria-label="Etapas de ensino e atividades">
            <FooterTitle>Nosso ensino</FooterTitle>

            <FooterLinks links={educationLinks} />

            {/* Informação complementar */}

            <div className="mt-7 rounded-2xl border border-white/10 bg-white/5 p-4">
              <div className="flex items-center gap-2">
                <GraduationCap
                  size={23}
                  className="shrink-0 text-secondary"
                  aria-hidden="true"
                />

                <span className="font-heading text-sm font-semibold text-white">
                  Educação de qualidade
                </span>
              </div>

              <p className="mt-2 text-xs leading-relaxed text-white/85">
                Do Maternal 2 ao 5º ano do Ensino Fundamental.
              </p>
            </div>
          </nav>

          {/* ==========================================
              COLUNA 04 — CONTATO
          ========================================== */}

          <div className="min-w-0">
            <FooterTitle>Fale conosco</FooterTitle>

            <div className="space-y-6">
              {/* Endereço */}

              <ContactItem
                icon={<MapPin size={21} />}
                title="Nossa localização"
              >
                <address className="text-sm not-italic leading-relaxed text-white/85">
                  {school.address}
                  <br />
                  Bairro {school.neighborhood}
                  <br />
                  {school.city}
                  <br />
                  CEP: {school.cep}
                </address>

                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-white underline decoration-secondary underline-offset-4 transition-colors hover:text-secondary"
                >
                  Ver no Google Maps
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </ContactItem>

              {/* Telefone */}

              <ContactItem icon={<Phone size={20} />} title="Telefone">
                <a href={school.phoneLink} className={contactLinkClass}>
                  {school.phone}
                </a>
              </ContactItem>

              {/* Horário */}

              <ContactItem
                icon={<Clock size={21} />}
                title="Horário de atendimento"
              >
                <p className="text-sm leading-relaxed text-white/85">
                  {school.openingHours}
                  <br />
                  {school.openingTime}
                </p>
              </ContactItem>

              {/* Instagram */}

              <ContactItem icon={<Camera size={21} />} title="Instagram">
                <a
                  href={school.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${contactLinkClass} break-all`}
                >
                  {school.instagramUser}
                </a>
              </ContactItem>
            </div>
          </div>
        </div>
      </div>

      {/* ==========================================
          BARRA INFERIOR
      ========================================== */}

      <div className="border-t border-white/10 bg-navy">
        <div className="container-site">
          <div className="flex flex-col items-center justify-between gap-5 py-6 text-center lg:flex-row lg:text-left">
            {/* Direitos reservados */}

            <p className="max-w-md text-xs leading-relaxed text-white/80">
              © {currentYear} Instituto Educacional Sara Camilo. Todos os
              direitos reservados.
            </p>

            {/* Links legais */}

            <nav
              aria-label="Informações legais"
              className="flex flex-wrap items-center justify-center gap-4"
            >
              <Link
                href="/politica-de-privacidade"
                className="text-xs text-white/80 transition-colors hover:text-secondary"
              >
                Política de Privacidade
              </Link>
            </nav>

            {/* Créditos de desenvolvimento */}

            <a
              href="https://clintindossites.com.br"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex flex-wrap items-center justify-center gap-1.5 text-xs text-white/80"
            >
              <Code2 size={17} className="text-secondary" aria-hidden="true" />
              Desenvolvido por
              <span className="font-semibold text-secondary transition-colors group-hover:text-white">
                Clintin dos Sites
              </span>
              <ArrowUpRight
                size={13}
                className="text-secondary"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
