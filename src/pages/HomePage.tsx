import React, { useState } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  Quote,
} from 'lucide-react';
import {
  BRAND_ASSETS,
  DEMO_TESTIMONIALS,
  FAQ_ITEMS,
  PORTFOLIO_PROJECTS,
  SERVICE_CATEGORIES,
  WHY_CHOOSE_ITEMS,
  type PortfolioProject,
} from '../data/nexoraData';
import type { AppRoute } from '../hooks/useRouter';
import {
  buildWhatsAppUrl,
  CTA_WHATSAPP_MESSAGE,
  HERO_WHATSAPP_MESSAGE,
} from '../utils/whatsapp';
import { FaqAccordion } from '../components/FaqAccordion';
import { ProjectDemoModal } from '../components/ProjectDemoModal';
import { ProjectMockup } from '../components/ProjectMockup';
import { Reveal } from '../components/Reveal';
import { ServiceIcon } from '../components/ServiceIcon';
import { SmartImage } from '../components/SmartImage';

interface HomePageProps {
  onNavigate: (route: AppRoute, options?: { hash?: string; service?: string }) => void;
}

const FEATURED_VISUAL_SLUGS = [
  'desenvolvimento-web',
  'sistemas-gestao-crm',
  'design-identidade-visual',
  'smart-tv-entretenimento',
] as const;

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const [featuredProjectIdx, setFeaturedProjectIdx] = useState(0);
  const [testimonialSlide, setTestimonialSlide] = useState(0);
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);

  const featuredVisualServices = SERVICE_CATEGORIES.filter((s) =>
    (FEATURED_VISUAL_SLUGS as readonly string[]).includes(s.id),
  );
  const activeProject = PORTFOLIO_PROJECTS[featuredProjectIdx];
  const activeTestimonial = DEMO_TESTIMONIALS[testimonialSlide];

  return (
    <div className="bg-[#040B16]">
      {/* 1. Full-Bleed Editorial Hero */}
      <section className="relative flex min-h-[86vh] items-end overflow-hidden bg-[#040B16] pb-16 pt-28 text-white sm:pb-20 sm:pt-32 lg:min-h-[88vh] lg:pb-24">
        {/* Full-bleed background visual */}
        <div className="absolute inset-0">
          <SmartImage
            src={BRAND_ASSETS.hero}
            alt="Ambiente tecnológico moderno representando inovação digital e desenvolvimento de software"
            loading="eager"
            className="h-full w-full object-cover object-center opacity-55"
            fallbackTitle="NEXORA Technologies"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#040B16] via-[#071426]/88 to-[#071426]/35"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#040B16] via-transparent to-[#040B16]/70"
          />
          <div
            aria-hidden="true"
            className="nexora-grid-pattern absolute inset-0 opacity-30"
          />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-8">
              <p className="text-sm font-medium tracking-wide text-[#00C2FF]">
                NEXORA Technologies · Angola
              </p>
              <h1 className="text-balance mt-5 font-display text-[clamp(2.45rem,5.1vw,4.5rem)] font-bold leading-[1.03] tracking-[-0.03em] text-white">
                Transformamos tecnologia em oportunidades para o seu negócio.
              </h1>
            </div>

            <div className="lg:col-span-4 lg:pb-2">
              <p className="text-sm leading-relaxed text-slate-200 sm:text-base">
                Desenvolvemos soluções digitais inteligentes que ajudam empresas e pessoas a
                crescer, inovar e alcançar novos resultados.
              </p>
              <div className="mt-7 flex flex-col items-start gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('/servicos')}
                  className="nexora-arrow-link inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-sm bg-[#1769FF] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#2374ff] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00C2FF]"
                >
                  <span>Explorar serviços</span>
                  <ArrowRight className="nexora-arrow-icon h-4 w-4" />
                </button>
                <a
                  href={buildWhatsAppUrl(HERO_WHATSAPP_MESSAGE)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="nexora-arrow-link inline-flex items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-[#00C2FF]"
                >
                  <MessageCircle className="h-4 w-4 text-[#00C2FF]" />
                  <span>Falar com um especialista</span>
                  <ArrowRight className="nexora-arrow-icon h-4 w-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Quiet Discipline Anchor Row */}
          <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-6 text-xs text-slate-300 sm:text-sm">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              {SERVICE_CATEGORIES.map((srv, idx) => (
                <React.Fragment key={srv.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(`/servicos/${srv.id}` as AppRoute)}
                    className="nexora-underline text-left transition-colors hover:text-white"
                  >
                    {srv.shortTitle}
                  </button>
                  {idx < SERVICE_CATEGORIES.length - 1 && (
                    <span className="text-white/25" aria-hidden="true">·</span>
                  )}
                </React.Fragment>
              ))}
            </div>
            <span className="text-xs text-slate-400">
              Tecnologia que transforma. Soluções que impulsionam.
            </span>
          </div>
        </div>
      </section>

      {/* 2. Featured Editorial Visual Cards — Consulting Showcase */}
      <section className="bg-[#040B16] pb-20 pt-8 text-white lg:pb-28 lg:pt-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 border-t border-white/10 pt-10 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold text-[#00C2FF]">Áreas em destaque</p>
                <h2 className="text-balance mt-2 font-display text-[clamp(1.85rem,3.4vw,2.85rem)] font-bold leading-[1.1] tracking-[-0.025em] text-white">
                  Competências digitais construídas para escalar negócios
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/servicos')}
                className="nexora-arrow-link inline-flex shrink-0 items-center gap-2 self-start text-sm font-semibold text-white transition-colors hover:text-[#00C2FF] md:self-auto"
              >
                <span>Ver catálogo completo</span>
                <ArrowRight className="nexora-arrow-icon h-4 w-4 text-[#00C2FF]" />
              </button>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {featuredVisualServices.map((srv, idx) => (
              <Reveal key={srv.id} delayMs={idx * 65}>
                <button
                  type="button"
                  onClick={() => onNavigate(`/servicos/${srv.id}` as AppRoute)}
                  className="group relative flex aspect-[3/4] w-full flex-col justify-between overflow-hidden rounded-sm border border-white/10 bg-[#0C1F3A] p-6 text-left transition-colors duration-200 hover:border-[#00C2FF]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00C2FF]"
                >
                  <SmartImage
                    src={srv.image}
                    alt={srv.imageAlt}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                    fallbackTitle={srv.title}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#040B16]/95 via-[#071426]/55 to-[#071426]/30 transition-opacity duration-300 group-hover:via-[#071426]/70"
                  />

                  <div className="relative z-10 flex w-full items-center justify-between text-xs font-semibold">
                    <span className="tabular-nums text-[#00C2FF]">{srv.index}</span>
                    <ServiceIcon icon={srv.icon} className="h-4 w-4 text-white/80" />
                  </div>

                  <div className="relative z-10">
                    <h3 className="font-display text-xl font-bold leading-snug tracking-tight text-white">
                      {srv.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-200">
                      {srv.shortDescription}
                    </p>
                    <span className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-[#00C2FF] transition-transform duration-200 group-hover:translate-x-1">
                      <span>Explorar serviço</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>

          {/* Complete 6-Service Interactive Hairline Index */}
          <Reveal className="mt-14">
            <div className="grid grid-cols-1 divide-y divide-white/10 border-y border-white/10 md:grid-cols-2 md:divide-y-0">
              {SERVICE_CATEGORIES.map((srv, idx) => (
                <button
                  key={srv.id}
                  type="button"
                  onClick={() => onNavigate(`/servicos/${srv.id}` as AppRoute)}
                  className={`nexora-arrow-link group flex items-center justify-between gap-6 py-5 text-left transition-colors hover:bg-white/[0.03] md:px-4 ${
                    idx >= 2 ? 'md:border-t md:border-white/10' : ''
                  }`}
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <span className="font-display text-sm font-semibold tabular-nums text-[#00C2FF]">
                      {srv.index}.
                    </span>
                    <div className="min-w-0">
                      <p className="font-display text-base font-bold text-white transition-colors group-hover:text-[#00C2FF] truncate">
                        {srv.title}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-400 truncate">
                        {srv.services[0]} · {srv.services[1]}
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="nexora-arrow-icon h-4 w-4 shrink-0 text-slate-400 group-hover:text-[#00C2FF]" />
                </button>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. High-Impact Editorial Statement + Why Choose NEXORA */}
      <section className="bg-white py-20 text-[#071426] lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 gap-10 border-b border-slate-200 pb-14 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-8">
                <p className="text-xs font-semibold text-[#1769FF]">Porquê escolher a NEXORA?</p>
                <h2 className="text-balance mt-3 font-display text-[clamp(2rem,3.6vw,3.15rem)] font-bold leading-[1.08] tracking-[-0.025em] text-[#071426]">
                  Rigor de engenharia, design estratégico e acompanhamento próximo em cada etapa.
                </h2>
              </div>
              <div className="lg:col-span-4 lg:text-right">
                <button
                  type="button"
                  onClick={() => onNavigate('/sobre')}
                  className="nexora-arrow-link inline-flex items-center gap-2 border-b border-[#071426] pb-1 text-sm font-semibold text-[#071426] transition-colors hover:border-[#1769FF] hover:text-[#1769FF]"
                >
                  <span>Conhecer a nossa história</span>
                  <ArrowRight className="nexora-arrow-icon h-4 w-4" />
                </button>
              </div>
            </div>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE_ITEMS.map((item, idx) => (
              <Reveal key={item.index} delayMs={idx * 45}>
                <div className="border-t border-slate-300 pt-6">
                  <span className="font-display text-xs font-semibold tabular-nums text-[#1769FF]">
                    {item.index}
                  </span>
                  <h3 className="mt-3 font-display text-xl font-bold tracking-tight text-[#071426]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Asymmetric Featured Case Study Spotlight Carousel */}
      <section className="bg-[#071426] py-20 text-white lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold text-[#00C2FF]">Portfólio selecionado</p>
                <h2 className="text-balance mt-2 font-display text-[clamp(1.85rem,3.4vw,2.85rem)] font-bold leading-[1.1] tracking-[-0.025em] text-white">
                  Projetos pensados para resultados concretos
                </h2>
              </div>

              <div className="flex items-center gap-2 self-start md:self-auto">
                <button
                  type="button"
                  onClick={() =>
                    setFeaturedProjectIdx((i) =>
                      i === 0 ? PORTFOLIO_PROJECTS.length - 1 : i - 1,
                    )
                  }
                  aria-label="Projeto anterior"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-white/20 text-white transition-colors hover:border-[#00C2FF] hover:text-[#00C2FF]"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <span className="min-w-[54px] text-center font-display text-xs font-semibold tabular-nums text-slate-300">
                  {String(featuredProjectIdx + 1).padStart(2, '0')} /{' '}
                  {String(PORTFOLIO_PROJECTS.length).padStart(2, '0')}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setFeaturedProjectIdx((i) => (i + 1) % PORTFOLIO_PROJECTS.length)
                  }
                  aria-label="Próximo projeto"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-white/20 text-white transition-colors hover:border-[#00C2FF] hover:text-[#00C2FF]"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>
          </Reveal>

          {/* Active Spotlight Card */}
          <div className="mt-10 grid grid-cols-1 items-stretch overflow-hidden rounded-sm border border-white/10 bg-[#0C1F3A] lg:grid-cols-12">
            <div className="group lg:col-span-7">
              <ProjectMockup
                variant={activeProject.mockupVariant}
                image={activeProject.image}
                alt={activeProject.imageAlt}
                title={activeProject.title}
                className="h-full min-h-[280px] w-full lg:min-h-[420px]"
              />
            </div>

            <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-5">
              <div>
                <div className="flex items-center gap-2 text-xs font-medium text-slate-400">
                  <span className="text-[#00C2FF]">{activeProject.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeProject.location}</span>
                </div>

                <h3 className="mt-4 font-display text-2xl font-bold leading-snug tracking-tight text-white sm:text-3xl">
                  {activeProject.title}
                </h3>

                <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-[15px]">
                  {activeProject.details}
                </p>

                <div className="mt-6 flex flex-wrap gap-x-2.5 gap-y-1.5 border-t border-white/10 pt-5 text-xs text-slate-300">
                  {activeProject.deliverables.map((deliv, i) => (
                    <span key={deliv} className="inline-flex items-center gap-2.5">
                      <span>{deliv}</span>
                      {i < activeProject.deliverables.length - 1 && (
                        <span className="text-white/25" aria-hidden="true">·</span>
                      )}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-5">
                <button
                  type="button"
                  onClick={() => setSelectedProject(activeProject)}
                  className="nexora-arrow-link inline-flex items-center gap-2 rounded-sm bg-[#1769FF] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#2374ff]"
                >
                  <span>{activeProject.demoLabel}</span>
                  <ArrowRight className="nexora-arrow-icon h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/projetos')}
                  className="nexora-underline text-sm font-semibold text-slate-200 transition-colors hover:text-[#00C2FF]"
                >
                  Ver portfólio completo
                </button>
              </div>
            </div>
          </div>

          {/* Interactive Selector Strip */}
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {PORTFOLIO_PROJECTS.map((project, idx) => {
              const active = idx === featuredProjectIdx;
              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => setFeaturedProjectIdx(idx)}
                  className={`flex flex-col items-start border-t-2 pt-3 text-left transition-colors ${
                    active
                      ? 'border-[#00C2FF] text-white'
                      : 'border-white/15 text-slate-400 hover:border-white/40 hover:text-white'
                  }`}
                >
                  <span className="text-[11px] font-medium text-[#00C2FF]">
                    {project.category}
                  </span>
                  <span className="mt-1 line-clamp-2 font-display text-xs font-semibold leading-snug">
                    {project.title}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Refined Editorial Testimonials */}
      <section className="nexora-grid-light bg-[#F3F6FA] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 border-b border-slate-300 pb-6 md:flex-row md:items-end">
              <div>
                <p className="text-xs font-semibold text-[#1769FF]">Depoimentos</p>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.02em] text-[#071426] sm:text-4xl">
                  O que dizem sobre o nosso trabalho
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/testemunhos')}
                className="nexora-arrow-link inline-flex items-center gap-2 self-start text-sm font-semibold text-[#1769FF] transition-colors hover:text-[#071426] md:self-auto"
              >
                <span>Ver todos os testemunhos</span>
                <ArrowRight className="nexora-arrow-icon h-4 w-4" />
              </button>
            </div>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="flex flex-col justify-between rounded-sm border border-slate-200 bg-white p-8 sm:p-10 lg:col-span-8">
              <div>
                <Quote className="h-9 w-9 text-[#1769FF]/35" />
                <p className="mt-6 font-display text-xl font-medium leading-[1.45] tracking-[-0.01em] text-[#071426] sm:text-2xl">
                  {activeTestimonial.quote}
                </p>
              </div>

              <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6">
                <div className="flex items-center gap-4">
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-sm bg-gradient-to-br font-display text-sm font-bold text-white ${activeTestimonial.accentGradient}`}
                    aria-hidden="true"
                  >
                    {activeTestimonial.initials}
                  </div>
                  <div>
                    <p className="font-display text-sm font-bold text-[#071426]">
                      {activeTestimonial.name}
                    </p>
                    <p className="text-xs text-slate-500">
                      {activeTestimonial.role} · {activeTestimonial.company} ·{' '}
                      {activeTestimonial.location}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setTestimonialSlide((s) =>
                        s === 0 ? DEMO_TESTIMONIALS.length - 1 : s - 1,
                      )
                    }
                    aria-label="Depoimento anterior"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-slate-300 text-slate-700 transition-colors hover:border-[#1769FF] hover:text-[#1769FF]"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setTestimonialSlide((s) => (s + 1) % DEMO_TESTIMONIALS.length)
                    }
                    aria-label="Próximo depoimento"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-slate-300 text-slate-700 transition-colors hover:border-[#1769FF] hover:text-[#1769FF]"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            <div className="flex flex-col divide-y divide-slate-300 border-y border-slate-300 lg:col-span-4">
              {DEMO_TESTIMONIALS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTestimonialSlide(idx)}
                  className={`flex flex-1 items-center gap-4 px-3 py-4 text-left transition-colors ${
                    idx === testimonialSlide
                      ? 'bg-white text-[#071426]'
                      : 'text-slate-600 hover:bg-white/60'
                  }`}
                >
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-sm bg-gradient-to-br text-xs font-bold text-white ${item.accentGradient}`}
                  >
                    {item.initials}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate font-display text-sm font-bold text-[#071426]">
                      {item.name}
                    </p>
                    <p className="truncate text-xs text-slate-500">
                      {item.serviceTag} · {item.location}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. FAQ Section */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <Reveal className="lg:col-span-4">
            <p className="text-xs font-semibold text-[#1769FF]">Perguntas frequentes</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.02em] text-[#071426]">
              Esclareça as principais dúvidas
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-600">
              Se não encontrar a resposta que procura, envie-nos uma mensagem diretamente pelo
              WhatsApp ou pelo formulário de orçamento.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('/contactos')}
              className="nexora-arrow-link mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#1769FF] hover:text-[#071426]"
            >
              <span>Ir para Contactos</span>
              <ArrowRight className="nexora-arrow-icon h-4 w-4" />
            </button>
          </Reveal>
          <div className="lg:col-span-8">
            <FaqAccordion items={FAQ_ITEMS} />
          </div>
        </div>
      </section>

      {/* 7. Bold Editorial Call to Action */}
      <section className="relative overflow-hidden bg-[#040B16] py-24 text-white lg:py-28">
        <div
          className="nexora-grid-pattern pointer-events-none absolute inset-0 opacity-35"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -right-24 top-1/2 h-[420px] w-[420px] -translate-y-1/2 rounded-full bg-[#1769FF]/20 blur-[120px]"
          aria-hidden="true"
        />
        <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:items-end lg:px-8">
          <div className="lg:col-span-8">
            <p className="text-xs font-semibold text-[#00C2FF]">Próximo passo</p>
            <h2 className="text-balance mt-3 font-display text-[clamp(2rem,4vw,3.35rem)] font-bold leading-[1.06] tracking-[-0.025em] text-white">
              Tem uma ideia ou precisa de uma solução tecnológica?
            </h2>
            <p className="mt-4 text-lg text-slate-300">
              Vamos transformar o seu projeto em realidade.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:flex-col">
            <a
              href={buildWhatsAppUrl(CTA_WHATSAPP_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
              className="nexora-arrow-link inline-flex min-h-[50px] items-center justify-center gap-2 rounded-sm bg-[#1769FF] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#2374ff]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Falar connosco pelo WhatsApp</span>
            </a>
            <button
              type="button"
              onClick={() => onNavigate('/contactos', { hash: 'formulario-orcamento' })}
              className="nexora-arrow-link inline-flex min-h-[50px] items-center justify-center gap-2 rounded-sm border border-white/25 bg-white/[0.03] px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-[#00C2FF] hover:text-[#00C2FF]"
            >
              <span>Solicitar orçamento online</span>
              <ArrowRight className="nexora-arrow-icon h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      <ProjectDemoModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onRequestQuote={(service) =>
          onNavigate('/contactos', { hash: 'formulario-orcamento', service })
        }
      />
    </div>
  );
};
