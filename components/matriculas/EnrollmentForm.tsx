"use client";

import Link from "next/link";

import { useState, type FormEvent } from "react";

import {
  GraduationCap,
  User,
  Phone,
  CalendarDays,
  ChevronDown,
  ShieldCheck,
  ArrowRight,
  AlertCircle,
  MessageCircle,
} from "lucide-react";

import { FaWhatsapp } from "react-icons/fa";

// ==========================================
// CONFIGURAÇÕES
// ==========================================

const WHATSAPP_NUMBER = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").replace(
  /\D/g,
  ""
);

const ENROLLMENT_YEAR = 2027;

// ==========================================
// ETAPAS DE ENSINO
// ==========================================

const educationLevels = [
  {
    label: "Educação Infantil",
    options: ["Maternal 2", "Educação Infantil — outras turmas"],
  },
  {
    label: "Ensino Fundamental I",
    options: ["1º ano", "2º ano", "3º ano", "4º ano", "5º ano"],
  },
];

// ==========================================
// IDADES
// ==========================================

const ages = Array.from({ length: 11 }, (_, index) => index + 1);

// ==========================================
// TIPAGEM
// ==========================================

interface EnrollmentData {
  name: string;
  phone: string;
  age: string;
  educationLevel: string;
  consent: boolean;
}

// ==========================================
// ESTADO INICIAL
// ==========================================

const initialData: EnrollmentData = {
  name: "",
  phone: "",
  age: "",
  educationLevel: "",
  consent: false,
};

// ==========================================
// ESTILIZAÇÃO DOS CAMPOS
// ==========================================

const inputClassName =
  "min-h-13 w-full rounded-xl border border-primary/15 bg-surface/40 py-3.5 pl-12 pr-4 text-sm text-primary outline-none transition-all duration-200 placeholder:text-muted/60 hover:border-primary/30 focus:border-accent focus:bg-white focus:ring-4 focus:ring-accent/10";

const labelClassName = "mb-2 block text-sm font-semibold text-primary";

const iconClassName =
  "pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-primary/50";

// ==========================================
// MÁSCARA DE TELEFONE
// ==========================================

function formatPhone(value: string): string {
  const digits = value.replace(/\D/g, "").slice(0, 11);

  if (!digits) return "";

  if (digits.length <= 2) {
    return `(${digits}`;
  }

  const ddd = digits.slice(0, 2);
  const number = digits.slice(2);

  if (number.length <= 4) {
    return `(${ddd}) ${number}`;
  }

  const prefixLength = number.length > 8 ? 5 : 4;

  return `(${ddd}) ${number.slice(
    0,
    prefixLength
  )}-${number.slice(prefixLength)}`;
}

// ==========================================
// COMPONENTE PRINCIPAL
// ==========================================

