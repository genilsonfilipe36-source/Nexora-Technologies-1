import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  MessageCircle,
  Users,
} from 'lucide-react';
import { SERVICE_DETAILS, type ServiceDetail } from '../data/serviceDetails';
import type { AppRoute } from '../hooks/useRouter';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { FaqAccordion } from '../components/FaqAccordion';
import { ProjectMockup } from '../components/ProjectMockup';
import { ServiceIcon } from '../components/ServiceIcon';

interface ServiceDetailPageProps {
  service: ServiceDetail;
  onNavigate: (route: AppRoute, options?: { hash?: string; service?: string }) => void;
}

export const ServiceDetailPage: React.FC<ServiceDetailPageProps> = ({
  service,
  onNavigate,
}) => {
  const currentIdx = SERVICE_DETAILS.findIndex((s) => s.slug === service.slug);
  const prevService = currentIdx > 0 ? SERVICE_DETAILS[currentIdx - 1] : null;
  const nextService =
    currentIdx < SERVICE_DETAILS.length - 1 ? SERVICE_DETAILS[currentIdx + 1] : null;

  return (
    <div className="animate-fade-up">
      {/* 1 & 2. Hero Section + Primary Visual */}
      <section className="relative overflow-hidden bg-[#071426] pb-16 pt-28 text-white sm:pt-32 lg:pb-24 lg:pt-36">
        <div
          className="nexora-grid-pattern pointer-events-none absolute inset-0 opacity-40"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -right-40 top-10 h-[440px] w-[440px] rounded-full bg-[#1769FF]/20 blur-[120px]"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav
            aria-label="Caminho de navegação"
            className="flex flex-wrap items-center gap-2 text-xs text-slate-400"
          >
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="transition-colors hover:text-white"
            >
              Início
            </a>
            <span aria-hidden="true">/</span>
            <a
              href="/servicos"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/servicos');
              }}
              className="transition-colors hover:text-white"
            >
              Serviços
            </a>
            <span aria-hidden="true">/</span>
            <span className="text-[#00C2FF]">{service.navTitle}</span>
          </nav>

          <div className="mt-8 grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-center lg:col-span-6">
              <div className="flex items-center gap-3 text-sm font-medium text-[#00C2FF]">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#00C2FF]/30 bg-[#1769FF]/15 text-[#00C2FF]">
                  <ServiceIcon icon={service.icon} className="h-4 w-4" />
                </span>
                <span className="tabular-nums">Serviço {service.index}</span>
                <span className="text-slate-500" aria-hidden="true">·</span>
                <span className="text-slate-300">{service.navSubtitle}</span>
              </div>

              <h1 className="text-balance mt-5 font-display text-[clamp(2rem,3.6vw,3.15rem)] font-bold leading-[1.1] tracking-tight text-white">
                {service.pageTitle}
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
                {service.heroSubtitle}
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href={buildWhatsAppUrl(service.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#1769FF] px-6 py-3 text-sm font-semibold text-white transition-all duration-150 hover:bg-[#1e73ff] hover:shadow-lg hover:shadow-[#1769FF]/30"
                >
                  <MessageCircle className="h-4 w-4" />
                  {service.ctaButtonLabel}
                </a>
                <button
                  type="button"
                  onClick={() =>
                    onNavigate('/contactos', {
                      hash: 'formulario-orcamento',
                      service: service.quoteServiceOption,
                    })
                  }
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-white/20 bg-white/[0.04] px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-[#00C2FF]/50 hover:bg-white/[0.08]"
                >
                  Pedir orçamento por formulário
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full min-h-[280px] overflow-hidden rounded-2xl border border-white/10 bg-[#0C1F3A] shadow-2xl shadow-black/40">
                <ProjectMockup
                  variant={
                    service.visualVariant === 'software'
                      ? 'service-software'
                      : service.visualVariant === 'tech'
                        ? 'service-tech'
                        : 'website'
                  }
                  image={service.image}
                  alt={service.imageAlt}
                  title={service.pageTitle}
                  className="h-full min-h-[280px] w-full"
                />
              </div>
            </div>
          </div>

          {/* Service Quick Navigation Strip (01..06) */}
          <div className="mt-14 border-t border-white/10 pt-6">
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
              {SERVICE_DETAILS.map((item) => {
                const isActive = item.slug === service.slug;
                return (
                  <button
                    key={item.slug}
                    type="button"
                    onClick={() => onNavigate(`/servicos/${item.slug}`)}
                    className={`flex flex-col items-start rounded-xl border px-3.5 py-3 text-left transition-colors ${
                      isActive
                        ? 'border-[#00C2FF]/60 bg-[#1769FF]/20 text-white'
                        : 'border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25 hover:bg-white/[0.07] hover:text-white'
                    }`}
                  >
                    <span
                      className={`font-display text-[11px] font-semibold tabular-nums ${
                        isActive ? 'text-[#00C2FF]' : 'text-slate-400'
                      }`}
                    >
                      {item.index}
                    </span>
                    <span className="mt-1 text-xs font-semibold leading-snug">
                      {item.navTitle}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Detailed Explanation */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className={service.distinction ? 'lg:col-span-6' : 'lg:col-span-9'}>
            <p className="text-sm font-medium text-[#1769FF]">Visão geral</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#071426]">
              {service.whatIsTitle}
            </h2>
            <div className="mt-5 space-y-4 text-sm leading-relaxed text-slate-600 sm:text-base">
              {service.whatIsParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </div>

          {service.distinction && (
            <div className="lg:col-span-6">
              <div className="rounded-2xl border border-slate-200 bg-[#F3F6FA] p-6 sm:p-8">
                <h3 className="font-display text-lg font-bold tracking-tight text-[#071426]">
                  {service.distinction.title}
                </h3>
                <div className="mt-5 space-y-5 divide-y divide-slate-200">
                  {service.distinction.items.map((item, idx) => (
                    <div key={item.label} className={idx > 0 ? 'pt-5' : ''}>
                      <h4 className="font-display text-sm font-bold text-[#1769FF]">
                        {item.label}
                      </h4>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                        {item.text}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 4. How It Works — Numbered Steps */}
      <section className="nexora-grid-light bg-[#F3F6FA] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#1769FF]">Processo de trabalho</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#071426] sm:text-4xl">
              {service.processTitle}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
              {service.processIntro}
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {service.steps.map((step) => (
              <div
                key={step.number}
                className="flex flex-col rounded-xl border border-slate-200 bg-white p-6"
              >
                <span className="font-display text-2xl font-bold tabular-nums text-[#1769FF]">
                  {step.number}
                </span>
                <h3 className="mt-3 font-display text-base font-bold tracking-tight text-[#071426]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. What We Can Do For You */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="text-sm font-medium text-[#1769FF]">Especialidades</p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#071426]">
                {service.capabilitiesTitle}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
                {service.capabilitiesIntro}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-8">
              {service.capabilities.map((cap) => (
                <div
                  key={cap}
                  className="flex items-start gap-3 rounded-xl border border-slate-200 bg-[#F3F6FA]/60 px-4 py-3.5"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#1769FF]" />
                  <span className="text-sm font-medium text-[#071426]">{cap}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Practical Examples */}
      <section className="bg-[#071426] py-20 text-white lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#00C2FF]">Aplicação real</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {service.examplesTitle}
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-7 lg:grid-cols-2">
            {service.examples.map((example) => (
              <article
                key={example.title}
                className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0C1F3A] p-7 sm:p-8"
              >
                <div>
                  <h3 className="font-display text-xl font-bold tracking-tight text-white">
                    {example.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    {example.scenario}
                  </p>

                  <div className="mt-6 border-t border-white/10 pt-5">
                    <p className="text-xs font-semibold text-[#00C2FF]">
                      Como a NEXORA resolve:
                    </p>
                    <ul className="mt-3 space-y-2.5">
                      {example.solutionPoints.map((pt) => (
                        <li
                          key={pt}
                          className="flex items-start gap-2.5 text-sm text-slate-200"
                        >
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#00C2FF]" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-6 border-t border-white/10 pt-4 text-sm text-slate-300">
                  <strong className="font-semibold text-white">Resultado esperado:</strong>{' '}
                  {example.outcome}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7, 8 & 9. Benefits + What's Included + Target Audience */}
      <section className="bg-[#F3F6FA] py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-7 px-4 sm:px-6 lg:grid-cols-3 lg:px-8">
          {/* Included */}
          <div className="flex flex-col rounded-2xl border border-slate-200 bg-white p-7">
            <p className="text-xs font-semibold text-[#1769FF]">Entregáveis</p>
            <h2 className="mt-2 font-display text-xl font-bold tracking-tight text-[#071426]">
              {service.includedTitle}
            </h2>
            <ul className="mt-5 flex-1 space-y-3">
              {service.includedItems.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#1769FF]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            {service.includedNote && (
              <p className="mt-6 border-t border-slate-200 pt-4 text-xs text-slate-500">
                {service.includedNote}
              </p>
            )}
          </div>

          {/* Benefits */}
          <div className="flex flex-col rounded-2xl border border-slate-200 bg-white p-7">
            <p className="text-xs font-semibold text-[#1769FF]">Vantagens</p>
            <h2 className="mt-2 font-display text-xl font-bold tracking-tight text-[#071426]">
              Benefícios para o cliente
            </h2>
            <ul className="mt-5 flex-1 space-y-3">
              {service.benefits.map((benefit) => (
                <li key={benefit} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#00C2FF]"
                    aria-hidden="true"
                  />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Target Audience */}
          <div className="flex flex-col rounded-2xl border border-slate-200 bg-white p-7">
            <p className="text-xs font-semibold text-[#1769FF]">Para quem é</p>
            <h2 className="mt-2 font-display text-xl font-bold tracking-tight text-[#071426]">
              Público-alvo
            </h2>
            <ul className="mt-5 flex-1 space-y-3">
              {service.targetAudience.map((aud) => (
                <li key={aud} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <Users className="mt-0.5 h-4 w-4 shrink-0 text-[#1769FF]" />
                  <span>{aud}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 10. Specific FAQs */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-4">
            <p className="text-sm font-medium text-[#1769FF]">Perguntas frequentes</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#071426]">
              Dúvidas sobre {service.navTitle}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-600">
              Cada projeto tem requisitos próprios. Valores, prazos e entregáveis finais são
              sempre confirmados numa proposta transparente antes de começar.
            </p>
          </div>
          <div className="lg:col-span-8">
            <FaqAccordion items={service.faqs} />
          </div>
        </div>
      </section>

      {/* Prev / Next Service Navigation */}
      <section className="border-t border-slate-200 bg-[#F3F6FA] py-8">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          {prevService ? (
            <button
              type="button"
              onClick={() => onNavigate(`/servicos/${prevService.slug}`)}
              className="group flex items-center gap-3 text-left"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-700 transition-colors group-hover:border-[#1769FF] group-hover:text-[#1769FF]">
                <ArrowLeft className="h-4 w-4" />
              </span>
              <div>
                <p className="text-[11px] text-slate-500">Serviço anterior</p>
                <p className="font-display text-sm font-bold text-[#071426] group-hover:text-[#1769FF]">
                  {prevService.index}. {prevService.navTitle}
                </p>
              </div>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onNavigate('/servicos')}
              className="group flex items-center gap-3 text-left"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-700 transition-colors group-hover:border-[#1769FF] group-hover:text-[#1769FF]">
                <ArrowLeft className="h-4 w-4" />
              </span>
              <div>
                <p className="text-[11px] text-slate-500">Voltar ao catálogo</p>
                <p className="font-display text-sm font-bold text-[#071426] group-hover:text-[#1769FF]">
                  Todos os serviços
                </p>
              </div>
            </button>
          )}

          {nextService && (
            <button
              type="button"
              onClick={() => onNavigate(`/servicos/${nextService.slug}`)}
              className="group flex items-center justify-end gap-3 text-right"
            >
              <div>
                <p className="text-[11px] text-slate-500">Próximo serviço</p>
                <p className="font-display text-sm font-bold text-[#071426] group-hover:text-[#1769FF]">
                  {nextService.index}. {nextService.navTitle}
                </p>
              </div>
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-700 transition-colors group-hover:border-[#1769FF] group-hover:text-[#1769FF]">
                <ArrowRight className="h-4 w-4" />
              </span>
            </button>
          )}
        </div>
      </section>

      {/* 11 & 12. Service Call to Action + WhatsApp */}
      <section className="relative overflow-hidden bg-[#071426] py-20 text-white lg:py-24">
        <div
          className="nexora-grid-pattern pointer-events-none absolute inset-0 opacity-40"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute left-1/2 top-1/2 h-[360px] w-[580px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#1769FF]/20 blur-[120px]"
          aria-hidden="true"
        />
        <div className="relative z-10 mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-sm font-medium text-[#00C2FF]">
            {service.index}. {service.navTitle}
          </p>
          <h2 className="text-balance mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {service.ctaHeadline}
          </h2>
          <p className="mt-4 text-base text-slate-300 sm:text-lg">
            {service.ctaDescription}
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <a
              href={buildWhatsAppUrl(service.whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#1769FF] px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-[#1e73ff] hover:shadow-lg hover:shadow-[#1769FF]/30"
            >
              <MessageCircle className="h-4 w-4" />
              {service.ctaButtonLabel}
            </a>
            <button
              type="button"
              onClick={() =>
                onNavigate('/contactos', {
                  hash: 'formulario-orcamento',
                  service: service.quoteServiceOption,
                })
              }
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-white/20 bg-white/[0.04] px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-[#00C2FF]/50 hover:bg-white/[0.08]"
            >
              Solicitar orçamento online
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
