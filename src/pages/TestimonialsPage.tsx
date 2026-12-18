import React from 'react';
import { ArrowRight, MessageCircle, Quote } from 'lucide-react';
import { DEMO_TESTIMONIALS } from '../data/nexoraData';
import type { AppRoute } from '../hooks/useRouter';
import { buildWhatsAppUrl, GENERAL_WHATSAPP_MESSAGE } from '../utils/whatsapp';

interface TestimonialsPageProps {
  onNavigate: (route: AppRoute, options?: { hash?: string }) => void;
}

export const TestimonialsPage: React.FC<TestimonialsPageProps> = ({ onNavigate }) => {
  return (
    <div>
      <section className="relative overflow-hidden bg-[#071426] pb-16 pt-28 text-white sm:pt-32 lg:pb-20 lg:pt-36">
        <div className="nexora-grid-pattern pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-medium text-[#00C2FF]">Testemunhos</p>
          <h1 className="text-balance mt-3 max-w-3xl font-display text-[clamp(2rem,3.6vw,3.25rem)] font-bold leading-[1.1] tracking-tight text-white">
            Experiências partilhadas com a NEXORA Technologies
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300">
            Conheça como diferentes áreas de atuação — do desenvolvimento web ao CRM, identidade
            visual e Smart TV — apoiam negócios e projetos no dia a dia.
          </p>
        </div>
      </section>

      <section className="bg-[#F3F6FA] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
            {DEMO_TESTIMONIALS.map((item) => (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-8"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <Quote className="h-7 w-7 text-[#1769FF]/40" />
                    <span className="text-xs font-medium text-slate-500">
                      {item.serviceTag} · {item.location}
                    </span>
                  </div>
                  <p className="mt-5 text-base leading-relaxed text-slate-700 sm:text-[17px]">
                    {item.quote}
                  </p>
                </div>

                <div className="mt-8 flex items-center gap-4 border-t border-slate-200 pt-5">
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br text-sm font-bold text-white ${item.accentGradient}`}
                    aria-hidden="true"
                  >
                    {item.initials}
                  </div>
                  <div>
                    <h2 className="font-display text-sm font-bold text-[#071426]">
                      {item.name}
                    </h2>
                    <p className="text-xs text-slate-500">
                      {item.role} · {item.company}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-14 rounded-2xl border border-slate-200 bg-white p-8 sm:p-10">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
              <div className="max-w-xl">
                <h2 className="font-display text-2xl font-bold tracking-tight text-[#071426]">
                  Quer construir o próximo caso de sucesso connosco?
                </h2>
                <p className="mt-2 text-sm text-slate-600">
                  Conte-nos sobre o seu projeto e receba uma proposta alinhada aos seus objetivos.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <a
                  href={buildWhatsAppUrl(GENERAL_WHATSAPP_MESSAGE)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#1769FF] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1e73ff]"
                >
                  <MessageCircle className="h-4 w-4" />
                  Falar pelo WhatsApp
                </a>
                <button
                  type="button"
                  onClick={() => onNavigate('/contactos', { hash: 'formulario-orcamento' })}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-[#071426] transition-colors hover:border-[#1769FF] hover:text-[#1769FF]"
                >
                  Solicitar orçamento
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