export default function EnrollmentForm() {
  const [formData, setFormData] = useState<EnrollmentData>(initialData);

  const [error, setError] = useState("");

  // ==========================================
  // ATUALIZAÇÃO DOS CAMPOS
  // ==========================================

  function updateField<K extends keyof EnrollmentData>(
    field: K,
    value: EnrollmentData[K]
  ) {
    setFormData(previous => ({
      ...previous,
      [field]: value,
    }));

    setError("");
  }

  // ==========================================
  // ENVIO PARA O WHATSAPP
  // ==========================================

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setError("");

    const name = formData.name.trim();

    const phone = formData.phone.replace(/\D/g, "");

    // Validação do número da escola

    if (!/^55[1-9]\d{9,10}$/.test(WHATSAPP_NUMBER)) {
      setError("O WhatsApp da escola está temporariamente indisponível.");

      return;
    }

    // Validação do responsável

    if (name.length < 3) {
      setError("Por favor, informe o nome do responsável.");

      return;
    }

    // Validação do telefone

    if (!/^[1-9]\d{9,10}$/.test(phone)) {
      setError("Por favor, informe um telefone válido com DDD.");

      return;
    }

    // Validação da idade

    if (!formData.age) {
      setError("Selecione a idade da criança.");

      return;
    }

    // Validação da etapa de ensino

    if (!formData.educationLevel) {
      setError("Selecione a etapa de ensino desejada.");

      return;
    }

    // Autorização de contato

    if (!formData.consent) {
      setError("Autorize o contato da escola para continuar.");

      return;
    }

    // ==========================================
    // MENSAGEM PERSONALIZADA
    // ==========================================

    const message = [
      `Olá! Gostaria de receber informações sobre as matrículas de ${ENROLLMENT_YEAR} do Instituto Educacional Sara Camilo.`,
      "",
      `*MATRÍCULAS ${ENROLLMENT_YEAR}*`,
      "",
      `*Nome do responsável:* ${name}`,
      `*WhatsApp:* ${formData.phone}`,
      `*Idade da criança em ${ENROLLMENT_YEAR}:* ${formData.age}`,
      `*Etapa de ensino:* ${formData.educationLevel}`,
      "",
      "Gostaria de saber mais sobre os valores, a disponibilidade de vagas e o processo de matrícula.",
      "",
      "_Contato realizado através do site oficial._",
    ].join("\n");

    // ==========================================
    // URL DO WHATSAPP
    // ==========================================

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      message
    )}`;

    // Redirecionamento para o WhatsApp

    window.location.assign(whatsappUrl);
  }

  return (
    <div className="relative overflow-hidden rounded-[28px] border border-primary/10 bg-white p-6 text-primary shadow-[0_20px_70px_rgba(0,0,0,0.2)] sm:rounded-4xl sm:p-8">
      {/* ==========================================
          ELEMENTOS DECORATIVOS
      ========================================== */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-16 size-48 rounded-full bg-accent/10"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-8 -top-8 size-24 rounded-full bg-secondary/10"
      />

      {/* ==========================================
          CABEÇALHO
      ========================================== */}

      <div className="relative mb-6">
        <div className="mb-4 flex size-14 items-center justify-center rounded-2xl bg-secondary/10 text-secondary">
          <GraduationCap size={30} strokeWidth={1.8} aria-hidden="true" />
        </div>

        <div className="mb-3 flex items-center gap-2">
          <span className="h-0.75 w-6 rounded-full bg-secondary" />

          <span className="text-xs font-bold uppercase tracking-widest text-primary">
            Ano letivo {ENROLLMENT_YEAR}
          </span>
        </div>

        <h2 className="font-heading text-3xl font-bold leading-tight text-primary sm:text-[34px]">
          Vamos construir o{" "}
          <span className="text-secondary">futuro juntos?</span>
        </h2>

        <p className="mt-3 text-sm leading-relaxed text-muted">
          Preencha seus dados e converse com nossa equipe para saber mais sobre
          as matrículas de 2027.
        </p>
      </div>

      {/* ==========================================
          FORMULÁRIO
      ========================================== */}

      <form
        id="enrollment-form"
        onSubmit={handleSubmit}
        className="relative space-y-4"
      >
        {/* ==========================================
            NOME DO RESPONSÁVEL
        ========================================== */}

        <div>
          <label htmlFor="enrollment-name" className={labelClassName}>
            Nome do responsável <span className="text-secondary">*</span>
          </label>

          <div className="relative">
            <User aria-hidden="true" className={iconClassName} />

            <input
              id="enrollment-name"
              name="name"
              type="text"
              autoComplete="name"
              placeholder="Digite seu nome completo"
              value={formData.name}
              onChange={event => updateField("name", event.target.value)}
              minLength={3}
              maxLength={100}
              required
              className={inputClassName}
            />
          </div>
        </div>

        {/* ==========================================
            WHATSAPP
        ========================================== */}

        <div>
          <label htmlFor="enrollment-phone" className={labelClassName}>
            Seu WhatsApp <span className="text-secondary">*</span>
          </label>

          <div className="relative">
            <Phone aria-hidden="true" className={iconClassName} />

            <input
              id="enrollment-phone"
              name="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel-national"
              placeholder="(31) 99999-9999"
              value={formData.phone}
              onChange={event =>
                updateField("phone", formatPhone(event.target.value))
              }
              maxLength={15}
              required
              className={inputClassName}
            />
          </div>
        </div>

        {/* ==========================================
            IDADE DA CRIANÇA
        ========================================== */}

        <div>
          <label htmlFor="enrollment-age" className={labelClassName}>
            Idade da criança em {ENROLLMENT_YEAR}{" "}
            <span className="text-secondary">*</span>
          </label>

          <div className="relative">
            <CalendarDays aria-hidden="true" className={iconClassName} />

            <select
              id="enrollment-age"
              name="age"
              value={formData.age}
              onChange={event => updateField("age", event.target.value)}
              required
              className={`${inputClassName} cursor-pointer appearance-none pr-10`}
            >
              <option value="" disabled>
                Selecione a idade
              </option>

              {ages.map(age => (
                <option
                  key={age}
                  value={`${age} ${age === 1 ? "ano" : "anos"}`}
                >
                  {age} {age === 1 ? "ano" : "anos"}
                </option>
              ))}

              <option value="12 anos ou mais">12 anos ou mais</option>
            </select>

            <ChevronDown
              size={18}
              aria-hidden="true"
              className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-primary/50"
            />
          </div>
        </div>

        {/* ==========================================
            ETAPA DE ENSINO
        ========================================== */}

        <div>
          <label htmlFor="enrollment-level" className={labelClassName}>
            Etapa de ensino desejada <span className="text-secondary">*</span>
          </label>

          <div className="relative">
            <GraduationCap aria-hidden="true" className={iconClassName} />

            <select
              id="enrollment-level"
              name="educationLevel"
              value={formData.educationLevel}
              onChange={event =>
                updateField("educationLevel", event.target.value)
              }
              required
              className={`${inputClassName} cursor-pointer appearance-none pr-10`}
            >
              <option value="" disabled>
                Selecione uma opção
              </option>

              {educationLevels.map(group => (
                <optgroup key={group.label} label={group.label}>
                  {group.options.map(level => (
                    <option key={level} value={level}>
                      {level}
                    </option>
                  ))}
                </optgroup>
              ))}

              <option value="Preciso de orientação">
                Não sei — preciso de orientação
              </option>
            </select>

            <ChevronDown
              size={18}
              aria-hidden="true"
              className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-primary/50"
            />
          </div>
        </div>

        {/* ==========================================
            AUTORIZAÇÃO DE CONTATO
        ========================================== */}

        <div className="flex items-start gap-3 pt-2">
          <input
            id="enrollment-consent"
            name="consent"
            type="checkbox"
            checked={formData.consent}
            onChange={event => updateField("consent", event.target.checked)}
            required
            className="mt-0.5 size-4 shrink-0 cursor-pointer rounded border-primary/20 accent-primary"
          />

          <div className="text-xs leading-relaxed text-muted">
            <label htmlFor="enrollment-consent" className="cursor-pointer">
              Autorizo o contato da escola sobre as matrículas de 2027 e declaro
              que li a{" "}
            </label>

            <Link
              href="/politica-de-privacidade"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-primary underline underline-offset-2 transition-colors hover:text-secondary"
            >
              Política de Privacidade.
            </Link>
          </div>
        </div>

        {/* ==========================================
            MENSAGEM DE ERRO
        ========================================== */}

        {error && (
          <div
            role="alert"
            className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700"
          >
            <AlertCircle
              size={19}
              className="mt-0.5 shrink-0"
              aria-hidden="true"
            />

            <p>{error}</p>
          </div>
        )}

        {/* ==========================================
            BOTÃO DE CONVERSÃO
        ========================================== */}

        <button
          id="enrollment-whatsapp-conversion"
          type="submit"
          className="group flex min-h-15 w-full cursor-pointer items-center justify-center gap-3 rounded-full bg-secondary px-5 py-4 font-heading text-base font-semibold text-navy shadow-[0_8px_25px_rgba(255,106,0,0.25)] transition-all duration-300 hover:bg-secondary-hover hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary motion-safe:active:scale-[0.98]"
        >
          <FaWhatsapp size={24} className="shrink-0" aria-hidden="true" />

          <span>Quero saber mais pelo WhatsApp</span>

          <ArrowRight
            size={20}
            aria-hidden="true"
            className="hidden shrink-0 transition-transform group-hover:translate-x-1 sm:block motion-reduce:transition-none"
          />
        </button>

        {/* ==========================================
            INFORMAÇÕES COMPLEMENTARES
        ========================================== */}

        <div className="space-y-2 pt-1">
          <div className="flex items-center justify-center gap-2">
            <ShieldCheck
              size={16}
              className="shrink-0 text-primary"
              aria-hidden="true"
            />

            <p className="text-center text-[11px] text-muted">
              Respeitamos a privacidade da sua família.
            </p>
          </div>

          <div className="flex items-center justify-center gap-2">
            <MessageCircle
              size={15}
              className="shrink-0 text-primary"
              aria-hidden="true"
            />

            <p className="text-center text-[11px] text-muted">
              Atendimento diretamente com a secretaria.
            </p>
          </div>
        </div>
      </form>
    </div>
  );
}
