import React from 'react';
import { ArrowRight, Compass, Eye, MessageCircle } from 'lucide-react';
import { BRAND_ASSETS, COMPANY_VALUES } from '../data/nexoraData';
import type { AppRoute } from '../hooks/useRouter';
import { buildWhatsAppUrl, GENERAL_WHATSAPP_MESSAGE } from '../utils/whatsapp';
import { SmartImage } from '../components/SmartImage';

interface AboutPageProps {
  onNavigate: (route: AppRoute, options?: { hash?: string }) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  return (
    <div>
      {/* Page Hero */}
      <section className="relative overflow-hidden bg-[#071426] pb-16 pt-28 text-white sm:pt-32 lg:pb-20 lg:pt-36">
        <div className="nexora-grid-pattern pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-medium text-[#00C2FF]">Sobre a NEXORA Technologies</p>
          <h1 className="text-balance mt-3 max-w-3xl font-display text-[clamp(2rem,3.6vw,3.25rem)] font-bold leading-[1.1] tracking-tight text-white">
            Somos a tecnologia por trás das suas próximas conquistas.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300">
            Atuamos como parceiro tecnológico completo para empresas, instituições, empreendedores e
            particulares — unindo engenharia digital, design estratégico e suporte prático.
          </p>
        </div>
      </section>

      {/* Who We Are + Editorial Photo */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-stretch gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="flex flex-col justify-center lg:col-span-5">
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#071426]">
              Quem somos
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
              A NEXORA Technologies nasce com o propósito de tornar a tecnologia moderna acessível,
              funcional e orientada a resultados concretos no mercado angolano.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
              Apoiamos desde a criação da presença digital — websites, lojas virtuais e identidade
              visual — até ao desenvolvimento de CRM, sistemas de gestão, software personalizado e
              serviços tecnológicos para empresas e residências.
            </p>
            <div className="mt-8 border-t border-slate-200 pt-6">
              <p className="font-display text-base font-semibold text-[#071426]">
                “Tecnologia que transforma. Soluções que impulsionam.”
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Posicionamento oficial da NEXORA Technologies
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="h-full min-h-[280px] overflow-hidden rounded-2xl border border-slate-200 bg-[#071426]">
              <SmartImage
                src={BRAND_ASSETS.aboutTeam}
                alt="Equipa tecnológica a colaborar em projeto digital em escritório moderno"
                className="h-full w-full object-cover"
                fallbackTitle="Equipa NEXORA Technologies"
                fallbackSubtitle="Colaboração, inovação e compromisso com resultados"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-[#F3F6FA] py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
          <div className="rounded-2xl border border-slate-200 bg-white p-8 sm:p-10">
            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#071426] text-[#00C2FF]">
              <Compass className="h-5 w-5" />
            </div>
            <h2 className="mt-6 font-display text-2xl font-bold tracking-tight text-[#071426]">
              Nossa missão
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
              Desenvolver e disponibilizar soluções tecnológicas acessíveis, modernas e eficientes que
              facilitem processos e impulsionem o crescimento de empresas e pessoas.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-8 sm:p-10">
            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#1769FF] text-white">
              <Eye className="h-5 w-5" />
            </div>
            <h2 className="mt-6 font-display text-2xl font-bold tracking-tight text-[#071426]">
              Nossa visão
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
              Ser uma referência em soluções tecnológicas e transformação digital em Angola.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#1769FF]">Nossos valores</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#071426] sm:text-4xl">
              Princípios que orientam cada projeto
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {COMPANY_VALUES.map((val) => (
              <div key={val.index} className="border-t border-slate-200 pt-6">
                <span className="font-display text-xs font-semibold tabular-nums text-[#1769FF]">
                  {val.index}
                </span>
                <h3 className="mt-2 font-display text-xl font-bold tracking-tight text-[#071426]">
                  {val.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Commitment + Brand Mark Showcase */}
      <section className="bg-[#071426] py-20 text-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-4">
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-black p-6">
              <img
                src={BRAND_ASSETS.logo}
                alt="Identidade visual oficial da NEXORA Technologies"
                className="mx-auto aspect-square w-full max-w-[260px] object-contain"
              />
            </div>
          </div>

          <div className="lg:col-span-8">
            <p className="text-sm font-medium text-[#00C2FF]">Compromisso com a inovação</p>
            <h2 className="text-balance mt-2 font-display text-3xl font-bold tracking-tight text-white">
              Preparados para acompanhar a evolução do seu negócio
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-[15px]">
              Mantemos uma postura de aprendizagem contínua em engenharia web, automação, design
              digital e suporte tecnológico para garantir soluções fiáveis, fáceis de utilizar e
              prontas para crescer junto consigo.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => onNavigate('/servicos')}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#1769FF] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1e73ff]"
              >
                Explorar os nossos serviços
                <ArrowRight className="h-4 w-4" />
              </button>
              <a
                href={buildWhatsAppUrl(GENERAL_WHATSAPP_MESSAGE)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg border border-white/20 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:border-[#00C2FF]"
              >
                <MessageCircle className="h-4 w-4 text-[#00C2FF]" />
                Falar pelo WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
