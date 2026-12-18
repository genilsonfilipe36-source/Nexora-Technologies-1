import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Instagram,
  Loader2,
  MapPin,
  MessageCircle,
  Send,
} from 'lucide-react';
import { QUOTE_SERVICE_OPTIONS } from '../data/nexoraData';
import {
  buildWhatsAppUrl,
  GENERAL_WHATSAPP_MESSAGE,
  NEXORA_INSTAGRAM_HANDLE,
  NEXORA_INSTAGRAM_URL,
  NEXORA_WHATSAPP_DISPLAY,
} from '../utils/whatsapp';

interface ContactPageProps {
  initialService?: string;
}

interface FormState {
  fullName: string;
  phone: string;
  email: string;
  company: string;
  service: string;
  description: string;
}

interface SubmitSuccess {
  referenceId: string;
  createdAt: string;
  summary: FormState;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[+\d][\d\s()-]{6,22}$/;

export const ContactPage: React.FC<ContactPageProps> = ({ initialService }) => {
  const defaultService =
    initialService && (QUOTE_SERVICE_OPTIONS as readonly string[]).includes(initialService)
      ? initialService
      : QUOTE_SERVICE_OPTIONS[0];

  const [form, setForm] = useState<FormState>({
    fullName: '',
    phone: '',
    email: '',
    company: '',
    service: defaultService,
    description: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState<SubmitSuccess | null>(null);

  useEffect(() => {
    if (initialService && (QUOTE_SERVICE_OPTIONS as readonly string[]).includes(initialService)) {
      setForm((prev) => ({ ...prev, service: initialService }));
    }
  }, [initialService]);

  const validateClient = (): boolean => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};
    if (form.fullName.trim().length < 3) {
      nextErrors.fullName = 'Indique o seu nome completo (mínimo 3 caracteres).';
    }
    if (!PHONE_RE.test(form.phone.trim())) {
      nextErrors.phone = 'Indique um número de telefone ou WhatsApp válido.';
    }
    if (!EMAIL_RE.test(form.email.trim())) {
      nextErrors.email = 'Indique um endereço de e-mail válido.';
    }
    if (!form.service) {
      nextErrors.service = 'Selecione o serviço pretendido.';
    }
    if (form.description.trim().length < 15) {
      nextErrors.description = 'Descreva brevemente o projeto (mínimo 15 caracteres).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormState]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (formError) setFormError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    if (!validateClient()) return;

    setSubmitting(true);
    try {
      const response = await fetch('/api/quotes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const payload = await response.json().catch(() => ({}));

      if (!response.ok) {
        if (payload?.fieldErrors && typeof payload.fieldErrors === 'object') {
          setErrors(payload.fieldErrors);
        }
        setFormError(
          payload?.error ||
            'Não foi possível enviar o pedido neste momento. Tente novamente ou use o WhatsApp.',
        );
        return;
      }

      setSubmitted({
        referenceId: payload.referenceId,
        createdAt: payload.createdAt,
        summary: { ...form },
      });
      setForm({
        fullName: '',
        phone: '',
        email: '',
        company: '',
        service: QUOTE_SERVICE_OPTIONS[0],
        description: '',
      });
      setErrors({});
    } catch {
      setFormError(
        'Sem ligação ao servidor para registar o pedido. Verifique a sua ligação ou envie diretamente pelo WhatsApp.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  const buildSubmittedWhatsAppMessage = (data: SubmitSuccess) =>
    `Olá, NEXORA Technologies! Acabei de enviar um pedido de orçamento no website (Ref: ${data.referenceId}).\n\nNome: ${data.summary.fullName}\nServiço: ${data.summary.service}${
      data.summary.company ? `\nEmpresa: ${data.summary.company}` : ''
    }\nDescrição: ${data.summary.description}`;

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#071426] pb-16 pt-28 text-white sm:pt-32 lg:pb-20 lg:pt-36">
        <div className="nexora-grid-pattern pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-medium text-[#00C2FF]">Contactos</p>
          <h1 className="text-balance mt-3 max-w-3xl font-display text-[clamp(2rem,3.6vw,3.25rem)] font-bold leading-[1.1] tracking-tight text-white">
            Vamos conversar sobre o seu próximo projeto tecnológico
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300">
            Solicite um orçamento através do formulário abaixo ou fale diretamente com a equipa da
            NEXORA Technologies pelo WhatsApp ou Instagram.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="bg-[#F3F6FA] py-16 lg:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Official Contact Channels */}
          <aside className="space-y-6 lg:col-span-4">
            <div className="rounded-2xl border border-slate-200 bg-white p-7">
              <h2 className="font-display text-xl font-bold tracking-tight text-[#071426]">
                NEXORA Technologies
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Tecnologia que transforma. Soluções que impulsionam.
              </p>

              <div className="mt-6 space-y-4 border-t border-slate-200 pt-6">
                <a
                  href={buildWhatsAppUrl(GENERAL_WHATSAPP_MESSAGE)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-3.5 rounded-xl border border-slate-200 bg-[#F3F6FA]/70 p-4 transition-colors hover:border-[#1769FF] hover:bg-white"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#1769FF] text-white">
                    <MessageCircle className="h-5 w-5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-medium text-slate-500">WhatsApp oficial</p>
                    <p className="mt-0.5 font-display text-sm font-bold tabular-nums text-[#071426]">
                      {NEXORA_WHATSAPP_DISPLAY}
                    </p>
                  </div>
                  <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-slate-400 transition-colors group-hover:text-[#1769FF]" />
                </a>

                <a
                  href={NEXORA_INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-3.5 rounded-xl border border-slate-200 bg-[#F3F6FA]/70 p-4 transition-colors hover:border-[#1769FF] hover:bg-white"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#071426] text-[#00C2FF]">
                    <Instagram className="h-5 w-5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-medium text-slate-500">Instagram</p>
                    <p className="mt-0.5 font-display text-sm font-bold text-[#071426]">
                      {NEXORA_INSTAGRAM_HANDLE}
                    </p>
                  </div>
                  <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-slate-400 transition-colors group-hover:text-[#1769FF]" />
                </a>

                <div className="flex items-start gap-3.5 px-1 pt-1">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#1769FF]" />
                  <div>
                    <p className="text-xs font-medium text-slate-500">Atuação</p>
                    <p className="mt-0.5 text-sm font-medium text-[#071426]">
                      Angola · Atendimento presencial e remoto
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-[#071426]/10 bg-[#071426] p-7 text-white">
              <h3 className="font-display text-base font-bold">Resposta rápida pelo WhatsApp</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Se preferir uma conversa imediata para tirar dúvidas ou enviar referências visuais,
                o WhatsApp é o canal mais direto.
              </p>
              <a
                href={buildWhatsAppUrl(GENERAL_WHATSAPP_MESSAGE)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#1769FF] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1e73ff]"
              >
                <MessageCircle className="h-4 w-4" />
                Iniciar conversa no WhatsApp
              </a>
            </div>
          </aside>

          {/* Quote Request Form */}
          <div id="formulario-orcamento" className="scroll-mt-24 lg:col-span-8">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 lg:p-10">
              {submitted ? (
                <div className="animate-fade-up py-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-700">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <h2 className="mt-5 font-display text-2xl font-bold tracking-tight text-[#071426]">
                    Solicitação registada com sucesso
                  </h2>
                  <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-[15px]">
                    O seu pedido de orçamento para{' '}
                    <strong className="font-semibold text-[#071426]">
                      {submitted.summary.service}
                    </strong>{' '}
                    foi guardado no servidor da NEXORA Technologies.
                  </p>

                  <div className="mt-6 rounded-xl border border-slate-200 bg-[#F3F6FA] p-5">
                    <dl className="grid grid-cols-1 gap-4 text-sm sm:grid-cols-2">
                      <div>
                        <dt className="text-xs text-slate-500">Referência do pedido</dt>
                        <dd className="mt-1 font-display font-bold tabular-nums text-[#071426]">
                          {submitted.referenceId}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-slate-500">E-mail de contacto</dt>
                        <dd className="mt-1 font-medium text-[#071426]">
                          {submitted.summary.email}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                    <a
                      href={buildWhatsAppUrl(buildSubmittedWhatsAppMessage(submitted))}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#1769FF] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1e73ff]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Enviar também resumo pelo WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmitted(null)}
                      className="inline-flex min-h-[46px] items-center justify-center rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-[#071426] transition-colors hover:bg-slate-50"
                    >
                      Enviar nova solicitação
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <h2 className="font-display text-2xl font-bold tracking-tight text-[#071426]">
                    Formulário de solicitação de orçamento
                  </h2>
                  <p className="mt-2 text-sm text-slate-600">
                    Preencha os campos abaixo com os detalhes do seu projeto. Os campos assinalados
                    com * são obrigatórios.
                  </p>

                  {formError && (
                    <div
                      role="alert"
                      className="mt-6 flex flex-col gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800 sm:flex-row sm:items-start sm:justify-between"
                    >
                      <div className="flex items-start gap-3">
                        <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                        <span>{formError}</span>
                      </div>
                      <a
                        href={buildWhatsAppUrl(
                          `Olá, NEXORA Technologies! Gostaria de solicitar um orçamento.\n\nNome: ${form.fullName || '-'}\nServiço: ${form.service}${form.company ? `\nEmpresa: ${form.company}` : ''}\nTelefone: ${form.phone || '-'}\nE-mail: ${form.email || '-'}\nDescrição: ${form.description || '-'}`,
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg bg-[#1769FF] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1e73ff]"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        Enviar pelo WhatsApp
                      </a>
                    </div>
                  )}

                  <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="fullName"
                          className="mb-1.5 block text-sm font-semibold text-[#071426]"
                        >
                          Nome completo *
                        </label>
                        <input
                          id="fullName"
                          name="fullName"
                          type="text"
                          required
                          value={form.fullName}
                          onChange={handleChange}
                          placeholder="Ex: Ana Paula Silva"
                          className={`w-full rounded-lg border px-3.5 py-2.5 text-sm text-[#071426] placeholder-slate-400 transition-colors focus:outline-none focus:ring-2 ${
                            errors.fullName
                              ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
                              : 'border-slate-300 focus:border-[#1769FF] focus:ring-[#1769FF]/20'
                          }`}
                        />
                        {errors.fullName && (
                          <p className="mt-1.5 text-xs font-medium text-red-600">
                            {errors.fullName}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="phone"
                          className="mb-1.5 block text-sm font-semibold text-[#071426]"
                        >
                          Número de telefone / WhatsApp *
                        </label>
                        <input
                          id="phone"
                          name="phone"
                          type="tel"
                          required
                          value={form.phone}
                          onChange={handleChange}
                          placeholder="Ex: +244 900 000 000"
                          className={`w-full rounded-lg border px-3.5 py-2.5 text-sm text-[#071426] placeholder-slate-400 transition-colors focus:outline-none focus:ring-2 ${
                            errors.phone
                              ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
                              : 'border-slate-300 focus:border-[#1769FF] focus:ring-[#1769FF]/20'
                          }`}
                        />
                        {errors.phone && (
                          <p className="mt-1.5 text-xs font-medium text-red-600">{errors.phone}</p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="email"
                          className="mb-1.5 block text-sm font-semibold text-[#071426]"
                        >
                          E-mail *
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          required
                          value={form.email}
                          onChange={handleChange}
                          placeholder="nome@empresa.ao"
                          className={`w-full rounded-lg border px-3.5 py-2.5 text-sm text-[#071426] placeholder-slate-400 transition-colors focus:outline-none focus:ring-2 ${
                            errors.email
                              ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
                              : 'border-slate-300 focus:border-[#1769FF] focus:ring-[#1769FF]/20'
                          }`}
                        />
                        {errors.email && (
                          <p className="mt-1.5 text-xs font-medium text-red-600">{errors.email}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="company"
                          className="mb-1.5 block text-sm font-semibold text-[#071426]"
                        >
                          Empresa <span className="font-normal text-slate-400">(opcional)</span>
                        </label>
                        <input
                          id="company"
                          name="company"
                          type="text"
                          value={form.company}
                          onChange={handleChange}
                          placeholder="Nome da sua empresa ou projeto"
                          className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-[#071426] placeholder-slate-400 transition-colors focus:border-[#1769FF] focus:outline-none focus:ring-2 focus:ring-[#1769FF]/20"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="service"
                        className="mb-1.5 block text-sm font-semibold text-[#071426]"
                      >
                        Serviço pretendido *
                      </label>
                      <select
                        id="service"
                        name="service"
                        required
                        value={form.service}
                        onChange={handleChange}
                        className={`w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-[#071426] transition-colors focus:outline-none focus:ring-2 ${
                          errors.service
                            ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
                            : 'border-slate-300 focus:border-[#1769FF] focus:ring-[#1769FF]/20'
                        }`}
                      >
                        {QUOTE_SERVICE_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                      {errors.service && (
                        <p className="mt-1.5 text-xs font-medium text-red-600">{errors.service}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="description"
                        className="mb-1.5 block text-sm font-semibold text-[#071426]"
                      >
                        Descrição do projeto *
                      </label>
                      <textarea
                        id="description"
                        name="description"
                        required
                        rows={5}
                        value={form.description}
                        onChange={handleChange}
                        placeholder="Conte-nos o objetivo do projeto, funcionalidades desejadas, prazos previstos ou qualquer detalhe relevante..."
                        className={`w-full resize-y rounded-lg border px-3.5 py-2.5 text-sm text-[#071426] placeholder-slate-400 transition-colors focus:outline-none focus:ring-2 ${
                          errors.description
                            ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
                            : 'border-slate-300 focus:border-[#1769FF] focus:ring-[#1769FF]/20'
                        }`}
                      />
                      {errors.description && (
                        <p className="mt-1.5 text-xs font-medium text-red-600">
                          {errors.description}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
                      <p className="text-xs text-slate-500">
                        Os seus dados são utilizados exclusivamente para responder ao seu pedido.
                      </p>
                      <button
                        type="submit"
                        disabled={submitting}
                        className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-lg bg-[#1769FF] px-7 py-3 text-sm font-semibold text-white transition-all hover:bg-[#1e73ff] hover:shadow-lg hover:shadow-[#1769FF]/25 disabled:cursor-not-allowed disabled:opacity-70"
                      >
                        {submitting ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin" />
                            A enviar solicitação...
                          </>
                        ) : (
                          <>
                            <Send className="h-4 w-4" />
                            Enviar solicitação
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
